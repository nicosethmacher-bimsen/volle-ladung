// Baukasten: viele Formen mit Vertexfarben zu einem Mesh verschmelzen.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:0});
export const metal=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.55});
export const glow=new THREE.MeshBasicMaterial({vertexColors:true});
const cache=new Map();
const prim=(k,f)=>{if(!cache.has(k)){let g=f();if(g.index)g=g.toNonIndexed();g.computeBoundingBox();cache.set(k,g)}return cache.get(k)};
export const box=(w,h,d,r=Math.min(w,h,d)*.18)=>prim('b'+[w,h,d,r],()=>r<.012?new THREE.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,2,r));
export const cube=(w,h,d)=>prim('q'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d));
export const ball=(r=1,n=12)=>prim('s'+[r,n],()=>new THREE.SphereGeometry(r,n,Math.max(6,n*.7|0)));
export const ico=(r=1,d=1)=>prim('i'+[r,d],()=>new THREE.IcosahedronGeometry(r,d));
export const cyl=(a,b,h,n=12)=>prim('c'+[a,b,h,n],()=>new THREE.CylinderGeometry(a,b,h,n));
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
