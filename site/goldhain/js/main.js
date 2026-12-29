import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import * as G from './game.js';
import * as UI from './ui.js';
import {SONGS,setSong,nextSong,songName} from './music.js';
import {initAudio,music,vol} from './audio.js';
import {clamp} from './data.js';
import {PORTAL} from './world.js';
import {Geo,cyl,ball,tor,cmat} from './build.js';
const $=s=>document.querySelector(s),cv=$('#c'),KEY='goldhain-brauerei-v1';
const touch=matchMedia('(pointer:coarse)').matches,low=touch||innerWidth<700;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:!low,powerPreference:'high-performance'})}catch(e){$('#load').textContent='Dein Browser kann hier keine 3D-Grafik anzeigen. Schalte die Hardwarebeschleunigung ein oder probiere einen anderen Browser.';throw e}
let pr=Math.min(devicePixelRatio||1,low?1.5:2);R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const cam=new THREE.PerspectiveCamera(62,1,.08,420);
G.boot(low);
// Himmel als Umgebungslicht: Metall und Rüstung spiegeln ihn
try{const e=new THREE.Scene(),k=G.W.sky.clone();e.add(k);const p=new THREE.PMREMGenerator(R);G.scene.environment=p.fromScene(e,.04).texture;G.scene.environmentIntensity=.5;p.dispose()}catch(e){console.warn(e)}
let comp=null,bloom=null,fx=false;document.body.classList.toggle('touch',touch);
let yaw=Math.PI,pit=.06,play=false,t=0,bob=0,auto=0,turn=0,swing=0,aimed=null;
// Eigene Hände und Tablett: eigene Ebene, damit nichts im Tresen verschwindet
const vm=new THREE.Scene(),vc=new THREE.PerspectiveCamera(56,1,.05,10),hands=new THREE.Group();vm.add(new THREE.HemisphereLight('#fff0d8','#8a6238',2.1),hands);{const l=new THREE.DirectionalLight('#ffd293',2.2);l.position.set(-2,4,3);vm.add(l)}
const armG=s=>{const g=new Geo();g.add(cyl(.05,.075,.34,10),'#f2ead6',[0,0,.2],[Math.PI/2,0,0]);g.add(tor(.055,.014,6.3,12),'#d9cba8',[0,0,.03]);g.add(cyl(.04,.047,.14,10),'#e8b48c',[0,0,-.04],[Math.PI/2,0,0]);g.add(ball(.056,10),'#e8b48c',[0,.004,-.13],[0,0,0],[1,.7,1.15]);for(let i=0;i<4;i++)g.add(cyl(.013,.015,.075,6),'#e8b48c',[(i-1.5)*.025,.008,-.195],[1.45,0,0]);g.add(cyl(.014,.017,.07,6),'#e8b48c',[-s*.055,.018,-.14],[1.4,0,s*.7]);const m=g.mesh(cmat,false,false);hands.add(m);return m};
const aL=armG(-1),aR=armG(1);let tm=null,tk='';
function trayView(){const T=G.tray(),k=T.join();if(k===tk)return;tk=k;if(tm){hands.remove(tm);tm.geometry.dispose();tm=null}if(T.length){const g=new Geo();G.trayGeo(g,T);tm=g.mesh(cmat,false,false);tm.scale.setScalar(.56);tm.position.set(0,-.235,-.74);tm.rotation.x=.2;hands.add(tm)}}
let O={fov:62,bob:!calm,maus:100};
const size=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);if(comp){comp.setPixelRatio(pr);comp.setSize(w,h)}cam.aspect=vc.aspect=w/h;cam.fov=(O.fov||62)+(w<h?14:0);vc.fov=w<h?74:56;cam.updateProjectionMatrix();vc.updateProjectionMatrix()};addEventListener('resize',size);size();
const v=new THREE.Vector3(),look=new THREE.Vector3();
const proj=(x,y,z)=>{v.set(x,y,z);const d=v.distanceTo(cam.position);v.project(cam);return v.z>1?null:{x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight,d}};
UI.U.proj=proj;

