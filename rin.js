// Rin, la chasseuse de démons. Première rencontre : près du premier pont de la vallée
const RIC=[1.15,.20,.16],RIB_=H('#8f1420'),RIW=H('#e8e2d6'),RIS=H('#5a3626'),RIL=H('#d9e4ee');
MAS.push({k:'ri',w:'',n:'Rin',d:'La chasseuse de démons',kj:'凛',col:RIC,css:'#ff5a4a',lv:4,p:[-8,2],hd:0,t:'',tg:'',td:'',hi:[],lo:['…'],wi:[],tip:'Sa lance va loin : dashe à travers le coup, puis reste collé à elle'});
WHO.ri=['Rin','d_ri','#ff5a4a'];BIN.ri=['Rin','La chasseuse de démons','凛'];
// --- la lance : hampe sombre, lame droite, crin rouge
const riLan=(M,o={})=>{const P_=(g,...a)=>part(M,g,...a),f=o.flash?.6:0;P_(LCY,0,0,.10,.026,1.96,.026,RIS,4,PI/2);for(const z of[-.84,-.10,.44,.98])P_(LCY,0,0,z,.036,.05,.036,AU,2.05,PI/2);P_(LCO,0,0,-.90,.030,.16,.030,AU,2.05,-PI/2);
 P_(LSP,0,0,1.10,.040,.040,.09,RIB_,7);for(let i=0;i<6;i++){const a=i*TAU/6;P_(LCO,sin(a)*.035,cos(a)*.035-.02,1.00,.026,.24,.026,i%2?RIB_:H('#c02a30'),7,-PI/2+.28*cos(a),-.28*sin(a),0)}
 P_(LCO,0,0,1.20,.058,.52,.020,RIL,2.05+f,PI/2);P_(LCO,0,0,1.20,.058,.12,.022,RIL,2.05+f,-PI/2);P_(LCO,0,0,1.22,.018,.44,.028,WH,f||.2,PI/2)};
