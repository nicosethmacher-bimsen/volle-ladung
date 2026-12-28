// Figuren und Speisen
import * as THREE from 'three';
import {Geo,box,ball,cyl,cone,tor,ico,lathe,mat} from './build.js';
import {RACES,CLASSES,TCOL,QUAL,pick} from './data.js';

export function foodGeo(id,g=new Geo(),x=0,y=0,z=0){
 const a=(p,c,pos,r,s,sh)=>g.add(p,c,[x+pos[0],y+pos[1],z+pos[2]],r,s,sh);
 if(id==='bier'||id==='met'){const c=id==='bier'?'#f2a81d':'#c9681a';
  a(cyl(.1,.11,.24,10),c,[0,.13,0]);a(cyl(.112,.118,.03,10),'#7a5230',[0,.05,0]);a(cyl(.112,.112,.03,10),'#7a5230',[0,.2,0]);a(ball(.1,8),'#fff6dd',[0,.26,0],[0,0,0],[1.1,.55,1.1]);a(tor(.07,.02),'#7a5230',[.14,.13,0])}
 else if(id==='brot'){a(ball(.17,10),'#c07a35',[0,.09,0],[0,.4,0],[1.35,.62,.85],.4);for(const k of[-1,0,1])a(box(.03,.03,.2),'#f0c788',[k*.1,.18,0],[0,.5,0])}
 else if(id==='mett'){a(cyl(.19,.16,.03,14),'#e9e0cc',[0,.02,0]);for(const k of[-1,1]){a(ball(.09,8),'#d59a4f',[k*.085,.05,0],[0,0,0],[1,.5,1]);a(ball(.085,8),'#e0605c',[k*.085,.085,0],[0,0,0],[1,.45,1]);a(tor(.035,.01),'#fff3f3',[k*.085,.125,0],[1.57,0,0])}}
 else if(id==='wein'){a(cyl(.085,.04,.12,10),'#8c1c37',[0,.23,0]);a(cyl(.014,.014,.12,6),'#d9d2c4',[0,.11,0]);a(cyl(.07,.08,.02,10),'#d9d2c4',[0,.04,0])}
 else if(id==='eintopf'){a(cyl(.18,.11,.13,12),'#7a4a28',[0,.08,0]);a(cyl(.16,.16,.02,12),'#b5622a',[0,.145,0]);for(let i=0;i<5;i++)a(ico(.035,0),pick(['#e98a2c','#e8d28a','#6d9a3b']),[Math.cos(i*1.3)*.09,.16,Math.sin(i*1.3)*.09])}
 else if(id==='braten'){a(cyl(.23,.2,.03,14),'#cfc6b2',[0,.02,0]);a(ball(.15,10),'#9a4a22',[0,.13,0],[0,.4,0],[1.3,.8,.9],.4);a(cyl(.022,.022,.2,6),'#f3ead6',[.22,.16,0],[0,0,1.2]);a(ball(.035,6),'#d8483a',[-.16,.05,.1])}
 else if(id==='schnaps'){a(cyl(.075,.085,.16,8),'#e2512b',[0,.1,0]);a(cyl(.03,.05,.08,8),'#e2512b',[0,.21,0]);a(ball(.03,6),'#7a5230',[0,.26,0])}
 return g}

