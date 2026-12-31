// Le monde ouvert : carte peinte, objets chargés autour du héros, camps, coffres, sanctuaires, village, boss qui rôdent
let WLD=0,WRET=0;
const wNew=o=>({c:[],s:[],v:0,vg:[],b:{},pt:0,f:'',ls:0,px:0,pz:0,t:0,cv:[],hi:{},...(o||{})});SV.w1=wNew(Object.keys(SV.w1).length?SV.w1:SV.wd);SV.w2=wNew({q:{},qd:[],vl:[0,0],cg:[],tl:[],it:[],sl:[],ver:2,...SV.w2});SV.wd=SV.w1;
// régions : tout ce qui change d'une région à l'autre est rangé ici
let RGi=0;const RGN=[{},{},{}],G_=()=>RGN[RGi];
const WN=416,WS=208,W0=-104,WC=WS/WN;// grille de la carte peinte : 0,5 m
const W={path:null,eau:null,dal:null,fleur:null,ob:[],gr:new Map,mk:[999,999],cp:[],lt:0,near:0,rg:'',po:3,fog:null,bs:[],fl:[],esp:[]};
// --- champs : distance au bord, en mètres (positif dedans)
const wIdx=(x,z)=>[clamp((x-W0)/WC-.5,0,WN-1.001),clamp((z-W0)/WC-.5,0,WN-1.001)],
 wF=(F,x,z)=>{if(W.cave?.fort)return -9;if(F.u&&!W.cave&&(x<-100||x>100||z<-100||z>100))return uAt(UF[F.u],x+RO[F.r][0],z+RO[F.r][1]);const[a,b]=wIdx(x,z),i=a|0,j=b|0,u=a-i,v=b-j,k=j*WN+i;return(F[k]*(1-u)+F[k+1]*u)*(1-v)+(F[k+WN]*(1-u)+F[k+WN+1]*u)*v};
const wLine=(F,P,w,M=6)=>{if(W.PR&&F===W.path)W.PR.push(P);for(let s=1;s<P.length;s++){const[ax,az,aw]=P[s-1],[bx,bz,bw]=P[s],dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1,m=w+M,i0=floor((min(ax,bx)-m-W0)/WC),i1=Math.ceil((max(ax,bx)+m-W0)/WC),j0=floor((min(az,bz)-m-W0)/WC),j1=Math.ceil((max(az,bz)+m-W0)/WC);for(let j=max(0,j0);j<=min(WN-1,j1);j++)for(let i=max(0,i0);i<=min(WN-1,i1);i++){const x=W0+(i+.5)*WC,z=W0+(j+.5)*WC,t=clamp(((x-ax)*dx+(z-az)*dz)/L,0,1),d=hypot(x-ax-dx*t,z-az-dz*t),q=lerp(aw||w,bw||w,t)-d,k=j*WN+i;if(q>F[k])F[k]=q}}},
 wDisc=(F,x,z,rx,rz=rx,M=6)=>{for(let j=0;j<WN;j++){const b=W0+(j+.5)*WC-z;if(abs(b)>rz+M)continue;for(let i=0;i<WN;i++){const a=W0+(i+.5)*WC-x;if(abs(a)>rx+M)continue;const r=hypot(a/rx,b/rz),q=(1-r)*min(rx,rz),k=j*WN+i;if(q>F[k])F[k]=q}}};
