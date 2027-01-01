// La vue de derrière : caméra d'épaule dans le monde ouvert, ciel et horizon, décor visible de tous les côtés.
// Rien ici ne tourne quand la vue du haut est choisie.
const DV=(()=>{
const D={d:0,y:PI,yv:0,p:0,k:0,b:0,mn:0,ct:0,f:.74,R:62,pv:null,rc:9,w:0,foc:[0,0,0],pe:[0,0,0,0],n:0,tr:0,av:16,an:0,lv:0,ol:.58,dc:0};
const CS=16,CH_=new Map;let ok=0,PN,PX,PG,PH,PC,SM2=null,sh2t,sh2f,sA=[999,999],sT=0,sD=1,sS='',vb1=null,vb2=null,sv=0,nzT,bkT,bkF,SU=null;
const co=()=>[-RO[RGi][0],-RO[RGi][1]];
// --- formes légères pour ce qui est loin
const lo=()=>{const sph=(a,b)=>{const p=[];for(let i=0;i<=a;i++){const g=PI*i/a-PI/2;p.push([cos(g),sin(g),cos(g),sin(g)])}return lathe(p,b)},CY=n=>lathe([[1,-.5,1,0],[1,.5,1,0],[.98,.5,0,1],[0,.5,0,1]],n),TO=(A,B)=>{const v=[],ix=[];for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){const a=i/A*2*PI,b=j/B*2*PI,c=1+.22*cos(b);v.push(c*sin(a),.22*sin(b),c*cos(a),cos(b)*sin(a),sin(b),cos(b)*cos(a));if(i&&j){const d=i*(B+1)+j;ix.push(d-B-2,d-1,d-B-1,d-B-1,d-1,d)}}return[v,ix]},L={1:CY(9),4:TO(12,5),0:sph(5,8),2:lathe([[1,0,.8,.1],[.62,.45,.9,.42],[.2,.9,.9,.42],[0,1,0,1]],7),8:sph(4,7)};
 {const v=[],ix=[];for(let f=0;f<6;f++){const s=f&1?1:-1,a=f>>1,b=v.length/6,n=[0,0,0];n[a]=s;for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=[0,0,0];p[a]=s*.5;p[(a+1)%3]=i*.5;p[(a+2)%3]=j*.5;v.push(...p,...n)}s>0?ix.push(b,b+1,b+2,b+2,b+1,b+3):ix.push(b,b+2,b+1,b+2,b+3,b+1)}L[3]=[v,ix]}
 // feuillage : moins de feuilles, plus grandes, autour du même noyau
 {const v=[],ix=[],n=30;let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=sqrt(1-y*y),a=i*2.39996,d=[r*cos(a),y,r*sin(a)],e=R()*6.28,u=norm([-d[2],.001,d[0]]),w=cross(d,u),t=norm([0,1,2].map(k=>u[k]*cos(e)*.8+w[k]*(sin(e)*.8-.3))),x=norm(cross(d,t)),h=.62+R()*.16,j=norm(d.map(q=>q+(R()-.5)*.5)),q0=d.map((q,k)=>q*.78-t[k]*h*.36),q1=d.map((q,k)=>q*1.10+t[k]*h*.66),o=v.length/6,m=q0.map((q,k)=>q*.52+q1[k]*.48);for(const[p,g]of[[q0,0],[m,1],[q1,0],[m,-1]])v.push(...p.map((q,k)=>q+x[k]*g*.30),...j);ix.push(o,o+1,o+2,o,o+2,o+3,o,o+2,o+1,o,o+3,o+2)}
  const p=[];for(let i=0;i<=4;i++){const a=PI*i/4-PI/2;p.push([cos(a)*.90,sin(a)*.90,cos(a),sin(a)])}const[c,ci]=lathe(p,8),o=v.length/6;v.push(...c);ix.push(...ci.map(q=>q+o));L[12]=[v,ix]}
 // herbe : cinq lames plus larges
 {const v=[],ix=[];let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5;i++){const a=i*2.4+R(),r=.12+R()*.34,x=cos(a)*r,z=sin(a)*r,h=.70+R()*.34,b=R()*6.28,l=.12+R()*.18,w=.085,dx=cos(b),dz=sin(b),o=v.length/6,n=[dx*.15,1,dz*.15];v.push(x-dz*w,0,z+dx*w,...n,x+dz*w,0,z-dx*w,...n,x+dx*l,h,z+dz*l,...n);ix.push(o,o+1,o+2,o,o+2,o+1)}L[14]=[v,ix]}
 const F={...L,0:sph(3,6),1:CY(5),2:lathe([[1,0,.8,.1],[0,1,0,1]],5),4:TO(8,3),7:CY(5),8:sph(3,5),12:(()=>{const v=[],ix=[];let q=3;const[c,ci]=sph(4,6),r=[];for(let j=0;j<c.length/6;j++){const y=c[j*6+1],e=j%7===6?r[j-6]:abs(y)>.99?1:.92+((q=(q*16807)%2147483647)/2147483647)*.22;r.push(e);for(let m=0;m<3;m++)v.push(c[j*6+m]*e);v.push(c[j*6+3],c[j*6+4],c[j*6+5])}ix.push(...ci);return[v,ix]})()};
 const up=L=>G.map((g,i)=>{if(!L[i])return null;const[v,ix]=L[i],a=gl.createBuffer(),b=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,a);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{vb:a,ib:b,n:ix.length}});return[up(L),up(F)]};
