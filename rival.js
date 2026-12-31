// Chasseurs rivaux : mêmes corps et mêmes coups que les héros, joués par le jeu
const RVN=[['Renji',0],['Kaito',0],['Akane',1],['Sora',0],['Yumi',1],['Goro',0],['Hana',1],['Ryo',0]];
const mkRv=(k,n,f,hp,dg,sp)=>{const C=CLS[k];ET['r_'+k]={m:k,cl:k,riv:1,f,n,hp,sz:1.42,sp,r:.45,dg,c:[1,.16,.34],id:C.id,ru:ph=>C.run(ph,1),cyc:2.35}};
mkRv('ch','chasseur à la grande épée',0,34,17,4.9);mkRv('bl','chasseur éclair',0,27,11,6.2);mkRv('ar','archère maudite',1,23,12,4.6);
const withK=(k,f)=>{const o=KL,m=FRM;KL=CLS[k];FRM=null;try{f()}finally{KL=o;FRM=m}};
const RVG=[['l5','m5','a2'],['l4','m4','a4'],['l6','m6','a6'],['l3','m3','a3'],['l7','m7','a7'],['l2','m2','a1']];
const zRival=(ex,qt)=>{const ks=['r_ch','r_bl','r_ar'],k=ks[rnd(3)|0],a=rnd(TAU);const e=zSpawn([k],clamp(me.x+sin(a)*10,BN.x0+2,BN.x1-2),clamp(me.z+cos(a)*8,BN.z0+2,BN.z1-2),.2)[0];const N=RVN.filter(n=>n[1]===(e.T_.f?1:0));e.nm=N[rnd(N.length)|0][0];e.gr=RVG[(rnd(Z.ti>3?6:4)|0)];e.go=ex?'me':'';e.dcd=2;e.vol=0;if(!qt)banner(e.nm,e.T_.n+(ex?' veut ton butin':' rôde dans la zone'));SFX.kiai(.6,e.T_.f)};
const RA=e=>e.T_.A||CLS[e.T_.cl].A;
const rivPose=e=>{const C=CLS[e.T_.cl],t=e.t;if(e.st==='hurt')return C.hurt;if(e.st==='dead')return C.dead;if(e.k==='rk'){const p=kfPose(e);if(p)return p}if(e.T_.ms){const p=maPose(e);if(p)return p}if(e.st==='rdash')return C.dash(t);if(e.st==='rpar')return e.pk?C.parH:C.par;const A=C.A[e.ai||0],cl=e.T_.cl;if(e.mv==='pow'&&e.f){if(e.st==='wind')return cl==='ch'?C.A[2].K[0][1]:cl==='bl'?pI0:aJ0;if(e.st==='rpow')return cl==='ch'?seq(C.A[2].K,.30+t):cl==='bl'?(t<.3?pI1:pIe):seq([[0,aJ0],[.10,aJ1,'out'],[.19,aJ1],[.23,aJ2,'fast'],[.5,aJ2]],t)}if(e.st==='wind')return A.K[0][1];if(e.st==='atk')return seq(A.K,t);return null};
// le rival esquive ou pare : renvoie 1 si le coup est annulé
const rivDef=(e,a)=>{if(ARE){if(e.iv>0||e.st==='rpow'&&e.f.cl==='bl')return 1;e.lh=me}if(e.st==='rdash'&&e.t<.24)return 1;if(e.st==='rpar'&&e.t<.42&&!a.slam&&!me.pk){e.pk=1;if(ARE)e.tg=me;const g=atan2(me.x-e.x,me.z-e.z);e.yaw=g;star(e.x+sin(g)*.8,1.6,e.z+cos(g)*.8,1.2,[1,.2,.4],.22);SFX.parry(.9);spark(e.x+sin(g)*.8,1.6,e.z+cos(g)*.8,14,[1,.6,.7],9,g);stop=max(stop,.07);me.vx=sin(g)*7;me.vz=cos(g)*7;flashMsg('Paré !');e.cd=0;e.t=min(e.t,.30);return 1}return 0};
const rivAI=(e,dt,d,g)=>{const D=e.T_,bow=D.cl==='ar',A=RA(e),en=max(.72,1-.05*Z.ti);e.dcd-=dt;
 if(e.st==='rdash'){const v=lerp(20,8,(e.t/.24)**2);e.vx=e.ax*v;e.vz=e.az*v;if(e.t>.24)eSet(e,'free',18);return[0,0,0,0]}
 if(e.st==='rpar'){if(e.pk&&e.t>.38){e.pk=0;e.ai=0;eSet(e,'wind',30);tel(e,{k:3,d:.26,r:A[0].R+.4,a:A[0].arc,c:[1,.18,.08]});e.wd=.26}else if(e.t>.52)eSet(e,'free',16);return[0,0,14,e.pk?0:9]}
 // cible : le héros s'il est proche, sinon un coffre, puis la fuite
 if(e.st==='free'){const seen=d<(e.go==='me'?40:9.5)||e.ag;if(d<9.5)e.ag=1;if(d>18)e.ag=0;
  if(!seen){if(WLD)return[0,0,9,0];let o=null;if(e.vol>1||e.ex){e.ex=1;o=Z.al.map(a=>[hypot(a.x-e.x,a.z-e.z),a]).sort((p,q)=>p[0]-q[0])[0][1];if(!e.xa){e.xa=1;flashMsg(e.nm+' fuit avec ton butin !')}if(hypot(o.x-e.x,o.z-e.z)<1.8){e.xt=(e.xt||0)+dt;if(e.xt>14){e.rm=1;flashMsg(e.nm+' s\'est échappé'+(D.f?'e':''))}return[0,0,9,0]}}
   else{o=Z.ch.filter(c=>!c.st&&c.q<2).map(c=>[hypot(c.x-e.x,c.z-e.z),c]).sort((p,q)=>p[0]-q[0])[0];o=o&&o[1];if(!o){e.ex=1;return[0,0,9,0]}if(hypot(o.x-e.x,o.z-e.z)<1.7){o.rv=1;o.t+=dt;if(o.t>3){o.st=1;o.t=0;o.rv=0;e.vol++;flashMsg(e.nm+' a pillé un coffre')}return[0,0,9,0]}}
   const w=atan2(o.x-e.x,o.z-e.z);e.yaw+=clamp(angd(e.yaw,w),-8*dt,8*dt);return[sin(w)*D.sp*.72,cos(w)*D.sp*.72,8,0]}
  e.cd-=dt;const atk=(me.st==='atk'&&d<4.4||ARR.some(a=>hypot(a.x-e.x,a.z-e.z)<3)||me.st==='pow'&&d<4);
  if(atk&&e.dcd<0){const u=Math.random();e.dcd=rnd(2.2,1.1)*en;if(u<.34&&!bow){e.pk=0;eSet(e,'rpar',34);return[0,0,14,9]}if(u<.80){const s=Math.random()<.5?1:-1,w=g+s*(1.4+rnd(.5));e.ax=sin(w);e.az=cos(w);eSet(e,'rdash',34);e.yaw=w;SFX.dash(.6);dust(e.x,e.z,7,.4,4,w+PI);return[0,0,0,0]}}
  const want=bow?5.8:A[0].R-.1,sd=sin(T*.9+e.id)>0?1:-1;let f=d>want+.5?1:d<want-(bow?1.4:.7)?-.8:0,s=d<want+2.5?.55*sd:0;
  if(e.cd<0&&me.st!=='dead'){if(bow){if(d<10){e.ai=Math.random()<.35?2:0;e.wd=(e.ai?.72:.44)*en;eSet(e,'wind',26);tel(e,{k:2,d:e.wd,l:9,w:e.ai?.75:.42,c:[1,.18,.08]});e.cb=e.ai?0:2;SFX.zip(.4)}}
   else if(d<A[0].R+1.1){e.ai=0;e.cb=D.cl==='bl'?2:1+(Math.random()<.4);e.wd=(D.cl==='bl'?.34:.50)*en;eSet(e,'wind',30);tel(e,{k:3,d:e.wd,r:A[0].R+.55,a:A[0].arc,c:[1,.18,.08]});SFX.zip(.5)}
   else if(d<7.5&&D.cl==='bl'&&e.dcd<.6){const w=g;e.ax=sin(w);e.az=cos(w);e.yaw=w;e.dcd=1.4;eSet(e,'rdash',34);SFX.dash(.6);e.cd=.02;return[0,0,0,0]}}
  const l=hypot(f,s)||1;return[(sin(g)*f+cos(g)*s)/max(1,l)*D.sp,(cos(g)*f-sin(g)*s)/max(1,l)*D.sp,9,8]}
 if(e.st==='wind'){if(e.t>e.wd){eSet(e,'atk',60);e.done=0;untel(e);SFX.swing(D.cl==='ch'?1.2:.8);if(!bow)withK(D.cl,()=>{const r=mkRib(e.ai);r.t=0;r.c=[1,.14,.34];r.M=trs(e.x,0,e.z,0,e.yaw,0,D.sz,D.sz,D.sz);r.ow=e;XRB.push(r)})}return[0,0,14,e.t<e.wd*.6?(bow?7:5):0]}
 if(e.st==='atk'){const a=A[e.ai];if(bow){if(!e.done){e.done=1;e.t=a.rel;for(const k of e.ai?[0]:[-.05,.05]){const w=e.yaw+k;SHO.push({x:e.x+sin(w)*.8,y:1.45,z:e.z+cos(w)*.8,vx:sin(w)*19,vz:cos(w)*19,t:0,r:0,e,dg:D.dg*(e.ai?1.5:.75),ar:1,big:e.ai})}noise(1600,4200,.10,.35,1.2)}if(e.t>a.can+.05){if(e.cb-->0){e.wd=.30*en;eSet(e,'wind',30);tel(e,{k:2,d:e.wd,l:9,w:.42,c:[1,.18,.08]})}else{e.cd=rnd(1.9,1.0)*en;eSet(e,'free',14)}}return[0,0,14,0]}
  const f=e.t<a.hit[1]?D.cl==='ch'?5:7:0;if(!e.done&&e.t>a.hit[0]&&e.t<a.hit[1]+.04&&d<a.R+.35&&(d<1||abs(angd(e.yaw,g))<a.arc)){const r=hitMe(D.dg*(1+.15*e.ai),e.x,e.z);if(r){e.done=1;if(r===2){e.poi+=5;eSet(e,'stun',18);e.hd=1.35;return[-sin(g)*6,-cos(g)*6,20,0]}}}
  if(e.t>a.can+.06){if(e.cb-->0&&d<a.R+2){e.ai=min(2,e.ai+1);e.wd=.20*en;eSet(e,'wind',34);tel(e,{k:3,d:e.wd,r:A[e.ai].R+.45,a:A[e.ai].arc,c:[1,.18,.08]})}else{e.cd=rnd(1.5,.7)*en;eSet(e,'rec',14)}}
  return[sin(e.yaw)*f,cos(e.yaw)*f,22,0]}
 if(e.st==='rec'&&e.t>.42*en)eSet(e,'free',14);return[0,0,10,0]};
