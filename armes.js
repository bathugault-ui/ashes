// Armes à débloquer : chacune change la façon de jouer du héros
const mrP=q=>{const o=Float32Array.from(q),W=(a,b)=>{o[a]=-q[b];o[a+1]=q[b+1];o[a+2]=PI-q[b+2]};o[1]=-q[1];for(const i of[4,5,7,8,10,11])o[i]=-q[i];for(const[a,b]of[[12,19],[19,12]]){o[a]=-q[b];o[a+1]=q[b+1];o[a+2]=q[b+2]}W(15,33);W(33,15);for(const[a,b]of[[23,28],[28,23]]){o[a]=-q[b];o[a+1]=q[b+1];o[a+2]=q[b+2];o[a+3]=q[b+3];o[a+4]=-q[b+4]}return o},
 mrK=K=>K.map(([t,q,e])=>[t,mrP(q),e]),wpI=(q,o)=>{const a=Float32Array.from(q),b=PO(o);for(let i=12;i<23;i++)a[i]=b[i];for(let i=33;i<36;i++)a[i]=b[i];return a},
 wpRun=f=>(ph,v)=>wpI(runP(ph,v),f(-cos(ph*2)*.028*v,cos(ph)*v)),mir=v=>[-v[0],v[1],v[2]];
// --- deux armes courtes (hachettes, lames jumelles) : garde, course, dash, parade
const duK=(s,lo)=>({dual:1,
 id:T=>{const b=sin(T*2.4),r=[-.40,1.06+b*.012-lo,.30];return PO({o:[-.05-lo+b*.008,sin(T*1.2)*.012,.01],pe:[.06,-.22,0],ch:[.12+b*.02,-.08,.02],hd:[-.06+b*.012,.03,0],r,w:[-.25,.62+b*.03,H_],l:mir(r),w2:[.45,.50-b*.03,H_],lf:[.17,0,.24,0,.12],rf:[-.19,0,-.20,0,-.65]})},
 run:wpRun((b,c)=>({r:[-.48,.94+b,-.20+c*.05],w:[-2.75,-.10,H_],l:[.48,.94+b,-.20-c*.05]})),
 dash:()=>wpI(dashP(0),{r:[-.46,.84,-.26],w:[-2.85,.05,H_],l:[.46,.84,-.26]}),
 par:wpI(parP,{r:[-.12,1.26,.42],w:[.95,.75,H_],l:[.12,1.26,.46]}),parH:wpI(parH,{r:[-.20,1.34,.34],w:[.70,.95,H_],l:[.20,1.34,.38]})});
const LG={lf:[.17,0,.34,0,.08],rf:[-.18,.01,-.28,.3,-.5]},
 dA0=PO({o:[-.09,-.02,-.02],pe:[.06,-.50,0],ch:[.02,-.70,.04],hd:[.02,.05,0],r:[-.50,1.46,-.02],w:[-1.7,1.15,.5],l:[.38,1.05,.30],w2:[.5,.5,H_],...LG}),
 dA1=PO({o:[-.13,0,.12],pe:[.14,.05,0],ch:[.16,.10,0],hd:[.02,0,0],r:[-.04,1.16,.60],w:[.0,.12,.5],l:[.42,1.0,.10],w2:[.9,.35,H_],...LG}),
 dA2=PO({o:[-.15,.03,.15],pe:[.14,.42,0],ch:[.16,.66,-.04],hd:[.02,-.08,0],r:[.30,.86,.40],w:[1.55,-.45,.4],l:[.40,1.08,-.18],w2:[1.7,.5,H_],...LG}),
 dB0=PO({o:[-.20,-.02,-.02],pe:[.18,-.45,0],ch:[.20,-.62,.02],hd:[-.08,.05,0],r:[-.52,.76,.02],w:[-1.9,-.55,-.5],l:[.38,1.08,.28],w2:[.5,.6,H_],...LG}),
 dB1=PO({o:[-.10,0,.12],pe:[.08,.05,0],ch:[.04,.10,0],hd:[-.02,0,0],r:[-.04,1.14,.60],w:[.0,.05,-.5],l:[.42,1.0,.08],w2:[.9,.35,H_],...LG}),
 dB2=PO({o:[-.02,.03,.14],pe:[-.02,.40,0],ch:[-.10,.60,0],hd:[-.04,-.08,0],r:[.26,1.52,.34],w:[1.4,.95,-.5],l:[.40,1.02,-.18],w2:[1.7,.4,H_],...LG}),
 dX0=PO({o:[-.10,0,-.04],pe:[.02,0,0],ch:[-.12,0,0],hd:[.04,0,0],r:[-.60,1.24,-.02],w:[-1.75,.15,0],l:[.60,1.24,-.02],...LG}),
 dX1=PO({o:[-.16,0,.14],pe:[.16,0,0],ch:[.18,0,0],hd:[.0,0,0],r:[-.10,1.12,.58],w:[-.05,.0,0],l:[.10,1.18,.56],...LG}),
 dX2=PO({o:[-.18,0,.18],pe:[.20,0,0],ch:[.26,0,0],hd:[-.04,0,0],r:[.20,1.02,.40],w:[1.35,-.12,0],l:[-.20,1.12,.44],...LG}),
 dS=PO({o:[-.16,0,.02],pe:[.10,0,0],ch:[.10,0,0],hd:[.02,0,0],r:[-.58,1.12,.12],w:[-1.35,.04,0],l:[.58,1.12,.12],lf:[.17,0,.22,0,.3],rf:[-.18,0,-.20,.35,-.4]});
