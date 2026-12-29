// Eigene Stücke für die Taverne: Tonleiterstufen (0 = Grundton, 7 = Oktave), . = halten, - = Pause
const SK={dorisch:[0,2,3,5,7,9,10],moll:[0,2,3,5,7,8,10],dur:[0,2,4,5,7,9,11],mixo:[0,2,4,5,7,9,10]};
const L=s=>s.trim().split('|').map(b=>b.trim().split(/\s+/));
export const SONGS=[
 {n:'Zum goldenen Krug',root:50,sk:'dorisch',st:.19,lead:'laute',zweit:'floete',beat:'jig',ch:{A:[0,6,0,4,0,6,3,0],B:[2,6,0,4,2,6,4,0]},form:'AABBAB',
  A:L('0 1 2 4 . 4|3 4 3 1 . -1|0 1 2 4 . 5|4 2 1 1 . .|0 1 2 4 . 4|6 5 3 1 . 3|5 4 3 2 3 1|0 . . 0 . -'),
  B:L('4 . 6 9 . 8|8 6 5 3 . 5|4 . 5 7 6 4|4 2 1 1 . .|4 . 6 9 . 9|10 9 8 6 . 5|4 6 5 3 2 1|0 . . 0 . -')},
 {n:'Abend im Hain',root:55,sk:'dur',st:.36,lead:'floete',zweit:'harfe',beat:'walzer',pad:1,ch:{A:[0,5,3,4,0,5,4,0],B:[3,4,0,5,3,1,4,0]},form:'ABAB',
  A:L('4 . . . 5 4|2 . . . . -|3 . 4 5 . 3|4 . . . . -|4 . . 7 . 6|5 . 4 2 . .|1 . 2 4 . 1|0 . . . . -'),
  B:L('5 . . 7 . 5|4 . 6 8 . .|7 . . 4 . 2|2 . . . . -|5 . 7 9 . 8|8 . 5 3 . .|4 . 3 1 . 1|0 . . . . -')},
 {n:'Marsch der Bergzwerge',root:45,sk:'moll',st:.21,lead:'horn',zweit:'laute',beat:'marsch',pad:1,ch:{A:[0,0,5,6,0,2,6,0],B:[5,6,2,0,5,6,4,0]},form:'AABAB',
  A:L('7 . . 7 9 . 7 .|4 . . . 4 . 6 .|7 . . 9 7 . 5 .|6 . . . . . - .|7 . . 7 9 . 11 .|11 . 10 . 9 . . .|8 . 6 . 8 . 6 .|7 . . . . . - .'),
  B:L('9 . . . 7 . 9 .|10 . . . 8 . 10 .|11 . . 9 . . 6 .|7 . . . . . 4 .|9 . . . 7 . 5 .|6 . 8 . 10 . 8 .|8 . 6 . 4 . 6 .|7 . . . . . - .')},
 {n:'Mondlicht über dem Moor',root:57,sk:'moll',st:.44,lead:'fidel',zweit:'harfe',beat:'still',pad:1,ch:{A:[0,5,2,6,0,3,4,0],B:[5,6,0,2,3,0,4,0]},form:'ABA',
  A:L('0 . . . 2 . 1 .|0 . . . . . -2 .|-1 . . 1 2 . . .|1 . . . . . - .|4 . . . 2 . 4 .|3 . . 2 0 . . .|1 . . 0 -1 . . .|0 . . . . . - .'),
  B:L('5 . . . 4 . 2 .|3 . . . 1 . . .|4 . . 5 4 . 2 .|2 . . . . . 1 .|3 . . . 5 . 3 .|2 . . 1 0 . . .|1 . -1 . 1 . . .|0 . . . . . - .')},
 {n:'Tanz der Fassbinder',root:55,sk:'mixo',st:.155,lead:'fidel',zweit:'laute',beat:'reel',ch:{A:[0,0,6,6,0,0,6,0],B:[0,3,0,6,0,3,4,0]},form:'AABBAABB',
  A:L('0 2 4 2 7 4 2 4|0 2 4 2 5 4 2 0|-1 1 3 1 6 3 1 3|-1 1 3 5 4 3 2 1|0 2 4 2 7 4 2 4|7 8 9 7 8 7 5 4|6 5 3 1 3 5 4 1|0 . 0 2 0 . - .'),
  B:L('9 . 7 9 8 7 4 7|10 9 7 5 7 5 3 5|9 . 7 9 8 7 4 2|3 5 6 8 6 5 3 1|9 . 7 9 8 7 4 7|10 9 7 5 3 5 7 5|4 6 8 6 5 3 1 -1|0 . 2 4 0 . - .')},
 {n:'Das alte Lautenlied',root:50,sk:'dorisch',st:.25,lead:'laute',zweit:'floete',beat:'still',ch:{A:[0,3,1,4,0,3,4,0],B:[5,3,0,6,3,1,4,0]},form:'ABAB',
  A:L('7 . 9 8 7 . 4 .|5 6 7 4 3 . 2 .|3 . 4 5 6 . 4 .|3 2 1 2 4 . . .|7 . 9 8 7 . 4 .|5 6 7 8 9 . 7 .|6 5 4 3 1 . 1 .|0 . . . . . - .'),
  B:L('9 . . 7 5 . 7 .|8 . 7 5 3 . . .|4 5 7 5 4 . 2 .|3 . 1 . 3 . . .|5 . 7 8 9 . 8 .|7 5 3 5 1 . 3 .|4 . 6 . 4 . 1 .|0 . . . . . - .')}];
