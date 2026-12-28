// Alle Spielwerte und Formeln an einer Stelle.
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const ri=(a,b)=>Math.floor(rnd(a,b+1));
export const pick=a=>a[Math.floor(Math.random()*a.length)];

export const MENU=[
 {id:'bier',n:'Goldhainer Hell',verb:'zapfen',price:4,cost:1,lvl:1},
 {id:'brot',n:'Bauernbrot',verb:'nehmen',price:3,cost:1,lvl:1},
 {id:'mett',n:'Mettbrötchen',verb:'schmieren',price:6,cost:2,lvl:1},
 {id:'wein',n:'Hainwein',verb:'einschenken',price:9,cost:3,lvl:2},
 {id:'eintopf',n:'Jägereintopf',verb:'schöpfen',price:13,cost:5,lvl:3},
 {id:'met',n:'Honigmet',verb:'einschenken',price:17,cost:7,lvl:5},
 {id:'braten',n:'Wildschweinbraten',verb:'tranchieren',price:25,cost:10,lvl:7},
 {id:'schnaps',n:'Drachenbrand',verb:'einschenken',price:40,cost:16,lvl:10}];
export const menu=id=>MENU.find(m=>m.id===id);
export const STATION_X=[-7.6,-5.7,-3.8,-1.9,0,1.9,3.8,5.7];