// ---- Zielen ----
const ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function pickAt(x,y,reach){ray.setFromCamera(new THREE.Vector2(x,y),cam);let b=null,bs=1e9;for(const o of G.targets()){const d=Math.hypot(o.p[0]-cam.position.x,o.p[2]-cam.position.z);if(d>(o.k==='portal'?reach+2:reach)||!G.sees(cam.position.x,cam.position.z,o.p[0],o.p[2]))continue;let m=1e9;for(const h of o.u&&o.u.mode!=='lie'?[.5,1,1.5]:[o.p[1]]){v.set(o.p[0],h,o.p[2]);if(v.clone().sub(cam.position).dot(ray.ray.direction)>0)m=Math.min(m,ray.ray.distanceToPoint(v))}const s=m/o.r+d*.06;if(m<o.r&&s<bs){bs=s;b=o}}return b}
const act=o=>{if(!o)return;swing=1;o.f()};UI.U.use=()=>act(aimed);

// ---- Eingabe ----
const keys=new Set(),P=new Map();let moved=0,noLock=touch,joy=null,jx=0,jz=0;
const locked=()=>document.pointerLockElement===cv;
// Maus einfangen. Der Browser lehnt das kurz nach Esc oder Fensterwechsel ab, darum mehrere Anläufe.
let ever=false,tries=0,tm0=0,skip=0,pend=false,menu=false;
const paused=()=>play&&(menu||pend);
const showMenu=v=>{menu=v;$('#pause').hidden=!v;if(v){pend=false;clearTimeout(tm0);keys.clear();G.player.stop();auto=0;save(true)}};
const fail=()=>{pend=false;if(ever||!document.hasFocus())showMenu(true);else noLock=true};
const retry=()=>{clearTimeout(tm0);if(locked()||UI.U.open||noLock){pend=false;return}if(++tries<7)tm0=setTimeout(ask,300);else fail()};
const ask=()=>{if(locked()||UI.U.open){pend=false;return}if(!cv.requestPointerLock){noLock=true;pend=false;return}if(!document.hasFocus())return fail();try{const r=cv.requestPointerLock();if(r?.catch)r.catch(retry);else tm0=setTimeout(()=>{if(!locked())retry()},400)}catch{retry()}};
const lock=()=>{showMenu(false);if(noLock||locked())return;if(ever&&navigator.userActivation&&!navigator.userActivation.isActive)return showMenu(true);tries=0;clearTimeout(tm0);pend=true;ask()};
document.addEventListener('pointerlockchange',()=>{keys.clear();P.clear();if(locked()){ever=true;pend=false;clearTimeout(tm0);showMenu(false);skip=performance.now()+120;if(UI.U.open)document.exitPointerLock()}else if(play&&!UI.U.open)showMenu(true)});
UI.U.menu=()=>{if(UI.U.open)UI.close();if(locked())document.exitPointerLock();showMenu(true)};
$('#weiter').onclick=lock;
UI.U.onOpen=()=>{document.body.classList.add('win');keys.clear();if(locked())document.exitPointerLock()};UI.U.onClose=()=>{document.body.classList.remove('win');if(play)lock()};
const rot=(dx,dy,k)=>{auto=0;turn=0;k*=O.maus/100;yaw-=dx*k;pit=clamp(pit+dy*k*(O.inv?-1:1),-1.35,1.4)};
document.addEventListener('mousemove',e=>{if(locked()&&performance.now()>skip)rot(clamp(e.movementX,-150,150),clamp(e.movementY,-150,150),.0023)});
document.addEventListener('mousedown',e=>{if(locked()&&performance.now()>skip&&play&&e.button===0)act(aimed)});
addEventListener('keydown',e=>{if(!play)return;if(e.target.type==='range'&&e.key.startsWith('Arrow'))return;const k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k==='escape'){if(menu)return noLock?showMenu(false):0;if(UI.U.open)return UI.close();return showMenu(true)}if(menu){if(k==='enter'&&e.target.tagName!=='BUTTON')lock();return}if(e.repeat&&UI.NAVKEYS[k])return;if(UI.NAVKEYS[k])return UI.navOf(UI.U.open)===UI.NAVKEYS[k]?UI.close():UI.open(UI.NAVKEYS[k]);if(k==='e'&&UI.U.open&&!UI.U.forge&&!e.repeat)return UI.close();if(paused())return;
 if(k===' '&&UI.U.forge){e.preventDefault();return UI.U.forge.done?0:UI.hit()}if(UI.U.open)return;
 if((k==='e'||k===' ')&&!e.repeat){e.preventDefault();return act(aimed)}if(k==='q'&&!e.repeat){turn=Math.PI;return}
 if(/^(w|a|s|d|arrow.*)$/.test(k)){keys.add(k);if(k.startsWith('arrow'))e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>{keys.clear();P.clear();joy=null;jx=jz=0;$('#joy i').style.transform='';if(play&&!UI.U.open)showMenu(true);if(locked())document.exitPointerLock()});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(locked())return;cv.setPointerCapture(e.pointerId);if(!P.size)moved=0;P.set(e.pointerId,[e.clientX,e.clientY])});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p||locked())return;const dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);if(moved>7)rot(dx,dy,.0052)});
