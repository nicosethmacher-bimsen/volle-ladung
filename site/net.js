"use strict";
/* Direkte Verbindung zwischen den Spielern (WebRTC über PeerJS).
   Ein öffentlicher Vermittlungsserver stellt nur den ersten Kontakt her, danach reden die Browser direkt miteinander.
   Eigener Vermittlungsserver: window.PEER_OPTS={host,port,path,secure} vor dieser Datei setzen. */
(()=>{
 const OPTS=()=>Object.assign({debug:0},window.PEER_OPTS||{}),PRE="volleladung-",rid=()=>"vl"+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>(b%36).toString(36)).join("");
 const ok=o=>o&&typeof o==="object"&&!Array.isArray(o);
 const err=c=>Object.assign(new Error(c),{code:c});
 function openPeer(id){return new Promise((res,rej)=>{let p,done=false;const t=setTimeout(()=>{if(!done){done=true;p&&p.destroy();rej(err("server"))}},12000);
  try{p=new Peer(id,OPTS())}catch(e){clearTimeout(t);rej(err("server"));return}
  p.on("open",()=>{if(!done){done=true;clearTimeout(t);res(p)}});
  p.on("error",e=>{if(!done){done=true;clearTimeout(t);p.destroy();rej(err(e.type==="unavailable-id"?"taken":e.type==="browser-incompatible"?"browser":"server"))}});
  p.on("disconnected",()=>{if(!p.destroyed)setTimeout(()=>{try{if(!p.destroyed&&p.disconnected)p.reconnect()}catch{}},2000)})})}
 async function join(name,host){
  if(!window.Peer)throw err("server");
  const me=rid(),peer=await openPeer(me),links=new Map(),info=new Map(),subs=new Set();
  let mine={},seq=0,snap=[],dead=false,hub=!!host,door=null,dirty=true,sent=0,queued=false;
  const fire=()=>{if(queued||dead)return;queued=true;queueMicrotask(()=>{queued=false;if(dead)return;snap=[{peer:me,presence:mine,sameTab:true,isMe:true,kind:"viewer"},...[...info].map(([k,v])=>({peer:k,presence:v.p,sameTab:false,isMe:false,kind:"viewer"}))];subs.forEach(f=>f({peers:snap}))})};
  const send=(c,m)=>{try{if(c.open)c.send(m)}catch{}};
  const drop=id=>{if(info.delete(id))fire()};
  function take(m,from){
   if(!ok(m))return;
   if(m.bye){if(typeof m.i==="string"&&m.i!==me){drop(m.i);if(hub)links.forEach((c,k)=>{if(k!==from)send(c,m)})}return}
   if(typeof m.i!=="string"||m.i===me||m.i.length>64||!Number.isFinite(m.n)||!ok(m.p)||(info.size>15&&!info.has(m.i)))return;
   const o=info.get(m.i);if(o&&m.n<=o.n){o.t=performance.now();return}
   const p={...m.p};if(o&&o.p.lob&&p.lob&&JSON.stringify(o.p.lob)===JSON.stringify(p.lob))p.lob=o.p.lob;
   info.set(m.i,{p,n:m.n,t:performance.now()});if(hub)links.forEach((c,k)=>{if(k!==from&&k!==m.i)send(c,m)});fire()}
  function wire(c){
   const up=()=>{if(dead){c.close();return}links.set(c.peer,c);send(c,{i:me,n:seq,p:mine})};
   if(c.open)up();else c.on("open",up);
   c.on("data",m=>take(m,c.peer));
   const gone=()=>{if(links.get(c.peer)===c)links.delete(c.peer)};c.on("close",gone);c.on("error",gone)}
  peer.on("connection",wire);
  const connect=id=>{if(id!==me&&!links.has(id))wire(peer.connect(id,{serialization:"json",reliable:true}))};
  // Die "Tür": unter dem Lobby-Code erreichbar, nennt Neuen die Teilnehmer
  async function openDoor(tries){for(let i=0;i<tries&&!dead&&hub;i++){try{const d=await openPeer(PRE+name);if(dead||!hub){d.destroy();return}door=d;d.on("connection",c=>c.on("open",()=>{send(c,{ids:[me,...links.keys()].slice(0,16)});setTimeout(()=>c.close(),3000)}));return true}catch(e){if(tries===1)throw e;await new Promise(r=>setTimeout(r,6000))}}}
  const kill=()=>{dead=true;clearInterval(tick);subs.clear();if(door)door.destroy();peer.destroy()};
  const flush=()=>{dirty=false;sent=performance.now();const m={i:me,n:++seq,p:mine};links.forEach(c=>{const b=c.dataChannel&&c.dataChannel.bufferedAmount;if(!(b>60000))send(c,m)})};
  const tick=setInterval(()=>{const now=performance.now();if(now-sent>900)flush();for(const[k,v]of info)if(now-v.t>(document.hidden?15000:7000))drop(k)},500);
  try{
   if(host)await openDoor(1);
   else{
    const ids=await new Promise((res,rej)=>{const t=setTimeout(()=>rej(err("blocked")),15000),c=peer.connect(PRE+name,{serialization:"json",reliable:true});
     peer.on("error",e=>{if(e.type==="peer-unavailable"&&String(e.message).includes(PRE+name)){clearTimeout(t);rej(err("nolobby"))}});
     c.on("data",m=>{if(ok(m)&&Array.isArray(m.ids)){clearTimeout(t);res(m.ids.filter(x=>typeof x==="string"&&/^vl[a-z0-9]{4,20}$/.test(x)).slice(0,16));setTimeout(()=>c.close(),200)}})});
    ids.forEach(connect);
    await new Promise((res,rej)=>{const t0=performance.now(),w=setInterval(()=>{if([...links.values()].some(c=>c.open)){clearInterval(w);res()}else if(performance.now()-t0>15000){clearInterval(w);rej(err("blocked"))}},100)});
   }
  }catch(e){kill();throw e}
  fire();await new Promise(r=>setTimeout(r,0));
  addEventListener("pagehide",()=>{links.forEach(c=>send(c,{i:me,bye:1}))});
  return{peers:()=>snap,
   async presence(p){if(dead)return;mine={...mine};for(const k in p)if(p[k]===null)delete mine[k];else mine[k]=p[k];mine=JSON.parse(JSON.stringify(mine));fire();if(!dirty){dirty=true;setTimeout(()=>{if(dirty&&!dead)flush()},Math.max(0,45-(performance.now()-sent)))}},
   onPeers(f){subs.add(f);queueMicrotask(()=>subs.has(f)&&f({peers:snap}));return()=>subs.delete(f)},
   host(on){if(on===hub)return;hub=on;if(on)openDoor(20);else if(door){door.destroy();door=null}},
   async leave(){links.forEach(c=>send(c,{i:me,bye:1}));setTimeout(kill,250)}}}
 window.Online={join};
})();
