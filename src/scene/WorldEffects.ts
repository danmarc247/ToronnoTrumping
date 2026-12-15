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
  private lastRoom?:THREE.Group;

  update(renderer:THREE.WebGLRenderer,scene:THREE.Scene,sun:THREE.DirectionalLight,
    room:THREE.Group|undefined,x:number,z:number,time:number,cast:boolean,reflect:boolean){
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
    if(!this.receiver){
      renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      renderer.shadowMap.enabled=renderer.shadowMap.autoUpdate=sun.castShadow=true;
      sun.shadow.mapSize.set(2048,2048);
      sun.shadow.normalBias=.035;
      sun.shadow.bias=-.0003;
      this.receiver=new THREE.Mesh(new THREE.PlaneGeometry(54,54).rotateX(-Math.PI/2),
        new THREE.ShadowMaterial({opacity:.46,color:0x100b1b,depthWrite:false}));
      this.receiver.receiveShadow=true;
      this.receiver.renderOrder=-2;
      this.receiver.raycast=()=>{};
      scene.add(this.receiver,sun.target);
      this.nextScan=0;
    }
    this.receiver.visible=!room;
    this.receiver.position.set(x,.023,z);
    sun.position.set(x-45,75,z+40);
    sun.target.position.set(x,0,z);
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
    sun.shadow.dispose();
    sun.shadow.map=null;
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