// --- programmes : ceux du jeu, avec un décalage par région, une ombre lointaine et une brume légère à l'horizon
const mkNz=()=>{const N=256,a=new Uint8Array(N*N),b=new Uint8Array(N*N*4);let q=77;for(let i=0;i<a.length;i++){q=(q*16807)%2147483647;a[i]=q>>>9&255}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4,X=x+1&255,Y=(y+1&255)*N;b[o]=a[y*N+x];b[o+1]=a[y*N+X];b[o+2]=a[Y+x];b[o+3]=a[Y+X]}nzT=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,nzT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.activeTexture(gl.TEXTURE0)};
const NS0='float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',NS1='uniform highp sampler2D nz;float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec4 k=texelFetch(nz,ivec2(i)&255,0);vec2 m=mix(k.xz,k.yw,f.x);return mix(m.x,m.y,f.y);}';
const init=()=>{if(ok)return;ok=1;const nn=(s,a,b)=>{if(!s.includes(a))throw Error('DV '+a.slice(0,30));return s.replace(a,b)},AD=['p','n','a','b','c','d0'];
 const vs=(cut,s=VS)=>{s=nn(s,'in vec4 a,b,c,d;','in vec4 a,b,c,d0;uniform vec2 co;uniform vec2 gd;uniform float gw_,ck;uniform vec4 pe;');s=nn(s,'void main(){mat3 m=','void main(){vec4 d=vec4(d0.x+co.x,d0.y,d0.z+co.y,d0.w);mat3 m=');s=nn(s,'if(pv==13.){','if(gw_<1.)w.y*=gw_;if(pv==14.){float k=1.-smoothstep(gd.x,gd.y,distance(eye.xz,d.xz));w=d.xyz+(w-d.xyz)*k;}\nif(pv==13.){');
  if(cut){s=nn(s,'void main(){','uniform vec4 pl;\n'+FS.split('\n').find(l=>l.startsWith('float ctk('))+'\nvoid main(){');s=nn(s,'sp=SM*vec4(w+N*.06,1.);','sp=SM*vec4(w+N*.06,1.);{float pt=floor(d.w),g=fract(d.w);float L=max(length(b.xyz),length(a.xyz)),R=1.3+min(L*.9,1.6);float a_=.95,b_=.40;float pv7=0.;if(pv==13.||pv==7.&&L>.5){pv7=step(distance(d.xz,pl.xz),L*.9+.2)*step(.9,d.y);R=max(R,L+2.3+ck*3.2);a_=1.1+L*(.55+.45*ck);b_=.5;if(pe.w>0.&&ctk(d.xyz,pe.xyz,.5+L*.9,.3,.96)>.5)pv7=1.;}if(pl.w>0.&&!(pt<1.&&g>.7&&g<.85)&&(pv7>.5||ctk(d.xyz,pl.xyz,a_,b_,.95)>.5||pl.w<1.5&&distance(eye,d.xyz)<R))gl_Position=vec4(0.,0.,-3.,1.);}')}return s};
 const fs=s=>{s=nn(s,NS0,NS1);s=nn(s,'uniform sampler2DShadow sh;','uniform highp sampler2DShadow sh,sh2;uniform mat4 SMb;uniform vec4 hz;');s=nn(s,'S=smoothstep(.44,.56,S)*nuage(w);','else{vec3 q2=(SMb*vec4(w+N*.16,1.)).xyz*.5+.5;if(q2.x>0.&&q2.x<1.&&q2.y>0.&&q2.y<1.&&q2.z<1.){float t=1./2048.;S=0.;for(int i=0;i<4;i++)S+=texture(sh2,vec3(q2.xy+(vec2(i&1,i>>1)*1.2-.6)*t,q2.z-.0016));S*=.25;}}S=smoothstep(.44,.56,S)*nuage(w);');
  return nn(s,'o=vec4(ton(r),1.);}','r=ton(r);r=mix(r,hz.rgb,hz.w*smoothstep(24.,78.,D));o=vec4(r,1.);}')};
 let F=FSA.replace('if(pt==3.){vec2 ','if(false){vec2 '),FX=nn(F,'max(K,ctk(ic,pl.xyz,1.7,1.5,.985))','max(K,ctk(ic,pl.xyz,.95,.40,.95))');F=nn(F,F.split('\n').find(l=>l.startsWith('if(pl.w>0.&&pt!=3.')),'float zz9=0.;');F=nn(F,F.split('\n').find(l=>l.startsWith('if(pt>18.5){')),'');F=nn(F,'if(q.y<-.5+tr)discard;','');
 PN=prog(vs(1),fs(F),AD);PX=prog(vs(0),fs(FX),AD);
 PG=prog(vs(0),fs(FSA.replace('float pt=floor(code)','float pt=3.').replace('lights(w,n,.06)','(texture(lmT,(w.xz-lmR.xy)/lmR.zw).rgb*2.5+lightsD(w))').replace('uniform sampler2D solT,wmT,bmT;','uniform sampler2D solT,wmT,bmT,lmT;uniform vec4 lmR;')),AD);
 PH=prog(`in vec3 p,n;in vec4 a,b,c,d0;uniform mat4 VP;uniform vec2 co;void main(){gl_Position=VP*vec4(mat3(a.xyz,b.xyz,c.xyz)*p+d0.xyz+vec3(co.x,0.,co.y),1.);}`,`void main(){}`,AD);
 PC=prog(`in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,.99995,1.);}`,nn(nn(SKY,NS0,NS1),NP0,NP1),['p']);
 [vb1,vb2]=lo();mkNz();
 const mk=()=>{const sh2t=gl.createTexture(),sh2f=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,sh2t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 gl.bindFramebuffer(gl.FRAMEBUFFER,sh2f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sh2t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);return[sh2t,sh2f]};[sh2t,sh2f]=mk();[bkT,bkF]=mk()};
