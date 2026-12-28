// Spielregeln: Gäste, Helden, Quests, Handwerk
import * as D from './data.js';
import {clamp,rnd,ri,pick,menu,MENU,STATION_X,UPG} from './data.js';
import {hill,makeWorld,TABLES,PORTAL,FORGE,CAULDRON,DESK,KETTLE,JEWEL,BUNKS,BEDY,STAND,HALL,gravePos} from './world.js';
import * as Ch from './chars.js';
import {Geo} from './build.js';
import {sfx} from './audio.js';

// ---------- Zustand ----------
export const fresh=()=>({v:1,gold:60,lvl:1,rep:0,stock:{bier:12,brot:10,mett:8},hops:12,gems:{rubin:0,smaragd:0,saphir:0,diamant:0},gv:3,aus:[],pv:{},mats:{holz:[0,0,0,0,0,0],erz:[0,0,0,0,0,0],leder:[0,0,0,0,0,0],stoff:[0,0,0,0,0,0],kraut:[0,0,0,0,0,0]},pots:{heil:1,kraft:0,glueck:0,eile:0},inv:[],heroes:[],quests:[],graves:[],upg:Object.fromEntries(Object.keys(UPG).map(k=>[k,0])),brew:null,goal:0,st:{served:0,sent:0,won:0,lost:0,crafted:0,equipped:0,brewed:0,earned:0,goods:0,jewels:0,sold:0},uid:1,at:0});
export let S=fresh();
export let W,scene;
export const units=[];export let player;
const hooks={toast(){},log(){},float(){},open(){},refresh(){},result(){}};
export const on=o=>Object.assign(hooks,o);
let slots=Array(8).fill(null),qq=[],sq=[null,null,null],seats=[],beds=[],tGuest=3,tHero=14,helpers=[],bard=null,T=0;
export const tray=()=>player.tray;
export const trayMax=()=>4+2*S.upg.tablett;
export const barMax=(l=S.lvl)=>Math.min(8,2+Math.floor(l/5));
export const heroMax=()=>D.heroCap(S.lvl);
export const unlocked=()=>MENU.filter(m=>m.lvl<=S.lvl);
export const price=id=>Math.round(menu(id).price*D.priceMult(S.lvl));

// ---------- Wegfindung ----------
const X0=-16,Z0=-9,CS=.5,GW=98,GH=112,grid=new Uint8Array(GW*GH);
const cell=(x,z)=>[clamp(Math.floor((x-X0)/CS),0,GW-1),clamp(Math.floor((z-Z0)/CS),0,GH-1)];
const solid=(x,z)=>x<X0||z<Z0||x>=X0+GW*CS||z>=Z0+GH*CS||grid[Math.floor((z-Z0)/CS)*GW+Math.floor((x-X0)/CS)]===1;
function block(x0,z0,x1,z1,r=.3){for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=X0+(i+.5)*CS,z=Z0+(j+.5)*CS;if(x>x0-r&&x<x1+r&&z>z0-r&&z<z1+r)grid[j*GW+i]=1}}
const disc=(cx,cz,R)=>{for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)if(Math.hypot(X0+(i+.5)*CS-cx,Z0+(j+.5)*CS-cz)<R)grid[j*GW+i]=1};
function buildGrid(){
 grid.fill(0);
 block(-11.4,-8.4,7.8,-6.8,.1);block(7.8,-8.4,20.4,-7.7,.1);block(-11.4,-8,-11,8);block(-11,8.1,-1.7,8.3,.25);block(1.7,8.1,20.2,8.3,.25);block(11.1,-8,11.3,1.15,.25);block(11.1,4.85,11.3,8.2,.25);block(HALL+.1,-8,HALL+.3,1.4,.25);block(HALL+.1,4.6,HALL+.3,8.2,.25);
 block(-8.6,-4.7,5.2,-3.7,.1);block(-11,-4.6,-8.4,-3.7,.1);disc(KETTLE.x,KETTLE.z,1.35);block(-11,2.1,-9.8,5.1,.2);block(DESK.x-1.4,DESK.z-.5,DESK.x+1.4,DESK.z+.5,.1);
 for(let i=0;i<3+S.upg.tisch;i++)disc(...TABLES[i],1.2);
 block(FORGE.x-1.1,FORGE.z-.3,FORGE.x+.5,FORGE.z+.3,.2);block(FORGE.x-.1,FORGE.z-3.4,FORGE.x+3.3,FORGE.z-1.2,.1);disc(FORGE.x+3.2,FORGE.z-.4,.6);
 disc(CAULDRON.x,CAULDRON.z,1.1);block(CAULDRON.x+1.8,CAULDRON.z+.8,CAULDRON.x+4.2,CAULDRON.z+1.8,.1);
 block(STAND.x-1.5,STAND.z-.55,STAND.x+1.5,STAND.z+.55,.1);
 for(let i=0;i<=S.upg.betten;i++){const b=BUNKS[i],q=b.ry?[1.15,.5]:[.5,1.15];block(b.x-q[0],b.z-q[1],b.x+q[0],b.z+q[1],.05)}
 if(S.upg.juwelier)block(JEWEL.x-1.5,JEWEL.z-.5,JEWEL.x+1.5,JEWEL.z+.5,.1);if(S.lvl>=20)disc(7.5,21,1.7);if(S.lvl>=5){block(6.2,11.2,8.8,13.8,.1);block(8.3,14.7,10.9,17.3,.1)}
 block(PORTAL.x-.2,PORTAL.z-4,31.5,PORTAL.z+4,.1);disc(PORTAL.x,PORTAL.z-2.6,1);disc(PORTAL.x,PORTAL.z+2.6,1);
 block(-14.1,12.5,-4.9,12.7,.1);block(-14.1,19.3,-4.9,19.5,.1);block(-14.1,12.5,-13.9,19.5,.1);
 for(const[x,z,r]of[[-3.4,9.6,.7],[-4.4,9.5,.7],[-3.9,10.3,.7],[21.2,-2.2,.7],[21.3,-3.3,.8],[21.2,6.6,.8],[4.2,9.5,.8],[2.6,11,.4],[-2.6,16,.4],[2.8,21.5,.4],[21.6,-.6,.4],[24.4,7.4,.4],[4.6,12,.5],[22,27,.8],[-10,25,.8],[-5.45,0,.35],[5.9,0,.35],[19.35,0,.35]])disc(x,z,r)}
