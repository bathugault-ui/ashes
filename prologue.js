// Le début : un samouraï au sommet de sa force, seul devant la vague. Puis un homme au masque
Object.assign(WHO,{xx:['L\'homme au masque','d_xx','#ff3b5c'],hp:()=>['Le samouraï','m_h1','#5fe0ff']});
{const e=document.createElement('div');e.id='pr';document.body.append(e)}
// écran de texte : noir ou blanc, on touche pour avancer
const proCard=(L,end,o={})=>{const e=$('pr');let i=-1,to=0,dn=0;e.className='on'+(o.w?' w':'');const nx=()=>{if(dn)return;clearTimeout(to);if(++i>=L.length){dn=1;e.onpointerdown=null;if(!o.keep)e.className='';end&&end();return}e.innerHTML=`<p>${esc(L[i])}</p>`;to=setTimeout(nx,o.d||2900)};e.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();audioOn();nx()};nx()};
const PRW=[['imp','imp','imp','imp','imp'],['kp','imp','kp','sq','imp','kp','sq'],['te','kp','sq','te','kp','imp','sq','kp'],['oni','mage','te','kp','mage','sq']];
// le décor : un quai de pierre, des barques brisées, des lanternes encore allumées
const PRL=[[-8.8,-2.6],[8.8,-2.6],[-9.6,2.2],[9.6,2.2],[-8.6,6.6],[8.6,6.6]];
const proRoom=()=>{const B1=H('#3b2a26'),B2=H('#59402f'),R1=H('#2d3446'),R2=H('#3c4560');S(BOX,0,14,-34,150,60,.2,H('#1a2140'),0);S(BOX,0,-.26,-7.9,150,.6,5.0,H('#3a8fbd'),0);S(BOX,0,-.25,-19.4,150,.6,18.2,H('#256893'),0);for(const s of[-1,1])S(BOX,s*27.4,-.26,2.6,30,.6,16.2,H('#2f7fae'),0);for(let i=0;i<34;i++)S(LSP,sr(26,-26),.05,-6.2-sr(16),sr(2.6,.8),.02,sr(.16,.07),H('#8fd0ea'),0);
 for(let i=0;i<15;i++){const x=-11.6+i*1.66;S(BOX,x,-.10,BN.z0-1.0+sr(.2,-.2),1.6,.5,1.1,i%2?R1:R2,5,0,sr(.1,-.1))}
 for(const s of[-1,1]){for(let i=0;i<6;i++){const q=sr(1.2,.6);S(LSP,s*(12.6+sr(1.4)),q*.3,-4+i*2.3,q,q*.8,q,i%2?R1:R2,5,sr(1),sr(3))}
  // barque renversée
  const X=s*7.4,Z=-5.0;S(LSP,X,.35,Z,1.7,.55,.62,B1,4,0,s*.35,s*.18);S(LSP,X,.62,Z+.05,1.4,.34,.42,B2,4,0,s*.35,s*.18);S(BOX,X-s*.5,1.25,Z,.12,2.0,.12,B2,4,0,0,s*.5);}
 // torii brisé
 S(CYL,-5.6,1.7,-6.4,.26,4.0,.26,H('#a32a26'),4,0,0,.10);S(CYL,5.6,.7,-6.4,.26,1.9,.26,H('#a32a26'),4,0,0,-.16);S(BOX,-5.0,3.5,-6.4,3.4,.34,.44,H('#a32a26'),4,0,0,-.22);S(BOX,-5.0,3.9,-6.4,3.9,.18,.6,INK,4,0,0,-.22);
 for(const p of PRL)kfLan(p[0],p[1],1.05),OBS.push([p[0],p[1],.4]);
 for(const p of PRL)LGT.push([p[0],2,p[1],6.5,[1.7,.82,.30],-1]);LGT.push([0,3.6,8,10,[1.3,.62,.30],-1],[0,3,-4,9,[.30,.62,1.0],-1])};