// --- ciel : heure, pluie, nuages, collines de la région, sommets enneigés au nord, forteresse au loin
const NP1='float np(vec2 p,float m){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);int y=int(i.y)&255;vec2 a=texelFetch(nz,ivec2(int(mod(i.x,m)),y),0).xz,b=texelFetch(nz,ivec2(int(mod(i.x+1.,m)),y),0).xz,k=mix(a,b,f.x);return mix(k.x,k.y,f.y);}';
const NP0=`float np(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,m),b=mod(i.x+1.,m);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}`;
const SKY=`in vec2 q;uniform vec3 s,cx,cy,cz,sn,c0,c1,c2,cl,cs,hl;uniform vec4 w;uniform vec4 md,fd;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float np(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,m),b=mod(i.x+1.,m);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
float ea(float e,float x){float w=max(fwidth(x)*.75,.0002);return smoothstep(e-w,e+w,x);}
float cb(vec2 u){return np(u,18.)+.5*np(u*2.+3.,36.)+.27*np(u*5.+7.,90.)+.13*np(u*11.+1.,198.);}
void main(){vec3 d=normalize(cx*q.x*s.x+cy*q.y*s.y-cz);float y=d.y,l=length(d.xz);vec2 g=d.xz/l;float t=y/l;
 vec3 c=mix(c2,c1,smoothstep(.0,.26,t));c=mix(c,c0,smoothstep(.22,.95,t));
 // étoiles
 if(w.x>.05&&t>.02){vec2 a=vec2(atan(d.x,d.z)*14.,t*16.),i=floor(a),f=fract(a)-.5;float k=h(i+3.);if(k>.80){vec2 e=abs(f-(vec2(h(i+1.),h(i+2.))-.5)*.7);float R=.03+.09*h(i+5.)*(.75+.25*sin(s.z*2.+k*90.));c=mix(c,vec3(.95,.97,1.1),(1.-smoothstep(R*.8,R,e.x+e.y*2.6)*smoothstep(R*.8,R,e.x*2.6+e.y))*w.x*(1.-w.y));}}
 // soleil ou lune
 {vec3 sd=normalize(vec3(sn.x,sn.y*.55,sn.z));float a=dot(d,sd);c+=hl*pow(max(a,0.),26.)*.28*(1.-w.y);c=mix(c,hl*1.25,ea(.9968,a)*(1.-w.y));if(w.x>.5)c=mix(c,hl*.93,ea(.9983,dot(d,normalize(sd+vec3(.018,.010,0.))))*.35*(1.-w.y));}
 // nuages en gros flocons, bord net
 {vec2 u=vec2((atan(d.x,d.z)/6.28318+.5)*18.+s.z*.010,t*7.2+2.);float n=0.,th=mix(1.10,.78,w.y),k=0.,nf=0.;if(t>.02){n=cb(u);nf=ea(th,n);k=nf*smoothstep(.02,.09,t);}if(k>0.){float li=n-cb(u+vec2(.10*clamp((sn.x*g.y-sn.z*g.x)*5.,-1.,1.),.15));vec3 e=mix(cs,mix(cs,cl,.5),ea(-.07,li));e=mix(e,cl,ea(.035,li));e=mix(c2,e,smoothstep(-.02,.22,t)*.55+.45);c=mix(c,e,k*mix(.95,.8,w.y));}}
 // reliefs
 float bm=0.;
 {float a=max(dot(g,md.xy),0.),m=clamp(smoothstep(.55,.98,a)*md.z+md.w,0.,1.);if(m>.01&&t<.24){float r1=1.-abs(ns(g*7.+4.)*2.-1.),r2=1.-abs(ns(g*17.+9.)*2.-1.),H=(.04+.13*r1+.05*r2+.012*ns(g*70.))*m;if(t<H){vec2 gs=(g+vec2(-g.y,g.x)*(t*.55*clamp((ns(g*9.+2.)-.5)*5.,-1.,1.)+.012*ns(vec2(t*60.,g.x*40.))))*17.+9.;float sl=ns(gs+vec2(.05,0.))-ns(gs),sn_=ea(H*.50+.03*ns(g*46.)+.012*ns(g*130.),t);vec3 r=mix(vec3(.42,.50,.70),vec3(.56,.64,.82),ea(0.,sl));r=mix(r,mix(vec3(.74,.82,.98),vec3(1.),ea(0.,sl)),sn_);r=mix(r*w.w,c2,.34);c=mix(c,r,ea(-H,-t));c=mix(c,r*.45,(1.-ea(.0016,abs(t-H)))*.8);}}}
 // forteresse
 if(fd.z>.001){float x=(g.x*fd.y-g.y*fd.x),f=dot(g,fd.xy);if(f>.8){x/=fd.z;float z=t/fd.z,k=0.;float hill=.55-.42*abs(x)-.10*x*x+.05*ns(vec2(x*9.,2.));k=max(k,ea(-hill,-z));for(int i=0;i<4;i++){float fi=float(i),b=.46+fi*.27,W_=.44-.085*fi,u=abs(x);k=max(k,ea(-W_*.80,-u)*ea(b,z)*ea(-(b+.17),-z));float r=b+.17+.09*(1.-u/(W_*1.18))+.035*pow(u/W_,4.);k=max(k,ea(-W_*1.18,-u)*ea(b+.145,z)*ea(-r,-z));}k=max(k,ea(-.02,-abs(x))*ea(1.3,z)*ea(-1.72,-z));vec3 r=mix(vec3(.24,.16,.34)*w.w,c2,.30);float lum=0.;if(z>.5&&z<1.45){vec2 e=fract(vec2(x*11.,z*7.4))-.5;lum=step(abs(e.x),.2)*step(abs(e.y),.22)*step(.55,h(floor(vec2(x*11.,z*7.4))));}r=mix(r,vec3(1.2,.62,.26),lum*k*(.35+.65*w.x));c=mix(c,r,k*fd.w);}}
 if(t<.13)for(int i=0;i<3;i++){float f=float(i),H=.052-.016*f+(.060-.014*f)*(ns(g*(3.2+f*2.1)+f*17.)-.35)+.007*ns(g*(60.+30.*f)+f*5.)+.004*ns(g*(170.+40.*f));H=max(H,.004);vec3 r=mix(mix(cs*.35+hlc()*.65,c2,.62-.24*f),c2,.0);if(t<H){c=mix(c,mix(r*.62,r,ea(.0022,H-t)),ea(-H,-t));bm=1.;}}
 o=vec4(max(c,0.),1.);}`.replace('cs*.35+hlc()*.65','hc*w.w').replace('uniform vec4 w;','uniform vec4 w;uniform vec3 hc;');
