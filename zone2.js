// Zone maudite, profondeur : avantages, contrats, forge, événements, Roi maudit
const RZL=[0,150,450,1000,1900,3200,5200,8000,11500,16000],RZV=[1,6,8,10,12,14,17,20,24,28];// anciens points, et niveau du héros qui donne le même avantage
const RZP=['','Une potion de plus','Les rivaux sont visibles partout sur la carte','Les autels s\'activent en 25 secondes','Un quatrième contrat au choix','Tu entres avec 25 de vie en plus','Tes potions rendent 65 de vie','Deux bénédictions au départ','De meilleurs objets dans tous les coffres','Double récompense de contrat'];
const rzL=()=>{let l=0;const v=lvl();while(l<9&&(SV.rz>=RZL[l+1]||v>=RZV[l+1]))l++;return l};
// une règle spéciale par jour, la même pour tout le monde
const MOD=[{n:'Lune de sang',d:'Démons plus rapides, butin des démons doublé.'},{n:'Nuit des chasseurs',d:'Plus de rivaux, et ils portent plus de butin.'},{n:'Brume épaisse',d:'Pas de mini-carte, mais de meilleurs objets.'},{n:'Fièvre de l\'or',d:'Deux fois plus de pièces.'},{n:'Nuit d\'éveil',d:'Ton style monte deux fois plus vite.'},{n:'Autels impatients',d:'20 secondes pour sortir, mais beaucoup plus de démons.'},{n:'Orage maudit',d:'La foudre frappe tout le monde. Attire les démons dessous.'}];
const dayN=()=>{const d=new Date;return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)},modD=()=>dayN()%7,isM=i=>ZON&&Z.md===i;
// contrats : à remplir puis à ramener vivant
const CTR={riv:{t:n=>n>1?`Bats ${n} rivaux`:'Bats un rival',n:[1,2,3]},cof:{t:n=>`Ouvre ${n} coffres`,n:[3,5,7]},cen:{t:()=>'Pille le coffre du sanctuaire',n:[1,1,1]},mal:{t:n=>`Sors avec une malédiction ${n} ou plus`,n:[2,3,4]},pf:{t:n=>`Réussis ${n} frappes parfaites`,n:[2,4,7]},oni:{t:n=>n>1?`Tue ${n} onis`:'Tue un oni',n:[1,3,4]},ecl:{t:n=>`Sors avec ${n} pièces`,n:[500,1000,1800]},evl:{t:n=>n>1?`Éveille-toi ${n} fois`:'Éveille-toi une fois',n:[1,2,3]},roi:{t:()=>'Bats le Roi maudit',n:[1,1,1]}};
const CTD=['Facile','Difficile','Extrême'],CTE=[75,175,350];
const ctNew=()=>{const l=rzL(),ks=Object.keys(CTR).filter(k=>k!=='roi'&&(k!=='evl'||evL())).map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),n=l>=4?4:3,o=[];for(let i=0;i<n;i++){let d=i===0?0:i===1?(l>1?1:0):l>2?2:1;let k=ks[i];if(d===2&&Math.random()<.4)k='roi';o.push({k,d})}SV.ct=o;SV.cs=0;save()};
const ctT=c=>CTR[c.k].t(CTR[c.k].n[c.d]),ctN=c=>CTR[c.k].n[c.d],ctV=()=>{const c=Z.ct;return c?{riv:Z.nr,cof:Z.nc,cen:Z.nz,mal:Z.ti,pf:RUN.pf,oni:Z.no,ecl:Z.co,evl:Z.ne,roi:Z.nk}[c.k]||0:0},ctOk=()=>Z.ct&&ctV()>=ctN(Z.ct);
// forge
const UPC=[100,200,350,550,800],upL=id=>SV.up[id]||0,upD=[50,125,300,600,1000];
const upCo=l=>UPC[l],upGo=id=>{const l=upL(id);if(l>4||!SV.gr.includes(id)||SV.co<upCo(l))return 0;SV.co-=upCo(l);SV.up[id]=l+1;save();return 1};
const upNx=(g,l)=>{const v=(k,b,n)=>Math.round(((g[k]||0)>0?g[k]*(1+.12*n):0)*(k==='hp'?1:100)+b*n);return'Niveau +'+(l+1)+' : '+({l:()=>'dégâts de +'+v('dm',1,l)+' à +'+v('dm',1,l+1)+' %',m:()=>'vie de +'+v('hp',2,l)+' à +'+v('hp',2,l+1),a:()=>'style de +'+v('st',3,l)+' à +'+v('st',3,l+1)+' %',s:()=>'ultime '+4*(l+1)+' % plus rapide'})[g.s]()};
// --- partie
const ZT=()=>isM(5)?20:rzL()>=3?25:30,potH=()=>rzL()>=6?65:45;
const z2Start=()=>{Object.assign(Z,{nr:0,nc:0,nz:0,no:0,ne:0,nk:0,ev:rnd(48,34),er:0,md:modD(),ct:SV.ct&&SV.ct[SV.cs]||null,cd:0,po:rzL()>=1?3:2,ki:0,or:rnd(9,6),bo:0});if(rzL()>=5){me.hp=mxH()+25}potUI();ctUI()};
const potUI=()=>{const b=$('bh2');b.style.display=(ZON||WLD)&&phase!=='end'?'':'none';b.innerHTML=sv('soin')+'<i>'+Z.po+'</i>';b.classList.toggle('no',!Z.po)};
const potGo=()=>{if(MA.on){flashMsg('Pas de potion en duel');return}if(!ZON&&!WLD||Z.po<1||me.st==='dead'||phase!=='fight'||me.hp>=mxH())return;Z.po--;zHeal(potH());SFX.heal();ring(me.x,.06,me.z,2.4,[.5,1,.5],.5,.12);flashMsg('+'+potH()+' de vie');potUI()};
const ctUI=()=>{const c=Z.ct,e=$('zc');if(!ZON||!c){e.textContent='';return}const v=min(ctV(),ctN(c)),ok=ctOk();if(e._v===v+'|'+ok+c.k)return;e._v=v+'|'+ok+c.k;e.className=ok?'ok':'';e.textContent=ok?'Contrat rempli : sors vivant !':ctT(c)+(ctN(c)>1&&c.k!=='mal'?' ('+v+'/'+ctN(c)+')':'');if(ok&&!Z.cd){Z.cd=1;SFX.perfect();flashMsg('Contrat rempli !')}};
const shard=(x,z,n)=>{n=Math.round(n*(isM(0)?2:1)*(Z.nu>0?2:1));const k=min(8,Math.ceil(n/3));for(let i=0;i<k;i++){const g=rnd(TAU),v=rnd(4.5,1.5);COIN.push({x,y:1.1,z,vx:sin(g)*v,vz:cos(g)*v,vy:rnd(6,3),t:0,v:Math.max(1,Math.round(n*5/k)),r:rnd(6)})}};
ET.roi={m:'d3',n:'Yomikage, le Roi maudit',nm:'Yomikage',hp:105,sz:3.05,sp:3.3,r:1.4,dg:18,c:[.75,.12,1],id:oI,ru:oR,cyc:3.0,big:1,boss:1};XPV.roi=220;COV.roi=[20,6];
ET.dore={m:'d1',n:'Diablotin doré',hp:17,sz:1.35,sp:7.2,r:.45,dg:0,c:[1,.78,.2],id:iI,ru:iR,cyc:2.0,or:1};XPV.dore=30;COV.dore=[8,6];
const z2Kill=e=>{if(e.T_.riv){Z.nr++;shard(e.x,e.z,5+2*Z.ti)}else if(e.k==='roi'){Z.nk++;const x=e.x,z=e.z;shard(x,z,40);later(1.2,()=>{zLoot(x-1.4,z,3);zLoot(x+1.4,z+.4,3)});banner('Le Roi maudit est tombé','Prends son trésor et sors')}else if(e.k==='dore'){const x=e.x,z=e.z;shard(x,z,14);zLoot(x,z,1);flashMsg('Diablotin doré attrapé !')}else{if(e.k==='oni')Z.no++;shard(e.x,e.z,e.T_.big?4:Math.random()<.35?1:0)}ctUI()};
const farP=(a,b)=>{for(let i=0;i<30;i++){const g=rnd(TAU),r=rnd(b,a),x=me.x+sin(g)*r,z=me.z+cos(g)*r;if(x>BN.x0+3&&x<BN.x1-3&&z>BN.z0+3&&z<BN.z1-3&&hypot(x-21,z-13)>7&&OBS.every(o=>hypot(o[0]-x,o[1]-z)>o[2]+1))return[x,z]}return[0,4]};
const EVT={
 colis(){const[x,z]=farP(9,14),c={x,z,q:1,st:0,t:0,fa:1,cp:{x,z,k:['imp','mage'],on:0,e:[]}};Z.ch.push(c);SFX.zip(.8);banner('Un coffre tombe du ciel','Un rival fonce dessus');later(1.1,()=>{crackFx(x,z,[1,.3,.8],1.2);SFX.boom(.7);shk=max(shk,.4)});later(2,()=>{if(!E.some(e=>alive(e)&&e.T_.riv)){zRival(0,1);const e=E[E.length-1];if(e&&e.T_.riv){const[a,b]=[clamp(x+rnd(7,-7),BN.x0+2,BN.x1-2),clamp(z+rnd(7,-7),BN.z0+2,BN.z1-2)];e.x=a;e.z=b}}})},
 dore(){const[x,z]=farP(5,8);mkE('dore',x,z,.1);const e=E[E.length-1];e.lf=22;banner('Un diablotin doré !','Attrape-le avant qu\'il s\'enfuie');SFX.perfect()},
 rouge(){Z.nu=22;banner('Nuit rouge','Butin doublé, démons déchaînés');SFX.roar(.8);dark();Z.ro=.5},
 traque(){zRival(1);SFX.roar(.5)}};
