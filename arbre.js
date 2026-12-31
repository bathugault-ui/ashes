// Arbre de compétences : un par héros. Chaque branche se débloque de haut en bas, les points gagnés comptent pour les trois héros
const TRE={
ch:[['Vague',[
 ['cv1','三','Houle','Le dernier coup de ton enchaînement lance trois vagues en éventail.',1],
 ['cv2','渦','Ressac','Ton dernier coup aspire d\'abord les démons proches devant ta lame.',2],
 ['cv3','炎','Braises','Ton dernier coup laisse le sol en feu pendant 3 secondes.',2],
 ['cv4','波','Vague géante','Toutes les 12 secondes, ton dernier coup lance une vague immense qui traverse tout.',3],
 ['cv5','津','Raz-de-marée','La vague géante revient toutes les 6 secondes, et deux vagues de plus partent sur les côtés.',5]]],
 ['Chaîne',[
 ['cc1','鉤','Crochets','Un démon touché par la chaîne prend deux fois plus de dégâts pendant 4 secondes.',1],
 ['cc2','喰','Chaîne avide','Chaque démon tué recharge ta chaîne de 2 secondes.',2],
 ['cc3','砕','Fracas','Ta chaîne finit par une explosion autour de toi.',2],
 ['cc4','輪','Chaînes tournantes','Après la chaîne, deux crochets tournent autour de toi pendant 4 secondes.',3],
 ['cc5','鎖','Moulin de fer','Quatre crochets tournent au lieu de deux, et pendant 8 secondes.',5]]],
 ['Roc',[
 ['cr1','命','Garde vive','Une parade réussie te rend 8 de vie.',1],
 ['cr2','棘','Contrecoup','Quand un démon te touche, une onde de choc le repousse et le blesse.',2],
 ['cr3','盾','Bouclier de cendre','Un bouclier bloque un coup entier. Il revient toutes les 20 secondes.',2],
 ['cr4','巨','Colosse','Une parade ou une esquive parfaite te fait grandir 6 secondes : coups plus larges, plus forts, et rien ne t\'arrête.',3],
 ['cr5','山','Titan','Quand tu es géant, chacun de tes coups fait trembler le sol autour de toi.',5]]]],
bl:[['Foudre',[
 ['be1','雷','Sillage','Tes dashs laissent une traînée électrique qui frappe les démons.',1],
 ['be2','印','Marque','Un démon traversé en dash est marqué : ton prochain coup lui fait le double de dégâts.',2],
 ['be3','速','Élan','Chaque démon tué te rend un dash.',2],
 ['be4','影','Reflet','Chaque dash laisse un double de toi qui frappe tout autour de lui.',3],
 ['be5','嵐','Orage','Ton double frappe plus large, et la foudre saute sur trois démons autour de lui.',5]]],
 ['Lames',[
 ['bb1','刃','Dixième lame','Tous les 10 coups, une lame d\'eau part droit devant toi.',1],
 ['bb2','斬','Exécution','Un sbire presque mort tombe d\'un coup. Les gros démons affaiblis prennent plus de dégâts.',2],
 ['bb3','連','Coups en chaîne','Quand tu tues un démon, ses voisins sont coupés aussi.',2],
 ['bb4','千','Mille coupes','Tous les 25 coups d\'affilée, tu tranches tous les démons autour de toi.',3],
 ['bb5','万','Dix mille coupes','Mille coupes part tous les 12 coups d\'affilée.',5]]],
 ['Souffle',[
 ['bs1','命','Souffle vital','Une parade ou une esquive parfaite te rend 6 de vie.',1],
 ['bs2','返','Contretemps','Une parade ou une esquive parfaite recharge ta Traversée.',2],
 ['bs3','風','Pas léger','Après un réflexe parfait, tu cours et tu frappes plus vite pendant 4 secondes.',2],
 ['bs4','止','Temps suspendu','Une parade ou une esquive parfaite fige tous les démons autour de toi.',3],
 ['bs5','永','Éternité','Le temps reste figé deux fois plus longtemps, et les démons figés prennent 60 % de dégâts en plus.',5]]],
 ['Flots',[
 ['bl1','月','Croissant d\'eau','Ton attaque tournante envoie une vague devant toi.',1],
 ['bl2','走','Dash tranchant','Tes dashs coupent les démons traversés.',1],
 ['bl3','四','Quatrième dash','Un dash de plus à la suite.',2],
 ['bl4','流','Traversée sans fin','Si la Traversée tue un démon, elle se recharge aussitôt.',2],
 ['bl5','光','Contre éclair','Une parade réussie frappe tous les démons proches.',3]]]],
ar:[['Flèches',[
 ['af1','貫','Perce-armure','Tes flèches simples traversent le premier démon.',1],
 ['af2','花','Trois pétales','La troisième flèche plantée dans un même démon explose en fleur.',2],
 ['af3','鷹','Œil du faucon','Tes flèches font 40 % de dégâts en plus de loin.',2],
 ['af4','月','Flèche de lune','Tous les 8 tirs, une flèche géante traverse tout.',3],
 ['af5','満','Pleine lune','La flèche de lune part tous les 4 tirs.',5]]],
 ['Vent',[
 ['aw1','罠','Piège de pétales','Ton Recul laisse un piège qui retient les démons.',1],
 ['aw2','双','Double recul','Tu peux faire deux Reculs d\'affilée.',2],
 ['aw3','風','Bourrasque','Ton dash repousse les démons proches.',2],
 ['aw4','嵐','Tempête','Après un Recul, des flèches partent toutes seules pendant 3 secondes.',3],
 ['aw5','颶','Ouragan','La Tempête dure 7 secondes, et ses flèches partent par deux.',5]]],
 ['Esprit',[
 ['as1','命','Fleur de vie','Une parade ou une esquive parfaite te rend 6 de vie.',1],
 ['as2','狐','Renard esprit','Un petit renard te suit et mord les démons proches.',2],
 ['as3','牙','Morsure','Les morsures du renard sonnent les sbires.',2],
 ['as4','群','Meute','Trois renards te suivent au lieu d\'un.',3],
 ['as5','焔','Esprits de feu','Les morsures des renards explosent et laissent le sol en feu.',5]]]]};
