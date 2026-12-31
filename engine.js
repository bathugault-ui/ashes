// Petit moteur WebGL2 : formes rondes instanciées, ombres, contours cartoon, effets.
const $=i=>document.getElementById(i),cv=$('c');window.onerror=(m,f,l)=>{const e=$('err');if(e&&!e.textContent)e.textContent='Erreur : '+m+' ('+(f||'').split('/').pop()+':'+l+')'};
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl)$('err').textContent='Ton navigateur ne gère pas la 3D WebGL2.';
const {sin,cos,PI,abs,min,max,sqrt,atan2,hypot,floor}=Math,rnd=(a=1,b=0)=>b+Math.random()*(a-b),clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const angd=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
// --- matrices (colonnes)
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const trs=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{ // ordre Y * X * Z
 const a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);
 return new Float32Array([(c*e+d*b*f)*sx,a*f*sx,(-d*e+c*b*f)*sx,0,(-c*f+d*b*e)*sy,a*e*sy,(d*f+c*b*e)*sy,0,d*a*sz,-b*sz,c*a*sz,0,x,y,z,1])};
const xf=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
const norm=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t)=>{const z=norm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=norm(cross([0,1,0],z)),y=cross(z,x);return{m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]),x,y,z}};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);
// --- géométries
const lathe=(prof,seg)=>{const v=[],ix=[];prof.forEach(([r,y,nr,ny],i)=>{for(let j=0;j<=seg;j++){const a=j/seg*2*PI;v.push(r*sin(a),y,r*cos(a),nr*sin(a),ny,nr*cos(a));if(i&&j<seg){const k=(i-1)*(seg+1)+j,l=k+seg+1;ix.push(k,k+1,l,l,k+1,l+1)}}});return[v,ix]};
const G=[];
{const p=[];for(let i=0;i<=11;i++){const a=PI*i/11-PI/2;p.push([cos(a),sin(a),cos(a),sin(a)])}G.push(lathe(p,17))}
G.push(lathe([[0,-.5,0,-1],[.93,-.5,0,-1],[1,-.46,.7,-.7],[1,-.44,1,0],[1,.44,1,0],[1,.46,.7,.7],[.93,.5,0,1],[0,.5,0,1]],18));
G.push(lathe([[0,0,0,-1],[.95,0,0,-1],[1,.04,.8,-.5],[.62,.45,.9,.42],[.2,.9,.9,.42],[.1,.98,.6,.8],[0,1,0,1]],14));
{const v=[],ix=[],q=[-.5,-.42,-.36,.36,.42,.5],r=.14;for(let f=0;f<6;f++){const s=f&1?1:-1,ax=f>>1,b=v.length/6;for(let i=0;i<6;i++)for(let j=0;j<6;j++){const p=[0,0,0];p[ax]=s*.5;p[(ax+1)%3]=q[i];p[(ax+2)%3]=q[j];const c=p.map(x=>clamp(x,-.5+r,.5-r)),n=norm(p.map((x,k)=>x-c[k]));v.push(...c.map((x,k)=>x+n[k]*r),...n);if(i&&j){const d=b+i*6+j,c1=d-7,c2=d-6,c3=d-1;s>0?ix.push(c1,c3,c2,c2,c3,d):ix.push(c1,c2,c3,c2,d,c3)}}}G.push([v,ix])}
{const v=[],ix=[],A=24,B=10;for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){const a=i/A*2*PI,b=j/B*2*PI,c=1+.22*cos(b);v.push(c*sin(a),.22*sin(b),c*cos(a),cos(b)*sin(a),sin(b),cos(b)*cos(a));if(i&&j){const d=i*(B+1)+j;ix.push(d-B-2,d-1,d-B-1,d-B-1,d-1,d)}}G.push([v,ix])}
G.push([[-1,0,-1,0,1,0,-1,0,1,0,1,0,1,0,1,0,1,0,1,0,-1,0,1,0],[0,1,2,0,2,3]]);
// maillon de chaîne : anneau allongé le long de z
{const v=[],ix=[],A=12,B=6,t=.21;for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){const a=i/A*2*PI,b=j/B*2*PI,cy=sin(a)*.42,cz=cos(a)*.42+(cos(a)>0?.36:-.36)*min(1,abs(cos(a))*3),n=[sin(b),sin(a)*cos(b),cos(a)*cos(b)];v.push(n[0]*t,cy+n[1]*t,cz+n[2]*t,...n);if(i&&j){const d=i*(B+1)+j;ix.push(d-B-2,d-B-1,d-1,d-1,d-B-1,d)}}G.push([v,ix])}
// versions légères pour les grandes cartes : tige, boule, brin d'herbe
G.push(lathe([[1,-.5,1,0],[1,.5,1,0],[.98,.5,0,1],[0,.5,0,1]],8));
{const p=[];for(let i=0;i<=6;i++){const a=PI*i/6-PI/2;p.push([cos(a),sin(a),cos(a),sin(a)])}G.push(lathe(p,11))}
G.push(lathe([[1,0,.9,.4],[0,1,.6,.8]],4));
// encore plus légères pour les fleurs, perles et tiges
{const p=[];for(let i=0;i<=3;i++){const a=PI*i/3-PI/2;p.push([cos(a),sin(a),cos(a),sin(a)])}G.push(lathe(p,6))}
G.push(lathe([[1,-.5,1,0],[1,.5,1,0]],4));
// feuillage : des feuilles en écailles autour d'un noyau (les feuilles d'abord : l'ombre portée n'utilise qu'elles, avec leurs trous)
let sgd=7;const srg=()=>(sgd=(sgd*16807)%2147483647)/2147483647,GSH={};
const lfe=(v,ix,B,T,W,L,N)=>{const o=v.length/6,m=B.map((q,i)=>B[i]*.52+T[i]*.48);for(const[p,s]of[[B,0],[m,1],[T,0],[m,-1]])v.push(...p.map((q,i)=>q+W[i]*s*L),...N);ix.push(o,o+1,o+2,o,o+2,o+3,o,o+2,o+1,o,o+3,o+2)};
{const v=[],ix=[],n=92;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996,d=[r*cos(a),y,r*sin(a)],e=srg()*6.28,u=norm([-d[2],.001,d[0]]),w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],c=cos(e)*.8,s=sin(e)*.8-.35,t=norm([0,1,2].map(k=>u[k]*c+w[k]*s)),x=norm([d[1]*t[2]-d[2]*t[1],d[2]*t[0]-d[0]*t[2],d[0]*t[1]-d[1]*t[0]]),L=.40+srg()*.16,h=1.02+srg()*.14,j=norm([0,1,2].map(k=>d[k]+(srg()-.5)*.62));
 lfe(v,ix,d.map((q,k)=>q*.80-t[k]*L*.35),d.map((q,k)=>q*h+t[k]*L*.72),x,.17+srg()*.05,j)}GSH[12]=ix.length;
 const p=[];for(let i=0;i<=5;i++){const a=PI*i/5-PI/2;p.push([cos(a)*.86,sin(a)*.86,cos(a),sin(a)])}const[cv_,ci]=lathe(p,9),o=v.length/6;v.push(...cv_);ix.push(...ci.map(q=>q+o));G.push([v,ix])}
// étage de sapin : jupe d'aiguilles en dents
{const v=[],ix=[];for(const[R,y0,y1,n,ph]of[[1,.0,.62,13,0],[.70,.30,.98,10,.3]])for(let i=0;i<n;i++){const a=(i+ph)/n*2*PI+(srg()-.5)*.2,q=R*(.90+srg()*.2),d=[sin(a),0,cos(a)],x=[cos(a),0,-sin(a)],j=norm([d[0]+(srg()-.5)*.4,.75+(srg()-.5)*.5,d[2]+(srg()-.5)*.4]),o=v.length/6,w=2*PI/n*R*.62;
 v.push(d[0]*.04,y1,d[2]*.04,...j,d[0]*q*.72+x[0]*w,y0+.16,d[2]*q*.72+x[2]*w,...j,d[0]*q,y0-.05,d[2]*q,...j,d[0]*q*.72-x[0]*w,y0+.16,d[2]*q*.72-x[2]*w,...j);ix.push(o,o+2,o+1,o,o+3,o+2,o,o+1,o+2,o,o+2,o+3)}G.push([v,ix])}
// touffe d'herbe : lames fines et courbées
{const v=[],ix=[];for(let i=0;i<11;i++){const a=srg()*6.28,r=Math.sqrt(srg())*.5,x=cos(a)*r,z=sin(a)*r,h=.62+srg()*.42,b=srg()*6.28,l=.10+srg()*.20,w=.050+srg()*.018,dx=cos(b),dz=sin(b),o=v.length/6,n=[dx*.15,1,dz*.15];
 for(const[u,k]of[[0,1],[.55,.72]])for(const s of[-1,1])v.push(x+dx*l*u*u-dz*w*k*s,h*u,z+dz*l*u*u+dx*w*k*s,...n);v.push(x+dx*l,h,z+dz*l,...n);ix.push(o,o+1,o+3,o,o+3,o+2,o+2,o+3,o+4,o,o+3,o+1,o,o+2,o+3,o+2,o+4,o+3)}GSH[14]=0;G.push([v,ix])}