const z2Step=dt=>{
 if((Z.ev-=dt)<0&&!Z.ex){Z.ev=rnd(58,42);const L=['colis','colis','dore','dore','rouge'];if(Z.bag.length>2)L.push('traque','traque');let k=L[rnd(L.length)|0];if(k===Z.le)k=L[rnd(L.length)|0];Z.le=k;EVT[k]()}
 if(Z.nu>0){Z.nu-=dt;const u=min(1,Z.nu,22-Z.nu);RMA[0]=lerp(RM.z.a[0],1.7,u);RMA[1]=lerp(RM.z.a[1],.55,u);RMA[2]=lerp(RM.z.a[2],.75,u);RMS[0]=lerp(RM.z.s[0],1.5,u);RMS[1]=lerp(RM.z.s[1],.55,u);RMS[2]=lerp(RM.z.s[2],.7,u);if(Z.ro>7)Z.ro=7;if(Z.nu<=0){RMA.set(RM.z.a);RMS.set(RM.z.s)}}
 if(isM(6)&&(Z.or-=dt)<0){Z.or=rnd(5,2.6);const e=near(12)||me,x=clamp((Math.random()<.5?me.x:e.x)+rnd(2.4,-2.4),BN.x0,BN.x1),z=clamp((Math.random()<.5?me.z:e.z)+rnd(2.4,-2.4),BN.z0,BN.z1),k={st:'x',x,z,yaw:0};tel(k,{k:0,d:1.15,x,z,r:1.7,c:[1,.9,.3]});later(1.15,()=>{bolt([x+rnd(2,-2),10,z-2],[x,.2,z]);bolt([x+rnd(2,-2),10,z-2],[x,.2,z]);burst(x,z,2.2,ELC.fou);SFX.crack(.8);area(x,z,1.7,5,ELC.fou);if(hypot(me.x-x,me.z-z)<1.7)hitMe(14,x,z,{any:1})})}
 if(!Z.ki&&Z.ti>=4){Z.ki=1;banner('Le Roi maudit s\'éveille','Au sanctuaire, au centre de la carte');SFX.roar(1);shk=1}
 if(Z.ki===1&&hypot(me.x,me.z-1)<11){Z.ki=2;E=E.filter(e=>e.T_.riv||hypot(e.x,e.z)>9);mkE('roi',0,1,.2);camI=0}
 for(const e of E)if(e.T_.or&&alive(e)){e.lf-=dt;if(e.lf<0){e.rm=1;flashMsg('Le diablotin doré s\'est enfui');burst(e.x,e.z,1.6,[1,.8,.2])}}
 if(EV>0&&!Z.eo)Z.ne++;Z.eo=EV>0;ctUI();zPtr()};