const TRI={};for(const k in TRE)TRE[k].forEach((b,x)=>b[1].forEach((n,y)=>TRI[n[0]]={k,x,y,j:n[1],n:n[2],d:n[3],c:(b[0]==='Flots'?[1,1,2,2,3]:[1,2,3,5,7])[y],l:(b[0]==='Flots'?[2,4,6,8,10]:[1,3,7,12,16])[y],b:b[0]}));
for(const k in TRE)SV.tr[k]=(Array.isArray(SV.tr[k])?SV.tr[k]:[]).filter(i=>TRI[i]&&TRI[i].k===k);
const tr=id=>!ARE&&SV.tr[KL.k].includes(id),trAll=()=>trLv(lvl())+(SV.w1.pt||0)+(SV.w2.pt||0)+(SV.w3?.pt||0),trUse=k=>SV.tr[k].reduce((s,i)=>s+TRI[i].c,0),trPts=k=>max(0,trAll()-trUse(k)),
 trOk=id=>{const n=TRI[id];return lvl()>=n.l&&(n.y===0||SV.tr[n.k].includes(TRE[n.k][n.x][1][n.y-1][0]))},trBuy=k=>Object.keys(TRI).some(i=>TRI[i].k===k&&!SV.tr[k].includes(i)&&trOk(i)&&TRI[i].c<=trPts(k));
