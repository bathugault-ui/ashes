// Équipement visible, raretés, rangs, bilan de partie
const RAR=['Commun','Rare','Épique','Légendaire','Maudit'],RAC=['#b9bdc9','#4aa8ff','#c46bff','#ffb52e','#ff3d7a'],RAF=[[.8,.82,.9],[.25,.62,1],[.72,.36,1],[1,.68,.15],[1,.14,.40]];
// la difficulté du dojo et les objets offerts suivent ton niveau (0 à 6)
const RKV=[1,4,8,12,16,20,25],rk=()=>{let r=0;const l=lvl();while(r<6&&l>=RKV[r+1])r++;return r};
// objets offerts par le niveau : renvoie ceux qui viennent d'arriver
const lvGr=()=>{const o=[],r=rk(),z=rzL();for(const g of GEAR)if(!SV.gr.includes(g.id)&&(typeof g.src==='number'&&g.src<=r||typeof g.src==='string'&&g.src[0]==='r'&&+g.src.slice(1)<=z)){grant(g.id);o.push(g.id)}return o};
// src : 'b' lâché par un oni, nombre = offert à un palier de niveau
const GEAR=[
 {id:'l1',s:'l',r:1,n:'Tranchant de givre',d:'+8 % de dégâts. Tu commences avec Givre.',src:'b',dm:.08,el:'gla'},
 {id:'l2',s:'l',r:1,n:'Dent de braise',d:'+8 % de dégâts. Tu commences avec Feu.',src:'b',dm:.08,el:'feu'},
 {id:'l3',s:'l',r:2,n:'Croc de foudre',d:'+14 % de dégâts. Tu commences avec Foudre.',src:'b',dm:.14,el:'fou'},
 {id:'l4',s:'l',r:2,n:'Lame du vide',d:'+18 % de dégâts. Frappe parfaite 25 % plus forte.',src:5,dm:.18},
 {id:'l5',s:'l',r:3,n:'Corne de Kurotsuno',d:'+25 % de dégâts. La frappe parfaite fait x8 au lieu de x5.',src:'b',dm:.25},
 {id:'m1',s:'m',r:0,n:'Cordon du disciple',d:'+10 de vie.',src:'b',hp:10},
 {id:'m2',s:'m',r:1,n:'Amulette du renard',d:'+15 de vie. L\'esquive parfaite est plus facile.',src:1,hp:15},
 {id:'m3',s:'m',r:1,n:'Amulette du diablotin',d:'+15 de vie. 30 % de pièces en plus.',src:'b',hp:15,co:.3},
 {id:'m4',s:'m',r:2,n:'Amulette du tengu',d:'+25 de vie. Ta parade dure plus longtemps.',src:4,hp:25},
 {id:'m5',s:'m',r:3,n:'Sceau d\'or de l\'oni',d:'+40 de vie. Tu commences avec Second souffle.',src:'b',hp:40,el:'sou'},
 {id:'a1',s:'a',r:0,n:'Poussière d\'or',d:'Le style monte 10 % plus vite.',src:'b',st:.10},
 {id:'a2',s:'a',r:1,n:'Pétales de nuit',d:'Le style monte 15 % plus vite.',src:'b',st:.15},
 {id:'a3',s:'a',r:1,n:'Feuilles d\'automne',d:'Le style monte 20 % plus vite.',src:2,st:.20},
 {id:'a4',s:'a',r:2,n:'Âmes errantes',d:'Style +25 %. L\'Éveil dure 3 s de plus.',src:3,st:.25,ev:3},
 {id:'a5',s:'a',r:3,n:'Dragon céleste',d:'Style +40 %. L\'Éveil dure 5 s de plus.',src:6,st:.40,ev:5},
 // seulement dans la Zone maudite
 {id:'l6',s:'l',r:2,n:'Lame de sang',d:'+16 % de dégâts. Chaque démon tué te rend 2 de vie.',src:'z',dm:.16},
 {id:'l7',s:'l',r:4,n:'Tranche-nuit',d:'+32 % de dégâts, mais -20 de vie. 1 coup sur 5 fend tout autour de toi.',src:'z',dm:.32,hp:-20},
 {id:'m6',s:'m',r:2,n:'Amulette du corbeau',d:'+15 de vie. Tu cours 10 % plus vite.',src:'z',hp:15,sp:.10},
 {id:'m7',s:'m',r:4,n:'Perle du vide',d:'+30 de vie. Une frappe parfaite recharge ton pouvoir.',src:'z',hp:30},
 {id:'a6',s:'a',r:2,n:'Essaim de lames',d:'Trois lames tournent autour de toi et coupent les démons.',src:'z',st:.10},
 {id:'a7',s:'a',r:4,n:'Ailes d\'ombre',d:'Style +35 %. Tes dashs vont 30 % plus loin.',src:'z',st:.35},
 {id:'a8',s:'a',r:1,n:'Souffle d\'argent',d:'Style +15 %. Pendant l\'ultime, un vent blanc t\'entoure.',src:1,st:.15},
 {id:'a9',s:'a',r:2,n:'Brasier d\'or',d:'Style +22 %. Pendant l\'ultime, tu brûles d\'une flamme dorée.',src:2,st:.22},
 {id:'a10',s:'a',r:2,n:'Cœur de glacier',d:'Style +25 %, +10 de vie. Pendant l\'ultime, des cristaux t\'entourent.',src:3,st:.25,hp:10},
 {id:'a11',s:'a',r:3,n:'Éclat de diamant',d:'Style +30 %. Pendant l\'ultime, ton énergie change de couleur.',src:4,st:.30},
 {id:'a12',s:'a',r:3,n:'Tempête violette',d:'Style +35 %, +4 % de dégâts. Pendant l\'ultime, la foudre court sur toi.',src:5,st:.35,dm:.04},
 {id:'a13',s:'a',r:4,n:'Linceul maudit',d:'Style +35 %, +15 de vie. Pendant l\'ultime, trois esprits de démon t\'entourent.',src:'r5',st:.35,hp:15},
 {id:'a14',s:'a',r:4,n:'Gardien spectral',d:'Style +50 %, +6 % de dégâts. Pendant l\'ultime, un oni géant se bat derrière toi.',src:'r9',st:.50,dm:.06},
 {id:'s1',s:'s',r:2,n:'Pas d\'ombre',d:'Chaque dash laisse une ombre qui explose.',src:'z'},
 {id:'s2',s:'s',r:2,n:'Sang maudit',d:'+35 % de dégâts quand il te reste moins de 40 % de vie.',src:'z'},
 {id:'s3',s:'s',r:4,n:'Chaînes du néant',d:'Une parade attire les démons proches et les étourdit.',src:'z'},
 {id:'s4',s:'s',r:4,n:'Double âme',d:'Ton ultime se recharge 80 % plus vite.',src:'z'}];