RM.pr={n:'Le quai',b:proRoom,kd:9,zone:0,a:[.92,.98,1.22,.1],s:[.74,.86,1.10],z:[-4.0,8.3],x:[-11.3,11.3],lm:[-13,-7.5,26,17.6],bd:[0,1.3,11.8,7.6],wv:[[]]};
// --- lancer le début ; o.n : première partie
const proGo=o=>{if(PRO.on)return;PRO.on=1;PRO.o=o||{};PRO.st='ld';PRO.t=0;PRO.w=-1;PRO.h=PRO.hh=.12;PRO.cut=0;PRO.k=null;PRO.go=0;PRO.mu='choeur';PRO.sv=JSON.stringify(SV);fbLoad(1).then(k=>PRO.go|=k?1:0);
 proCard(['Il y a longtemps, la mer s\'est levée.','Un seul homme s\'est mis devant elle.'],()=>{const w=()=>{if(!PRO.on)return;if(!MDL.h1){setTimeout(w,120);return}proIn()};w()},{keep:1});if(typeof pist==='function'&&AC)pist('choeur')};
const proIn=()=>{const h=SV.hs;SV.xp=LVX(24)+5;SV.bk=1;LVu=lvl();SV.hs={...h,rs:1,intro:1,evo:1,tq:'hbcr',fly:1,f_v:1,san:1,k0:1};SV.rg=0;SV.w1.b.ga=1;SV.tr.bl=Object.keys(TRI).filter(i=>TRI[i].k==='bl');SV.wq={};SV.hs.lv=0;setCls('bl');BOD.bl='h1';wBegin();LAT.length=0;hlt=0;W.cave={fort:1,pro:1,n:'',x:0,z:0};kfClr();KF.i=4;KF.k=null;KF.vl=[];KF.st='pro';KF.t=0;KF.lv=16;
 for(const k of['kp','sq','te'])if(!MDL[k]&&!wLd[k]){wLd[k]=1;loadMdl(k).then(m=>{MDL[k]=m}).catch(()=>{wLd[k]=0})}
 buildRoom('pr');uFrame();FV.k=0;pHide();me.x=0;me.z=2.6;me.yaw=PI;me.vx=me.vz=0;cx=0;cz=me.z;me.lk=0;me.poz=null;setSt('free',10);phase='fight';me.inv=2;me.hp=mxH();me.ult=100;Z.po=3;$('zb').className='on fo';$('wv').textContent='';$('bz').className='';document.body.classList.add('pro');PRO.st='in';PRO.t=0;wObj();$('pr').className='';BOD.bl='h1';if(!MDL.rk&&!wLd.rk){wLd.rk=1;loadMdl('rk').then(m=>{MDL.rk=m}).catch(()=>{wLd.rk=0})}};
const proTip=(t,d=3200)=>{const e=$('tip');e.textContent=t;e.className='on';clearTimeout(PRO.tt);PRO.tt=setTimeout(()=>e.className='',d)};
const proWave=()=>{const L=PRW[++PRO.w];PRO.st='f';PRO.nx=0;PRO.hh=.18+.17*PRO.w;SFX.roar(.9);shk=max(shk,.6);noise(60,200,1.6,.6,.6,'lowpass');wObj();L.forEach((k0,i)=>{const T_=ET[k0],k=T_&&MDL[T_.m]?k0:i%3?'imp':'mage',x=(i-(L.length-1)/2)*2.3+rnd(.5,-.5);later(.1+i*.13,()=>{if(!PRO.on||PRO.st!=='f')return;const X=clamp(x,-9,9);kfMk(k,X,-3.3,{lv:KF.lv,dl:0});foamRing(X,-3.4,1.1,8,.42);drops(X,.4,-3.4,8,6)})});
 const tp=['Glisse à gauche pour courir, touche Trancher','Dash pour traverser un coup, Parade pour le renvoyer','Glisse le pouce sur Trancher pour changer de coup','Ultime : l\'eau t\'obéit'][PRO.w];if(PRO.w){banner('Assaut '+(PRO.w+1),'');later(1.7,()=>PRO.st==='f'&&proTip(tp,4200))}else proTip(tp,4600)};
