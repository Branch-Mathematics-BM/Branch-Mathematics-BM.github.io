"use strict";
let checks={momentTailIntervals:0,momentMatches:0,independentMomentMatches:0,positiveNodes:0,positiveWeights:0,totalMassOrder:0,randomMassBounds:0,randomExactAtomRecoveries:0,firstMomentJensen:0,fieldValues:0,fieldJetMatches:0};
let max={momentRelative:0,independentMomentRelative:0,tailRelative:0,randomRelative:0,jetRelative:0,eigenNodeDifference:0,massMethodRelative:0};
const ck=(v,m)=>{if(!v)throw Error(m)}, sum=a=>a.reduce((s,x)=>s+x,0), near=(a,b)=>Math.abs(a-b)/Math.max(1e-30,Math.abs(a),Math.abs(b)), rr=x=>Number(x.toPrecision(12));
function solve(A,b){let M=A.map((r,i)=>r.concat(b[i])),n=b.length;for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;[M[k],M[p]]=[M[p],M[k]];let z=M[k][k];ck(Math.abs(z)>1e-18,"singular");for(let j=k;j<=n;j++)M[k][j]/=z;for(let i=0;i<n;i++)if(i!==k){let c=M[i][k];for(let j=k;j<=n;j++)M[i][j]-=c*M[k][j];}}return M.map(r=>r[n]);}
const poly=(p,x)=>p.reduceRight((a,c)=>a*x+c,0);
function roots(p){if(p.length===2)return [-p[0]/p[1]];let cuts=[0,...roots(p.slice(1).map((c,i)=>c*(i+1))),1],r=[];for(let i=0;i+1<cuts.length;i++){let lo=cuts[i],hi=cuts[i+1],v=poly(p,lo);if(v*poly(p,hi)>=0)continue;for(let k=0;k<65;k++){let mid=(lo+hi)/2;if(v*poly(p,mid)>0)lo=mid;else hi=mid;}r.push((lo+hi)/2)}ck(r.length===p.length-1,"roots");return r;}
function quad(m,q){let H=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>m[i+j])),P=solve(H,Array.from({length:q},(_,i)=>-m[q+i])).concat(1),u=roots(P),w=solve(Array.from({length:q},(_,i)=>u.map(x=>x**i)),m.slice(0,q));for(let i=0;i<q;i++){ck(u[i]>0&&u[i]<1,"node");ck(w[i]>0,"weight");checks.positiveNodes++;checks.positiveWeights++}for(let j=0;j<2*q;j++){let err=near(sum(w.map((x,i)=>x*u[i]**j)),m[j]);ck(err<2e-8,"moment");checks.momentMatches++;max.momentRelative=Math.max(max.momentRelative,err)}return {u,w};}
// Independently form orthonormal polynomials and symmetric Jacobi matrix,
// then Jacobi eigenvalue rotations.  No root bracketing or Vandermonde.
function eigenQuad(m,q){let inner=(p,r)=>sum(p.flatMap((x,i)=>r.map((y,j)=>x*y*m[i+j]))),polys=[];
 for(let j=0;j<q;j++){let p=Array(j+1).fill(0);p[j]=1;for(let k=0;k<j;k++){let v=inner(p,polys[k]);for(let i=0;i<polys[k].length;i++)p[i]-=v*polys[k][i];}let norm=Math.sqrt(inner(p,p));polys.push(p.map(v=>v/norm));}
 let J=polys.map(p=>polys.map(r=>inner([0,...p],r))),V=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>i===j?1:0));
 for(let iter=0;iter<300;iter++){let a=0,b=0,v=0;for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)if(Math.abs(J[i][j])>v){a=i;b=j;v=Math.abs(J[i][j])}if(v<1e-15)break;let angle=.5*Math.atan2(2*J[a][b],J[b][b]-J[a][a]),c=Math.cos(angle),s=Math.sin(angle),aa=J[a][a],bb=J[b][b],ab=J[a][b];for(let k=0;k<q;k++)if(k!==a&&k!==b){let x=J[k][a],y=J[k][b];J[k][a]=J[a][k]=c*x-s*y;J[k][b]=J[b][k]=s*x+c*y}J[a][a]=c*c*aa-2*s*c*ab+s*s*bb;J[b][b]=s*s*aa+2*s*c*ab+c*c*bb;J[a][b]=J[b][a]=0;for(let k=0;k<q;k++){let x=V[k][a],y=V[k][b];V[k][a]=c*x-s*y;V[k][b]=s*x+c*y}}
 let ids=Array.from({length:q},(_,i)=>i).sort((i,j)=>J[i][i]-J[j][j]);return {u:ids.map(i=>J[i][i]),w:ids.map(i=>m[0]*V[0][i]**2)};
}
function moments(R,K,N){let T=R*R/(1+R*R),s=Array(K+1).fill(0),comp=s.slice();for(let j=1;j<=N;j++){let t=R*R/(R*R+j*j),u=t/T,w=2*t**1.5;for(let k=0;k<=K;k++){let z=w-comp[k],y=s[k]+z;comp[k]=(y-s[k])-z;s[k]=y;w*=u;}}
 let lo=[],hi=[];for(let k=0;k<=K;k++){let power=2*k+2,C=2*R**(2*k+3)/T**k/power;lo.push(s[k]+C/(N+1)**power*(1+R*R/(N+1)**2)**(-k-1.5));hi.push(s[k]+C/N**power);}
 return {m:lo.map((v,i)=>(v+hi[i])/2),lo,hi,T};}
