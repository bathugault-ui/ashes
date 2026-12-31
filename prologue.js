// Le début : un samouraï au sommet de sa force, seul devant la vague. Puis un homme au masque
Object.assign(WHO,{xx:['L\'homme au masque','d_xx','#ff3b5c'],hp:()=>['Le samouraï','m_h1','#5fe0ff']});
{const e=document.createElement('div');e.id='pr';document.body.append(e)}
// écran de texte : noir ou blanc, on touche pour avancer
const proCard=(L,end,o={})=>{const e=$('pr');let i=-1,to=0,dn=0;e.className='on'+(o.w?' w':'');const nx=()=>{if(dn)return;clearTimeout(to);if(++i>=L.length){dn=1;e.onpointerdown=null;if(!o.keep)e.className='';end&&end();return}e.innerHTML=`<p>${esc(L[i])}</p>`;to=setTimeout(nx,o.d||2900)};e.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();audioOn();nx()};nx()};
// --- le décor : une jetée de pierre et de bois, un village endormi derrière
const PRL=[[-2.15,2.2],[2.15,2.2],[-2.15,8.4],[2.15,8.4],[-2.15,14.6],[2.15,14.6],[-2.15,20.8],[2.15,20.8]];
const proRoom=()=>{const R1=H('#39435c'),R2=H('#4a5676'),B1=H('#4a3630'),B2=H('#5d463a'),B3=H('#3a2a28'),RT_=H('#a32a26'),HL=H('#1c2740'),HL2=H('#263453');
 for(let i=0;i<20;i++){const z=-2.6+i*1.5;for(const x of[-1.75,0,1.75])S(BOX,x+sr(.05,-.05),-.62,z,1.7,1.0,1.46,(i+(x>0?1:0))%2?R1:R2,5,0,sr(.02,-.02));S(BOX,0,-1.5,z,5.0,1.4,1.5,HL,0)}
 for(let i=0;i<58;i++)S(BOX,sr(.06,-.06),-.06,-3.1+i*.51,4.7+sr(.3),.12,.47,[B1,B2,B3][i%3],4,0,sr(.015,-.015));
 for(const s of[-1,1])for(let i=0;i<9;i++){const z=-3.1+i*3.3;S(CYL,s*2.45,.1,z,.17,1.7,.17,B3,4);S(CYL,s*2.45,.86,z,.20,.10,.20,INK,0);if(i<8)for(let k=0;k<5;k++){const u=(k+.5)/5;S(BOX,s*2.45,.66-.42*sin(u*PI),z+u*3.3,.055,.055,.70,H('#c9b48a'),7,(u-.5)*-.72)}}
 for(const p of PRL){const[x,z]=p;S(CYL,x,.06,z,.30,.12,.30,STO,5);S(CYL,x,.78,z,.075,1.5,.075,INK,4);for(const q of[-1,1])S(CYL,x,1.86+q*.48,z,.19,.09,.19,INK,2);S(CYL,x,2.42,z,.03,.16,.03,INK,2)}
 // la colline et les maisons
 S(LSP,0,-4,64,60,15,26,HL,0);S(LSP,-34,-3,60,30,20,20,HL2,0);S(LSP,38,-3,66,34,17,22,HL2,0);S(BOX,0,-.9,40,70,2.0,22,HL,0);
 for(const[x,z,w,h,y]of[[-9,33,5,3,0],[-17,36,6,3.4,.4],[8,32,4.6,2.8,0],[16,35,6.2,3.6,.3],[-5,42,5,3,3.4],[4,44,6,3.4,4],[-14,46,5.4,3,5],[14,46,5,3,4.6],[-24,44,6,3.4,4.4],[25,42,5.6,3.2,2.6],[0,53,7,4.4,8]]){S(BOX,x,y+h/2,z,w,h,w*.8,H('#2a3048'),4);S(CON,x,y+h+.9,z,w*.95,2.0,w*.86,H('#141a2e'),4,0,PI/4);S(BOX,x,y+h+.05,z,w*1.35,.18,w*1.16,H('#10152a'),0);for(const k of[-.26,.26])S(BOX,x+w*k,y+h*.46,z-w*.41,w*.26,h*.42,.08,[1,.70,.30],.8)}
 S(CYL,-3.4,2.2,28,.32,5.2,.32,RT_,4);S(CYL,3.4,2.2,28,.32,5.2,.32,RT_,4);S(BOX,0,4.9,28,9.4,.5,.6,RT_,4);S(BOX,0,5.4,28,10.4,.3,.9,INK,4);S(BOX,0,3.9,28,7.6,.34,.4,RT_,4);
 for(const s of[-1,1])for(let i=0;i<7;i++){const q=sr(1.5,.8);S(LSP,s*(4+i*1.9+sr(.6)),-1.1,27-sr(2.4),q,q*.8,q,i%2?R1:R2,5,sr(1),sr(3))}
 for(const p of PRL)LGT.push([p[0],2,p[1],6.5,[1.5,.75,.28],-1])};
