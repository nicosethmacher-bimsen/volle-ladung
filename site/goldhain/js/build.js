// Baukasten: viele Formen mit Vertexfarben zu einem Mesh verschmelzen.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Gemalte Oberfläche: kachelbares Rauschen (R wolkig, G Pinselstriche) auf alle Flächen gelegt
const noiseTex=(()=>{const N=256,d=new Uint8Array(N*N*4);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;const lay=(w,h)=>{const g=Float32Array.from({length:w*h},rn);return(x,y)=>{const u=x/N*w,v=y/N*h,i=u|0,j=v|0,f=u-i,k=v-j,a=f*f*(3-2*f),b=k*k*(3-2*k),q=(p,r)=>g[(r%h)*w+p%w];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}};
 const A=[lay(6,6),lay(13,13),lay(29,29),lay(64,64)],B=[lay(4,26),lay(8,60),lay(16,128)];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;d[i]=255*(A[0](x,y)*.4+A[1](x,y)*.3+A[2](x,y)*.2+A[3](x,y)*.1);d[i+1]=255*(B[0](x,y)*.45+B[1](x,y)*.35+B[2](x,y)*.2);d[i+2]=0;d[i+3]=255}
 const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
export const wind={value:0};
export function paint(o,amp,bump,rim,sway=0,sc=1){const m=new THREE.MeshStandardMaterial({vertexColors:true,...o});const f=v=>v.toFixed(4);
 m.onBeforeCompile=s=>{s.uniforms.nT={value:noiseTex};s.uniforms.uW=wind;
  s.vertexShader='varying vec3 vOp,vOn;uniform float uW;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vOp=position*${f(sc)};vOn=normal;${sway?`
  #ifdef USE_INSTANCING
  {float ph=instanceMatrix[3].x*.6+instanceMatrix[3].z*.45;float k=${f(sway)}*position.y*position.y;transformed.x+=(sin(uW*1.5+ph)+.5*sin(uW*3.7+ph*2.+position.z))*k;transformed.z+=cos(uW*1.2+ph)*k*.6;}
  #endif`:''}`);
  s.fragmentShader='varying vec3 vOp,vOn;uniform sampler2D nT;float hN;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {vec3 w=pow(abs(normalize(vOn)),vec3(4.));w/=w.x+w.y+w.z;vec2 a=texture2D(nT,vOp.zy*.23).rg*w.x+texture2D(nT,vOp.xz*.23).rg*w.y+texture2D(nT,vOp.xy*.23).rg*w.z;vec2 b=texture2D(nT,vOp.zy*1.1).rg*w.x+texture2D(nT,vOp.xz*1.1).rg*w.y+texture2D(nT,vOp.xy*1.1).rg*w.z;
  hN=a.r*.35+b.g*.45+b.r*.2;float k=(hN-.5)*${f(amp)};diffuseColor.rgb*=1.+k*2.;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.08,1.,.86),clamp(k*2.,-1.,1.));}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  ${sway?'normal=normalize(vNormal);':''}
  {vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec2 dh=clamp(vec2(dFdx(hN),dFdy(hN)),-.12,.12)*${f(bump)};vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(max(abs(dt),1e-7)*normal-gr);}`)
  .replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*vec3(1.,.82,.58)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${f(rim)};
  #include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>[amp,bump,rim,sway,sc].join();return m}
export const mat=paint({roughness:.86},.5,.05,.22);
export const cmat=paint({roughness:.72},.11,.007,.5,0,1.6);
export const metal=paint({roughness:.3,metalness:.75},.3,.02,.3);
export const treeMat=paint({roughness:.9,side:THREE.DoubleSide},.35,0,.35,.0035);
export const grassMat=paint({roughness:.95,side:THREE.DoubleSide},.2,0,.1,.55);
// Weicher Schatten unter Figuren und Möbeln
export const blobMat=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'rgba(24,10,2,.62)');g.addColorStop(.55,'rgba(24,10,2,.3)');g.addColorStop(1,'rgba(24,10,2,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})})();
export const blobGeo=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
export const glow=new THREE.MeshBasicMaterial({vertexColors:true});
const cache=new Map();
const prim=(k,f)=>{if(!cache.has(k)){let g=f();if(g.index)g=g.toNonIndexed();g.computeBoundingBox();cache.set(k,g)}return cache.get(k)};
export const box=(w,h,d,r=Math.min(w,h,d)*.18)=>prim('b'+[w,h,d,r],()=>r<.012?new THREE.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,2,r));
export const cube=(w,h,d)=>prim('q'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d));
export const ball=(r=1,n=12)=>prim('s'+[r,n],()=>new THREE.SphereGeometry(r,n,Math.max(6,n*.7|0)));
export const ico=(r=1,d=1)=>prim('i'+[r,d],()=>new THREE.IcosahedronGeometry(r,d));
export const cyl=(a,b,h,n=12)=>prim('c'+[a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,n));
export const quad=(w,h)=>prim('p'+[w,h],()=>new THREE.PlaneGeometry(w,h));
export const blade=(w,h)=>prim('g'+[w,h],()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-w,0,0,w,0,0,w*.55,h*.55,h*.1,-w,0,0,w*.55,h*.55,h*.1,-w*.55,h*.55,h*.1,-w*.55,h*.55,h*.1,w*.55,h*.55,h*.1,0,h,h*.38],3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Array(9).fill([0,1,.25]).flat(),3));return g});
export const cone=(r,h,n=10)=>prim('k'+[r,h,n],()=>new THREE.ConeGeometry(r,h,n));
export const tor=(r,t,arc=Math.PI*2,n=18)=>prim('t'+[r,t,arc,n],()=>new THREE.TorusGeometry(r,t,8,n,arc));
export const lathe=(pts,n=16,a=0,l=Math.PI*2)=>prim('l'+[pts,n,a,l],()=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n,a,l));
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3(),v=new THREE.Vector3(),N=new THREE.Matrix3(),C=new THREE.Color();
export class Geo{
 constructor(){this.p=[];this.n=[];this.c=[]}
 // o: pos [x,y,z], rot [x,y,z], s Skalierung, sh Schattierung unten
 add(g,col,pos=[0,0,0],rot=[0,0,0],s=1,sh=.3,jit=0){
  S.set(...(Array.isArray(s)?s:[s,s,s]));M.compose(P.set(...pos),Q.setFromEuler(E.set(...rot)),S);N.getNormalMatrix(M);C.set(col);
  if(jit)C.offsetHSL((Math.random()-.5)*jit*.12,0,(Math.random()-.5)*jit);
  const a=g.attributes.position,b=g.attributes.normal,bb=g.boundingBox,hy=bb.max.y-bb.min.y||1;
  for(let i=0;i<a.count;i++){
   const k=1-sh*(1-(a.getY(i)-bb.min.y)/hy);
   v.fromBufferAttribute(a,i).applyMatrix4(M);this.p.push(v.x,v.y,v.z);
   v.fromBufferAttribute(b,i).applyMatrix3(N).normalize();this.n.push(v.x,v.y,v.z);
   this.c.push(C.r*k,C.g*k,C.b*k);
  }return this}
 geometry(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));return g}
 mesh(m=mat,cast=true,recv=true){const o=new THREE.Mesh(this.geometry(),m);o.castShadow=cast;o.receiveShadow=recv;return o}
}
