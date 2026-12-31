// Les villages qui revivent : maisons réparées, forge et marché à rebâtir, fête des lanternes, attaques de nuit, récits de la rivière
// état d'un bâtiment : 0 en ruine, 1 debout, 2 abîmé
const vS=(r=RGi)=>{const d=[SV.w1,SV.w2,SV.w3][r];return d.bt||(d.bt={f:[0,0,0],m:[0,0,0]})},vB=(k,i)=>vS()[k][i],vFet=i=>vB('f',i)===1&&vB('m',i)===1,vNf=()=>[0,1,2].reduce((s,r)=>s+vS(r).f.filter(v=>v===1).length,0);
const VPR=[[[250,200],[450,400],[700,600]],[[700,600],[900,800],[1100,1000]],[[1100,1000],[1300,1100],[1500,1300]]],vPx=(k,i)=>VPR[RGi][i][k==='f'?0:1],vRp_=(k,i)=>Math.round(vPx(k,i)*.02)*10;
const VFO=[[[-46.5,17.5],[-68,-26.5],[66.5,44.5]],[[-41,39],[-60.5,-8.5],[70.5,-13.5]],[[-48.5,19.5],[-22,-48.5],[52.5,34.5]]];
const SBP=[220,400,620,920,1280,1620],sbM=()=>1+.05*(SV.sa||0);
const vlT=i=>{const f=vB('f',i),m=vB('m',i);return f===2?'Forge abîmée, à réparer':m===2?'Marché abîmé, à réparer':f&&m?'Fête des lanternes chaque nuit':f?'Il reste le marché à bâtir':m?'Il reste la forge à rebâtir':'Forge et marché à rebâtir'};
// --- portes : la forge et le conteur, dans chaque village
const VWD=[[],[],[]];for(const r of[0,1,2]){const L=r?RGN[r].A.WDO:WDO;for(let i=0;i<3;i++){const[x,z]=VFO[r][i];
 const a={x:x-1,z:z+3.2,r:1.6,ic:'fo',v:i,get n(){return['Rebâtir la forge','Entrer dans la forge','Réparer la forge'][vB('f',i)]},if:()=>vOk(i),go:()=>vlFor(i),tx:()=>[['En ruine, '+vPx('f',i)+' pièces pour la rebâtir','Aiguise ton sabre, améliore ton équipement','Abîmée, '+vRp_('f',i)+' pièces pour la réparer'][vB('f',i)]]},
 b={x:0,z:0,r:1.6,ic:'rv',v:i,n:'Écouter un récit',if:()=>vOk(i)&&!vAs(i),go:()=>vlRec(i),tx:()=>[vRcN(i)?'Un nouveau récit t\'attend':'Récits entendus : '+vRcT()+' sur 18']};L.push(a,b);VWD[r].push([a,b])}}
RGN[0].A.WDO=[...WDO];
// --- bâtiments
const vcCh=H('#3a3340'),vcBr=[1,.42,.10];
const forgeB=(X,Z,ok)=>{const A=(g,a,y,b,sx,sy,sz,c,p=0,rx=0,ry=0,rz=0)=>S(g,X+a,y,Z+b,sx,sy,sz,c,p,rx,ry,rz);
 A(BOX,0,.09,.2,5.4,.18,4.4,STO,5);
 if(ok){for(const k of[-1,1]){A(BOX,k*2.4,1.5,-1.5,.24,3,.24,K2,4);A(BOX,k*2.4,1.3,1.3,.24,2.6,.24,K2,4)}A(BOX,0,1.35,-1.6,4.7,2.5,.14,K1,4);for(let i=-3;i<=3;i++)A(BOX,i*.68,1.35,-1.51,.06,2.5,.05,K2,4);A(BOX,0,2.62,1.3,5.0,.2,.22,K2,4);
  const sn=vNe?mNe:vR1;A(BOX,0,3.0,-.2,5.7,.18,4.1,sn,vRp,.17);for(let i=0;i<8;i++)A(BOX,(i/7-.5)*5.5,3.10,-.2,.11,.10,4.12,vR2,vRp,.17);A(BOX,0,3.42,-2.1,5.9,.22,.3,INK,5);
  // four, cheminée, braises
  A(BOX,-1.35,.75,-.75,1.5,1.3,1.3,STO2,5);A(BOX,-1.35,1.55,-.85,1.1,.5,.95,STO,5);A(BOX,-1.35,.72,-.08,.86,.62,.06,vcBr,.55);A(BOX,-1.35,1.08,-.04,1.05,.14,.14,INK,5);A(CYL,-1.35,3.2,-1.1,.36,3.0,.36,STO2,5);A(CYL,-1.35,4.72,-1.1,.46,.16,.46,INK,5);
  // enclume, tonneau, râtelier de lames
  A(CYL,1.15,.42,1.95,.30,.5,.30,vcT,4);A(BOX,1.15,.76,1.95,.72,.20,.34,INK,2);A(CON,1.62,.78,1.95,.13,.42,.13,INK,2,0,0,-PI/2);A(LCY,2.35,.46,2.0,.36,.74,.36,vcT,4);A(LCY,2.35,.82,2.0,.30,.05,.30,H('#3f8fc0'),2);
  A(BOX,1.2,1.0,-1.4,1.9,.10,.10,K3,4);A(BOX,1.2,1.75,-1.4,1.9,.10,.10,K3,4);for(let i=0;i<4;i++){A(BOX,.5+i*.46,1.45,-1.32,.09,1.25,.05,H('#dfe8f5'),2);A(BOX,.5+i*.46,.76,-1.32,.09,.32,.09,[LQ,H('#3b5fa0'),INK,H('#4f8a3e')][i],0)}
  for(const k of[-.62,0,.62])A(BOX,k+.9,2.22,1.36,.58,.62,.04,H('#2f4a7c'),12);lant(X-2.4,2.1,Z+1.62,.8);return}
 // ruine
 A(BOX,-2.4,.95,-1.5,.24,1.9,.24,K2,4,.05,0,.06);A(BOX,2.4,.6,-1.5,.24,1.1,.24,K2,4,0,0,-.10);A(BOX,2.3,.35,1.3,.24,.5,.24,K2,4);A(BOX,-1.0,.62,-1.62,2.6,.95,.12,K1,4,0,0,.03);A(BOX,1.0,.38,-1.55,1.1,.5,.12,K1,4,0,0,-.08);
 A(BOX,.95,.62,-.35,3.0,.14,2.5,vNe?mNe2:H('#4a4654'),5,.20,.24,-.16);for(let i=0;i<3;i++)A(BOX,.25+i*.72,.72-i*.10,-.35,.10,.10,2.5,K2,4,.20,.24,-.16);
 A(BOX,-1.35,.50,-.75,1.5,.8,1.3,STO2,5);A(BOX,-1.35,.50,-.08,.8,.42,.06,H('#17131f'),0);for(const[a,b,s]of[[-2.1,.4,.34],[-.5,.5,.28],[-1.8,1.1,.22],[-.9,-1.2,.30]])A(LSP,a,.28,b,s*1.2,s,s,STO,5,.3,a*3);
 A(BOX,-.3,.22,1.6,1.7,.09,.2,K3,4,0,.5,.04);A(BOX,1.4,.22,1.9,1.3,.09,.2,K3,4,0,-.7,0);if(vNe)A(LSP,.6,.2,.9,1.5,.28,.9,mNe,7);
 // panneau : un marteau
 A(BOX,-2.55,.95,2.1,.14,1.7,.14,K2,4);A(BOX,-2.55,1.62,2.2,1.05,.78,.08,K3,4);A(BOX,-2.55,1.76,2.26,.52,.20,.05,INK,0);A(BOX,-2.55,1.52,2.26,.10,.36,.05,LQ,0)};
