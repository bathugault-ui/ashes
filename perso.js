// Personnage importé : maillage articulé, squelette, pose, arme
const NB=30;
const PVS=`in vec3 p;in vec4 n;in vec2 t;in vec4 j,k;uniform mat4 VP,SM,M;uniform vec4 B[90];uniform vec3 eye,sm;uniform float ol,sk;out vec3 w,N,bp;out vec2 uv;out vec4 sp;out mat3 TR;
void main(){vec4 P=vec4(p,1.);vec3 q=p,m=n.xyz;bp=p;TR=mat3(M);if(sk>.5){ivec4 J=ivec4(j+.5)*3;vec4 a=B[J.x]*k.x+B[J.y]*k.y+B[J.z]*k.z+B[J.w]*k.w,b=B[J.x+1]*k.x+B[J.y+1]*k.y+B[J.z+1]*k.z+B[J.w+1]*k.w,c=B[J.x+2]*k.x+B[J.y+2]*k.y+B[J.z+2]*k.z+B[J.w+2]*k.w;q=vec3(dot(a,P),dot(b,P),dot(c,P));m=vec3(dot(a.xyz,n.xyz),dot(b.xyz,n.xyz),dot(c.xyz,n.xyz));TR=mat3(M)*transpose(mat3(a.xyz,b.xyz,c.xyz));}
w=(M*vec4(q,1.)).xyz;N=mat3(M)*m;N=dot(N,N)>1e-9?normalize(N):vec3(0.,1.,0.);uv=t;float sl=length(sm);if(sl>.01){float b=max(-dot(N,sm/sl),0.);float y=w.y*13.,i=floor(y),f=y-i;float h0=fract(sin(i*12.9898)*43758.5),h1=fract(sin((i+1.)*12.9898)*43758.5);w-=sm*b*(.18+.82*mix(h0,h1,f*f*(3.-2.*f)));}if(ol>0.)w+=N*ol*(.5+distance(eye,w)*.17);gl_Position=VP*vec4(w,1.);if(ol>0.)gl_Position.z+=.0012*gl_Position.w;sp=SM*vec4(w+N*.03,1.);
#ifdef SK
#endif
}`;
// la texture de relief est dans le repère d'origine : on la tourne avec la peau grâce aux dérivées de la position d'origine
const PFS=`in vec3 w,N,bp;in mat3 TR;uniform sampler2D nt,mt;uniform float dis;uniform vec4 gw;uniform vec3 dc;in vec2 uv;in vec4 sp;uniform vec3 eye,sun,fog;uniform float ol,flash,ghost,al,em;uniform vec3 tint;uniform vec4 pl;uniform sampler2D ct;uniform sampler2DShadow sh;out vec4 o;`+AIRG+LUMG+`
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bay(){ivec2 f=ivec2(gl_FragCoord.xy)&3;return float((f.x*5+f.y*10+(f.x^f.y)*3)&15)/16.;}
void main(){vec4 T=texture(ct,uv);vec3 c=min(T.rgb,vec3(${GF(RG.blancMax)}));
float de=1.;if(dis>0.){float k=n3(bp*9.)*.6+n3(bp*23.)*.4;de=k-dis*1.15+.02;if(de<0.)discard;}
if(ghost>0.){float f=1.-abs(dot(normalize(N),normalize(eye-w)));float a=ghost*(.45+.55*smoothstep(.2,.95,f));vec3 g=mix(c*.75+tint*.22,tint*.95+.08,smoothstep(.25,.95,f)*.75);o=vec4(g*a,a);return;}
if(ol>0.){o=vec4(c*${GF((1-RG.contourNoir))}+vec3(.010,.009,.018),1.);return;}
vec3 v=normalize(eye-w),n0=normalize(N),nT=texture(nt,uv,1.6).rgb*2.-1.,n1=TR*nT,n=dot(n1,n1)>1e-6?normalize(mix(n0,normalize(n1),${GF(RG.relief)})):n0;
vec3 q=sp.xyz*.5+.5;float S=1.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){float t=1./2048.;S=0.;for(int i=0;i<4;i++)S+=texture(sh,vec3(q.xy+(vec2(i&1,i>>1)*1.4-.7)*t,q.z-.0022));S*=.25;}S=smoothstep(.42,.58,S)*nuage(w);
// deux tons nets : lumière, ombre colorée
bool skin=c.r>.52&&c.r>c.g*1.03&&c.g>c.b*.985&&c.g>.40;float nl=dot(n,sun),lit=ea(.02,nl)*S;c=max(c,vec3(.050,.050,.062));
vec3 som=skin?vec3(.90,.70,.72):${GF(RG.ombrePerso)};vec3 r=c*mix(som,vec3(${GF(RG.jourPerso)}),lit);if(!skin)r+=(1.-lit)*vec3(.012,.012,.030);
V_=v;P_=20.;vec3 fl=lights(w,n0,.06);r=r*mix(vec3(1.),nu.rgb,.40)+c*fl*${GF(RG.feuxPerso)}*(.55+.45*nu.a);
// métal et cuir : un seul reflet franc
float gz=texture(mt,uv,1.).r;if(!skin&&gz>.38)r+=ea(.90,dot(n0,normalize(sun+v)))*S*(.10+c)*smoothstep(.38,.75,gz)*${GF(RG.brillance)};
// liseré clair qui détache la silhouette du décor
float fr=1.-max(dot(n0,v),0.);r+=ea(.66,fr)*(.35+.65*step(0.,dot(n0,normalize(vec3(-.5,.6,-.6)))))*(vec3(.16,.18,.24)+c*.35)*${GF(RG.lisere)};
if(c.g>.62&&c.b<.35&&c.r>.45)r=max(r,c*.95);
if(em>0.){float cy=smoothstep(.05,.22,T.b-T.r)*smoothstep(.40,.70,T.g);r=max(r,mix(r,T.rgb*1.30+vec3(.0,.12,.20),cy*em));}
if(gw.a>0.)r+=gw.rgb*gw.a*(.18+.95*smoothstep(.25,.85,fr));if(dis>0.)r=mix(r,dc*2.1,smoothstep(.10,.0,de));r=mix(r,vec3(1.15),flash*.75);r=ton(r);if(al<.99)r=mix(r,tint+.08,.06+.42*smoothstep(.45,.98,fr));o=vec4(r*al,al);}`;
const PAT=['p','n','t','j','k'],PSK=prog(PVS,PFS,PAT),PSKn=(()=>{const a='if(dis>0.){float k=n3(bp*9.)*.6+n3(bp*23.)*.4;de=k-dis*1.15+.02;if(de<0.)discard;}';if(!PFS.includes(a))throw Error('PSKn');return prog(PVS,PFS.replace(a,''),PAT)})(),PSS=prog(PVS,`in vec3 w,N,bp;in vec2 uv;in vec4 sp;void main(){}`,PAT);
const getB=f=>new Promise((r,j)=>{const x=new XMLHttpRequest;x.open('GET',f);x.responseType='arraybuffer';x.onload=()=>x.response&&x.response.byteLength?r(x.response):j(Error(f));x.onerror=()=>j(Error(f));x.send()});
// en jeu, une image de modèle part vers la carte graphique par bandes, une par image affichée : aucun à-coup
let upQ=Promise.resolve();const upF=()=>new Promise(r=>{let k=0;const f=()=>{if(!k){k=1;r()}};requestAnimationFrame(f);setTimeout(f,60)}),ltQ=f=>upQ=upQ.then(f,f);
async function ltexS(f,ml){const o={premultiplyAlpha:'none',colorSpaceConversion:'none'},im=await createImageBitmap(new Blob([await getB(f)],{type:'image/webp'}),o),w=im.width,h=im.height,st=512,B=[];for(let y=0;y<h;y+=st)B.push(h>st?await createImageBitmap(im,0,y,w,min(st,h-y),o):im);const t=gl.createTexture(),mat=f.endsWith('_mat.webp'),bi=()=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)};
 await ltQ(async()=>{await upF();bi();gl.texStorage2D(gl.TEXTURE_2D,floor(Math.log2(max(w,h)))+1,mat?gl.R8:gl.RGBA8,w,h);for(let i=0;i<B.length;i++){if(i){await upF();bi()}gl.texSubImage2D(gl.TEXTURE_2D,0,0,i*st,B[i].width,B[i].height,mat?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,B[i])}await upF();bi();gl.generateMipmap(gl.TEXTURE_2D);tpar(ml)});for(const b of B)b.close();if(h>st)im.close();return t}