// pose : main droite, direction de la hampe (a côté, b hauteur), la main gauche suit la hampe
const riP=(o,r,a,b,g=.46,x={})=>{const d=[sin(a)*cos(b),sin(b),cos(a)*cos(b)];return PO({o:o.o,pe:o.pe,ch:o.ch,hd:o.hd,r,w:[a,b,0],l:x.l||[r[0]+d[0]*g,r[1]+d[1]*g,r[2]+d[2]*g],poing:.6,lf:o.lf,rf:o.rf})};
const riI0=riP({o:[-.14,0,-.02],pe:[.04,-.75,0],ch:[.10,-.35,0],hd:[-.02,.95,0],lf:[.16,0,.34,0,.25],rf:[-.20,0,-.32,0,-.55]},[-.34,.98,-.02],.30,.10),
 riI1=riP({o:[-.17,0,-.01],pe:[.05,-.75,0],ch:[.12,-.37,0],hd:[-.02,.95,0],lf:[.16,0,.34,0,.25],rf:[-.20,0,-.32,0,-.55]},[-.34,.95,-.01],.30,.07),
 riId=t=>mixP(riI0,riI1,.5+.5*sin(t*2.6)),
 riE0=riP({o:[-.26,0,-.16],pe:[.06,-1.05,0],ch:[.10,-.55,0],hd:[-.02,1.35,0],lf:[.18,0,.36,0,.3],rf:[-.22,0,-.46,0,-.7]},[-.36,1.02,-.40],.12,.02),
 riE1=riP({o:[-.30,0,.30],pe:[.26,.55,0],ch:[.24,.45,0],hd:[-.30,-.75,0],lf:[.16,0,.66,0,.1],rf:[-.18,.05,-.66,.7,-.3]},[-.06,1.12,.62],.04,.14,-.40),
 riB0=riP({o:[-.24,0,-.04],pe:[.05,-1.0,0],ch:[.10,-.85,0],hd:[0,1.4,0],lf:[.24,0,.28,0,.4],rf:[-.24,0,-.34,0,-.6]},[-.50,1.02,-.12],-1.9,0,.40),
 riB1=riP({o:[-.26,0,.06],pe:[.08,.35,0],ch:[.12,.45,0],hd:[-.05,-.5,0],lf:[.24,0,.30,0,.2],rf:[-.26,0,-.34,0,-.4]},[-.05,1.02,.52],.15,.08,.36),
 riB2=riP({o:[-.24,0,.02],pe:[.06,.95,0],ch:[.12,.85,0],hd:[-.05,-1.1,0],lf:[.24,0,.26,0,.1],rf:[-.26,.03,-.30,.3,-.3]},[.34,1.02,.32],1.75,0,.34),
 riS0=riP({o:[.10,0,0],pe:[-.10,-.3,0],ch:[-.18,-.2,0],hd:[.30,.3,0],lf:[.16,.42,.22,.7,.1],rf:[-.16,.30,-.20,.9,-.2]},[-.24,1.70,-.10],.05,.75,.42),
 riS1=riP({o:[-.44,0,.16],pe:[.36,0,0],ch:[.38,0,0],hd:[-.30,0,0],lf:[.22,0,.46,0,.1],rf:[-.24,.04,-.46,.7,-.3]},[-.14,.92,.44],.02,-.70,.34),
 riL0=riP({o:[-.10,0,-.12],pe:[-.02,-.95,0],ch:[-.08,-.55,0],hd:[-.05,1.25,0],lf:[.18,0,.40,0,.3],rf:[-.22,0,-.36,0,-.6]},[-.34,1.62,-.34],.10,.10,.5,{l:[.40,1.34,.42]}),
 riL1=riP({o:[-.24,0,.24],pe:[.22,.55,0],ch:[.28,.55,0],hd:[-.20,-.7,0],lf:[.18,0,.56,0,.1],rf:[-.18,.06,-.52,.8,-.3]},[-.16,1.22,.66],.0,-.12,.4,{l:[.52,.92,-.10]}),
 riG0=riP({o:[-.06,0,0],pe:[.02,-.25,0],ch:[.04,-.15,0],hd:[-.04,.25,0],lf:[.12,0,.12,0,.2],rf:[-.12,0,-.10,0,-.2]},[-.38,1.06,.18],0,1.45,.3,{l:[.38,.86,.08]});
// course : la lance reste pointée en avant, basse
const riRun=p=>{const q=CLS.bl.run(p,1).slice(),r=riI0;for(let i=12;i<23;i++)q[i]=r[i];q[4]-=.35;q[7]-=.25;q[10]+=.55;q[13]+=.03*sin(p*2);return q};
maDef('ms3',{m:'ri',cl:'bl',wp:'ka',rn:1,f:1,n:'Rin',hp:78,sz:1.40,sp:6.0,r:.44,dg:10,po:18,c:RIC,id:riId,ru:riRun,cyc:2.35,A:CLS.bl.A});XPV.ms3=0;COV.ms3=[0,0];
const riPose=e=>{const t=e.t,L=e.L||.5;if(e.st==='free')return null;if(e.st==='es')return t<L?mixP(riId(T),riE0,min(1,t/.18)):seq([[0,riE0],[.05,riE1,'in'],[.34,riE1]],t-L);
 if(e.st==='ba'||e.st==='bb'){const a=e.st==='ba'?riB0:riB2,z=e.st==='ba'?riB2:riB0;return t<L?mixP(riId(T),a,min(1,t/.2)):seq([[0,a],[.05,riB1,'lin'],[.11,z,'lin'],[.4,z]],t-L)}
 if(e.st==='sa')return t<L?mixP(riId(T),kfKn,min(1,t/.2)*.5):t<L+e.F?riS0:seq([[0,riS0],[.05,riS1,'in'],[.5,riS1]],t-L-e.F);
 if(e.st==='la')return t<L?mixP(riId(T),riL0,min(1,t/.2)):seq([[0,riL0],[.06,riL1,'in'],[.5,riL1]],t-L);if(e.st==='nu')return mixP(riG0,riId(T),0);if(e.st==='dg')return riE0;if(e.st==='roar_'||e.st==='gr')return riG0;if(e.st==='rec')return mixP(riE1,riId(T),sst(.1,.6,t));return null};
