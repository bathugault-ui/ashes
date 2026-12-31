// Apprendre : premiers pas guidés, conseils au bon moment, aide-mémoire
let TU=null;
const TUS=()=>[
 {b:0,t:'Glisse ton pouce à gauche pour courir',i(){TU.v=0},s(dt){TU.v+=hypot(me.vx,me.vz)*dt;return TU.v/9}},
 {b:'ba',t:KL.bow?'Maintiens Tirer pour tirer en courant. Glisse le doigt dessus pour viser.':'Appuie sur Trancher. Détruis deux mannequins.',i(){training();TU.v=DUM.filter(d=>d.dead).length},s(){return(DUM.filter(d=>d.dead).length-TU.v)/2}},
 {b:'bd',t:'Le rouge au sol annonce un coup. Appuie sur Dash pour le traverser.',i(){DUM.length=0;TU.v=0;TU.l=0;TU.imp()},s(){const d=me.st==='dash';if(d&&!TU.l)TU.v++;TU.l=d;TU.keep();return TU.v/3}},
 {b:'bp',t:'Appuie sur Parer juste avant le coup. Le temps s\'arrête pour t\'aider.',i(){TU.v=parN;TU.f=0;TU.imp()},s(){TU.keep();for(const e of E)if(e.st==='free')e.gl=0;const e=E.find(e=>e.k==='imp'&&!e.gl&&e.st==='atk'&&!e.done&&e.t<.24&&hypot(e.x-me.x,e.z-me.z)<2.9);if(e&&(me.st==='free'||me.st==='atk')){e.gl=1;hlt=1;setSt('free',30)}return(parN-TU.v)/2}},
 {b:'bs',t:()=>'Ton pouvoir : '+KL.lb[1]+'. '+({ch:'Il attrape un démon et le ramène à toi.',ar:'Tu recules en tirant plusieurs flèches.',bl:'Tu traverses les démons en les coupant.'})[KL.k],i(){me.pcd=0;TU.v=0;TU.l=0;TU.imp(3)},s(){const d=me.st==='pow';if(d&&!TU.l)TU.v++;TU.l=d;TU.keep(2);return TU.v/2}},
 {b:'bu',t:()=>'Ton ultime : '+KL.lb[2]+'. Il se charge quand tu frappes.',i(){me.ult=100;TU.v=0;TU.imp(5)},s(){if(me.st==='ult')TU.v=1;if(!TU.v)me.ult=100;TU.keep(3);if(TU.v)TU.z=(TU.z||0)+1/60;return TU.z?min(1,TU.z/1.6):0}}].filter(s=>!s.b||btOk(s.b));
const TUB=['ba','bd','bp','bs','bu'];
// --- les boutons arrivent un par un : chacun à son niveau, avec une carte qui l'explique
const BTN={bp:{l:2,n:'Parer',i:'parer',d:'Appuie juste avant que le coup te touche : tu le bloques, et ton prochain coup fait cinq fois plus mal.'},bs:{l:3,n:'Traversée',i:'perce',d:'Tu files droit devant en coupant tout sur ton passage. Le bouton se recharge en quelques secondes.'},bu:{l:5,n:'Ultime',i:'ult',d:'Il se charge quand tu frappes. Quand le bouton brille, appuie.'}};
const btHas=()=>SV.bk?'bp bs bu':SV.hs.bt||'',btOk=b=>!BTN[b]||btHas().includes(b)||!!window.NOSTORY;
let btU='';const btSync=()=>{if(TU)return;const u=['bp','bs','bu'].map(b=>btOk(b)?1:0).join('');if(u===btU&&!$('bp').classList.contains('hid')===!!+u[0])return;btU=u;['bp','bs','bu'].forEach((b,i)=>$(b).classList.toggle('hid',!+u[i]))};
const btNew=()=>{if(SV.bk||!WLD)return 0;const b=Object.keys(BTN).find(b=>lvl()>=BTN[b].l&&!btOk(b));if(!b)return 0;const q=BTN[b];SV.hs.bt=(SV.hs.bt||'')+' '+b;save();btSync();if(b==='bu')me.ult=100;if(b==='bs')me.pcd=0;tqCard('Nouveau : '+q.n,`<div class="tr_"><i class="tg">${sv(q.i)}</i><div><b>${q.n}</b><p>${q.d}</p></div></div>`,()=>{const e=$(b);e.classList.add('hl');setTimeout(()=>e.classList.remove('hl'),6000)});return 1};
const tuUI=()=>{const S=TU.S[TU.n],t=typeof S.t==='function'?S.t():S.t;$('tu').innerHTML=`<small>Premiers pas ${TU.n+1} sur ${TU.S.length}</small><b>${esc(t)}</b><div class="br" style="--b:var(--ver)"><u style="transform:scaleX(0)"></u></div>`;$('tu').animate([{transform:'translateY(-14px)',opacity:0},{transform:'none',opacity:1}],160);const k=TUB.indexOf(S.b);TUB.forEach((b,i)=>{$(b).classList.toggle('hid',i>TU.m);$(b).classList.toggle('hl',b===S.b)});TU.m=max(TU.m,k);TUB.forEach((b,i)=>$(b).classList.toggle('hid',i>TU.m))};
const tuGo=()=>{TRY=null;begin(1);DUM.length=0;$('tip').className='';$('wv').textContent='';show('tu',1);show('tx',1);TU={n:0,m:-1,w:0,S:TUS(),
 imp(n=1){for(let i=0;i<n;i++){const a=rnd(TAU);mkE('imp',clamp(me.x+sin(a)*4.5,BN.x0+1,BN.x1-1),clamp(me.z+cos(a)*3.4,BN.z0+.6,BN.z1-.6),i*.1)}},
 keep(n=1){me.hp=mxH();hpUI();if(E.filter(alive).length<n)TU.imp();E=E.filter(e=>alive(e)||e.t<3)}};TU.S[0].i();tuUI()};
