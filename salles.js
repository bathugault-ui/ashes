// Les salles du dojo : décor, lumières, vagues de démons
const H=hex,FLM=[],LGT=[],BN={x0:-9.9,x1:9.9,z0:-3.55,z1:6.4},OBS=[],GATE={x:9.85,z:.6,open:0,t:0};
const pal={k1:K1,k2:K2,k3:K3};
// éléments réutilisables
const brasero=(x,z)=>{for(let i=0;i<3;i++){const a=i*2.094+.4;beam([x+sin(a)*.5,0,z+cos(a)*.5],[x+sin(a)*.14,.62,z+cos(a)*.14],.045,INK,2)}S(TOR,x,.36,z,.27,.16,.27,INK,2);S(CON,x,.98,z,.55,.5,.55,H('#2c2a36'),2,PI);S(TOR,x,.98,z,.5,.32,.5,H('#4a4656'),2);for(let i=0;i<9;i++){const a=sr(6.28),r=sr(.34);S(BOX,x+sin(a)*r,1+sr(.1),z+cos(a)*r,.12,.11,.26,[1,.38,.08],.75,sr(1),sr(6))}};
const lant=(x,y,z,s=1,c=H('#ffb25a'),l=1.3)=>{S(SPH,x,y,z,.27*s,.36*s,.27*s,c,11);S(CYL,x,y+.35*s,z,.14*s,.07*s,.14*s,INK);S(CYL,x,y-.35*s,z,.14*s,.07*s,.14*s,INK);if(l)beam([x,y+.36*s,z],[x,y+l,z],.014,INK,0);beam([x,y-.36*s,z],[x,y-.62*s,z],.02,LQ,0)};
const bougie=(x,z,h)=>{S(CYL,x,h/2+.03,z,.055,h,.055,PAP,0);S(SPH,x,h+.03,z,.055,.03,.055,[1,.75,.4],.8);S(SPH,x,.03,z,.1,.03,.1,PAP,0);CD.push([x,h+.03,z])};
const mur=(k1,k2,k3,fill)=>{S(BOX,0,.22,BZ-.12,FX*2+.6,.46,.34,k2,4);S(BOX,0,3.35,BZ-.1,FX*2+.6,.3,.36,k1,4);S(BOX,0,4.35,BZ-.1,FX*2+.6,.26,.4,k1,4);S(BOX,0,3.85,BZ-.2,FX*2+.6,.8,.1,k2,4);
 for(let i=-5;i<=5;i++){const x=i*2.12;S(BOX,x,2.25,BZ,.3,4.5,.36,k1,4);S(BOX,x,.3,BZ+.06,.42,.5,.42,STO,5);S(BOX,x,3.35,BZ+.12,.4,.4,.28,k3,4);S(BOX,x,3.35,BZ+.27,.17,.17,.05,AU,2.05);if(i<5)fill(x+1.06,i)}
 for(const s of[-1,1]){S(BOX,s*FX,.22,1,.34,.46,13.4,k2,4);S(BOX,s*FX,3.35,1,.36,.3,13.4,k1,4);for(let j=0;j<6;j++){const z=BZ+.1+j*2.5;S(BOX,s*FX,1.8,z,.36,3.5,.3,k1,4);S(BOX,s*FX,.3,z,.46,.5,.42,STO,5);if(j<5&&!(j===2))S(BOX,s*(FX+.07),1.83,z+1.25,2.3,2.76,.06,k2,4,0,PI/2)}}};