const riPt=(x,z,n)=>{for(let i=0;i<n;i++)P({x:x+rnd(.7,-.7),y:rnd(2,.1),z:z+rnd(.7,-.7),vx:rnd(2.4,-2.4),vy:rnd(3,.4),vz:rnd(2.4,-2.4),g:-2,dr:1.4,d:rnd(.8,.35),s0:.13,s1:.05,k:20,c:i%3?[.95,.16,.14]:[1,.42,.25]})};
// --- sa façon de combattre : elle tient la distance, et punit l'eau
const RIN_={sp:null};
const riAI=(e,dt,d,g,b)=>{const D=e.T_,r=e.hp/D.hp,p2=r<.68;const S=sin(e.yaw),C=cos(e.yaw);if(e.st==='th')return[0,0,20,0];if(me.st==='dead'||MA.st!=='duel'){if(e.st!=='free'){untel(e);eSet(e,'free',12)}e.cd=1.2;return[0,0,9,4]}
 if(r<.34&&!RI.fin){riFin(0);return[0,0,20,0]}
 const hit=(l,w,k=1)=>{const fx=me.x-e.x,fz=me.z-e.z,f=fx*S+fz*C,s=abs(fx*C-fz*S);if(f>-.3&&f<l&&s<w){const h=hitMe(D.dg*k,e.x,e.z);if(h===2){e.poi+=8;untel(e);eSet(e,'stun',18);e.hd=1.7;e.vo=0;riPt(e.x,e.z,8);return 2}return h}return 0};
 if(e.st==='es'){if(e.t<e.L*.7)e.yaw+=clamp(angd(e.yaw,g),-11*dt,11*dt);if(e.t>e.L){const u=(e.t-e.L)/.16;if(!e.done){e.done=1;untel(e);e.sh=0;SFX.dash(.8);SFX.swing(1.1);bru('zip',.7,1.1);dust(e.x,e.z,8,.5,4,e.yaw+PI)}if(u<1){const v=26;if(!e.sh&&u>.1){const h=hit(2.9,.62);if(h){e.sh=1;if(h===2)return[0,0,20,0]}}return[S*v,C*v,0,0]}if(e.t>e.L+.22&&e.vo-->0){const n=e.vo;e.L=.30;eSet(e,'es',22);e.L=.30;e.vo=n;tel(e,{k:2,d:.30,l:6.6,w:.66,c:[1,.18,.08]});return[0,0,24,8]}if(e.t>e.L+.44){e.cd=.35;eSet(e,'rec',12);e.rc=.55}return[0,0,26,0]}return[-S*1.2,-C*1.2,14,0]}
 if(e.st==='ba'||e.st==='bb'){if(e.t<e.L*.6)e.yaw+=clamp(angd(e.yaw,g),-8*dt,8*dt);if(!e.done&&e.t>e.L+.05){e.done=1;untel(e);SFX.swing(1.35);foamRing(e.x+S,e.z+C,1.8,9,.4);if(d<3.7&&abs(angd(e.yaw,g))<1.75){const h=hitMe(D.dg,e.x,e.z);if(h===2){e.poi+=8;eSet(e,'stun',18);e.hd=1.6;return[0,0,20,0]}}if(e.vo-->0){const n=e.st==='ba'?'bb':'ba';later(.20,()=>{if(alive(e)&&MA.st==='duel'&&(e.st==='ba'||e.st==='bb'))riBa(e,n,.36,0)})}}if(e.t>e.L+.42){e.cd=.3;eSet(e,'rec',12);e.rc=.45}return[0,0,16,0]}
 if(e.st==='sa'){if(e.t<e.L*.8){e.jx=me.x;e.jz=me.z;const t=TLG.find(t=>t.e===e);if(t){t.x=e.jx;t.z=e.jz}e.yaw=g}if(e.t>e.L){if(!e.x1){e.x1=[e.x,e.z];SFX.jump(1,2);riPt(e.x,e.z,8)}const u=min(1,(e.t-e.L)/e.F),a=atan2(e.x1[0]-e.jx,e.x1[1]-e.jz);e.x=lerp(e.x1[0],e.jx+sin(a)*1.0,u);e.z=lerp(e.x1[1],e.jz+cos(a)*1.0,u);e.y=sin(u*PI)*4.2;if(u>=1&&!e.done){e.done=1;e.y=0;untel(e);SFX.boom(.8);bru('hit',.8,.8);shk=max(shk,.7);crackFx(e.jx,e.jz,RIC,1.1);dust(e.jx,e.jz,12,.7,5);if(hypot(me.x-e.jx,me.z-e.jz)<2.4&&hitMe(D.dg*1.2,e.x,e.z)===2){e.poi+=10;eSet(e,'stun',16);e.hd=1.9;return[0,0,20,0]}if(p2)wRing(e,b)}}if(e.t>e.L+e.F+.45){e.x1=null;e.cd=.4;eSet(e,'rec',10);e.rc=.7}return[0,0,20,0]}
 // la lance lancée : elle est désarmée le temps qu'elle revienne
 if(e.st==='la'){if(e.t<e.L*.8)e.yaw+=clamp(angd(e.yaw,g),-9*dt,9*dt);if(!e.done&&e.t>e.L){e.done=1;untel(e);SFX.dash(1);SFX.shot(1);RIN_.sp={x:e.x+S*1.4,z:e.z+C*1.4,a:e.yaw,t:0,h:0,b:0};}if(e.done&&!RIN_.sp){eSet(e,'rec',14);e.rc=.2;e.cd=.5}if(e.done&&e.t>e.L+.5&&RIN_.sp)return[-S*2.6,-C*2.6,9,4];return[0,0,16,0]}
 if(e.st==='dg'){if(e.t>.30){e.und=0;eSet(e,'free',16);e.cd=min(e.cd,.25)}return[e.dx_*13*(1-e.t*2),e.dz_*13*(1-e.t*2),40,0]}
 if(e.st==='rec'){if(e.t>(e.rc||.5))eSet(e,'free',14);return[0,0,12,2]}
 if(e.st==='roar_')return[0,0,16,4];
 if(e.st!=='free')return[0,0,10,0];
 // esquive : un pas de côté quand tu attaques de trop près
 e.dgc=(e.dgc??1.4)-dt;if(d<2.7&&me.st==='atk'&&me.t<.12&&e.dgc<0&&Math.random()<.5){e.dgc=p2?2.2:3.2;const s=Math.random()<.5?1:-1,a=g+PI+s*.9;e.dx_=sin(a);e.dz_=cos(a);eSet(e,'dg',26);e.und=1;SFX.dash(.7);riPt(e.x,e.z,5);return[0,0,30,0]}
 e.cd-=dt;const w0=d>5.6?1:d<2.3?-.45:.10,sw=(e.sd||1)*(.75+.25*sin(T*.7)),v=D.sp*(p2?1.05:.9);if((e.sdT=(e.sdT||0)-dt)<0){e.sdT=rnd(2.2,.9);e.sd=Math.random()<.5?1:-1}
 if(e.cd<0){const M=p2?['es','ba','sa','la','es','ba']:['es','ba','es','sa'],m=d>6.5?(p2?'la':'es'):d<2.2?'ba':M[(e.sm=(e.sm??-1)+1)%M.length];e.cd=rnd(1.5,.8)*(p2?.7:1);
  if(m==='es'){e.L=.52;e.vo=p2?2:Math.random()<.4?1:0;const n=e.vo;eSet(e,'es',16);e.L=.52;e.vo=n;tel(e,{k:2,d:.52,l:6.8,w:.66,c:[1,.18,.08]});SFX.zip(.7);if(Math.random()<.5)bru('rin',.7)}
  else if(m==='ba')riBa(e,Math.random()<.5?'ba':'bb',.50,p2?1:0);
  else if(m==='sa'){e.x1=null;eSet(e,'sa',14);e.L=.36;e.F=.46;e.jx=me.x;e.jz=me.z;tel(e,{k:0,d:.82,x:me.x,z:me.z,r:2.4,c:[1,.18,.08],jump:1});bru('rin',.9)}
  else{eSet(e,'la',14);e.L=.62;tel(e,{k:2,d:.62,l:13,w:.60,c:[1,.18,.08]});SFX.charge(.7)}return[0,0,14,0]}
 return[(S*w0+C*sw*.55)*v,(C*w0-S*sw*.55)*v,8,9]};
