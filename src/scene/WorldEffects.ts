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
  private receiver?:THREE.Mesh<THREE.PlaneGeometry,THREE.ShadowMaterial>;
  private nextScan=0;
  private source?:THREE.PointLight|THREE.DirectionalLight;
  private nextShadow=0;
  private lightPosition=new THREE.Vector3();
  private lastRoom?:THREE.Group;

  update(renderer:THREE.WebGLRenderer,scene:THREE.Scene,sun:THREE.DirectionalLight,
    room:THREE.Group|undefined,x:number,z:number,time:number,cast:boolean,reflect:boolean,lantern?:THREE.PointLight){
    if(reflect && !room){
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
    if(!cast && !this.receiver) return;
    if(!cast){
      this.releaseShadows(renderer,sun);
      return;
    }
    const light=lantern??sun;
    if(this.source!==light){
      if(this.source) this.releaseShadows(renderer,sun);
      this.source=light;
      renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      renderer.shadowMap.enabled=renderer.shadowMap.autoUpdate=light.castShadow=true;
      const shadow=light.shadow;
      const size=lantern?512:2048;
      shadow.mapSize.set(size,size);
      shadow.normalBias=lantern?.015:.035;
      shadow.bias=lantern?-.001:-.0003;
      shadow.camera.near=lantern?.32:.5;
      shadow.camera.updateProjectionMatrix();
      shadow.autoUpdate=!lantern;
      this.nextShadow=0;
    }
    if(!this.receiver){
      this.receiver=new THREE.Mesh(new THREE.PlaneGeometry(54,54).rotateX(-Math.PI/2),
        new THREE.ShadowMaterial({opacity:.46,color:0x100b1b,depthWrite:false}));
      if(lantern){
        // The liquid ground is unlit. Limit its shadow overlay to the pool of
        // lantern light, so silhouettes never extend across a whole block.
        this.receiver.material.onBeforeCompile=shader=>{
          shader.vertexShader='varying vec2 lampOffset;\n'+shader.vertexShader.replace(
            '#include <begin_vertex>', '#include <begin_vertex>\n lampOffset=position.xz;');
          shader.fragmentShader='varying vec2 lampOffset;\n'+shader.fragmentShader.replace(
            '#include <tonemapping_fragment>', 'gl_FragColor.a *= 1.0-smoothstep(2.0,10.0,length(lampOffset));\n#include <tonemapping_fragment>');
        };
      }
      this.receiver.receiveShadow=true;
      this.receiver.renderOrder=-2;
      this.receiver.raycast=()=>{};
      scene.add(this.receiver,sun.target);
      this.nextScan=0;
    }
    this.receiver.visible=!room;
    if(lantern){
      lantern.getWorldPosition(this.lightPosition);
      this.receiver.position.set(this.lightPosition.x,.023,this.lightPosition.z);
      // A point shadow takes six views. Cap its cadence independently of FPS.
      if(time>=this.nextShadow || this.lastRoom!==room){
        lantern.shadow.needsUpdate=true;
        this.nextShadow=time+1/30;
      }
    }else{
      this.receiver.position.set(x,.023,z);
      sun.position.set(x-45,75,z+40);
      sun.target.position.set(x,0,z);
    }
    if(time>=this.nextScan || this.lastRoom!==room){
      this.nextScan=time+1;
      this.lastRoom=room;
      const r=room?19:27;
      Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.5,far:180});
      sun.shadow.camera.updateProjectionMatrix();
      // Include newly streamed meshes without scanning the entire city per frame.
      scene.traverseVisible(obj=>{
        if(!(obj instanceof THREE.Mesh) || obj===this.receiver || obj===this.mirror) return;
        const materials:THREE.Material[]=Array.isArray(obj.material)?obj.material:[obj.material];
        if(!materials.every(m=>m.visible && m.colorWrite && !m.transparent && m.depthWrite)) return;
        obj.receiveShadow=true;
        const geo=obj.geometry;
        if(geo.type==='PlaneGeometry'||obj.name==='interior_floor'||materials.some(m=>m instanceof THREE.ShaderMaterial)) return;
        if(room){
          if(!geo.boundingSphere) geo.computeBoundingSphere();
          if(geo.boundingSphere.radius>8) return;
        }
        obj.castShadow=true;
      });
    }
  }

  private releaseShadows(renderer:THREE.WebGLRenderer,sun:THREE.DirectionalLight){
    renderer.shadowMap.enabled=renderer.shadowMap.autoUpdate=sun.castShadow=false;
    if(this.source){
      this.source.castShadow=false;
      this.source.shadow.dispose();
      this.source.shadow.map=null;
      this.source=undefined;
    }
    sun.target.removeFromParent();
    sun.target.position.setScalar(0);
    sun.target.updateMatrixWorld();
    sun.position.set(-45,75,40);
    this.receiver?.removeFromParent();
    this.receiver?.geometry.dispose();
    this.receiver?.material.dispose();
    this.receiver=undefined;
    this.lastRoom=undefined;
  }
}
