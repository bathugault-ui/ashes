// Les monstres de la vallée : kappa, squelette, corbeau, et les deux boss qui rôdent
const bossA=(cl,k)=>CLS[cl].A.map(a=>({...a,R:a.R*k}));
ET.kp={m:'kp',ai:'imp',n:'Kappa',hp:3.6,sz:1.22,sp:5.2,r:.48,dg:10,c:[.10,.80,.62],id:iI,ru:iR,cyc:1.9};
ET.sq={m:'sq',ai:'sq',n:'Soldat squelette',hp:5.2,sz:1.34,sp:3.9,r:.42,dg:13,c:[.45,.62,1],id:iI,ru:iR,cyc:2.0};
ET.te={m:'te',ai:'mage',n:'Corbeau tengu',hp:3.8,sz:1.36,sp:3.6,r:.42,dg:10,c:[.62,.28,1],id:mI,ru:mR,cyc:2.2,fan:[-.26,0,.26]};
ET.w_ga={m:'ga',cl:'ch',wp:'no',riv:1,wbo:1,f:0,n:'Gashadokuro',hp:92,sz:2.02,sp:4.1,r:.75,dg:19,po:16,c:[1,.42,.08],id:CLS.ch.id,ru:ph=>CLS.ch.run(ph,1),cyc:2.35,A:bossA('ch',1.34)};
ET.w_ki={m:'ki',ai:'mage',wbo:1,f:1,n:'Kiyohime',hp:74,sz:1.86,sp:4.0,r:.6,dg:13,po:14,c:[.20,.62,1],id:mI,ru:mR,cyc:2.4};
Object.assign(XPV,{kp:11,sq:13,te:16,w_ga:260,w_ki:260});Object.assign(COV,{w_ga:[14,8],w_ki:[14,8]});
// squelette : il avance tout droit, puis balaye large devant lui
const sqAI=(e,dt,d,g)=>{const D=e.T_;if(e.st==='free'){e.cd-=dt;const w=d>2.1?1:d<1.3?-.4:0,s=d<4?e.sd*.5:0;if(e.cd<0&&d<2.7&&busy()<3){eSet(e,'wind',16);tel(e,{k:3,d:.62,r:2.7,a:1.15,c:[1,.18,.08]});SFX.zip(.4)}return[(sin(g)*w+cos(g)*s)*D.sp,(cos(g)*w-sin(g)*s)*D.sp,9,7]}
 if(e.st==='wind'){if(e.t>.62){eSet(e,'atk',60);untel(e);SFX.swing(.9);e.done=0}return[0,0,14,e.t<.36?7:0]}
 if(e.st==='atk'){if(!e.done&&e.t>.05){e.done=1;if(d<2.7+.2&&abs(angd(e.yaw,g))<1.2&&hitMe(D.dg,e.x,e.z)===2){eSet(e,'stun',22);e.hd=1.7;return[-sin(g)*7,-cos(g)*7,20,0]}}if(e.t>.34)eSet(e,'rec',14);return[sin(e.yaw)*4,cos(e.yaw)*4,20,0]}
 if(e.st==='rec'&&e.t>.5){e.cd=rnd(1.5,.6);eSet(e,'free')}return[0,0,10,0]};
// flammes au sol annoncées par un cercle
const wFire=(b,x,z,d=.95,r=1.5,dg=12)=>{const k={st:'x',x,z,yaw:0};W.fl.push({k,x,z,t:0,d,r,dg,c:b.col});tel(k,{k:0,d,x,z,r,c:[1,.18,.08]})};
const wRing=(e,b,t=0)=>RNGS.push({x:e.x,z:e.z,r:1.6,t:-t,h:0,c:b.col.map(v=>v*1.2)});
const wbAI=(e,dt,d,g)=>{if(e.T_.ai==='lt')return ltAI(e,dt,d,g);const b=e.wb,rg=e.hp<e.T_.hp*.5;
 if(b.ms)return maAI(e,dt,d,g,b);if(b.k==='rk')return roAI(e,dt,d,g,b);if(b.k==='mq')return mqAI(e,dt,d,g,b);if(rg&&!e.rg&&!b.nr){e.rg=1;e.sx=.4;untel(e);eSet(e,'free',14);shk=1;slow=.5;SFX.roar(1);dark();banner(b.n+(b.fe?' est enragée':' est enragé'),b.rt);wRing(e,b);if(me.st!=='dead'){me.hp=min(mxH(),me.hp+25);hpUI()}}
 return b.k==='ki'?kiAI(e,dt,d,g,b,rg):b.k==='rf'?rfAI(e,dt,d,g,b,rg):gaAI(e,dt,d,g,b,rg)};
