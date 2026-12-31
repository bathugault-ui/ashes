// L'arène : 6 combattants, chacun pour soi, 3 minutes, le plus de points gagne
let ARE=0,HBY=null;const AR={t:0,F:[],on:0,or:null,fd:[]};
const LGN=[['Initié',0,'#5c5f6e'],['Combattant',100,'#3c7a4a'],['Duelliste',300,'#1c62b8'],['Champion',650,'#7a2fc0'],['Seigneur',1200,'#b26400'],['Dieu de la guerre',2000,'#b80f4c']],LGE=[0,300,600,1000,1500,2500];
const lgL=(v=SV.ac)=>{let i=0;while(i<5&&v>=LGN[i+1][1])i++;return i};
const APT=[32,20,10,-4,-10,-16],ACO=[270,180,130,80,55,35],ADU=180;
const ASP_=[[-9.6,-3.6],[0,-4.2],[9.6,-3.6],[-10,1.6],[10,1.6],[-9.4,6.8],[0,7.2],[9.4,6.8]];
const AOR=[[0,1.3],[-7.6,1.4],[7.6,1.4]];
// --- carte
const APL=[[-5.2,-1.9],[5.2,-1.9],[-5.2,4.6],[5.2,4.6]];
const roomA=()=>{const R1=H('#b5302a'),R2=H('#7c1c20'),PI=Math.PI,ST=H('#8d8798'),ST2=H('#6d6880'),BR=H('#c9933a'),SI=H('#2a2238'),SI2=H('#3a2e4c');
 // gradins et foule de démons
 for(let r=0;r<3;r++){S(BOX,0,.55+r*.75,-7.1-r*1.15,27,1.1+r*1.5,1.15,r%2?H('#4a3550'):H('#3c2b45'),5);S(BOX,0,1.12+r*1.5*.5+r*.38,-6.55-r*1.15,27,.10,.12,BR,2.05)}
 for(let r=0;r<3;r++)for(let i=0;i<19;i++){const x=(i-9)*1.38+(r%2)*.6+sr(.3,-.3);if(abs(x)<2.9&&r<2)continue;const y=1.05+r*1.13,z=-7.15-r*1.15,h=sr(.62,.44),c=i%2?SI:SI2;S(SPH,x,y+h*.7,z,.40,h,.30,c,0);S(SPH,x,y+h*1.35+.22,z+.04,.25,.27,.24,c,0);for(const s of[-1,1]){S(CON,x+s*.13,y+h*1.35+.50,z,.05,.24,.05,H('#d8c9a4'),0,0,0,-s*.35);S(SPH,x+s*.09,y+h*1.35+.24,z+.25,.045,.028,.03,i%3?[1,.72,.2]:[1,.25,.15],.9)}if((i+r)%4===0){beam([x+.35,y+.5,z+.1],[x+.5,y+1.75,z+.1],.03,K3,0);S(BOX,x+.78,y+1.5,z+.1,.55,.42,.03,[R1,H('#2f63b8'),H('#d99a1e'),H('#3c8a5a')][(i+r)%4],0)}}
 // gong
 for(const s of[-1,1]){S(CYL,s*2.15,2.1,-6.35,.20,4.2,.20,R1,4);S(CYL,s*2.15,.25,-6.35,.32,.5,.32,INK,5);S(CYL,s*2.15,3.95,-6.35,.24,.10,.24,AU,2.05)}S(BOX,0,4.05,-6.35,5.3,.28,.34,R1,4);S(BOX,0,4.30,-6.35,5.8,.16,.46,INK,4);
 S(CYL,0,2.35,-6.30,1.36,.16,1.36,BR,2.05,PI/2);S(TOR,0,2.35,-6.22,1.36,.5,1.36,H('#8a5a1c'),2,PI/2);S(CYL,0,2.35,-6.18,.62,.10,.62,H('#e4b65a'),2.05,PI/2);for(const s of[-1,1])beam([s*.8,3.95,-6.32],[s*.8,3.35,-6.32],.035,INK,0);
 // muret, bannières et lanternes
 for(const x of[-12.0,12.0])for(let i=0;i<8;i++)S(BOX,x,.42,-5.2+i*1.95,.5,.84,1.8,i%2?ST:ST2,5);
 for(let i=0;i<14;i++)if(abs(i-6.5)>1.6)S(BOX,-12+i*1.85,.32,-5.95,1.75,.64,.4,i%2?ST:ST2,5);
 for(const x of[-11.6,-7.4,-3.6,3.6,7.4,11.6]){beam([x,0,-6.1],[x,3.9,-6.1],.07,K2,0);S(BOX,x+.02,2.75,-6.02,.95,1.9,.03,[R1,H('#24407e'),R2][abs(Math.round(x))%3],12);S(BOX,x,3.75,-6.05,1.15,.10,.10,AU,2.05)}
 for(const s of[-1,1])for(const z of[-5.4,1.6,8.4]){beam([s*12.2,0,z],[s*12.2,2.6,z],.09,K2,4);beam([s*12.2,2.5,z],[s*11.6,2.5,z],.05,K2,0);lant(s*11.6,2.05,z,1.15,H('#ff7a4a'),.4)}
 // tambours de pierre, abris
 for(const[x,z]of APL){S(CYL,x,.10,z,.86,.2,.86,ST2,5);S(CYL,x,.62,z,.62,.9,.62,ST,5);S(CYL,x,1.12,z,.72,.14,.72,ST2,5);S(TOR,x,.62,z,.66,.5,.66,H('#cbb98a'),7);for(let k=0;k<3;k++){const a=k*2.094+.5;S(BOX,x+sin(a)*.70,.50,z+cos(a)*.70,.18,.26,.02,H('#f2efe6'),0,0,a,.1)}OBS.push([x,z,.68])}
 for(const[x,z]of[[-10.6,-4.7],[10.6,-4.7]]){brasero(x,z);FLM.push([x,z,x>0?3:0]);OBS.push([x,z,.7])}
 LGT.push([-10.6,1.7,-4.7,7.5,[1.9,.80,.26],0],[10.6,1.7,-4.7,7.5,[1.9,.80,.26],1],[0,3.4,-4.6,7,[1.1,.75,.35],-1],[-11.2,2,1.6,5,[1,.42,.2],-1],[11.2,2,1.6,5,[1,.42,.2],-1],[0,5,2,10,[.30,.27,.24],-1])};
