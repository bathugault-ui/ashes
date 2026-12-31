// Salle du dojo, éclairage et mise en scène
const CD=[];
const S=(g,x,y,z,sx,sy,sz,c,p=0,rx=0,ry=0,rz=0,B=STA)=>push(B,g===LSP&&sx<.2&&sy<.2&&sz<.2?LPE:g===LCY&&sx<.06&&sz<.06?LTI:g,trs(x,y,z,rx,ry,rz,sx,sy,sz),c,p);
const beam=(a,b,r,c,p=4)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d);S(CYL,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,c,p,Math.acos(clamp(d[1]/l,-1,1)),atan2(d[0],d[2]))};
let sd=11;const sr=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+sd/2147483647*(a-b)};
const K1=hex('#5a2f22'),K2=hex('#3a1e1a'),K3=hex('#7c4630'),LQ=hex('#8e1d20'),LQ2=hex('#5e1218'),AU=hex('#d9a845'),STO=hex('#5c5860'),STO2=hex('#78747c'),CLO=hex('#8c1c26'),INK=hex('#20202c'),PAP=hex('#efe2c0');
const LI=[],lamp=(x,y,z,r,c)=>LI.push([x,y,z,r,c]);
const BZ=-5.6,FX=10.9,FZ=7.4;
const room0=()=>{
 // cadre laqué du tapis de combat
 for(const s of[-1,1]){S(BOX,0,.035,.55+s*5.66,19.1,.12,.24,LQ,0);S(BOX,s*9.42,.035,.55,.24,.12,11.5,LQ,0);for(const q of[-1,1]){S(BOX,s*9.42,.06,.55+q*5.66,.44,.14,.44,AU,2.05)}}
 // mur du fond : soubassement, cloisons, poutres
 S(BOX,0,.22,BZ-.12,FX*2+.6,.46,.34,K2,4);S(BOX,0,3.35,BZ-.1,FX*2+.6,.3,.36,K1,4);S(BOX,0,4.35,BZ-.1,FX*2+.6,.26,.4,K1,4);S(BOX,0,3.85,BZ-.2,FX*2+.6,.8,.1,hex('#38304a'),4);
 for(let i=-5;i<=5;i++){const x=i*2.12;S(BOX,x,2.25,BZ,.3,4.5,.36,K1,4);S(BOX,x,.3,BZ+.06,.42,.5,.42,STO,5);S(BOX,x,3.35,BZ+.12,.4,.4,.28,K3,4);S(BOX,x,3.35,BZ+.27,.17,.17,.05,AU,2.05);
  if(i<5){const cx=x+1.06,art=abs(cx)<4.4;if(art)S(BOX,cx,1.83,BZ-.08,1.86,2.76,.06,WH,10);else if(i!==3){S(BOX,cx-.46,1.83,BZ-.09,.96,2.76,.06,WH,9);S(BOX,cx+.46,1.83,BZ-.04,.96,2.76,.06,WH,9)}else{S(BOX,cx-.46,1.83,BZ-.09,.96,2.76,.06,WH,9);S(BOX,cx+.62,.16,BZ+1.02,.96,2.5,.06,WH,9,PI/2-.09,.32)}}}
 // murs latéraux
 for(const s of[-1,1]){S(BOX,s*FX,.22,1,.34,.46,13.4,K2,4);S(BOX,s*FX,3.35,1,.36,.3,13.4,K1,4);for(let j=0;j<6;j++){const z=BZ+.1+j*2.5;S(BOX,s*FX,1.8,z,.36,3.5,.3,K1,4);S(BOX,s*FX,.3,z,.46,.5,.42,STO,5);if(j<5)for(const q of[-.58,.58])S(BOX,s*(FX+.07),1.83,z+1.25+q,1.16,2.76,.06,WH,9,0,PI/2)}}
 // grands piliers laqués, bagues d'or, cordes sacrées
 for(const s of[-1,1])for(const z of[-4.3]){const x=s*8.2;S(CYL,x,.12,z,.62,.26,.62,STO,5);S(CYL,x,.3,z,.5,.14,.5,STO2,5);S(CYL,x,2.6,z,.34,4.8,.34,LQ,4);for(const y of[.46,2.9])S(CYL,x,y,z,.375,.16,.375,AU,2.05);for(let i=0;i<9;i++){const a=i/9*2*PI;S(SPH,x+sin(a)*.4,1.75,z+cos(a)*.4,.17,.12,.17,hex('#d8c08a'),7,0,a+PI/2,.35)}for(const a of[-.7,0,.7])for(let k=0;k<3;k++)S(BOX,x+sin(a)*.5+(k&1?.05:-.02),1.52-k*.13,z+cos(a)*.5,.15,.15,.02,hex('#f2efe6'),0,0,a,k&1?.5:-.5)}
 // autel : estrade, râtelier de sabres, tambour
 S(BOX,0,.14,-4.72,6.6,.3,1.3,K1,8);S(BOX,0,.3,-4.05,6.7,.08,.12,LQ,0);for(const s of[-1,1])S(BOX,s*3.25,.3,-4.05,.2,.16,.2,AU,2.05);
 for(const s of[-1,1]){S(BOX,s*.95,.8,-4.9,.1,1.1,.14,K2,4);S(BOX,s*.95,.32,-4.8,.2,.08,.5,K2,4)}for(let k=0;k<3;k++){const y=.62+k*.27;for(const s of[-1,1])S(BOX,s*.95,y-.05,-4.76,.09,.07,.2,K3,4);S(CYL,.12,y+.02,-4.72,.035,1.75,.05,[INK,LQ,hex('#1d2f58')][k],0,0,0,PI/2);S(CYL,-.93,y+.02,-4.72,.034,.5,.045,hex('#c9bfa8'),4,0,0,PI/2);S(CYL,-.66,y+.02,-4.72,.09,.03,.09,AU,2.05,0,0,PI/2)}
 {const x=-2.45,z=-4.75;S(CYL,x,1.12,z,.66,.9,.66,LQ,4,PI/2);for(const s of[-1,1]){S(CYL,x,1.12,z+s*.46,.63,.05,.63,PAP,0,PI/2);S(CYL,x,1.12,z+s*.42,.69,.09,.69,INK,0,PI/2);S(BOX,x+s*.62,.62,z,.12,.8,.7,K2,4,0,0,s*.25)}for(let i=0;i<14;i++){const a=i/14*2*PI;S(SPH,x+sin(a)*.655,1.12+cos(a)*.655,z+.47,.035,.035,.03,AU,2.05)}for(let i=0;i<3;i++){const a=i*2.094;S(SPH,x+sin(a)*.17,1.12+cos(a)*.17,z+.49,.13,.13,.012,LQ2,0)}}
 {const x=2.5,z=-4.75;S(CYL,x,.42,z,.34,.3,.34,STO,5);S(SPH,x,.7,z,.4,.24,.4,hex('#6f6a58'),2);S(CYL,x,.86,z,.33,.08,.33,AU,2.05);for(let i=0;i<5;i++)beam([x+sr(.14,-.14),.86,z+sr(.14,-.14)],[x+sr(.22,-.22),1.35+sr(.2),z+sr(.2,-.2)],.012,hex('#8a5a3a'),0)}
 // étendards
 for(const s of[-1,1]){for(const x of[5.3,7.42]){const X=s*(x-.02);if(x===7.42&&s>0)continue;S(BOX,X,2.05,BZ+.34,.78,2.3,.02,CLO,12);S(CYL,X,3.22,BZ+.34,.03,.95,.03,AU,2.05,0,0,PI/2)}}
 // lanternes de papier suspendues
 for(const[x,y,z]of[[-6.35,2.95,-4.6],[-3.18,3.25,-4.9],[3.18,3.25,-4.9],[6.35,2.95,-4.6],[-9.9,2.7,-1.2],[9.9,2.7,-1.2],[-9.9,2.7,1.0]]){S(SPH,x,y,z,.27,.36,.27,hex('#ffb25a'),11);S(CYL,x,y+.35,z,.14,.07,.14,INK);S(CYL,x,y-.35,z,.14,.07,.14,INK);beam([x,y+.36,z],[x,y+1.3,z],.014,INK,0);beam([x,y-.36,z],[x,y-.62,z],.02,LQ,0)}
 // braseros
 for(const[x,z]of[[-8.55,-1.9],[8.55,-1.9]]){for(let i=0;i<3;i++){const a=i*2.094+.4;beam([x+sin(a)*.5,0,z+cos(a)*.5],[x+sin(a)*.14,.62,z+cos(a)*.14],.045,INK,2)}S(TOR,x,.36,z,.27,.16,.27,INK,2);S(CON,x,.98,z,.55,.5,.55,hex('#2c2a36'),2,PI);S(TOR,x,.98,z,.5,.32,.5,hex('#4a4656'),2);for(let i=0;i<9;i++){const a=sr(6.28),r=sr(.34);S(BOX,x+sin(a)*r,1+sr(.1),z+cos(a)*r,.12,.11,.26,[1,.38,.08],.75,sr(1),sr(6))}}
 // bougies au sol et talismans
 const cand=(x,z,h)=>{S(CYL,x,h/2+.03,z,.055,h,.055,PAP,0);S(SPH,x,h+.03,z,.055,.03,.055,[1,.75,.4],.8);S(SPH,x,.03,z,.1,.03,.1,PAP,0);CD.push([x,h+.03,z])};
 for(const s of[-1,1])for(const[x,z,h]of[[6.9,-4.9,.34],[7.2,-4.72,.22],[6.72,-4.6,.16],[9.95,1.0,.3],[10.15,1.25,.2],[9.9,1.4,.14],[3.6,-3.75,.2],[3.8,-3.6,.13]])cand(s*x,z,h);
 for(let i=0;i<15;i++){const x=sr(8.6,-8.6),z=sr(5.6,-4.4);S(BOX,x,.075,z,.15,.012,.36,PAP,0,sr(.1,-.1),sr(6));const a=sd%628/100;S(BOX,x,.084,z,.045,.01,.24,LQ,0,0,a)}
 // débris : éclats de bois, papier, caisse éventrée, mannequin tranché
 for(let i=0;i<30;i++){const x=7.4+sr(1.7,-1.7),z=-3.6+sr(1.5,-1.2);S(BOX,x,.07,z,.05,.05,sr(.7,.2),i&1?K3:K2,4,sr(.3,-.3),sr(6))}
 for(let i=0;i<26;i++){const x=sr(9,-9),z=sr(5.8,-4);S(BOX,x,.06,z,.035,.03,sr(.3,.08),i%3?K3:hex('#c9b98a'),4,0,sr(6))}
 {const x=-7.5,z=3.7;S(CYL,x,.08,z,.38,.18,.38,STO,5);S(CYL,x,.55,z,.16,.9,.16,hex('#c0a263'),4);for(const y of[.35,.7])S(CYL,x,y,z,.18,.07,.18,hex('#8a6a3c'),7);S(CYL,x,1.0,z,.16,.05,.16,hex('#e6cf96'),7,.0,0,.35);S(CYL,x+.95,.2,z+.5,.17,1.05,.17,hex('#c0a263'),4,PI/2,1.0);S(SPH,x+1.55,.24,z+.88,.23,.23,.23,hex('#d2b678'),7)}
 for(const[x,z,s,r]of[[8.3,4.5,.95,.3],[9.2,3.7,.8,.9],[-9.0,-3.7,.8,.2]]){S(BOX,x,s/2,z,s,s,s,K1,8,0,r);S(BOX,x,s*.12,z,s*1.06,s*.14,s*1.06,K2,4,0,r);S(BOX,x,s*.9,z,s*1.06,s*.14,s*1.06,K2,4,0,r)}
 S(CYL,8.75,.42,5.6,.34,.84,.34,K3,4);for(const y of[.18,.66])S(CYL,8.75,y,5.6,.36,.07,.36,INK,2);
};
