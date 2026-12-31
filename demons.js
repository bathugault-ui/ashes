// Démons : mouvements et comportement
const hurtE=(k=1)=>PO({o:[-.10,0,-.12*k],pe:[-.20*k,.2,0],ch:[-.42*k,.35,.08],hd:[-.35,.15,.1],r:[-.55,1.15,.05],w:[-1.6,-.3,H_],l:[.55,1.22,-.02],poing:.1,lf:[.2,0,.16,0,.2],rf:[-.2,.03,-.24,.3,-.4]});
const stunE=T=>{const a=sin(T*5),b=cos(T*5);return PO({o:[-.16+a*.01,a*.03,0],pe:[.12,0,a*.06],ch:[.35+b*.05,0,a*.10],hd:[.40+b*.10,a*.2,a*.12],r:[-.34,.78,.16],w:[-1.2,-.8,H_],l:[.34,.78,.16],poing:.1,lf:[.2,0,.12,0,.2],rf:[-.2,0,-.14,0,-.3]})};
// 1 — diablotin : voûté, nerveux
const iI=T=>{const b=sin(T*6),c=sin(T*3);return PO({o:[-.17+b*.014,c*.02,.02],pe:[.26,-.12,0],ch:[.42+b*.03,c*.10,0],hd:[-.12,c*.22,c*.12],r:[-.40,.86+b*.03,.34],l:[.42,.92-b*.03,.30],poing:.15,lf:[.22,0,.22,0,.1],rf:[-.24,0,-.16,0,-.4]})},
 iR=ph=>{const q=runP(ph,1.02),s=sin(ph),c=cos(ph);return mixP(q,PO({o:[q[0]-.10,0,.10],pe:[.42,q[4],0],ch:[.44,q[7],0],hd:[-.22,0,s*.08],r:[-.40,.94-c*.10,.20+c*.30],l:[.40,.94+c*.10,.20-c*.30],poing:.1,lf:[...q.slice(23,28)],rf:[...q.slice(28,33)]}),1)},
 iW=PO({o:[-.30,0,-.12],pe:[.30,-.45,0],ch:[.30,-.70,.05],hd:[-.12,.05,0],r:[-.46,1.52,-.12],l:[.30,.86,.36],poing:.05,lf:[.22,0,.24,0,.1],rf:[-.24,.02,-.32,.4,-.5]}),
 iA=PO({o:[.02,.02,.24],pe:[.42,.35,0],ch:[.42,.62,0],hd:[-.12,-.05,0],r:[.12,.92,.62],l:[.44,.96,-.10],poing:.25,lf:[.16,.10,-.12,.7,.1],rf:[-.16,.12,.42,-.1,-.1]}),
 iE=PO({o:[-.30,.02,.16],pe:[.40,.42,0],ch:[.46,.62,0],hd:[-.18,-.1,0],r:[.24,.56,.42],l:[.46,.70,.02],poing:.3,lf:[.22,0,-.16,.3,.1],rf:[-.22,0,.34,0,-.1]});
// 2 — sorcier : droit, lent, mains ouvertes
const mI=T=>{const b=sin(T*2);return PO({o:[-.02+b*.012,0,0],pe:[.02,-.06,0],ch:[-.02+b*.02,0,0],hd:[.10,sin(T*1.3)*.12,0],r:[-.40,1.02+b*.03,.30],l:[.40,1.05-b*.03,.30],poing:.1,lf:[.16,0,.08,0,.1],rf:[-.16,0,-.10,0,-.3]})},
 mR=ph=>{const q=runP(ph,.62);return mixP(q,PO({o:[q[0]+.05,0,.03],pe:[.16,q[4]*.5,0],ch:[.10,q[7]*.4,0],hd:[.05,0,0],r:[-.40,1.0,.28],l:[.40,1.03,.28],poing:.1,lf:[...q.slice(23,28)],rf:[...q.slice(28,33)]}),1)},
 mC=PO({o:[.02,0,-.05],pe:[-.06,0,0],ch:[-.20,0,0],hd:[.02,0,0],r:[-.22,1.72,.22],l:[.22,1.72,.22],poing:.05,lf:[.18,0,.12,0,.1],rf:[-.18,0,-.14,0,-.4]}),
 mF=PO({o:[-.08,0,.12],pe:[.16,0,0],ch:[.30,0,0],hd:[.05,0,0],r:[-.10,1.24,.62],l:[.10,1.24,.62],poing:0,lf:[.18,0,.28,0,.1],rf:[-.18,.02,-.22,.3,-.4]});