const etendard=(x,z,c=CLO)=>{S(BOX,x,2.05,z,.78,2.3,.02,c,12);S(CYL,x,3.22,z,.03,.95,.03,AU,2.05,0,0,PI/2)};
// --- 2. cour sous la pluie
const room1=()=>{const MU=H('#cfc9bd'),TU=H('#3a4358'),TU2=H('#2a3146'),MO=H('#4d6b34'),MO2=H('#36522c'),RG_=H('#b2241d'),RG2=H('#d2531f');
 const toit=(x,z,w,ry)=>{const C=cos(ry),N=sin(ry),q=(a,y,b)=>[x+a*C+b*N,y,z-a*N+b*C];for(const s of[-1,1]){const p=q(0,2.52,s*.34);S(BOX,p[0],p[1],p[2],w,.10,.86,TU2,5,s*.52,ry)}const n=Math.round(w/.36);for(let i=0;i<n;i++)for(const s of[-1,1]){const a=q((i+.5)*w/n-w/2,2.80,s*.02),b=q((i+.5)*w/n-w/2,2.34,s*.80);beam(a,b,.075,i%2?TU:H('#465069'),5);S(SPH,b[0],b[1],b[2],.085,.085,.085,H('#566080'),5)}const a=q(-w/2-.1,2.90,0),b=q(w/2+.1,2.90,0);beam(a,b,.13,TU,5);for(const e of[a,b])S(SPH,...e,.2,.24,.2,TU2,5)};
 const pan=(x,z,w,ry)=>{S(BOX,x,1.15,z,w,2.1,.24,MU,0,0,ry);S(BOX,x,.24,z,w+.05,.5,.42,STO,5,0,ry);S(BOX,x,2.2,z,w,.16,.34,K2,4,0,ry);const n=Math.max(2,Math.round(w/2.4));for(let i=0;i<=n;i++){const a=i/n*w-w/2;S(BOX,x+a*cos(ry),1.2,z-a*sin(ry),.2,2.3,.34,K2,4,0,ry)}toit(x,z,w,ry)};
 pan(-6.6,BZ-.1,8.4,0);pan(6.6,BZ-.1,8.4,0);pan(-FX,-1.9,7.0,PI/2);pan(-FX,5.6,5.6,PI/2);pan(FX,-3.2,4.6,PI/2);pan(FX,5.0,6.0,PI/2);
 // torii
 for(const s of[-1,1]){S(CYL,s*1.75,1.9,BZ+.35,.20,3.8,.20,LQ,4);S(CYL,s*1.75,.24,BZ+.35,.30,.5,.30,INK,5);S(CYL,s*1.75,.62,BZ+.35,.24,.10,.24,AU,2.05)}S(BOX,0,2.85,BZ+.35,4.3,.24,.24,LQ,4);S(BOX,0,3.62,BZ+.35,5.5,.26,.34,LQ,4);S(BOX,0,3.84,BZ+.35,5.9,.17,.46,INK,4);S(BOX,0,3.24,BZ+.36,.5,.52,.14,AU,2.05);for(const s of[-1,1])S(BOX,s*2.85,3.92,BZ+.35,.6,.17,.44,INK,4,0,0,s*.24);
 for(let i=0;i<9;i++){const x=-1.4+i*.35;S(SPH,x,2.56-.18*sin(i/8*PI),BZ+.42,.16,.11,.11,H('#d8c08a'),7,0,0,(i-4)*.05)}for(const x of[-.9,0,.9])for(let k=0;k<3;k++)S(BOX,x+(k&1?.05:-.02),2.2-k*.13,BZ+.44,.15,.15,.02,H('#f2efe6'),0,0,0,k&1?.5:-.5);
 // marches et lanternes de pierre
 S(BOX,0,.10,BZ+.55,4.2,.2,1.1,STO2,5);S(BOX,0,.24,BZ+.2,3.6,.2,.8,STO,5);
 const toro=(x,z)=>{S(CYL,x,.09,z,.42,.18,.42,STO,5);S(CYL,x,.62,z,.16,.95,.16,STO2,5);S(CYL,x,1.14,z,.34,.12,.34,STO,5);S(BOX,x,1.40,z,.36,.40,.36,[1,.62,.22],.85);for(const a of[-1,1])for(const b of[-1,1])S(BOX,x+a*.19,1.40,z+b*.19,.08,.42,.08,STO,5);S(CON,x,1.80,z,.56,.36,.56,STO2,5);S(SPH,x,2.04,z,.10,.13,.10,STO,5);S(SPH,x-.2,1.72,z+.2,.16,.07,.16,MO,7)};
 for(const[x,z]of[[-7.4,-3.6],[7.4,-3.6],[-7.9,4.9],[7.6,5.2]]){toro(x,z);OBS.push([x,z,.5])}
 // érables rouges, pins, bambous, buissons
 const arbre=(x,z,h,c,c2,n=11)=>{beam([x,0,z],[x+.18,h*.55,z],.17,K2,4);beam([x+.18,h*.5,z],[x-.5,h*.86,z+.2],.10,K2,4);beam([x+.18,h*.5,z],[x+.8,h*.9,z-.1],.10,K2,4);for(let i=0;i<n;i++){const a=sr(6.28),r=sr(1.25,.2);S(SPH,x+.1+sin(a)*r,h+sr(.55,-.35),z+cos(a)*r*.7,sr(.72,.45),sr(.42,.28),sr(.66,.42),i%3?c:c2,6.0*0+7)}};
 arbre(-9.0,-4.7,3.3,RG_,RG2);arbre(9.3,-4.7,3.5,RG_,RG2);arbre(-9.7,6.7,2.8,RG_,RG2,9);
 for(let i=0;i<13;i++){const x=(i<7?-4.9+i*.32:3.0+(i-7)*.32),z=BZ-1.1-sr(.6),h=sr(5.2,4.1);S(CYL,x,h/2,z,.075,h,.075,i%2?H('#6f8f3c'):H('#567a34'),0);for(let k=1;k<6;k++)S(CYL,x,k*h/6,z,.09,.04,.09,H('#3d5a28'));for(let k=0;k<4;k++)S(SPH,x+sr(.5,-.5),h-sr(1.3),z+.2,.34,.07,.14,H('#7fa845'),0,0,sr(6),sr(.5,-.5))}
 for(let i=0;i<26;i++){const s=i<9?0:i<18?1:2,x=s===0?-9.9+sr(1.2):s===1?9.9-sr(1.2):sr(4.4,-4.4)+(sr()<.5?-3.6:3.6),z=s===2?BZ+.55+sr(.3):sr(6.2,-4);if(s!==2&&abs(z-.6)<2)continue;S(SPH,x,.16,z,sr(.42,.24),sr(.34,.2),sr(.4,.24),i%2?MO:MO2,7)}
 for(let i=0;i<20;i++){const x=sr(9.6,-9.6),z=sr()<.5?-4.4-sr(.4):6.1+sr(.8);S(SPH,x,.06,z,sr(.28,.12),sr(.16,.08),sr(.24,.12),i%2?STO:STO2,5)}
 // bassin
 {const x=4.6,z=-4.55;S(CYL,x,.28,z,.52,.56,.52,STO,5);S(CYL,x,.56,z,.40,.04,.40,H('#22405e'),2);S(TOR,x,.55,z,.46,.42,.46,STO2,5);beam([x+.9,.0,z-.1],[x+.9,1.05,z-.1],.07,H('#7d9a48'),0);beam([x+.95,.98,z-.1],[x+.25,.84,z],.055,H('#8fae54'),0)}
 for(let i=0;i<12;i++){const x=sr(9,-9),z=sr(6,-4);S(BOX,x,.05,z,.11,.012,.11,sr()<.6?RG_:RG2,0,0,sr(6))}
 LGT.push([-7.4,1.7,-3.6,5.2,[1.15,.62,.24],0],[7.4,1.7,-3.6,5.2,[1.15,.62,.24],.4],[-7.9,1.7,4.9,5.0,[1.1,.6,.24],.7],[7.6,1.7,5.2,5.0,[1.1,.6,.24],1],[0,4.6,-3.2,8,[.34,.40,.52],-1],[0,5,4,9,[.24,.28,.36],-1])};
