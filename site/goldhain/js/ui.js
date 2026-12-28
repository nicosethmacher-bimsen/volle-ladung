// Oberfläche
import * as D from './data.js';
import {ic} from './icons.js';
import * as G from './game.js';
import {sfx,toggle,soundOn} from './audio.js';
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pc=v=>Math.round(v*100);
const el=(c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;return e};
const small=()=>innerWidth<760;
export const U={open:null,hero:null,q:{mat:'erz',t:0,amt:4,f:1,pot:{}},c:{slot:'waffe',kind:'schwert',t:0},al:0,forge:null,sel:null,seen:0};
const NAV=[['quest','Quest','quest','1'],['helden','Helden','helden','2'],['schmiede','Schmiede','amboss','3'],['alchemie','Tränke','kessel','4'],['keller','Vorrat','fass','5'],['lager','Lager','kiste','6'],['ausbau','Ausbau','buch','7']];
export const NAVKEYS=Object.fromEntries(NAV.map(n=>[n[3],n[0]]));

// ---- HUD ----
let hudKey='';
export function hud(){
 const S=G.S,g=G.goalNow(),nd=D.repNeed(S.lvl);
 $('#gold').textContent=Math.floor(S.gold).toLocaleString('de-DE');$('#lvl').textContent=S.lvl;$('#rep i').style.width=clampP(S.rep/nd)+'%';$('#rep span').textContent=`Ruf ${Math.floor(S.rep)} / ${nd}`;
 const t=G.tray(),n=G.trayMax(),k=t.join()+n;if(k!==hudKey){hudKey=k;$('#tray').innerHTML=Array.from({length:n},(_,i)=>t[i]?`<button data-a="tray:${i}" title="${D.menu(t[i]).n} zurückstellen" aria-label="${D.menu(t[i]).n} zurückstellen">${ic(t[i],30)}</button>`:'<span></span>').join('')}
 $('#goal').innerHTML=g?`<b>${g.t}</b><em>${g.v} / ${g.n}</em><p>${g.h}</p>`:'<b>Goldhain ist eine Legende</b><p>Alle Aufgaben sind erfüllt.</p>';
}
const clampP=v=>Math.max(0,Math.min(100,v*100));
let trKey='';
export function tracker(){const S=G.S,k=S.quests.map(q=>q.hero+(q.go?1:0)).join();if(k!==trKey){trKey=k;$('#runs').innerHTML=S.quests.map(q=>{const h=S.heroes.find(h=>h.id===q.hero);return h?`<div data-q="${q.hero}"><span style="color:${D.CLASSES[h.cls].c}">${esc(h.name)}</span><small>${ic(q.mat,16,D.TCOL[q.t])}${q.amt} · ${pc(q.ok)} %</small><i><u></u></i><time></time></div>`:''}).join('')}
 for(const q of S.quests){const e=$(`#runs [data-q="${q.hero}"]`);if(e){e.querySelector('u').style.width=clampP(1-q.rem/q.max)+'%';e.querySelector('time').textContent=q.go?mmss(q.rem):'Aufbruch'}}
 const b=G.S.brew;$('#brew').hidden=!b;if(b)$('#brew').textContent=`Sud: ${Math.ceil(b.rem)} Sek.`}
const mmss=s=>`${Math.floor(s/60)}:${String(Math.ceil(s%60)%60).padStart(2,'0')}`;

