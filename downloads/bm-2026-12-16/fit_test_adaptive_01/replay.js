"use strict";
const W=[0,1,2,3],L=[0,1,2,2],full=15,I=Infinity;
const C=[2,4,6,8,10,12,14]; // one representative per nonconstant cut/complement
const P=W.flatMap(i=>W.filter(j=>j>i&&L[i]!==L[j]).map(j=>[i,j]));
const sep=q=>P.reduce((s,[i,j],k)=>s|(((q>>i^q>>j)&1)<<k),0);
const complete=(1<<P.length)-1;
const pure=m=>new Set(W.filter(i=>m>>i&1).map(i=>L[i])).size<=1;
const totals={fixtures:0,checks:0,impossible:0,strict:0,largestGap:0,examples:{}};
for(const x of C)for(const y of C.filter(q=>q>x))for(const z of C.filter(q=>q>y))
for(let c0=1;c0<=3;c0++)for(let c1=1;c1<=3;c1++)for(let c2=1;c2<=3;c2++){
 const Q=[x,y,z],c=[c0,c1,c2];
 let fixed=I,directFixed=I;
 for(let s=0;s<8;s++){
  let u=0,k=0;const indices=[0,1,2].filter(i=>s>>i&1);
  for(const i of indices){u|=sep(Q[i]);k+=c[i];}
  if(u===complete)fixed=Math.min(fixed,k);
  const obs=new Map();let ok=true;
  for(const w of W){
   const key=indices.map(i=>Q[i]>>w&1).join("");
   if(obs.has(key)&&obs.get(key)!==L[w])ok=false;
   obs.set(key,L[w]);
  }
  if(ok)directFixed=Math.min(directFixed,k);
 }
 let dp=Array(16).fill(I);
 for(let m=0;m<=full;m++){
  if(pure(m)){dp[m]=0;continue;}
  for(let i=0;i<3;i++){
   const a=m&Q[i],b=m&~Q[i];
   if(a&&b)dp[m]=Math.min(dp[m],c[i]+Math.max(dp[a],dp[b]));
  }
 }
 // Oracle tests budget via full transcript, not compressed state or stored splits.
 function oracle(transcript,left){
  const remaining=W.filter(w=>transcript.every(([j,b])=>(Q[j]>>w&1)===b));
  if(remaining.every(w=>L[w]===L[remaining[0]]))return true;
  return [0,1,2].some(j=>c[j]<=left&&!transcript.some(([k])=>k===j)
   &&[0,1].every(b=>oracle([...transcript,[j,b]],left-c[j])));
 }
 const limit=c0+c1+c2;
 let adapt=I;
 for(let budget=0;budget<=limit;budget++)if(oracle([],budget)){adapt=budget;break;}
 if(fixed!==directFixed||adapt!==dp[full]||(fixed===I)!==(adapt===I)||adapt>fixed)throw Error("mismatch");
 totals.fixtures++;totals.checks+=2;
 if(adapt===I){
  totals.impossible++;
  totals.examples.impossible??={Q,c,aliases:P.filter(([i,j])=>Q.every(q=>(q>>i&1)===(q>>j&1)))};
 }else if(adapt<fixed){
  totals.strict++;
  if(fixed-adapt>totals.largestGap){
   totals.largestGap=fixed-adapt;totals.examples.gap={Q,c,fixed,adapt};
  }
 }
}
console.log(JSON.stringify(totals,null,2));