function freeCell(c){let[i,j]=c;if(!grid[j*GW+i])return c;for(let r=1;r<14;r++){let b=null,bd=1e9;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const a=i+x,q=j+y;if(a<0||q<0||a>=GW||q>=GH||grid[q*GW+a])continue;const d=x*x+y*y;if(d<bd){bd=d;b=[a,q]}}if(b)return b}return c}
const los=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.2);for(let i=1;i<n;i++)if(solid(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
export function findPath(x0,z0,x1,z1){
 if(!solid(x1,z1)&&!solid(x0,z0)&&los([x0,z0],[x1,z1]))return[[x1,z1]];
 const s=freeCell(cell(x0,z0)),e=freeCell(cell(x1,z1)),N=GW*GH,g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),si=s[1]*GW+s[0],ei=e[1]*GW+e[0],heap=[[0,si]],done=new Uint8Array(N);g[si]=0;
 const push=n=>{heap.push(n);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=i*2+1;if(a>=heap.length)break;if(a+1<heap.length&&heap[a+1][0]<heap[a][0])a++;if(heap[a][0]>=heap[i][0])break;[heap[a],heap[i]]=[heap[i],heap[a]];i=a}}return r};
 while(heap.length){const c=pop()[1];if(c===ei)break;if(done[c])continue;done[c]=1;const ci=c%GW,cj=c/GW|0;
  for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){if(!x&&!y)continue;const a=ci+x,b=cj+y;if(a<0||b<0||a>=GW||b>=GH)continue;const n=b*GW+a;if(grid[n]||(x&&y&&(grid[cj*GW+a]||grid[b*GW+ci])))continue;const q=g[c]+(x&&y?1.414:1);if(q<g[n]){g[n]=q;from[n]=c;push([q+Math.hypot(a-e[0],b-e[1]),n])}}}
 const pts=[];if(from[ei]>=0||ei===si)for(let c=ei;c>=0;c=from[c])pts.unshift([X0+(c%GW+.5)*CS,Z0+((c/GW|0)+.5)*CS]);
 const out=[];let a=[x0,z0],i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!los(a,pts[j]))j--;out.push(pts[j]);a=pts[j];i=j+1}
 out.push([x1,z1]);return out}

// ---------- Einheiten ----------
let nid=1;
class Unit{
 constructor(kind,model,x,z,o={}){Object.assign(this,{id:nid++,kind,m:model,x,z,ry:Math.PI,path:[],y:0,sp:2.6,mode:'idle',state:'',tray:[]},o);scene.add(model.root);units.push(this);this.sync()}
 sync(){this.m.root.position.set(this.x,this.y||floorY(this.x,this.z),this.z);this.m.root.rotation.y=this.ry}
 go(x,z,cb,face){this.mode='idle';this.path=findPath(this.x,this.z,x,z);this.cb=cb;this.face=face}
 stop(){this.path=[];this.cb=null}
 update(dt){
  let mv=false;if(this.path.length){mv=true;let d=this.sp*dt;while(d>0&&this.path.length){const[p,q]=this.path[0],dx=p-this.x,dz=q-this.z,l=Math.hypot(dx,dz);if(l>.01)this.turn(Math.atan2(dx,dz),dt);if(l<=d){this.x=p;this.z=q;d-=l;this.path.shift()}else{this.x+=dx/l*d;this.z+=dz/l*d;d=0}}
   if(!this.path.length){if(this.face!==undefined)this.want=this.face;const c=this.cb;this.cb=null;c?.()}}
  else if(this.want!==undefined&&!this.keys)this.turn(this.want,dt);
  if(this.keys)mv=true;
  if(mv&&!this.keys&&this!==player)for(const o of units){if(o===this||o===player||o.mode==='lie'||o.mode==='sit')continue;const dx=this.x-o.x,dz=this.z-o.z,l=Math.hypot(dx,dz);if(l<.8&&l>.01){const k=(.8-l)*dt*3.2,s=o.path.length?1:1.6,px=(dx*.6-dz*.8)/l*k*s,pz=(dz*.6+dx*.8)/l*k*s;if(!solid(this.x+px,this.z+pz)){this.x+=px;this.z+=pz}}}
  this.m.anim(dt,mv?(this.tray.length||this.carry?'walkcarry':'walk'):this.mode!=='idle'?this.mode:this.tray.length?'carry':'idle',this.sp/2.8);this.sync()}
 turn(a,dt){let d=(a-this.ry)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;this.ry+=d*Math.min(1,dt*11)}
 remove(){this.dead=true;scene.remove(this.m.root);this.m.dispose();const i=units.indexOf(this);if(i>=0)units.splice(i,1)}
 remodel(m){m.root.position.copy(this.m.root.position);m.root.rotation.copy(this.m.root.rotation);scene.remove(this.m.root);this.m.dispose();this.m=m;scene.add(m.root)}
 hold(ids){this.m.hold.traverse(o=>o.geometry?.dispose());this.m.hold.clear();if(ids?.length){const g=new Geo();Ch.foodGeo(ids[0],g);this.m.hold.add(g.mesh())}}
 showTray(){const h=this.m.b;if(this.tm){h.remove(this.tm);this.tm.geometry.dispose();this.tm=null}if(this.tray.length){const g=new Geo();trayGeo(g,this.tray);this.tm=g.mesh();this.tm.position.set(0,1.18,.62);h.add(this.tm)}}
}
import {cyl,tor} from './build.js';
export const trayGeo=(g,t)=>{g.add(cyl(.46,.42,.05,18),'#b57c45');g.add(tor(.45,.03,6.3,20),'#d9a742',[0,.03,0],[1.57,0,0]);t.forEach((id,i)=>{const n=t.length,a=i/n*6.28,r=n>1?.27:0;Ch.foodGeo(id,g,Math.cos(a)*r,.03,Math.sin(a)*r)})};
const floorY=(x,z)=>(x>-11.2&&x<HALL+.2&&z>-8.2&&z<8.2)?.06:hill(x,z)-.03;

// ---------- Belohnungen ----------
export function gold(n,u){S.gold+=n;if(n>0){S.st.earned+=n;if(u)hooks.float(u,'+'+n,'gold');sfx.coin()}}
export function rep(n){const nd=D.repNeed(S.lvl),was=S.rep;S.rep=Math.max(0,Math.min(nd*1.5,S.rep+n));if(was<nd&&S.rep>=nd&&S.lvl<60){sfx.lvl();hooks.toast('Dein Ruf reicht aus','Du kannst das Wirtshaus auf Stufe '+(S.lvl+1)+' ausbauen (Taste 7).','lvl')}goal()}
export const canHouse=()=>{const c=D.houseCost(S.lvl);return S.lvl<60&&S.rep>=D.repNeed(S.lvl)&&S.gold>=c.gold&&canPay(c.mats,c.t)};
export function houseUp(){if(!canHouse())return no('Für den Ausbau fehlt noch etwas.');const c=D.houseCost(S.lvl);S.gold-=c.gold;for(const m in c.mats)S.mats[m][c.t]-=c.mats[m];S.rep-=D.repNeed(S.lvl);const r0=D.rank(S.lvl);S.lvl++;const m=MENU.find(m=>m.lvl===S.lvl),r=D.rank(S.lvl);if(m)S.stock[m.id]=(S.stock[m.id]||0)+6;sfx.hammer();setTimeout(()=>sfx.lvl(),350);hooks.toast(r!==r0?r:'Wirtshaus Stufe '+S.lvl,m?`Neu auf der Karte: ${m.n}. Sechs Portionen liegen schon bereit.`:S.lvl%15===0?`Fünf neue Heldenkammern: Jetzt ist Platz für ${heroMax()} Helden.`:'Dein Haus wächst. Mehr Gäste und bessere Preise.','lvl');hooks.log('sys',`Dein Wirtshaus hat Stufe ${S.lvl} erreicht.`);W.house(S.lvl,S.upg.juwelier);buildGrid();showStations();goal();hooks.refresh()}
// Vorrat und Nachschub
export const cap=()=>[40,80,160,300][S.upg.keller];
export const have=id=>id==='bier'?S.hops:(S.stock[id]||0);
export const inbound=id=>S.quests.filter(q=>q.good===id).reduce((s,q)=>s+D.portions(q),0);
export const matIn=(m,t)=>S.quests.filter(q=>!q.good&&q.mat===m&&q.t===t).reduce((s,q)=>s+q.amt,0);
export const needHelp=()=>unlocked().reduce((s,m)=>s+(S.stock[m.id]||0),0)+S.hops<4&&!S.quests.some(q=>q.good);
export function help(){if(!needHelp())return;S.stock.brot=(S.stock.brot||0)+6;S.hops+=6;hooks.toast('','Die Nachbarn bringen sechs Brote und Hopfen für sechs Krüge.','ok');hooks.refresh()}
const showStations=()=>MENU.forEach((m,i)=>W.st[i].visible=m.lvl<=S.lvl);
export function goalNow(){const g=D.GOALS[S.goal];if(!g)return null;const v=g.k==='lvl'?S.lvl:g.k==='herolvl'?Math.max(0,...S.heroes.map(h=>h.lvl)):S.st[g.k]-(S.gb||0);return{...g,v:Math.min(v,g.n)}}
function goal(){const g=goalNow();if(g&&g.v>=g.n){S.goal++;const nx=D.GOALS[S.goal];S.gb=nx&&nx.k==='served'?S.st[nx.k]:0;gold(g.g);hooks.toast('Aufgabe erfüllt',`${g.t}: ${g.g} Gold`,'win');goal()}hooks.refresh('hud')}
const stat=(k,n=1)=>{S.st[k]+=n;goal()};

