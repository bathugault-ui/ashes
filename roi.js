// L'intérieur de la forteresse : cinq étages, le roi (premier Samouraï des Flots) et les deux fins
const KF={i:0,wi:0,t:0,st:'',fr:[],cr:[],vl:[],lit:0,nx:0,sc:0,lv:31,hz:3,up:0};
const kfV=()=>[0,1,2].map(r=>[0,1,2].filter(i=>vS(r).f[i]===1&&vS(r).m[i]===1).length),kfR=()=>vRcT(),KF_R=9,kfOk=()=>KF.tg||kfV().every(n=>n>0)&&kfR()>=KF_R;
const FO1=H('#2c2238'),FO2=H('#1d1628'),FO3=H('#463453'),FOR=H('#8e1524'),FOB=H('#16324f'),FOC=[.36,.95,1.1],FOG_=H('#0c0912');
Object.assign(WHO,{rk:['Le roi des démons','d_rk','#5fe0ff'],mq:['Le masque','d_rk','#ff3b5c'],v1:['Une mère de Kawabe','d_ko','#8fe08a'],v2:['Un ancien soldat','d_ko','#ffcf7a'],v3:['Une fille de Shizuma','d_ko','#ff9ab0']});
BIN.rk=['Le roi','Le premier Samouraï des Flots','波'];
// lanterne éteinte, sur pied
const kfLan=(x,z,s=1)=>{S(CYL,x,.10,z,.36*s,.2,.36*s,STO,5);S(CYL,x,.85*s,z,.08*s,1.5*s,.08*s,INK,4);S(LSP,x,1.95*s,z,.40*s,.52*s,.40*s,H('#4b4058'),7);for(const q of[-1,1])S(CYL,x,(1.95+q*.5)*s,z,.2*s,.09*s,.2*s,INK,2);for(let i=-1;i<2;i++)S(TOR,x,(1.95+i*.24)*s,z,(.405-.05*abs(i))*s,.06*s,(.405-.05*abs(i))*s,H('#2d2438'),0)};
// la porte de l'escalier, au fond
const kfDoor=()=>{const z=BZ+.12;S(BOX,0,1.5,z-.05,2.7,3.0,.2,H('#0d0813'),0);for(const k of[-1,1]){S(BOX,k*1.55,1.7,z+.12,.38,3.4,.42,FOR,4);S(BOX,k*1.55,.2,z+.14,.55,.4,.55,STO,5);S(CYL,k*1.55,3.0,z+.35,.13,.05,.13,AU,2.05,PI/2)}S(BOX,0,3.35,z+.12,4.0,.34,.46,FOR,4);S(BOX,0,3.66,z+.12,4.5,.2,.6,INK,4);for(let i=0;i<4;i++)S(BOX,0,.10+i*.2,z+.5-i*.14,2.6,.2,.3,i%2?STO:STO2,5)};
const kfMur=(fill)=>{mur(FO1,FO2,FO3,(cx_,i)=>{if(abs(cx_)<1.7){S(BOX,cx_,1.83,BZ-.12,1.86,2.76,.06,FO2,4);return}fill(cx_,i)});kfDoor()};
const kfL=(...L)=>LGT.push(...L);
// 1. le hall : des centaines de lanternes que plus personne n'allume
const kfA=()=>{kfMur((x,i)=>{S(BOX,x,1.83,BZ-.08,1.86,2.76,.06,H('#241a33'),0);for(let a=0;a<3;a++)for(let b=0;b<3;b++){S(LSP,x-.55+a*.55,.95+b*.78,BZ+.06,.19,.25,.16,(a+b+i)&1?H('#4b4058'):H('#574a66'),7);S(CYL,x-.55+a*.55,1.21+b*.78,BZ+.06,.09,.05,.09,INK,0)}S(BOX,x,1.3,BZ+.02,1.8,.05,.1,K2,4);S(BOX,x,2.1,BZ+.02,1.8,.05,.1,K2,4)});
 for(let i=0;i<26;i++){const x=-9.4+i*.75,y=3.0+sr(.7),z=-3.9-sr(.6);if(abs(x)<1.9)continue;S(LSP,x,y,z,.18,.24,.18,i%3?H('#4b4058'):H('#3d3349'),7);beam([x,y+.24,z],[x,4.5,z],.012,INK,0)}
 for(const p of KFL)kfLan(p[0],p[1],1.15),OBS.push([p[0],p[1],.45]);
 for(const[x,z]of[[-9.2,-3.2],[9.2,-3.2],[-9.3,6.3],[9.3,6.3]]){for(let k=0;k<4;k++)S(LSP,x+sr(.5,-.5),.18+k*.14,z+sr(.4,-.4),.22,.16,.24,H('#4b4058'),7,sr(1),sr(6),sr(1));OBS.push([x,z,.8])}
 kfL([-6.5,2.2,-1.5,7,[.42,.40,.72],-1],[6.5,2.2,-1.5,7,[.42,.40,.72],-1],[0,3,-3.4,6,[.75,.30,.45],-1],[0,4,3,9,[.36,.34,.52],-1])};
const KFL=[[-6.6,-2.2],[6.6,-2.2],[-7.9,2.0],[7.9,2.0],[-5.6,5.6],[5.6,5.6]];
// 2. la galerie des masques : ils crachent le feu
const KFM=[-7.6,-3.9,3.9,7.6];
const kfMq=(x,y,z,s,c,d,sad)=>{S(LSP,x,y,z,.95*s,1.15*s,.42*s,c,4);S(LSP,x,y-.55*s,z+.10*s,.72*s,.52*s,.38*s,d,4);for(const k of[-1,1]){S(LSP,x+k*.36*s,y+.22*s,z+.38*s,.22*s,.10*s,.10*s,[1,.55,.12],.85,0,0,k*(sad?-.35:.35));S(BOX,x+k*.38*s,y+.42*s,z+.38*s,.52*s,.13*s,.14*s,INK,0,0,0,k*(sad?-.3:.4));S(CON,x+k*.58*s,y+1.25*s,z,.17*s,.95*s,.17*s,H('#e6dcc0'),5,0,0,-k*.35)}S(LSP,x,y-.02*s,z+.44*s,.15*s,.24*s,.16*s,c,4);S(LSP,x,y-.56*s,z+.42*s,.44*s,.26*s,.12*s,FOG_,0);for(let i=-2;i<=2;i++)S(CON,x+i*.15*s,y-.40*s,z+.50*s,.06*s,.2*s,.05*s,H('#f4ecd8'),0,PI)};
const kfB=()=>{kfMur((x,i)=>{S(BOX,x,1.83,BZ-.08,1.86,2.76,.06,i%2?H('#2b1524'):H('#20162c'),i%2?0:4)});
 KFM.forEach((x,i)=>{kfMq(x,2.15,BZ+.42,1.05,[H('#b3202a'),H('#e9e2d2'),H('#2f6f8f'),H('#c98a2a')][i],[H('#6e0f18'),H('#a59a8a'),H('#1b4560'),H('#7a4c12')][i],i&1);S(BOX,x,.35,BZ+.6,1.6,.7,.7,FO2,5);OBS.push([x,BZ+.7,.8])});
 for(const k of[-1,1])for(const z of[-1.2,1.6,4.4]){kfMq(k*9.95,2.0,z,.0001,FOR,FOR,0);S(BOX,k*9.75,2.0,z,.16,1.5,1.1,FO3,4);S(LSP,k*9.6,2.0,z,.14,.62,.46,(z>3)===(k>0)?H('#e9e2d2'):H('#b3202a'),4);for(const q of[-1,1])S(LSP,k*9.45,2.12,z+q*.18,.06,.05,.10,FOG_,0)}
 for(const s of[-1,1])for(const x of[1.95,5.75])etendard(s*x,BZ+.4,s*x<0?H('#8c1c26'):H('#2a1c3c'));
 for(const s of[-1,1]){brasero(s*8.9,5.6);FLM.push([s*8.9,5.6,s>0?3:0]);OBS.push([s*8.9,5.6,.7])}
 kfL([-8.9,1.7,5.6,7.5,[1.8,.75,.26],0],[8.9,1.7,5.6,7.5,[1.8,.75,.26],1],[-5.7,2.2,-3.4,6,[1.1,.42,.26],2],[5.7,2.2,-3.4,6,[1.1,.42,.26],3],[0,3.4,2,8,[.42,.30,.42],-1])};