GEAR.push({id:'m8',s:'m',r:2,n:'Amulette du lion',d:'+22 de vie. Le style monte 10 % plus vite.',src:'c1',hp:22,st:.10},{id:'l8',s:'l',r:3,n:'Lame du gong',d:'+24 % de dégâts. Tu cours 6 % plus vite.',src:'c3',dm:.24,sp:.06},{id:'a15',s:'a',r:3,n:'Soleil levant',d:'Style +45 %, +20 de vie. Pendant l\'ultime, un soleil rouge se lève derrière toi.',src:'c5',st:.45,hp:20});
const GID={};for(const g of GEAR)GID[g.id]=g;
let PRV=null,gTab='w';
const EQ=s=>TRY&&TRY.g&&TRY.g[0]===s?TRY.g:SV.eq[s],eqs=()=>['l','m','a','s'].map(s=>GID[EQ(s)]).filter(Boolean),eq_=id=>EQ(id[0])===id,eqV=s=>PRV&&PRV[0]===s?PRV:EQ(s),UPB={dm:['l',.01],hp:['m',2],st:['a',.03]},gSum=k=>eqs().reduce((a,g)=>{const l=upL(g.id),v=g[k]||0,b=UPB[k];return a+(v>0?v*(1+.12*l):v)+(b&&b[0]===g.s?b[1]*l:0)},0);
const RDM=()=>ARE?1.12-.085*lgL():WLD?1+.2*pluie():1/((1.12+.27*rk())*zD()),HDM=()=>ARE?1:WLD?lvT():(1.12+.19*rk())*zH();
const HL=()=>max(15,35-4*rk());// vie rendue par salle
const grant=id=>{if(SV.gr.includes(id))return 0;SV.gr.push(id);const s=id[0];if(!SV.eq[s]||GID[SV.eq[s]].r<GID[id].r)SV.eq[s]=id;SV.nw[id]=1;save();return 1};
// tirage : plus ton niveau est haut, meilleur c'est ; légendaire garanti après 10 victoires sans
const rollG=big=>{const r=rk(),q=Math.random()*100,pl=big?5+2.5*r:1+r*.5,pe=big?18+4*r:7+2*r,pr=big?47:42;let t=q<pl||big&&SV.pi>=10?3:q<pl+pe?2:q<pl+pe+pr?1:0;let L=GEAR.filter(g=>g.src==='b'&&g.r===t);if(big&&!SV.win){t=max(t,1);L=GEAR.filter(g=>g.src==='b'&&g.r===t);const n=L.filter(g=>!SV.gr.includes(g.id));if(n.length)L=n}const go_=L.find(g=>g.id===SV.ob&&!SV.gr.includes(g.id)),g=go_&&Math.random()<.55?go_:L[rnd(L.length)|0];if(big)SV.pi=t===3?0:SV.pi+1;const nw=grant(g.id),c=nw?0:[40,80,160,400][t];if(c)SV.co+=c;save();const o={id:g.id,nw,c};RUN.it.push(o);return o};
const dropFx=(x,z,o)=>{const g=GID[o.id];ERG.push({x,z,t:0,c:RAF[g.r],r:g.r});SFX.perfect();flashMsg(g.n+(o.nw?'':' (double : +'+o.c+' pièces)'))};
// note de chaque salle, payée en pièces
const GRT=['D','C','B','A','S'],roomG=()=>{const par=[24,24,46,52,75][ri],s=RUN.pk*.45+max(0,1-RUN.rd/70)*35+clamp(1.6-RUN.rt/par,0,1)*20;return s>=88?4:s>=72?3:s>=54?2:s>=34?1:0};
const roomDone=()=>{wpCheck(1);const g=roomG(),v=[10,20,35,55,80][g]*(ri===4?3:1);RUN.g.push(g);SV.co+=v;RUN.co=(RUN.co||0)+v;pgUI();save();RUN.rt=RUN.rd=0;RUN.pk=SG;return[g,v]};
const fmtT=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const finish=win=>{phase='end';let rec=0;if(win&&(!SV.bt||RUN.t<SV.bt)){SV.bt=RUN.t;rec=1}save();pgUI();$('bo').className='';$('sy').className='';for(const o of RUN.it)if(o.c)o.cc=1;resD(win,rec)};
// --- dessin sur le héros
const WHM=H('#f3efe4'),RDM_=H('#c4202a'),BKM=H('#20202c'),GLD=H('#f0b73a');
// Amulettes : un petit porte-bonheur pendu à la ceinture, jamais rien sur la tête
const AMC={m1:['#c4202a','#f3efe4'],m2:['#f3efe4','#c4202a'],m3:['#c2262b','#f0b73a'],m4:['#d4221f','#f3efe4'],m5:['#f0b73a','#8a1218'],m6:['#2d2640','#e0a93a'],m7:['#f6f2ee','#b0143c'],m8:['#f0b73a','#d8281f'],m10:['#f1e8d0','#8a1a1c'],m12:['#17122a','#b9a4ff'],m13:['#b5301e','#f0dcae'],m14:['#8cdcff','#e6faff'],m15:['#f0b73a','#c4202a']};
const amu=(id,M)=>{const[c1,c2]=(AMC[id]||AMC.m1).map(H),K=H('#20202c'),eyes=(y,z,c,d=.017)=>{for(const s of[-1,1])part(M,SPH,s*d,y,z,.0075,.0075,.005,c,.6)};
 part(M,CYL,0,.075,0,.004,.09,.004,H('#c4202a'),0);part(M,SPH,0,.048,0,.012,.010,.012,H('#c4202a'));
 for(const s of[-1,0,1])part(M,CYL,s*.007,-.085,0,.0035,.062,.0035,H('#c4202a'),0,0,0,s*.14);part(M,SPH,0,-.050,0,.011,.010,.011,H('#c4202a'));
 if(id==='m2'||id==='m3'||id==='m4'||id==='m6'||id==='m8'){part(M,SPH,0,0,0,.040,.040,.022,c1);for(const s of[-1,1])if(id!=='m4')part(M,CON,s*.023,.026,0,.015,id==='m6'?.030:.046,.012,id==='m2'?c1:c2,0,0,0,-s*.25);eyes(.006,.021,id==='m2'||id==='m8'?K:[1,.8,.3]);if(id==='m4')part(M,CYL,0,-.004,.030,.007,.046,.007,c1,0,PI/2);else if(id==='m6')part(M,CON,0,-.008,.026,.012,.050,.012,c2,0,PI/2);else part(M,BOX,0,-.018,.020,.028,.006,.008,c2);return}
 if(id==='m12'||id==='m7'){part(M,SPH,0,0,0,.040,.040,.040,c1,0);if(id==='m12'){part(M,SPH,.010,.006,.012,.033,.033,.033,c2,.6);part(M,SPH,.020,.012,.022,.027,.027,.027,c1,0)}else{part(M,SPH,0,0,.024,.020,.020,.020,c2,0);part(M,SPH,0,0,.034,.010,.013,.012,K)}return}
 if(id==='m14'){part(M,CON,0,0,0,.028,.046,.028,c1,.5);part(M,CON,0,0,0,.028,.046,.028,c1.map(v=>v*.85),.5,PI);return}
 if(id==='m13'||id==='m10'){let q=mul(M,trs(-.018,.030,0,0,0,.35));for(let i=0;i<5;i++){const r=.022*(1-i*.17);part(q,CYL,0,-.009,0,r,.022,r,id==='m13'&&i>2?c2:c1,0);q=mul(q,trs(0,-.018,0,0,0,.18))}part(M,CYL,-.018,.036,0,.024,.012,.024,id==='m13'?AU:c2,2.05);return}
 if(id==='m15'){part(M,SPH,0,0,0,.040,.038,.040,c1,0);part(M,CYL,0,-.002,0,.042,.006,.042,H('#b0761c'));part(M,BOX,0,-.022,.034,.008,.022,.012,K);return}
 if(id==='m16'){part(M,SPH,0,-.006,0,.036,.036,.036,c1,.45);part(M,CON,0,.008,0,.0325,.066,.0325,c1,.45);part(M,SPH,-.012,.002,.030,.009,.013,.006,c2,.9);for(const s of[-1,1])part(M,CON,s*.030,.020,-.004,.007,.034,.007,hex('#1f6a7a'),0,0,0,-s*.7);return}
 if(id==='m17'){for(const s of[-1,1])part(M,LSP,s*.017,.014,0,.025,.026,.023,c1,0);part(M,CON,0,.004,0,.0365,.062,.021,c1,0,PI);for(const[x,y,r,h]of[[0,.004,.3,.034],[.012,-.010,-.7,.030],[-.014,-.004,.8,.026],[.004,-.030,.1,.024]])part(M,BOX,x,y,.022,.005,h,.008,c2,.95,0,0,r);return}
 if(id==='m5'){part(M,CYL,0,0,0,.042,.014,.042,c1,0,PI/2);part(M,CYL,0,0,.004,.028,.014,.028,c2,2,PI/2);part(M,SPH,0,0,.012,.011,.011,.006,[1,.3,.1],.8);return}
 part(M,CYL,0,0,0,.038,.014,.038,c1,0,PI/2);part(M,CYL,0,0,.004,.026,.014,.026,c2,0,PI/2);part(M,SPH,0,0,.012,.011,.011,.006,c1)};