const riBa=(e,k,L,n)=>{eSet(e,k,18);e.L=L;e.vo=n;tel(e,{k:3,d:L+.04,r:3.8,a:1.7,c:[1,.18,.08]});SFX.zip(.5)};
const riSp=dt=>{const s=RIN_.sp,e=MA.e;if(!s)return;s.t+=dt;if(!MA.on||!e||RI.fin){RIN_.sp=null;return}const v=s.b?17:24;if(s.b){const a=atan2(e.x-s.x,e.z-s.z);s.a=a+PI;s.x+=sin(a)*v*dt;s.z+=cos(a)*v*dt;if(hypot(e.x-s.x,e.z-s.z)<.9){RIN_.sp=null;SFX.shu(.8)}}else{s.x+=sin(s.a)*v*dt;s.z+=cos(s.a)*v*dt;if(s.t>.62){s.b=1;s.h=0;SFX.zip(.5)}}if(s.h<1&&hypot(me.x-s.x,me.z-s.z)<.95){const h=hitMe(ET.ms3.dg*(s.b?.7:1),s.x-sin(s.a),s.z-cos(s.a),{any:1});if(h){s.h=1;if(h===2){s.b=1;s.h=1;e.poi+=6}}}};
// --- le déroulé
const riOn=()=>MA.on&&MA.i===3,riP0=()=>MAS[3].p,riRdy=()=>!!MDL.ri&&!!CHR.ri;
const riLd=()=>{if(!MDL.ri&&!wLd.ri&&CHR.ri){wLd.ri=1;loadMdl('ri').then(m=>{MDL.ri=m}).catch(()=>{wLd.ri=0})}};
const riGo=()=>{RI.on=1;RI.fin=0;RI.st='';RIN_.sp=null;const w=me.sf>.3||wF(W.eau,me.x,me.z)>0;later(.05,()=>{SFX.dash(1);bru('zip',1);const s=RI.lz={x:me.x+sin(me.yaw)*2.0,z:me.z+cos(me.yaw)*2.0,t:0};me.vx*=.2;me.vz*=.2;later(.18,()=>{SFX.boom(.6);SFX.hit(1);shk=.7;foamRing(s.x,s.z,1.8,12,.5);drops(s.x,.4,s.z,14,8);bz_(30)});later(.9,()=>say([['ri',w?'Un humain ne marche pas sur l\'eau.':'Je t\'ai vu, tout à l\'heure. Un humain ne marche pas sur l\'eau.'],['h','Moi si. Range ta lance.'],['ri','Trois villages m\'ont parlé de toi. Un samouraï sorti de nulle part, qui ne sait même pas d\'où il vient.'],['h','Et alors ?'],['ri','Alors je chasse les démons. Et tu sens la mer.']],()=>{$('bk').className='on';phase='go';later(.35,()=>{phase='fight';$('bk').className='';RI.lz=null;maGo(3)})}))})};
// la fin est toujours la même : elle a le dessus, et elle te laisse partir
const riFin=lost=>{const e=MA.e;if(!e||RI.fin)return;RI.fin=1;RI.t=0;MA.st='rfin';RIN_.sp=null;SHO=[];RNGS=[];TLG=[];untel(e);e.und=0;e.dis=0;e.y=0;me.inv=99;if(lost)me.hp=1;hpUI();hold=0;jend();slow=.9;shk=1;SFX.heavy(1);dark();document.body.classList.add('cin');
 const a=atan2(me.x-e.x,me.z-e.z);later(.12,()=>{riPt(e.x,e.z,18);SFX.dash(1);bru('swingh',1);e.x=me.x+sin(a)*1.95;e.z=me.z+cos(a)*1.95;const o=MA.o,x=e.x-o[0],z=e.z-o[1],l=hypot(x,z);if(l>8.6){e.x=o[0]+x/l*8.6;e.z=o[1]+z/l*8.6;me.x=e.x-sin(a)*1.95;me.z=e.z-cos(a)*1.95}e.yaw=a+PI;e.vx=e.vz=0;eSet(e,'th',16);me.vx=me.vz=0;me.yaw=a;me.poz=proKn;setSt('sit',14);SFX.hit(1);bru('ouch',1);star(me.x,.8,me.z,1.8,[1,1,1],.2);dust(me.x,me.z,14,.7,4);bz_(60)});
 later(1.5,()=>say([...(lost?[['ri','C\'est tout ? On m\'avait dit que tu étais fort.']]:[['ri','Cette garde… Plus personne ne la connaît. Où l\'as-tu apprise ?'],['h','Je ne sais pas. Mes mains s\'en souviennent, pas moi.']]),['ri','Regarde-moi.'],['ri','…'],['ri','Tes yeux. Je les ai déjà vus.'],['h','Où ? Dis-moi où !'],['ri','La nuit où les démons sont sortis de la mer, mon village a brûlé. Je suis leur trace depuis ce jour-là.'],['h','Et elle mène où, ta trace ?'],['ri','Ici. À toi.'],['ri','Va-t\'en, avant que je comprenne pourquoi.']],()=>{const e=MA.e;SFX.jump(1,2);SFX.dash(1);riPt(e.x,e.z,34);dust(e.x,e.z,12,.8,4);RI.lv={x:e.x,z:e.z,yaw:e.yaw,t:0,sp:e.sp};e.rm=1;E=E.filter(o=>!o.rm);later(1.5,()=>{RI.lv=null;document.body.classList.remove('cin');maEnd();RI.on=0;RI.fin=0;SV.hs.ri1=1;me.inv=2;me.poz=null;setSt('free',6);save();later(.6,()=>say([['ko','Une chasseuse de démons ! Elle avait sa lance sur ta gorge…'],['h','Et elle ne l\'a pas fait.'],['ko','Pourquoi ?'],['h','Je crois qu\'elle a eu peur. Pas de moi. De ce qu\'elle a reconnu.']],()=>{wXp(220);SV.co+=120;pgUI();save();wObj();banner('La chasseuse','Vous vous reverrez');if(MDL.ri&&!E.some(o=>o.T_.m==='ri'))later(2,()=>rgFree('ri'))}))})}))};
