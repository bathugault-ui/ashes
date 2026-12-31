// Effets « estampe » : vague d'écume, spirales de vent, feuilles d'érable.
// Planche de dessins : rouge = crème, vert = couleur de l'effet, bleu = couleur foncée, noir = encre.
const estAtlas=()=>{const k=document.createElement('canvas');k.width=k.height=1024;const X=k.getContext('2d'),CR_='#f00',CO='#0f0',DA='#00f',IK='#000';X.lineJoin=X.lineCap='round';
 const cell=(i,f)=>{X.save();X.beginPath();X.rect(i%4*256+3,(i>>2)*256+3,250,250);X.clip();X.translate(i%4*256+128,(i>>2)*256+128);f();X.restore()};
 const st=(w,c=IK)=>{X.strokeStyle=c;X.lineWidth=w;X.stroke()},fi=c=>{X.fillStyle=c;X.fill()};
 // griffe d'écume : pied en bas, s'enroule vers la droite
 const claw=(x,y,a,s,w=11)=>{X.save();X.translate(x,y);X.rotate(a);X.scale(s,s);X.beginPath();X.moveTo(-15,8);X.bezierCurveTo(-14,-10,-3,-25,15,-23);X.bezierCurveTo(25,-22,28,-14,22,-8);X.bezierCurveTo(20,-14,14,-15,11,-11);X.bezierCurveTo(17,-9,18,-3,13,1);X.bezierCurveTo(12,-4,7,-6,4,-2);X.bezierCurveTo(9,1,9,6,6,8);X.closePath();st(w/s*2);fi(CR_);X.save();X.clip();X.beginPath();X.moveTo(-17,9);X.bezierCurveTo(-13,-8,-4,-18,8,-19);X.bezierCurveTo(-3,-14,-7,-4,-7,9);X.closePath();fi(CO);X.beginPath();X.moveTo(-3,8);X.bezierCurveTo(-3,-3,1,-10,8,-14);st(1.7,CO);X.restore();X.restore()};
 cell(0,()=>claw(-24,66,0,5.1));
 cell(1,()=>{claw(44,74,.42,2.9);claw(-40,78,-.28,3.0);claw(-6,68,.04,4.3)});
 cell(2,()=>{X.beginPath();X.arc(0,0,86,0,7);st(34);fi(CR_);X.beginPath();X.arc(-14,16,56,.3,2.6);st(17,CO)});
 cell(3,()=>{X.beginPath();for(let j=0;j<5;j++){const a=-1.57+(j-2)*.86,l=[74,98,112,98,74][j];X.lineTo(cos(a-.43)*26,sin(a-.43)*26+12);X.lineTo(cos(a-.20)*l*.62,sin(a-.20)*l*.62+12);X.lineTo(cos(a)*l,sin(a)*l+12);X.lineTo(cos(a+.20)*l*.62,sin(a+.20)*l*.62+12)}X.lineTo(cos(.58)*26,sin(.58)*26+12);X.lineTo(5,40);X.lineTo(9,112);X.lineTo(-3,112);X.lineTo(-5,40);X.closePath();st(13);fi(CO);for(let j=0;j<5;j++){const a=-1.57+(j-2)*.86;X.beginPath();X.moveTo(0,16);X.lineTo(cos(a)*60,sin(a)*60+12);st(5,DA)}});
 // nuage enroulé
 cell(4,()=>{const lob=()=>{X.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10;X.moveTo(cos(a)*70+38,sin(a)*70);X.arc(cos(a)*70,sin(a)*70,36,0,7)}};lob();st(20);lob();fi(CR_);X.beginPath();X.arc(0,0,78,0,7);fi(CR_);X.beginPath();for(let i=0;i<110;i++){const q=i/109,a=q*14.5,d=5+q*76;X.lineTo(cos(a)*d,sin(a)*d)}st(15);st(9,CO)});
 cell(5,()=>{const H=[.92,.70,1,.66,.88,.74,.98,.62,.90,.72,.96,.68],s=(R0,R1,ro)=>{X.beginPath();for(let i=0;i<24;i++){const a=ro+i*PI/12,q=i%2?R0:R1*H[i>>1];X.lineTo(cos(a)*q,sin(a)*q)}X.closePath()};s(58,122,.1);fi(IK);s(47,100,.1);fi(CO);s(30,66,.22);fi(CR_)});
 // volute de fumée
 cell(6,()=>{const L=[[-46,26,48],[6,38,54],[54,22,42],[-22,-20,54],[34,-24,48]],p=d=>{X.beginPath();for(const[x,y,r]of L){X.moveTo(x+r+d,y);X.arc(x,y,r+d,0,7)}};p(12);fi(IK);p(0);fi(CR_);X.save();p(0);X.clip();X.beginPath();X.arc(-14,96,84,0,7);X.arc(58,84,62,0,7);fi(CO);X.restore();X.beginPath();X.arc(-22,-20,28,2.6,6.2);st(8);X.beginPath();X.arc(32,-22,22,3.4,7);st(8)});
 // traits de vent (vont vers la droite)
 cell(7,()=>{for(const[y,l,h]of[[-52,-60,-34],[0,-112,0],[50,-76,30]]){X.beginPath();X.moveTo(l,y);X.bezierCurveTo(l+60,y+h*.5,40,h*.6,112,h*.15);st(26);st(13,CR_)}});
 // pétale de cerisier
 cell(8,()=>{X.beginPath();X.moveTo(0,92);X.bezierCurveTo(-86,44,-84,-58,-26,-88);X.lineTo(0,-54);X.lineTo(26,-88);X.bezierCurveTo(84,-58,86,44,0,92);X.closePath();st(18);fi(CO);X.beginPath();X.moveTo(0,70);X.bezierCurveTo(-30,20,-26,-20,-14,-40);X.moveTo(0,70);X.bezierCurveTo(26,20,24,-16,14,-36);st(8,CR_)});
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,atl);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)};
const NSG=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
const vec3 INK=vec3(.030,.045,.040),FOAM=vec3(1.10,1.08,.94);`;
// --- vague laissée par la lame : aplats, traits d'encre, bord d'écume
const RBP=prog(`in vec3 p;in vec3 u;uniform mat4 VP;out vec3 q;void main(){q=u;gl_Position=VP*vec4(p,1.);}`,`in vec3 q;uniform vec3 c;uniform vec2 fs;out vec4 o;`+NSG+`
void main(){float a=q.x,v=q.y,s=q.z,w=N(vec2(s*2.6,3.))-.5,w2=N(vec2(s*9.,7.))-.5;
float lo=mix(.10,1.02,pow(a,1.25))+w*.10*(1.-a),x=(v-lo)/max(1.-lo,.02);if(x<0.)discard;
float aa=fwidth(x)*1.2,b=x+w*.10;
vec3 k=c*vec3(.05,.20,.30)+vec3(.0,.02,.03);k=mix(k,c*vec3(.42,.62,.55),smoothstep(-aa,aa,b-.20));k=mix(k,c*1.12,smoothstep(-aa,aa,b-.42));k=mix(k,mix(c,vec3(1.1),.55),smoothstep(-aa,aa,b-.70+w2*.08));k=mix(k,FOAM,smoothstep(-aa,aa,b-.84+w2*.16));
float l1=N(vec2(s*1.7,v*34.)),l2=N(vec2(s*1.2+9.,v*27.)),F=fs.x;
if(F>1.5&&F<2.5){k=c*vec3(.10,.10,.16);k=mix(k,c*vec3(.35,.42,.50),smoothstep(-aa,aa,b-.24));k=mix(k,c*vec3(.75,.85,.95),smoothstep(-aa,aa,b-.52));k=mix(k,vec3(.66,.76,.92),smoothstep(-aa,aa,b-.80+w2*.14));k=mix(k,vec3(1.0,1.05,1.12),smoothstep(-aa,aa,b-.90+w2*.10));}
if(F>2.5&&F<3.5)k=mix(k,vec3(1.02,1.08,1.14),smoothstep(-aa,aa,b-.74+w2*.22));
if(F>3.5){k=mix(c*vec3(.10,.34,.62),vec3(.62,.95,1.15),smoothstep(-aa,aa,b-.26));k=mix(k,vec3(1.12,1.18,1.2),smoothstep(-aa,aa,b-.50+w2*.2));float z=abs(N(vec2(s*5.+fs.y*9.,v*7.-fs.y*5.))-.5);k=mix(k,c*vec3(.05,.42,.90),1.-smoothstep(.020,.045,z));}
float q1=F<-.5?.85:F<.5?.0:.85,q2=F<-.5?1.:F<.5?.45:F>3.5?0.:1.;k=mix(k,INK,smoothstep(.76,.80,l1)*step(b,.80)*q1);k=mix(k,F>1.5&&F<2.5?vec3(.80,.88,1.):FOAM,smoothstep(.80,.84,l2)*step(.22,b)*step(b,.84)*q2);
float px=fwidth(v),sc=F>0.?step(.2,fract(F)):0.;if(sc>.5){vec3 cl=F<2.?vec3(.62,.96,1.05):F<3.?vec3(.62,.72,.92):vec3(1.02,1.10,1.16);k=mix(c*.95,cl,smoothstep(-aa,aa,v-.42+w2*.3));}k=mix(k,INK,smoothstep(px*3.4,px*2.,(v-lo))*(1.-sc));k=mix(k,sc>.5?c*vec3(.05,.16,.34):INK,smoothstep(px*(3.-sc*1.3),px*(1.6-sc*.7),1.-v));
o=vec4(k,1.);}`,['p','u']);
const rbB=gl.createBuffer(),rbV=gl.createVertexArray(),rbD=new Float32Array(6*400);gl.bindVertexArray(rbV);gl.bindBuffer(gl.ARRAY_BUFFER,rbB);gl.bufferData(gl.ARRAY_BUFFER,rbD.byteLength,gl.DYNAMIC_DRAW);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}gl.bindVertexArray(null);
// --- grande vague du 3e coup : un vrai volume qui roule et se brise
const WPR=[[-.92,0],[-.70,.16],[-.52,.38],[-.36,.64],[-.14,.88],[.14,1.0],[.44,.96],[.66,.78],[.72,.56],[.54,.68],[.34,.66],[.16,.50],[.08,.26],[.16,0]],WNU=28;
const WVP=prog(`in vec4 g;uniform mat4 VP;uniform vec4 P,D;out vec3 w;out vec2 q;void main(){float u=g.x,e=pow(max(1.-u*u,0.),.62),H=D.y*e*(.90+.10*sin(u*8.+P.w*3.));float z=(g.z*mix(.55,1.,D.z))*(H+.02)-u*u*D.x*.50,y=g.w*H,x=u*D.x;y+=D.w*g.w*e;z+=D.w*sign(g.z-.1)*1.2;x+=D.w*u*1.6;float C=cos(P.z),S=sin(P.z);w=vec3(P.x+x*C+z*S,y,P.y-x*S+z*C);q=vec2(u*D.x,g.y);gl_Position=VP*vec4(w,1.);}`,
`in vec3 w;in vec2 q;uniform vec3 c,sn;uniform vec4 D;uniform float ink;uniform vec2 fs;out vec4 o;`+NSG+`void main(){if(ink>.5){o=vec4(INK,1.);return;}
float u=q.x,v=q.y,n=N(vec2(u*3.1,v*5.)),n2=N(vec2(u*8.,2.)),aa=fwidth(v)*1.3,b=v+(n-.5)*.09+.02*sin(u*7.);
vec3 k=c*vec3(.05,.20,.30)+vec3(.0,.02,.03);k=mix(k,c*vec3(.30,.50,.48),smoothstep(-aa,aa,b-.10));k=mix(k,c*vec3(.62,.80,.6),smoothstep(-aa,aa,b-.19));k=mix(k,c*1.12,smoothstep(-aa,aa,b-.29));
float fl=u*(1.-v*.7)+(n-.5)*.10,l1=N(vec2(fl*15.,v*3.2)),l2=N(vec2(fl*12.+7.,v*2.6+4.));k=mix(k,INK,smoothstep(.75,.79,l1)*.9);k=mix(k,mix(c,vec3(1.1),.7),smoothstep(.72,.76,l2));
float F=fs.x,ab=F>1.5&&F<2.5?1.:0.,mr=F>2.5&&F<3.5?1.:0.,tp=step(3.5,F);
if(ab>.5){k=c*vec3(.08,.09,.16);k=mix(k,c*vec3(.28,.36,.46),smoothstep(-aa,aa,b-.16));k=mix(k,c*vec3(.70,.80,.92),smoothstep(-aa,aa,b-.30));k=mix(k,vec3(.72,.82,.98),smoothstep(.76,.79,l2));k=mix(k,INK,smoothstep(.78,.81,l1)*.8);}
if(tp>.5){k=mix(c*vec3(.08,.30,.58),vec3(.60,.93,1.12),smoothstep(-aa,aa,b-.14));k=mix(k,vec3(1.08,1.15,1.18),smoothstep(-aa,aa,b-.30));float z=abs(N(vec2(u*3.4+fs.y*4.,v*7.-fs.y*7.))-.5);k=mix(k,c*vec3(.05,.42,.92),1.-smoothstep(.018,.040,z));}
if(v>.62)k*=vec3(.42,.55,.60);
float f=smoothstep(.0,.012,v-.425+.05*mr-.14*(n2-.5)-.03*sin(u*11.))*(1.-smoothstep(.0,.012,v-.655+.07*(n2-.5)));float f1=smoothstep(.0,.012,v-.408+.05*mr-.14*(n2-.5)-.03*sin(u*11.))*(1.-smoothstep(.0,.012,v-.672+.07*(n2-.5)));k=mix(k,INK,f1);vec3 fm=mix(mix(FOAM,vec3(1.04,1.09,1.14),mr),vec3(.82,.90,1.02),ab)*mix(.80,1.,smoothstep(.45,.50,n));k=mix(k,fm,f);
float lace=N(vec2(u*5.,w.y*7.+3.));k=mix(k,FOAM,smoothstep(.72,.75,lace)*step(v,.33)*step(.12,v));
o=vec4(k,1.);}`,['g']);
const wvV=gl.createVertexArray(),wvN=(()=>{const V=[],I=[],m=WPR.length;for(let i=0;i<=WNU;i++)for(let j=0;j<m;j++)V.push(-1+2*i/WNU,j/(m-1),...WPR[j]);for(let i=0;i<WNU;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,a+1,b,b+1)}gl.bindVertexArray(wvV);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);return I.length})();
let SEA=[];const RIBS=[];
const seaS=s=>{const u=s.t/s.d;return{x:s.x+sin(s.yaw)*s.L*(1-(1-u)**2),z:s.z+cos(s.yaw)*s.L*(1-(1-u)**2),h:s.H*sst(0,.16,u)*(1-sst(.62,1,u)),w:s.W*(.55+.45*sst(0,.4,u)),c:1-sst(.5,.95,u)*.8,u}};
const ribDraw=(V,tm)=>{gl.enable(gl.DEPTH_TEST);for(const r of RIBS){let n=0;for(const p of r.P){const a=(r.t-p.t)/r.f;if(a<0||a>1||n>398)continue;for(const[k,v]of[['b',0],['e',1]]){const w=xf(r.M,...p[k]);rbD.set([w[0],w[1],w[2],a,v,p.s],n++*6)}}if(n<4)continue;gl.useProgram(RBP.p);gl.uniformMatrix4fv(RBP.u.VP,false,V);gl.uniform3fv(RBP.u.c,r.c);const fs=fxOf(r.c);gl.uniform2f(RBP.u.fs,fs,tm%50);gl.bindVertexArray(rbV);gl.bindBuffer(gl.ARRAY_BUFFER,rbB);gl.bufferSubData(gl.ARRAY_BUFFER,0,rbD,0,n*6);gl.drawArrays(gl.TRIANGLE_STRIP,0,n);
  // seconde traînée, plus fine, qui court à l'extérieur de la première
  if(fs>0){n=0;gl.uniform2f(RBP.u.fs,fs+.3,tm%50);let ix=0;const g0=fs===4?1.10:1.08,g1=fs===3?1.36:fs===4?1.22:1.30,lg=fs===4?0:.030;for(const p of r.P){const a=(r.t-lg-p.t)/(r.f*.86);ix++;if(a<0||a>1||n>398)continue;const j=fs===4?.055*sin(p.s*23+tm*60):0,e=p.e,lw=Math.min(1,.12+ix/(r.P.length*.45),.12+a*5);for(const[g,v]of[[g0,0],[g0+(g1-g0)*lw,1]]){const w=xf(r.M,e[0]*(g+j),e[1],e[2]*(g+j));rbD.set([w[0],w[1],w[2],a,v,p.s+3],n++*6)}}if(n>3){gl.bufferSubData(gl.ARRAY_BUFFER,0,rbD,0,n*6);gl.drawArrays(gl.TRIANGLE_STRIP,0,n)}}}
 if(!SEA.length)return;const U=WVP.u;gl.useProgram(WVP.p);gl.uniformMatrix4fv(U.VP,false,V);gl.uniform3fv(U.sn,SUN);gl.bindVertexArray(wvV);gl.depthMask(true);gl.enable(gl.CULL_FACE);
 for(const s of SEA){if(s.t<0)continue;const q=seaS(s);if(q.h<.03)continue;const fs=s.fs??fxOf(s.c);if(fs>=0&&s.fs==null)q.h*=FXH[fs]*(1+.18*pluie());gl.uniform2f(U.fs,fs,tm%50);gl.uniform4f(U.P,q.x,q.z,s.yaw,s.r+s.t*4);gl.uniform3fv(U.c,s.c);for(const ink of[1,0]){gl.cullFace(ink?gl.BACK:gl.FRONT);gl.uniform1f(U.ink,ink);gl.uniform4f(U.D,q.w,q.h,q.c,ink?(s.big?.05:.035):0);gl.drawElements(gl.TRIANGLES,wvN,gl.UNSIGNED_SHORT,0)}}
 gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE);gl.depthMask(false)};
// --- dessins posés dans la scène
const LEAF=[[.86,.13,.07],[.93,.30,.08],[.72,.07,.08],[.95,.50,.12]],PALE=[.70,.86,.62];
const drops=(x,y,z,n,v,dir,sp=1)=>{for(let i=0;i<n;i++){const g=dir==null?rnd(TAU):dir+rnd(sp,-sp),q=rnd(v,v*.25),s=rnd(.13,.05);P({x,y,z,vx:sin(g)*q,vy:rnd(v*.75,v*.15),vz:cos(g)*q,g:-15,dr:1.4,d:rnd(.55,.28),s0:s,s1:s*.5,k:6,e:2,c:PALE,hold:1,floor:1})}};
const leaves=(x,y,z,n,v,dir)=>{if(KL.bow){petals(x,y,z,n,v,dir);return}for(let i=0;i<n;i++){const g=dir==null?rnd(TAU):dir+rnd(1.1,-1.1),q=rnd(v,v*.3),s=rnd(.21,.12);P({x,y,z,vx:sin(g)*q,vy:rnd(v*.55,v*.1),vz:cos(g)*q,g:-2.6,dr:2.6,d:rnd(1.5,.8),s0:s,s1:s*.85,k:6,e:3,c:LEAF[rnd(4)|0],vr:rnd(7,-7),flip:rnd(9,4),hold:1,floor:1})}};
const foamRing=(x,z,r,n,s)=>{for(let i=0;i<n;i++){const g=i/n*TAU+rnd(.2),dx=sin(g),dz=cos(g);P({x:x+dx*r*.45,y:.30*s/.5,z:z+dz*r*.45,vx:dx*r*3.4,vz:dz*r*3.4,vy:1.2,dr:5.5,g:-4,d:rnd(.46,.34),s0:s*.35,s1:s*rnd(1.1,.8),k:6,e:i&1,c:G1,r:0,mir:dx<0?-1:1,hold:1})}};
const star=(x,y,z,s,c,d=.17)=>P({x,y,z,d,s0:s*.55,s1:s,k:6,e:5,c,hold:1});
const launchSea=(x,z,yaw)=>{SEA.push({x,z,yaw,t:0,d:.72,L:5.4,H:2.25,W:2.0,r:rnd(6),c:G1,hits:new Set(me.hits)});noise(260,1100,.45,.5,.6,'lowpass')};
const stepSea=dt=>{for(const s of SEA){if(s.t<0){s.t+=dt;continue}const a=seaS(s);s.t+=dt;const q=seaS(s);s.sp=(s.sp||0)-dt;const C=cos(s.yaw),S=sin(s.yaw);
  if(s.sp<0&&q.u<.8){s.sp=.035;for(let i=0;i<2;i++){const u=rnd(1,-1)*q.w*.9;drops(q.x+u*C+S*.5,q.h*.95*(1-(u/q.w)**2)+.1,q.z-u*S+C*.5,1,4.5,s.yaw,.7)}}
  if(!s.br&&q.u>.66){s.br=1;for(let i=0;i<9;i++){const u=(i/4-1)*q.w*.9,x=q.x+u*C+S*.7,z=q.z-u*S+C*.7;P({x,y:.28,z,vx:S*rnd(3.5,1.5)+u*C,vz:C*rnd(3.5,1.5)-u*S,vy:.6,dr:4,d:rnd(.5,.34),s0:.24,s1:rnd(.62,.42),k:6,e:6,c:PALE,r:rnd(.4,-.4),hold:1});drops(x,.5,z,2,4,s.yaw,1)}}
  if(q.u<.8)for(const e of[...E,...DUM]){const dum=!e.T_;if(s.hits.has(e)||(dum?e.dead:!alive(e)||e.t<.3&&e.st==='spawn'))continue;const dx=e.x-q.x,dz=e.z-q.z,f=dx*S+dz*C,l=dx*C-dz*S,r=dum?.4:e.T_.r;if(abs(l)<q.w*.92+r*.5&&f>-1.4&&f<.75+r){s.hits.add(e);{const o=s.dm?{dm:s.dm,slam:!s.q,nor:1,q:1}:ATK[1];dum?hitD(e,o):hitE(e,o,s.dm?1:.8)}}}
 }SEA=SEA.filter(s=>s.t<s.d)};
const TIPS=new Map;const tipsOf=(i,L)=>{if(TIPS.has(L))return TIPS.get(L);const o=[];let d=.2,n=0;for(let j=2;j<L.length-3;j++){const a=L[j-1].e,b=L[j].e;d+=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(d>.205){d=0;o.push([j,n++])}}TIPS.set(L,o);return o};
const drawEst=dt=>{if(FILM.on)return;
 for(const r of RIBS){const T_=tipsOf(r.i,r.P),big=r.big?1.25:r.sm||1;for(const[j,n]of T_){const p=r.P[j],a=(r.t-p.t)/(r.f*1.12);if(a<0||a>1)continue;const e=xf(r.M,...p.e),b=xf(r.M,...p.b),e2=xf(r.M,...r.P[j+3].e),t=norm(vsub(e2,e)),o=norm(vsub(e,b));let y=norm(cross(cam.z,t));const s0=dot(y,o),mir=(abs(s0)>.12?s0:y[1])<0?-1:1;y=y.map(v=>v*mir);
   const env=sin(PI*min(1,(n+1.2)/(T_.length+1.4))),k=(.20+.26*env)*[1.12,.78,.95][n%3]*big*min(1,a*9)*(1.12-.12*min(1,a*4))*(1-sst(.62,1,a))*(r.v?.30+.70*sst(.1,.6,abs(s0)):1),q=.16*(n%3-1)+a*.5,C=cos(q),S=sin(q),X=t.map((v,i)=>(v*C-y[i]*S)*k),Y=t.map((v,i)=>(y[i]*C+v*S)*k);if(k<.02)continue;
   quad(Q0,[0,1,2].map(i=>e[i]+Y[i]*.40),X,Y,r.c,1,6,n%3===1?1:0);
   if(!r.sp)r.sp=new Set;if(!paused&&a>.12&&!r.sp.has(n)){r.sp.add(n);if(n%2===0){const g=atan2(o[0]+t[0]*.8,o[2]+t[2]*.8);drops(e[0],e[1],e[2],1,5.5,g,.5)}}}}
 for(const s of SEA){if(s.t<0)continue;const q=seaS(s);if(q.h<.12)continue;quad(Q0,[q.x+sin(s.yaw)*.3,.04,q.z+cos(s.yaw)*.3],[cos(s.yaw)*q.w*1.35,0,-sin(s.yaw)*q.w*1.35],[sin(s.yaw)*1.9,0,cos(s.yaw)*1.9],[0,0,0],min(3.2,q.h*2),0);const C=cos(s.yaw),S=sin(s.yaw),sx=dot([S,0,C],cam.x),N_=s.big?17:11,kb=s.big?1.45:1;for(let i=0;i<N_;i++){const u=-.86+1.72*i/(N_-1),e=(1-u*u)**.62,H=q.h*e,f=.60*H-u*u*q.w*.5,x=u*q.w,k=(.20+.34*e)*[1.15,.78,1][i%3]*min(1,q.h*1.2)*kb,m=(abs(sx)>.3?sx:u*C)<0?-1:1,r=(.35+.18*sin(i*2.1+s.t*20))*-m,X=cam.x.map((v,j)=>(v*cos(r)*m+cam.y[j]*sin(r)*m)*k),Y=cam.y.map((v,j)=>(v*cos(r)-cam.x[j]*sin(r))*k);quad(Q1,[q.x+x*C+f*S,H*.86+k*.30,q.z-x*S+f*C],X,Y,s.c,1,6,i%3===1?1:0)}}
 // feuilles qui volent dans le dojo
 for(const l of AML){if(!paused){l.y-=dt*(.30+.12*sin(T*1.7+l.f));l.x+=dt*(.55+.5*sin(T*.9+l.f));l.z+=dt*.22*cos(T*1.1+l.f);l.a+=dt*l.w;if(l.y<.07){l.y=.07;l.rest=(l.rest||0)+dt;if(l.rest>4){l.rest=0;l.x=rnd(9.5,-10.5);l.z=rnd(6,-4);l.y=rnd(5.5,4.2)}}if(ZON||WLD){const a=l.x-cx,b=l.z-cz;if(a>11)l.x-=22;if(a<-11)l.x+=22;if(b>8)l.z-=18;if(b<-10)l.z+=18}else if(l.x>10.5||l.x<-11.5)l.x=-10.5}
  if(WLD&&G_().glace&&!W.cave?.fort){bill(Q1,[l.x,l.y,l.z],.03+l.s*.12,.03+l.s*.12,0,[1.05,1.08,1.15],l.y<=.071?0:1,20);continue}if(l.y<=.071)quad(Q1,[l.x,.05,l.z],[cos(l.f)*l.s,0,sin(l.f)*l.s],[sin(l.f)*l.s,0,-cos(l.f)*l.s],l.c,min(1,(4-(l.rest||0))*1.5),6,3);else bill(Q1,[l.x,l.y,l.z],l.s*(.35+.65*abs(cos(T*2.1+l.f))),l.s,l.a,l.c,1,6,3)}};
const AML=Array.from({length:16},(_,i)=>({x:Math.random()*20-10,y:Math.random()*5,z:Math.random()*10-4,f:Math.random()*6,a:Math.random()*6,w:Math.random()*2-1,s:.15+Math.random()*.08,c:LEAF[i%4]}));
const swirl=(o,s,c,r,v)=>{bill(Q1,o,s*1.9,s*1.9,0,c,.42,0);if(v){const n=norm(v),w=norm(cross(cam.z,n));quad(Q1,vadd(o,n,-s*1.7),n.map(x=>x*s*1.25),w.map(x=>x*s*.95),c,1,6,7)}bill(Q1,o,s,s,r,c,1,6,4)};
