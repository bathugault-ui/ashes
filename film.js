// Décor de cinéma : ciel d'orage, mer, vague géante en volume, écume, gouttes. Dessiné seulement pendant le début
const FILM={on:0,fov:.7,lines:0,sky:[0,0,0,0],wv:[-60,30,0,0],ct:[0,0,0,0],sun:[0,.07,-1],rain:1,spr:1,dg:0,sl:0,slA:[0,0,0,0],fl:0,sea:1,ray:0,P:null};
FILM.init=()=>{if(FILM.d)return;const N_=`float h1(float n){return fract(sin(n*127.1+3.7)*43758.5);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`,W_=N_+`uniform mat4 VP;uniform float tm,ol;uniform vec4 wv,ct;uniform vec2 p0[15],p1[15];
vec2 pr(float t,float k){float f=clamp(t,0.,.9999)*14.;int i=int(f);f-=float(i);ivec4 j=clamp(ivec4(i-1,i,i+1,i+2),0,14);vec2 a=mix(p0[j.x],p1[j.x],k),b=mix(p0[j.y],p1[j.y],k),c=mix(p0[j.z],p1[j.z],k),d=mix(p0[j.w],p1[j.w],k);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f);}
float hh(float x){return wv.y*(.80+.26*n1(x*.05+3.)+.12*n1(x*.17+tm*.05))*(1.-.40*smoothstep(45.,125.,abs(x)));}
vec3 wp(float x,float t){float H=hh(x),k=clamp(wv.z+(n1(x*.085+tm*.12)-.5)*.55*wv.z*(1.4-wv.z),0.,1.12);vec2 p=pr(t,k);float l=smoothstep(.40,.56,t)*(1.-smoothstep(.60,.74,t));
 p+=l*wv.z*vec2(.09,-.12)*(n1(x*.55)+.7*n1(x*1.7)-.85);float b=smoothstep(.03,.2,t)*(1.-smoothstep(.8,1.,t));p.x+=b*((ns(vec2(x*.32,t*4.-tm*.35))-.5)*.10+(ns(vec2(x*1.1,t*7.-tm*.7))-.5)*.030);
 vec3 w=vec3(x,p.y*H-1.5,wv.x+p.x*H+(n1(x*.028+9.)-.5)*.35*H+x*x*.0022);
 float s=x<ct.x?-1.:1.,g=clamp(w.y/wv.y,0.,1.2);w.x+=s*ct.z*(.30+.9*g)*(1.+.22*(ns(vec2(t*6.,s*3.))-.5))+s*min(ct.z,1.5)*(ns(vec2(t*34.,s*5.))-.5)*1.5*smoothstep(9.,0.,abs(x-ct.x));w.y-=ct.w*wv.y*g*(.55+.5*n1(x*.2));w.x+=s*ct.w*6.*g;return w;}
vec3 wn(float x,float t){float e=.35,d=.012;return normalize(cross(wp(x+e,t)-wp(x-e,t),wp(x,t+d)-wp(x,t-d))+vec3(0.,1e-5,0.));}
`,C_=`uniform vec4 sk;uniform vec3 eye,ld;uniform float fl;out vec4 o;
float ea(float e,float x){float w=max(fwidth(x),1e-4);return smoothstep(e-w,e+w,x);}
vec3 fogc(vec3 d){float y=max(d.y,0.);vec3 a=mix(vec3(.20,.36,.56),vec3(.06,.12,.28),smoothstep(0.,.35,y)),b=mix(vec3(1.,.72,.42),vec3(.62,.36,.52),smoothstep(0.,.30,y));return mix(a,b,sk.x)+fl*.25;}
`;
const pSky=prog('in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,.99995,1.);}',N_+`in vec2 q;uniform vec3 cx,cy,cz,s,sn;uniform float tm;`+C_+`
float fb(vec2 p){float a=0.,w=.55;for(int i=0;i<5;i++){a+=w*ns(p);p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
void main(){vec3 d=normalize(cx*q.x*s.x+cy*q.y*s.y-cz);float y=d.y,D=sk.x;
 vec3 n=mix(vec3(.19,.36,.58),vec3(.075,.15,.34),smoothstep(-.02,.22,y));n=mix(n,vec3(.028,.05,.15),smoothstep(.2,.8,y));
 vec3 a=mix(vec3(1.,.80,.48),vec3(1.,.52,.36),smoothstep(-.02,.13,y));a=mix(a,vec3(.60,.34,.58),smoothstep(.10,.34,y));a=mix(a,vec3(.17,.20,.50),smoothstep(.3,.85,y));vec3 c=mix(n,a,D);
 vec3 S=normalize(sn);float g=dot(d,S);if(D>.01){c+=D*vec3(1.,.55,.22)*(.55*pow(max(g,0.),18.)+.5*pow(max(g,0.),120.));c=mix(c,vec3(1.,.97,.86),D*ea(.9962,g));}
 // lune derrière l'orage
 vec3 M=normalize(vec3(-.42,.36,-1.));float m=dot(d,M);c+=(1.-D)*vec3(.30,.48,.70)*pow(max(m,0.),40.)*.55;c=mix(c,vec3(.82,.93,1.),(1.-D)*ea(.9978,m));
 // nuages en aplats, avec un bord éclairé
 vec2 u=d.xz/(max(y,0.)+.16);u+=vec2(tm*.012,tm*.02);vec2 w=vec2(fb(u*1.1+tm*.02),fb(u*1.1+7.));float f=fb(u*1.15+w*1.5),f2=fb((u+vec2(.10,.13))*1.15+w*1.5);
 float cv=mix(.47,.60,D),k=ea(cv,f)*smoothstep(-.01,.08,y),li=ea(.035,f-f2+.02);vec3 cn=mix(vec3(.055,.085,.20),vec3(.13,.20,.38),li),cd=mix(vec3(.50,.30,.50),vec3(1.,.70,.50),li);cn=mix(cn,cn*.62,ea(cv+.13,f));cd=mix(cd,cd*vec3(.82,.76,.92),ea(cv+.12,f));
 cn+=pow(max(m,0.),12.)*vec3(.16,.24,.34);cd+=pow(max(g,0.),8.)*vec3(.35,.2,.05);c=mix(c,mix(cn,cd,D),k*.96);
 c+=fl*vec3(.55,.68,.95)*(.35+.9*k*ea(cv+.06,f));o=vec4(c,1.);}`,['p']);
const FSW=N_+`in vec3 w,N;in vec2 g;uniform float tm,ol;uniform vec4 wv,ct;`+C_+`
void main(){float x=g.x,t=g.y,D=sk.x,dc=abs(x-ct.x);if(ct.z>0.&&dc<(ol>0.?.95:.40))discard;vec3 vd=w-eye;float ds=length(vd);vd/=ds;vec3 fg=fogc(vd);float fk=smoothstep(55.,230.,ds)*.80;
 if(ol>0.){o=vec4(mix(mix(vec3(.025,.05,.13),vec3(.14,.09,.22),D),fg,fk),1.);return;}
 vec3 n=normalize(N);float inn=1.-ea(.575,t),yh=clamp(w.y/wv.y,0.,1.);
 float a=ns(vec2(x*.10,t*2.2-tm*.10)),st=ns(vec2(x*.85+a*2.,t*3.2-tm*.55)),s2=ns(vec2(x*2.3+a*3.,t*4.4-tm*.95)),sm=t/.571;
 vec3 c0=mix(vec3(.030,.095,.27),vec3(.05,.17,.38),D),c1=mix(vec3(.050,.22,.48),vec3(.08,.36,.58),D),c2=mix(vec3(.09,.43,.66),vec3(.20,.62,.72),D),c3=mix(vec3(.30,.74,.84),vec3(.74,.93,.80),D);
 float v=sm+.26*(a-.5)+.10*(st-.5);vec3 c=mix(c0,c1,ea(.26,v));c=mix(c,c2,ea(.60,v));c=mix(c,c3,ea(.90,v)*.9);
 if(inn<.5){c=mix(c1,c0,ea(.80,t+.12*(a-.5)));}
 // filets d'eau qui montent le long de la face
 c=mix(c,mix(c*1.35,c3,.30),ea(.60,st)*.75);c=mix(c,c*.70,ea(.70,1.-st)*.8);c=mix(c,mix(vec3(.62,.88,.98),vec3(1.,.95,.80),D),ea(.80,s2)*smoothstep(.05,.45,t)*.75);
 // lumière franche en trois tons
 float l=dot(n,ld)*.5+.5;c*=mix(.72,1.,ea(.44,l+.05*(st-.5)));c*=mix(1.,1.18,ea(.72,l));
 // contre-jour : la lame d'eau s'illumine près de la crête
 float bk=pow(max(dot(vd,normalize(vec3(ld.x*.4,.12,-1.))),0.),5.);c+=inn*smoothstep(.45,1.,sm)*bk*mix(vec3(.02,.12,.16),vec3(.42,.34,.10),D);
 // dentelle d'écume
 vec2 q=vec2(x*.62,t*17.-tm*.55);float f=ns(q+ns(q*.7)*1.6),fe=abs(f-.5),lp=smoothstep(.33,.575,t)*inn;vec3 fo=mix(vec3(.80,.92,1.),vec3(1.,.95,.86),D),fs=mix(vec3(.42,.62,.86),vec3(.90,.66,.62),D);
 float lace=1.-ea(.018+.10*lp*lp,fe-.03*lp);c=mix(c,fo,lace*ea(.30,lp+.35*(ns(q*.33)-.5)));float cap=ea(.93,sm+.22*(f-.5))*inn;float top=(1.-inn)*(1.-ea(.70+.12*(ns(vec2(x*.5,3.))-.5)+.07*(f-.5),t));cap=max(cap,top);
 vec3 cc=mix(fo,fs,ea(.50,ns(vec2(x*1.3,t*26.))*.6+.45-l*.45));c=mix(c,cc,cap);
 float drip=(1.-inn)*ea(.66,ns(vec2(x*1.1,t*5.)))*(1.-ea(.86,t));c=mix(c,fo,drip*.8);float fn=ns(vec2(x*.45,t*30.+tm*.8)),ft=1.-ea(.035+.075*ns(vec2(x*.35,tm*.5)),t);c=mix(c,mix(fo,fs,ea(.52,fn)),ft);c=mix(c,c2,ft*ea(.74,fn));
 // la coupure
 if(ct.y>0.){float r=yh<ct.y?1.:0.;if(ct.z<=0.)c=mix(c,vec3(1.),r*(1.-ea(.22+.40*step(ct.y-.08,yh),dc)));else{float e=ns(vec2(t*40.,x*.6));c=mix(c,mix(vec3(.55,.92,1.),vec3(1.,.90,.62),D),1.-ea(1.1+2.2*e*e,dc));c=mix(c,mix(fo,fs,.35*ea(.55,ns(vec2(t*60.,x*2.)))),1.-ea(.65+1.1*e*e,dc));}}
 c+=fl*vec3(.20,.28,.40)*(.3+.7*l);o=vec4(mix(c,fg,fk),1.);}`;
const pWv=prog('in vec2 g_;out vec3 w,N;out vec2 g;'+W_+'uniform vec3 eye;void main(){g=g_;w=wp(g.x,g.y);N=wn(g.x,g.y);if(ol>0.){float d=distance(w,eye);w+=N*ol*(4.+d);}gl_Position=VP*vec4(w,1.);}',FSW,['g_']);
// écume en volume : boules et griffes accrochées à la crête
const FSF=N_+`in vec3 w,N;in float sh;uniform float tm,ol;`+C_+`void main(){vec3 vd=w-eye;float ds=length(vd);vd/=ds;vec3 fg=fogc(vd);float fk=smoothstep(55.,230.,ds)*.80,D=sk.x;if(ol>0.){o=vec4(mix(mix(vec3(.05,.10,.24),vec3(.26,.15,.30),D),fg,fk),1.);return;}
 vec3 n=normalize(N);float l=dot(n,ld)*.5+.5;vec3 a=mix(vec3(.90,.97,1.),vec3(1.,.97,.88),D),b=mix(vec3(.52,.72,.93),vec3(1.,.74,.60),D),d=mix(vec3(.26,.42,.72),vec3(.66,.44,.62),D);vec3 c=mix(d,b,ea(.34,l));c=mix(c,a,ea(.55,l));c=mix(c,c*.86,sh);c+=fl*.18;o=vec4(mix(c,fg,fk),1.);}`;
const CUTX=`float keep(float x){return ct.z>0.&&abs(x-ct.x)<.9?0.:1.;}`;
const pBl=prog('in vec3 p;in vec4 i_;out vec3 w,N;out float sh;'+W_+CUTX+`uniform vec3 eye;void main(){float x=i_.x+(i_.w>1.?ct.x:0.),t=i_.y;vec3 b=wp(x,t),n=wn(x,t);float s=i_.z*wv.y*(i_.w>1.?smoothstep(0.,2.,ct.z):smoothstep(.05,.6,wv.z))*(.9+.14*sin(tm*3.+i_.w*40.))*keep(x);N=normalize(p*vec3(1.,1.15,1.));w=b+n*s*.35+p*s*vec3(1.,.86,1.);if(ol>0.)w+=N*ol*(4.+distance(w,eye))*step(.001,s);sh=step(.7,fract(i_.w))*.8;gl_Position=VP*vec4(w,1.);}`,FSF,['p','i_']);
const pCl=prog('in vec2 p;in vec4 i_;out vec3 w,N;out float sh;'+W_+CUTX+`uniform vec3 eye;
vec3 cv_(vec3 b,vec3 D,float L,float a,float k){return b+D*L*(a-.28*a*a*a)+vec3(k*L*.25*a*a,-1.,-.35)*L*.62*a*a;}
void main(){float x=i_.x,t=i_.y;vec3 b=wp(x,t),b0=wp(x,t-.03),D=normalize(b-b0+vec3((i_.w-.5)*.55*distance(b,b0),0.,0.));float L=i_.z*wv.y*smoothstep(.25,.95,wv.z)*(1.+.16*sin(tm*2.2+i_.w*50.))*keep(x),a=p.x;
 vec3 c=cv_(b,D,L,a,i_.w-.5),d=normalize(cv_(b,D,L,a+.02,i_.w-.5)-cv_(b,D,L,a-.02,i_.w-.5)),u=normalize(cross(d,vec3(1.,0.,.01))),v=cross(d,u);float r=L*.17*pow(max(1.-a,0.),.75)*(1.+.35*sin(a*9.+i_.w*30.)*(1.-a));N=u*cos(p.y)+v*sin(p.y);w=c+N*r;if(ol>0.)w+=N*ol*(4.+distance(w,eye))*step(.001,L);sh=0.;gl_Position=VP*vec4(w,1.);}`,FSF,['p','i_']);
// la mer
const SEAY=`float sy(vec2 q){float a=smoothstep(-40.,-6.,q.y-wv.x-wv.y*1.2);return -1.55+(.55*sin(q.x*.11+q.y*.17+tm*.9)+.35*sin(q.x*-.23+q.y*.12+tm*1.3)+.9*(ns(q*.16+vec2(0.,tm*.35))-.5)+.35*(ns(q*.5-vec2(tm*.4,0.))-.5))*mix(1.5,.8,a);}`;
const pSea=prog('in vec2 p;out vec3 w,N;'+N_+`uniform mat4 VP;uniform float tm;uniform vec4 wv;uniform vec3 eye;`+SEAY+`void main(){vec2 q=vec2(eye.x*.0,0.)+vec2(p.x*(18.+p.x*p.x*150.),44.-pow(p.y,1.7)*300.);float e=.3,y=sy(q);w=vec3(q.x,y,q.y);N=normalize(vec3(sy(q-vec2(e,0.))-sy(q+vec2(e,0.)),2.*e,sy(q-vec2(0.,e))-sy(q+vec2(0.,e))));gl_Position=VP*vec4(w,1.);}`,
 N_+`in vec3 w,N;uniform float tm;uniform vec4 wv,ct;uniform vec3 sn;`+C_+`void main(){vec3 vd=w-eye;float ds=length(vd);vd/=ds;float D=sk.x;vec3 fg=fogc(vec3(vd.x,abs(vd.y),vd.z));vec2 q=w.xz;float a=ns(q*vec2(.10,.17)+vec2(tm*.05,tm*.10)),b=ns(q*vec2(.28,.62)+vec2(-tm*.12,tm*.22)+a*2.),cc=ns(q*vec2(.8,1.9)+vec2(tm*.2,tm*.35)+b*1.5);
 vec3 c0=mix(vec3(.028,.085,.23),vec3(.07,.17,.38),D),c1=mix(vec3(.050,.19,.42),vec3(.15,.32,.54),D),c2=mix(vec3(.10,.38,.60),vec3(.60,.46,.56),D);float l=dot(normalize(N),normalize(vec3(-.3,.75,-.6)));vec3 c=mix(c0,c1,ea(.50,b+.25*(l-.6)));c=mix(c,c2,ea(.66,b+.35*(l-.7))*.8);
 vec3 fo=mix(vec3(.74,.90,1.),vec3(1.,.93,.82),D);float ln=abs(fract(cc*2.4)-.5);c=mix(c,fo,(1.-ea(.035,ln))*ea(.52,a)*.75);c=mix(c,fo,ea(.80,cc+.28*(w.y+1.4)));
 // reflet de la lune, puis du soleil
 vec3 r=reflect(vd,normalize(N*vec3(1.,1.6,1.)));float sp=max(dot(r,normalize(mix(vec3(-.42,.36,-1.),sn,D))),0.);float gp=exp(-pow((q.x-ct.x)/(3.+ds*.10),2.));c=mix(c,mix(vec3(.72,.90,1.),vec3(1.,.90,.60),D),ea(1.-mix(.62*pow(sp,10.),.40*pow(sp,12.)+.16*gp,D),mix(cc,.6*ns(vec2(q.x*.55,q.y*2.6)+vec2(0.,tm*.7))+.4*cc,D))*mix(.6,.95,D));
 c+=fl*vec3(.16,.24,.36);o=vec4(mix(c,fg,smoothstep(40.,240.,ds)*.85),1.);}`,['p']);
// pluie, embruns, gouttes dorées
const pDr=prog('in vec2 p;in vec4 i_;out vec2 q;out vec4 k_;'+W_+`uniform vec3 eye,cxv,cyv;uniform vec4 md;void main(){q=p;vec3 c,d;float s,l,al=1.;float T=tm;
 if(md.x<.5){vec3 B=vec3(34.,20.,34.);vec3 v=vec3(-5.,-34.,7.);vec3 r=i_.xyz*B+v*T*(.8+.4*i_.w);r=mod(r-eye+B*.5,B)-B*.5;c=eye+r;d=normalize(v);s=.012+.008*i_.w;l=.55+.6*i_.w;al=md.y*(.25+.45*i_.w);k_=vec4(.78,.90,1.,al);}
 else if(md.x<1.5){float x=(i_.x-.5)*150.,a=fract(T*(.22+.2*i_.y)+i_.w);vec3 b=wp(x,.55+.08*i_.z);vec3 v=vec3((i_.y-.5)*7.,2.+7.*i_.z,9.+10.*i_.w);float t=a*2.4;c=b+v*t+vec3(0.,-6.*t*t,0.);d=normalize(v+vec3(0.,-12.*t,0.));s=(.10+.22*i_.y*i_.y)*(1.-a)*md.z;l=s*1.7;k_=vec4(.90,.97,1.,1.);}
 else{vec3 B=vec3(22.,15.,22.);vec3 v=vec3(0.,-md.w,0.);vec3 r=i_.xyz*B+v;r=mod(r-eye+B*.5,B)-B*.5;c=eye+r;d=vec3(0.,1.,0.);s=.022+.055*i_.w*i_.w;l=s*(1.+md.z);k_=vec4(1.,.93,.76,md.y);s*=smoothstep(1.6,5.,length(r));l*=smoothstep(1.6,5.,length(r));}
 vec3 f=normalize(c-eye),sd=normalize(cross(d,f));gl_Position=VP*vec4(c+sd*p.x*s+d*p.y*l,1.);}`,`in vec2 q;in vec4 k_;uniform vec4 md;out vec4 o;void main(){float r=dot(q,q);if(r>1.)discard;float a=k_.a;vec3 c=k_.rgb;if(md.x>.5){c=mix(c,md.x>1.5?vec3(.86,.55,.36):vec3(.35,.58,.85),smoothstep(.45,.62,r));if(length(q-vec2(-.3,.35))<.25)c=vec3(1.);}else a*=1.-r;o=vec4(c*a,a);}`,['p','i_']);
// rayons de l'aube et arc du coup de sabre
const pRy=prog('in vec3 p;in float a;uniform mat4 VP;out float v;void main(){v=a;gl_Position=VP*vec4(p,1.);}','in float v;uniform vec4 k;out vec4 o;void main(){o=vec4(k.rgb*k.a*v,0.);}',['p','a']);
const pAr=prog(N_+'in vec2 p;uniform mat4 VP;uniform vec4 A,B;out vec2 q;void main(){q=p;float a=mix(B.x,B.y,p.x),r=A.w*(1.+(p.y-.5)*.62*sin(3.14159*pow(p.x,.75)));vec3 c=A.xyz+vec3(sin(B.z)*cos(a)*r*.25,sin(a)*r,-cos(a)*r);gl_Position=VP*vec4(c,1.);}',N_+'in vec2 q;uniform vec4 B;out vec4 o;void main(){float e=abs(q.y-.5)*2.,h=1.-q.x;float n=ns(vec2(q.x*9.,q.y*22.));float a=smoothstep(1.,.72,e+.35*n*h)*smoothstep(0.,.12,q.x);vec3 c=mix(vec3(.10,.55,1.),vec3(.55,.95,1.),smoothstep(.9,.45,e));c=mix(c,vec3(1.),smoothstep(.55,.35,e+.3*(n-.5)));a*=B.w;o=vec4(c*a,a);}',['p']);
// --- maillages
const buf=(T_,d)=>{const b=gl.createBuffer();gl.bindBuffer(T_,b);gl.bufferData(T_,d,gl.STATIC_DRAW);return b},grid=(nx,ny,f)=>{const v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(...f(i/nx,j/ny));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;ix.push(a,b,d,a,d,c)}return[new Float32Array(v),new Uint32Array(ix)]};
const mk=(v,ix,n,ins)=>{const va=gl.createVertexArray();gl.bindVertexArray(va);buf(gl.ARRAY_BUFFER,v);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,n,gl.FLOAT,false,0,0);let c=0;if(ins){buf(gl.ARRAY_BUFFER,ins);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(1,1);c=ins.length/4}if(ix)buf(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bindVertexArray(null);return{va,n:ix?ix.length:v.length/n,c,ix:!!ix}};
const inst=(n,f)=>{let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647},a=[];for(let i=0;i<n;i++)a.push(...f(i/n,r));return new Float32Array(a)};
const go=(m,inv)=>{gl.bindVertexArray(m.va);if(m.c)m.ix?gl.drawElementsInstanced(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0,m.c):gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,m.n,m.c);else gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)};
let G=null;const mesh=()=>{if(G)return;G={};{const x=u=>{const a=u*2-1;return Math.sign(a)*(Math.abs(a)*55+a*a*70)};const[v,i]=grid(300,84,(u,t)=>[x(u),t]);G.w=mk(v,i,2)}{const[v,i]=grid(120,150,(u,t)=>[u*2-1,t]);const j=new Uint32Array(i.length);for(let k=0;k<i.length;k+=3){j[k]=i[k];j[k+1]=i[k+1];j[k+2]=i[k+2]}G.s=mk(v,j,2)}
 {const[v,i]=grid(10,7,(u,t)=>{const a=u*TAU,b=(t-.5)*PI;return[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]});G.b=mk(v,i,3,inst(1150,(k,r)=>k<.74?[(r()-.5)*170*(.3+.7*r()),r()<.6?.545+.05*r():.60+.10*r(),.007+.019*r()*r()+(r()<.10?.012:0),r()]:[(r()<.5?-1:1)*(.95+1.5*r()*r()),.02+.9*r(),.004+.017*r()*r(),1+r()]))}
 {const[v,i]=grid(9,6,(u,t)=>[u,t*TAU]);G.c=mk(v,i,2,inst(330,(k,r)=>[(r()-.5)*160*(.35+.65*r()),r()<.7?.555+.02*r():.60+.05*r(),.045+.085*r()*r(),r()]))}
 const Q=new Float32Array([-1,-1,1,-1,-1,1,1,1]);G.q=mk(Q,null,2);G.r=mk(Q,null,2,inst(620,(k,r)=>[r(),r(),r(),r()]));G.d=mk(Q,null,2,inst(420,(k,r)=>[r(),r(),r(),r()]));{const[v,i]=grid(40,8,(u,t)=>[u,t]);G.a=mk(v,i,2)}
 G.rv=gl.createVertexArray();gl.bindVertexArray(G.rv);G.rb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.rb);gl.bufferData(gl.ARRAY_BUFFER,9*6*4*4,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.FLOAT,false,16,12);gl.bindVertexArray(null)};