// courbe douce passant par les points
const wCurve=(P,n=6)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,q=[0,1,2].map(j=>b[j]===undefined?undefined:.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t));o.push(q)}}o.push(P[P.length-1]);return o};
// --- objets : un modèle enregistré une fois, recopié là où il faut
const WT={};
const wRec=f=>{const keep=STA,s0=sd,tmp={stat:1,g:keep.g.map(()=>({n:0,cap:900,data:new Float32Array(14400)}))};STA=tmp;f();const d=tmp.g.map(g=>g.n?g.data.slice(0,g.n*16):null);STA=keep;sd=s0;return d};
const wTpl=(k,n,f)=>{WT[k]=Array.from({length:n},(_,i)=>wRec(()=>{sd=977+i*131+k.length*17;f(i)}))};
const wKey=(x,z)=>(floor(z/8)+64)*256+floor(x/8)+64;
const wPut=(o)=>{const k=wKey(o.x,o.z);(W.gr.get(k)||W.gr.set(k,[]).get(k)).push(o);return o};
const wAdd=(k,x,z,o=0,ex)=>wPut({x,z,d:WT[k][Math.floor(sr(WT[k].length-.001))],o,...(ex||{})}),wOne=(x,z,f,o,ex)=>wPut({x,z,d:wRec(f),o,abs:1,...(ex||{})});
const wCellsG=(G,x0,x1,z0,z1,f)=>{for(let j=floor(z0/8);j<=floor(z1/8);j++)for(let i=floor(x0/8);i<=floor(x1/8);i++){const L=G.get((j+64)*256+i+64);if(L)for(const o of L)f(o)}},wCells=(x0,x1,z0,z1,f)=>wCellsG(W.gr,x0,x1,z0,z1,f);
const hsh=(i,j,k=0)=>{const v=sin(i*127.1+j*311.7+k*74.7)*43758.5;return v-floor(v)};
const wBlit=(d,x,z)=>{for(let i=0;i<d.length;i++){const a=d[i];if(!a)continue;const g=STA.g[i],n=a.length/16;if(g.n+n>g.cap)continue;const D=g.data;D.set(a,g.n*16);if(x||z)for(let q=0;q<n;q++){const o=(g.n+q)*16;D[o+12]+=x;D[o+14]+=z}g.n+=n}};
// herbes : chaque touffe est choisie une fois, puis retenue
const hrC=new Map;let hrK='';const hrN=(i,j,q,X1,Z1,ub,a0)=>{const h=hsh(i,j);if(h>.66)return 0;const wx=(i+hsh(i,j,1))*q,wz=(j+hsh(i,j,2))*q,x=wx-X1,z=wz-Z1;let g=a0;if(ub){if(!uIn(wx,wz,4))return 0;const b=uB(wx,wz),e=hsh(i,j,5);if(b[2]>.35+.4*e)return 0;g=b[0]>.22+.56*e?1:b[1]>.22+.56*e?2:0}else if(x<-99||x>99||z<-99||z>99)return 0;if(wF(W.path,x,z)>-.5||wF(W.eau,x,z)>-.7||wF(W.dal,x,z)>-.4)return 0;const K=RGN[g].hb,k=wF(W.fleur,x,z)>0&&h<.13?K[1]:h>.60?K[2]:K[0];return[WT[k][floor(hsh(i,j,3)*WT[k].length)],x,z]};
const wNear=fc=>{if(W.cave?.fort)return;if(!fc&&hypot(cx-W.mk[0],cz-W.mk[1])<2.2&&abs(FV.k-(W.mk[2]||0))<.12)return;W.mk=[cx,cz,FV.k];const por=CH>CW,hx=DV.d?30:(por?13.5:20)+7*FV.k,zu=DV.d?30:(por?25:23)+20*FV.k,zd=DV.d?30:por?13:11.5,wr=DV.d?34:26;if(DV.d&&fc)DV.dirty();for(const g of STA.g)g.n=0;FLM.length=CD.length=OBS.length=0;const L=[],a0=RGi,wd0=SV.wd,mx=me.x,mz=me.z,X0=RO[a0][0],Z0=RO[a0][1];
 // les régions voisines sont posées à côté, dans le repère de la région active
 for(let r=0;r<4;r++){const G=r===a0?W.gr:W.cave?null:r===3?UF.gr:RGN[r].S?.gr;if(!G||r!==a0&&!UF.ok)continue;const dx=RO[r][0]-X0,dz=RO[r][1]-Z0,x_=cx-dx,z_=cz-dz;if(r<3&&!W.cave&&(abs(x_)>140||abs(z_)>140))continue;if(r===3&&hypot(x_-PLZ[0],z_-PLZ[1]+20)>95)continue;
  if(r<3&&r!==a0){RGi=r;SV.wd=WWD[r]()}me.x=mx-dx;me.z=mz-dz;try{wCellsG(G,x_-wr,x_+wr,z_-32-20*FV.k,z_+wr-6,o=>{if(r<3&&!W.cave&&(o.x>106||o.x<-106))return;if(o.q&&!o.q())return;const ax=o.x-x_,az=o.z-z_,m=o.big||0;if(o.o&&abs(ax)<24&&abs(az)<24)OBS.push([o.x+dx,o.z+dz,o.o]);if(o.os&&abs(ax)<28+m&&abs(az)<28+m)for(const q of o.os)OBS.push(dx||dz?[q[0]+dx,q[1]+dz,q[2]]:q);if(abs(ax)>hx+m||az<-zu-m||az>zd+m)return;DV.d||wBlit(o.d,(o.abs?0:o.x)+dx,(o.abs?0:o.z)+dz);if(o.l)L.push([hypot(ax,az+2),dx||dz?[o.l[0]+dx,o.l[1],o.l[2]+dz,...o.l.slice(3)]:o.l]);if(o.fl)FLM.push([o.x+dx,o.z+dz,o.x,o.fl===1?null:o.fl])})}finally{RGi=a0;SV.wd=wd0;me.x=mx;me.z=mz}}
 // herbes hautes semées à la volée, toujours aux mêmes endroits du monde ; leur sorte suit le décor
 const q=1.7,X1=W.cave?0:X0,Z1=W.cave?0:Z0,ub=!W.cave&&UF.ok;{const k=a0+'|'+(W.cave?W.cave.k||W.cave.id||1:0)+'|'+ub+'|'+(W.path?.length||0);if(k!==hrK||fc||hrC.size>24000){hrK=k;hrC.clear()}}if(!DV.d)for(let j=floor((cz+Z1-zu)/q);j<=(cz+Z1+zd)/q;j++)for(let i=floor((cx+X1-hx)/q);i<=(cx+X1+hx)/q;i++){const ck=i*8192+j;let ce=hrC.get(ck);if(ce===undefined)hrC.set(ck,ce=hrN(i,j,q,X1,Z1,ub,a0));if(ce)wBlit(ce[0],ce[1],ce[2])}
 // herbe fine : prairies serrées, clairières nues, jamais sur les chemins ni dans l'eau
 if(!W.cave&&!DV.d){const q2=.92,FN=['hfin','hneige','hmar'];for(let j=floor((cz+Z1-zu)/q2);j<=(cz+Z1+zd)/q2;j++)for(let i=floor((cx+X1-hx)/q2);i<=(cx+X1+hx)/q2;i++){const ck=-1-(i*8192+j);let ce=hrC.get(ck);if(ce===undefined){ce=0;const h=hsh(i,j,7),wx=(i+hsh(i,j,8))*q2,wz=(j+hsh(i,j,9))*q2,x=wx-X1,z=wz-Z1,pr=sin(wx*.21+1.3)*sin(wz*.19+.4)+.5*sin(wx*.47-wz*.39);let g=a0,ok=h<clamp(.50+pr*.62,.04,.97);if(ok&&ub){if(!uIn(wx,wz,4))ok=0;else{const b=uB(wx,wz),e=hsh(i,j,5);if(b[2]>.35+.4*e)ok=0;g=b[0]>.22+.56*e?1:b[1]>.22+.56*e?2:0}}else if(ok&&(x<-99||x>99||z<-99||z>99))ok=0;if(ok&&g===1&&h>.30)ok=0;if(ok&&!(wF(W.path,x,z)>-.35||wF(W.eau,x,z)>-.6||wF(W.dal,x,z)>-.3)&&WT[FN[g]])ce=[WT[FN[g]][floor(hsh(i,j,3)*WT[FN[g]].length)],x,z];hrC.set(ck,ce)}if(ce)wBlit(ce[0],ce[1],ce[2])}}
 L.sort((a,b)=>a[0]-b[0]);LGT.length=0;for(let i=0;i<min(8,L.length);i++)LGT.push(L[i][1]);upload(STA)};