// 3 — oni : lourd, massue
const oI=T=>{const b=sin(T*1.7);return PO({o:[-.05+b*.010,0,0],pe:[.08,-.18,0],ch:[.16+b*.03,-.05,0],hd:[.02,.04,0],r:[-.46,.92+b*.01,.10],w:[-1.9,-.42,H_],l:[.44,.92-b*.01,.18],poing:.7,lf:[.22,0,.16,0,.15],rf:[-.23,0,-.14,0,-.45]})},
 oR=ph=>{const q=runP(ph,.72);q[0]+=.02;q[8]+=sin(ph)*.10;q.set([-.46,.92,.06],12);q[15]=-2.0;q[16]=-.40;return q},
 oS0=PO({o:[-.02,0,-.06],pe:[-.10,-.12,0],ch:[-.30,-.12,0],hd:[.22,0,0],two:1,r:[-.06,1.86,.0],w:[-.1,2.35,H_],lf:[.22,0,.24,0,.1],rf:[-.24,0,-.24,.05,-.4]}),
 oS1=PO({o:[-.26,0,.20],pe:[.40,.05,0],ch:[.58,.04,0],hd:[-.05,0,0],two:1,r:[.0,.72,.60],w:[0,-.42,H_],lf:[.22,0,.36,0,.1],rf:[-.24,.02,-.30,.5,-.35]}),
 oB0=PO({o:[-.12,-.03,-.06],pe:[.04,-.70,0],ch:[.02,-.90,.05],hd:[.0,.10,0],two:1,r:[-.36,1.12,-.06],w:[-2.5,.18,0],lf:[.22,0,.24,0,.1],rf:[-.24,0,-.26,0,-.9]}),
 oB1=PO({o:[-.18,.04,.16],pe:[.18,.50,0],ch:[.16,.80,-.05],hd:[.02,-.1,0],two:1,r:[.36,.98,.14],w:[2.2,-.04,0],lf:[.22,0,.32,0,.05],rf:[-.22,.03,-.26,.5,-.4]});
const ET={
 imp:{m:'d1',n:'Diablotin',hp:3.2,sz:1.20,sp:5.6,r:.42,dg:10,c:[1,.30,.12],id:iI,ru:iR,cyc:2.0},
 mage:{m:'d2',n:'Sorcier',hp:3.2,sz:1.40,sp:3.3,r:.42,dg:12,c:[.72,.30,1],id:mI,ru:mR,cyc:2.2},
 oni:{m:'d3',n:'Oni aux cornes brisées',hp:34,sz:2.0,sp:2.7,r:.95,dg:24,c:[.35,.62,1],id:oI,ru:oR,cyc:3.0,big:1}};
let E=[],SHO=[],TLG=[];const alive=e=>e.st!=='dead';
const mkE=(k,x,z,dl=0)=>{const T_=ET[k];E.push({k,T_,x,z,y:0,yaw:atan2(me.x-x,me.z-z),vx:0,vz:0,hp:T_.hp,st:'spawn',t:-dl,q:null,off:null,k_:12,sp:SP0(),ph:rnd(6),fl:0,cd:rnd(1.4,.6)+dl,sd:Math.random()<.5?1:-1,id:rnd(100),poi:0,dis:1})};
const eSet=(e,st,k=12)=>{if(e.T_.gp&&st==='stun'&&e.poi!==0)return;const p=e.q;if(st!=='dead')e.dis=0;e.st=st;e.t=0;e.k_=k;e.done=0;const n=eTar(e);e.off=p?p.map((v,i)=>i===15||i===17?angd(n[i],v):v-n[i]):null};
const kI=e=>e.T_.ai||e.k;
const kP=e=>e.pm||e.T_.pz||kI(e);
const eTar=e=>{if(e.T_.gp)return gpPose(e);if(e.T_.cust)return QZ;if(e.T_.riv){const p=rivPose(e);if(p)return p}const D=e.T_,t=e.t,v=hypot(e.vx,e.vz);
 if(e.st==='hurt')return hurtE(1);if(e.st==='air')return hurtE(1.6);if(e.st==='stun')return stunE(T+e.id);if(e.st==='dead')return hurtE(1.5);
 if(kP(e)==='imp'){if(e.st==='wind')return iW;if(e.st==='atk')return seq([[0,iW],[.10,iA,'in'],[.30,iE,'out']],t);if(e.st==='rec')return iE}
 if(kP(e)==='mage'){if(e.st==='wind')return mC;if(e.st==='atk')return mF}
 if(e.T_.ai==='sq'){if(e.st==='wind')return iW;if(e.st==='atk')return seq([[0,iW],[.10,iA,'in'],[.30,iE,'out']],t);if(e.st==='rec')return iE}
 if(e.T_.boss){if(e.st==='roar')return e.t<.42?mixP(oSt,oRo,sst(0,.42,e.t)):oRo;if(e.mv==='charge'&&(e.st==='wind'||e.st==='atk'))return e.st==='wind'?oC0:mixP(oC0,oR(e.ph),.5);if(e.mv==='pluie'&&(e.st==='wind'||e.st==='atk'))return e.st==='wind'?oSt:oS1;if(e.mv==='charge'&&e.st==='rec')return stunE(T)}
 if(e.T_.big){const s=e.mv==='sweep';if(e.st==='wind')return s?oB0:oS0;if(e.st==='atk'&&e.mv==='jump')return seq([[0,oS0],[max(.05,e.fly-.12),oS0],[e.fly,oS1,'in']],t);if(e.st==='atk')return s?seq([[0,oB0],[.20,oB1,'in']],t):seq([[0,oS0],[.13,oS1,'in']],t);if(e.st==='rec')return s?oB1:oS1}
 const w=sst(.3,D.sp*.6,v);return mixP(D.id(T+e.id),D.ru(e.ph),w)};
