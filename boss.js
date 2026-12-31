// Le boss : Kurotsuno, l'oni géant, en trois phases
let RNGS=[],ROK=[];
ET.boss={m:'d3',n:"Kurotsuno, l'oni géant",hp:125,sz:3.25,sp:3.1,r:1.5,dg:18,c:[1,.34,.12],id:oI,ru:oR,cyc:3.0,big:1,boss:1};
const oRo=PO({o:[-.10,0,-.10],pe:[-.10,0,0],ch:[-.42,0,0],hd:[-.55,0,0],r:[-.78,1.16,.05],w:[-1.5,.35,H_],l:[.78,1.18,.05],poing:.9,lf:[.27,0,.18,0,.25],rf:[-.28,0,-.18,0,-.4]}),
 oC0=PO({o:[-.26,0,-.10],pe:[.42,-.25,0],ch:[.38,-.20,0],hd:[-.45,.05,0],r:[-.55,.86,-.30],w:[-2.7,-.15,H_],l:[.42,.70,.34],poing:.9,lf:[.24,0,.34,0,.1],rf:[-.26,.02,-.42,.7,-.3]}),
 oSt=PO({o:[-.02,0,.02],pe:[.05,.1,0],ch:[.15,.1,0],hd:[.1,0,0],two:1,r:[-.08,1.5,.35],w:[0,2.0,H_],lf:[.24,.34,.26,.2,.1],rf:[-.24,0,-.12,0,-.3]});