// --- 3. salle des armures
const armure=(x,z,ry,c,c2,s=1)=>{const C=cos(ry),N=sin(ry),A=(g,a,y,b,sx,sy,sz,col,p=0,rx=0,r2=0,rz=0)=>S(g,x+(a*C+b*N)*s,y*s,z+(-a*N+b*C)*s,sx*s,sy*s,sz*s,col,p,rx,ry+r2,rz);
 A(BOX,0,.16,0,.95,.32,.8,K1,8);A(BOX,0,.34,0,1.0,.06,.86,INK,0);A(BOX,0,.62,0,.12,.6,.12,K2,4);
 for(const q of[-1,1]){A(CYL,q*.19,.62,.08,.13,.52,.13,c2,0);A(BOX,q*.19,.60,.20,.20,.40,.06,AU,2.05)}
 for(let k=0;k<4;k++)for(const q of[-1.5,-.5,.5,1.5])A(BOX,q*.19,1.02-k*.085,.17-abs(q)*.03+k*.015,.18,.10,.05,k%2?c:c2,0,-.16,q*.18);
 A(CYL,0,1.26,0,.32,.40,.25,c,0);for(let k=0;k<4;k++)A(TOR,0,1.12+k*.10,0,.325,.10,.255,k%2?AU:c2,k%2?2.05:0);A(BOX,0,1.32,.24,.26,.24,.05,AU,2.05);
 for(const q of[-1,1]){for(let k=0;k<4;k++)A(BOX,q*(.42+k*.012),1.42-k*.095,.0,.10,.11,.34,k%2?c2:c,0,0,0,q*.18);A(CYL,q*.44,1.02,.05,.085,.42,.085,c2,0,0,0,q*.10);A(SPH,q*.47,.80,.08,.09,.10,.09,INK,0)}
 A(SPH,0,1.76,.02,.19,.20,.18,H('#1c1a22'),2);A(SPH,0,1.72,.13,.13,.13,.08,H('#8e1d20'),0);for(const q of[-1,1])A(SPH,q*.055,1.75,.20,.028,.014,.015,[1,.72,.2],.85);A(SPH,0,1.90,0,.235,.17,.235,c,2);A(TOR,0,1.86,0,.26,.16,.27,c2,2);for(const q of[-1,1]){A(CON,q*.17,2.16,.16,.035,.46,.035,AU,2.05,0,0,-q*.42);A(BOX,q*.26,1.72,.02,.05,.22,.30,c2,0,0,0,q*.35)}A(SPH,0,1.98,.20,.07,.07,.03,AU,2.05)};