const tpar=ml=>{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,ml);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)};
async function ltex(f,ml){if(window.PRET&&window.createImageBitmap&&!window.OLDTX)try{return await ltexS(f,ml)}catch{}const im=new Image;im.src=f;await im.decode();const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,ml);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
// version simplifiée (sommets regroupés) : assez fine pour une ombre portée ou une traînée
const HBS=['hb','h1','h2','h3','hv'];const FRG=['dr','lo','ce','rn','gr'],lodIx=(b,nv,ix,cell,hk,fr_)=>{const f=new Float32Array(b,0,2+nv*7),rep=new Uint32Array(nv),m=new Map,jb=new Uint8Array(b,8),AR_=[];if(!fr_)for(const n in JI)if(/^(UA|FA|HA|F1|F2|TB)[01]/.test(n))AR_[JI[n]]=[1+ +n[2],n[0]==='U'?150:0];for(let i=0;i<nv;i++){const o=2+i*7,k=(Math.round(f[o]/cell)+512)*1048576+(Math.round(f[o+1]/cell)+512)*1024+Math.round(f[o+2]/cell)+512+((g=>g&&jb[i*28+24]>g[1]?g[0]:0)(AR_[jb[i*28+20]]))*4294967296;let r=m.get(k);if(r===undefined)m.set(k,r=i);rep[i]=r}const out=[],seen=new Set;for(let i=0;i<ix.length;i+=3){const a=rep[ix[i]],c=rep[ix[i+1]],d=rep[ix[i+2]];if(a===c||c===d||a===d)continue;{const G=v=>{const g=AR_[jb[v*28+20]];return!g?0:g[1]?1:2},x=G(a),y=G(c),z=G(d);if(max(x,y,z)===2&&min(x,y,z)===0||hk&&max(x,y,z)&&!min(x,y,z)&&max(f[2+a*7+1],f[2+c*7+1],f[2+d*7+1])<1.23)continue}const q=a<c&&a<d?[a,c,d]:c<d?[c,d,a]:[d,a,c],k=q[0]*4294967296+q[1]*65536+q[2];if(seen.has(k))continue;seen.add(k);out.push(a,c,d)}return new Uint16Array(out)};
const b64=s=>{if(Uint8Array.fromBase64)try{return Uint8Array.fromBase64(s)}catch{}const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return u};
async function loadMdl(k){const pr=window.PRET,s64=new TextDecoder().decode(await getB(k+'.json')).slice(1,-1);if(pr)await upF();const u8=b64(s64);if(pr)await upF();const b=u8.buffer,[nv,ni]=new Uint32Array(b,0,2),va=gl.createVertexArray();gl.bindVertexArray(va);const vbo=gl.createBuffer(),AT_=()=>[[3,gl.FLOAT,0,0],[4,gl.BYTE,1,12],[2,gl.UNSIGNED_SHORT,1,16],[4,gl.UNSIGNED_BYTE,0,20],[4,gl.UNSIGNED_BYTE,1,24]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,!!z,28,o)});gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(b,8,nv*28),gl.STATIC_DRAW);
 [[3,gl.FLOAT,0,0],[4,gl.BYTE,1,12],[2,gl.UNSIGNED_SHORT,1,16],[4,gl.UNSIGNED_BYTE,0,20],[4,gl.UNSIGNED_BYTE,1,24]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,!!z,28,o)});
 const IX=new Uint16Array(b.slice(8+nv*28));gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,IX,gl.STATIC_DRAW);if(pr){gl.bindVertexArray(null);await upF()}const LO_=lodIx(b,nv,IX,FRG.includes(k)?.006:k[0]==='d'?.013:.010,HBS.includes(k),FRG.includes(k)),vo=gl.createVertexArray();gl.bindVertexArray(vo);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);AT_();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,LO_,gl.STATIC_DRAW);if(pr){gl.bindVertexArray(null);await upF()}const L_=lodIx(b,nv,IX,FRG.includes(k)?.013:.034,HBS.includes(k),FRG.includes(k)),vl=gl.createVertexArray();gl.bindVertexArray(vl);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);AT_();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,L_,gl.STATIC_DRAW);gl.bindVertexArray(null);
 const[t,nt,mt]=await Promise.all([ltex(k+'_col.webp',2),ltex(k+'_nor.webp',4),ltex(k+'_mat.webp',3)]);
 return{va,n:ni,vl,nl:L_.length,vo,no:LO_.length,c:t,nt,mt}}