RM.a={n:'L\'arène du gong',b:roomA,kd:6,a:[1.04,.98,1.06,.2],s:[1,.96,.94],z:[-5.2,8.3],x:[-11.3,11.3],lm:[-13,-7.5,26,17.6],bd:[0,1.3,11.8,7.6],zone:0,wv:[[]]};
// --- combattants
const FM={me:1,nm:'Toi'};
const adv=()=>1+.045*lgL();// plus la ligue est haute, plus les coups des rivaux font mal
const aName=(cl,no)=>{const N=RVN.filter(n=>n[1]===(cl==='ar'?1:0)&&!no.includes(n[0]));return N[rnd(N.length)|0][0]};
const AGR=[[['','','a1'],['l1','m1',''],['l2','','']],[['l1','m2','a2'],['l2','m1',''],['l3','m3','']],[['l3','m2','a3'],['l6','m3',''],['l2','m4','a8']],[['l4','m4','a9'],['l3','m6',''],['l6','m5','a10']],[['l5','m5','a12'],['l7','m6',''],['l4','m7','a11']]];
const mkFs=()=>{const L=lgL(),no=[];Object.assign(FM,{i:0,cl:KL.k,css:KL.css,k:0,el:0,d:0,ser:0,ls:-9,mu:0});AR.F=[FM];const cs=['ch','bl','ar','ch','bl'].sort(()=>Math.random()-.5);for(let i=0;i<5;i++){const cl=cs[i],nm=aName(cl,no),T_=AGR[min(4,max(0,L-1+(Math.random()<.4?1:0)))];no.push(nm);AR.F.push({i:i+1,nm,cl,css:['#ff5a4a','#ffb03a','#6be08a','#59c7ff','#d98aff'][i],gr:T_[rnd(T_.length)|0],sk:clamp(.18+.15*L+rnd(.14,-.10),.1,.98),k:0,el:0,d:0,ser:0,ls:-9,rt:0,e:null})}};
const aFar=()=>{let b=ASP_[0],m=-1;for(const p of ASP_){let d=99;if(me.st!=='dead')d=min(d,hypot(me.x-p[0],me.z-p[1]));for(const e of E)if(alive(e))d=min(d,hypot(e.x-p[0],e.z-p[1]));d+=rnd(1.5);if(d>m){m=d;b=p}}return b};
const aPut=(f,p)=>{mkE('r_'+f.cl,p[0],p[1],0);const e=E[E.length-1];e.f=f;f.e=e;e.nm=f.nm;e.gr=f.gr;e.mh=e.T_.hp;e.hp=e.mh;e.iv=1.6;e.dcd=.5;e.pcd=rnd(6,3);e.tt=0;e.yaw=atan2(-e.x,1.3-e.z);return e};
const aBegin=()=>{begin(0,'a')};
const aStart=()=>{RUN.b={};bxUI();mkFs();Object.assign(AR,{t:ADU,on:1,or:{t:16,on:0,x:0,z:1.3},fd:[],hu:0,ld:null,bp:11,win:0,n1:0});const o=ASP_.map((p,i)=>i).filter(i=>i!==1&&i!==6);const mi=5;me.x=ASP_[mi][0];me.z=ASP_[mi][1];me.yaw=atan2(-me.x,1.3-me.z);cx=me.x*.6;cz=me.z;AR.F.slice(1).forEach((f,i)=>aPut(f,ASP_[o.filter(q=>q!==mi)[i]]));me.inv=4;me.ult=0;show('an',1);$('hd2').classList.add('arn');aHud(1);
 banner('L\'arène du gong','Chacun pour soi, 3 minutes');[3,2,1].forEach((n,i)=>later(1.4+i*.7,()=>{banner(''+n,'');tone(330,330,.12,.4,'square')}));later(3.5,()=>{phase='fight';me.inv=1;banner('Combat !','');gong();SFX.kiai(.5,KL.k==='ar')})};