const SPH=0,CYL=1,CON=2,BOX=3,TOR=4,PLN=5,LNK=6,LCY=7,LSP=8,LCO=9,LPE=10,LTI=11,LFE=12,LSA=13,LGR=14;
// --- programmes
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f,at)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const AT=['p','n','a','b','c','d'];
const VS=`in vec3 p,n;in vec4 a,b,c,d;uniform mat4 VP,SM;uniform vec3 eye;uniform float ol,tm;uniform vec4 gb[8];out vec3 w,N,lp,col;out vec4 sp;flat out float code;flat out vec3 ic;
void main(){mat3 m=mat3(a.xyz,b.xyz,c.xyz);w=m*p+d.xyz;vec3 q=vec3(dot(a.xyz,a.xyz),dot(b.xyz,b.xyz),dot(c.xyz,c.xyz))+1e-7;N=normalize(m*(n/q));lp=p;col=vec3(a.w,b.w,c.w);code=d.w;ic=d.xyz;float pv=floor(d.w);
if(pv==13.){float g=sin(tm*1.1+d.x*.35+d.z*.27)*.65+sin(tm*2.3+d.x*.9+d.z*.4)*.25;w.x+=(g+.25)*.020*max(w.y,0.);w+=N*sin(tm*4.4+dot(p,vec3(13.,17.,11.))+d.x*3.)*.030*smoothstep(.88,1.08,length(p));}
else if(pv==14.){float H=length(b.xyz),y=p.y*p.y,g=sin(d.x*.42+d.z*.16-tm*1.55+sin(d.z*.33+tm*.3)*1.3)+.35*sin(tm*3.7+d.x*2.1+d.z*1.7);w.x+=(g*.30+.26)*H*y;w.z+=g*.09*H*y;col*=1.+.16*clamp(g,0.,1.)*p.y;
 for(int i=0;i<8;i++){vec4 B=gb[i];if(B.w<=0.)continue;vec2 q=d.xz-B.xy;float l=length(q)+.001,k=smoothstep(B.z,B.z*.25,l)*B.w;w.xz+=q/l*k*H*p.y*.95;w.y-=k*H*p.y*.62;}}
if(ol>0.){float D=distance(eye,w);w+=N*ol*(.6+D*.09);}gl_Position=VP*vec4(w,1.);if(ol>0.)gl_Position.z+=.0016*gl_Position.w;sp=SM*vec4(w+N*.06,1.);}`;
const FS=`in vec3 w,N,lp,col;in vec4 sp;flat in float code;flat in vec3 ic;uniform vec3 eye,sun,fog;uniform vec4 pl;uniform float ol,tm;uniform sampler2DShadow sh;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D solT,wmT,bmT;uniform vec4 gb[8];uniform vec4 wR;uniform vec2 uo;uniform vec4 bd;uniform float zo;uniform vec4 p2;uniform float hell,lava,arn;uniform int zn;uniform vec4 zA[18],zB[18];
float ea(float e,float x);
// sol du monde ouvert : herbe, chemins, dalles, eau, d'après la carte peinte (r chemin, g eau, b dalles, a fleurs)
float na(vec2 p){return texture(solT,p/vec2(24.,15.6)).a;}
// eau vivante : reflets du ciel, vaguelettes vers la rive, ronds autour des corps, éclats de soleil
vec3 eauV(vec3 c,vec2 g,float wa,float n1,vec3 k,float v){{float r=ns(g*vec2(.20,.46)+vec2(tm*.10,-tm*.05)*v)+.16*ns(g*vec2(.7,2.6)-tm*.14*v);c=mix(c,mix(c,k,.17),ea(.56,r));c=mix(c,mix(c,k,.26),ea(.70,r));}
 float e=abs(fract((wa-.5)*7.5-tm*.13*v+n1*.16)-.5)*2.;c=mix(c,k,(1.-ea(.15*(1.-smoothstep(.50,.78,wa)),e))*ea(.40,na(g*.9+vec2(tm*.02,0.)))*step(wa,.78)*.85);
 for(int i=0;i<8;i++){vec4 B=gb[i];if(B.w<=.4)continue;float l=length(g-uo-B.xy);if(l>2.6)continue;float r=fract(l*1.15-tm*1.1),f=1.-l/2.6;c=mix(c,k,(1.-ea(.10+.07*f,abs(r-.5)*2.))*f*.9);c=mix(c,k,(1.-ea(.10,abs(l-B.z*.62)))*.9);}
 vec2 q=g*.95,ci=floor(q),fi=fract(q)-.5;float a=h(ci+7.),t=fract(tm*.33*v+a*7.),s=sin(t*3.1416);vec2 o=(vec2(h(ci+1.),h(ci+2.))-.5)*.6;vec2 d=abs(fi-o);if(a>.70&&wa>.54){float R=.13*s;c=mix(c,vec3(1.),1.-ea(R,d.x*1.+d.y*3.8));c=mix(c,vec3(1.),1.-ea(R*.8,d.x*3.8+d.y));}
 return c;}
vec3 monde(vec2 g,vec4 T3){vec4 K=texture(wmT,(g-wR.xy)/wR.zw);float n1=T3.a-.5,n2=na(g*2.7+5.)-.5,e1=n1*.050+n2*.022;vec3 c=T3.rgb*1.25,ik=vec3(.10,.09,.15);
 float big=ns(g*.052+2.)+n1*.10;c*=mix(vec3(.90,.99,1.02),vec3(1.12,1.04,.84),ea(.52,big));c=mix(c,c*1.10,ea(.66,ns(g*.13+20.)+n2*.08));
 float fa=ea(.5,K.a+n1*.25);c=mix(c,mix(vec3(1.,.70,.80),vec3(1.,.86,.91),step(.0,n1)),fa*ea(.62,na(g*3.1+2.)));
 float pa=K.r+e1;if(pa>.44){vec3 di=mix(vec3(.80,.62,.43),vec3(.89,.72,.52),ea(.50,na(g*.55+3.)));di=mix(di,di*.84,ea(.70,na(g*2.2)));di=mix(di*1.12,di,ea(.525,pa));c=mix(c,c*.60,ea(.476,pa));c=mix(c,di,ea(.5,pa));}
 float pv=K.b+e1*.35;if(pv>.45){float ro=floor(g.y/1.15);vec2 b=vec2(g.x+mod(ro,2.)*.85,g.y),f=vec2(mod(b.x,1.7),mod(b.y,1.15));float id=h(vec2(floor(b.x/1.7),ro)),br=min(min(f.x,1.7-f.x),min(f.y,1.15-f.y));vec3 st=mix(vec3(.66,.66,.72),vec3(.80,.78,.79),floor(id*2.99)/2.);st=mix(st,st*.90,ea(.66,T3.a));st=mix(st*1.12,st,ea(.10,br));st=mix(vec3(.26,.24,.32),st,ea(.045,br));c=mix(c,ik,ea(.483,pv));c=mix(c,st,ea(.5,pv));}
 float wa=K.g+e1*.8;if(wa>.42){c=mix(c,vec3(.90,.80,.58),ea(.455,wa));c=mix(c,vec3(.72,.60,.42),ea(.480,wa));vec3 wc=mix(vec3(.30,.70,.84),vec3(.17,.52,.76),ea(.565,wa));wc=mix(wc,vec3(.11,.38,.64),ea(.68,wa));
  float fl=ns(vec2(g.x*.9+sin(g.y*.6+tm*.5)*.35,g.y*.75-tm*.55)),l=abs(fract(fl*2.6)-.5);wc=mix(wc,vec3(.80,.95,1.),(1.-ea(.045,l))*ea(.45,na(g*.7+tm*.03)));wc=eauV(wc,g,wa,n1,vec3(.88,.98,1.),1.);wc=mix(wc,vec3(.95,1.,1.),1.-ea(.530+.012*sin(tm*1.6+g.x*.8+g.y),wa));c=mix(c,ik,ea(.490,wa));c=mix(c,wc,ea(.5,wa));}
 return c;}
// neige : poudreuse, chemins tassés, dalles gelées, lac de glace
vec3 neige(vec2 g,vec4 T3){vec4 K=texture(wmT,(g-wR.xy)/wR.zw);float n1=T3.a-.5,n2=na(g*2.7+5.)-.5,e1=n1*.050+n2*.022;vec3 ik=vec3(.10,.10,.18);
 float big=ns(g*.045+2.)+n1*.12;vec3 c=mix(vec3(.86,.91,.99),vec3(.97,.98,1.),ea(.50,big));c=mix(c,vec3(.76,.83,.95),ea(.70,ns(g*.16+20.)+n2*.10)*.8);c=mix(c,vec3(1.),ea(.80,na(g*4.1+1.)));
 float fa=ea(.5,K.a+n1*.25);c=mix(c,vec3(.66,.86,.96),fa*ea(.60,na(g*2.3+2.)));
 float pa=K.r+e1;if(pa>.44){vec3 di=mix(vec3(.80,.74,.70),vec3(.86,.81,.77),ea(.50,na(g*.55+3.)));di=mix(di,vec3(.70,.63,.60),ea(.78,na(g*1.9)));di=mix(di,vec3(.96,.96,.98),ea(.72,ns(g*.5+11.)+n2*.12));di=mix(vec3(.70,.68,.74),di,ea(.530,pa));c=mix(c,vec3(.72,.78,.92),ea(.470,pa));c=mix(c,di,ea(.5,pa));}
 float pv=K.b+e1*.35;if(pv>.45){float ro=floor(g.y/1.15);vec2 b=vec2(g.x+mod(ro,2.)*.85,g.y),f=vec2(mod(b.x,1.7),mod(b.y,1.15));float id=h(vec2(floor(b.x/1.7),ro)),br=min(min(f.x,1.7-f.x),min(f.y,1.15-f.y));vec3 st=mix(vec3(.50,.54,.66),vec3(.62,.66,.76),floor(id*2.99)/2.);st=mix(st*1.14,st,ea(.10,br));st=mix(vec3(.24,.25,.36),st,ea(.045,br));st=mix(st,vec3(.93,.96,1.),ea(.60,ns(g*.32+7.)+n2*.3));c=mix(c,ik,ea(.483,pv));c=mix(c,st,ea(.5,pv));}
 float wa=K.g+e1*.8;if(wa>.42){c=mix(c,vec3(.78,.88,.98),ea(.455,wa));vec3 wc=mix(vec3(.72,.90,.97),vec3(.50,.77,.92),ea(.565,wa));wc=mix(wc,vec3(.36,.64,.86),ea(.70,wa));wc=mix(wc,wc*1.16,ea(.60,ns(g*vec2(.12,.5)+4.)));
  float cr=min(abs(ns(g*.62+9.)-.5)*1.7,abs(ns(g*1.15+31.)-.5)*2.4);wc=mix(vec3(.90,.97,1.),wc,ea(.011,cr));wc=mix(wc,vec3(.96,.99,1.),ea(.64,na(g*.8+3.))*.8);c=mix(c,ik*1.6,ea(.490,wa));c=mix(c,vec3(.95,.98,1.),ea(.500,wa));c=mix(c,wc,ea(.520,wa));}
 return c;}
// marais : mousse mauve, lys rouges, chemins de terre rose, eau de sang
vec3 marais(vec2 g,vec4 T3){vec4 K=texture(wmT,(g-wR.xy)/wR.zw);float n1=T3.a-.5,n2=na(g*2.7+5.)-.5,e1=n1*.050+n2*.022;vec3 ik=vec3(.09,.05,.10);
 float big=ns(g*.05+2.)+n1*.10;vec3 c=mix(vec3(.40,.35,.41),vec3(.52,.42,.45),ea(.50,big));c=mix(c,vec3(.31,.37,.37),ea(.60,ns(g*.15+20.)+n2*.10));c=mix(c,c*1.16,ea(.68,na(g*3.3+1.)));c=mix(c,c*.86,ea(.74,na(g*1.7+4.)));
 float fa=ea(.5,K.a+n1*.25);c=mix(c,mix(vec3(.76,.13,.17),vec3(.93,.27,.24),step(.0,n1)),fa*ea(.60,na(g*3.1+2.)));
 float pa=K.r+e1;if(pa>.44){vec3 di=mix(vec3(.55,.42,.43),vec3(.65,.51,.49),ea(.50,na(g*.55+3.)));di=mix(di,di*.84,ea(.70,na(g*2.2)));di=mix(di*1.12,di,ea(.525,pa));c=mix(c,c*.62,ea(.476,pa));c=mix(c,di,ea(.5,pa));}
 float pv=K.b+e1*.35;if(pv>.45){float ro=floor(g.y/1.15);vec2 b=vec2(g.x+mod(ro,2.)*.85,g.y),f=vec2(mod(b.x,1.7),mod(b.y,1.15));float id=h(vec2(floor(b.x/1.7),ro)),br=min(min(f.x,1.7-f.x),min(f.y,1.15-f.y));vec3 st=mix(vec3(.55,.50,.60),vec3(.69,.62,.70),floor(id*2.99)/2.);st=mix(st,vec3(.38,.44,.42),ea(.66,ns(g*.5+7.)+n2*.3));st=mix(st*1.12,st,ea(.10,br));st=mix(vec3(.22,.16,.25),st,ea(.045,br));c=mix(c,ik,ea(.483,pv));c=mix(c,st,ea(.5,pv));}
 float wa=K.g+e1*.8;if(wa>.42){c=mix(c,vec3(.44,.30,.34),ea(.455,wa));c=mix(c,vec3(.34,.20,.26),ea(.480,wa));vec3 wc=mix(vec3(.80,.20,.24),vec3(.60,.11,.18),ea(.565,wa));wc=mix(wc,vec3(.43,.06,.14),ea(.68,wa));
  float fl=ns(vec2(g.x*.9+sin(g.y*.6+tm*.3)*.35,g.y*.75-tm*.30)),l=abs(fract(fl*2.6)-.5);wc=mix(wc,vec3(1.,.50,.42),(1.-ea(.036,l))*ea(.56,na(g*.7+tm*.02)));
  vec2 ci=floor(g*.62),fi=fract(g*.62)-.5;float tt=tm*.42+h(ci+3.)*9.,ph=fract(tt);if(h(ci+floor(tt)*1.7)>.52){vec2 of=(vec2(h(ci+floor(tt)),h(ci+floor(tt)+5.))-.5)*.5;float rr=length(fi-of),R=.05+.10*min(1.,ph*1.6);if(ph<.70){wc=mix(wc,vec3(.95,.34,.36),1.-ea(R,rr));wc=mix(wc,vec3(1.,.80,.72),1.-ea(R*.3,length(fi-of-vec2(-.35,-.35)*R)));}else wc=mix(wc,vec3(1.,.66,.56),(1.-ea(.018,abs(rr-R-(ph-.7)*.5)))*(1.-ph)*3.3);}
  wc=eauV(wc,g,wa,n1,vec3(1.,.56,.50),.55);wc=mix(wc,vec3(1.,.74,.60),1.-ea(.530+.012*sin(tm*1.2+g.x*.8+g.y),wa));c=mix(c,ik,ea(.490,wa));c=mix(c,wc,ea(.5,wa));}
 return c;}
vec3 lvc(vec2 p){float q=ns(p*.9+vec2(tm*.12,-tm*.08))+.5*ns(p*2.3-tm*.2);return mix(mix(vec3(.2,.03,.05),vec3(.93,.2,.05),smoothstep(.5,.72,q)),vec3(1.,.8,.28),smoothstep(.88,1.12,q))*(1.+1.1*smoothstep(.7,1.15,q));}
// terres du roi : la même matière que le marais, éteinte et violette
vec3 cendre(vec2 g,vec4 T3){vec3 a=marais(g,T3);float l=dot(a,vec3(.35,.50,.15));a=mix(a,vec3(l)*vec3(.98,.78,1.22),.80);return a*.74;}
// un seul monde : les sols se mélangent par plaques aux frontières
vec3 unis(vec2 g,vec4 T3){vec3 b=texture(bmT,(g-wR.xy)/wR.zw).rgb;vec3 a=4.*b*(1.-b);float q=0.;if(max(a.r,max(a.g,a.b))>.0005)q=(ns(g*.17+40.)-.5)*.95+(ns(g*.55+9.)-.5)*.30+(T3.a-.5)*.16;vec3 k=b+a*q;vec3 c;float m=ea(.5,k.r),s=ea(.5,k.g),f=ea(.5,k.b);
 if(f>.999)return cendre(g,T3);if(m>.999&&f<.001)c=neige(g,T3);else if(s>.999&&f<.001)c=marais(g,T3);else{c=monde(g,T3);if(m>.001||k.r>.44){c=mix(c,c*vec3(.72,.80,.92),ea(.462,k.r)*step(.01,a.r));c=mix(c,neige(g,T3),m);}if(s>.001||k.g>.44){c=mix(c,c*vec3(.78,.66,.74),ea(.462,k.g)*step(.01,a.g));c=mix(c,marais(g,T3),s);}}
 if(f>.001)c=mix(c,cendre(g,T3),f);return c;}
// zones de danger peintes sur le sol et les ponts ; k 0 disque, 1 anneau, 2 ligne, 3 cône, 4 lave
vec3 zones(vec3 r,vec3 w){for(int i=0;i<zn;i++){vec4 A=zA[i],B=zB[i];vec2 q=w.xz-A.xy;float l=length(q);if(l>A.z+1.)continue;float s,p;
 if(A.w>3.5){float e=A.z*(.86+.2*ns(q*1.1+A.xy));s=l-e;if(s<.55){vec3 k=mix(vec3(.13,.05,.07),lvc(w.xz),smoothstep(.0,-.12,s));k=mix(k,vec3(1.,.85,.4),smoothstep(.12,.0,abs(s+.12))*.9);r=mix(r,k,smoothstep(.55,.35,s));}continue;}
 vec2 d=vec2(sin(B.y),cos(B.y));float a=dot(q,d);
 if(A.w<.5){s=l-A.z;p=l/A.z;}else if(A.w<1.5){s=max(l-A.z,B.x-l);p=(l-B.x)/(A.z-B.x);}else if(A.w<2.5){s=max(max(-a,a-A.z),abs(dot(q,vec2(d.y,-d.x)))-B.x);p=a/A.z;}else{float g=acos(clamp(a/max(l,.01),-1.,1.));s=max(l-A.z,(g-B.x)*l);p=l/A.z;}
 if(s>.06)continue;int bt=int(B.w+.5);if(bt==2&&A.w>.5&&A.w<1.5&&w.y>B.y+.6)continue;float hit=step(1.,B.z);vec3 k=bt==1?vec3(1.,.1,.07):bt==2?vec3(.12,.45,1.):bt==3?vec3(1.,.74,.1):vec3(.12,.86,.42);float f=bt==1?.42:.4;f+=.34*step(p,B.z);f=mix(f,.95,hit);k=mix(k,vec3(1.,.95,.8),hit);
 float ed=ea(-.11,s);k=mix(k,bt==1?vec3(1.,.62,.45):bt==2?vec3(.72,.9,1.):bt==3?vec3(1.,.95,.7):vec3(.75,1.,.82),ed);r=mix(r,k,max(f,ed*.95)*ea(-.03,-s)*(hit>.5?max(0.,1.-(B.z-1.)*5.):1.));}
 return r;}
// découpe le décor entre la caméra et un combattant, sauf ce qui est sous ses pieds
float ctk(vec3 w,vec3 c,float a,float b,float m){vec3 ep=c-eye;float t=dot(w-eye,ep)/dot(ep,ep);if(t>m||t<-.1||w.y<c.y-.93)return 0.;t=max(t,0.);float l=a+b*t;return smoothstep(l+.12,l,length(w-eye-ep*t))*smoothstep(m,m-.015,t);}
void main(){float pt=floor(code),g=fract(code);vec3 c=col;float D=distance(eye,w),fg=smoothstep(30.,130.,D)*.8;
if(pl.w>0.&&pt!=3.&&!(pt<1.&&fract(code)>.7&&fract(code)<.85)){float K=smoothstep(1.7,1.2,D)*step(pl.w,1.5);K=max(K,ctk(ic,pl.xyz,1.7,1.5,.985));ivec2 f=ivec2(gl_FragCoord.xy)&3;float b=float((f.x*5+f.y*10+(f.x^f.y)*3)&15)/16.;if(K>.5)discard;}
if(pt>18.5){ivec2 f=ivec2(gl_FragCoord.xy)&3;float b=float((f.x*5+f.y*10+(f.x^f.y)*3)&15)/16.;if(ol>0.||b>=g)discard;o=vec4(mix(c,vec3(1.),.35*(1.-abs(normalize(N).y))),1.);return;}
if(ol>0.){o=vec4(haze(c*.10+vec3(.018,.010,.032),w,eye,fog,1.),1.);return;}
vec3 n=normalize(N),v=normalize(eye-w);float sea=0.,gw=0.;
if(pt==1.){float s=sin(lp.y*12.+abs(lp.x)*5.+sin(lp.z*4.)*1.5);c=mix(c,c*vec3(.55,.36,.3),smoothstep(.5,.58,s)*smoothstep(.45,.1,lp.z));}
else if(pt==2.){c*=.84+.3*ns(lp.xy*4.+lp.z*5.+7.);}
else if(pt==3.){vec4 T3=texture(solT,(w.xz+(zo>4.5?uo:vec2(0.))-vec2(-12.,-6.5))/vec2(24.,15.6));c=T3.rgb*1.25;{vec2 ex=max(abs(w.xz-bd.xy)-bd.zw,0.);if(zo>4.5)c=unis(w.xz+uo,T3);else if(zo>3.5)c=marais(w.xz,T3);else if(zo>2.5)c=neige(w.xz,T3);else if(zo>1.5)c=monde(w.xz,T3);else if(zo>0.){float m=ns(w.xz*.115+3.)+.22*ns(w.xz*.9);vec3 cu=c*vec3(.98,.60,1.12);c=mix(c,mix(vec3(.10,.05,.13),cu,ea(.705,m)),ea(.690,m));c*=mix(.90,1.06,ea(.5,ns(w.xz*.06+9.)));}float od=smoothstep(.0,.8,max(ex.x,ex.y));c=mix(c,vec3(.02,.02,.035),od);gw*=1.-od;}}
else if(pt==4.){float t=lp.y*3.+w.x*.7;float s=ns(vec2(lp.x*22.+lp.z*22.,t));c*=.86+.26*s;c*=1.-.3*smoothstep(.78,.84,ns(vec2(lp.x*15.+lp.z*17.+9.,t*.8)));}
else if(pt==9.){ // papier des cloisons, éclairé par la lune
 vec2 q=lp.xy+.5;vec2 f=fract(q*vec2(4.,6.));float fr=max(step(f.x,.07)+step(.93,f.x),step(f.y,.055)+step(.945,f.y));fr=max(fr,step(q.y,.17));c=mix(vec3(.50,.62,1.05)*(.75+.5*q.y)*(.9+.2*ns(w.xy*3.)),vec3(.13,.07,.07),clamp(fr,0.,1.));gw=2.*(1.-clamp(fr,0.,1.));if(h(floor(q*vec2(4.,6.))+floor(w.x))>.93){c=mix(c,vec3(.03,.03,.09),1.-clamp(fr,0.,1.));gw=0.;}}
else if(pt==10.){ // panneau peint : vagues d'or, nuages
 vec2 q=w.xy;c=mix(vec3(.07,.10,.20),vec3(.16,.17,.30),smoothstep(.4,3.2,q.y));vec2 u=q*1.7;float d=1.;for(int i=0;i<3;i++){float rr=ceil((u.y-1.)*2.)+float(i),o2=mod(rr,2.)*.5,x=2.*(floor(u.x*.5-o2+.5)+o2);float dd=length(u-vec2(x,rr*.5));if(dd<1.){d=dd;break;}}
 float top=1.25+.45*sin(q.x*.9+1.)+.12*sin(q.x*2.7);if(q.y<top){c=mix(vec3(.05,.09,.20),vec3(.80,.60,.27),step(.72,fract(d*3.)));}if(abs(q.y-top)<.03)c=vec3(1.,.82,.42);
 for(int i=0;i<3;i++){float y=2.25+float(i)*.13;if(abs(q.y-y)<.022&&abs(fract(q.x*.21+float(i)*.06)-.5)<.17)c=vec3(.95,.76,.38);}}
else if(pt==11.){float s2=sin(lp.y*34.);c=mix(vec3(1.7,.72,.20),vec3(2.5,1.65,.80),smoothstep(.2,1.,dot(normalize(N),normalize(eye-w))));c*=.82+.18*s2;if(abs(lp.y)>.42)c=vec3(.05,.04,.06);gw=2.;}
else if(pt==12.){ // tissu suspendu, blason
 vec2 q=lp.xy;float fo=sin(lp.x*19.+w.x*3.)*.5+.5;c*=.72+.4*fo;float r=length((q-vec2(0.,.12))*vec2(1.,2.6));if(abs(r-.34)<.035||r<.09||abs(abs(q.x)-.44)<.018)c=vec3(.88,.66,.28)*(.8+.3*fo);float tr=.03*ns(vec2(lp.x*22.,w.x))+.05*step(.5,ns(vec2(lp.x*7.,w.x+3.)));if(q.y<-.5+tr)discard;}
else if(pt==5.){c=mix(c*1.12,c*.8,smoothstep(-.4,.7,lp.y));}
else if(pt==15.){ // mur de vagues en écailles, écume au bord
 vec2 u=w.xy*vec2(.62,.68)+vec2(.5,.12*sin(w.x*.55));float m=1.,k0=0.;for(int i=0;i<3;i++){float rr=ceil((u.y-1.)*2.)+float(i),o2=mod(rr,2.)*.5,x=2.*(floor(u.x*.5-o2+.5)+o2),dd=length(u-vec2(x,rr*.5));if(dd<1.){m=dd;k0=h(vec2(x,rr));break;}}
 float e_=max(fwidth(u.x)*1.2,.004);vec3 a=mix(vec3(.13,.33,.54),vec3(.20,.47,.70),floor(k0*2.99)/2.),b=vec3(.52,.82,.92);a=mix(a,b,smoothstep(.36-e_,.36+e_,m)*(1.-smoothstep(.43-e_,.43+e_,m))+smoothstep(.62-e_,.62+e_,m)*(1.-smoothstep(.69-e_,.69+e_,m)));a=mix(b,a,smoothstep(.20-e_,.20+e_,m));float fo=.87+.03*sin(atan(u.x,u.y)*9.+k0*9.);a=mix(a,vec3(.93,.98,.97),smoothstep(fo-e_,fo+e_,m));a=mix(a,vec3(.06,.08,.16),smoothstep(.975-e_,.975+e_,m)+(1.-smoothstep(.018,.018+e_,abs(m-fo))));c=a*mix(.80,1.06,smoothstep(0.,6.,w.y));}
else if(pt==6.){float s=ns(lp.xy*vec2(5.,5.)+lp.z*6.+w.y*.0);float q=ns(lp.zy*7.+3.);c=mix(c,c.brg*1.1,smoothstep(.52,.56,s));c=mix(c,vec3(.08,.05,.16),smoothstep(.66,.69,q));c+=smoothstep(.47,.5,s)*smoothstep(.54,.51,s)*.6;}
else if(pt==13.){float t=dot(n,sun)+.22*n.y;c=mix(c*vec3(.60,.63,.84),c,ea(.16,t));c=mix(c,c*vec3(1.17,1.15,1.03)+vec3(.030,.026,.0),ea(.80,t));}
else if(pt==14.){c=mix(c*vec3(.74,.80,.86),c,ea(.34,lp.y));c=mix(c,c*vec3(1.16,1.13,.98)+.02,ea(.70,lp.y));}
else if(pt==7.){float s=sin(lp.y*17.+ns(lp.xz*4.+lp.y*3.)*7.);c*=1.-.2*smoothstep(.72,.8,s);}
else if(pt==8.){float s=fract(lp.x*4.+.5);c*=.82+.3*h(vec2(floor(lp.x*4.+.5),floor(w.x+w.z)));c*=1.-.65*step(s,.07);c*=.92+.14*ns(vec2(lp.x*30.,lp.y*3.+lp.z*3.));}
float nl=dot(n,sun);vec3 q=sp.xyz*.5+.5;float S=1.;
if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){float t=1./2048.;S=0.;for(int i=0;i<4;i++)S+=texture(sh,vec3(q.xy+(vec2(i&1,i>>1)*1.4-.7)*t,q.z-.0014));S*=.25;}
S=smoothstep(.44,.56,S)*nuage(w);float lit=ea(.05,nl)*S;if(pt==13.)lit=S;if(pt==14.)lit=mix(1.-${GF(RG.ombresSol)},1.,S);
if(pt==3.)lit=mix(1.-${GF(RG.ombresSol)},1.,S);
vec3 L=mix(${GF(RG.ombre)}*mix(vec3(1.),rmA.rgb,.8)*(.90+.14*n.y),${GF(RG.jour)}*mix(vec3(1.),rmS,.35),lit);V_=v;P_=pt==2.?38.:26.;vec3 fl=lights(w,n,.06)*${GF(RG.feux)};vec3 r=c*(L*nu.rgb+fl*nu.a);
 if(pt==3.&&nu2.x>.01){vec2 wo=w.xz+uo;float wg=texture(wmT,(wo-wR.xy)/wR.zw).g,q1=ns(wo*.34+7.)+.10*ns(wo*1.7);float pd=step(wg,.42);r=mix(r,r*vec3(.80,.86,.94),nu2.x*pd*.8);float th=1.02-.27*nu2.x;r=mix(r,r*.55,ea(th-.012,q1)*pd);r=mix(r,vec3(.50,.66,.86)*nu.rgb+.05,ea(th,q1)*pd*.80);r=mix(r,vec3(.86,.95,1.)*(nu.rgb*.6+.4),ea(th+.05,q1)*pd*ea(.70,ns(wo*vec2(.55,1.9)+vec2(tm*.25,4.*ns(wo*.45))))*.6);
  vec2 gi=wo*1.25,ci=floor(gi),fi=fract(gi)-.5;float tt=tm*1.6+h(ci+3.)*9.,ph=fract(tt),kk=step(1.-.55*nu2.x,h(ci+floor(tt)*1.7));vec2 of=(vec2(h(ci+floor(tt)),h(ci+floor(tt)+5.))-.5)*.5;float rr=length(fi-of);r=mix(r,vec3(.90,.97,1.)*(nu.rgb*.5+.5),kk*(1.-ea(.022,abs(rr-ph*.26)))*(1.-ph)*.9);}
 if(pt!=3.){r+=smoothstep(.25,.32,gS)*c*.35;}
 if(gw>1.5)r=c;
 r=mix(r,c*(1.1+1.7*smoothstep(.8,.96,g)),g);if(pt==2.){vec3 R=reflect(-v,n);float hz=smoothstep(-.1,.25,R.y);r=c*mix(vec3(.15,.13,.18),vec3(.38,.41,.55),hz)*mix(.7,1.,S)+c*fl*.8;r+=gS*(.35+c)*1.5;r=mix(r,vec3(.9,1.,1.35),smoothstep(.93,.97,dot(R,sun))*S*.8);r=mix(r,c*(1.1+1.7*g),smoothstep(.0,.6,g));}
 if(zn>0&&n.y>.45&&w.y>-.6&&w.y<.2)r=zones(r,w);o=vec4(ton(r),1.);}`;