// ---------- Vorrat ----------
export function take(id,u=player){
 if(!unlocked().some(m=>m.id===id))return no('Das steht noch nicht auf deiner Karte.');
 if(u===player&&player.tray.length>=trayMax())return no('Dein Tablett ist voll.');
 if(!(S.stock[id]>0)){if(u===player){no(`${menu(id).n} ist aus. ${id==='bier'?(S.brew?'Der Sud kocht noch.':S.hops?'Setz am Braukessel einen neuen Sud an.':'Schick einen Helden nach Hopfen.'):'Schick einen Helden, der Nachschub holt: '+menu(id).g+'.'}`);}return false}
 S.stock[id]--;u.tray.push(id);u.showTray();if(u===player){sfx.take();hooks.refresh('hud')}return true}
export function putBack(i){const id=player.tray.splice(i,1)[0];if(id)S.stock[id]=(S.stock[id]||0)+1;player.showTray();hooks.refresh('hud')}
const no=t=>{sfx.no();hooks.toast('',t,'no');return false};
export const brewSize=()=>12*2**S.upg.kessel;
export function brewStart(auto){if(S.brew)return auto?0:no('Der Kessel ist schon in Betrieb.');const n=Math.min(brewSize(),S.hops,cap()-(S.stock.bier||0));if(n<=0)return auto?0:no(S.hops?'Dein Bierlager ist voll.':'Dir fehlt Hopfen. Schick einen Helden danach.');S.hops-=n;S.brew={rem:22,max:22,n};if(!auto){sfx.brew();hooks.toast('',`Der Sud kocht: ${n} Krüge.`,'ok')}hooks.refresh();return true}
export function upgrade(k){const u=UPG[k],l=S.upg[k],c=u.cost[l];if(c===undefined)return;if(S.lvl<u.lv[l])return no('Dafür brauchst du Tavernenstufe '+u.lv[l]+'.');if(S.gold<c)return no('Dafür fehlt dir Gold.');S.gold-=c;S.upg[k]++;sfx.lvl();applyUpg();hooks.toast(u.n,u.val(S.upg[k]),'lvl');hooks.refresh()}
function applyUpg(){W.house(S.lvl,S.upg.juwelier);W.tables.forEach((t,i)=>t.visible=i<3+S.upg.tisch);const old=seats;seats=[];for(let i=0;i<3+S.upg.tisch;i++)for(let k=0;k<4;k++){const a=k*Math.PI/2+.785,[x,z]=TABLES[i];seats.push(old[i*4+k]||{x:x+Math.cos(a)*1.45,z:z+Math.sin(a)*1.45,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),u:null})}W.beds(1+S.upg.betten);for(let i=beds.length/2;i<=S.upg.betten;i++)for(let k=0;k<2;k++)beds.push({i,k,b:BUNKS[i],u:null});buildGrid();
 while(helpers.length<S.upg.hilfe){const i=helpers.length,u=new Unit('helper',Ch.maidChar(i),-6+i*3,-5.4,{name:['Marlies','Dorle','Finja'][i],sp:2.5+i*.2,wait:1});helpers.push(u)}
 if(S.upg.barde&&!bard)bard=new Unit('bard',Ch.bardChar(),-9.4,-2,{name:'Lautenspieler Veit',mode:'lute',ry:2.4,want:2.4})}

// ---------- Gäste am Tresen ----------
export const slotPos=i=>[[-6.6,-3.6,-.6,2.4][i%4],i<4?-3.05:-1.75];
const freeSlot=()=>{const o=[0,1,2,3].sort(()=>Math.random()-.5);for(const i of o)if(!slots[i]&&!slots[i+4])return i;for(const i of o)if(!slots[i+4])return i+4;return-1};
function makeOrder(max=3){const al=unlocked(),da=al.filter(m=>S.stock[m.id]>0),m=da.length?da:al,n=clamp(ri(1,1+Math.min(max-1,S.lvl/8)),1,max),o=[];for(let i=0;i<n;i++)o.push(m[Math.max(0,m.length-1-Math.floor(Math.random()**1.5*m.length))].id);return o}
function joinBar(u){const i=freeSlot();if(i<0)return false;slots[i]=u;u.slot=i;u.state='bar';u.order=makeOrder();u.full=[...u.order];u.max=u.pat=(150+u.order.length*25)/pace*(S.upg.barde?1.4:1);u.go(...slotPos(i),null,Math.PI);return true}
function leaveBar(u){const i=u.slot;if(i>=0&&slots[i]===u)slots[i]=null;u.slot=-1;if(i<4&&slots[i+4]){const n=slots[i+4];slots[i+4]=null;slots[i]=n;n.slot=i;n.go(...slotPos(i),null,Math.PI)}}
const atBar=u=>u.state==='bar'&&u.slot<4&&!u.path.length;
export function serve(u,by=player){
 if(!atBar(u)){return by===player?no('Der Gast ist noch nicht am Tresen.'):false}
 let hit=0;for(let i=by.tray.length-1;i>=0;i--){const k=u.order.indexOf(by.tray[i]);if(k>=0){u.order.splice(k,1);by.tray.splice(i,1);hit++}}
 if(!hit)return by===player?no('Auf deinem Tablett fehlt: '+u.order.map(o=>menu(o).n).join(', ')):false;
 by.showTray();if(u.order.length){if(by===player)sfx.take();hooks.refresh('hud');return true}
 const sum=u.full.reduce((s,o)=>s+price(o),0),tip=Math.round(sum*.5*(u.pat/u.max)*(S.upg.barde?1.3:1));gold(sum+tip,u);rep(4+u.full.length*3+S.lvl);
 leaveBar(u);u.hold(u.full);if(u.hero){u.hero.fed=true;hooks.log('say',pick(['Damit schaffe ich jeden Drachen!','Das gibt Kraft für die nächste Quest.','Auf Goldhain!']),u.hero.name);sit(u,15)}else if(!sit(u,rnd(35,70)))leave(u);
 stat('served');return true}