// Modell: Beine/Arme/Kopf als eigene Teile, damit sie sich bewegen können
export function makeChar(o){
 const R=RACES[o.race]||RACES.mensch,W=R.w,root=new THREE.Group(),b=new THREE.Group();root.add(b);
 const skin=o.skin||pick(R.skin),hair=o.hair||pick(['#5a3218','#2c1c14','#c98a2f','#8c2f16','#d8d2c4']),c1=o.c1,c2=o.c2,boots=o.boots||'#4a2d1a',tr=o.trousers||'#5d4a35';
 const hip=.78,sh=1.36,fat=o.fat||1;
 const leg=s=>{const g=new Geo();g.add(cyl(.13*W,.1*W,.5,8),tr,[0,-.24,0]);g.add(cyl(.125*W,.14*W,.3,8),boots,[0,-.55,0]);g.add(box(.21*W,.16,.36,.06),boots,[0,-.7,.07]);if(o.plate)g.add(ball(.13*W,8),o.plate,[0,-.34,.05],[0,0,0],[1,.8,.8]);g.add(tor(.13*W,.025,6.3,10),o.trim||'#2f1d10',[0,-.41,0],[1.57,0,0]);const p=new THREE.Group();p.position.set(s*.15*W,hip,0);p.add(g.mesh());return p};
 const arm=s=>{const g=new Geo();g.add(ball(.125*W,12),c1,[0,-.01,0],[0,0,0],[1,.95,1],.1);g.add(cyl(.105*W,.09*W,.3,12),c1,[0,-.15,0]);g.add(cyl(.09*W,.115*W,.26,8),o.glove||skin,[0,-.38,0]);if(o.glove)g.add(tor(.105*W,.02,6.3,10),o.trim||'#2f1d10',[0,-.27,0],[1.57,0,0]);g.add(ball(.1*W,12),o.gloveHand?o.glove:skin,[0,-.55,.01],[0,0,0],[.9,1,1]);
  if(o.plate){g.add(ball(.2*W,10),o.plate,[s*.03,.03,0],[0,0,0],[1.1,.8,1.15]);g.add(tor(.17*W,.022,6.3,12),o.trim||'#f0c45a',[s*.05,-.04,0],[1.57,0,0])}
  else if(o.shoulder)g.add(ball(.16*W,8),o.shoulder,[s*.02,.02,0],[0,0,0],[1.1,.7,1.1]);
  const p=new THREE.Group();p.position.set(s*(.285*W+.02),sh,0);p.add(g.mesh());return p};
 const t=new Geo();
 t.add(ball(.285*W,16),c1,[0,1.38,0],[0,0,0],[1,.32,.72],.05);t.add(cyl(.29*W,.23*W,.5,18),c1,[0,1.15,0],[0,0,0],[1,1,.72]);t.add(ball(.25*W,18),c1,[0,1.0,.02],[0,0,0],[1.02*fat,.85,.8*fat]);t.add(cyl(.25*W*fat**.6,.26*W*fat**.6,.1,12),o.belt||'#3a2414',[0,.88,.01],[0,0,0],[1,1,.8]);t.add(box(.12,.1,.05,.02),'#e9b84a',[0,.88,.215*W*fat**.6],[0,0,0]);
 t.add(cyl(.09*W,.12*W,.12,8),skin,[0,1.46,0]);
 if(o.robe){t.add(cyl(.25*W,.4*W,.74,14),c2,[0,.5,0],[0,0,0],[1,1,.85],.45);t.add(cyl(.402*W,.41*W,.06,14),o.trim||'#e9c060',[0,.15,0],[0,0,0],[1,1,.85])}
 else if(o.skirt){t.add(cyl(.25*W,.36*W,.32,12),c2,[0,.72,0],[0,0,0],[1,1,.85],.45)}
 if(o.apron){t.add(box(.36*W*fat**.5,.62,.05,.02),o.apron,[0,.72,.235*W*fat],[-.06,0,0]);t.add(box(.3*W,.36,.05,.02),o.apron,[0,1.14,.215*W],[-.12,0,0])}
 if(o.plate){t.add(ball(.25*W,10),o.plate,[0,1.23,.05],[0,0,0],[1.08,.9,.82]);t.add(box(.06,.42,.05,.02),o.trim||'#f0c45a',[0,1.2,.245*W])}
 if(o.vest){t.add(box(.15*W,.5,.08,.03),c2,[-.15*W,1.18,.17*W]);t.add(box(.15*W,.5,.08,.03),c2,[.15*W,1.18,.17*W])}
 if(o.cape){t.add(box(.52*W,1.0,.05,.02),o.cape,[0,.92,-.25*W],[.1,0,0],1,.5)}
 if(o.quiver){t.add(cyl(.09,.07,.5,8),'#6b4022',[.1,1.2,-.26],[0,0,.4]);for(const k of[-.04,0,.04])t.add(cone(.03,.1,4),'#f2efe0',[-.03+k,1.5,-.26],[0,0,.4])}
 const torso=t.mesh();b.add(torso);
 const h=new Geo();
 h.add(ball(.2,20),skin,[0,.14,0],[0,0,0],[.95*Math.min(1.1,W),1.08,1],.15);h.add(box(.1,.022,.02,.008),'#8a3a30',[0,.045,.197]);h.add(ball(.13,16),skin,[0,.02,.08],[0,0,0],[1.05*Math.min(1.15,W),.75,.9],.1);h.add(ball(.042,12),skin,[0,.13,.21],[0,0,0],[1,1.15,1.1]);
 for(const s of[-1,1]){h.add(ball(.034,12),'#fffdf5',[s*.075,.18,.165]);h.add(ball(.019,6),o.race==='ork'?'#7a1f10':'#23303c',[s*.075,.18,.193]);h.add(box(.09,.024,.03,.008),o.race==='ork'?'#2c3a1c':hair,[s*.078,.235,.18],[0,0,s*-.18]);
  if(o.race==='elf')h.add(cone(.045,.34,5),skin,[s*.3,.22,-.02],[0,0,-s*1.15]);else if(o.race==='ork')h.add(cone(.05,.2,5),skin,[s*.24,.18,-.01],[0,0,-s*1.3]);else h.add(ball(.05,6),skin,[s*.19,.13,0],[0,0,0],[.6,1,.8]);
  if(o.race==='ork')h.add(cone(.022,.1,5),'#f5ecd2',[s*.06,.06,.19])}
 if(o.beard){h.add(cone(.16,o.beard,8),hair,[0,.02-o.beard*.32,.11],[Math.PI+.12,0,0],[1.1,1,.7]);h.add(ball(.13,8),hair,[0,.03,.1],[0,0,0],[1.2,.7,.8]);h.add(box(.17,.045,.05,.02),hair,[0,.085,.2])}
 if(o.mous){for(const s of[-1,1])h.add(ball(.05,6),hair,[s*.055,.085,.2],[0,0,-s*.35],[1.5,.6,.7])}
 if(o.helm==='platte'){h.add(ball(.235,12),o.helmc,[0,.2,-.01],[0,0,0],[1,.95,1.05]);h.add(box(.045,.2,.05,.015),o.helmc,[0,.18,.23]);h.add(tor(.225,.025,6.3,14),o.trim||'#f0c45a',[0,.24,0],[1.57,0,0]);for(const s of[-1,1])h.add(cone(.04,.22,6),'#f3ead6',[s*.25,.36,0],[0,0,-s*.5])}
 else if(o.helm==='leder'){h.add(ball(.25,10),o.helmc,[0,.18,-.05],[0,0,0],[1,1.08,1]);h.add(cone(.13,.24,8),o.helmc,[0,.36,-.18],[-1,0,0])}
 else if(o.helm==='stoff'){h.add(cyl(.36,.38,.035,16),o.helmc,[0,.29,0],[-.1,0,0]);h.add(cone(.2,.46,10),o.helmc,[0,.52,-.03],[-.16,0,0]);h.add(tor(.19,.025,6.3,14),o.trim||'#f0c45a',[0,.33,0],[1.47,0,0])}
 else if(o.cap){h.add(ball(.22,18),o.cap,[0,.24,-.01],[0,0,0],[1,.62,1]);h.add(cyl(.215,.215,.05,12),o.cap,[0,.22,0]);}
 else if(!o.bald){h.add(ball(.215,18),hair,[0,.2,-.035],[0,0,0],[1.02,1,1]);if(o.long)h.add(box(.34,.42,.14,.06),hair,[0,.0,-.15]);if(o.race==='ork')h.add(cone(.07,.34,6),hair,[0,.42,-.1],[-.5,0,0])}
 const head=new THREE.Group();head.position.set(0,1.5,0);head.add(h.mesh());b.add(head);
 const L=leg(-1),RL=leg(1),aL=arm(-1),aR=arm(1);b.add(L,RL,aL,aR);
 // Waffe
 const w=o.weapon;if(w){const g=new Geo(),c=w.c,s=1+w.t*.06;
  if(w.k==='schwert'){g.add(box(.07*s,.85*s,.025,.01),c,[0,.5*s,0],[0,0,0],1,.1);g.add(box(.26,.05,.06,.02),'#e9b84a',[0,.08,0]);g.add(cyl(.025,.025,.17,6),'#4a2d1a',[0,-.02,0]);g.add(ball(.04,6),w.q,[0,-.12,0]);}
  if(w.k==='stab'){g.add(cyl(.028,.035,1.55,6),'#6b4022',[0,.1,0]);g.add(ico(.1*s,0),w.q,[0,1,0]);for(const k of[0,2.1,4.2])g.add(cone(.03,.22,5),c,[Math.cos(k)*.1,.93,Math.sin(k)*.1])}
  if(w.k==='bogen'){g.add(tor(.62,.028,2.2,14),c,[-.42,0,0],[0,0,-1.1]);g.add(cyl(.006,.006,1.1,4),'#f3ead6',[-.14,0,0]);g.add(box(.05,.18,.05,.02),w.q,[.2,0,0])}
  const m=g.mesh();m.position.set(0,-.56,.05);m.rotation.x=w.k==='schwert'?1.25:w.k==='stab'?.12:0;if(w.k==='bogen')m.rotation.y=1.57;aR.add(m)}
 const hold=new THREE.Group();hold.position.set(0,-.55,.14);aR.add(hold);
 b.scale.setScalar(R.h);root.scale.setScalar(o.scale||1.06);
 return {root,b,head,torso,L,R:RL,aL,aR,hold,h:R.h*(o.scale||1.06),t:Math.random()*9,robe:o.robe,
  anim(dt,mode,sp=1){ // walk | idle | sit | carry
   this.t+=dt*(mode.startsWith('walk')?8.5*sp:1.8);const s=Math.sin(this.t),w=mode.startsWith('walk')?.62:0,k=Math.min(1,dt*12);
   const to=(o,v)=>{o.rotation.x+=(v-o.rotation.x)*k};
   if(mode==='sit'){to(this.L,-1.5);to(this.R,-1.5);to(this.aL,-.7);const d=Math.sin(this.t*.55);to(this.aR,d>.72?-1.9:-.85);this.b.position.y+=(-.36*R.h-this.b.position.y+(.0))*k;this.head.rotation.y=Math.sin(this.t*.37)*.5;return}
   this.b.position.y+=((w?Math.abs(s)*.055:0)-this.b.position.y)*k*1.5;
   to(this.L,s*w);to(this.R,-s*w);
   if(mode.endsWith('carry')){to(this.aL,-1.25);to(this.aR,-1.25)}else if(mode==='work'){to(this.aR,-1.6+Math.sin(this.t*6)*.7);to(this.aL,-.5)}else if(mode==='lute'){to(this.aR,-.95+Math.sin(this.t*5)*.16);to(this.aL,-1.2)}else{to(this.aL,-s*w*.9+(w?0:Math.sin(this.t)*.04));to(this.aR,s*w*.9)}
   this.torso.scale.y=1+(w?0:Math.sin(this.t)*.008);this.head.rotation.y=w?0:Math.sin(this.t*.31)*.28;
  },
  dispose(){root.traverse(o=>o.geometry?.dispose())}}}

