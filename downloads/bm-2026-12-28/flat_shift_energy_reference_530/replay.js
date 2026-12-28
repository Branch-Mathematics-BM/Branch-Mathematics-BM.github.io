// Run 530: stationary Euclidean slice, independent metric two-jet replay.
const full=process.argv.includes("--full"), rows=[];
let seed=5302026; const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed};
const val=()=>rand()%7-3, ar=(n,f)=>Array.from({length:n},(_,i)=>f(i)), sum=(n,f)=>ar(n,f).reduce((a,b)=>a+b,0);
const mat=(n,f)=>ar(n,i=>ar(n,j=>f(i,j))), dot=(a,b)=>sum(a.length,i=>a[i]*b[i]), norm=A=>sum(A.length,i=>dot(A[i],A[i]));
let checks=0,maxerr=0;
function eq(a,b,tol=1e-8){let e=Math.abs(a-b);maxerr=Math.max(maxerr,e);if(e>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error(JSON.stringify({a,b,e}));checks++;}
function geometry(b,D,H,N,gN,hN){
 // D[i][j]=∂j beta_i; H[i][j][k]=∂j∂k beta_i.
 const d=(k,i)=>k?D[i][k-1]:0, h=(k,l,i)=>k&&l?H[i][k-1][l-1]:0;
 const dn=k=>k?gN[k-1]:0, hn=(k,l)=>k&&l?hN[k-1][l-1]:0;
 const g=mat(4,(i,j)=>i===0&&j===0?dot(b,b)-N*N:i===0?b[j-1]:j===0?b[i-1]:+(i===j));
 const gi=mat(4,(i,j)=>i===0&&j===0?-1/(N*N):i===0?b[j-1]/(N*N):j===0?b[i-1]/(N*N):+(i===j)-b[i-1]*b[j-1]/(N*N));
 const dg=ar(4,k=>mat(4,(i,j)=>i===0&&j===0?2*sum(3,l=>b[l]*d(k,l))-2*N*dn(k):i===0?d(k,j-1):j===0?d(k,i-1):0));
 const ddg=ar(4,k=>ar(4,l=>mat(4,(i,j)=>i===0&&j===0?2*sum(3,m=>d(k,m)*d(l,m)+b[m]*h(k,l,m))-2*(dn(k)*dn(l)+N*hn(k,l)):i===0?h(k,l,j-1):j===0?h(k,l,i-1):0)));
 const dgi=ar(4,k=>mat(4,(i,j)=>-sum(4,a=>sum(4,c=>gi[i][a]*dg[k][a][c]*gi[c][j]))));
 const L=(a,i,j)=>dg[i][a][j]+dg[j][a][i]-dg[a][i][j];
 const C=ar(4,a=>mat(4,(i,j)=>sum(4,u=>gi[a][u]*L(u,i,j))/2));
 const dC=ar(4,k=>ar(4,a=>mat(4,(i,j)=>sum(4,u=>dgi[k][a][u]*L(u,i,j)+gi[a][u]*(ddg[k][i][u][j]+ddg[k][j][u][i]-ddg[k][u][i][j]))/2)));
 const R=mat(4,(i,j)=>sum(4,a=>dC[a][a][i][j]-dC[j][a][i][a]+sum(4,c=>C[a][a][c]*C[c][i][j]-C[a][j][c]*C[c][i][a])));
 const scalar=sum(4,i=>dot(gi[i],R[i])), G=mat(4,(i,j)=>R[i][j]-g[i][j]*scalar/2);
 const n=[1/N,...b.map(x=>-x/N)], nn=A=>dot(n,A.map(r=>dot(r,n))), nG=G.map(r=>dot(r,n));
 const E=nn(G), Rnn=nn(R), S=ar(3,i=>G[i+1][i+1]), mix=nG.slice(1);
 const div=sum(3,i=>D[i][i]), q=norm(mat(3,(i,j)=>(D[i][j]+D[j][i])/2)), curl=ar(3,i=>D[(i+2)%3][(i+1)%3]-D[(i+1)%3][(i+2)%3]);
 const ddiv=ar(3,j=>sum(3,i=>H[i][i][j])), K=div/N, nk=-dot(b,ddiv)/(N*N)+div*dot(b,gN)/(N*N*N);
 eq(E,(div*div-q)/(2*N*N));eq(Rnn,nk-q/(N*N)+sum(3,i=>hN[i][i])/N);
 eq(Rnn,(E+sum(3,i=>S[i]))/2);
 // momentum constraint in orthonormal normal/spatial frame.
 for(let i=0;i<3;i++){
  let m=sum(3,j=>(H[j][i][j]+H[i][j][j])/(2*N)-(D[j][i]+D[i][j])*gN[j]/(2*N*N))-ddiv[i]/N+div*gN[i]/(N*N);
  eq(mix[i],-m);
 }
 const trD2=sum(3,i=>sum(3,j=>D[i][j]*D[j][i])), divF=div*div-trD2;
 eq(div*div-q,divF-dot(curl,curl)/2);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(R[i][j],R[j][i]);
 return {E,Rnn,S,mix,K,nk,curl,divF,q,R,G};
}
const Z=()=>mat(3,()=>0), Z3=()=>ar(3,Z);
let jets=0,zeroEnegative=0;
for(let t=0;t<900;t++){
 const b=ar(3,val),D=mat(3,val),H=ar(3,()=>{let a=Z();for(let i=0;i<3;i++)for(let j=i;j<3;j++)a[j][i]=a[i][j]=val();return a});
 const N=t%3+1,gN=t%3?ar(3,val):[0,0,0],hN=t%3?(()=>{let a=Z();for(let i=0;i<3;i++)for(let j=i;j<3;j++)a[j][i]=a[i][j]=val();return a})():Z();
 const r=geometry(b,D,H,N,gN,hN);jets++;
 if(N===1)eq(r.E+sum(3,i=>r.S[i])/3,(2*r.nk+r.K*r.K-3*r.q)/3);
 if(full)rows.push({kind:"jet",b,D,H,N,gN,hN,...r});
}
let azimuthal=0,radial=0,pg=0,negativeRho=0;
for(let x=1;x<=5;x++)for(let z=-2;z<=2;z++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){
 // Ω=a+c(x²+y²+z²), evaluate at y=0; derivative from product rule.
 const p=[x,0,z],v=[0,x,0],J=[[0,-1,0],[1,0,0],[0,0,0]],om=a+c*dot(p,p),o=p.map(u=>2*c*u);
 const b=v.map(u=>u*om),D=mat(3,(i,j)=>v[i]*o[j]+om*J[i][j]),H=ar(3,i=>mat(3,(j,k)=>v[i]*2*c*+(j===k)+J[i][j]*o[k]+J[i][k]*o[j]));
 const N=1+Math.abs(a),r=geometry(b,D,H,N,[0,0,0],Z());
 eq(r.E,-x*x*(o[0]*o[0]+o[2]*o[2])/(4*N*N));eq(r.K,0);
 if(c===0) for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(r.R[i][j],0);
 else {if(!(r.E<0))throw Error("azimuthal sign");negativeRho++}
 azimuthal++;if(full)rows.push({kind:"azimuthal",p,a,c,N,E:r.E,K:r.K,R:r.R});
}
function rad(p,f,fs,fss){
 return [p.map(x=>f*x),mat(3,(i,j)=>f*+(i===j)+2*fs*p[i]*p[j]),ar(3,i=>mat(3,(j,k)=>2*fs*(+(i===j)*p[k]+ +(i===k)*p[j]+ +(j===k)*p[i])+4*fss*p[i]*p[j]*p[k]))]
}
for(let x=0;x<=20;x++){
 const p=[x/20,0,0],s=dot(p,p),f=(1-s)**3,fs=-3*(1-s)**2,fss=6*(1-s),r=geometry(...rad(p,f,fs,fss),1,[0,0,0],Z());
 eq(2*r.E,6*f*f+8*s*f*fs);eq(2*r.E,(1-s)**5*(6-30*s));radial++;
 if(full)rows.push({kind:"compact_radial",p,E:r.E,K:r.K,Rnn:r.Rnn,S:r.S});
}
for(let r of [1,2,4,8,16,32])for(let M of [1,2,4,8])for(let sign of [-1,1]){
 const p=[r,0,0],s=r*r,f=sign*Math.sqrt(2*M)*s**(-.75),res=geometry(...rad(p,f,-.75*f/s,1.3125*f/(s*s)),1,[0,0,0],Z());
 eq(res.E,0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(res.R[i][j],0);pg++;
 if(full)rows.push({kind:"PG",r,M,sign,E:res.E,K:res.K,R:res.R});
}
// Rank-one derivative example beta=(x,0,0): normal rho=0, Rnn=-1.
for(let slope=-5;slope<=5;slope++)if(slope){
 const res=geometry([1,0,0],[[slope,0,0],[0,0,0],[0,0,0]],Z3(),1,[0,0,0],Z());eq(res.E,0);eq(res.Rnn,-slope*slope);
 if(!(sum(3,i=>res.S[i])<0))throw Error("missing negative stress");zeroEnegative++;
 if(full)rows.push({kind:"rank_one_counterexample",slope,E:res.E,S:res.S,Rnn:res.Rnn});
}
// Exact normalized periodic integrals by orthogonal integer Fourier amplitudes.
// Verify independently by discrete grid orthogonality (no alias for modes -2..2).
let periodic=0,points=0;
const modes=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,-1,1],[2,1,0],[0,2,-1]];
for(let t=0;t<64;t++){
 const amps=modes.map(k=>({k,a:ar(3,val),b:ar(3,val)}));
 let div2=0,strain2=0,curl2=0;
 for(const {k,a,b} of amps)for(const u of [a,b]){
  div2+=dot(u,k)**2/2;
  strain2+=norm(mat(3,(i,j)=>(u[i]*k[j]+u[j]*k[i])/2))/2;
  curl2+=sum(3,i=>(u[(i+2)%3]*k[(i+1)%3]-u[(i+1)%3]*k[(i+2)%3])**2)/2;
 }
 eq(div2-strain2,-curl2/2);
 let nd=0,ns=0,nc=0,nR=0;
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let l=0;l<7;l++){
  const p=[i,j,l].map(v=>v*2*Math.PI/7),b=[0,0,0],D=Z(),dd=[0,0,0];
  for(const {k,a,b:v} of amps){let q=dot(p,k),cs=Math.cos(q),sn=Math.sin(q),u=a.map((w,i)=>w*cs+v[i]*sn),du=a.map((w,i)=>-w*sn+v[i]*cs);
   for(let r=0;r<3;r++){b[r]+=u[r];dd[r]-=dot(u,k)*k[r];for(let z=0;z<3;z++)D[r][z]+=du[r]*k[z]}
  }
  let d=sum(3,i=>D[i][i]),q=norm(mat(3,(i,j)=>(D[i][j]+D[j][i])/2));nd+=d*d;ns+=q;nc+=sum(3,i=>(D[(i+2)%3][(i+1)%3]-D[(i+1)%3][(i+2)%3])**2);nR+=-dot(b,dd)-q;points++;
 }
 eq(nd/343,div2);eq(ns/343,strain2);eq(nc/343,curl2);eq(nR/343,div2-strain2);
 if(full)rows.push({kind:"periodic",amps,div2,strain2,curl2,grid:[nd/343,ns/343,nc/343,nR/343]});periodic++;
}
const result={run:530,jets,azimuthal,negativeRho,radial,pg,zeroEnegative,periodic,points,checks,maxerr,scope:"stationary Euclidean-slice GR; synthetic jets and periodic integrals, no observational fit"};
console.log(JSON.stringify(full?{result,rows}:result));