const room2=()=>{const P1_=H('#3b2430'),P2_=H('#241622'),P3_=H('#5a3340'),TE=H('#17344a');
 mur(P1_,P2_,P3_,(cx,i)=>{S(BOX,cx,1.83,BZ-.08,1.86,2.76,.06,i%2?TE:H('#4a1420'),i%2?10:0);if(!(i%2)){S(TOR,cx,2.3,BZ-.02,.42,.30,.42,AU,2.05,PI/2);S(SPH,cx,2.3,BZ-.02,.14,.14,.04,AU,2.05);for(let k=0;k<3;k++){const a=k*2.094;S(SPH,cx+sin(a)*.23,2.3+cos(a)*.23,BZ-.02,.11,.11,.03,AU,2.05)}}});
 const C1=[[H('#a81e22'),H('#e0b04a')],[H('#22427e'),H('#c8d2e6')],[H('#23232c'),H('#b3261e')],[H('#2f6b4a'),H('#e6d9a8')],[H('#6a2a7a'),H('#e0b04a')]];
 [-8.3,-4.9,4.9,8.3].forEach((x,i)=>armure(x,-4.75,0,...C1[i],1.18));armure(0,-4.55,0,H('#8e1218'),H('#f0c050'),1.55);S(BOX,0,.10,-4.6,2.4,.2,1.7,LQ,0);S(BOX,0,.21,-3.74,2.5,.05,.08,AU,2.05);
 armure(-9.9,3.2,PI/2,...C1[4],1.1);armure(-9.9,-1.9,PI/2,...C1[2],1.1);armure(9.9,4.4,-PI/2,...C1[1],1.1);
 for(const x of[-2.75,2.75]){for(const s of[-1,1])S(BOX,x+s*.62,.85,BZ+.62,.09,1.7,.12,K2,4);for(let k=0;k<3;k++){const y=.55+k*.42;S(BOX,x,y,BZ+.66,1.4,.05,.10,K3,4);beam([x-.95,y+.09,BZ+.74],[x+.95,y+.09,BZ+.74],.034,[INK,LQ,H('#1d2f58')][k],0);S(CYL,x-.42,y+.09,BZ+.74,.08,.03,.08,AU,2.05,0,0,PI/2)}}
 // râteliers de lances et coffres, au bord de la salle
 for(const s of[-1,1]){const x=s*6.6,z=BZ+.7;for(let k=0;k<4;k++){const q=x+(k-1.5)*.26;beam([q,0,z],[q,3.0,z-.2],.030,K3,4);S(CON,q,3.18,z-.21,.05,.36,.05,H('#cdd2de'),2);S(SPH,q,2.92,z-.2,.09,.10,.09,LQ,7)}S(BOX,x,1.3,z+.02,1.3,.08,.12,K2,4)}
 for(const[x,z,r]of[[-7.9,5.7,.2],[7.7,5.8,-.3]]){S(BOX,x,.34,z,1.2,.62,.7,K1,8,0,r);S(BOX,x,.70,z,1.26,.16,.76,INK,0,0,r);S(BOX,x,.60,z+.37,.2,.2,.05,AU,2.05,0,r);OBS.push([x,z,.75])}
 for(const s of[-1,1]){brasero(s*5.4,-2.95);FLM.push([s*5.4,-2.95,s>0?3:0]);OBS.push([s*5.4,-2.95,.7])}
 for(const s of[-1,1])for(const x of[1.75,7.2])etendard(s*x,BZ+.36,s*x<0?H('#8c1c26'):H('#1f3a6b'));
 for(const x of[-7,-3.5,3.5,7])lant(x,3.1,-3.9,1.1);for(const[x,z]of[[-9.7,.8],[-9.7,5.6]])lant(x,2.8,z);
 for(const s of[-1,1])for(const[x,z,h]of[[1.45,-3.75,.3],[1.65,-3.6,.2],[1.3,-3.6,.14],[9.3,-3.4,.3],[9.1,-3.6,.2]])bougie(s*x,z,h);
 LGT.push([-5.4,1.7,-2.95,7.5,[1.9,.87,.28],2],[5.4,1.7,-2.95,7.5,[1.9,.87,.28],3],[0,2.4,-3.2,5.5,[1.0,.62,.26],-1],[-7,2.9,-3.4,5,[.95,.52,.21],-1],[7,2.9,-3.4,5,[.95,.52,.21],-1],[-9.2,2.6,3.6,6,[.95,.52,.21],-1],[9.2,2.6,3.6,6,[.95,.52,.21],-1])};
