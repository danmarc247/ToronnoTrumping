import * as THREE from 'three';

type Design = {
  id: string;
  gender: 'male' | 'female' | 'neutral';
  accent: THREE.ColorRepresentation;
  hat?: string;
  coat?: THREE.ColorRepresentation;
};
type Ring = [height: number, width: number, depth: number, z?: number, x?: number];
type Tint = THREE.ColorRepresentation;
const {sin, cos, PI} = Math;
const leather = 0x251920, brass = 0xffc367, ivory = 0xf3ddbc;
const dyes = [0x412446,0x235057,0x893640,0x243658,0x594138,0x355042,0x63517c,0x713421,0x322e42,0x524968];
const skins = [0x804632,0xebae85,0xb8734d,0xf5c69c,0xcf8860,0x63392e,0xe29c75];
const hairColors = [0x281b23,0x56352b,0x9b4726,0xc1894e,0x252031,0x433237];

function seedFor(id: string) {
  let n = 2166136261;
  for (const c of id) n = Math.imul(n ^ c.charCodeAt(0),16777619);
  return n >>> 0;
}

// A woven diamond and herringbone repeat. Reserve a white corner for skin and metal.
function weave() {
  const size = 128, bytes = new Uint8Array(size * size);
  for (let y=0;y<size;y++) for (let x=0;x<size;x++) {
    const d = Math.abs(x%32-16)+Math.abs(y%32-16);
    bytes[y*size+x] = (x<4 && y<4) || d===16 || d<3 ? 255 :
      176 + (x+y)%2*19 + 21*sin((x+Math.abs(y%16-8))*PI/4);
  }
  const pixels = new Uint8Array(size*size*4);
  bytes.forEach((v,i)=>pixels.set([v,v,v,255],i*4));
  const map = new THREE.DataTexture(pixels,size,size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}
const cloth = new THREE.MeshLambertMaterial({vertexColors:true, map:weave()});

// Loft a tailored silhouette from elliptical cross-sections. All parts share a single
// indexed draw, including accessories. Joint coordinates are in bind-pose space.
export function makeActor({id,gender,accent,hat,coat}: Design) {
  const hero = id==='dillon', seed = seedFor(id), feminine = gender==='female';
  const elder = !hero && (/elder|foreman|old|grand|non_fisherman/.test(id) || seed%5===0);
  const broad = hero ? 1 : (feminine ? .83 : .92) + (seed%11)*.023;
  const skin = hero ? 0xedb081 : skins[(seed>>>9)%skins.length];
  const hair = hero ? 0x291e29 : elder ? 0xd5c4af : hairColors[(seed>>>12)%hairColors.length];
  const dye = hero ? 0x302a49 : coat ?? dyes[(seed>>>6)%dyes.length];
  const trim = hero ? brass : new THREE.Color(accent).lerp(new THREE.Color(ivory),.21);
  const lining = hero ? 0xad1938 : trim;
  const style = (seed>>>16)%8;
  const positions:number[]=[], colors:number[]=[], indices:number[]=[], uvs:number[]=[];
  const joints:number[]=[], weights:number[]=[], bones:THREE.Bone[]=[];
  function joint(name:string,x:number,y:number,z:number,parent?:THREE.Bone) {
    const b = new THREE.Bone();
    b.name=name;
    b.position.set(x,y,z);
    if(parent) {
      b.position.sub(parent.getWorldPosition(new THREE.Vector3()));
      parent.add(b);
    }
    bones.push(b);
    return b;
  }
  const root=joint('hips',0,.91,0), spine=joint('chest',0,1.04,0,root);
  const head=joint('head',0,1.61,0,spine), jaw=joint('jaw',0,1.76,.08,head);
  function loft(b:THREE.Bone, color:Tint, rows:Ring[], n=hero?20:10, fabric=false, pleats=0) {
    const c=new THREE.Color(color), start=positions.length/3, index=bones.indexOf(b);
    rows.forEach(([y,w,d,z=0,x=0],r)=>{
      for(let i=0;i<=n;i++) {
        const a=(i/n-.5)*2*PI, fold=1+pleats*cos(8*a);
        positions.push(x+w*sin(a)*fold,y,z+d*cos(a)*fold);
        colors.push(c.r,c.g,c.b);
        uvs.push(fabric?i/n*2:.012,fabric?y*1.35:.012);
        joints.push(index,0,0,0);
        weights.push(1,0,0,0);
        const j=start+r*(n+1)+i;
        if(r && i) indices.push(j-n-2,j-n-1,j,j-n-2,j,j-1);
      }
    });
    const end=start+(rows.length-1)*(n+1);
    for(let i=1;i<n-1;i++) indices.push(start,start+i+1,start+i,end,end+i,end+i+1);
  }
  function gem(b:THREE.Bone,c:Tint,x:number,y:number,z:number,w:number,h=w,d=w,n=8){
    loft(b,c,[[y-h,.001,.001,z,x],[y-h*.42,w*.87,d*.87,z,x],[y,w,d,z,x],
      [y+h*.55,w*.81,d*.81,z,x],[y+h,.001,.001,z,x]],n);
  }
  const waist=feminine?.164:.196;
  loft(spine,dye,[[.8,.25,.18],[1.04,waist,.137],[1.33,.238,.174],[1.49,.284,.154],[1.565,.18,.12]],undefined,true);
  loft(spine,leather,[[.968,waist+.033,.164],[1.067,waist+.015,.152]]);
  gem(spine,trim,0,1.013,.16,.056,.049,.015,4);
  loft(spine,skin,[[1.49,.094,.1],[1.72,.083,.086]]);
  loft(head,skin,[[1.64,.063,.072,.062],[1.697,.127,.121,.027],[1.79,.154,.147,.014],
    [1.91,.158,.147],[2.001,.103,.112],[2.023,.04,.055]],hero?24:12);
  gem(head,skin,0,1.765,.164,.028,.049,.027,6);
  gem(jaw,0x612d34,0,1.708,.151,.044,.009,.009);
  const gown = !hero && (feminine || style===1 || style===4);
  if(gown) loft(root,dye,[[.09,.39,.322],[.16,.386,.314],[.69,.294,.218],[.99,.209,.161]],24,true,.055);
  if(gown) loft(root,trim,[[.12,.397,.328],[.154,.392,.325]],24,false,.055);
  const limbs = [-1,1].map(s=>{
    const thigh=joint('thigh'+s,s*.112,.899,0,root), shin=joint('shin'+s,s*.112,.49,0,thigh);
    const arm=joint('sleeve'+s,s*.272,1.46,0,spine), fore=joint('cuff'+s,s*.323,1.132,.016,arm);
    const x=s*.112, ax=s*.323;
    loft(thigh,hero?0x403046:leather,[[.433,.086,.091,.012,x],[.68,.112,.12,0,x],[.935,.12,.127,0,x]],10,true);
    loft(shin,leather,[[.09,.072,.08,0,x],[.32,.09,.108,0,x],[.506,.086,.093,.01,x]]);
    loft(shin,trim,[[.391,.095,.113,0,x],[.417,.096,.112,0,x]]);
    loft(shin,leather,[[.012,.094,.165,.065,x],[.067,.096,.166,.065,x],[.106,.084,.144,.05,x],[.172,.075,.08,0,x]]);
    loft(arm,dye,[[1.084,.069,.076,.016,ax],[1.33,.091,.096,0,s*.3],[1.461,.107,.116,0,s*.27],[1.54,.06,.073,0,s*.246]],undefined,true);
    loft(fore,dye,[[.827,.078,.079,.053,ax],[1.058,.083,.089,.023,ax],[1.15,.073,.08,.016,ax]],undefined,true);
    loft(fore,lining,[[.83,.084,.084,.052,ax],[.9,.082,.086,.047,ax]]);
    loft(fore,trim,[[.84,.086,.086,.052,ax],[.857,.086,.086,.052,ax]]);
    gem(fore,hero?leather:skin,ax,.78,.062,.066,.094,.068);
    gem(head,hair,s*.066,1.84,.151,.054,.012,.009);
    gem(head,ivory,s*.066,1.801,.148,.037,.019,.012);
    gem(head,0x241e26,s*.064,1.8,.16,.015,.017,.007);
    gem(head,skin,s*.149,1.765,0,.026,.057,.032);
    if(feminine) gem(head,trim,s*.164,1.697,.012,.02,.046,.017);
    // Folded lapels and shoulder piping.
    loft(spine,lining,[[1.08,.016,.018,.144,s*.02],[1.39,.047,.024,.151,s*.1],
      [1.516,.08,.052,.098,s*.158],[1.6,.044,.039,.047,s*.146]],6,true);
    if(hero || style===2) {
      loft(arm,lining,[[1.391,.114,.137,0,s*.28],[1.504,.114,.132,0,s*.263],[1.57,.067,.08,0,s*.218]],12,true);
      loft(arm,trim,[[1.39,.119,.14,0,s*.28],[1.409,.119,.142,0,s*.28]],12);
    }
    return {arm,fore,thigh,shin,s};
  });
  for(let i=0;i<(hero?6:3);i++) gem(spine,trim,0,1.12+i*.064,.17,.014,.014,.016,6);
  gem(head,hair,0,1.932,-.018,.173,.125,.178,hero?24:10);
  if(hero || feminine || style===5) {
    gem(head,hair,0,1.758,-.104,.175,.229,.101);
    for(const s of [-1,1]) gem(head,hair,.138*s,1.835,.066,.033,.145,.05);
  }
  if(!hero && gender==='male' && (elder || style===6))
    loft(jaw,hair,[[elder?1.49:1.602,.022,.03,.151],[1.69,.132,.096,.081],[1.736,.143,.093,.069]]);
  const cape=joint('mantle',0,1.5,-.116,spine);
  if(hero || style===3 || style===7) {
    const hem=hero?.147:.47;
    loft(cape,dye,[[hem,.45,.089,-.308],[.7,.345,.098,-.247],[1.37,.302,.084,-.148],[1.56,.228,.076,-.084]],32,true,.067);
    loft(cape,lining,[[hem-.032,.455,.093,-.31],[hem+.054,.456,.097,-.304]],32,true,.067);
    loft(cape,trim,[[hem+.05,.46,.098,-.304],[hem+.069,.46,.098,-.303]],32,false,.067);
  }
  if(hero) {
    // Tall swept cowl, brooch and an embroidered sunburst readable from behind.
    loft(head,dye,[[1.55,.246,.176,-.068],[1.842,.215,.185,-.053],[2.012,.187,.178,-.035],
      [2.103,.121,.128,-.052],[2.19,.018,.03,-.155]],24,true);
    for (const s of [-1,1]) {
      loft(head,brass,[[1.553,.014,.012,.109,s*.198],[1.818,.013,.012,.113,s*.155],
        [1.976,.017,.015,.112,s*.115],[2.038,.014,.012,.129,0]],8);
      for(let i=0;i<9;i++) gem(spine,brass,s*i*.025,1.425+i*i*.0013,.188-i*.007,.017);
    }
    gem(spine,brass,0,1.424,.187,.064,.071,.024,12);
    gem(spine,0xc9203d,0,1.424,.212,.04,.053,.016,8);
    for(let i=0;i<24;i++) {
      const a=i*PI/12, y=1.148+.154*cos(a);
      gem(cape,brass,.151*sin(a),y,-.272+.132*(y-1.148),.015,i%6===0?.049:.016,.014,6);
    }
    gem(cape,brass,0,1.148,-.269,.078,.11,.015,4);
    gem(cape,lining,0,1.148,-.286,.046,.077,.014,4);
  } else if(hat==='horns') {
    for(const s of [-1,1]) loft(head,ivory,[[1.91,.069,.07,0,s*.134],[2.06,.044,.05,0,s*.234],[2.214,.002,.003,0,s*.205]]);
  } else if(hat==='crown' || hat==='mitre' || hat==='nemes') {
    loft(head,brass,[[1.904,.18,.184],[2.063,.206,.204]],12);
    for(let i=0;i<8;i++) gem(head,trim,.184*sin(i*PI/4),2.057,.184*cos(i*PI/4),.045,.112,.044,4);
  } else if(hat==='pointed' || hat==='tophat' || style<3) {
    const pointed=hat==='pointed'||(!hat && style===1);
    const w=pointed?.384:style===2?.318:.254;
    loft(head,dye,[[1.919,w,.95*w],[1.951,w,.95*w],[1.967,.172,.177],
      [pointed?2.206:2.102,pointed?.094:.183,pointed?.094:.183],[pointed?2.41:2.211,pointed?.004:.203,pointed?.004:.2,pointed?-.125:0]],16,true);
    loft(head,trim,[[1.961,.184,.185],[2.002,.182,.183]]);
  } else if(style===4 || hat==='hood') {
    loft(head,dye,[[1.514,.29,.191,-.071],[1.935,.198,.187,-.055],[2.12,.044,.039,-.093]],14,true);
  } else if(style===5 || feminine) gem(head,hair,0,2.025,-.115,.112,.127,.11);
  const geo=new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(joints,4));
  geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(weights,4));
  geo.computeVertexNormals();
  const mesh=new THREE.SkinnedMesh(geo,cloth);
  mesh.name='Tailored '+id;
  mesh.add(root);
  mesh.bind(new THREE.Skeleton(bones));
  mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.12,0),1.61);
  const scale=hero?1:id==='npc_kether_child'?.69:.845+((seed>>>22)%20)*.012;
  mesh.scale.set(scale*broad,scale,scale*broad);
  const phase=seed%617*.01;
  let stride=0, motion=0, attention=0;
  function pose(t:number,dt:number,moving:boolean,talk=0) {
    const blend=1-Math.exp(-11*dt);
    motion+=(Number(moving)-motion)*blend;
    attention+=(talk-attention)*blend;
    stride+=dt*(hero?13:5.2)*motion;
    const step=sin(stride)*motion, breath=sin(t*1.96+phase);
    root.position.y=.91+.047*motion*Math.abs(sin(stride));
    spine.rotation.x=(elder?.102:0)+motion*.146+.018*breath;
    spine.rotation.y=step*.14+.042*sin(t*.89+phase);
    head.rotation.y=(.161*sin(t*.75+phase)+.055*sin(t*1.8+phase))*(1-attention);
    head.rotation.x=(elder?-.074:0)+.036*breath+.118*attention*sin(t*5+phase);
    jaw.rotation.x=-attention*.22*Math.abs(sin(t*11));
    cape.rotation.x=.066+.31*motion+.044*sin(t*3+phase)+.083*step;
    cape.rotation.z=.046*step+.019*breath;
    for(const {arm,fore,thigh,shin,s} of limbs) {
      const swing=s*step;
      thigh.rotation.x=-swing*.65-.16*motion;
      shin.rotation.x=motion*(.19+.83*Math.max(0,-s*cos(stride)));
      arm.rotation.z=s*(.084+.028*breath+attention*(.26+.13*sin(t*3+s)));
      const carrying=hero && s===1;
      arm.rotation.x=carrying?-.29+.062*step:swing*.51-.15*attention;
      fore.rotation.x=carrying?-1.24:-.173-.33*motion-attention*(.75+.39*sin(t*3.7+phase+s));
    }
  }
  return {mesh,pose,hand:limbs[1].fore,dispose(){mesh.skeleton.dispose();geo.dispose();}};
}

export type GothicActor = ReturnType<typeof makeActor>;