// --- eau : on n'y marche pas, sauf sur les ponts
const wOnB=(x,z)=>WB.some(b=>{const C=cos(b.a),S=sin(b.a),u=(x-b.x)*C-(z-b.z)*S,v=(x-b.x)*S+(z-b.z)*C;return abs(u)<b.l/2+.4&&abs(v)<b.w/2+(abs(u)>b.l/2-2.5?.9:.15)});
const wPush=(o,r=.35)=>{if(W.cave?.fort){o.x=clamp(o.x,BN.x0,BN.x1);o.z=clamp(o.z,BN.z0,BN.z1);return}if(W.cave?G_().glace:uGl(o.x,o.z))return;for(let i=0;i<3;i++){const d=wF(W.eau,o.x,o.z)+r;if(d<=0||wOnB(o.x,o.z))return;const e=.6,gx=wF(W.eau,o.x+e,o.z)-wF(W.eau,o.x-e,o.z),gz=wF(W.eau,o.x,o.z+e)-wF(W.eau,o.x,o.z-e),l=hypot(gx,gz);if(l<.01){o.x+=.5;continue}
  // sur un pont, on reste entre les rambardes
  o.x-=gx/l*min(d,1.2);o.z-=gz/l*min(d,1.2)}};
// --- brouillard de la carte
const FGN=52,FGC=WS/FGN;
const wFogL=()=>{const F=new Uint8Array(FGN*FGN),s=SV.wd.f||'';for(let i=0;i<s.length;i++){const v=parseInt(s[i],16)||0;for(let b=0;b<4;b++)if(v>>b&1)F[i*4+b]=1}W.fog=F;W.fgN=F.reduce((a,b)=>a+b,0)},wFogS=()=>{let s='';const F=W.fog;for(let i=0;i<F.length;i+=4)s+=(F[i]|F[i+1]<<1|F[i+2]<<2|F[i+3]<<3).toString(16);SV.wd.f=s};
const wSeen=(x,z)=>W.fog[clamp(floor((z-W0)/FGC),0,FGN-1)*FGN+clamp(floor((x-W0)/FGC),0,FGN-1)];
const wReveal=(x,z,r=15)=>{let n=0;for(let j=floor((z-r-W0)/FGC);j<=(z+r-W0)/FGC;j++)for(let i=floor((x-r-W0)/FGC);i<=(x+r-W0)/FGC;i++){if(i<0||j<0||i>=FGN||j>=FGN)continue;const a=W0+(i+.5)*FGC-x,b=W0+(j+.5)*FGC-z;if(a*a+b*b<r*r&&!W.fog[j*FGN+i]){W.fog[j*FGN+i]=1;n++}}if(n)W.fgN+=n;return n};
// --- entrée, sortie, sauvegarde
const wLd={};const wLoadB=async()=>{for(const k of G_().mdl)if(!MDL[k]&&!wLd[k]){wLd[k]=1;try{MDL[k]=await loadMdl(k)}catch{wLd[k]=0}}};
// revenir dans le monde après le dojo (1) ou après un portail (2 : là où l'on était)
const wBack_=()=>wBegin(WRET===2?0:1);
const wBegin=ret=>{WRET=0;W.ret=ret||0;begin(0,'w')};
RM.w={n:'Le monde',big:1,b:()=>{uEnsure();S(PLN,0,0,0,1000,1,1000,WH,3,0,0,0,GRS)},kd:7,zone:5,a:[1.16,1.13,1.10,0],s:[1.12,1.06,.98],z:[-170,170],x:[-170,170],bd:[0,0,2e3,2e3],lm:[UX0,UZ0,UW,UH],lg:()=>UF.lts,wv:[[]]};
const wEnter=()=>{rgSet(SV.rg);const d=SV.wd;W.cave=null;buildRoom('w');uFrame();for(const r of[0,1,2])wAs(r,()=>{if(!W.fog)wFogL()});mdStep();E=[];SEA=[];SHO=[];TLG=[];ARR=[];FALL=[];COIN=[];RAIN=null;RNGS=[];ROK=[];PT=[];W.prl=[];W.hnd=[];CR=[];BLT=[];TRL=[];WBL=[];ERG=[];GATE.open=0;Z.ti=1;Z.po=W.po=3;W.fl=[];W.cave=null;W.lt=0;W.dc=0;W.ht=2;W.rg='';for(const c of W.cp){c.on=0;c.e=[];c.cd=0}for(const g of W.vg){g.on=0;g.e=[]}for(const b of W.bs){b.e=null;b.w=0}advReset();
 let p=W.ret===2&&W.tpi!==undefined?WSH[W.tpi].p:W.ret===2?G_().porte:W.ret?G_().ret:d.px||d.pz?[d.px,d.pz]:WSH[0].p;if(!W.ret&&W.cp.some(c=>hypot(c.x-p[0],c.z-p[1])<9))p=WSH[d.ls||0].p;me.x=p[0];me.z=p[1];me.yaw=W.ret?0:PI;W.ret=0;wPush(me);cx=me.x;cz=me.z;camI=0;W.tpi=undefined;wReveal(me.x,me.z);wNear(1);me.inv=1.2;GX.rv=1;gxReset();setSt('free',10);phase='fight';dropsBack();$('bk').className='';$('zb').className='on wo';$('zi').innerHTML='';$('zm').style.display='';$('wv').textContent=G_().n;potUI();wObj();wMini();banner(G_().n,G_().t);stIntro()};