// heure : haut, milieu, horizon, nuage clair, nuage sombre, astre
const HO=[[0,.03,.06,.20,.07,.15,.36,.17,.28,.50,.34,.42,.66,.12,.18,.36,.95,.98,1.1,.42],[4.8,.03,.06,.20,.07,.15,.36,.17,.28,.50,.34,.42,.66,.12,.18,.36,.95,.98,1.1,.42],[5.9,.22,.34,.70,.64,.60,.84,1.,.74,.64,1.05,.82,.78,.62,.52,.74,1.15,.9,.6,.78],[8,.14,.38,.88,.34,.64,1.,.76,.92,1.,1.06,1.05,1.02,.68,.77,.95,1.2,1.12,.85,1],[16.4,.14,.38,.88,.34,.64,1.,.76,.92,1.,1.06,1.05,1.02,.68,.77,.95,1.2,1.12,.85,1],[18.4,.24,.26,.66,.84,.54,.66,1.08,.70,.42,1.12,.76,.54,.62,.38,.58,1.3,.85,.4,.80],[19.7,.10,.11,.36,.36,.28,.55,.80,.46,.52,.72,.44,.56,.28,.22,.44,1.2,.6,.4,.56],[20.8,.03,.06,.20,.07,.15,.36,.17,.28,.50,.34,.42,.66,.12,.18,.36,.95,.98,1.1,.42],[24,.03,.06,.20,.07,.15,.36,.17,.28,.50,.34,.42,.66,.12,.18,.36,.95,.98,1.1,.42]];
const hoAt=()=>{const h=SV.hj;let i=0;while(i<HO.length-2&&h>=HO[i+1][0])i++;const a=HO[i],b=HO[i+1],u=clamp((h-a[0])/(b[0]-a[0]),0,1),v=a.map((x,j)=>lerp(x,b[j],u)),p=CIEL.p*uBd(),e=CIEL.fl,m=UA||[0,0,0],n=1-.6*CIEL.n,g=[.50*n,.56*n,.66*n];
 for(let j=0;j<5;j++)for(let c=0;c<3;c++){const o=1+j*3+c;v[o]=lerp(v[o],g[c]*[.62,.86,1.05,1.02,.70][j],p*.80);v[o]*=lerp(1,[1.12,.78,.92][c],m[1]*.75)*lerp(1,[.98,.70,1.02][c],m[2]*.8);v[o]+=e*.35}return v};
let hv=null,HZ=[0,0,0,0];
const sky=(V,fov,asp,time)=>{const v=hv,u=PC.u,m=UA||[0,0,0];gl.useProgram(PC.p);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,nzT);gl.uniform1i(u.nz,4);gl.activeTexture(gl.TEXTURE0);const t=Math.tan(fov/2);gl.uniform3f(u.s,t*asp,t,time);gl.uniform3fv(u.cx,cam.x);gl.uniform3fv(u.cy,cam.y);gl.uniform3fv(u.cz,cam.z);gl.uniform3fv(u.sn,SUN);[['c0',1],['c1',4],['c2',7],['cl',10],['cs',13],['hl',16]].forEach(([k,i])=>gl.uniform3f(u[k],v[i],v[i+1],v[i+2]));gl.uniform4f(u.w,CIEL.n,CIEL.p*uBd(),0,v[19]);
 const b=max(0,1-m[0]-m[1]-m[2]),hc=[0,1,2].map(i=>[.27,.50,.42][i]*b+[.62,.72,.90][i]*m[0]+[.36,.20,.32][i]*m[1]+[.28,.20,.40][i]*m[2]);gl.uniform3fv(u.hc,hc);
 {const x=RO[1][0]-uX(eye[0]),z=RO[1][1]-60-uZ(eye[2]),l=hypot(x,z)||1;gl.uniform4f(u.md,x/l,z/l,.95*(1-m[0]),m[0]*.95)}
 {const x=FOP[0]-uX(eye[0]),z=FOP[1]-uZ(eye[2]),l=hypot(x,z)||1;gl.uniform4f(u.fd,x/l,z/l,clamp(15/l,.05,.30),SV.fin>1?0:sst(70,100,l))}
 gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.depthMask(false);gl.bindVertexArray(fsv);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.depthFunc(gl.LESS)};
