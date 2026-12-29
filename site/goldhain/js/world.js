// Goldhain: Taverne, Hof mit Portal, goldener Wald
import * as THREE from 'three';
import {paint,treeMat,grassMat,wind,blobMat,blobGeo,quad,blade,Geo,box,cube,ball,cyl,cone,tor,ico,lathe,mat,metal,glow} from './build.js';
import {STATION_X,MENU,GEMS,pick,rnd,clamp} from './data.js';
import {foodGeo,gearGeo} from './chars.js';
const H=Math.PI/2;
export const TABLES=[[-7.5,1.6],[-3.4,1.6],[3.9,1.6],[-7.5,5.5],[-3.4,5.5],[5.2,5.6]];
export const PORTAL={x:27.5,z:3},FORGE={x:12.95,z:-4.7},CAULDRON={x:12.75,z:6.4},ENCH={x:17.75,z:6.75},BOARD={x:19.72,z:-1.35},HALL=19.8,DESK={x:8.5,z:-5},KETTLE={x:-9.7,z:-5.6},JEWEL={x:17.75,z:-6.8};
export const STAND={x:15.95,z:-.65};
// Stockbetten: Mitte, Richtung, Platz davor
export const BUNKS=[{x:7.95,z:7.4,ry:-Math.PI/2,s:[7.9,6.2]},{x:-10.4,z:6.6,ry:0,s:[-9.2,6.6]},{x:10.18,z:7.4,ry:-Math.PI/2,s:[10.1,6.2]},{x:-10.4,z:-.65,ry:0,s:[-9.2,-.65]}];
export const BEDY=[.45,1.5,2.55];
export const hill=(x,z)=>{const r=Math.hypot(x-4,z-8);const s=clamp((r-34)/50,0,1);return s*s*(16+7*Math.sin(x*.07)+6*Math.cos(z*.06+x*.03))};
const pathD=(x,z)=>{let d=z>7?Math.abs(x+Math.sin(z*.16)*1.4*clamp((z-14)/10,0,1)):99;if(x>19&&x<29)d=Math.min(d,Math.abs(z-3)+.2);return d};
function glowTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.42)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
export function makeWorld(low){
 const scene=new THREE.Scene();scene.fog=new THREE.Fog('#f2c98c',46,150);
 const gt=glowTex(),ups=[],stages=[];
 const halo=(x,y,z,c,s,o=.6)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(x,y,z);m.scale.setScalar(s);scene.add(m);return m};
 // Himmel
 const sky=new THREE.Mesh(new THREE.SphereGeometry(230,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 p;uniform float t;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 a){return n(a)*.55+n(a*2.1)*.28+n(a*4.3)*.17;}
  void main(){float y=max(p.y,0.);vec3 c=mix(vec3(1.05,.70,.34),vec3(.34,.62,.84),smoothstep(0.,.42,y));c=mix(c,vec3(.08,.27,.6),smoothstep(.35,1.,y));float s=max(dot(p,normalize(vec3(-.55,.26,-.75))),0.);c+=vec3(1.,.62,.25)*(pow(s,7.)*.4+pow(s,260.)*1.6);vec2 q=p.xz/(y+.16)*1.3+t*.006;float k=smoothstep(.5,.78,fb(q))*smoothstep(.02,.2,y);c=mix(c,mix(vec3(1.,.86,.66),vec3(1.,.97,.9),fb(q+.2)),k*.85);gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));scene.add(sky);
 const hemi=new THREE.HemisphereLight('#ffe9c4','#7a5a34',1.05);scene.add(hemi);
 const sun=new THREE.DirectionalLight('#ffd293',3.1);sun.position.set(-20,32,24);sun.target.position.set(8,0,4);sun.castShadow=true;sun.shadow.mapSize.setScalar(low?1024:2048);
 Object.assign(sun.shadow.camera,{left:-34,right:34,top:26,bottom:-26,near:5,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
 const rim=new THREE.DirectionalLight('#8fc0ff',.55);rim.position.set(18,14,-20);scene.add(rim);
 // Boden
 {const g=new THREE.PlaneGeometry(240,240,150,150);g.rotateX(-H);const p=g.attributes.position,c=[],C=new THREE.Color(),A=new THREE.Color('#8d9a35'),B=new THREE.Color('#c9a53a'),D=new THREE.Color('#a97a48'),F=new THREE.Color('#d8922c');
  for(let i=0;i<p.count;i++){const x=p.getX(i)+4,z=p.getZ(i)+8;p.setXYZ(i,x,hill(x,z)-.05,z);const n=.5+.5*Math.sin(x*.31+Math.sin(z*.23)*2)*Math.cos(z*.27);C.copy(A).lerp(B,n*.8);const r=clamp((Math.hypot(x-4,z-8)-40)/40,0,1);C.lerp(F,r*.65);const d=pathD(x,z);C.lerp(D,clamp(1-(d-.7)/1.5,0,.92));C.multiplyScalar(.9+Math.random()*.16);c.push(C.r,C.g,C.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;scene.add(m)}
 // Ferne Berge
 {const g=new Geo();for(let i=0;i<17;i++){const a=-2.9+i*.185*2,r=150+(i%3)*14,h=32+((i*37)%29);g.add(cone(30,h,7),['#a08a86','#b39a84','#8f8a94'][i%3],[4+Math.sin(a)*r,h/2-4,8+Math.cos(a)*r],[0,i,0],1,.1);g.add(cone(9.5,h*.32,7),'#fff1dc',[4+Math.sin(a)*r,h*.84-3.8,8+Math.cos(a)*r],[0,i,0],1,.1)}scene.add(g.mesh(mat,false,false))}
 // ---- Taverne ----
 const S=new Geo(),I=new Geo(),Lm=new Geo(); // Stein/außen, Innen, Leuchtendes
 for(let x=-11;x<HALL;x+=.62){const z1=x>11.2?5.2:8;let z=x>11.2?-2.9:-8;while(z<z1){const l=Math.min(rnd(2.2,4.4),z1-z);I.add(cube(1,1,1),pick(['#a8703c','#9a6334','#b57c45','#8f5a2f','#a56b3a']),[x+.31,0,z+l/2],[0,0,0],[.6,.12,l-.03],0,.12);z+=l}}
 S.add(cube(31.6,.1,16.8),'#4a2f1a',[4.4,-.03,0]);
 // Werkstattboden aus Steinplatten
 for(let x=11.45,k=0;x<HALL+.1;x+=1.05,k++)for(let z=-8+(k%2)*-.5;z<8;z+=1.05){const a=Math.max(-8,z),b=Math.min(8,z+1.05),zc=(a+b)/2;if(b-a>.15&&(zc<-2.75||zc>5.05))I.add(cube(1.02,.12,b-a-.03),pick(['#8d8273','#9a8f7e','#7f7567','#a3977f']),[x+.52,0,(a+b)/2],[0,0,0],1,0,.1)}
 for(const z of[-2.9,5.2])I.add(cube(8.6,.045,.3),'#6b4022',[15.5,.05,z],[0,0,0],1,0);for(const z of[-5.45,6.6])I.add(cube(.3,.045,z<0?5.1:2.8),'#6b4022',[11.3,.05,z],[0,0,0],1,0);I.add(cube(.5,.05,3),'#6b4022',[20,.05,3],[0,0,0],1,0);
 // Teppich
 I.add(cube(2.3,.03,11),'#8e2a26',[0,.075,2.2],[0,0,0],1,0);for(const s of[-1,1])I.add(cube(.14,.035,11),'#e2ac45',[s*1.02,.077,2.2],[0,0,0],1,0);for(let z=-2.4;z<7.5;z+=1.3)I.add(cube(.5,.035,.5),'#c98a35',[0,.077,z],[0,.785,0],1,0);
 // Wände: Sockel bleibt, Oberteil verschwindet zur Kamera hin
 const walls=[];const TIM='#5b3519',PL=['#f0ddb4','#ead3a4','#f4e4c0'];
 const wall=(ax,pos,from,to,gaps,nx,nz,win)=>{const U=new Geo();const put=(G,g,c,u,y,rot=0,s=1,o=0,j=0)=>G.add(g,c,ax==='x'?[u,y,pos+o*nz]:[pos+o*nx,y,u],ax==='x'?[0,0,rot]:[0,H,-rot],s,.18,j);
  // Wand lückenlos in Stücke zwischen den Türen teilen
  const seg=[];let a=from;for(const g of gaps){seg.push([a,g[0]]);a=g[1]}seg.push([a,to]);
  for(const[p,q]of seg){const L=q-p,m=(p+q)/2;put(S,cube(L,1,.4),'#7d7365',m,.5);
   const ns=Math.max(1,Math.round(L/.72)),w=L/ns;for(let r=0;r<3;r++){const y=.17+r*.31;if(r%2)for(let i=0;i<=ns;i++){const e=i===0||i===ns,c=e?(i?q-w/4:p+w/4):p+i*w;put(S,box((e?w/2:w)-.02,.3,.52,.06),pick(['#9a8f80','#857b6e','#a89c8a','#8f8272']),c,y,0,1,0,.12)}else for(let i=0;i<ns;i++)put(S,box(w-.02,.3,.52,.06),pick(['#9a8f80','#857b6e','#a89c8a','#8f8272']),p+(i+.5)*w,y,0,1,0,.12)}
   const n=Math.max(1,Math.round(L/2.2)),W2=L/n;put(U,cube(L,3.5,.18),pick(PL),m,2.65);put(U,cube(L,.24,.4),TIM,m,1.03);
   for(let i=0;i<=n;i++)put(U,cube(.26,3.4,.34),TIM,clamp(p+i*W2,p+.13,q-.13),2.6);
   for(let i=0;i<n;i++){const mid=p+(i+.5)*W2;if(win(mid)&&W2>1.5){put(U,cube(1.2,1.4,.26),TIM,mid,2.7);W.push([ax,pos,mid,nx,nz])}else if(W2>1.2){const an=Math.atan2(2.9,W2-.3);put(U,cube(Math.hypot(2.9,W2-.3),.18,.26),TIM,mid,2.62,(i%2?1:-1)*an)}}}
  put(U,cube(to-from+.4,.3,.42),TIM,(from+to)/2,4.25);
  for(const g of gaps){const w=g[1]-g[0],m=(g[0]+g[1])/2;put(U,cube(w+.5,.34,.5),TIM,m,3.45);put(U,cube(w,.62,.18),PL[0],m,3.92);for(const e of g){put(U,cube(.3,3.4,.52),TIM,e,1.7)}for(const k of[0,1])put(U,cube(.9,.16,.3),TIM,k?g[1]-.45:g[0]+.45,3.12,k?.75*-1:.75)}
  const mm=U.mesh();scene.add(mm);const w={m:mm,ax,pos,s:ax==='x'?nz:nx};walls.push(w);return w};
 const W=[],E=HALL+.2;
 wall('x',-8.2,-11,HALL,[],0,-1,()=>false);wall('z',-11.2,-8,8,[],-1,0,z=>z>-3.2&&z<1.6);wall('x',8.2,-11,HALL,[[-1.6,1.6]],0,1,x=>x<-1.6&&x>-9||x>3.5&&x<6.2||x>17.8);wall('z',E,-8,8,[[1.5,4.5]],1,0,z=>z<-3||z>4);
 // Eckpfosten und Abschluss unter dem Dach schließen alle Fugen
 for(const x of[-11.2,11.2,E])for(const z of[-8.2,8.2]){S.add(box(.64,1.05,.64,.06),'#857b6e',[x,.52,z]);S.add(cube(.44,3.5,.44),TIM,[x,2.7,z])}
 for(const z of[-8.2,8.2])S.add(cube(E+11.6,.95,.22),'#5b3519',[(E-11.2)/2,4.75,z]);
 for(const[ax,pos,u,nx,nz]of W){const g=new Geo();for(const o of[-1,1])g.add(cube(1,1.2,.02),'#ffd98a',ax==='x'?[u,2.7,pos+o*.14]:[pos+o*.14,2.7,u],[0,ax==='x'?0:H,0],1,.25);const w=walls.find(w=>w.ax===ax&&w.pos===pos);w.m.add(g.mesh(glow,false,false));const k=new Geo();for(const o of[-1,1]){k.add(cube(.06,1.2,.05),TIM,ax==='x'?[u,2.7,pos+o*.15]:[pos+o*.15,2.7,u]);k.add(cube(1,.06,.05),TIM,ax==='x'?[u,2.7,pos+o*.15]:[pos+o*.15,2.7,u],[0,ax==='x'?0:H,0])}w.m.add(k.mesh(mat,false,false))}
 // Rückwand-Deko
 const back=walls[0].m,D=new Geo();
 D.add(box(16.3,.1,.42,.03),'#6b4022',[-.95,2.55,-7.85]);D.add(box(16.3,.1,.42,.03),'#6b4022',[-.95,3.3,-7.85]);for(let x=-8.6;x<7;x+=2.5)for(const y of[2.42,3.17])D.add(cube(.1,.2,.36),TIM,[x,y,-7.9]);
 for(let x=-9;x<7;x+=.36){const y=x*7%2>0?2.4:3.15,c=pick(['#7a2f2a','#3f6a4a','#c98a2a','#d9cdb0','#4a6a86','#8a4a22']);if(Math.random()<.85){D.add(cyl(.09,.1,.32,8),c,[x,2.76,-7.85]);D.add(cyl(.035,.05,.14,6),c,[x,2.97,-7.85])}if(Math.random()<.7){D.add(ball(.13,8),pick(['#b5703a','#d9b27a','#8f8272']),[x,3.46,-7.85],[0,0,0],[1,1.1,1]);}}
 // Wappen
 D.add(box(1.4,1.5,.14,.12),'#8e2a26',[9.35,3.5,-8.02]);D.add(box(1.15,1.25,.16,.1),'#e2ac45',[9.35,3.5,-8.0]);D.add(cyl(.26,.28,.55,10),'#f6d27a',[9.35,3.45,-7.91],[0,0,0],[1,1,.3]);D.add(ball(.28,8),'#fffaf0',[9.35,3.8,-7.91],[0,0,0],[1.1,.55,.4]);D.add(tor(.17,.05),'#f6d27a',[9.7,3.45,-7.91]);
 const dm=D.mesh();back.add(dm);
 // Stationen (Regal hinter dem Tresen)
 I.add(box(16.1,.95,1,.05),'#7a4a28',[-.45,.5,-7.4]);I.add(box(16.2,.1,1.12,.04),'#b57c45',[-.45,1.0,-7.4]);for(let x=-8.6;x<7.4;x+=.95)I.add(cube(.05,.8,.04),'#5b3519',[x,.5,-6.84]);
 const st=MENU.map((m,i)=>{const g=new Geo(),x=STATION_X[i],z=-7.3;
  if(['bier','met','wein','schnaps','bock'].includes(m.id)){const c={bier:'#a8703c',met:'#b98336',wein:'#74402c',schnaps:'#5a3a30',bock:'#3f2a22'}[m.id];g.add(lathe([[0,-.55],[.4,-.55],[.5,-.2],[.52,0],[.5,.2],[.4,.55],[0,.55]],14),c,[x,1.62,z-.08],[H,0,0],1,.1);for(const k of[-.4,-.16,.16,.4])g.add(tor(.5-Math.abs(k)*.2,.03,6.3,16),'#c9a04a',[x,1.62,z-.08+k]);g.add(cyl(.035,.035,.24,6),'#e2b04a',[x,1.4,z+.55],[H,0,0]);g.add(cube(.05,.16,.05),'#e2b04a',[x,1.5,z+.6]);for(const k of[-1,1])g.add(cube(.14,.24,.9),'#5b3519',[x+k*.34,1.14,z-.08],[0,0,k*.4]);foodGeo(m.id,g,x+.45,1.05,z+.42)}
  else if(m.id==='eintopf'){g.add(lathe([[0,0],[.34,.03],[.45,.25],[.42,.5],[.47,.56]],14),'#4a4642',[x,1.05,z]);g.add(cyl(.42,.42,.03,14),'#b5622a',[x,1.52,z]);g.add(cyl(.025,.025,.8,6),'#b57c45',[x+.15,1.8,z],[0,0,-.4]);for(let k=0;k<7;k++)g.add(ico(.07,0),pick(['#e98a2c','#e8d28a','#6d9a3b']),[x+Math.cos(k)*.25,1.54,z+Math.sin(k)*.25])}
  else{g.add(box(1.08,.06,.8,.02),'#d8a763',[x,1.08,z]);for(let k=0;k<(m.id==='braten'?1:4);k++)foodGeo(m.id,g,x+(m.id==='braten'?0:(k%2-.5)*.48),1.11+(m.id==='brot'&&k>2?.12:0),z+(m.id==='braten'?0:((k>>1)-.5)*.4));if(m.id==='braten'){g.add(ball(.32,10),'#a5522a',[x,1.36,z],[0,.4,0],[1.3,.8,.9]);g.add(cyl(.04,.04,.4,6),'#f3ead6',[x+.45,1.45,z],[0,0,1.2])}}
  const o=g.mesh();o.visible=false;scene.add(o);return o});
 // Tresen
 I.add(box(13.6,1.05,.75,.04),'#8a5429',[-1.7,.58,-4.2]);I.add(box(14,.13,1.1,.05),'#c98f52',[-1.7,1.14,-4.2]);for(let x=-8.2;x<5;x+=1.1)I.add(box(.85,.7,.05,.03),'#a56b3a',[x+.05,.6,-3.82]);I.add(cyl(.045,.045,13.6,8),'#d9a742',[-1.7,.2,-3.68],[0,0,H]);
 for(const x of[-8.1,-5,1.1,4.6]){I.add(cyl(.09,.13,.06,8),'#d9a742',[x,1.24,-4.35]);I.add(cyl(.04,.04,.22,6),'#fff2d0',[x,1.36,-4.35]);Lm.add(cone(.035,.13,6),'#ffcf5e',[x,1.54,-4.35]);halo(x,1.55,-4.35,'#ffb04a',1.1,.5)}
 // Braukessel
 {const k=KETTLE,g=new Geo();g.add(lathe([[0,.35],[.5,.38],[.95,.8],[1,1.3],[.8,1.75],[.35,2.1],[.2,2.6],[.16,3.3]],20),'#d07a3e',[k.x,0,k.z],[0,0,0],1,.35);for(const y of[.85,1.4])g.add(tor(1,.05,6.3,24),'#f2b46a',[k.x,y,k.z],[H,0,0]);g.add(cyl(.12,.12,1.2,8),'#c56c34',[k.x-.5,3.2,k.z],[0,0,1.2]);g.add(cyl(.3,.3,.08,14),'#f2b46a',[k.x+.55,1.72,k.z+.45],[.5,0,-.7]);scene.add(g.mesh(metal));for(let i=0;i<10;i++)S.add(box(.55,.36,.4,.08),pick(['#857b6e','#6f665b']),[k.x+Math.sin(i*.63)*.85,.18,k.z+Math.cos(i*.63)*.85],[0,i*.63,0]);Lm.add(ball(.4,8),'#ff8a2a',[k.x,.25,k.z])}
 const brewLight=halo(KETTLE.x+.7,.4,KETTLE.z+.8,'#ff8a30',2.4,.5);
 const steam=[];for(let i=0;i<7;i++){const s=halo(KETTLE.x,3,KETTLE.z,'#fff0d8',.8,0);s.material.blending=THREE.NormalBlending;s.userData.p=i/7;steam.push(s)}
 // Kamin
 I.add(box(1.1,2.2,2.8,.1),'#8f8272',[-10.6,1.1,3.6]);I.add(cube(.5,1.3,1.6),'#1d120c',[-10.2,.72,3.6],[0,0,0],1,0);I.add(box(1.4,.2,3.1,.05),'#6b4022',[-10.5,2.3,3.6]);I.add(box(.8,2.05,2.1,.05),'#9a8f80',[-10.72,3.4,3.6]);I.add(box(.1,.8,1.1,.04),'#6b4022',[-10.28,3.25,3.6]);I.add(cyl(.32,.32,.06,18),'#e2ac45',[-10.22,3.25,3.6],[0,0,H]);for(let i=0;i<12;i++)I.add(box(.3,.26,.5,.06),pick(['#a89c8a','#7d7365']),[-10.02,.16+(i%6)*.33,3.6+(i<6?-1.15:1.15)]);for(const k of[-.3,.1,.4])I.add(cyl(.1,.1,.9,7),'#5b3519',[-10,.2,3.6+k*.6],[H,0,k]);
 for(const[z,h]of[[3.2,.6],[3.6,.9],[3.95,.55]]){Lm.add(cone(.2,h,7),'#ff9a2e',[-9.98,.2+h/2,z]);Lm.add(cone(.1,h*.6,6),'#ffe28a',[-9.9,.2+h*.3,z])}
 const fire=halo(-9.7,.8,3.6,'#ff8a30',4.2,.6);const fl=new THREE.PointLight('#ff9a45',26,11,1.8);fl.position.set(-9.2,1.5,3.6);scene.add(fl);
 // Tische
 const tables=TABLES.map(([x,z],i)=>{const g=new Geo();g.add(cyl(1.02,.98,.13,18),'#b57c45',[x,.92,z],[0,0,0],1,.15);g.add(tor(1.0,.045,6.3,24),'#6b4022',[x,.92,z],[H,0,0]);g.add(cyl(.17,.24,.85,8),'#6b4022',[x,.46,z]);for(let k=0;k<4;k++){const a=k*H+.785;g.add(box(.55,.12,.18,.04),'#6b4022',[x+Math.cos(k*H)*.3,.1,z+Math.sin(k*H)*.3],[0,-k*H,0]);const sx=x+Math.cos(a)*1.45,sz=z+Math.sin(a)*1.45;g.add(cyl(.29,.27,.1,12),'#a56b3a',[sx,.5,sz]);for(let q=0;q<3;q++)g.add(cyl(.045,.05,.48,6),'#5b3519',[sx+Math.cos(q*2.1)*.18,.25,sz+Math.sin(q*2.1)*.18])}g.add(cyl(.1,.12,.05,8),'#d9a742',[x,1.0,z]);g.add(cyl(.045,.045,.2,6),'#fff2d0',[x,1.1,z]);const o=g.mesh();const f=new Geo();f.add(cone(.04,.14,6),'#ffcf5e',[x,1.28,z]);o.add(f.mesh(glow,false,false));const hl=halo(x,1.3,z,'#ffb04a',1.6,.5);scene.remove(hl);o.add(hl);scene.add(o);return o});
 // Stockbetten
 const bunks=BUNKS.map((k,i)=>{const g=new Geo(),r=new THREE.Group();for(const x of[-.48,.48])for(const z of[-1.12,1.12]){g.add(box(.11,3.5,.11,.02),'#5b3519',[x,1.75,z]);g.add(ball(.08,10),'#c9953a',[x,3.54,z])}
  BEDY.forEach(y=>{for(const x of[-.5,.5])g.add(box(.07,.2,2.3,.02),'#7a4a28',[x,y-.12,0]);for(const z of[-1.12,1.12])g.add(box(1,.34,.07,.02),'#7a4a28',[0,y+.02,z]);g.add(box(.94,.16,2.18,.06),'#e9ddc0',[0,y-.06,0]);g.add(box(.7,.13,.38,.06),'#fff8e6',[0,y+.05,-.86]);g.add(box(.96,.08,.5,.03),['#a02a22','#2f5fb0','#5f7a35','#8a4a7a','#c98a2a'][i],[0,y+.05,.82])});
  for(const y of[1.74,2.79])g.add(box(.07,.26,1.5,.02),'#7a4a28',[k.x<0?.5:-.5,y,-.3]);for(let q=0;q<7;q++)g.add(cyl(.025,.025,.42,8),'#a8703c',[k.x<0?.6:-.6,.45+q*.4,.8],[H,0,0]);for(const z of[.6,1])g.add(box(.05,2.9,.05,.01),'#5b3519',[k.x<0?.6:-.6,1.45,z]);
  r.add(g.mesh());const bs=new THREE.Mesh(blobGeo,blobMat);bs.scale.set(1.9,1,3.2);bs.position.y=.09;r.add(bs);
  r.userData.cover=BEDY.map(y=>{const q=new Geo();q.add(ball(.5,18),['#a02a22','#2f5fb0','#5f7a35','#8a4a7a','#c98a2a'][i],[0,y+.3,.42],[0,0,0],[.98,.8,1.45],.35);q.add(box(.95,.09,.2,.04),'#fff3d6',[0,y+.58,-.18],[-.35,0,0]);const m=q.mesh();m.visible=false;r.add(m);return m});
  r.position.set(k.x,0,k.z);r.rotation.y=k.ry;r.visible=false;scene.add(r);return r});
 // Questpult + Tafel
 I.add(box(2.6,1.0,.8,.05),'#7a3f26',[DESK.x,.55,DESK.z]);I.add(box(2.9,.12,1.1,.04),'#b57c45',[DESK.x,1.1,DESK.z]);I.add(box(.8,.02,.55,.005),'#f7e8c0',[DESK.x-.3,1.18,DESK.z],[0,.2,0],1,0);I.add(box(.6,.1,.45,.03),'#4d6a86',[DESK.x+.75,1.21,DESK.z+.05],[0,-.3,0]);I.add(cyl(.07,.09,.12,8),'#22252b',[DESK.x+.25,1.22,DESK.z-.25]);I.add(cone(.03,.42,5),'#fffaf0',[DESK.x+.3,1.45,DESK.z-.25],[0,0,.3]);
 I.add(box(2.7,1.75,.12,.04),'#6b4022',[9.35,1.75,-7.98]);for(let i=0;i<9;i++)I.add(cube(.5,.42,.02),pick(['#f7e8c0','#ecd6a0','#fff3d6']),[8.5+(i%3)*.85+rnd(-.06,.06),1.25+(i/3|0)*.5,-7.9],[0,0,rnd(-.12,.12)],1,0);
 // Decke, Balken, Dach, Kronleuchter
 {const c=new Geo();for(let z=-8;z<8;z+=.64)c.add(cube(31.4,.08,.64),pick(['#7a4e2b','#6f4526','#845632']),[4.4,4.42,z+.32],[0,0,0],1,0,.1);for(let x=-8.4;x<=19;x+=2.8)c.add(cube(.3,.34,16.2),TIM,[x,4.22,0],[0,0,0],1,.35);c.add(cube(31,.3,.34),TIM,[4.4,3.96,0],[0,0,0],1,.35);for(const x of[-5.45,5.9]){c.add(cube(.34,3.9,.34),TIM,[x,1.98,0]);for(const k of[-1,1])c.add(cube(.2,1.3,.2),TIM,[x+k*.42,3.5,0],[0,0,-k*.75])}scene.add(c.mesh());
  const r=new Geo(),an=Math.atan(4.8/9.3),L=Math.hypot(4.8,9.3),nr=15;for(const s of[-1,1])for(let i=0;i<nr;i++){const t=(i+.5)/nr;for(let x=-12.1;x<E+.8;x+=.68)r.add(cube(.66,.1,L/nr*1.35),pick(['#a8452c','#b8553a','#93391f','#b04a30']),[x+.34+(i%2)*.2,4.42+4.8*t+(i%2)*.02,s*9.3*(1-t)],[s*(an+.05),0,0],1,.15,.06)}
  r.add(cube(E+13,.24,.5),'#7d2f1c',[(E-11.2)/2,9.3,0]);for(const q of[-1,1])r.add(cube(E+13,.06,L*1.0),'#5b3519',[(E-11.2)/2,4.36+2.4,q*4.65],[q*an,0,0],1,0);const sh=new THREE.Shape();sh.moveTo(-8.6,0);sh.lineTo(8.6,0);sh.lineTo(0,4.5);const pg=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false});pg.computeBoundingBox();for(const gx of[-11.2,E]){r.add(pg,'#ead3a4',[gx-.1,4.4,0],[0,H,0],1,.15);for(const z of[-5,-2.5,0,2.5,5])r.add(cube(.34,4.3*(1-Math.abs(z)/8.6),.24),TIM,[gx,4.45+2.15*(1-Math.abs(z)/8.6),z])}
  r.add(box(1.3,5.6,1.7,.1),'#857b6e',[-10.4,7.2,3.6]);r.add(box(1.6,.3,2,.06),'#6f665b',[-10.4,10,3.6]);r.add(box(1.4,4.6,1.3,.1),'#857b6e',[FORGE.x+1.5,7,-7]);r.add(box(1.7,.3,1.6,.06),'#6f665b',[FORGE.x+1.5,9.4,-7]);scene.add(r.mesh());
  for(const[x,z]of[[-5.4,2.6],[5,2.6],[15.6,2.9]]){I.add(tor(.8,.06,6.3,22),'#5b3519',[x,3.1,z],[H,0,0]);I.add(cube(1.6,.07,.09),'#5b3519',[x,3.1,z]);I.add(cube(.09,.07,1.6),'#5b3519',[x,3.1,z]);I.add(cyl(.025,.025,1.1,5),'#3d3a44',[x,3.65,z]);for(let k=0;k<6;k++){const a=k*1.047,X=x+Math.cos(a)*.8,Z=z+Math.sin(a)*.8;I.add(cyl(.045,.045,.18,6),'#fff2d0',[X,3.24,Z]);Lm.add(cone(.035,.13,6),'#ffcf5e',[X,3.4,Z])}halo(x,3.35,z,'#ffb04a',3.2,.4)}
  for(const[x,y,z,i]of low?[[0,3.3,1,60],[15.6,3.2,1.5,36]]:[[-5.4,3.2,2,34],[5,3.2,2,34],[-1,3.5,-6,11],[15.6,3.2,2.4,30]]){const l=new THREE.PointLight('#ffc27a',i,17,1.6);l.position.set(x,y,z);scene.add(l)}}
 const interior=[S.mesh(),I.mesh()];scene.add(...interior);
 // ---- Hof ----
 const O=new Geo();
 for(let i=0;i<150;i++){const x=rnd(20.6,29),z=rnd(-1,7),d=pathD(x,z);if(d<1.7)O.add(cyl(rnd(.25,.5),rnd(.3,.52),.1,7),pick(['#a89c8a','#918674','#bcae98']),[x,.0,z],[0,rnd(6),0],1,.2,.08)}
 // Schmiede
 // Vier Werkräume, fließend ins Haus eingebaut: Fachwerkbögen zur Werkstatt, vernagelt bis zum Ausbau
 const bay={};for(const k of['schmiede','alchemie','juwelier','verz']){bay[k]={g:new THREE.Group(),zu:new THREE.Group()};bay[k].g.visible=false;scene.add(bay[k].g,bay[k].zu)}
 const fertig=(k,o,l)=>{bay[k].g.add(o.mesh());if(l)bay[k].g.add(l.mesh(glow,false,false))};
 {const A=new Geo();for(const[z,d]of[[-2.9,-1],[5.2,1]]){const zm=(z+d*8)/2,L=8-Math.abs(z);
   // Trennwand zwischen den Räumen
   A.add(cube(.4,1,L),'#7d7365',[15.6,.5,zm]);for(let r=0;r<3;r++)for(let i=0;i<Math.round(L/.7);i++){const w=L/Math.round(L/.7);A.add(box(.5,.3,w-.02,.05),pick(['#9a8f80','#857b6e','#a89c8a']),[15.6,.17+r*.31,z+d*(i+.5)*w],[0,0,0],1,.15,.1)}
   A.add(cube(.16,3.4,L),PL[0],[15.6,2.65,zm]);A.add(cube(.36,.22,L),TIM,[15.6,1.03,zm]);const n=Math.round(L/1.7);for(let i=0;i<=n;i++)A.add(cube(.3,3.4,.2),TIM,[15.6,2.6,z+d*(.1+(L-.2)*i/n)]);
   // Bögen
   for(const x of[11.55,15.6,19.65]){A.add(cube(.34,4.3,.34),TIM,[x,2.15,z]);A.add(box(.5,.35,.5,.05),'#857b6e',[x,.17,z])}
   A.add(cube(8.4,.36,.36),TIM,[15.6,3.72,z]);for(const[a,b]of[[11.55,15.6],[15.6,19.65]]){for(const q of[0,1])A.add(cube(1.25,.2,.24),TIM,[q?b-.5:a+.5,3.2,z],[0,0,q?-.78:.78]);A.add(cube(b-a-.3,.42,.14),PL[1],[(a+b)/2,4.1,z])}}
  scene.add(A.mesh());
  const info={schmiede:[13.57,-2.9,'Schmiede','Stufe 10'],juwelier:[17.63,-2.9,'Juwelier','Stufe 30'],alchemie:[13.57,5.2,'Alchemie','Stufe 20'],verz:[17.63,5.2,'Verzauberei','Stufe 40']};
  for(const k in info){const[x,z,n,l]=info[k],g=new Geo(),d=z<0?1:-1;for(let i=0;i<9;i++)g.add(box(.42,3.5+rnd(-.05,.05),.07,.015),pick(['#7a5230','#8a5f38','#6b4527']),[x-1.68+i*.42,1.78,z],[0,0,rnd(-.012,.012)],1,.2,.08);for(const y of[.8,2.9])g.add(box(3.7,.2,.07,.02),'#5b3519',[x,y,z+d*.07]);g.add(box(3.9,.2,.06,.02),'#5b3519',[x,1.85,z+d*.075],[0,0,.5]);
   for(let i=0;i<4;i++)g.add(ball(.03,6),'#3d3a44',[x-1.6+i*1.06,2.9,z+d*.12]);const c=document.createElement('canvas');c.width=512;c.height=256;const q=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const dr=()=>{q.fillStyle='#e9d3a0';q.fillRect(0,0,512,256);q.strokeStyle='#6b3f1a';q.lineWidth=12;q.strokeRect(10,10,492,236);q.fillStyle='#5a1f16';q.textAlign='center';q.font='700 86px "Grenze Gotisch",serif';q.fillText(n,256,112);q.font='600 62px "Grenze Gotisch",serif';q.fillText('ab '+l,256,200);t.needsUpdate=true};dr();document.fonts?.load('700 86px "Grenze Gotisch"').then(dr).catch(()=>{});
   const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,.75,.05),new THREE.MeshStandardMaterial({map:t,roughness:.9}));m.position.set(x,1.95,z+d*.16);if(d<0)m.rotation.y=Math.PI;bay[k].zu.add(g.mesh(),m);
   if(x<15){const h=new Geo(),z0=z<0?-8:5.3,L=z<0?5.1:2.7,n=Math.round(L/.42);for(let i=0;i<n;i++)h.add(box(.07,3.9+rnd(-.05,.05),L/n+.005,.015),pick(['#7a5230','#8a5f38','#6b4527']),[11.42,1.97,z0+(i+.5)*L/n],[rnd(-.01,.01),0,0],1,.2,.08);for(const y of[.8,3.1])h.add(box(.07,.2,L,.02),'#5b3519',[11.36,y,z0+L/2]);const m2=m.clone();m2.position.set(11.3,1.95,z0+L/2);m2.rotation.y=-Math.PI/2;bay[k].zu.add(h.mesh(),m2)}}}
 {const{x,z}=FORGE,o=new Geo(),l=new Geo();o.add(box(2.55,1.3,1.8,.1),'#857b6e',[x+1.3,.65,z-2.1]);o.add(box(1.5,1.7,1.2,.08),'#766c60',[x+1.35,3.6,z-2.6]);o.add(box(2.5,.4,1.75,.08),'#6b4022',[x+1.3,2.5,z-2.15]);o.add(box(2.2,.5,1.45,.08),'#5c5349',[x+1.3,2.9,z-2.3]);for(const k of[-1,1])o.add(box(.24,1.1,.3,.05),'#766c60',[x+1.3+k*1.05,1.8,z-1.55]);o.add(box(2.2,1.2,.3,.05),'#3a2c24',[x+1.3,1.85,z-2.85]);o.add(cube(1.6,.12,1.0),'#241610',[x+1.3,1.31,z-1.8],[0,0,0],1,0);for(let i=0;i<18;i++)l.add(ico(.13,0),pick(['#ff7a22','#ffb23e','#ff5a1c']),[x+1.3+rnd(-.65,.65),1.4,z-1.8+rnd(-.35,.35)]);
  o.add(cyl(.42,.48,.6,10),'#6b4022',[x-.4,.3,z]);o.add(box(1.15,.26,.46,.06),'#5c6068',[x-.4,.83,z]);o.add(cone(.2,.55,8),'#5c6068',[x+.35,.85,z],[0,0,-H]);o.add(box(.5,.22,.34,.04),'#4a4e55',[x-.4,.64,z]);
  o.add(cyl(.42,.36,.7,14),'#6b4022',[x+2.1,.35,z+.55]);for(const y of[.15,.55])o.add(tor(.41,.025,6.3,16),'#6f665b',[x+2.1,y,z+.55],[H,0,0]);o.add(cyl(.37,.37,.02,14),'#6fb0c9',[x+2.1,.68,z+.55]);
  o.add(box(1.3,1.2,.1,.03),'#6b4022',[12.25,2.3,-7.95]);for(let i=0;i<3;i++){o.add(cube(.08,.8,.03),TCOLs(i),[11.85+i*.4,2.35,-7.87]);o.add(cube(.22,.06,.06),'#d9a742',[11.85+i*.4,2.0,-7.87])}
  for(let i=0;i<16;i++)o.add(ico(rnd(.1,.17),0),pick(['#26221f','#35302c']),[11.95+rnd(-.25,.3),.1+rnd(.2),z-1.9+rnd(-.5,.5)],[i,i,0]);
  o.add(box(1.0,.08,.4,.02),'#8a5f38',[15.22,1.35,z-.5],[0,H,0]);for(let i=0;i<5;i++)o.add(box(.16,.1,.32,.02),TCOLs(i%3),[15.22,1.44+(i>2?.1:0),z-.85+(i%3)*.32]);for(let i=0;i<4;i++){o.add(cyl(.016,.016,.5,8),'#8a5a32',[15.38,2.25,z-1.0+i*.35]);o.add(i%2?box(.07,.12,.22,.02):tor(.07,.02,4,12),'#7d838c',[15.38,1.98,z-1.0+i*.35],[0,H,0])}
  o.add(cyl(.02,.02,.6,8),'#8a5a32',[x-.25,1.0,z+.1],[0,.5,H]);o.add(box(.13,.12,.24,.02),'#6d737c',[x+.05,1.02,z-.06],[0,.5,0]);fertig('schmiede',o,l)}
 const forgeGlow=halo(FORGE.x+1.3,1.7,FORGE.z-1.6,'#ff7a22',3.4,.65);bay.schmiede.g.add(forgeGlow);const fg=new THREE.PointLight('#ff8433',0,9,1.8);fg.position.set(FORGE.x+1,2.1,FORGE.z-.9);scene.add(fg);
 // Alchemie
 {const{x,z}=CAULDRON,o=new Geo(),l=new Geo();o.add(lathe([[0,0],[.45,.05],[.75,.4],[.72,.8],[.82,.92]],20),'#3d3a44',[x,.3,z]);l.add(cyl(.7,.7,.04,20),'#7be05a',[x,1.06,z]);for(let k=0;k<9;k++)l.add(ball(rnd(.05,.12),8),pick(['#a8f08a','#5fbf40','#c4ffa8']),[x+Math.cos(k*2.4)*rnd(.15,.55),1.09,z+Math.sin(k*2.4)*rnd(.15,.55)],[0,0,0],[1,.5,1]);for(let k=0;k<3;k++)o.add(cyl(.05,.05,.5,6),'#3d3a44',[x+Math.cos(k*2.1)*.5,.2,z+Math.sin(k*2.1)*.5]);for(let k=0;k<6;k++)o.add(cyl(.08,.08,.8,6),'#5b3519',[x+Math.cos(k)*.4,.1,z+Math.sin(k)*.4],[H,k,0]);
  const fl=(X,Y,Z,q=1)=>{const c=pick(['#e2483d','#f0a63a','#5fc26a','#58a8ee','#b06be0']);o.add(ball(.11*q,12),c,[X,Y+.1*q,Z]);o.add(cyl(.038*q,.038*q,.15*q,8),'#e9e2d0',[X,Y+.23*q,Z])};
  o.add(box(1.7,.1,.7,.04),'#b57c45',[14.6,.95,7.55]);for(const k of[-1,1])o.add(cube(.1,.9,.6),'#6b4022',[14.6+k*.72,.45,7.55]);for(let i=0;i<5;i++)fl(14.0+i*.28,1.0,7.45+(i%2)*.2,1.15);o.add(cyl(.12,.08,.1,14),'#d9d2c4',[15.2,1.05,7.4]);o.add(cyl(.02,.03,.2,8),'#d9d2c4',[15.24,1.16,7.4],[0,0,-.5]);
  for(const y of[1.95,2.7]){o.add(box(2.3,.08,.32,.02),'#6b4022',[14.2,y,7.9]);for(let i=0;i<8;i++)Math.random()<.85&&fl(13.25+i*.27,y+.04,7.9,.85)}
  o.add(cyl(.03,.03,3.7,8),'#6b4022',[13.55,3.5,6.3],[0,0,H]);for(let i=0;i<9;i++){const X=11.95+i*.4;o.add(cyl(.01,.01,.22,5),'#c9b28a',[X,3.38,6.3]);o.add(cone(.12,.4,8),pick(['#8fae3a','#c9b03a','#6d9a3b','#a86a9a']),[X,3.1,6.3],[0,i,0])}
  for(let i=0;i<8;i++)o.add(ico(.17,0),pick(['#8fae3a','#c9b03a','#6d9a3b']),[12.1+rnd(-.3,.5),.16,7.6+rnd(-.2,.2)]);fertig('alchemie',o,l)}
 // Juwelier
 {const x=JEWEL.x,z=JEWEL.z,o=new Geo(),l=new Geo();o.add(box(3,.12,1.0,.05),'#6b3f2a',[x,1.0,z]);o.add(box(2.8,.95,.8,.05),'#4a2a3a',[x,.5,z]);for(const k of[-.9,0,.9])o.add(box(.7,.5,.04,.02),'#6b3a5a',[x+k,.55,z+.41]);
  for(const k of[-1,1]){o.add(box(.5,2.6,.08,.03),'#5a2f7a',[x+k*1.55,2.5,-7.9],[0,0,0],1,.4);o.add(box(.52,.12,.1,.02),'#e9b84a',[x+k*1.55,3.75,-7.88])}for(const y of[1.95,2.65]){o.add(box(2.3,.08,.34,.02),'#6b4022',[x,y,-7.9]);for(let i=0;i<7;i++){const q=Object.values(GEMS)[i%4];o.add(box(.2,.08,.2,.02),'#2a1838',[x-1+i*.33,y+.08,-7.88]);l.add(ico(.06,0),q.c,[x-1+i*.33,y+.18,-7.88],[i,i,0],1,.3)}}
  o.add(box(1.0,.05,.55,.02),'#2a1838',[x-.8,1.08,z]);Object.values(GEMS).forEach((q,i)=>{for(let k=0;k<2;k++)l.add(ico(.07,0),q.c,[x-1.15+i*.24,1.17,z-.12+k*.25],[i,k,0],1,.3)});
  o.add(cyl(.2,.24,.16,16),'#5c6068',[x+.4,1.14,z]);o.add(cyl(.05,.05,.3,10),'#8b929b',[x+.4,1.3,z]);o.add(tor(.13,.02,6.3,20),'#ffd769',[x+1.0,1.32,z],[.3,.4,0]);o.add(cyl(.02,.02,.3,8),'#7a5230',[x+1.0,1.12,z]);o.add(cyl(.2,.2,.05,14),'#3a2030',[16.2,.55,z+1.3]);o.add(cyl(.05,.09,.5,8),'#6b4022',[16.2,.28,z+1.3]);
  o.add(cyl(.02,.02,1.2,6),'#3d3a44',[x,3.75,z+.2]);o.add(cone(.3,.2,14),'#e9b84a',[x,3.15,z+.2]);l.add(ball(.1,12),'#ffd473',[x,3.03,z+.2]);fertig('juwelier',o,l);bay.juwelier.g.add(halo(x,3.0,z+.2,'#ffb84a',2.6,.5))}
 // Verzauberkammer
 const kr=new THREE.Group(),ring=new THREE.Group();{const{x,z}=ENCH,o=new Geo(),l=new Geo();o.add(cyl(1.15,1.25,.14,24),'#6d6680',[x,.12,z]);o.add(cyl(.28,.42,.75,8),'#7d7690',[x,.55,z]);o.add(cyl(.62,.5,.12,8),'#8d86a0',[x,.96,z]);l.add(tor(1.02,.03,6.3,36),'#a06bff',[x,.21,z],[H,0,0]);for(let i=0;i<8;i++){const a=i*.785;l.add(cube(.05,.02,.16),'#c9a0ff',[x+Math.cos(a)*.8,.2,z+Math.sin(a)*.8],[0,-a,0],1,0);if(i%2){const X=x+Math.cos(a)*1.0,Z=z+Math.sin(a)*1.0;o.add(cyl(.05,.06,.22,10),'#efe6d2',[X,.3,Z]);l.add(cone(.03,.1,8),'#c58bff',[X,.47,Z])}}
  o.add(box(.3,.05,.4,.02),'#3b2a6a',[x-.32,1.05,z],[0,.4,0]);o.add(box(.26,.04,.36,.01),'#f7e8c0',[x-.32,1.09,z],[0,.4,0]);
  o.add(box(1.5,2.6,.4,.04),'#4a2d1a',[16.55,1.35,7.85]);for(let r=0;r<4;r++){o.add(box(1.4,.05,.42,.01),'#6b4022',[16.55,.35+r*.62,7.8]);for(let i=0;i<9;i++)o.add(box(.11,rnd(.36,.5),.28,.015),pick(['#5a2f7a','#2f4a8a','#7a2f3a','#3a6a4a','#8a6a2a']),[15.95+i*.145,.6+r*.62,7.74],[0,0,rnd(-.06,.06)])}
  for(const k of[-1,1]){o.add(box(.06,2.2,.8,.02),'#3a2a6a',[19.62,2.6,6.7+k*.55]);l.add(tor(.16,.02,6.3,20),'#a06bff',[19.57,2.7,6.7+k*.55],[0,H,0])}fertig('verz',o,l);
  const c=new Geo();c.add(cone(.17,.34,6),'#b98cff',[0,.17,0]);c.add(cone(.17,.26,6),'#8f5cf0',[0,-.13,0],[Math.PI,0,0]);kr.add(c.mesh(glow,false,false));kr.position.set(x,1.65,z);const q=new Geo();for(let i=0;i<6;i++)q.add(ico(.035,0),'#e0c4ff',[Math.cos(i*1.05)*.5,Math.sin(i*2)*.1,Math.sin(i*1.05)*.5],[0,0,0],1,0);ring.add(q.mesh(glow,false,false));ring.position.copy(kr.position);bay.verz.g.add(kr,ring,halo(x,1.6,z,'#a06bff',2.6,.32))}
 const vl=new THREE.PointLight('#9a6bff',0,8,1.7);vl.position.set(ENCH.x,2,ENCH.z-.4);scene.add(vl);
 const sparks=[];for(let i=0;i<14;i++){const k=halo(FORGE.x+1.3,1.5,FORGE.z-1.6,'#ffb04a',.09,.9);k.userData={p:i/14,x:rnd(-.5,.5),z:rnd(-.2,.3)};bay.schmiede.g.add(k);sparks.push(k)}
 const cg=halo(CAULDRON.x,1.4,CAULDRON.z,'#8cf060',2.2,.3);bay.alchemie.g.add(cg);
 // Portal
 const po=new Geo(),px=PORTAL.x,pz=PORTAL.z;
 for(let i=0;i<=16;i++){const a=-.35+i*(Math.PI+.7)/16,r=2.35;po.add(box(.85,.72,.62,.12),pick(['#8d8794','#a39ba6','#79737f']),[px,2.3+Math.sin(a)*r,pz+Math.cos(a)*r],[-a+H*0,0,0],1,.2,.08)}
 for(const s of[-1,1]){po.add(box(1.3,1.1,1.2,.15),'#79737f',[px,.4,pz+s*2.45]);po.add(cone(.35,1.3,5),'#8d8794',[px,1.5,pz+s*3.0],[s*.25,0,0])}
 po.add(cyl(2.9,3.2,.22,24),'#918a96',[px-.3,.06,pz]);po.add(cyl(2.3,2.5,.2,24),'#a39ba6',[px-.4,.2,pz]);scene.add(po.mesh());
 const run=new Geo();for(let i=1;i<16;i+=2){const a=-.35+i*(Math.PI+.7)/16;run.add(cube(.04,.3,.12),'#ffffff',[px-.44,2.3+Math.sin(a)*2.35,pz+Math.cos(a)*2.35],[-a,0,0],1,0);run.add(cube(.04,.08,.28),'#ffffff',[px-.44,2.3+Math.sin(a)*2.35,pz+Math.cos(a)*2.35],[-a+.5,0,0],1,0)}
 const runM=new THREE.MeshBasicMaterial({color:'#6ff0d0'});scene.add(run.mesh(runM,false,false));
 const pu={t:{value:0},c:{value:new THREE.Color('#35e0b8')},p:{value:0}};
 const disc=new THREE.Mesh(new THREE.CircleGeometry(2.05,48),new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,uniforms:pu,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float t,p;uniform vec3 c;void main(){float r=length(u),a=atan(u.y,u.x);float s=sin(a*3.+r*9.-t*2.6)+.6*sin(a*5.-r*14.+t*1.7)+.4*sin(r*22.-t*5.);s=s*.25+.5;vec3 k=mix(c*.16,c,s);k+=vec3(1.)*pow(s,6.)*.4+c*smoothstep(.65,1.,r)*.7+vec3(1.)*exp(-r*r*7.)*(.15+p);gl_FragColor=vec4(k,.96);
 #include <colorspace_fragment>
 }`}));disc.position.set(px,2.3,pz);disc.rotation.y=-H;scene.add(disc);
 const pg=halo(px-.6,2.3,pz,'#3fe8c0',8.5,.4);const pl=new THREE.PointLight('#4ff0cc',30,13,1.7);pl.position.set(px-2,2.4,pz);scene.add(pl);
 const parts=[];for(let i=0;i<22;i++){const s=halo(px,2,pz,'#9ffbe4',.28,.8);s.userData={a:rnd(6.3),r:rnd(.3,2),p:Math.random()};parts.push(s)}
 let pulse=0,dark=0;
 // Friedhof, Zaun, Schild, Laternen, Dorf
 for(let x=-14;x<=-5;x+=.9)for(const z of[12.6,19.4])O.add(box(.14,.85,.08,.02),'#7a5230',[x,.4,z]);for(let z=12.6;z<=19.4;z+=.9)O.add(box(.08,.85,.14,.02),'#7a5230',[-14,.4,z]);O.add(box(9,.08,.06,.02),'#6b4022',[-9.5,.55,12.6]);O.add(box(9,.08,.06,.02),'#6b4022',[-9.5,.55,19.4]);
 O.add(box(.8,.35,.8,.08),'#a39ba6',[-13,.17,13.7]);O.add(box(.3,1.6,.3,.05),'#b5adb8',[-13,1.1,13.7]);O.add(box(1,.26,.28,.05),'#b5adb8',[-13,1.45,13.7]);
 for(const[x,z]of[[2.6,11],[-2.6,16],[2.8,21.5],[21.6,-.6],[24.4,7.4]]){O.add(cyl(.07,.1,2.5,7),'#4a3524',[x,1.25,z]);O.add(box(.42,.09,.42,.02),'#4a3524',[x,2.95,z]);O.add(cube(.34,.05,.34),'#4a3524',[x,2.5,z]);Lm.add(cube(.24,.36,.24),'#ffd473',[x,2.72,z],[0,0,0],1,0);halo(x,2.72,z,'#ffb84a',2.2,.55)}
 // Weidezaun ums Gelände
 {const post=(x,z)=>O.add(box(.16,1.15,.16,.03),'#7a5230',[x,.5+hill(x,z),z]);for(const X of[-15.9,31.6]){for(let z=-9;z<=40;z+=2.4)post(X,z);for(const y of[.45,.85])O.add(cube(.07,.12,49.5),'#8a6038',[X,y,15.5])}for(const[a,b,z]of[[-15.9,-2.6,40.4],[2.6,31.6,40.4],[-15.9,-11.6,-9.2],[20.6,31.6,-9.2]]){for(let x=a;x<=b;x+=2.2)post(x,z);for(const y of[.45,.85])O.add(cube(b-a,.12,.07),'#8a6038',[(a+b)/2,y,z])}}
 // Ausbaustufen: erscheinen, wenn das Wirtshaus wächst
 {const G=()=>new Geo(),add=(l,g,gl)=>{const o=g.mesh();if(gl)o.add(gl.mesh(glow,false,false));o.visible=false;scene.add(o);stages.push([l,o])};
  // 2 Blumenkästen, Bänke
  let g=G();for(const x of[-8,-3.6,4.8,18.6]){g.add(box(1.4,.26,.3,.04),'#7a4a28',[x,1.75,8.5]);for(let i=0;i<9;i++)g.add(ico(.1,0),pick(['#e2483d','#ffcf52','#f2efe0','#e27aa0']),[x-.55+i*.14,1.95+rnd(.06),8.5+rnd(-.06,.06)]);for(let i=0;i<6;i++)g.add(ico(.1,0),'#6d9a3b',[x-.5+i*.2,1.87,8.56])}for(const x of[-7,7.6]){g.add(box(2.2,.1,.5,.03),'#a8703c',[x,.5,9.3]);for(const k of[-.9,.9])g.add(box(.12,.5,.45,.03),'#6b4022',[x+k,.25,9.3])}add(2,g);
  // 5 Wimpelkette und Biergarten
  g=G();for(let i=0;i<30;i++){const t=i/29,x=-10.5+t*30,y=4.0-Math.sin(t*Math.PI*3%Math.PI)*.45;g.add(cone(.17,.34,3),['#a02a22','#f2c04a','#2f5fb0'][i%3],[x,y,9.7],[Math.PI,0,0],[1,1,.2])}for(const[x,z]of[[7.5,12.5],[9.6,16]]){g.add(box(2.6,.12,1,.03),'#b57c45',[x,.85,z]);for(const k of[-1,1]){g.add(box(2.6,.09,.35,.02),'#a8703c',[x,.48,z+k*.85]);for(const q of[-1,1])g.add(box(.1,.48,.3,.02),'#6b4022',[x+q*1.1,.24,z+k*.85])}for(const q of[-1,1])g.add(box(.12,.85,.8,.02),'#6b4022',[x+q*1.1,.42,z]);foodGeo('bier',g,x-.5,.91,z);foodGeo('brot',g,x+.4,.91,z)}add(5,g);
  // 10 Dachgauben
  g=G();let l=G();for(const x of[-6,0,6,14.5]){g.add(box(2,1.9,2.6,.05),'#ead3a4',[x,6.4,5.6]);for(const k of[-1,1]){g.add(cube(.16,1.9,.2),TIM,[x+k*.95,6.4,6.9]);g.add(cube(1.6,.14,3.4),'#a8452c',[x+k*.62,7.72,5.6],[0,0,-k*.72])}g.add(cube(2,.16,.2),TIM,[x,7.3,6.9]);g.add(cube(2,.16,.2),TIM,[x,5.6,6.9]);l.add(cube(.9,.95,.06),'#ffd98a',[x,6.45,6.93]);g.add(cube(.07,.95,.1),TIM,[x,6.45,6.96]);g.add(cube(.9,.07,.1),TIM,[x,6.45,6.96])}add(10,g,l);
  // 15 Trophäen und Banner innen
  g=G();for(const z of[-.6,3]){g.add(box(.05,1.25,1.0,.02),'#a02a22',[11.2,3.4,z],[0,0,0],1,.35);g.add(box(.09,.1,1.15,.02),'#f2c04a',[11.2,4.02,z]);g.add(cyl(.24,.24,.08,18),'#f2c04a',[11.2,3.45,z],[0,0,H]);for(const k of[-.3,0,.3])g.add(cone(.16,.22,3),'#a02a22',[11.2,2.7,z+k],[Math.PI,0,0],[.2,1,1])}for(const x of[-10.6,-3.35,1.2,7.6]){g.add(box(.7,.85,.1,.12),'#6b4022',[x+1.0,3.35,8.0]);g.add(ball(.2,14),'#8a5a32',[x+1,3.35,7.8],[0,0,0],[1,1,1.3]);for(const k of[-1,1]){g.add(cone(.04,.5,8),'#efe0bf',[x+1+k*.25,3.7,7.8],[0,0,-k*.6]);g.add(cone(.03,.28,8),'#efe0bf',[x+1+k*.4,3.72,7.8],[0,0,-k*1.2])}}add(15,g);
  // 20 Bierbrunnen
  g=G();g.add(cyl(1.5,1.6,.55,20),'#a39ba6',[7.5,.27,21]);g.add(cyl(1.3,1.3,.06,20),'#5fb0cf',[7.5,.54,21]);g.add(cyl(.2,.28,1.5,12),'#b5adb8',[7.5,1,21]);g.add(cyl(.75,.3,.25,18),'#a39ba6',[7.5,1.75,21]);g.add(cyl(.65,.65,.04,18),'#7fc6de',[7.5,1.88,21]);g.add(cyl(.2,.22,.45,14),'#f2b84a',[7.5,2.15,21]);g.add(ball(.2,12),'#fff6dd',[7.5,2.4,21],[0,0,0],[1.1,.5,1.1]);add(20,g);
  // 45 goldene Dachzier
  g=G();for(const x of[-12,-6,0,6,12,20]){g.add(cone(.16,1.3,10),'#f2c04a',[x,10,0]);g.add(ball(.2,12),'#ffd769',[x,9.5,0])}for(const k of[-1,1])g.add(tor(.5,.09,4.4,18),'#f2c04a',[k<0?-12.2:E+1,9.7,0],[0,0,1]);add(45,g);
 }
 // Handwerkstisch und Auftragsbrett
 const markt=new THREE.Group();markt.visible=false;scene.add(markt);const zettel=[];
 {const{x,z}=STAND,g=new Geo(),l=new Geo();g.add(box(3.5,.12,1.05,.05),'#b57c45',[x,1.0,z]);g.add(box(3.3,.95,.8,.04),'#7a4a28',[x,.5,z]);for(let i=0;i<4;i++)g.add(box(.7,.62,.05,.02),'#94602f',[x-1.2+i*.8,.55,z+.4]);g.add(cube(1.2,.02,1.1),'#8e2a26',[x,1.07,z],[0,0,0],1,0);for(const k of[-1,1]){g.add(cube(.05,.025,1.1),'#e2ac45',[x+k*.55,1.07,z],[0,0,0],1,0);g.add(cube(1.2,.26,.02),'#8e2a26',[x,.93,z+k*.54],[0,0,0],1,.2)}
  g.add(cyl(.02,.02,1.2,6),'#3d3a44',[x-1.35,3.7,z]);g.add(cyl(.02,.02,1.2,6),'#3d3a44',[x+1.35,3.7,z]);for(const k of[-1,1]){g.add(cone(.24,.16,8),'#4a3524',[x+k*1.35,3.12,z]);l.add(cube(.17,.24,.17),'#ffd473',[x+k*1.35,2.94,z],[0,0,0],1,0);markt.add(halo(x+k*1.35,2.94,z,'#ffb84a',1.9,.5))}
  g.add(box(.3,.05,.22,.02),'#e9b84a',[x+1.4,1.09,z+.1]);g.add(cyl(.05,.05,.26,8),'#e9b84a',[x+1.4,1.2,z+.1]);markt.add(g.mesh(),l.mesh(glow,false,false));const b=new THREE.Mesh(blobGeo,blobMat);b.scale.set(4.9,1,2.6);b.position.set(x,.1,z);markt.add(b);
  const B=new Geo(),bx=BOARD.x,bz=BOARD.z;B.add(box(.12,1.75,2.5,.03),'#6b4022',[bx,1.95,bz]);B.add(box(.08,1.5,2.24,.02),'#c79a5e',[bx-.05,1.95,bz]);B.add(box(.34,.12,2.8,.03),'#5b3519',[bx-.08,2.9,bz]);B.add(box(.4,.06,3,.02),'#a8452c',[bx-.1,2.99,bz],[0,0,.18]);markt.add(B.mesh());
  for(let i=0;i<12;i++){const q=new Geo(),y=2.45-Math.floor(i/4)*.5,Z=bz+.82-(i%4)*.55;q.add(cube(.015,.4,.4),pick(['#f7e8c0','#efdcaa','#fff3d6']),[0,0,0],[rnd(-.1,.1),0,0],1,.05);for(let k=0;k<3;k++)q.add(cube(.018,.025,.26-k*.05),'#7a5a3a',[-.002,.08-k*.08,0],[0,0,0],1,0);q.add(ball(.025,8),'#c2362a',[-.02,.16,0]);const m=q.mesh(undefined,false);m.position.set(bx-.1,y,Z);m.visible=false;markt.add(m);zettel.push(m)}}
 let fgOn=0;const aus=new THREE.Group();scene.add(aus);
 // Schild
 O.add(cyl(.12,.15,3.9,8),TIM,[4.6,1.95,12]);O.add(box(2.6,.16,.16,.03),TIM,[3.6,3.6,12]);
 {const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d');const draw=()=>{x.fillStyle='#7a2f22';x.fillRect(0,0,512,320);x.strokeStyle='#f0c45a';x.lineWidth=14;x.strokeRect(16,16,480,288);x.fillStyle='#ffe2a0';x.textAlign='center';x.font='700 104px "Grenze Gotisch",serif';x.fillText('Goldhain',256,140);x.font='600 82px "Grenze Gotisch",serif';x.fillText('Brauerei',256,238);t.needsUpdate=true};const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;draw();document.fonts?.load('700 90px "Grenze Gotisch"').then(draw).catch(()=>{});const m=new THREE.Mesh(new THREE.BoxGeometry(2.3,1.44,.12),[0,0,0,0,1,1].map(k=>k?new THREE.MeshStandardMaterial({map:t,roughness:.8}):new THREE.MeshStandardMaterial({color:'#5b3519'})));m.position.set(3.3,2.7,12);m.castShadow=true;scene.add(m);ups.push(t=>m.rotation.x=Math.sin(t*1.1)*.05)}
 // Fässer/Kisten draußen
 for(const[x,z,k]of[[-3.4,9.6,0],[-4.4,9.5,0],[-3.9,10.3,0],[21.2,-2.2,0],[21.3,-3.3,1],[21.2,6.6,1],[4.2,9.5,1]])k?(O.add(box(.9,.85,.9,.05),'#b57c45',[x,.42,z],[0,x,0]),O.add(box(.98,.1,.98,.02),'#7a4a28',[x,.8,z],[0,x,0])):(O.add(lathe([[0,0],[.34,0],[.44,.35],[.45,.5],[.44,.65],[.34,1],[0,1]],12),'#a8703c',[x,0,z]),O.add(tor(.43,.03,6.3,14),'#6f665b',[x,.3,z],[H,0,0]),O.add(tor(.43,.03,6.3,14),'#6f665b',[x,.72,z],[H,0,0]));
 const house=(x,z,r,s,c)=>{const cs=Math.cos(r),sn=Math.sin(r),at=(a,y,b)=>[x+(a*cs+b*sn)*s,y*s,z+(-a*sn+b*cs)*s];O.add(box(6,3,5,.08),c,at(0,1.5,0),[0,r,0],s);for(const a of[-2.9,-1,1,2.9])O.add(cube(.25,3,.2),TIM,at(a,1.5,2.5),[0,r,0],s);O.add(cube(6.2,.25,.2),TIM,at(0,2.9,2.5),[0,r,0],s);O.add(cone(3.95,3,4),pick(['#a8452c','#b8553a','#8f4a30']),at(0,4.3,0),[0,r+.785,0],[s*1.15,s,s*1.0],.35);O.add(box(.7,2,.7,.05),'#857b6e',at(1.8,5,-.6),[0,r,0],s);for(const a of[-2,2])Lm.add(cube(.9,1,.08),'#ffd473',at(a,1.7,2.53),[0,r,0],s);O.add(box(1.1,2,.1,.03),'#6b3a20',at(0,1,2.53),[0,r,0],s)};
 house(-24,2,1.1,1.25,'#efdcb0');house(-20,-17,.6,1.3,'#e8cf9a');house(0,-24,.1,1.4,'#f1e0ba');house(20,-20,-.5,1.35,'#ead3a4');house(42,-7,-1.2,1.2,'#efdcb0');house(40,23,-2,1.1,'#e8cf9a');
 scene.add(O.mesh());scene.add(Lm.mesh(glow,false,false));
 // Bäume
 const spots=[];for(let i=0;i<900&&spots.length<(low?90:150);i++){const a=rnd(6.3),r=rnd(18,78),x=4+Math.sin(a)*r,z=6+Math.cos(a)*r;if((x>-17&&x<34&&z>-13&&z<34)||pathD(x,z)<4||[[-24,2],[-20,-17],[0,-24],[20,-20],[42,-7],[40,23]].some(h=>Math.hypot(h[0]-x,h[1]-z)<7)||spots.some(s=>Math.hypot(s[0]-x,s[1]-z)<3))continue;spots.push([x,z])}
 spots.push([-13.5,-10.5],[13.5,-13],[34.6,-4],[34.6,11],[-18.5,9.5],[22,27],[-10,25],[-19,14]);
 for(let v=0;v<3;v++){const g=new Geo(),cs=[['#f0b02c','#e59a22','#ffcf52'],['#e2852a','#d9701f','#f5a83a'],['#d8b83a','#b9a52f','#f2d85a']][v];g.add(cyl(.2,.38,3.2,7),v===2?'#e6dcc6':'#6b4527',[0,1.6,0],[.04,0,.05],1,.35);for(let i=0;i<8;i++){const a=i*2.4,r=i?1.25:0;g.add(ico(i?rnd(1.05,1.5):1.7,1),cs[i%3],[Math.cos(a)*r,3.7+(i%3)*.75+(i?0:.9),Math.sin(a)*r],[i,i,0],[.93,.8,.93],.5);const cx=Math.cos(a)*r,cy=3.7+(i%3)*.75+(i?0:.9),cz=Math.sin(a)*r,R0=i?1.28:1.7;for(let k=0;k<(low?18:70);k++){const u=rnd(6.28),w=rnd(-.75,1),q=Math.sqrt(1-w*w),n=rnd(.92,1.12)*R0;g.add(quad(rnd(.17,.3),rnd(.14,.25)),pick(cs),[cx+Math.cos(u)*q*n,cy+w*n*.86,cz+Math.sin(u)*q*n],[rnd(-.9,.9)-w*1.2,Math.atan2(Math.cos(u),Math.sin(u))+rnd(-.5,.5),rnd(3)],1,.12,.5)}}for(let i=0;i<5;i++)g.add(cyl(.05,.12,1.5,6),v===2?'#e6dcc6':'#6b4527',[Math.cos(i*1.26)*.5,2.9,Math.sin(i*1.26)*.5],[Math.sin(i*1.26)*.75,0,-Math.cos(i*1.26)*.75],1,.2);for(let i=0;i<5;i++)g.add(cone(.16,.7,5),v===2?'#cfc4ab':'#5b3a20',[Math.cos(i*1.26)*.3,.16,Math.sin(i*1.26)*.3],[Math.sin(i*1.26)*1.1,0,-Math.cos(i*1.26)*1.1])
  const mine=spots.filter((_,i)=>i%3===v),m=new THREE.InstancedMesh(g.geometry(),treeMat,mine.length),o=new THREE.Object3D();mine.forEach(([x,z],i)=>{o.position.set(x,hill(x,z)-.1,z);o.rotation.y=rnd(6);o.scale.setScalar(rnd(.95,1.7));o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
 // Gras und Blumen, im Wind
 {const inst=(g,n,sm,sMin,sMax,near)=>{const m=new THREE.InstancedMesh(g.geometry(),grassMat,n),o=new THREE.Object3D(),c=new THREE.Color();let i=0,cl=[0,0];while(i<n){if(sm&&i%sm===0)cl=[rnd(-15,26),rnd(-8,39)];const x=sm?cl[0]+rnd(-1.6,1.6):rnd(-34,44),z=sm?cl[1]+rnd(-1.6,1.6):rnd(-24,48);if((x>-11.9&&x<20.7&&z>-8.9&&z<8.9)||pathD(x,z)<1.35+rnd(.4)||Math.hypot(x-PORTAL.x,z-3)<3.3)continue;o.position.set(x,hill(x,z)-.05,z);o.rotation.y=rnd(6.3);const s=rnd(sMin,sMax);o.scale.set(s,s*rnd(.8,1.25),s);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.setHSL(.11+rnd(.09),.62,.62+rnd(.2)));i++}m.receiveShadow=true;m.frustumCulled=false;scene.add(m)};
  const g=new Geo();for(let i=0;i<9;i++){const a=i*2.4,r=.03+i*.018;g.add(blade(.028,rnd(.2,.42)),pick(['#c6c94e','#d8c556','#b4c04a','#e6d266']),[Math.cos(a)*r,0,Math.sin(a)*r],[0,a,0],1,.32)}inst(g,low?2200:9000,0,.7,1.5);
  for(const[c,q]of[['#fff3d6','#ffcf52'],['#e2604c','#ffd769'],['#8a7ae0','#ffe9a0']]){const f=new Geo();f.add(blade(.02,.3),'#7d8f33',[0,0,0],[0,0,0],1,.3);f.add(blade(.02,.22),'#7d8f33',[.03,0,0],[0,2,0],1,.3);for(let i=0;i<6;i++)f.add(quad(.07,.1),c,[Math.sin(i*1.05)*.055,.32,Math.cos(i*1.05)*.055],[-1.1,i*1.05,0],1,.1);f.add(ball(.03,6),q,[0,.335,0],[0,0,0],1,.1);inst(f,low?70:190,9,.8,1.4)}}
 // Kontaktschatten an Wänden und Möbeln, Lichtstrahlen, Staub
 {const P=[],Cc=[];const strip=(x0,z0,x1,z1,dx,dz,y,a)=>{const q=[[x0,z0,a],[x1,z1,a],[x1+dx,z1+dz,0],[x0,z0,a],[x1+dx,z1+dz,0],[x0+dx,z0+dz,0]];for(const[x,z,o]of q){P.push(x,y,z);Cc.push(.09,.035,.01,o)}};
  const f=.082;strip(-11,-7.9,11,-7.9,0,1,f,.6);strip(-11,7.95,-1.7,7.95,0,-1.1,f,.6);strip(1.7,7.95,11,7.95,0,-1.1,f,.6);strip(-10.95,-8,-10.95,8,1.1,0,f,.6);strip(11.4,-7.9,HALL,-7.9,0,1,f,.6);strip(11.4,7.95,HALL,7.95,0,-1,f,.6);strip(HALL-.05,-8,HALL-.05,1.4,-1,0,f,.6);strip(HALL-.05,4.6,HALL-.05,8,-1,0,f,.6);strip(-8.5,-3.8,5.1,-3.8,0,.8,f+.022,.7);strip(-8.5,-4.6,5.1,-4.6,0,-.7,f,.65);strip(-8.8,-6.85,7.6,-6.85,0,.7,f,.65);strip(7.1,-4.6,9.9,-4.6,0,.6,f,.6);strip(7.1,-5.4,9.9,-5.4,0,-.6,f,.6);strip(-10,2.1,-10,5.1,.9,0,f,.5);
  const e=.02;strip(-11.5,8.5,-1.7,8.5,0,1,e,.5);strip(1.7,8.5,E+.3,8.5,0,1,e,.5);strip(E+.3,-8.4,E+.3,1.4,1,0,e,.5);strip(E+.3,4.6,E+.3,8.4,1,0,e,.5);strip(-11.5,-8.4,-11.5,8.4,-1,0,e,.5);
  const c=4.36;strip(-11,-7.9,11,-7.9,0,1.3,c,.6);strip(-11,7.9,11,7.9,0,-1.3,c,.6);strip(-10.95,-8,-10.95,8,1.3,0,c,.6);strip(HALL,-8,HALL,8,-1.2,0,c,.6);strip(11.4,-7.9,HALL,-7.9,0,1.2,c,.6);strip(11.4,7.9,HALL,7.9,0,-1.2,c,.6);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Cc,4));scene.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})));
  for(const[x,z]of[...TABLES,[8.5,-5],[KETTLE.x,KETTLE.z],[CAULDRON.x,CAULDRON.z],[FORGE.x-.4,FORGE.z]]){const i=TABLES.findIndex(t=>t[0]===x&&t[1]===z),b=new THREE.Mesh(blobGeo,blobMat);b.scale.setScalar(i>=0?4.3:3);b.position.set(x,x>-11&&x<HALL&&Math.abs(z)<8?.085:.12,z);if(i>=0)tables[i].add(b);else scene.add(b)}}
 const shafts=new THREE.Group();scene.add(shafts);
 {const P=[],Cc=[],q=(a,b,c,d,ia,ic)=>{for(const[v,i]of[[a,ia],[b,ia],[c,ic],[a,ia],[c,ic],[d,ic]]){P.push(...v);Cc.push(i,i*.72,i*.4)}};
  for(const[ax,pos,u,nx,nz]of W){const front=ax==='x'&&pos>0,left=ax==='z'&&pos<0;if(!front&&!left)continue;for(const o of[-.42,-.14,.14,.42]){if(front)q([u+o,3.3,8],[u+o,2.1,8],[u+o+1.5,.1,5.7],[u+o+2.6,.1,4],.085,0);else q([-11,3.3,u+o],[-11,2.1,u+o],[-8.9,.1,u+o-1.1],[-7.3,.1,u+o-2],.085,0)}
   if(front)q([u+.9,.1,6.1],[u+1.9,.1,6.1],[u+3,.1,4.1],[u+2,.1,4.1],.34,.12);else q([-9.2,.1,u-.5],[-9.2,.1,u-1.4],[-7.3,.1,u-2.4],[-7.3,.1,u-1.5],.34,.12)}
  q([-1.4,.115,7.9],[1.4,.115,7.9],[3.4,.115,4.9],[.6,.115,4.9],.4,.1);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Cc,3));shafts.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false})))}
 const DN=low?50:150,dp=new Float32Array(DN*3).map((_,i)=>i%3===0?rnd(-10.5,19.3):i%3===1?rnd(.3,3.8):rnd(-7,7.5)),dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));shafts.add(new THREE.Points(dg,new THREE.PointsMaterial({map:gt,color:'#ffd9a0',size:.055,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false})));
 // Kronleuchter-Licht mit echten Schatten (nur hohe Grafik)
 const lamp=new THREE.SpotLight('#ffc98a',0,16,1.32,.7,1.4);lamp.position.set(-.5,4.1,1.6);lamp.target.position.set(-.5,0,1.5);lamp.shadow.mapSize.setScalar(1024);lamp.shadow.camera.near=1.35;lamp.shadow.bias=-.002;lamp.shadow.normalBias=.03;lamp.shadow.radius=5;scene.add(lamp,lamp.target);
 // Fallende Blätter
 const LN=low?60:130,leaf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.17,.12),new THREE.MeshBasicMaterial({color:'#ffbe3d',side:THREE.DoubleSide}),LN),ld=[...Array(LN)].map(()=>[rnd(-26,34),rnd(0,11),rnd(-16,34),rnd(6)]),lo=new THREE.Object3D();leaf.frustumCulled=false;scene.add(leaf);
 const graves=new THREE.Group();scene.add(graves);
 return {scene,sun,st,tables,walls,interior,
  wares(list){aus.traverse(o=>o.geometry?.dispose());aus.clear();if(!list.length)return;const g=new Geo();list.forEach((i,k)=>gearGeo(g,i,STAND.x-1.4+(k%6)*.56,1.09,STAND.z-.22+Math.floor(k/6)*.45));aus.add(g.mesh())},
  beds(n){bunks.forEach((b,i)=>b.visible=i<n)},cover(i,k,v){bunks[i].userData.cover[k].visible=v},
  house(l){for(const[n,o]of stages)o.visible=l>=n},
  crafts(b){let any=false;for(const k in bay){bay[k].g.visible=!!b[k];bay[k].zu.visible=!b[k];any=any||b[k]}markt.visible=aus.visible=!!any;fgOn=b.schmiede?1:0;vl.intensity=b.verz?12:0},
  notes(n){zettel.forEach((z,i)=>z.visible=i<n)},
  portal(d){pulse=1;if(d)dark=1},
  graves(list){graves.traverse(o=>o.geometry?.dispose());graves.clear();const g=new Geo();list.forEach((d,i)=>{const[x,z]=gravePos(i);g.add(box(.72,.95,.2,.09),['#a39ba6','#918a96','#b5adb8'][i%3],[x,.42,z],[-.06,0,(i%5-2)*.03]);g.add(box(1,.18,.4,.05),'#79737f',[x,.06,z]);g.add(box(.7,.14,1.2,.06),'#7a5a34',[x,.03,z+.8]);g.add(box(.08,.4,.04,.01),'#6d6672',[x,.5,z+.11]);g.add(box(.26,.08,.04,.01),'#6d6672',[x,.58,z+.11]);g.add(ico(.09,0),pick(['#ffcf52','#f2efe0','#e2607a']),[x+.2,.18,z+.4])});if(list.length)graves.add(g.mesh())},
  sky,fx(v){lamp.intensity=v?34:0;lamp.visible=lamp.castShadow=v;glow.color.setScalar(v?1.75:1)},
  update(t,dt,cam,brewing){wind.value=t;for(let i=0;i<DN;i++){dp[i*3]+=Math.sin(t*.4+i)*dt*.07;dp[i*3+1]+=Math.cos(t*.3+i*2)*dt*.05}dg.attributes.position.needsUpdate=true;
   sky.material.uniforms.t.value=t;sky.position.copy(cam.position).setY(0);pu.t.value=t;pulse=Math.max(0,pulse-dt*.7);dark=Math.max(0,dark-dt*.35);pu.p.value=pulse*1.6;pu.c.value.set('#35e0b8').lerp(RED,dark);runM.color.copy(pu.c.value).multiplyScalar(1.3);pl.color.copy(pu.c.value);pl.intensity=28+Math.sin(t*3)*5+pulse*60;pg.material.color.copy(pu.c.value);pg.scale.setScalar(8.5+pulse*4+Math.sin(t*2)*.3);
   for(const s of parts){const u=s.userData;u.p=(u.p+dt*.35)%1;u.a+=dt*1.1;const r=u.r*(1+u.p*.4);s.position.set(px-.2-u.p*2.2,2.3+Math.sin(u.a)*r,pz+Math.cos(u.a)*r);s.material.opacity=.8*Math.sin(u.p*3.14);s.material.color.copy(pu.c.value)}
   const f=Math.sin(t*11)*.12+Math.sin(t*17.3)*.1;fl.intensity=26*(1+f);fire.scale.setScalar(4.2*(1+f*.5));fg.intensity=20*(1-f)*fgOn;kr.rotation.y=t*.8;kr.position.y=1.65+Math.sin(t*1.4)*.06;ring.rotation.y=-t*.5;forgeGlow.scale.setScalar(3.6*(1-f*.6));cg.scale.setScalar(2.6+Math.sin(t*2.2)*.3);
   for(const k of sparks){const u=k.userData;u.p+=dt*.55;if(u.p>1){u.p=0;u.x=rnd(-.5,.5)}k.position.set(FORGE.x+1.3+u.x+Math.sin(t*3+u.x*9)*.08,1.4+u.p*1.05,FORGE.z-1.5+u.z);k.material.opacity=(1-u.p)*.95}
   brewLight.material.opacity=brewing?.65+f:.2;for(const s of steam){const p=(s.userData.p+t*.16)%1;s.position.set(KETTLE.x-1.1+Math.sin(t+p*9)*.15,3.3+p*2.2,KETTLE.z);s.scale.setScalar(.5+p*1.5);s.material.opacity=brewing?.4*Math.sin(p*3.14):0}
   ld.forEach((l,i)=>{l[1]-=dt*.75;l[0]+=dt*(.5+Math.sin(t+l[3])*.6);if(l[1]<0){l[1]=11;l[0]=rnd(-26,32)}lo.position.set(l[0],l[1],l[2]);lo.scale.setScalar(lo.position.distanceToSquared(cam.position)<2||(l[0]>-11.8&&l[0]<20.8&&Math.abs(l[2])<9.6)?0:1);lo.rotation.set(t*1.4+l[3],l[3],t+l[3]);lo.updateMatrix();leaf.setMatrixAt(i,lo.matrix)});leaf.instanceMatrix.needsUpdate=true;
    for(const u of ups)u(t);
  }}}
const RED=new THREE.Color('#ff3b2a');const TCOLs=i=>['#d08a55','#a9b2ba','#dfe8f2'][i];
export const gravePos=i=>[-12.4+(i%6)*1.35+(i>5?0:.6),14.4+Math.floor(i/6)*2.1];