RM.pr={n:'La jetée',b:proRoom,kd:9,big:1,zone:0,a:[1,1,1.1,.1],s:[.86,.92,1.06],z:[-60,8.3],x:[-60,60],lm:[-13,-7.5,26,17.6],bd:[0,1.3,11.8,7.6],wv:[[]]};
// --- lancer le début ; o.n : première partie
{const e=document.createElement('div');e.id='fs';document.body.append(e);const b=document.createElement('button');b.id='fk';b.textContent='Passer';b.onpointerdown=v=>{v.preventDefault();v.stopPropagation();if(PRO.st==='film'){audioOn();PRO.st='x';proEnd(1)}};document.body.append(b)}
const proGo=o=>{if(PRO.on)return;PRO.on=1;PRO.o=o||{};PRO.st='ld';PRO.t=0;PRO.mu='';PRO.sv=JSON.stringify(SV);$('pr').innerHTML='';$('pr').className='on';setTimeout(FILM.init,60);fbLoad(1);if(!MDL.rk&&!wLd.rk){wLd.rk=1;loadMdl('rk').then(m=>{MDL.rk=m}).catch(()=>{wLd.rk=0})}
 const au=AC&&!muted&&OPT.mu>0;if(au){pist('choeur');pist('a_mer');pist('a_pluie')}const t0=performance.now(),w=()=>{if(!PRO.on)return;const q=performance.now()-t0;if(!MDL.h1||!FILM.d||q<700||q<9000&&(!MDL.rk||au&&!PST.choeur?.b)){setTimeout(w,90);return}proIn()};w()};
const proIn=()=>{SV.bk=1;SV.hs={...SV.hs,rs:1,intro:1,evo:1,tq:'hbcr',fly:1,f_v:1,san:1,k0:1};SV.rg=0;SV.w1.b.ga=1;SV.wq={};SV.hs.lv=0;setCls('bl');BOD.bl='h1';LVu=lvl();wBegin();LAT.length=0;hlt=0;W.cave={fort:1,pro:1,n:'',x:0,z:0};kfClr();KF.i=4;KF.k=null;KF.vl=[];KF.st='pro';KF.t=0;
 buildRoom('pr');uFrame();FV.k=0;pHide();me.x=0;me.z=0;me.yaw=PI;me.vx=me.vz=0;me.lk=0;$('zb').className='';$('wv').textContent='';$('bz').className='';$('tip').className='';document.body.classList.add('film');BOD.bl='h1';phase='fight';me.poz=()=>PRO.q||fS0;setSt('sit',10);me.off=null;
 Object.assign(PRO,{st:'film',t:0,i:-1,ev:{},k:null,mu:'choeur',q:null,wi:1});Object.assign(FILM,{on:1,t:0,ct:[0,0,0,0],sky:[0,0,0,0],rain:1,spr:1,dg:0,sl:0,fl:0,lines:0,ol:0});proStep(0);setTimeout(()=>{$('pr').className=''},60)};