const etalB=(x,z,q)=>{const c1=[H('#3b5fa0'),H('#4f8a3e')][q];S(BOX,x,.5,z,2.7,1,.9,K1,8);S(BOX,x,1.03,z+.05,2.9,.08,1.1,K3,4);for(const k of[-1,1])S(BOX,x+k*1.3,1.5,z-.4,.12,3,.12,K2,4);for(let i=0;i<7;i++)S(BOX,x-1.41+i*.47,2.75,z+.1,.47,.08,1.9,i%2?c1:PAP,0,.28);
 if(q)for(let i=0;i<4;i++){const a=x-.95+i*.62;S(BOX,a,1.14,z+.12,.52,.16,.62,vcT,4);for(let k=0;k<4;k++)S(LSP,a+(k&1?.12:-.12),1.27,z+(k>1?.26:0),.12,.12,.12,[LQ,vcOr[1],vcVe[1],H('#f0d050')][i],7)}
 else{for(let i=0;i<4;i++)S(LCY,x-.9+i*.6,1.20,z+.15,.12,.62,.12,[LQ,AU,H('#7ac0e0'),vcPi[0]][i],12,PI/2,.2);S(BOX,x-.5,2.05,z+.55,.7,1.0,.05,vcPi[1],12);S(BOX,x+.45,2.05,z+.55,.7,1.0,.05,H('#f0d9a0'),12)}
 lant(x-1.3,2.15,z+.95,.62,H('#ffb25a'),.4);lant(x+1.3,2.15,z+.95,.62,H('#ffb25a'),.4)};
