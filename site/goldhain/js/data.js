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
 stein:{n:'Stein',t:['Feldstein','Sandstein','Granit','Marmor','Basalt','Sternenfels']},
 eisen:{n:'Beschläge',t:['Kupfernägel','Eisennägel','Stahlklammern','Silberhaken','Glutnieten','Sternenbolzen']},
 ziegel:{n:'Ziegel',t:['Lehmziegel','Backstein','Klinker','Glasurziegel','Feuerziegel','Drachenziegel']},
 glas:{n:'Glas',t:['Flaschenglas','Fensterglas','Buntglas','Mondglas','Feuerglas','Sternenglas']},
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
// Baustoffe gehen nur ins Haus, alles andere nur in die Werkstätten. Zahl = ab welcher Wirtshausstufe
export const BAU={holz:1,stein:3,eisen:6,ziegel:12,glas:18};
export const MATAB={stein:'ab Wirtshaus Stufe 3',eisen:'ab Stufe 6',ziegel:'ab Stufe 12',glas:'ab Stufe 18',erz:'mit der Schmiede',stoff:'mit der Schmiede',leder:'mit der Schmiede',kraut:'mit der Alchemiestube'};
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
 keller:{lv:[3,11,24],n:'Vorratskeller',d:'Mehr Platz für jede Ware',cost:[120,1100,7000],m:[{t:0,mats:{stein:6}},{t:1,mats:{stein:12,eisen:6}},{t:2,mats:{stein:18,ziegel:12}}],val:l=>[40,80,160,300][l]+' Portionen je Ware'},
 betten:{lv:[4,12,22],n:'Weitere Betten',d:'Helden schlafen sich hier nach jeder Quest aus. Ohne Bett dauert die Erholung viel länger',cost:[160,1300,5000],m:[{t:0,mats:{holz:8}},{t:1,mats:{holz:14,eisen:5}},{t:2,mats:{holz:20,eisen:8}}],val:l=>3+3*l+' Betten'},
 tisch:{lv:[3,8,15],n:'Weitere Tische',d:'Mehr Sitzplätze, mehr Gäste gleichzeitig',cost:[90,700,2600],m:[{t:0,mats:{holz:6}},{t:0,mats:{holz:12,eisen:4}},{t:1,mats:{holz:16,eisen:6}}],val:l=>3+l+' Tische'},
 tablett:{lv:[2,9],n:'Größeres Tablett',d:'Trag mehr Speisen auf einmal',cost:[60,800],val:l=>4+2*l+' Plätze'},
 kessel:{lv:[5,13],n:'Größerer Braukessel',d:'Mehr Bier pro Sud',cost:[180,1500],m:[{t:0,mats:{stein:6}},{t:1,mats:{eisen:10,ziegel:8}}],val:l=>12*2**l+' Krüge'},
 hilfe:{lv:[6,16,27],n:'Schankhilfe einstellen',d:'Bedient selbstständig die Gäste am Tresen',cost:[350,3000,9000],val:l=>l+(l===1?' Hilfe':' Hilfen')},
 schmiede:{lv:[14,19,25,32,39],n:'Bessere Esse',d:'Schaltet Ausrüstung der nächsten Stufe frei',cost:[300,1400,4000,10000,22000],m:[{t:1,mats:{ziegel:8}},{t:2,mats:{ziegel:12,eisen:6}},{t:2,mats:{ziegel:18,eisen:10}},{t:3,mats:{ziegel:20,eisen:12}},{t:4,mats:{ziegel:24,eisen:15}}],val:l=>'bis Stufe '+(l+1)},
 alchemie:{lv:[24,35],n:'Alchemistenwissen',d:'Weniger Kräuter pro Trank',cost:[600,3500],m:[{t:2,mats:{glas:10}},{t:3,mats:{glas:18}}],val:l=>4-l+' Kräuter'},
 barde:{lv:[12],n:'Barde engagieren',d:'Gäste warten länger und geben mehr Trinkgeld',cost:[1200],val:l=>l?'spielt':'niemand spielt'},
 lieferant:{lv:[17],n:'Quartiermeister',d:'Schickt freie Helden von selbst los, wenn Waren knapp werden, und braut nach',cost:[3500],val:l=>l?'im Dienst':'niemand im Dienst'},
 // Hauserweiterungen: eigener Raum in der Werkstatt, kosten Gold und Baumaterial
 werkS:{bau:'schmiede',lv:[10],n:'Schmiede',d:'Eigener Raum mit Esse und Amboss: Waffen und Rüstung',cost:[700],m:[{t:0,mats:{holz:18,stein:15,eisen:8}}],val:l=>l?'gebaut':'noch vernagelt'},
 werkA:{bau:'alchemie',lv:[20],n:'Alchemiestube',d:'Trankkessel und Kräuterkammer: Tränke brauen',cost:[2800],m:[{t:1,mats:{holz:18,ziegel:15,glas:12}}],val:l=>l?'gebaut':'noch vernagelt'},
 juwelier:{bau:'juwelier',lv:[30],n:'Juwelierwerkstatt',d:'Ringe und Halsketten aus seltenen Edelsteinen',cost:[7000],m:[{t:2,mats:{holz:20,stein:20,eisen:15,glas:10}}],val:l=>l?'gebaut':'noch vernagelt'},
 werkV:{bau:'verz',lv:[40],n:'Verzauberkammer',d:'Ausrüstung mit magischen Kräften versehen',cost:[14000],m:[{t:3,mats:{holz:20,stein:20,ziegel:20,glas:18}}],val:l=>l?'gebaut':'noch vernagelt'}};