const drawRiv=(e,b,M,o)=>{const D=e.T_;if(D.rn){if(!(o.dis>.6)&&!RIN_.sp&&!(e.st==='la'&&e.done))riLan(mul(M,b.W),o);return}const C=CLS[D.cl],W=mul(M,b.W);if(!(o.dis>.6)||!D.ms)pdr(MDL[D.wp||C.wp],W,{gw:o.gw,flash:o.flash});if(D.K&&b.W2&&!(o.dis>.6))pdr(MDL[D.wp],mul(M,b.W2),{gw:o.gw,flash:o.flash});if(o.dis>.4||e.t<.2)return;withK(D.cl,()=>{const g=e.gr;if(!g||D.wp)return;if(g[0])drawBlade(g[0],W);if(g[1])drawAmu(g[1],M,b);if(g[2])drawAura(g[2],e,M,b)});quad(Q1,[e.x,.05,e.z],[.92,0,0],[0,0,.92],e.f?(e.fc??=hex(e.f.css)):[1,.16,.34],.9,2,.12);
 if(e.st==='rpar'){const g=e.yaw;quad(Q1,[e.x+sin(g)*.7,1.2,e.z+cos(g)*.7],[cos(g)*.7,0,-sin(g)*.7],[0,.8,0],[1,.25,.5],.75,2,.14)}};
