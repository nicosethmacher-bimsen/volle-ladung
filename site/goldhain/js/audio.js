// Klänge direkt im Browser erzeugt
let ac,out,mg,sg,vM=.6,vS=.8,on=true,next=0,step=0;
export const soundOn=()=>on;
export function initAudio(v){on=v;if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=on?.5:0;out.connect(ac.destination);mg=ac.createGain();mg.connect(out);sg=ac.createGain();sg.connect(out);vol(vM,vS)}catch{}}
export function vol(m,s){vM=m;vS=s;if(mg){mg.gain.value=m*.5;sg.gain.value=s*1.25}}
export function toggle(){on=!on;if(out)out.gain.value=on?.5:0;return on}
const tone=(f,d,o={})=>{if(!ac||!on)return;const t=ac.currentTime+(o.at||0),a=ac.createOscillator(),g=ac.createGain();a.type=o.w||'triangle';a.frequency.setValueAtTime(f,t);if(o.to)a.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.2,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0008,t+d);a.connect(g).connect(o.m?mg:sg);a.start(t);a.stop(t+d+.05)};
const noise=(d,f,v=.2,q=1,to)=>{if(!ac||!on)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;if(to)l.frequency.linearRampToValueAtTime(to,ac.currentTime+d);l.Q.value=q;g.gain.value=v;s.connect(l).connect(g).connect(sg);s.start()};
export const sfx={
 coin(){for(const[i,f]of[1320,1760,2093].entries())tone(f,.22,{at:i*.055,v:.1,w:'sine'})},
 take(){noise(.25,900,.25,2,1900)},click(){tone(520,.06,{v:.08})},no(){tone(170,.2,{w:'square',v:.05,to:120})},
 hammer(){tone(1850,.35,{v:.13,w:'square'});tone(2790,.5,{v:.09,w:'sine'});noise(.08,3000,.4)},
 portal(){tone(130,1.1,{to:520,v:.14,w:'sine'});noise(1,500,.3,3,2600)},
 win(){[392,523,659,784].forEach((f,i)=>tone(f,.5,{at:i*.11,v:.12}))},lvl(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,.7,{at:i*.09,v:.12}))},
 death(){for(const f of[98,147,233])tone(f,3.2,{v:.16,w:'sine'});noise(1,200,.2)},brew(){noise(.8,400,.3,4,1100);tone(300,.5,{to:600,v:.06,w:'sine'})}};
// Leise, eigene Lautenmelodie in Dorisch
const SC=[146.8,164.8,174.6,196,220,246.9,261.6,293.7,329.6,349.2,392];
const MEL=[7,-1,9,8,7,-1,4,-1,5,6,7,4,3,-1,2,-1,3,-1,4,5,6,-1,4,-1,3,2,1,2,0,-1,-1,-1];
export function music(){if(!ac||!on)return;const t=ac.currentTime;if(next<t)next=t+.1;while(next<t+.4){const m=MEL[step%32],o=next-t;if(m>=0)tone(SC[m]*(step%128>63?2:1),.9,{at:o,v:.13,m:1});if(step%4===0){const b=[0,0,3,3,1,1,4,0][(step>>2)%8];tone(SC[b]/2,1.3,{at:o,v:.16,m:1});tone(SC[Math.min(10,b+4)],.7,{at:o+.23,v:.06,m:1})}step++;next+=.25}}