const proGoal=()=>['Retiens la vague',{x:0,z:BN.z0},PRO.w<0||PRO.w>=PRW.length?'':'Assaut '+(PRO.w+1)+' / '+PRW.length,'fr'];
const proKn=()=>{const q=kfKn.slice();q[6]+=.03*sin(T*2.2);return q},
 prA=PO({o:[-.16,0,.02],pe:[.05,0,0],ch:[-.12,.1,0],hd:[-.25,0,0],two:1,r:[-.12,1.62,-.06],w:[-2.5,.1,0],lf:[.26,0,.34,0,.3],rf:[-.26,0,-.36,0,-.4]}),
 prB=PO({o:[-.42,0,.22],pe:[.42,0,0],ch:[.42,0,0],hd:[-.35,0,0],two:1,r:[.06,.52,.62],w:[.7,0,0],lf:[.24,0,.60,0,.1],rf:[-.26,.05,-.56,.7,-.3]}),
 prM=PO({o:[0,0,0],pe:[.02,0,0],ch:[.06,-.15,0],hd:[.22,0,0],r:[-.10,1.02,.74],w:[1.6,0,0],l:[.42,.62,.06],poing:.15,lf:[.12,0,.10,0,.1],rf:[-.12,0,-.10,0,-.1]});
const proStep=dt=>{PRO.t+=dt;KF.t+=dt;EVC=99;SG=min(SG,96);W.hl=KF.lv;me.x=clamp(me.x,BN.x0,BN.x1);PRO.h+=(PRO.hh-PRO.h)*min(1,dt*.9);const mx=mxH();if(me.hp<mx*.4)me.hp=mx*.4;me.hp=min(mx,me.hp+dt*5);if(PRO.st==='f')me.ult=min(100,me.ult+dt*9);
 if(Math.random()<dt*2)shk=max(shk,.12+.2*PRO.h);pHide();const S=PRO.st,t=PRO.t;
 if(S==='in'){if(t>.9&&!PRO.b){PRO.b=1;banner('Le quai','Tiens jusqu\'au matin')}if(t>2.4)proWave()}
 else if(S==='f'){for(const e of E)if(alive(e)&&e.t>.4){e.x=clamp(e.x,-9.6,9.6);e.z=clamp(e.z,-3.2,7.8);if(t>16&&!e.tp&&E.filter(alive).length<4){e.tp=1;e.x=clamp(me.x+(me.x>0?-4:4),-8,8);e.z=clamp(me.z+1,-1,5);foamRing(e.x,e.z,1.2,9,.4)}}if(PRO.t>1.6&&!E.some(alive)&&(PRO.nx+=dt)>.7){PRO.t=0;if(PRO.w+1<PRW.length)proWave();else{PRO.st='rise';PRO.t=0;PRO.w++;PRO.hh=1;SHO=[];TLG=[];me.inv=99;SFX.roar(1);shk=1;banner('Elle arrive','');wObj();$('zc').innerHTML=''}}}
 else if(S==='rise'){me.inv=9;PRO.h+=(1-PRO.h)*dt*1.4;shk=max(shk,.35);if(Math.random()<dt*3)SFX.boom(.35);if(t>1.8&&!PRO.p1){PRO.p1=1;inp.atk=inp.pow=inp.ult=0;proTip('Tranche-la !',9e3);$('ba').classList.add('pls')}me.x+=(clamp(me.x,-4.5,4.5)-me.x)*min(1,dt*1.6);me.z+=(clamp(me.z,.5,3.6)-me.z)*min(1,dt*1.6);if(t>1.8&&(inp.atk>0||inp.pow>0||inp.ult>0||me.st==='atk'||me.st==='pow'||me.st==='ult')||t>7)proCut()}
 else if(S==='cut'){me.inv=9;if(!PRO.c1&&t>.62){PRO.c1=1;PRO.cut=.001;me.x=clamp(me.x,-3.2,3.2);me.z=clamp(me.z,1,3);cx=me.x;cz=me.z;PRO.cx=me.x;PRO.cm=null;me.rib=me.old=null;GHO.length=0;slow=.9;stop=.12;shk=1;SFX.imp();SFX.crack(1);SFX.kiai(1);bz_(80);dark();star(me.x,2.4,me.z-1.4,5,[1,1,1],.3);foamRing(me.x,me.z,3,20,.8);for(let i=0;i<5;i++)SEA.push({x:me.x,z:me.z-1.2-i*1.5,yaw:PI,t:-i*.05,d:1.1,L:6,H:3.2,W:2.6,r:rnd(6),c:hbC,hits:new Set,dm:0,big:1})}if(PRO.cut)PRO.cut=min(1,PRO.cut+dt*1.5);if(t>1.2&&PRO.mu){PRO.mu=''}if(t>4.2){PRO.st='kn';PRO.t=0;me.poz=proKn;setSt('sit',7);bru('land',.9)}}
 else if(S==='kn'){me.inv=9;if(t>1.8&&!PRO.k&&(MDL.rk||t>9)){PRO.k={x:0,z:me.z-6.0,t:0,sp:SP0(),ph:0,m:0};me.x=me.x;tone(98,92,2.6,.5,'sine')}const k=PRO.k;if(k){k.t+=dt;const zt=me.z-1.28;if(k.z<zt-.02){const v=min(1.35,(zt-k.z)*2.2+.15);k.z=min(zt,k.z+v*dt);k.x+=(me.x-k.x)*min(1,dt*1.4);k.ph+=v*dt/2.0*TAU;k.v=v;const f=floor(k.ph/PI);if(f!==k.f){k.f=f;bru('ppierre',.9,.75)}}else{k.v=0;k.x+=(me.x-k.x)*min(1,dt*3);if(!k.s){k.s=1;say([['xx','Trois jours et trois nuits. Et tu tiens encore debout.'],['hp','Ils dorment, derrière moi. Elle ne passera pas.'],['xx','Elle reviendra. Elle revient toujours. Et toi, tu es fatigué.'],['hp','…'],['xx','Donne-moi ce qui te pèse. Tout.']],()=>{k.h=.001})}}
   if(k.h){k.h=min(1,k.h+dt*1.1);if(k.h>=1&&!k.e){k.e=1;PRO.t=0;PRO.st='ou';SFX.charge(.6)}}}}
 else if(S==='ou'){me.inv=9;if(!PRO.q&&t>.7){PRO.q=1;bru('lantern',1.1);say([['xx','Oublie.']],()=>{PRO.st='x';proEnd()})}}};
