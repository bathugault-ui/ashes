// Ashes : le Samouraï des Flots. Son éveil grandit avec l'histoire
// 0 : endormi, 1 : après Gashadokuro, 2 : après Yamabuki, 3 : après Kiyohime
const evL=()=>(SV.w1.b.ga?1:0)+(SV.w2.b.mo?1:0)+(SV.w3?.b?.ki||SV.hs.f_kiy?1:0);
// les deux autres héros ne servent plus que d'adversaires : chargés à l'ouverture de l'arène ou de la zone
const RVM=['bl','ka','ch','sw','ar','bo'];let rvP=null;const rvLoad=()=>rvP||(rvP=(async()=>{for(const k of RVM)if(!MDL[k])try{MDL[k]=await loadMdl(k)}catch{rvP=null;return}})());
// on ne lance jamais un combat avant que les adversaires soient prêts
const rvGo=async(b,f)=>{if(RVM.every(k=>MDL[k]))return f();if(b._w)return;b._w=1;const t=b.textContent;b.textContent='Chargement…';for(let i=0;i<4&&!RVM.every(k=>MDL[k]);i++)await rvLoad();b._w=0;b.textContent=t;if(RVM.every(k=>MDL[k]))f();else flashMsg('Connexion coupée, réessaie')};
// lueur de la corde et des vagues du manteau
const hbEm=()=>{if(KL.k!=='bl')return 0;if(EVO)return EVO.p<2?min(1,.15+EVO.t*.9):max(.3,1-EVO.t2*.35);if(FRM)return .50+.18*sin(T*7);return evoN()?.22+.12*sin(T*2.6):0};
const hbC=[.35,.88,1],hbF=[.10,.52,1],hbN=H('#1d2f66'),hbN2=H('#31509a'),hbD=H('#141a33');
// petit éclair fin qui claque le long de l'armure
const arc=(a,b,r,w)=>{const n=5,d=vsub(b,a),L=hypot(...d)*.20,h=k=>{const q=sin(k*127.1)*43758.5;return q-floor(q)-.5};let p=a;for(let i=1;i<=n;i++){const u=i/n,k=i===n?0:L,s=r+i*3.7,q=vadd(vadd(vadd(a,d,u),cam.x,h(s)*2*k),cam.y,h(s+.31)*2*k),v=vsub(q,p),l=hypot(...v)||.001,m=norm(cross(v,cam.z));quad(Q1,vmix(p,q,.5),v.map(x=>x*.60),m.map(x=>x*w*2.6),hbF,.85,4);quad(Q1,vmix(p,q,.5),v.map(x=>x*.55),m.map(x=>x*w),[1.5,1.8,1.9],1,4);p=q}};
const hbFx=(M,s2,dt)=>{const v=FRM==='hv',R=(n,x,y,z)=>xf(M,...xf(s2.M[JI[n]],x*.95,(y+.9525)*.95,(z-(v?.02:0))*.95));
 // doublure sombre : on ne voit jamais à travers le manteau
 for(const[n,y,h]of[['CH',.30,.30],['SP',.08,.30]]){const m=s2.M[JI[n]];part(mul(M,m),CYL,0,(y+.9525)*.95,(v?.0:-.02)*.95,.150,h*.95,.095,hbD,0)}
 // fourreau à la ceinture
 if(KL.wp==='ka'||KL.wp==='lc'){const a=BOD.bl==='hb'&&!v?R('PE',.185,.03,.075):R('PE',.195,.0,v?.075:-.02),b=R('PE',.355,-.34,-.24),d=norm(vsub(b,a)),l=hypot(...vsub(b,a)),Q=trs(a[0],a[1],a[2],-Math.asin(clamp(d[1],-1,1)),atan2(d[0],d[2]),0),k=M?hypot(M[0],M[1],M[2])/1.42:1;part(Q,BOX,0,0,l*.5,.052*k,.088*k,l,hbN,0);part(Q,BOX,0,.030*k,l*.55,.056*k,.022*k,l*.72,hbN2,0);part(Q,BOX,0,0,l*.99,.062*k,.098*k,.085*k,AU,2.05);part(Q,BOX,0,0,.02,.066*k,.104*k,.045*k,AU,2.05);for(let i=0;i<3;i++)part(Q,BOX,0,-.012*k,l*(.62+i*.11),.057*k,.030*k,.045*k,v?[.35,.9,1]:H('#dfeefa'),v?.6:0,.5)}
 if(!v)return;
 // éclairs qui courent sur l'armure, renouvelés plusieurs fois par seconde
 const s=floor(T*11),h=k=>{const q=sin((s+k*7.3)*127.1)*43758.5;return q-floor(q)},w=.016;
 for(const k of[-1,1]){if(h(k+3)>.35)arc(R('CH',k*(.20+.14*h(k)),.66,-.09),R(k<0?'UA0':'UA1',k*.31,.40+.1*h(k+1),.02),s+k,w);if(h(k+9)>.45)arc(R(k<0?'FA0':'FA1',k*.33,.22,.07),R(k<0?'HA0':'HA1',k*.37,-.04,.02),s+k+5,w*.8);if(h(k+15)>.40)arc(R(k<0?'CO0':'CO1',k*.27,-.10,.05),R(k<0?'CO0':'CO1',k*.42,-.42,.05-.12*h(k+2)),s+k+9,w);if(h(k+21)>.62)arc(R(k<0?'SH0':'SH1',k*.20,-.55,.09),R(k<0?'SH0':'SH1',k*.24,-.78,.0),s+k+13,w*.7);
  // flammes d'eau au bout du manteau, sur la corde et derrière les yeux
  for(let i=0;i<4;i++){const p=R(k<0?'CO0':'CO1',k*(.30+.045*i),-.22-.10*i,.10-.10*i),f=.8+.25*sin(T*10+i*2+k);bill(Q1,[p[0],p[1]+.05,p[2]],.12*f,.20*f,0,hbF,.9,18,i*1.7+k)}
  const r=R('CH',k*.32,.70,-.09);bill(Q1,[r[0],r[1]+.03,r[2]],.11,.17+.04*sin(T*9+k),0,hbF,.9,18,k*3);
  const y=R('HD',k*.047,.715,.150);bill(Q1,y,.085,.05,0,[.6,.97,1],1,0);const c=R('HD',k*.14,.80,.03);bill(Q1,[c[0],c[1]+.03,c[2]],.09,.15+.04*sin(T*11+k*2),0,hbF,.85,18,k*5)}
 if(Math.random()<dt*22){const p=R('CO'+(Math.random()<.5?0:1),(Math.random()<.5?-1:1)*rnd(.42,.25),rnd(-.1,-.5),rnd(.1,-.2));P({x:p[0],y:p[1],z:p[2],vx:rnd(1,-1),vy:rnd(2.4,.8),vz:rnd(1,-1),d:rnd(.7,.35),s0:.07,s1:.01,k:4,vel:1,c:hbC})}};