const drawAmu=(id,M,s2)=>{const j=CHR[CK()].j[JI.PE];amu(id,mul(M,mul(s2.M[JI.PE],trs(j[0]-.095,j[1]+.005,j[2]+(CK()==='hb'?.185:.165),.10,-.15,.08*sin(T*3),1.1,1.1,1.1))))};
const bladeP=(WM,u)=>{if(KL.bp)return KL.bp(WM,u);if(KL.bow){const S=.80,v=lerp(-.78,.95,u);return xf(WM,0,(-.20-.02*(1-abs(u*2-1)))*S+.0,v*S)}const[a,b]=KL.rb;return xf(WM,0,0,lerp(a,b,u))};
const wpGw=()=>({l1:[.40,.80,1.1,.55],l2:[1,.38,.06,.55],l3:[1,.85,.25,.50],l4:[.62,.22,1,.65],l5:[1,.12,.05,.75],l6:[1,.05,.12,.50],l7:[.75,.05,.9,.60],l8:[1,.80,.25,.70],...GXW})[eqV('l')]||null;
const BLK={l1:[[.80,.95,1],4],l2:[[1,.45,.10],18],l3:[ELC.fou,4],l4:[[.60,.25,1],18],l5:[[1,.14,.05],18],l6:[[1,.05,.12],4],l7:[[.85,.10,.80],18],l8:[[1,.78,.25],4],l9:[[1,.42,.08],18],l10:[[1,.50,.10],18],l11:[[.35,1,.85],4],l12:[[.65,.92,1],4],l13:[[1,1,1],4]};
const drawBlade=(id,WM)=>{const L=BLK[id];if(!L)return;const n=id==='l13'?3+min(4,combo*.1|0):3;for(let i=0;i<n;i++){const u=(T*.55+i/n)%1,p=bladeP(WM,.25+.75*((i*.41+Math.floor(T*.55+i/n)*.37)%1)),k=sin(u*PI),f=L[1]===18;bill(Q1,vadd(p,[0,.05+.22*u,0]),(f?.085:.055)*k,(f?.15:.055)*k,f?0:T*2+i,L[0],1,L[1],i*2)}if(id==='l3'&&sin(T*9)>.55)jag(bladeP(WM,.35),bladeP(WM,.95),4,.016,ELC.fou)};
// aura : quelques éclats discrets ; le grand spectacle sort seulement pendant l'ultime
let auT=-9,auW=0,auL=0,auAll=0;const AUP={a2:[6,8],a3:[6,3],a16:[6,8],a17:[6,8],a5:[18],a7:[18],a9:[18],a13:[18],a14:[18],a15:[18],a19:[18],a20:[18]};
const auLite=(id,o)=>{const h=AUH[id],x=o.x,z=o.z,[k,e]=AUP[id]||[4],n=o===me?5:3;for(let i=0;i<n;i++){const u=(i*.37+T*.30)%1,a=T*.7+i*2.4,s=sin(u*PI),c=id==='a11'?HUE(T*.2+i/5):id==='a3'?LEAF[i%4]:h?h[0]:[1,.8,.3];bill(Q1,[x+sin(a)*.62,.12+1.5*u,z+cos(a)*.62],(k===18?.075:k===6?.07*(.4+.6*abs(cos(T*3+i))):.05)*s,(k===18?.14:k===6?.085:.05)*s,k===18?0:a*2,c,1,k,k===6?e:i*2)}
 if(o!==me)return;
 if(id==='a6')auSw(x,z,.85);if(id==='a20'){const u=(T%gxBeat)/gxBeat;quad(Q1,[x,.055,z],[2.4-1.2*u,0,0],[0,0,2.4-1.2*u],[1,.62,.2],.15+.6*u,2,.035)}};