const proCut=()=>{PRO.st='cut';PRO.t=0;$('tip').className='';$('ba').classList.remove('pls');inp.atk=inp.pow=inp.ult=0;hold=0;jend();me.vx=me.vz=0;me.yaw=PI;E=[];CIN=null;document.body.classList.add('cin');me.poz=()=>{const t=PRO.t;return t<.5?mixP(CLS.bl.id(T),prA,sst(0,.32,t)):mixP(prA,prB,sst(.54,.64,t))};setSt('sit',22);SFX.charge(1)};
// fin : tout devient blanc, la vraie partie revient telle quelle
const proEnd=()=>{const n=PRO.o.n;SFX.perfect();$('pr').innerHTML='';$('pr').className='on w';setTimeout(()=>{if(!PRO.on)return;const d=JSON.parse(PRO.sv);for(const k in SV)delete SV[k];Object.assign(SV,d);SV.wd=WWD[SV.rg||0]();me.poz=null;PRO.k=null;PRO.mu='';PRO.st='';KF.st='';W.cave=null;kfClr();LAT.length=0;hlt=0;shk=0;document.body.classList.remove('pro','cin');Object.assign(PRO,{b:0,p1:0,c1:0,q:0});SV.hs.pro=1;SV.tu=1;PRO.on=0;setCls(KL.k);LVu=lvl();const f=FB[evoN()];if(f!=='h1'){rgFree('h1');delete fbLd.h1}BOD.bl=f;if(MDL.rk)rgFree('rk');wLd.rk=0;
  const go=()=>{save();SV.hj=n?8.2:SV.hj;wBegin();if(n){me.poz=proKn;setSt('sit',10);me.pzT=T}$('pr').className=n?'on w out':'on w out';setTimeout(()=>$('pr').className='',1500)};
  if(n)proCard(['…','Eh. Réveille-toi.'],go,{w:1,keep:1,d:2300});else go()},1300)};