const gong=()=>{tone(92,88,2.2,.5,'sine');tone(147,141,1.6,.3,'sine');tone(233,226,1.1,.18,'triangle');noise(900,200,.5,.3,.6,'lowpass')};
// --- points, annonces
const aName_=f=>f.me?'Toi':f.nm;
const aOrd=()=>[...AR.F].sort((a,b)=>b.k-a.k||b.el-a.el||a.d-b.d||a.i-b.i);
const aScore=(by,v)=>{v.d++;v.ser=0;const cr=AR.ld===v,p=cr?2:1;if(by&&by!==v){by.k+=p;by.el++;by.ser++;by.mu=T-by.ls<4.5?by.mu+1:1;by.ls=T;if(by.me){me.hp=min(mxH(),me.hp+18);hpUI();const m=by.mu>3?'Carnage !':by.mu===3?'Triple élimination !':by.mu===2?'Double élimination !':by.ser===5?'Inarrêtable, 5 d\'affilée !':by.ser===3?'Série de 3 !':cr?'Roi détrôné ! +2':'+1 '+v.nm;flashMsg(m);if(by.mu>1||cr)SFX.super();else SFX.perfect();bz_(25)}else{const e=by.e;if(e&&alive(e))e.hp=min(e.mh,e.hp+e.mh*.28)}}
 AR.fd.unshift({a:by,b:v,t:4.5,p});AR.fd.length=min(3,AR.fd.length);const L=aOrd(),o=AR.ld,n=L[0].k>=3&&L[0].k>L[1].k?L[0]:null;AR.ld=n;if(n&&n!==o){if(n.me){later(1.5,()=>banner('Tu portes la couronne','T\'éliminer rapporte 2 points'));gong()}else if(o===FM)later(1.2,()=>banner(n.nm+' prend la couronne','L\'éliminer rapporte 2 points'))}aHud(1);aFeed()};
const aFeed=()=>{$('kf').innerHTML=AR.fd.map(o=>`<div class="${o.a&&o.a.me||o.b.me?'mo':''}"><b style="color:${o.a?o.a.css:'#fff'}">${o.a?esc(aName_(o.a)):''}</b>${sv('lame')}<b style="color:${o.b.css}">${esc(aName_(o.b))}</b></div>`).join('')};
const CRW='<svg class="crw" viewBox="0 0 32 24"><path d="M3 22 1 6l8 6 7-11 7 11 8-6-2 16z"/></svg>';
const aHud=f=>{const t=max(0,Math.ceil(AR.t)),L=aOrd(),r=L.indexOf(FM);$('an_t').textContent=fmtT(t);$('an_t').classList.toggle('fin',t<=30);const k=L.map(f=>f.i+':'+f.k).join()+(AR.ld?AR.ld.i:'');if(!f&&AR.kk===k)return;AR.kk=k;const V=r<3?L.slice(0,3):[L[0],L[1],FM];$('an_l').innerHTML=V.map(f=>`<li class="${f.me?'moi':''}"><i>${L.indexOf(f)+1}</i><u style="background:${f.css}"></u><span>${esc(aName_(f))}</span>${AR.ld===f?CRW:''}<b>${f.k}</b></li>`).join('')};
// --- dégâts entre rivaux ; renvoie 0 raté, 1 touché, 2 paré
const aNear=(x,z)=>clamp(1.25-hypot(x-me.x,z-me.z)/11);
const KEE={ch:1.28,bl:1.06,ar:.64};const hitEE=(e,o,dg)=>{if(!alive(o)||o.iv>0||o.t<.3&&o.st==='spawn'||o.st==='rdash'&&o.t<.24||o.st==='rpow'&&o.f.cl==='bl')return 0;const g=atan2(o.x-e.x,o.z-e.z),x=lerp(e.x,o.x,.75),z=lerp(e.z,o.z,.75),v=aNear(o.x,o.z);
 if(o.st==='rpar'&&o.t<.42){o.pk=1;o.tg=e;o.yaw=g+PI;star(x,1.6,z,1.2,[1,.85,.4],.22);if(v>.1)SFX.parry(.5*v);o.t=min(o.t,.30);return 2}
 o.hp-=dg/100*o.T_.hp*KEE[e.f.cl]*(o.f.cl==='ch'?.80:1);o.fl=.12;o.lh=e;o.ag=1;const w=sin(g),c=cos(g);o.vx+=w*2.6;o.vz+=c*2.6;star(x,1.4,z,.85,[1,.30,.08],.16);drops(x,1.4,z,4,6,g);spark(x,1.4,z,8,[1,.8,.35],8,g);if(v>.1)SFX.hit(.45*v);
 if(o.hp<=0){aFall(o,g);aScore(e.f,o.f);return 1}o.poi+=dg*.13;if(o.poi>7.5&&o.st!=='atk'&&o.st!=='rpow'){o.poi=0;untel(o);eSet(o,'stun',14);o.hd=.85}return 1};