// --- morceaux du monde : construits une fois, gardés sur la carte graphique
const inR=(r,f)=>{const a=RGi,w=SV.wd,mx=me.x,mz=me.z,dx=RO[r][0]-RO[a][0],dz=RO[r][1]-RO[a][1];if(r<3&&r!==a){RGi=r;SV.wd=WWD[r]()}me.x=mx-dx;me.z=mz-dz;try{f()}finally{RGi=a;SV.wd=w;me.x=mx;me.z=mz}};
const objs=(c,f)=>{for(let r=0;r<4;r++){const g=r===RGi?W.gr:r===3?UF.gr:RGN[r].S?.gr;if(!g||r!==RGi&&!UF.ok)continue;const x0=c.x-RO[r][0],z0=c.z-RO[r][1];if(r<3&&(x0>122||x0<-122||z0>140||z0<-140))continue;inR(r,()=>wCellsG(g,x0,x0+CS,z0,z0+CS,o=>{if(o.x<x0||o.x>=x0+CS||o.z<z0||o.z>=z0+CS)return;if(r<3&&(o.x>106||o.x<-106))return;f(o,r)}))}};
const sig=c=>{let s='';objs(c,o=>{s+=o.q?o.q()?1:0:'.'});return s};
const mkT=()=>[0,1].map(()=>geo.map(()=>({n:0,d:new Float32Array(1024)})));
const TM=[mkT(),mkT()],TG=mkT();const PU=new WeakMap;
// 0 ou 1 quand toute la liste va du même côté, 2 si elle est mélangée
const side=a=>{let v=PU.get(a);if(v===undefined){let p=0,q=0;for(let o=15;o<a.length;o+=16){const k=a[o];k>=12&&k<13||k>18.5?q++:p++}v=p?q?2:0:1;PU.set(a,v)}return v};
const room=(q,n)=>{const m=(q.n+n)*16;if(m>q.d.length){let l=q.d.length;while(l<m)l*=2;const e=new Float32Array(l);e.set(q.d.subarray(0,q.n*16));q.d=e}return q.n*16};
const add=(t,d,dx,dz)=>{for(let i=0;i<d.length;i++){const a=d[i];if(!a||!a.length)continue;const v=side(a);if(v<2){const q=t[v][i],n=a.length>>4,m=room(q,n);q.d.set(a,m);for(let j=0,o=m+12;j<n;j++,o+=16){q.d[o]+=dx;q.d[o+2]+=dz}q.n+=n}else for(let o=0;o<a.length;o+=16){const k=a[o+15],q=t[k>=12&&k<13||k>18.5?1:0][i],m=room(q,1);for(let j=0;j<16;j++)q.d[m+j]=a[o+j];q.d[m+12]+=dx;q.d[m+14]+=dz;q.n++}}};
const zero=t=>{for(const S of t)for(const q of S)q.n=0};
const FN=['hfin','hneige','hmar'];
const gr1=(c,j)=>{const X1=RO[RGi][0],Z1=RO[RGi][1],ub=UF.ok,a0=RGi;const q=1.7;for(let i=Math.ceil(c.x/q);i*q<c.x+CS;i++){const e=hrN(i,j,q,X1,Z1,ub,a0);if(e)add(TG,e[0],e[1]+X1,e[2]+Z1)}};
const gr2=(c,j)=>{const X1=RO[RGi][0],Z1=RO[RGi][1],ub=UF.ok,a0=RGi,q2=.92;for(let i=Math.ceil(c.x/q2);i*q2<c.x+CS;i++){const h=hsh(i,j,7),wx=(i+hsh(i,j,8))*q2,wz=(j+hsh(i,j,9))*q2,x=wx-X1,z=wz-Z1,pr=sin(wx*.21+1.3)*sin(wz*.19+.4)+.5*sin(wx*.47-wz*.39);let g=a0;if(h>=clamp(.50+pr*.62,.04,.97))continue;if(ub){if(!uIn(wx,wz,4))continue;const b=uB(wx,wz),e=hsh(i,j,5);if(b[2]>.35+.4*e)continue;g=b[0]>.22+.56*e?1:b[1]>.22+.56*e?2:0}else if(x<-99||x>99||z<-99||z>99)continue;if(g===1&&h>.30)continue;if(wF(W.path,x,z)>-.35||wF(W.eau,x,z)>-.6||wF(W.dal,x,z)>-.3)continue;const T_=WT[FN[g]];if(T_)add(TG,T_[floor(hsh(i,j,3)*T_.length)],wx,wz)}};
// taille d'un objet, pour ne garder au loin que ce qui se voit
const tall=o=>o.tl_??(o.tl_=(()=>{let m=0;for(const d of o.d)if(d)for(let i=0;i<d.length;i+=16)m=max(m,d[i+13]+hypot(d[i+1],d[i+5],d[i+9]));return m})());
const fre=(bf,...Ls)=>{if(bf)gl.deleteBuffer(bf);for(const L of Ls)if(L)for(const e of L)for(const v of e.va)if(v)gl.deleteVertexArray(v)};
const free=c=>{fre(c.bf,c.A,c.B);fre(c.gf,c.G);c.bf=c.gf=null;c.A=c.B=c.G=null};
const vao=(g,bf,off)=>{const va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.bindBuffer(gl.ARRAY_BUFFER,bf);for(let i=0;i<4;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,64,off+i*16);gl.vertexAttribDivisor(2+i,1)}gl.bindVertexArray(null);return va};
// met des listes dans un seul tampon ; les grandes pièces d'abord, pour pouvoir ne dessiner qu'elles au loin
const pack=(T1,T2)=>{let n=0;for(const t of[T1,T2])if(t)for(const S of t)for(const q of S)n+=q.n;if(!n)return[null,[],[],0];const all=new Float32Array(n*16),A=[],B=[];let o=0;const bf=gl.createBuffer();for(let k=0;k<2;k++)for(let i=0;i<geo.length;i++){const a=T1[k][i],b=T2?T2[k][i]:null,m=a.n+(b?b.n:0);if(!m)continue;all.set(a.d.subarray(0,a.n*16),o*16);if(b&&b.n)all.set(b.d.subarray(0,b.n*16),(o+a.n)*16);(k?B:A).push({g:i,n:m,nb:a.n,o:o*64,bf,va:[0,0,0]});o+=m}gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,all,gl.STATIC_DRAW);return[bf,A,B,n]};
const make=c=>{const t=c.t0;fre(c.bf,c.A,c.B);zero(TM[0]);zero(TM[1]);let s='',top=1;objs(c,(o,r)=>{const v=o.q?o.q()?1:0:'.';s+=v;if(v===0)return;const h=tall(o);top=max(top,h);add(TM[h<1.05?1:0],o.d,(o.abs?0:o.x)+RO[r][0],(o.abs?0:o.z)+RO[r][1])});
 [c.bf,c.A,c.B,c.n]=pack(TM[0],TM[1]);c.s=s;c.top=top;c.full=1;c.t0=t??performance.now()};
