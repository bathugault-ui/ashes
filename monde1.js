// Un seul monde : les trois régions gardent leurs repères, RO dit où chacune se place (repère de la vallée). 3 = la forteresse
const RO=[[0,0],[-10,-208],[208,-28],[0,0]],UX0=-114,UZ0=-312,UW=426,UH=416,UNX=852,UNZ=832;
const UF={ok:0},WWD=[()=>SV.w1,()=>SV.w2,()=>SV.w3];
const uX=x=>x+RO[RGi][0],uZ=z=>z+RO[RGi][1];
// à quelle région appartient un point du monde ; 3 = la mer et la forteresse
const uRg=(x,z)=>z<-104&&x<94?1:x>104&&z>-132?2:x<=104&&z>=-104?0:3;
const PLZ=[106,-118];// centre du parvis de la forteresse
// poids des décors en un point du monde : neige, marais, cendre
const uB=(x,z)=>{const m=sst(-13,13,min(-104-z,97-x)),s=sst(-13,13,min(x-104,z+135)),f=max(sst(-6,8,min(x-98,-108-z,x>104?-134-z:99)),sst(22,12,hypot((x-PLZ[0])*.95,z-PLZ[1])));return[m*(1-f),s*(1-f)*(1-m),f]};
// où l'on peut marcher : trois grands carrés et le parvis
const URC=[[-97,104,-104,97.5],[-107,88,-306,-103],[103,305,-126,70],[88,121,-135.5,-99],[109.4,114.6,-144.2,-134]];
const uIn=(x,z,m=0)=>URC.some(r=>x>=r[0]-m&&x<=r[1]+m&&z>=r[2]-m&&z<=r[3]+m);
const uBr=(x,z)=>{x=uX(x);z=uZ(z);return x>109&&x<115&&z<-134&&z>-145},uClamp=o=>{const x=uX(o.x),z=uZ(o.z);if(uIn(x,z))return;let b=1e9,p=null;for(const r of URC){const a=clamp(x,r[0],r[1]),c=clamp(z,r[2],r[3]),d=hypot(a-x,c-z);if(d<b){b=d;p=[a,c]}}o.x=p[0]-RO[RGi][0];o.z=p[1]-RO[RGi][1]};
const uGl=(x,z)=>uB(uX(x),uZ(z))[0]>.5;
// exécute f comme si la région r était active, sans rien changer d'autre
const wAs=(r,f)=>{if(r===RGi)return f();const a=RGi,wd=SV.wd,mx=me.x,mz=me.z,ux=uX(mx),uz=uZ(mz);rgSwap(r);SV.wd=WWD[r]();me.x=ux-RO[r][0];me.z=uz-RO[r][1];try{return f()}finally{rgSwap(a);SV.wd=wd;me.x=mx;me.z=mz}};
// --- la grande carte des sols : les quatre morceaux recopiés dans une seule grille
const uSea=(x,z)=>{// distance à la terre dans le quart nord-est et le coin sud-est (positif = mer)
 if(z>76)return min(z-80,x-108);const q=hypot(max(0,abs(x-105)-15),max(0,abs(z+118)-16.5)),land=max(100-x-(z>-140&&z<-104?0:1),z+139,4-q,z>-104.5?9:-99);return-land};
