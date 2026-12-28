import * as THREE from 'three';
import * as G from './game.js';
import * as UI from './ui.js';
import {initAudio,music} from './audio.js';
import {clamp} from './data.js';
const $=s=>document.querySelector(s),cv=$('#c'),KEY='goldhain-brauerei-v1';
const touch=matchMedia('(pointer:coarse)').matches,low=touch||innerWidth<700;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:!low,powerPreference:'high-performance'})}catch(e){$('#load').textContent='Dein Browser kann hier keine 3D-Grafik anzeigen. Schalte die Hardwarebeschleunigung ein oder probiere einen anderen Browser.';throw e}
let pr=Math.min(devicePixelRatio||1,low?1.5:2);R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.18;
const cam=new THREE.PerspectiveCamera(46,1,.3,420);
G.boot(low);
let yaw=.32,pit=.74,dist=innerWidth<innerHeight?18:14,tx=0,tz=-3,play=false,t=0,mark=null;
const size=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?60:46;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const v=new THREE.Vector3();
const proj=(x,y,z)=>{v.set(x,y,z);const d=v.distanceTo(cam.position);v.project(cam);return v.z>1?null:{x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight,d}};
UI.U.proj=proj;UI.U.zoom=d=>{dist=clamp(dist+d,6,26)};
// Zielring
const ring=new THREE.Mesh(new THREE.RingGeometry(.32,.44,28),new THREE.MeshBasicMaterial({color:'#ffd769',transparent:true,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;G.scene.add(ring);
const hl=new THREE.Mesh(new THREE.RingGeometry(.55,.68,32),ring.material.clone());hl.rotation.x=-Math.PI/2;hl.visible=false;G.scene.add(hl);

// ---- Eingabe ----
const keys=new Set(),ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),P=new Map();let moved=0,pinch=0;
addEventListener('keydown',e=>{if(!play)return;if(e.target.type==='range'&&e.key.startsWith('Arrow'))return;const k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k==='escape')return UI.close();if(UI.NAVKEYS[k])return UI.open(UI.NAVKEYS[k]);
 if(k===' '&&UI.U.forge){e.preventDefault();return UI.U.forge.done?0:UI.hit()}
 if((k==='e'||k===' ')&&!e.repeat&&!UI.U.open){e.preventDefault();const n=G.nearest();if(n){G.player.want=Math.atan2(n.p[0]-G.player.x,n.p[2]-G.player.z);n.f()}return}
 if(/^(w|a|s|d|q|arrow.*)$/.test(k)){keys.add(k);if(k.startsWith('arrow'))e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)moved=0;else moved=99;pinch=0});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);
 if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)dist=clamp(dist*pinch/d,6,26);pinch=d;return}
 moved+=Math.abs(dx)+Math.abs(dy);if(moved>7){yaw-=dx*.0055;pit=clamp(pit+dy*.004,.22,1.35)}});
const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(e.type==='pointerup'&&moved<=7&&play&&e.button===0)click(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(e.deltaY*.0011),6,26)},{passive:false});
function click(x,y){UI.close();ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam);
 let b=null,bd=1e9;for(const o of G.targets()){v.set(o.p[0],o.p[1],o.p[2]);const d=ray.ray.distanceToPoint(v),l=v.distanceTo(cam.position),r=o.r*(touch?1.15:1);if(d<r&&l+d*3<bd){bd=l+d*3;b=o}}
 if(b){G.use(b);mark={x:b.p[0],z:b.p[2],t:1};return}
 if(ray.ray.intersectPlane(pl,v)){const X=clamp(v.x,-15.4,25.8),Z=clamp(v.z,-8.8,33);G.player.want=undefined;G.player.go(X,Z);mark={x:X,z:Z,t:1}}}