// 3. la citerne : la mer monte sous la forteresse
const kfC=()=>{const E1=H('#2a4258'),E2=H('#1d3044'),E3=H('#3d5b70');mur(E2,E1,E3,(x,i)=>{if(abs(x)<1.7){S(BOX,x,1.83,BZ-.12,1.86,2.76,.06,FO2,4);return}for(let r=0;r<5;r++)for(let a=0;a<2;a++)S(BOX,x-.46+a*.92+(r&1?.2:0),.72+r*.56,BZ-.02,.88,.53,.14,(r*3+a+i)%3?E1:E3,5);if(i%2){S(CYL,x,2.5,BZ+.12,.46,.2,.46,E3,5,PI/2);S(CYL,x,2.5,BZ+.22,.34,.06,.34,FOG_,0,PI/2);S(LCY,x,1.25,BZ+.34,.22,2.4,.12,[.35,.78,1.0],.35)}});kfDoor();
 for(const[x,z]of[[-7.4,-1.4],[7.4,-1.4],[-7.4,3.6],[7.4,3.6]]){S(CYL,x,.25,z,.85,.5,.85,E3,5);S(CYL,x,2.4,z,.56,4.4,.56,E1,5);for(const y of[.9,1.7])S(TOR,x,y,z,.58,.18,.58,H('#4f8a7a'),7);S(BOX,x,4.4,z,1.5,.5,1.5,E2,5);OBS.push([x,z,.85])}
 for(let i=0;i<9;i++){const x=sr(9,-9),z=sr()<.5?-3.9:6.6;S(LSP,x,.10,z,sr(.5,.25),.16,sr(.4,.2),i&1?H('#4f8a7a'):H('#3c6d66'),7)}
 for(let i=0;i<10;i++){const s=i%2?1:-1;S(LCO,s*9.7,0,-3+i*.95,.16,sr(1.4,.7),.12,H('#3c6d66'),7,0,0,s*.12)}
 kfL([-5,2.4,-3.6,7,[.30,.85,1.1],-1],[5,2.4,-3.6,7,[.30,.85,1.1],-1],[-8,1.6,3,6,[.24,.62,.85],-1],[8,1.6,3,6,[.24,.62,.85],-1],[0,4,2,9,[.34,.44,.60],-1])};
// 4. la table de l'Assemblée : trois sièges vides
const kfD=()=>{kfMur((x,i)=>{S(BOX,x,1.83,BZ-.08,1.86,2.76,.06,i%2?H('#3a1220'):H('#1f1730'),i%2?10:4)});const z=-4.35,OS=H('#e4dcc6');
 // siège d'os
 {const x=-6.6;S(BOX,x,.45,z,1.7,.9,1.2,H('#6a6052'),5);S(BOX,x,1.8,z-.45,1.6,2.0,.3,H('#857a68'),5);for(let k=-2;k<=2;k++)S(LCO,x+k*.34,2.6,z-.4,.13,1.4-.25*abs(k),.13,OS,5,0,0,-k*.12);for(const k of[-1,1]){S(LCY,x+k*.85,1.0,z+.1,.12,.9,.12,OS,5);S(LSP,x+k*.85,1.5,z+.35,.24,.24,.26,OS,5);for(const q of[-1,1])S(LSP,x+k*.85+q*.08,1.52,z+.58,.05,.06,.04,FOG_)}}
 // siège de l'abbé
 {const x=4.0;S(BOX,x,.40,z,1.8,.8,1.3,H('#3c4a72'),4);S(BOX,x,.86,z,1.5,.14,1.0,H('#e8f0ff'),7);S(CYL,x,2.0,z-.5,1.0,.16,1.0,AU,2.05,PI/2);S(CYL,x,2.0,z-.42,.74,.14,.74,H('#3c4a72'),4,PI/2);for(let i=0;i<9;i++){const a=(i/8-.5)*2.6;S(LSP,x+sin(a)*1.3,1.95+cos(a)*1.15,z-.3,.15,.15,.15,H('#a8542a'),2)}}
 // siège de toile et de soie
 {const x=7.5;S(LSP,x,.55,z,1.05,.6,.75,H('#e8d8e4'),7);S(LSP,x,1.9,z-.45,.95,1.35,.35,H('#d8c0d2'),7);S(LSP,x,1.9,z-.18,.55,.9,.2,FOR,7);for(let i=0;i<7;i++){const a=i*.9-2.7;beam([x+sin(a)*.8,1.9+cos(a)*1.2,z-.2],[x+sin(a)*1.7,2.0+cos(a)*2.0,z-.55],.022,H('#fff6fa'),0)}}
 for(const x of[-6.6,4.0,7.5])OBS.push([x,z,1.1]);
 // la table brisée
 for(const[x,z,r,t]of[[-7.6,5.7,.3,.10],[7.8,5.9,-.5,-.12]]){S(BOX,x,.42,z,3.0,.16,1.3,H('#241523'),2,0,r,t);S(BOX,x,.52,z,3.0,.04,.12,AU,2.05,0,r,t);OBS.push([x-.6,z,.7],[x+.6,z,.7])}
 for(const s of[-1,1])for(const x of[2.05])etendard(s*x,BZ+.4,H('#2a1c3c'));for(const[x,y]of[[-4.3,3.2],[-8.8,3.1],[5.8,3.3]])lant(x,y,-3.6,1.1,H('#ff6a5a'));for(const[x,z,h]of[[-9.2,-2.4,.3],[9.2,-2.2,.26],[-3.4,-3.7,.24],[2.4,-3.7,.3]])bougie(x,z,h);
 kfL([-6.6,2.6,-2.8,6.5,[1.2,.55,.30],-1],[4.0,2.6,-2.8,6.5,[.55,.80,1.3],-1],[7.6,2.4,-2.8,6,[1.2,.40,.62],-1],[0,3.6,2.6,9,[.50,.36,.46],-1],[-8,2,4.6,6,[.8,.36,.30],-1],[8,2,4.6,6,[.8,.36,.30],-1])};
// 5. le trône, sous la vague retenue
const kfE=()=>{const N1=H('#2b6f9e'),N2=H('#173f66'),N3=H('#3b8fbe'),FM_=H('#eaf6f4'),z0=-6.2;

 // la grande vague figée : nappes mates qui montent, crêtes d'écume en griffes
 // mur de vagues en écailles, comme sur une estampe
 S(BOX,0,3.6,-8.0,30,8.2,.3,WH,15);
 for(let i=0;i<13;i++){const u=(i-6)/6,x=u*11.2,y=7.5+.4*sin(i*1.9)-.7*u*u;S(LSP,x,y,-8.2,1.15,.62,.7,FM_,0,.2,0,-u*.4);for(let k=0;k<4;k++)S(LCO,x+(k-1.5)*.46,y-.52-.12*(k&1),-7.7,.13,.8+.25*(k&1),.12,FM_,0,PI*.86,0,(k-1.5)*.32)}
 for(let i=0;i<22;i++)S(SPH,sr(11,-11),sr(8.4,6.6),sr(-6.4,-8.2),sr(.15,.06),sr(.15,.06),sr(.15,.06),FM_,0);
 // piliers et poutres
 for(const s of[-1,1])for(const x of[4.6,10.6]){S(CYL,s*x,3.2,z0+.6,.36,6.4,.36,FOR,4);S(CYL,s*x,.3,z0+.6,.56,.6,.56,STO,5);for(const y of[.75,5.4])S(CYL,s*x,y,z0+.6,.40,.16,.40,AU,2.05);S(BOX,s*7.6,.42,z0+.6,5.6,.16,.18,FOR,4);S(BOX,s*7.6,.85,z0+.6,5.6,.12,.14,FOR,4);for(let k=0;k<5;k++)S(CYL,s*(5.4+k*1.1),.45,z0+.6,.07,.9,.07,INK,4)}S(BOX,0,6.1,z0+.6,23,.4,.5,INK,4);S(BOX,0,5.5,z0+.6,22,.22,.3,FOR,4);
 // estrade et trône
 for(let i=0;i<3;i++)S(BOX,0,.12+i*.22,z0+.55-i*.35,6.6-i*1.0,.24,2.4-i*.5,i&1?H('#2b2438'):H('#3a3048'),5);for(let i=0;i<3;i++)S(BOX,0,.24+i*.22,z0+1.76-i*.60,6.6-i*1.0,.03,.05,AU,2.05);
 S(BOX,0,1.15,z0-.1,2.0,.7,1.3,FO2,5);S(BOX,0,1.55,z0-.05,1.7,.14,1.15,FOR,7);S(BOX,0,2.9,z0-.7,2.1,3.0,.3,FO1,5);S(BOX,0,2.9,z0-.52,1.6,2.5,.06,FOB,0);for(let r=0;r<4;r++)for(let i=0;i<3-(r&1);i++)S(TOR,-.5+i*.5+(r&1?.25:0),2.1+r*.42,z0-.48,.24,.24,.4,FOC,.35);
 for(const s of[-1,1]){S(BOX,s*1.05,1.75,z0-.05,.3,.5,1.3,FO3,5);S(LSP,s*1.05,2.05,z0+.55,.26,.22,.3,AU,2.05);for(let k=0;k<4;k++)S(LCO,s*(1.0+k*.28),3.9+.3*k*(k<2?1:-.2),z0-.72,.15,1.5-.2*k,.15,FO3,5,0,0,-s*(.2+k*.22))}S(CON,0,4.9,z0-.7,.30,1.3,.22,AU,2.05);
 for(const s of[-1,1]){brasero(s*10.4,-3.6);FLM.push([s*10.4,-3.6,s>0?3:0,[.35,.9,1.2]]);OBS.push([s*10.4,-3.6,.7])}OBS.push([0,-6.0,1.9],[-2.2,-5.9,1.2],[2.2,-5.9,1.2]);
 S(BOX,0,7,-17,70,30,.2,H('#3a1c4a'),0);S(BOX,0,1.2,-15.5,70,5,.2,H('#54264f'),0);S(SPH,5.6,9.6,-15,3.2,3.2,.3,[1,.34,.36],.95);S(BOX,0,-.4,-11,60,.6,9,N2,2);
 for(const s of[-1,1])for(const z of[2,6.6]){kfLan(s*10.7,z,1.1);OBS.push([s*10.7,z,.4])}
 kfL([-10.4,1.8,-3.6,8,[.30,1.0,1.4],0],[10.4,1.8,-3.6,8,[.30,1.0,1.4],1],[0,3.6,-3.4,7.5,[.26,.42,.60],-1],[5,5,-4,9,[.80,.26,.34],-1],[-6,3.6,3.4,8,[.34,.42,.62],-1],[6,3.6,3.4,8,[.34,.42,.62],-1])};