let nr=-1,takt=0,schritt=0,next=0,pause=0,wahl=-1,order=[];
const freq=(s,d)=>{const k=SK[s.sk],o=Math.floor(d/7);return 440*2**((s.root+12*o+k[d-7*o]-69)/12)};
export const songName=()=>nr<0?'':SONGS[nr].n;
export const setSong=v=>{wahl=v;if(v>=0&&v!==nr)start(v)};
const start=i=>{nr=i;takt=schritt=0;next=0;pause=0};
export function nextSong(){if(wahl>=0){start(wahl);return}if(!order.length){order=SONGS.map((_,i)=>i).sort(()=>Math.random()-.5);if(order[0]===nr)order.push(order.shift())}start(order.shift())}
// Instrumente
let N=null;
function osc(a,o,w,f,t,d,env,v,cut,det=0,vib=0){const c=a.createOscillator(),g=a.createGain();c.type=w;c.frequency.value=f;c.detune.value=det;let e=g;if(cut){const l=a.createBiquadFilter();l.type='lowpass';l.frequency.value=cut;c.connect(l).connect(g)}else c.connect(g);
 if(vib){const q=a.createOscillator(),h=a.createGain();q.frequency.value=5.2;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(vib,t+Math.min(.5,d*.6));q.connect(h).connect(c.detune);q.start(t);q.stop(t+d+.4)}
 g.gain.setValueAtTime(0,t);if(env==='zupf'){g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0006,t+d)}else{const at=env;g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v*.85,t+Math.max(at,d*.8));g.gain.linearRampToValueAtTime(0,t+d+.12)}e.connect(o);c.start(t);c.stop(t+d+.4)}
const I={
 laute:(a,o,f,t,d,v)=>{osc(a,o,'triangle',f,t,Math.max(.7,d*1.3),'zupf',v);osc(a,o,'sawtooth',f,t,.22,'zupf',v*.28,2600)},
 harfe:(a,o,f,t,d,v)=>{osc(a,o,'sine',f,t,2.1,'zupf',v);osc(a,o,'triangle',f*2,t,.7,'zupf',v*.25)},
 floete:(a,o,f,t,d,v)=>{osc(a,o,'sine',f*2,t,d,.07,v*.85,0,0,14);osc(a,o,'triangle',f*2,t,d,.09,v*.22,0,3,14)},
 fidel:(a,o,f,t,d,v)=>{osc(a,o,'sawtooth',f,t,d,Math.min(.07,d*.3),v*.42,2100,-4,12);osc(a,o,'sawtooth',f,t,d,Math.min(.09,d*.35),v*.3,1500,5,12)},
 horn:(a,o,f,t,d,v)=>{osc(a,o,'sawtooth',f,t,d,.07,v*.5,850,0,5);osc(a,o,'triangle',f,t,d,.05,v*.6)}};