// le héros est-il touché ? renvoie 'parade' si le coup est renvoyé
const hitMe=(dg,x,z,o={})=>{if(me.st==='dash'&&me.t<.22){dodgeP();return 0}dg*=HDM()*giDm()*(KL.arm&&me.st==='atk'?.5:1);if(me.st==='dead'||me.inv>0||me.st==='dash'&&me.t<.22||me.st==='ult')return 0;const g=atan2(x-me.x,z-me.z);
 if(me.st==='parry'&&me.t<(eq_('m4')?.33:.24)+(KL.wid==='n1'?.14:0)&&(o.any||abs(angd(me.yaw,g))<1.9)){me.yaw=g;me.pok=1;me.rip=1.5;me.t=min(me.t,.05);me.inv=.35;stop=.09;slow=.28;shk=max(shk,.35);SFX.parry(1);const px=me.x+sin(g)*.9,pz=me.z+cos(g)*.9;star(px,1.7,pz,1.35,G1,.24);foamRing(me.x,me.z,1.2,9,.42);drops(px,1.6,pz,8,7,g);ring(me.x,.06,me.z,2.6,G1,.35,.10);spark(px,1.7,pz,22,[1,1,.7],11,g);bz_(18);parN++;ultG(12);maPar();pfOpen(1);parFx();flashMsg('Parade !');return 2}
 if(trDef()||giDef())return 0;me.hp-=dg;RUN.rd+=dg;styHit(dg);me.pf=-2;me.inv=.75;combo=0;hud();shk=max(shk,.45+dg*.012);stop=.05;SFX.hit(1);sfOuch(dg);me.vx=-sin(g)*(5+dg*.18);me.vz=-cos(g)*(5+dg*.18);me.hf=.16;spark(me.x,1.4,me.z,9,[1,.35,.2],7,g+PI);$('rd').className='on';rean($('rd'),'rd');bz_(30)
 if(me.hp<=0&&maLose())return 1;if(me.hp<=0&&gxRev())return 1;if(me.hp<=0&&bl_('sou')&&!RUN.sou&&phase!=='train'){RUN.sou=1;delete RUN.b.sou;bxUI();me.hp=40;me.inv=2;slow=.9;SFX.super();dark();ring(me.x,.06,me.z,4.5,[1,.95,.8],.6,.14);star(me.x,1.4,me.z,2.4,[1,1,.9],.3);banner('Second souffle','Tu te relèves');for(const e of E)if(alive(e)&&!e.T_.big&&e.t>.3){untel(e);eSet(e,'stun',18);e.hd=1}}else if(me.hp<=0){me.hp=0;EV=0;setSt('dead',10);slow=1.1;SFX.heavy(1);sfDie();overT=ARE?2:2.1;if(ARE){aScore(HBY&&HBY.f,FM);bz_(60)}banner(ARE&&HBY?HBY.nm+' t\'a eu':'Vaincu',phase==='train'?'':ARE?'Tu reviens dans 2 secondes':ZON?'Le butin maudit est perdu':WLD?W.cave?.fort?'Rien n\'est perdu, tu te relèves':'Tu te réveilles au dernier sanctuaire':'Retour à la salle 1')}else if((me.st!=='atk'||dg>18)&&!(TRS_.col>0)&&!mtHit(dg))setSt('hurt',30);hpUI();if(me.hp>0)trHurt();return 1};