const aFall=(e,g)=>{untel(e);eSet(e,'dead',20);e.dir=g;e.vx=sin(g)*8;e.vz=cos(g)*8;e.vy=4.6;e.y=.01;e.rp=0;const v=aNear(e.x,e.z);if(v>.1){SFX.heavy(.5*v);SFX.kiai(.35*v,e.T_.f)}leaves(e.x,1.3,e.z,8,7,g)};
// touche une cible quelconque
const aHit=(e,t,dg,o)=>{if(t===me){HBY=e;const r=hitMe(dg*adv(),e.x,e.z,o);return r}return hitEE(e,t,dg)};
const aOpp=e=>{const L=E.filter(o=>o!==e&&o.f&&alive(o)&&o.t>.4&&!(o.iv>.4));if(me.st!=='dead'&&!(me.inv>1))L.push(me);return L};
const aTgt=(e,dt)=>{e.tt-=dt;const ok=e.tg&&(e.tg===me?me.st!=='dead':alive(e.tg)&&E.includes(e.tg));if(e.tt>0&&ok)return e.tg;e.tt=rnd(1.3,.6);let b=null,m=1e9;for(const o of aOpp(e)){const d=hypot(o.x-e.x,o.z-e.z),n=E.filter(q=>q!==e&&alive(q)&&q.tg===o).length,hp=o===me?me.hp/mxH():o.hp/o.mh;const c=d+n*(o===me?2.6-.35*lgL():1.7)-(o===e.tg?1.6:0)-(o!==me&&o.f.cl==='ar'?1.3:0)-(AR.ld&&AR.ld===(o===me?FM:o.f)?2.2+2*e.f.sk:0)-(1-hp)*3.2*e.f.sk;if(c<m){m=c;b=o}}return e.tg=b};
const aDng=(e,t,d)=>t===me?(me.st==='atk'&&(KL.bow?0:d<4.2)||me.st==='pow'&&d<5||ARR.some(a=>{const x=e.x-a.x,z=e.z-a.z,l=hypot(x,z);return l<3.4&&(x*a.vx+z*a.vz)>0})):t&&(t.st==='wind'&&t.t>(t.wd||.4)*.45&&d<4.4||t.st==='atk'&&d<4);
const TR=[1,.18,.08];
const arAI=(e,dt,d,g,t)=>{const D=e.T_,cl=D.cl,bow=cl==='ar',A=RA(e),sk=e.f.sk,en=lerp(1.25,.62,sk);e.iv-=dt;e.dcd-=dt;e.pcd-=dt;if(phase==='go'||!t&&e.st==='free')return[0,0,9,0];
 const dash=(w,k)=>{e.ax=sin(w);e.az=cos(w);eSet(e,'rdash',34);e.yaw=w;if(aNear(e.x,e.z)>.3)SFX.dash(.35);dust(e.x,e.z,5,.4,4,w+PI);if(k)e.cd=k};
 if(e.st==='rdash'){const v=lerp(20,8,(e.t/.24)**2);e.vx=e.ax*v;e.vz=e.az*v;if(e.t>.24)eSet(e,'free',18);return[0,0,0,0]}
 if(e.st==='rpar'){if(e.pk&&e.t>.38){e.pk=0;e.ai=0;e.mv='';eSet(e,'wind',30);tel(e,{k:3,d:.24,r:A[0].R+.4,a:A[0].arc,c:TR});e.wd=.24}else if(e.t>.52)eSet(e,'free',16);return[0,0,14,e.pk?0:9]}
 if(e.st==='rpow'){// pouvoirs
  if(cl==='bl'){const v=e.t<.18?42:0,S=sin(e.yaw),C=cos(e.yaw);if(v){for(const o of aOpp(e)){if(e.hs.has(o))continue;const dx=o.x-e.x,dz=o.z-e.z,f=dx*S+dz*C,l=abs(dx*C-dz*S);if(abs(f)<1.1&&l<1.1){e.hs.add(o);if(aHit(e,o,20,{any:1})===1)cutMark(o===me?{x:me.x,z:me.z}:o,1.1)}}P({x:e.x,y:.4,z:e.z,vy:1.4,g:-5,d:.36,s0:.16,s1:.44,k:6,e:1,c:[1,.2,.35],hold:1})}if(e.t>.46)eSet(e,'free',14);return[S*v,C*v,v?70:24,0]}
  if(cl==='ch'){if(!e.done&&e.t>.07){e.done=1;untel(e);const x=e.x+sin(e.yaw)*2.3,z=e.z+cos(e.yaw)*2.3,v=aNear(x,z);crackFx(x,z,[1,.35,.15],1.15);if(v>.1){SFX.boom(.8*v);shk=max(shk,.5*v)}for(const o of aOpp(e))if(hypot(o.x-x,o.z-z)<2.75)aHit(e,o,25)}if(e.t>.50)eSet(e,'free',12);return[0,0,20,0]}
  const u=e.t,v=u<.38?13*(1-u*1.5):0;if(!e.done&&u>.20){e.done=1;for(const k of[-.24,0,.24])aShot(e,e.aw+k,10,0)}if(u>.52)eSet(e,'free',16);e.yaw=e.aw;return[-sin(e.aw)*v,-cos(e.aw)*v,u<.38?50:20,0]}
 if(e.st==='free'){e.cd-=dt;const lo=e.hp<e.mh*.42,O=AR.or;
  if(aDng(e,t,d)&&e.dcd<0){const u=Math.random();e.dcd=rnd(1.5,.55)*en;if(u<.10+.34*sk&&!bow&&d<4){e.pk=0;eSet(e,'rpar',34);return[0,0,14,9]}if(u<.30+.62*sk){const s=Math.random()<.5?1:-1;dash(g+s*(1.4+rnd(.5)));return[0,0,0,0]}}
  // la pêche de soin attire les blessés
  if(O&&O.on&&(lo||sk>.5&&e.hp<e.mh*.7)&&hypot(O.x-e.x,O.z-e.z)<(lo?16:7)){const w=atan2(O.x-e.x,O.z-e.z);if(e.dcd<-.6&&hypot(O.x-e.x,O.z-e.z)>4){e.dcd=1.2;dash(w)}e.yaw+=clamp(angd(e.yaw,w),-9*dt,9*dt);return[sin(w)*D.sp*1.12,cos(w)*D.sp*1.12,9,0]}
  const want=bow?5.6:A[0].R-.1,sd=sin(T*.9+e.id)>0?1:-1;let f=d>want+.4?1:d<want-(bow?1.5:.7)?-.85:0,s=d<want+2.5?.6*sd:.12*sd;
  if(e.pcd<0&&phase==='fight'){if(cl==='bl'&&d>2.4&&d<6.6||cl==='ch'&&d<4||bow&&d<4.6){e.pcd=rnd(8.5,5.5)*en;e.mv='pow';e.wd=(cl==='ch'?.66:cl==='bl'?.44:.10)*en;e.yaw=g;e.aw=g;eSet(e,'wind',26);if(cl==='bl')tel(e,{k:2,d:e.wd,l:7.4,w:.95,c:TR});else if(cl==='ch')tel(e,{k:0,d:e.wd,f:2.3,r:2.75,c:TR});return[0,0,16,0]}}
  if(e.cd<0&&t){e.mv='';if(bow){if(d<10.5){e.ai=Math.random()<.32?2:0;e.wd=(e.ai?.66:.38)*en;eSet(e,'wind',26);tel(e,{k:2,d:e.wd,l:9,w:e.ai?.75:.42,c:TR});e.cb=e.ai?0:2}}
   else if(d<A[0].R+1.1){e.ai=0;e.cb=cl==='bl'?2+(Math.random()<sk*.6):1+(Math.random()<.25+.5*sk);e.wd=(cl==='bl'?.28:.42)*en;eSet(e,'wind',30);tel(e,{k:3,d:e.wd,r:A[0].R+.55,a:A[0].arc,c:TR})}
   else if(d<8&&e.dcd<.3&&Math.random()<dt*(cl==='bl'?5:1.6)){e.dcd=1.2;dash(g,.02);return[0,0,0,0]}}
  const l=hypot(f,s)||1;return[(sin(g)*f+cos(g)*s)/max(1,l)*D.sp*1.12,(cos(g)*f-sin(g)*s)/max(1,l)*D.sp*1.12,9,9]}
 if(e.st==='wind'){if(e.t>e.wd){const p=e.mv==='pow';eSet(e,p?'rpow':'atk',60);e.done=0;if(!(p&&cl==='ch'))untel(e);if(p){e.hs=new Set;if(aNear(e.x,e.z)>.2)SFX.dash(.5)}else{e.hs=new Set;const v=aNear(e.x,e.z);if(v>.15)SFX.swing((cl==='ch'?1:.6)*v);if(!bow)withK(cl,()=>{const r=mkRib(e.ai);r.t=0;r.c=[1,.14,.34];r.M=trs(e.x,0,e.z,0,e.yaw,0,S0,S0,S0);r.ow=e;XRB.push(r)})}}return[0,0,14,e.t<e.wd*.6&&e.mv!=='pow'?(bow?8:6):0]}
 if(e.st==='atk'){const a=A[e.ai];if(bow){if(!e.done){e.done=1;e.t=a.rel;const er=rnd(.16,-.16)*(1-sk);for(const k of e.ai?[0]:[-.05,.05])aShot(e,e.yaw+k+er,D.dg*(e.ai?1.5:.75),e.ai);if(aNear(e.x,e.z)>.2)noise(1600,4200,.10,.25,1.2)}if(e.t>a.can+.05){if(e.cb-->0){e.wd=.28*en;eSet(e,'wind',30);tel(e,{k:2,d:e.wd,l:9,w:.42,c:TR})}else{e.cd=rnd(1.5,.7)*en;eSet(e,'free',14)}}return[0,0,14,0]}
  const f=e.t<a.hit[1]?cl==='ch'?5:7:0;if(e.t>a.hit[0]&&e.t<a.hit[1]+.04)for(const o of aOpp(e)){if(e.hs.has(o))continue;const q=atan2(o.x-e.x,o.z-e.z),l=hypot(o.x-e.x,o.z-e.z);if(l<a.R+.35&&(l<1||abs(angd(e.yaw,q))<a.arc)){const r=aHit(e,o,D.dg*(1+.15*e.ai));if(r)e.hs.add(o);if(r===2){e.poi+=3;eSet(e,'stun',18);e.hd=1.15;e.f.st=1;return[-sin(q)*6,-cos(q)*6,20,0]}}}
  if(e.t>a.can+.06){if(e.cb-->0&&d<a.R+2){e.ai=min(2,e.ai+1);e.wd=.17*en;eSet(e,'wind',34);tel(e,{k:3,d:e.wd,r:A[e.ai].R+.45,a:A[e.ai].arc,c:TR})}else{e.cd=rnd(1.2,.45)*en;eSet(e,'rec',14)}}
  return[sin(e.yaw)*f,cos(e.yaw)*f,22,0]}
 if(e.st==='rec'&&e.t>.34*en)eSet(e,'free',14);return[0,0,10,0]};