// file d'affichage
const NOG=[0,0,0,0],NOG3=[0,0,0],PDR=[],pdr=(A,M,o={})=>{if(A)PDR.push({A,M,...o})};
const bindT=A=>{gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,A.nt);gl.activeTexture(gl.TEXTURE9);gl.bindTexture(gl.TEXTURE_2D,A.mt);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,A.c)};
const pMesh=(u,d,lo=0)=>{gl.uniformMatrix4fv(u.M,false,d.M);gl.uniform1f(u.sk,d.B?1:0);gl.uniform3fv(u.sm,u===PSS.u?NOG3:d.sm||NOG3);if(d.B)gl.uniform4fv(u['B[0]'],d.B);gl.bindVertexArray(lo===2?d.A.vo:lo?d.A.vl:d.A.va);gl.drawElements(gl.TRIANGLES,lo===2?d.A.no:lo?d.A.nl:d.A.n,gl.UNSIGNED_SHORT,0)};
const persoShadow=VP=>{gl.useProgram(PSS.p);gl.uniformMatrix4fv(PSS.u.VP,false,VP);for(const d of PDR)if(!d.ghost&&!d.au)pMesh(PSS.u,d,1)};
const persoDraw=(V,SM,ol)=>{let a=0,b=0;for(const d of PDR)d.dis>0?b=1:a=1;if(a)persoD(V,SM,ol,window.NOVIS?PSK:PSKn,0);if(b)persoD(V,SM,ol,PSK,1)},persoD=(V,SM,ol,PG,dz)=>{const u=PG.u;gl.useProgram(PG.p);gl.uniformMatrix4fv(u.VP,false,V);gl.uniformMatrix4fv(u.SM,false,SM);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,SUN);gl.uniform3fv(u.fog,FOG);gl.uniform4f(u.air,...AIR());setL(u);gl.uniform1f(u.ol,ol);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.uniform1i(u.sh,0);gl.activeTexture(gl.TEXTURE2);gl.uniform1i(u.ct,2);gl.uniform1i(u.nt,8);gl.uniform1i(u.mt,9);
 for(const d of PDR){if(d.ghost||d.au||d.al<.99||(d.dis>0?1:0)!==dz)continue;gl.uniform1f(u.al,1);gl.uniform1f(u.flash,d.flash||0);gl.uniform1f(u.ghost,d.ghost||0);gl.uniform1f(u.dis,d.dis||0);gl.uniform1f(u.em,d.em||0);gl.uniform4fv(u.gw,d.gw||NOG);gl.uniform3fv(u.dc,d.dc||WH);if(d.ghost)gl.uniform3fv(u.tint,d.tint);if(!ol||!lastT)bindT(d.A);pMesh(u,d,ol?2:0)}gl.activeTexture(gl.TEXTURE0)};const lastT=0;