// --- dessin : la vague, ses griffes d'écume, l'homme au masque
const proDraw=()=>{const h=PRO.h,c=PRO.cut,z0=lerp(-17.5,-9.6,h*h),H_0=lerp(5.5,15.5,h),fz=c>0?1:0,t_=c>.3?PRO.fz??(PRO.fz=T):(PRO.fz=undefined,T);
 for(const s of c>0?[-1,1]:[0]){const o=s*c*c*5.2,ro=-s*c*.10;for(let l=0;l<3;l++){const z=z0-3.2*(2-l),hh=H_0*(1-.10*(l)),y=hh/2-1+.25*sin(t_*.9+l*2),W_=s?26:64,x=s?PRO.cx+s*W_/2+o:0;part(trs(x,y,z,.05*l,0,ro),BOX,0,0,0,W_,hh,.4,l>1?WH:l?[.72,.84,.95]:[.5,.62,.78],15);
   const n=s?10:22;for(let i=0;i<n;i++){const u=(i+.5)/n,X=(u-.5)*W_,yy=hh/2+.35*sin(i*1.9+t_*1.3+l),M=trs(x,y,z+.3,.05*l,0,ro);part(M,LSP,X,yy,0,1.9,.95,.9,l>1?WH:[.80,.90,.97],0,.2);if(l>1)for(let k=0;k<4;k++)part(M,LCO,X+(k-1.5)*.72,yy-.9-.2*(k&1),.6,.21,1.35+.4*(k&1),.19,WH,0,PI*(.80-.10*h),0,(k-1.5)*.30)}}}
 // derrière la vague ouverte : l'aube
 if(c>0){const X=PRO.cx;part(trs(X,8,-30),BOX,0,0,0,44,34,.2,[.46,.22,.20],.6);part(trs(X,3,-29.6),BOX,0,0,0,44,9,.2,[.62,.36,.17],.6);part(trs(X+.6,5.2,-29),SPH,0,0,0,3.1,3.1,.2,[1,.86,.58],.8);bill(Q1,[X+.6,5.2,-28.5],9,9,0,[1,.6,.3],.30*c,0)}
 // écume au pied et embruns
 for(let i=0;i<16;i++){const x=-15+i*2+.5*sin(T*.8+i),z=-6.4+.5*sin(T*1.2+i*1.7);bill(Q1,[x,.10+.10*sin(T*2+i),z],1.5,.62,.1*sin(T+i),WH,.95,6,i&1)}
 if(Math.random()<.5+.5*h)P({x:rnd(12,-12),y:rnd(7,2)*(.4+h),z:rnd(-3.5,-6),vx:rnd(2,-2),vy:rnd(1,-2),vz:rnd(5,2),g:-8,d:1.2,s0:.10,s1:.04,k:0,c:[.75,.95,1.1]});
 // pluie en traits
 for(let i=0;i<34;i++){const u=(T*1.9+i*.37)%1,x=cx-11+((i*7.13)%22),z=cz-7+((i*3.77)%12);quad(Q1,[x-u*1.2,8*(1-u),z],[.012,0,0],[.10,.55,0],[.62,.78,1],.5*(c>.3?.25:1),4)}
 for(const p of PRL){part(trs(p[0],2.05,p[1]),LSP,0,0,0,.43,.56,.43,[1,.66,.28],.85);bill(Q1,[p[0],2.05,p[1]+.2],2.2+.1*sin(T*7+p[0]),2.2,0,[1,.55,.2],.5,0);quad(Q1,[p[0],.05,p[1]],[2.4,0,0],[0,0,2.4],[1,.6,.25],.32,0)}
 // la coupure de lumière
 if(c>0&&c<1){const a=1-c;quad(Q1,[PRO.cx,6,z0+.8],[.16+c*1.4,0,0],[0,9,0],[1.6,1.9,2],a,4);quad(Q1,[PRO.cx,6,z0+.9],[1.2+c*4,0,0],[0,10,0],hbC,a*.6,0)}
 const k=PRO.k;if(k&&MDL.rk){const v=k.v||0,a=1-sst(0,1.1,k.t);let q=mixP(CLS.bl.id(T),CLS.bl.run(k.ph,.45),min(1,v*.75));if(k.h)q=mixP(q,prM,sst(0,.8,k.h));const b=solve(q,k.sp,CHR.rk),s=1.62;pdr(MDL.rk,trs(k.x,0,k.z,0,0,0,s,s,s),{B:packB(b.M),dis:a*.95,gw:[1,.12,.2,.10+.10*sin(T*3)]});quad(Q0,[k.x,.035,k.z],[.8,0,0],[0,0,.7],[0,0,0],.6,17);if(k.h>.8){const g=(k.h-.8)*5;bill(Q1,[me.x,1.35,me.z-.45],.9*g+.2*sin(T*20),.9*g,0,[1,.35,.4],.9,0);if(Math.random()<.7)P({x:me.x+rnd(.3,-.3),y:rnd(1.6,1),z:me.z-.3,vx:rnd(.4,-.4),vy:rnd(2.2,.8),vz:rnd(-.2,-1.6),d:rnd(.9,.5),s0:.09,s1:.02,k:0,c:hbC})}}};