// --- état pendant le jeu
const TRS_={z:[],dbl:[],fox:[],spin:0,sT:{},wv:0,sh:0,gT:0,auto:0,aN:0,sN:0,hN:0,cN:0,vf:0,col:0,r2:0,in_:0,pt:'',px:0,pz:0,tt:0};
const trReset=()=>Object.assign(TRS_,{z:[],dbl:[],fox:[],spin:0,wv:0,sh:tr('cr3')?1:0,gT:0,auto:0,aN:0,sN:0,hN:0,cN:0,vf:0,col:0,r2:0,in_:0,pt:''});
const trE=(x,z,r)=>E.filter(e=>alive(e)&&e.t>.3&&hypot(e.x-x,e.z-z)<r+e.T_.r),trH=(e,dm,hv=.4)=>alive(e)&&hitE(e,{dm,hv,q:1,nor:1}),small=e=>!e.T_.big&&!e.T_.riv&&!e.T_.wbo&&!e.T_.lourd,trStun=(e,s)=>{if(alive(e)&&small(e)){untel(e);eSet(e,'stun',18);e.hd=s}},trHeal=n=>{if(me.st==='dead')return;me.hp=min(mxH(),me.hp+n);hpUI();P({x:me.x,y:1.6,z:me.z,vy:1.4,d:.6,s0:.3,s1:.5,k:6,e:8,c:[.5,1,.45],hold:1})};
const trWave=(yaw,o)=>{const S=sin(yaw),C=cos(yaw);SEA.push({x:me.x+S*1.2,z:me.z+C*1.2,yaw,t:0,d:.6,L:4.6,H:1.4,W:1.4,r:rnd(6),c:G1,hits:new Set,dm:.9,q:1,...o})};
// dégâts en plus
const trM=(e,a)=>{let m=(WLD?lvD(e):1)*gxM(e,a)*giM(e,a);if(!ARE)m*=sbM();if(TRS_.col>0)m*=1.5;if(e.mk>0){if(KL.k==='ch')m*=2;else if(!a.nor){m*=2;e.mk=0;cutMark(e,1.4);star(e.x,1.5,e.z,1.3,[1,.95,.3],.22)}}if(tr('af3')&&a.at&&hypot(e.x-me.x,e.z-me.z)>6)m*=1.4;if(tr('bb2')&&!small(e)&&e.hp<e.T_.hp*.25)m*=1.35;if(e.stp>0&&tr('bs5'))m*=1.6;return m};
// après un coup porté
const trHit=(e,a)=>{gxHit(e,a);if(a.nor||TRS_.in_)return;
 if(tr('cc1')&&me.st==='pow')e.mk=4;
 if(tr('af2')&&a.at&&alive(e)){e.pt=(e.pt||0)+1;if(e.pt>=3){e.pt=0;const x=e.x,z=e.z;petals(x,1.4,z,22,9);foamRing(x,z,1.9,14,.5);star(x,1.4,z,1.8,G1,.25);SFX.boom(.5);TRS_.in_=1;for(const o of trE(x,z,2.2))trH(o,1.8,.7);TRS_.in_=0}}
 if(tr('bb1')&&(++TRS_.hN)%10===0){trWave(me.yaw,{L:8,d:.55,H:1.7,W:1.3,dm:2});SFX.swing(1.2)}
 if(tr('bb2')&&small(e)&&alive(e)&&e.hp<e.T_.hp*.3){cutMark(e,1.5);killE(e,atan2(e.x-me.x,e.z-me.z),0,1.1)}
 if(tr('cr5')&&TRS_.col>0&&!a.q&&!(TRS_.ti>T)){TRS_.ti=T+.3;crackFx(me.x+sin(me.yaw)*1.4,me.z+cos(me.yaw)*1.4,G1,1);SFX.boom(.6);shk=max(shk,.4);TRS_.in_=1;for(const o of trE(me.x,me.z,3.8))if(o!==e){trH(o,1.5,.8);trStun(o,.5)}TRS_.in_=0}
 if(tr('bb4')&&combo-TRS_.cN>=(tr('bb5')?12:25)){TRS_.cN=combo;SFX.super();dark();shk=max(shk,.7);slow=max(slow,.3);foamRing(me.x,me.z,3,20,.8);later(.12,()=>{TRS_.in_=1;for(const o of trE(me.x,me.z,8.5)){cutMark(o,1.6);trH(o,3,.6)}TRS_.in_=0;SFX.crack(1)})}};