const tuStep=dt=>{if(!TU)return;if(TU.w>0){if((TU.w-=dt)<=0){if(++TU.n>=TU.S.length){tuFin();return}E=[];TLG=[];TU.S[TU.n].i();tuUI()}return}const v=clamp(TU.S[TU.n].s(dt),0,1);$('tu').querySelector('u').style.transform='scaleX('+v+')';if(v>=1){TU.w=.8;SFX.perfect();bz_(15);flashMsg('Bien joué !')}};
const tuOff=()=>{TU=null;hlt=0;show('tu',0);show('tx',0);for(const b of TUB)$(b).classList.remove('hid','hl');btU=''};
const tuFin=()=>{const f=!SV.tu;SV.tu=1;if(f)SV.co+=60;save();pgUI();tuOff();E=[];TLG=[];banner('Tu es prêt',f?'+60 pièces':'');SFX.super();phase='x';setTimeout(()=>f?wBegin():toMenu(),1700)};
// un conseil, une seule fois, quand la situation arrive
// un titre passe devant le conseil : s'il n'a pas été lu, il reviendra
let hiL='';const hintX=()=>{const e=$('tip');if(!hiL||e.className!=='on')return;if(hiT-performance.now()>3800){delete SV.hi[hiL]}e.className='';hiT=performance.now()+3500;hiL=''};
let hiT=0;const hint=(id,t)=>{if(SV.hi[id]||TU||TRY||performance.now()-bzT<2100||hiT>performance.now())return;SV.hi[id]=1;hiL=id;save();hiT=performance.now()+6500;const e=$('tip');e.textContent=t;e.className='on';setTimeout(()=>{if(e.textContent===t)e.className=''},5200)};
let hiN=0;const hints=dt=>{if((hiN-=dt)>0||hlt)return;hiN=.4;if(phase!=='fight')return;tqNew();if(tqO)return;
 if(me.ult>=100&&btOk('bu'))hint('ul','Ultime prêt : appuie sur le bouton qui brille');
 if(me.hp<mxH()*.35)hint('vi',ARE?'Vie basse : attrape la pêche de soin, ou élimine un rival pour te soigner':ZON?'Vie basse : bois une potion ou fuis vers un autel bleu':WLD?'Vie basse : bois une potion, le bouton avec la fiole':'Vie basse : garde tes distances, chaque vague finie te soigne');
 if(btOk('bp')&&E.some(e=>e.k==='mage'&&e.st==='wind'))hint('ma','Le sorcier lance une boule : appuie sur Parer pour la lui renvoyer');
 if(E.some(e=>e.T_.big&&alive(e)&&e.st==='stun'))hint('st','Il est déséquilibré : tes coups font bien plus mal, fonce !');
 if(SG>=42&&EV<=0)hint('sy','La lettre, c\'est ton style. Varie tes coups sans être touché'+(evL()?' : au bout de S, tu t\'éveilles.':' : une bonne note rapporte plus.'));
 if(EV>0)hint('ev','Éveil : pendant quelques secondes, tu frappes plus vite et plus fort');
 if(ZON){if(Z.ti>=2)hint('mz','La malédiction monte avec le temps : meilleur butin, démons plus forts');if(Z.bag.length)hint('bg','Ce butin n\'est pas encore à toi. Allume un autel bleu et tiens le cercle pour le garder.');if(E.some(e=>e.T_.riv&&alive(e)))hint('ri','Un chasseur rival ! Bats-le pour prendre son butin.')}
 if(WLD)hintW()};