const hitE=(e,a,mul_=1)=>{if(e.und)return;if(e.T_.ms&&maDefd(e,a))return;if(e.T_.riv&&rivDef(e,a))return;if(e.mv==='garde'&&gdDef(e,a))return;if(KL.wid)mul_*=wpM(e,a);const g=atan2(e.x-me.x,e.z-me.z),hv=a.hv??(a.slam?1.7:1),sd=KL.bow?0:me.i===0?1:me.i===1?-1:0,big=e.T_.big,pk=me.pk&&!a.nor&&me.hits&&!(me.kh===me.hits)?1:0,rip=pk?PKM():me.rip>0?2.2:1;if(me.rip>0&&!a.nor)me.rip=0;const st=e.st==='stun'?1.6:1,dm=(pk?max(1.3,a.dm):a.dm)*mul_*rip*st*FMU()*EVM()*RDM()*(e.arm?.2:1)*trM(e,a);e.hp-=dm;e.fl=a.q?.08:.13;ultG(min(dm,8)*2.2);rsHit(e,a);
 const y=big?2.1:1.4,r0=big?.55:.72,fa=KL.bow||a.nor||a.q,x=fa?e.x-sin(g)*e.T_.r*.7:lerp(me.x,e.x,r0),z=fa?e.z-cos(g)*e.T_.r*.7:lerp(me.z,e.z,r0),cr=rip*st>1.3;star(x,y,z,(cr?1.5:a.q?.62:.98)*(a.slam?1.2:1),cr?G1:fxS(),cr?.24:.17);fxHit(x,y,z,a,g);drops(x,y,z,5,6,g+sd*1.1);leaves(x,y,z,3,6,g+sd);spark(x,y,z,a.slam?20:12,[1,.8,.35],9*hv,g+sd*1.1);spark(x,y,z,10,e.T_.c,8,g+sd*1.1);
 if(pk)pkFx(e,x,y,z);if(pk||cr&&dm>2&&!ARE)dmgN(e,dm/RDM(),pk?'#ffd84a':KL.css);sty(a.q?.8:a.slam?3:1.8,(me.st||'')+(me.st==='atk'?me.i:'')+(a.nor?'n':''));elHit(e,a);clHit(e);combo++;if(alive(e))trHit(e,a);if(!alive(e))return;cbT=1.9;hud();if(!a.q||cr)stop=max(stop,cr?.10:a.slam?.09:a.hs||.05);shk=max(shk,a.slam?.5:a.q?.10:.24);a.slam||cr?SFX.heavy(.8):SFX.hit(.8);sfHurtE(e);bz_(a.slam?20:9)
 if(e.hp<=0){killE(e,g,sd,hv);return}
 if(!big&&!e.T_.riv&&!e.T_.wbo&&!e.T_.lourd){e.vx+=(sin(g)*5.5+cos(g)*sd*2.2)*hv;e.vz+=(cos(g)*5.5-sin(g)*sd*2.2)*hv;if(e.st==='air'){e.vx*=.3;e.vz*=.3;e.vy=max(e.vy,2.2)}else if(e.st!=='stun')eSet(e,'hurt',26);e.hd=a.slam?.6:.36;untel(e)}
 else{e.poi+=e.T_.gp&&e.st==='stun'?0:dm;if(e.poi>(e.T_.po||(e.T_.boss?26:e.T_.riv?7:9))&&e.st!=='atk'&&e.st!=='roar'&&!e.arm){e.poi=0;untel(e);eSet(e,'stun',14);e.hd=e.T_.riv?1.05:1.7;SFX.crack(.7);if(!ARE)flashMsg('Déséquilibré !')}}};
