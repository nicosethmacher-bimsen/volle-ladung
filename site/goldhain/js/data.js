// Alle Spielwerte und Formeln an einer Stelle.
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const ri=(a,b)=>Math.floor(rnd(a,b+1));
export const pick=a=>a[Math.floor(Math.random()*a.length)];

// g = Zutat, die ein Held holt; gl = Grundstufe der Quest; z = Ort
export const MENU=[
 {id:'bier',n:'Goldhainer Hell',verb:'zapfen',price:4,lvl:1,g:'Hopfen',gl:1,z:'Hopfengärten'},
 {id:'brot',n:'Bauernbrot',verb:'nehmen',price:3,lvl:1,g:'Korn',gl:1,z:'Mühlental'},
 {id:'mett',n:'Mettbrötchen',verb:'schmieren',price:6,lvl:1,g:'Schweinefleisch',gl:1,z:'Schweinehof'},
 {id:'wein',n:'Hainwein',verb:'einschenken',price:9,lvl:4,g:'Trauben',gl:5,z:'Sonnenhänge'},
 {id:'kaese',n:'Bergkäse',verb:'schneiden',price:11,lvl:7,g:'Käselaibe',gl:8,z:'Hochalm'},
 {id:'eintopf',n:'Jägereintopf',verb:'schöpfen',price:14,lvl:10,g:'Wildgemüse',gl:12,z:'Rabenmoor'},
 {id:'met',n:'Honigmet',verb:'einschenken',price:18,lvl:14,g:'Honig',gl:17,z:'Riesenbienenwald'},
 {id:'kuchen',n:'Apfelkuchen',verb:'nehmen',price:22,lvl:18,g:'Goldäpfel',gl:22,z:'Feengarten'},
 {id:'braten',n:'Wildschweinbraten',verb:'tranchieren',price:28,lvl:23,g:'Wildschweine',gl:28,z:'Borstenwald'},
 {id:'schnaps',n:'Drachenbrand',verb:'einschenken',price:38,lvl:28,g:'Feuerbeeren',gl:35,z:'Aschensteppe'},
 {id:'bock',n:'Königsbock',verb:'zapfen',price:50,lvl:36,g:'Königsmalz',gl:43,z:'Zwergenhallen'},
 {id:'steak',n:'Drachensteak',verb:'servieren',price:70,lvl:45,g:'Drachenfleisch',gl:54,z:'Drachenzinne'}];
export const menu=id=>MENU.find(m=>m.id===id);
export const STATION_X=MENU.map((_,i)=>-7.9+i*1.32);

export const ZONES=['Goldhainer Forst','Rabenmoor','Eisenkluft','Nebelmarsch','Aschensteppe','Drachenzinne'];
export const TCOL=['#d08a55','#a9b2ba','#dfe8f2','#7fd0c4','#e2763c','#b78cff'];
export const MATS={
 holz:{n:'Bauholz',t:['Fichtenholz','Eichenholz','Eisenbuche','Silberbirke','Glutzeder','Sternenholz']},
 erz:{n:'Erz',t:['Kupfererz','Eisenerz','Silbererz','Mondsilber','Gluterz','Sternenstahl']},
 leder:{n:'Leder',t:['Wolfsleder','Eberleder','Bärenleder','Greifenleder','Echsenleder','Drachenleder']},
 stoff:{n:'Stoff',t:['Leinen','Wolle','Seide','Samt','Nebelseide','Sternenzwirn']},
 kraut:{n:'Kräuter',t:['Goldblatt','Hainwurz','Mondkelch','Nebelfarn','Glutdorn','Drachenblüte']}};
export const POTIONS={
 heil:{n:'Heiltrank',d:'Senkt das Todesrisiko bei Fehlschlag um 60 %',c:'#e2483d'},
 kraft:{n:'Krafttrank',d:'+4 Kampfkraft für diese Quest',c:'#f0a63a'},
 glueck:{n:'Glückstrank',d:'+50 % Beute bei Erfolg',c:'#5fc26a'},
 eile:{n:'Eiltrank',d:'Halbiert die Reisezeit',c:'#58a8ee'}};