// attaques gagnées avec l'éveil : 2, la foudre saute à chaque dash ; 3, une vague géante à la fin
const evDash=()=>{if(!(EV>0)||evL()<2)return;const x=me.x,z=me.z;GX.in_=1;for(const e of trE(x,z,7.5).sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z)).slice(0,4)){bolt([x,1.4,z],[e.x,1.3,e.z],hbC);star(e.x,1.4,e.z,.8,hbC);trH(e,1.5,.25)}GX.in_=0};
const evEnd=()=>{if(evL()<3||me.st==='dead')return;SFX.boom(1);shk=1;dark();SEAH=new Set;for(let i=0;i<4;i++){const y=me.yaw+i*PI/2;SEA.push({x:me.x+sin(y)*.9,z:me.z+cos(y)*.9,yaw:y,t:-(i%2)*.10,d:1.1,L:8,H:2.6,W:3.8,r:rnd(6),c:G1,hits:SEAH,dm:5,big:1})}};
// --- les tenues d'Ashes : une nouvelle après chaque membre de l'Assemblée, gardée pour toujours
const FB=['hb','h1','h2','h3'],FBN=['Samouraï des Flots','Samouraï des Courants','Samouraï des Abysses','Demi-Oni des Marées'],FBT=['Coups ultra rapides et trois dashs d\'affilée.','L\'écume a gagné ses cheveux, et le masque pend à sa ceinture.','L\'armure est d\'argent, et il porte enfin le masque.','Ses cornes poussent. La mer entière coule dans ses veines.'],
 evoN=()=>min(SV.hs.evo||0,evL()),fbLd={},fbLoad=n=>{const k=FB[n];if(MDL[k])return Promise.resolve(1);return fbLd[k]||(fbLd[k]=loadMdl(k).then(m=>{MDL[k]=m;return 1}).catch(()=>{delete fbLd[k];return 0}))};