// conseils du monde : une phrase, une seule fois, au moment où elle sert
const hintW=()=>{const d=SV.wd,near=(o,r)=>o&&hypot(o.x-me.x,o.z-me.z)<r,calme=!E.some(e=>alive(e)&&hypot(e.x-me.x,e.z-me.z)<11);if(!calme||W.cave)return;
 if(WSH.some((s,i)=>near(s,7)&&!d.s.includes(i)))hint('w_s','Tiens-toi devant le sanctuaire : il te soigne et te sert de point de voyage');
 if(WCH.some(c=>near(c,5)&&!d.c.includes(c.i)))hint('w_c','Reste un instant devant un coffre pour l\'ouvrir');
 if(wF(W.eau,me.x,me.z)>-4)hint(RGi===2?'w_m':'w_e',RGi===2?'Ici, l\'eau brûle si tu t\'arrêtes dessus : surfe vite':'Cours sur l\'eau : tu surfes, presque deux fois plus vite');
 if(d.t>25)hint('w_k','Touche la carte ronde pour choisir où aller');
 if(trBuy('bl'))hint('w_a','Tu as un point à dépenser : ouvre la carte, puis Arbre');
 if(VL.some((v,i)=>vOk(i)&&near(v,16)&&vB('f',i)!==1))hint('w_f','Avec tes pièces, tu peux rebâtir la forge et le marché du village');
 if(CIEL.n>.6)hint('w_n','La nuit, les démons sont plus forts mais lâchent un meilleur butin');
 if(VIE.P.some(p=>p.e.length&&near(p,20)))hint('w_p','Une patrouille : frappe avant qu\'elle te voie pour l\'étourdir');
 if(VIE.V.some(v=>v.b&&near(v,8)))hint('w_v','Un voyageur avec un «\u00a0!\u00a0» a besoin de toi : approche');
 if(VIE.A.some(a=>a.k==='ce'&&near(a,11)))hint('w_d','Reste immobile près des cerfs');
 if(RGi===2&&(d.ln||[]).length<1&&d.t>12)hint('w_l','La brume te ramène en arrière : rallume d\'abord la lanterne la plus proche')};
// aide-mémoire : une phrase par sujet
const AID=[['Combattre',[['Rouge au sol','Un coup arrive : sors de là, ou dashe à travers.'],['Parade parfaite','Pare ou dashe au dernier moment, puis frappe quand le cercle devient doré.'],['Le Ressac','Tes coups touchés laissent de l\'eau. Garde le doigt sur Parer : elle revient et ramène les démons.'],['Techniques','Glisse vite le doigt sur Trancher. La liste est dans Arbre, onglet Techniques.'],['Gros démon sonné','Une flèche au-dessus de lui : appuie sur Trancher pour l\'achever.'],['Style','Varie tes coups : la lettre monte de D à S. Plus tard, elle déclenche l\'Éveil.']]],
['Explorer',[['La carte','Touche la carte ronde, puis un lieu, puis «\u00a0Suivre\u00a0».'],['Ouvrir, parler, réveiller','Reste un instant devant.'],['Si tu tombes','Tu repars du dernier sanctuaire, sans rien perdre.'],['Le surf','Cours sur l\'eau. Le dash y fait une figure.'],['Shio','Ton loup. Trancher frappe depuis son dos, Dash le fait bondir, Parer ou un pouvoir te fait descendre.'],['La nuit','Démons plus forts, meilleur butin.'],['Secrets','Murs fendus à frapper, petites lanternes à allumer, terre à creuser. Le renard blanc en connaît un.']]],
['Devenir plus fort',[['Arbre','Des points à chaque niveau. Tu peux tout reprendre quand tu veux.'],['Équipement','Les pièces l\'améliorent. À la forge d\'un village, c\'est moins cher.'],['Villages','Rebâtis la forge et le marché avec tes pièces, et défends-les la nuit.'],['Lanternes noires','Dans une région libérée, brise-en une pour affronter un géant.'],['Armes','Trois sabres à gagner, et à essayer tout de suite dans Équipement.']]],
['Les défis',[['Le dojo','Cinq salles, puis un oni géant. Si tu tombes, tu repars de la première.'],['Le portail maudit','Dans les bois de la vallée. Pille, puis sors vivant : si tu tombes, le butin est perdu.'],['L\'arène','À côté du dojo. Six combattants, trois minutes, et des ligues à monter.']]]];
const aidUI=()=>{$('sa').querySelector('h2').textContent='Comment jouer';$('a_g').innerHTML=AID.map(a=>`<h4>${a[0]}</h4><dl>${a[1].map(q=>`<dt>${q[0]}</dt><dd>${q[1]}</dd>`).join('')}</dl>`).join('')+'<button class="cta" id="a_t">Refaire les premiers pas</button>';$('a_t').onclick=()=>{show('sa',0);tuGo()}};
