// Figuren und Speisen
import * as THREE from 'three';
import {Geo,box,ball,cyl,cone,tor,ico,lathe,mat,cmat,glow,blobMat,blobGeo} from './build.js';
import {RACES,CLASSES,TCOL,QUAL,GEMS,pick} from './data.js';

export function foodGeo(id,g=new Geo(),x=0,y=0,z=0){
 const a=(p,c,pos,r,s,sh)=>g.add(p,c,[x+pos[0],y+pos[1],z+pos[2]],r,s,sh);
 if(id==='bier'||id==='met'||id==='bock'){const c=id==='bier'?'#f2a81d':id==='bock'?'#6b2f14':'#c9681a';
  a(cyl(.1,.11,.24,10),c,[0,.13,0]);a(cyl(.112,.118,.03,10),'#7a5230',[0,.05,0]);a(cyl(.112,.112,.03,10),'#7a5230',[0,.2,0]);a(ball(.1,8),'#fff6dd',[0,.26,0],[0,0,0],[1.1,.55,1.1]);a(tor(.07,.02),'#7a5230',[.14,.13,0])}
 else if(id==='brot'){a(ball(.17,10),'#c07a35',[0,.09,0],[0,.4,0],[1.35,.62,.85],.4);for(const k of[-1,0,1])a(box(.03,.03,.2),'#f0c788',[k*.1,.18,0],[0,.5,0])}
 else if(id==='mett'){a(cyl(.19,.16,.03,14),'#e9e0cc',[0,.02,0]);for(const k of[-1,1]){a(ball(.09,8),'#d59a4f',[k*.085,.05,0],[0,0,0],[1,.5,1]);a(ball(.085,8),'#e0605c',[k*.085,.085,0],[0,0,0],[1,.45,1]);a(tor(.035,.01),'#fff3f3',[k*.085,.125,0],[1.57,0,0])}}
 else if(id==='wein'){a(cyl(.085,.04,.12,10),'#8c1c37',[0,.23,0]);a(cyl(.014,.014,.12,6),'#d9d2c4',[0,.11,0]);a(cyl(.07,.08,.02,10),'#d9d2c4',[0,.04,0])}
 else if(id==='eintopf'){a(cyl(.18,.11,.13,12),'#7a4a28',[0,.08,0]);a(cyl(.16,.16,.02,12),'#b5622a',[0,.145,0]);for(let i=0;i<5;i++)a(ico(.035,0),pick(['#e98a2c','#e8d28a','#6d9a3b']),[Math.cos(i*1.3)*.09,.16,Math.sin(i*1.3)*.09])}
 else if(id==='braten'){a(cyl(.23,.2,.03,14),'#cfc6b2',[0,.02,0]);a(ball(.15,10),'#9a4a22',[0,.13,0],[0,.4,0],[1.3,.8,.9],.4);a(cyl(.022,.022,.2,6),'#f3ead6',[.22,.16,0],[0,0,1.2]);a(ball(.035,6),'#d8483a',[-.16,.05,.1])}
 else if(id==='kaese'){a(cyl(.2,.2,.03,14),'#a8703c',[0,.02,0]);a(cyl(.15,.15,.12,18),'#f2c23a',[0,.095,0]);a(cyl(.155,.155,.03,18),'#d99a24',[0,.045,0]);for(const[p,q]of[[.05,.04],[-.07,.02],[.0,-.08]])a(ball(.022,8),'#c98a1c',[p,.156,q],[0,0,0],[1,.4,1]);a(cone(.02,.02,4),'#fff',[0,.02,0])}
 else if(id==='kuchen'){a(cyl(.2,.17,.03,16),'#e9e0cc',[0,.02,0]);a(cyl(.16,.14,.09,18),'#c98a44',[0,.08,0]);a(cyl(.145,.145,.02,18),'#f0b85a',[0,.13,0]);for(let i=0;i<7;i++)a(ball(.035,8),'#e8a03a',[Math.cos(i*.9)*.09,.14,Math.sin(i*.9)*.09],[0,-i*.9,0],[.6,.5,1.2]);a(ball(.03,8),'#fff6dd',[0,.16,0])}
 else if(id==='steak'){a(cyl(.24,.21,.03,16),'#4a4a52',[0,.02,0]);a(ball(.15,14),'#8a2f22',[0,.075,0],[0,.3,0],[1.25,.42,.9],.3);a(ball(.05,10),'#f3ead6',[-.1,.105,.02],[0,0,0],[1,.6,1]);for(const k of[-1,0,1])a(box(.02,.015,.17),'#3a140e',[k*.06+.03,.137,0],[0,.4,0]);a(ico(.035,0),'#6fae3a',[.17,.06,.11]);a(ico(.03,0),'#e8a03a',[.12,.06,.15])}
 else if(id==='schnaps'){a(cyl(.075,.085,.16,8),'#e2512b',[0,.1,0]);a(cyl(.03,.05,.08,8),'#e2512b',[0,.21,0]);a(ball(.03,6),'#7a5230',[0,.26,0])}
 return g}