function sit(u,t){const f=seats.filter(s=>!s.u);if(!f.length)return false;const s=pick(f);s.u=u;u.seat=s;u.state='sit';u.wait=t;u.go(s.x,s.z,()=>{u.mode='sit';u.y=.1},s.ry);return true}
// Verletzte legen sich ins Bett
function goBed(u){const d=beds.find(d=>!d.u);if(!d)return false;stand(u);d.u=u;u.bed=d;u.state='bed';u.go(...d.b.s,()=>{const b=d.b,y=b.ry;u.mode='lie';u.x=b.x+Math.sin(y)*1.02;u.z=b.z+Math.cos(y)*1.02;u.y=BEDY[d.k]+.27*u.m.h;u.ry=y;u.want=y;W.cover(d.i,d.k,true);hooks.log('sys',`${u.name} legt sich schlafen.`)});return true}
export function healPot(h){if(!h.hurt)return;if(!(S.pots.heil>0))return no('Du hast keinen Heiltrank. '+h.name+' braucht noch etwas Schlaf.');S.pots.heil--;h.hurt=.01;sfx.brew();hooks.toast('',h.name+' trinkt den Heiltrank und steht auf.','ok');hooks.refresh()}
// ---------- Ausrüstungsstand ----------
// Gewünscht wird nur, was im Lager liegt oder aus dem Material herstellbar ist, das andere Aufträge nicht schon brauchen
const sPos=i=>[STAND.x-.95+i*.95,STAND.z+1.25];
// Tränke: Vorrat plus das, was die Kräuter noch hergeben, abzüglich anderer Aufträge
const potCap=(p,skip)=>{const need={};for(const u of sq)if(u&&u!==skip&&u.wish?.pot)need[u.wish.pot]=(need[u.wish.pot]||0)+u.wish.n;let h=S.mats.kraut.reduce((a,n,t)=>a+Math.floor(n/herbCost())*(t+1),0);for(const k in need)if(k!==p)h-=Math.max(0,need[k]-S.pots[k]);return S.pots[p]-(need[p]||0)+Math.max(0,h)};
const potWish=(h,skip)=>{const g=isGuild(h),o=Object.keys(D.POTIONS).filter(p=>potCap(p,skip)>0&&(!g||(!h.bag?.[p]&&h.purse>=D.potPrice(p,h.lvl))));if(!o.length)return null;const p=pick(o);return{pot:p,n:g?1:Math.min(ri(1,3),potCap(p,skip))}};
export const potSum=(w,h)=>D.potPrice(w.pot,h.lvl)*w.n;
export const matches=w=>w.pot?[]:S.inv.filter(i=>i.slot===w.slot&&i.kind===w.kind&&i.t===w.t);
export const orders=()=>sq.filter(u=>u&&u.wish);
const wishes=(cls,lvl,cur,skip)=>{const free=Object.fromEntries(Object.entries(S.mats).map(([k,a])=>[k,[...a]])),used={};
 for(const u of sq)if(u&&u!==skip&&u.wish&&!u.wish.pot){const w=u.wish,k=w.slot+w.kind+w.t;if(matches(w).length>(used[k]||0))used[k]=(used[k]||0)+1;else{const c=D.recipe(w.slot,w.kind,w.t);for(const m in c)free[m][w.t]-=c[m]}}
 const o=[];for(const c of cls?[cls]:Object.keys(D.CLASSES))for(const slot of D.FSLOTS)for(let t=0;t<=S.upg.schmiede;t++){const C=D.CLASSES[c],kind=slot==='waffe'?C.wp:C.arm;if(lvl&&lvl<D.reqLvl(t))continue;if(cur?.[slot]&&cur[slot].t>=t)continue;
  const c2=D.recipe(slot,kind,t),inv=matches({slot,kind,t}).length>(used[slot+kind+t]||0);if(inv||Object.entries(c2).every(([m,n])=>free[m][t]>=n))o.push({cls:c,slot,kind,t})}return o};
export const canMake=(w,u)=>w.pot?potCap(w.pot,u)>=w.n:matches(w).length>0||canPay(D.recipe(w.slot,w.kind,w.t),w.t);
export const wn=w=>w.pot?`${w.n} × ${D.POTIONS[w.pot].n}`:D.gearName(w.slot,w.kind,w.t);
const top=o=>{const m=Math.max(...o.map(w=>w.t));return pick(Math.random()<.65?o.filter(w=>w.t===m):o)};
const ausFit=h=>S.aus.filter(i=>fits(h,i)&&h.lvl>=D.reqLvl(i.t)&&D.gearBonus(i)>D.gearBonus(h.gear[i.slot])&&(isGuild(h)?h.purse>=D.gearPrice(i):true))[0];
function leaveStand(u){const i=sq.indexOf(u);if(i>=0)sq[i]=null;u.wish=null}
function joinStand(u){const h=u.hero,i=sq.indexOf(null);if(i<0)return false;const a=ausFit(h);let w=null;
 if(!a){let o=wishes(h.cls,h.lvl,h.gear);if(isGuild(h))o=o.filter(w=>h.purse>=D.gearPrice({...w,q:1}));const pw=potWish(h);if(!o.length&&!pw)return false;w=pw&&(!o.length||Math.random()<.35)?pw:top(o)}
 stand(u);sq[i]=u;u.state='stand';u.wish=w;u.pat=u.max=(isGuild(h)?150:280)/pace;u.look=a?3:0;u.chk=2;u.go(...sPos(i),()=>{if(w)hooks.log('say',pick([`Ich suche etwas Gutes: ${wn(w)}.`,`Habt Ihr das am Stand: ${wn(w)}?`,`Mein Gold liegt bereit. Gewünscht: ${wn(w)}.`]),u.name)},Math.PI);return true}
export function sellTo(u,it,from='inv'){const h=u.hero,p=D.gearPrice(it),a=S[from],i=a.indexOf(it);if(i<0)return;if(isGuild(h)){if(h.purse<p)return no(`${h.name} hat nur ${Math.floor(h.purse)} Gold im Beutel.`);h.purse-=p}a.splice(i,1);const o=h.gear[it.slot];h.gear[it.slot]=it;if(o&&isGuild(h))S.inv.push(o);u.remodel(Ch.heroChar(h));
 gold(p,u);rep(8+it.t*7+it.q*4);stat('sold');hooks.log('loot',`${h.name} kauft: ${it.n} für ${p} Gold.`);if(from==='aus')W.wares(S.aus);leaveStand(u);u.state='hang';u.wait=1.5;u.mode='idle';hooks.refresh()}