export const CLASSES={
 krieger:{n:'Krieger',c:'#c9976a',arm:'platte',wp:'schwert'},
 paladin:{n:'Paladin',c:'#f29ac0',arm:'platte',wp:'schwert'},
 jaeger:{n:'Jäger',c:'#a6d470',arm:'leder',wp:'bogen'},
 schurke:{n:'Schurke',c:'#ffef66',arm:'leder',wp:'schwert'},
 magier:{n:'Magier',c:'#6fd0f0',arm:'stoff',wp:'stab'},
 priester:{n:'Priester',c:'#ffffff',arm:'stoff',wp:'stab'}};
export const SLOTS={waffe:'Waffe',kopf:'Kopf',brust:'Brust',fuss:'Füße',hals:'Hals',ring:'Ring'};
export const FSLOTS=['waffe','kopf','brust','fuss'];
export const GEMS={rubin:{n:'Rubin',c:'#ff4d4d',e:'doppelte Kampfkraft'},smaragd:{n:'Smaragd',c:'#46d86e',e:'mehr Beute'},saphir:{n:'Saphir',c:'#4d8dff',e:'kürzere Reise'},diamant:{n:'Diamant',c:'#e6fbff',e:'weniger Todesrisiko'}};
export const gemVal=(h,g)=>['hals','ring'].reduce((s,k)=>{const i=h.gear[k];return s+(i&&i.gem===g?(.06+i.t*.015)*QUAL[i.q].m*(k==='hals'?1.4:1):0)},0);
export const RANKS=[[1,'Bretterschänke'],[5,'Dorfschänke'],[10,'Gasthof'],[20,'Großes Wirtshaus'],[30,'Brauhaus'],[45,'Königliches Brauhaus'],[60,'Legende von Goldhain']];
export const rank=l=>RANKS.filter(r=>l>=r[0]).pop()[1];
export const KINDS={schwert:'Schwert',bogen:'Bogen',stab:'Stab',platte:'Platte',leder:'Leder',stoff:'Stoff',schmuck:'Schmuck'};
export const QUAL=[{n:'Gewöhnlich',c:'#e9e2d0',m:1},{n:'Ungewöhnlich',c:'#57d04a',m:1.25},{n:'Selten',c:'#4b9bff',m:1.55},{n:'Episch',c:'#c06bff',m:2}];
export const RACES={
 mensch:{n:'Mensch',h:1,w:1,skin:['#e8b48c','#c98d63','#8f5c3c','#f1c7a3'],a:['Bald','Hild','Ger','Wal','Kon','Adel','Rein','Frie'],b:['ric','win','gard','run','mar','hild','bert','a']},
 zwerg:{n:'Zwerg',h:.76,w:1.22,skin:['#eab08a','#d89a74'],a:['Bor','Thur','Gim','Dur','Hel','Brom','Kar'],b:['rik','gund','bart','ga','dok','lind','mund']},
 elf:{n:'Elf',h:1.07,w:.86,skin:['#f3d3bd','#d9b6d8','#bfa0c9'],a:['Ael','Syl','Lor','Mir','Fae','Thal','Eli'],b:['wen','ara','ion','iel','dris','andor','ya']},
 ork:{n:'Ork',h:1.08,w:1.26,skin:['#7da04e','#5f8746','#94a35a'],a:['Grom','Zug','Rak','Mog','Ur','Dra','Kra'],b:['gash','nak','ka','tuk','zha','mok','ga']}};
export const heroName=r=>pick(RACES[r].a)+pick(RACES[r].b);