// Kleine Auslage-Modelle für den Ausrüstungsstand
export function gearGeo(g,i,x,y,z){const c=i.gem?GEMS[i.gem].c:TCOL[i.t],q=QUAL[i.q].c,a=(p,k,o,r,s,sh)=>g.add(p,k,[x+o[0],y+o[1],z+o[2]],r,s,sh);
 if(i.gem){a(box(.3,.08,.3,.03),'#4a2a4a',[0,.04,0]);a(tor(i.slot==='ring'?.07:.12,.016,6.3,18),'#ffd769',[0,.13,0],[1.2,0,0]);a(ico(.05,0),c,[0,.17,.08])}
 else if(i.kind==='schwert'){a(box(.1,.02,.62,.008),c,[0,.05,-.08]);a(box(.28,.05,.06,.02),q,[0,.05,.25]);a(cyl(.025,.025,.2,8),'#4a2d1a',[0,.05,.36],[1.57,0,0])}
 else if(i.kind==='bogen'){a(tor(.4,.025,2.4,18),c,[-.2,.05,0],[1.57,0,1.2]);a(cyl(.006,.006,.72,5),'#f3ead6',[.0,.05,0],[1.57,0,0]);a(ball(.04,8),q,[.19,.05,0])}
 else if(i.kind==='stab'){a(cyl(.025,.03,.8,8),'#6b4022',[0,.05,0],[1.57,0,0]);a(ico(.08,0),c,[0,.07,-.42]);a(tor(.05,.015,6.3,12),q,[0,.05,-.33])}
 else if(i.slot==='kopf'){a(ball(.17,16),c,[0,.15,0],[0,0,0],[1,.95,1.05]);a(tor(.165,.02,6.3,18),q,[0,.13,0],[1.57,0,0]);a(cone(.05,.14,8),q,[0,.34,0])}
 else if(i.slot==='brust'){a(lathe([[0,0],[.15,0],[.13,.14],[.19,.36],[.08,.42],[0,.42]],16),c,[0,.02,0],[0,0,0],[1,1,.7]);for(const s of[-1,1])a(ball(.08,10),c,[s*.19,.36,0],[0,0,0],[1,.7,1]);a(box(.03,.3,.03,.01),q,[0,.22,.13])}
 else for(const s of[-1,1]){a(cyl(.06,.055,.2,10),c,[s*.09,.13,-.04]);a(ball(.065,10),c,[s*.09,.05,.05],[0,0,0],[.9,.7,1.5]);a(tor(.062,.014,6.3,12),q,[s*.09,.23,-.04],[1.57,0,0])}
 return g}
