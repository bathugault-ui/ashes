// La forteresse du roi, au centre du monde : visible, mais scellée par les trois sièges de l'Assemblée
const FV={k:0,on:0,t:0},FOP=[112,-160];
const fortN=()=>[SV.w1.b.ga,SV.w2.b.mo,SV.w3.b?.ki].filter(Boolean).length;
const fortB=()=>{const keep=W.gr;W.gr=UF.gr=new Map;try{const M1=H('#3a3048'),M2=H('#2a2236'),M3=H('#52445f'),P1=H('#221b2c'),TT=H('#1c1626'),TT2=H('#352a45'),RG_=H('#8e1220'),[fx,fz]=FOP;
 // un toit relevé, avec ses faîtages et ses cornes d'or
 const toit=(x,y,z,w,d,h)=>{for(const s of[-1,1]){const L=hypot(d/2,h),a=atan2(h,d/2);S(BOX,x,y+h/2,z+s*d/4,w,.30,L,TT,5,s*a);if(s>0)for(let i=0,n=floor(w/1.5);i<=n;i++)S(BOX,x-w/2+i*w/n,y+h/2+.17,z+s*d/4,.18,.16,L,TT2,5,s*a);S(BOX,x,y+.02,z+s*d/2,w+.2,.24,.28,RG_,4)}for(const k of[-1,1]){const L=hypot(1.6,h*.8);S(BOX,x+k*(w/2-.1),y+h*.45,z,.3,h*.9,d*.7,M2,5);S(CON,x+k*(w/2+.35),y+.1,z+d/2,.26,1.5,.26,AU,2.05,.5,0,k*-.75)}S(BOX,x,y+h+.12,z,w*.72,.42,.6,INK,5);for(const k of[-1,1])S(CON,x+k*w*.36,y+h+.3,z,.32,1.5,.32,AU,2.05,0,0,k*-.35)};
 // remparts de pierre inclinés
 wOne(fx,fz,()=>{const w=34,y=5.2;for(let r=0;r<4;r++)for(let i=0;i<15;i++){const X=fx+(i-7+(r&1?.5:0))*2.35;if(abs(X-fx)<3.2&&r<3||abs(X-fx)>17.4)continue;S(BOX,X,.7+r*1.3,fz+13.4-r*.28,2.25,1.28,1.6,(i*3+r)%3?M1:M3,5,-.12)}
  S(BOX,fx,2.7,fz+5,34,5.4,15.4,M2,5);S(BOX,fx,5.5,fz+12.4,35,.5,1.3,P1,4);for(let i=0;i<18;i++)if(abs(i-8.5)>1.6)S(BOX,fx+(i-8.5)*2,6.15,fz+12.7,1.1,.9,.5,M3,5);
  // la grande porte
  S(BOX,fx,2.7,fz+13.0,6.6,5.6,.6,H('#120b16'),0);for(const k of[-1,1]){S(BOX,fx+k*1.55,2.5,fz+13.45,3.0,4.9,.35,H('#5a1220'),4);S(BOX,fx+k*3.5,3.0,fz+13.7,.8,6.2,.9,RG_,4);for(let j=0;j<4;j++){S(BOX,fx+k*1.55,.9+j*1.15,fz+13.66,2.8,.2,.12,AU,2.05);for(let i=0;i<4;i++)S(LSP,fx+k*(.45+i*.72),.9+j*1.15,fz+13.76,.13,.13,.1,AU,2.05)}}toit(fx,6.2,fz+13.2,11.5,5.2,1.9);S(BOX,fx,5.75,fz+14.0,3.0,1.0,.22,INK,4);
  // donjon : cinq étages qui rétrécissent
  let Y=5.4;for(const[w1,h1,d1]of[[20,4.0,12],[16,3.6,10],[12.4,3.4,8.4],[9,3.2,6.6],[5.8,3.0,4.6]]){S(BOX,fx,Y+h1/2,fz+1,w1,h1,d1,P1,0);const n=floor(w1/2);for(let i=0;i<=n;i++)S(BOX,fx-w1/2+i*w1/n,Y+h1/2,fz+1+d1/2+.06,.28,h1,.2,i%3?M3:RG_,4);for(let i=0;i<n;i++)if(i%2===1)S(BOX,fx-w1/2+(i+.5)*w1/n,Y+h1*.55,fz+1+d1/2+.05,w1/n*.62,h1*.42,.1,[1.0,.30,.36],.75);toit(fx,Y+h1,fz+1,w1+4,d1+3.6,1.9);Y+=h1+1.45}
  S(CON,fx,Y+.8,fz+1,.5,4.4,.5,AU,2.05);S(TOR,fx,Y+2.3,fz+1,1.5,1.5,.8,AU,2.05,PI/2);
  // deux tours de guet
  for(const k of[-1,1]){const X=fx+k*15;S(BOX,X,5.2,fz+9.5,5,10.4,5,M2,5);S(BOX,X,9.6,fz+9.5,5.6,2.4,5.6,P1,0);for(const q of[-1.4,0,1.4])S(BOX,X+q,9.7,fz+12.35,.9,1.2,.1,[1,.32,.36],.75);toit(X,10.8,fz+9.5,8.2,7.6,2.4)}},0,{big:42,m:['#2a2236',16],os:[...[-15,-11,-7,-3.4,3.4,7,11,15].map(k=>[fx+k,fz+12.6,2.3]),[fx,fz+12.4,2.2]],l:[fx,3.2,fz+17,13,[1.3,.30,.42],1]});
 // pont, chaînes et torches
 const bz=fz+20.4;wOne(fx,bz,()=>{for(let i=0;i<14;i++)S(BOX,fx,.06,bz-6.2+i*.95,6.2,.14,.84,i%3?H('#3a2a34'):H('#4a3640'),4);for(const k of[-1,1]){S(BOX,fx+k*3.2,.75,bz,.22,.2,12.8,RG_,4);for(let i=0;i<6;i++){S(BOX,fx+k*3.2,.5,bz-5.8+i*2.3,.3,1.1,.3,INK,4);S(SPH,fx+k*3.2,1.15,bz-5.8+i*2.3,.18,.22,.18,AU,2.05)}}},0,{big:9});
 for(const k of[-1,1])for(const[z,s]of[[fz+27.6,1],[fz+33.6,.9]])wOne(fx+k*5.4,z,()=>{const x=fx+k*5.4;S(CYL,x,.5,z,.55,1,.55,M1,5);S(CYL,x,1.15,z,.8*s,.35,.8*s,INK,2);S(CYL,x,1.32,z,.6*s,.08,.6*s,[1,.45,.2],.8)},.8,{fl:[.85,.35,1.25],l:[fx+k*5.4,2,z,7,[.9,.35,1.2],k]});
 for(const k of[-1,1]){const x=fx+k*8.6,z=fz+29;wOne(x,z,()=>{S(BOX,x,.4,z,1.9,.8,1.9,M3,5);S(LSP,x,1.8,z,.95,1.25,.85,M1,5);S(LSP,x,3.1,z+.15,.7,.68,.66,M1,5);for(const q of[-1,1]){S(CON,x+q*.42,3.6,z+.05,.17,1.1,.17,P1,5,0,0,-q*.45);S(LSP,x+q*.25,3.2,z+.75,.13,.07,.06,[1,.2,.3],.95);S(LSP,x+q*.85,1.5,z+.5,.35,.75,.4,M1,5)}S(BOX,x,2.75,z+.7,.7,.16,.12,PAP,0)},1.1,{big:3})}
 // rochers noirs qui sortent de la mer
 sd=771;for(let i=0;i<46;i++){const a=i*2.4,r=26+i*1.05,x=fx+sin(a)*r,z=fz+6+cos(a)*r*.8;if(uSea(x,z)<2.5||uIn(x,z,6)||hypot(x-fx,z-bz)<9)continue;const s=sr(1.9,.8);wOne(x,z,()=>{S(LSP,x,s*.4,z,s*1.1,s*1.3,s*.9,sr()<.5?M1:M2,5,0,sr(6));if(s>1.3)S(CON,x+.4*s,s*.8,z,.5*s,s*1.9,.45*s,M2,5,sr(.2,-.2),0,sr(.3,-.3))},0,{big:3,m:['#3a3048',2]})}
 // piques et bannières au bord du parvis
 for(let i=0;i<9;i++){const k=i<4?-1:1,j=i%4,x=PLZ[0]+(k<0?-14.5:16.8),z=-131+j*7;if(i===8)continue;wOne(x,z,()=>{for(let q=0;q<3;q++)S(LCO,x+(q-1)*.6,0,z+.2*(q&1),.14,sr(2.4,1.6),.14,M2,5,0,0,sr(.2,-.2));if(j%2){S(LCY,x,2.1,z,.08,4.2,.08,INK,4);S(BOX,x+k*-.55,3.1,z,1.0,1.9,.05,RG_,12)}},.5,{big:2})}
 }finally{W.gr=keep}};