export const UPG={
 keller:{lv:[3,11,24],n:'Vorratskeller',d:'Mehr Platz für jede Ware',cost:[120,1100,7000],val:l=>[40,80,160,300][l]+' Portionen je Ware'},
 betten:{lv:[4,9,17,26],n:'Weitere Betten',d:'Verletzte Helden schlafen sich hier gesund. Ohne Bett dauert es dreimal so lang',cost:[140,700,2800,7000],val:l=>2+2*l+' Betten'},
 tisch:{lv:[3,8,15],n:'Weitere Tische',d:'Mehr Sitzplätze, mehr Gäste gleichzeitig',cost:[90,700,2600],val:l=>3+l+' Tische'},
 tablett:{lv:[2,9],n:'Größeres Tablett',d:'Trag mehr Speisen auf einmal',cost:[60,800],val:l=>4+2*l+' Plätze'},
 kessel:{lv:[5,13],n:'Größerer Braukessel',d:'Mehr Bier pro Sud',cost:[180,1500],val:l=>12*2**l+' Krüge'},
 hilfe:{lv:[6,16,27],n:'Schankhilfe einstellen',d:'Bedient selbstständig die Gäste am Tresen',cost:[350,3000,9000],val:l=>l+(l===1?' Hilfe':' Hilfen')},
 schmiede:{lv:[6,12,18,25,33],n:'Bessere Esse',d:'Schaltet Ausrüstung der nächsten Stufe frei',cost:[300,1400,4000,10000,22000],val:l=>'bis Stufe '+(l+1)},
 alchemie:{lv:[8,19],n:'Alchemistenwissen',d:'Weniger Kräuter pro Trank',cost:[600,3500],val:l=>4-l+' Kräuter'},
 barde:{lv:[12],n:'Barde engagieren',d:'Gäste warten länger und geben mehr Trinkgeld',cost:[1200],val:l=>l?'spielt':'niemand spielt'},
 lieferant:{lv:[17],n:'Quartiermeister',d:'Schickt freie Helden von selbst los, wenn Waren knapp werden, und braut nach',cost:[3500],val:l=>l?'im Dienst':'niemand im Dienst'},
 juwelier:{lv:[30],n:'Juwelierschmiede',d:'Ringe und Halsketten aus seltenen Edelsteinen',cost:[9000],val:l=>l?'steht in der Werkstatt':'noch nicht gebaut'}};
// 5 Helden zu Beginn, alle 15 Wirtshausstufen 5 weitere
export const heroCap=l=>5+5*Math.floor(l/15);
export const houseCost=l=>{const t=Math.min(5,Math.floor((l-1)/9)),c={holz:Math.round(5+l*.9)};if(l>=5)c.erz=Math.round(2+l*.5);if(l>=12)c.stoff=Math.round(l*.4);return{gold:Math.round(30*l**1.45/5)*5,t,mats:c}};

export const repNeed=l=>Math.round(65*l**1.18);
export const priceMult=l=>1+.05*(l-1);
export const xpNeed=l=>100+l*22;
// Quest: mehr Material = höhere Queststufe
export const questLvl=(t,amt)=>t*11+1+Math.round((amt-4)/20*9);
export const qLvl=q=>q.good?menu(q.good).gl+Math.round((q.amt-4)/20*5):questLvl(q.t,q.amt);
export const qZone=q=>q.good?menu(q.good).z:ZONES[q.t];
export const qName=q=>q.good?menu(q.good).g:MATS[q.mat].t[q.t];
export const portions=q=>q.amt*2;
export const gearBonus=it=>it?(it.t+1)*(it.gem?(it.gem==='rubin'?.36:.18):.42)*QUAL[it.q].m:0;
export const heroPower=h=>h.lvl+Object.values(h.gear).reduce((s,i)=>s+gearBonus(i),0);
export function odds(h,q){
 const ql=qLvl(q);
 const raw=risk(h,ql,0,q.pot||{},q.good);
 const demand=Math.max(4,Math.round((6+ql*2.2+ql*ql*.09)*(.65+q.amt/24*.6)*(1+raw.dead*1.5)*(q.good?.6:1)));
 const mot=clamp((q.reward/demand-1)/.5,0,1)*2;
 return {ql,demand,mot,...risk(h,ql,mot,q.pot||{},q.good)};
}
function risk(h,ql,mot,pot,good){
 const eff=heroPower(h)+(h.fed?2:0)+mot+(pot.kraft?4:0),d=eff-ql;
 const ok=clamp(1/(1+Math.exp(-(d/3.5+1.1))),.02,.98);
 const die=clamp(.35-d*.04,.08,.9)*(pot.heil?.4:1)*(good?.5:1)*(1-Math.min(.6,gemVal(h,'diamant')));
 return {eff,ok,dead:(1-ok)*die,hurt:(1-ok)*(1-die)};
}
export const questTime=(q,h)=>Math.round((q.good?35+qLvl(q)*1.3+q.amt:45+qLvl(q)*1.6)*(q.pot?.eile?.5:1)*(h?1-Math.min(.5,gemVal(h,'saphir')):1));
export const jewelRecipe=(slot)=>slot==='ring'?{gem:1,erz:4}:{gem:2,erz:6};
export const jewelName=(slot,gem,t)=>GEMS[gem].n+(slot==='ring'?'ring':'kette')+' aus '+['Kupfer','Eisen','Silber','Mondsilber','Gluterz','Sternenstahl'][t];
export function recipe(slot,kind,t){
 const o={schwert:{erz:6,leder:2},bogen:{leder:5,erz:3},stab:{stoff:5,erz:3}}[kind];
 if(o)return o;
 const m={platte:'erz',leder:'leder',stoff:'stoff'}[kind];
 return slot==='brust'?{[m]:8,[m==='leder'?'stoff':'leder']:2}:{[m]:slot==='kopf'?4:5};
}
const NM={schwert:'Klinge',bogen:'Langbogen',stab:'Stab',platte:{kopf:'Helm',brust:'Harnisch',fuss:'Panzerstiefel'},leder:{kopf:'Kapuze',brust:'Wams',fuss:'Pirschstiefel'},stoff:{kopf:'Hut',brust:'Robe',fuss:'Schuhe'}};
const PRE={erz:['Kupfer','Eisen','Silber','Mondsilber','Glut','Sternenstahl'],leder:['Wolfs','Eber','Bären','Greifen','Echsen','Drachen'],stoff:['Leinen','Woll','Seiden','Samt','Nebel','Sternen']};
export function gearName(slot,kind,t){
 const fam={schwert:'erz',platte:'erz',bogen:'leder',leder:'leder',stab:'stoff',stoff:'stoff'}[kind];
 const a=PRE[fam][t],b=slot==='waffe'?NM[kind]:NM[kind][slot];return a+b.toLowerCase();
}
export const gearPrice=i=>Math.round(14*(i.t+1)**1.9*QUAL[i.q].m*(i.gem?4:1)*(i.slot==='brust'||i.slot==='waffe'?1.25:1));
export const potPrice=(p,l)=>Math.round({heil:12,kraft:14,glueck:14,eile:11}[p]*(1+l*.06));
export const reqLvl=t=>Math.max(1,t*10-2);