// --- pose tout dans la région, une seule fois
const vlInit=()=>{const R=G_(),V=R.vl=[];
 VL.forEach((v,i)=>{const O=[],in_=r=>{O.length=0;wCells(v.x-22,v.x+22,v.z-22,v.z+22,o=>{if(o.o)O.push([o.x,o.z,o.o]);if(o.os)O.push(...o.os)});for(const c of WCH)O.push([c.x,c.z,1.6]);for(const d of WDO)if(d.x||d.z)O.push([d.x,d.z,1.8]);const m=R.mk[i];O.push([-38+m[1],32.4+m[2],1.1],[-36+m[1],32.4+m[2],1.1],[v.x,v.z,2.6]);if(!i)for(const g of W.vg)O.push([g.x,g.z,.2])},
  fit=(x,z,w,d)=>{let m=9;for(const[a,b,c]of O)m=min(m,hypot(max(0,abs(a-x)-w/2),max(0,abs(b-z)-d/2))-c);return wF(W.eau,x,z)>-1?-1:m},
  best=(cx_,cz_,r0,r1,w,d,m0,f=()=>0)=>{let b=null,bs=1e9;for(let x=cx_-r1;x<=cx_+r1;x+=.5)for(let z=cz_-r1;z<=cz_+r1;z+=.5){const D=hypot(x-cx_,z-cz_);if(D<r0||D>r1||hypot(x-v.x,z-v.z)>15.5)continue;const m=fit(x,z,w,d);if(m<m0)continue;const s=D-min(m,1.5)+f(x,z);if(s<bs){bs=s;b=[x,z]}}return b},
  // maisons : version en ruine tant que le village est pris
  fr=()=>vOk(i);
  for(const q of MZ)if(hypot(q[0]-v.x,q[1]-v.z)<24){let h=null;wCells(q[0]-1,q[0]+1,q[1]-1,q[1]+1,o=>{if(o.abs&&o.x===q[0]&&o.z===q[1]&&!o.q)h=o});if(!h)continue;const o=[vR1,vR2,vNe,vRp];[vR1,vR2,vNe,vRp]=q.slice(6);vRu=1;const d=wRec(()=>maison(...q.slice(0,6)));vRu=0;[vR1,vR2,vNe,vRp]=o;h.q=fr;wPut({x:h.x,z:h.z,d,abs:1,big:h.big,os:h.os,q:()=>!fr()})}
  const o=[vR1,vR2,vNe,vRp];if(RGi>1){vR1=sTo;vR2=sTo2;vNe=0;vRp=5}else if(RGi){vR1=H('#ffffff');vR2=mNe2;vNe=1;vRp=7}else{vR1=vcTo;vR2=vcTo2;vNe=0;vRp=5}
  in_();const[X,Z]=VFO[RGi][i],P_=(x,z,f,q,ex)=>wPut({x,z,d:wRec(f),abs:1,q,...ex}),fo=()=>vB('f',i)===1,ma=()=>vB('m',i)===1,fe=()=>vFet(i);
  P_(X,Z,()=>forgeB(X,Z,1),fo,{big:4,os:[[X-1.7,Z-1,1.15],[X,Z-1.6,.8],[X+1.5,Z-1.6,.9],[X-2.4,Z+1.3,.25],[X+2.4,Z+1.3,.25],[X+1.15,Z+1.95,.5],[X+2.35,Z+2,.4]],l:[X-1.35,1.1,Z+.8,6.5,[1.7,.72,.22],3]});
  P_(X,Z,()=>forgeB(X,Z,0),()=>!fo(),{big:4,os:[[X-1.4,Z-.8,1.1],[X+.9,Z-.6,1.2],[X-2.55,Z+2.1,.25]]});O.push([X-1.4,Z,1.6],[X+1.4,Z,1.6],[X-1,Z+3.2,1.7],[X+1.4,Z+2.6,1.2]);
  const m=R.mk[i],sx=-37+m[1],sz=32.4+m[2],st=[];for(let q=0;q<2;q++){const b=best(sx,sz,3.6,13,3.0,2.6,.35,(x,z)=>hypot(x-v.x,z-v.z)<6.6?20:0);if(!b)break;st.push(b);const[x,z]=b;P_(x,z,()=>etalB(x,z,q),ma,{big:3,os:[[x-.9,z,.65],[x,z,.65],[x+.9,z,.65]],l:[x,2.0,z+1.1,4.5,[1,.6,.25],x]});O.push([x-1,z,1],[x+1,z,1],[x,z+1.4,1.2])}
  // conteur et tambour
  const te=(best(v.x,v.z+1,5.7,11,1.2,1.2,.9)||best(v.x,v.z,4.2,9,1.2,1.2,.6))||[v.x+4,v.z+4];Object.assign(VWD[RGi][i][1],{x:te[0],z:te[1]+1.0});O.push([te[0],te[1],1.2],[te[0],te[1]+1,1.6]);
  const ta=best(v.x,v.z-6,0,7,1.6,1.4,.5,(x,z)=>hypot(x-v.x,z-v.z)<5.8?20:0)||[v.x,v.z-7];P_(ta[0],ta[1],()=>{const[x,z]=ta;S(BOX,x,.2,z,2.0,.4,1.4,K1,8);for(const k of[-1,1])S(BOX,x+k*.55,.75,z,.12,.8,.9,K2,4,0,0,k*.25);S(LCY,x,1.25,z,.62,1.05,.62,LQ,4,PI/2);for(const k of[-1,1])S(LCY,x,1.25,z+k*.54,.56,.05,.56,PAP,0,PI/2);S(TOR,x,1.25,z+.5,.62,.62,.4,AU,2.05)},fe,{big:2,os:[[ta[0],ta[1],1]]});
  // mâts et guirlandes de lanternes
  const po=[];for(let k=0;k<9;k++){const g=k/9*TAU+.35;let b=null;for(const r of[10.5,11.3,9.8,12,9.2,8.6,12.6]){for(const e of[0,.12,-.12,.24,-.24]){const x=v.x+sin(g+e)*r,z=v.z+cos(g+e)*r*.92;if(fit(x,z,.3,.3)>.25){b=[x,z];break}}if(b)break}if(b)po.push(b)}
  const lc=[[1,.36,.13],[1,.62,.20],[1,.86,.55]];po.forEach(([x,z],k)=>P_(x,z,()=>{S(CYL,x,1.9,z,.09,3.8,.09,K2,4);S(BOX,x,3.72,z,.7,.09,.09,K2,4,0,k);S(SPH,x,3.88,z,.13,.16,.13,AU,2.05);S(CYL,x,.1,z,.26,.2,.26,STO,5)},fe,{big:2,os:[[x,z,.28]],l:[x,2.6,z,9,[1.25,.66,.26],k]}));P_(v.x,v.z+.01,()=>{},fe,{l:[v.x,4.2,v.z,15,[1.25,.74,.40],1]});
  po.forEach((a,k)=>{const b=po[(k+1)%po.length],L=hypot(b[0]-a[0],b[1]-a[1]);if(L>13)return;const n=max(3,Math.round(L/1.25)),y=u=>3.62-sin(u*PI)*.62,p=u=>[lerp(a[0],b[0],u),y(u),lerp(a[1],b[1],u)];P_((a[0]+b[0])/2,(a[1]+b[1])/2,()=>{for(let j=0;j<n;j++){beam(p(j/n),p((j+1)/n),.022,INK,0);if(!j)continue;const[x,h,z]=p(j/n),c=lc[(j+k)%3];S(LSP,x,h-.30,z,.21,.27,.21,c,.8);S(LCY,x,h-.05,z,.10,.06,.10,INK,0);S(LCY,x,h-.55,z,.10,.06,.10,INK,0)}},fe,{big:L/2+1})});
  [vR1,vR2,vNe,vRp]=o;
  const h=[];for(let k=0;k<9;k++){const b=k===8?[X+1.75,Z+2.35]:best(v.x+sin(k*2.4)*6,v.z+cos(k*2.4)*6,0,5,.6,.6,.3)||[v.x+3,v.z+3];h.push({i:k,x:b[0],z:b[1],x0:b[0],z0:b[1],yaw:rnd(6),ph:rnd(6),w:rnd(3),s:k===3||k===6?.70:.94+.1*hsh(k,i),k:k===8?'fg':'',c:(k*3+i*2)%6})}
  V.push({st,te,ta,po,h})})};
