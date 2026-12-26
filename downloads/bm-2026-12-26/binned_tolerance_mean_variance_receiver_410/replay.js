"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full"),ledger=[];
const A=(p,m)=>{if(!p)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0);
let seed=410;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
let C={systems:0,meanQueries:0,feasibleMeans:0,infeasibleMeans:0,oracleVertices:0,endpointComparisons:0,witnessChecks:0,momentQueries:0,rectangleFalseAccept:0,strictRestrictedMeans:0,sortSegments:0};
function receiver(bins,T,D,upper){
 let base=sum(bins.map(b=>b.m*b.x[0]))*D, top=sum(bins.map(b=>b.m*b.x.at(-1)))*D;
 if(T<base||T>top)return null;
 let seg=[],mu=bins.map(b=>b.m*b.x[0]*D),M2=sum(bins.map(b=>b.m*b.x[0]**2))*D;
 bins.forEach((b,i)=>{let x=b.x;
 if(upper){if(x.length>1)seg.push({i,s:x[0]+x.at(-1),cap:b.m*(x.at(-1)-x[0])*D})}
 else for(let j=1;j<x.length;j++)seg.push({i,s:x[j-1]+x[j],cap:b.m*(x[j]-x[j-1])*D});
 });
 seg.sort((a,b)=>upper?b.s-a.s:a.s-b.s);C.sortSegments+=seg.length;
 let rest=T-base;
 for(let e of seg){let take=Math.min(rest,e.cap);mu[e.i]+=take;M2+=take*e.s;rest-=take;if(!rest)break}
 A(rest===0,"allocation");
 let witness=bins.map((b,i)=>{
  let x=b.x,lo=x[0],hi=x.at(-1),m=b.m*D;
  if(!upper){for(let j=1;j<x.length;j++)if(mu[i]<=m*x[j]){lo=x[j-1];hi=x[j];break}}
  if(lo===hi)return {lo,hi,num:0,den:1};
  return {lo,hi,num:mu[i]-m*lo,den:m*(hi-lo)};
 });
 let checkMu=0,checkM2=0;
 witness.forEach(({lo,hi,num,den},i)=>{let m=bins[i].m*D;
  A(num>=0&&num<=den,"mass");let first=lo===hi?m*lo:m*lo+num,second=lo===hi?m*lo*lo:m*lo*lo+num*(lo+hi);
  A(first===mu[i],"first witness");checkMu+=first;checkM2+=second;C.witnessChecks++;
 });
 A(checkMu===T&&checkM2===M2,"witness moment");
 return {M2,witness};
}
// Independent vertices: each bin mass constraint, plus one global first moment.
// At a basic feasible law at most one bin has two support atoms; all other bins are singletons.
function oracle(bins,T,D){
 let min=Infinity,max=-Infinity;
 for(let pivot=0;pivot<bins.length;pivot++){
  function rec(i,M1,M2){
   if(i===bins.length){let B=bins[pivot],m=B.m*D,need=T-M1;
    for(let s=0;s<B.x.length;s++)for(let t=s;t<B.x.length;t++){
     let x=B.x[s],y=B.x[t];
     if(need<m*x||need>m*y)continue;
     C.oracleVertices++;let val=M2+m*x*x+(x+y)*(need-m*x);min=Math.min(min,val);max=Math.max(max,val);
    }return;
   }
   if(i===pivot){rec(i+1,M1,M2);return}
   let b=bins[i],m=b.m*D;
   for(let x of b.x)rec(i+1,M1+m*x,M2+m*x*x);
  }rec(0,0,0);
 }
 return Number.isFinite(min)?[min,max]:null;
}
function test(bins,T,D,label){
 C.meanQueries++;let lo=receiver(bins,T,D,false),hi=receiver(bins,T,D,true),O=oracle(bins,T,D);
 A(!!lo===!!O&&!!hi===!!O,"feasibility");
 if(!O){C.infeasibleMeans++;if(full)ledger.push({label,bins,T,D,feasible:false});return}
 C.feasibleMeans++;A(lo.M2===O[0]&&hi.M2===O[1]&&lo.M2<=hi.M2,"endpoint mismatch");C.endpointComparisons+=2;
 let naiveLo=sum(bins.map(b=>b.m*Math.min(...b.x.map(x=>x*x))))*D,naiveHi=sum(bins.map(b=>b.m*Math.max(...b.x.map(x=>x*x))))*D;
 if(lo.M2>naiveLo||hi.M2<naiveHi)C.strictRestrictedMeans++;
 let probes=[naiveLo,naiveHi,lo.M2,hi.M2,lo.M2-1,hi.M2+1,Math.floor((lo.M2+hi.M2)/2)];
 for(let x of probes){let exact=x>=lo.M2&&x<=hi.M2,rect=x>=naiveLo&&x<=naiveHi;A(!exact||rect,"marginal bound");C.momentQueries++;if(rect&&!exact)C.rectangleFalseAccept++}
 if(full)ledger.push({label,bins,T,D,lower:lo,upper:hi,naive:[naiveLo,naiveHi]});
 return {bins,T,D,lower:lo,upper:hi,naive:[naiveLo,naiveHi]};
}
// Exhaustive two ordered bins from support [0,1,2],[3,4,5], nonempty arbitrary subsets,
// two possible positive bin masses, all half-integer first moment total targets.
for(let sa=1;sa<8;sa++)for(let sb=1;sb<8;sb++)for(let ma=1;ma<=2;ma++)for(let mb=1;mb<=2;mb++){
 let bins=[{m:ma,x:[0,1,2].filter((_,i)=>(sa>>i)&1)},{m:mb,x:[3,4,5].filter((_,i)=>(sb>>i)&1)}],D=2;
 C.systems++;for(let T=-1;T<=D*sum(bins.map(b=>b.m*b.x.at(-1)))+1;T++)test(bins,T,D,"exhaustive");
}
for(let i=0;i<800;i++){
 let n=1+rnd(5),bins=[],left=0;for(let j=0;j<n;j++){
  let x=[left+rnd(3)];for(let k=1,kmax=1+rnd(4);k<kmax;k++)x.push(x.at(-1)+1+rnd(4));left=x.at(-1)+1+rnd(3);bins.push({m:1+rnd(5),x})
 }
 C.systems++;let D=1+rnd(5),a=D*sum(bins.map(b=>b.m*b.x[0])),b=D*sum(bins.map(b=>b.m*b.x.at(-1)));
 for(let T of [a-1,a,b,b+1,...Array.from({length:5},()=>a+rnd(b-a+1))])test(bins,T,D,"random");
}
let example=test([{m:1,x:[0,1,2]},{m:1,x:[3,4,5]}],4,1,"worked");C.systems++;
A(example.lower.M2===10&&example.upper.M2===17,"example");
console.log(JSON.stringify({run:410,seed:410,counts:C,example,scope:"Known finite support and fixed categorical bin masses; shared first-moment constraint and exact second-moment completion, no independence, observational calibration, or field forecast claim.",...(full?{ledger}:{})},null,2));