const duA=(k,D,X,S,R)=>{const q=[[0,dA0],[.045*k,dA0,'out'],[.085*k,dA1,'in'],[.122*k,dA2,'lin'],[.30*k,dA2]],p=[[0,dB0],[.045*k,dB0,'out'],[.085*k,dB1,'in'],[.122*k,dB2,'lin'],[.30*k,dB2]],a=(K,hd,dm)=>({d:.30*k,hit:[.055*k,.12*k],can:.145*k,mv:[.02,.11*k,8],R,arc:1.6,dm,hs:.026,f:.20,hd,K});
 return{A1:a(q,0,D),A2:a(mrK(q),1,D),B1:a(p,0,D),B2:a(mrK(p),1,D),X:{d:.42*k,hit:[.08*k,.15*k],can:.22*k,mv:[.02,.13*k,9],R:R+.15,arc:1.4,dm:X,hs:.045,f:.24,hd:2,K:[[0,dX0],[.07*k,dX0,'out'],[.112*k,dX1,'in'],[.15*k,dX2,'lin'],[.42*k,dX2]]},
  S:{d:.60,hit:[.09,.27],can:.38,mv:[.03,.24,9],R:R+.35,arc:9,dm:S,hs:.05,f:.30,hd:2,spin:[.06,.30],dt:.0034,K:[[0,dX0],[.06,dS,'out'],[.32,dS],[.60,dX2]]}}};
// --- marteau : trois coups énormes
const mH1=[[0,g1],[.18,g1,'out'],[.32,g1],[.40,g1m,'in'],[.46,g1e,'lin'],[.62,g1f,'out'],[1.05,g1f]],mH2=[[0,g2],[.18,g2,'out'],[.32,g2],[.40,g2m,'in'],[.46,g2e,'lin'],[.62,g2f,'out'],[1.05,g2f]],mH3=[[0,g3a],[.18,g3a,'out'],[.46,g4b,'out'],[.56,g4b],[.63,g3c,'in'],[.90,g3c],[1.25,g3d]];
// --- lance
const laF={lf:[.17,0,.50,0,.05],rf:[-.18,.01,-.44,.4,-.7]},lN=(z,o)=>PO({two:1,w:[.02,.02,H_],...o}),
 lT0=lN(0,{o:[-.12,0,-.10],pe:[.06,-.62,0],ch:[.04,-.78,0],hd:[.02,.05,0],r:[-.34,1.10,-.02],lf:[.16,0,.24,0,.08],rf:[-.20,0,-.26,0,-.9]}),
 lT1=lN(0,{o:[-.24,0,.26],pe:[.22,.18,0],ch:[.16,.38,0],hd:[-.02,-.05,0],r:[-.02,1.16,.70],...laF}),
 lU0=lN(0,{o:[-.26,0,-.06],pe:[.22,-.50,0],ch:[.18,-.62,0],hd:[-.12,.05,0],r:[-.34,.80,.02],w:[.05,.12,H_],lf:[.17,0,.26,0,.08],rf:[-.20,0,-.28,0,-.9]}),
 lU1=lN(0,{o:[-.12,0,.24],pe:[.06,.20,0],ch:[-.06,.40,0],hd:[.0,-.05,0],r:[-.02,1.28,.64],w:[.02,.16,H_],...laF}),
 lS=o=>PO({o:[-.16,0,.02],pe:[.10,-.15,0],ch:[.08,-.25,0],hd:[.02,0,0],two:1,r:[-.20,1.10,.44],w:[-.75,.0,0],lf:[.17,0,.24,0,.3],rf:[-.18,0,-.22,.35,-.4],...o}),lS0=lS({pe:[.08,-.55,0],ch:[.05,-.70,0],r:[-.34,1.10,.16],w:[-1.7,.05,0]}),lS1=lS({r:[-.10,1.08,.48],w:[-.3,-.02,0]});