export const CRAFTS={schmiede:{u:'werkS',lv:10,n:'Schmiede',ic:'amboss',spot:'forge'},alchemie:{u:'werkA',lv:20,n:'Tränke',ic:'kessel',spot:'alch'},juwelier:{u:'juwelier',lv:30,n:'Juwelier',ic:'ring',spot:'juw'},verz:{u:'werkV',lv:40,n:'Verzaubern',ic:'zauber',spot:'verz'}};
// Haltbarkeit: hält so viele Quests, je nach Güte
export const durMax=i=>i.gem?0:[20,26,34,45][i.q];
export const WORN=4;
export const ENCH={schaerfe:{n:'Schärfe',c:'#ff7a3d',d:'mehr Kampfkraft'},bestand:{n:'Beständigkeit',c:'#8fd0ff',d:'nutzt sich halb so schnell ab'},schutz:{n:'Schutz',c:'#ffe27a',d:'weniger Todesrisiko'},beute:{n:'Beutezug',c:'#6fe08a',d:'mehr Beute'}};
export const enchCost=t=>({staub:2+t,kraut:3});
export const enchPrice=t=>Math.round(45+(t+1)**2*20);
// Arbeitslohn, wenn der Held seinen eigenen Arkanstaub mitbringt
export const enchFee=t=>5+t*5;
export const dustOf=i=>1+i.q+(i.t>>1);
export const enchVal=(h,e)=>FSLOTS.reduce((a,s)=>a+(h.gear[s]?.e===e?.05+h.gear[s].t*.01:0),0);
// 5 Helden zu Beginn, alle 15 Wirtshausstufen 5 weitere
export const heroCap=l=>5+5*Math.floor(l/15);
export const houseCost=l=>{const t=Math.min(5,Math.floor((l-1)/9)),c={holz:Math.round(5+l*.7)};if(l>=3)c.stein=Math.round(3+l*.45);const x=['eisen','ziegel','glas'].filter(k=>l>=BAU[k]);if(x.length)c[x[l%x.length]]=Math.round(2+l*.4);return{gold:Math.round(30*l**1.45/5)*5,t,mats:c}};

