import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

function wetReflection(){
  const mirror=new Reflector(new THREE.PlaneGeometry(90,90),{
    textureWidth:512,textureHeight:320,clipBias:.001,multisample:0,color:0xbcbcbc
  });
  const mat=mirror.material as THREE.ShaderMaterial;
  mat.transparent=true;
  mat.depthWrite=false;
  mat.vertexShader='varying vec2 tile;\n'+mat.vertexShader.replace('void main() {','void main() { tile=uv;');
  mat.fragmentShader='varying vec2 tile;\n'+mat.fragmentShader.replace('#include <tonemapping_fragment>',`
    gl_FragColor.a=.15*(1.-smoothstep(.31,.5,length(tile-.5)));
    #include <tonemapping_fragment>`);
  mirror.name='Wet streets and lake';
  mirror.rotation.x=-Math.PI/2;
  mirror.renderOrder=-3;
  mirror.raycast=()=>{};
  return mirror;
}

export class WorldEffects {
  private mirror?:Reflector;
  update(scene: THREE.Scene, x: number, z: number, reflect: boolean) {
    if(reflect){
      if(!this.mirror){
        this.mirror=wetReflection();
        scene.add(this.mirror);
      }
      this.mirror.position.set(x,.012,z);
    }else if(this.mirror){
      this.mirror.removeFromParent();
      this.mirror.geometry.dispose();
      this.mirror.dispose();
      this.mirror=undefined;
    }
  }
}