const wSave=()=>{if(!WLD)return;const d=SV.wd;if(!W.cave&&!E.some(e=>alive(e)&&hypot(e.x-me.x,e.z-me.z)<12)&&me.st!=='dead'){d.px=+me.x.toFixed(1);d.pz=+me.z.toFixed(1)}wFogS();save()};
const wLeave=()=>{wSave();if(W.cave?.fort){kfRs();W.cave=null;KF.st='';KF.k=KF.lan=null;KF.vl=[]}show('sc',0);tBck=0;$('zb').className='';wShut()};
const wGo=(x,z,yaw=0)=>{$('bk').className='on';me.inv=max(me.inv,1.6);phase='go';E=[];TLG=[];SHO=[];W.fl=[];RNGS=[];later(.32,()=>{me.x=x;me.z=z;me.vx=me.vz=0;me.yaw=yaw;cx=x;cz=z;wNear(1);setSt('free',10);phase='fight';$('bk').className='';for(const c of W.cp){c.on=min(c.on,c.on===2?2:0);c.e=[]}for(const g of W.vg)if(g.on===1){g.on=0;g.e=[]}for(const b of W.bs)b.e=null;advReset()})};
const wBack=()=>{const s=WSH[SV.wd.ls||0];W.cave=null;Z.po=3;potUI();for(const c of W.cp){c.on=0;c.e=[]}wGo(s.p[0],s.p[1],0);later(.5,()=>banner(s.n,'Tes potions sont pleines'))};
// --- butin
const wLoot=(x,z,q)=>{const nt=nuit()?1:0,n=[14,34,80,160][q]*(nt?1.5:1),k=min(12,Math.ceil(n/7));for(let i=0;i<k;i++){const g=rnd(TAU),v=rnd(4.5,1.5);COIN.push({x,y:1.1,z,vx:sin(g)*v,vz:cos(g)*v,vy:rnd(6,3),t:0,v:Math.max(1,Math.round(n/k*rnd(1.2,.8))),r:rnd(6)})}shard(x,z,[2,5,12,25][q]);
 const u=Math.random()*100*(nt?.62:1);let t=u<[0,9,20,24][q]?min(wCap(),Math.random()<.18?3:Math.random()<.5?2:1):-1;if(t<0)return;const L=GEAR.filter(g=>g.src==='b'&&g.r<=t&&g.r>0&&!SV.gr.includes(g.id)&&!SV.pd.includes(g.id));const ob=L.find(g=>g.id===SV.ob),g=ob&&Math.random()<.6?ob:L[rnd(L.length)|0];if(!g)return;later(.35,()=>dropU(g.id,x,z))};