// la scène : la corde s'allume, l'eau s'enroule autour de lui, puis éclate
let EVO=null;const evoGo=(n,end)=>{if(evoN()>=n&&BOD.bl===FB[n]){end&&end();return}EVO={n,t:0,p:0,end,y:me.yaw,w:0};fbLoad(n).then(k=>{if(EVO)EVO.ok=k?1:-1});EV=0;EVC=0;fmT=9;SHO=[];TLG=[];SEA=[];hlt=1;hold=0;jend();me.vx=me.vz=0;setSt('free');CIN={k:'evo',b:0};document.body.classList.add('cin');SFX.charge(1);SFX.zip(.6);bz_(20)};
const evoPart=(n,r,v,up)=>{for(let i=0;i<n;i++){const a=rnd(TAU);P({x:me.x+sin(a)*r,y:rnd(2.2,.1),z:me.z+cos(a)*r,vx:sin(a)*v,vz:cos(a)*v,vy:up*rnd(1,.3),dr:v<0?0:2.5,d:rnd(.75,.4),s0:.12,s1:.02,k:4,vel:1,c:i%3?hbC:[1,1,1]})}};
const evoStep=dt=>{const o=EVO;if(!o)return;o.t+=dt;for(const p of PT){p.t+=dt;p.vy+=p.g*dt;const k=Math.exp(-p.dr*dt);p.vx*=k;p.vz*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}PT=PT.filter(p=>p.t<p.d);const T1=1.0,T2=2.15;me.q=KL.id(T);me.off=null;
 if(o.p<2){const u=clamp(o.t/.7);me.yaw=o.y+angd(o.y,PI-.35)*u*u*(3-2*u);if(Math.random()<dt*40)evoPart(1,2.6,-3.6,.6);if((o.r_=(o.r_||0)-dt)<0){o.r_=.26;ring(me.x,.06,me.z,2.6,hbC,.4,.09)}}
 if(o.p===0&&o.t>T1){o.p=1;SFX.super();SFX.boom(.7);bz_(30);SEA=[];for(let i=0;i<6;i++)SEA.push({x:0,z:0,yaw:0,t:0,d:1,L:0,H:3.0,W:1.5,r:rnd(6),c:G1,hits:new Set,a:i*TAU/6})}
 if(o.p===1){o.w+=dt*(5+5*clamp((o.t-T1)/1.1));const k=clamp((o.t-T1)/.65),R=lerp(1.6,1.0,k);for(const s of SEA){const a=s.a+o.w;s.x=me.x+sin(a)*R;s.z=me.z+cos(a)*R;s.yaw=a+PI/2+.55;s.t=.16*k+.34*k*(.6+.4*sin(o.w*2+s.a*3));s.r+=dt*2}if(Math.random()<dt*60)evoPart(2,1.5,1.2,6);
  // on attend que la nouvelle tenue soit prête, bien cachée derrière l'eau
  if(o.t>T2&&(o.ok||o.t>14)){o.p=2;o.t2=0;const ok=o.ok===1,old=BOD.bl;if(!ok)evF=T+90;if(ok){SV.hs.evo=o.n;save();BOD.bl=FB[o.n];GHO.length=0;me.snap=0;if(old!==BOD.bl){rgFree(old);delete fbLd[old]}}SEA=[];for(let i=0;i<6;i++)SEA.push({x:me.x+sin(i*TAU/6)*.8,z:me.z+cos(i*TAU/6)*.8,yaw:i*TAU/6,t:.12,d:1.0,L:6,H:2.7,W:2.3,r:rnd(6),c:G1,hits:new Set});me.yaw=.12;SFX.boom(1);SFX.heavy(1);SFX.kiai(1);shk=1;bz_(60);star(me.x,1.4,me.z,4.4,[1,1,1],.16);star(me.x,1.4,me.z,3.0,hbC,.30);foamRing(me.x,me.z,3.0,18,.8);ring(me.x,.06,me.z,7,hbC,.7,.14);evoPart(46,.5,7,5);
   if(ok){const d=document.createElement('div');d.className='evt';d.innerHTML=`<small>Nouvelle tenue</small><b>${FBN[o.n]}</b><p>${FBT[o.n]}</p>`;document.body.append(d);o.d=d;addEventListener('pointerdown',evoTap)}}}
 if(o.p===2){o.t2+=dt;for(const s of SEA)s.t+=dt;SEA=SEA.filter(s=>s.t<s.d);const A_=KL.A[0].K[2][1],B_=KL.par,u=o.t2;const q=u<.42?A_:A_.map((v,i)=>lerp(v,me.q[i],sst(.42,1.0,u)));me.q=u<.12?B_.map((v,i)=>lerp(v,A_[i],u/.12)):q;if(Math.random()<dt*14)evoPart(1,rnd(1.3,.5),.4,3);if(u>4.4||o.tp&&u>1.1||!o.d&&u>.8)evoEnd()}};