const shade=(c,f)=>'#'+new THREE.Color(c).multiplyScalar(f).getHexString();
export function heroChar(h){
 const C=CLASSES[h.cls],g=h.gear,arm=g.brust,tc=arm?TCOL[arm.t]:null,l=h.look;
 const base={krieger:['#8e3a2a','#6a4a30'],paladin:['#d8c28a','#8d6b34'],jaeger:['#5f7a35','#7a5230'],schurke:['#3d3a48','#5a2f3a'],magier:['#3f62b8','#2f4690'],priester:['#efe6d2','#d9c9a6']}[h.cls];
 const tier=arm?arm.t:-1;
 return makeChar({race:h.race,skin:l.skin,hair:l.hair,beard:l.beard,long:l.long,c1:base[0],c2:base[1],trim:arm?QUAL[arm.q].c:'#b98d3d',
  plate:C.arm==='platte'?(tc||'#8a7f74'):null,shoulder:C.arm==='leder'?(tc?shade(tc,.75):'#6b4a2c'):C.arm==='stoff'&&tier>1?tc:null,robe:C.arm==='stoff',vest:C.arm==='leder',
  cape:tier>1?base[1]:h.cls==='schurke'?'#2c2935':null,quiver:C.wp==='bogen',glove:C.arm==='stoff'?null:'#5a3a20',boots:g.fuss?shade(TCOL[g.fuss.t],.7):'#4a2d1a',
  helm:g.kopf?C.arm:h.cls==='magier'?'stoff':null,helmc:g.kopf?TCOL[g.kopf.t]:base[1],
  weapon:{k:C.wp,t:g.waffe?.t||0,c:g.waffe?TCOL[g.waffe.t]:'#9b8f80',q:g.waffe?QUAL[g.waffe.q].c:'#c9b28a'}})}