// images fantômes et corps transparent en pleine vitesse (vraie transparence)
const persoBlend=(V,SM)=>{const L=PDR.filter(d=>d.ghost||d.al<.99);if(L.length){const u=PSK.u;gl.useProgram(PSK.p);gl.uniformMatrix4fv(u.VP,false,V);gl.uniform1f(u.ol,0);gl.uniform1i(u.sh,0);gl.activeTexture(gl.TEXTURE2);gl.uniform1i(u.ct,2);gl.uniform1i(u.nt,8);gl.uniform1i(u.mt,9);gl.cullFace(gl.BACK);gl.enable(gl.DEPTH_TEST);
 const one=d=>{gl.uniform1f(u.flash,d.flash||0);gl.uniform1f(u.ghost,d.ghost||0);gl.uniform1f(u.dis,0);gl.uniform1f(u.al,d.al??1);gl.uniform4fv(u.gw,d.gw||NOG);gl.uniform3fv(u.dc,WH);gl.uniform3fv(u.tint,d.tint||WH);bindT(d.A);pMesh(u,d,d.ghost)};
 gl.depthMask(false);for(const d of L)if(d.ghost)one(d);
 const T_=L.filter(d=>!d.ghost);if(T_.length){gl.depthMask(true);gl.colorMask(false,false,false,false);T_.forEach(one);gl.colorMask(true,true,true,true);gl.depthMask(false);gl.depthFunc(gl.LEQUAL);T_.forEach(one);gl.depthFunc(gl.LESS)}
 gl.activeTexture(gl.TEXTURE0)}PDR.length=0};