const trommel=(a,o,t,v,hoch)=>{const c=a.createOscillator(),g=a.createGain();c.frequency.setValueAtTime(hoch?210:120,t);c.frequency.exponentialRampToValueAtTime(hoch?130:52,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+(hoch?.13:.26));c.connect(g).connect(o);c.start(t);c.stop(t+.3)};
const schelle=(a,o,t,v)=>{if(!N||N.sampleRate!==a.sampleRate){N=a.createBuffer(1,a.sampleRate*.12|0,a.sampleRate);const x=N.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2}const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=N;f.type='highpass';f.frequency.value=5200;g.gain.value=v;s.connect(f).connect(g).connect(o);s.start(t)};
// Ein Schritt eines Stücks
function spiel(a,o,s,b,i,t,rund){const teil=s.form[Math.floor(b/8)],bar=s[teil][b%8],n=bar.length,ch=s.ch[teil][b%8],st=s.st,x=bar[i];
 if(x!=='.'&&x!=='-'){let l=1,bb=b,j=i+1;for(;;){if(j>=n)break;if(s[teil][bb%8][j]!=='.')break;l++;j++}const f=freq(s,+x),acc=i===0?1:.82;I[s.lead](a,o,f,t,l*st*.96,.2*acc);
  if(rund>1&&s.zweit!=='harfe'&&i%2===0)I[s.zweit](a,o,freq(s,+x-(s.zweit==='floete'?0:2)),t+.012,l*st*.9,.07)}
 const c=d=>freq(s,d),up=[0,2,4,7,4,2];
 if(s.beat==='jig'){if(i===0)I.laute(a,o,c(ch-7),t,.8,.17);if(i===3)I.laute(a,o,c(ch-3),t,.6,.1);if(i===2||i===5){I.laute(a,o,c(ch),t,.3,.05);I.laute(a,o,c(ch+2),t,.3,.05)}if(i===0||i===3)trommel(a,o,t,i?.13:.24,i);schelle(a,o,t,i%3?.018:.04)}
 else if(s.beat==='walzer'){if(i===0)I.harfe(a,o,c(ch-7),t,2,.16);I.harfe(a,o,c(ch+up[i]),t,1.5,.06)}
 else if(s.beat==='marsch'){if(i===0||i===4)trommel(a,o,t,i?.2:.32);if(i===6||i===7)trommel(a,o,t,.09,1);if(i%4===0)I.laute(a,o,c(ch-(i?3:7)),t,.8,.16);if(i%4===2){I.laute(a,o,c(ch),t,.3,.06);I.laute(a,o,c(ch+2),t,.3,.06)}}
 else if(s.beat==='reel'){if(i%4===0){trommel(a,o,t,i?.14:.22,i);I.laute(a,o,c(ch-(i?3:7)),t,.5,.14)}if(i%4===2){I.laute(a,o,c(ch),t,.25,.055);I.laute(a,o,c(ch+2),t,.25,.055);schelle(a,o,t,.045)}if(i%2)schelle(a,o,t,.012)}
 else{if(i===0)I.harfe(a,o,c(ch-7),t,2.4,.15);if(i%2===0)I.harfe(a,o,c(ch+[0,2,4,2][i/2]),t+.01,1.6,.055)}
 if(s.pad&&i===0)for(const d of[0,2,4])osc(a,o,'sawtooth',c(ch-7+d)*(s.root<50?2:1),t,n*st,.5,.018,620,d-2,4)}
export function tickMusic(a,o,now,ahead=.45){if(nr<0)nextSong();if(pause){if(now<pause)return;pause=0;nextSong()}
 const g=()=>SONGS[nr];if(next<now)next=now+.08;while(next<now+ahead){const s=g();if(schritt===0&&takt===0&&s.r===undefined)s.r=1;spiel(a,o,s,takt,schritt,next,s.r||1);next+=s.st;if(++schritt>=s.A[0].length){schritt=0;if(++takt>=s.form.length*8){takt=0;s.r=(s.r||1)+1;if(s.r>2){s.r=undefined;pause=next+3.5;return}}}}}