const aShot=(e,w,dg,big)=>SHO.push({x:e.x+sin(w)*.8,y:1.45,z:e.z+cos(w)*.8,vx:sin(w)*19,vz:cos(w)*19,t:0,r:0,e,dg,ar:1,big});
// --- déroulement
const aStep=dt=>{if(phase!=='fight'&&phase!=='go')return;for(const o of AR.fd)o.t-=dt;if(AR.fd.length&&AR.fd[AR.fd.length-1].t<0){AR.fd.pop();aFeed()}if((AR.hu-=dt)<0){AR.hu=.2;aHud()}if(phase==='go')return;AR.t-=dt;
 for(const f of AR.F)if(!f.me&&(!f.e||!E.includes(f.e)||f.e.st==='dead')){f.rt+=dt;if(f.rt>2.4){f.rt=0;aPut(f,aFar())}}else f.rt=0;
 const O=AR.or;if(!O.on){if((O.t-=dt)<0){const p=AOR[rnd(AOR.length)|0];O.x=p[0];O.z=p[1];O.on=1;O.b=0;SFX.zip(.5);flashMsg('Une pêche de soin !')}}else{O.b+=dt;const tk=(x,z)=>hypot(x-O.x,z-O.z)<1.1;if(me.st!=='dead'&&tk(me.x,me.z)){O.on=0;O.t=17;zHeal(45);SFX.super();ring(O.x,.06,O.z,2.4,[.5,1,.45],.45,.12);flashMsg('+45 de vie')}else for(const e of E)if(e.f&&alive(e)&&tk(e.x,e.z)){O.on=0;O.t=17;e.hp=min(e.mh,e.hp+e.mh*.45);ring(O.x,.06,O.z,2.2,[.5,1,.45],.45,.12);break}}
 if(AR.t<30&&!AR.n1){AR.n1=1;banner('30 secondes','Tout peut encore basculer');gong()}if(AR.t<AR.bp-1&&AR.t>0){AR.bp=Math.ceil(AR.t);if(AR.bp<=10){tone(880,880,.07,.25,'square')}}
 if(AR.t<=0)aEnd(0)};