const riT=riP({o:[-.10,0,.06],pe:[.05,.25,0],ch:[.08,.15,0],hd:[.18,-.35,0],lf:[.14,0,.30,0,.1],rf:[-.16,0,-.24,0,-.4]},[-.20,1.16,.30],.10,-.34,.40);
// rien à faire tant que Kawabe n'est pas libre ; ensuite Koma en parle, puis elle attend près du pont
const riStep=dt=>{if(RIN_.sp)riSp(dt);if(RI.lz)RI.lz.t+=dt;if(RI.lv){const o=RI.lv;o.t+=dt}if(SV.hs.ri1||RGi||!SV.wd.v||W.cave||RI.on){return}const p=riP0(),d=hypot(me.x-p[0],me.z-p[1]);if(d<60)riLd();
 if(hlt||DL||phase!=='fight'||me.st==='dead'||MA.on||E.some(e=>alive(e)&&wDm(e)<13)||W.fb?.e||EVO||OBJ||CIN)return;
 if(!SV.hs.rir&&d>20&&(RI.w=(RI.w||0)+dt)>10&&SV.hs.lib){SV.hs.rir=1;save();say([['ko','Une femme te cherche. Cheveux rouges, une lance plus grande qu\'elle.'],['h','Qu\'est-ce qu\'elle me veut ?'],['ko','Elle n\'a pas dit. Elle attend au bord de la rivière, près du premier pont. Et elle ne sourit pas.']],()=>{mGoT='';wObj();flashMsg('Rin est sur ta carte')});return}
 if(d<15&&riRdy()){if(me.mt)mtOff(0);riGo()}};
