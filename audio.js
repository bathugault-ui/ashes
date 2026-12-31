// Le son : vrais enregistrements libres de droits (voir credits-sons.txt). Une planche de bruitages, des musiques et des ambiances en boucle
const BRU={'swing':[[0.01,0.2075],[0.2375,0.2075],[0.4649,0.2075],[0.6924,0.2]],'swingh':[[0.9124,0.42],[1.3524,0.42]],'hit':[[1.7924,0.22],[2.0324,0.22],[2.2724,0.22],[2.5124,0.22],[2.7524,0.22]],'heavy':[[2.9924,0.5],[3.5124,0.5],[4.0324,0.5]],'kill':[[4.5524,0.42],[4.9924,0.42],[5.4324,0.42]],'parry':[[5.8724,0.62],[6.5124,0.62],[7.1524,0.62],[7.7924,0.62]],'clash':[[8.4324,0.42],[8.8724,0.42],[9.3124,0.42],[9.7524,0.42]],'grind':[[10.1924,0.36],[10.5724,0.36]],'shot':[[10.9524,0.1965],[11.1689,0.1762]],'shu':[[11.3652,0.13],[11.5152,0.13]],'zip':[[11.6652,0.33],[12.0152,0.25]],'dash':[[12.2852,0.3335],[12.6387,0.2932],[12.9518,0.2582]],'jump':[[13.2301,0.22],[13.4701,0.2497]],'land':[[13.7398,0.16],[13.9198,0.16]],'ki':[[14.0998,0.75],[14.8697,0.75],[15.6397,0.75]],'splash':[[16.4097,0.5],[16.9297,0.5],[17.4498,0.3341]],'fire':[[17.8039,0.75],[18.5739,0.75],[19.3439,0.75]],'ice':[[20.1139,0.7],[20.8339,0.7]],'dark':[[21.5539,0.7664]],'mhurt':[[22.3403,0.32],[22.6803,0.32],[23.0203,0.32],[23.3603,0.42],[23.8002,0.34]],'mdie':[[24.1603,0.55],[24.7303,0.7],[25.4503,0.6]],'roar':[[26.0703,0.8],[26.8903,0.75],[27.6603,1.1]],'roarb':[[28.7802,2.6]],'howl':[[31.4002,1.2637]],'growl':[[32.6839,0.8]],'boom':[[33.5039,0.85],[34.3739,0.85],[35.2439,0.85]],'imp':[[36.1139,1.1]],'crack':[[37.2339,1.0],[38.2539,0.8]],'chain':[[39.0739,0.52],[39.6139,0.62]],'super':[[40.2539,1.2]],'awk':[[41.4739,2.3]],'charge':[[43.7939,0.6]],'full':[[44.4139,0.5]],'perfect':[[44.9339,0.83]],'heal':[[45.7839,1.0]],'gong':[[46.8039,3.2]],'taiko':[[50.0239,0.7],[50.7439,0.7]],'mok':[[51.4639,0.22]],'tap':[[51.7039,0.12]],'off':[[51.8439,0.18]],'page':[[52.0439,0.1822],[52.2462,0.35]],'coin':[[52.6162,0.34],[52.9762,0.34],[53.3362,0.34]],'loot':[[53.6962,1.15]],'equip':[[54.8662,0.4]],'sheath':[[55.2862,0.52]],'lantern':[[55.8262,2.2]],'win':[[58.0462,3.2]],'lose':[[61.2662,3.1]],'koto':[[64.3862,0.7],[65.1062,0.7],[65.8262,0.7],[66.5462,0.7],[67.2662,0.7],[67.9862,0.7]],'kiai':[[68.7062,0.34],[69.0662,0.3],[69.3862,0.32],[69.7262,0.4],[70.1462,0.34]],'kiaib':[[70.5062,0.5],[71.0262,0.62]],'ouch':[[71.6662,0.2865],[71.9727,0.2992],[72.2918,0.2788]],'mort':[[72.5907,0.6]],'rin':[[73.2107,0.3478],[73.5784,0.36],[73.9584,0.3173]],'rino':[[74.2957,0.4],[74.7157,0.3176],[75.0533,0.3639]],'pherbe':[[75.4372,0.2],[75.6572,0.2],[75.8772,0.2],[76.0972,0.2]],'ppierre':[[76.3172,0.103],[76.4402,0.1047],[76.5649,0.1099],[76.6948,0.1076]],'pneige':[[76.8225,0.24],[77.0825,0.24],[77.3425,0.24],[77.6025,0.24]],'pbois':[[77.8625,0.18],[78.0625,0.18],[78.2625,0.18],[78.4625,0.18]],'peau':[[78.6625,0.22],[78.9025,0.22],[79.1425,0.22],[79.3825,0.22]]},
BOU={'arene':[0.15,65.15],'dojo':[64.50503,144.52125],'choeur':[23.24317,76.20741],'maudite':[5.0,96.99723],'theme':[0.15,116.90676],'vallee':[0.15,96.15],'combat':[0.15,86.30385],'montagne':[40.8439,148.8439],'marais':[0.15,104.15],'duel':[18.29732,69.98964,18.29732],'boss':[0.15,108.15],'roi':[0.15,123.57859],'nuit':[0.15,38.55],'a_oiseaux':[0.15,30.15],'a_grillons':[0.15,24.15],'a_vent':[0.15,30.15],'a_mer':[0.15,34.15],'a_eau':[0.15,20.15],'a_pluie':[0.15,20.15],'a_spectres':[0.15,24.15]};
let BB=null,B0=0,MUF=null,TNK=1;const SV_={},SK={d:0,t:0,duck:1};
const shuf_=k=>{const L=BRU[k],s=SV_[k]||(SV_[k]={i:-1,t:-9,n:0});let i=Math.random()*L.length|0;if(L.length>1&&i===s.i)i=(i+1)%L.length;s.i=i;return i};
// joue un bruitage : v volume, r vitesse (hauteur), o : {i variante, t retard, g écart mini, lp filtre, pan}
const bru=(k,v=1,r=1,o={})=>{if(!BB||!AC||AC.state!=='running'||muted)return 0;const s=SV_[k]||(SV_[k]={i:-1,t:-9,n:0}),now=AC.currentTime;if(now-s.t<(o.g??.035)||s.n>5)return 1;const q=BRU[k][o.i??shuf_(k)],a=AC.createBufferSource(),g=AC.createGain();a.buffer=BB;a.playbackRate.value=r*(o.fx?1:1+rnd(.045,-.045));g.gain.value=min(1.5,v);let n=a;if(o.lp){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=o.lp;n.connect(b);n=b}if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(o.pan,-.8,.8);n.connect(p);n=p}n.connect(g).connect(mst);s.t=now;s.n++;a.onended=()=>{s.n--;g.disconnect()};a.start(now+(o.t||0),B0+q[0],q[1]);return 1};
const panX=x=>clamp((x-me.x)/11,-.7,.7);
// chaque ancien son synthétisé devient un vrai son ; il reste en secours tant que la planche n'est pas chargée
const sfR=(n,f)=>{const o=SFX[n]||(()=>{});SFX[n]=(...a)=>{if(!BB){o(...a);return}f(...a)}};
const vo_=v=>min(1.25,.25+v*.85);
sfR('swing',(v=1)=>bru(v>1.25?'swingh':'swing',.75*vo_(v),v>1.25?1:1.12-.14*min(1.2,v)));
sfR('hit',(v=1)=>{bru('hit',vo_(v))});
sfR('heavy',(v=1)=>{bru('heavy',vo_(v));SK.d=max(SK.d,.25)});
sfR('shot',(v=1)=>bru('shot',vo_(v)));sfR('shu',(v=1)=>bru('shu',vo_(v)));
sfR('ki',(v=1,b)=>{bru('ki',vo_(v),b?.82:1.05);bru('swing',.4*v,1.2)});
sfR('roar',(v=1)=>{if(v>=.95)bru('roarb',1,1,{g:1.2});else bru('roar',vo_(v),1.1-.25*v,{g:.12});if(v>.8)SK.d=max(SK.d,.7)});
sfR('dash',(v=1)=>bru('dash',vo_(v)));
sfR('jump',(v=1,n)=>{bru('jump',vo_(v),n>1?1.2:1);if(n>1)bru('swing',.5,1.3)});
sfR('boom',(v=1)=>{bru('boom',v<.5?.25+v*.9:vo_(v),v<.5?1.25:1.08-.12*min(1.2,v));if(v>.8)SK.d=max(SK.d,.35)});
sfR('parry',(v=1)=>bru('parry',vo_(v)));sfR('chain',(v=1)=>bru('chain',vo_(v)));
sfR('crack',(v=1)=>bru('crack',vo_(v)));sfR('grind',(v=1)=>bru('grind',vo_(v)));
sfR('beat',(n=0)=>bru('koto',.9,1,{i:min(5,n),fx:1}));sfR('off',()=>bru('off',1));
sfR('zip',(v=1)=>{if(phase==='menu'||paus||hlt){bru(v>.55?'mok':v>.42?'page':'tap',.9);return}bru('zip',vo_(v))});
sfR('awk',(v=1)=>{bru('awk',1);SK.d=1});sfR('super',()=>{bru('super',1,1,{g:.3});SK.d=max(SK.d,.6)});
sfR('imp',()=>{bru('imp',1.1);SK.d=max(SK.d,.6)});
sfR('charge',(v=1)=>bru('charge',vo_(v)));sfR('full',(v=1)=>bru('full',vo_(v)));sfR('perfect',()=>bru('perfect',1));sfR('heal',()=>bru('heal',1,1,{g:.4}));
sfR('kiai',(v=1,hi)=>{if(v<.3&&phase==='menu')return;if(hi)bru('rin',vo_(v)*.95,1,{g:.22});else bru(v>.7?'kiaib':'kiai',vo_(v)*.9,1,{g:.22})});
sfR('tick',()=>bru('mok',1));sfR('go',()=>{bru('taiko',1.1);bru('gong',.5)});sfR('end',w=>bru(w?'win':'lose',1));
// voix et corps
let kiN=0;const sfKill=e=>{const b=e.T_.big||e.T_.boss,p=panX(e.x);bru('kill',b?1.1:.9,b?.8:1,{pan:p});if(e.T_.ms||e.T_.riv)return;bru('mdie',b?1.2:.75,b?.62:rnd(1.12,.92),{pan:p,g:.09,lp:b?0:6500})},
 sfHurtE=e=>{if(e.T_.ms||e.T_.riv||Math.random()>.34)return;const b=e.T_.big||e.T_.boss;bru('mhurt',b?.85:.55,b?.62:rnd(1.18,.9),{pan:panX(e.x),g:.14})},
 sfOuch=d=>{bru('ouch',d>14?1:.8,1,{g:.3})},sfDie=()=>{bru('mort',1.1);bru('lose',.7,1,{t:.25});SK.d=1},sfAtk=()=>{if(--kiN<0){kiN=2+Math.random()*4|0;bru('kiai',.62,1,{g:.35})}},
 sfCoin=()=>bru('coin',.55,1,{g:.05});