const KFN=[
 {n:'Le hall des lanternes',m:['sq','kp','te'],wv:[['sq','kp','kp','sq'],['sq','te','kp','sq','kp'],['kp','kp','kp','te','te'],['sq','te','sq','te','kp','sq']],hi:[['ko','Toutes ces lanternes… Ce sont celles que la mer a rendues.'],['h','Personne ne les a rallumées.'],['ko','Chaque démon que tu termines en rallume une. Regarde bien.']]},
 {n:'La galerie des masques',m:['nv','yk','ye'],wv:[['nv','yk','yk','nv'],['yk','nv','yk','yk','nv'],['ye','nv','yk','yk'],['ye','ye','nv','nv']],hi:[['ko','Avant de choisir le sien, le roi a essayé tous ces masques.'],['h','Et ceux-là crachent encore. Je surveille le sol.']]},
 {n:'La citerne',m:['jg','ny','kp','no'],wv:[['jg','km','km','jg'],['ny','km','jg','km'],['jg','jg','jg','km','km'],['ny','jg','ny','km','km']],hi:[['ko','Tu entends ? Sous la pierre, c\'est la mer. Elle pousse.'],['h','Quand une vague traverse la salle, je la traverse aussi. Avec un dash.']]},
 {n:'La table de l\'Assemblée',m:['ga','no','mo','ki'],wv:[['*ga'],['*mo'],['*ki']],hi:[['ko','Leurs sièges… Il en reste une ombre sur chacun.'],['h','Alors je finis ce que j\'ai commencé.']]},
 {n:'Le trône des flots',m:['rk'],wv:[['*rk']]}];
[kfA,kfB,kfC,kfD,kfE].forEach((b,i)=>{RM['f'+i]={n:KFN[i].n,b,kd:[8,8,9,8,10][i],zone:0,a:[[.90,.88,1.04,.15],[1.06,.94,1.02,.3],[.94,1.06,1.14,0],[1.04,.94,1.04,.3],[1.0,1.02,1.16,0]][i],s:[[.80,.78,.96],[.94,.82,.88],[.78,.92,1.0],[.90,.82,.94],[.92,.84,1.02]][i],z:i>3?[-4.2,8.3]:[-3.3,6.4],...(i>3?{x:[-11.3,11.3],lm:[-13,-7.5,26,17.6],bd:[0,1.3,11.8,7.6]}:{}),wv:[[]]}});
const KSH={ga:['w_ga','Ombre de Gashadokuro',[1,.42,.12],.40],mo:['w_mo','Ombre de Yamabuki',[1,.74,.22],.27],ki:['w_ki','Ombre de Kiyohime',[1,.35,.6],.62]};
// --- le roi et la Vague
ET.rk={m:'rk',cl:'bl',wp:'ka',riv:1,wbo:1,f:0,n:'Le roi des démons',hp:370,sz:2.15,sp:5.0,r:.70,dg:17,po:22,c:[.36,.95,1.1],id:CLS.bl.id,ru:p=>CLS.bl.run(p,1),cyc:2.35,A:bossA('bl',1.42)};
ET.mq={m:'rk',cust:e=>kfMask(e),wbo:1,n:'La Grande Vague',hp:150,sz:2.4,sp:0,r:1.5,dg:18,po:999,c:[.36,.95,1.1],id:CLS.bl.id,ru:p=>CLS.bl.run(p,1),cyc:2.35};
XPV.rk=2600;COV.rk=[26,14];XPV.mq=1500;COV.mq=[26,14];
const kfB_={k:'rk',n:'Le roi des démons',col:[.36,.95,1.1],nr:1},kfQ_={k:'mq',n:'La Grande Vague',col:[.36,.95,1.1],nr:1};
// vagues qui dévalent la salle : la voie sûre reste sombre (ou éclairée par une lanterne)
const kfFront=(e,o={})=>{const zk=KF.i>3,W_=zk?22.6:19.8,n=zk?7:6,w=W_/n,x0=-W_/2,z0=BN.z0-.4,z1=BN.z1+.6,l=clamp(floor((me.x-x0)/w),0,n-1),sf=clamp(l+(o.s??(Math.random()<.5?-1:1)*1),0,n-1),d=o.d||1.25;for(let i=0;i<n;i++){if(i===sf||o.two&&abs(i-l)>2)continue;const x=x0+(i+.5)*w,k={st:'x',x,z:z0,yaw:0};tel(k,{k:2,d,l:z1-z0,w:w/2-.08,c:[1,.18,.08]});KF.fr.push({k,x,w:w/2,z:z0,t:-d,v:15,dg:o.dg||20})}KF.sf={x:x0+(sf+.5)*w,t:0,d:d+.8,w:w/2};SFX.charge(1);noise(90,260,d,.5,.6,'lowpass')};
const kfCut=(e,a,v=12.5,dg=17)=>KF.cr.push({x:e.x+sin(a)*1.2,z:e.z+cos(a)*1.2,a,v,t:0,dg,e});
const kfPt=(x,z,n,c)=>{for(let i=0;i<n;i++)P({x:x+rnd(.8,-.8),y:rnd(2.2,.1),z:z+rnd(.8,-.8),vx:rnd(2,-2),vy:rnd(3,.4),vz:rnd(2,-2),dr:1,d:rnd(.7,.3),s0:.15,s1:.01,k:0,c})};
const kfPl=(e,x,z,b)=>{kfPt(e.x,e.z,16,b.col);ring(e.x,.06,e.z,2.6,b.col,.4,.12);e.x=clamp(x,BN.x0+1,BN.x1-1);e.z=clamp(z,BN.z0+1,BN.z1-1);e.vx=e.vz=0;e.yaw=atan2(me.x-e.x,me.z-e.z);e.dis=.6;later(.14,()=>e.dis=0);kfPt(e.x,e.z,16,b.col);ring(e.x,.06,e.z,2.6,b.col,.4,.12);SFX.dash(.9)};
const roAI=(e,dt,d,g,b)=>{const r=e.hp/e.T_.hp,ph=e.ph_||(e.ph_=1),w=r<.34?3:r<.67?2:1;
 if(w>ph&&e.st!=='atk'){e.ph_=w;untel(e);TLG=[];KF.cr=[];eSet(e,'roar_',10);e.arm=1;shk=1;slow=.5;SFX.roar(1);SFX.boom(.9);dark();if(me.st!=='dead'){me.hp=min(mxH(),me.hp+34);hpUI()}if(d<5&&me.st!=='dead'){me.vx=sin(g)*13;me.vz=cos(g)*13}wRing(e,b,.5);kfB_.n=w===2?'Le roi, masque réveillé':'Le roi, sous la vague';kfB_.col=w===2?[1,.26,.42]:[.36,.95,1.1];W.bo=null;
  if(!KF['q'+w]){KF['q'+w]=1;say(w===2?[['rk','Ta main… c\'est la mienne. Il y a trois cents ans.'],['mq','ASSEZ PARLÉ.']]:[['rk','Je ne tiens plus… Elle passe !'],['mq','QU\'ELLE PASSE.'],['h','Alors on va la traverser ensemble.']])}banner(w===2?'Le masque se réveille':'La vague se lève','Phase '+w+' sur 3');return[0,0,20,0]}
 if(e.st==='roar_'){if(Math.random()<.7)kfPt(e.x,e.z,1,b.col);if(e.t>1.3){e.arm=0;e.sx=.6;eSet(e,'free',12)}return[0,0,16,3]}
 // techniques, entre deux passes au sabre
 if(e.st==='kc'){if(e.t<e.L*.65)e.yaw+=clamp(angd(e.yaw,g),-6*dt,6*dt);if(!e.done&&e.t>e.L){e.done=1;untel(e);SFX.swing(1.3);SFX.super();const n=ph>1?3:1;for(let i=0;i<n;i++)kfCut(e,e.yaw+(i-(n-1)/2)*.42);if(e.vo-->0){e.L=.42;eSet(e,'kc',20);tel(e,{k:2,d:.42,l:11,w:1.0,c:[1,.18,.08]});return[0,0,14,0]}}if(e.t>e.L+.4){e.cd=.5;eSet(e,'free',14)}return[0,0,14,0]}
 if(e.st==='ki'){if(e.t<e.L*.7){e.yaw+=clamp(angd(e.yaw,g),-9*dt,9*dt)}else if(e.t>e.L){if(!e.done){e.done=1;untel(e);e.sh=0;SFX.dash(1);SFX.swing(1.5);dust(e.x,e.z,12,.6,5,e.yaw+PI);e.x0=e.x;e.z0=e.z}const v=30;e.vx=sin(e.yaw)*v;e.vz=cos(e.yaw)*v;if(!e.sh&&d<1.9){const h=hitMe(e.T_.dg*1.25,e.x,e.z);if(h){e.sh=1;if(h===2){e.poi+=8;eSet(e,'stun',18);e.hd=1.6;return[-sin(g)*6,-cos(g)*6,20,0]}}}kfPt(e.x,e.z,2,b.col);if(e.t>e.L+.30){e.vx=e.vz=0;if(ph>1&&e.vo-->0){e.L=.40;eSet(e,'ki',20);tel(e,{k:2,d:.40,l:9.5,w:1.05,c:[1,.18,.08]})}else{e.cd=.8;eSet(e,'rec',12)}}return[0,0,0,0]}return[0,0,16,0]}
 if(me.st!=='dead'&&e.st==='free'&&(e.sx=(e.sx??2.6)-dt)<0){e.sx=rnd(4.6,3.0)*[1,.82,.72][ph-1];const M=ph<2?['kc','ki','kc','ki']:ph<3?['pl','kc','ki','ring','kc']:['front','ki','pl','front','kc','rain'],m=M[(e.sm=(e.sm??-1)+1)%M.length];
  if(m==='kc'){e.vo=ph>1?1:Math.random()<.5?1:0;e.L=.72;eSet(e,'kc',14);tel(e,{k:2,d:.72,l:11,w:1.0,c:[1,.18,.08]});SFX.charge(1);return[0,0,14,0]}
  if(m==='ki'){e.vo=ph-1;e.L=.80;eSet(e,'ki',14);tel(e,{k:2,d:.80,l:9.5,w:1.05,c:[1,.18,.08]});SFX.zip(.9);return[0,0,14,0]}
  if(m==='pl'){const a=me.yaw+PI;kfPl(e,me.x+sin(a)*2.7,me.z+cos(a)*2.7,b);e.cd=.30;e.dcd=.4;return[0,0,0,0]}
  if(m==='ring'){shk=.6;SFX.boom(.8);crackFx(e.x,e.z,b.col,1.4);wRing(e,b,.35);wRing(e,b,1.0);e.cd=max(e.cd,.9)}
  if(m==='front'){kfFront(e,{d:1.2});e.cd=max(e.cd,1.5)}
  if(m==='rain'){for(let i=0;i<8;i++)later(i*.16,()=>{if(!alive(e)||me.st==='dead')return;const a=rnd(TAU),q=i%3?rnd(4.5,1.5):0;wFire(b,clamp(me.x+sin(a)*q,BN.x0,BN.x1),clamp(me.z+cos(a)*q,BN.z0,BN.z1),.95,1.55,16)});e.cd=max(e.cd,.6)}}
 return rivAI(e,dt,d,g)};