// --- poses
const fS0=PO({o:[-.05,0,0],pe:[.02,.12,0],ch:[.02,.14,0],hd:[.04,-.10,0],r:[-.40,.86,.10],w:[-.25,-.62,0],l:[.36,.88,.04],poing:.5,lf:[.17,0,.07,0,.25],rf:[-.17,0,-.09,0,-.35]}),
 fS1=PO({o:[-.08,0,0],pe:[.02,.12,0],ch:[-.04,.16,0],hd:[-.12,-.10,0],r:[-.41,.85,.10],w:[-.25,-.60,0],l:[.37,.87,.04],poing:.6,lf:[.17,0,.07,0,.25],rf:[-.17,0,-.09,0,-.35]}),
 fD0=PO({o:[-.12,0,0],pe:[.05,.35,0],ch:[.08,.35,0],hd:[-.04,-.62,0],r:[-.30,.98,.40],w:[-.2,.15,0],l:[.30,1.02,.30],poing:.6,lf:[.18,0,.26,0,.2],rf:[-.20,0,-.28,0,-.6]}),
 fD1=PO({o:[-.16,0,-.03],pe:[.04,.55,0],ch:[.05,.55,0],hd:[-.08,-.72,0],two:1,r:[-.20,1.24,.30],w:[-.35,.95,0],poing:.7,lf:[.18,0,.34,0,.2],rf:[-.22,0,-.36,0,-.7]}),
 fJ0=PO({o:[-.44,0,.02],pe:[.45,0,0],ch:[.36,0,0],hd:[-.6,0,0],two:1,r:[-.34,.80,-.05],w:[-.5,-.35,0],lf:[.2,0,.34,0,.1],rf:[-.22,.04,-.44,.7,-.3]}),
 fJ1=PO({o:[.06,0,0],pe:[-.22,.1,0],ch:[-.32,.1,0],hd:[.10,-.1,0],two:1,r:[-.10,1.72,-.10],w:[-2.7,.35,0],lf:[.18,.46,.26,.9,.1],rf:[-.18,.22,-.44,1.2,-.3]}),
 fJ2=PO({o:[-.10,0,.10],pe:[.50,0,0],ch:[.52,0,0],hd:[-.45,0,0],two:1,r:[.0,.62,.66],w:[0,-.75,0],lf:[.18,.30,.20,.6,.1],rf:[-.18,.34,-.46,1.3,-.3]}),
 proKn=()=>{const q=kfKn.slice();q[6]+=.03*sin(T*2.2);return q},
 fK0=PO({o:[-.52,0,-.04],pe:[.34,0,0],ch:[.52,0,0],hd:[.62,0,0],r:[-.44,.34,.30],w:[1.5,0,0],l:[.36,.42,.40],poing:.6,lf:[.24,0,.34,0,.1],rf:[-.22,.05,-.46,1.2,-.2]}),
 fK1=PO({o:[-.52,0,-.04],pe:[.16,0,0],ch:[.10,0,0],hd:[-.58,0,0],r:[-.44,.38,.28],w:[1.5,0,0],l:[.36,.44,.38],poing:.5,lf:[.24,0,.34,0,.1],rf:[-.22,.05,-.46,1.2,-.2]}),
 prM=PO({o:[0,0,0],pe:[.02,0,0],ch:[.06,-.15,0],hd:[.30,0,0],r:[-.10,1.04,.78],w:[1.6,0,0],l:[.42,.62,.06],poing:.15,lf:[.12,0,.10,0,.1],rf:[-.12,0,-.10,0,-.1]}),
 prW=PO({o:[0,0,0],pe:[0,0,0],ch:[.02,0,0],hd:[.12,0,0],r:[-.46,.70,.06],w:[1.5,0,0],l:[.46,.70,.06],poing:.3,lf:[.12,0,.10,0,.1],rf:[-.12,0,-.10,0,-.1]});