// ---- Takt ----
const tg=new THREE.Vector3();
export function step(dt){t+=dt;
 if(play){let x=0,z=0;if(keys.has('w')||keys.has('arrowup'))z--;if(keys.has('s')||keys.has('arrowdown'))z++;if(keys.has('a')||keys.has('arrowleft'))x--;if(keys.has('d')||keys.has('arrowright'))x++;
  if(x||z){const l=Math.hypot(x,z),c=Math.cos(yaw),s=Math.sin(yaw);x/=l;z/=l;G.moveKeys(x*c+z*s,-x*s+z*c,dt)}}
 G.tick(dt);
 const p=G.player,k=1-Math.exp(-dt*7);
 if(play){tx+=(p.x-tx)*k;tz+=(p.z-tz)*k}
 let Y=yaw,Pp=pit,D=dist,cx=tx,cz=tz,cy=1.5;
 if(!play){Y=-.5+(calm?0:Math.sin(t*.09)*.14);Pp=.4;D=innerWidth<innerHeight?40:27;cx=7;cz=1.5;cy=2}
 tg.set(cx,cy,cz);cam.position.set(cx+Math.sin(Y)*Math.cos(Pp)*D,cy+Math.sin(Pp)*D,cz+Math.cos(Y)*Math.cos(Pp)*D);cam.lookAt(tg);cam.updateMatrixWorld();
 G.W.update(t,dt,cam,!!G.S.brew);
 if(mark){mark.t-=dt*1.6;ring.visible=mark.t>0;ring.position.set(mark.x,.13,mark.z);ring.scale.setScalar(.6+mark.t);ring.material.opacity=Math.max(0,mark.t);if(mark.t<=0)mark=null}
 UI.forgeTick(dt);
}
let uiT=0;
export function overlay(dt){if(!play)return;const n=UI.U.open?null:G.nearest();UI.prompt(n);hl.visible=!!n;if(n){hl.position.set(n.u?n.u.x:n.p[0],.14,n.u?n.u.z:n.p[2]+(n.k.startsWith('st')?.9:0));hl.material.opacity=.5+.3*Math.sin(t*5)}UI.labels(proj);if((uiT-=dt)<0){uiT=.2;UI.tracker();music()}}
export const draw=()=>R.render(G.scene,cam);
let last=0,slow=0,fr=0;
function loop(n){requestAnimationFrame(loop);const raw=(n-last)/1000;last=n;const dt=Math.min(.05,raw||.016);step(dt);overlay(dt);draw();
 if(raw<.5){fr++;slow+=raw;if(fr===90){if(slow/90>.028&&pr>.8){pr=Math.max(.8,pr*.8);R.setPixelRatio(pr);size()}fr=slow=0}}}
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();save(true)}else if(hid){G.away((Date.now()-hid)/1000);hid=0;last=performance.now()}});

// ---- Speichern: im Browser und, wenn möglich, im Konto ----
let ref=null,cloudOk=false,snd=true;try{snd=localStorage.getItem(KEY+'-ton')!=='0'}catch{}
UI.U.onSound=s=>{try{localStorage.setItem(KEY+'-ton',s?'1':'0')}catch{}};
const ok=s=>s&&typeof s==='object'&&s.v===1&&Array.isArray(s.heroes);
let busy=false,lastCloud=0;
async function save(now){if(!play)return;const s=G.pack();try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
 if(ref&&cloudOk&&!busy&&(now||Date.now()-lastCloud>25000)){busy=true;lastCloud=Date.now();try{await ref.set({save:JSON.stringify(s),at:s.at})}catch(e){console.warn(e)}busy=false}}
setInterval(save,5000);UI.U.onReset=()=>{G.reset(G.fresh());UI.hud();save(true)};
let found=null;try{const s=JSON.parse(localStorage.getItem(KEY));if(ok(s))found=s}catch{}
const btn=()=>{$('#start').textContent=found?'Weiterspielen':'Taverne öffnen';$('#sub').textContent=found?`Tavernenstufe ${found.lvl}, ${found.heroes.length} Helden, ${Math.floor(found.gold)} Gold`:'Bewirte Gäste, heuere Helden an und schick sie durchs Portal.'};btn();
async function cloud(){try{const c=self.claude;if(!c?.use)return;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const r=db.doc(`data/users/${id}/goldhain`);const s=await r.get();if(s.metadata?.fromCache&&!s.exists)return;ref=r;cloudOk=true;if(s.exists){const x=JSON.parse(s.data().save);if(ok(x)&&(!found||x.at>found.at)&&!play){found=x;btn()}}}catch(e){console.warn(e)}}
cloud();
function start(){if(play)return;initAudio(snd);G.reset(found||G.fresh());play=true;document.body.classList.add('play');UI.initUI();UI.log('sys',found?'Willkommen zurück in Goldhain.':'Willkommen in Goldhain. Die ersten Gäste sind unterwegs.');tx=G.player.x;tz=G.player.z;save()}
$('#start').onclick=start;
self.claude?.hot?.snapshot?.(()=>play?G.pack():null);self.claude?.hot?.ready?.(d=>{if(ok(d)){found=d;start()}});
self.__g={step,overlay,draw,G,UI,start,cam,set:(a,b,c)=>{yaw=a;pit=b;dist=c},R,stopLoop(){self.requestAnimationFrame=()=>0}};
document.body.classList.add('ready');requestAnimationFrame(loop);