// poses propres au roi : technique levée, puis lame tendue
const kfP1=PO({o:[-.12,0,-.10],pe:[0,.5,0],ch:[-.10,.7,0],hd:[0,-.8,0],two:1,r:[-.35,1.42,-.10],w:[-2.2,.3,0],lf:[.30,0,.34,0,.3],rf:[-.28,0,-.34,0,-.4]}),kfP2=PO({o:[-.22,0,.18],pe:[.30,-.4,0],ch:[.25,-.6,0],hd:[-.3,.5,0],two:1,r:[.30,.80,.55],w:[1.2,-.4,0],lf:[.28,0,.52,0,.2],rf:[-.28,.04,-.52,.6,-.3]});
const kfSit=PO({o:[-.46,0,-.02],pe:[-.08,0,0],ch:[.12,0,0],hd:[.10,0,0],r:[-.52,.62,.22],w:[1.3,0,0],l:[.52,.62,.22],poing:.5,lf:[.30,0,.46,0,.25],rf:[-.30,0,.46,0,-.25]}),kfKn=PO({o:[-.52,0,-.04],pe:[.30,0,0],ch:[.40,0,0],hd:[.45,0,0],r:[-.44,.34,.30],w:[1.5,0,0],l:[.36,.42,.40],poing:.6,lf:[.24,0,.34,0,.1],rf:[-.22,.05,-.46,1.2,-.2]});
const kfPose=e=>e.st==='kc'||e.st==='ki'?(e.t<e.L?kfP1:e.t<e.L+.5?mixP(kfP1,kfP2,min(1,(e.t-e.L)/.08)):kfP2):e.st==='roar_'?kfP1:null;
// la Grande Vague : le masque seul, porté par une colonne d'eau
const mqAI=(e,dt,d,g,b)=>{const r=e.hp/e.T_.hp;e.x+=(clamp(me.x*.72+2.2*sin(T*.8),-7.5,7.5)-e.x)*min(1,dt*1.1);e.z+=((KF.lo>0?.2:-.9)+(CW>CH?1.1:0)-e.z)*min(1,dt*2);e.vx=e.vz=0;e.yaw=0;if(KF.lo>0)KF.lo-=dt;
 for(const[k,v]of[['a',.75],['b',.5],['c',.25]])if(r<v&&!e['l'+k]){e['l'+k]=1;kfHelp();return[0,0,9,0]}
 if(me.st==='dead')return[0,0,9,0];
 if((e.sx=(e.sx??1.6)-dt)<0){const M=['front','jet','front','imp','rain','front','ring'],m=M[(e.sm=(e.sm??-1)+1)%M.length],q=r<.5?.8:1;e.sx=[2.3,2.0,2.3,2.0,2.4,2.3,2.4][e.sm%7]*q;
  if(m==='front')kfFront(e,{d:1.25*q});
  else if(m==='jet'){for(let i=0;i<4;i++)later(i*.34,()=>{if(!alive(e))return;const a=atan2(me.x-e.x,me.z-e.z);kfCut(e,a,13,16);SFX.swing(1)})}
  else if(m==='imp'){if(E.filter(alive).length<4)for(const x of[-5,5])kfMk(MDL.km&&ET.km?'km':'imp',clamp(me.x+x,-9,9),2,{lv:KF.lv-2})}
  else if(m==='rain')for(let i=0;i<9;i++)later(i*.15,()=>{if(!alive(e)||me.st==='dead')return;const a=rnd(TAU),s=i%3?rnd(4.5,1.5):0;wFire(b,clamp(me.x+sin(a)*s,BN.x0,BN.x1),clamp(me.z+cos(a)*s,BN.z0,BN.z1),.95,1.55,16)});
  else{SFX.boom(.8);shk=.6;wRing({x:e.x,z:e.z+1},b,.3);wRing({x:e.x,z:e.z+1},b,1.0)}}
 return[0,0,9,0]};