// --- mise en scène
const c1_=u=>u<0?0:u>1?1:u,eO=u=>{u=c1_(u);return 1-(1-u)*(1-u)},eI=u=>{u=c1_(u);return u*u},eIO=u=>{u=c1_(u);return u*u*(3-2*u)},mixV=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
const fEv=(k,t0,f)=>{if(PRO.t>=t0&&!PRO.ev[k]){PRO.ev[k]=1;f()}};
const fSub=(w,t)=>{const e=$('fs');e.innerHTML=t?`<p class="${w?'q':''}">${w?`<b style="color:${w==='xx'?'#ff6b7c':'#7fd8ff'}">${esc(WHO[w][0]||WHO[w]()[0])}</b>`:''}${esc(t)}</p>`:'';if(t&&w)bru('tap',.4,w==='xx'?.6:1.2)};
const fCam=(e,t,f,s=0)=>{const p=CH>CW*1.05,k=s+FILM.shk;FILM.E=[e[0]+k*(ns_(PRO.t*9)-.5),e[1]+k*(ns_(PRO.t*8+9)-.5),e[2]];FILM.T=[t[0]+k*.7*(ns_(PRO.t*10+3)-.5),t[1]+k*.7*(ns_(PRO.t*9+5)-.5),t[2]];FILM.fov=p?min(1.45,f*(f>.75?1.42:1.28)):f};
const ns_=x=>{const i=floor(x),f=x-i,h=n=>{const q=sin(n*127.1)*43758.5;return q-floor(q)},u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u};
const fMe=(x,z,yaw,h,q,o={})=>{me.x=x;me.z=z;me.yaw=yaw;me.h=h;me.vx=o.vx||0;me.vz=o.vz||0;PRO.q=q;cx=x;cz=z};
const fWv=(z,h,k)=>{FILM.wv=[z,h,k,0]};
const P_=()=>CH>CW*1.05;
// chaque plan : début, fonction(avancement, temps du plan)
const SHT=[
 [0,(u,t)=>{fMe(0,0,PI,0,fS0);fWv(lerp(-175,-150,u),lerp(1.5,30,eI(u)),lerp(0,.12,u));fCam([-16+2*u,1.5+.5*u,-16-9*u],[-14,lerp(.6,6.5,eIO(u)),-120],.62,.05);PRO.wi=1.2;
  fEv('a',.8,()=>fSub('','Il y a longtemps, la mer s\'est levée.'));fEv('b',2.6,()=>{noise(40,120,3.4,.7,.6,'lowpass')});fEv('c',3.4,()=>{FILM.fl=1;later(.5,()=>bru('crack',.5,.7))})}],
 [5.2,(u,t)=>{fMe(0,.2,PI,0,mixP(fS0,fS1,.5+.5*sin(t*1.6)));fWv(lerp(-104,-84,u),33,lerp(.12,.34,u));fCam([lerp(1.0,.45,u),lerp(.75,2.3,u),lerp(13.5,7.4,eO(u))],[lerp(-.4,0,u),lerp(3.2,7.2,u),-30],.66,.05);PRO.wi=1.6;fEv('d',5.6,()=>fSub('','Un seul homme s\'est mis devant elle.'));fEv('d2',8.6,()=>fSub())}],
 [9.0,(u,t)=>{fMe(0,.2,PI,0,mixP(fS1,fS0,eIO(min(1,t/2.6))));fWv(-70,34,.4);const a=lerp(-.52,-.30,u),d=P_()?lerp(2.3,1.95,u):lerp(1.9,1.55,u);fCam([sin(a)*d*-1,2.24+.10*u,.2-cos(a)*d],[.02,2.23,.2],.50,.02);PRO.wi=2.2;fEv('e',10.7,()=>{FILM.fl=.8;later(.35,()=>bru('crack',.55,.8))})}],
 [12.8,(u,t)=>{const k=eIO(c1_((t-.5)/1.7));fMe(0,.2,PI,0,mixP(fD0,fD1,k));fWv(-62,34,.5);fCam([lerp(1.15,.42,k),lerp(1.35,2.12,k),lerp(-1.6,-2.45,k)+.2*u],[lerp(.14,.10,k),lerp(1.42,2.10,k),lerp(-.25,-.05,k)],.50,.02);PRO.wi=2.4;
  fEv('f',13.2,()=>{bru('sheath',1.1,.85);kiN=9});fEv('g',15.35,()=>{bru('full',1,1.15);bru('perfect',.5,1.4)});if(t>2.45&&t<3.0){const g=(t-2.45)/.55;FILM.gl=sin(g*PI)}else FILM.gl=0}],
 [16.4,(u,t)=>{fMe(0,.2,PI,0,fD1);fWv(lerp(-47,-41,u),36,lerp(.45,.86,eIO(u)));fCam([lerp(-1.7,-1.35,u),.42,lerp(5.6,4.7,u)],[lerp(.6,.4,u),lerp(6.4,10.5,eO(u)),-14],.98,.12);PRO.wi=2.6;fEv('h',16.42,()=>{SFX.roar(1);bru('boom',1.1,.7);FILM.fl=1;FILM.shk=.4;noise(50,170,4,.9,.6,'lowpass');bz_(80)})}],
 [18.7,(u,t)=>{fMe(0,.2,PI,0,fD1);fWv(lerp(-41,-37.5,u),36,lerp(.86,1.04,u));fCam([lerp(-33,-28,u),lerp(3.2,4.6,u),lerp(1,5,u)],[lerp(-3,-5,u),lerp(10.5,9.0,u),-13],.86,.10);PRO.wi=2.8;fEv('i',19.6,()=>{FILM.fl=.9;later(.2,()=>bru('crack',.8,.8))})}],
 [20.8,(u,t)=>{const r=min(1,t/1.0),j=c1_((t-1.0)/1.0);const z=t<1?lerp(1.6,-2.6,eI(r)*.6+r*.4):lerp(-2.6,-10,j);const v=t<1?-7:-9;PRO.ph=(PRO.ph||0)+PRO.dt*13;const q=t<.82?CLS.bl.run(PRO.ph,1):t<1?mixP(CLS.bl.run(PRO.ph,1),fJ0,(t-.82)/.12):mixP(fJ0,fJ1,min(1,j/.28));
  fMe(0,z,PI,t<1?0:6.6*eO(j),q,{vz:v});fWv(-37.5,36,1.05);t<1?fCam([1.9,.62,z+3.9],[-.1,1.7,z-3.5],.86,.10):fCam([lerp(2.2,3.0,j),lerp(.8,3.2,j),lerp(1.4,-3.6,j)],[0,lerp(2.6,8.4,j),z],.84,.10);FILM.lines=t<1?.5*r:.55;PRO.wi=3;
  fEv('j',20.85,()=>bru('dash',1,.9));fEv('k',21.8,()=>{bru('kiaib',1.1);SFX.jump(1,2);bru('splash',1,.8);FILM.shk=.35})}],
 [22.8,(u,t)=>{const s=c1_((t-.30)/.10);fMe(0,-10-.5*u,PI,6.6+.5*u,mixP(fJ1,fJ2,eO(s)),{vz:0});fWv(-37.5,36,1.05);fCam([lerp(4.0,3.7,u),7.4,-6.6],[.0,8.4,-11.2],P_()?.72:.70,.04);PRO.wi=2;FILM.lines=.7;
  FILM.sl=t>.32?1:0;FILM.slA=[0,8.3,-10.9,3.3];const a=c1_((t-.32)/.10),b=eI(c1_((t-.58)/.36));FILM.slB=[lerp(2.6,-1.25,a),lerp(2.7,-1.1,b),.55,1];
  fEv('l',23.10,()=>{bru('swingh',1.2,.8);bru('zip',1.2,.8)});fEv('m',23.16,()=>{SFX.imp();bru('crack',1);musOff(.10);PRO.mu='';bz_(120)});
  const f=t<.36?'':t<.44?'grayscale(1) contrast(14) invert(1)':t<.52?'grayscale(1) contrast(14)':t<.60?'grayscale(1) contrast(14) invert(1)':t<.68?'grayscale(1) contrast(14)':'';fFl(f)}],
 // le silence : plus rien ne bouge
 [23.8,(u,t)=>{fFl('');FILM.lines=0;FILM.sl=0;const fz=t<1.75;FILM.frz=fz?1:0;const o=c1_((t-1.75)/3.6),g=1-Math.pow(1-o,3);FILM.ct=[0,fz?c1_((t-.55)/.85)*1.35:1.35,fz?0:.05+13*g,o>0?.02+.30*eI(c1_((t-2.6)/3.6)):0];FILM.sky=[fz?0:eIO(c1_((t-1.75)/1.5)),0,0,0];
  fMe(0,lerp(-9.6,-1.2,eI(c1_(t/3.1))),PI,t<3.1?lerp(6.8,0,eI(c1_(t/3.1)))+2.2*sin(c1_(t/3.1)*PI):0,t<2.9?mixP(fJ2,fJ1,0):mixP(fJ2,fK0,c1_((t-2.9)/.25)));fWv(-37.5,36,1.05);FILM.rain=fz?1:max(0,1-(t-1.75)*2);FILM.spr=fz?1:max(0,1-(t-1.75));
  fCam([lerp(.7,.2,u),lerp(2.7,3.3,u),lerp(14.5,17,eIO(u))],[0,lerp(9.6,8.4,u),-20],.86,.02);PRO.wi=fz?0:1.6;
  fEv('n',24.35,()=>{tone(1800,3600,.9,.10,'sine');bru('zip',.5,1.5)});fEv('o',25.52,()=>{SFX.boom(1);bru('imp',1.1,.8);bru('boom',1.1,.65);noise(60,240,3.4,1,.6,'lowpass');FILM.shk=.9;FILM.fl=1.4;bz_(160);for(const d of[.25,.7,1.2])later(d,()=>bru('splash',1,.6))});fEv('o2',26.0,()=>{PRO.mu='theme';if(AC&&!muted)pist('theme')});if(t>1.75){FILM.dg=min(1,(t-1.75)*.5);FILM.dgl=.5}}],
 [30.2,(u,t)=>{FILM.frz=0;FILM.rain=FILM.spr=0;FILM.sky=[1,0,0,0];FILM.ct=[0,1.35,16,.36+.10*u];FILM.dg=1;FILM.dgl=0;fWv(-39,34,.92);fMe(0,-1.2,PI,0,mixP(fK0,proKn(),.5+.5*sin(t*2)));const p=P_();fCam(p?[lerp(-1.9,-1.6,u),lerp(.75,.95,u),lerp(2.3,1.9,u)]:[lerp(-2.05,-1.75,u),lerp(.62,.80,u),lerp(1.7,1.3,u)],[lerp(.3,.1,u),lerp(1.15,1.3,u),-3.2],.72,.01);PRO.wi=.8;fEv('p',30.8,()=>bru('ouch',.5,.8))}],
 // l'homme au masque sort de la lumière, en marchant sur l'eau
 [33.6,(u,t)=>{const z=lerp(-35,-25.5,u);fK(0.15,z,1.5);FILM.ct=[0,1.35,16,.46];fMe(0,-1.2,PI,0,mixP(fK0,fK1,eIO(c1_((t-1.2)/1.4))));fCam([lerp(.95,.7,u),lerp(1.75,1.85,u),lerp(2.6,2.1,u)],[.2,lerp(1.75,1.85,u),-14],P_()?.46:.44,.008);PRO.wi=.7;fEv('q',33.9,()=>{tone(98,92,2.8,.6,'sine');tone(147,139,2.8,.3,'sine')})}],
 [37.0,(u,t)=>{const z=lerp(-6.4,-4.4,u);fK(0.05,z,1.0);fMe(0,-1.2,PI,0,fK1);fCam([lerp(-1.25,-1.05,u),lerp(.10,.16,u),z+1.9],[.1,lerp(.34,.42,u),z-.2],.60,.006);PRO.wi=.6}],
 [39.2,(u,t)=>{fK(0,-2.62,0,c1_((t-6.2)/.9));fMe(0,-1.2,PI,0,fK1);const h=2.72;fCam([lerp(1.05,.75,u),lerp(1.55,1.75,u),lerp(.35,-.05,u)],[0,lerp(h-.22,h-.14,u),-2.62],P_()?.46:.47,.006);PRO.wi=.6;FILM.dg=.6;
  fEv('r',39.7,()=>fSub('xx','Tu l\'as tranchée. Et tu tiens encore à genoux.'));fEv('s',42.6,()=>fSub('hp','Ils dorment, derrière moi. Elle ne passera pas.'))}],
 [45.2,(u,t)=>{fK(0,-2.62,0,eIO(c1_((t-2.5)/1.5)));fMe(0,-1.2,PI,0,fK1);const p=P_();fCam([lerp(p?-6.4:-5.6,p?-5.8:-5.0,u),lerp(1.5,1.6,u),lerp(-1.3,-1.6,u)],[0,p?1.55:1.72,-1.95],p?.62:.60,.006);
  fEv('v',45.4,()=>fSub('xx','Elle reviendra. Elle revient toujours.'));fEv('w',47.8,()=>fSub('xx','Donne-moi ce qui te pèse.'))}],
 [50.4,(u,t)=>{const k=c1_(t/3.4);fK(0,-2.62+.10*k,0,1);fMe(0,-1.2,PI,0,mixP(fK1,fK0,eIO((t-2.0)/1.4)*.18));fCam([lerp(.72,.55,u),lerp(1.70,1.62,u),lerp(-2.25,-2.0,u)],[lerp(-.02,0,u),1.42,-1.1],.52,.004);FILM.hd=k;fEv('x',50.6,()=>{fSub();bru('charge',.8,.6)});
  fEv('y',52.6,()=>{fSub('xx','Oublie.');bru('lantern',1.2)});fEv('z',54.4,()=>{PRO.st='x';proEnd()})}]];