const wPt=(n,t)=>{SV.wd.pt+=n;save();later(.9,()=>{banner('+'+n+' point'+(n>1?'s':'')+' de compétence',t||'');SFX.super()})};
const wXp=n=>{SV.xp+=n;pgUI()};
const wKill=e=>{if(W.cave?.fort){kfKill(e);return}if(e.wb){if(e.wb.ms){maWin(e);return}if(e.wb.gp){gpKill(e);return}wbKill(e);return}qKill(e);if(e.cg&&Math.random()<(nuit()?.55:.3))shard(e.x,e.z,nuit()?2:1)};
// --- rôle du monde à chaque pas
const wDm=o=>hypot(o.x-me.x,o.z-me.z);
const wUse=(o,r,t,dt,ok=1)=>{if(ok&&wDm(o)<r&&me.st!=='dead'){o.h=(o.h||0)+dt;if(o.h>t){o.h=-9;return 1}}else o.h=max(0,(o.h||0)-dt*2);return 0};
const wCamp=(c,dt)=>{const d=wDm(c);if(c.on===2){if((c.cd-=dt)<0&&d>40){c.on=0;c.e=[]}return}if(!c.on&&!CZ.on&&!(CZ.q>T)&&d<(c.r||13)+vW*.35&&E.filter(alive).length<9){c.on=1;c.r2=0;c.e=zSpawn(c.k.map(k=>MDL[ET[k].m]?k:({kp:'imp',sq:'imp',te:'mage',nv:'mage',ye:'oni',km:'imp',jg:'mage',ny:'oni'})[k]||'imp'),c.x,c.z,c.s||2.4,{cg:1,lv:(c.lv||1)+nL()});for(const e of c.e)wPush(e)}if(c.on===1){if(c.e.every(e=>!alive(e)||e.rm)){if(c.e.some(e=>e.rm&&alive(e))){c.on=0;c.e=[];return}if(c.k2&&!c.r2){c.r2=1;flashMsg('Des renforts arrivent !');SFX.roar(.4);c.e=zSpawn(c.k2,c.x,c.z,3.4,{cg:1,lv:(c.lv||1)+nL()});for(const e of c.e)wPush(e);return}c.on=2;qCamp(c);c.cd=260;zHeal(12);c.win?.()}else if(d>30){for(const e of c.e)if(alive(e)){e.rm=1;untel(e)}c.on=0}}};
const wStep=dt=>{if((W.mdT=(W.mdT||0)-dt)<0){W.mdT=.5;mdStep()}if(!W.cave&&me.st!=='dead')uStep();const d=SV.wd;d.t+=dt;if(W.cave){const c=W.cave;if(hypot(me.x-c.ix,me.z-c.iz)>8.4){const g=atan2(me.x-c.ix,me.z-c.iz);me.x=c.ix+sin(g)*8.4;me.z=c.iz+cos(g)*8.4}for(const e of E){const l=hypot(e.x-c.ix,e.z-c.iz);if(l>8.6){e.x=c.ix+(e.x-c.ix)/l*8.6;e.z=c.iz+(e.z-c.iz)/l*8.6}}}else{uClamp(me);for(const e of E)if(alive(e))uClamp(e);for(const e of E)if(alive(e)&&!e.T_.gp)wPush(e,e.T_.r*.7)}
 const calm=!E.some(e=>alive(e)&&wDm(e)<9);
 for(const c of W.cp)wCamp(c,dt);
 stepDrop(dt);rcStep(dt);clStep(dt);vlStep(dt);vtStep(dt);advStep(dt);parStep();if(!d.v)for(const g of W.vg){if(d.vg.includes(g.i))continue;wCamp(g,dt);if(g.on===2){d.vg.push(g.i);save();const n=W.vg.length-d.vg.length;wObj();if(n)banner(VL[0].n,n+(n>1?' groupes de démons restants':' groupe de démons restant'));else vFree(0)}}
 // coffres
 for(const c of WCH){if(d.c.includes(c.i)||W.near<0)continue;if(abs(c.x-me.x)>30)continue;const gd=c.g&&c.g.on!==2;if(wUse(c,1.9,.55,dt,!gd)){d.c.push(c.i);c.op=.001;save();SFX.crack(.7);SFX.parry(.5);burst(c.x,c.z,2.2,[1,.8,.3]);wLoot(c.x,c.z+.8,c.q);{const u_=uGet('c'+RGi+'_'+c.i);if(u_)later(.7,()=>dropU(u_,c.x,c.z+2.1))}wXp(12+c.q*22);wObj();qChk();if(d.c.length===WCH.length)later(2.5,()=>wPt(1,'Tous les coffres : '+G_().n.toLowerCase()))}}
 for(const c of WCH)if(c.op)c.op=min(1,c.op+dt*3);
 // sanctuaires : point de compétence, soin, voyage rapide
 WSH.forEach((s,i)=>{const o=d.s.includes(i);if(wUse(s,2.3,o?.8:.6,dt,calm)){d.ls=i;Z.po=3;GX.rv=1;me.hp=mxH();hpUI();potUI();SFX.heal();ring(s.x,.06,s.z,4,[.5,.9,1],.7,.14);if(!o){d.s.push(i);wReveal(s.x,s.z,26);wXp(40);SFX.super();foamRing(s.x,s.z,2.4,14,.6);banner(s.n,'Sanctuaire réveillé');later(1.4,()=>wPt(1,'Tu la dépenseras dans l\'arbre de compétences'.replace('Tu la','À')));wObj();stShrine()}else flashMsg('Vie et potions pleines');save()}else if(s.h<-8&&wDm(s)>3.2)s.h=0;else if(s.h<-8)s.h=-8.9});
 // boss qui rôdent
 for(const b of W.bs){if(b.w>0){b.w-=dt;continue}if(!b.e){const L=b.r,n=L.length;b.u=(b.u??b.u0)+dt*2.0;let u=b.u%b.L,i=0;while(u>b.ln[i]){u-=b.ln[i];i=(i+1)%n}const p=L[i],q=L[(i+1)%n],k=u/b.ln[i];b.x=lerp(p[0],q[0],k);b.z=lerp(p[1],q[1],k);b.yaw=atan2(q[0]-p[0],q[1]-p[1]);b.ph=(b.ph||0)+dt*2.0/3.1*TAU;if(wDm(b)<15&&MDL[ET['w_'+b.k].m]&&me.st!=='dead'&&!W.cave&&!CZ.on&&!MA.on&&E.filter(alive).length<6){mkE('w_'+b.k,b.x,b.z,0);const e=E[E.length-1];Object.assign(e,{wb:b,nm:b.n,ag:1,lv:b.lv,dcd:2.5,yaw:b.yaw,cd:1.6});b.e=e;SFX.roar(1);shk=.7;bossMeet(b.k)}}
  else if(!alive(b.e))b.e=null;else if(wDm(b.e)>30){b.x=b.e.x;b.z=b.e.z;b.e.rm=1;untel(b.e);b.e=null;b.w=6;flashMsg(b.n+' reprend sa ronde')}}
 for(const f of W.fl){f.t+=dt;if(!f.hi&&f.t>=f.d){f.hi=1;SFX.boom(.3);shk=max(shk,.25);burst(f.x,f.z,1.5,[.25,.65,1.3]);if(hypot(me.x-f.x,me.z-f.z)<f.r)hitMe(f.dg,f.x,f.z,{any:1})}}W.fl=W.fl.filter(f=>f.t<f.d+.6);
 for(const e of E)if(alive(e)&&!e.T_.riv&&wDm(e)>32)e.rm=1;if(E.some(e=>e.rm))E=E.filter(e=>!e.rm);
 // portes : dojo, grottes, marchand, routes fermées
 for(const p of WDO)if(!p.if||p.if()){if(wUse(p,p.r||1.7,.55,dt,calm&&(!p.mp||inp.m<.3)))p.go();else if(p.h<-8&&wDm(p)>(p.r||1.7)+1.2)p.h=0;else if(p.h<-8)p.h=-8.9}
 // nom des lieux, brouillard, carte
 if((W.lt-=dt)<0){W.lt=.25;if(W.cave){if(W.rg!==W.cave.n)$('wv').textContent=W.rg=W.cave.n}else{wReveal(me.x,me.z);uRev();const r=WRG.find(r=>hypot((me.x-r.x)/r.rx,(me.z-r.z)/(r.rz||r.rx))<1),n=r?r.n:G_().n;if(n!==W.rg){W.rg=n;$('wv').textContent=n;if(r&&!d.hi[r.n]){d.hi[r.n]=1;wXp(25);if(phase==='fight'&&calm&&!(W.bn>T-3))banner(r.n,r.lv?'Niveaux '+r.lv[0]+' à '+r.lv[1]:'Lieu découvert')}}}wObj();wMini();stStep();
  const b=E.filter(e=>alive(e)&&(e.wb||e.T_.big)&&e.t>0&&wDm(e)<17).sort((p,q)=>(q.wb?1:0)-(p.wb?1:0))[0];$('bo').className=b?'on':'';if(b){$('bn').textContent=b.wb?b.wb.n:b.T_.n}W.bo=b}
 if(W.bo)$('bh').style.transform='scaleX('+max(0,W.bo.hp/W.bo.T_.hp)+')';
 wPtr();if((W.sv=(W.sv||8)-dt)<0){W.sv=8;wSave()}};