// profils : houle couchée, puis rouleau qui s'enroule
const A0=[1,0,.72,.05,.46,.17,.26,.38,.12,.60,.03,.78,-.03,.90,-.07,.97,-.11,1,-.20,.98,-.36,.90,-.62,.70,-.95,.42,-1.6,.12,-2.3,0],
 A1=[1.05,0,.52,.03,.14,.16,-.09,.41,-.12,.68,.02,.88,.27,.965,.52,.88,.68,.66,.64,.86,.46,1.05,.10,1.16,-.36,1.0,-1.0,.48,-2.1,0];
const set=(P,V,o={})=>{gl.useProgram(P.p);const u=P.u,F=FILM;u.VP&&gl.uniformMatrix4fv(u.VP,false,V);u.tm&&gl.uniform1f(u.tm,F.tm);u.wv&&gl.uniform4fv(u.wv,F.wv);u.ct&&gl.uniform4fv(u.ct,F.ct);u.sk&&gl.uniform4fv(u.sk,F.sky);u.eye&&gl.uniform3fv(u.eye,eye);u.ld&&gl.uniform3fv(u.ld,F.ld);u.fl&&gl.uniform1f(u.fl,F.fl);u.sn&&gl.uniform3fv(u.sn,F.sun);u['p0[0]']&&gl.uniform2fv(u['p0[0]'],A0);u['p1[0]']&&gl.uniform2fv(u['p1[0]'],A1);u.ol&&gl.uniform1f(u.ol,o.ol||0);return u};
const D1=[-.45,.62,.64],D2=[.05,.42,-.90];
FILM.d=(V,fov,asp)=>{mesh();const F=FILM,k=F.sky[0];F.tm=F.t%900;F.ld=norm(vmix(D1,D2,k));gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.CULL_FACE);
 {const u=set(pSea,V);go(G.s)}
 if(F.wv[1]>.5){for(const[P,m]of[[pWv,G.w],[pBl,G.b],[pCl,G.c]]){if(m!==G.w&&F.wv[2]<.08)continue;const K=m===G.c?[gl.FRONT,gl.BACK]:[gl.BACK,gl.FRONT];gl.enable(gl.CULL_FACE);gl.cullFace(K[0]);if(m===G.w)gl.disable(gl.CULL_FACE);set(P,V);go(m);gl.enable(gl.CULL_FACE);gl.cullFace(K[1]);set(P,V,{ol:F.ol||.0021});go(m)}gl.cullFace(gl.BACK)}
 gl.disable(gl.CULL_FACE);gl.depthFunc(gl.LEQUAL);const u=set(pSky,V),f=Math.tan(fov/2);gl.uniform3fv(u.cx,cam.x);gl.uniform3fv(u.cy,cam.y);gl.uniform3fv(u.cz,cam.z);gl.uniform3f(u.s,f*asp,f,0);go2(G.q);gl.depthFunc(gl.LESS);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK)};