// herbe d'un morceau, étalée sur plusieurs images
let GJ=null;const gJob=(t,bud)=>{while(GJ){const c=GJ.c;if(GJ.p===0){gr1(c,GJ.j);if(++GJ.j*1.7>=c.z+CS){GJ.p=1;GJ.j=Math.ceil(c.z/.92)}}else if(GJ.p===1){gr2(c,GJ.j);if(++GJ.j*.92>=c.z+CS)GJ.p=2}else{const r=pack(TG,null);c.gf=r[0];c.G=r[1].concat(r[2]);c.gn=r[3];GJ=null;return}if(performance.now()-t>bud)return}};
const gGo=c=>{zero(TG);GJ={c,p:0,j:Math.ceil(c.z/1.7)}};
// chargement : le plus proche d'abord, quelques morceaux par image
let ckL=[],ckI=0,WK=[],stX=1e9,stZ=0;
const stream=now=>{const t=performance.now(),bud=now?1e9:1.6;
 if(now||D.n%6===0||hypot(cx-stX,cz-stZ)>1.5||!WK.length&&!GJ){stX=cx;stZ=cz;const X=uX(cx),Z=uZ(cz),S=sin(D.y),C=cos(D.y),R=D.R;WK=[];const i0=floor((X-R)/CS),i1=floor((X+R)/CS),j0=floor((Z-R)/CS),j1=floor((Z+R)/CS);D.sg=(D.sg||0)+1;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*CS,z=j*CS,dx=x+CS/2-X,dz=z+CS/2-Z,l=hypot(dx,dz);if(l>R+6)continue;const k=(j+512)*2048+i+512;let c=CH_.get(k);if(!c){c={x,z,k,full:-1};CH_.set(k,c)}c.sn=D.sg;c.l=l;const e=l-(dx*S+dz*C)*.35;if(c.full<0||c.dr)WK.push([e-(c.dr?30:0),c,0]);if(!c.G&&l<50&&GJ?.c!==c)WK.push([e+14,c,1])}
  for(const[k,c]of CH_)if(c.sn!==D.sg&&hypot(c.x+8-X,c.z+8-Z)>R+30){if(GJ?.c===c)GJ=null;free(c);CH_.delete(k)}
  WK.sort((a,b)=>b[0]-a[0])}
 if(GJ)gJob(t,bud);let n=0;
 while(WK.length&&!GJ&&(performance.now()-t<(n?bud*.5:bud))){const[e,c,g]=WK.pop();if(now&&c.l>40&&n>40){WK.push([e,c,g]);break}if(g){if(!c.G){gGo(c);gJob(t,bud)}}else{const nw=c.full<0;c.dr=0;make(c);if(now)c.t0=-1e4;sD=1;if(c.l<38)sv++}n++}D.w=WK.length+(GJ?1:0);
 // un objet qui change (camp libéré, coffre, village) : on vérifie un morceau à la fois
 if(!n&&!GJ&&(D.n&1)){if(ckI>=ckL.length){ckL=[...CH_.values()];ckI=0}const c=ckL[ckI++];if(c&&c.full>=0&&c.sn===D.sg&&sig(c)!==c.s){c.dr=1;stX=1e9}}};
const dirty=()=>{if(!ok)return;for(const c of CH_.values())if(c.full>=0&&c.l<40&&sig(c)!==c.s){c.dr=1;stX=1e9}};
const each=(c,L,lod,m,big)=>{for(const e of L){if(e.g===14&&(m===1||m===2))continue;const n=big?e.nb:e.n;if(!n)continue;const g=lod&&(lod>1?vb2:vb1)[e.g]||null,i=g?lod:0;gl.bindVertexArray(e.va[i]||(e.va[i]=vao(g||geo[e.g],e.bf,e.o)));gl.drawElementsInstanced(gl.TRIANGLES,g?g.n:m===2&&GSH[e.g]||geo[e.g].n,gl.UNSIGNED_SHORT,0,n);D.dc++}};
// ombres : fines autour du héros, plus larges au loin
const shad=SM=>{gl.useProgram(PH.p);gl.uniformMatrix4fv(PH.u.VP,false,SM);const o=co();gl.uniform2fv(PH.u.co,o);for(const c of CH_.values()){if(!c.bf)continue;const p=xf(SM,c.x+8+o[0],1.5,c.z+8+o[1]);if(abs(p[0])>1.62||abs(p[1])>1.75)continue;each(c,c.A,1,2);each(c,c.B,1,2)}};
// l'ombre du lointain se dessine en coulisse, quelques morceaux par image, puis remplace l'ancienne d'un coup
let FJ=null;const far=()=>{const X=uX(cx),Z=uZ(cz),t=performance.now();
 if(!FJ){const s=SUN.join();if(!(!SU||hypot(X-sA[0],Z-sA[1])>10||s!==sS&&t-sT>2500||sD&&t-sT>900))return;sA=[X,Z];sT=t;sS=s;sD=0;const f=[X,0,Z],e=f.map((v,i)=>v+SUN[i]*120);FJ={L:[...CH_.values()].filter(c=>c.bf&&c.l>10),i:0,M:mul(ortho(66,10,260),look(e,f).m),a:!SU};
  gl.bindFramebuffer(gl.FRAMEBUFFER,bkF);gl.viewport(0,0,2048,2048);gl.clear(gl.DEPTH_BUFFER_BIT);if(!FJ.a)return}
 gl.bindFramebuffer(gl.FRAMEBUFFER,bkF);gl.viewport(0,0,2048,2048);gl.disable(gl.CULL_FACE);gl.useProgram(PH.p);gl.uniformMatrix4fv(PH.u.VP,false,FJ.M);gl.uniform2f(PH.u.co,0,0);for(let n=0;FJ.i<FJ.L.length&&(FJ.a||n<7);n++){const c=FJ.L[FJ.i++];if(c.bf)each(c,c.A,2,2,1)}gl.enable(gl.CULL_FACE);
 if(FJ.i>=FJ.L.length){SU=FJ.M;[sh2t,bkT]=[bkT,sh2t];[sh2f,bkF]=[bkF,sh2f];FJ=null}};