const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(e.type==='pointerup'&&moved<=7&&play&&e.button===0){if(noLock||e.pointerType==='touch')tap(e.clientX,e.clientY);else lock()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// Ohne gefangene Maus und am Handy: antippen, der Wirt läuft hin
function tap(x,y){const X=x/innerWidth*2-1,Y=1-y/innerHeight*2,b=pickAt(X,Y,3.6);if(b)return act(b);const f=pickAt(X,Y,16);if(f){auto=1;G.use(f);return}
 if(ray.ray.intersectPlane(pl,v)&&v.distanceTo(cam.position)<22){auto=1;G.player.want=undefined;G.player.go(clamp(v.x,-15.3,30.8),clamp(v.z,-8.8,39))}}
{const j=$('#joy'),k=j.firstElementChild,mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-56)/46,y=(e.clientY-r.top-56)/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jz=y;k.style.transform=`translate(${x*38}px,${y*38}px)`};
 j.addEventListener('pointerdown',e=>{joy=e.pointerId;j.setPointerCapture(joy);mv(e)});j.addEventListener('pointermove',e=>{if(e.pointerId===joy)mv(e)});for(const n of['pointerup','pointercancel'])j.addEventListener(n,()=>{joy=null;jx=jz=0;k.style.transform=''})}

// ---- Takt ----
$('#s-lied').innerHTML='<option value="-1">Alle im Wechsel</option>'+SONGS.map((s,i)=>`<option value="${i}">${s.n}</option>`).join('');
const DEF={lied:-1,maus:100,inv:false,mus:60,sfx:80,fov:62,gfx:low?1:2,bob:!calm,tempo:1};O={...DEF};try{O={...DEF,...JSON.parse(localStorage.getItem(KEY+'-opt')||'{}')}}catch{}
let gfxAt=-1,liedAt=-2;function applyOpt(){for(const k in DEF){const e=$('#s-'+k);if(e.type==='checkbox')e.checked=!!O[k];else e.value=String(O[k]);const o=$('#o-s-'+k);if(o)o.textContent=O[k]+(k==='fov'?'°':' %')}
 vol(O.mus/100,O.sfx/100);if(liedAt!==+O.lied){liedAt=+O.lied;setSong(liedAt)}G.setPace(+O.tempo);if(gfxAt!==+O.gfx){gfxAt=+O.gfx;pr=[.7,1,Math.min(devicePixelRatio||1,low?1.5:2)][gfxAt];R.setPixelRatio(pr);G.W.sun.castShadow=gfxAt>0;setFx(gfxAt===2)}size()}