const uBuild=()=>{const N=UNX*UNZ;for(const k of['path','eau','dal','fleur']){const G=UF[k]=new Float32Array(N).fill(-9),L=[0,1,2].map(r=>(r===RGi?W:RGN[r].S)[k]);for(let j=0;j<UNZ;j++){const z=UZ0+(j+.5)*.5;for(let i=0;i<UNX;i++){const x=UX0+(i+.5)*.5,r=uRg(x,z)===3&&x>104&&z>76?2:uRg(x,z),q=j*UNX+i;if(r<3){const a=clamp(i-(RO[r][0]+W0-UX0)*2,0,WN-1),b=clamp(j-(RO[r][1]+W0-UZ0)*2,0,WN-1);G[q]=L[r][b*WN+a]}
   if(k==='eau'&&(uRg(x,z)===3||x>99&&z<-104||x>93&&z<-140||z<-131&&x>104)){const w=uSea(x,z)+.9*sin(x*.31)*sin(z*.23+1)+.4*sin(x*.9+z*.7);G[q]=uRg(x,z)===3?w:max(G[q],w)}}}for(let r=0;r<3;r++){const F=L[r];F.u=k;F.r=r}}
 // le chemin du parvis part du dojo et passe la frontière
 const ln=(F,P,w)=>{for(let s=1;s<P.length;s++){const[ax,az]=P[s-1],[bx,bz]=P[s],dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz||1;for(let j=max(0,((min(az,bz)-9-UZ0)*2)|0);j<min(UNZ,(max(az,bz)+9-UZ0)*2);j++)for(let i=max(0,((min(ax,bx)-9-UX0)*2)|0);i<min(UNX,(max(ax,bx)+9-UX0)*2);i++){const x=UX0+(i+.5)*.5,z=UZ0+(j+.5)*.5,t=clamp(((x-ax)*dx+(z-az)*dz)/l,0,1),v=w-hypot(x-ax-dx*t,z-az-dz*t),q=j*UNX+i;if(v>F[q])F[q]=v}}};
 ln(UF.path,[[-10,-94],[-10,-118]],1.75);ln(UF.path,[[94,-20],[112,-20]],1.75);ln(UF.path,[[96,-90],[100,-104],[PLZ[0]+2,-114]],1.75);ln(UF.dal,[[PLZ[0]+4,-117],[PLZ[0]+6,-128]],6.2);
 // textures : les sols, puis les décors
 const D=new Uint8Array(N*4),e=v=>clamp(.5+v*.125,0,1)*255;for(let k=0;k<N;k++){D[k*4]=e(UF.path[k]);D[k*4+1]=e(UF.eau[k]);D[k*4+2]=e(UF.dal[k]);D[k*4+3]=e(UF.fleur[k]*.5)}
 const B=new Uint8Array(UW*UH*4);for(let j=0;j<UH;j++)for(let i=0;i<UW;i++){const b=uB(UX0+i+.5,UZ0+j+.5),q=(j*UW+i)*4;for(let k=0;k<3;k++)B[q+k]=b[k]*255;B[q+3]=255}
 const tx=(u,t,w,h,d)=>{gl.activeTexture(u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};tx(gl.TEXTURE12,wmTx,UNX,UNZ,D);tx(gl.TEXTURE13,bmTx,UW,UH,B);gl.activeTexture(gl.TEXTURE0);
 UF.lts=[0,1,2].flatMap(r=>(r===RGi?W:RGN[r].S).lts.filter(l=>abs(l[0])<105).map(l=>[l[0]+RO[r][0],l[1],l[2]+RO[r][1],l[3],l[4],l[5]]));UF.ok=1};
const uAt=(F,x,z)=>{const a=clamp((x-UX0)*2-.5,0,UNX-1.001),b=clamp((z-UZ0)*2-.5,0,UNZ-1.001),i=a|0,j=b|0,u=a-i,v=b-j,k=j*UNX+i;return(F[k]*(1-u)+F[k+1]*u)*(1-v)+(F[k+UNX]*(1-u)+F[k+UNX+1]*u)*v};
// tout construire : une région à la fois pendant le menu, le reste d'un coup si on entre avant
const uOne=()=>{const r=[0,1,2].find(r=>!RGN[r].ok);if(r===undefined)return 0;const a=RGi;rgSwap(r);const wd=SV.wd;SV.wd=WWD[r]();try{wBuild1()}finally{rgSwap(a);SV.wd=wd}return 1};
const uEnsure=()=>{while(uOne());if(!UF.ok){uBuild();fortB()}uFrame()};
const uIdle=()=>{if(window.NOLOOP)return;const f=()=>{if(UF.ok)return;if(phase==='menu'&&!isOn('sg'))uOne()||(uBuild(),fortB());setTimeout(f,220)};setTimeout(f,900)};
// repères envoyés au dessin : la carte des sols et les lumières glissent avec la région active
const uFrame=()=>{if(WLD&&W.cave?.fort){FZO=0;WMO[0]=WMO[1]=0;return}const c=W.cave&&WLD;WMO[0]=c?9e3:RO[RGi][0];WMO[1]=c?9e3:RO[RGi][1];WMR[0]=UX0;WMR[1]=UZ0;WMR[2]=UW;WMR[3]=UH;if(WLD||ri==='w')FZO=c?2+RGi:5;if(ri==='w')LMR=[UX0-RO[RGi][0],UZ0-RO[RGi][1],UW,UH];if(!WLD)WMO[0]=WMO[1]=0};
// --- passer d'une région à l'autre sans rien voir
let UA=[0,0,0];const uSh=(L,x,z)=>{for(const o of L){if(typeof o.x==='number'){o.x+=x;o.z+=z}if(typeof o.x0==='number'){o.x0+=x;o.z0+=z}if(o.cp&&o.cp.x!==undefined&&o.cp!==o){o.cp.x+=x;o.cp.z+=z}}};
const uMk=r=>{const d=SV.wd,o=WWD[r]();if(o===d)return;if(d.fo==='m'&&d.mk){o.fo='m';o.mk=[d.mk[0]+RO[RGi][0]-RO[r][0],d.mk[1]+RO[RGi][1]-RO[r][1],d.mk[2]]}else if(o.fo==='m'){o.fo='';o.mk=0}if(d.fo==='m'){d.fo='';d.mk=0}};
const uGo=r=>{const x=RO[RGi][0]-RO[r][0],z=RO[RGi][1]-RO[r][1],A=VIE.A,V=VIE.V,q=VIE.q;wSave();uMk(r);
 for(const c of[...W.cp,...W.vg]){if(c.on===1){c.on=0;c.e=[]}}for(const b of W.bs)if(b.e){b.e=null;b.w=0}advReset();for(const e of E)if(alive(e)&&wDm(e)<20)burst(e.x,e.z,1.2,[.5,.4,.7]);E=[];TLG=[];SHO=[];ARR=[];SEA=[];FALL=[];BLT=[];TRL=[];WBL=[];GHO.length=0;ZN.length=0;
 rgSwap(r);SV.rg=r;SV.wd=WWD[r]();me.x+=x;me.z+=z;cx+=x;cz+=z;DV.shift(x,z);for(const v of eye.keys())if(v!==1)eye[v]+=v?z:x;for(const L of[PT,COIN,RNGS,ERG,CR,W.fl,W.dr,TRS_.z,TRS_.dbl,TRS_.fox])uSh(L,x,z);for(const c of CR)for(const l of c.L){l[0]+=x;l[1]+=z}
 VIE.rg=r;paInit();VIE.A=A.filter(a=>hypot(a.x+x-me.x,a.z+z-me.z)<26);uSh(VIE.A,x,z);VIE.V=V.filter(v=>v===q?.v||hypot(v.x+x-me.x,v.z+z-me.z)<26);for(const v of VIE.V){v.x+=x;v.z+=z;v.p=v.p.map(p=>[p[0]+x,p[1]+z])}if(q){VIE.q=q;if(q.x!==undefined&&q.o){q.x+=x;q.z+=z;if(q.o!==q){q.o.x+=x;q.o.z+=z}}else if(q.x!==undefined){q.x+=x;q.z+=z}}
 for(const c of W.cp){c.on=c.on===2?2:0;c.e=[]}W.ot_=null;W.rg='';mGoT='';uFrame();wNear(1);if(!SV.wd.hi)SV.wd.hi={};dropsKeep();
 const l=G_().lvs[0],k='w_r'+r;if(!(UF['b'+r]>T)){const nw=!SV.hs[k];SV.hs[k]=1;W.bn=T;banner(G_().n,lvl()<l-1?'Danger, niveau '+l+' conseillé':G_().t);if(nw)SFX.super()}UF['b'+r]=T+90;UF['b'+[0,1,2].find(i=>i!==r)]=UF['b'+[0,1,2].find(i=>i!==r)]||0;save();stIntro()};
// les objets tombés dans l'autre région y restent, ceux d'ici reviennent
const dropsKeep=()=>{W.dr=W.dr.filter(o=>wDm(o)<30)};
const uStep=()=>{if(W.cave||CZ.on||CZ.e||RC.on||TK.on||TRL_.some(t=>t.on)||me.st==='dead')return;const x=uX(me.x),z=uZ(me.z),r=uRg(x,z);if(r===RGi||r>2)return;const d=r+RGi===1?abs(z+104):r+RGi===2?abs(x-104):6,near=E.some(e=>alive(e)&&wDm(e)<19);if(d>25||d>1.6&&!near)uGo(r)};
// ambiance : la lumière et les couleurs glissent d'une région à l'autre
const uAmb=()=>{if(!WLD||phase==='menu'||W.cave||!UF.ok)return;const b=uB(uX(cx),uZ(cz));UA=b;const v=max(0,1-b[0]-b[1]-b[2]),F=[.98,.86,1.10],Fs=[.90,.80,1.02];for(let i=0;i<3;i++){RMA[i]=RGN[0].a[i]*v+RGN[1].a[i]*b[0]+RGN[2].a[i]*b[1]+F[i]*b[2];RMS[i]=RGN[0].s[i]*v+RGN[1].s[i]*b[0]+RGN[2].s[i]*b[1]+Fs[i]*b[2]}},
 uTon=()=>{const t=RGN[2].ton,f=[.80,.74,.98];return[0,1,2].map(i=>1+(t[i]-1)*UA[1]+(f[i]-1)*UA[2])},uNg=()=>W.cave?!!G_().glace:UA[0]>.5,uBd=()=>W.cave?1:clamp(abs(UA[0]*2-1)*3,0,1);
// modèles : ceux d'ici, plus ceux de la région voisine quand on s'en approche ; les autres sont rendus au téléphone
const mdUse={};const mdStep=()=>{const x=uX(me.x),z=uZ(me.z),want=new Set(G_().mdl);if(!W.cave)for(let r=0;r<3;r++)if(r!==RGi){const[a,b]=RO[r],d=hypot(max(0,abs(x-a)-104),max(0,abs(z-b)-104));if(d<34)for(const k of RGN[r].mdl)want.add(k)}
 for(const k of want){mdUse[k]=T;if(!MDL[k]&&!wLd[k]){wLd[k]=1;loadMdl(k).then(m=>{MDL[k]=m}).catch(()=>{wLd[k]=0})}}for(let r=0;r<3;r++)for(const k of RGN[r].mdl)if(MDL[k]&&!want.has(k)&&T-(mdUse[k]||0)>25&&!E.some(e=>ET[e.k]?.m===k||e.T_.m===k))rgFree(k)};

// bord utile de chaque région pour les semis : ouvert du côté des voisines
const uBx=(r,x,z)=>r===0?x<-95||z>95||x>(z<68?103.5:95)||z<-103.5||hypot(x-99,z+101)<17:r===1?abs(x)>95||z<-95||z>103.5:x>95||z>95||x<(z<96?-103.5:-95)||z<-95||x<-86&&z<-70;
// le brouillard de la carte se lève aussi de l'autre côté des frontières
const uRev=()=>{const x=uX(me.x),z=uZ(me.z);for(let r=0;r<3;r++)if(r!==RGi){const a=x-RO[r][0],b=z-RO[r][1],F=RGN[r].S?.fog;if(!F||abs(a)>116||abs(b)>116)continue;let n=0;const R=15;for(let j=floor((b-R-W0)/FGC);j<=(b+R-W0)/FGC;j++)for(let i=floor((a-R-W0)/FGC);i<=(a+R-W0)/FGC;i++){if(i<0||j<0||i>=FGN||j>=FGN)continue;const u=W0+(i+.5)*FGC-a,v=W0+(j+.5)*FGC-b;if(u*u+v*v<R*R&&!F[j*FGN+i]){F[j*FGN+i]=1;n++}}if(n){RGN[r].S.fgN+=n;const m=RGN[r].mp;if(m)m.fg=null;const wd=WWD[r]();let s='';for(let i=0;i<F.length;i+=4)s+=(F[i]|F[i+1]<<1|F[i+2]<<2|F[i+3]<<3).toString(16);wd.f=s}}};