// ---- Meldungen ----
export function toast(t,d,k){const e=el('toast '+(k||''));if(t){const b=document.createElement('b');b.textContent=t;e.append(b)}const p=document.createElement('p');p.textContent=d;e.append(p);const box=$('#toasts');while(box.children.length>2)box.firstChild.remove();box.append(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),400)},k==='no'||k==='ok'?2400:4600)}
export function log(k,t,who){const e=el('l-'+k);e.textContent=(who?`${who} sagt: `:'')+t;const c=$('#chat');c.append(e);while(c.children.length>40)c.firstChild.remove();c.scrollTop=1e6}
export function result(r){const h=r.hero,T={ok:'Quest geschafft',hurt:'Quest gescheitert',dead:`${h.name} ist gefallen`}[r.res];const e=el('result '+r.res,`${ic(r.res==='dead'?'tod':r.q.mat,44,D.TCOL[r.q.t])}<div><b>${esc(T)}</b><p>${esc(r.res==='ok'?`${h.name} bringt ${r.loot.join(', ')}.`:r.res==='hurt'?`${h.name} kehrt verletzt zurück${r.loot.length?' und rettet '+r.loot[0]:''}. Deine Belohnung behältst du.`:`Letzter Ort: ${r.zone}. Die Ausrüstung ist verloren, die Belohnung bleibt bei dir.`)}</p><small>Gewürfelt ${r.roll}, nötig höchstens ${r.need}${r.up?` · Stufe ${h.lvl} erreicht`:''}</small></div>`);const rb=$('#results');while(rb.children.length>1)rb.firstChild.remove();rb.append(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),400)},r.res==='dead'?9000:6000)}

// ---- Schilder über Köpfen ----
const lab=new Map();
export function labels(proj,eye){const w=innerWidth,h=innerHeight,vis=new Set();
 for(const u of G.units){if(u.kind==='player')continue;const D0=Math.hypot(u.x-eye.x,u.z-eye.z);if(D0>(u.hero?24:15)||!G.sees(eye.x,eye.z,u.x,u.z))continue;const p=proj(u.x,u.m.root.position.y-(u.mode==='sit'?.3:0)+u.m.h*1.98,u.z);if(!p||p.x<-60||p.x>w+60||p.y<-160||p.y>h+40)continue;if(u.state==='bar'&&u.slot<4)p.y=Math.max(p.y,small()?190:150);vis.add(u.id);
  let e=lab.get(u.id);if(!e){e=el('lab');$('#labels').append(e);lab.set(u.id,e);e.k=''}
  const H=u.hero,bar=u.state==='bar',seek=u.state==='quest',front=bar&&u.slot<4,k=[u.name,H?.lvl,H?.hurt>0,bar&&u.order.join(),seek,front,H?.fed].join('|');
  if(k!==e.k){e.k=k;e.innerHTML=(bar?`<div class="ord${front?'':' wait'}">${u.order.map(o=>ic(o,front?26:18)).join('')}<i><u></u></i></div>`:seek?`<div class="ex">!</div>`:'')+`<div class="nm" style="color:${H?D.CLASSES[H.cls].c:u.kind==='helper'||u.kind==='bard'?'#9be27a':'#f5e9cf'}">${H?`<b>${H.lvl}</b>`:''}${esc(u.name||'')}${H?.hurt?' (verletzt)':''}</div>`}
  if(bar){const r=u.pat/u.max,b=e.querySelector('u');b.style.width=r*100+'%';b.style.background=r>.5?'#7ec850':r>.22?'#f0b02c':'#e2483d'}
  const far=p.d>11&&!bar&&!seek;e.classList.toggle('far',far);e.style.transform=`translate(${p.x|0}px,${p.y|0}px) translate(-50%,-100%)`;e.style.zIndex=1000-(p.d*10|0)}
 for(const[id,e]of lab)if(!vis.has(id)){e.remove();lab.delete(id)}}
export function float(u,t,k){const p=U.proj?.(u.x,1.9,u.z);if(!p)return;const e=el('float '+k);e.textContent=t;e.style.left=p.x+'px';e.style.top=p.y+'px';$('#labels').append(e);setTimeout(()=>e.remove(),1400)}
let pr='';export function prompt(t){const k=t?t.t:'';if(k===pr)return;pr=k;const p=$('#prompt');p.hidden=!t;if(t)p.innerHTML=`<kbd>E</kbd>${esc(t.t)}`;document.querySelector('#cross').classList.toggle('on',!!t)}