const killE=(e,g,sd,hv)=>{if(e.st==='dead')return;sfKill(e);untel(e);e.arm=0;loot(e);sty(e.T_.big?18:5,'k');elKill(e);trKill(e);if(ZON)zKill(e);if(WLD)wKill(e);if(ARE&&e.f)aScore(FM,e.f);if(eq_('l6')&&me.st!=='dead'){me.hp=min(mxH(),me.hp+2);hpUI()}e.fz=e.bu=e.fs=0;if(!ZON&&!WLD&&(e.T_.boss||e.k==='oni'&&Math.random()<.16)){const x=e.x,z=e.z,b=e.T_.boss;later(b?1.3:.8,()=>dropFx(x,z,rollG(b)))}if(e.T_.boss){if(!ZON)bossFell('oni');ROK=[];RNGS=[];TLG=[];for(const o of E)if(o!==e&&alive(o)){o.hp=0;later(.1+rnd(.5),()=>{if(alive(o))killE(o,rnd(6),0,1)})}}eSet(e,'dead',20);if(e.T_.riv)SFX.kiai(.5,e.T_.f);e.dir=g+sd*.45;const v=e.T_.big?3:8.5;e.vx=sin(e.dir)*v*min(1.3,hv);e.vz=cos(e.dir)*v*min(1.3,hv);e.vy=e.T_.big?2.5:4.8;e.y=max(.01,e.T_.big?0:e.y||0);e.rp=0;sliced++;leaves(e.x,1.3,e.z,e.T_.big?26:12,e.T_.big?9:7,e.T_.big?null:e.dir);stop=e.T_.big?.22:.10;slow=e.T_.big?.9:ARE?.32:.20;shk=max(shk,e.T_.big?.9:.5);SFX.heavy(.9);SFX.crack(.5);if(e.T_.big)SFX.roar(.9);hud()};
const untel=e=>{TLG=TLG.filter(t=>t.e!==e)};
const tel=(e,o)=>TLG.push({e,t:0,...o});
const busy=()=>E.filter(e=>kI(e)!=='mage'&&(e.st==='wind'||e.st==='atk')).length;
function stepE(dt0){const dt=dt0;for(const e of E){if(e.T_.gp){if(e.t<0)e.t+=dt0;else gpStep(e,dt0);continue}const D=e.T_,dt=dt0*(e.st==='dead'||e.t<0?1:e.stp>0?.04:slwE(e));e.t+=dt;e.fl-=dt;const tg_=ARE&&e.f&&alive(e)?aTgt(e,dt):me,dx=(tg_||e).x-e.x,dz=(tg_||e).z-e.z,d=hypot(dx,dz)||.01,g=tg_?atan2(dx,dz):e.yaw;let tx=0,tz=0,ac=9,turn=0;
  if(e.st!=='air'&&e.st!=='dead'&&e.rp){e.rp=0}if(e.st!=='air'&&e.st!=='dead'&&e.y>0&&small(e))e.y=max(0,e.y-14*dt);
  if(e.st==='spawn'){if(e.t<0)continue;if(!e.boom){e.boom=1;SFX.zip(.4);ring(e.x,.06,e.z,D.big?3.2:1.7,D.c,.55,.12);dust(e.x,e.z,D.big?18:10,D.big?.8:.5,D.big?4:2.6);if(D.big){SFX.roar(1);shk=.7}}e.dis=max(0,1-e.t/.7);if(e.t>.75){e.dis=0;eSet(e,'free')}}
  else if(e.st==='dead'){e.vy-=17*dt;e.y=max(0,e.y+e.vy*dt);if(e.y<=0){e.vx*=Math.exp(-7*dt);e.vz*=Math.exp(-7*dt)}e.rp=min(1.45,(e.rp||0)+dt*(D.big?1.9:4.6));e.dis=sst(D.big?.7:.30,D.big?2.0:.95,e.t);if(e.dis>.05&&Math.random()<.75)P({x:e.x+rnd(.5,-.5)*D.sz*.7,y:rnd(.9,.1)*D.sz*.7,z:e.z+rnd(.5,-.5)*D.sz*.7,vx:rnd(.6,-.6),vy:rnd(2.6,.9),vz:rnd(.6,-.6),dr:.6,d:rnd(.9,.4),s0:rnd(.09,.04),s1:.01,k:0,c:D.c});ac=0}
  else if(e.st==='air'){ac=2.5;e.vy-=13*dt;e.y=max(0,e.y+e.vy*dt);e.rp=min(.85,(e.rp||0)+dt*2.2);if(e.y<=0&&e.vy<0){e.y=0;e.rp=0;dust(e.x,e.z,6,.4,3);eSet(e,'stun',18);e.hd=.55}}
  else if(e.st==='hurt'){ac=7;if(e.t>e.hd)eSet(e,'free')}
  else if(e.st==='stun'){ac=6;if(e.t>e.hd)eSet(e,'free')}
  else if(me.st==='dead'&&!ARE){e.y=0;if(e.st!=='free')eSet(e,'free');untel(e);turn=2}
  else if(e.sc){[tx,tz,ac,turn]=vtAI(e,dt,d)}
  else if(kI(e)==='imp'){
   if(e.st==='free'){e.cd-=dt;turn=9;const w=d>4.2?1:d<2.7?-.55:0,s=d<6?e.sd:0,sp=D.sp*(d>4.2?1:.55),l=hypot(w,s*.8)||1;tx=(sin(g)*w+cos(g)*s*.8)/l*sp;tz=(cos(g)*w-sin(g)*s*.8)/l*sp;if(Math.random()<dt*.5)e.sd*=-1;if(e.cd<0&&d<4.6&&busy()<2){eSet(e,'wind',18);SFX.tick&&tone(880,420,.12,.16,'sawtooth');tel(e,{k:2,d:.50,l:4.2,w:.62,c:[1,.18,.08]})}}
   else if(e.st==='wind'){if(e.t<.34)turn=14;if(e.t>.50){eSet(e,'atk',60);SFX.swing(.7);e.ax=sin(e.yaw);e.az=cos(e.yaw);untel(e)}}
   else if(e.st==='atk'){const v=e.t<.22?15.5:3;e.vx=e.ax*v;e.vz=e.az*v;ac=0;if(!e.done&&e.t<.27&&d<1.25){const r=hitMe(D.dg,e.x,e.z);if(r){e.done=1;if(r===2){eSet(e,'stun',22);e.hd=1.7;e.vx=-sin(g)*7;e.vz=-cos(g)*7;continue}}}if(e.t>.32)eSet(e,'rec',14)}
   else if(e.st==='rec'&&e.t>.55){e.cd=rnd(1.8,.7);eSet(e,'free')}}
  else if(kI(e)==='mage'){
   if(e.st==='free'){e.cd-=dt;turn=6;const w=d<4.8?-1:d>7.5?1:0,s=e.sd*.6,l=hypot(w,s)||1;tx=(sin(g)*w+cos(g)*s)/l*D.sp;tz=(cos(g)*w-sin(g)*s)/l*D.sp;if(Math.random()<dt*.4||abs(e.x)>9.2)e.sd*=-1;if(e.cd<0){eSet(e,'wind',12);tone(220,660,.7,.16,'triangle')}}
   else if(e.st==='wind'){turn=8;if(e.t>.80){eSet(e,'atk',40);const s=D.sz;for(const w of D.fan||[0]){const y=e.yaw+w;SHO.push({x:e.x+sin(y)*.9,y:1.55,z:e.z+cos(y)*.9,vx:sin(y)*8.4,vz:cos(y)*8.4,t:0,r:rnd(6),e,dg:D.dg,c:D.fan&&D.c})};SFX.shot(.8);noise(500,1800,.2,.3,.8)}}
   else if(e.st==='atk'&&e.t>.55){e.cd=rnd(2.6,1.5);eSet(e,'free')}}
  else if(D.ai==='sq'){[tx,tz,ac,turn]=sqAI(e,dt,d,g)}
  else if(D.riv||D.wbo||D.lourd){[tx,tz,ac,turn]=ARE?arAI(e,dt,d,g,tg_):D.wbo||D.lourd?wbAI(e,dt,d,g):rivAI(e,dt,d,g)}
  else if(D.or){[tx,tz,ac,turn]=e.st==='free'?orAI(e,dt,d,g):[0,0,9,0]}
  else if(D.boss){[tx,tz,ac,turn]=bossAI(e,dt,d,g)}
  else if(e.k==='oni'){const en=e.hp<D.hp*.5?.78:1;
   if(e.st==='free'){e.cd-=dt;turn=3.4;if(d>2.9){tx=sin(e.yaw)*D.sp;tz=cos(e.yaw)*D.sp}if(e.cd<0){if(d>5.2){e.mv='jump';eSet(e,'wind',10);e.jx=me.x;e.jz=me.z;tel(e,{k:0,d:1.12*en,x:me.x,z:me.z,r:2.6,c:[1,.18,.08],jump:1});SFX.roar(.6)}else if(d<4){e.mv=Math.random()<.5?'sweep':'slam';eSet(e,'wind',9);SFX.charge(1);e.mv==='sweep'?tel(e,{k:3,d:.72*en,r:4.1,a:1.75,c:[1,.18,.08]}):tel(e,{k:0,d:.86*en,f:2.9,r:2.3,c:[1,.18,.08]})}}}
   else if(e.st==='wind'){const L=e.mv==='jump'?.62*en:e.mv==='sweep'?.72*en:.86*en;if(e.t<L*.6)turn=4.5;if(e.mv==='jump'){if(e.t<.15){const t=TLG.find(t=>t.e===e);if(t){t.x=me.x;t.z=me.z;e.jx=me.x;e.jz=me.z}}}if(e.t>L){eSet(e,'atk',60);SFX.swing(1.8);noise(300,900,.25,.5,.6);if(e.mv==='jump'){e.fly=.50*en;e.x0=e.x;e.z0=e.z}}}
   else if(e.st==='atk'){ac=20;if(e.mv==='jump'){const u=min(1,e.t/e.fly);const a=atan2(e.x0-e.jx,e.z0-e.jz);e.yaw=a+PI;e.x=lerp(e.x0,e.jx+sin(a)*1.6,u);e.z=lerp(e.z0,e.jz+cos(a)*1.6,u);e.y=sin(u*PI)*2.6;}
     const hitT=e.mv==='jump'?e.fly:e.mv==='sweep'?.10:.13;if(!e.done&&e.t>=hitT){e.done=1;untel(e);e.y=0;const f=e.mv==='jump'?1.6:2.9,hx=e.mv==='jump'?e.jx:e.x+sin(e.yaw)*f,hz=e.mv==='jump'?e.jz:e.z+cos(e.yaw)*f;let h=0;if(e.mv==='sweep')h=d<4.1&&abs(angd(e.yaw,g))<1.75;else{h=hypot(me.x-hx,me.z-hz)<(e.mv==='jump'?2.6:2.3);crackFx(hx,hz,[1,.45,.15],1.25);SFX.boom(1);shk=max(shk,.8)}
      if(h&&hitMe(D.dg*(e.mv==='jump'?1.1:1),e.x,e.z)===2){e.poi+=6;eSet(e,'stun',14);e.hd=1.9;e.y=0;continue}}if(e.t>hitT+.22)eSet(e,'rec',8)}
   else if(e.st==='rec'&&e.t>.75*en){e.cd=rnd(1.1,.4)*en;eSet(e,'free')}}
  if(turn)e.yaw+=clamp(angd(e.yaw,g),-turn*dt,turn*dt);
  if(ac){const k=1-Math.exp(-ac*dt);e.vx+=(tx-e.vx)*k;e.vz+=(tz-e.vz)*k}
  if(!(e.mv==='jump'&&e.st==='atk')){e.x+=e.vx*dt;e.z+=e.vz*dt}
  if(alive(e)){for(const o of E)if(o!==e&&alive(o)&&o.t>0){const ax=e.x-o.x,az=e.z-o.z,l=hypot(ax,az)||.01,m=(D.r+o.T_.r)*1.05;if(l<m){const f=(m-l)*.5*(D.big?.15:1);e.x+=ax/l*f;e.z+=az/l*f}}for(const o of OBS){const ax=e.x-o[0],az=e.z-o[1],l=hypot(ax,az)||.01,m=o[2]+D.r;if(l<m){e.x=o[0]+ax/l*m;e.z=o[1]+az/l*m;const q=slide(ax/l,az/l,e.vx,e.vz,e.x,e.z,dt);e.x+=q[0];e.z+=q[1]}}}
  e.x=clamp(e.x,BN.x0+.1,BN.x1-.1);e.z=clamp(e.z,BN.z0+.05,BN.z1-.1);
  const v=hypot(e.vx,e.vz),p0=e.ph;e.ph+=v*dt/(D.cyc*D.sz/1.42)*TAU;if(D.big&&e.st==='free'&&v>1&&floor(p0/PI)!==floor(e.ph/PI)){shk=max(shk,.16);noise(160,60,.14,.5,.7,'lowpass');dust(e.x,e.z,4,.42,1.8)}
  const n=eTar(e),x=Math.exp(-e.k_*e.t);e.q=e.off?n.map((q,i)=>q+e.off[i]*x):n;
  {const C=cos(e.yaw),N=sin(e.yaw),lz=e.vx*N+e.vz*C,s=e.sp,vy=((e.q[0]-(e.o0??e.q[0]))/max(dt,.004)),yr=(e.q[7]-(e.oc??e.q[7]))/max(dt,.004)*.5;e.o0=e.q[0];e.oc=e.q[7];const sg=(p,q,t,K,D)=>{s[q]+=((t-s[p])*K-D*s[q])*dt;s[p]+=s[q]*dt};for(let i=0;i<2;i++){sg('hx','hvx',clamp(-lz*.02+vy*.05,-.4,.4),160,12);sg('ox','ovx',clamp(lz*.045-vy*.10,-.2,.7)+sin(T*2.3+e.id)*.03,110,10);sg('oz','ovz',clamp(yr*.02,-.3,.3),110,10);sg('cx','cvx',clamp(lz*.06-vy*.08,-.35,.8),110,10);sg('cz','cvz',clamp(-yr*.03,-.4,.4),110,10)}}
 }
 E=E.filter(e=>!(e.st==='dead'&&e.t>(e.T_.gp?2.6:e.T_.big?2.1:1.0)));
 for(const t of TLG)t.t+=dt*(t.e.T_?slwE(t.e):1);TLG=TLG.filter(t=>t.t<t.d+.12&&alive(t.e));
 for(const s of SHO){s.t+=dt;const own=s.back;if(!own&&!s.ar){const g=atan2(me.x-s.x,me.z-s.z),a=atan2(s.vx,s.vz),k=clamp(angd(a,g),-1.1*dt,1.1*dt)*(s.c?.12:1),v=s.c?hypot(s.vx,s.vz):8.4;if(s.t<1.1){s.vx=sin(a+k)*v;s.vz=cos(a+k)*v}}s.x+=s.vx*dt;s.z+=s.vz*dt;
  if(ARE&&!own&&s.t<90)for(const o of E)if(o!==s.e&&o.f&&alive(o)&&hypot(s.x-o.x,s.z-o.z)<.72){const r=hitEE(s.e,o,s.dg);if(r){s.t=99;break}}
  if(!own&&s.t<90&&hypot(s.x-me.x,s.z-me.z)<.75){HBY=s.e;const r=hitMe(ARE?s.dg*adv()*.88:s.dg,s.x,s.z,{any:1});if(r===2){const o=alive(s.e)&&E.includes(s.e)?s.e:near(20),g=o?atan2(o.x-s.x,o.z-s.z):me.yaw;s.back=1;s.vx=sin(g)*19;s.vz=cos(g)*19;s.t=0}else if(r===1)s.t=99;else if(me.st==='dash'){}}
  if(own)for(const e of E)if(alive(e)&&e.t>0&&hypot(e.x-s.x,e.z-s.z)<e.T_.r+.6){hitE(e,{dm:e.T_.big?4:4,nor:1});s.t=99;break}
  if(s.t>90||s.t>3.2||s.x>BN.x1+.7||s.x<BN.x0-.7||s.z>BN.z1+1||s.z<BN.z0-1.6){P({x:s.x,y:s.y,z:s.z,d:.25,s0:.4,s1:1.5,k:0,c:own?G1:s.c||ET.mage.c});star(s.x,s.y,s.z,.8,own?G1:s.c||ET.mage.c);drops(s.x,s.y,s.z,6,5);spark(s.x,s.y,s.z,10,own?G1:ET.mage.c,6);s.t=999}}SHO=SHO.filter(s=>s.t<100)}
