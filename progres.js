// Progression : pièces, niveaux, pouvoirs gardés pour toujours, points de reprise
const SV=(()=>{const d={xp:0,co:0,own:[],cp:0,win:0,rp:0,gr:[],eq:{l:'',m:'',a:''},bt:0,pi:0,wn:0,pz:0,zn:0,zb:0,rz:0,ec:0,up:{},se:0,sb:0,ct:[],cs:0,zp:0,nw:{},ob:'',v2:0,zo:0,ac:0,aw:0,ap:0,aj:0,am:0,tu:0,hi:{},wq:{},wo:[],km:{},wd:{},w1:{},w2:{},w3:{},hj:10,nj:0,sa:0,hu:{},rg:0,pd:[],gx:0,mg:0,bk:0,tr:{},hs:{},xv:0,xh:0,xr:0,fo:0,fin:0};try{let s=JSON.parse(localStorage.dj_save||'{}');if(s.tsv)s=JSON.parse(s.tsv);for(const k in d)if(typeof s[k]===typeof d[k])d[k]=s[k]}catch{}if(!Array.isArray(d.own))d.own=[];if(!Array.isArray(d.gr))d.gr=[];if(!Array.isArray(d.ct))d.ct=[];d.up={...(d.up||{})};d.nw={...(d.nw||{})};d.tr={ch:[],ar:[],bl:[],...(d.tr||{})};d.hs={...(d.hs||{})};d.hi={...(d.hi||{})};d.wq={ch:'',ar:'',bl:'',...(d.wq||{})};d.km={ch:0,ar:0,bl:0,...(d.km||{})};if(!Array.isArray(d.wo))d.wo=[];d.eq={l:'',m:'',a:'',s:'',...(d.eq||{})};return d})();
// version de Baptiste : Zone maudite ouverte tout de suite (retirer cette ligne avant de partager le jeu, sa sauvegarde garde l'accès)
SV.zo=1;
// version de Baptiste : essai de la forteresse avant les trois sceaux (mettre 0 avant de partager le jeu)
const KTEST=1;

let SVX=0;const save=()=>{if(SVX)return;try{localStorage.dj_save=JSON.stringify(SV)}catch{}};
const LVX=l=>(l-1)*(110+98*(l-1));
// ancien barème : on garde le niveau déjà atteint
if(!SV.xv){SV.xv=1;const O=l=>30*(l-1)*(l+2);let l=1;while(l<20&&SV.xp>=O(l+1))l++;const f=l<20?Math.min(.98,(SV.xp-O(l))/(O(l+1)-O(l))):0;SV.xp=Math.round(LVX(l)+f*(LVX(l+1)-LVX(l)))}
// un seul héros : Ashes. Les pièces mises dans les pouvoirs des deux autres sont rendues, et leurs progrès d'armes comptent pour lui
if(!SV.xh){SV.xh=1;const c={ch1:80,ch2:160,ch3:260,ch4:380,ch5:520,ar1:80,ar2:160,ar3:260,ar4:380,ar5:520};let n=0;for(const i of SV.own)n+=c[i]||0;SV.own=SV.own.filter(i=>!c[i]);SV.co+=n;SV.xr=n;SV.km.bl+=SV.km.ch+SV.km.ar;SV.km.ch=SV.km.ar=0;if((SV.wo.includes('ma')||SV.wo.includes('ev'))&&!SV.wo.includes('la'))SV.wo.push('la');if(SV.km.bl>=120&&!SV.wo.includes('lc'))SV.wo.push('lc')}
// expérience totale pour atteindre le niveau l
const lvl=()=>{let l=1;while(l<30&&SV.xp>=LVX(l+1))l++;return l};
// id, classe (ou * pour tous), nom, effet, prix, niveau qui l'offre
const PWR=[
 ['ch1','ch','Double vague','Le 2e coup lance aussi une petite vague.',80,2],['ch2','ch','Dash déferlant','Ton dash blesse les démons traversés.',160,4],['ch3','ch','Parade sismique','Une parade réussie fait trembler le sol autour de toi.',260,6],['ch4','ch','Triple chaîne','La chaîne attrape jusqu\'à 3 démons.',380,8],['ch5','ch','Soif de combat','Chaque démon tué te rend 5 de vie.',520,10],
 ['bl1','bl','Croissant d\'eau','L\'attaque tournante envoie une vague devant toi.',80,2],['bl2','bl','Dash tranchant','Tes dashs coupent les démons traversés.',160,4],['bl3','bl','Quatrième dash','Un dash de plus à la suite.',260,6],['bl4','bl','Traversée sans fin','Si la Traversée tue un démon, elle se recharge aussitôt.',380,8],['bl5','bl','Contre éclair','Une parade réussie frappe tous les démons proches.',520,10],
 ['ar1','ar','Flèches jumelles','Tes tirs simples envoient 2 flèches.',80,2],['ar2','ar','Ricochet','Tes flèches rebondissent vers un autre démon.',160,4],['ar3','ar','Recul de tempête','Le Recul tire 5 flèches au lieu de 3.',260,6],['ar4','ar','Flèche explosive','La grosse flèche explose à l\'impact.',380,8],['ar5','ar','Pétales soignants','Chaque démon tué te rend 5 de vie.',520,10],
 ['eq1','*','Amulette de vie','+30 de vie en permanence.',140,5],['eq2','*','Bracelet de force','+15 % de dégâts en permanence.',240,7],['eq3','*','Sandales du vent','Tu cours plus vite.',340,9]];