const wOv=()=>isOn('sw')||isOn('sk')||isOn('sc')||isOn('dl')||isOn('pb');
const wShut=()=>{if(isOn('sc')){show('sc',0);tBck=0;if(WLD){hlt=0;wMap();return}}if(isOn('sw')||isOn('sk')){show('sw',0);show('sk',0);hlt=0}};
// --- marchand du village
const wShop=()=>{if(W.shut>T){flashMsg('Le marchand répare son étal, encore '+Math.ceil(W.shut-T)+' s');return}vlMar()};
// --- tuile de l'accueil
const wTile=()=>{const d=[SV.w1,SV.w2,SV.w3][SV.rg],t=!d.t?'À explorer':((d.v?1:0)+(d.vl?d.vl[0]+d.vl[1]:0))<3?((d.v?1:0)+(d.vl?d.vl[0]+d.vl[1]:0))+' / 3 villages libres':!d.b[['ga','mo','ki'][SV.rg]]?['Gashadokuro t\'attend','L\'abbé maudit t\'attend','Kiyohime t\'attend'][SV.rg]:'Des secrets restent à trouver';return`<b>${SV.w1.t||SV.xp?'Continuer l\'aventure':'Commencer l\'aventure'}</b><span>${['La vallée','La montagne','Le marais maudit'][SV.rg]}</span><span>${t}</span>`};