// --- pas : le sol change le bruit
let pasD=0,pasX=0,pasZ=0;const pasStep=()=>{const d=hypot(me.x-pasX,me.z-pasZ);pasX=me.x;pasZ=me.z;if(d>2||me.st!=='free'||me.y>.1||me.sj)return;const surf=me.sf>.3;if(surf)return;pasD+=d;const L=me.mt?2.3:1.32;if(pasD<L)return;pasD=0;let k='pbois';if(WLD&&!W.cave)k=wF(W.eau,me.x,me.z)>.02&&!wOnB(me.x,me.z)?'peau':RGi===1?'pneige':wOnB(me.x,me.z)?'pbois':W.rg&&VLN_.has(W.rg)?'ppierre':'pherbe';else if(ZON||W.cave)k='ppierre';bru(k,me.mt?1.3:.8,me.mt?.72:1,{g:.05})};
const VLN_=new Set(['Kawabe','Takemori','Hasuike']);
// --- pistes : musique et ambiances, chargées à la demande
const PST={},DCX=()=>{try{return new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,64,32000)}catch{return AC}};
const pist=k=>{const p=PST[k]||(PST[k]={k,b:null,l:0,u:0});p.u=performance.now();if(!p.b&&!p.l){p.l=1;getB(k+'.mp3').then(a=>new Promise((r,j)=>{const q=DCX().decodeAudioData(a,r,j);q&&q.catch&&q.catch(()=>{})})).then(b=>{p.b=b;p.l=0;pstV()}).catch(()=>{p.l=0;p.e=(p.e||0)+1;if(p.e>2)p.l=1})}return p};
// garde en mémoire les deux dernières musiques, pas plus
const pstV=()=>{const L=Object.values(PST).filter(p=>p.b&&p.k[1]!=='_'&&p!==MZau.p&&!MZau.o.some(o=>o.p===p)).sort((a,b)=>b.u-a.u);for(const p of L.slice(1))p.b=null};
const MZau={p:null,g:null,s:null,o:[],w:'',wt:0,f:null,cb:0,cbT:0},AZ={};
const lpS=(p,out,v,off)=>{const s=AC.createBufferSource(),g=AC.createGain(),L=BOU[p.k];s.buffer=p.b;s.loop=true;s.loopStart=L[0];s.loopEnd=min(L[1],p.b.duration);g.gain.value=0;s.connect(g).connect(out);s.start(0,off??L[2]??(L[0]<1?L[0]:0));g.gain.setTargetAtTime(v,AC.currentTime,.01);return{s,g,p}};
const musGo=(k,fi=.5,fo=.9)=>{const p=pist(k);if(!p.b)return 0;if(MZau.p===p)return 1;const t=AC.currentTime;if(MZau.s){const o={s:MZau.s,g:MZau.g,p:MZau.p};MZau.pos[o.p.k]=t;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,fo/3);MZau.o.push(o);setTimeout(()=>{try{o.s.stop()}catch{}o.g.disconnect();MZau.o=MZau.o.filter(q=>q!==o);pstV()},fo*1500+200)}
 const n=lpS(p,MZau.f,0);n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(0,t);n.g.gain.linearRampToValueAtTime(1,t+fi);MZau.p=p;MZau.s=n.s;MZau.g=n.g;return 1};MZau.pos={};