// Modell: Beine/Arme/Kopf als eigene Teile, damit sie sich bewegen können
const shade=(c,f)=>'#'+new THREE.Color(c).multiplyScalar(f).getHexString();
export function makeChar(o){
 const R=RACES[o.race]||RACES.mensch,W=R.w,F=o.f,root=new THREE.Group(),b=new THREE.Group();root.add(b);
 const skin=o.skin||pick(R.skin),dk=shade(skin,.72),hair=o.hair||pick(['#5a3218','#2c1c14','#c98a2f','#8c2f16','#d8d2c4']),c1=o.c1,c2=o.c2,boots=o.boots||'#4a2d1a',tr=o.trousers||'#5d4a35',trim=o.trim||'#2f1d10';
 const hip=.78,sh=1.36,fat=o.fat||1,O=[0,0,0];
 const leg=s=>{const g=new Geo();g.add(lathe([[0,0],[.13,0],[.135,-.12],[.105,-.36],[.1,-.42],[0,-.42]].reverse(),14),tr,[0,-.02,0],O,[W,1,W*1.05]);
  g.add(lathe([[0,-.3],[.128,-.3],[.112,-.44],[.1,-.62],[.12,-.72],[0,-.72]].reverse(),14),boots,O,O,[W,1,W]);g.add(ball(.125,14),boots,[0,-.7,.1],O,[W*.95,.62,1.55]);g.add(box(.2*W,.04,.33,.018),shade(boots,.55),[0,-.768,.085]);g.add(tor(.125*W,.025,6.3,14),trim,[0,-.31,0],[1.57,0,0]);
  if(o.plate){g.add(ball(.115*W,12),o.plate,[0,-.33,.06],O,[1,1.05,.75]);g.add(box(.17*W,.27,.07,.03),o.plate,[0,-.52,.085]);g.add(box(.03,.26,.03,.01),trim,[0,-.52,.125])}
  if(o.straps)for(const y of[-.14,-.22])g.add(tor(.13*W,.018,6.3,12),'#2b1a10',[0,y,0],[1.57,0,.1]);
  const p=new THREE.Group();p.position.set(s*.14*W,hip,0);p.add(g.mesh(cmat));return p};
 const arm=s=>{const g=new Geo(),sl=o.wide;g.add(ball(.125*W,14),c1,[0,-.02,0],O,[1,1,1],.1);
  g.add(cyl(.105*W,.085*W,.3,14),c1,[0,-.15,0]);if(sl){g.add(cyl(.085*W,.17*W,.27,14),c1,[0,-.36,0],O,1,.4);g.add(tor(.165*W,.02,6.3,16),trim,[0,-.49,0],[1.57,0,0])}else g.add(cyl(.085*W,.07*W,.26,14),o.glove||(o.bare?skin:c1),[0,-.38,0]);
  if(o.plate){g.add(cyl(.105*W,.09*W,.2,12),o.plate,[0,-.39,0]);for(const y of[-.3,-.48])g.add(tor(.1*W,.016,6.3,14),trim,[0,y,0],[1.57,0,0])}else if(o.glove)g.add(tor(.085*W,.02,6.3,12),trim,[0,-.27,0],[1.57,0,0]);
  const hc=o.gloveHand?o.glove:skin;g.add(ball(.075*W,12),hc,[0,-.55,.01],O,[.75,1.05,1.05]);for(let i=0;i<4;i++)g.add(cyl(.02*W,.018*W,.1,7),hc,[-s*.012,-.635,.055-i*.034],[.25-i*.12,0,s*.12]);g.add(cyl(.02*W,.018*W,.085,7),hc,[-s*.03,-.565,.085],[-.7,0,0]);
  if(o.plate){g.add(ball(.2*W,16),o.plate,[s*.035,.035,0],O,[1.12,.78,1.12]);g.add(tor(.185*W,.024,6.3,18),trim,[s*.05,-.035,0],[1.57,s*.12,0]);if(o.spikes)for(const k of[-.09,.02,.13])g.add(cone(.035,.17,8),'#efe6d2',[s*(.09+k*.3),.17,k-.02],[0,0,-s*.5]);if(o.wings)for(const k of[0,1])g.add(box(.05,.2-k*.05,.12,.02),trim,[s*(.17+k*.045),.12-k*.05,-.02],[0,0,-s*.5])}
  else if(o.shoulder){g.add(ball(.16*W,14),o.shoulder,[s*.025,.02,0],O,[1.12,.72,1.15]);g.add(tor(.15*W,.015,6.3,14),trim,[s*.03,-.03,0],[1.57,0,0]);if(o.fur)for(let i=0;i<7;i++)g.add(cone(.05,.13,6),o.fur,[s*.03+Math.cos(i*.9)*.1,.09,Math.sin(i*.9)*.12],[Math.sin(i*.9)*.9,0,-Math.cos(i*.9)*.9])}
  const p=new THREE.Group();p.position.set(s*(.285*W+.02),sh,0);p.add(g.mesh(cmat));return p};
 const t=new Geo(),wa=F?.165:.2,D=[W,1,W*.74];
 t.add(lathe([[0,.8],[.225,.8],[.235,.88],[wa+.01,1.02],[F?.235:.24,1.18],[.272,1.31],[.235,1.41],[.1,1.47],[0,1.47]],20),c1,O,O,D,.25);
 if(F)for(const s of[-1,1])t.add(ball(.105*W,12),c1,[s*.095*W,1.23,.12*W],O,[1,.9,.85],.15);
 if(fat>1.04)t.add(ball(.25*W,18),c1,[0,1.0,.03],O,[1.0*fat,.88,.82*fat]);
 const bw=(wa+.045)*W*fat**.8;t.add(cyl(bw,bw*1.05,.09,18),o.belt||'#3a2414',[0,.9,.01],O,[1,1,.78]);t.add(box(.11,.095,.04,.015),'#e9b84a',[0,.9,bw*.79]);t.add(box(.055,.045,.05,.01),'#3a2414',[0,.9,bw*.8]);if(!o.robe&&!o.apron)for(const s of o.pouch?[-1,1]:[1])t.add(box(.11,.13,.08,.03),'#7a4f2c',[s*bw*.8,.85,bw*.5],[0,s*.7,0]);
 t.add(cyl(.075*W,.1*W,.14,12),skin,[0,1.47,.005]);t.add(tor(.105*W,.026,6.3,16),o.collar||c2,[0,1.43,.01],[1.45,0,0]);
 if(o.robe){t.add(lathe([[0,.1],[.42,.1],[.4,.16],[.3,.5],[.235,.88],[0,.9]],20),c2,O,O,[W,1,W*.86],.45);t.add(tor(.41*W,.028,6.3,26),trim,[0,.13,0],[1.57,0,0],[1,.86,1]);t.add(box(.13*W,.74,.03,.01),c1,[0,.52,.285*W],[-.13,0,0])}
 else if(o.skirt)t.add(lathe([[0,.42],[.39,.42],[.33,.62],[.23,.9],[0,.9]],18),c2,O,O,[W,1,W*.86],.45);
 if(o.apron){t.add(box(.36*W*fat**.5,.62,.05,.02),o.apron,[0,.72,.235*W*fat],[-.06,0,0]);t.add(box(.3*W,.36,.05,.02),o.apron,[0,1.14,.2*W],[-.12,0,0])}
 if(o.plate){t.add(ball(.255*W,18),o.plate,[0,1.24,.035],O,[1.06,.86,.8]);t.add(box(.045,.38,.05,.02),trim,[0,1.23,.235*W]);t.add(tor(.13*W,.032,6.3,18),o.plate,[0,1.43,.01],[1.45,0,0]);for(const s of[-1,0,1])t.add(box(.13*W,.24,.04,.02),o.plate,[s*.14*W,.76,.2*W],[-.12,s*.4,0],1,.35)}
 if(o.tabard){t.add(box(.25*W,.72,.03,.01),o.tabard,[0,.95,.262*W],[-.02,0,0]);t.add(box(.25*W,.05,.035,.01),trim,[0,.62,.27*W]);if(o.sun){t.add(cyl(.055,.055,.03,16),trim,[0,1.18,.27*W],[1.57,0,0]);for(let i=0;i<8;i++)t.add(box(.016,.05,.02,.005),trim,[Math.sin(i*.785)*.085,1.18+Math.cos(i*.785)*.085,.272*W],[0,0,-i*.785])}else t.add(box(.09,.12,.03,.01),trim,[0,1.17,.27*W],[0,0,.785])}
 if(o.vest){for(const s of[-1,1])t.add(box(.14*W,.52,.06,.025),c2,[s*.145*W,1.16,.165*W],[0,s*.3,0]);for(const y of[1.28,1.16,1.04])t.add(cyl(.014,.014,.13,6),'#e9b84a',[0,y,.2*W],[0,0,1.57])}
 if(o.belts){t.add(box(.075,.78,.035,.01),'#2b1a10',[0,1.17,.2*W],[0,0,.68]);t.add(box(.075,.7,.035,.01),'#2b1a10',[0,1.17,.19*W],[0,0,-.68]);for(let i=0;i<4;i++)t.add(cone(.02,.13,6),'#cfd6dc',[-.13+i*.085,1.3-i*.075,.235*W],[Math.PI,0,.5])}
 if(o.stole)for(const s of[-1,1]){t.add(box(.085*W,1.02,.03,.01),o.stole,[s*.105*W,.92,.255*W],[-.07,0,0]);t.add(box(.05,.05,.035,.01),'#fff6dd',[s*.105*W,.5,.3*W],[0,0,.785])}
 if(o.stars)for(const[x,y,z]of[[-.16,.35,.33],[.17,.5,.29],[-.12,.68,.26],[.1,.24,.36],[.15,1.2,.21],[-.14,1.28,.2]])t.add(ico(.028,0),'#ffe48a',[x*W,y,z*W]);
 if(o.cape){const cp=[[.44,0],[.37,.5],[.3,.95],[.2,1.09]];for(const q of[cp,[...cp].reverse()])t.add(lathe(q,16,1.8,2.68),o.cape,[0,.36,-.03],O,[W,1,W*.8],.45);t.add(tor(.2,.03,6.3,18),shade(o.cape,.8),[0,1.42,-.02],[1.5,0,0],[W,.8,1])}
 if(o.fur)for(let i=0;i<11;i++){const a=Math.PI*(.0+i/10);t.add(cone(.055,.17,6),o.fur,[Math.cos(a)*.17*W,1.43,-Math.sin(a)*.12-.02],[-Math.sin(a)*1.1,0,-Math.cos(a)*1.1])}
 if(o.quiver){t.add(cyl(.09,.07,.52,12),'#6b4022',[.12,1.2,-.27],[0,0,.4]);t.add(tor(.09,.015,6.3,12),'#e9b84a',[.03,1.42,-.27],[1.57,.4,0]);for(const k of[-.045,0,.045]){t.add(cyl(.008,.008,.2,5),'#d8b98a',[-.02+k,1.5,-.27],[0,0,.4]);t.add(box(.045,.1,.01,.004),['#d8483a','#f2efe0','#d8483a'][k*22+1|0],[-.05+k,1.59,-.27],[0,0,.4])}t.add(box(.06,.8,.03,.01),'#4a2d1a',[0,1.17,.2*W],[0,0,-.66])}
 if(o.falcon){const x=.34*W+.02;t.add(ball(.075,12),'#8a5a32',[x,1.63,-.02],[.3,0,0],[.85,1.25,1]);t.add(ball(.05,10),'#f2e6cf',[x,1.62,.035],O,[.8,1.2,.7]);t.add(ball(.05,10),'#6b4022',[x,1.75,.01]);t.add(cone(.018,.05,6),'#f0b02c',[x,1.745,.065],[1.57,0,0]);t.add(box(.05,.03,.17,.01),'#5b3519',[x,1.55,-.11],[.5,0,0]);for(const s of[-1,1]){t.add(ball(.05,8),'#5b3519',[x+s*.05,1.64,-.03],[.3,0,0],[.35,1.3,1]);t.add(ball(.009,6),'#161616',[x+s*.028,1.762,.045])}}
 if(o.books){t.add(box(.15,.2,.07,.015),'#3b4fa8',[-bw*1.02,.8,.05],[0,0,.1]);t.add(box(.13,.17,.075,.005),'#f7e8c0',[-bw*1.0,.8,.05],[0,0,.1])}
 if(o.neck){t.add(tor(.12*W,.012,6.3,18),'#ffd769',[0,1.36,.06],[1.15,0,0]);t.add(ico(.035,0),o.neck,[0,1.27,.225*W])}
 const torso=t.mesh(cmat);b.add(torso);
 // Kopf
 const h=new Geo(),hw=.95*Math.min(1.1,W);
 h.add(ball(.2,24),skin,[0,.15,0],O,[hw,1.05,1],.1);h.add(ball(.135,18),skin,[0,.045,.055],O,[1.02*Math.min(1.18,W),F?.8:.88,.95],.1);h.add(ball(F?.032:.042,12),skin,[0,-.035,.14],O,[1.3,.8,1]);
 h.add(ball(.032,12),skin,[0,.105,.205],O,[1,.8,1]);h.add(cyl(.016,.026,.09,8),skin,[0,.15,.193],[.25,0,0]);for(const s of[-1,1])h.add(ball(.017,8),skin,[s*.026,.1,.198]);
 h.add(ball(.045,10),F?'#b8463f':dk,[0,.035,.178],O,[1.05,.2,.4]);h.add(ball(.042,10),F?'#c9554c':shade(skin,.86),[0,.02,.176],O,[.85,.22,.4]);
 for(const s of[-1,1]){const x=s*.074;h.add(ball(.034,14),'#fffdf5',[x,.178,.158],O,[1.05,.85,.7],0);h.add(ball(.019,12),o.eyes||(o.race==='ork'?'#c9451c':pick(['#3f7a4a','#3b6a9a','#6b4527','#4a4a5a'])),[x*.96,.177,.177],O,[1,1,.5],0);h.add(ball(.0095,8),'#120c08',[x*.96,.177,.185],O,[1,1,.5],0);h.add(ball(.005,6),'#ffffff',[x*.96+.007,.184,.189],O,1,0);
  h.add(ball(.038,12),dk,[x,.193,.152],O,[1.08,.62,.72],0);h.add(cyl(.011,.008,.085,6),o.race==='ork'?'#2c3a1c':shade(hair,.8),[x*1.03,.232,.176],[0,0,1.57+s*(F?.12:-.16)]);h.add(ball(.04,10),skin,[s*.09,.09,.13],O,[1,.75,.8],.05);
  if(o.race==='elf'){h.add(cone(.042,.32,8),skin,[s*.31,.215,-.03],[0,s*.25,-s*1.2],[1,1,.5]);}else if(o.race==='ork')h.add(cone(.05,.2,8),skin,[s*.25,.18,-.01],[0,0,-s*1.35],[1,1,.6]);else{h.add(ball(.048,12),skin,[s*.188,.14,-.005],O,[.45,1,.75]);h.add(ball(.026,8),dk,[s*.203,.14,.002],O,[.4,1,.8])}
  if(o.race==='ork')h.add(cone(.02,.095,8),'#f5ecd2',[s*.05,.06,.18],[-.1,0,0])}
 if(o.beard&&!o.mask){h.add(ball(.14,16),hair,[0,.0,.075],O,[1.12*Math.min(1.12,W),.72,.85],.2);const n=o.beard>.3?5:3;for(let i=0;i<n;i++){const k=i-(n-1)/2;h.add(cone(.062,o.beard*(1-Math.abs(k)*.16),8),shade(hair,.92+(i%2)*.14),[k*.052,-.02-o.beard*.36,.135-Math.abs(k)*.018],[Math.PI+.1,0,k*.13])}for(const s of[-1,1])h.add(ball(.042,10),hair,[s*.045,.066,.193],[0,0,-s*.4],[1.4,.5,.6]);if(o.beard>.4){for(const s of[-1,1])h.add(tor(.028,.012,6.3,10),'#ffd769',[s*.052,-.22,.12],[1.57,0,0])}}
 if(o.mous)for(const s of[-1,1])h.add(ball(.05,10),hair,[s*.055,.07,.2],[0,0,-s*.35],[1.5,.6,.7]);
 if(o.mask){h.add(ball(.15,16),o.mask,[0,.055,.07],O,[1.08*Math.min(1.15,W),.68,.98],.2);h.add(cone(.09,.17,8),o.mask,[0,-.06,.12],[Math.PI+.2,0,0],[1.1,1,.5])}
 const hm=o.helm,hc=o.helmc;
 if(hm==='krieger'){h.add(ball(.232,20),hc,[0,.2,-.015],O,[1,.96,1.04]);h.add(box(.05,.2,.045,.015),hc,[0,.175,.225]);h.add(tor(.226,.022,6.3,24),trim,[0,.235,-.01],[1.57,0,0]);h.add(box(.035,.06,.42,.012),trim,[0,.42,-.02]);for(const s of[-1,1]){h.add(cone(.05,.16,10),'#e9dcbc',[s*.28,.31,0],[0,0,-s*1.25]);h.add(cone(.036,.2,10),'#f7efda',[s*.36,.41,0],[0,0,-s*.12]);h.add(box(.03,.17,.13,.012),hc,[s*.2,.09,.09])}}
 else if(hm==='paladin'){h.add(ball(.236,20),hc,[0,.2,-.01],O,[1,1,1.04]);for(const s of[-1,1]){h.add(box(.13,.2,.03,.012),hc,[s*.105,.055,.195],[0,s*.42,0]);for(let i=0;i<3;i++)h.add(box(.03,.2-i*.045,.075,.012),trim,[s*(.25+i*.012),.34-i*.055,-.03-i*.065],[-.5,0,-s*.25])}h.add(tor(.23,.02,6.3,24),trim,[0,.245,-.01],[1.57,0,0]);for(let i=0;i<7;i++)h.add(ball(.05,8),c2,[0,.45-i*i*.007,.06-i*.052],O,[.7,1.1,1])}
 else if(hm==='jaeger'||hm==='schurke'){h.add(ball(.243,20),hc,[0,.17,-.055],O,[1.02,1.1,1]);h.add(tor(.19,.034,6.3,22),shade(hc,.8),[0,.17,.075],[-.08,0,0],[1,1.12,1]);h.add(cone(.13,hm==='schurke'?.3:.2,12),hc,[0,.34,-.19],[-1.05,0,0]);h.add(cyl(.2,.29,.16,16),hc,[0,-.06,-.03],O,[1,1,.85]);if(hm==='jaeger'){h.add(box(.045,.34,.012,.005),'#d8483a',[.2,.42,-.08],[-.5,0,-.35]);h.add(box(.035,.26,.012,.005),'#f2efe0',[.235,.38,-.05],[-.35,0,-.5])}}
 else if(hm==='magier'){h.add(cyl(.38,.4,.03,26),hc,[0,.27,-.01],[-.08,0,0]);h.add(tor(.39,.018,6.3,28),trim,[0,.265,-.01],[1.49,0,0]);h.add(cyl(.12,.215,.26,18),hc,[0,.4,-.02],[-.12,0,0]);h.add(cyl(.055,.125,.22,14),hc,[.02,.62,-.07],[-.4,0,-.12]);h.add(cone(.056,.2,12),hc,[.075,.75,-.17],[-1.1,0,-.5]);h.add(tor(.212,.026,6.3,22),trim,[0,.3,-.01],[1.45,0,0]);h.add(ico(.045,0),'#ffe48a',[0,.36,.2]);if(!o.bald)h.add(ball(.21,18),hair,[0,.14,-.05],O,[1.02,1,.95])}
 else if(hm==='priester'){h.add(ball(.215,18),hair,[0,.19,-.04],O,[1.02,1,1]);if(F||o.long)h.add(box(.33,.4,.12,.055),hair,[0,0,-.15]);h.add(lathe([[.0,0],[.19,0],[.215,.12],[.14,.27],[0,.33]],18),hc,[0,.27,-.02],O,[1,1,.62]);h.add(tor(.2,.02,6.3,20),trim,[0,.3,-.02],[1.57,0,0],[1,.64,1]);h.add(box(.025,.17,.03,.008),trim,[0,.42,.105],[-.2,0,0]);h.add(box(.1,.025,.03,.008),trim,[0,.45,.1],[-.2,0,0])}
 else if(o.cap){h.add(ball(.222,18),o.cap,[0,.24,-.015],O,[1,.66,1]);h.add(cyl(.222,.222,.045,18),shade(o.cap,.8),[0,.22,-.01]);h.add(ball(.21,16),hair,[0,.13,-.045],O,[1,.9,.95]);if(F)h.add(box(.33,.36,.12,.055),hair,[0,.0,-.14])}
 else if(!o.bald){h.add(ball(.216,20),hair,[0,.2,-.035],O,[1.02,1,1]);for(let i=0;i<7;i++){const a=-1.05+i*.35;h.add(ball(.062,10),shade(hair,.92+(i%2)*.14),[Math.sin(a)*.17,.315-Math.abs(a)*.04,.02+Math.cos(a)*.13],[.5,a,0],[1,.7,1.15])}
  if(F){h.add(box(.34,.42,.13,.06),hair,[0,.0,-.14]);for(const s of[-1,1])h.add(cyl(.04,.02,.34,8),hair,[s*.175,.02,.05],[.05,0,s*.06])}if(o.bun){h.add(ball(.1,12),hair,[0,.36,-.16])}
  if(o.race==='ork')for(let i=0;i<4;i++)h.add(cone(.055,.24-i*.03,8),hair,[0,.43-i*.045,.03-i*.08],[-.35-i*.25,0,0])}
 const head=new THREE.Group();head.position.set(0,1.5,0);head.add(h.mesh(cmat));b.add(head);
 const gl=(p,g,x,y,z)=>{const m=g.mesh(glow,false,false);m.position.set(x,y,z);p.add(m);return m};
 if(o.halo)gl(head,new Geo().add(tor(.17,.014,6.3,28),'#ffe9a0',O,[1.35,0,0],1,0),0,.72,-.05);
 const L=leg(-1),RL=leg(1),aL=arm(-1),aR=arm(1);b.add(L,RL,aL,aR);
 const bk=[];
 // Schild am linken Arm
 if(o.shield){const g=new Geo(),c=o.shield;if(o.shieldK==='rund'){g.add(cyl(.33,.33,.045,24),'#7a4a28',O,[0,0,1.57]);g.add(tor(.33,.03,6.3,26),c,O,[0,1.57,0]);g.add(ball(.09,14),c,[-.03,0,0],O,[.7,1,1]);for(let i=0;i<6;i++)g.add(ball(.02,6),c,[-.03,Math.cos(i*1.05)*.23,Math.sin(i*1.05)*.23]);g.add(box(.03,.6,.05,.01),c,[-.01,0,0]);g.add(box(.03,.05,.6,.01),c,[-.01,0,0])}
  else{const sh=pick2();g.add(sh,c,[.02,0,0],[0,-1.57,0],1,.25);g.add(sh,trim,[.035,.0,0],[0,-1.57,0],[1.1,1.1,.6],.2);g.add(cyl(.09,.09,.03,18),'#ffd769',[-.05,.05,0],[0,0,1.57]);for(let i=0;i<8;i++)g.add(box(.02,.08,.03,.006),'#ffd769',[-.05,.05+Math.cos(i*.785)*.14,Math.sin(i*.785)*.14],[i*.785,0,0])}
  const m=g.mesh(cmat);m.position.set(-.13*W,-.42,.03);aL.add(m)}
 // Waffe
 const w=o.weapon;if(w){const g=new Geo(),c=w.c,s=1+w.t*.05,put=(arm,g,sx=1)=>{const m=g.mesh(cmat);m.position.set(0,-.58,.05);arm.add(m);return m};
  if(w.k==='schwert'&&!o.dual){g.add(box((o.cls==='krieger'?.115:.08)*s,.82*s,.024,.01),c,[0,.52*s,0],O,1,.05);g.add(cone((o.cls==='krieger'?.058:.041)*s,.12,4),c,[0,.98*s,0],[0,.785,0],[1.35,1,.3],0);g.add(box(.018,.7*s,.032,.005),shade(c,.7),[0,.48*s,0],O,1,0);g.add(box(.3,.055,.07,.02),'#e9b84a',[0,.09,0]);for(const k of[-1,1])g.add(ball(.035,8),'#e9b84a',[k*.15,.09,0]);g.add(cyl(.024,.024,.19,10),'#4a2d1a',[0,-.02,0]);g.add(ball(.042,10),w.q,[0,-.13,0]);const m=g.mesh(cmat);m.position.set(.3*W,1.62,-.24*W-(o.cape?.13:.05));m.rotation.set(0,0,2.55);b.add(m);bk.push(m)}
  if(o.dual)for(const a of[aL,aR]){const d=new Geo();d.add(box(.055,.4*s,.02,.008),c,[0,.28,0],O,1,.05);d.add(cone(.03,.1,4),c,[0,.28+.24*s,0],[0,.785,0],[1.2,1,.3],0);d.add(box(.15,.035,.05,.012),w.q,[0,.075,0]);d.add(cyl(.02,.02,.13,8),'#2b1a10',[0,0,0]);put(a,d).rotation.x=2.75}
  if(w.k==='stab'){g.add(cyl(.024,.032,1.6,10),o.cls==='priester'?'#e8d9b0':'#6b4022',[0,.12,0]);for(const y of[.2,.62])g.add(tor(.032,.012,6.3,10),'#e9b84a',[0,y,0],[1.57,0,0]);const m=put(aR,g);m.rotation.x=.12;
   if(o.cls==='priester'){const k=new Geo();k.add(tor(.13,.022,6.3,24),c);for(let i=0;i<8;i++)k.add(cone(.02,.09,6),c,[Math.sin(i*.785)*.19,Math.cos(i*.785)*.19,0],[0,0,-i*.785]);const q=k.mesh(cmat);q.position.set(0,1.07,0);m.add(q);gl(m,new Geo().add(ball(.07*s,14),'#fff2b8',O,O,1,.1),0,1.07,0)}
   else{const k=new Geo();for(const a of[0,2.1,4.2]){k.add(tor(.1,.016,2.2,12),c,[Math.cos(a)*.03,0,Math.sin(a)*.03],[0,-a,.4])}const q=k.mesh(cmat);q.position.set(0,1.03,0);m.add(q);gl(m,new Geo().add(ico(.075*s,1),w.q==='#e9e2d0'?'#8fdcff':w.q,O,O,1,.25),0,1.05,0)}}
  if(w.k==='bogen'){g.add(tor(.62,.026,2.2,24),c,[-.42,0,0],[0,0,-1.1]);g.add(cyl(.005,.005,1.1,5),'#f3ead6',[-.14,0,0]);g.add(cyl(.036,.036,.17,10),w.q,[.2,0,0]);for(const k of[-1,1])g.add(ball(.034,8),'#e9b84a',[-.13,k*.55,0]);put(aR,g).rotation.y=1.57}}
 const bl=new THREE.Mesh(blobGeo,blobMat);bl.scale.set(1.25*W,1,1.1*W);bl.position.y=.05;bl.userData.keep=1;root.add(bl);
 const hold=new THREE.Group();hold.position.set(0,-.58,.14);aR.add(hold);
 let orb=null;if(o.orb){orb=new THREE.Group();gl(orb,new Geo().add(ico(.06,1),o.orb,O,O,1,.2),0,0,0);b.add(orb)}
 b.scale.setScalar(R.h);root.scale.setScalar(o.scale||1.06);
 return {root,b,head,torso,L,R:RL,aL,aR,hold,h:R.h*(o.scale||1.06),t:Math.random()*9,robe:o.robe,
  anim(dt,mode,sp=1){ // walk | idle | sit | carry | lie
   const lie=mode==='lie';if(lie!==!!this.lz){this.lz=lie;for(const a of[aL,aR])a.children.forEach((c,i)=>{if(i)c.visible=!lie});if(orb)orb.visible=!lie;for(const m of bk)m.visible=!lie;bl.visible=!lie;b.rotation.x=lie?-Math.PI/2:0;b.position.y=0}
   if(lie){this.t+=dt*1.3;for(const p of[this.L,this.R])p.rotation.x=0;this.aL.rotation.x=this.aR.rotation.x=-.25;this.torso.scale.set(1,1,1+Math.sin(this.t)*.035);this.head.rotation.y=.25;return}
   this.torso.scale.z=1;
   this.t+=dt*(mode.startsWith('walk')?8.5*sp:1.8);const s=Math.sin(this.t),w=mode.startsWith('walk')?.62:0,k=Math.min(1,dt*12);
   if(orb){const a=this.t*.9;orb.position.set(-.48+Math.sin(a)*.06,1.35+Math.sin(a*1.7)*.07,.22+Math.cos(a)*.06)}
   const to=(o,v)=>{o.rotation.x+=(v-o.rotation.x)*k};
   if(mode==='sit'){to(this.L,-1.5);to(this.R,-1.5);to(this.aL,-.7);const d=Math.sin(this.t*.55);to(this.aR,d>.72?-1.9:-.85);this.b.position.y+=(-.36*R.h-this.b.position.y)*k;this.head.rotation.y=Math.sin(this.t*.37)*.5;return}
   this.b.position.y+=((w?Math.abs(s)*.055:0)-this.b.position.y)*k*1.5;
   to(this.L,s*w*(o.robe?.6:1));to(this.R,-s*w*(o.robe?.6:1));
   if(mode.endsWith('carry')){to(this.aL,-1.25);to(this.aR,-1.25)}else if(mode==='work'){to(this.aR,-1.6+Math.sin(this.t*6)*.7);to(this.aL,-.5)}else if(mode==='lute'){to(this.aR,-.95+Math.sin(this.t*5)*.16);to(this.aL,-1.2)}else{to(this.aL,-s*w*.9+(w?0:Math.sin(this.t)*.04)-(o.shield?.35:0));to(this.aR,s*w*.9)}
   this.torso.scale.y=1+(w?0:Math.sin(this.t)*.008);this.head.rotation.y=w?0:Math.sin(this.t*.31)*.28;
  },
  dispose(){root.traverse(o=>{if(!o.userData.keep)o.geometry?.dispose()})}}}