const fFl=f=>{if(PRO.fl!==f){PRO.fl=f;cv.style.filter=f}};
const fK=(x,z,v,h=0)=>{const k=PRO.k||(PRO.k={sp:SP0(),ph:0,f:0});k.x=x;k.z=z;k.v=v;k.h=h;k.ph+=v*PRO.dt/1.9*TAU*.62;const f=floor(k.ph/PI);if(f!==k.f&&v){k.f=f;k.rp=[...(k.rp||[]).slice(-4),{x:x+(f%2?.2:-.2),z:z+.3,t:PRO.t}];bru('peau',1.1,.6)}};
const proStep=dt=>{if(PRO.st!=='film'&&PRO.st!=='x')return;PRO.dt=dt;PRO.t+=dt;KF.t+=dt;EVC=99;SG=0;me.inv=9;me.hp=mxH();shk=0;slow=0;stop=0;pHide();if(!FILM.frz)FILM.t+=dt;FILM.fl=max(0,FILM.fl-dt*(FILM.fl>.6?5:2.2));FILM.shk=max(0,(FILM.shk||0)-dt*.8);FILM.hd=0;FILM.gl=0;FILM.sil=PRO.t<37?.55:PRO.t<39.2?.26:PRO.t<45.2?.16:.10;FILM.dgy=(FILM.dgy||0)+dt*(FILM.sky[0]>.5?.55:3);
 let i=0;while(i<SHT.length-1&&PRO.t>=SHT[i+1][0])i++;const s=SHT[i],e=i<SHT.length-1?SHT[i+1][0]:55;if(i!==PRO.i){PRO.i=i;PRO.nc=1;if(i!==6)FILM.lines=0;me.snap=0;me.rib=me.old=null;GHO.length=0;if([4,8,10].includes(i))fSub()}s[1](c1_((PRO.t-s[0])/(e-s[0])),PRO.t-s[0]);
 const w=PRO.wi||0,p=me.sp,g=.6+.8*ns_(PRO.t*1.7);p.cvx+=w*g*4.4*dt;p.ovx+=w*g*3.2*dt;p.hvx-=w*g*3.0*dt;p.cvz+=w*(ns_(PRO.t*2.3+5)-.5)*9*dt;p.hvz+=w*(ns_(PRO.t*3.1+2)-.5)*8*dt;if(!w&&FILM.frz){for(const k of['hvx','hvz','ovx','ovz','cvx','cvz'])p[k]=0}
 if(FILM.frz)me.q&&0};