const aBack=()=>{const p=aFar();me.x=p[0];me.z=p[1];me.vx=me.vz=0;me.inv=1.8;me.yaw=atan2(-me.x,1.3-me.z);cx=me.x;cz=me.z;ring(me.x,.06,me.z,2.6,G1,.5,.12);star(me.x,1.3,me.z,1.8,G1,.24);SFX.zip(.8);for(const e of E)if(e.tg===me)e.tt=0};
const aEnd=q=>{phase='end';const L=aOrd();let r=L.indexOf(FM);if(q){L.splice(r,1);L.push(FM);r=5}const a0=SV.ac,l0=lgL(),dy=floor(Date.now()/864e5),o={r,L:L.map(f=>({...f,e:null})),a0,l0,co:q?0:ACO[r],j1:0,nw:[]};SV.ac=max(LGN[l0][1],a0+APT[r]);const l1=lgL();o.l1=l1;
 if(r===0){SV.aw=(SV.aw||0)+1;if(SV.aj!==dy){SV.aj=dy;o.j1=1;o.co+=250}}SV.ap=(SV.ap||0)+1;for(let i=max(1,(SV.am||0)+1);i<=l1;i++){o.co+=LGE[i];o.lb=(o.lb||0)+LGE[i]}SV.am=max(SV.am||0,l1);
 for(const g of GEAR)if(typeof g.src==='string'&&g.src[0]==='c'&&l1>=+g.src.slice(1)&&!SV.gr.includes(g.id)){grant(g.id);o.nw.push(g.id)}
 o.xp=q?0:30+8*FM.el;SV.xp+=o.xp;SV.co+=o.co;save();pgUI();aOff();if(q){resA(o);return}
 slow=1.2;gong();SFX.roar(.4);banner(r===0?'Victoire !':(r+1)+'e place',r===0?'Tu domines l\'arène':'Temps écoulé');E.forEach(e=>{if(alive(e)){untel(e);if(e.st!=='free')eSet(e,'free')}});AR.res=o;setTimeout(()=>{if(phase==='end'&&ARE)resA(o)},window.NOLOOP?0:1900)};