// --- 4. pont des lanternes
const room3=()=>{const EA=H('#101a34');
 // nuit : lune, collines
 S(SPH,-5.6,6.4,-17,2.6,2.6,.3,[1,.93,.74],.92);for(let i=0;i<9;i++){const x=-20+i*5+sr(1.5,-1.5);S(CON,x,1.4,-15-sr(3),4.6,sr(6.5,4),2.4,i%2?H('#16203e'):H('#1c2a4c'),0)}
 // pavillon au fond
 {const z=-11.5;S(BOX,3.5,.6,z,7,1.2,3,H('#241a2c'),4);for(let i=0;i<6;i++)S(BOX,.4+i*1.24,2.1,z+1.2,.2,2.2,.2,LQ,4);S(BOX,3.5,2.0,z+.9,6.4,1.9,.05,[1,.66,.28],.80);for(let i=0;i<13;i++)S(BOX,.5+i*.5,2.0,z+.96,.05,1.9,.05,INK);S(BOX,3.5,2.0,z+.96,6.4,.05,.05,INK);S(BOX,3.5,3.35,z+.9,8.6,.18,3.6,H('#2a3146'),5,.16);S(CON,3.5,4.2,z,5.4,1.7,2.6,H('#232a42'),5)}
 // garde-corps laqués
 for(const[z,h]of[[-3.18,1.0],[5.32,.50]]){for(let i=-6;i<=6;i++){const x=i*1.86;S(CYL,x,h/2,z,.115,h,.115,LQ,4);S(SPH,x,h+.11,z,.15,.17,.15,AU,2.05);S(CYL,x,h*.25,z,.13,.06,.13,AU,2.05)}for(const y of h>.6?[.42,.84]:[.36])S(BOX,0,y,z,23,.10,.12,LQ,4)}
 S(BOX,0,-.02,-3.18,23,.18,.3,LQ2,4);S(BOX,0,-.02,5.32,23,.18,.3,LQ2,4);
 // portiques et guirlandes de lanternes
 for(const x of[-8.4,-2.8,2.8,8.4]){S(CYL,x,2.1,-3.55,.14,4.2,.14,LQ,4);S(BOX,x,4.1,-3.3,.16,.2,1.5,INK,4)}for(const y of[3.5,4.15])S(BOX,0,y,-3.55,21,.12,.14,LQ,4);
 for(let i=0;i<19;i++){const x=-9.0+i,y=3.05-.32*abs(sin(i/18*PI*3))+(i&1?.0:-.5);lant(x,y,-3.35+(i%3)*.08,i%4===0?1.35:.95,[H('#ffb25a'),H('#ff8a4a'),H('#ffd27a')][i%3],.6)}
 for(let i=0;i<12;i++){const x=-10.5+i*1.95+sr(.6,-.6);lant(x,2.2+sr(1.6),-6.2-sr(3),1.1,[H('#ffb25a'),H('#ff9a5a')][i%2],3)}
 // lanternes flottantes et nénuphars
 const flot=(x,z,s=1)=>{S(BOX,x,.05,z,.52*s,.08,.52*s,K3,4,0,.4);S(BOX,x,.27*s,z,.34*s,.38*s,.34*s,[1,.70,.30],.86,0,.4);for(const a of[-1,1])for(const b of[-1,1])S(BOX,x+(a*cos(.4)+b*sin(.4))*.18*s,.27*s,z+(-a*sin(.4)+b*cos(.4))*.18*s,.035,.42*s,.035,INK,0,0,.4)};
 for(const[x,z]of[[-9,-4.6],[-6.2,-5.3],[-3.9,-4.4],[-1,-5.6],[1.8,-4.7],[4.8,-5.4],[7.3,-4.5],[9.6,-5.6],[-8.6,6.5],[-5.2,7.3],[-1.6,6.6],[1.9,7.5],[5.5,6.6],[9.0,7.2]])flot(x,z,sr(1.15,.85));
 for(let i=0;i<30;i++){const x=sr(11,-11),z=sr()<.5?-4.2-sr(2.6):6.0+sr(2.2),r=sr(.42,.2);S(CYL,x,.02,z,r,.03,r,i%2?H('#2f6a4a'):H('#3f8054'),0,0,sr(6));if(i%5===0){for(let k=0;k<6;k++){const a=k*1.047;S(SPH,x+sin(a)*.10,.12,z+cos(a)*.10,.06,.12,.09,H('#f2a6c4'),0,.4*cos(a),0,-.4*sin(a))}S(SPH,x,.12,z,.05,.05,.05,AU,2.05)}}
 for(const s of[-1,1])for(const[x,z,h]of[[9.6,-2.6,.26],[9.4,-2.4,.18]])bougie(s*x,z,h);
 LGT.push([-7.5,2.9,-2.7,6,[1.1,.60,.26],-1],[-2.5,2.9,-2.7,6,[1.1,.60,.26],-1],[2.5,2.9,-2.7,6,[1.1,.60,.26],-1],[7.5,2.9,-2.7,6,[1.1,.60,.26],-1],[-6,.8,6.8,5.5,[1.0,.58,.25],.4],[0,.8,6.9,5.5,[1.0,.58,.25],.8],[6,.8,6.8,5.5,[1.0,.58,.25],0])};