function setFx(v){fx=v;G.W.fx(v);if(v&&!comp){comp=new EffectComposer(R,new THREE.WebGLRenderTarget(innerWidth,innerHeight,{type:THREE.HalfFloatType,samples:4}));comp.addPass(new RenderPass(G.scene,cam));const h=new RenderPass(vm,vc);h.clear=false;h.clearDepth=true;h.isVm=1;comp.addPass(h);bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.42,.55,1);comp.addPass(bloom);comp.addPass(new OutputPass())}}
for(const k in DEF)$('#s-'+k).addEventListener('input',e=>{const t=e.target;O[k]=t.type==='checkbox'?t.checked:+t.value;applyOpt();try{localStorage.setItem(KEY+'-opt',JSON.stringify(O))}catch{}});
$('#lied').onclick=()=>{O.lied=-1;applyOpt();nextSong();$('#lied').textContent='Läuft: '+songName();try{localStorage.setItem(KEY+'-opt',JSON.stringify(O))}catch{}};
$('#std').onclick=()=>{O={...DEF};applyOpt();try{localStorage.setItem(KEY+'-opt',JSON.stringify(O))}catch{}};
if(!document.fullscreenEnabled)$('#voll').hidden=true;$('#voll').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{$('#voll').hidden=true})};
let nw=0;$('#neu').onclick=e=>{if(!nw){nw=1;e.target.textContent='Wirklich alles löschen?';setTimeout(()=>{nw=0;e.target.textContent='Neues Spiel'},4000);return}nw=0;e.target.textContent='Neues Spiel';UI.U.onReset();lock()};
applyOpt();
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function step(dt){t+=dt;const p=G.player;let sp=0;
 if(play&&!UI.U.open){let x=jx,z=jz;if(keys.has('w')||keys.has('arrowup'))z--;if(keys.has('s')||keys.has('arrowdown'))z++;if(keys.has('a')||keys.has('arrowleft'))x--;if(keys.has('d')||keys.has('arrowright'))x++;
  const l=Math.hypot(x,z);if(l>.12){const m=Math.min(1,l),c=Math.cos(yaw),s=Math.sin(yaw);x*=m/l;z*=m/l;auto=0;sp=m;G.moveKeys(x*c+z*s,-x*s+z*c,dt)}}
 if(p.path.length)sp=1;
 G.tick(dt);
 if(play){if(sp&&!auto)G.bump();
  if(auto){const d=wrap(p.ry+Math.PI-yaw);yaw+=d*Math.min(1,dt*7);pit+=(.12-pit)*Math.min(1,dt*3);if(!p.path.length&&Math.abs(d)<.02)auto=0}
  else{if(turn>0){const d=Math.min(turn,dt*11);yaw+=d;turn-=d}p.want=undefined;p.ry=yaw+Math.PI}}
 bob+=dt*sp*9.5;const by=!O.bob?0:Math.sin(bob)*.028*sp,ey=p.m.root.position.y+1.72+by;
 if(play){cam.position.set(p.x,ey,p.z);look.set(p.x-Math.sin(yaw)*Math.cos(pit),ey-Math.sin(pit),p.z-Math.cos(yaw)*Math.cos(pit));cam.lookAt(look)}
 else{const a=calm?0:Math.sin(t*.12)*2.2,n=innerWidth<innerHeight;cam.position.set((n?9:11)+a,2.6,n?38:29);cam.lookAt(n?8:11.5,n?4.2:3.6,2)}
 cam.updateMatrixWorld();
 // Hände
 trayView();swing=Math.max(0,swing-dt*3.4);const w=Math.sin(swing*Math.PI),hb=!O.bob?0:Math.sin(bob*.5)*.012*sp,has=!!tm,n=innerWidth<innerHeight?.62:1;hands.position.set(hb,Math.abs(hb)*.6,0);
 if(has){aL.position.set(-.2,-.29,-.56);aL.rotation.set(.1,-.12,0);aR.position.set(.2,-.29,-.56-w*.12);aR.rotation.set(.1,.12,0);tm.position.z=-.74-w*.06}
 else{aL.position.set(-.36*n,-.34,-.52);aL.rotation.set(.25,-.3,.1);aR.position.set(.34*n-w*.16,-.33+w*.14,-.52-w*.28);aR.rotation.set(.25,.3,-.1)}
 G.W.update(t,dt,cam,!!G.S.brew);UI.forgeTick(dt)}
let uiT=0;const MK={desk:['Questpult',8.5,1.9,-5],portal:['Portal',PORTAL.x,3,PORTAL.z],...Object.fromEntries(Object.entries(G.SPOT).map(([k,[n,x,z]])=>[k,[n,x,1.9,z]]))};
export function overlay(dt){if(!play)return;aimed=UI.U.open?null:pickAt(0,0,3.6);UI.prompt(aimed);UI.labels(proj,cam.position);
 if(UI.U.way&&G.atSpot(UI.U.way))UI.U.way=null;const m=MK[UI.U.way||G.goalNow()?.m],e=$('#mark');if(m&&Math.hypot(m[1]-cam.position.x,m[3]-cam.position.z)>4){v.set(m[1],m[2],m[3]).applyMatrix4(cam.matrixWorldInverse);const back=v.z>0,q=proj(m[1],m[2],m[3]),W=innerWidth,H=innerHeight;let x=q?q.x:(v.set(m[1],m[2],m[3]).applyMatrix4(cam.matrixWorldInverse).x>0?W:0),y=q&&!back?q.y:H*.42;x=clamp(x,70,W-70);y=clamp(y,small()?170:130,H*.62);e.hidden=false;e.textContent=`${m[0]} ${Math.round(Math.hypot(m[1]-cam.position.x,m[3]-cam.position.z))} m`;e.style.transform=`translate(${x|0}px,${y|0}px) translate(-50%,-50%)`}else e.hidden=true;
 $('#hint').hidden=!(noLock&&!touch);
 if((uiT-=dt)<0){uiT=.2;UI.tracker()}}