const tr_=(M,x,z)=>{const o=Float32Array.from(M);for(let i=0;i<4;i++)o[12+i]=M[i]*x+M[8+i]*z+M[12+i];return o};
// --- dessin du décor
const plan=V=>{const P=[];for(const[c,s]of[[0,1],[0,-1],[1,1],[1,-1]]){const a=V[3]+s*V[c],b=V[7]+s*V[4+c],d=V[11]+s*V[8+c],e=V[15]+s*V[12+c],l=hypot(a,b,d)||1;P.push([a/l,b/l,d/l,e/l])}P.push([-cam.z[0],-cam.z[1],-cam.z[2],dot(cam.z,eye)]);return P};
const uni=(P,setU)=>{gl.useProgram(P.p);setU(P.u);const u=P.u;gl.uniform2fv(u.co,co());gl.uniform2f(u.gd,25,34);gl.uniform1f(u.gw_,1);gl.uniform1f(u.ck,D.k);gl.uniform4fv(u.pe,D.pe);gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,sh2t);gl.uniform1i(u.sh2,15);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,nzT);gl.uniform1i(u.nz,4);if(SU)gl.uniformMatrix4fv(u.SMb,false,tr_(SU,RO[RGi][0],RO[RGi][1]));gl.uniform4fv(u.hz,HZ);gl.activeTexture(gl.TEXTURE0)};
const lodA=d=>d>30?2:d>13.5?1:0;
const draw=(V,setU)=>{const P=plan(V),o=co(),L=[],t=performance.now();for(const c of CH_.values()){if(!c.bf)continue;const x=c.x+8+o[0],z=c.z+8+o[1],h=c.top/2;let k=1;for(const p of P)if(p[0]*x+p[1]*h+p[2]*z+p[3]<-(abs(p[0])*10.5+abs(p[2])*10.5+abs(p[1])*h+.8)){k=0;break}if(k)L.push([hypot(x-eye[0],z-eye[2]),c])}L.sort((a,b)=>a[0]-b[0]);D.vc=L.length;
 for(const[Q,k]of[[PN,'A'],[PX,'B']]){uni(Q,setU);const u=Q.u;let g=1;const gr=c=>{const v=c.l<26?1:clamp((t-c.t0)/420,.02,1);if(v!==g){g=v;gl.uniform1f(u.gw_,v)}};for(const[d,c]of L){gr(c);each(c,c[k],lodA(d),0,d>46);if(k==='A'&&c.G&&d<45)each(c,c.G,d>15?1:0,0)}gl.cullFace(gl.FRONT);gl.uniform1f(u.ol,RG.contourDecor*.8);for(const[d,c]of L)if(d<D.R*D.ol){gr(c);each(c,c[k],lodA(d),1,d>30)}gl.cullFace(gl.BACK);gl.uniform1f(u.ol,0)}};
const sol=(setU)=>{uni(PG,setU);gl.uniform2f(PG.u.co,0,0);drawB(GRS)};
// --- caméra
const on=()=>!!(OPT.cv&&WLD&&!W.cave&&phase!=='menu'&&!PRO.on);
const camr=(dt,tgt,s,por)=>{const v=hypot(me.vx,me.vz),L=me.st==='dead'?[]:E.filter(e=>alive(e)&&e.t>.15&&!e.sc&&hypot(e.x-me.x,e.z-me.z)<13.5),bo=L.some(e=>e.T_.wbo||e.T_.boss||e.T_.big&&e.T_.sz>1.7)||CZ.on?1:0;
 D.ct=L.length?1.3:max(0,D.ct-dt);D.k+=((D.ct>0?1:0)-D.k)*(1-Math.exp(-(D.ct>0?2.6:1.5)*dt));{let e=L[0];for(const q of L)if(q.T_.boss||q.T_.wbo||q.T_.riv||!(e.T_.boss||e.T_.wbo||e.T_.riv)&&hypot(q.x-me.x,q.z-me.z)<hypot(e.x-me.x,e.z-me.z))e=q;D.pe=e?[e.x,1,e.z,1]:[0,0,0,0]}D.b+=(bo-D.b)*(1-Math.exp(-1.6*dt));D.mn=max(0,D.mn-dt);let w=0;
 if(D.mn<=0&&me.st!=='dead'){if(L.length){let x=0,z=0;for(const e of L){const l=max(1.2,hypot(e.x-me.x,e.z-me.z)),q=1/l;x+=(e.x-me.x)/l*q;z+=(e.z-me.z)/l*q}if(hypot(x,z)>.10){const d=angd(D.y,atan2(x,z)),m=abs(d)-.40;if(m>0)w=(d>0?1:-1)*min(2.1,m*1.7)}}
  else if(v>1){const d=angd(D.y,atan2(me.vx,me.vz)),sf=me.st==='free'&&sfOn_()?2.3:me.mt?1.7:1.15;w=sin(d)*sf*min(1,v/6);D.p+=(0-D.p)*min(1,dt*.5)}}
 D.yv+=(w-D.yv)*(1-Math.exp(-6*dt));D.y+=D.yv*dt;D.y=angd(0,D.y);
 const y0=1.25+(me.wy||0)*.75+(me.h||0)*.45,q=1-Math.exp(-13*dt),qy=1-Math.exp(-8*dt);if(!D.pv||hypot(me.x-D.pv[0],me.z-D.pv[2])>9)D.pv=[me.x,y0,me.z];D.pv[0]+=(me.x-D.pv[0])*q;D.pv[1]+=(y0-D.pv[1])*qy;D.pv[2]+=(me.z-D.pv[2])*q;
 const k=sst(0,1,D.k),S=sin(D.y),C=cos(D.y),R=lerp((por?6.8:5.3)+min(1.6,v*.10)+(me.mt?1.3:0),(por?11.2:8.8)+1.7*D.b,k),ph=clamp(lerp(.235,por?.66:.60,k)-.12*D.b*k+D.p,.06,1.12),sd=por?.15:lerp(.80,.55,k);
 // un mur ou une maison entre nous : la caméra se rapproche
 let rc=R;const fx=-S*cos(ph),fz=-C*cos(ph),X=D.pv[0],Z=D.pv[2];for(const o of OBS){if(o[2]<1.6)continue;const a=o[0]-X,b=o[1]-Z,m=a*-S+b*-C;if(m<0||m>R*cos(ph)+o[2])continue;const h=abs(a*C-b*S),r=o[2]+.35;if(h>=r)continue;const e=(m-sqrt(r*r-h*h))/cos(ph);if(e>.2&&D.pv[1]+e*sin(ph)<3.6)rc=min(rc,max(2.0,e-.25))}
 D.rc+=(rc-D.rc)*(1-Math.exp(-(rc<D.rc?14:3)*dt));if(D.rc>R)D.rc=R;const r=D.rc,rx=-C*sd,rz=S*sd,a=()=>rnd(s,-s)*.6,j=[a(),a(),a()],fw=lerp(3.2,1.0,k);
 eye=[X+fx*r+rx+j[0],max(.45,D.pv[1]+sin(ph)*r+.25+j[1]),Z+fz*r+rz+j[2]];tgt[0]=X+S*fw+rx+j[0];tgt[1]=D.pv[1]+lerp(por?-.05:.12,por?-.5:-.25,k)+1.5*D.b*k*(por?.8:.6)+j[1];tgt[2]=Z+C*fw+rz+j[2];
 D.f=por?lerp(.98,.94,k):lerp(.80,.72,k);D.foc=[Math.round((me.x+S*lerp(11,7,k))/2)*2,0,Math.round((me.z+C*lerp(11,7,k))/2)*2]};