// Wappenschild
let kite=null;const pick2=()=>{if(!kite){const s=new THREE.Shape();s.moveTo(-.24,.3);s.quadraticCurveTo(0,.38,.24,.3);s.quadraticCurveTo(.27,-.12,0,-.42);s.quadraticCurveTo(-.27,-.12,-.24,.3);kite=new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10});if(kite.index)kite=kite.toNonIndexed();kite.computeBoundingBox()}return kite};

export function heroChar(h){
 const C=CLASSES[h.cls],g=h.gear,arm=g.brust,tc=arm?TCOL[arm.t]:null,l=h.look,f=l.f??l.long,kc=g.kopf?TCOL[g.kopf.t]:null,q=arm?QUAL[arm.q].c:null;
 const K={
  krieger:{c1:'#7a2f26',c2:'#5a3a26',plate:tc||'#8d8f96',trim:arm&&arm.q?q:'#c99a4a',tabard:'#a02a22',spikes:1,helmc:kc||'#8d8f96',shield:tc||'#9a9da4',shieldK:'rund',trousers:'#4a3a30',glove:'#4a2d1a',gloveHand:1},
  paladin:{c1:'#e9dcb8',c2:'#2f5fb0',plate:tc?tc:'#e6dcc0',trim:arm&&arm.q?q:'#f2c04a',tabard:'#2f5fb0',sun:1,wings:1,helmc:kc||'#efe6cc',shield:tc||'#d9d2bc',shieldK:'wappen',cape:'#2f5fb0',trousers:'#6b6256',glove:'#7a5a34',gloveHand:1},
  jaeger:{c1:'#5f7a35',c2:'#6b4726',shoulder:tc?shade(tc,.7):'#6b4a2c',trim:arm&&arm.q?q:'#c9a04a',vest:1,fur:'#a8794a',quiver:1,falcon:1,glove:'#5a3a20',helmc:kc?shade(kc,.62):'#46602a',pouch:1,trousers:'#5b4a2c',straps:1,cape:'#46602a'},
  schurke:{c1:'#3a3546',c2:'#231f2c',shoulder:tc?shade(tc,.55):'#2b2735',trim:arm&&arm.q?q:'#8a7f9a',vest:1,belts:1,mask:'#5a1f2e',dual:1,glove:'#1f1b26',gloveHand:1,helmc:kc?shade(kc,.42):'#2b2735',pouch:1,trousers:'#2b2735',straps:1,cape:'#2b2735',boots0:'#1f1b26'},
  magier:{c1:'#4a63c9',c2:'#33459a',robe:1,wide:1,trim:arm&&arm.q?q:'#ffd769',stars:1,helmc:kc?shade(kc,.8):'#3a4fae',books:1,orb:'#8fdcff',shoulder:tc},
  priester:{c1:'#fbf5e6',c2:'#f0e4c8',robe:1,wide:1,trim:arm&&arm.q?q:'#e9b84a',stole:tc?shade(tc,.85):'#b8862c',helmc:kc||'#fbf5e6',halo:1,shoulder:null}}[h.cls];
 const nb=g.hals?GEMS[g.hals.gem]?.c:null;
 return makeChar({...K,cls:h.cls,race:h.race,skin:l.skin,hair:l.hair,beard:l.beard,long:l.long,f,helm:h.cls,neck:nb,boots:g.fuss?shade(TCOL[g.fuss.t],.7):K.boots0||'#4a2d1a',
  weapon:{k:C.wp,t:g.waffe?.t||0,c:g.waffe?TCOL[g.waffe.t]:C.wp==='schwert'?'#c9ccd2':'#a8794a',q:g.waffe?QUAL[g.waffe.q].c:'#c9b28a'}})}