const go2=m=>{gl.bindVertexArray(m.va);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
// couches transparentes
FILM.e=V=>{const F=FILM;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);
 if(F.ray>0){const S=vadd(eye,norm(F.sun),120),a=[],c=[F.ct[0],0,F.wv[0]];for(let i=0;i<9;i++){const x=(i-4)*5.2+1.5*sin(F.t*.2+i*2),w=.7+1.5*((i*37%10)/10),y0=2+13*((i*53%10)/10),A_=[S[0]*.25+c[0]*.75+(i-4)*.5,y0+9,-60],B_=[c[0]+x,-2,9],s=.35+.5*((i*29%10)/10);const L=[[A_[0]-.5,A_[1],A_[2],s*.9],[A_[0]+.5,A_[1],A_[2],s*.9],[B_[0]+w,B_[1],B_[2],0],[A_[0]-.5,A_[1],A_[2],s*.9],[B_[0]+w,B_[1],B_[2],0],[B_[0]-w,B_[1],B_[2],0]];for(const q of L)a.push(...q)}gl.bindVertexArray(G.rv);gl.bindBuffer(gl.ARRAY_BUFFER,G.rb);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(a));gl.useProgram(pRy.p);gl.uniformMatrix4fv(pRy.u.VP,false,V);gl.uniform4f(pRy.u.k,1,.74,.40,.34*F.ray);gl.drawArrays(gl.TRIANGLES,0,54)}
 const dr=(m,a)=>{const u=set(pDr,V);gl.uniform4f(u.md,...a);go(m)};if(F.rain>0)dr(G.r,[0,F.rain,1,0]);if(F.spr>0&&F.wv[2]>.3)dr(G.d,[1,1,F.spr,0]);if(F.dg>0)dr(G.r,[2,F.dg,F.dgl||0,F.dgy||0]);
 if(F.sl>0){gl.useProgram(pAr.p);gl.uniformMatrix4fv(pAr.u.VP,false,V);gl.uniform4fv(pAr.u.A,F.slA);gl.uniform4fv(pAr.u.B,F.slB);go(G.a)}gl.depthMask(true)};
};
