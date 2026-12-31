// Formes éveillées : pendant l'Éveil, le héros prend son vrai corps
const EF={ch:'ea',ar:'eb',bl:'hv'},FMN={ch:'Chaînes brisées',ar:'Lune rose',bl:'Oni-Samouraï des Tempêtes'},BOD={bl:'hb'};
let FRM=null,fmP=0,fmT=9,fmK=null,fmQ=null,fmW=0; // FRM : corps affiché, fmP : aperçu dans les menus, fmT : temps depuis la transformation
const CK=()=>FRM||BOD[KL.k]||KL.k;
const fmAsk=k=>{fmQ=k;fmW=.7};
const fmLoad=async k=>{const f=EF[k];fmQ=null;if(MDL[f]||fmK)return;fmK=f;try{MDL[f]=await loadMdl(f)}catch{}fmK=null};
const fmGo=()=>{fmT=0};
const fmOn=()=>MDL[EF[KL.k]]&&(EV>0||fmP&&phase==='menu'&&!(gOpen()&&gTab==='m'));
const fmNow=dt=>{if(fmQ&&!fmK&&(fmW-=dt)<0)fmLoad(fmQ);const o=fmT;fmT+=dt;const on=fmOn();if(on&&fmT<.16)return null;if(on&&o<.16&&phase!=='x'){fmBurst()}if(!on&&FRM&&phase!=='x'){fmT=.16;star(me.x,1.4,me.z,1.8,G1,.22)}return on?EF[KL.k]:null};
// éclair blanc : monte avant l'échange, retombe après
const fmFl=()=>fmT<.16?.2+.8*fmT/.16:fmT<.42?1-(fmT-.16)/.26:0;
const fmBurst=()=>{star(me.x,1.4,me.z,3.0,[1,1,1],.20);star(me.x,1.4,me.z,2.2,G1,.34);ring(me.x,.06,me.z,3.2,G1,.45,.16);for(let i=0;i<26;i++){const a=rnd(TAU),v=rnd(7,3);P({x:me.x+sin(a)*.4,y:rnd(2,.3),z:me.z+cos(a)*.4,vx:sin(a)*v,vz:cos(a)*v,vy:rnd(4,0),dr:3,d:rnd(.7,.3),s0:.16,s1:.02,k:4,vel:1,c:i%3?G1:[1,1,1]})}};
// bouton d'aperçu à l'accueil
const fmUI=()=>{const b=$('h_f');b.setAttribute('aria-pressed',!!fmP);const l=evL();if(!l)fmP=0;b.hidden=!l;b.lastChild.textContent=!l?'Éveil endormi':fmP?'Forme normale':'Voir l\'Éveil';if(fmP)$('h_d').textContent=FMN[KL.k]+'. '+['','Remplis ta jauge de style en combat pour t\'éveiller.','Tes dashs lancent la foudre sur les démons proches.','Tes dashs lancent la foudre, et une vague géante éclate à la fin.'][l]};
$('h_f').onclick=()=>{if(!evL()){SFX.zip(.2);$('h_d').textContent='Une autre force dort en toi. Bats Gashadokuro pour la réveiller.';return}fmP=fmP?0:1;if(fmP){if(!MDL[EF[KL.k]])fmLoad(KL.k);fmT=0;SFX.super();SFX.kiai(.6,KL.k==='ar')}else SFX.zip(.5);homeUI()};