// --- les récits : ce que les villages savent des lanternes, de la rivière et de la mer
const VTL=[['ko','et','eh'],['ey','es','ez'],['s1','s2','s3']],VRC=[[
 [[['T','Avant les démons, chaque été, Kawabe posait des lanternes sur la rivière.'],['T','Dans chacune, on chuchotait ce qui faisait trop mal. Un deuil, une honte, une colère. Puis on la laissait partir.'],['h','Et ça marchait ?'],['T','Oh oui. Le lendemain, on se sentait léger. Tout le village dormait bien.']],
  [['T','Regarde ces lanternes… Cette fois, personne n\'y a mis de chagrin. Juste une bougie.'],['h','Où allaient-elles, avant ?'],['T','À la mer. Toutes les rivières y vont. Personne ne s\'est demandé si la mer était d\'accord.']]],
 [[['T','Ici, c\'étaient les soldats qui venaient. La veille d\'une bataille, ils donnaient leur peur à la rivière.'],['h','Et les squelettes que j\'ai tranchés ?'],['T','Des peurs de soldats, revenues dans des os. Elles ne savent faire que ça : attendre le combat.']],
  [['T','Ma grand-mère disait : une peine qu\'on jette n\'est pas finie. Elle est seulement partie sans toi.'],['h','Quand je tranche un démon, qu\'est-ce que je tranche, alors ?'],['T','La lanterne. Ce qui était dedans s\'éteint enfin. Tu ne tues pas, Ashes. Tu termines.']]],
 [[['T','Notre lac gardait les lanternes qui n\'arrivaient pas jusqu\'à la mer. On trouvait ça joli, toutes ces lumières au fond.'],['h','Au fond ?'],['T','Elles ne s\'éteignaient pas. On aurait dû avoir peur à ce moment-là.']],
  [['T','Les kappas sont nés des disputes d\'enfants. C\'est pour ça qu\'ils volent, qu\'ils boudent et qu\'ils mordent.'],['h','Et Gashadokuro ?'],['T','Un général. Il a confié cent batailles perdues à la rivière, en une seule nuit. Une lanterne si lourde qu\'elle a coulé.']]]],[
 [[['T','En haut, nous n\'avions pas de rivière qui court. Alors les gens montaient voir l\'abbé Yamabuki.'],['T','Il écoutait tout, puis il portait lui-même les lanternes jusqu\'à l\'eau. Chaque soir, pendant trente ans.'],['h','Toutes ces peines, à lui seul…']],
  [['T','Une nuit, il est redescendu sans lanterne. Il avait gardé la dernière.'],['h','Pourquoi ?'],['T','Il a dit : la mer est pleine. Le lendemain, il ne riait plus.']]],
 [[['T','La nuit de la Grande Marée, j\'étais de garde. La rivière a coulé à l\'envers.'],['h','À l\'envers ?'],['T','De la mer vers la montagne. Et sur l\'eau, des lanternes. Des milliers. Toutes allumées.']],
  [['T','Elles se sont ouvertes une par une, comme des œufs. De chacune, un démon est sorti.'],['T','Chacun est retourné vers la maison d\'où il venait. Il reconnaissait la porte.'],['h','Ils rentraient chez eux.']]],
 [[['T','La mer n\'est pas méchante. Elle a gardé nos peines pendant des siècles. Un jour, elle n\'a plus eu de place.'],['h','Alors elle a tout rendu.'],['T','D\'un seul coup. C\'est ça, un démon : ce qu\'on n\'a pas voulu porter.']],
  [['T','Les vieux racontent qu\'un samouraï a déjà tenu tête à la mer, il y a très longtemps. Un homme de l\'eau, comme toi.'],['h','Qu\'est-ce qu\'il est devenu ?'],['T','Personne ne l\'a revu. Mais la vague, elle, s\'est arrêtée. Il a bien fallu que quelqu\'un la garde quelque part.']]]],[
 [[['T','Higan, c\'est l\'autre rive. Ici, la rivière s\'arrête et le marais commence. Les lanternes finissaient souvent dans les roseaux.'],['h','Et vous les laissiez là ?'],['T','On les repoussait vers le courant, avec une perche. On ne voulait pas savoir ce qu\'il y avait dedans.']],
  [['T','Une jeune guérisseuse passait derrière nous. Elle, elle les ramassait. Elle les ouvrait, et elle écoutait.'],['h','Kiyohime.'],['T','Elle disait : si personne ne les écoute, elles reviendront. On a trouvé ça triste. On aurait dû trouver ça juste.']]],
 [[['T','La nuit de la Grande Marée, la garde de Shizuma s\'est mise en ligne devant la berge. Trente hommes contre la mer.'],['h','Ils ont tenu ?'],['T','Assez longtemps pour que les enfants montent sur les toits. Pas un de plus.']],
  [['T','L\'eau ne les a pas pris. Elle les a gardés. C\'est pire. Ils refont la même nuit, depuis.'],['h','Plus maintenant.'],['T','Plus maintenant. Cette nuit, pour la première fois, j\'ai entendu la rivière sans personne dedans.']]],
 [[['T','Quand les démons sont sortis des lanternes, Kiyohime n\'a pas fui. Elle les connaissait tous. Elle les avait écoutés.'],['h','Alors pourquoi les a-t-elle rejoints ?'],['T','Parce que nous, on voulait les tuer. Elle, elle les appelait encore par leur nom.']],
  [['T','Le roi est venu la chercher lui-même. Il portait un masque, et l\'eau reculait devant lui.'],['h','L\'eau reculait ?'],['T','Comme elle recule devant toi, quand tu dors près de la rivière. Je l\'ai vu, tout à l\'heure. Ça m\'a fait peur.']]]]];