export const ZONES=['Goldhainer Forst','Rabenmoor','Eisenkluft','Nebelmarsch','Aschensteppe','Drachenzinne'];
export const TCOL=['#d08a55','#a9b2ba','#dfe8f2','#7fd0c4','#e2763c','#b78cff'];
export const MATS={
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
export const SLOTS={waffe:'Waffe',kopf:'Kopf',brust:'Brust',fuss:'Füße'};
export const KINDS={schwert:'Schwert',bogen:'Bogen',stab:'Stab',platte:'Platte',leder:'Leder',stoff:'Stoff'};
export const QUAL=[{n:'Gewöhnlich',c:'#e9e2d0',m:1},{n:'Ungewöhnlich',c:'#57d04a',m:1.25},{n:'Selten',c:'#4b9bff',m:1.55},{n:'Episch',c:'#c06bff',m:2}];
export const RACES={
 mensch:{n:'Mensch',h:1,w:1,skin:['#e8b48c','#c98d63','#8f5c3c','#f1c7a3'],a:['Bald','Hild','Ger','Wal','Kon','Adel','Rein','Frie'],b:['ric','win','gard','run','mar','hild','bert','a']},
 zwerg:{n:'Zwerg',h:.76,w:1.22,skin:['#eab08a','#d89a74'],a:['Bor','Thur','Gim','Dur','Hel','Brom','Kar'],b:['rik','gund','bart','ga','dok','lind','mund']},
 elf:{n:'Elf',h:1.07,w:.86,skin:['#f3d3bd','#d9b6d8','#bfa0c9'],a:['Ael','Syl','Lor','Mir','Fae','Thal','Eli'],b:['wen','ara','ion','iel','dris','andor','ya']},
 ork:{n:'Ork',h:1.08,w:1.26,skin:['#7da04e','#5f8746','#94a35a'],a:['Grom','Zug','Rak','Mog','Ur','Dra','Kra'],b:['gash','nak','ka','tuk','zha','mok','ga']}};
export const heroName=r=>pick(RACES[r].a)+pick(RACES[r].b);

export const UPG={
 tisch:{lv:[2, 5, 9],n:'Weitere Tische',d:'Mehr Sitzplätze, mehr Gäste gleichzeitig',cost:[80,320,900],val:l=>3+l+' Tische'},
 tablett:{lv:[2, 6],n:'Größeres Tablett',d:'Trag mehr Speisen auf einmal',cost:[60,260],val:l=>4+2*l+' Plätze'},
 hilfe:{lv:[4, 8, 12],n:'Schankhilfe einstellen',d:'Bedient selbstständig die Gäste am Tresen',cost:[160,1100,4500],val:l=>l+(l===1?' Hilfe':' Hilfen')},
 held:{lv:[3, 6, 10],n:'Heldenkammern',d:'Mehr Helden gleichzeitig in deinem Dienst',cost:[110,700,3200],val:l=>[4,6,8,12][l]+' Helden'},
 schmiede:{lv:[3, 5, 8, 11, 14],n:'Bessere Esse',d:'Schaltet Ausrüstung der nächsten Stufe frei',cost:[150,700,2500,8000,22000],val:l=>'bis Stufe '+(l+1)},
 kessel:{lv:[3, 7],n:'Größerer Braukessel',d:'Mehr Bier pro Sud',cost:[90,600],val:l=>12*2**l+' Krüge'},
 alchemie:{lv:[5, 9],n:'Alchemistenwissen',d:'Weniger Kräuter pro Trank',cost:[400,2500],val:l=>4-l+' Kräuter'},
 barde:{lv:[6],n:'Barde engagieren',d:'Gäste warten länger und geben mehr Trinkgeld',cost:[600],val:l=>l?'spielt':'niemand spielt'},
 lieferant:{lv:[7],n:'Fester Lieferant',d:'Füllt leere Vorräte von selbst auf und braut nach',cost:[900],val:l=>l?'liefert':'kein Vertrag'}};

export const repNeed=l=>Math.round(55*1.4**(l-1));
export const priceMult=l=>1+.07*(l-1);
export const xpNeed=l=>100+l*22;
// Quest: mehr Material = höhere Queststufe
export const questLvl=(t,amt)=>t*11+1+Math.round((amt-4)/20*9);
export const gearBonus=it=>it?(it.t+1)*.42*QUAL[it.q].m:0;
export const heroPower=h=>h.lvl+Object.values(h.gear).reduce((s,i)=>s+gearBonus(i),0);
export function odds(h,q){
 const ql=questLvl(q.t,q.amt);
 const raw=risk(h,ql,0,q.pot||{});
 const demand=Math.max(5,Math.round((6+ql*2.2+ql*ql*.09)*(.65+q.amt/24*.6)*(1+raw.dead*1.5)));
 const mot=clamp((q.reward/demand-1)/.5,0,1)*2;
 return {ql,demand,mot,...risk(h,ql,mot,q.pot||{})};
}
function risk(h,ql,mot,pot){
 const eff=heroPower(h)+(h.fed?2:0)+mot+(pot.kraft?4:0),d=eff-ql;
 const ok=clamp(1/(1+Math.exp(-(d/3.5+1.1))),.02,.98);
 const die=clamp(.35-d*.04,.08,.9)*(pot.heil?.4:1);
 return {eff,ok,dead:(1-ok)*die,hurt:(1-ok)*(1-die)};
}
export const questTime=(q)=>Math.round((45+questLvl(q.t,q.amt)*1.6)*(q.pot?.eile?.5:1));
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
export const reqLvl=t=>Math.max(1,t*10-2);

export const GOALS=[
 {t:'Bewirte 3 Gäste am Tresen',k:'served',n:3,g:20,h:'Dreh dich zum Regal, nimm, was der Gast will, und gib es ihm über den Tresen.'},
 {t:'Schicke einen Helden auf eine Quest',k:'sent',n:1,g:25,m:'desk',h:'Helden stehen am Questpult unter dem Wappen an.'},
 {t:'Lass eine Quest gelingen',k:'won',n:1,g:30,m:'portal',h:'Der Held kehrt durch das Portal im Hof zurück. Der Hof liegt hinter der Seitentür.'},
 {t:'Schmiede ein Ausrüstungsteil',k:'crafted',n:1,g:40,m:'forge',h:'Der Amboss steht im Hof. Du brauchst Erz, Leder oder Stoff.'},
 {t:'Rüste einen Helden aus',k:'equipped',n:1,g:30,h:'Öffne „Helden“ und lege ihm das Teil an.'},
 {t:'Braue einen Trank',k:'brewed',n:1,g:50,m:'alch',h:'Kräuter bekommst du über eine Kräuterquest.'},
 {t:'Erreiche Tavernenstufe 5',k:'lvl',n:5,g:150,h:'Gäste und Quests bringen dir Ruf.'},
 {t:'Bringe einen Helden auf Stufe 20',k:'herolvl',n:20,g:400,h:'Gute Ausrüstung hält ihn am Leben.'},
 {t:'Bringe einen Helden auf Stufe 60',k:'herolvl',n:60,g:5000,h:'Die Drachenzinne wartet.'}];