const auSw=(x,z,k)=>{for(let i=0;i<3;i++){const a=T*3.1+i*2.094,m=trs(x+sin(a)*1.45,1.0+.10*sin(T*2+i),z+cos(a)*1.45,0,a+PI/2,0,k,k,k);part(m,BOX,0,0,.22,.075,.03,.62,[.92,.95,1.0],.35);part(m,CON,0,0,.53,.030,.16,.05,H('#dfe6f6'),2,PI/2);part(m,BOX,0,0,-.10,.20,.05,.05,AU,2.05);part(m,CYL,0,0,-.22,.03,.20,.03,H('#7a1230'),0,PI/2)}};
const drawAura=(id,o_=me,M_,s_)=>{const x=o_.x,z=o_.z;if(o_===me){if(me.st==='ult'||OBJ&&OBJ.id===id)auT=T+1;const d=clamp(T-auL,0,.05);auL=T;auW=clamp(auW+(T<auT&&T>auT-9?d*6:-d*4),0,1);if(auAll)auW=1}if(o_!==me||auW<.4)return void auLite(id,o_);if(M_&&s_)auHull(id,o_,M_,s_);if(AUX[id]){AUX[id](x,z,o_,M_,s_);return}
 if(id==='a1')for(let i=0;i<14;i++){const a=T*.8+i*2.4,u=(i*.37+T*.22)%1;bill(Q1,[x+sin(a)*(.55+.3*sin(i)),.15+1.9*u,z+cos(a)*(.55+.3*sin(i))],.055,.055,a*2,[1,.78,.25],sin(u*PI),4)}
 if(id==='a2'||id==='a3')for(let i=0;i<9;i++){const a=T*1.7+i*.698,u=(i*.37+T*.14)%1,s=id==='a2'?.085:.12;bill(Q1,[x+sin(a)*(.75+.18*sin(i*2.1)),.2+1.7*u,z+cos(a)*(.75+.18*sin(i*2.1))],s*(.35+.65*abs(cos(T*3+i))),s,a*1.6,id==='a2'?[[.55,.30,1],[.35,.45,1],[.85,.45,1]][i%3]:LEAF[i%4],1,6,id==='a2'?8:3)}
 if(id==='a4')for(let i=0;i<4;i++){const a=T*1.5+i*PI/2,y=1.15+.35*sin(T*2+i*1.9),p=[x+sin(a)*.95,y,z+cos(a)*.95];bill(Q1,vadd(p,[0,.10,0]),.15,.24,0,[.16,.45,1],1,18,i*2.2);bill(Q1,p,.34,.34,0,[.15,.45,1],.45,0);for(let k=1;k<4;k++){const b=a-k*.17;bill(Q1,[x+sin(b)*.95,y-.02*k,z+cos(b)*.95],.15-.03*k,.15-.03*k,0,[.3,.65,1],.8-.2*k,0)}}
 if(id==='a6')for(let i=0;i<3;i++){const a=T*3.1+i*2.094,p=[x+sin(a)*1.45,1.05+.12*sin(T*2+i),z+cos(a)*1.45],m=trs(p[0],p[1],p[2],0,a+PI/2,0,1.35,1.35,1.35);part(m,BOX,0,0,.22,.075,.03,.62,[.92,.95,1.0],.35);part(m,CON,0,0,.53,.030,.16,.05,H('#dfe6f6'),2,PI/2);part(m,BOX,0,0,-.10,.20,.05,.05,AU,2.05);part(m,CYL,0,0,-.22,.03,.20,.03,H('#7a1230'),0,PI/2);for(let k=1;k<5;k++){const b=a-k*.13;quad(Q1,[x+sin(b)*1.45,p[1],z+cos(b)*1.45],[cos(b)*.14,0,-sin(b)*.14],[sin(b)*.05,.03,cos(b)*.05],[1,.25,.5],.8-.17*k,4)}}
 if(id==='a7'&&M_){const j=CHR[CK()].j[JI.CH],B0=mul(M_,mul(s_.M[JI.CH],trs(j[0],j[1]+.10,j[2]-.12))),fl=sin(T*2.6)*.16+(o_.st==='dash'||o_.st==='rdash'?-.5:0),K1_=H('#1d1530'),K2_=H('#3a2358'),K3_=H('#c21d5e');for(const s of[-1,1]){let q=mul(B0,trs(s*.05,.02,0,.25,s*(.55+fl),0));for(let i=0;i<9;i++){const a=.20+i*.215,l=.86-.055*i,v=mul(q,trs(s*.03*i,.02*i-.004*i*i,-.012*i,0,0,-s*(a+.05*sin(T*2.6+i*.5))));part(v,CON,0,.05,0,.075,l,.020,i%3===2?K2_:K1_,0);if(i%2===0)part(v,CON,0,.10,-.012,.040,l*.80,.016,K3_,0)}part(q,SPH,s*.06,.04,0,.10,.09,.07,K2_)}if(Math.random()<.12&&o_===me)P({x:x+rnd(.8,-.8),y:rnd(1.9,1.1),z:z+rnd(.5,-.5),vy:-.5,vx:rnd(.4,-.4),d:1.3,s0:.11,s1:.09,k:6,e:8,c:[.35,.12,.5],vr:rnd(4,-4),flip:5,hold:1})}
 if(id==='a5'){const N=46,at=i=>{const a=T*2.0-i*.082,h=1.15+.62*sin(T*1.1-i*.070);return[x+sin(a)*(.98+.08*sin(T*3-i*.27)),h,z+cos(a)*(.98+.08*sin(T*3-i*.27))]},C1=H('#ffc53a'),C2=H('#fff0b0'),C3=H('#e2482a');let p=at(0);const h1=at(-1),d=norm(vsub(h1,p)),yw=atan2(d[0],d[2]),HM=trs(p[0],p[1],p[2],-asin_(d[1])*.8,yw,0,1.12,1.12,1.12);
  for(let i=1;i<N;i++){const q=at(i),v=vsub(p,q),r=.098*(i<6?.78+.045*i:1-((i-6)/(N-4))**1.3),y2=atan2(v[0],v[2]);part(trs(q[0],q[1],q[2],0,y2,0),SPH,0,0,0,r,r,r*1.25,i%4<2?C1:H('#ff9a2a'),0);if(i%2===0)part(trs(q[0],q[1]+r*.95,q[2],-.5,y2,0),CON,0,.01,0,r*.34,r*1.25,r*.34,C3);p=q}
  part(HM,SPH,0,.02,.02,.105,.095,.13,C1,0);part(HM,BOX,0,-.005,.17,.115,.065,.15,C1,0);part(HM,BOX,0,-.055,.14,.095,.025,.15,C2);for(const s of[-1,1]){part(HM,SPH,s*.075,.065,.085,.026,.022,.026,[1,.2,.1],.9);part(HM,CON,s*.06,.15,-.05,.020,.19,.020,C2,2,-.8,0,-s*.3);part(HM,SPH,s*.035,.025,.245,.020,.016,.018,C3);part(HM,CON,s*.11,.0,-.06,.05,.16,.02,C3,0,-1.2,0,-s*1.0);const w=sin(T*5+s)*.2;part(HM,CYL,s*.10,-.01,.27,.006,.22,.006,C2,0,1.1+w,0,s*1.1)}
  bill(Q1,at(0),.7,.7,0,[1,.7,.2],.35,0);for(let i=0;i<5;i++)bill(Q1,at(i*9+2),.34,.34,0,[1,.65,.15],.28,0);quad(Q1,[x,.05,z],[1.25,0,0],[0,0,1.25],[1,.7,.2],.30,0)}};