if(RGN[0].A)RGN[0].A.WDO.push({x:-8,z:2,n:'',r:0,ic:'ms',mp:['Une femme à la lance',()=>['Elle attend au bord de la rivière']],if:()=>RGi===0&&!!SV.hs.rir&&!SV.hs.ri1});
// --- dessin
const riDraw=()=>{const s=RIN_.sp;if(s){const M=trs(s.x,1.15,s.z,0,s.a,0,1.4,1.4,1.4);riLan(M);quad(Q1,[s.x,.05,s.z],[.35,0,0],[0,0,.35],RIC,.8,0);if(Math.random()<.8)riPt(s.x,s.z,1)}
 const l=RI.lz;if(l){const u=min(1,l.t/.14);riLan(trs(l.x-(1-u)*7,.9+(1-u)*5,l.z-(1-u)*5,.95,.95,0,1.4,1.4,1.4))}
 const o=RI.lv;if(o&&MDL.ri&&o.t<1.1){const D=ET.ms3,k=D.sz,b=solve(riS0,o.sp||(o.sp=SP0()),CHR.ri),M=trs(o.x-sin(o.yaw)*o.t*9,o.t*9-o.t*o.t*3,o.z-cos(o.yaw)*o.t*9,0,o.yaw,0,k,k,k);pdr(MDL.ri,M,{B:packB(b.M),dis:sst(.5,1.05,o.t)});riLan(mul(M,b.W))}
 if(!riOn())return;const c=RIC,[x,z]=MA.o,R=MA.r;quad(Q1,[x,.05,z],[R+.35,0,0],[0,0,R+.35],c,.9,2,.022);quad(Q1,[x,.045,z],[R+.9,0,0],[0,0,R+.9],c,.3,2,.07)};
// plan serré quand elle a le dessus
const riCam=(tgt,dt)=>{const e=MA.e,o=RI.fin&&me.st==='sit'?1:0;RI.ck=lerp(RI.ck||0,o,min(1,dt*(o?2.6:4)));const k=RI.ck;if(k<.01||!WLD)return;if(o&&e){RI.ca=atan2(me.x-e.x,me.z-e.z);RI.cx=[(me.x+e.x)/2,(me.z+e.z)/2]}if(!RI.cx)return;const p=CH>CW*1.05,s=cos(RI.ca)>0?1:-1,a=RI.ca+PI/2*s,q=[RI.cx[0]+sin(a)*(p?4.6:4.0)+sin(RI.ca)*.8,p?2.1:1.7,RI.cx[1]+cos(a)*(p?4.6:4.0)*.9+1.4],t=[RI.cx[0],p?1.0:1.05,RI.cx[1]];if(q[2]<RI.cx[1]+1.5)q[2]=RI.cx[1]+(p?4.4:3.8);for(let i=0;i<3;i++){eye[i]=lerp(eye[i],q[i],k);tgt[i]=lerp(tgt[i],t[i],k)}};
