"use strict";
const assert=(c,m)=>{if(!c)throw Error(m)};
const min=Math.min,max=Math.max,abs=Math.abs;
let contracts=0,gridComparisons=0,backtracks=0,backtrackSteps=0,zeroReachable=0,nonzeroFloor=0,lateDominance=0;
const hist={},examples=[],ledger=[];
function interval(q,ds){let lo=q,hi=q;for(const d of ds){lo=max(0,lo-d,d-hi);hi+=d}return[lo,hi]}
function sharp(q,ds){const S=q+ds.reduce((a,b)=>a+b,0),M=max(q,...ds);return[max(0,2*M-S),S]}
function backtrack(q,ds,t){let I=[[q,q]];for(const d of ds){const [l,h]=I.at(-1);I.push([max(0,l-d,d-h),h+d])}if(t<I.at(-1)[0]||t>I.at(-1)[1])return null;
 const radii=[t];for(let j=ds.length-1;j>=0;j--){const d=ds[j],[l,h]=I[j],s=max(l,abs(t-d));assert(s<=min(h,t+d),"backtrack intersection");radii.push(s);t=s}return radii.reverse()}
function check(q,ds){
 // All values are in quarter-units; independently build reachable grid via explicit triangle tests.
 const S=q+ds.reduce((a,b)=>a+b,0),[lo,hi]=sharp(q,ds),I=interval(q,ds);assert(lo===I[0]&&hi===I[1],"closed form");
 let reached=new Set([q]);for(const d of ds){const nx=new Set;for(const p of reached)for(let t=0;t<=p+d;t++)if(abs(p-d)<=t)nx.add(t);reached=nx}
 const witnesses=[];for(let t=0;t<=S+1;t++){
   const yes=lo<=t&&t<=hi;assert(reached.has(t)===yes,"grid reachable");gridComparisons++;
   const path=backtrack(q,ds,t);assert(Boolean(path)===yes,"backtrack existence");
   if(path){assert(path[0]===q&&path.at(-1)===t,"path ends");for(let i=0;i<ds.length;i++){const p=path[i],v=path[i+1],d=ds[i];assert(abs(p-d)<=v&&v<=p+d,"triangle");backtrackSteps++}backtracks++;if(t===lo||t===hi)witnesses.push(path)}
 }
 contracts++;if(lo===0)zeroReachable++;else nonzeroFloor++;
 if(ds.at(-1)>q+ds.slice(0,-1).reduce((a,b)=>a+b,0))lateDominance++;
 hist[ds.length]=(hist[ds.length]||0)+1;
 if(processArgs().includes("--full"))ledger.push({q,ds,lo,hi,witnesses});
}
function processArgs(){return typeof process!=="undefined"?process.argv:[]}
for(let n=1;n<=6;n++){
 function rec(ds){if(ds.length===n){for(const q of [0,4,12])check(q,ds);return}for(const d of [1,2,4,8])rec([...ds,d])}
 rec([]);
}
for(const [q,ds] of [[0,[2,2]],[0,[1,1,7]],[0,[2,3,4]],[4,[1,2]],[4,[2,2]]]){
 const [l,h]=sharp(q,ds);examples.push({q,ds,range:[l,h],minPath:backtrack(q,ds,l),maxPath:backtrack(q,ds,h)});
}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b!==0n,"div zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const A=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),D=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),neg=a=>Q(-a[0],a[1]),B=(a,b)=>A(a,neg(b)),sq=a=>M(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],show=a=>a.join("/");
const dot=(a,b)=>A(M(a[0],b[0]),M(a[1],b[1])),sm=(a,t)=>a.map(x=>M(x,t)),vs=(a,b)=>a.map((x,i)=>B(x,b[i])),va=(a,b)=>a.map((x,i)=>A(x,b[i])),norm=a=>dot(a,a);
const dir=t=>{let z=A(Q(1),sq(t));return[D(B(Q(1),sq(t)),z),D(M(Q(2),t),z)]};
let seed=0x89abcdee;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let physHistories=0,physicalJumps=0,unitChecks=0,velocityChecks=0,energyChecks=0,conicChecks=0,apsidalChecks=0,rangeChecks=0,physLedger=[];
for(let z=0;z<750;z++){
 let mu=Q(2+rnd(9)),q0=Q(rnd(5),5),vec=[q0,Q(0)],initialMu=mu,prevE=null,ds=[],rows=[];
 for(let j=0,n=1+rnd(10);j<n;j++){
   let d=Q(1+rnd(20),1+rnd(8)),nvec=dir(Q(rnd(31)-15,1+rnd(9))),tvec=[neg(nvec[1]),nvec[0]];
   assert(eq(norm(nvec),Q(1))&&eq(dot(nvec,tvec),Q(0)),"unit frame");unitChecks++;
   let u=A(mu,dot(vec,nvec)),r=D(Q(1),u),vr=neg(dot(vec,tvec)),vt=u,v=va(sm(nvec,vr),sm(tvec,vt));
   assert(le(Q(0),u)&&u[0]>0n,"positive radius");
   let E=B(D(norm(v),Q(2)),D(mu,r));assert(eq(norm(vec),A(sq(mu),M(Q(2),E))),"pre-jump conic");conicChecks++;
   if(prevE)assert(eq(E,prevE),"fixed orbit energy");energyChecks++;
   let nu=A(mu,d),next=vs(vec,sm(nvec,d)),E2=B(E,D(d,r));
   assert(eq(E2,B(D(norm(v),Q(2)),D(nu,r))),"energy jump");energyChecks++;
   const ur=A(nu,dot(next,nvec)),vr2=neg(dot(next,tvec)),v2=va(sm(nvec,vr2),sm(tvec,ur));
   assert(eq(ur,u)&&eq(v2[0],v[0])&&eq(v2[1],v[1]),"unchanged state");velocityChecks++;
   assert(eq(norm(next),A(sq(nu),M(Q(2),E2)))&&E2[0]<0n,"post-jump bound");conicChecks++;
   ds.push(d);let sum=ds.reduce(A,q0),big=ds.reduce((m,d)=>le(m,d)?d:m,q0),lo=B(M(Q(2),big),sum);if(lo[0]<0n)lo=Q(0);
   assert(le(sq(lo),norm(next))&&le(norm(next),sq(sum))&&le(sum,B(nu,B(initialMu,q0))),"sharp range");rangeChecks++;
   rows.push({mu:show(nu),delta:show(d),r:show(r),E:show(E2),scaledEccSquared:show(norm(next)),lower:show(lo),upper:show(sum)});
   prevE=E2;mu=nu;vec=next;physicalJumps++;
 }
 physHistories++;if(processArgs().includes("--full"))physLedger.push({q0:show(q0),mu0:show(initialMu),steps:rows});
}
// Exact two-step apses from circular radius 1, G=1,h=1, mu0=1.
let exactExamples=[];
for(let a=1;a<=16;a++)for(let b=1;b<=16;b++){
 const x=Q(a,8),y=Q(b,8),mu=A(Q(1),A(x,y)),p=D(Q(1),A(Q(1),M(Q(2),x))),E1=neg(A(Q(1,2),x));
 for(const [name,r] of [["first periapsis",p],["first apoapsis",Q(1)]]){
  const E2=B(E1,D(y,r)),q=name==="first periapsis"?B(x,y):A(x,y),mag=q[0]<0n?neg(q):q;
  assert(eq(sq(mag),A(sq(mu),M(Q(2),E2))),"apsidal eccentricity");
  const rp=D(Q(1),A(mu,mag)),ra=D(Q(1),B(mu,mag));
  for(const R of [rp,ra])assert(eq(E2,B(D(Q(1),M(Q(2),sq(R))),D(mu,R))),"turning point");
  apsidalChecks+=3;
  if(a===4&&b===4)exactExamples.push({timing:name,mu:show(mu),eccentricity:show(D(mag,mu)),periapsis:show(rp),apoapsis:show(ra),energy:show(E2)});
 }
}
const result={quarterUnitGrid:{contracts,gridComparisons,backtracks,backtrackSteps,zeroReachable,nonzeroFloor,lateDominance,hist,examples},rationalPhysicalReplay:{physHistories,physicalJumps,unitChecks,velocityChecks,energyChecks,conicChecks,rangeChecks},twoImpulseApsidalChecks:apsidalChecks,exactExamples};
if(processArgs().includes("--full")){result.gridLedger=ledger;result.physicalLedger=physLedger}
console.log(JSON.stringify(result,null,2));