const trKill=e=>{gxKill(e);if(tr('cc2')&&me.pcd>0)me.pcd=max(0,me.pcd-2);if(tr('be3')&&KL.dn){me.ds=min(DN(),me.ds+1);me.cd=min(me.cd,.05)}
 if(tr('bb3')&&!TRS_.in_){const x=e.x,z=e.z;later(.06,()=>{TRS_.in_=1;for(const o of trE(x,z,3.2)){cutMark(o,1.1);trH(o,1.7,.5)}TRS_.in_=0})}};
// réflexe parfait : 1 parade, 0 esquive
const trPf=k=>{gxPf(k);if(tr('cr1')&&k)trHeal(8);if(tr('bs1')||tr('as1'))trHeal(6);if(tr('bs2')&&me.pcd>0){me.pcd=0;flashMsg('Traversée rechargée')}if(tr('bs3'))TRS_.vf=4;
 if(tr('cr4')){if(!(TRS_.col>0)){SFX.roar(.6);foamRing(me.x,me.z,2.2,14,.6);ring(me.x,.06,me.z,4,G1,.5,.12)}TRS_.col=6}
 if(tr('bs4')){dark();ring(me.x,.06,me.z,8,[.5,.8,1],.6,.08);for(const e of trE(me.x,me.z,9)){untel(e);e.stp=(e.T_.big||e.T_.wbo||e.T_.riv?1.1:2)*(tr('bs5')?2:1)}}};
const trDash=()=>{gxDash();evDash();TRS_.dh=new Set;TRS_.dt_=0;if(tr('be4'))TRS_.dbl.push({x:me.x,z:me.z,yaw:me.yaw,t:0,k:CK(),w:KL.wp,i:TRS_.dbl.length&1});if(TRS_.dbl.length>4)TRS_.dbl.shift();
 if(tr('aw3')){petals(me.x,1,me.z,16,9);foamRing(me.x,me.z,1.8,12,.45);for(const e of trE(me.x,me.z,3)){const g=atan2(e.x-me.x,e.z-me.z);trH(e,.6,.3);if(alive(e)&&small(e)){e.vx=sin(g)*13;e.vz=cos(g)*13;trStun(e,.7)}}}};