// ambiance de la salle : [teinte ambiante r,g,b, force des ombres de fenêtres], [teinte de la lune]
const NUG=new Float32Array(4),nuTx=(()=>{// ciel de nuages qui se répète tous les 115 m, et bruit de base
 const n=256,D=new Uint8Array(n*n*2);let s=4321;const R=()=>(s=(s*16807)%2147483647)/2147483647,L=[[6,1],[20,.30],[104,.07]].map(([m,a])=>[m,a,Float32Array.from({length:m*m},R)]);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let q=0;for(const[m,a,V]of L){const x=i/n*m,y=j/n*m,X=x|0,Y=y|0;let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const g=(p,r)=>V[(r%m)*m+p%m];q+=a*((g(X,Y)*(1-u)+g(X+1,Y)*u)*(1-v)+(g(X,Y+1)*(1-u)+g(X+1,Y+1)*u)*v)}D[(j*n+i)*2]=q/1.37*255;D[(j*n+i)*2+1]=R()*255}
 const t=gl.createTexture();gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,n,n,0,gl.RG,gl.UNSIGNED_BYTE,D);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.REPEAT);gl.activeTexture(gl.TEXTURE0);return t})(),CNU=new Float32Array([1,1,1,1]),CNU2=new Float32Array(4),RMA=new Float32Array([1,1,1,1]),RMS=new Float32Array([1,1,1]);