export function sellPot(u){const h=u.hero,w=u.wish,p=potSum(w,h);if(!w?.pot||S.pots[w.pot]<w.n)return no('So viele Tränke hast du noch nicht.');if(isGuild(h)){if(h.purse<p)return no(`${h.name} hat nicht genug Gold.`);h.purse-=p;h.bag={...h.bag,[w.pot]:1}}S.pots[w.pot]-=w.n;gold(p,u);rep(6+w.n*4);stat('sold');hooks.log('loot',`${h.name} kauft: ${wn(w)} für ${p} Gold.`);leaveStand(u);u.state='hang';u.wait=1.5;hooks.refresh()}
export function togglePv(p){S.pv[p]=!S.pv[p];hooks.refresh()}
export function toAus(it){if(S.aus.length>=4)return no('Die Auslage ist voll.');const i=S.inv.indexOf(it);if(i<0)return;S.inv.splice(i,1);S.aus.push(it);W.wares(S.aus);sfx.take();hooks.refresh()}
export function fromAus(it){const i=S.aus.indexOf(it);if(i<0)return;S.aus.splice(i,1);S.inv.push(it);W.wares(S.aus);hooks.refresh()}
// Durchreisende Kundschaft: Klasse und Stufe richten sich nach dem, was du liefern kannst
function customer(){if(!sq.includes(null))return;const h=newHero();h.lvl=Math.max(1,Math.min(60,S.lvl+ri(0,6)));if(S.aus.length&&Math.random()<.6){const a=pick(S.aus);const c=a.gem?h.cls:pick(Object.keys(D.CLASSES).filter(k=>a.slot==='waffe'?D.CLASSES[k].wp===a.kind:D.CLASSES[k].arm===a.kind));h.cls=c;h.lvl=Math.max(h.lvl,D.reqLvl(a.t))}else{const o=wishes();if(o.length){const w=top(o);h.cls=w.cls;h.lvl=Math.max(h.lvl,D.reqLvl(w.t))}else if(!potWish(h))return}
 const u=heroUnit(h,rnd(-1,1),45.5);u.kunde=true;if(!joinStand(u))u.remove()}
function standAI(u,dt){if(u.path.length)return;u.pat-=dt;if(u.look){if((u.look-=dt)<=0){u.look=0;const a=ausFit(u.hero);if(a)return sellTo(u,a,'aus');u.look=.01;u.pat=0}}
 else if((u.chk-=dt)<0){u.chk=2;const a=ausFit(u.hero);if(a)return sellTo(u,a,'aus');if(u.wish.pot&&S.pv[u.wish.pot]&&S.pots[u.wish.pot]>=u.wish.n)return sellPot(u);if(!canMake(u.wish,u)){const pw=potWish(u.hero,u),o=wishes(u.hero.cls,u.hero.lvl,u.hero.gear,u).filter(w=>u.kunde||u.hero.purse>=D.gearPrice({...w,q:1}));if(o.length||pw){u.wish=o.length?top(o):pw;hooks.log('say',`Dann nehme ich lieber das hier: ${wn(u.wish)}.`,u.name);hooks.refresh()}else{hooks.log('say','Ich schaue später noch einmal vorbei.',u.name);u.pat=0}}}
 if(u.pat<=0){leaveStand(u);if(u.kunde)leave(u);else idleHero(u);hooks.refresh()}}
function stand(u){leaveStand(u);if(u.bed){const d=u.bed;d.u=null;u.bed=null;W.cover(d.i,d.k,false);if(u.mode==='lie'){u.x=d.b.s[0];u.z=d.b.s[1]}u.want=undefined}if(u.seat){u.seat.u=null;u.seat=null}u.mode='idle';u.y=0;u.hold()}
function leave(u){stand(u);u.state='leave';u.want=undefined;u.go(rnd(-1.2,1.2),45.5,()=>u.remove())}
function spawnGuest(){if(freeSlot()<0)return;const u=new Unit('guest',Ch.guestChar(),rnd(-1.5,1.5),45.5,{name:pick(['Bauer','Händler','Müller','Reisende','Jungbrauer','Kräuterfrau','Schäfer','Bergmann','Pilger','Fuhrmann']),sp:rnd(1.9,2.4)});if(!joinBar(u))u.remove()}

// ---------- Helden ----------
const qPos=i=>[DESK.x,-3.4+i*1.3];
function newHero(){const race=pick(Object.keys(D.RACES)),cls=pick(Object.keys(D.CLASSES)),l=S.heroes.length<2&&S.lvl<3?ri(1,2):ri(1,Math.min(50,S.lvl));return{id:S.uid++,name:D.heroName(race),race,cls,lvl:l,xp:0,gear:{},fed:false,hurt:0,done:0,purse:0,look:Ch.randomLook(race)}}
export const unitOf=h=>units.find(u=>u.hero===h||u.hero?.id===h.id);
self.__mk=(h,x,z)=>new Unit('puppe',Ch.heroChar(h),x,z,{ry:Math.PI,want:Math.PI});
function heroUnit(h,x,z,o){return new Unit('hero',Ch.heroChar(h),x,z,{hero:h,name:h.name,sp:2.5,slot:-1,...o})}
function joinQ(u){if(qq.length>=4)return false;stand(u);qq.push(u);u.state='quest';u.go(...qPos(qq.length-1),null,Math.PI);return true}
function leaveQ(u){const i=qq.indexOf(u);if(i<0)return;qq.splice(i,1);qq.forEach((v,k)=>k>=i&&v.go(...qPos(k),null,Math.PI))}
export const canSend=h=>!h.hurt&&!S.quests.some(q=>q.hero===h.id);
export const isGuild=h=>S.heroes.some(x=>x.id===h.id);
export function dismiss(h){const u=unitOf(h);if(u){leaveQ(u);if(u.slot>=0)leaveBar(u);leave(u);u.kind='guest';u.hero=null}for(const g of Object.values(h.gear))S.inv.push(g);S.heroes=S.heroes.filter(x=>x!==h);hooks.refresh()}
export function sendQuest(h,q){
 const u=unitOf(h);if(!u||!canSend(h))return no('Der Held ist gerade nicht bereit.');const o=D.odds(h,q);
 if(!isGuild(h)&&S.heroes.length>=heroMax())return no('Alle Heldenkammern sind belegt.');
 if(q.reward<o.demand)return no(`${h.name} verlangt mindestens ${o.demand} Gold.`);if(q.reward>S.gold)return no('So viel Gold hast du nicht.');
 for(const p in q.pot)if(q.pot[p]&&!h.bag?.[p]&&!(S.pots[p]>0))return no('Dieser Trank fehlt dir.');
 for(const p in h.bag||{})if(h.bag[p])q.pot[p]=true;for(const p in q.pot)if(q.pot[p]){if(h.bag?.[p])delete h.bag[p];else S.pots[p]--}
 S.gold-=q.reward;if(!isGuild(h))S.heroes.push(h);
 const t=D.questTime(q,h);S.quests.push({hero:h.id,good:q.good||null,mat:q.mat,t:q.t,amt:q.amt,reward:q.reward,pot:{...q.pot},rem:t,max:t,go:false,ok:o.ok,dead:o.dead,ql:o.ql});
 leaveQ(u);if(u.slot>=0)leaveBar(u);stand(u);u.state='portal';
 hooks.log('say',pick(['Ich bin schon unterwegs.','Für Goldhain und gutes Bier!','Halt mir einen Krug kalt.','Bis bald, so die Götter wollen.']),h.name);
 u.go(PORTAL.x-1.8,PORTAL.z,()=>u.go(PORTAL.x+.1,PORTAL.z,()=>{W.portal();sfx.portal();u.remove();const k=S.quests.find(k=>k.hero===h.id);if(k)k.go=true;hooks.log('sys',`${h.name} betritt das Portal. Ziel: ${D.qZone(q)}.`)}));
 stat('sent');hooks.refresh();return true}