// --- 5. sanctuaire de l'oni
const room4=()=>{const B1=H('#2c1c26'),B2=H('#1a1018'),B3=H('#4a2430'),OS=H('#d8cbb0');
 mur(B1,B2,B3,(cx,i)=>{if(abs(cx)>3.4)S(BOX,cx,1.83,BZ-.08,1.86,2.76,.06,H('#350f18'),0);else S(BOX,cx,1.83,BZ-.12,1.86,2.76,.06,H('#160a12'),0)});
 // masque d'oni géant au mur
 {const z=BZ+.55,R=H('#a8141c'),R2=H('#6e0d14');S(SPH,0,2.35,z,1.45,1.55,.75,R,4);S(SPH,0,1.35,z+.18,1.15,.75,.70,R2,4);for(const s of[-1,1]){S(SPH,s*.58,2.62,z+.62,.34,.17,.16,[1.,.62,.10],.93);S(SPH,s*.52,2.60,z+.76,.09,.13,.05,INK);S(BOX,s*.62,2.93,z+.62,.86,.20,.26,INK,0,0,0,s*.38);S(CON,s*1.05,4.15,z-.02,.30,1.9,.30,OS,5,0,0,-s*.36);S(TOR,s*.86,3.42,z,.33,.40,.33,AU,2.05,0,0,-s*.36);S(CON,s*.52,1.30,z+.78,.13,.62,.13,OS,0);S(SPH,s*.80,1.95,z+.50,.42,.34,.30,R,4)}S(SPH,0,2.18,z+.80,.30,.32,.30,R,4);S(SPH,0,1.42,z+.66,.72,.26,.22,B2,0);for(let k=-2;k<=2;k++)S(BOX,k*.22,1.53,z+.84,.17,.15,.07,OS,0);for(let i=0;i<13;i++)S(CON,(i-6)*.24,3.72+.18*cos((i-6)*.5),z-.1,.22,1.0,.22,H('#1c1216'),7,0,0,-(i-6)*.13)}
 for(const s of[-1,1]){S(CYL,s*3.4,2.3,BZ+.8,.36,4.6,.36,LQ,4);S(CYL,s*3.4,.3,BZ+.8,.50,.5,.50,STO,5);for(const y of[.7,3.2])S(CYL,s*3.4,y,BZ+.8,.39,.14,.39,AU,2.05);for(let i=0;i<8;i++){const a=i/8*TAU;S(SPH,s*3.4+sin(a)*.42,2.0,BZ+.8+cos(a)*.42,.18,.12,.18,H('#d8c08a'),7,0,a+PI/2,.35)}}
 // chaînes, crânes, pierres, torii brisé
 for(const x of[-7.6,-5.2,5.2,7.6])for(let k=0;k<11;k++)S(TOR,x+sin(k*.7)*.05,4.3-k*.24,BZ+.75,.10,.10,.14,H('#5d5a68'),2,0,k&1?PI/2:0,PI/2);
 const crane=(x,z,s,r)=>{S(SPH,x,.2*s,z,.21*s,.20*s,.23*s,OS,0,0,r);S(BOX,x+sin(r)*.13*s,.09*s,z+cos(r)*.13*s,.22*s,.12*s,.16*s,OS,0,0,r);for(const q of[-1,1])S(SPH,x+(q*.08*cos(r)+.19*sin(r))*s,.20*s,z+(-q*.08*sin(r)+.19*cos(r))*s,.055*s,.06*s,.04*s,INK);for(const q of[-1,1])S(CON,x+q*.12*s*cos(r),.42*s,z-q*.12*s*sin(r),.045*s,.24*s,.045*s,B3,0,0,0,-q*.3)};
 for(let i=0;i<22;i++){const s=i%2?1:-1;crane(s*(8.6+sr(1.6)),-3.6-sr(1.4)+(i>13?9.2+sr(.8):0),sr(1.15,.75),sr(1,-1)-s*.6)}
 for(let i=0;i<34;i++){const s=sr()<.5?-1:1,x=s*(7.2+sr(3.2)),z=sr()<.6?-4.1-sr(.8):6.3+sr(1);S(BOX,x,.12,z,sr(.7,.2),sr(.45,.15),sr(.6,.2),i%2?H('#3a2c36'):H('#52404a'),5,sr(.6),sr(6),sr(.6))}
 
 for(const[x,z,o]of[[-7.9,-3.0,0],[7.9,-3.0,3],[-8.4,5.2,1],[8.2,5.4,2]]){brasero(x,z);FLM.push([x,z,o]);OBS.push([x,z,.7])}
 for(let i=0;i<18;i++){const s=i%2?1:-1;bougie(s*(1.6+sr(5)),BZ+1.15+sr(.5),sr(.34,.12))}
 for(const s of[-1,1])for(const x of[5.3,7.42,9.5])etendard(s*x,BZ+.34,H('#5e0f18'));
 LGT.push([-7.9,1.7,-3.0,7.5,[2.0,.72,.22],0],[7.9,1.7,-3.0,7.5,[2.0,.72,.22],1],[-8.4,1.7,5.2,7,[1.9,.70,.22],2],[8.2,1.7,5.4,7,[1.9,.70,.22],3],[0,2.8,-3.6,6.5,[1.5,.36,.16],-1],[-3.6,2,-3.8,4.5,[1.1,.5,.2],.6],[3.6,2,-3.8,4.5,[1.1,.5,.2],.3])};