export function guestChar(){
 const race=pick(['mensch','mensch','mensch','zwerg','elf','ork']);const f=Math.random()<.45;
 return makeChar({race,c1:pick(['#b3563a','#4d7a86','#c79a3c','#7a8b45','#8a5a7d','#d9cbb0']),c2:pick(['#6b3b22','#3b4a5c','#7a5a2a','#8c3a2e']),skirt:f,long:f,f,bun:f&&Math.random()<.4,vest:!f,fat:1+Math.random()*.25,beard:!f&&race!=='elf'?(race==='zwerg'?.42:pick([0,.18,.26])):0,cap:pick([null,null,'#6b4a2c','#8c3a2e','#5c6b3a'])})}
export const keeperChar=()=>makeChar({race:'mensch',skin:'#e8b48c',hair:'#a8501e',c1:'#f2ead6',c2:'#7a2f22',apron:'#8fae5a',trousers:'#6b3f24',fat:1.32,mous:1,vest:0,scale:1.14,glove:null});
export const maidChar=i=>makeChar({race:['mensch','zwerg','elf'][i%3],hair:['#c98a2f','#8c2f16','#e8dcc0'][i%3],c1:'#f5edda',c2:['#a33b2c','#3f6a78','#7a8b45'][i%3],skirt:1,long:1,f:1,bun:i%2,apron:'#fbf5e6',scale:1.04});
export const bardChar=()=>{const m=makeChar({race:'elf',hair:'#e0b45a',c1:'#a33b6a',c2:'#5a2a5c',long:1,vest:1,cap:'#a33b6a'});const g=new Geo();g.add(ball(.2,10),'#b56a2c',[0,0,0],[0,0,0],[1,1.2,.5]);g.add(cyl(.05,.05,.02,10),'#2b1a10',[0,.02,.1],[1.57,0,0]);g.add(box(.06,.6,.04,.01),'#6b3f20',[0,.45,0]);const l=g.mesh(cmat);l.position.set(.02,1.02,.36);l.rotation.z=-1.1;m.b.add(l);return m};
export function randomLook(race){const f=Math.random()<.5;return{f,skin:pick(RACES[race].skin),hair:pick(['#5a3218','#2c1c14','#c98a2f','#8c2f16','#d8d2c4']),long:f&&race!=='ork',beard:race==='zwerg'&&!f?.44:race==='mensch'&&!f?pick([0,.2]):0}}