const laT=(a,b)=>({d:.42,hit:[.10,.18],can:.24,mv:[.05,.15,7],R:4.0,arc:.30,dm:.95,hs:.04,f:.20,K:[[0,a],[.08,a,'out'],[.125,b,'in'],[.19,b],[.42,b]]});
// --- arbalète et éventails de l'archère
const abO=(q,o={})=>({r:[.10,1.26+(o.y||0)-(o.k||0)*.02,.50-(o.k||0)*.10],w:[-.02,.75+(o.p||0)+(o.k||0)*.16,H_],l:[-.14,1.24+(o.y||0),.66-(o.k||0)*.10],poing:.75}),
 abP=(k=0)=>PO({o:[-.06,0,-.01],pe:[.04,-.40,0],ch:[.03,-.30,0],hd:[.02,.08,.03],lf:[.13,0,.28,0,.15],rf:[-.16,0,-.24,0,-.8],...abO(0,{k})}),
 abC=(q,p=0)=>wpI(q,abO(0,{y:q[0]*.8,p}));
const evW=(r,w,l,w2)=>({r,w,l,w2,poing:1}),evB={hd:[.02,.05,0],lf:[.13,0,.34,0,.12],rf:[-.16,0,-.28,.1,-.7]},
 eT0=PO({o:[-.09,.02,-.03],pe:[.05,.42,0],ch:[-.02,.62,0],...evB,...evW([.54,1.36,-.10],[2.1,.45,0],[-.36,1.10,.30],[-.5,.9,PI])}),
 eT1=PO({o:[-.11,-.02,.12],pe:[.12,-.22,0],ch:[.14,-.46,0],...evB,...evW([-.02,1.26,.68],[-.5,.05,0],[-.42,1.04,-.08],[-1.6,.6,PI])});
const evK=[[0,eT0],[.07,eT0,'out'],[.10,eT0],[.15,eT1,'fast'],[.40,eT1]];
let FNS=[];const fnOut=h=>FNS.some(f=>f.h===h);
const fnGo=(h,yaw)=>{const sd=h?-1:1,L=min(7.4,max(3,me.tg?hypot(me.tg.x-me.x,me.tg.z-me.z)+1.5:7.4));FNS.push({h,sd,t:0,x0:me.x+sin(yaw)*.6,z0:me.z+cos(yaw)*.6,x:me.x,z:me.z,y:1.25,yaw,L,bk:0,hits:new Set,n:0,v:15});SFX.swing(1.1);noise(1400,3000,.16,.3,1.4);petals(me.x+sin(yaw)*.8,1.3,me.z+cos(yaw)*.8,4,5,yaw)};
const wpHitAt=(x,z,r,hits,o,f)=>{for(const e of[...E,...DUM]){const dum=!e.T_;if(hits.has(e)||(dum?e.dead:!alive(e)||e.t<.3&&e.st==='spawn'))continue;if(hypot(e.x-x,e.z-z)<r+(dum?.35:e.T_.r)){hits.add(e);dum?hitD(e,o):hitE(e,o);if(f)f(e)}}};
const ABM=14;
const WPD={
 ha:{c:'ch',n:'Crocs enchaînés',d:'Deux hachettes ultra rapides. Chaque coup recharge ta Chaîne plus vite.',r:2,rb:[.36,.84],sm:.62,ew:.45,sW:'t',...duK(1,0)},
 ma:{c:'ch',n:'Brise-montagne',d:'Marteau géant, lent et dévastateur. Pendant tes coups, tu encaisses deux fois moins.',r:3,rb:[.72,1.34],sm:1.35,arm:1,ew:1.5},
 ab:{c:'ar',n:'Arbalète des mille pétales',d:'Tir automatique en courant. 14 carreaux, le dernier est énorme. Le dash recharge tout.',r:2,bow:1},
 ev:{c:'ar',n:'Éventails de lune',d:'Tu les lances et ils reviennent. Le retour frappe plus fort : place-toi pour qu\'ils retraversent les démons.',r:3,bow:1,dual:1},
 lc:{c:'bl',n:'Lames jumelles',d:'Six coups éclairs. Frapper dans le dos fait deux fois plus mal : traverse, puis tranche.',r:2,rb:[.18,.92],sm:.60,ew:.6,...duK(1,.04)},
 la:{c:'bl',n:'Lance de foudre',d:'Très longue portée, elle embroche tout en ligne. Toucher avec la pointe fait +60 % de dégâts.',r:3,rb:[1.02,1.68],sm:.78,g2:2.3,kd:1.35,nr:7}};