const musOff=(fo=1)=>{if(!MZau.s)return;const o={s:MZau.s,g:MZau.g,p:MZau.p},t=AC.currentTime;o.g.gain.setTargetAtTime(0,t,fo/3);MZau.p=MZau.s=MZau.g=null;MZau.o.push(o);setTimeout(()=>{try{o.s.stop()}catch{}o.g.disconnect();MZau.o=MZau.o.filter(q=>q!==o)},fo*1500+200)};
// quelle musique pour ce moment ? (renvoie aussi si c'est un combat)
const REGM=['vallee','montagne','marais'];
const musK=()=>{if(window.MUSF)return MUSF;if(phase==='menu'||phase==='x')return'theme';if(typeof PRO!=='undefined'&&PRO.on)return PRO.mu;if(MA.on||typeof RI!=='undefined'&&RI.on)return MA.st==='duel'||typeof RI!=='undefined'&&RI.st==='duel'?'duel':MZau.w||'duel';if(ARE)return'arene';
 let bo=0,ne=0;for(const e of E)if(alive(e)){if(e.T_.boss&&(!WLD||e.arm!==1||e.wk||hypot(e.x-me.x,e.z-me.z)<16))bo=e.k==='rk'?2:max(bo,1);if(e.t>.3&&hypot(e.x-me.x,e.z-me.z)<(WLD?8.5:30)&&(!WLD||e.agr!==0))ne++}
 if(bo)return bo>1?'roi':'boss';if(phase==='train')return'dojo';
 if(ne)MZau.cbT=T+(WLD?3.2:5);const c=MZau.cbT>T;if(c)return'combat';
 if(ZON)return'maudite';if(WLD){if(W.cave)return W.cave.fort?'maudite':'dojo';if(RGi===0&&CIEL.n>.6)return'nuit';return REGM[RGi]}return'dojo'};