const total=(Q,T)=>sum(Q.w.map((w,i)=>w/(Q.u[i]*T)**1.5));
function compare(m,q,T){let A=quad(m,q),B=eigenQuad(m,q);for(let j=0;j<2*q;j++){let e=near(sum(B.w.map((w,i)=>w*B.u[i]**j)),m[j]);ck(e<2e-8,"independent moment");checks.independentMomentMatches++;max.independentMomentRelative=Math.max(max.independentMomentRelative,e);}for(let i=0;i<q;i++){let e=Math.abs(A.u[i]-B.u[i]);ck(e<2e-6,"nodes disagree");max.eigenNodeDifference=Math.max(max.eigenNodeDifference,e)}
 let e=near(total(A,T),total(B,T));ck(e<2e-5,"mass methods");max.massMethodRelative=Math.max(max.massMethodRelative,e);return A;}
const force=(r,z,w)=>sum(w.map((m,i)=>m*r/(r*r+z[i]*z[i])**1.5));
let panels=[];
for(let R of [.1,.25,.5,1,2,4,8]){
 let a=moments(R,9,32768),b=moments(R,9,65536);for(let j=0;j<a.m.length;j++){let e=Math.max(0,a.lo[j]-b.m[j],b.m[j]-a.hi[j])/b.m[j];ck(e<2e-13,"tail interval");checks.momentTailIntervals++;max.tailRelative=Math.max(max.tailRelative,e);}let last=0,rs=[];
 for(let q=1;q<=5;q++){let Q=compare(b.m,q,b.T),M=total(Q,b.T);ck(M>last,"mass monotonic");if(q>1)checks.totalMassOrder++;last=M;
  if(q===1){let jensen=b.m[0]*(b.T*b.m[1]/b.m[0])**-1.5;ck(near(jensen,M)<1e-12,"Jensen");checks.firstMomentJensen++}
  let z=Q.u.map(u=>R*Math.sqrt(1/(u*b.T)-1)),w=Q.w.map((w,i)=>w/(Q.u[i]*b.T)**1.5);
  for(let k=0;k<2*q;k++){let direct=sum(w.map((m,i)=>m*(R*R/(R*R+z[i]*z[i]))**(k+1.5))),expected=b.m[k]*b.T**k, e=near(direct,expected);ck(e<2e-8,"physical jet");checks.fieldJetMatches++;max.jetRelative=Math.max(max.jetRelative,e);}
  // Independent image force from moment0 at each new radius, central mass included.
  let sampling=[];for(let f of [.5,.8,1,1.2,2,10,100]){let r=f*R,C=moments(r,0,65536),target=(1+C.m[0])/(r*r),actual=1/(r*r)+force(r,z,w);if(f===1)ck(near(actual,target)<1e-9,"local force");sampling.push([f,rr(actual/target)]);checks.fieldValues++}
  rs.push({q,minimumTotalMassIncludingCenter:rr(1+M),pairDistances:z.map(rr),pairMasses:w.map(rr),relativeForceVsCompact:sampling});
 }
 panels.push({radiusOverCircumference:R,offCenterMoments:b.m.map(rr),scaleT:rr(b.T),tailIntervalRelativeWidth:rr((b.hi[0]-b.lo[0])/b.m[0]),rules:rs});
}
let seed=434;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let trial=0;trial<400;trial++){let count=3+rnd(7),u=Array.from({length:count},(_,j)=>(j+1)/(count+1)),w=u.map(()=>1+rnd(20)),m=Array.from({length:8},(_,k)=>sum(w.map((w,i)=>w*u[i]**k))),actual=sum(w.map((w,i)=>w/u[i]**1.5));
 for(let q=1;q<=Math.min(4,count);q++){let Q=compare(m,q,1),v=total(Q,1);ck(v<=actual*(1+2e-7),"finite mass bound");checks.randomMassBounds++;if(q===count){let e=near(v,actual);ck(e<2e-7,"finite atom exact");checks.randomExactAtomRecoveries++;max.randomRelative=Math.max(max.randomRelative,e);}}
}
console.log(JSON.stringify({checks,max,panels}));