const WKL={};
{const h=duA(1.08,.76,1.30,1.65,2.35),l=duA(.88,.38,.66,.95,2.1);WPD.ha.A=[h.A1,h.A2,h.X,h.S];WPD.lc.A=[l.A1,l.A2,l.B1,l.B2,l.X,l.S];
 WPD.ma.A=[{d:1.05,hit:[.35,.46],can:.68,mv:[.16,.42,5],R:3.1,arc:1.9,dm:2.9,hv:2.1,hs:.10,f:.36,K:mH1},{d:1.05,hit:[.35,.46],can:.68,mv:[.16,.42,5],R:3.1,arc:1.9,dm:3.1,hv:2.1,hs:.10,f:.36,K:mH2},{d:1.25,hit:[.57,.66],can:.90,mv:[.10,.56,6.4],R:3.2,arc:1.1,dm:6,slam:1,ts:.632,f2:2.2,rr:3.3,ck:1.5,f:.36,K:mH3}];
 WPD.la.A=[laT(lT0,lT1),laT(lU0,lU1),{d:.78,hit:[.12,.32],can:.50,mv:[.04,.24,6],R:3.6,arc:9,dm:1.4,hs:.05,f:.32,spin:[.08,.35],dt:.0034,K:[[0,lS0],[.09,lS0,'out'],[.15,lS()],[.35,lS1],[.78,lS1]]}];
 Object.assign(WPD.la,{id:T=>{const b=sin(T*2.4);return wpI(bI(T),{two:1,r:[-.26,1.00+b*.01,.20],w:[.22,.16+b*.02,H_]})},run:wpRun((b,c)=>({r:[-.44,.98+b,.02+c*.05],w:[-.12,-.02+b,H_],l:[.40,1.02+b,-.05-c*.20],poing:.8})),dash:()=>wpI(dashP(0),{r:[-.42,.92,-.05],w:[-.05,.0,H_],l:[.40,.86,-.2],poing:.8}),par:wpI(parP,{two:1,r:[.02,1.22,.42],w:[1.35,.35,0]}),parH:wpI(parH,{two:1,r:[.02,1.26,.32],w:[1.2,.6,0]})});
 WPD.ab.A=[{d:.22,rel:.02,hit:[.02,.03],can:.12,dm:.44,K:[[0,abP()],[.02,abP()],[.05,abP(1),'fast'],[.13,abP(),'io'],[.22,abP()]]}];
 Object.assign(WPD.ab,{bp:(M,u)=>xf(M,0,.05+.683*(.1+.75*u),.06+.73*(.1+.75*u)),ok:()=>!(me.rl>0),
  id:T=>{const b=sin(T*2.2);return wpI(aI(T),{r:[.26,1.06+b*.01,.36],w:[-.25,.62+b*.02,H_],l:[-.14,1.08+b*.01,.46],poing:.7})},run:wpRun((b,c)=>({r:[.24,1.08+b,.34],w:[-.35,.66,H_],l:[-.20,1.10+b,.42],poing:.7})),dash:()=>wpI(aDash(),{r:[.30,1.0,.26],w:[-.2,.5,H_],l:[-.16,.98,.34],poing:.7}),
  par:wpI(aPar,{r:[.14,1.22,.46],w:[-.9,1.3,H_],l:[-.20,1.28,.44],poing:.7}),parH:wpI(aParH,{r:[.14,1.28,.38],w:[-.9,1.5,H_],l:[-.22,1.32,.36],poing:.7}),hurt:abC(aHurt),dead:aDead,
  pP:t=>abC(CLS.ar.pP(t)),uP:t=>abC(CLS.ar.uP(t),1.15*sst(.05,.3,t)),
  onD(){if(me.mg<ABM){me.mg=ABM;me.rl=0;SFX.parry(.35);tone(900,1500,.06,.25,'square')}},
  sA(dt){const a=KL.A[0];me.aim=bowAim();me.yaw+=clamp(angd(me.yaw,me.aim),-30*dt,30*dt);
   if(!me.whoosh&&me.t>=a.rel){me.whoosh=1;me.mg--;const b=me.mg<=0,g=me.aim+rnd(.05,-.05);fire(g,b?1.9:a.dm,b,31);if(!b&&has('ar1')&&me.mg%3===0)fire(g+.12,a.dm*.7,0,31);const x=me.x+sin(g)*1.0,z=me.z+cos(g)*1.0;P({x,y:1.5,z,d:.10,s0:.14,s1:b?.6:.30,k:6,e:4,c:G1,vr:-10,hold:1});petals(x,1.5,z,b?8:1,b?7:4,g);noise(b?800:2100,b?2600:4600,b?.2:.06,.30,1.3);tone(b?240:520,b?90:230,.06,.30,'triangle');if(b){me.rl=1.05;shk=max(shk,.35);SFX.swing(1.3)}}
   if(me.t>a.d||me.t>a.can&&!(inp.atk>0))setSt('free',16);const v=SPD()*.95;return[inp.x*v,inp.z*v,16]}});
 WPD.ev.A=[{d:.40,rel:.115,hit:[.11,.12],can:.24,dm:.80,K:evK},{d:.40,rel:.115,hit:[.11,.12],can:.24,dm:.80,K:mrK(evK)}];
 const eF=(q,o={})=>wpI(q,{...evW([.46,1.08+q[0]*.7,.22],[.75,.75,0],[-.46,1.08+q[0]*.7,.22]),...o});
 Object.assign(WPD.ev,{lb:['Lancer','Recul','Pluie'],bp:(M,u)=>{const a=(u-.5)*2.7;return xf(M,0,sin(a)*.62,cos(a)*.62)},ok:()=>FNS.length<2,pre:i=>fnOut(i&1)?1-(i&1):i&1,
  id:T=>{const b=sin(T*2.2),r=[.44,1.04+b*.012,.26];return wpI(aI(T),evW(r,[1.15,.55+b*.05,0],[-.42,1.00-b*.012,.26],[-1.25,.40-b*.05,PI]))},run:wpRun((b,c)=>evW([.50,.98+b,-.16+c*.05],[2.3,.15,0],[-.50,.98+b,-.16-c*.05])),dash:()=>wpI(aDash(),evW([.52,.90,-.24],[2.5,.1,0],[-.52,.90,-.24])),
  par:wpI(aPar,evW([.12,1.24,.44],[-.35,1.25,0],[-.12,1.24,.44])),parH:wpI(aParH,evW([.18,1.30,.36],[-.2,1.45,0],[-.18,1.30,.36])),hurt:eF(aHurt),dead:aDead,
  pP:t=>eF(CLS.ar.pP(t)),uP:t=>eF(CLS.ar.uP(t),evW([.30,1.62,.30],[.4,1.4,0],[-.30,1.62,.30])),
  sA(dt){const a=KL.A[me.i];if(me.t<a.rel){me.aim=bowAim();me.yaw+=clamp(angd(me.yaw,me.aim),-28*dt,28*dt)}if(!me.whoosh&&me.t>=a.rel){me.whoosh=1;fnGo(me.i,me.aim);if(has('ar1'))fire(me.aim,.45,0)}
   if(me.t>a.d||me.t>a.can&&!(inp.atk>0)){me.nx=1-me.i;me.lt=T;setSt('free',14)}const v=SPD()*.92;return[inp.x*v,inp.z*v,16]}});
 for(const k in WPD){const w=WPD[k];w.id_=k;WKL[k]={...CLS[w.c],...w,n:CLS[w.c].n,d:CLS[w.c].d,wn:w.n,wd:w.d,wid:k,wp:k,lb:w.lb||CLS[w.c].lb}}}