function finish(q){
 S.quests.splice(S.quests.indexOf(q),1);const h=S.heroes.find(h=>h.id===q.hero);if(!h)return;
 const roll=Math.random(),mn=D.qName(q),zone=D.qZone(q),r={hero:h,q,mn,zone,roll:Math.max(1,Math.ceil(roll*100)),need:Math.round(q.ok*100),loot:[]};h.fed=false;W.portal();sfx.portal();
 const lm=1+(q.pot.glueck?.5:0)+Math.min(1,D.gemVal(h,'smaragd')),t=q.good?Math.min(5,Math.floor((q.ql-1)/11)):q.t,
  give=f=>{if(q.good){const b=q.good==='bier',v=b?S.hops:(S.stock[q.good]||0),w=Math.round(D.portions(q)*f),n=Math.max(0,Math.min(cap()-v,w));if(b)S.hops+=n;else S.stock[q.good]=v+n;if(n)r.loot.push(`${mn} für ${n} Portionen`);if(n<w)r.loot.push('der Rest passte nicht in den Keller')}else{const n=Math.floor(q.amt*f);S.mats[q.mat][q.t]+=n;if(n)r.loot.push(`${n} × ${mn}`)}};
 if(roll<q.ok){r.res='ok';give(lm);h.purse=(h.purse||0)+q.reward;if(q.good)stat('goods');if(Math.random()<.18){const p=pick(Object.keys(D.POTIONS));S.pots[p]++;r.loot.push('1 × '+D.POTIONS[p].n)}if(Math.random()<.3){const m=pick(Object.keys(D.MATS).filter(k=>k!==q.mat||q.good)),k=ri(1,3);S.mats[m][t]+=k;r.loot.push(`${k} × ${D.MATS[m].t[t]}`)}
  if(q.ql>=30){if(Math.random()<.11){const g=pick(Object.keys(D.GEMS));S.gems[g]++;r.rare=D.GEMS[g].n;r.loot.push('1 × '+D.GEMS[g].n)}else if(Math.random()<.025){const g=pick(Object.keys(D.GEMS)),sl=pick(['hals','ring']),it={id:S.uid++,slot:sl,kind:'schmuck',gem:g,t,q:ri(1,3),n:D.jewelName(sl,g,t)};S.inv.push(it);r.rare=it.n;r.loot.push(it.n)}}
  h.done++;const up=xp(h,q,1);r.up=up;sfx.win();rep(8+Math.round(q.ql*1.3));stat('won');back(h)}
 else{S.gold+=q.reward;if(roll>1-q.dead){r.res='dead';S.st.lost++;S.graves.push({n:h.name,l:h.lvl,c:h.cls,z:zone});S.heroes=S.heroes.filter(x=>x!==h);W.portal(true);W.graves(S.graves.slice(-18));sfx.death();hooks.log('bad',`${h.name} ist gefallen: ${zone}, Stufe ${h.lvl}.`)}
  else{r.res='hurt';h.hurt=75+Math.round(q.ql*.8);give(.25);r.up=xp(h,q,.35);sfx.no();hooks.log('bad',`${h.name} kehrt verletzt zurück.`);back(h)}}
 if(r.rare){sfx.lvl();hooks.toast('Seltener Fund',`${h.name} hat etwas Besonderes entdeckt: ${r.rare}.`,'lvl')}
 if(r.res==='ok')hooks.log('loot',`${h.name} bringt ${r.loot.join(', ')}.`);
 hooks.result(r);goal();hooks.refresh()}
function xp(h,q,f){const g=(80+q.ql*17)*(.7+q.amt/24*.5)*clamp(1+(q.ql-h.lvl)*.08,.1,1.6)*f;h.xp+=Math.round(g);let up=0;while(h.lvl<60&&h.xp>=D.xpNeed(h.lvl)){h.xp-=D.xpNeed(h.lvl);h.lvl++;up++}if(h.lvl>=60)h.xp=0;if(up)hooks.log('sys',`${h.name} ist jetzt Stufe ${h.lvl}.`);return up}
function back(h){const u=heroUnit(h,PORTAL.x-.2,PORTAL.z,{ry:-Math.PI/2});u.state='back';u.go(PORTAL.x-3,PORTAL.z,()=>idleHero(u))}
function idleHero(u){if(u.kunde)return leave(u);const h=u.hero;if(h.hurt){if(goBed(u))return;if(!sit(u,2)){u.state='hang';u.go(rnd(12.6,18.6),rnd(1.8,4.6))}return}
 if(!u.kunde&&Math.random()<.6&&joinStand(u))return;if(!h.fed&&Math.random()<.85&&joinBar(u))return;if(joinQ(u))return;if(!sit(u,4)){u.state='hang';u.wait=4;u.go(rnd(12.6,18.6),rnd(1.8,4.6))}}
function recruit(){const h=newHero(),u=heroUnit(h,rnd(-1,1),45.5);u.max=u.pat=150;if(!joinQ(u))u.remove();else hooks.log('sys',`${h.name}, ${D.CLASSES[h.cls].n} der Stufe ${h.lvl}, sucht eine Quest.`)}

// ---------- Handwerk ----------
export const canPay=(r,t)=>Object.entries(r).every(([m,n])=>S.mats[m][t]>=n);
export function payCraft(slot,kind,t){const r=D.recipe(slot,kind,t);if(!canPay(r,t))return no('Dir fehlt Material.');for(const m in r)S.mats[m][t]-=r[m];return true}
export function craft(slot,kind,t,q){const it={id:S.uid++,slot,kind,t,q,n:D.gearName(slot,kind,t)};S.inv.push(it);stat('crafted');rep(6+t*8+q*4);hooks.log('loot',`Geschmiedet: ${it.n} (${D.QUAL[q].n}).`);return it}
export function payJewel(slot,gem,t){const r=D.jewelRecipe(slot);if(S.gems[gem]<r.gem||S.mats.erz[t]<r.erz)return no('Dir fehlt Material.');S.gems[gem]-=r.gem;S.mats.erz[t]-=r.erz;return true}
export function craftJewel(slot,gem,t,q){const it={id:S.uid++,slot,kind:'schmuck',gem,t,q,n:D.jewelName(slot,gem,t)};S.inv.push(it);stat('jewels');rep(60+t*20+q*15);hooks.log('loot',`Gefertigt: ${it.n} (${D.QUAL[q].n}).`);return it}
export const herbCost=()=>4-S.upg.alchemie;
export function brewPot(p,t){if(S.mats.kraut[t]<herbCost())return no('Dir fehlen Kräuter.');S.mats.kraut[t]-=herbCost();S.pots[p]+=t+1;sfx.brew();stat('brewed');rep(5+t*5);hooks.toast('',`${t+1} × ${D.POTIONS[p].n} gebraut.`,'ok');hooks.refresh()}
export const fits=(h,i)=>{const c=D.CLASSES[h.cls];return i.gem?true:i.slot==='waffe'?i.kind===c.wp:i.kind===c.arm};
export function equip(h,it){if(!fits(h,it))return;if(h.lvl<D.reqLvl(it.t))return no(`Dafür braucht ${h.name} Stufe ${D.reqLvl(it.t)}.`);if(S.quests.some(q=>q.hero===h.id))return no(h.name+' ist gerade unterwegs.');const o=h.gear[it.slot];S.inv.splice(S.inv.indexOf(it),1);if(o)S.inv.push(o);h.gear[it.slot]=it;const u=unitOf(h);if(u)u.remodel(Ch.heroChar(h));sfx.hammer();stat('equipped');hooks.refresh()}
export function equipBest(h){let n=0;for(const s in D.SLOTS){const c=S.inv.filter(i=>i.slot===s&&fits(h,i)&&h.lvl>=D.reqLvl(i.t)).sort((a,b)=>D.gearBonus(b)-D.gearBonus(a))[0];if(c&&D.gearBonus(c)>D.gearBonus(h.gear[s])){equip(h,c);n++}}if(!n)no('Im Lager liegt nichts Besseres für '+h.name+'.')}
export const sellVal=i=>Math.round((i.t+1)**2*6*D.QUAL[i.q].m*(i.gem?4:1));
export function sell(it){const i=S.inv.indexOf(it);if(i<0)return;S.inv.splice(i,1);gold(sellVal(it));hooks.refresh()}