// --- description des salles
const RM=[
 {n:'La grande salle',b:()=>{room0();for(const s of[-1,1])FLM.push([s*8.55,-1.9,s>0?3:0]);OBS.push([-8.2,-4.3,.75],[8.2,-4.3,.75],[-8.55,-1.9,.75],[8.55,-1.9,.75],[-7.5,3.7,.55],[-6.2,4.5,.5],[8.4,4.5,.95],[9.1,3.8,.7]);const W=[.95,.5225,.209];LGT.push([-8.55,1.7,-1.9,8.5,[1.9,.874,.285],0],[8.55,1.7,-1.9,8.5,[1.9,.874,.285],1],[-6.35,2.8,-4.2,5.2,W,-1],[6.35,2.8,-4.2,5.2,W,-1],[-3.18,3.1,-4.4,5.2,W,-1],[3.18,3.1,-4.4,5.2,W,-1],[-9.5,2.6,3.6,5.5,W,-1],[9.5,2.6,3.6,5.5,W,-1])},a:[1,1,1,1],s:[1,1,1],z:[-3.55,6.4],wv:[['imp','imp','imp'],['imp','imp','imp','mage']]},
 {n:'La cour sous la pluie',b:room1,a:[1.06,1.08,1.16,0],s:[.92,.95,.98],z:[-3.7,6.2],rain:1,cp:0,wv:[['imp','imp','mage'],['imp','imp','imp','mage','mage']]},
 {n:'La salle des armures',b:room2,a:[1.06,.95,1.0,.7],s:[.92,.88,1],z:[-3.3,6.3],cp:1,wv:[['imp','imp','imp','imp'],['imp','imp','mage','mage'],['oni','imp','imp']]},
 {n:'Le pont des lanternes',b:room3,a:[1.06,1.02,1.08,0],s:[.86,.88,.98],z:[-2.6,4.75],wv:[['imp','imp','imp','imp','mage'],['imp','imp','imp','mage','mage'],['oni','imp','mage']]},
 {n:"Le sanctuaire de l'oni",b:room4,a:[1.10,.98,.98,0],s:[.95,.80,.80],z:[-3.2,6.2],cp:1,red:1,wv:[['boss']]}];