// --- chargement et choix
let PW=null;const wpQ={},wpLoad=id=>wpQ[id]??=loadMdl(id).then(m=>{MDL[id]=m}).catch(()=>{delete wpQ[id]});
const wpK=k=>{const id=TRY&&TRY.w!==undefined?TRY.w:PW!==null?PW:SV.wq[k],w=WKL[id];if(!w||w.k!==k||phase==='x')return CLS[k];if(MDL[id])return w;wpLoad(id).then(()=>{if(KL.k===k&&(phase==='menu'||phase==='train'||phase==='go'))setCls(k)});return CLS[k]};
const wpReset=()=>{FNS=[];me.mg=ABM;me.rl=0};
// --- règles propres à chaque arme
const wpM=(e,a)=>{const w=KL.wid;if(a.nor||me.st!=='atk')return 1;
 if(w==='ha'){me.pcd-=.35;return 1}if(w==='n2'){if(e.T_.big||e.T_.riv||e.T_.wbo)e.poi+=1.6;return 1}if(w==='n3'){maHit();return 1}
 if(w==='ma'){if(e.T_.big||e.T_.riv)e.poi+=2.5;return 1}
 if(w==='lc'){if(abs(angd(e.yaw,atan2(e.x-me.x,e.z-me.z)))<1.15){star(e.x,1.6,e.z,1.3,[1,1,1],.18);cutMark(e,1.1);if(!(me.dos>T)){me.dos=T+.9;flashMsg('Dans le dos !')}return 2}return 1}
 if(w==='la'){if(!a.spin&&hypot(e.x-me.x,e.z-me.z)-e.T_.r>2.1){star(e.x,1.5,e.z,1.2,G1,.2);bolt([me.x+sin(me.yaw)*1.4,1.3,me.z+cos(me.yaw)*1.4],[e.x,1.4,e.z],G1);return 1.6}return 1}
 return 1};