const sfOn_=()=>me.sf>.4&&wF(W.eau,me.x,me.z)>0;
// à chaque image, avant la caméra
const pre=dt=>{const o=on()?1:0;if(o){const i=!ok;if(i){init();rset()}D.n++;if(!D.d){D.d=1;vW=22;D.y=me.yaw;D.yv=D.p=D.mn=0;D.k=0;D.pv=null;D.rc=6;W.mk=[999,999];cx=me.x;cz=me.z;stream(1);SU=null;FJ=null}else stream(0);hv=hoAt();for(let i=0;i<3;i++)HZ[i]=lerp(hv[7+i],hv[4+i],.25);HZ[3]=.42+.30*CIEL.p*uBd()+.12*CIEL.n;far();
   D.av+=(dt*1000-D.av)*.03;if(QSET==='auto'&&++D.an>200){D.an=0;if(D.av>18.6&&D.lv<3)lvl_(D.lv+1)}}
  else if(D.d){D.d=0;vW=0;W.mk=[999,999];inp.rx=undefined;D.pv=null}
  const b=$('vu'),v=WLD&&!W.cave&&phase==='fight'&&!PRO.on;if(b&&b._v!==v){b._v=v;b.style.display=v?'':'none'}};
// paliers : distance du décor et des contours
const lvl_=n=>{D.lv=n;D.R=[62,54,46,38][n];D.ol=[.58,.54,.48,.40][n]};
const rset=()=>{lvl_(QSET==='fluide'?2:0);if(QSET==='net')D.R=72};
// le stick suit la caméra
const stick=()=>{if(!D.d||inp.rx===undefined)return;const S=sin(D.y),C=cos(D.y),r=(x,z)=>[-z*S-x*C,-z*C+x*S];if(inp.m>0){const a=r(inp.rx,inp.rz);inp.x=a[0];inp.z=a[1]}if(inp.am>0&&inp.qx!==undefined){const a=r(inp.qx,inp.qz);inp.ax=a[0];inp.az=a[1]}};
// même chose pour une direction donnée à l'écran
const dir=(x,z)=>{if(!D.d)return[x,z];const S=sin(D.y),C=cos(D.y);return[-z*S-x*C,-z*C+x*S]};
let tid=null,tx=0,ty=0;addEventListener('pointerdown',e=>{if(!D.d||tid!=null||e.target.closest('button,.ov,#zm')||e.clientX<innerWidth*.55)return;tid=e.pointerId;tx=e.clientX;ty=e.clientY});
addEventListener('pointermove',e=>{if(e.pointerId!==tid)return;const x=e.clientX-tx,y=e.clientY-ty;tx=e.clientX;ty=e.clientY;D.y=angd(0,D.y-x*.0075);D.p=clamp(D.p+y*.0045,-.20,.70);D.mn=1.6;D.yv=0});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===tid)tid=null});
const shift=(x,z)=>{if(D.pv){D.pv[0]+=x;D.pv[2]+=z}if(stX<1e8){stX+=x;stZ+=z}};
const set=v=>{OPT.cv=v?1:0;optS();rset();if(typeof W!=='undefined'&&WLD&&phase!=='menu'){W.mk=[999,999]}};
return Object.assign(D,{on,pre,cam:camr,draw,sol,sky,shad,stick,dir,shift,set,dirty,rset,ver:()=>sv,ch:CH_,co,stream})})();
let vW=0;// marge d'affichage des êtres et objets animés (0 dans la vue du haut)
const fvV=()=>DV.d?DV.f:CH>CW*1.05?.82:.60;
