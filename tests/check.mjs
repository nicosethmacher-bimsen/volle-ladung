// Prüft das Spiel ohne Browser: Dateien, Syntax und ein simuliertes Rennen auf jeder Strecke.
import {readFileSync,existsSync} from "node:fs";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";
const site=join(dirname(fileURLToPath(import.meta.url)),"..","site"),html=readFileSync(join(site,"index.html"),"utf8");
let bad=0;const ok=(c,t)=>{console.log((c?"ok      ":"FEHLER  ")+t);if(!c)bad++};

for(const m of html.matchAll(/(?:src=|href=|url\()"?([\w./-]+\.(?:js|css|woff2))/g))ok(existsSync(join(site,m[1])),"Datei vorhanden: "+m[1]);
const code=html.match(/<script>\s*("use strict";[\s\S]*?)<\/script>/)[1];
for(const[n,c]of[["index.html",code],["net.js",readFileSync(join(site,"net.js"),"utf8")]]){let e="";try{new vm.Script(c)}catch(x){e=" ("+x.message+")"}ok(!e,"Syntax: "+n+e)}

const phys=code.slice(code.indexOf("const $="),code.indexOf("/* ================= 3D"));
const race=`(()=>{const out=[];for(let t=0;t<TRACKS.length;t++)for(let c=0;c<CLS.length;c++){TR=makeTrack(t);const k=newCar({c,own:true,bot:true,seed:.5});place(k,0);let s=0,lost=0;
while(k.dist<TR.L*2&&s<400){step(k,drive(k,[k],2),1/60);s+=1/60;if(!k.pit&&!k.loop){const[l,r]=edge(k.s);if(k.lat<l-.3||k.lat>r+.3)lost++}}
out.push({name:TRACKS[t].n+", "+CLS[c].n,s,lost,fin:k.dist>=TR.L*2&&Number.isFinite(k.x+k.z+k.e)})}return out})()`;
for(const r of vm.runInNewContext(phys+race,{window:{},document:{}}))ok(r.fin&&!r.lost&&r.s<200,`Testrennen ${r.name}: 2 Runden in ${r.s.toFixed(0)} s`);
if(bad){console.error(bad+" Fehler, es wird nichts veröffentlicht.");process.exit(1)}console.log("Alles in Ordnung.");