const stepW=dt=>{if(me.rl>0&&(me.rl-=dt)<=0){me.mg=ABM;SFX.zip(.5);tone(700,1200,.07,.25,'square')}
 for(const f of FNS){f.t+=dt;const S=sin(f.yaw),C=cos(f.yaw),ev=EV>0?1.35:1;
  if(!f.bk){const u=min(1,f.t/.40),q=1-(1-u)**2.2,s=sin(u*PI)*1.2*f.sd;f.x=clamp(f.x0+S*f.L*q+C*s,BN.x0-.3,BN.x1+.3);f.z=clamp(f.z0+C*f.L*q-S*s,BN.z0-.6,BN.z1+.5);
   if(u>=1&&f.t>.47){f.bk=1;f.hits=new Set;if(has('ar4')&&(me.fc=(me.fc||0)+1)%3===0){SFX.boom(.5);foamRing(f.x,f.z,1.8,12,.45);petals(f.x,1.2,f.z,14,9);wpHitAt(f.x,f.z,2.2,new Set,{dm:1.2,hv:.8,q:1,nor:1})}}}
  else{f.v=min(30,f.v+34*dt);const dx=me.x-f.x,dz=me.z-f.z,l=hypot(dx,dz)||.01;if(l<.75){f.end=1;me.vib=1;SFX.parry(.18);P({x:me.x,y:1.4,z:me.z,d:.14,s0:.2,s1:.7,k:6,e:4,c:G1,hold:1});continue}f.x+=dx/l*min(l,f.v*dt);f.z+=dz/l*min(l,f.v*dt)}
  wpHitAt(f.x,f.z,.72*ev,f.hits,{dm:(f.bk?1.35:.80)*(has('ar2')?1.15:1),hv:f.bk?.3:.45,q:1,at:[f.x,f.z]},e=>petals(f.x,1.4,f.z,5,6));if((f.n-=dt)<0){f.n=.03;P({x:f.x,y:f.y,z:f.z,d:.22,s0:.55*ev,s1:.25,k:6,e:1,c:G1,r:T*30,hold:1});if(Math.random()<.4)petals(f.x,f.y,f.z,1,2)}}
 FNS=FNS.filter(f=>!f.end&&f.t<3)};