const drawGear=(M,s2,WM,WM2)=>{const l=eqV('l'),m=eqV('m'),a=eqV('a'),s=eqV('s');if(l&&WM)drawBlade(l,WM);if(l&&WM2)drawBlade(l,WM2);if(m&&!FRM)drawAmu(m,M,s2);if(a)drawAura(a,me,M,s2);if(s)drawSeal(s)};
// sceau : cercle gravé qui tourne sous les pieds
const SLC={s1:[.55,.25,1],s2:[1,.10,.18],s3:[.30,.85,.75],s4:[1,.75,.25],s5:[.35,.95,.85],s6:[.55,1,.85],s7:[1,.76,.25]};
const drawSeal=id=>{const c=SLC[id]||SLC.s1,x=me.x,z=me.z;quad(Q1,[x,.045,z],[1.05,0,0],[0,0,1.05],c,.55,2,.025);for(let i=0;i<3;i++){const a=T*.8+i*2.094;quad(Q1,[x+sin(a)*1.05,.05,z+cos(a)*1.05],[.07,0,0],[0,0,.07],c,1,4)}if(id==='s6'&&(GX.st>=.55||PRV==='s6'))quad(Q1,[x,.05,z],[1.25,0,0],[0,0,1.25],c,1,2,.07)};
const drawErg=dt=>{for(const g of ERG){g.t+=dt;const k=min(1,g.t*4)*min(1,(3.2-g.t)*2);if(k<=0)continue;quad(Q1,[g.x,3.3,g.z],cam.x.map(v=>v*(.45+.13*g.r)*k),[0,3.3,0],g.c,1,19);quad(Q1,[g.x,.06,g.z],[1.5*k,0,0],[0,0,1.5*k],g.c,1,2,.08);bill(Q1,[g.x,1.1+.12*sin(T*3),g.z],.55*k,.55*k,T*2,g.c,1,6,5);bill(Q1,[g.x,1.1,g.z],1.5*k,1.5*k,0,g.c,.6,0)}ERG=ERG.filter(g=>g.t<3.2)};