// dernier coup de l'enchaînement, au moment où il touche
const trSwing=()=>{if(KL.bow||me.i!==KL.A.length-1||KL.k!=='ch')return;const y=me.yaw,x=me.x+sin(y)*2.3,z=me.z+cos(y)*2.3;if(tr('cv1'))for(const k of[-.5,0,.5])trWave(y+k,{});if(tr('cv3'))TRS_.z.push({k:'feu',x,z,r:1.9,t:0,d:3,n:0});if(tr('cv4')&&TRS_.wv<=0){TRS_.wv=tr('cv5')?6:12;trWave(y,{L:13,d:1.15,H:3,W:4,dm:4.5});if(tr('cv5'))for(const k of[-1,1])trWave(y+k*.9,{L:10,d:1,H:2.2,W:2.6,dm:2.6});shk=max(shk,.8);SFX.boom(.9);noise(180,900,.9,.6,.6,'lowpass')}};
const trAtk=()=>{if(tr('cv2')&&me.i===KL.A.length-1&&!KL.bow){const x=me.x+sin(me.aim)*2,z=me.z+cos(me.aim)*2;ring(x,.06,z,4.4,G1,.35,.08);for(const e of trE(x,z,4.6))if(small(e)){const g=atan2(x-e.x,z-e.z),l=hypot(x-e.x,z-e.z);e.vx=sin(g)*l*6;e.vz=cos(g)*l*6}}};
const trShot=()=>{if(tr('af4')&&(++TRS_.sN)%(tr('af5')?4:8)===0){fire(me.yaw,3.4,1,24,1);SFX.boom(.4);flashMsg('Flèche de lune')}};
const trPow=()=>{TRS_.px=me.x;TRS_.pz=me.z;if(tr('aw1')){TRS_.z.push({k:'pie',x:me.x,z:me.z,r:1.7,t:0,d:7,n:0});}if(tr('aw4'))TRS_.auto=tr('aw5')?7:3;if(tr('aw2')){if(!TRS_.r2){TRS_.r2=1;me.pcd=.35}else TRS_.r2=0}};
// un coup reçu : 1 si le bouclier l'arrête
const trDef=()=>{if(tr('cr3')&&TRS_.sh){TRS_.sh=0;TRS_.gT=20;me.inv=.8;SFX.parry(1);foamRing(me.x,me.z,1.6,12,.5);ring(me.x,.06,me.z,3,[1,.8,.35],.4,.12);flashMsg('Bouclier !');return 1}return 0};
const trHurt=()=>{gxHurt();giHurt();if(tr('cr2')){crackFx(me.x,me.z,G1,.9);SFX.boom(.5);for(const e of trE(me.x,me.z,3.2)){trH(e,1.6,1.5);trStun(e,.9)}}};
const trSz=()=>{const t=TRS_.col>0?min(1,TRS_.col*3,(6-TRS_.col)*5+.2):0;return 1+.34*t},trSp=()=>TRS_.vf>0?1.22:1;
const stepTr=dt=>{stepGx(dt);const T_=TRS_;if(T_.vf>0)T_.vf-=dt;if(T_.col>0)T_.col-=dt;if(T_.wv>0)T_.wv-=dt;if(tr('cr3')&&!T_.sh&&(T_.gT-=dt)<=0){T_.sh=1;SFX.zip(.5)}
 for(const e of E){if(e.mk>0)e.mk-=dt;if(e.stp>0)e.stp-=dt}if(combo<T_.cN)T_.cN=0;
 if(me.st==='dash'){if((T_.dt_-=dt)<0){T_.dt_=.045;if(tr('be1'))T_.z.push({k:'ecl',x:me.x,z:me.z,r:.95,t:0,d:1.1,n:0,s:T_.dh})}if(tr('be2'))for(const e of E)if(alive(e)&&!(e.mk>0)&&hypot(e.x-me.x,e.z-me.z)<1.25+e.T_.r){e.mk=5;star(e.x,1.5,e.z,.8,[1,.95,.3],.2)}}
 if(T_.pt==='pow'&&me.st!=='pow'&&me.st!=='dead'&&KL.k==='ch'){if(tr('cc3')){const x=me.x+sin(me.yaw)*1.2,z=me.z+cos(me.yaw)*1.2;crackFx(x,z,G1,1.1);shk=max(shk,.6);SFX.boom(.7);for(const e of trE(x,z,2.9))trH(e,2.4,1)}if(tr('cc4'))T_.spin=tr('cc5')?8:4}T_.pt=me.st;
 if(T_.spin>0){T_.spin-=dt;for(const k of tr('cc5')?[0,PI/2,PI,PI*1.5]:[0,PI]){const a=T*7.5+k,x=me.x+sin(a)*2.5,z=me.z+cos(a)*2.5;for(const e of trE(x,z,.75))if(!(e.sp_>T)){e.sp_=T+.38;trH(e,1.1,.5);star(e.x,1.3,e.z,.7,G1)}}}
 if(T_.auto>0&&me.st!=='dead'){T_.auto-=dt;if((T_.aN-=dt)<0){T_.aN=.2;const e=trE(me.x,me.z,10).sort((a,b)=>hypot(a.x-me.x,a.z-me.z)-hypot(b.x-me.x,b.z-me.z))[0];if(e){const g=atan2(e.x-me.x,e.z-me.z);if(tr('aw5')){fire(g-.10,.6,0,27,1);fire(g+.10,.6,0,27,1)}else fire(g,.6,0,27,1);noise(1600,4200,.06,.22,1.2)}}}
 for(const z of T_.z){z.t+=dt;if((z.n-=dt)<0){z.n=z.k==='feu'?.35:.05;for(const e of trE(z.x,z.z,z.r)){if(z.k==='feu')trH(e,.55,.05);else if(z.k==='ecl'){if(!z.s.has(e)){z.s.add(e);bolt([z.x,.3,z.z],[e.x,1.4,e.z]);trH(e,1.1,.15)}}else if(!(e.pi_>T)){e.pi_=T+9;trH(e,.9,.05);trStun(e,2.2);petals(e.x,.6,e.z,10,4);if(!z.o){z.o=1;z.d=min(z.d,z.t+1.4)}}}}}T_.z=T_.z.filter(z=>z.t<z.d);if(T_.z.length>40)T_.z.splice(0,T_.z.length-40);
 for(const d of T_.dbl){d.t+=dt;if(!d.h&&d.t>.30){d.h=1;SFX.swing(.8);foamRing(d.x,d.z,1.5,9,.35);for(const e of trE(d.x,d.z,tr('be5')?3.2:2.5)){cutMark(e,1);trH(e,1.5,.4)}if(tr('be5'))for(const e of trE(d.x,d.z,6.5).sort((p,q)=>hypot(p.x-d.x,p.z-d.z)-hypot(q.x-d.x,q.z-d.z)).slice(0,3)){bolt([d.x,1.4,d.z],[e.x,1.4,e.z]);trH(e,1.4,.2)}}}T_.dbl=T_.dbl.filter(d=>d.t<.62);
 const nf=me.st==='dead'?0:tr('as4')?3:tr('as2')?1:0;while(T_.fox.length<nf){const i=T_.fox.length;T_.fox.push({x:me.x+rnd(1,-1),z:me.z+1,yaw:me.yaw,i,cd:.6+i*.5,st:0,t:0,v:0,ph:0})}T_.fox.length=min(T_.fox.length,nf);
 for(const f of T_.fox){f.cd-=dt;const a=me.yaw+PI+(f.i-(nf-1)/2)*.9,hx=me.x+sin(a)*1.7,hz=me.z+cos(a)*1.7;let tx=hx,tz=hz,sp=8;if(hypot(f.x-me.x,f.z-me.z)>12){f.x=hx;f.z=hz}
  if(!f.e&&f.cd<0){f.e=trE(me.x,me.z,7).sort((p,q)=>hypot(p.x-f.x,p.z-f.z)-hypot(q.x-f.x,q.z-f.z))[f.i%2]||trE(me.x,me.z,7)[0];f.t=0;if(!f.e)f.cd=.3}
  if(f.e){f.t+=dt;tx=f.e.x;tz=f.e.z;sp=15;if(!alive(f.e)||f.t>1.6){f.e=null;f.cd=.5}else if(hypot(f.x-tx,f.z-tz)<f.e.T_.r+.55){trH(f.e,1.15,.25);if(tr('as3'))trStun(f.e,.9);star(f.e.x,1.1,f.e.z,.7,G1);if(tr('as5')){const x=f.e.x,z=f.e.z;foamRing(x,z,1.5,9,.35);T_.z.push({k:'feu',x,z,r:1.3,t:0,d:1.6,n:0});for(const o of trE(x,z,2))if(o!==f.e)trH(o,.9,.4)}f.e=null;f.cd=1.5;f.up=.3}}
  const dx=tx-f.x,dz=tz-f.z,l=hypot(dx,dz);f.up=max(0,(f.up||0)-dt);const m=l>.25?min(sp*dt,l):0;f.v=lerp(f.v,m/max(dt,.001),.2);if(m){f.x+=dx/l*m;f.z+=dz/l*m;f.yaw+=angd(f.yaw,atan2(dx,dz))*min(1,dt*14)}else f.yaw+=angd(f.yaw,me.yaw)*min(1,dt*5);f.ph+=f.v*dt*3.2}};