const vRk=(r,i,s)=>'rv'+r+i+s,vRcT=()=>{let n=0;for(let k=0;k<18;k++)if(SV.hs[vRk(k/6|0,(k%6)>>1,k&1)])n++;return n},vRcN=i=>!SV.hs[vRk(RGi,i,0)]||vFet(i)&&!SV.hs[vRk(RGi,i,1)];
const vlRec=i=>{const w=VTL[RGi][i],s=SV.hs[vRk(RGi,i,0)]&&vFet(i)?1:0,k=vRk(RGi,i,s),nw=!SV.hs[k],L=VRC[RGi][i][s].map(([a,t])=>[a==='T'?w:a,t]);if(!nw&&!s)L.push([w,'Reviens me voir quand la forge et le marché seront debout. Je t\'en raconterai un autre.']);say(L,()=>{if(!nw)return;SV.hs[k]=1;save();wXp(50+RGi*60+s*30);SFX.perfect();const n=vRcT();if(n===18)later(.6,()=>wPt(1,'Tu connais tous les récits de la rivière'));else flashMsg('Récit '+n+' sur 18')})};
// --- rebâtir, réparer
const vlUp=(k,i)=>{const s=vS(),was=s[k][i],p=was===2?vRp_(k,i):vPx(k,i);if(was===1||SV.co<p)return 0;SV.co-=p;s[k][i]=1;save();pgUI();wShut();const[x,z]=k==='f'?VFO[RGi][i]:G_().vl[i].st[0]||[me.x,me.z];SFX.crack(.5);SFX.super();shk=.4;bz_(25);wNear(1);for(let j=0;j<26;j++)dust(x+rnd(2.6,-2.6),z+rnd(2,-1),1,.6,3);foamRing(x,z,2.8,14,.6);
 if(was===2){banner(k==='f'?'La forge est réparée':'Le marché est réparé',VL[i].n);return 1}wXp(60+80*i+RGi*160);
 if(!vFet(i)){banner(k==='f'?'La forge est rebâtie':'Le marché est ouvert',k==='f'?'Aiguise ton sabre et améliore ton équipement':'Plus d\'objets, renouvelés chaque jour');return 1}
 later(2.2,()=>{if(me.st==='dead')return;const nt=CIEL.n>.5,f=()=>{SFX.super();foamRing(me.x,me.z,3,16,.7);banner('La fête des lanternes',VL[i].n+' revit, chaque nuit');if(st_('fet'+RGi+i))wPt(1,VL[i].n+' est entièrement reconstruit')};if(nt)f();else{$('bk').className='on';later(.34,()=>{SV.hj=21.2;CIEL.n=clN(SV.hj);CIEL.nt=1;save();$('bk').className='';later(.5,f)})}});return 1};
// --- écrans : la forge et le marchand partagent la même boîte
const vlBox=(t,p,L)=>{hlt=1;show('sk',1);$('k_h').textContent=t;$('k_p').textContent=p;$('k_c').textContent=SV.co;$('k_g').innerHTML=L.map((o,i)=>`<button data-i="${i}" class="${o.hot?'hot':''}" ${o.off||SV.co<(o.p||0)?'disabled':''} style="--s:${o.s||'#ffb52e'}">${o.ic}<span><b>${esc(o.n)}</b>${esc(o.d)}</span><em>${o.p?`<i class="pc">${o.p}</i>`:''}${o.off&&!o.p?o.off:''}</em></button>`).join('');for(const b of $('k_g').children)b.onclick=()=>L[+b.dataset.i].go()};
const vIc=k=>`<img src="${icoU(k)}" alt="">`,upFc=l=>Math.round(UPC[l]*.075)*10;
const vlFor=i=>{const st=vB('f',i);if(st!==1){const p=st===2?vRp_('f',i):vPx('f',i);vlBox('Forge de '+VL[i].n,st===2?'Les démons ont cassé le toit. Une réparation, et le feu repart.':'Il ne reste que des pierres et un four froid. Avec des pièces, les habitants la rebâtissent.',[{ic:vIc('fo'),n:st===2?'Réparer la forge':'Rebâtir la forge',d:st===2?'Elle rouvre tout de suite':'Aiguise ton sabre et améliore ton équipement sur place',p,hot:1,go:()=>vlUp('f',i)}]);return}
 const R=()=>{const s=SV.sa||0,mx=min(6,vNf()),L=[{ic:vIc('ep'),hot:1,n:'Aiguiser le sabre',d:s>=6?'Ta lame ne peut pas être plus tranchante : +30 % de dégâts':s>=mx?'+'+5*s+' % de dégâts. Rebâtis une autre forge pour aller plus loin':s?'Dégâts de +'+5*s+' % à +'+5*(s+1)+' %':'Tous tes coups font 5 % de dégâts en plus',...(s>=mx?{off:s>=6?'Max':'Niv. '+s}:{p:SBP[s]}),go:()=>{if(s>=mx||SV.co<SBP[s])return;SV.co-=SBP[s];SV.sa=s+1;save();pgUI();SFX.parry(1);SFX.perfect();bz_(20);R()}}];
  for(const k of['l','m','a','s']){const g=GID[SV.eq[k]];if(!g)continue;const l=upL(g.id),c=l>4?0:upFc(l);if(l>4&&l<8){L.push(gpRow(g,R));continue}L.push({ic:icn(g.id),s:RAC[g.r],n:g.n+(l?' +'+l:''),d:l>4?'Forgé au maximum':upNx(g,l),...(l>4?{off:'Max'}:{p:c}),go:()=>{if(l>4||SV.co<c)return;SV.co-=c;SV.up[g.id]=l+1;save();pgUI();hpUI();SFX.boom(.4);SFX.perfect();bz_(20);R()}})}
  vlBox('Forge de '+VL[i].n,'Ici, améliorer un objet coûte un quart de moins.'+gpMt(),L)};R()};
