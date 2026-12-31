// Bénédictions d'une partie : quatre éléments, leurs fusions, des techniques
const ELC={feu:[1,.42,.10],fou:[1,.86,.28],gla:[.46,.84,1],ven:[.50,1,.74],tec:[1,.95,.85]},ELH={feu:'#ff7d33',fou:'#ffd84a',gla:'#7fdcff',ven:'#7dffbf',tec:'#f4f5ea'};
const ICO={feu:'M16 2c1 6 8 9 8 17a8 8 0 0 1-16 0c0-4 2-6 3-9 1 2 2 3 3 3 1-4 0-7 2-11z',fou:'M19 2 7 18h7l-3 12 14-18h-8z',gla:'M16 2v28M4 9l24 14M28 9 4 23M12 4l4 4 4-4M12 28l4-4 4 4',ven:'M3 11h17a4 4 0 1 0-4-4M3 17h23a4 4 0 1 1-4 4M3 23h11a3 3 0 1 1-3 3',tec:'M6 26 26 6M20 6h6v6M8 18l6 6M5 27l4-4'};
const ico=e=>{const l=e!=='feu'&&e!=='fou';return`<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="${ICO[e]}" fill="${l?'none':ELH[e]}" stroke="${ELH[e]}" stroke-width="${l?3:1}" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
const BNS={
 feu:{n:'Feu',e:['feu'],m:3,d:['Tes coups enflamment les démons pendant 3 secondes.','Les flammes brûlent deux fois plus fort.','Le feu saute sur les démons voisins.']},
 fou:{n:'Foudre',e:['fou'],m:3,d:['1 coup sur 4 envoie un éclair sur 2 démons.','1 coup sur 3 envoie un éclair sur 3 démons.','1 coup sur 2 envoie un éclair sur 4 démons.']},
 gla:{n:'Givre',e:['gla'],m:3,d:['Tes coups ralentissent les démons.','4 coups gèlent un démon sur place.','Un démon gelé explose en éclats quand il meurt.']},
 ven:{n:'Vent',e:['ven'],m:3,d:['Chaque dash lance deux lames de vent.','Les lames de vent frappent deux fois plus fort.','Tu cours et tu frappes 15 % plus vite.']},
 f1:{n:'Plasma',e:['feu','fou'],m:1,d:['Un démon en feu explose en mourant.']},
 f2:{n:'Choc thermique',e:['feu','gla'],m:1,d:['Frapper un démon à la fois en feu et givré provoque une explosion.']},
 f3:{n:'Tempête de feu',e:['feu','ven'],m:1,d:['Ton dash laisse une traînée de flammes.']},
 f4:{n:'Cristal conducteur',e:['fou','gla'],m:1,d:['La foudre frappe 3 fois plus fort les démons givrés.']},
 f5:{n:'Œil du cyclone',e:['fou','ven'],m:1,d:['Un éclair tombe sur un démon proche toutes les 2 secondes.']},
 f6:{n:'Blizzard',e:['gla','ven'],m:1,d:['Un froid mortel t\'entoure et blesse les démons proches.']},
 raz:{n:'Fil du rasoir',e:['tec'],m:1,d:['La frappe parfaite fait 50 % de dégâts en plus.']},
 san:{n:'Sang-froid',e:['tec'],m:1,d:['Une parade ou une esquive parfaite te rend 8 de vie.']},
 evl:{n:'Éveil prolongé',e:['tec'],m:1,d:['Ton Éveil dure 5 secondes de plus.']},
 sou:{n:'Second souffle',e:['tec'],m:1,d:['Une fois dans la partie, tu te relèves avec 40 de vie.']},
 vig:{n:'Cœur vaillant',e:['tec'],m:1,d:['+40 de vie jusqu\'à la fin de la partie.']}};
const newRun=()=>({b:{},hc:0,cyc:0,sou:0,t:0,g:[],it:[],rp:0,co:0,rt:0,rd:0,pk:0,pf:0});
let RUN=newRun(),hlt=0,BLT=[],TRL=[],WBL=[],ERG=[];
const bl_=id=>RUN.b[id]||0;
const giveB=id=>{RUN.b[id]=min(BNS[id].m,bl_(id)+1);if(id==='vig'){me.hp=min(mxH(),me.hp+40);hpUI()}bxUI()};
const bxUI=()=>{$('bx').innerHTML=Object.keys(RUN.b).map(id=>`<i>${ico(BNS[id].e[0])}${BNS[id].e[1]?ico(BNS[id].e[1]):''}${BNS[id].m>1&&RUN.b[id]>1?'<b>'+RUN.b[id]+'</b>':''}</i>`).join('')};
// trois cartes à choisir
const offerL=first=>{const mix=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]),el=['feu','fou','gla','ven'];if(first)return mix(el.filter(k=>bl_(k)<2)).slice(0,3);
 const fu=mix(['f1','f2','f3','f4','f5','f6'].filter(k=>!bl_(k)&&BNS[k].e.every(e=>bl_(e)))),up=mix(el.filter(k=>bl_(k)&&bl_(k)<3)),nw=mix(el.filter(k=>!bl_(k))),te=mix(['raz','san','evl','sou','vig'].filter(k=>!bl_(k)&&(k!=='evl'||evL())&&!(k==='sou'&&RUN.sou)));
 const o=[];if(fu.length)o.push(fu.shift());if(up.length)o.push(up.shift());if(nw.length)o.push(nw.shift());if(te.length)o.push(te.shift());const rest=mix([...fu,...up,...nw,...te]);while(o.length<3&&rest.length)o.push(rest.shift());return(fu.length||o[0]&&o[0][0]==='f'&&o[0].length===2?[o[0],...mix(o.slice(1))]:mix(o)).slice(0,3)};
const offer=(first,cb)=>{const L=offerL(first);if(!L.length){cb();return}hlt=1;inp.atk=inp.dash=inp.par=inp.pow=inp.ult=0;const g=$('pc');g.innerHTML='';const t0=performance.now();SFX.parry(.4);
 for(const id of L){const b=BNS[id],l=bl_(id),c=document.createElement('button'),fz=b.e.length>1;c.className='bc'+(fz?' fu':'');c.dataset.b=id;c.style.setProperty('--e',ELH[b.e[0]]);c.style.setProperty('--f',ELH[b.e[1]||b.e[0]]);c.innerHTML=`<span class="ic">${b.e.map(ico).join('')}</span><span class="tx"><small>${fz?'Fusion':b.e[0]==='tec'?'Technique':l?'Niveau '+(l+1):'Élément'}</small><b>${b.n}</b><span>${b.d[l]||b.d[0]}</span></span>`;
  c.onclick=()=>{if(performance.now()-t0<350||!hlt)return;hlt=0;show('pk',0);giveB(id);SFX.super();const k=ELC[b.e[0]];ring(me.x,.06,me.z,3.4,k,.6,.12);star(me.x,1.4,me.z,1.6,k,.26);for(let i=0;i<18;i++)P({x:me.x+rnd(.8,-.8),y:.2,z:me.z+rnd(.8,-.8),vy:rnd(6,2),d:rnd(.9,.5),s0:.13,s1:.02,k:0,c:ELC[b.e[i%b.e.length]]});flashMsg(b.n);cb()};g.append(c)}show('pk',1)};
// dégâts d'élément, sans relancer les effets de coup
const eDm=(e,dm,c)=>{if(!alive(e)||e.t<.3&&e.st==='spawn')return;e.hp-=dm*(e.arm?.2:1)*RDM();e.fl=max(e.fl,.06);if(c)spark(e.x,1.2,e.z,4,c,5);if(e.hp<=0)killE(e,rnd(6),0,.7)};
const area=(x,z,r,dm,c,no)=>{for(const e of E)if(e!==no&&alive(e)&&e.t>.3&&hypot(e.x-x,e.z-z)<r+e.T_.r)eDm(e,dm,c)};
const burst=(x,z,r,c)=>{ring(x,.07,z,r,c,.38,.14);star(x,1.2,z,r*.62,c,.22);for(let i=0;i<10;i++){const g=rnd(TAU),q=rnd(7,3);P({x,y:.9,z,vx:sin(g)*q,vy:rnd(5,1),vz:cos(g)*q,g:-9,dr:2,d:rnd(.5,.25),s0:.24,s1:.03,k:0,c})}shk=max(shk,.35)};
const bolt=(a,b,c=ELC.fou)=>{BLT.push({a,b,c,t:0,r:rnd(99)});if(BLT.length>14)BLT.shift()};
const zap=(e,dm)=>{const w=bl_('f4')&&(e.fz>0||e.fs>0)?3:1;eDm(e,dm*w,ELC.fou);star(e.x,1.3,e.z,w>1?.85:.5,ELC.fou)};
const elHit=(e,a)=>{if(!RUN.b)return;if(eq_('l7')&&!a.nor&&(RUN.l7=(RUN.l7||0)+1)%5===0)later(.05,()=>{const c=[.8,.08,.7];SFX.crack(.8);shk=max(shk,.4);burst(me.x,me.z,3.4,c);for(const o of E)if(alive(o)&&o.t>.3&&hypot(o.x-me.x,o.z-me.z)<3.2+o.T_.r){cutMark(o,1.3);eDm(o,2.4,c)}});const big=e.T_.big,F=bl_('feu'),L=bl_('fou'),G=bl_('gla');
 if(bl_('f2')&&(e.fz>0||e.fs>0)&&e.bu>0&&!(e.cT>T)){e.cT=T+(big?2.2:.8);e.fz=0;later(.03,()=>{burst(e.x,e.z,2.6,[1,.75,.6]);SFX.boom(.5);area(e.x,e.z,1.9,3)})}
 if(F){e.bu=3;e.bd=F>1?1.3:.65;if(F>2&&!(e.sT>T)){e.sT=T+1;for(const o of E)if(o!==e&&alive(o)&&!(o.bu>0)&&hypot(o.x-e.x,o.z-e.z)<3){o.bu=2.5;o.bd=e.bd}}}
 if(G){e.fs=2.4;if(G>1&&!big&&!(e.fz>0)&&(e.fn=(e.fn||0)+1)>=4){e.fn=0;e.fz=1.7;untel(e);eSet(e,'stun',20);e.hd=.26;SFX.crack(.5);burst(e.x,e.z,1.5,ELC.gla)}}
 if(L&&++RUN.hc>=5-L&&!(RUN.zT>T)){RUN.hc=0;RUN.zT=T+.10;const S=E.filter(o=>o!==e&&alive(o)&&o.t>.3&&hypot(o.x-e.x,o.z-e.z)<6.5).sort((p,q)=>hypot(p.x-e.x,p.z-e.z)-hypot(q.x-e.x,q.z-e.z)).slice(0,L);let p=[me.x,1.5,me.z];SFX.zip(.35);noise(5000,1400,.10,.35,1);for(const o of[e,...S]){const q=[o.x,1.3*(o.T_.big?1.5:1),o.z];bolt(p,q);p=q;later(.02,()=>zap(o,1.0))}}};
const elKill=e=>{if(bl_('f1')&&e.bu>0){const x=e.x,z=e.z;later(.10,()=>{burst(x,z,3,[1,.6,.2]);SFX.boom(.45);area(x,z,2.3,2.2,ELC.feu)})}
 if(bl_('gla')>2&&(e.fz>0||e.fs>0)){const x=e.x,z=e.z;for(let i=0;i<8;i++){const g=i*PI/4;P({x,y:1,z,vx:sin(g)*13,vz:cos(g)*13,vy:.5,d:.26,s0:.26,s1:.06,k:4,vel:1,c:ELC.gla})}later(.08,()=>{SFX.crack(.4);area(x,z,2.4,1.4,ELC.gla)})}};
const elDash=()=>{if(eq_('s1')){const x=me.x,z=me.z;P({x,y:1.1,z,d:.40,s0:.9,s1:.5,k:18,c:[.45,.15,.9],hold:1});later(.38,()=>{burst(x,z,2.3,[.55,.25,1]);SFX.boom(.3);area(x,z,1.7,1.9,[.55,.25,1])})}if(!bl_('ven'))return;for(const s of[-1,1])WBL.push({x:me.x,z:me.z,yaw:me.yaw+s*.42,t:0,h:new Set,r:rnd(6)});noise(1200,3600,.2,.3,1.2)};
// vitesse d'un démon : givre, blizzard, et difficulté du rang
const slwE=e=>{let k=1.02+.04*rk()+.02*(zTier()-1)+(isM(0)?.15:0)+(ZON&&Z.nu>0?.08:0);if(e.fz>0)return .15;if(e.fs>0)k*=e.T_.big?.86:.62;if(bl_('f6')&&hypot(e.x-me.x,e.z-me.z)<3.4+e.T_.r)k*=e.T_.big?.92:.75;return k};
const stepEl=dt=>{if(eq_('a6')&&phase!=='menu')for(const e of E)if(alive(e)&&e.t>.3&&!(e.lT>T)){const l=hypot(e.x-me.x,e.z-me.z);if(abs(l-1.45)<e.T_.r+.25){e.lT=T+.55;eDm(e,.7,[1,.25,.5]);SFX.hit(.25)}}for(const e of E){if(!alive(e))continue;e.fs-=dt;e.fz-=dt;if(e.bu>0){e.bu-=dt;eDm(e,e.bd*dt)}if(bl_('f6')&&e.t>.3&&hypot(e.x-me.x,e.z-me.z)<3.4+e.T_.r)eDm(e,.75*dt)}
 for(const b of BLT)b.t+=dt;BLT=BLT.filter(b=>b.t<.20);
 if(bl_('f5')&&phase==='fight'&&(RUN.cyc-=dt)<0){const e=near(9);if(e&&e.T_){RUN.cyc=2;const q=[e.x,.2,e.z];bolt([e.x+rnd(1.5,-1.5),9,e.z-2],q);bolt([e.x+rnd(1.5,-1.5),9,e.z-2],q);SFX.crack(.5);burst(e.x,e.z,1.4,ELC.fou);zap(e,1.8)}}
 if(bl_('f3')&&me.st==='dash'&&(!TRL.length||hypot(TRL[TRL.length-1].x-me.x,TRL[TRL.length-1].z-me.z)>.55)){TRL.push({x:me.x,z:me.z,t:0,r:rnd(6)});if(TRL.length>22)TRL.shift()}
 for(const f of TRL){f.t+=dt;for(const e of E)if(alive(e)&&e.t>.3&&!(e.tT>T)&&hypot(e.x-f.x,e.z-f.z)<.7+e.T_.r){e.tT=T+.25;e.bu=max(e.bu||0,1.5);e.bd=max(e.bd||0,.65);eDm(e,.45,ELC.feu)}}TRL=TRL.filter(f=>f.t<2.4);
 for(const w of WBL){w.t+=dt;w.x+=sin(w.yaw)*17*dt;w.z+=cos(w.yaw)*17*dt;for(const e of E)if(alive(e)&&e.t>.3&&!w.h.has(e)&&hypot(e.x-w.x,e.z-w.z)<.9+e.T_.r){w.h.add(e);eDm(e,bl_('ven')>1?1.8:.9,ELC.ven);if(alive(e)&&!e.T_.big){e.vx+=sin(w.yaw)*6;e.vz+=cos(w.yaw)*6}}}WBL=WBL.filter(w=>w.t<.42)};
const jag=(a,b,r,w,c)=>{const n=7,d=vsub(b,a),X=cam.x,Y=cam.y;let p=a;for(let i=1;i<=n;i++){const u=i/n,k=i===n?0:(hypot(...d)*.09+.08),s=Math.floor(T*32)*7.1+r+i*3.7,q=vadd(vadd(vadd(a,d,u),X,sin(s*1.7)*k),Y,sin(s*2.9)*k),v=vsub(q,p),l=hypot(...v)||.001,m=norm(cross(v,cam.z));quad(Q1,vmix(p,q,.5),v.map(x=>x*.62),m.map(x=>x*w*3.2),c,.9,4);quad(Q1,vmix(p,q,.5),v.map(x=>x*.58),m.map(x=>x*w*1.1),[1.9,1.85,1.6],1,4);p=q}};
const drawEl=()=>{for(const b of BLT)jag(b.a,b.b,b.r,.085*(1-b.t/.2)+.02,b.c);
 for(const e of E){if(!alive(e)||e.t<0)continue;const s=e.T_.sz/1.3;if(e.bu>0){for(let i=0;i<3;i++){const a=e.id+i*2.1+T*1.2;bill(Q1,[e.x+sin(a)*.30*s,(.75+.38*i)*s,e.z+cos(a)*.30*s],.26*s,.42*s,0,[1,.4,.08],.95,11,i*1.9+e.id)}bill(Q1,[e.x,.9*s,e.z],1.1*s,1.1*s,0,ELC.feu,.30,0)}
  if(e.fz>0){for(let i=0;i<6;i++){const a=i*1.047+e.id;part(trs(e.x+sin(a)*.42*s,0,e.z+cos(a)*.42*s,cos(a)*.35,0,-sin(a)*.35),CON,0,(.35+.16*(i%3))*s,0,.13*s,(.75+.3*(i%3))*s,.13*s,i%2?[.55,.86,1]:[.80,.96,1],.45)}bill(Q1,[e.x,1*s,e.z],1.2*s,1.2*s,0,ELC.gla,.38,0)}else if(e.fs>0){const a=T*2+e.id;for(let i=0;i<3;i++)bill(Q1,[e.x+sin(a+i*2.1)*.45*s,.4+.4*i,e.z+cos(a+i*2.1)*.45*s],.10,.10,a,ELC.gla,1,4)}}
 for(const f of TRL){const u=min(1,f.t*8)*min(1,(2.4-f.t)*2);bill(Q1,[f.x,.42*u,f.z],.34,.55*u,0,[1,.4,.08],1,11,f.r);quad(Q1,[f.x,.05,f.z],[.9,0,0],[0,0,.9],ELC.feu,.35*u,0)}
 for(const w of WBL){const S=sin(w.yaw),C=cos(w.yaw),a=min(1,(.42-w.t)*6);quad(Q1,[w.x,.9,w.z],[C*.15+S*.95,0,-S*.15+C*.95],[C*.62,.25,-S*.62],ELC.ven,a,6,7);quad(Q1,[w.x,.06,w.z],[C*1.0,0,-S*1.0],[S*.42,0,C*.42],ELC.ven,a*.8,4);bill(Q1,[w.x+S*.4,.9,w.z+C*.4],.42*a,.42*a,-T*16,ELC.ven,1,6,4)}
 if(bl_('f6')&&phase!=='menu'){for(let i=0;i<16;i++){const a=T*2.6+i*2.4,r=1.2+2.2*((i*.37+T*.25)%1);bill(Q1,[me.x+sin(a)*r,.3+1.5*((i*.61+T*.4)%1),me.z+cos(a)*r],.11,.11,a,ELC.gla,.95,4)}quad(Q1,[me.x,.055,me.z],[3.4,0,0],[0,0,3.4],ELC.gla,.45,2,.03)}};
const elGw=e=>e.fz>0?[.45,.85,1.1,1]:e.bu>0?[1,.35,.05,.30]:e.fs>0?[.30,.65,1,.28]:null;