const FXC=[H('#fff1f4'),H('#ff8fb8'),H('#2a1a28')];
const drawFox=f=>{const y=.08*abs(sin(f.ph))+sin(min(1,(f.up||0)/.3)*PI)*.5,M=trs(f.x,y,f.z,0,f.yaw,0,1.05,1.05,1.05),s=sin(f.ph)*min(1,f.v/4);part(M,SPH,0,.36,0,.17,.17,.34,FXC[0]);part(M,SPH,0,.55,.34,.17,.15,.17,FXC[0]);part(M,CON,0,.51,.52,.075,.20,.075,FXC[0],0,PI/2);part(M,SPH,0,.51,.62,.03,.03,.03,FXC[2]);for(const k of[-1,1]){part(M,CON,k*.10,.74,.30,.065,.20,.05,FXC[1],0,0,0,-k*.15);part(M,SPH,k*.08,.58,.47,.022,.035,.02,FXC[2]);part(M,CYL,k*.09,.14,.20,.035,.28,.035,FXC[0],0,s*.7*k);part(M,CYL,k*.09,.14,-.20,.035,.28,.035,FXC[0],0,-s*.7*k)}
 const w=sin(T*5+f.i)*.25;part(M,SPH,w*.2,.50,-.42,.12,.13,.26,FXC[0],0,.7);part(M,SPH,w*.45,.70,-.60,.09,.10,.16,FXC[1],0,.9);quad(Q1,[f.x,.05,f.z],[.45,0,0],[0,0,.45],G1,.4,0)};
