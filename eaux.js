// L'eau d'Ashes change avec sa tenue : 0 claire, 1 écume, 2 abysses, 3 marée, 4 tempête (éveil)
const FXE=[[.30,.68,1],[.14,.76,1],[.10,.36,.92],[.30,.56,1],[.50,.86,1]],FXH=[.90,1,1.05,1.20,1.15];
let fxL=-9;const fxN=()=>KL.k!=='bl'?-1:FRM==='hv'&&EV>0?4:Math.max(0,FB.indexOf(BOD.bl)),
 fxSync=()=>{const n=fxN();if(n===fxL)return;fxL=n;if(n>=0)for(let i=0;i<3;i++)G1[i]=FXE[n][i]},
 fxOf=c=>c===G1?fxL:-1;
const fxS=()=>fxL===2?[.70,.80,1]:fxL===3?[1,.97,.86]:fxL===4?[.50,.90,1.25]:[1,.30,.08];
const FXD=[.78,.93,1];
// ombre d'une vague géante, derrière le coup
let fxT=-9;const fxOmb=(yaw,k=1)=>{if(T-fxT<.16)return;fxT=T;SEA.push({x:me.x-sin(yaw)*2.5,z:me.z-cos(yaw)*2.5,yaw,t:.04,d:.50,L:1.0,H:1.75*k,W:1.75*k,r:rnd(6),c:[.05,.13,.40],fs:2,hits:new Set(E),dm:0,q:1})};
// cornes d'eau : deux griffes d'écume dressées de part et d'autre de l'impact
const fxCor=(x,y,z,s)=>{for(const m of[-1,1])P({x:x+m*s*.42,y:y+s*.30,z:z+.15,vx:m*1.1,vy:2.2,dr:6,d:.30,s0:s*.45,s1:s,k:6,e:0,c:G1,r:m*.22,mir:m,hold:1})};
// fissures bleues au sol
const fxFis=(x,z,k=1)=>{const L=[];for(let i=0;i<7;i++){let g=i/7*TAU+rnd(.4),px=x,pz=z,w=.07*k;for(let j=0;j<4;j++){const l=rnd(.62,.32)*k,nx=px+sin(g)*l,nz=pz+cos(g)*l;L.push([(px+nx)/2,(pz+nz)/2,sin(g)*l*.55,cos(g)*l*.55,w]);px=nx;pz=nz;g+=rnd(.9,-.9);w*=.68}}CR.push({x,z,t:0,L,c:[.6,1.1,1.5]});if(CR.length>4)CR.shift()};
// --- à l'impact
let fxH=0;const fxHit=(x,y,z,a,g)=>{const n=fxL;if(n<1)return;const big=a.slam||me.st==='tec'&&!a.q||me.st==='atk'&&KL.A[me.i]?.spin,f=T-fxH<.045;if(!f)fxH=T;
 if(n===1||n===3)for(let i=0;i<(n===1?3:2);i++)P({x:x+rnd(.7,-.7),y:y+rnd(.7,-.3),z:z+rnd(.5,-.5),vx:sin(g)*rnd(3,.5),vy:rnd(2.4,.6),vz:cos(g)*rnd(3,.5),g:-.5,dr:5.5,d:rnd(1.1,.6),s0:rnd(.15,.07),s1:.04,k:6,e:2,c:FXD,hold:1});
 if(f)return;
 if(n===2){spark(x,y,z,7,[.85,.92,1.1],8,g);if(big)fxOmb(g,1)}
 else if(n===3){if(big||Math.random()<.4)fxCor(x,y,z,big?1.25:.72)}
 else if(n===4){bolt([me.x+sin(me.yaw)*.8,1.3+(me.h||0),me.z+cos(me.yaw)*.8],[x+rnd(.5,-.5),y+rnd(.5,-.4),z],hbC);if(big)fxFis(x,z,.8);noise(6200,1800,.06,.16,3)}};
// --- à chaque coup de sabre
const fxSwing=()=>{const n=fxL;if(n<1)return;if(n===1)noise(2600,5600,.13,.10,1.2);else if(n===2){tone(96,44,.18,.26);noise(700,240,.16,.14,.8,'lowpass')}else if(n===3){noise(420,1500,.22,.20,.7);tone(120,58,.14,.16)}else{noise(6800,1500,.08,.20,3);tone(1500,260,.07,.05,'square')}
 const s=KL.A[me.i];if(n===2&&s?.spin)fxOmb(me.yaw,.85);if(n===4&&s?.spin)fxFis(me.x,me.z,.9)};
// --- au dash
const fxDash=()=>{const n=fxL;if(n<1)return;const S=me.dx,C=me.dz,x=me.x,z=me.z;
 if(n===1||n===3)for(const q of[-1,1])for(let i=0;i<4;i++)later(i*.035,()=>P({x:me.x+C*q*.5,y:.26,z:me.z-S*q*.5,vx:C*q*1.8,vz:-S*q*1.8,vy:1.4,g:-5,d:.42,s0:.12,s1:n===3?.46:.34,k:6,e:i&1,c:G1,mir:(C*q)<0?-1:1,hold:1}));
 if(n===2){for(let i=0;i<3;i++)later(i*.055,()=>SEA.push({x:me.x-S*.4,z:me.z-C*.4,yaw:atan2(S,C),t:.03,d:.36,L:.5,H:.8-i*.14,W:.72,r:rnd(6),c:[.05,.13,.40],fs:2,hits:new Set(E),dm:0,q:1}));tone(110,50,.18,.24)}
 if(n===3)SEA.push({x:x+S*.4,z:z+C*.4,yaw:atan2(S,C),t:0,d:.46,L:4.2,H:.85,W:1.0,r:rnd(6),c:G1,hits:new Set(E),dm:0,q:1});
 if(n===4){later(.10,()=>bolt([x,1.1,z],[me.x,1.1,me.z],hbC));later(.17,()=>{bolt([x,.6,z],[me.x,1.5,me.z],hbC)});noise(7000,2200,.12,.24,2)}};
// --- à chaque technique du stick
const fxTec=k=>{const n=fxL;if(n===2&&k!=='c')fxOmb(me.yaw,1.15);if(n===3)fxCor(me.x,.5,me.z,1.1);if(n===4)fxFis(me.x,me.z,1.25)};
// --- à chaque pas de course
const fxPas=()=>{const n=fxL;if(n<1||WLD&&W.cave)return;const S=sin(me.yaw),C=cos(me.yaw);if(n===4){if(Math.random()<.5)bolt([me.x-S*.3,.1,me.z-C*.3],[me.x-S*.9+rnd(.5,-.5),.5,me.z-C*.9+rnd(.5,-.5)],hbC);return}
 for(const q of n===3?[-1,1]:[Math.random()<.5?-1:1])P({x:me.x-S*.25+C*q*.2,y:.14,z:me.z-C*.25-S*q*.2,vx:C*q*1.2-S,vz:-S*q*1.2-C,vy:1.1,g:-6,d:.34,s0:.07,s1:n===3?.24:.18,k:6,e:n===2?2:0,c:G1,mir:q,hold:1})};