const proCam=(tgt,dt)=>{const p=CH>CW*1.05,S=PRO.st,set=(E_,T_,k)=>{PRO.cm=PRO.cm||{e:eye.slice(),t:tgt.slice()};for(let i=0;i<3;i++){PRO.cm.e[i]+=(E_[i]-PRO.cm.e[i])*min(1,dt*k);PRO.cm.t[i]+=(T_[i]-PRO.cm.t[i])*min(1,dt*k);eye[i]=PRO.cm.e[i];tgt[i]=PRO.cm.t[i]}};
 if(S==='rise'||S==='cut'&&PRO.t<4)set([me.x,p?2.3:2.3,me.z+(p?7.4:7.2)],[me.x*.9,p?3.7:2.3,-5],2.2);
 else if(S==='kn'||S==='ou'||S==='x'||S==='cut')set([me.x+(p?2.5:3.6),p?2.0:1.9,me.z+(p?3.4:3.5)],[me.x+(p?0:.5),p?1.15:1.42,me.z-.75],1.7);
 else{PRO.cm=null;const k=.75;tgt[1]+=(p?1.7:1.9)*k;tgt[2]-=(p?2.6:2.6)*k;eye[2]+=(p?1.8:2.2)*k;eye[1]+=(p?.2:-1.9)*k}};
// ceux qui jouaient déjà : on leur propose une fois de voir le nouveau début
const proAsk=()=>{if(SV.hs.pro||SV.hs.proA||window.NOSTORY||SV.tsv)return;later(1.6,()=>{if(hlt||DL||phase!=='fight'||E.some(e=>alive(e)&&wDm(e)<12))return;SV.hs.proA=1;save();vlBox('L\'histoire commence autrement','Le début du jeu est nouveau : quelques minutes à jouer, puis tu reviens exactement ici.',[{ic:vIc('ep'),hot:1,n:'Jouer le nouveau début',d:'Ta partie ne bouge pas',go:()=>{wShut();wSave();proGo({})}},{ic:vIc('mk'),n:'Plus tard',d:'Tu le retrouveras dans les réglages',go:()=>{wShut();me.inv=1}}])})};