const rockAt=(x,z,d=1.15,r=1.55)=>{const k={st:'x',x:clamp(x,BN.x0+.5,BN.x1-.5),z:clamp(z,BN.z0+.2,BN.z1-.2),yaw:0};ROK.push({k,x:k.x,z:k.z,t:0,d,r,a:rnd(6)});tel(k,{k:0,d,x:k.x,z:k.z,r,c:[1,.3,.08]})};
const rain_=(e,n)=>{rockAt(me.x,me.z,1.1);for(let i=1;i<n;i++)later(i*.13,()=>{if(alive(e)&&me.st!=='dead'){const g=rnd(TAU),q=rnd(5.5,1.8);rockAt(me.x+sin(g)*q,me.z+cos(g)*q*.8,1.1)}})};
const shock=(x,z)=>RNGS.push({x,z,r:1.6,t:0,h:0});
// renvoie [vx,vz,accélération,vitesse de rotation]
const bossAI=(e,dt,d,g)=>{const D=e.T_,ph=e.ph_||(e.ph_=1),en=ph===1?1:ph===2?.84:.70;
 // changement de phase
 const want=e.hp<D.hp*.34?3:e.hp<D.hp*.67?2:1;if(want>ph&&e.st!=='atk'){e.ph_=want;untel(e);e.y=0;eSet(e,'roar',10);e.arm=1;shk=1;slow=.5;SFX.roar(1);SFX.boom(.8);if(me.st!=='dead'){me.hp=min(mxH(),me.hp+25);hpUI()}banner(want===2?(D.nm||'Kurotsuno')+' s\'enrage':'Dernière force','Phase '+want+' sur 3');noise(90,300,1.4,.7,.6,'lowpass');return[0,0,20,0]}
 if(e.st==='roar'){if(!e.done&&e.t>.45){e.done=1;shock(e.x,e.z);if(e.ph_===3)shock(e.x,e.z),RNGS[RNGS.length-1].t=-.45;crackFx(e.x,e.z,[1,.45,.15],1.8);const l=hypot(me.x-e.x,me.z-e.z);if(l<4&&me.st!=='dead'){me.vx=sin(g)*12;me.vz=cos(g)*12}const A=e.ph_===2?['imp','imp']:['imp','mage','imp'];A.forEach((k,i)=>ZON?mkE(k,clamp(e.x+(i%2?-6:6),BN.x0+1,BN.x1-1),clamp(e.z+(i?3:-3),BN.z0+1,BN.z1-1),.5+i*.25):mkE(k,i%2?-7:7,i?3.4:-1.8,.5+i*.25));if(e.ph_===3)rain_(e,9)}if(Math.random()<.6)P({x:e.x+rnd(1.4,-1.4),y:rnd(3,.4),z:e.z+rnd(1,-1),vy:rnd(5,2),d:rnd(.7,.3),s0:.14,s1:.02,k:0,c:[1,.4,.1]});if(e.t>1.7){e.arm=0;e.cd=.35;eSet(e,'free',9)}return[0,0,20,2]}
 if(e.st==='free'){e.cd-=dt;let tx=0,tz=0;if(d>3.9){tx=sin(e.yaw)*D.sp*(2-en);tz=cos(e.yaw)*D.sp*(2-en)}
  if(e.cd<0){const go=(m,t,o)=>{e.mv=m;eSet(e,'wind',10);tel(e,{c:[1,.18,.08],d:t*en,...o})},q=Math.random();
   if(ph>1&&(d>6.5||q<.18)&&e.lm!=='charge'){SFX.roar(.7);go('charge',1.0,{k:2,l:15,w:1.55})}
   else if(ph===3&&q<.34&&e.lm!=='pluie'){e.mv='pluie';eSet(e,'wind',10);SFX.charge(1);later(.5,()=>alive(e)&&rain_(e,7))}
   else if(d>5.8){SFX.roar(.6);e.jx=me.x;e.jz=me.z;go('jump',1.18,{k:0,x:me.x,z:me.z,r:3.5})}
   else if(q<.62){SFX.charge(1);e.cb=ph===3?1:0;go('sweep',.86,{k:3,r:5.7,a:1.85})}
   else{SFX.charge(1);go('slam',1.0,{k:0,f:4.0,r:2.9})}e.lm=e.mv}
  return[tx,tz,8,3.0]}
 if(e.st==='wind'){const L=(e.mv==='jump'?.68:e.mv==='sweep'?.86:e.mv==='charge'?1.0:e.mv==='pluie'?1.0:1.0)*en;if(e.mv==='jump'&&e.t<.2){const t=TLG.find(t=>t.e===e);if(t){t.x=me.x;t.z=me.z;e.jx=me.x;e.jz=me.z}}if(e.mv==='charge'&&Math.random()<.5)dust(e.x-sin(e.yaw)*1.2,e.z-cos(e.yaw)*1.2,1,.5,3,e.yaw+PI);
  if(e.t>L){eSet(e,'atk',60);SFX.swing(2);noise(260,800,.3,.6,.6);if(e.mv==='jump'){e.fly=.50*en;e.x0=e.x;e.z0=e.z}if(e.mv==='charge'){e.ax=sin(e.yaw);e.az=cos(e.yaw)}}
  return[0,0,12,e.t<L*.62?(e.mv==='charge'?3.4:3.6):0]}
 if(e.st==='atk'){
  if(e.mv==='charge'){const v=21;e.vx=e.ax*v;e.vz=e.az*v;if(Math.random()<.8)dust(e.x,e.z,2,.6,3);shk=max(shk,.25);if(!e.done&&d<D.r+.75){const r=hitMe(D.dg,e.x,e.z);if(r){e.done=1;if(r===2)return bStun(e,g)}}if(e.t>.62||abs(e.x)>9.7||e.z<=BN.z0+.1||e.z>=BN.z1-.15){if(e.t>.12){e.vx=e.vz=0;crackFx(e.x+e.ax*1.4,e.z+e.az*1.4,[1,.45,.15],1.2);SFX.boom(.8);shk=max(shk,.7);untel(e);eSet(e,'rec',8)}}return[0,0,0,0]}
  if(e.mv==='pluie'){if(!e.done&&e.t>.12){e.done=1;shk=max(shk,.7);SFX.boom(.8);crackFx(e.x,e.z,[1,.45,.15],1.3)}if(e.t>.4)eSet(e,'rec',8);return[0,0,20,0]}
  if(e.mv==='jump'){const u=min(1,e.t/e.fly),a=atan2(e.x0-e.jx,e.z0-e.jz);e.yaw=a+PI;e.x=lerp(e.x0,e.jx+sin(a)*2.0,u);e.z=lerp(e.z0,e.jz+cos(a)*2.0,u);e.y=sin(u*PI)*3.4}
  const hT=e.mv==='jump'?e.fly:e.mv==='sweep'?.10:.13;if(!e.done&&e.t>=hT){e.done=1;untel(e);e.y=0;const hx=e.mv==='jump'?e.jx:e.x+sin(e.yaw)*4.0,hz=e.mv==='jump'?e.jz:e.z+cos(e.yaw)*4.0;let h;if(e.mv==='sweep')h=d<5.7&&abs(angd(e.yaw,g))<1.85;else{h=hypot(me.x-hx,me.z-hz)<(e.mv==='jump'?3.5:2.9);crackFx(hx,hz,[1,.45,.15],1.7);SFX.boom(1);shk=max(shk,1);if(ph>1)shock(hx,hz)}if(h&&hitMe(D.dg,e.x,e.z)===2)return bStun(e,g)}
  if(e.t>hT+.24){if(e.mv==='sweep'&&e.cb){e.cb=0;eSet(e,'wind',12);tel(e,{k:3,d:.60,r:5.7,a:1.85,c:[1,.18,.08]});e.mv='sweep'}else eSet(e,'rec',8)}return[0,0,20,0]}
 if(e.st==='rec'&&e.t>(e.mv==='charge'?1.15:.85)*en){e.cd=rnd(1.15,.55)*en;eSet(e,'free')}return[0,0,9,0]};