// le marché : quatre objets renouvelés chaque jour du jeu, et une carte au trésor
const vlSh=()=>[0,1,2].filter(vOk).reduce((a,b)=>{const m=G_().mk,q=i=>hypot(-37+m[i][1]-me.x,33.6+m[i][2]-me.z);return a<0||q(b)<q(a)?b:a},-1);
const vlMar=()=>{const i=vlSh(),st=vB('m',i),on=st===1,D=on?(SV.nj||0)*7+i*3+RGi*11+500:dayN(),K=g=>hsh(g.id.length+g.id.charCodeAt(0)*3+(+g.id.slice(1)),D),n=on?4:2,m=on?.85:1;
 const R=()=>{const L=GEAR.filter(g=>g.src==='b'&&!(SV.gr.includes(g.id)&&!W.bg?.includes(D+g.id))&&g.r>0&&g.r<=wCap()).sort((a,b)=>K(a)-K(b)).slice(0,n).filter(g=>!SV.gr.includes(g.id)).map(g=>({ic:icn(g.id),s:RAC[g.r],n:g.n,d:g.d,p:Math.round([0,300,900,2400][g.r]*m/10)*10,go(){if(SV.co<this.p)return;SV.co-=this.p;(W.bg=W.bg||[]).push(D+g.id);grant(g.id);ok()}})),
   ok=()=>{save();pgUI();SFX.super();bz_(15);R()};
  if(on){const c=WCH.filter(c=>!SV.wd.c.includes(c.i)&&!c.cv).sort((a,b)=>wDm(a)-wDm(b))[0];if(c)L.push({ic:vIc('cf'),n:'Carte au trésor',d:'Marque sur ta carte un coffre que tu n\'as pas ouvert',p:150,go(){if(SV.co<150)return;SV.co-=150;const d=SV.wd;wReveal(c.x,c.z,11);mpGet().fg=null;d.fo='m';d.mk=[+c.x.toFixed(1),+c.z.toFixed(1),'Coffre au trésor'];mGoT='';wObj();save();pgUI();SFX.perfect();wShut();flashMsg('Un coffre est marqué sur ta carte')}})}
  else L.unshift({ic:vIc('ma'),hot:1,n:st===2?'Réparer le marché':'Bâtir le marché',d:st===2?'Il rouvre tout de suite':'Deux étals de plus : 4 objets renouvelés chaque jour, 15 % moins chers',p:st===2?vRp_('m',i):vPx('m',i),go:()=>vlUp('m',i)});
  vlBox(on?'Marché de '+VL[i].n:'Marchand',on?'Nouveaux objets à chaque lever du soleil.':st===2?'Les étals sont cassés. Le marchand fait ce qu\'il peut.':'Un seul petit étal, pour l\'instant.',L)};R()};
// --- attaque de nuit
const vAs=i=>!!(W.vt&&W.vt.k==='assaut'&&W.vt.up&&W.vt.i===i);
const vLost=()=>{const v=W.vt;if(!v)return;const i=v.i,s=vS(),L=['f','m'].filter(k=>s[k][i]===1),k=L[Math.random()*L.length|0],n=v.o.n;W.vt=v;if(k){s[k][i]=2;save();const[x,z]=k==='f'?VFO[RGi][i]:G_().vl[i].st[0]||[v.x,v.z];burst(x,z,2.6,[1,.5,.2]);SFX.crack(1);SFX.boom(.6);shk=.6;wNear(1);vtBad(k==='f'?'La forge de '+n+' est abîmée':'Le marché de '+n+' est abîmé','Répare-'+(k==='f'?'la':'le')+' pour '+vRp_(k,i)+' pièces')}else{W.shut=T+120;vtBad(n+' est pillé','Le marchand ferme pour 2 minutes')}};
const vWv=(lv,w)=>RGi?r3([['yk','yk','nv'],['yk','nv','yk','nv'],['ye','yk','nv']][w]):lv<5?[['imp','imp','kp'],['imp','kp','mage'],['kp','kp','imp','mage']][w]:[['sq','sq','te'],['sq','te','kp','kp'],['oni','sq','te']][w];
VTK.assaut={n:'',h:'Village attaqué',s:'Va défendre les habitants',ic:'bo',c:[1,.25,.2],ok:()=>nuit()&&W.va!==SV.nj&&lvl()>=3&&VL.some((v,i)=>vOk(i)&&wDm(v)<95),
 go(v){let i=-1;VL.forEach((o,k)=>{if(vOk(k)&&(i<0||wDm(o)<wDm(VL[i])))i=k});if(i<0)return 0;W.va=SV.nj;v.i=i;v.o=VL[i];v.x=v.o.x;v.z=v.o.z;v.lim=80;v.hp=100;v.w=0;v.wt=1.2;v.h=v.o.n+' attaqué';v.n=v.o.n+' est attaqué !';const V=G_().vl[i];v.tg=[VFO[RGi][i],...V.st,V.te].map(([x,z])=>({x,z:z+1.4,tg:1}));return 1},
 st(v,dt){if(!v.up){if(wDm(v)<20){v.up=1;banner('Défends '+v.o.n,'3 vagues arrivent');SFX.roar(.7);tone(362,350,1.4,.5,'sine')}return}
  if(v.hp<=0){vLost();return}if(v.e.some(e=>alive(e)&&!e.rm))return;if(v.w>=3){v.x=me.x;v.z=me.z;SV.wd.vd=(SV.wd.vd||0)+1;vtWin(v.o.n+' est sauvé','Les habitants te couvrent de cadeaux',2);return}
  if((v.wt-=dt)>0)return;v.wt=1.5;const L=vWv(v.lv,v.w++);if(v.w>1){flashMsg(v.w===3?'Dernière vague':'Vague '+v.w);SFX.roar(.4);zHeal(12)}const a0=rnd(TAU);L.forEach((k,j)=>{const a=a0+j*TAU/L.length+rnd(.4),r=9.5,e=vtSp([k],v.o.x+sin(a)*r,v.o.z+cos(a)*r,.3)[0];e.sc='duel';e.op=v.tg[(j+v.w)%v.tg.length]})}};
