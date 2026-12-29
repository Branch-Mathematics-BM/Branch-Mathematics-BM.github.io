'use strict';
let assertions=0;const ck=(x,m)=>{assertions++;if(!x)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
const F=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('den');const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a);
const pow=(a,n)=>{let b=F(1);for(let i=0;i<n;i++)b=mul(b,a);return b},sum=a=>a.reduce(add,F(0)),str=a=>a[0]+'/'+a[1],val=a=>Number(a[0])/Number(a[1]);
const exact=[],joint=[],uniform=[],projection=[],witness=[];
function expectation(w,f){return sum(w.map((a,i)=>mul(a,f[i])))}
// All exact single-radius bounds: use S-r² equal to positive squares.
for(let h of [0,1,4,9])for(let a of [1,2,3])for(let b=a+3;b<=a+6;b++)for(let c=a+1;c<b;c++){
 const roots=[a,c,b],S=roots.map(z=>h+z*z),low=F(S[0]),high=F(S[2]),f=roots.map(z=>F(1,z)),g=roots.map(z=>F(1,z**3));const fixtures=[];
 for(let n=1;n<=10;n++)for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){
  const weights=[F(i,n),F(j,n),F(n-i-j,n)],m=expectation(weights,S.map(x=>F(x))),q=expectation(weights,f),v=expectation(weights,g);
  const left=div(sub(high,m),sub(high,low)),right=sub(F(1),left),upper=add(mul(left,f[0]),mul(right,f[2])),upperG=add(mul(left,g[0]),mul(right,g[2]));
  ck(le(F(1),mul(pow(q,2),sub(m,F(h)))),'Jensen f');
  ck(le(F(1),mul(pow(v,2),pow(sub(m,F(h)),3))),'Jensen g');
  ck(le(q,upper)&&le(v,upperG),'secant');
  ck(le(f[2],q)&&le(q,f[0])&&le(g[2],v)&&le(v,g[0]),'mass only');
  const ratio=div(v,q);ck(le(F(1,b*b),ratio)&&le(ratio,F(1,a*a)),'weighted derivative ratio');
  ck(eq(q,upper)===(j===0)&&eq(v,upperG)===(j===0),'strict secant');
  ck(eq(mul(pow(q,2),sub(m,F(h))),F(1))===(i===n||j===n||i+j===0),'strict Jensen');
  ck(eq(mul(pow(v,2),pow(sub(m,F(h)),3)),F(1))===(i===n||j===n||i+j===0),'strict derivative Jensen');
  fixtures.push({w:[i,j,n-i-j],n,m:str(m),f:str(q),g:str(v),upper:str(upper),upperG:str(upperG),ratio:str(ratio)});
 }
 exact.push({h,S,fixtures});
}
// Exact cross-radius ratios: three or more factor pairs of the same integer.
for(const D of [105,165,195,225,315,385,495,525,585,693]){
 const roots=[];for(let x=1;x*x<D*D;x++){const y=Math.sqrt(x*x+D);if(Number.isInteger(y))roots.push([x,y]);}
 if(roots.length<2)continue;
 const h1=1,h2=h1+D,ordered=roots.sort((u,v)=>u[0]-v[0]);
 for(let i=0;i<ordered.length-1;i++)for(let k=i+1;k<ordered.length;k++){
  const [u,v]=ordered[i],[U,V]=ordered[k],out=[];
  for(let n=1;n<=15;n++)for(let j=0;j<=n;j++){
   const w=[F(j,n),F(n-j,n)],T1=expectation(w,[F(1,v),F(1,V)]),T2=expectation(w,[F(1,u),F(1,U)]),ratio=div(T2,T1);
   ck(le(F(V,U),ratio)&&le(ratio,F(v,u)),'joint radius ratio');
   ck(eq(ratio,F(v,u))===(j===n)&&eq(ratio,F(V,U))===(j===0),'strict ratio');
   out.push({n,j,T1:str(T1),T2:str(T2),ratio:str(ratio)});
  }
  joint.push({h1,h2,S:[h2+u*u,h2+U*U],roots:[u,v,U,V],out});
 }
}
// Smooth mean-preserving approximations: uniform S on shrinking intervals.
function U(a,b,h){let A=Math.sqrt(a-h),B=Math.sqrt(b-h);return [2/(A+B),2/(A*B*(A+B))]}
for(let A of [2,5,10])for(let B of [26,37,81])for(let f of [.2,.5,.8])for(let h of [0,A/4,A*.8]){
 const m=A+f*(B-A),lo=[(m-h)**-.5,(m-h)**-1.5],hi=[(1-f)*(A-h)**-.5+f*(B-h)**-.5,(1-f)*(A-h)**-1.5+f*(B-h)**-1.5];
 let oldLE=Infinity,oldUE=Infinity;const seq=[];
 for(let n=1;n<=9;n++){
  const delta=Math.min(m-A,B-m)/(2**n),z=U(m-delta,m+delta,h);
  const a=A+delta/2,b=B-delta/2,t=(b-m)/(b-a),L=U(A,A+delta,h),R=U(B-delta,B,h),w=L.map((v,i)=>t*v+(1-t)*R[i]);
  ck(Math.abs(t*a+(1-t)*b-m)<1e-12*Math.max(1,m),'mean retained');
  for(let i=0;i<2;i++){ck(z[i]>=lo[i]-1e-12&&z[i]<=hi[i]+1e-12,'smooth lower');ck(w[i]>=lo[i]-1e-12&&w[i]<=hi[i]+1e-12,'smooth upper')}
  const eL=z[0]-lo[0],eU=hi[0]-w[0];ck(eL<=oldLE+1e-12&&eU<=oldUE+1e-12,'approach endpoints');oldLE=eL;oldUE=eU;
  seq.push({delta,z,w,t,eL,eU});
 }
 uniform.push({A,B,m,h,lo,hi,seq});
}
// Independent numerical projection of a uniform-in-squared-radius drop measure.
// p(r) without 1/pi scale: 2 sqrt(b-r²)/(b-a) for a<=r²<b;
// below a use rationalized expression 2/(sqrt(b-r²)+sqrt(a-r²)).
function pU(a,b,s){if(s>=b)return 0;if(s>=a)return 2*Math.sqrt(b-s)/(b-a);return 2/(Math.sqrt(b-s)+Math.sqrt(a-s))}
function simpson(f,a,b,N){if(a===b)return 0;let z=f(a)+f(b),h=(b-a)/N;for(let i=1;i<N;i++)z+=(i%2?4:2)*f(a+i*h);return z*h/3}
let maxProjectionError=0;
for(let a of [2,5,10])for(let b of [26,37,81])for(let R2 of [0,a/2,a,(a+b)/2,b*.999,b]){
 const expected=Math.max(0,Math.min(1,(b-R2)/(b-a)));
 const C=Math.sqrt(Math.max(0,b-R2)),D=Math.sqrt(Math.max(0,a-R2));
 // r² = R² + t², t = C sin theta; integrand includes C cos theta.
 const split=C?Math.asin(Math.min(1,D/C)):0;
 const f=t=>2/Math.PI*pU(a,b,Math.min(b,R2+(C*Math.sin(t))**2))*C*Math.cos(t);
 const numerical=simpson(f,0,split,2048)+simpson(f,split,Math.PI/2,2048),error=Math.abs(numerical-expected);
 ck(error<2e-6,'independent projection quadrature');maxProjectionError=Math.max(maxProjectionError,error);
 projection.push({a,b,R2,expected,numerical,error});
}
// Explicit same measured P, same J, opposite reconstructed force signs.
const h=1,A=2,B=37,m=10,prob=[F(16,21),F(5,21)];
const eA=F(1,27),eB=expectation(prob,[F(1,8),F(1,125)]);
ck(eq(eB,F(17,175)),'exact B derivative');ck(eq(expectation(prob,[F(5),F(26)]),F(m)),'same mean');
for(let C of [F(1,32),F(1,8)]){const forceA=sub(mul(F(2),C),eA),forceB=sub(mul(F(2),C),eB);
 ck(forceA[0]>0n,'A attractive');ck((forceB[0]>0n)===eq(C,F(1,8)),'B force boundary');
 const smooth=[];for(let d of [.1,.01,.001]){const e1=U(10-d,10+d,h)[1],e2=(16*U(5-d,5+d,h)[1]+5*U(26-d,26+d,h)[1])/21;
 const g1=2*val(C)-e1,g2=2*val(C)-e2;ck(g1>0&&((g2>0)===eq(C,F(1,8))),'smooth sign control');smooth.push({d,e1,e2,g1,g2})}
 witness.push({h,A,B,m,J:m-A,C:str(C),forceA_scaled:str(forceA),forceB_scaled:str(forceB),smooth});
}
const compact={run:584,assertions,exactGroups:exact.length,exactDistributions:exact.reduce((n,x)=>n+x.fixtures.length,0),jointGroups:joint.length,jointDistributions:joint.reduce((n,x)=>n+x.out.length,0),uniformGroups:uniform.length,uniformCases:uniform.reduce((n,x)=>n+x.seq.length,0),projectionCases:projection.length,maxProjectionError,witness,fullGroups:exact.length+joint.length+uniform.length+projection.length+witness.length};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,exact,joint,uniform,projection}:compact));
