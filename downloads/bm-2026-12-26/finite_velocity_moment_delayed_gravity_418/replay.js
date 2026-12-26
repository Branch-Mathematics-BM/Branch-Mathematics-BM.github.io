"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a;}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],f=a=>a[0]+"/"+a[1];
const zero=Q(0),one=Q(1),fac=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z;},choose=(n,k)=>fac(n)/(fac(k)*fac(n-k));
function ok(v,m){if(!v)throw Error(m)}
const P=[[one],[zero,one]];
for(let n=1;n<40;n++){
 const p=Array(n+2).fill(zero);
 for(let i=0;i<P[n].length;i++)p[i+1]=add(p[i+1],mul(Q(2*n+1,n+1),P[n][i]));
 for(let i=0;i<P[n-1].length;i++)p[i]=sub(p[i],mul(Q(n,n+1),P[n-1][i]));
 P.push(p);
}
function monomialIntegral(n,m){
 return P[n].reduce((s,c,i)=>(i+m)%2?s:add(s,div(c,Q(i+m+1))),zero);
}
function byParts(n,m){
 if(m<n||(m-n)%2)return zero;
 let z=zero;for(let i=0;i<=n;i++)z=add(z,Q((i%2?-1n:1n)*choose(n,i),m-n+2*i+1));
 return mul(z,Q(fac(m),(2n**BigInt(n))*fac(n)*fac(m-n)));
}
let angularChecks=0,orthogonalTensorChecks=0,positiveDelayedCases=0,recurrenceChecks=0;
let examples=[];
for(let n=2;n<=32;n++){
 for(let m=0;m<=64;m++){
  const a=monomialIntegral(n,m),b=byParts(n,m);ok(eq(a,b),"Rodrigues check");angularChecks++;
  if(m>=n&&(m-n)%2===0){
   ok(a[0]>0n,"positive angular overlap");positiveDelayedCases++;
   if(m+2<=64){ok(eq(monomialIntegral(n,m+2),mul(a,Q((m+2)*(m+1),(m-n+2)*(m+n+3)))),"positive moment recurrence");recurrenceChecks++;}
   if(m===n)ok(eq(a,Q(2n**BigInt(n)*fac(n)**2n,fac(2*n+1))),"diagonal formula");
   if([2,4,8,16,32].includes(n)&&[n,n+2,n+10].includes(m))examples.push({n,firstDifferenceOrder:m,radialPower:m-1,angular:f(a),normalizedLeadingJet:f(mul(a,Q(fac(m-1))))});
  }else ok(a[0]===0n,"orthogonality/parity");
 }
 // Averaging over azimuth: even transverse powers a,b leave mu^c(1-mu^2)^k;
 // the omitted azimuth multiplier is positive and independent of mu.
 for(let k=0;2*k<n;k++)for(let c=0;c+2*k<n;c++){
  let z=zero;for(let j=0;j<=k;j++)z=add(z,mul(Q((j%2?-1n:1n)*choose(k,j)),monomialIntegral(n,c+2*j)));
  ok(z[0]===0n,"tensor orthogonality");orthogonalTensorChecks++;
 }
}
// Independent exact inverse orbit Taylor series. Algebraic scalar a+b*sqrt(p0),
// where p0 is the rational value of p at x=1. All final summed coefficients rational.
function orbit(p,weight,sign,order){
 const p0=p[0],A=(x=zero,y=zero)=>[x,y],AA=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],AN=x=>[neg(x[0]),neg(x[1])],
 AM=(x,y)=>[add(mul(x[0],y[0]),mul(p0,mul(x[1],y[1]))),add(mul(x[0],y[1]),mul(x[1],y[0]))],
 AS=(x,q)=>[mul(x[0],q),mul(x[1],q)];
 const Z=A(),O=A(one),C=x=>Array.from({length:order+1},(_,i)=>i?Z:A(x));
 const poly=x=>Array.from({length:order+1},(_,i)=>A(x[i]||zero));
 const pa=(x,y)=>x.map((v,i)=>AA(v,y[i])),ps=(x,q)=>x.map(v=>AS(v,q)),pn=x=>x.map(AN),
 pm=(x,y)=>x.map((_,k)=>{let z=Z;for(let i=0;i<=k;i++)z=AA(z,AM(x[i],y[k-i]));return z;});
 const comp=(x,y)=>{let z=C(zero);for(let i=order;i>=0;i--){z=pm(z,y);z[0]=AA(z[0],x[i]);}return z;};
 const PP=poly(p),W=poly(weight),inv=poly(Array.from({length:order+1},(_,i)=>Q(i%2?-1:1)));
 // v=sqrt(p0)*rational Taylor series; solve v²=p by coefficient recursion.
 const v=Array(order+1).fill(Z);v[0]=A(zero,Q(sign));
 for(let k=1;k<=order;k++){
  let s=zero;for(let j=1;j<k;j++)s=add(s,mul(p0,mul(v[j][1],v[k-j][1])));
  v[k]=A(zero,div(sub(p[k]||zero,s),mul(Q(2*sign),p0)));
 }
 const acc=pn(pm(PP,inv)),jerk=pm(pm(pa(ps(PP,Q(3)),C(Q(-2))),pm(inv,inv)),v),
 snap=pm(pa(ps(PP,Q(12)),ps(pm(PP,PP),Q(-15))),pm(pm(inv,inv),inv));
 const T=[null,v,ps(acc,Q(1,2)),ps(jerk,Q(1,6)),ps(snap,Q(1,24))];
 // Solve x(t)-1 + sum_j t^j T_j(x(t)-1)=0 recursively, because the free
 // coefficient of x at each degree appears with coefficient one.
 const delta=C(zero);
 for(let k=1;k<=order;k++){let r=Z;for(let j=1;j<=k;j++)r=AA(r,comp(T[j],delta)[k-j]);delta[k]=AN(r);}
 for(let k=1;k<=order;k++){let r=delta[k];for(let j=1;j<=k;j++)r=AA(r,comp(T[j],delta)[k-j]);ok(r[0][0]===0n&&r[1][0]===0n,"inverse residual");}
 const integral=C(zero);for(let k=1;k<=order;k++)integral[k]=AS(W[k-1],Q(1,k));
 return comp(integral,delta);
}
function combine(branches,order){
 const coeff=Array(order+1).fill(zero);let cancellation=0;
 for(const [p,w] of branches){
  const a=orbit(p,w,1,order),b=orbit(p,w,-1,order);
  for(let i=0;i<=order;i++){
   const radical=add(a[i][1],b[i][1]);ok(radical[0]===0n,"radical cancellation");cancellation++;
   coeff[i]=add(coeff[i],add(a[i][0],b[i][0]));
  }
 }
 return {coeff,cancellation};
}
const alpha=Array.from({length:5},(_,i)=>Q(i%2?-1:1,2));
const pA=[Q(1,2),zero,zero,zero,zero],pB=[Q(1,2),Q(-1),one,Q(-1),one],w0=[Q(1,2),zero,zero,zero,zero];
const a=combine([[pA,w0]],2),b=combine([[pB,w0]],2);
ok(eq(a.coeff[2],Q(1,4))&&eq(b.coeff[2],Q(-1,4)),"quadratic inverse");
const result=[];
for(const sign of [1,-1]){
 const branches=[-1,0,1].map(j=>{
  const p=alpha.slice();p[0]=add(p[0],Q(j,4));
  const w=j===0?[Q(1,4),zero,zero,Q(-16*sign),zero]:[Q(1,8),zero,zero,Q(8*sign),zero];
  return [p,w];
 });
 const z=combine(branches,4),target=sign===1?Q(199,256):Q(-57,256);
 ok(z.coeff.slice(0,4).every(c=>c[0]===0n)&&eq(z.coeff[4],target),"quartic inverse");
 result.push({model:sign===1?"C":"D",massTaylorThrough4:z.coeff.map(f),radicalCancellationChecks:z.cancellation});
}
// Additional 1D formal moment hierarchy consistency check with exact polynomial jets.
// M_k,t = -d_x M_(k+1) + k*A*M_(k-1), A_t=M_1, constant unit coupling.
// This is a symbolic check of the local derivative induction, NOT a spherical simulation.
let jets=0,leading=0;
for(let d=1;d<=10;d++)for(let n=2;n<=d+1;n++){
 const maxK=2*d+4;
 function evolve(sign){
  const M=Array.from({length:d+1},()=>Array.from({length:maxK},()=>Array(d+1).fill(zero)));
  const A=Array.from({length:d+1},()=>Array(d+1).fill(zero));
  for(let k=0;k<maxK;k++)for(let j=0;j<=d;j++){
   M[0][k][j]=Q((k+1)*(j+2)%7-3,7);
   if(j===d)M[0][k][j]=add(M[0][k][j],mul(Q(sign),monomialIntegral(n,k)));
  }
  for(let j=0;j<=d;j++)A[0][j]=Q(j%3-1,5);
  for(let t=0;t<d;t++){
   for(let j=0;j<d-t;j++)A[t+1][j]=div(M[t][1][j],Q(t+1));
   for(let k=0;k<maxK-t-1;k++)for(let j=0;j<d-t;j++){
    let z=mul(Q(-j-1),M[t][k+1][j+1]);
    if(k)for(let h=0;h<=t;h++)for(let i=0;i<=j;i++)z=add(z,mul(Q(k),mul(A[h][i],M[t-h][k-1][j-i])));
    M[t+1][k][j]=div(z,Q(t+1));
   }
  }return M;
 }
 const U=evolve(1),V=evolve(-1);
 for(let t=0;t<=d;t++)for(let j=0;j+t<=d;j++)for(let k=0;k<maxK-t;k++){
  const diff=sub(U[t][k][j],V[t][k][j]);
  const expected=(t+j<d)?zero:mul(Q((t%2?-2n:2n)*choose(d,t)),monomialIntegral(n,k+t));
  ok(eq(diff,expected),"formal jet induction");jets++;if(t+j===d&&diff[0])leading++;
 }
}
console.log(JSON.stringify({angularChecks,orthogonalTensorChecks,positiveDelayedCases,recurrenceChecks,formalMomentJetChecks:jets,nonzeroLeadingChecks:leading,examples,quadratic:{A:a.coeff.map(f),B:b.coeff.map(f),radicalCancellationChecks:a.cancellation+b.cancellation},quartic:result},null,2));