// --- habitants
const vcK=[[H('#3b5fa0'),H('#f0d9a0')],[LQ,H('#2c2438')],[H('#4f8a5e'),H('#f2efe4')],[H('#8a5aa8'),AU],[H('#d88a3a'),H('#3a3358')],[H('#e8a0b4'),LQ]],vcSk=H('#f3c8a0'),vcHr=[H('#2a2030'),H('#4a3024'),H('#2a2030'),H('#8a8694')];
const habB=(M,h,a,b,q)=>{const[K,O]=vcK[h.c],hr=vcHr[h.i%4],c=min(1,q);part(M,CON,0,.52,0,.35,1.15,.31,K);part(M,LSP,0,.92,0,.235,.27,.19,K);part(M,CYL,0,.74,0,.235,.13,.21,O);for(const s of[-1,1]){const g=s<0?a:b,sy=sin(g),cy=cos(g),x=s*.25,y=1.05,L=.44;part(M,LSP,x+s*.05,y-cy*L*.5,sy*L*.5,.10,.27,.10,K,0,-g);part(M,SPH,x+s*.07,y-cy*L*1.05,sy*L*1.05,.066,.066,.066,vcSk);part(M,LSP,s*.10,.05,.05+s*.10*sin(h.ph)*c,.08,.06,.13,vcT)}
 part(M,SPH,0,1.33,0,.205,.225,.20,vcSk);part(M,SPH,0,1.40,-.045,.225,.215,.215,hr);if(h.i%3===1)part(M,SPH,0,1.63,-.08,.10,.09,.10,hr);if(h.k==='fg'){part(M,CYL,0,1.42,0,.232,.07,.225,PAP)}for(const s of[-1,1])part(M,SPH,s*.075,1.32,.185,.024,.036,.02,INK)};
const vNote=(v,d)=>{const g=max(0,1-d/18)*.34;if(g<.02||!AC)return;const n=vlM.n++%16,D='1..11.1.1..11.11'[n]==='1';if(D){tone(n%8?118:88,46,.20,g,'sine');noise(420,120,.05,g*.35)}const F=[587,659,784,880,988],k=[4,-1,3,-1,2,3,1,-1,0,-1,1,2,1,-1,0,-1][(n+(vlM.n>>5&1)*3)%16];if(k>=0)tone(F[k],F[k]*.998,.26,g*.22,'triangle')},vlM={n:0,t:0};
// chaque pas : premiers conseils, musique, repos
const vlStep=dt=>{if(W.cave||!G_().vl)return;let i=-1;VL.forEach((v,k)=>{if(vOk(k)&&wDm(v)<18)i=k});W.vi=i;if(i<0){vlM.w=0;return}const v=VL[i],cm=!E.some(e=>alive(e)&&wDm(e)<14)&&!W.vt?.up;
 if(cm&&!DL&&!hlt&&me.st!=='dead'&&!SV.hs.vlg&&(vlM.w=(vlM.w||0)+dt)>10&&st_('vlg')){const w=VTL[RGi][i];say([[w,'Le village est libre, mais regarde-le… La forge est en ruine, et le marchand n\'a plus qu\'un étal.'],['h','Ça se répare ?'],[w,'Avec des pièces, oui. Va voir la forge et le marchand. Quand tout sera debout, on rallumera les lanternes.']]);return}
 if(vFet(i)&&nuit()&&!vAs(i)){if((vlM.t-=dt)<0){vlM.t=.27;if(!hlt)vNote(v,wDm(v))}if(cm&&me.hp<mxH()&&wDm(v)<13&&me.st!=='dead'){me.hp=min(mxH(),me.hp+dt*5);hpUI()}}};