const aOff=()=>{show('an',0);$('kf').innerHTML='';AR.fd=[];$('hd2').classList.remove('arn');for(const n of NTG)n.style.display='none'};
// --- dessin : noms, couronne, pêche
const NTG=[];const drawAr=()=>{if(!ARE||phase==='menu')return;const O=AR.or;if(O&&O.on){const y=1.0+.14*sin(T*3),b=min(1,O.b*3),a=T*1.4;quad(Q1,[O.x,2.9,O.z],[.75*b,0,0],[0,2.9,0],[.45,1,.45],.85,19);quad(Q1,[O.x,.05,O.z],[1.1*b,0,0],[0,0,1.1*b],[.45,1,.45],1,2,.08);const M=trs(O.x,y,O.z,0,a,0,b,b,b);part(M,SPH,-.05,0,0,.30,.33,.29,H('#ff9aa6'),0);part(M,SPH,.09,.01,.02,.27,.31,.27,H('#ffb6a0'),0);part(M,CON,0,.36,0,.05,.16,.05,H('#ff7f92'),0);part(M,SPH,.20,.36,0,.20,.035,.09,H('#5fae4a'),0,0,0,.4);part(M,SPH,-.19,.34,.04,.18,.035,.08,H('#7cc65c'),0,0,0,-.5);part(M,CYL,0,.42,0,.022,.18,.022,K3,0)}
 const f=1/Math.tan((cv.height>cv.width*1.05?.82:.60)/2),w=innerWidth,h=innerHeight,on=phase==='fight'||phase==='go';let n=0;for(const F of AR.F){let N=NTG[n];if(!N){N=NTG[n]=document.createElement('div');N.className='nt';N.innerHTML=CRW+'<span></span><i><u></u></i>';cv.after(N)}n++;const e=F.me?me:F.e,k=AR.ld===F;if(!on||!e||(F.me?!k||me.st==='dead':!alive(e)||e.t<.5&&e.st==='spawn')){N.style.display='none';continue}
  const d=[e.x-eye[0],2.75+(e.y||0)-eye[1],e.z-eye[2]],zz=-dot(d,cam.z),x=dot(d,cam.x)*f/zz/(w/h),y=dot(d,cam.y)*f/zz;if(abs(x)>1.05||y>1||y<-1){N.style.display='none';continue}N.style.display='';N.style.transform=`translate(${((x*.5+.5)*w).toFixed(1)}px,${((.5-y*.5)*h).toFixed(1)}px) translate(-50%,-100%)`;if(N._f!==F){N._f=F;N.children[1].textContent=F.me?'':F.nm;N.style.setProperty('--n',F.css);N.classList.toggle('moi',!!F.me)}if(N._k!==k){N._k=k;N.classList.toggle('roi',k)}if(!F.me){const v=max(0,e.hp/e.mh).toFixed(2);if(N._v!==v){N._v=v;N.querySelector('u').style.transform=`scaleX(${v})`}}}};