const bStun=(e,g)=>{e.poi+=7;e.vx=e.vz=0;untel(e);e.y=0;eSet(e,'stun',14);e.hd=1.7;return[0,0,10,0]};
const stepBoss=dt=>{for(const r of RNGS){r.t+=dt;if(r.t<0)continue;r.r+=dt*8.6;if(!r.h&&me.st!=='dead'){const l=hypot(me.x-r.x,me.z-r.z);if(abs(l-r.r)<.42){const q=hitMe(11,r.x,r.z,{any:1});if(q)r.h=1}}if(Math.random()<dt*50){const g=rnd(TAU);P({x:r.x+sin(g)*r.r,y:.12,z:r.z+cos(g)*r.r,vx:sin(g)*4,vz:cos(g)*4,vy:rnd(2,.6),d:.35,s0:.12,s1:.02,k:0,c:[1,.5,.12]})}}RNGS=RNGS.filter(r=>r.r<15);
 for(const k of ROK){k.t+=dt;if(!k.h&&k.t>=k.d){k.h=1;crackFx(k.x,k.z,[1,.45,.15],.62);SFX.boom(.35);shk=max(shk,.35);if(hypot(me.x-k.x,me.z-k.z)<k.r)hitMe(11,k.x,k.z,{any:1})}}ROK=ROK.filter(k=>k.t<k.d+.5)};
const drawBoss=()=>{for(const r of RNGS){if(r.t<0)continue;const a=min(1,(15-r.r)/4);quad(Q1,[r.x,.07,r.z],[r.r+.38,0,0],[0,0,r.r+.38],r.c||[1,.42,.10],.95*a,2,.62/r.r);quad(Q1,[r.x,.08,r.z],[r.r+.1,0,0],[0,0,r.r+.1],r.c?[.8,1.1,1.4]:[1.3,.95,.5],.9*a,2,.20/r.r);quad(Q1,[r.x,.06,r.z],[r.r+1.0,0,0],[0,0,r.r+1.0],r.c||[1,.30,.06],.30*a,2,1.9/r.r)}
 for(const k of ROK){const u=(k.t-(k.d-.42))/.42;if(u<0)continue;const y=k.h?.22:(1-u)*11+.3,s=k.h?max(0,1-(k.t-k.d)*2):1;if(s<=0)continue;part(trs(k.x,y,k.z,k.a+k.t*4,k.a,k.t*3),BOX,0,0,0,.62*s,.56*s,.66*s,hex('#4a3a42'),5);part(trs(k.x,y,k.z,k.a*2+k.t*4,k.a,1),BOX,0,0,0,.50*s,.66*s,.50*s,hex('#5d4a52'),5);if(!k.h){quad(Q1,[k.x,y+1.2,k.z],[cam.x[0]*.45,cam.x[1]*.45,cam.x[2]*.45],[0,1.6,0],[1,.42,.10],.95,11,k.a);bill(Q1,[k.x,y,k.z],1.2,1.2,0,[1,.4,.1],.6,0)}}};