const kfHelp=()=>{KF.lo=6;me.hp=min(mxH(),me.hp+45);me.ult=100;hpUI();Z.po=min(3,Z.po+1);potUI();SFX.super();SFX.heal();for(const v of KF.vl)v.up=2.5;ring(me.x,.06,me.z,7,[1,.75,.35],.9,.12);foamRing(me.x,me.z,2.6,14,.6);const n=KF.hn=(KF.hn||0)+1;banner(['« Je reprends ma peine ! »','« La mienne aussi ! »','« Tu n\'es pas seul ! »'][min(2,n-1)],'Les lanternes te rendent des forces')};
const kfMask=e=>{if(!MDL.rk)return;const h=e.st==='spawn'?sst(0,1,max(0,e.t)):e.st==='dead'?max(0,1-e.t*.9):1,x=e.x,z=e.z-.7,s=4.3;if(h<=0)return;const lo=KF.lo>0,p=mixP(kfV0,kfV1,.5+.5*sin(T*(lo?5:1.6)));p[9]=lo?.35:-.10;p[7]=.18*sin(T*.9);const b=solve(p,e.vs||(e.vs=SP0()),CHR.rk),y=-3.75-(1-h)*3.4+.10*sin(T*1.7)-(lo?.35:0),M=trs(x,y,z,lo?.10:.16,.12*sin(T*.8),0,s,s,s);
 pdr(MDL.rk,M,{B:packB(b.M),flash:e.fl>0?.7:0,gw:lo?[1,.6,.2,.45]:[.20,.75,1.0,.42]});
 for(let i=0;i<16;i++){const a=i/16*TAU+T*.5,r=2.1+.15*sin(T*3+i*2);bill(Q1,[x+sin(a)*r*1.15,.32+.14*sin(T*5+i),z+cos(a)*r*.62],.62,.52,.2*sin(T*2+i),WH,1,6,i&1)}ring_(x,z,2.7);if(Math.random()<.4)P({x:x+rnd(2,-2),y:.4,z:z+.6,vx:rnd(1.5,-1.5),vy:rnd(5,2),vz:rnd(2,0),g:-11,d:.8,s0:.13,s1:.03,k:0,c:[.7,1,1.1]})};
const kfV0=PO({o:[-.06,0,0],pe:[0,0,0],ch:[.10,0,0],r:[-.78,1.10,.42],w:[1,0,0],l:[.78,1.10,.42],poing:.15,lf:[.2,0,0,0,.2],rf:[-.2,0,0,0,-.2]}),kfV1=PO({o:[0,0,0],pe:[0,0,0],ch:[.02,0,0],r:[-.90,1.32,.30],w:[1,0,0],l:[.90,1.32,.30],poing:.15,lf:[.2,0,0,0,.2],rf:[-.2,0,0,0,-.2]}),ring_=(x,z,r)=>quad(Q1,[x,.05,z],[r,0,0],[0,0,r*.6],[.5,1.1,1.3],.8,2,.10);
// --- déroulement
const kfMk=(k,x,z,o={})=>{mkE(k,x,z,o.dl||.1);const e=E[E.length-1];Object.assign(e,{ag:1,go:'me',lv:KF.lv,...o});return e};
const kfNeed=i=>[...KFN[i].m,...(i===3?[]:KFN[i+1]?.m||[])];
const kfLoad=i=>{const w=new Set(kfNeed(i));for(const k of w)if(!MDL[k]&&!wLd[k]){wLd[k]=1;loadMdl(k).then(m=>{MDL[k]=m}).catch(()=>{wLd[k]=0})}for(let r=0;r<3;r++)for(const k of RGN[r].mdl)if(MDL[k]&&!w.has(k)&&!E.some(e=>e.T_.m===k))rgFree(k);if(i<3&&MDL.rk)rgFree('rk')};
const kfRk=()=>{for(const k of['ga','no','mo'])if(MDL[k]&&!E.some(e=>alive(e)&&(e.T_.m===k||e.T_.wp===k)))rgFree(k);if(!MDL.rk&&!wLd.rk){wLd.rk=1;loadMdl('rk').then(m=>{MDL.rk=m}).catch(()=>{wLd.rk=0})}};
const kfRdy=()=>KFN[KF.i].m.every(k=>MDL[k]);
const kfClr=()=>{E=[];SEA=[];SHO=[];TLG=[];ARR=[];RNGS=[];ROK=[];CR=[];BLT=[];TRL=[];WBL=[];W.fl=[];W.prl=[];W.hnd=[];W.bo=null;KF.fr=[];KF.cr=[];KF.sf=null;KF.lo=0;$('bo').className=''};
const kfGo=(i,o={})=>{$('bk').className='on';me.inv=3;phase='go';SFX.zip(.4);later(.36,()=>{for(const l of LAT)l.t=1e9;const ne=!W.cave;if(ne){wSave();W.cave={fort:1,n:'',x:0,z:0}}kfClr();Object.assign(KF,{i,wi:-1,t:0,st:'in',lit:0,sc:0,hz:4,vl:[],k:null,q2:o.q||0,q3:o.q||0,hn:0,lv:min([30,31,32,33,35][i],SV.tsv?lvl()+[0,0,1,1,2][i]:99)});W.cave.n=RM['f'+i].n;kfLoad(i);buildRoom('f'+i);uFrame();FV.k=0;pHide();me.x=0;me.z=i>3?7.2:5.4;me.yaw=PI;me.vx=me.vz=0;cx=0;cz=me.z;me.lk=0;setSt('free',10);$('bk').className='';$('zb').className='on fo';$('wv').textContent='Étage '+(i+1)+' sur 5';phase='fight';me.inv=1.5;if(i>3)KF.k={x:0,z:-6.1,y:.78,m:'sit',sp:SP0(),t:0};wObj();banner(RM['f'+i].n,'Étage '+(i+1)+' sur 5');if(KFN[i].hi&&st_('kf'+i))later(1.3,()=>say(KFN[i].hi))})};
const kfOut=(m)=>{$('bk').className='on';me.inv=3;phase='go';later(.36,()=>{for(const l of LAT)l.t=1e9;kfClr();KF.st='';KF.k=null;KF.vl=[];W.cave=null;EV=0;if(kfRs())m=()=>later(.8,()=>banner('Essai terminé','Ta vraie partie n\'a pas bougé'));buildRoom('w');uFrame();me.x=PLZ[0]+4-RO[RGi][0];me.z=PLZ[1]-14-RO[RGi][1];cx=me.x;cz=me.z;me.vx=me.vz=0;me.yaw=0;Z.po=3;potUI();me.hp=mxH();hpUI();if(FV.p)FV.p.h=99;$('zb').className='on wo';W.mk=[999,999];W.rg='';W.ob_=null;mdStep();wNear(1);setSt('free',10);phase='fight';$('bk').className='';wObj();wMini();wSave();m&&m()})};
const kfBack=()=>{const i=KF.i>3?4:KF.i>2?3:0;Z.po=3;potUI();const q=KF.q2;later(.01,()=>kfGo(i,{q}));later(.9,()=>flashMsg('Tes potions sont pleines'))};
// essai : on joue sur une copie, la vraie partie revient telle quelle à la sortie
const kfTst=()=>KTEST&&fortN()<3;
const kfSv=()=>{if(SV.tsv)return;wSave();delete SV.tsv;SV.tsv=JSON.stringify(SV);save()};
const kfRs=()=>{if(!SV.tsv)return 0;const d=JSON.parse(SV.tsv);for(const k in SV)delete SV[k];Object.assign(SV,d);SV.wd=WWD[RGi]();KF.tg=0;save();setCls(KL.k);pgUI();return 1};
const kfTGo=(i,g)=>{wShut();kfSv();KF.tg=g;kfGo(i)};
// la porte de la forteresse, quand les trois sceaux sont tombés
const kfGate=()=>{if(kfTst()){vlBox('Essai de la forteresse','La porte est ouverte juste pour toi. Les démons sont à ton niveau, et ta vraie partie ne bouge pas.',[{ic:vIc('fo'),hot:1,n:'Monter les 5 étages',d:'Depuis le hall des lanternes',go:()=>kfTGo(0,0)},{ic:vIc('ep'),n:'Le roi, fin triste',d:'Seul au trône',go:()=>kfTGo(4,0)},{ic:vIc('ep'),n:'Le roi, fin heureuse',d:'Les villages viennent t\'aider',go:()=>kfTGo(4,1)}]);return}if(st_('k_o')){const v=kfV();say([['ko','Les trois sceaux sont brisés. Il t\'attend, tout en haut.'],['ko',kfOk()?'Et écoute, derrière toi : les villages chantent. Ils ne te laisseront pas seul.':'Mais ne monte pas seul, Ashes. Si un village revit dans chaque région, et si tu écoutes leurs récits, les habitants viendront.'],['h','Et si je monte quand même ?'],['ko','Alors l\'histoire finira autrement. Tu pourras toujours revenir.']],()=>kfGate());return}
 const v=kfV(),f=SV.fo||0,L=[];if(f>0)L.push({ic:vIc('ep'),hot:1,n:f>3?'Aller au trône':'Reprendre à l\'étage 4',d:f>3?'Affronter le roi':'La table de l\'Assemblée',off:0,go:()=>{wShut();kfGo(f>3?4:3)}});L.push({ic:vIc('fo'),hot:!f,n:f?'Recommencer en bas':'Entrer dans la forteresse',d:'Cinq étages. Niveau 30 conseillé',go:()=>{wShut();kfGo(0)}});
 vlBox('La forteresse du roi',(kfOk()?'Les villages sont prêts : ils viendront t\'aider.':'Pour que les villages viennent t\'aider : un village entièrement rebâti par région ('+v.filter(n=>n>0).length+' / 3) et '+KF_R+' récits écoutés ('+min(KF_R,kfR())+' / '+KF_R+').'),L)};