const proGoal=()=>['',{x:0,z:0},'','fr'];
// fin : tout devient blanc, la vraie partie revient telle quelle
const proEnd=sk=>{const n=PRO.o.n;SFX.perfect();$('pr').innerHTML='';$('pr').className='on w'+(sk?' f':'');setTimeout(()=>{if(!PRO.on)return;fSub();fFl('');const d=JSON.parse(PRO.sv);for(const k in SV)delete SV[k];Object.assign(SV,d);SV.wd=WWD[SV.rg||0]();me.poz=null;me.h=0;PRO.k=null;PRO.mu='';PRO.st='';FILM.on=0;KF.st='';W.cave=null;kfClr();LAT.length=0;hlt=0;shk=0;document.body.classList.remove('film');SV.hs.pro=SV.hs.pro2=1;SV.tu=1;PRO.on=0;setCls(KL.k);LVu=lvl();const f=FB[evoN()];if(f!=='h1'){rgFree('h1');delete fbLd.h1}BOD.bl=f;if(MDL.rk)rgFree('rk');wLd.rk=0;
  const go=()=>{save();SV.hj=n?8.2:SV.hj;wBegin();if(n){me.poz=proKn;setSt('sit',10)}$('pr').className='on w out';setTimeout(()=>$('pr').className='',1500)};
  if(n)proCard(['…','Eh. Réveille-toi.'],go,{w:1,keep:1,d:2100});else go()},sk?500:1300)};