// les trois sceaux de la porte, un par membre de l'Assemblée
const FOC_=[[1,.42,.30],[1,.78,.28],[1,.30,.52]];
const fortDraw=()=>{{const k=W.cave?0:FV.k,fr_=SV.fin>1,s=fr_?[.16,.24,.50]:[.40,.17,.42];for(let i=0;i<3;i++)CLR[i]=lerp([.02,.02,.035][i],s[i],k)}if(W.cave||!UF.ok)return;const dx=RO[RGi][0],dz=RO[RGi][1],fx=FOP[0]-dx,fz=FOP[1]-dz;if(abs(fx-cx)>34+vW*1.6||fz+14-cz<-52-20*FV.k-vW||fz+14-cz>14+vW*1.6)return;const D=[SV.w1.b.ga,SV.w2.b.mo,SV.w3.b?.ki],z=fz+14.4;
 for(let i=0;i<3;i++){const x=fx+(i-1)*2.1,y=3.0+(i===1?.9:0)+(D[i]?0:.06*sin(T*2+i)),M=trs(x,y,z,0,0,0),c=D[i]?H('#4a4256'):FOC_[i];part(M,CYL,0,0,0,.72,.22,.72,INK,2,PI/2);part(M,TOR,0,0,.12,.72,.72,.5,D[i]?H('#3a3344'):AU,2.05,PI/2);part(M,LSP,0,0,.16,.42,.48,.16,c,D[i]?0:.75);for(const k of[-1,1])part(M,LCO,k*.30,.36,.16,.10,.42,.10,c,D[i]?0:.7,0,0,-k*.4);if(!D[i]){bill(Q1,[x,y,z+.3],1.5,1.5,0,c,.55+.15*sin(T*2.4+i),0);quad(Q1,[x,y-1.5,z+.1],[.05,0,0],[0,1.2,0],c,.7,19)}}
 if(FV.k>.25){const a=sst(.25,.7,FV.k);bill(Q1,[fx+8,31,fz-26],17*a,17*a,0,SV.fin>1?[1,.93,.72]:[1,.30,.34],1,20);bill(Q1,[fx+8,31,fz-26.2],24*a,24*a,0,SV.fin>1?[.36,.46,.72]:[.62,.20,.42],1,20);for(let i=0;i<5;i++)bill(Q1,[fx-26+i*13+3*sin(T*.1+i),17+(i*7)%9,fz-25],15,2.2,0,SV.fin>1?[.40,.50,.74]:[.58,.27,.52],.9*a,20)}
 // chaînes en croix tant qu'il reste un sceau
 if(fortN()<3)for(const k of[-1,1])for(let i=0;i<13;i++){const u=i/12-.5;part(trs(fx+k*u*6.4,2.9+u*4.6,z-.12,0,0,k*.62+(i&1?PI/2:0)),TOR,0,0,0,.24,.24,.6,H('#6d6478'),2,PI/2)}
 if(SV.fin>1)for(let i=0;i<16;i++){const u=(i*.0625*7+T*.035)%1,a=i*2.4,x=fx+sin(a)*(9+i%5*3),Z=fz+17+cos(a)*7,y=.4+u*17,k=sst(0,.08,u)*sst(1,.85,u);part(trs(x+.5*sin(T*.7+i),y,Z,0,i,0),LSP,0,0,0,.26*k,.34*k,.26*k,[1,.68,.30],.9);bill(Q1,[x+.5*sin(T*.7+i),y,Z],1.3,1.3,0,[1,.6,.25],.5*k,0)}
 const n=fz+20-cz;for(let i=0;i<7;i++){const u=(i*.37+T*.05)%1,a=i*2.4;bill(Q1,[fx+sin(a)*19,1.2+u*2,fz+14+cos(a)*4],2.6,1.2,0,[.40,.22,.55],.18*sin(u*PI),21)}};