// ---------- Interaktion ----------
// at = Standort, p = Objektmitte
export function targets(){
 const a=[];STATION_X.forEach((x,i)=>{const m=MENU[i];if(m.lvl<=S.lvl)a.push({k:'st'+i,p:[x,1.4,-7.3],at:[x,-6.1],r:.68,t:`${m.n} ${m.verb} (${S.stock[m.id]||0} da)`,f:()=>take(m.id)})});
 a.push({k:'kettle',p:[KETTLE.x,1.6,KETTLE.z],at:[-8,-5.6],r:1.2,t:S.brew?`Sud kocht noch ${Math.ceil(S.brew.rem)} Sek.`:S.hops?`Bier brauen (${Math.min(brewSize(),S.hops)} Krüge)`:'Kessel ohne Hopfen',f:()=>brewStart()});
 a.push({k:'forge',p:[FORGE.x-.3,1,FORGE.z],at:[FORGE.x-.3,FORGE.z+1.1],r:1.2,t:'Am Amboss schmieden',f:()=>hooks.open('schmiede')});
 if(S.upg.juwelier)a.push({k:'juw',p:[JEWEL.x,1.1,JEWEL.z],at:[JEWEL.x,JEWEL.z+1.4],r:1.2,t:'Schmuck fertigen',f:()=>hooks.open('juwelier')});
 a.push({k:'stand',p:[STAND.x,1.15,STAND.z],at:[STAND.x,STAND.z-1.15],r:1.1,t:'Verkaufsstand',f:()=>hooks.open('stand')});
 a.push({k:'alch',p:[CAULDRON.x,1,CAULDRON.z],at:[CAULDRON.x,CAULDRON.z-1.6],r:1.1,t:'Tränke brauen',f:()=>hooks.open('alchemie')});
 a.push({k:'desk',p:[DESK.x,1.2,DESK.z],at:[DESK.x,DESK.z-1.1],r:1.2,t:'Questpult öffnen',f:()=>hooks.open('quest')});
 a.push({k:'portal',p:[PORTAL.x,2.3,PORTAL.z],at:[PORTAL.x-3,PORTAL.z],r:2,t:'Laufende Quests ansehen',f:()=>hooks.open('helden')});
 S.graves.slice(-18).forEach((g,i)=>{const[x,z]=gravePos(i);a.push({k:'g'+i,p:[x,.6,z],at:[x,z+1.1],r:.5,t:'Grabstein lesen',f:()=>hooks.toast('Hier ruht '+g.n,`${D.CLASSES[g.c].n}, Stufe ${g.l}. Gefallen: ${g.z}.`,'dead')})});
 for(const u of units){if(u.slot>=0&&u.slot<4&&u.state==='bar')a.push({k:'u'+u.id,u,p:[u.x,1.2,u.z],at:[slotPos(u.slot)[0],-5.35],r:.7,t:`${u.name} bedienen`,f:()=>serve(u)});else if(u.state==='stand')a.push({k:'u'+u.id,u,p:[u.x,1.2,u.z],at:[u.x,STAND.z-1.15],r:.7,t:`${u.name} möchte etwas kaufen`,f:()=>hooks.open('stand')});else if(u.kunde){}else if(u.hero?.hurt)a.push({k:'u'+u.id,u,p:u.mode==='lie'?[u.bed.b.x,u.y,u.bed.b.z]:[u.x,1.2,u.z],at:u.bed?u.bed.b.s:[u.x,u.z+1.1],r:.6,t:`${u.name} erholt sich noch ${Math.ceil(u.hero.hurt)} Sek. (Heiltrank geben)`,f:()=>healPot(u.hero)});else if(u.hero)a.push({k:'u'+u.id,u,p:[u.x,1.2,u.z],at:u.state==='quest'?[DESK.x-(0),DESK.z-1.1]:[u.x,u.z+1.1],r:.7,t:`${u.name}: Quest vergeben`,f:()=>hooks.open('quest',u.hero)})}
 return a}
// Handwerk geht nur direkt an der Station
export const SPOT={forge:['Amboss',FORGE.x-.3,FORGE.z],alch:['Trankkessel',CAULDRON.x,CAULDRON.z],stand:['Verkaufsstand',STAND.x,STAND.z],juw:['Juweliertisch',JEWEL.x,JEWEL.z],kettle:['Braukessel',KETTLE.x,KETTLE.z]};
export const dist=k=>Math.hypot(SPOT[k][1]-player.x,SPOT[k][2]-player.z);
export const atSpot=k=>dist(k)<3.9;
export function use(t){player.go(t.at[0],t.at[1],()=>{player.want=Math.atan2(t.p[0]-player.x,t.p[2]-player.z);t.f()})}
export function moveKeys(dx,dz,dt){const u=player;u.stop();u.want=undefined;u.keys=true;const s=u.sp*dt,nx=u.x+dx*s,nz=u.z+dz*s;if(!solid(nx,u.z)||solid(u.x,u.z))u.x=clamp(nx,-15.4,31);if(!solid(u.x,nz)||solid(u.x,u.z))u.z=clamp(nz,-8.9,40)}
// Nicht durch Leute hindurchlaufen
export function bump(){const p=player;for(const u of units){if(u===p||u.kind==='helper'||u.mode==='sit'||u.mode==='lie')continue;const dx=p.x-u.x,dz=p.z-u.z,d=Math.hypot(dx,dz);if(d<.7&&d>.01){const x=u.x+dx/d*.7,z=u.z+dz/d*.7;if(!solid(x,z)){p.x=x;p.z=z}}}}
// Freie Sicht durch die Türen, sonst verdecken Wände
export function sees(x0,z0,x1,z1){const W=[['z',-8.2,-11.2,HALL+.2,null],['z',8.2,-11.2,HALL+.2,[-1.6,1.6]],['x',-11.2,-8.2,8.2,null],['x',11.2,-8.2,8.2,[1.2,4.8]],['x',HALL+.2,-8.2,8.2,[1.5,4.5]]];for(const[a,w,lo,hi,g]of W){const p=a==='z'?z0:x0,q=a==='z'?z1:x1;if((p-w)*(q-w)>=0)continue;const t=(w-p)/(q-p),u=a==='z'?x0+(x1-x0)*t:z0+(z1-z0)*t;if(u>lo&&u<hi&&!(g&&u>g[0]&&u<g[1]))return false}return true}

// ---------- Takt ----------
function helperAI(u,dt){
 if(u.path.length)return;u.wait-=dt;if(u.wait>0)return;
 const free=g=>atBar(g)&&!helpers.some(h=>h!==u&&h.job===g);
 if(!u.job||u.job.dead||!atBar(u.job)){u.job=slots.slice(0,4).filter(g=>g&&free(g)&&g.order.every(o=>S.stock[o]>0||u.tray.includes(o))).sort((a,b)=>a.pat-b.pat)[0]||null;if(!u.job){for(const i of u.tray)S.stock[i]++;u.tray=[];u.showTray();u.wait=.8;return}}
 const need=[...u.job.order];for(const t of u.tray){const i=need.indexOf(t);if(i>=0)need.splice(i,1)}
 if(need.length){const id=need[0],x=STATION_X[MENU.findIndex(m=>m.id===id)];u.go(x,-6.1,()=>{u.want=Math.PI;if(!take(id,u))u.job=null;u.wait=.7})}
 else{const j=u.job;u.go(slotPos(j.slot)[0]+.4,-5.35,()=>{u.want=0;serve(j,u);u.job=null;u.wait=.9})}}