let ri=-1;
const buildRoom=i=>{if(ri===i)return;ri=i;const R=RM[i];for(const B of[STA,GRS])for(const q of B.g)q.n=0;CD.length=FLM.length=LGT.length=OBS.length=0;sd=11+(+i||0)*7;if(!R.big)S(PLN,0,0,0,60,1,60,WH,3,0,0,0,GRS);R.b();upload(STA);upload(GRS);FBD=R.bd||[0,1.3,11.6,7.7];FZO=R.zone??(R.bd?1:0);paintFloor(R.kd??i);RMA.set(R.a);BN.x0=R.x?R.x[0]:-9.9;BN.x1=R.x?R.x[1]:9.9;RMS.set(R.s);BN.z0=R.z[0];BN.z1=R.z[1];GATE.open=0;GATE.t=0;R.lg?bakeL(R.lg(),R.lm):R.x&&!R.lm?bakeL(ZP.filter(p=>p.l).map(p=>p.l),[-33,-23,66,46]):bakeL(LGT,[-13,-7.5,26,17.6])};
// lumières fixes de la salle, avec vacillement des flammes
const roomLights=()=>{for(let i=0;i<8;i++){const l=LGT[i];if(!l){LK(i,0,-99,0,.01,[0,0,0]);continue}const f=l[5]<0?1:1+.10*sin(T*11+l[5]*2)+.07*sin(T*17.3+l[5]*5);LK(i,l[0],l[1],l[2],l[3],LZ(l[4],f))}};
// pluie, éclairs, braises
const RNL=Array.from({length:64},()=>[rnd(11,-11),rnd(8),rnd(8,-5),rnd(1,.7)]),RPL=Array.from({length:16},()=>({t:rnd(1),x:rnd(9,-9),z:rnd(6,-4)}));let ecl=6,eclT=0;
const roomFx=dt=>{const R=RM[ri];if(R.rain){for(const p of RNL){p[1]-=dt*17*p[3];p[0]-=dt*2.2;if(p[1]<.05){p[1]=8;p[0]=cx+rnd(12,-12);p[2]=rnd(8,-5.4)}quad(Q1,[p[0],p[1],p[2]],[.045,.42*p[3],0],[cam.x[0]*.011,cam.x[1]*.011,cam.x[2]*.011],[.62,.76,1.05],.42,4)}
  for(const p of RPL){p.t+=dt*1.7;if(p.t>1){p.t=0;p.x=cx+rnd(9,-9);p.z=rnd(6.4,-4.4)}const r=.08+p.t*.42;quad(Q1,[p.x,.05,p.z],[r,0,0],[0,0,r],[.62,.76,1],.55*(1-p.t),2,.16)}
  if((ecl-=dt)<0){ecl=rnd(15,8);eclT=.42;if(phase!=='menu')setTimeout(()=>noise(90,40,1.6,.5,.5,'lowpass'),500)}eclT=max(0,eclT-dt);const f=eclT>0?(eclT>.30||eclT<.20?1:.2)*min(1,eclT*5):0;for(let i=0;i<3;i++){RMA[i]=R.a[i]*(1+f*.55);RMS[i]=R.s[i]*(1+f*1.5)}}};
// portail vers la salle suivante
const drawGate=dt=>{if(phase==='menu'||phase==='train'||ZON||ARE||WLD)return;const g=GATE;g.t+=dt;const x=g.x+.55,z=g.z,M=trs(x,0,z,0,-PI/2,0),o=g.open?min(1,(g.k=(g.k||0)+dt*1.8)):(g.k=0);
 for(const s of[-1,1]){part(M,CYL,s*1.25,1.35,0,.15,2.7,.15,LQ,4);part(M,CYL,s*1.25,.16,0,.22,.32,.22,INK,5);part(M,CYL,s*1.25,.42,0,.18,.08,.18,AU,2.05)}part(M,BOX,0,2.25,0,2.9,.17,.17,LQ,4);part(M,BOX,0,2.72,0,3.5,.2,.26,LQ,4);part(M,BOX,0,2.90,0,3.8,.13,.36,INK,4);
 if(!g.open||o<1){const a=1-o;for(const s of[-1,1])part(M,BOX,s*(.56+o*.55),1.1,-.02,1.12*a+.02,2.15,.06,H('#6a1a20'),8);if(a>.3){part(M,BOX,0,1.25,.06,.34,.62,.02,PAP,0);part(M,BOX,0,1.28,.075,.10,.40,.01,LQ,0);for(const q of[-1,1])for(let k=0;k<7;k++)part(M,TOR,(k-3)*.28,1.25+q*(k-3)*.20,.06,.07,.07,.10,H('#8d8a98'),2,0,0,q*.6+(k&1?0:.9))}}
 if(o>0){const c=G1,p=.85+.15*sin(T*5);quad(Q1,[x-.05,1.1,z],[0,0,1.12],[0,1.1,0],LZ(c,.9),.55*o*p,0);quad(Q1,[x-.12,1.15,z],[0,cos(T*1.6)*.85*o,sin(T*1.6)*.85*o],[0,-sin(T*1.6)*.85*o,cos(T*1.6)*.85*o],c,1,6,4);quad(Q1,[x-1.4,.05,z],[1.5,0,0],[0,0,1.5],c,.45*o*p,0);for(let i=0;i<3;i++){const u=(T*.9+i/3)%1,q=x-3.2+u*2.2;quad(Q1,[q,.055,z],[.26,0,0],[0,0,.34],c,sin(u*PI)*.9*o,16)}if(Math.random()<dt*14)P({x:x-.3,y:rnd(2,.2),z:z+rnd(1,-1),vx:-rnd(2.4,1),vy:rnd(.8,-.2),vz:rnd(.5,-.5),dr:1,d:rnd(.9,.5),s0:.05,s1:.01,k:0,c})}};