const drawTr=()=>{if(phase==='menu')return;drawGx();for(const f of TRS_.fox)drawFox(f);
 if(TRS_.spin>0)for(const k of tr('cc5')?[0,PI/2,PI,PI*1.5]:[0,PI]){const a=T*7.5+k,n=9;for(let i=1;i<=n;i++){const r=.5+i/n*2,b=a-(1-i/n)*.35;part(trs(me.x+sin(b)*r,1.1,me.z+cos(b)*r,0,b,0),TOR,0,0,0,.075,.06,.13,i===n?G1:hex('#a9adb8'),i===n?0:2,0,0,i&1?PI/2:0)}const x=me.x+sin(a)*2.65,z=me.z+cos(a)*2.65;part(trs(x,1.1,z,PI/2,a+PI/2,0),CON,0,0,0,.18,.5,.18,hex('#dfe3ee'),2);quad(Q1,[x,1.1,z],[sin(a+1.4)*.9,0,cos(a+1.4)*.9],[sin(a)*.3,0,cos(a)*.3],G1,.7,9)}
 if(TRS_.sh&&tr('cr3')){const c=[1,.80,.40];for(let i=0;i<3;i++){const a=T*1.6+i*2.094;bill(Q1,[me.x+sin(a)*.95,1.15,me.z+cos(a)*.95],.17,.24,0,c,.95,16)}quad(Q1,[me.x,.055,me.z],[1.12,0,0],[0,0,1.12],c,.7,2,.05)}
 for(const z of TRS_.z){const u=z.t/z.d,k=min(1,(1-u)*4,z.t*8);if(z.k==='feu'){quad(Q1,[z.x,.055,z.z],[z.r,0,0],[0,0,z.r],[1,.45,.10],.5*k,0);for(let i=0;i<6;i++){const a=i*1.047+z.x,r=z.r*(.35+.45*(i&1));bill(Q1,[z.x+sin(a)*r,.45*k,z.z+cos(a)*r],.30*k,.62*k,0,[1,.46,.10],.95,11,i*3)}}else if(z.k==='ecl'){quad(Q1,[z.x,.06,z.z],[z.r*.8,0,0],[0,0,z.r*.8],[.4,.75,1],.55*k,0);if(Math.random()<.14){const a=rnd(TAU);bolt([z.x,.1,z.z],[z.x+sin(a)*.8,rnd(.9,.2),z.z+cos(a)*.8])}}else{quad(Q1,[z.x,.06,z.z],[z.r,0,0],[0,0,z.r],G1,.95*k,2,.06);for(let i=0;i<8;i++){const a=i*.785+T*.8;bill(Q1,[z.x+sin(a)*z.r*.8,.14,z.z+cos(a)*z.r*.8],.16,.16,a,PETAL[i%4],k,8)}}}
 for(const d of TRS_.dbl){const A=KL.A[d.i?1:0],s=solve(seq(A.K,clamp(d.t-.20,0,A.d*.8)),SP0(),CHR[d.k]),M=trs(d.x,0,d.z,0,d.yaw+d.t*4,0,1.42,1.42,1.42),a=.55*min(1,(.62-d.t)*5);pdr(MDL[d.k],M,{B:packB(s.M),ghost:a,tint:G1});if(MDL[d.w])pdr(MDL[d.w],mul(M,s.W),{ghost:a,tint:G1})}
 for(const e of E)if(alive(e)&&e.mk>0){const y=1.95*e.T_.sz+.35;bill(Q2,[e.x,y,e.z],.17,.17,PI/4,KL.k==='ch'?G1:[1,.95,.3],1,4)}
 if(TRS_.col>0)quad(Q1,[me.x,.055,me.z],[1.5,0,0],[0,0,1.5],G1,.8,2,.10)};