export function guestChar(){
 const race=pick(['mensch','mensch','mensch','zwerg','elf','ork']);const f=Math.random()<.45;
 return makeChar({race,c1:pick(['#b3563a','#4d7a86','#c79a3c','#7a8b45','#8a5a7d','#d9cbb0']),c2:pick(['#6b3b22','#3b4a5c','#7a5a2a','#8c3a2e']),skirt:f,long:f,vest:!f,fat:1+Math.random()*.25,beard:!f&&race!=='elf'?(race==='zwerg'?.42:pick([0,.18,.26])):0,cap:pick([null,null,'#6b4a2c','#8c3a2e','#5c6b3a'])})}
export const keeperChar=()=>makeChar({race:'mensch',skin:'#e8b48c',hair:'#a8501e',c1:'#f2ead6',c2:'#7a2f22',apron:'#8fae5a',trousers:'#6b3f24',fat:1.32,mous:1,vest:0,scale:1.14,glove:null});
export const maidChar=i=>makeChar({race:['mensch','zwerg','elf'][i%3],hair:['#c98a2f','#8c2f16','#e8dcc0'][i%3],c1:'#f5edda',c2:['#a33b2c','#3f6a78','#7a8b45'][i%3],skirt:1,long:1,apron:'#fbf5e6',scale:1.04});
export const bardChar=()=>{const m=makeChar({race:'elf',hair:'#e0b45a',c1:'#a33b6a',c2:'#5a2a5c',long:1,vest:1,cap:'#a33b6a'});const g=new Geo();g.add(ball(.2,10),'#b56a2c',[0,0,0],[0,0,0],[1,1.2,.5]);g.add(cyl(.05,.05,.02,10),'#2b1a10',[0,.02,.1],[1.57,0,0]);g.add(box(.06,.6,.04,.01),'#6b3f20',[0,.45,0]);const l=g.mesh();l.position.set(.02,1.02,.36);l.rotation.z=-1.1;m.b.add(l);return m};
export function randomLook(race){const f=Math.random()<.5;return{skin:pick(RACES[race].skin),hair:pick(['#5a3218','#2c1c14','#c98a2f','#8c2f16','#d8d2c4']),long:f&&race!=='ork',beard:race==='zwerg'&&!f?.44:race==='mensch'&&!f?pick([0,.2]):0}}