export const GOALS=[
 {t:'Bewirte 3 Gäste am Tresen',k:'served',n:3,g:20,h:'Dreh dich zum Regal, nimm, was der Gast will, und gib es ihm über den Tresen.'},
 {t:'Lass einen Helden Vorräte holen',k:'goods',n:1,g:25,m:'desk',h:'Alles, was du verkaufst, bringen dir die Helden. Sie stehen am Questpult unter dem Wappen an.'},
 {t:'Baue dein Wirtshaus auf Stufe 2 aus',k:'lvl',n:2,g:30,m:'desk',h:'Du brauchst genug Ruf, Gold und Bauholz. Holz bringt dir ein Held. Den Ausbau startest du mit Taste 7.'},
 {t:'Schmiede ein Ausrüstungsteil',k:'crafted',n:1,g:40,m:'forge',h:'Der Amboss steht in der Werkstatt hinter der Seitentür. Du brauchst Erz, Leder oder Stoff.'},
 {t:'Rüste einen Helden aus',k:'equipped',n:1,g:30,h:'Öffne „Helden“ und lege ihm das Teil an.'},
 {t:'Verkaufe Ausrüstung oder einen Trank',k:'sold',n:1,g:60,m:'stand',h:'Kunden kommen an den Verkaufsstand neben dem Amboss. Sie wünschen sich nur, was du auch herstellen kannst.'},
 {t:'Braue einen Trank',k:'brewed',n:1,g:50,m:'alch',h:'Kräuter bekommst du über eine Kräuterquest.'},
 {t:'Baue dein Wirtshaus auf Stufe 5 aus',k:'lvl',n:5,g:150,h:'Gäste und Quests bringen dir Ruf.'},
 {t:'Baue dein Wirtshaus auf Stufe 10 aus',k:'lvl',n:10,g:500,h:'Dann wird aus der Schänke ein Gasthof.'},
 {t:'Bringe einen Helden auf Stufe 20',k:'herolvl',n:20,g:600,h:'Gute Ausrüstung hält ihn am Leben.'},
 {t:'Baue dein Wirtshaus auf Stufe 20 aus',k:'lvl',n:20,g:2000,h:'Größere Häuser brauchen besseres Holz.'},
 {t:'Baue dein Wirtshaus auf Stufe 30 aus',k:'lvl',n:30,g:5000,h:'Dann kannst du die Juwelierschmiede errichten.'},
 {t:'Fertige ein Schmuckstück',k:'jewels',n:1,g:2000,h:'Edelsteine finden Helden selten auf Quests ab Stufe 30.'},
 {t:'Bringe einen Helden auf Stufe 60',k:'herolvl',n:60,g:8000,h:'Die Drachenzinne wartet.'}];