// --- squelette
let RIG,JI={},CC=null;const J=n=>CC.j[JI[n]];
const mkC=k=>{const c=RIG[k],a=RIG.ch,g=(q,n)=>q.j[JI[n]],L=q=>len3(g(q,'UA0'),g(q,'FA0'))+len3(g(q,'FA0'),g(q,'HA0'));return{j:c.j,p:c.p,ar:L(c)/L(a),u:[g(c,'UA0'),g(c,'UA1')],v:[g(a,'UA0'),g(a,'UA1')],fx:g(c,'FO1')[0]/g(a,'FO1')[0],un:0,me:k==='ch',g:k==='ar'||k==='eb'||k==='df'?1:0,tail:['ar','ea','eb','dm','df','hv','h3'].includes(k),lg:['bl','ec','hb','hv','h1','h2','h3'].includes(k)?1.05:1.25}};
const mapH=(s,p)=>CC.me?p:CC.u[s].map((v,i)=>v+(p[i]-CC.v[s][i])*CC.ar);
const T3=p=>trs(p[0],p[1],p[2]),RT=(x,y,z)=>trs(0,0,0,x,y,z),rot3=(m,v)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2],m[1]*v[0]+m[5]*v[1]+m[9]*v[2],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]];
const trp=m=>new Float32Array([m[0],m[4],m[8],0,m[1],m[5],m[9],0,m[2],m[6],m[10],0,0,0,0,1]);
// repère : y le long de d, z au plus près de r
const fr=(d,r)=>{const y=norm(d);let z=vadd(r,y,-dot(r,y));if(hypot(...z)<1e-4)z=vadd([.3,.1,1],y,-dot([.3,.1,1],y));z=norm(z);const x=cross(y,z);return new Float32Array([x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,0,0,0,1])};
const skinM=(R,at,b)=>mul(T3(at),mul(R,T3([-b[0],-b[1],-b[2]])));
const axr=(a,t)=>{const c=cos(t),s=sin(t),k=1-c,[x,y,z]=norm(a);return new Float32Array([c+x*x*k,y*x*k+z*s,z*x*k-y*s,0,x*y*k-z*s,c+y*y*k,z*y*k+x*s,0,x*z*k+y*s,y*z*k-x*s,c+z*z*k,0,0,0,0,1])};
// articulation à deux os : a → t, coude ou genou poussé vers pole
const ik2=(a,t,l1,l2,pole)=>{let d=vsub(t,a),L=hypot(...d)||1e-4;const m=(l1+l2)*.998,u=d.map(v=>v/L);if(L>m){L=m}L=max(L,abs(l1-l2)+.02);const e=vadd(a,u,L),c=clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1);let p=vadd(pole,u,-dot(pole,u));p=norm(p);return[vadd(vadd(a,u,l1*c),p,l1*sqrt(1-c*c)),e,p]};
const len3=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
/* pose (33 nombres) :
0 y 1 x 2 z | 3-5 bassin | 6-8 buste | 9-11 tête (repère du perso) | 12-14 prise de l'épée | 15 cap 16 hauteur 17 tranchant de la lame
18 deux mains | 19-21 main gauche libre 22 poing | 23-27 pied gauche x y z pointe cap | 28-32 pied droit */
const NP=36,bladeDir=q=>{const c=cos(q[16]);return[sin(q[15])*c,sin(q[16]),cos(q[15])*c]};
const edgeDir=q=>{const a=[cos(q[15]),0,-sin(q[15])],s=sin(q[16]),d=[sin(q[15])*s,-cos(q[16]),cos(q[15])*s];return vadd(a.map(v=>v*cos(q[17])),d,sin(q[17]))};
const HOFF=[.092,.034];// de la paume : avancée le long de la main, vers la paume
function solve(q,sp,C,K){CC=C;const M=Array(NB),set=(n,m)=>M[JI[n]]=m,pos=(m,n)=>xf(m,...J(n));
 const pe=skinM(RT(q[3],q[4],q[5]),[q[1],J('PE')[1]+q[0],J('PE')[2]+q[2]],J('PE'));set('PE',pe);
 const spn=skinM(mul(rotOf(pe),RT(q[6]*.42,q[7]*.42,q[8]*.42)),pos(pe,'SP'),J('SP'));set('SP',spn);
 const ch=skinM(mul(rotOf(spn),RT(q[6]*.58,q[7]*.58,q[8]*.58)),pos(spn,'CH'),J('CH'));set('CH',ch);
 const hd=skinM(RT(q[9],q[10],q[11]),pos(ch,'HD'),J('HD'));set('HD',hd);
 if(C.tail){const a=clamp(sp.cx*.62+sp.hx*.5,-.25,.8),hr=skinM(mul(rotOf(hd),RT(a,0,sp.cz*.7+sp.hz*.5)),pos(hd,'HR'),J('HR'));set('HR',hr);set('HO',skinM(mul(rotOf(hr),RT(sp.cx*.45+sp.ox*1.2,0,sp.cz*.6+sp.oz)),pos(hr,'HO'),J('HO')))}else{set('HR',skinM(mul(rotOf(hd),RT(sp.hx,0,sp.hz)),pos(hd,'HR'),J('HR')));set('HO',skinM(mul(rotOf(ch),RT(sp.ox,0,sp.oz)),pos(ch,'HO'),J('HO')))}
 const WD=norm(bladeDir(q)),ED=norm(edgeDir(q)),gs=C.g|0,G=mapH(gs,[q[12],q[13],q[14]]) ,DU=K&&K.dual,FL_=mapH(1-gs,DU&&q[18]>0?vmix([q[19],q[20],q[21]],[-q[12],q[13],q[14]],q[18]):[q[19],q[20],q[21]]),QL=[...Array(15).fill(0),q[33],q[34],q[35]],w2_=DU?norm(bladeDir(QL)):0,e2_=DU?norm(edgeDir(QL)):0;let gripR=null,gripL=null;
 const two=C.un||DU?0:q[18],pole=[[-.75,-.55,-.45],[.75,-.55,-.45]];
 for(const s of[0,1]){const k=s?1:-1,fr_=s!==gs,on=fr_?DU?1:two:C.un?0:1,wd=fr_&&DU?w2_:WD,ed=fr_&&DU?e2_:ED,cl=pos(ch,'CL'+s);
  const gl2=-.205*(C.me?1:C.lg)*(K&&K.g2||1);let tg=fr_?vmix(FL_,vadd(G,wd,gl2),two):G;if(fr_&&gripR&&two>0)tg=vmix(FL_,vadd(gripR,wd,gl2),two);
  // l'épaule accompagne la main
  const rel=vsub(rot3(trp(rotOf(ch)),vsub(tg,pos(ch,'UA'+s))),[0,0,0]),up=clamp(rel[1]*.55+.08,-.12,.42),fw=clamp(rel[2]*.7,-.25,.42),cR=mul(rotOf(ch),mul(RT(0,-k*fw,0),RT(0,0,k*up))),cm=skinM(cR,cl,J('CL'+s));set('CL'+s,cm);
  const A=pos(cm,'UA'+s),l1=len3(J('UA'+s),J('FA'+s)),l2=len3(J('FA'+s),J('HA'+s)),bf=norm(vsub(J('F1'+s),J('HA'+s))),bp0=[C.p[0]*k,C.p[1],C.p[2]],bp=norm(vadd(bp0,bf,-dot(bp0,bf))),bt=norm(cross(bp,bf).map(v=>v*(s?-1:1)*1)); // doigts, paume, pouce au repos
  const po=rot3(rotOf(ch),pole[s]);let h=tg,E,H,p,HR;
  const bindF=mulF(bf,bp);
  for(let i=0;i<3;i++){[E,H,p]=ik2(A,h,l1,l2,po);const fd=norm(vsub(H,E));let f,pn;
   if(on>.02){// la main serre la poignée : pouce vers la lame
    const a=wd;let fp=vadd(fd,a,-dot(fd,a)),ep=vadd(ed,a,-dot(ed,a));f=norm(vadd(fp,ep,.75));const th=a;pn=cross(f,th).map(v=>v*(s?1:-1));
    if(on<1){const h0=mul(fr(fd,p.map(v=>-v)),trp(fr(norm(vsub(J('HA'+s),J('FA'+s))),[0,0,1])));f=norm(vmix(rot3(h0,bf),f,on));pn=norm(vmix(rot3(h0,bp),pn,on))}}
   else{HR=mul(fr(fd,p.map(v=>-v)),trp(fr(norm(vsub(J('HA'+s),J('FA'+s))),[0,0,1])));f=rot3(HR,bf);pn=rot3(HR,bp)}
   if(on>.02)HR=mul(fr(f,pn),trp(fr(bf,bp)));const o=vadd(f.map(v=>v*HOFF[0]),norm(pn),HOFF[1]);h=vadd(tg,o,-1)}
  const fd=norm(vsub(H,E)),ud=norm(vsub(E,A)),in_=p.map(v=>-v),pw=rot3(HR,bp);
  const ub=norm(vsub(J('FA'+s),J('UA'+s))),fb=norm(vsub(J('HA'+s),J('FA'+s))),z0=[0,0,1];
  const fr1=norm(vadd(in_,fd,-dot(in_,fd))),pw1=vadd(pw,fd,-dot(pw,fd)),mixr=hypot(...pw1)>.05?norm(vadd(fr1,norm(pw1),.75)):fr1;
  set('UA'+s,skinM(mul(fr(ud,vadd(in_,mixr,.12)),trp(fr(ub,z0))),A,J('UA'+s)));set('FA'+s,skinM(mul(fr(fd,mixr),trp(fr(fb,z0))),E,J('FA'+s)));
  const hm=skinM(HR,H,J('HA'+s));set('HA'+s,hm);
  const cu=(fr_&&!DU||C.un?lerp(q[22],1,fr_?two:0):1)*(C.me||C.p[2]>.5?1:.62),ax=cross(bf,bp),f1=skinM(mul(HR,axr(ax,cu*1.25)),pos(hm,'F1'+s),J('F1'+s));set('F1'+s,f1);set('F2'+s,skinM(mul(HR,axr(ax,cu*2.75)),pos(f1,'F2'+s),J('F2'+s)));set('TB'+s,skinM(mul(HR,axr(ax,cu*.95)),pos(hm,'TB'+s),J('TB'+s)));
  if(!fr_)gripR=vadd(vadd(H,rot3(HR,bf),HOFF[0]),rot3(HR,bp),HOFF[1]);else if(DU)gripL=vadd(vadd(H,rot3(HR,bf),HOFF[0]),rot3(HR,bp),HOFF[1])}
 // jambes
 const lift=[0,0];for(const s of[0,1]){const o=s?23:28,k=s?1:-1,A=pos(pe,'TH'+s),fo=J('FO'+s),fR=RT(q[o+3],q[o+4],0);const an=vadd([q[o]*C.fx,q[o+1],q[o+2]],rot3(fR,[0,fo[1]-.02,-.10]));an[1]+=.02;an[2]+=.10+fo[2];
  const l1=len3(J('TH'+s),J('SH'+s)),l2=len3(J('SH'+s),fo),[E,H]=ik2(A,an,l1,l2,rot3(RT(0,q[4]*.5+q[o+4]*.4,0),[k*.22,0,1])),ud=norm(vsub(E,A)),sd=norm(vsub(H,E));lift[s]=atan2(ud[2],-ud[1]);
  const f=rot3(RT(0,q[o+4]*.6+q[4]*.4,0),[k*.18,0,1]);set('TH'+s,skinM(mul(fr(ud,f),trp(fr(vsub(J('SH'+s),J('TH'+s)),[k*.18,0,1]))),A,J('TH'+s)));set('SH'+s,skinM(mul(fr(sd,f),trp(fr(vsub(fo,J('SH'+s)),[k*.18,0,1]))),E,J('SH'+s)));set('FO'+s,skinM(fR,H,fo))}
 // manteau
 const pr=rotOf(pe),mx=max(lift[0],lift[1],0),mn=min(lift[0],lift[1],0);
 set('CF',skinM(mul(pr,RT(-max(mx*.55,sp.cx<0?-sp.cx:0),0,sp.cz)),pos(pe,'CF'),J('CF')));set('CB',skinM(mul(pr,RT(max(-mn*.55,sp.cx),0,sp.cz)),pos(pe,'CB'),J('CB')));
 for(const s of[0,1])set('CO'+s,skinM(mul(pr,RT(sp.cx*.6-lift[s]*.35,0,sp.cz+(s?1:-1)*sp.co)),pos(pe,'CO'+s),J('CO'+s)));
 // épée : X épaisseur, Y tranchant, Z lame
 const mW=(wd,ed,g)=>{const e2=norm(vadd(ed,wd,-dot(ed,wd))),x=cross(e2,wd);return new Float32Array([x[0],x[1],x[2],0,e2[0],e2[1],e2[2],0,wd[0],wd[1],wd[2],0,g[0],g[1],g[2],1])};
 return{M,W:mW(WD,ED,gripR),W2:DU?mW(w2_,e2_,gripL):null}}
const rotOf=m=>{const r=new Float32Array(m);r[12]=r[13]=r[14]=0;return r},mulF=(a,b)=>fr(a,b);
const packB=M=>{const B=new Float32Array(NB*12);for(let i=0;i<NB;i++){const m=M[i];for(let r=0;r<3;r++){B[i*12+r*4]=m[r];B[i*12+r*4+1]=m[4+r];B[i*12+r*4+2]=m[8+r];B[i*12+r*4+3]=m[12+r]}}return B};
const SP0=()=>({hx:0,hz:0,hvx:0,hvz:0,ox:0,oz:0,ovx:0,ovz:0,cx:0,cz:0,cvx:0,cvz:0,co:.04});