// ambiances : volume voulu pour chaque boucle
const ambV=()=>{const o={};if(PRO.on&&W.cave?.pro){const d=FILM.sky[0];if(!FILM.frz){o.a_mer=d>.5?.35:.9;o.a_pluie=.55*(1-d)}return o}if(!WLD||W.cave||phase==='menu'){if(ZON||W.cave?.fort)o.a_spectres=.55;return o}const n=CIEL.n,p=CIEL.p,g=RGi;if(g===0){o.a_oiseaux=.75*(1-n)*(1-p);o.a_grillons=.5*n*(1-p);o.a_vent=.12}else if(g===1)o.a_vent=.55+.5*p;else{o.a_grillons=.42*(1-p*.6);o.a_spectres=.35+.25*n}if(p>.03&&g!==1)o.a_pluie=.9*p;const s=me.sf||0;if(s>.05)o.a_eau=.95*s*clamp(hypot(me.vx,me.vz)/9,.2,1.2);else{const e=wF(W.eau,me.x,me.z);if(e>-7)o.a_eau=.35*clamp((e+7)/7,0,1)}return o};
let ambT=0;const ambStep=()=>{const t=AC.currentTime;if(t<ambT)return;ambT=t+.2;const o=paused||muted||!OPT.fx?{}:ambV();for(const k in o)if(o[k]>.02&&!AZ[k]){const p=pist(k);if(p.b){AZ[k]=lpS(p,mst,0);AZ[k].q=0}}for(const k in AZ){const a=AZ[k],v=(o[k]||0)*(hlt?.6:1);a.g.gain.setTargetAtTime(v,t,k==='a_eau'?.18:.7);a.q=v<.01?(a.q||0)+1:0;if(a.q>25){try{a.s.stop()}catch{}a.g.disconnect();delete AZ[k]}}};
let bruL=0;const bruLd=()=>{if(bruL)return;bruL=1;getB('bruits.mp3').then(a=>new Promise((r,j)=>{const q=DCX().decodeAudioData(a,r,j);q&&q.catch&&q.catch(()=>{})})).then(b=>{const d=b.getChannelData(0);let m=0,n=min(d.length,b.sampleRate*.19|0);for(let i=1;i<n;i++)if(abs(d[i])>.3){m=i;break}B0=(m-32*b.sampleRate/32000+32*b.sampleRate/32000)/b.sampleRate+.1;BB=b;TNK=.45}).catch(()=>{bruL=0})};
const audF=()=>{if(MZau.f||!AC)return;MZau.f=AC.createBiquadFilter();MZau.f.type='lowpass';MZau.f.frequency.value=18000;MZau.dk=AC.createGain();MZau.f.connect(MZau.dk).connect(mus)};
// appelée à chaque image
const musT=()=>{if(!AC||AC.state!=='running')return;audF();bruLd();pasStep();ambStep();const t=AC.currentTime,dt=clamp(t-SK.t,0,.1);SK.t=t;SK.d=max(0,SK.d-dt*1.1);
 // la musique s'écarte pour les gros coups et les dialogues, et s'étouffe quand on tombe
 MZau.dk.gain.setTargetAtTime((1-.45*min(1,SK.d))*(hlt&&phase!=='menu'?.55:1),t,.07);MZau.f.frequency.setTargetAtTime(me.st==='dead'&&phase!=='menu'?420:paus?1400:phase==='clear'&&!WLD&&MZau.p?.k==='combat'?2600:18000,t,.12);
 if(muted||!OPT.mu){if(MZau.s)musOff(.3);return}const w=musK();if(w!==MZau.w){MZau.w=w;MZau.wt=t}if(w&&(!MZau.p||MZau.p.k!==w)){const f=w==='combat'||w==='duel'||w==='boss'||w==='roi';musGo(w,f?.25:1.6,f?.7:2.2)}else if(!w)musOff(1.2);
 // prépare la suite pendant les moments calmes
 if(MZau.p&&t-MZau.wt>4&&!MZau.pre){MZau.pre=1;if(phase!=='menu')pist('combat')}if(MZau.w!==MZau.pw){MZau.pw=MZau.w;MZau.pre=0}};