// Gashadokuro : le sabre géant, le séisme et les lignes de braise
const gaAI=(e,dt,d,g,b,rg)=>{if(me.st!=='dead'&&e.st==='free'&&(e.sx=(e.sx??3.5)-dt)<0){e.sx=rnd(6.2,4.4)*(rg?.68:1);SFX.charge(1);e.cd=max(e.cd,.8);const m=(e.sm=(e.sm|0)+1)%3;
  if(m===1)for(const s of rg?[-.5,0,.5]:[0])for(let i=0;i<6;i++)later(i*.10,()=>alive(e)&&wFire(b,e.x+sin(g+s)*(2.4+i*1.9),e.z+cos(g+s)*(2.4+i*1.9),.75,1.45));
  else if(m===2){const x0=me.x,z0=me.z,n=rg?9:7;for(let i=0;i<n;i++){const a=i/n*TAU;wFire(b,x0+sin(a)*3.3,z0+cos(a)*3.3,1.0,1.45)}if(rg)later(.5,()=>alive(e)&&wFire(b,me.x,me.z,.8,1.9))}
  else{shk=.6;SFX.boom(.8);crackFx(e.x,e.z,b.col,1.4);wRing(e,b,.35);if(rg)wRing(e,b,.95)}}
 return rivAI(e,dt,d,g)};
// Kiyohime : elle garde ses distances, disparaît, et tire des éventails de feux follets
const kiShot=(e,b,n,sp,v)=>{for(let i=0;i<n;i++){const y=e.yaw+(i-(n-1)/2)*sp;SHO.push({x:e.x+sin(y)*1.2,y:1.55,z:e.z+cos(y)*1.2,vx:sin(y)*v,vz:cos(y)*v,t:0,r:rnd(6),e,dg:e.T_.dg,c:b.col})}SFX.shot(.9)};
const kiAI=(e,dt,d,g,b,rg)=>{const D=e.T_;if(me.st==='dead')return[0,0,8,0];
 if(e.st==='free'){e.cd-=dt;e.tp=(e.tp??2)-dt;const w=d<4.6?-1:d>8?1:0,s=e.sd*.75,l=hypot(w,s)||1;if(Math.random()<dt*.4)e.sd*=-1;
  if(d<2.6&&e.tp<0){e.tp=rg?2.2:3.4;ring(e.x,.06,e.z,2.4,b.col,.4,.12);for(let i=0;i<16;i++)P({x:e.x+rnd(.6,-.6),y:rnd(2.4,.2),z:e.z+rnd(.6,-.6),vx:rnd(2,-2),vy:rnd(2,.4),vz:rnd(2,-2),dr:1,d:rnd(.7,.3),s0:.14,s1:.01,k:0,c:b.col});wFire(b,e.x,e.z,.8,1.9);const a=g+PI+rnd(1.2,-1.2);e.x+=sin(a)*6;e.z+=cos(a)*6;if(wF(W.eau,e.x,e.z)>-1){e.x=me.x-sin(a)*5;e.z=me.z-cos(a)*5}wPush(e,.6);e.vx=e.vz=0;e.yaw=atan2(me.x-e.x,me.z-e.z);e.dis=.6;eSet(e,'free');ring(e.x,.06,e.z,2.4,b.col,.4,.12);SFX.dash(.9);e.cd=min(e.cd,.5);return[0,0,0,0]}
  if(e.cd<0){e.mm=((e.mm??-1)+1)%4;e.vo=0;eSet(e,'wind',12);SFX.charge(.8)}return[(sin(g)*w+cos(g)*s)/l*D.sp,(cos(g)*w-sin(g)*s)/l*D.sp,8,8]}
 if(e.st==='wind'){const L=(e.vo?.30:.70)*(rg?.8:1);if(e.t>L){eSet(e,'atk',40);const m=e.mm;if(m===0||m===2)kiShot(e,b,rg?7:5,.24,8.6);else if(m===1){const x0=me.x,z0=me.z,n=rg?8:6;wFire(b,x0,z0,.9,1.6);for(let i=0;i<n;i++){const a=i/n*TAU+rnd(.4);later(.25,()=>alive(e)&&wFire(b,x0+sin(a)*3.4,z0+cos(a)*3.4,.9,1.45))}}else{kiShot(e,b,rg?16:12,TAU/(rg?16:12),6.4);wRing(e,b,.2)}}return[0,0,12,9]}
 if(e.st==='atk'&&e.t>.42){e.vo++;if((e.mm===0||e.mm===2)&&e.vo<(rg?3:2))eSet(e,'wind',20);else{e.cd=rnd(1.7,1.0)*(rg?.75:1);eSet(e,'free')}}return[0,0,12,6]};
