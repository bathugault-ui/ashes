// Finition de l'image : halos, rayons de soleil, ombres de contact, flou du lointain, couleurs
let GFX=0;// finition d'image retirée : rendu direct, à la définition de l'écran
const HDR=gl.getExtension('EXT_color_buffer_float')?gl.R11F_G11F_B10F:gl.getExtension('EXT_color_buffer_half_float')?gl.RGBA16F:gl.RGBA8;
const FSV=`in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
let NOPOST=1;const pp=f=>{if(NOPOST)return null;try{return prog(FSV,'precision highp sampler2D;in vec2 q;out vec4 o;uniform sampler2D a,b,c,d,e;uniform vec4 px,k;'+f,['p'])}catch(e){NOPOST=1;console.warn(e);return null}};
const XD=pp(`void main(){vec2 t=px.xy;o=vec4((texture(a,q+t*vec2(-1,-1)).rgb+texture(a,q+t*vec2(1,-1)).rgb+texture(a,q+t*vec2(-1,1)).rgb+texture(a,q+t*vec2(1,1)).rgb)*.25,1.);}`),
XB=pp(`void main(){vec2 t=px.xy;vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=min(texture(a,q+t*(vec2(i&1,i>>1)*2.-1.)).rgb,vec3(6.));float m=max(c.r,max(c.g,c.b));s+=c*max(0.,m-k.x)/max(m,.001);}o=vec4(s*.25,1.);}`),
XU=pp(`void main(){vec2 t=px.xy;vec3 s=texture(a,q).rgb*4.;for(int i=0;i<4;i++){s+=texture(a,q+t*(vec2(i&1,i>>1)*2.-1.)).rgb;vec2 u=vec2(i<2?1.:0.,i<2?0.:1.)*((i&1)==0?-1.:1.);s+=texture(a,q+t*u).rgb*2.;}o=vec4(s/16.*k.x,1.);}`),
// rayons : on étire vers l'extérieur la lumière du ciel qui n'est pas masquée
XR=pp(`uniform vec3 tint;void main(){vec2 v=(k.xy-q)/28.;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec2 u=q+v*j;float s=0.,w=1.;for(int i=0;i<28;i++){vec2 g=step(vec2(0.),u)*step(u,vec2(1.));vec2 m=(u-k.xy)*vec2(px.z,1.);float z=step(.99999,texture(b,u).r);s+=z*g.x*g.y*w*exp(-dot(m,m)*7.);w*=.955;u+=v;}o=vec4(tint*s/28.*k.z,1.);}`),
// ombres de contact
XA=pp(`float L(vec2 u){return .24*320./(320.12-texture(b,u).r*319.88);}
void main(){float z=L(q);if(z>38.){o=vec4(1.);return;}vec2 t=k.xy;vec3 P=vec3((q*2.-1.)*t*z,z);vec3 X=vec3(((q+vec2(px.x,0.))*2.-1.)*t*L(q+vec2(px.x,0.)),L(q+vec2(px.x,0.)))-P,X2=P-vec3(((q-vec2(px.x,0.))*2.-1.)*t*L(q-vec2(px.x,0.)),L(q-vec2(px.x,0.)));if(abs(X2.z)<abs(X.z))X=X2;vec3 Y=vec3(((q+vec2(0.,px.y))*2.-1.)*t*L(q+vec2(0.,px.y)),L(q+vec2(0.,px.y)))-P,Y2=P-vec3(((q-vec2(0.,px.y))*2.-1.)*t*L(q-vec2(0.,px.y)),L(q-vec2(0.,px.y)));if(abs(Y2.z)<abs(Y.z))Y=Y2;vec3 n=normalize(cross(Y,X));
 ivec2 f=ivec2(gl_FragCoord.xy)&3;float r0=float((f.x*5+f.y*10+(f.x^f.y)*3)&15)/16.;float s=0.;for(int i=0;i<9;i++){float g=(float(i)+r0)*2.4,r=k.z*sqrt((float(i)+.6)/9.);vec2 u=q+vec2(cos(g),sin(g))*r/(t*2.*z);float d=L(u);vec3 V=vec3((u*2.-1.)*t*d,d)-P;float l=length(V);s+=max(0.,dot(n,V)/max(l,.001)-.2)*smoothstep(k.z*1.5,k.z*.4,l);}
 o=vec4(vec3(clamp(1.-s/9.*k.w,0.,1.)),1.);}`),
XC=pp(`uniform vec4 g1,g2,g3;uniform vec2 k2;uniform vec4 k3;float L(vec2 u){return .24*320./(320.12-texture(b,u).r*319.88);}
void main(){vec2 dq=q-.5;vec3 s;if(g3.x>.0002){vec2 w=dq*g3.x*dot(dq,dq)*4.;s=vec3(texture(a,q+w).r,texture(a,q).g,texture(a,q-w).b);}else s=texture(a,q).rgb;
if(k2.y>0.){vec2 t=px.xy*.5;vec3 n0=texture(a,q+vec2(t.x,0.)).rgb,n1=texture(a,q-vec2(t.x,0.)).rgb,n2=texture(a,q+vec2(0.,t.y)).rgb,n3=texture(a,q-vec2(0.,t.y)).rgb;vec3 lo=min(min(n0,n1),min(n2,min(n3,s))),hi=max(max(n0,n1),max(n2,max(n3,s)));s=clamp(s+(s-(n0+n1+n2+n3)*.25)*k2.y*2.,lo*.92,hi*1.06);}
if(k.x<.5){o=vec4(s,1.);return;}
float z=L(q);
if(k.z>0.){vec2 t=px.zw;vec3 f=(texture(c,q+t*vec2(.7,.3)).rgb+texture(c,q+t*vec2(-.3,.7)).rgb+texture(c,q+t*vec2(-.7,-.3)).rgb+texture(c,q+t*vec2(.3,-.7)).rgb)*.25;s=mix(s,f,smoothstep(g3.y,g3.z,z)*k.z);}
if(k.y>0.){vec2 t=px.xy;float A=0.;for(int i=0;i<4;i++)A+=texture(e,q+t*(vec2(i&1,i>>1)*2.-1.)).r;A=mix(1.,A*.25,k.y);s*=mix(vec3(.5,.4,.58),vec3(1.),A);}
s+=texture(d,q).rgb*k.w;
// ACES Filmic (même courbe que Three.js)
s=pow(max(s,0.),vec3(2.2))*k2.x/.6;s=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*s;s=(s*(s+.0245786)-.000090537)/(s*(.983729*s+.4329510)+.238081);s=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*s;s=pow(clamp(s,0.,1.),vec3(1./2.2));
// ombres froides, lumières chaudes
float l=dot(s,vec3(.3,.59,.11));s=mix(vec3(l),s,g1.w);s=mix(s,s*s*(3.-2.*s),g2.w);s*=mix(g1.rgb,g2.rgb,smoothstep(.05,.8,l));
float vg=dot(dq,dq);s*=1.-vg*g3.w;s+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*k3.x;o=vec4(s,1.);}`);
const RTG={w:0,h:0};
const mkRT=(w,h,f,dep)=>{w=max(2,w|0);h=max(2,h|0);const t=gl.createTexture(),b=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);const P=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR);P(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);P(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let z=null;if(dep){z=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,z);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,w,h);P(gl.TEXTURE_MIN_FILTER,gl.NEAREST);P(gl.TEXTURE_MAG_FILTER,gl.NEAREST);P(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);P(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0)}return{w,h,t,b,z}};
const free3=r=>{if(r){gl.deleteTexture(r.t);gl.deleteFramebuffer(r.b);if(r.z)gl.deleteTexture(r.z)}};
function postSize(){const w=cv.width,h=cv.height;if(RTG.w===w&&RTG.h===h)return true;for(const k of['S','T','B1','B2','B3','R','A','A2'])free3(RTG[k]);if(RTG.m){gl.deleteFramebuffer(RTG.m);gl.deleteRenderbuffer(RTG.mc);gl.deleteRenderbuffer(RTG.mz)}
 RTG.S=mkRT(w,h,HDR,1);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){GFX=0;gl.bindFramebuffer(gl.FRAMEBUFFER,null);return false}
 RTG.T=mkRT(w/4,h/4,HDR);RTG.B1=mkRT(w/8,h/8,HDR);RTG.B2=mkRT(w/16,h/16,HDR);RTG.B3=mkRT(w/32,h/32,HDR);RTG.R=mkRT(w/4,h/4,HDR);RTG.A=mkRT(w/2,h/2,gl.RGBA8);RTG.A2=mkRT(w/2,h/2,gl.RGBA8);
 const n=min(4,(gl.getInternalformatParameter(gl.RENDERBUFFER,HDR,gl.SAMPLES)||[0])[0]||0);RTG.m=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,RTG.m);const rb=(f,a)=>{const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r);return r};RTG.mc=rb(HDR,gl.COLOR_ATTACHMENT0);RTG.mz=rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){GFX=0;gl.bindFramebuffer(gl.FRAMEBUFFER,null);return false}
 RTG.w=w;RTG.h=h;return true}
const postBegin=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,GFX>0&&!NOPOST&&postSize()?RTG.m:null)};
// étalonnage : teinte des ombres + saturation, teinte des lumières + contraste
const GRD=[{a:[.95,.97,1.07,RG.couleurs],b:[1.05,1.02,.98,RG.contraste]},{a:[1.02,.93,1.08,1.12],b:[1.1,1.03,.95,.18]}];
const pass=(P,to,tex,f)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.b:null);gl.viewport(0,0,to?to.w:cv.width,to?to.h:cv.height);gl.useProgram(P.p);tex.forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE3+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(P.u[n],3+i)});f(P.u);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
function postEnd(V,fov,asp,mode0){if(GFX<1||NOPOST)return;const w=RTG.w,h=RTG.h;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RTG.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RTG.S.b);gl.blitFramebuffer(0,0,w,h,0,0,w,h,GFX>1||RG.flouFond>0?gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT:gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]);
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(false);gl.bindVertexArray(fsv);const S=RTG.S,on=!(SCN&&SCN.m==='imp');let ray=0;
 if(on){pass(XD,RTG.T,[['a',S.t]],u=>gl.uniform4f(u.px,1/w,1/h,0,0));pass(XB,RTG.B1,[['a',RTG.T.t]],u=>{gl.uniform4f(u.px,1/RTG.T.w,1/RTG.T.h,0,0);gl.uniform4f(u.k,HDR===gl.RGBA8?.94:.98,0,0,0)});
  pass(XD,RTG.B2,[['a',RTG.B1.t]],u=>gl.uniform4f(u.px,1/RTG.B1.w,1/RTG.B1.h,0,0));pass(XD,RTG.B3,[['a',RTG.B2.t]],u=>gl.uniform4f(u.px,1/RTG.B2.w,1/RTG.B2.h,0,0));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);pass(XU,RTG.B2,[['a',RTG.B3.t]],u=>{gl.uniform4f(u.px,1/RTG.B3.w,1/RTG.B3.h,0,0);gl.uniform4f(u.k,.95,0,0,0)});pass(XU,RTG.B1,[['a',RTG.B2.t]],u=>{gl.uniform4f(u.px,1/RTG.B2.w,1/RTG.B2.h,0,0);gl.uniform4f(u.k,.8,0,0,0)});
  // soleil bas à l'écran ?
  const L=norm([SUN[0],.2,SUN[2]]),p=[0,1,2].map(i=>eye[i]+L[i]*200),q=V[3]*p[0]+V[7]*p[1]+V[11]*p[2]+V[15];if(GFX>1&&q>0&&!(SCN&&SCN.m==='cut')){const x=(V[0]*p[0]+V[4]*p[1]+V[8]*p[2]+V[12])/q,y=(V[1]*p[0]+V[5]*p[1]+V[9]*p[2]+V[13])/q,m=max(abs(x),abs(y));ray=clamp((2.1-m)/1.1,0,1);if(ray>.02)pass(XR,RTG.B1,[['a',RTG.T.t],['b',S.z]],u=>{gl.uniform4f(u.px,0,0,asp,0);gl.uniform4f(u.k,x*.5+.5,y*.5+.5,ray*1.25,0);gl.uniform3f(u.tint,...(ARN?[.8,.2,.08]:[.78,.55,.3].map((v,i)=>lerp(v,[.8,.2,.08][i],HELL))))})}
  gl.disable(gl.BLEND);if(GFX>1)pass(XA,RTG.A,[['b',S.z]],u=>{const t=Math.tan(fov/2);gl.uniform4f(u.px,2/w,2/h,0,0);gl.uniform4f(u.k,t*asp,t,.42,2.1)});if(GFX>1)pass(XD,RTG.A2,[['a',RTG.A.t]],u=>gl.uniform4f(u.px,1/RTG.A.w,1/RTG.A.h,0,0))}
 const G=GRD[ARN],men=mode0==='menu',cu=SCN&&SCN.m==='cut';
 pass(XC,null,[['a',S.t],['b',S.z],['c',RTG.T.t],['d',RTG.B1.t],['e',RTG.A2.t]],u=>{gl.uniform4f(u.px,2/w,2/h,4/w,4/h);gl.uniform2f(u.k2,RG.exposition,RG.nettete);gl.uniform4f(u.k3,RG.grain,0,0,0);gl.uniform4f(u.k,on?1:0,GFX>1&&!cu?1:0,RG.flouFond,.62);gl.uniform4f(u.g1,...G.a);gl.uniform4f(u.g2,...G.b);gl.uniform4f(u.g3,clamp(shakeV*.02-.004,0,.012),men?6.5*dofM:22,men?15*dofM:75,RG.coins)});
 gl.enable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0)}
let shakeV=0,dofM=1;