const IR=hex('#3a3640'),IR3=hex('#6e6a74');
const club=M=>{part(M,CYL,0,0,-.10,.030,.62,.030,hex('#4a2a1c'),7,PI/2);part(M,SPH,0,0,-.42,.055,.055,.055,IR3,2);part(M,CON,0,0,.16,.135,.30,.135,IR,2,-PI/2);part(M,CYL,0,0,.66,.115,.86,.115,IR,2,PI/2);part(M,CYL,0,0,1.10,.135,.10,.135,IR3,2,PI/2);part(M,CYL,0,0,.26,.105,.06,.105,hex('#8a5a2a'),2,PI/2);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=j*PI/3+(i&1)*PI/6,z=.38+i*.21;part(M,CON,sin(a)*.10,cos(a)*.10,z,.034,.10,.034,IR3,2,0,0,-a)}};
const MDL={},CHR={};
function drawE(){for(const e of E){if(e.st==='spawn'&&e.t<0||!e.q)continue;if(e.T_.cust){e.T_.cust(e);continue}const D=e.T_,s=D.sz,b=solve(e.q,e.sp,CHR[D.m],D.K);let M=trs(e.x,e.y,e.z,0,e.yaw,0,s,s,s);if(e.rp){const a=angd(e.yaw,e.dir+PI);M=mul(mul(trs(e.x,e.y+.10*s*e.rp,e.z,0,e.dir+PI,0),trs(0,0,0,-e.rp)),trs(0,0,0,0,-a,0,s,s,s))}
  const wu=e.st==='wind'?min(1,e.t*3)*(.55+.45*sin(e.t*30)):e.st==='stun'?.35+.2*sin(T*14):0,o={B:packB(b.M),flash:e.fl>0?min(D.big?.26:.60,e.fl*7):0,dis:e.dis>0?e.dis:0,dc:D.c,gw:D.gp?gpGw(e):e.k==='w_rf'?[1,.10,.28,.85]:e.fz>0?elGw(e):D.or?[1.3,.85,.12,.9]:D.nm&&!wu?[.62,.10,1,.45+.2*sin(T*4)]:wu?(e.st==='stun'?[.55,.8,.1,wu]:[1,.16,.06,wu]):D.boss&&(e.ph_>1||e.st==='roar')?[1,.26,.05,e.st==='roar'?.9:e.ph_===3?.55+.2*sin(T*7):.34]:elGw(e)||(nuit()?[1,.12,.22,.34]:null)};pdr(MDL[D.m],M,o);
  if(D.riv)drawRiv(e,b,M,o);else if(D.wq&&MDL[D.wq]&&!(e.dis>.6))pdr(MDL[D.wq],mul(mul(M,b.W),trs(0,0,0,0,0,0,.78,.78,.78)),{gw:o.gw,flash:o.flash});if(D.big&&!(e.dis>.6)){const W=mul(M,b.W);FL=o.flash*.6;club(mul(W,trs(0,0,0,0,0,0,1.05,1.05,1.05)));FL=0}
  if(kP(e)==='mage'&&e.st==='wind'){const h=xf(M,...vmix(xf(b.M[JI.HA0],...CHR[D.m].j[JI.HA0]),xf(b.M[JI.HA1],...CHR[D.m].j[JI.HA1]),.5)),u=min(1,e.t/.8);h[1]+=.35;swirl(h,.2+u*.46,D.c,-T*11)}
  if(alive(e)&&e.hp<D.hp&&!D.big&&!D.wbo&&!e.f){const y=e.y+1.98*s;bill(Q2,[e.x,y,e.z],.46,.055,0,D.c,.95,7,max(.001,e.hp/D.hp))}
  if(e.st==='stun'&&!(e.fz>0)){for(let i=0;i<3;i++){const a=T*4+i*2.094;bill(Q1,[e.x+sin(a)*.42*s*.7,1.95*s,e.z+cos(a)*.42*s*.7],.13,.13,a,[.85,1,.3],1,4)}}}
 for(const s of SHO){const c=s.back?G1:s.ar?[1,.16,.34]:s.c||ET.mage.c,o=[s.x,s.y,s.z];if(s.ar){const n=norm([s.vx,0,s.vz]),k=s.big?1.4:1;quad(Q1,vadd(o,n,-1.1*k),n.map(v=>v*1.2*k),norm(cross(cam.z,n)).map(v=>v*(s.big?.40:.16)),c,.9,9);arw(vadd(o,n,-.55*k),n,.72*k,k);quad(Q1,[s.x,.05,s.z],[.35,0,0],[0,0,.35],c,.5,0);continue}swirl(o,.55,c,-T*14-s.r,[s.vx,0,s.vz]);quad(Q1,[s.x,.05,s.z],[.5,0,0],[0,0,.5],c,.5,0)}}
// zones de danger dessinées au sol (moteur : ZN)
const packTel=()=>{ZN.length=0;for(const t of TLG){const e=t.e;let x=e.x,z=e.z,o={t:min(t.t,t.d*.999),d:t.d,red:1,yaw:e.yaw,r2:0};if(t.t>t.d)o.t=t.d+(t.t-t.d);if(t.k===0){if(t.x!=null){x=t.x;z=t.z}else{x+=sin(e.yaw)*t.f;z+=cos(e.yaw)*t.f}ZN.push({x,z,r:t.r,k:0,...o})}else if(t.k===2)ZN.push({x,z,r:t.l,k:2,...o,r2:t.w});else ZN.push({x,z,r:t.r,k:3,...o,r2:t.a})}};