// --- écran
let tSel=null,tBck=0,tTab=0;const trUI=()=>{const k=KL.k,B=TRE[k],pt=trPts(k);if(!tSel||TRI[tSel].k!==k)tSel=Object.keys(TRI).find(i=>TRI[i].k===k&&!SV.tr[k].includes(i)&&trOk(i))||B[0][1][0][0];const n=TRI[tSel],o=SV.tr[k].includes(tSel),ok=trOk(tSel);
 $('c_t').innerHTML=['Arbre','Techniques'].map((t,i)=>`<button aria-pressed="${i===tTab}">${t}</button>`).join('');$('sc').classList.toggle('tqs',!!tTab);if(tTab)tqUI();$('c_p').innerHTML=`<b>${pt}</b> ${pt>1?'points':'point'}`;
 $('c_g').innerHTML=B.map((b,x)=>`<div class="br_"><h4>${b[0]}</h4>${b[1].map((q,y)=>{const w=SV.tr[k].includes(q[0]),a=trOk(q[0]);return`${y?`<s class="${a?'on':''}"></s>`:''}<button data-n="${q[0]}" class="${w?'ok':a?TRI[q[0]].c<=pt?'go':'pr':'no'}${q[0]===tSel?' sel':''}${y===4?' fin':''}" aria-label="${esc(q[2])}${w?', acquis':''}"><i>${q[1]}</i>${w?'':`<em>${TRI[q[0]].c}</em>`}</button>`}).join('')}</div>`).join('');
 $('c_d').innerHTML=`<h3>${esc(n.n)}</h3><p>${esc(n.d)}</p><div class="gb">${o?'<span class="sceau">Acquis</span>':ok?`<button id="c_b" class="go" ${n.c>pt?'disabled':''}>Apprendre, ${n.c} ${n.c>1?'points':'point'}</button>`:lvl()<n.l?`<span class="lk_">S'ouvre au niveau ${n.l}</span>`:`<span class="lk_">Apprends d'abord « ${esc(TRE[k][n.x][1][n.y-1][2])} »</span>`}${SV.tr[k].length?'<button id="c_r">Tout reprendre</button>':''}</div>${!o&&ok&&n.c>pt?'<p class="ou">Gagne des points en montant de niveau, en réveillant les sanctuaires et en battant les boss.</p>':''}`;
 [...$('c_t').children].forEach((b,i)=>b.onclick=()=>{tTab=i;SFX.zip(.3);trUI()});for(const b of $('c_g').querySelectorAll('button'))b.onclick=()=>{tSel=b.dataset.n;SFX.zip(.35);trUI()};
 const b=$('c_b');if(b)b.onclick=()=>{if(SV.tr[k].includes(tSel)||!trOk(tSel)||n.c>trPts(k))return;SV.tr[k].push(tSel);save();SFX.super();SFX.boom(.4);bz_(25);const id=tSel;if(tr('cr3'))TRS_.sh=1;const y=TRE[k][n.x][1][n.y+1];trUI();const e=$('c_g').querySelector(`[data-n="${id}"]`);if(e&&!matchMedia('(prefers-reduced-motion:reduce)').matches)e.animate([{transform:'scale(1.4)'},{transform:'none'}],260)};
 const r=$('c_r');if(r)r.onclick=()=>{if(r.dataset.s){SV.tr[k]=[];save();trReset();tSel=null;SFX.zip(.6);trUI()}else{r.dataset.s=1;r.textContent='Sûr ? Tes points reviennent'}}};
const trOpen=w=>{tBck=w;tTab=0;if(w){show('sw',0);show('sc',1);SFX.zip(.35);trUI()}else sheet('sc',trUI)};