let tKunde=40,pfail=0,pace=1;export const setPace=p=>{pace=p};
export function tick(dt){
 T+=dt;const gc=4+S.upg.tisch*2+Math.min(5,S.lvl/3),bm=barMax();
 if((tGuest-=dt)<0){tGuest=rnd(.8,1.3)*Math.max(11,30-S.lvl*.7)/pace;if(units.filter(u=>u.kind==='guest'&&u.state!=='leave').length<gc&&slots.filter(Boolean).length<bm)spawnGuest()}
 if((tHero-=dt)<0){tHero=rnd(45,80)*(heroMax()-S.heroes.length>4?.6:1);const rec=qq.filter(u=>!isGuild(u.hero)).length;if(S.heroes.length+rec<heroMax()&&rec<2)recruit()}
 if((tKunde-=dt)<0){tKunde=rnd(60,105)/pace;if(S.lvl>1||S.st.crafted)customer()}
 if(S.brew&&(S.brew.rem-=dt)<=0){S.stock.bier=(S.stock.bier||0)+S.brew.n;hooks.log('sys',`${S.brew.n} Krüge Goldhainer Hell sind fertig.`);S.brew=null;sfx.take();hooks.refresh()}
 if((pfail-=dt)<0){pfail=4;if(S.upg.lieferant){if((S.stock.bier||0)<10)brewStart(true);const w=unlocked().filter(m=>have(m.id)+(m.id==='bier'?(S.stock.bier||0):0)+inbound(m.id)<cap()*.3).sort((a,b)=>have(a.id)-have(b.id))[0],hs=w?S.heroes.filter(h=>{const u=unitOf(h);return u&&canSend(h)&&['quest','sit','hang'].includes(u.state)}).sort((a,b)=>a.lvl-b.lvl):[];
  for(const x of hs){const q={good:w.id,amt:clamp(Math.ceil((cap()-have(w.id))/2),4,24),pot:{},reward:0};q.reward=D.odds(x,q).demand;if(D.odds(x,q).dead<.03&&q.reward<S.gold*.5){hooks.log('sys',`Der Quartiermeister schickt ${x.name} los: ${w.g}.`);sendQuest(x,q);break}}}}
 for(const q of[...S.quests])if(q.go&&(q.rem-=dt)<=0)finish(q);
 for(const h of S.heroes)if(h.hurt){const u=unitOf(h);if((h.hurt-=dt*(!u||u.mode==='lie'?1:u.state==='bed'?0:.33))<=0){h.hurt=0;hooks.log('sys',h.name+' ist wieder gesund.');if(u?.state==='bed'){stand(u);idleHero(u)}hooks.refresh()}}
 for(const u of[...units]){
  if(u.dead)continue;u.update(dt);if(u.dead)continue;
  if(u.state==='bar'){if(!u.path.length||u.slot>3)u.pat-=dt;if(u.pat<=0){leaveBar(u);if(u.hero){hooks.log('say','Dann eben ohne Bier.',u.name);if(!joinQ(u)&&!sit(u,5)){u.state='hang';u.wait=5}}else{hooks.log('bad',`${u.name} geht verärgert.`);hooks.float(u,'Zu langsam!','bad');S.rep=Math.max(0,S.rep-3);leave(u)}}}
  else if(u.state==='quest'&&u.pat!==undefined&&!isGuild(u.hero)){u.pat-=dt;if(u.pat<=0){leaveQ(u);hooks.log('say','Dann suche ich mir einen anderen Auftraggeber.',u.name);u.kind='guest';u.hero=null;leave(u)}}
  else if(u.state==='stand')standAI(u,dt);
  else if((u.state==='sit'||u.state==='hang')&&!u.path.length&&(u.wait-=dt)<=0){if(!u.hero||u.kunde)leave(u);else if(u.hero.hurt){if(!goBed(u))u.wait=2}else if(u.state==='sit'&&qq.length>=4)u.wait=3;else{stand(u);if(!joinQ(u))idleHero(u)}}}
 for(const h of helpers)helperAI(h,dt);
 player.keys=false}
export const inQueue=()=>qq.map(u=>u.hero);
export function boot(low){W=makeWorld(low);scene=W.scene;player=new Unit('player',Ch.keeperChar(),0,-5.4,{sp:4.7,ry:0,want:0,name:'Du'});reset(fresh())}
export function reset(s){
 for(const u of[...units])if(u!==player)u.remove();helpers=[];bard=null;slots=Array(8).fill(null);qq=[];sq=[null,null,null];seats=[];beds=[];for(let i=0;i<5;i++)for(let k=0;k<2;k++)W.cover(i,k,false);player.stop();player.x=0;player.z=-5.4;player.tray=[];player.showTray();
 const f=fresh();S={...f,...s,upg:{...f.upg,...s.upg},st:{...f.st,...s.st},stock:{...f.stock,...s.stock},pots:{...f.pots,...s.pots},mats:{...f.mats,...s.mats},gems:{...f.gems,...s.gems}};tGuest=24/pace;tHero=S.heroes.length?40:30;
 if(s.v&&(s.gv||0)<3){S.gv=3;S.goal=0;S.gb=0;for(let g=goalNow();g&&g.v>=g.n;g=goalNow())S.goal++}
 if(S.upg.held){S.gold+=[0,150,1350,7350][S.upg.held]||0;S.upg.held=0}
 for(const h of S.heroes){h.look.f??=!!h.look.long;h.purse??=h.lvl*12}applyUpg();showStations();W.graves(S.graves.slice(-18));W.wares(S.aus);
 // Zeit läuft auch weiter, während das Spiel zu ist
 const away=S.at?clamp((Date.now()-S.at)/1000,0,1e6):0;for(const q of S.quests){q.go=true;q.rem=Math.max(1+Math.random()*4,q.rem-away)}
 for(const h of S.heroes){h.hurt=Math.max(0,(h.hurt||0)-away);if(S.quests.some(q=>q.hero===h.id))continue;const u=heroUnit(h,rnd(-1,1),rnd(9,12));idleHero(u)}
 for(let i=0;i<1;i++){spawnGuest();const u=units[units.length-1];if(u.kind==='guest'){u.z=5+i*3;u.go(...slotPos(u.slot),null,Math.PI)}}}
export function away(sec){for(const q of S.quests)if(q.go)q.rem=Math.max(.5,q.rem-sec);if(S.brew)S.brew.rem=Math.max(.5,S.brew.rem-sec);for(const h of S.heroes)if(h.hurt)h.hurt=Math.max(.5,h.hurt-sec)}
export const pack=()=>{const s=JSON.parse(JSON.stringify(S));for(const id of player.tray)s.stock[id]=(s.stock[id]||0)+1;for(const h of helpers)for(const id of h.tray)s.stock[id]=(s.stock[id]||0)+1;s.at=Date.now();return s};