const orAI=(e,dt,d,g)=>{let w=g+PI+sin(T*2.2+e.id)*.6;const x=e.x+sin(w)*3,z=e.z+cos(w)*3;if(x<BN.x0+1||x>BN.x1-1||z<BN.z0+1||z>BN.z1-1)w=atan2(-e.x,-e.z)+.8*e.sd;const v=e.T_.sp*(d<4.5?1:d<8?.7:.15);e.yaw+=clamp(angd(e.yaw,w),-9*dt,9*dt);if(Math.random()<dt*14)P({x:e.x,y:rnd(1.4,.2),z:e.z,vy:1,d:.6,s0:.09,s1:.02,k:4,c:[1,.8,.25]});return[sin(e.yaw)*v,cos(e.yaw)*v,9,0]};
// flèche vers l'autel le plus proche quand on porte du butin
const zPtr=()=>{if(!(Z.bag.length||Z.co>150)||Z.ex||phase!=='fight'){pHide();return}ptrPut(Z.al.reduce((a,b)=>wDm(b)<wDm(a)?b:a),'sh')};
// fin d'expédition : récompenses calculées une seule fois
const z2End=win=>{const c=Z.ct,ok=win&&ctOk(),m=rzL()>=9?2:1,o={ok,c,co:win?Z.co:0,se:SV.se||0};if(win)o.co+=Math.round(o.co*min(.5,.1*o.se));if(ok){o.ce=CTE[c.d]*m;o.co+=o.ce}SV.co+=o.co;if(win){SV.se=(SV.se||0)+1;SV.sb=max(SV.sb||0,SV.se)}else SV.se=0;SV.zp=(SV.zp||0)+1;if(ok||!win||!c)ctNew();potUI();$('zp').style.display='none';$('zc').textContent='';save();return Z.res=o};