const small=()=>innerWidth<760;
R.autoClear=false;export const draw=()=>{if(fx&&comp){comp.passes[1].enabled=play;comp.render();return}R.clear();R.render(G.scene,cam);if(play){R.clearDepth();R.render(vm,vc)}};
let last=0,slow=0,fr=0;
function loop(n){requestAnimationFrame(loop);const raw=(n-last)/1000;last=n;const dt=Math.min(.05,raw||.016);step(paused()?0:dt);overlay(dt);draw();
 if(raw<.5){fr++;slow+=raw;if(fr===90){if(slow/90>.03&&fx&&pr<=1.01){setFx(false);size()}else if(slow/90>.028&&pr>.8){pr=Math.max(.8,pr*.8);R.setPixelRatio(pr);size()}fr=slow=0}}}
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();save(true);if(play&&!UI.U.open)showMenu(true)}else if(hid){keys.clear();if(play)G.away((Date.now()-hid)/1000);hid=0;last=performance.now()}});

// ---- Speichern: im Browser und, wenn möglich, im Konto ----
let ref=null,cloudOk=false,snd=true;try{snd=localStorage.getItem(KEY+'-ton')!=='0'}catch{}
UI.U.onSound=s=>{try{localStorage.setItem(KEY+'-ton',s?'1':'0')}catch{}};
const ok=s=>s&&typeof s==='object'&&s.v===1&&Array.isArray(s.heroes);
let busy=false,lastCloud=0;
async function save(now){if(!play)return;const s=G.pack();try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
 if(ref&&cloudOk&&!busy&&(now||Date.now()-lastCloud>25000)){busy=true;lastCloud=Date.now();try{await ref.set({save:JSON.stringify(s),at:s.at})}catch(e){console.warn(e)}busy=false}}
setInterval(save,5000);setInterval(()=>{if(play&&!document.hidden)music()},150);UI.U.onReset=()=>{G.reset(G.fresh());UI.hud();save(true)};
let found=null;try{const s=JSON.parse(localStorage.getItem(KEY));if(ok(s))found=s}catch{}
const btn=()=>{$('#start').textContent=found?'Weiterspielen':'Taverne öffnen';$('#sub').textContent=found?`Tavernenstufe ${found.lvl}, ${found.heroes.length} Helden, ${Math.floor(found.gold)} Gold`:'Bewirte Gäste, heuere Helden an und schick sie durchs Portal.'};btn();
async function cloud(){try{const c=self.claude;if(!c?.use)return;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const r=db.doc(`data/users/${id}/goldhain`);const s=await r.get();if(s.metadata?.fromCache&&!s.exists)return;ref=r;cloudOk=true;if(s.exists){const x=JSON.parse(s.data().save);if(ok(x)&&(!found||x.at>found.at)&&!play){found=x;btn()}}}catch(e){console.warn(e)}}
cloud();
function start(){if(play)return;initAudio(snd);G.reset(found||G.fresh());play=true;lock();document.body.classList.add('play');UI.initUI();UI.log('sys',found?'Willkommen zurück in Goldhain.':'Willkommen in Goldhain. Die ersten Gäste sind unterwegs.');G.player.m.root.visible=false;yaw=Math.PI;pit=.06;save()}
$('#start').onclick=start;
self.claude?.hot?.snapshot?.(()=>play?G.pack():null);self.claude?.hot?.ready?.(d=>{if(ok(d)){found=d;start()}});
self.__g={step,overlay,draw,G,UI,start,cam,set:(a,b)=>{yaw=a;pit=b;auto=0},R,stopLoop(){self.requestAnimationFrame=()=>0}};
document.body.classList.add('ready');requestAnimationFrame(loop);