const evoTap=()=>{if(EVO)EVO.tp=1};
const evoEnd=()=>{const o=EVO;if(!o)return;EVO=null;removeEventListener('pointerdown',evoTap);o.d?.classList.add('x');setTimeout(()=>o.d?.remove(),240);SEA=[];if(CIN)CIN.o=1;hlt=0;me.inv=max(me.inv,1.2);inp.atk=inp.dash=inp.par=0;o.end&&o.end()};
// après chaque boss : une phrase, la nouvelle tenue, et l'éveil qui grandit
let evR=0,evF=-1;const evTalk=()=>{const l=evL(),n=SV.hs.evn||0;if(T<evF||l<=n&&l<=evoN()||window.NOSTORY||EVO)return;fbLoad(l);
 say([['ko',l<2?'Ta corde… elle brille ! Quelque chose se réveille en toi.':l<3?'La force de Yamabuki coule vers toi. Regarde ta corde !':'La mer entière te répond, Ashes !'],['h',l<2?'Je le sens. Comme une tempête.':l<3?'Elle est lourde. Et calme.':'Alors qu\'elle vienne.']],()=>evoGo(l,()=>{SV.hs.evn=l;save();fmLoad('bl');const L=[];
  if(n<1)L.push(['ko','Une autre forme dort encore en toi. Combats sans te faire toucher et varie tes coups : quand ta lettre est pleine, tu deviens l\'Oni-Samouraï des Tempêtes.']);
  if(l>1&&n<2)L.push(['ko','Ton Éveil dure plus longtemps, et tes dashs lanceront la foudre sur les démons proches.']);
  if(l>2&&n<3)L.push(['ko','Et quand ton Éveil s\'achèvera, une vague géante éclatera autour de toi.']);
  if(l>n){L.push(['ko','Essaie : ton prochain coup réussi va te réveiller.']);evR=1;EVC=0}
  bfW=T;if(L.length)later(.5,()=>say(L,()=>{bfW=-99}))}))};
// à l'éveil, son visage traverse l'écran
const evCut=()=>{const d=document.createElement('div');d.className='evc';d.innerHTML='<i></i><b>嵐</b>';document.body.append(d);setTimeout(()=>d.remove(),720)};{const i=new Image;setTimeout(()=>{i.src='m_hv.webp'},4000)}