// --- dessin
const vlDraw=dt=>{const V=G_().vl;if(!V||W.cave)return;const vis=(x,z,m=0)=>abs(x-cx)<15+m+vW&&z-cz>-23-m-vW&&z-cz<11+m+vW;VL.forEach((v,i)=>{if(abs(v.x-cx)>38+vW||abs(v.z-cz)>42+vW)return;const o=V[i],nt=nuit(),fe=vFet(i)&&nt,as=vAs(i),[X,Z]=VFO[RGi][i];
 // village pris : fumées sombres et braises
 if(!vOk(i)||as||vB('f',i)===2||vB('m',i)===2){const L=as||!vOk(i)?[[X,Z],[v.x+8,v.z-6],[v.x-8,v.z+4]]:[...(vB('f',i)===2?[[X,Z]]:[]),...(vB('m',i)===2&&o.st[0]?[o.st[0]]:[])];for(const[x,z]of L)if(vis(x,z,3)&&!paused&&Math.random()<dt*7)P({x:x+rnd(1.2,-1.2),y:rnd(1.2,.3),z:z+rnd(.8,-.8),vx:rnd(.5,-.2),vy:rnd(2.2,1.2),vz:0,dr:.4,d:rnd(1.5,.9),s0:.07,s1:.02,k:4,c:as?[1,.45,.12]:[1,.35,.10]})}
 if(!vOk(i))return;
 // conteur : un esprit et sa lanterne
 {const[x,z]=o.te;if(!as&&vis(x,z)){const nr=hypot(me.x-x,me.z-z)<4,y=.05*abs(sin(T*2.2)),M=trs(x,y,z,0,nr?atan2(me.x-x,me.z-z):0,0,1.18,1.18,1.18);espB(M,H('#f6f3ea'),1,0);part(M,CYL,.44,.62,.16,.03,1.25,.03,K2,4);part(M,LSP,.44,1.06,.34,.13,.17,.13,[1,.62,.22],.8);if(vRcN(i)){const h=2.15+.10*sin(T*3);bill(Q1,[x,h,z],.24,.24,PI/4,[.10,.09,.16],1,20);bill(Q1,[x,h,z],.19,.19,0,[1,.80,.25],1,20)}}}
 // habitants
 const N=as?0:nt&&!fe?0:fe?8:min(8,4+(vB('m',i)===1?3:0)+(vB('f',i)===1?1:0));
 for(const h of o.h){const sm=h.k==='fg';if(sm?(vB('f',i)!==1||as):h.i>=N)continue;let a=.12,b=.12,q=0,y=0;
  if(sm){h.yaw=-1.2;const u=(T*1.5)%1;b=u<.35?-(.4+u/.35*2.0)*1:u<.5?-2.4+(u-.35)/.15*2.9:.5;b=-b;a=.7;if(u<.5)h.hi=0;else if(!h.hi&&!paused){h.hi=1;if(vis(h.x,h.z)){spark(X+1.15,.95,Z+1.95,6,[1,.75,.3],4);if(!hlt)tone(1900,1750,.10,.05*max(0,1-hypot(me.x-X,me.z-Z)/14),'triangle')}}}
  else if(fe){const g=h.i/N*TAU+T*.13,r=4.4,tx=v.x+sin(g)*r,tz=v.z+cos(g)*r;h.x+=(tx-h.x)*min(1,dt*2.5);h.z+=(tz-h.z)*min(1,dt*2.5);h.yaw=g+PI/2+.35*sin(T*1.85);const s=sin(T*3.7+(h.i&1)*.5);a=1.5+1.15*s;b=1.5+1.15*(h.i&1?s:-s);y=.10*abs(sin(T*3.7));h.ph=T*5;q=1}
  else{if(!h.g||hypot(h.g[0]-h.x,h.g[1]-h.z)<.3){if((h.w-=dt)<0){h.w=rnd(4,1);const S_=o.st[0]&&vB('m',i)===1&&h.i>3&&Math.random()<.6?o.st[h.i%o.st.length]:null;h.g=S_?[S_[0]+rnd(1.2,-1.2),S_[1]+1.5]:[h.x0+rnd(2.6,-2.6),h.z0+rnd(2,-2)];if(hypot(h.g[0]-v.x,h.g[1]-v.z)<2.6)h.g=null}}else{const g=atan2(h.g[0]-h.x,h.g[1]-h.z);h.yaw+=angd(h.yaw,g)*min(1,dt*7);h.x+=sin(g)*dt*1.15;h.z+=cos(g)*dt*1.15;h.ph+=dt*9;q=1;a=.5*sin(h.ph);b=-a;y=.03*abs(sin(h.ph))}
   if(!q&&hypot(me.x-h.x,me.z-h.z)<2.6){h.yaw+=angd(h.yaw,atan2(me.x-h.x,me.z-h.z))*min(1,dt*8);b=2.6+.4*sin(T*9)}}
  if(vis(h.x,h.z)){habB(trs(h.x,y,h.z,0,h.yaw,0,h.s,h.s,h.s),h,a,b,q);quad(Q1,[h.x,.045,h.z],[.42,0,0],[0,0,.36],[0,0,0],1,17);if(sm){const M=trs(h.x,0,h.z,0,h.yaw,0,h.s,h.s,h.s),L=.46,yy=1.05-cos(b)*L,zz=sin(b)*L;part(M,CYL,.33,yy+.10,zz+.14,.03,.42,.03,K3,4,-b+1.2);part(M,BOX,.33,yy+.24,zz+.30,.12,.13,.26,INK,2,-b+1.2)}}}
 if(fe){const k=CIEL.n*(.94+.06*sin(T*5));if(vis(v.x,v.z,8))quad(Q1,[v.x,.035,v.z],[9.5,0,0],[0,0,8],[1,.50,.20],.62*k,0);for(const[x,z]of o.po)if(vis(x,z,4))quad(Q1,[x,.036,z],[3.6,0,0],[0,0,3.2],[1,.46,.15],.62*k,0)}
 // lanternes qui montent dans le ciel
 if(fe)for(let k=0;k<9;k++){const u=(T*.045+hsh(k,3))%1,x=v.x+(hsh(k,1)-.5)*22+sin(T*.6+k)*.6,z=v.z+(hsh(k,2)-.5)*16-3-u*2,y=2.4+u*9,al=min(1,u*8)*min(1,(1-u)*5);if(!vis(x,z,4))continue;bill(Q1,[x,y,z],.19,.25,0,[1.15,.62,.22],al,20);bill(Q1,[x,y,z],.62,.70,0,[1,.50,.16],.45*al,0)}
 // lumières sur la rivière
 if(fe&&!G_().glace)for(let a=floor((cx-15)/4);a<=(cx+15)/4;a++)for(let b=floor((cz-22)/4);b<=(cz+10)/4;b++){if(hsh(a,b,9)>.45)continue;const x=(a+hsh(a,b,1))*4+.5*sin(T*.4+a),z=(b+hsh(a,b,2))*4+.5*sin(T*.3+b);if(wF(W.eau,x,z)<.9||hypot(x-v.x,z-v.z)>48)continue;const M=trs(x,.10+.03*sin(T*2+a),z,0,T*.1+a,0);part(M,BOX,0,.03,0,.42,.06,.42,K2,4);part(M,BOX,0,.24,0,.30,.36,.30,[1,.66,.28],.8);quad(Q1,[x,.07,z],[1.3,0,0],[0,0,1.1],[1,.55,.18],.5,0)}})};