// --- écrans
const lgBar=(v=SV.ac)=>{const l=lgL(v),N=LGN[l+1];return{l,N,p:N?clamp((v-LGN[l][1])/(N[1]-LGN[l][1]),0,1):1}};
// l'échelle des ligues et ce que chacune offre
const ligUI=()=>{const l=lgL();$('x_g').innerHTML='<h3>Les ligues</h3>'+LGN.map((t,i)=>{const it=GEAR.filter(g=>g.src==='c'+i),w=[i&&i>l?'+'+LGE[i]+' pièces':'',...it.map(g=>esc(g.n))].filter(Boolean).join(', ');return`<div class="${i<l?'fait':i===l?'ici':''}" style="--s:${t[2]}"><b>${t[0]}</b><span>${t[1]} points</span>${w?`<p>${w}</p>`:''}</div>`}).join('')};
const areUI=()=>{const b=lgBar(),j=SV.aj!==floor(Date.now()/864e5),n=GEAR.filter(g=>typeof g.src==='string'&&g.src[0]==='c'&&!SV.gr.includes(g.id)).sort((a,c)=>+a.src.slice(1)-+c.src.slice(1))[0];
 $('x_l').innerHTML=`<div class="lg" style="--s:${LGN[b.l][2]}"><small>Ta ligue</small><b>${LGN[b.l][0]}</b><span>${SV.ac}${b.N?' / '+b.N[1]:''} points</span><div class="br" style="--b:${LGN[b.l][2]}"><u style="transform:scaleX(${b.p})"></u></div></div>`+(n?`<button class="nx" id="x_n">${icn(n.id)}<span>À gagner en ligue ${LGN[+n.src.slice(1)][0]}<b>${esc(n.n)}</b>${esc(n.d)}</span></button>`:'');
 $('x_r').innerHTML=[['Chacun pour soi','6 combattants, 3 minutes. Le plus de points gagne.'],['1 élimination, 1 point','Celui qui mène porte la couronne : l\'éliminer rapporte 2 points.'],['Tu reviens tout de suite','2 secondes après ta chute, tu es de retour. Chaque élimination te soigne.'],['Combat équitable','Ton équipement compte, mais son avantage est limité à 18 %. Plus ta ligue monte, plus tes rivaux sont forts.']].map(r=>`<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('');
 $('x_s').innerHTML=(j?'<b class="pc">+250</b> pièces pour ta première victoire du jour. ':'')+(SV.aw?`Victoires : <b>${SV.aw}</b> sur ${SV.ap} combats. `:'')+'Pour l\'instant, tes rivaux sont joués par le jeu.';ligUI();if(n)$('x_n').onclick=()=>{gTab=n.s;gSel=n.id;show('sx',0);sheet('sg',gearUI)}};
const PLC=['1er','2e','3e','4e','5e','6e'];
const resA=o=>{const b=lgBar(),a=o.l1>o.l0?0:clamp((o.a0-LGN[b.l][1])/((b.N?b.N[1]:LGN[b.l][1]+1)-LGN[b.l][1]),0,1),dv=SV.ac-o.a0;resOpen(o.r<3,`<h2>${o.r===0?'Victoire':PLC[o.r]+' sur 6'}</h2><ol class="pod">${o.L.map((f,i)=>`<li class="${f.me?'moi':''} p${i}"><i>${i+1}</i><em style="color:${f.css}">${KJ[f.cl]}</em><span>${esc(aName_(f))}<small>${f.el} élimination${f.el>1?'s':''}, ${f.d} chute${f.d>1?'s':''}</small></span><b>${f.k}</b></li>`).join('')}</ol><div class="ln" style="color:${LGN[b.l][2]}"><b>${LGN[b.l][0]}</b><span>${dv>0?'+'+dv:dv} points</span></div><div class="br" style="--b:${LGN[b.l][2]}"><u data-w="${b.p}" style="transform:scaleX(${a})"></u></div><p>${b.N?'Encore '+(b.N[1]-SV.ac)+' avant « '+b.N[0]+' »':'Tu es au sommet de l\'arène'}</p>${o.l1>o.l0?`<div class="ct ok">Nouvelle ligue<b>${LGN[o.l1][0]}${o.lb?', +'+o.lb+' pièces':''}</b></div>`:''}${o.nw.map(i=>itC({id:i,nw:1,c:0})).join('')}<div class="tt"><div><b class="pc">+${o.co}</b>pièces</div><div><b>+${o.xp}</b>expérience</div></div>${o.j1?'<div class="ct ok">Première victoire du jour<b>+250 pièces</b></div>':''}`)};