// ---- Fenster ----
export function open(n,arg){
 if(n==='quest'){U.hero=arg||(U.hero&&avail().includes(U.hero)?U.hero:avail()[0])||null;if(U.hero&&!U.q.touched)sug()}
 if(U.open===n&&!arg&&n!=='quest'&&n!=='schmiede')return close();if(n!=='schmiede')U.forge=null;U.open=n;if(n==='helden')U.sel=arg||U.sel;render();$('#win').hidden=false;U.onOpen?.();$('#win .x').focus({preventScroll:true})}
export function close(){const was=U.open;U.open=null;U.forge=null;$('#win').hidden=true;nav();if(was)U.onClose?.()}
const avail=()=>{const q=G.inQueue();return[...q,...G.S.heroes.filter(h=>!q.includes(h)&&G.canSend(h)&&G.unitOf(h))].filter(G.canSend)};
const sug=()=>{const l=U.hero.lvl;U.q.t=Math.min(5,Math.floor((l-1)/10));U.q.amt=Math.max(4,Math.min(24,4+Math.round(((l-1)%10)/9*20)))};
const nav=()=>{document.querySelectorAll('#bar [data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a==='open:'+U.open))};
export function render(){if(!U.open)return;const p=PAN[U.open],b=$('#body'),y=b.scrollTop;$('#wt').textContent=p[0];b.className='p-'+U.open;b.innerHTML=p[1]();b.scrollTop=y;if(U.open==='quest')calc();nav()}
export function refresh(k){hud();if(k==='hud'){return}if(U.open&&!U.forge&&!U.drag)render()}
const who=h=>`<b style="--c:${D.CLASSES[h.cls].c}">${esc(h.name)}</b><small>Stufe ${h.lvl} ${D.RACES[h.race].n}, ${D.CLASSES[h.cls].n}</small>`;
const gic=(i,s=30)=>`<span class="slot" style="--q:${D.QUAL[i.q].c}">${ic(i.slot==='waffe'?i.kind:i.slot,s,D.TCOL[i.t])}</span>`;
const cost=(r,t)=>Object.entries(r).map(([m,n])=>`<span class="cost${G.S.mats[m][t]<n?' bad':''}">${ic(m,22,D.TCOL[t])}${G.S.mats[m][t]} / ${n} ${D.MATS[m].t[t]}</span>`).join('');
const PAN={
quest:['Quest ausschreiben',()=>{const hs=avail(),q=U.q,S=G.S;if(!U.hero||!hs.includes(U.hero))U.hero=hs[0]||null;
 if(!U.hero)return`<div class="empty">${ic('quest',64)}<p>Gerade ist kein Held frei. Am Questpult rechts in der Taverne stellen sich bald neue Abenteurer an.</p></div>`;
 return`<div class="hs">${hs.map(h=>`<button data-a="hero:${h.id}" class="${h===U.hero?'on':''}">${who(h)}${G.isGuild(h)?'':'<em>neu</em>'}</button>`).join('')}</div>
 <h3>Was soll ${esc(U.hero.name)} holen?</h3><div class="ch four">${Object.entries(D.MATS).map(([k,m])=>`<button data-a="mat:${k}" class="${q.mat===k?'on':''}">${ic(k,28,D.TCOL[q.t])}${m.n}</button>`).join('')}</div>
 <div class="sl"><label for="amt">Menge</label><input type="range" id="amt" min="4" max="24" value="${q.amt}"><output id="oamt"></output></div>
 <div class="sl"><label for="rew">Belohnung</label><input type="range" id="rew" min="50" max="160" value="${Math.round(q.f*100)}"><output id="orew"></output></div>
 <h3>Wohin führt das Portal?</h3><div class="ch zones">${D.ZONES.map((z,i)=>`<button data-a="zone:${i}" class="${q.t===i?'on':''}"><i style="background:${D.TCOL[i]}"></i>${z}<small>Stufe ${D.questLvl(i,4)} bis ${D.questLvl(i,24)}</small></button>`).join('')}</div>
 <h3>Tränke mitgeben</h3><div class="ch four">${Object.entries(D.POTIONS).map(([k,p])=>`<button data-a="pot:${k}" class="${q.pot[k]?'on':''}" ${S.pots[k]?'':'disabled'} title="${p.d}">${ic('trank',26,p.c)}${p.n}<small>${S.pots[k]} da</small></button>`).join('')}</div>
 <div id="odds"></div>`}],
helden:['Deine Helden',()=>{const S=G.S;if(!S.heroes.length)return`<div class="empty">${ic('helden',64)}<p>Noch steht niemand in deinem Dienst. Wer zum ersten Mal eine Quest von dir annimmt, gehört danach zu deinen Helden.</p></div>${dead()}`;
 return`<p class="note">${S.heroes.length} von ${G.heroMax()} Kammern belegt</p>`+S.heroes.map(h=>{const q=S.quests.find(q=>q.hero===h.id),pw=D.heroPower(h),inv=S.inv.filter(i=>G.fits(h,i)),sel=U.sel===h;
 return`<section class="hc"><div class="hh">${who(h)}<div class="xp"><i style="width:${h.lvl>=60?100:h.xp/D.xpNeed(h.lvl)*100}%"></i></div><span class="pw">Kampfkraft ${pw.toFixed(1).replace('.',',')}</span><span class="st">${q?'Auf Quest: '+D.ZONES[q.t]:h.hurt?'Verletzt, erholt sich':h.fed?'Satt: +2 Kampfkraft':'Bereit'} · ${h.done} Quests geschafft</span></div>
 <div class="gr">${Object.entries(D.SLOTS).map(([s,n])=>h.gear[s]?`<div title="${h.gear[s].n}">${gic(h.gear[s])}<small style="color:${D.QUAL[h.gear[s].q].c}">${h.gear[s].n}</small></div>`:`<div>${'<span class="slot leer"></span>'}<small>${n}</small></div>`).join('')}</div>
 <div class="bt">${G.canSend(h)&&G.unitOf(h)?`<button class="go" data-a="give:${h.id}">Quest geben</button>`:''}<button data-a="best:${h.id}">Bestes anlegen</button><button data-a="sel:${h.id}">${sel?'Zuklappen':`Lager (${inv.length})`}</button>${q?'':`<button data-a="fire:${h.id}">${U.fire===h.id?'Wirklich entlassen?':'Entlassen'}</button>`}</div>
 ${sel?`<div class="il">${inv.map(i=>`<button data-a="eq:${h.id}:${i.id}" ${h.lvl<D.reqLvl(i.t)?'disabled':''}>${gic(i)}<span><b style="--c:${D.QUAL[i.q].c}">${i.n}</b><small>+${D.gearBonus(i).toFixed(1).replace('.',',')} Kampfkraft${h.lvl<D.reqLvl(i.t)?`, ab Stufe ${D.reqLvl(i.t)}`:''}</small></span></button>`).join('')||`<p class="note">Für ${D.CLASSES[h.cls].n} liegt nichts bereit. Gebraucht werden ${D.KINDS[D.CLASSES[h.cls].wp]} und ${D.KINDS[D.CLASSES[h.cls].arm]}.</p>`}</div>`:''}</section>`}).join('')+dead()}],
schmiede:['Schmiede',()=>{if(U.forge)return forgeHtml();const c=U.c,S=G.S,mx=S.upg.schmiede,ks=c.slot==='waffe'?['schwert','bogen','stab']:['platte','leder','stoff'];if(!ks.includes(c.kind))c.kind=ks[0];const r=D.recipe(c.slot,c.kind,c.t),ok=G.canPay(r,c.t);
 return`<div class="ch">${Object.entries(D.SLOTS).map(([k,n])=>`<button data-a="slot:${k}" class="${c.slot===k?'on':''}">${ic(k==='waffe'?'schwert':k,28,D.TCOL[c.t])}${n}</button>`).join('')}</div>
 <div class="ch">${ks.map(k=>`<button data-a="kind:${k}" class="${c.kind===k?'on':''}">${D.KINDS[k]}<small>${Object.values(D.CLASSES).filter(x=>x.wp===k||x.arm===k&&c.slot!=='waffe').map(x=>x.n).join(', ')}</small></button>`).join('')}</div>
 <div class="ch tiers">${D.TCOL.map((t,i)=>`<button data-a="tier:${i}" class="${c.t===i?'on':''}" ${i>mx?'disabled':''}><i style="background:${t}"></i>Stufe ${i+1}</button>`).join('')}</div>
 <div class="card">${`<span class="slot big">${ic(c.slot==='waffe'?c.kind:c.slot,52,D.TCOL[c.t])}</span>`}<div><b>${D.gearName(c.slot,c.kind,c.t)}</b><p>+${((c.t+1)*.42).toFixed(1).replace('.',',')} bis +${((c.t+1)*.84).toFixed(1).replace('.',',')} Kampfkraft, tragbar ab Stufe ${D.reqLvl(c.t)}</p>${cost(r,c.t)}</div></div>
 <button class="go big" data-a="forge" ${ok?'':'disabled'}>${ok?'Ans Eisen!':'Material fehlt'}</button><p class="note">Drei Hammerschläge entscheiden über die Güte. Triff den hellen Kern.${mx<5?` Höhere Stufen schaltest du unter „Ausbau“ frei.`:''}</p>`}],
alchemie:['Tränke brauen',()=>{const S=G.S,t=U.al,n=G.herbCost();return`<h3>Kräuter wählen</h3><div class="ch">${D.TCOL.map((c,i)=>`<button data-a="al:${i}" class="${t===i?'on':''}">${ic('kraut',28,c)}${D.MATS.kraut.t[i]}<small>${S.mats.kraut[i]} da</small></button>`).join('')}</div><p class="note">${n} ${D.MATS.kraut.t[t]} ergeben ${t+1} ${t?'Tränke':'Trank'}. Seltenere Kräuter sind ergiebiger.</p>${Object.entries(D.POTIONS).map(([k,p])=>`<div class="card">${ic('trank',44,p.c)}<div><b>${p.n}</b><p>${p.d}</p><small>${S.pots[k]} im Regal</small></div><button class="go" data-a="pbrew:${k}" ${S.mats.kraut[t]>=n?'':'disabled'}>Brauen</button></div>`).join('')}`}],
keller:['Vorratskeller',()=>{const S=G.S;return D.MENU.map(m=>{const l=m.lvl>S.lvl,s=S.stock[m.id]||0;return`<div class="card${l?' lock':''}">${ic(m.id,40)}<div><b>${m.n}</b><p>${l?`Kommt mit Tavernenstufe ${m.lvl} auf die Karte`:`Verkauf für ${G.price(m.id)} Gold`}</p></div>${l?'':`<span class="num${s<3?' bad':''}">${s}</span>${m.id==='bier'?`<button class="go" data-a="brew" ${S.brew?'disabled':''}>${S.brew?'Sud kocht':`${G.brewSize()} brauen`}</button>`:`<button class="go" data-a="buy:${m.id}">10 für ${m.cost*10}</button>`}`}</div>`}).join('')}],
lager:['Lager',()=>{const S=G.S;return`<h3>Material</h3><div class="mg">${Object.entries(D.MATS).map(([k,m])=>m.t.map((n,i)=>`<div class="${S.mats[k][i]?'':'nul'}" title="${n}">${ic(k,28,D.TCOL[i])}<b>${S.mats[k][i]}</b><small>${n}</small></div>`).join('')).join('')}</div>
 <h3>Tränke</h3><div class="ch">${Object.entries(D.POTIONS).map(([k,p])=>`<span class="pill" title="${p.d}">${ic('trank',26,p.c)}${S.pots[k]} ${p.n}</span>`).join('')}</div>
 <h3>Ausrüstung</h3><div class="il">${S.inv.map(i=>`<div>${gic(i)}<span><b style="--c:${D.QUAL[i.q].c}">${i.n}</b><small>${D.QUAL[i.q].n}, +${D.gearBonus(i).toFixed(1).replace('.',',')} Kampfkraft, ab Stufe ${D.reqLvl(i.t)}</small></span><button data-a="sell:${i.id}">Für ${G.sellVal(i)} verkaufen</button></div>`).join('')||'<p class="note">Noch nichts geschmiedet.</p>'}</div>`}],
ausbau:['Taverne ausbauen',()=>Object.entries(D.UPG).map(([k,u])=>{const l=G.S.upg[k],c=u.cost[l];return`<div class="card"><div><b>${u.n}</b><p>${u.d}</p><small>${u.val(l)}${c?` → ${u.val(l+1)}`:''}</small></div>${c?`<button class="go" data-a="up:${k}" ${G.S.gold<c?'disabled':''}>${ic('gold',18)}${c}</button>`:'<span class="max">Voll ausgebaut</span>'}</div>`}).join('')+`<div class="reset"><button data-a="reset">${U.rs?'Wirklich alles löschen?':'Neues Spiel beginnen'}</button></div>`]};
const dead=()=>{const g=G.S.graves;return g.length?`<h3>In Ehren gehalten</h3><ul class="dd">${g.slice(-30).reverse().map(d=>`<li>${ic('tod',20)}<span>${esc(d.n)}, ${D.CLASSES[d.c].n} Stufe ${d.l}</span><small>${d.z}</small></li>`).join('')}</ul>`:''};
function curQ(){const q={mat:U.q.mat,t:U.q.t,amt:U.q.amt,pot:Object.fromEntries(Object.entries(U.q.pot).filter(([k,v])=>v&&G.S.pots[k]>0)),reward:0};const d=D.odds(U.hero,q).demand;q.reward=Math.round(d*U.q.f);return q}
function calc(){if(!U.hero||!$('#odds'))return;const q=curQ(),o=D.odds(U.hero,q),S=G.S,low=q.reward<o.demand,poor=q.reward>S.gold,full=!G.isGuild(U.hero)&&S.heroes.length>=G.heroMax();
 $('#oamt').textContent=`${q.amt} ${D.MATS[q.mat].t[q.t]}`;$('#orew').textContent=`${q.reward} Gold`;
 const a=pc(o.ok),c=pc(o.dead),b=100-a-c;
 $('#odds').innerHTML=`<div class="vs"><span>Queststufe <b>${o.ql}</b></span><span>Kampfkraft <b>${o.eff.toFixed(1).replace('.',',')}</b></span><span>Dauer <b>${mmss(D.questTime(q))}</b></span></div>
 <div class="odds" role="img" aria-label="Erfolg ${a} Prozent, verletzt ${b} Prozent, tot ${c} Prozent"><i class="a" style="flex:${a}"></i><i class="b" style="flex:${b}"></i><i class="c" style="flex:${c}"></i></div><div class="ol"><span class="a">Erfolg ${a} %</span><span class="b">Verletzt ${b} %</span><span class="c">Tod ${c} %</span></div>
 <p class="note">${low?`${esc(U.hero.name)} verlangt mindestens ${o.demand} Gold.`:o.mot>.1?`Gut bezahlt: +${o.mot.toFixed(1).replace('.',',')} Kampfkraft durch Motivation.`:'Mehr Lohn als verlangt macht den Helden stärker.'} Bezahlt wird nur bei Erfolg.</p>
 <button class="go big" data-a="send" ${low||poor||full?'disabled':''}>${full?'Alle Heldenkammern belegt':poor?'Zu wenig Gold':low?'Belohnung zu niedrig':'Durchs Portal schicken'}</button>`}
// Schmiede-Minispiel
function forgeHtml(){const f=U.forge;return`<div class="forge"><span class="slot big" style="--q:${f.done?D.QUAL[f.q].c:'#8a5a32'}">${ic(U.c.slot==='waffe'?U.c.kind:U.c.slot,64,D.TCOL[U.c.t])}</span><b>${f.done?`${D.QUAL[f.q].n}: ${f.it.n}`:`Schlag ${f.n+1} von 3`}</b><div class="fb"><i class="z1"></i><i class="z2"></i><i class="z3"></i><u id="mk"></u></div><div class="hits">${[0,1,2].map(i=>`<span class="h${f.p[i]??'x'}">${f.p[i]===undefined?'':['Daneben','Ordentlich','Gut','Perfekt'][f.p[i]]}</span>`).join('')}</div>${f.done?`<button class="go big" data-a="fdone">Weiter</button>`:`<button class="go big" data-a="hit">Zuschlagen</button><p class="note">Klicken oder Leertaste</p>`}</div>`}
export function forgeTick(dt){const f=U.forge;if(!f||f.done)return;f.t+=dt*(1.5+f.n*.55);f.x=.5+.5*Math.sin(f.t*2);const m=$('#mk');if(m)m.style.left=f.x*100+'%'}
export function hit(){const f=U.forge;if(!f||f.done)return;const d=Math.abs(f.x-.5);f.p.push(d<.04?3:d<.12?2:d<.25?1:0);f.n++;sfx.hammer();if(f.n===3){const s=f.p.reduce((a,b)=>a+b);f.q=s>=8?3:s>=6?2:s>=3?1:0;f.done=true;f.it=G.craft(U.c.slot,U.c.kind,U.c.t,f.q);if(f.q>1)sfx.win()}render()}
const H=id=>[...G.S.heroes,...G.inQueue()].find(h=>h.id===+id),IT=id=>G.S.inv.find(i=>i.id===+id);
const ACT={open:n=>open(n),close,tray:i=>G.putBack(+i),hero:i=>{U.hero=H(i);sug();render()},mat:k=>{U.q.mat=k;render()},zone:i=>{U.q.t=+i;U.q.touched=1;render()},pot:k=>{U.q.pot[k]=!U.q.pot[k];render()},
 send(){const q=curQ();if(G.sendQuest(U.hero,q)){U.q.pot={};U.q.touched=0;U.hero=null;close()}},
 give:i=>open('quest',H(i)),best:i=>G.equipBest(H(i)),sel:i=>{const h=H(i);U.sel=U.sel===h?null:h;render()},eq:(h,i)=>G.equip(H(h),IT(i)),fire:i=>{if(U.fire===+i){U.fire=null;G.dismiss(H(i))}else{U.fire=+i;render()}},
 slot:k=>{U.c.slot=k;render()},kind:k=>{U.c.kind=k;render()},tier:i=>{U.c.t=+i;render()},forge(){if(G.payCraft(U.c.slot,U.c.kind,U.c.t)){U.forge={n:0,p:[],t:0,x:0};render()}},hit,fdone(){U.forge=null;render()},
 al:i=>{U.al=+i;render()},pbrew:k=>G.brewPot(k,U.al),brew:()=>G.brewStart(),buy:k=>G.buy(k),sell:i=>G.sell(IT(i)),up:k=>G.upgrade(k),
 reset(){if(U.rs){U.rs=0;close();U.onReset()}else{U.rs=1;render()}},sound(){const s=toggle();$('#snd').innerHTML=ic(s?'an':'aus',22);U.onSound?.(s)},use:()=>U.use?.()};
export function initUI(){
 $('#bar').innerHTML=NAV.map(([a,n,i,k])=>`<button data-a="open:${a}" aria-label="${n}">${ic(i,34)}<span>${n}</span><kbd>${k}</kbd></button>`).join('');
 $('#coin').innerHTML=ic('gold',24);$('#snd').innerHTML=ic(soundOn()?'an':'aus',22);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...r]=b.dataset.a.split(':');if(!['hit','send','up'].includes(a))sfx.click();ACT[a]?.(...r)});
 document.addEventListener('input',e=>{if(e.target.id==='amt'){U.q.amt=+e.target.value;U.q.touched=1;calc()}if(e.target.id==='rew'){U.q.f=+e.target.value/100;calc()}});
 document.addEventListener('pointerdown',e=>{if(e.target.type==='range')U.drag=1},true);addEventListener('pointerup',()=>U.drag=0,true);addEventListener('pointercancel',()=>U.drag=0,true);
 G.on({toast,log,float,open,refresh,result});hud()}