const kfGoal=()=>{const o={x:0,z:BN.z0},n=KFN[KF.i].wv.length;return KF.i>3?KF.vl.length?['Brise le masque',o,'Suis la lumière des lanternes','fr']:['Affronte le roi',o,'','fr']:KF.st==='open'?['Prends l\'escalier',o,'','fr']:[KF.i>2?'Fais taire les trois ombres':'Purifie l\'étage',o,(KF.i>2?'Ombre ':'Vague ')+clamp(KF.wi+1,1,n)+' / '+n,'fr']};
const kfWave=()=>{const F=KFN[KF.i],w=++KF.wi;KF.st='w';if(w<F.wv.length)wObj();if(w>=F.wv.length){kfDone();return}const L=F.wv[w];
 if(L[0][0]==='*'){const k=L[0].slice(1);if(k==='rk'){KF.st='talk';return}if(k==='ki')kfRk();const s=KSH[k],T0=ET[s[0]],e=kfMk(s[0],{ga:-6.2,mo:3.8,ki:6.4}[k],-2.2);e.T_={...T0,hp:Math.round(T0.hp*s[3]),po:T0.po*.7};e.hp=e.T_.hp;Object.assign(e,{wb:{k,n:s[1],col:s[2],nr:1,ob:1,rt:''},cd:1.4,dcd:2});banner(s[1],(w+1)+' sur 3');SFX.roar(1);return}
 const n=L.length;L.forEach((k0,i)=>{const k=ET[k0]?k0:'imp',a=i/n*TAU+rnd(.6),m=ET[k];let x=sin(a)*6.2,z=1.2+cos(a)*3.2;if(hypot(x-me.x,z-me.z)<3)x=me.x>0?-6:6;kfMk(MDL[m.m]?k:'imp',clamp(x,-8.6,8.6),clamp(z,-2.4,5.6),{dl:.15+i*.16})});if(w)banner(w===F.wv.length-1?'Dernière vague':'Vague '+(w+1),'')};
const kfDone=()=>{KF.st='open';KF.up=0;SFX.super();const c=120+KF.i*60;SV.co+=c;wXp(260+KF.i*120);me.hp=min(mxH(),me.hp+mxH()*.35);hpUI();if(KF.i===2){SV.fo=max(SV.fo||0,3);Z.po=3;potUI()}else if(KF.i===3){SV.fo=4;Z.po=3;potUI()}save();pgUI();wObj();banner(KF.i===3?'Le trône t\'attend':'Étage purifié',KF.i>1?'Point de reprise. Tes potions sont pleines':'+'+c+' pièces, l\'escalier est ouvert')};
const kfKill=e=>{if(e.k==='rk'){kfFall(e);return}if(e.k==='mq'){kfWin(e);return}if(KF.i<1){KF.lit=min(KFL.length*2.2,KF.lit+1);const p=KFL[min(KFL.length-1,floor(KF.lit/2.2))];ring(p[0],.06,p[1],2.2,[1,.7,.3],.5,.12)}};
const kfStep=dt=>{W.hl=KF.lv;KF.t+=dt;if(me.st!=='dead')SV.wd.t+=dt;me.x=clamp(me.x,BN.x0,BN.x1);if(KF.vl.length)me.z=min(me.z,6.5);
 for(const f of W.fl){f.t+=dt;if(!f.hi&&f.t>=f.d){f.hi=1;SFX.boom(.3);shk=max(shk,.25);burst(f.x,f.z,1.5,[.25,.65,1.3]);if(hypot(me.x-f.x,me.z-f.z)<f.r)hitMe(f.dg,f.x,f.z,{any:1})}}W.fl=W.fl.filter(f=>f.t<f.d+.6);
 kfHz(dt);const F=KFN[KF.i],lv=E.some(e=>alive(e));
 if(KF.st==='in'){if(KF.t>(KF.i>3?1.0:2.0)&&kfRdy()&&!DL)kfWave()}
 else if(KF.st==='w'){if(!lv&&E.length>=0&&(KF.nx+=dt)>1.1){KF.nx=0;kfWave()}else if(lv)KF.nx=0}
 else if(KF.st==='talk'){if(me.z<4.4||KF.t>7){KF.st='t2';kfMeet()}}
 else if(KF.st==='open'){KF.up=min(1,KF.up+dt*1.2);const o={x:0,z:BN.z0+.1};if(hypot(me.x-o.x,me.z-o.z)<1.5&&me.st!=='dead'){SFX.dash(1);kfGo(KF.i+1);return}ptrPut({x:0,z:BN.z0-1},'fr')}
 if(KF.st!=='open')pHide();
 // danger propre à chaque étage
 if(KF.st==='w'&&lv&&me.st!=='dead'&&(KF.hz-=dt)<0){if(KF.i===1){KF.hz=rnd(5.2,3.8);const L=[...KFM].sort((a,b)=>abs(a-me.x)-abs(b-me.x)),x=L[Math.random()<.7?0:1];SFX.charge(.8);for(let i=0;i<6;i++)later(i*.10,()=>wFire({col:[1,.42,.12]},x+(me.x-x)*.5*i/5,BN.z0+.6+i*1.55,.95,1.25,14))}else if(KF.i===2){KF.hz=rnd(8.5,6.5);kfFront(null,{d:1.35,dg:17})}}
 // barre du boss
 const b=E.filter(e=>alive(e)&&(e.wb||e.T_.big)&&e.t>0)[0];if(b!==W.bo){$('bo').className=b?'on':'';if(b)$('bn').textContent=b.wb?b.wb.n:b.T_.n;W.bo=b||null}if(b)$('bh').style.transform='scaleX('+max(0,b.hp/b.T_.hp)+')'};
const kfHz=dt=>{for(const f of KF.fr){f.t+=dt;if(f.t<0)continue;if(!f.on){f.on=1;SFX.boom(.35);shk=max(shk,.3)}f.z+=f.v*dt;if(!f.h&&abs(me.x-f.x)<f.w+.1&&abs(me.z-f.z)<.75&&!me.sj){const r=hitMe(f.dg,me.x,me.z-1,{any:1});if(r)f.h=1}}KF.fr=KF.fr.filter(f=>f.z<BN.z1+1.4);if(KF.sf&&(KF.sf.t+=dt)>KF.sf.d)KF.sf=null;
 for(const c of KF.cr){c.t+=dt;c.x+=sin(c.a)*c.v*dt;c.z+=cos(c.a)*c.v*dt;if(c.own){const o=E.find(o=>alive(o)&&hypot(o.x-c.x,o.z-c.z)<1.3+o.T_.r);if(o){c.t=9;hitE(o,{dm:9,hv:.6,q:1,nor:1})}continue}const dx=me.x-c.x,dz=me.z-c.z,f=dx*sin(c.a)+dz*cos(c.a),s=dx*cos(c.a)-dz*sin(c.a);if(abs(f)<.55&&abs(s)<1.35){const r=hitMe(c.dg,c.x-sin(c.a),c.z-cos(c.a),{any:1});if(r===2){c.a=c.e&&alive(c.e)?atan2(c.e.x-c.x,c.e.z-c.z):c.a+PI;c.own=1;c.v*=1.3;c.t=0}else if(r)c.t=9}}KF.cr=KF.cr.filter(c=>c.t<1.7&&abs(c.x)<13&&c.z>-7&&c.z<10);
 for(const v of KF.vl){v.t+=dt;v.up=max(0,(v.up||0)-dt);const dx=v.tx-v.x,dz=v.tz-v.z,l=hypot(dx,dz);v.mv=l>.1?1:0;if(l>.1&&v.t>0){v.x+=dx/l*min(l,2.3*dt);v.z+=dz/l*min(l,2.3*dt);v.yaw=atan2(dx,dz);v.ph+=dt*7}else v.yaw+=angd(v.yaw,v.f??PI)*min(1,dt*5)}};