// la porte : encore fermée
const fortStep=dt=>{if(W.cave){FV.k=0;return}if(!SV.hs.fly&&SV.hs.intro&&!window.NOSTORY&&phase==='fight'&&!DL&&!hlt&&!EVO&&me.st==='free'&&!CZ.on&&!E.some(e=>alive(e)&&wDm(e)<16)){if((FLY.w=(FLY.w||0)+dt)>1.3){SV.hs.fly=1;save();flyGo();return}}else FLY.w=0;const x=uX(me.x),z=uZ(me.z),d=hypot(x-FOP[0],z-(FOP[1]+17)),near=hypot(x-PLZ[0]-4,z+122),calm=!E.some(e=>alive(e)&&wDm(e)<14);
 FV.k+=((near<15&&calm?1:0)-FV.k)*(1-Math.exp(-1.6*dt));
 if(near<20&&calm&&!SV.hs.f_v&&phase==='fight'&&!DL){SV.hs.f_v=1;save();SFX.roar(.5);banner('La forteresse du roi','Trois sceaux gardent la porte')}
 const o=FV.p||(FV.p={});if(d<5&&me.st!=='dead'&&inp.m<.3){o.h=(o.h||0)+dt;if(o.h>.55&&o.h<9){o.h=99;const n=fortN();SFX.parry(.4);tone(82,60,1.2,.5,'sawtooth');shk=max(shk,.3);n<3&&!kfTst()?banner('La porte est scellée',n+' / 3 sceaux brisés'):kfGate()}}else if(d>6)o.h=0};
