let LOD=0,GH=null,FL=0;
const TC=[hex('#12c4d8'),hex('#f2404a')],WH=[1,1,1],BK=hex('#1d1a2c'),PK=hex('#ff8fa0'),RD=hex('#e8353f'),YL=hex('#ffd23c'),GY=hex('#c9cede'),DK=hex('#2f2b42'),LE=hex('#7a4b2c');
const part=(M,g,x,y,z,sx,sy,sz,col,pat=0,rx=0,ry=0,rz=0)=>{
 if(LOD&&max(sx,sy,sz)<LOD)return;const Q=DYN.g[g];if(Q.n>=Q.cap)return;const D=Q.data,o=Q.n++*16;
 let A,B,C,E,F2,G2,I,J,K;if(rx||ry||rz){const a=cos(rx),b=sin(rx),c=cos(ry),d=sin(ry),e=cos(rz),f=sin(rz);A=(c*e+d*b*f)*sx;B=a*f*sx;C=(-d*e+c*b*f)*sx;E=(-c*f+d*b*e)*sy;F2=a*e*sy;G2=(d*f+c*b*e)*sy;I=d*a*sz;J=-b*sz;K=c*a*sz}else{A=sx;F2=sy;K=sz;B=C=E=G2=I=J=0}
 for(let i=0;i<3;i++){const p=M[i],q=M[4+i],r=M[8+i];D[o+i]=p*A+q*B+r*C;D[o+4+i]=p*E+q*F2+r*G2;D[o+8+i]=p*I+q*J+r*K;D[o+12+i]=p*x+q*y+r*z+M[12+i]}
 let k=pat;if(GH){col=GH.c;k=9+GH.a*.95}else if(FL)k=pat+FL*.9;const l=GH?0:FL;D[o+3]=col[0]+(1-col[0])*l;D[o+7]=col[1]+(1-col[1])*l;D[o+11]=col[2]+(1-col[2])*l;D[o+15]=k};
const seg=(M,a,b,r,c,pat=0)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d)||.001;part(M,CYL,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,c,pat,Math.acos(clamp(d[1]/l,-1,1)),atan2(d[0],d[2]))};
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},vadd=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vmix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const PA=0,PAS=0,ADR=[],anPass=()=>{},tmShadow=VP=>persoShadow(VP),tmDraw=(V,SM,ol)=>persoDraw(V,SM,ol);
// état du début jouable et de la rencontre avec Rin (lu partout)
const PRO={on:0,st:'',t:0,w:-1,h:0,cut:0,k:null,mu:'',sv:'',pr:0,go:0},RI={on:0,st:''};