// --- dessin
const kfDraw=()=>{const dt=min(.05,KF.dt_?T-KF.dt_:0);KF.dt_=T;wFlD();
 // lanternes du hall
 if(KF.i<1)KFL.forEach((p,i)=>{const k=clamp(KF.lit/2.2-i+(KF.st==='open'?9:0),0,1);if(k<=0)return;part(trs(p[0],2.24,p[1]),LSP,0,0,0,.45,.58,.45,[1,.66,.28],.85);bill(Q1,[p[0],2.24,p[1]+.2],2.4,2.4,0,[1,.55,.2],.55*k,0);quad(Q1,[p[0],.05,p[1]],[2.6,0,0],[0,0,2.6],[1,.6,.25],.35*k,0)});
 if(KF.i<1){const k=KF.st==='open'?1:clamp(KF.lit/13,0,1);RMA[0]=RM.f0.a[0]+.22*k;RMA[1]=RM.f0.a[1]+.13*k}
 // porte du fond
 if(KF.i<4){const z=BZ+.42,o=KF.st==='open'?KF.up:0;if(o<1)for(const s of[-1,1])for(let k=0;k<4;k++)part(trs(s*(.32+k%2*.66)*(1),1.55+o*2.9,z,0,0,0),LCY,0,0,0,.07,2.9*(1-o*.7),.07,H('#6d6478'),2);if(o>0){bill(Q1,[0,1.4,z-.1],1.7,1.9,0,[1,.75,.4],.8*o,0);quad(Q1,[0,.05,BN.z0+.9],[1.5,0,0],[0,0,1.5],[1,.8,.4],.8*o,2,.08);for(let i=0;i<3;i++){const u=(T*.9+i/3)%1;quad(Q1,[0,.06,BN.z0+3.4-u*2.2],[.34,0,0],[0,0,-.26],[1,.8,.4],sin(u*PI)*o,16)}}}
 // front d'eau
 for(const f of KF.fr){if(f.t<0)continue;const n=4;part(trs(f.x,.45,f.z-.45,.35,0,0),BOX,0,0,0,f.w*2,1.0,.5,H('#2f86b4'),0);part(trs(f.x,.30,f.z-.12,.6,0,0),BOX,0,0,0,f.w*2,.7,.3,H('#6fc4e0'),0);for(let i=0;i<n;i++)bill(Q1,[f.x+(i/(n-1)-.5)*f.w*1.7,1.12+.12*sin(T*14+i),f.z+.12],.74,.70,0,WH,1,6,i&1);if(Math.random()<.7)P({x:f.x+rnd(f.w,-f.w),y:.6,z:f.z,vx:rnd(1,-1),vy:rnd(4,1.5),vz:rnd(5,2),g:-12,d:.5,s0:.14,s1:.03,k:0,c:[.7,1,1.1]})}
 if(KF.sf){const a=min(1,KF.sf.t*4),c=KF.vl.length?[1,.72,.32]:[.45,1.1,1.0];quad(Q1,[KF.sf.x,.055,(BN.z0+BN.z1)/2],[KF.sf.w*.96,0,0],[0,0,(BN.z1-BN.z0)/2],c,.34*a,4);for(let i=0;i<3;i++)quad(Q1,[KF.sf.x,.06,me.z-1.6+i*1.4],[.42,0,0],[0,0,.32],c,.9*a*(.6+.4*sin(T*9-i)),2,.14)}
 // croissants d'eau
 for(const c of KF.cr){const S_=sin(c.a),C_=cos(c.a),k=min(1,c.t*8),cl=c.own?G1:KF.i>3&&E.some(e=>e.ph_===2)?[1,.3,.45]:[.40,1.0,1.15];for(let j=-4;j<=4;j++){const b=j*.30,f=.35-j*j*.045,x=c.x+C_*b+S_*f,z=c.z-S_*b+C_*f;quad(Q1,[x,.85,z],[C_*.24,0,-S_*.24],[0,(.75-abs(j)*.12)*k,0],cl,1,4);quad(Q1,[x,.85,z],[C_*.17,0,-S_*.17],[0,(.42-abs(j)*.07)*k,0],[1.4,1.5,1.5],1,4)}quad(Q1,[c.x,.06,c.z],[C_*1.4,0,-S_*1.4],[S_*.5,0,C_*.5],cl,.7,4);if(Math.random()<.5)drops(c.x,.5,c.z,1,3)}
 // le roi assis, ou à genoux
 if(KF.k&&MDL.rk){const k=KF.k;k.t+=dt;const s=ET.rk.sz,q=k.m==='sit'?kfSit:mixP(kfKn,kfKn,0);q[6]=(k.m==='sit'?.12:.40)+.03*sin(T*1.6);const b=solve(q,k.sp,CHR.rk),M=trs(k.x,k.y||0,k.z,0,k.yaw||0,0,s,s,s);pdr(MDL.rk,M,{B:packB(b.M),dis:k.d_||0,gw:k.m==='sit'?null:[.3,.8,1,.18]});if(k.m==='sit'){const Wm=trs(k.x+1.62,1.95,k.z+.55,.0,0,PI,s*.9,s*.9,s*.9);pdr(MDL.ka,mul(Wm,RT(-PI/2,0,0)),{gw:[.36,.95,1.1,.5]})}}
 // habitants et leurs lanternes
 for(const v of KF.vl){if(v.t<0)continue;const u=v.up>0?1:.35+.1*sin(T*2+v.i),M=trs(v.x,abs(sin(v.ph))*.06*v.mv,v.z,0,v.yaw,0,1.12*v.s,1.12*v.s,1.12*v.s);habB(M,v,v.mv?.5*sin(v.ph):.15,1.6+u,v.mv);quad(Q1,[v.x,.04,v.z],[.45,0,0],[0,0,.4],[0,0,0],.6,17);const p=xf(M,.36,1.25+u*.55,.35);part(trs(...p),LSP,0,0,0,.20,.27,.20,[1,.68,.30],.9);part(trs(p[0],p[1]+.26,p[2]),LCY,0,0,0,.10,.05,.10,INK,0);bill(Q1,p,v.up>0?2.0:1.1,v.up>0?2.0:1.1,0,[1,.6,.25],.6,0)}
 if(KF.i>3){for(let i=0;i<9;i++){const x=-10+i*2.5+.4*sin(T*.7+i),k=E.some(e=>e.ph_>2||e.k==='mq')?1:0;bill(Q1,[x,5.9+.12*sin(T*2+i)+k*.4,-6.7],1.05,.8,.15*sin(T+i),WH,1,6,i&1);if(k&&Math.random()<.12)P({x,y:5.6,z:-6.3,vx:rnd(1,-1),vy:0,vz:rnd(3,1),g:-9,d:1.1,s0:.16,s1:.05,k:0,c:[.8,1,1.1]})}}
 if(KF.lan)for(const l of KF.lan){const u=l.t+=dt;if(u<0)continue;const y=1+u*l.v,x=l.x+.4*sin(u*.8+l.r),z=l.z-u*.35;if(y>11)continue;part(trs(x,y,z,.1*sin(u+l.r)),LSP,0,0,0,.24,.32,.24,[1,.68,.30],.9);bill(Q1,[x,y,z],1.1,1.1,0,[1,.6,.25],.55,0)}};
// --- face au roi
const kfMeet=()=>{const go=()=>{const k=KF.k;KF.k=null;KF.st='w';KF.wi=0;kfPt(0,-5,30,FOC);SFX.roar(1);shk=.8;const e=kfMk('rk',0,-2.4,{wb:kfB_,dl:0});kfB_.n='Le roi des démons';kfB_.col=[.36,.95,1.1];Object.assign(e,{cd:1.4,dcd:1.6,sx:3,yaw:0});if(KF.q2){KF.q2=KF.q3=1}};
 if(!st_('k_m')||KF.q2){bossIn('rk',go);return}
 say([['rk','Trois sièges vides. Et te voilà, avec ma corde et mon sabre.'],['h','Descends de ce trône.'],['rk','Tu crois que je règne ? Regarde derrière moi. Cette vague devait tout noyer. Depuis trois cents ans, je la retiens.'],['h','Et les démons ?'],['rk','Ce qui passe entre mes doigts. Le masque m\'aide à tenir. Et chaque nuit, il me prend un peu plus.'],['h','Alors laisse-moi t\'enlever ça.'],['rk','Si tu y arrives… quelqu\'un devra prendre ma place. Montre-moi que tu en es capable.']],()=>bossIn('rk',go))};