const LUMG=`vec3 ton(vec3 s){s=max(s,0.)*${GF(RG.exposition)};float l=dot(s,vec3(.3,.59,.11));s=max(mix(vec3(l),s,${GF(RG.couleurs)}),0.);vec3 h=.82+.18*(1.-exp(-(s-.82)/.18));return mix(s,h,step(.82,s));}
float ea(float e,float x){float w=max(fwidth(x)*.75,.0005);return smoothstep(e-w,e+w,x);}
uniform vec4 nug;// nuages : décalage du monde, force, temps
uniform sampler2D nuT;// g : bruit, r : nuages déjà dessinés
float nuage(vec3 w){if(nug.z<=0.)return 1.;vec2 p=w.xz-vec2(-.70,.42)*w.y+nug.xy+vec2(nug.w*1.15,nug.w*.38);return 1.-nug.z*smoothstep(.570,.596,texture(nuT,p/115.4,-8.).r);}
uniform vec4 rmA,nu,nu2;uniform vec3 rmS;uniform vec4 LP[12];uniform vec3 LC[12];uniform int nL;
float gobo(vec3 w,vec3 s){vec2 g=(w-s*(w.y/s.y)).xz;float u=g.x*.80-g.y*.50,v=g.x*.42+g.y*.90;float b=smoothstep(.20,.235,abs(fract(u/5.4+.12)-.5));vec2 f=abs(fract(vec2(u/.9,v/1.05))-.5);b*=1.-${GF(RG.grilleSol)}*smoothstep(.43,.455,max(f.x,f.y));return mix(1.-${GF(RG.ombresSol)}*rmA.w,1.,b);}
vec3 V_=vec3(0.,1.,0.),gS=vec3(0.);float P_=26.;
vec3 lights(vec3 w,vec3 n,float wr){vec3 s=vec3(0.);gS=vec3(0.);for(int i=0;i<nL;i++){vec3 d=LP[i].xyz-w;float L=length(d),a=1.-L/LP[i].w;if(a<=0.)continue;gS+=LC[i]*a*pow(max(dot(n,normalize(d/L+V_)),0.),P_);a*=a;float k=smoothstep(-wr,.22,dot(n,d/L));s+=LC[i]*a*k;}return s;}
uniform int nS;vec3 lightsD(vec3 w){vec3 s=vec3(0.);for(int i=nS;i<nL;i++){vec3 d=LP[i].xyz-w;float L=length(d),a=1.-L/LP[i].w;if(a<=0.)continue;a*=a;s+=LC[i]*a*smoothstep(-.06,.22,d.y/L);}return s;}
vec3 glint(vec3 w,vec3 n,vec3 v,float p){vec3 s=vec3(0.);for(int i=0;i<nL;i++){vec3 d=LP[i].xyz-w;float L=length(d),a=1.-L/LP[i].w;if(a<=0.)continue;s+=LC[i]*a*pow(max(dot(n,normalize(d/L+v)),0.),p);}return s;}
`;
const LPA=new Float32Array(48),LCA=new Float32Array(36),LPB=new Float32Array(48),LCB=new Float32Array(36);let LNB=0,LNS=0;const packL=t=>{let n=0;LNS=0;for(let i=0;i<12;i++){if(i===8)LNS=n;const r=LPA[i*4+3];if(r<.1||LPA[i*4+1]<-9)continue;const dx=LPA[i*4]-t[0],dz=LPA[i*4+2]-t[2];if(abs(dx)>r+(CW>CH?13:7)||dz>r+8||dz<-r-20)continue;LPB.set(LPA.subarray(i*4,i*4+4),n*4);LCB.set(LCA.subarray(i*3,i*3+3),n*3);n++}LNB=n},setL=u=>{gl.uniform1i(u.nL,LNB);if(u.nS)gl.uniform1i(u.nS,LNS);gl.uniform4fv(u.rmA,RMA);if(u.nug)gl.uniform4fv(u.nug,NUG);if(u.nuT)gl.uniform1i(u.nuT,14);if(u.nu)gl.uniform4fv(u.nu,CNU);if(u.nu2)gl.uniform4fv(u.nu2,CNU2);gl.uniform3fv(u.rmS,RMS);gl.uniform4fv(u['LP[0]'],LPB);gl.uniform3fv(u['LC[0]'],LCB)};
const AIRG=`uniform vec4 air;vec3 haze(vec3 r,vec3 w,vec3 e,vec3 fog,float k){vec3 d=w-e;float D=length(d);d/=D;float s=pow(max(dot(d,vec3(.691,.223,-.691)),0.),5.);vec3 f=mix(fog,air.rgb,s*.85);float a=smoothstep(30.,130.,D)*.8;a=max(a,(1.-exp(-max(D-6.,0.)*air.a))*exp(-max(w.y+1.,0.)*.13)*(.6+.6*s));return mix(r,f,min(a,.9)*k);}
`;
const FSA=FS.replace('// zones de danger',AIRG+LUMG+'// zones de danger'),P1=prog(VS,FSA.replace('if(pt==3.){vec2 ','if(false){vec2 '),AT),P1S=prog(VS,FSA.replace('float pt=floor(code)','float pt=3.').replace('lights(w,n,.06)','(texture(lmT,(w.xz-lmR.xy)/lmR.zw).rgb*2.5+lightsD(w))').replace('uniform sampler2D solT,wmT,bmT;','uniform sampler2D solT,wmT,bmT,lmT;uniform vec4 lmR;'),AT),P1N=(()=>{// décor sans découpe au pixel : l'iPhone peut alors ignorer tout ce qui est caché ; un objet qui masque le héros est retiré en entier avant le dessin
 const nn=(s,a,b)=>{if(!s.includes(a))throw Error('P1N '+a.slice(0,20));return s.replace(a,b)};let F=FSA.replace('if(pt==3.){vec2 ','if(false){vec2 ');F=nn(F,F.split('\n').find(l=>l.startsWith('if(pl.w>0.&&pt!=3.')),'');F=nn(F,F.split('\n').find(l=>l.startsWith('if(pt>18.5){')),'');F=nn(F,'if(q.y<-.5+tr)discard;','');
 let v=nn(VS,'void main(){','uniform vec4 pl;\n'+FS.split('\n').find(l=>l.startsWith('float ctk('))+'\nvoid main(){');v=nn(v,'sp=SM*vec4(w+N*.06,1.);','sp=SM*vec4(w+N*.06,1.);{float pt=floor(d.w),g=fract(d.w);if(pl.w>0.&&!(pt<1.&&g>.7&&g<.85)&&(ctk(d.xyz,pl.xyz,1.7,1.5,.985)>.5||pl.w<1.5&&distance(eye,d.xyz)<1.45))gl_Position=vec4(0.,0.,-3.,1.);}');return prog(v,F,AT)})(),PS=prog(`in vec3 p,n;in vec4 a,b,c,d;uniform mat4 VP;void main(){gl_Position=VP*vec4(mat3(a.xyz,b.xyz,c.xyz)*p+d.xyz,1.);}`,`void main(){}`,AT);
// le sol est peint une seule fois dans une grande texture, au chargement
const solTx=gl.createTexture(),SOLW=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096&&!((navigator.deviceMemory||8)<4)?4096:2560,SOLH=SOLW*.65|0,solP=prog(`in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,`in vec2 q;uniform int kd;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec4 vor(vec2 g){vec2 i=floor(g),f=fract(g);float a=9.,b=9.;vec2 id=vec2(0.),m=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 n=vec2(x,y),r=n+vec2(h(i+n),h(i+n+17.))*.76+.12-f;float d=dot(r,r);if(d<a){a=d;m=r;id=n;}}for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 n=id+vec2(x,y),r=n+vec2(h(i+n),h(i+n+17.))*.76+.12-f;if(dot(m-r,m-r)>1e-5)b=min(b,dot(.5*(m+r),normalize(r-m)));}return vec4(b,h(i+id+3.),sqrt(a),h(i+id+9.));}
// seuil net, lissé sur un seul point de l'image
float E(float e,float x){return smoothstep(e-.0045,e+.0045,x);}
float F(float e,float x,float k){k=min(k,2.);return smoothstep(e-.0045*k,e+.0045*k,x);}
float nsp(vec2 p,vec2 R){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(mod(i,R)),h(mod(i+vec2(1,0),R)),f.x),mix(h(mod(i+vec2(0,1),R)),h(mod(i+vec2(1,1),R)),f.x),f.y);}
vec4 vorp(vec2 g,vec2 R){vec2 i=floor(g),f=fract(g);float a=9.,b=9.;vec2 id=vec2(0.),m=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 n=vec2(x,y),k=mod(i+n,R),r=n+vec2(h(k),h(k+17.))*.76+.12-f;float d=dot(r,r);if(d<a){a=d;m=r;id=n;}}for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 n=id+vec2(x,y),k=mod(i+n,R),r=n+vec2(h(k),h(k+17.))*.76+.12-f;if(dot(m-r,m-r)>1e-5)b=min(b,dot(.5*(m+r),normalize(r-m)));}vec2 k=mod(i+id,R);return vec4(b,h(k+3.),sqrt(a),h(k+9.));}
const vec3 IK=vec3(.075,.060,.105);
vec3 planche(vec2 p,float W,float Lg,vec3 a,vec3 b){float k=floor(p.y/W),x=p.x+h(vec2(k,9.))*4.,n=floor(x/Lg),id=h(vec2(k,n));vec2 f=vec2(mod(x,Lg),p.y-k*W);vec3 c=mix(a,b,floor(id*3.99)/3.);
 // veines : deux ou trois traits fins qui ondulent
 for(int i=0;i<3;i++){float hh=h(vec2(id*91.+float(i),k)),y0=W*(.22+.26*float(i))+.035*sin(x*(1.1+hh)+hh*9.)+.02*sin(x*3.1+hh*20.);float on=F(.42,ns(vec2(x*.75+hh*40.,float(i)*7.+k)),26.);c=mix(c,c*.80,(1.-E(.011,abs(f.y-y0)))*on);}
 c=mix(c,c*1.12,F(.60,ns(vec2(x*.55+id*30.,p.y*1.7)),26.));
 float kn=length((f-vec2(Lg*(.2+.6*h(vec2(n,k+5.))),W*.52))*vec2(1.,1.7));if(h(vec2(n+3.,k))>.72){c=mix(c,c*.78,1.-E(.095,kn));c=mix(c,c*.62,1.-E(.045,kn));}
 c=mix(c*1.22,c,E(.062,f.y));float s=min(f.y,min(W-f.y+.02,min(f.x,Lg-f.x)));return mix(IK,c,E(.020,s));}