export const repNeed=l=>Math.round(65*l**1.18);
export const priceMult=l=>1+.05*(l-1);
export const xpNeed=l=>100+l*22;
// Quest: mehr Material = höhere Queststufe
export const questLvl=(t,amt)=>t*11+1+Math.round((amt-4)/20*9);
// Abenteuer (q.xp): kein Material, dafür viel mehr Erfahrung
export const ABT=[['Wölfe vertreiben','Räuberlager ausheben'],['Moorgeister bannen','Sumpftrolle jagen'],['Kobolde aus der Mine treiben','Steingolem bezwingen'],['Nebelgeister vertreiben','Hexenzirkel sprengen'],['Feuerelementare löschen','Aschenriesen stellen'],['Drachenbrut bekämpfen','Den Drachen herausfordern']];
const abtT=q=>Math.min(5,Math.floor((q.lv-1)/11));
export const questXp=(h,q,f=1)=>Math.round((80+qLvl(q)*17)*(.7+q.amt/24*.5)*clamp(1+(qLvl(q)-h.lvl)*.08,.1,1.6)*(q.xp?1.7:1)*f);
export const qLvl=q=>q.xp?q.lv:q.good?menu(q.good).gl+Math.round((q.amt-4)/20*5):questLvl(q.t,q.amt);
export const qZone=q=>q.xp?ZONES[abtT(q)]:q.good?menu(q.good).z:ZONES[q.t];
export const qName=q=>q.xp?ABT[abtT(q)][(q.lv-1)%11>5?1:0]:q.good?menu(q.good).g:MATS[q.mat].t[q.t];
export const portions=q=>q.amt*2;
export const gearBonus=it=>it?(it.e==='schaerfe'?(it.t+1)*.3:0)+(it.t+1)*(it.gem?(it.gem==='rubin'?.36:.18):.42)*QUAL[it.q].m:0;
export const heroPower=h=>h.lvl+Object.values(h.gear).reduce((s,i)=>s+gearBonus(i),0);
export function odds(h,q){
 const ql=qLvl(q);
 const raw=risk(h,ql,0,q.pot||{},q.good);
 const demand=Math.max(4,Math.round((6+ql*2.2+ql*ql*.09)*(.65+q.amt/24*.6)*(1+raw.dead*1.5)*(q.good?.6:q.xp?.5:1)));
 const mot=clamp((q.reward/demand-1)/.5,0,1)*2;
 return {ql,demand,mot,...risk(h,ql,mot,q.pot||{},q.good)};
}
function risk(h,ql,mot,pot,good){
 const eff=heroPower(h)+(h.fed?2:0)+mot+(pot.kraft?4:0),d=eff-ql;
 const ok=clamp(1/(1+Math.exp(-(d/3.5+1.1))),.02,.98);
 const die=clamp(.35-d*.04,.08,.9)*(pot.heil?.4:1)*(good?.5:1)*(1-Math.min(.7,gemVal(h,'diamant')+enchVal(h,'schutz')));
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
export const gearPrice=i=>Math.round(14*(i.t+1)**1.9*QUAL[i.q].m*(i.gem?4:1)*(i.e?1.5:1)*(i.slot==='brust'||i.slot==='waffe'?1.25:1));
export const potPrice=(p,l)=>Math.round({heil:12,kraft:14,glueck:14,eile:11}[p]*(1+l*.06));
export const reqLvl=t=>Math.max(1,t*10-2);

export const GOALS=[
 {t:'Bewirte 3 Gäste am Tresen',k:'served',n:3,g:20,h:'Dreh dich zum Regal, nimm, was der Gast will, und gib es ihm über den Tresen.'},
 {t:'Lass einen Helden Vorräte holen',k:'goods',n:1,g:25,m:'desk',h:'Alles, was du verkaufst, bringen dir die Helden. Sie stehen am Questpult unter dem Wappen an. Wer zurückkommt, braucht erst eine Mahlzeit und Schlaf.'},
 {t:'Baue dein Wirtshaus auf Stufe 2 aus',k:'lvl',n:2,g:30,h:'Du brauchst genug Ruf, Gold und Bauholz. Holz bringt dir ein Held. Den Ausbau startest du mit Taste 7.'},
 {t:'Baue dein Wirtshaus auf Stufe 5 aus',k:'lvl',n:5,g:120,h:'Gäste und Quests bringen dir Ruf. Ab Stufe 3 braucht dein Haus auch Steine. Welche, siehst du unter Taste 7.'},
 {t:'Baue dein Wirtshaus auf Stufe 10 aus',k:'lvl',n:10,g:400,h:'Dann wird aus der Schänke ein Gasthof, und du kannst die Schmiede errichten.'},
 {t:'Errichte die Schmiede',k:'upg',u:'werkS',n:1,g:100,h:'Taste 7, ganz oben unter Hauserweiterungen.'},
 {t:'Schmiede ein Ausrüstungsteil',k:'crafted',n:1,g:80,m:'forge',h:'Stell dich an den Amboss. Du brauchst Erz, Leder oder Stoff.'},
 {t:'Erfülle einen Auftrag vom Brett',k:'sold',n:1,g:120,m:'brett',h:'Helden hängen ihre Wünsche ans Brett in der Werkstatt. Fehlt Material, schick jemanden danach. Fertige Ware holen sie nach dem Abenteuer am Tisch ab.'},
 {t:'Bringe einen Helden auf Stufe 20',k:'herolvl',n:20,g:600,h:'Gute Ausrüstung hält ihn am Leben. Sie nutzt sich ab, sorge für Nachschub.'},
 {t:'Baue dein Wirtshaus auf Stufe 20 aus',k:'lvl',n:20,g:2000,h:'Größere Häuser brauchen bessere Baustoffe, bald auch Ziegel und Glas.'},
 {t:'Errichte die Alchemiestube',k:'upg',u:'werkA',n:1,g:300,h:'Taste 7, ganz oben unter Hauserweiterungen.'},
 {t:'Braue einen Trank',k:'brewed',n:1,g:150,m:'alch',h:'Kräuter bekommst du über eine Kräuterquest.'},
 {t:'Baue dein Wirtshaus auf Stufe 30 aus',k:'lvl',n:30,g:5000,h:'Dann kannst du die Juwelierwerkstatt errichten.'},
 {t:'Fertige ein Schmuckstück',k:'jewels',n:1,g:2000,h:'Edelsteine finden Helden selten auf Quests ab Stufe 30.'},
 {t:'Baue dein Wirtshaus auf Stufe 40 aus',k:'lvl',n:40,g:8000,h:'Dann kannst du die Verzauberkammer errichten.'},
 {t:'Verzaubere ein Ausrüstungsteil',k:'ench',n:1,g:3000,h:'Ab jetzt wird zerbrochene Ausrüstung zu Arkanstaub im Beutel des Helden. Damit lässt er sich von dir verzaubern.'},
 {t:'Bringe einen Helden auf Stufe 60',k:'herolvl',n:60,g:8000,h:'Die Drachenzinne wartet.'}];