const kfFall=e=>{const x=clamp(e.x,-8,8),z=clamp(e.z,-1.5,4);KF.st='end';TLG=[];KF.fr=[];KF.cr=[];RNGS=[];W.fl=[];e.rm=1;$('bo').className='';SFX.super();dark();slow=1.6;shk=1;for(const o of E)if(o!==e)o.rm=1;later(.05,()=>{E=E.filter(o=>!o.rm);KF.k={x,z,yaw:atan2(me.x-x,me.z-z),m:'kn',sp:e.sp||SP0(),t:0};kfPt(x,z,40,FOC);foamRing(x,z,3,16,.7)});me.inv=99;SV.fo=4;save();
 later(2.0,()=>say([['rk','Enfin… Il se tait.'],['h','Le masque est fendu.'],['rk','Écoute. Tu entends ? Plus personne ne la tient.']],()=>{shk=1;SFX.boom(1);noise(60,240,2.4,.7,.6,'lowpass');later(.8,()=>kfOk()?kfGood():kfSad())}))};
// --- fin triste : Ashes prend le masque
const kfSad=()=>{say([['rk','Les lanternes en bas sont encore éteintes. Personne ne viendra.'],['h','Alors c\'est à moi.'],['rk','Ne fais pas ça. Tu sais ce qu\'il en coûte.'],['h','Je sais. Donne-moi le masque.']],()=>{$('bk').className='on';phase='go';later(.5,()=>{KF.k=null;KF.th=1;EV=60;me.x=0;me.z=-6.05;me.h=.78;me.yaw=0;me.vx=me.vz=0;me.inv=99;setSt('sit',10);cx=0;cz=-3;KF.cam=.001;$('bk').className='';document.body.classList.add('fly');SFX.charge(1);later(2.6,()=>kfCard('Le nouveau roi',['Ashes mit le masque. La vague s\'arrêta.','Les villages dormirent en paix, cette nuit-là, et toutes les nuits d\'après.','Personne ne sut qui tenait la mer.'],SV.hs.fin1?0:2,()=>{SV.hs.fin1=1;SV.fin=max(SV.fin||0,1);save();kfOut(()=>later(.8,()=>say([['ko','Ashes ! Ce n\'était qu\'un rêve… ou un avertissement.'],['ko','Il a voulu tenir la vague tout seul. Toi, tu n\'es pas obligé.'],['h','Comment je les fais venir ?'],['ko','Un village entièrement rebâti dans chaque région, et '+KF_R+' récits écoutés. Puis reviens au trône.']])))}))})})};
// --- bonne fin : tout le monde monte, une lanterne à la main
const kfVl=()=>{KF.vl=[];for(let i=0;i<8;i++){const x=(i-3.5)*2.5;KF.vl.push({i,x:(i-3.5)*.7,z:9.6+.5*(i%3),tx:x,tz:7.7+.35*(i&1),yaw:PI,f:PI,t:-i*.12,ph:i,s:i===3||i===6?.72:1,c:(i*5+1)%6,k:'',mv:0})}};
const kfGood=()=>{kfVl();SFX.super();me.x=clamp(me.x,-3,3);later(1.4,()=>say([['ko','Ashes ! On est là ! Tous !'],['h','Vous êtes montés… jusqu\'ici ?'],['v1','Cette lanterne est à moi. Dedans, il y a mon fils. J\'avais donné ce chagrin à la rivière.'],['v1','Je le reprends. C\'est tout ce qui me reste de lui.'],['v2','La peur de ma dernière bataille. Elle est lourde. Mais elle est à moi.'],['v3','Et moi, ma honte d\'avoir jeté la sienne.'],['rk','Ils… les reprennent ? Alors elle peut fondre. Elle peut enfin fondre…'],['mq','NON. ELLE EST À MOI. TOUT EST À MOI.'],['h','Tu n\'as plus personne derrière qui te cacher.']],()=>{KF.st='w';KF.wi=0;kfPt(KF.k?.x||0,KF.k?.z||0,40,FOC);if(KF.k)KF.k.d=1;later(.1,()=>KF.k=null);SFX.roar(1);shk=1;dark();me.inv=2;me.hp=mxH();hpUI();Z.po=3;potUI();const e=kfMk('mq',0,-2.6,{wb:kfQ_,dl:0});e.sx=2;wObj();banner('La Grande Vague','Suis la lumière des lanternes')}))};
const kfWin=e=>{const x=e.x,z=e.z;KF.st='end';KF.fr=[];KF.cr=[];TLG=[];RNGS=[];W.fl=[];KF.sf=null;$('bo').className='';me.inv=99;slow=2.2;shk=1;SFX.super();SFX.crack(1);SFX.boom(1);for(const o of E)if(o!==e&&alive(o)){o.hp=0;later(.2,()=>{if(alive(o))killE(o,rnd(6),0,1)})}for(let i=0;i<46;i++)P({x,y:2.3,z,vx:rnd(9,-9),vy:rnd(8,-1),vz:rnd(9,-3),g:-9,d:rnd(1.6,.7),s0:.22,s1:.05,k:i%3?0:4,c:i&1?[1,.95,.85]:[.5,1.1,1.2]});star(x,2.3,z,4,[1,1,.95],.5);foamRing(x,z,4,22,.9);
 KF.lan=[];for(let i=0;i<40;i++)KF.lan.push({x:rnd(10,-10),z:rnd(8,-4),v:rnd(1.1,.6),t:-1.5-rnd(6),r:rnd(6)});for(const v of KF.vl)v.up=99;
 later(3.4,()=>say([['h','C\'est fini. Il est brisé.'],['ko','Regarde… les lanternes. Elles montent, cette fois.'],['v1','Elles sont légères. Il n\'y a plus que de la lumière dedans.'],['h','La mer peut dormir. On porte chacun la nôtre.']],()=>{document.body.classList.add('fly');KF.cam=.001;later(2.4,()=>kfCard('Les lanternes',['Le masque se brisa, et la vague retomba comme une pluie d\'été.','Chaque été, les villages posent encore des lanternes sur la rivière. Mais maintenant, chacun attend la sienne, et la ramène à la maison.','On dit qu\'un samouraï veille au bord de l\'eau. Il n\'est jamais seul.'],SV.hs.fin2?0:5,()=>{const f=!SV.hs.fin2;SV.hs.fin2=1;SV.fin=2;save();KF.lan=null;kfOut(()=>later(.9,()=>{banner('Le monde est libre','Merci, Ashes');if(f)later(3,()=>say([['ko','Il reste des coins sombres : les Grandes Peines, l\'arène, le portail maudit. Mais ce soir… profite.']]))}))}))}))};
// carton de fin
{const e=document.createElement('div');e.id='fi';e.className='ov';document.body.append(e)}
const kfCard=(t,L,pt,end)=>{phase='go';const e=$('fi');e.innerHTML=`<small>Fin</small><h2>${esc(t)}</h2>${L.map((l,i)=>`<p style="animation-delay:${.5+i*1.1}s">${esc(l)}</p>`).join('')}${pt?`<b style="animation-delay:${.6+L.length*1.1}s">+${pt} points de compétence, +${pt*300} pièces</b>`:''}<button class="go" style="animation-delay:${.9+L.length*1.1}s">Continuer</button>`;show('fi',1);hold=0;jend();const id=T;e.querySelector('button').onclick=()=>{if(!isOn('fi'))return;show('fi',0);document.body.classList.remove('fly');KF.cam=0;KF.th=0;me.h=0;EV=0;me.inv=2;if(pt){SV.wd.pt=(SV.wd.pt||0)+pt;SV.co+=pt*300;pgUI()}SFX.super();end()}};
const kfCam=(tgt,dt)=>{if(!W.cave?.fort)return;if(KF.i>3){const p=CH>CW*1.05,k=sst(7.5,0,me.z)*.6+.4;tgt[1]+=(p?1.5:1.0)*k;tgt[2]-=(p?2.2:1.4)*k;eye[2]+=(p?1.5:.8)*k;eye[1]+=.3*k}if(!(KF.cam>0))return;const u=KF.cam=min(1,KF.cam+dt*.28),k=sst(0,1,u),p=CH>CW*1.05,E_=KF.th?[0,2.6,p?1.6:-.4]:[0,3.4,p?12.5:11],T_=KF.th?[0,p?.55:1.3,-6]:[0,p?3.6:3.8,-4];for(let i=0;i<3;i++){eye[i]=lerp(eye[i],E_[i],k);tgt[i]=lerp(tgt[i],T_[i],k)}};