// --- ce que le jeu dessine en plus de la mer : lanternes, reflets, l'homme au masque
const proDraw=()=>{const D=FILM.sky[0],bl=PRO.t<23?1:.7;
 for(const p of PRL){const s=.95,sw=.05*sin(PRO.t*3+p[1]);part(trs(p[0],1.86,p[1]),LSP,0,0,0,.38,.48,.38,[1,.62,.24],.85);for(let i=-1;i<2;i++)part(trs(p[0],1.86,p[1]),TOR,0,i*.21,0,.385-.045*abs(i),.05,.385-.045*abs(i),[.42,.16,.08],0);bill(Q1,[p[0],1.95*s,p[1]],2.0+.12*sin(PRO.t*9+p[1]),2.0,0,[1,.55,.2],(.5-.25*D)*bl,0);quad(Q1,[p[0]*.8,.03,p[1]],[1.7,0,0],[0,0,1.7],[1,.6,.25],.28,0)}
 if(FILM.gl>0){const M=PRO.wm;if(M){const t=xf(M,0,0,1.1);bill(Q2,t,.95*FILM.gl,.95*FILM.gl,PRO.t*1.4,[1,1,1],FILM.gl,5);bill(Q1,t,1.5*FILM.gl,1.5*FILM.gl,0,[.5,.85,1],.8*FILM.gl,0)}}
 const k=PRO.k;if(k&&MDL.rk&&PRO.t>33.5){let q=mixP(prW,CLS.bl.run(k.ph,.45),k.v?.62:0);if(k.v){for(let i=12;i<23;i++)q[i]=lerp(q[i],prW[i],.8)}else q[6]+=.02*sin(PRO.t*1.6);if(k.h)q=mixP(q,prM,k.h);const s=1.62;k.sp.cx=.18+.08*sin(PRO.t*1.9);k.sp.hx=-.10+.05*sin(PRO.t*2.3);k.sp.cz=.05*sin(PRO.t*1.3);const b=solve(q,k.sp,CHR.rk);const wy=k.z<-3.4?-.10+.04*sin(k.ph*2):0;pdr(MDL.rk,trs(k.x,wy,k.z,0,0,0,s,s,s),{B:packB(b.M),flash:-FILM.sil,gw:[1,.10,.16,.05+.05*sin(PRO.t*3)]});
  const hd=xf(trs(k.x,wy,k.z,0,0,0,s,s,s),...xf(b.M[JI.HD],0,1.562,.150));if(k.v<=0)for(const e of[-1,1])bill(Q1,[hd[0]+e*.075,hd[1],hd[2]+.04],.085,.05,0,[1,.10,.10],.8,0);
  for(const r of k.rp||[]){const a=PRO.t-r.t;if(a<2.4&&r.z<-3)for(const m of[0,.35]){const v=a-m;if(v>0)quad(Q1,[r.x,-.04,r.z],[.3+v*1.3,0,0],[0,0,.3+v*1.3],[1.2,.95,.65],max(0,1-v/2),2,.05)}}
  if(FILM.hd>0){const g=FILM.hd,p=[me.x,1.52,me.z-.42];bill(Q1,p,1.5*g+.2*sin(PRO.t*22),1.5*g,0,[1,.35,.4],.55*g,0);bill(Q1,p,.7*g,.7*g,0,[1.3,1.1,1],.65*g,0);if(Math.random()<g)P({x:me.x+rnd(.3,-.3),y:rnd(1.6,1.2),z:me.z-.3,vx:rnd(.4,-.4),vy:rnd(1.8,.5),vz:rnd(-.3,-1.6),d:rnd(.9,.5),s0:.07,s1:.01,k:0,c:hbC})}}};
const proCam=(tgt,dt)=>{if(!FILM.E)return;FOCUS=[0,0,0,0];for(let i=0;i<3;i++){eye[i]=FILM.E[i];tgt[i]=FILM.T[i]}};
// ceux qui jouaient déjà : on leur propose une fois de voir le nouveau début
const proAsk=()=>{if(SV.hs.pro2||SV.hs.proB||window.NOSTORY||SV.tsv)return;later(1.6,()=>{if(hlt||DL||phase!=='fight'||E.some(e=>alive(e)&&wDm(e)<12))return;SV.hs.proB=1;save();vlBox('L\'histoire commence autrement','Le début du jeu est une nouvelle scène d\'une minute. Ensuite, tu reviens exactement ici.',[{ic:vIc('ep'),hot:1,n:'Voir le nouveau début',d:'Ta partie ne bouge pas',go:()=>{wShut();wSave();proGo({})}},{ic:vIc('mk'),n:'Plus tard',d:'Tu le retrouveras dans les réglages',go:()=>{wShut();me.inv=1}}])})};