const PWM={};for(const p of PWR)PWM[p[0]]=p;
let TRY=null;// essai libre : {p:pouvoir} ou {g:objet}
// les pouvoirs du sabreur sont des compétences de l'arbre (tous actifs dans l'arène, pour l'équité) ; les bonus permanents arrivent seuls avec le niveau
const has=id=>id[0]==='b'?!!ARE||SV.tr.bl.includes(id):SV.own.includes(id)||lvl()>=PWM[id][5];
const mxH0=()=>(has('eq1')?130:100)+gSum('hp')+(bl_('vig')?40:0)+lmN()*3,mxH=()=>{const v=mxH0();return ARE?Math.round(100+clamp((v-100)*.35,-10,18)):v},FMU0=()=>(has('eq2')?1.15:1)*(1+gSum('dm'))*(eq_('s2')&&me.hp<mxH()*.4?1.35:1),FMU=()=>{const v=FMU0();return ARE?1+clamp((v-1)*.45,0,.18):v},SPD0=()=>trSp()*(has('eq3')?7.7:6.8)*(1+gSum('sp'))*(EV>0?1.2:1)*(bl_('ven')>2?1.12:1),SPD=()=>ARE?min(SPD0(),(EV>0?1.2:1)*7.4):SPD0(),DN=()=>KL.dn?KL.dn+(has('bl3')?1:0):0;
// gains
let COIN=[];const XPV={imp:10,mage:15,oni:60,boss:200,r_ch:70,r_bl:70,r_ar:70},COV={r_ch:[6,4],r_bl:[6,4],r_ar:[6,4],imp:[3,2],mage:[5,2],oni:[8,5],boss:[25,6]};
// monter de niveau, quelle que soit la source d'expérience
let LVu=0;const LVB={5:'+30 de vie pour toujours',7:'+15 % de dégâts pour toujours',9:'Tu cours plus vite pour toujours'},trLv=l=>l-1+min(9,l-1);
const lvStep=()=>{const l=lvl();if(!LVu||l<LVu){LVu=l;return}if(l===LVu||me.st==='dead')return;const n=trLv(l)-trLv(LVu),b=LVB[l];LVu=l;if(ARE)return;SFX.super();ring(me.x,.06,me.z,3.4,[1,.8,.3],.7,.10);for(let i=0;i<14;i++)P({x:me.x+rnd(.8,-.8),y:.2,z:me.z+rnd(.8,-.8),vy:rnd(5,2),d:rnd(.9,.5),s0:.10,s1:.02,k:0,c:[1,.8,.3]});me.hp=min(mxH(),me.hp+(l===5?30:0));hpUI();banner('Niveau '+l,b||'+'+n+(n>1?' points':' point')+' pour ton arbre');if(b)later(1.6,()=>flashMsg('+'+n+' points pour ton arbre'));const L=lvGr();if(L.length)later(2.6,()=>{const g=GID[L[0]];flashMsg(L.length>1?L.length+' objets offerts':'Offert : '+g.n);SFX.perfect()});save();pgUI()};
const loot=e=>{if(phase==='train'||ARE)return;SV.km[KL.k]++;wpCheck();SV.xp+=Math.round((XPV[e.k]||0)*(WLD?lvX(e):1));
 const[n,v]=COV[e.k]||[0,0];for(let i=0;i<n;i++){const g=rnd(TAU),q=rnd(4.5,1.5);COIN.push({x:e.x,y:1.1,z:e.z,vx:sin(g)*q,vz:cos(g)*q,vy:rnd(6,3),t:0,v:max(1,Math.round(v*(1+.15*rk()+gSum('co'))+rnd(.5,-.5))),r:rnd(6)})}
 if(has(KL.k==='ch'?'ch5':'ar5')&&KL.k!=='bl'&&me.st!=='dead'){me.hp=min(mxH(),me.hp+5);hpUI();P({x:me.x,y:1.6,z:me.z,vy:1.4,d:.6,s0:.3,s1:.5,k:6,e:8,c:[.5,1,.45],hold:1})}
 save();pgUI()};
const stepCoins=dt=>{for(const c of COIN){c.t+=dt;if(c.t<.55){c.vy-=20*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;if(c.y<.16){c.y=.16;c.vy*=-.4;c.vx*=.6;c.vz*=.6}}else{const dx=me.x-c.x,dy=1.2-c.y,dz=me.z-c.z,l=hypot(dx,dy,dz)||.01,v=(6+(c.t-.55)*34)*dt;if(l<v+.4){c.t=99;if(ZON){Z.co+=c.v*(Z.md===3?2:1);bagUI()}else SV.co+=c.v;SFX.zip(.12);tone(880+rnd(260),1500,.06,.10,'triangle');pgUI()}else{c.x+=dx/l*v;c.y+=dy/l*v;c.z+=dz/l*v}}}if(COIN.some(c=>c.t>90)){COIN=COIN.filter(c=>c.t<90);if(!COIN.length)save()}};
const drawCoins=()=>{for(const c of COIN){part(trs(c.x,c.y,c.z,PI/2,0,c.r+T*7),CYL,0,0,0,.13,.035,.13,AU,2.05);if((c.r*10|0)%3===0)quad(Q1,[c.x,.045,c.z],[.24,0,0],[0,0,.24],[1,.7,.2],.35,0)}};
const pgUI=()=>{const l=lvl(),a=LVX(l),b=LVX(l+1);$('co').textContent=SV.co;$('lv').textContent='Niv. '+l;$('xb').style.transform='scaleX('+clamp((SV.xp-a)/(b-a),0,1)+')'};
