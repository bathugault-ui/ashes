// Sons et musique synthétisés
let HYPE=0,AC,mst,mus,muted=false,nb,nxt=0,stp=0;
try{muted=localStorage.gc_mute==='1'}catch{}
const volS=()=>{if(!AC||!mst)return;mst.gain.value=muted?0:.70*OPT.fx;if(mus)mus.gain.value=muted?0:.30*OPT.mu};
const audioOn=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch{return}mst=AC.createGain();mst.gain.value=muted?0:.55;const c=AC.createDynamicsCompressor();mst.connect(c).connect(AC.destination);mus=AC.createGain();mus.connect(c);volS();nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state!=='running')AC.resume().catch(()=>{})};
const tone=(f0,f1,d,v,type='sine',t=0,out=mst)=>{if(!AC)return;const T=(t||AC.currentTime),o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,T);o.frequency.exponentialRampToValueAtTime(max(20,f1),T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g).connect(out);o.start(T);o.stop(T+d+.02)};
const noise=(f0,f1,d,v,q=1,type='bandpass',t=0,out=mst)=>{if(!AC)return;const T=(t||AC.currentTime),s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,T);b.frequency.exponentialRampToValueAtTime(f1,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.001,T+d);s.connect(b).connect(g).connect(out);s.start(T,rnd(.5));s.stop(T+d+.02)};
const SFX={
 swing:v=>noise(900,3200,.1,.22*v,1.5),
 hit:v=>{noise(2600,500,.09,.7*v);tone(220,60,.12,.7*v,'triangle')},
 heavy:v=>{noise(1500,120,.25,.9*v,.6);tone(170,34,.32,1*v);tone(620,140,.09,.25*v,'square')},
 shot:v=>{tone(720,240,.1,.3*v,'triangle');noise(1800,700,.06,.2*v)},
 shu:v=>{noise(5200,2200,.07,.3*v,3);tone(2600,1700,.05,.08*v)},ki:(v,b)=>{tone(b?170:420,b?420:980,.16,.3*v,'triangle');noise(b?500:1400,b?1800:3600,.18,.28*v,.8)},
 roar:v=>{for(const f of [62,93,71]){tone(f*2.2,f,.9,.4*v,'sawtooth')}noise(300,1500,.8,.7*v,.6);tone(40,28,1,.9*v)},
 dash:v=>noise(500,3800,.2,.4*v,.8),jump:(v,n)=>{tone(n>1?420:260,n>1?980:620,.14,.3*v,'triangle');noise(900,n>1?5200:3200,.12,.25*v,1)},
 boom:v=>{noise(900,60,.45,1*v,.4,'lowpass');tone(130,28,.45,.9*v)},
 parry:v=>{tone(2100,1500,.3,.35*v,'triangle');tone(3170,2500,.22,.2*v);noise(5200,2600,.09,.5*v,2)},
 chain:v=>{if(!AC)return;for(let i=0;i<7;i++){const t=AC.currentTime+i*.035+rnd(.02);noise(rnd(6200,3800),rnd(3600,2400),.05,.32*v,7,'bandpass',t);tone(rnd(2600,1500),rnd(1500,1100),.05,.07*v,'square',t)}},crack:v=>{noise(7000,900,.12,.9*v,.8);tone(900,90,.14,.7*v,'square');noise(300,90,.3,.6*v,.6,'lowpass')},
 beat:n=>{const f=523*2**([0,2,4,7,9,12][min(5,n)]/12);tone(f,f,.16,.22,'triangle');tone(f*2,f*2,.1,.1)},off:()=>tone(190,120,.16,.22,'square'),
 zip:v=>{noise(3000,9000,.09,.35*v,1.5);tone(1500,300,.09,.2*v)},
 awk:v=>{tone(70,560,.55,.45*v,'sawtooth');tone(105,840,.55,.28*v,'sawtooth');noise(300,7000,.7,.55*v,.6);if(AC)for(const[i,f]of[523,784,1047,1568].entries())tone(f,f,.5,.16*v,'triangle',AC.currentTime+.45+i*.05)},
 imp:()=>{tone(95,24,.5,1);noise(240,60,.4,.9,.5,'lowpass');noise(7000,2500,.12,.45,1)},
 grind:v=>{noise(3800,2400,.16,.4*v,4);tone(1450,1250,.12,.16*v,'square');tone(110,70,.14,.5*v,'triangle')},
 charge:v=>tone(180,620,.5,.16*v,'sawtooth'),full:v=>{tone(880,890,.12,.3*v,'square');tone(1320,1330,.16,.16*v)},
 perfect:()=>{tone(880,1760,.25,.25);tone(1320,2640,.35,.18)},
 heal:()=>[523,659,784].forEach((f,i)=>tone(f,f,.15,.2,'triangle',AC&&AC.currentTime+i*.06)),
 super:()=>{tone(90,900,.45,.35,'sawtooth');noise(300,6000,.5,.4,.7)},
 // cri de combat : voix grave ou aiguë
 kiai:(v,hi)=>{if(!AC)return;const t=AC.currentTime,f=hi?430:210,o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*.8,t);o.frequency.linearRampToValueAtTime(f*1.25,t+.07);o.frequency.exponentialRampToValueAtTime(f*.7,t+.3);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.8*v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.32);for(const [q,a] of [[hi?950:750,1],[hi?1500:1150,.7],[2800,.25]]){const b=AC.createBiquadFilter(),k=AC.createGain();b.type='bandpass';b.frequency.value=q;b.Q.value=6;k.gain.value=a;o.connect(b).connect(k).connect(g)}g.connect(mst);o.start(t);o.stop(t+.34)},
 tick:()=>tone(660,640,.09,.25,'square'),go:()=>tone(990,980,.35,.28,'square'),
 end:w=>(w?[523,659,784,1047]:[440,392,330,262]).forEach((f,i)=>tone(f,f,.3,.3,'triangle',AC&&AC.currentTime+i*.14))};
const BASS=[0,0,12,0,0,7,10,12,-4,-4,8,-4,-2,-2,10,-2],LEAD=[12,0,15,0,17,15,12,0,10,0,12,0,7,0,0,0,12,0,15,0,19,17,15,0,17,15,12,10,12,0,0,0];
const music=on=>{if(!AC||!on||AC.state!=='running'){nxt=0;return}if(!nxt||nxt<AC.currentTime)nxt=AC.currentTime+.05;while(nxt<AC.currentTime+.18){const s=stp%16,b=(stp>>4)%4,S=60/(158+HYPE*14)/4,t=nxt,m=n=>110*2**(n/12);
 if(s%4===0){tone(150,40,.13,.9,'sine',t,mus)}if(s%8===4){noise(1900,1300,.13,.6,.7,'bandpass',t,mus);tone(230,150,.09,.35,'triangle',t,mus)}if(s%2===0)noise(9000,8000,.035,s%4===2?.32:.14,.8,'highpass',t,mus);
 if(s%2===0)tone(m(BASS[s>>1]+(b===3?-2:0)-0)/2*1,m(BASS[s>>1]+(b===3?-2:0))/2,.15,.55,'sawtooth',t,mus);
 const l=LEAD[(stp>>1)%32];if(s%2===0&&l&&(b!==1||HYPE)){if(HYPE)tone(m(l+24),m(l+24),.12,.1,'square',t,mus);tone(m(l+12),m(l+12),.14,.16,'square',t,mus);tone(m(l+12)*1.007,m(l+12)*1.007,.16,.1,'square',t,mus)}
 nxt+=S;stp++}};
