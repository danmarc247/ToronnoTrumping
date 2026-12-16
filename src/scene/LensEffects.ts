import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const vertexShader = `
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`;

// This version of Three applies the screen's tone mapping and output transfer only to
// the canvas and XR display targets. Use that display path for this RGBA8
// buffer so unlit street shaders and lit materials keep their original mix.
// Pixels are already display encoded when the composite samples them.
class DisplayTarget extends THREE.WebGLRenderTarget {
  readonly isXRRenderTarget = true;
}

// A single scene render. Only the highlights pass runs at quarter width/height.
export class LensEffects {
  private size = new THREE.Vector2();
  private focus = new THREE.Vector3();
  private sceneTarget: THREE.WebGLRenderTarget;
  private glow?: THREE.WebGLRenderTarget;
  private extract = new THREE.ShaderMaterial({
    depthTest:false, depthWrite:false, vertexShader,
    uniforms: { frame:{value:null}, pixel:{value:new THREE.Vector2()} },
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D frame;
      uniform vec2 pixel;
      void main() {
        vec3 c = (texture2D(frame, coord+pixel).rgb + texture2D(frame, coord-pixel).rgb
          + texture2D(frame, coord+vec2(pixel.x,-pixel.y)).rgb + texture2D(frame, coord+vec2(-pixel.x,pixel.y)).rgb)*.25;
        float br = max(c.r,max(c.g,c.b));
        gl_FragColor = vec4(min(c,vec3(3.))*smoothstep(.62,.95,br),1.);
      }`
  });
  private composite = new THREE.ShaderMaterial({
    depthTest:false, depthWrite:false, vertexShader,
    uniforms: {
      frame:{value:null}, highlights:{value:null}, depthImage:{value:null},
      pixel:{value:new THREE.Vector2()}, lens:{value:new THREE.Vector3()},
      bloom:{value:false}, dof:{value:false}
    },
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D frame, highlights, depthImage;
      uniform vec2 pixel;
      uniform vec3 lens;
      uniform bool bloom,dof;
      vec3 crossSamples(sampler2D image, vec2 d) {
        return (texture2D(image,coord+vec2(d.x,0.)).rgb + texture2D(image,coord-vec2(d.x,0.)).rgb
          + texture2D(image,coord+vec2(0.,d.y)).rgb + texture2D(image,coord-vec2(0.,d.y)).rgb)*.25;
      }
      void main() {
        vec3 c = texture2D(frame,coord).rgb;
        if (dof) {
          float z = texture2D(depthImage,coord).x;
          float distanceZ = lens.x*lens.y / (lens.y-z*(lens.y-lens.x));
          float blur = smoothstep(.19,.62,abs(distanceZ-lens.z)/max(1.,lens.z));
          if (blur>.01) c = mix(c,crossSamples(frame, pixel*1.65*blur),.72*blur);
        }
        if (bloom) {
          c += .085*crossSamples(highlights, pixel*4.) + .045*crossSamples(highlights, pixel*9.);
        }
        gl_FragColor = vec4(c,1.);
      }`
  });
  private quad = new FullScreenQuad(this.composite);

  constructor(renderer: THREE.WebGLRenderer, depth: boolean) {
    this.sceneTarget = new DisplayTarget(1,1,{
      colorSpace:renderer.outputColorSpace,
      depthTexture:depth ? new THREE.DepthTexture(1,1) : null
    });
  }

  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera,
         player: THREE.Vector3, bloom: boolean) {
    const {x:w,y:h} = renderer.getDrawingBufferSize(this.size);
    this.sceneTarget.setSize(w,h);
    renderer.setRenderTarget(this.sceneTarget);
    renderer.render(scene,camera);
    if (bloom) {
      this.glow ??= new THREE.WebGLRenderTarget(1,1,{depthBuffer:false});
      this.glow.setSize(Math.max(1,w>>2),Math.max(1,h>>2));
      this.extract.uniforms.frame.value = this.sceneTarget.texture;
      this.extract.uniforms.pixel.value.set(1/w,1/h);
      renderer.setRenderTarget(this.glow);
      this.quad.material = this.extract;
      this.quad.render(renderer);
    } else if (this.glow) {
      this.glow.dispose();
      this.glow = undefined;
    }
    const u = this.composite.uniforms;
    u.frame.value = this.sceneTarget.texture;
    u.pixel.value.set(1/w,1/h);
    u.bloom.value = bloom;
    u.highlights.value = this.glow?.texture ?? null;
    u.dof.value = !!this.sceneTarget.depthTexture;
    u.depthImage.value = this.sceneTarget.depthTexture;
    const focus = -this.focus.copy(player).applyMatrix4(camera.matrixWorldInverse).z;
    u.lens.value.set(camera.near,camera.far,focus);
    renderer.setRenderTarget(null);
    this.quad.material = this.composite;
    this.quad.render(renderer);
  }

  dispose() {
    this.sceneTarget.dispose();
    this.glow?.dispose();
    this.extract.dispose();
    this.composite.dispose();
    this.quad.dispose();
  }
}