const drawW=()=>{for(const f of FNS){const k=(EV>0?1.35:1)*S0,M=mul(trs(f.x,f.y,f.z,0,f.t*26*f.sd,0,k,k,k),mul(trs(0,0,0,0,0,PI/2),trs(0,0,-.30)));pdr(MDL.ev,M,{gw:[...G1,f.bk?.8:.4]});quad(Q1,[f.x,f.y,f.z],[1.0*k/S0,0,0],[0,0,1.0*k/S0],f.bk?[1,.85,.4]:G1,.85,13,.10);quad(Q1,[f.x,.05,f.z],[.6,0,0],[0,0,.6],G1,.5,0)}
 if(KL.wid==='ab'&&phase!=='menu'&&phase!=='x'&&me.st!=='dead'){const n=ABM,r=1.32,g=me.rl>0?1-me.rl/1.05:0;for(let i=0;i<n;i++){const a=PI+(i-(n-1)/2)*.17,on=me.rl>0?i/n<g:i<me.mg,x=me.x+sin(a)*r,z=me.z-cos(a)*r*-1*-1;quad(Q1,[me.x+sin(a)*r,.055,me.z-cos(a)*r],[sin(a)*.12,0,-cos(a)*.12],[cos(a)*.055,0,sin(a)*.055],on?me.rl>0?[1,.85,.4]:i===0?[1,.85,.3]:G1:[.10,.08,.14],on?1:.55,15)}}};
// étincelles et éclairs sur l'arme
const wpFx=(A,B)=>{if(phase==='menu'&&Math.random()<.7)return;const w=KL.wid;if(w==='ma'&&me.st==='atk'&&me.t<(KL.A[me.i].hit[0])){const p=xf(A,0,0,1.05),k=min(1,me.t/.3);bill(Q1,p,.7*k,.7*k,0,G1,.6*k,0)}if(w==='la'&&me.st==='atk'&&me.i<2){const h=KL.A[me.i].hit,u=(me.t-h[0])/.20;if(u>0&&u<1){const S=sin(me.yaw),C=cos(me.yaw),k=1-u,p=[me.x+S*(2.2+u*1.2),1.45,me.z+C*(2.2+u*1.2)],q=norm(cross(cam.z,[S,0,C]));quad(Q1,p,[S*2.3,0,C*2.3],q.map(v=>v*.50*k),G1,.95*k,9);quad(Q1,p,[S*2.0,0,C*2.0],q.map(v=>v*.20*k),[1,1,1],k,9)}}if(w==='la'&&Math.random()<.10){const a=xf(A,0,0,1.15),b=xf(A,0,0,1.65);jag(a,[b[0]+rnd(.12,-.12),b[1]+rnd(.12,-.12),b[2]],T*60|0,.018,[.7,.9,1])}};
// --- déblocages
const wpNeed=id=>({ha:()=>[SV.km.ch,120,'Bats 120 démons avec Kaen'],ab:()=>[SV.km.ar,120,'Bats 120 démons avec l\'Archère'],lc:()=>[SV.km.bl,120,'Bats 120 démons'],
 ma:()=>[0,0,'Exploit : avec Kaen, purifie la salle de l\'oni géant en moins de 40 secondes'],ev:()=>[0,0,'Exploit : avec l\'Archère, termine la salle 3, 4 ou 5 sans être touchée'],la:()=>[0,0,'Exploit : réussis 8 frappes parfaites dans la même partie'],n1:()=>[0,0,'Gagne le duel contre Ume, dans la vallée'],n2:()=>[0,0,'Gagne le duel contre Iwao, dans la montagne'],n3:()=>[0,0,'Gagne le duel contre Suzu, dans le marais']})[id]();