// --- vue du ciel : la caméra survole le monde jusqu'à la forteresse, une seule fois
const FLY={on:0,t:0};
const flyGo=()=>{FLY.on=1;FLY.t=0;FLY.a=[cx,cz];hlt=1;hold=0;jend();SFX.zip(.4);$('zp').style.display='none';document.body.classList.add('fly')};
const flyCam=(tgt,dt)=>{if(!FLY.on){if(FV.k>.01){const k=FV.k,p=CH>CW*1.05;tgt[1]+=(p?3.1:2.6)*k;tgt[2]-=(p?6.4:5)*k;eye[1]+=(p?.4:-.6)*k;eye[2]+=(p?4.6:3)*k}return}
 const t=FLY.t+=min(dt,.05),x1=FOP[0]-RO[RGi][0],z1=FOP[1]+27-RO[RGi][1],u=t<2.6?sst(0,1,t/2.6):t<5.4?1:1-sst(0,1,(t-5.4)/1.5),[x0,z0]=FLY.a;cx=lerp(x0,x1,u);cz=lerp(z0,z1,u);const up=sin(min(1,u)*PI)*9,k=u*u,p=CH>CW*1.05,D=p?17:15;tgt[0]=cx;tgt[1]=.7+(p?11:10)*k;tgt[2]=cz-16*k;eye[0]=cx;eye[1]=.7+D*.80+up+3*k;eye[2]=cz+D*.72+(p?17:9)*k;FV.k=u;if(t>2.7&&!FLY.b){FLY.b=1;SFX.roar(.8);shk=.5;banner('La forteresse du roi','Trois sceaux gardent sa porte')}if(t>6.9){FLY.on=0;FLY.b=0;hlt=0;cx=x0;cz=z0;W.mk=[999,999];document.body.classList.remove('fly')}};
addEventListener('pointerdown',()=>{if(FLY.on&&FLY.t>.6&&FLY.t<5.4){FLY.t=5.4;FLY.b=1}});
MIC.fr=X=>{X.moveTo(-12,-1);X.lineTo(0,-6);X.lineTo(12,-1);X.lineTo(8,-1);X.lineTo(8,9);X.lineTo(3,9);X.lineTo(3,3);X.lineTo(-3,3);X.lineTo(-3,9);X.lineTo(-8,9);X.lineTo(-8,-1);X.closePath();X.moveTo(-7,-6);X.lineTo(0,-12);X.lineTo(7,-6);X.lineTo(0,-8);X.closePath()};MCO.fr='#5a1fa0';