void main(){vec2 p=vec2(-12.,-6.5)+q*vec2(24.,15.6);vec3 c=vec3(1.);float gw=0.;
if(kd==0){vec2 b0=vec2(9.3,5.55)-abs(p-vec2(0.,.55));float in1=min(b0.x,b0.y),r=length(p-vec2(0.,.55)),A=atan(p.y-.55,p.x);
 if(in1>0.){vec2 g=vec2(p.x+9.3,p.y+5.);float row=floor(g.y/1.85),off=mod(row,2.)*1.86;vec2 f=vec2(mod(g.x+off,3.72),mod(g.y,1.85));float id=h(vec2(floor((g.x+off)/3.72),row));
  c=mix(vec3(.63,.64,.38),vec3(.71,.69,.43),step(.5,id));vec2 pf=vec2(p.x*.7+id*13.,p.y*2.0);float t1=ns(pf*1.5+ns(pf*.8)*2.);c=mix(c,c*1.09,F(.60,t1,16.));c=mix(c*.90,c,F(.27,t1,16.));
  {vec2 g3=p*vec2(1.7,4.1),ci=floor(g3);float hh=h(ci+31.);if(hh>.62){vec2 q3=fract(g3)-.5-(vec2(h(ci+3.),h(ci+5.))-.5)*.4;float l=(1.-smoothstep(.16,.36,abs(q3.x)))*.055;c=mix(c,hh>.82?c*1.20:c*.74,1.-F(l,abs(q3.y+q3.x*(hh-.8)*.5),3.5));}}
  // blason peint, usé par les combats
  float wn=F(.50,ns(p*1.9+7.)+.30*ns(p*6.)-.12,14.);vec3 lq=vec3(.78,.25,.20),au=vec3(.96,.74,.30);float rg=max(1.-E(.075,abs(r-3.05)),1.-E(.026,abs(r-2.80))),tm=0.;for(int k=0;k<3;k++){float t=mod(A+r*.62+float(k)*2.0944,6.2832);tm=max(tm,min(E(.0,t*r)*E(.0,(1.12-t)*r),E(.32,r)*(1.-E(2.55,r))));}tm=max(tm,1.-E(.24,r));
  c=mix(c,mix(c,lq,.72),tm*wn);c=mix(c,au,rg*(.35+.65*wn));
  for(int k=0;k<6;k++){vec2 z=p-vec2(h(vec2(float(k),1.))*15.-7.5,h(vec2(float(k),2.))*8.-3.5);float an=h(vec2(float(k),3.))*3.1;z=vec2(z.x*cos(an)+z.y*sin(an),-z.x*sin(an)+z.y*cos(an));float l=.5+.6*h(vec2(float(k),4.)),w=.022*(1.-pow(min(abs(z.x)/l,1.),2.)),y=abs(z.y+.05*sin(z.x*2.));if(abs(z.x)<l){c=mix(c,c*1.25,1.-E(w+.016,y));c=mix(c,IK,1.-E(w,y));}}
  float bd=min(f.y,1.85-f.y),x3=abs(fract(p.x*2.6)-.5)/2.6;c=mix(vec3(.17,.17,.33),c,E(.105,bd));c=mix(c,vec3(.93,.72,.32),1.-E(.050,x3+abs(bd-.045)));c=mix(c,IK,1.-E(.012,abs(bd-.107)));c=mix(IK,c,E(.012,bd));c=mix(IK,c,E(.016,min(f.x,3.72-f.x)));
  c=mix(IK,c,E(.02,in1));}
 else c=planche(p,.62,3.7,vec3(.50,.28,.19),vec3(.62,.37,.25));
}else if(kd==1){vec4 v=vor(p*.80+ns(p*.6)*.35);v.x/=.80;c=mix(vec3(.47,.49,.59),vec3(.59,.61,.70),floor(v.y*2.99)/2.);
 c=mix(c,c*1.10,F(.60,ns(p*1.7+v.w*9.),12.));c=mix(c*.90,c,F(.30,ns(p*2.1+v.y*7.),12.));c=mix(c*1.16,c,E(.085,v.x));c=mix(IK,c,E(.036,v.x));
 if(abs(p.y-.6)<1.55){vec2 g=vec2(p.x+(p.y>.6?.0:1.05),p.y+.95);vec2 f=vec2(mod(g.x,2.1),mod(g.y,1.55));float id=h(vec2(floor(g.x/2.1),floor(g.y/1.55)+40.));vec3 a=mix(vec3(.64,.63,.67),vec3(.74,.72,.73),floor(id*2.99)/2.);a=mix(a,a*1.07,F(.60,ns(p*1.5+id*9.),12.));a=mix(a*.92,a,F(.30,ns(p*1.7+id*5.),12.));float b=min(min(f.x,2.1-f.x),min(f.y,1.55-f.y));a=mix(vec3(.84,.83,.85),a,E(.070,b));c=mix(IK,a,E(.030,b));
  if(id>.66){vec2 z=f-vec2(1.05,.78);float cr=abs(z.y+.18*sin(z.x*3.+id*9.)+.07*sin(z.x*11.));c=mix(c,IK,(1.-E(.012,cr))*step(abs(z.x),.62)*E(.07,b));}}
 float fl=ns(p*.62+9.)+.10*ns(p*2.2)-.17*smoothstep(3.2,1.2,abs(p.y-1.));float fe=F(.715,fl,3.);vec3 w=mix(vec3(.30,.40,.62),vec3(.42,.55,.78),F(.55,ns(vec2(p.x*.9+p.y*.6,p.y*3.4)),16.));c=mix(c,IK,F(.694,fl,3.));c=mix(c,w,fe);
 float ms=-.06+ns(p*.75+11.)+.24*ns(p*3.6)+.07*ns(p*11.),mk=1.-fe;c=mix(c,IK,F(.748,ms,1.)*mk);c=mix(c,mix(vec3(.30,.46,.30),vec3(.42,.60,.36),F(.52,ns(p*3.3+3.),12.)),F(.760,ms,4.)*mk);
}else if(kd==2){c=planche(p,.62,3.4,vec3(.47,.25,.21),vec3(.57,.33,.26));vec2 t=vec2(p.x,p.y-.6);float b=min(2.05-abs(t.y),10.9-abs(t.x));
 if(b>-.03){vec3 au=vec3(.98,.76,.32),k=mix(vec3(.16,.44,.46),vec3(.19,.50,.51),F(.52,ns(p*1.4),14.));vec2 d=vec2(mod(t.x,1.5)-.75,mod(t.y+.75,1.5)-.75);float dm=(abs(d.x)+abs(d.y))*.7071;if(b>.55){k=mix(vec3(.12,.34,.38),k,E(.255,dm));k=mix(k,au,1.-E(.024,abs(dm-.368)));k=mix(k,au,1.-E(.072,dm));}k=mix(vec3(.17,.18,.36),k,E(.21,b));k=mix(k,au,1.-E(.060,abs(b-.30)));k=mix(k,au,1.-E(.012,abs(b-.45)));c=mix(IK,k,E(.022,b));}
}else if(kd==3){float d=4.05-abs(p.y-1.1);
 if(d>0.){c=planche(p.yx,.62,9.,vec3(.58,.37,.29),vec3(.68,.45,.34));float br=abs(d-.35);vec3 au=vec3(.98,.76,.32);c=mix(mix(vec3(.62,.15,.16),au,1.-E(.075,(abs(fract(p.x*.8)-.5)/.8+br)*.7071)),c,E(.17,br));c=mix(c,IK,1.-E(.014,abs(br-.17)));c=mix(IK,c,E(.03,d));}
 else{c=vec3(.10,.19,.40);vec2 u=p*1.05;float m=1.;for(int i=0;i<3;i++){float rr=ceil((u.y-1.)*2.)+float(i),o2=mod(rr,2.)*.5,x=2.*(floor(u.x*.5-o2+.5)+o2),dd=length(u-vec2(x,rr*.5));if(dd<1.){m=dd;break;}}float s=abs(fract(m*3.)-.5)/3.;c=mix(c,vec3(.22,.38,.66),F(.115,s,1.));c=mix(c*.55,c,F(-.55,-d-.9*0.+0.-1.05,30.)*0.+step(.5,-d));}
}else if(kd==5){ // lande maudite : motif qui se répète sans couture (24 x 15.6 m)
 const float U=1./1.2;vec2 R=vec2(20.,13.),g=p*U;
 c=mix(vec3(.40,.57,.50),vec3(.49,.67,.54),F(.54,nsp(g*1.,R)*.7+.3*nsp(g*3.,R*3.),2.));c=mix(c*.86,c,F(.32,nsp(g*2.,R*2.),2.));
 {vec2 q3=g*4.,ci=floor(q3),cm=mod(ci,R*4.);float hh=h(cm+3.);if(hh>.60){vec2 z=fract(q3)-.5-(vec2(h(cm+7.),h(cm+8.))-.5)*.4;float s=0.;for(int i=-1;i<2;i++){float fi=float(i);s=max(s,1.-F(.045*(1.-smoothstep(-.18,.22,-z.y)),abs(z.x-fi*.12-fi*(-z.y+.2)*.28),2.));}s*=step(-.22,z.y)*step(z.y,.18);c=mix(c,hh>.8?c*1.28:c*.66,s);}}
 vec4 v=vorp(g*1.,R);v.x*=1.2;if(v.y>.63){float in2=v.x-.10-.05*nsp(g*5.,R*5.);vec3 s=mix(vec3(.58,.59,.72),vec3(.70,.70,.82),floor(v.w*2.99)/2.);s=mix(s,s*1.10,F(.60,nsp(g*3.,R*3.),2.));s=mix(s*1.18,s,E(.055,in2));c=mix(c,IK,E(-.026,in2));c=mix(c,s,E(.0,in2));}
}else if(kd==7){ // prairie : motif sans couture (24 x 15.6 m), le bruit va dans la transparence
 const float U=1./1.2;vec2 R=vec2(20.,13.),g=p*U;c=mix(vec3(.45,.66,.32),vec3(.53,.74,.37),F(.54,nsp(g*1.,R)*.7+.3*nsp(g*3.,R*3.),2.));c=mix(c*.90,c,F(.32,nsp(g*2.,R*2.),2.));
 {vec2 q3=g*4.,ci=floor(q3),cm=mod(ci,R*4.);float hh=h(cm+3.);if(hh>.56){vec2 z=fract(q3)-.5-(vec2(h(cm+7.),h(cm+8.))-.5)*.4;float s=0.;for(int i=-1;i<2;i++){float fi=float(i);s=max(s,1.-F(.045*(1.-smoothstep(-.18,.22,-z.y)),abs(z.x-fi*.12-fi*(-z.y+.2)*.28),2.));}s*=step(-.22,z.y)*step(z.y,.18);c=mix(c,hh>.78?c*1.22:c*.74,s);}}
 {vec2 q3=g*1.5,ci=floor(q3),cm=mod(ci,R*1.5);float hh=h(mod(ci,vec2(30.,19.5))+51.);if(hh>.80){vec2 z=(fract(q3)-.5-(vec2(h(ci+1.),h(ci+2.))-.5)*.5)*.8;float a=atan(z.y,z.x),r=length(z);float fl=1.-F(.060+.030*cos(a*5.),r,2.);vec3 k=hh>.93?vec3(1.,.84,.35):hh>.86?vec3(1.):vec3(.98,.66,.78);c=mix(c,IK,1.-F(.078+.030*cos(a*5.),r,2.));c=mix(c,k,fl);c=mix(c,vec3(.95,.60,.15),1.-F(.026,r,2.));}}
 gw=.5*nsp(g*2.,R*2.)+.32*nsp(g*5.,R*5.)+.18*nsp(g*11.,R*11.);
}else if(kd==6){ // arène : dalles claires, grand emblème bleu nuit et or
 vec2 z=p-vec2(0.,1.3);float r=length(z),A=atan(z.y,z.x);vec3 au=vec3(1.,.76,.30),nu=vec3(.21,.25,.44),nu2=vec3(.29,.35,.58);vec2 g=vec2(p.x+(mod(floor((p.y+6.5)/1.95),2.))*1.5,p.y+6.5),f=vec2(mod(g.x,3.),mod(g.y,1.95));float id=h(floor(vec2(g.x/3.,g.y/1.95))+7.);
 c=mix(vec3(.78,.71,.60),vec3(.88,.81,.69),floor(id*2.99)/2.);c=mix(c,c*1.06,F(.60,ns(p*1.5+id*9.),12.));c=mix(c*.91,c,F(.30,ns(p*1.7+id*5.),12.));float b=min(min(f.x,3.-f.x),min(f.y,1.95-f.y));c=mix(vec3(.96,.92,.82),c,E(.075,b));c=mix(IK,c,E(.028,b));
 if(id>.72){vec2 q3=f-vec2(1.5,.95);float cr=abs(q3.y+.2*sin(q3.x*2.6+id*9.)+.07*sin(q3.x*10.));c=mix(c,IK,(1.-E(.012,cr))*step(abs(q3.x),.9)*E(.07,b));}
 float wn=F(.36,ns(p*1.8+7.)+.28*ns(p*6.),14.),ring1=E(3.0,r)*(1.-E(4.05,r)),sg=A/6.28318*24.,k=step(.5,fract(sg)),em=0.;vec3 ce=mix(nu,nu2,k);
 for(int j=0;j<3;j++){float t=mod(A+r*.55+float(j)*2.0944,6.2832);em=max(em,E(0.,t*r)*E(0.,(1.05-t)*r)*E(.55,r)*(1.-E(2.45,r)));}em=max(em,1.-E(.34,r));
 float glo=max(max(1.-E(.045,abs(r-3.0)),1.-E(.060,abs(r-4.05))),max(1.-E(.026,abs(r-2.72)),1.-E(.026,abs(r-4.28))));c=mix(c,ce,ring1*wn);c=mix(c,nu,em*wn);c=mix(c,au,glo*(.35+.65*wn));
 float bx=min(11.55-abs(p.x),min(p.y+5.55,8.75-p.y));if(bx<1.05){vec3 w=planche(abs(p.x)>10.4?p.yx:p,.35,3.,vec3(.56,.16,.15),vec3(.66,.20,.17));c=mix(w,c,E(1.0,bx));c=mix(c,au,1.-E(.05,abs(bx-1.0)));c=mix(c,IK,1.-E(.014,abs(bx-1.055)));c=mix(c,IK,1.-E(.014,abs(bx-.945)));c=mix(IK,c,E(.03,bx));}
}else if(kd==8){ // forteresse : planches sombres, tapis rouge et or
 c=planche(p,.62,3.6,vec3(.33,.27,.40),vec3(.42,.34,.48));vec3 au=vec3(.98,.74,.32),ro=mix(vec3(.60,.13,.19),vec3(.68,.17,.22),F(.52,ns(p*1.5),14.));vec2 t=vec2(p.x,p.y-1.1);float b=max(min(1.55-abs(t.x),7.6-abs(t.y)),min(8.6-abs(t.x),1.75-abs(t.y)));
 if(b>-.03){vec3 k=ro;vec2 d=vec2(mod(t.x+.7,1.4)-.7,mod(t.y+.7,1.4)-.7);float r=length(d);if(b>.5){for(int j=0;j<3;j++){float a=float(j)*2.0944;vec2 q3=d-vec2(sin(a),-cos(a))*.17;k=mix(k,vec3(.42,.08,.16),1.-E(.125,length(q3)));}k=mix(k,vec3(.42,.08,.16),1.-E(.022,abs(r-.42)));}k=mix(vec3(.24,.12,.26),k,E(.20,b));k=mix(k,au,1.-E(.055,abs(b-.28)));k=mix(k,au,1.-E(.012,abs(b-.42)));c=mix(IK,k,E(.022,b));}
}else if(kd==9){ // citerne : dalles bleues, rigoles et flaques
 vec2 g=vec2(p.x+mod(floor((p.y+6.5)/1.3),2.)*.95,p.y+6.5),f=vec2(mod(g.x,1.9),mod(g.y,1.3));float id=h(floor(vec2(g.x/1.9,g.y/1.3))+13.);c=mix(vec3(.36,.47,.58),vec3(.47,.59,.68),floor(id*2.99)/2.);c=mix(c,c*1.08,F(.60,ns(p*1.5+id*9.),12.));c=mix(c*.90,c,F(.30,ns(p*1.7+id*5.),12.));float b=min(min(f.x,1.9-f.x),min(f.y,1.3-f.y));c=mix(c*1.22,c,E(.07,b));c=mix(IK,c,E(.030,b));
 float ms=-.05+ns(p*.7+31.)+.24*ns(p*3.6);c=mix(c,IK,F(.735,ms,1.));c=mix(c,vec3(.27,.50,.45),F(.748,ms,3.));
 float fl=ns(p*.5+19.)+.10*ns(p*2.2);vec3 w=mix(vec3(.16,.42,.62),vec3(.26,.58,.76),F(.55,ns(vec2(p.x*.9+p.y*.6,p.y*3.4)),16.));c=mix(c,IK,F(.660,fl,3.));c=mix(c,w,F(.678,fl,3.));c=mix(c,vec3(.80,.95,1.),(1.-E(.012,abs(fl-.700)))*step(.45,ns(p*2.3)));
}else if(kd==10){ // salle du trône : vagues gravées autour d'un cercle d'or
 vec2 z=p-vec2(0.,1.6);float r=length(z);vec3 au=vec3(1.,.77,.32);c=mix(vec3(.24,.27,.42),vec3(.32,.35,.52),F(.5,ns(p*.9+3.),18.));
 {vec2 u=p*1.05;float m=1.,k0=0.;for(int i=0;i<3;i++){float rr=ceil((u.y-1.)*2.)+float(i),o2=mod(rr,2.)*.5,x=2.*(floor(u.x*.5-o2+.5)+o2),dd=length(u-vec2(x,rr*.5));if(dd<1.){m=dd;k0=h(vec2(x,rr));break;}}float s=abs(fract(m*3.)-.5)/3.;vec3 a=mix(vec3(.16,.27,.46),vec3(.20,.36,.56),floor(k0*2.99)/2.);a=mix(a,vec3(.38,.66,.80),F(.115,s,1.));a=mix(a,IK,1.-E(.02,abs(m-.985)));c=mix(c,a,1.);}
 float wn=F(.34,ns(p*1.8+7.)+.28*ns(p*6.),14.);if(r<3.2){vec3 k=mix(vec3(.13,.16,.30),vec3(.17,.21,.38),F(.5,ns(p*1.7),14.));for(int j=0;j<3;j++){float A=atan(z.y,z.x),t=mod(A+r*.75+float(j)*2.0944,6.2832);k=mix(k,vec3(.42,.80,.92),E(0.,t*r)*E(0.,(.95-t)*r)*E(.5,r)*(1.-E(2.55,r))*wn);}k=mix(k,vec3(.42,.80,.92),(1.-E(.30,r)));c=k;}
 float glo=max(max(1.-E(.06,abs(r-3.2)),1.-E(.022,abs(r-2.88))),1.-E(.022,abs(r-3.46)));c=mix(c,au,glo*(.35+.65*wn));
 float bx=min(11.55-abs(p.x),min(p.y+4.9,8.75-p.y));if(bx<.95){vec3 w=planche(abs(p.x)>10.5?p.yx:p,.32,3.,vec3(.40,.13,.20),vec3(.48,.17,.24));c=mix(w,c,E(.90,bx));c=mix(c,au,1.-E(.045,abs(bx-.90)));c=mix(c,IK,1.-E(.014,abs(bx-.955)));c=mix(IK,c,E(.03,bx));}
}else{vec4 v=vor(p*.66+ns(p*.8)*.45);v.x/=.66;c=mix(vec3(.36,.33,.41),vec3(.46,.42,.50),floor(v.y*2.99)/2.);c=mix(c,c*1.11,F(.60,ns(p*1.6+v.w*9.),12.));c=mix(c*.88,c,F(.30,ns(p*1.5+v.y*5.),12.));c=mix(c*1.18,c,E(.105,v.x));
 vec2 z=p-vec2(0.,1.1);float r=length(z),A=atan(z.y,z.x),wn=F(.40,ns(p*1.6+7.)+.28*ns(p*6.)-.1,14.);vec3 au=vec3(1.,.76,.30);float a8=6.28318/8.,t=abs(fract(A/a8)-.5)*a8*r;float g=max(max(1.-E(.09,abs(r-4.35)),1.-E(.03,abs(r-4.02))),1.-E(.045,abs(r-1.05)));if(r>1.05&&r<4.02)g=max(g,1.-E(.045,abs(t-(.5-.5*pow((r-1.05)/2.97,.7))*a8*r)));c=mix(c,au,g*(.30+.70*wn));
 float hot=F(.46,ns(p*.45+21.),40.),e=v.x;c=mix(IK,c,E(.052,e));c=mix(c,vec3(1.18,.42,.08),(1.-E(.040,e))*hot);c=mix(c,vec3(1.25,.95,.38),(1.-E(.017,e))*hot);
}
o=vec4(clamp(c/1.25,0.,1.),kd==7?gw:0.);}`,['p']),solF=gl.createFramebuffer(),solV=gl.createVertexArray();
{const vb=gl.createBuffer();gl.bindVertexArray(solV);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
 gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,solTx);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(SOLW))+1,gl.RGBA8,SOLW,SOLH);const P=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);P(gl.TEXTURE_WRAP_S,gl.REPEAT);P(gl.TEXTURE_WRAP_T,gl.REPEAT);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.bindFramebuffer(gl.FRAMEBUFFER,solF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,solTx,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
// lumières fixes du sol, calculées une fois par salle
const bmTx=gl.createTexture(),WMO=[0,0];gl.activeTexture(gl.TEXTURE13);gl.bindTexture(gl.TEXTURE_2D,bmTx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));const wmTx=gl.createTexture(),WMR=[-104,-104,208,208];gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,wmTx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.activeTexture(gl.TEXTURE0);const lmTx=gl.createTexture();let LMR=[-13,-7.5,26,17.6];
const bakeL=(L,R)=>{LMR=R;const W=R[2]>300?788:R[2]>30?384:208,H=Math.round(W*R[3]/R[2]),D=new Uint8Array(W*H*4),A=new Float32Array(W*H*3);for(const[x,y,z,rad,c]of L){const x0=max(0,floor((x-rad-R[0])/R[2]*W)),x1=min(W-1,Math.ceil((x+rad-R[0])/R[2]*W)),z0=max(0,floor((z-rad-R[1])/R[3]*H)),z1=min(H-1,Math.ceil((z+rad-R[1])/R[3]*H));for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const dx=x-(R[0]+(i+.5)/W*R[2]),dz=z-(R[1]+(j+.5)/H*R[3]),l=hypot(dx,y,dz);let a=1-l/rad;if(a<=0)continue;let k=clamp((y/l+.06)/.28,0,1);k=k*k*(3-2*k)*a*a;const o=(j*W+i)*3;A[o]+=c[0]*k;A[o+1]+=c[1]*k;A[o+2]+=c[2]*k}}
 for(let i=0;i<W*H;i++){for(let k=0;k<3;k++)D[i*4+k]=min(255,A[i*3+k]/2.5*255);D[i*4+3]=255}gl.activeTexture(gl.TEXTURE11);gl.bindTexture(gl.TEXTURE_2D,lmTx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.activeTexture(gl.TEXTURE0)};
let FBD=[0,1.3,11.6,7.7],FZO=0;const paintFloor=kd=>{gl.bindFramebuffer(gl.FRAMEBUFFER,solF);gl.viewport(0,0,SOLW,SOLH);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.useProgram(solP.p);gl.uniform1i(solP.u.kd,kd);gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindVertexArray(solV);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,solTx);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)};
const PQ=prog(`in vec2 p;in vec3 a,b,c;in vec4 d;in vec2 e;uniform mat4 VP;out vec2 q;out vec4 k;flat out vec2 t;void main(){q=p;k=d;t=e;float tz=e.x>9.99&&e.x<11.?1.+(e.x-10.)*p.y:1.;gl_Position=VP*vec4(a+b*p.x*tz+c*p.y,1.);}`,
`in vec2 q;in vec4 k;flat in vec2 t;uniform sampler2D at;uniform float tm;out vec4 o;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float N2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(q),A=0.,m=1.;vec3 c=k.rgb;float an=atan(q.y,q.x);int T=int(t.x);
if(T==0){A=pow(max(1.-r,0.),2.);m=.3;c*=1.25;}
else if(T==1){float s=an*2.0690,i=floor(s),f=abs(fract(s)-.5)*2.,h=fract(sin(i*12.9+k.r*7.+k.b*3.)*43758.5);float e=mix(.34,.5+.5*h,pow(1.-f,2.4));float x=r/e;A=1.-smoothstep(.97,1.03,x);c=mix(vec3(1.9,1.8,1.6),c*1.5,smoothstep(.42,.66,x));c=mix(c,k.rgb*.35,smoothstep(.86,.92,x));}
else if(T==2){float th=t.y;A=smoothstep(1.,.96,r)*smoothstep(.98-th,1.-th*.6,r);m=.6;}
else if(T==13){float th=max(t.y,.02),g=an*6.;float w=th*(1.+1.6*N2(vec2(g,t.y*9.)));float b=(1.-r)/w;A=smoothstep(0.,.06,1.-r)*smoothstep(1.,.35,b+.5*N2(vec2(g*3.,r*9.)));c=mix(vec3(1.7),c*1.25,smoothstep(0.,.45,b));m=.55;}
else if(T==3){vec2 u=q*1.12;float s=t.y*40.;float w=.0;for(int i=0;i<5;i++){float g=float(i)*1.2566+s;float d=length(u-vec2(cos(g),sin(g))*.42)-.44-.1*sin(g*3.+s);w=max(w,smoothstep(.03,-.03,d));}w=max(w,smoothstep(.6,.55,length(u)));A=w;float l=dot(u,vec2(.45,.8))+.35*(N2(u*2.6+s)-.5);c*=mix(vec3(.62,.56,.78),vec3(1.05),smoothstep(-.12,-.04,l));c=mix(c,vec3(1.22,1.18,1.1),smoothstep(.42,.48,l));}
else if(T==9){float v=abs(q.y)/(1.-abs(q.x)*.3);A=smoothstep(1.,.7,v)*smoothstep(-1.,1.,q.x)*smoothstep(.1,.35,N2(vec2(q.x*2.-tm*9.,q.y*5.))+q.x*.6+.35);c=mix(c*1.3,vec3(1.8),step(v,.36));m=.55;}
else if(T==4){A=smoothstep(1.,.0,abs(q.x))*smoothstep(1.,.2,abs(q.y)/max(1.-abs(q.x),.01));m=.5;c*=1.5;}
else if(T==5){float i=length(q-vec2(0.,-.42))/.86,a2=atan(q.x,q.y);float st=N2(vec2(a2*2.2,r*22.));A=smoothstep(1.,.95,r)*smoothstep(1.,1.1,i);float tail=smoothstep(.1,1.5,abs(a2+.35));A*=smoothstep(tail*.95,tail*.95+.12,st+.25*r+.12);float sk=N2(vec2(a2*1.6,r*34.));A*=.55+.45*sk+.4*smoothstep(.8,.95,r);A=min(A,1.);c=mix(c*(.55+.5*sk),mix(c,vec3(1.3),.55)*1.15,smoothstep(.80,.95,r));c=mix(c,vec3(1.7),smoothstep(.945,.975,r));c=mix(c,k.rgb*.45,smoothstep(.09,.0,i-1.)*.6);m=.75;}
else if(T==11){float y=q.y*.5+.5,x=q.x*1.15;x+=.34*(N2(vec2(x*1.3+t.y,y*2.2-tm*2.9))-.5)*y*2.;float w=.62*pow(max(1.-y,0.),.62)*smoothstep(-.02,.16,y);float d=abs(x)/max(w,.001);float b=N2(vec2(x*4.+t.y*3.,y*3.4-tm*4.6));float e=d+smoothstep(.35,1.,y)*1.1*b+.18*b;A=1.-smoothstep(.96,1.02,e);vec3 h=mix(k.rgb*1.5,vec3(2.1,1.15,.3),smoothstep(.78,.7,e));h=mix(h,vec3(2.5,2.1,1.1),smoothstep(.46,.38,e+y*.35));c=h;m=.5;}
else if(T==20){A=smoothstep(1.,.985,r);m=1.;}
else if(T==22){float md=floor(t.y),sd=fract(t.y)*47.;vec2 dv=q/max(r,.001);float ed=.74+.24*N2(dv*1.35+sd)+.05*N2(dv*3.1-sd),e=r/ed;if(e>1.)discard;vec2 u=q*2.2+sd;c=mix(k.rgb,k.rgb*.72,step(.55,N2(u*1.1+vec2(tm*.25,-tm*.18))));float rp=fract(e*2.2-tm*.55+sd);c=mix(c,vec3(.62,.88,1.),step(rp,.07)*step(e,.80)*step(.42,N2(dv*2.+sd*2.)));if(md>.5&&md<1.5){float ck=abs(N2(q*2.6+sd)-.5);c=mix(mix(k.rgb,vec3(.78,.94,1.),.45),vec3(1.),step(ck,.035));c=mix(c,k.rgb*.8,step(.62,N2(q*1.7-sd)));}if(md>1.5){float ck=abs(N2(q*3.2+sd+floor(tm*11.)*3.7)-.5);c=mix(c,vec3(1.,1.,.80),step(ck,.030)*step(.45,N2(vec2(floor(tm*9.),sd))));}c=mix(c,vec3(.95,.99,1.),step(.84+.05*sin(atan(q.y,q.x)*9.+sd+tm*1.5),e));c=mix(c,vec3(.05,.08,.18),step(.955,e));A=1.;m=1.;}
else if(T==21){vec2 u=q*t.y+k.r*31.;float n=N2(u*.20+vec2(tm*.11,tm*.05))*.62+N2(u*.52-vec2(tm*.17,tm*.03))*.38;float e=(1.-r)*t.y*.24+(n-.5)*1.9-(1.-k.a)*(t.y*.26+1.2)-.88;if(e<0.)discard;vec3 cc=mix(k.rgb*.80,k.rgb,step(.50,N2(mat2(.6,-.8,.8,.6)*u*.26+vec2(-tm*.12,n*1.2))*.68+N2(u.yx*.71+5.)*.32));cc=mix(cc,k.rgb*1.10,step(abs(fract(n*5.+N2(u*.9)*.5)-.5),.045));{vec2 v=mat2(.8,.6,-.6,.8)*u;cc=mix(cc,k.rgb*.72,step(.64,N2(v*.42+vec2(tm*.14,3.))*.62+N2(v.yx*1.05+tm*.1)*.38));}cc=mix(cc,vec3(1.,.93,.92),step(e,.10));o=vec4(cc*.95,.95);return;}
else if(T==19){float x=abs(q.x),y=q.y*.5+.5;A=(.42*(1.-smoothstep(.96,1.,x))+.30*(1.-smoothstep(.42,.46,x)))*pow(1.-y,.7);c=mix(c*1.05,c*.7+.42,1.-smoothstep(.42,.46,x));m=.75;}
else if(T==18){float y=q.y*.5+.5,x=q.x*1.15;x+=.34*(N2(vec2(x*1.3+t.y,y*2.2-tm*2.9))-.5)*y*2.;float w=.62*pow(max(1.-y,0.),.62)*smoothstep(-.02,.16,y);float d=abs(x)/max(w,.001);float b=N2(vec2(x*4.+t.y*3.,y*3.4-tm*4.6));float e=d+smoothstep(.35,1.,y)*1.1*b+.18*b;A=1.-smoothstep(.96,1.02,e);vec3 h=mix(k.rgb*.85,k.rgb*1.25+.08,smoothstep(.78,.7,e));h=mix(h,vec3(.62)+k.rgb*.75,smoothstep(.46,.38,e+y*.35));c=h;m=.55;}
else if(T==14){float g=an+r*3.4-tm*7.,s=N2(vec2(cos(g)*2.2+3.,sin(g)*2.2+r*2.))+.5*N2(vec2(an*2.+tm*3.,r*6.-tm*5.));float b=smoothstep(1.,.86,r+.16*sin(an*7.+tm*13.));A=b*smoothstep(.35,.62,s+.5*(1.-r));c=mix(c*1.7,vec3(2.3),smoothstep(.62,.25,r+.3*(1.-s)));m=.7;}
else if(T==15){A=1.;c=mix(c,vec3(.030,.045,.040),smoothstep(.52,.62,abs(q.y)));}
else if(T==17){A=smoothstep(.74,.68,r)*.72;c=vec3(.012,.008,.02);}
else if(T==16){float e=abs(q.y)-(1.-q.x)*.5;A=step(e,0.);c=mix(c,vec3(.03,.04,.04),smoothstep(-.26,-.2,e));}
else if(T==6){vec2 u=(q*.5+.5);u.y=1.-u.y;float i=t.y;vec4 x=texture(at,(u+vec2(mod(i,4.),floor(i/4.)))/vec2(4.,4.));vec3 y=vec3(1.10,1.08,.94)*x.r+k.rgb*x.g+k.rgb*.42*x.b+vec3(.030,.045,.040)*max(x.a-x.r-x.g-x.b,0.);if(x.a*k.a<.01)discard;o=vec4(y,x.a)*k.a;return;}
else if(T==7){vec2 u=q;float b=step(.93,abs(u.x))+step(.62,abs(u.y));c=b>0.?vec3(.137,.125,.29):(u.x*.5/.93+.5<t.y?k.rgb*(u.y>0.?1.18:1.):vec3(.25,.24,.4));A=1.;}
else if(T==8){float z=smoothstep(.98,.94,r)*smoothstep(.72,.77,r)*step(.25,abs(sin(an*2.)));A=z;}
else if(T==10){float y=q.y*.5+.5,ag=t.y+(1.-(q.x*.5+.5))*t.y*.0;float s=N2(vec2(y*17.,3.))*.7+N2(vec2(y*41.,9.))*.3;A=smoothstep(.02,.5,y)*smoothstep(1.,.97,y)*smoothstep(ag*.92-.02,ag*.92+.12,s*.75+y*.42);c=mix(c*1.25,vec3(2.1),smoothstep(.7,.93,y));c=mix(c,k.rgb*.5,smoothstep(.3,.05,y)*.7);m=.62;}
if(T>5&&T<9)c*=.94;A*=k.a;if(A<.004)discard;o=vec4(c*A,A*m);}`,['p','a','b','c','d','e']);
const PF=prog(`in vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,.9999,1.);}`,`in vec2 q;uniform vec4 k;uniform vec3 s,cx,cy,cz,sn;uniform float hell;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){
if(k.w<-2.5){ // fond de gros plan : traits de vitesse
 vec2 p=q*vec2(s.x,1.);float y=p.y+p.x*.28,l=floor(y*34.),n=h(vec2(l,3.));float x=p.x*.35-s.z*(5.+n*7.)+n*9.;float st=step(.62,ns(vec2(x,l*1.7)));vec3 c=mix(k.rgb*.16,k.rgb*.75,smoothstep(1.1,.0,abs(y)));c=mix(c,mix(k.rgb,vec3(1.),.6),st*(.25+.6*n));c=mix(c,vec3(1.),step(.8,ns(vec2(x*1.4,l*3.1)))*step(.75,n));o=vec4(c,1.);return;}
if(k.w<-1.5){ // image d'impact : éclat noir et blanc
 vec2 p=(q-sn.xy)*vec2(s.x,1.);float r=length(p),a=atan(p.y,p.x)*17.,i=floor(a),f=abs(fract(a)-.5)*2.;float n=h(vec2(i,s.y)),e=.3+.75*n;float ink=step(e+f*1.1*(.3+n),r)+step(.965,h(vec2(i,s.y+2.)))*step(.15,r);ink=clamp(ink,0.,1.);float sp=.16+.13*pow(abs(cos(atan(p.y,p.x)*4.5+s.y)),6.);
 vec3 c=vec3(sn.z>.5?ink:1.-ink);if(r<sp*1.5)c=k.rgb;if(r<sp)c=vec3(1.);o=vec4(c,1.);return;}
if(k.w<0.){vec3 d=normalize(cx*q.x*s.x+cy*q.y*s.y-cz);float y=d.y;vec3 sd=normalize(vec3(sn.x,.2,sn.z));float g=dot(d,sd);
vec3 c=mix(vec3(1.08,.84,.6),vec3(.98,.76,.8),smoothstep(-.02,.1,y));c=mix(c,vec3(.56,.72,1.02),smoothstep(.07,.3,y));c=mix(c,vec3(.2,.43,.94),smoothstep(.26,.62,y));c=mix(c,vec3(.1,.24,.74),smoothstep(.6,1.,y));
vec2 u=vec2(atan(d.x,d.z)*3.,y*9.);u.x+=s.z*.006;float n=ns(u*vec2(.9,1.15))+.5*ns(u*2.3+s.z*.02)+.27*ns(u*5.1)+.14*ns(u*11.);float cl=smoothstep(1.03,1.05,n)*smoothstep(.03,.1,y);{vec2 lu=vec2(.10,.16);float n3=ns((u+lu)*vec2(.9,1.15))+.5*ns((u+lu)*2.3+s.z*.02)+.27*ns((u+lu)*5.1)+.14*ns((u+lu)*11.);float li=n-n3;vec3 k=mix(vec3(.62,.62,.9),vec3(.86,.78,.95),smoothstep(-.12,.0,li));k=mix(k,vec3(1.12,1.06,1.),smoothstep(.015,.05,li));k=mix(k,vec3(1.1,.86,.72),smoothstep(.25,.04,y)*.45);c=mix(c,k,cl*.96);}{float ci=ns(vec2(u.x*1.3+u.y*.8,u.y*5.))*ns(vec2(u.x*.5,u.y*2.+9.));c=mix(c,vec3(1.05,.98,1.),smoothstep(.36,.6,ci)*smoothstep(.3,.6,y)*.55*(1.-cl));}
c+=vec3(1.,.8,.45)*pow(max(g,0.),14.)*.35;c+=vec3(1.,.75,.4)*pow(max(g,0.),60.)*.5;c+=vec3(1.1,.75,.4)*cl*smoothstep(1.12,1.02,n)*pow(max(g,0.),5.)*.9;c=mix(c,vec3(3.2,2.8,2.),smoothstep(.9955,.9965,g));
if(hell>.01){vec3 b=mix(vec3(.86,.2,.12),vec3(.34,.04,.1),smoothstep(-.02,.26,y));b=mix(b,vec3(.09,.02,.07),smoothstep(.2,.8,y));float n2=ns(u*1.1+s.z*.05)+.5*ns(u*2.7-s.z*.08)+.25*ns(u*6.);b=mix(b,mix(vec3(.12,.02,.06),vec3(.75,.15,.08),smoothstep(1.02,1.2,n2)),smoothstep(.78,.95,n2)*smoothstep(0.,.1,y)*.8);
 b+=vec3(1.,.25,.1)*pow(max(g,0.),22.)*.7;b=mix(b,vec3(3.,1.7,.7),smoothstep(.9905,.9925,g));b=mix(b,vec3(.04,.0,.03),smoothstep(.993,.9942,g));c=mix(c,b,hell);}o=vec4(c,1.);return;}
float a=atan(q.y,q.x)*22.;float i=floor(a),f=fract(a);float n=h(vec2(i,floor(s.z*24.)*7.));float r=length(q);float A=step(.55,n)*smoothstep(.5,.1,abs(f-.5))*smoothstep(.55+n*.35,1.25,r)*k.w;o=vec4(k.rgb*A,A);}`,['p']);
// --- tampons d'instances
const geo=G.map(([v,ix])=>{const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{vb,ib,n:ix.length}});
const batch=(cap,stat)=>({stat,g:geo.map(g=>{const data=new Float32Array(cap*16),buf=gl.createBuffer(),va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<4;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,64,i*16);gl.vertexAttribDivisor(2+i,1)}gl.bindVertexArray(null);return{data,buf,va,n:0,cap,ct:g.n}})});
const push=(B,g,m,c,code)=>{const q=B.g[g];if(q.n>=q.cap)return;const d=q.data,o=q.n++*16;for(let i=0;i<4;i++){d[o+i*4]=m[i*4];d[o+i*4+1]=m[i*4+1];d[o+i*4+2]=m[i*4+2]}d[o+3]=c[0];d[o+7]=c[1];d[o+11]=c[2];d[o+15]=code};
const upload=B=>{if(B.stat)STV++;for(const q of B.g)if(q.n){gl.bindBuffer(gl.ARRAY_BUFFER,q.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,q.data,0,q.n*16)}};
const drawB=(B,m=0)=>{for(let i=0;i<B.g.length;i++){const q=B.g[i];if(!q.n||m===1&&i===14||m===2&&i===14)continue;if(m===2&&GSH[i]){gl.bindVertexArray(q.va);gl.drawElementsInstanced(gl.TRIANGLES,GSH[i],gl.UNSIGNED_SHORT,0,q.n);continue}gl.bindVertexArray(q.va);gl.drawElementsInstanced(gl.TRIANGLES,q.ct,gl.UNSIGNED_SHORT,0,q.n)}};
const DYN=batch(1800);let STA=batch(3400,1),GRS=batch(900,1);
// tri du décor fixe : on ne dessine que ce que la caméra voit (les ombres portées gardent tout)
const VIS=batch(3400),VIS2=batch(500),GRA=G.map(([v])=>{let r=0;for(let i=0;i<v.length;i+=6)r=max(r,hypot(v[i],v[i+1],v[i+2]));return r}),vsK=new Float32Array(8);let vsF=null;
const visS=V=>{const z=cam.z,k=vsK;if(vsF===STA&&k[6]===STV&&abs(eye[0]-k[0])+abs(eye[1]-k[1])+abs(eye[2]-k[2])<.3&&abs(z[0]-k[3])+abs(z[1]-k[4])+abs(z[2]-k[5])<.004&&k[7]===Math.fround(V[0]+V[5]))return VIS;vsF=STA;k[0]=eye[0];k[1]=eye[1];k[2]=eye[2];k[3]=z[0];k[4]=z[1];k[5]=z[2];k[6]=STV;k[7]=V[0]+V[5];
 const P=[];for(const[c,s]of[[0,1],[0,-1],[1,1],[1,-1]]){const a=V[3]+s*V[c],b=V[7]+s*V[4+c],d=V[11]+s*V[8+c],e=V[15]+s*V[12+c],l=hypot(a,b,d)||1;P.push(a/l,b/l,d/l,e/l)}
 for(let g=0;g<STA.g.length;g++){const q=STA.g[g],o=VIS.g[g],o2=VIS2.g[g],D=q.data,R=GRA[g];let O=o.data,n=0,n2=0;for(let i=0,m=q.n*16;i<m;i+=16){const a=D[i]*D[i]+D[i+1]*D[i+1]+D[i+2]*D[i+2],b=D[i+4]*D[i+4]+D[i+5]*D[i+5]+D[i+6]*D[i+6],c=D[i+8]*D[i+8]+D[i+9]*D[i+9]+D[i+10]*D[i+10],r=R*Math.sqrt(a>b?a>c?a:c:b>c?b:c)*1.05+1.1,x=D[i+12],y=D[i+13],w=D[i+14];if(P[0]*x+P[1]*y+P[2]*w+P[3]<-r||P[4]*x+P[5]*y+P[6]*w+P[7]<-r||P[8]*x+P[9]*y+P[10]*w+P[11]<-r||P[12]*x+P[13]*y+P[14]*w+P[15]<-r)continue;const k=D[i+15];if((k>=12&&k<13||k>18.5)&&n2<8000){O=o2.data;for(let j=0;j<16;j++)O[n2+j]=D[i+j];n2+=16;O=o.data;continue}for(let j=0;j<16;j++)O[n+j]=D[i+j];n+=16}o.n=n/16;o2.n=n2/16}
 upload(VIS);upload(VIS2);return VIS};
// --- effets (quads)
const QF=15,qv=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qv);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const qb=()=>{const data=new Float32Array(900*QF),buf=gl.createBuffer(),va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,qv);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);[[3,0],[3,3],[3,6],[4,9],[2,13]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,n,gl.FLOAT,false,QF*4,o*4);gl.vertexAttribDivisor(i+1,1)});gl.bindVertexArray(null);return{data,buf,va,n:0}};
const Q0=qb(),Q1=qb(),Q2=qb(),fsv=gl.createVertexArray();gl.bindVertexArray(fsv);gl.bindBuffer(gl.ARRAY_BUFFER,qv);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
const quad=(Q,p,x,y,c,a,t,e=0)=>{if(Q.n>=900)return;Q.data.set([p[0],p[1],p[2],x[0],x[1],x[2],y[0],y[1],y[2],c[0],c[1],c[2],a,t,e],Q.n++*QF)};
const bill=(Q,p,sx,sy,rot,c,a,t,e)=>{const C=cos(rot),S=sin(rot),X=cam.x,Y=cam.y;quad(Q,p,[0,1,2].map(i=>(X[i]*C+Y[i]*S)*sx),[0,1,2].map(i=>(Y[i]*C-X[i]*S)*sy),c,a,t,e)};
// mots de BD
const WORDS_=['PAF !','BAM !','WIZZ !','KO !','TCHAK !','VLAN !','ESQUIVE !','BOUM !','PARÉ !','BRISÉ !','CONTRE !','!','PLOUF !','RELAIS !','REBOND !','PIÈGE !'],atl=gl.createTexture();
// --- ombres
const SZ=2048,stx=gl.createTexture(),sfb=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);
for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,sfb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,stx,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
const stx2=gl.createTexture(),sfb2=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,stx2);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,sfb2);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,stx2,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);let STV=0,shK='';
const SUN=norm([-.60,.86,.36]),FOG0=[.05,.05,.12],FOGH=[.42,.09,.1],FOG=[...FOG0];let HELL=0,LAVA=0,ARN=0;const ZN=[],LV=[],WV=[],ZA=new Float32Array(72),ZB=new Float32Array(72);
const packZ=()=>{let n=0;const add=(a,b)=>{if(n>17)return;ZA.set(a,n*4);ZB.set(b,n*4);n++};for(const l of LV)if(l.g>0)add([l.x,l.z,l.r*l.g,4],[0,0,0,0]);for(const z of ZN)if(z.t>=0&&z.t<90)add([z.x,z.z,z.r,z.k],[z.r2,z.yaw,z.t<z.d?min(.999,z.t/z.d):1+(z.t-z.d),+z.red]);for(const w of WV)add([w.x,w.z,w.r+w.w/2,1],[max(0,w.r-w.w/2),w.y,.999,2]);return n};
const GBN=new Float32Array(32);let FOCUS=[0,0,0,0],FOC2=[0,0,0,0],SCN=null; // SCN : mise en scène {m:'imp'|'cut', c couleur, who, inv, p centre, s graine}
let cam=look([0,3,8],[0,1,0]),eye=[0,3,8],qual=RG.pixelMax,QSET=(()=>{try{return localStorage.dj_ql||'auto'}catch{return'auto'}})();
let CLR=[.02,.02,.035];let CW=0,CH=0,rzN=0;addEventListener('resize',()=>rzN=0);const resize=()=>{if(--rzN<0){rzN=90;CW=cv.clientWidth;CH=cv.clientHeight}const d=min(devicePixelRatio||1,qual),w=max(2,Math.round(CW*d)),h=max(2,Math.round(CH*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
const AIR=()=>[.10,.12,.26,.0042*RG.brume],AIR0=()=>ARN?[1.15,.34,.12,.011]:[lerp(1.12,1.,HELL),lerp(.88,.3,HELL),lerp(.7,.14,HELL),.0068];
function drawScene(target,fov,foc,lines,lc,time){
 resize();for(let i=0;i<3;i++)FOG[i]=lerp(FOG0[i],FOGH[i],HELL);cam=look(eye,target);const asp=cv.width/cv.height,V=mul(persp(fov,asp,.12,320),cam.m);
 const se=foc.map((v,i)=>v+SUN[i]*40),SM=mul(ortho(cv.height>cv.width?11.5:14,5,85),look(se,foc).m);
 upload(DYN);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
 packL(target);gl.viewport(0,0,SZ,SZ);gl.cullFace(gl.BACK);gl.useProgram(PS.p);gl.uniformMatrix4fv(PS.u.VP,false,SM);{const k=foc.join()+'|'+SUN.join()+STV+'|'+(cv.height>cv.width);if(k!==shK){shK=k;gl.bindFramebuffer(gl.FRAMEBUFFER,sfb2);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.CULL_FACE);drawB(STA,2);gl.enable(gl.CULL_FACE)}gl.bindFramebuffer(gl.READ_FRAMEBUFFER,sfb2);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,sfb);gl.blitFramebuffer(0,0,SZ,SZ,0,0,SZ,SZ,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,sfb)}drawB(DYN);anPass(PAS,SM,0);tmShadow(SM);
 postBegin();gl.viewport(0,0,cv.width,cv.height);gl.clearColor(CLR[0],CLR[1],CLR[2],1);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);const u=P1.u,nz=packZ(),setU=u=>{gl.uniformMatrix4fv(u.VP,false,V);gl.uniformMatrix4fv(u.SM,false,SM);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,SUN);gl.uniform3fv(u.fog,FOG);gl.uniform1i(u.sh,0);gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,solTx);gl.uniform1i(u.solT,10);if(u.wmT){gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,wmTx);gl.uniform1i(u.wmT,12);gl.uniform4fv(u.wR,WMR)}if(u.uo)gl.uniform2fv(u.uo,WMO);if(u.bmT){gl.activeTexture(gl.TEXTURE13);gl.bindTexture(gl.TEXTURE_2D,bmTx);gl.uniform1i(u.bmT,13)}gl.uniform4fv(u.bd,FBD);gl.uniform1f(u.zo,FZO);gl.activeTexture(gl.TEXTURE0);gl.uniform1f(u.tm,time);if(u['gb[0]'])gl.uniform4fv(u['gb[0]'],GBN);gl.uniform4fv(u.pl,FOCUS);gl.uniform4fv(u.p2,FOC2);gl.uniform1f(u.ol,0);gl.uniform1f(u.hell,HELL);gl.uniform1f(u.lava,LAVA);gl.uniform1f(u.arn,ARN);gl.uniform4f(u.air,...AIR());setL(u);{const n=nz;gl.uniform1i(u.zn,n);gl.uniform4fv(u['zA[0]'],ZA);gl.uniform4fv(u['zB[0]'],ZB)}if(u.lmT){gl.activeTexture(gl.TEXTURE11);gl.bindTexture(gl.TEXTURE_2D,lmTx);gl.uniform1i(u.lmT,11);gl.uniform4fv(u.lmR,LMR);gl.activeTexture(gl.TEXTURE0)}};gl.useProgram(P1.p);setU(u);
 if(!SCN&&!window.NOVIS){visS(V);const w=P1N.u,fo=v=>gl.uniform4fv(u.pl,v);fo([0,0,0,0]);drawB(DYN);fo(FOCUS);drawB(VIS2);gl.cullFace(gl.FRONT);gl.uniform1f(u.ol,RG.contourDecor);drawB(VIS2);fo([0,0,0,0]);drawB(DYN);gl.cullFace(gl.BACK);gl.useProgram(P1N.p);setU(w);gl.uniform4fv(w.pl,FOCUS);drawB(VIS);gl.cullFace(gl.FRONT);gl.uniform1f(w.ol,RG.contourDecor);drawB(VIS,1);gl.cullFace(gl.BACK)}
 if(!SCN&&window.NOVIS){const STv=STA,fo=v=>gl.uniform4fv(u.pl,v);fo([0,0,0,0]);drawB(DYN);fo(FOCUS);drawB(STv);gl.cullFace(gl.FRONT);gl.uniform1f(u.ol,RG.contourDecor);drawB(STv);fo([0,0,0,0]);drawB(DYN);gl.cullFace(gl.BACK)}
 const drawSol=()=>{gl.useProgram(P1S.p);setU(P1S.u);drawB(GRS)};
 {const cu=SCN&&SCN.m==='cut',sn=cu?norm([cam.z[0]+cam.x[0]*.75,.75,cam.z[2]+cam.x[2]*.75]):SUN,sm=cu?trs(9,9,9):SM;const st=u=>{gl.uniformMatrix4fv(u.SM,false,sm);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,sn);gl.uniform3fv(u.fog,FOG);gl.uniform4fv(u.pl,FOCUS);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.uniform1i(u.sh,0);gl.uniform4f(u.air,...(cu?[0,0,0,0]:AIR()));gl.uniform1f(u.arn,cu?0:ARN);gl.uniform1f(u.hell,cu?0:HELL);gl.uniform1f(u.wt,time%600);setL(u)};tmDraw(V,SM,0);anPass(PA,V,0,st);gl.cullFace(gl.FRONT);tmDraw(V,SM,RG.contour);anPass(PA,V,SCN?.0042:.0032,st);gl.cullFace(gl.BACK);FILM.on?SCN||FILM.d(V,fov,asp):drawSol();
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);if(!SCN||SCN.m==='cut')anPass(PA,V,0,st,time);auraDraw(V);persoBlend(V,SM);gl.depthMask(true);gl.cullFace(gl.BACK);ADR.length=0}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.useProgram(PQ.p);gl.uniformMatrix4fv(PQ.u.VP,false,V);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atl);gl.uniform1i(PQ.u.at,1);gl.uniform1f(PQ.u.tm,time%200);
 if(!SCN||SCN.q)for(const Q of [Q0,Q1,Q2]){if(Q===Q2)gl.disable(gl.DEPTH_TEST);if(Q===Q1){ribDraw(V,time);gl.useProgram(PQ.p)}if(!Q.n)continue;gl.bindBuffer(gl.ARRAY_BUFFER,Q.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,Q.data,0,Q.n*QF);gl.bindVertexArray(Q.va);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Q.n)}
 if(FILM.on&&!SCN)FILM.e(V);
 if(lines>.02){gl.useProgram(PF.p);gl.bindVertexArray(fsv);gl.uniform4f(PF.u.k,lc[0],lc[1],lc[2],min(lines,.8));gl.uniform3f(PF.u.s,0,0,time);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 postEnd(V,fov,asp,mode);gl.depthMask(true);gl.bindVertexArray(null)}