const wpWin=id=>{if(SV.wo.includes(id))return;SV.wo.push(id);SV.nw['w'+id]=1;save();later(1.6,()=>{banner('Nouvelle arme',WPD[id].n);SFX.super()})};
const wpCheck=rm=>{if(phase==='train'||ARE||TRY)return;const k=KL.k;if(SV.km[k]>=120)wpWin({ch:'ha',ar:'ab',bl:'lc'}[k]);if(rm&&!ZON){if(k==='ch'&&ri===4&&RUN.rt<40)wpWin('ma');if(k==='ar'&&ri>1&&RUN.rd===0)wpWin('ev')}if(k==='bl'&&RUN.pf>=8)wpWin('la')};
// --- onglet Arme de l'écran Équipement
const WP0={ch:['Épée enchaînée','Grands coups larges et vagues. L\'arme de départ de Kaen.'],ar:['Arc de lune','Deux flèches, puis un tir puissant. L\'arme de départ de l\'Archère.'],bl:['Katana de l\'eau','Quatre coups rapides et une attaque tournante. L\'arme de départ d\'Ashes.']};
const wpL=()=>({ch:['','ha','ma'],ar:['','ab','ev'],bl:['','lc','la','n1','n2','n3']})[KL.k],wpIc=(k,id)=>{if(/^n\d/.test(id||''))return`<i class="oi ow o2" style="background-position:${(+id[1]-1)*50}% 0"></i>`;const n=['ch','ha','ma','ar','ab','ev','bl','lc','la'].indexOf(id||k);return`<i class="oi ow" style="background-position:${n%3*50}% ${floor(n/3)*50}%"></i>`};
const wpnUI=keep=>{const k=KL.k,L=wpL();if(PW===null||!L.includes(PW))PW=SV.wq[k]||'';gSel=null;PRV=null;if((KL.wid||'')!==PW)setCls(k);const id=PW,w=WPD[id],own=!id||SV.wo.includes(id),on=(SV.wq[k]||'')===id,r=w?w.r:0;if(SV.nw['w'+id]){delete SV.nw['w'+id];save()}
 $('g_n').textContent=(1+L.filter(i=>i&&SV.wo.includes(i)).length)+' / '+L.length;$('g_e').textContent=SV.co;tabUI();
 $('g_h').style.setProperty('--s',RAC[r]);$('g_h').innerHTML=`<small>${id?RAR[r]:'Départ'}</small><h3>${esc(w?w.n:WP0[k][0])}</h3>${own?'':'<span>Aperçu sur ton héros</span>'}`;
 const q=own?null:wpNeed(id);$('g_d').innerHTML=`<p class="ef">${esc(w?w.d:WP0[k][1])}</p>`+(own?`<div class="gb"><button id="g_eq" class="${on?'':'go'}" ${on?'disabled':''}>${on?'Équipée':'Équiper'}</button><button id="g_ty">Essayer</button></div>`:`<div class="how">${sv('cadenas')}<span>${esc(q[2])}${q[1]?` (${q[0]} / ${q[1]})`:''}</span></div>${q[1]?brN(clamp(q[0]/q[1],0,1),RAC[r]):''}<div class="gb"><button id="g_ty" class="go">Essayer</button></div>`);
 $('g_g').innerHTML=L.map(i=>{const o=!i||SV.wo.includes(i),d=WPD[i],c=d?d.r:0;return`<button data-w="${i}" class="${o?'':'no'}${i===id?' sel':''}" style="--s:${RAC[c]}">${wpIc(k,i)}<span>${esc(d?d.n:WP0[k][0])}</span>${(SV.wq[k]||'')===i?'<b class="eq">Équipée</b>':''}${o?'':sv('cadenas')}${SV.nw['w'+i]?'<u></u>':''}</button>`}).join('');
 for(const b of $('g_g').children)b.onclick=()=>{PW=b.dataset.w;SFX.zip(.4);ring(me.x,.06,me.z,2.2,G1,.4,.08);wpnUI(1)};
 $('g_ty').onclick=()=>{const w_=PW;PW=null;tryGo({w:w_},'sg')};if(own&&!on)$('g_eq').onclick=()=>{SV.wq[k]=id;save();SFX.super();bz_(15);eqFx({r});wpnUI(1)}};
const wpOff=()=>{if(PW!==null){PW=null;setCls(KL.k)}};
