// Run 336: exact weighted-withdrawal interval summaries.
function pop(m){let s=0;while(m){m&=m-1;s++;}return s;}
let state=336;function rnd(){return (state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32;}
function pick(R,j,side,B){
 const ordered=R.slice().sort((a,b)=>(side===0?b.I[j][0]-a.I[j][0]:a.I[j][1]-b.I[j][1])||b.c-a.c||a.id-b.id);
 let spent=0,keep=[];
 for(const e of ordered){keep.push(e);spent+=e.c;if(spent>B)break;}
 return keep;
}
function reduce(R,L,B){
 const ids=new Map();for(let j=0;j<L;j++)for(let s=0;s<2;s++)for(const e of pick(R,j,s,B))ids.set(e.id,e);
 return [...ids.values()].sort((a,b)=>a.id-b.id);
}
function value(R,D,j,s){
 let x=s===0?-Infinity:Infinity;
 for(const e of R)if(!(D>>e.id&1))x=s===0?Math.max(x,e.I[j][0]):Math.min(x,e.I[j][1]);
 return x;
}
const feasible=(R,D,L)=>Array.from({length:L},(_,j)=>value(R,D,j,0)<=value(R,D,j,1)).some(Boolean);
function same(R,S,D,L){
 for(let j=0;j<L;j++)for(let s=0;s<2;s++)if(value(R,D,j,s)!==value(S,D,j,s))return false;
 return true;
}
let families=0,queries=0,merge=0,updates=0,sideOptimal=0,subsets=0,strictGain=0,rawTotal=0,retainedTotal=0,unweightedTotal=0,largestN=0,largestReceipt=0,jointGap=0,gapExample=null;
for(let L=1;L<=4;L++)for(let B=0;B<=5;B++)for(let t=0;t<120;t++){
 const n=5+(t%6),R=Array.from({length:n},(_,id)=>({id,c:1+Math.floor(rnd()*4),I:Array.from({length:L},()=>{const a=Math.floor(rnd()*9)-4;return [a,a+Math.floor(rnd()*6)];})}));
 const S=reduce(R,L,B),M=reduce([...reduce(R.filter(x=>x.id%2===0),L,B),...reduce(R.filter(x=>x.id%2),L,B)],L,B);
 const countIds=new Set();for(let j=0;j<L;j++)for(let s=0;s<2;s++)pick(R.map(x=>({...x,c:1})),j,s,B).forEach(e=>countIds.add(e.id));
 rawTotal+=R.length;retainedTotal+=S.length;unweightedTotal+=countIds.size;families++;if(S.length<R.length)strictGain++;largestN=Math.max(largestN,n);largestReceipt=Math.max(largestReceipt,S.length);
 if(S.length>2*L*(B+1))throw Error("width");
 const Ds=[];for(let D=0;D<1<<n;D++)if(R.reduce((z,e)=>z+((D>>e.id&1)?e.c:0),0)<=B)Ds.push(D);
 for(const D of Ds){
  if(!same(R,S,D,L)||feasible(R,D,L)!==feasible(S,D,L))throw Error("wrong");
  if(!same(R,M,D,L))throw Error("merge");
  queries++;merge++;
  // Remove only a first part of the deletions, insert new reading, recompile
  // with remaining budget; compare all remaining allowed withdrawals in D.
  const first=D&-D,rest=D^first,spent=R.filter(e=>first>>e.id&1).reduce((z,e)=>z+e.c,0);
  const next={id:n,c:1+(t%4),I:Array.from({length:L},(_,j)=>[j-2,j+1])};
  const alive=R.filter(e=>!(first>>e.id&1)).concat(next);
  const receipt=reduce(S.filter(e=>!(first>>e.id&1)).concat(next),L,B-spent);
  if(!same(alive,receipt,rest,L))throw Error("update");updates++;
  const extraCost=R.filter(e=>D>>e.id&1).reduce((z,e)=>z+e.c,0)+next.c;
  if(extraCost<=B){if(!same(alive,receipt,rest|1<<n,L))throw Error("new delete");updates++;}
 }
 // Exhaustive subset minimum for one endpoint, and exact joint minimum for small n.
 if(t%12===0){
  const j=t%L,s=(t/12)%2,C=pick(R,j,s,B);
  let min=n,minJoint=n;
  for(let m=0;m<1<<n;m++){
   const k=pop(m),A=R.filter(e=>m>>e.id&1);subsets++;
   if(k<min&&Ds.every(D=>value(A,D,j,s)===value(R,D,j,s)))min=k;
   if(k<minJoint&&Ds.every(D=>same(R,A,D,L)))minJoint=k;
  }
  if(min!==C.length)throw Error("side not minimal");sideOptimal++;
  if(S.length>minJoint){jointGap++;if(!gapExample)gapExample={L,B,R,receipt:S.map(e=>e.id),jointMinimum:minJoint};}
 }
}
// Sharp actual-reading retention: each law has d+1 strictly low and high
// intervals, neutral for the other laws. Delete all other readings of
// a target's side: every law remains inconsistent, but omit target and
// its own law becomes feasible.
let sharp=0,sharpQueries=0,sharpExamples=[];
for(let L=1;L<=4;L++)for(let B=0;B<=5;B++){
 let R=[];for(let j=0;j<L;j++)for(let s=0;s<2;s++)for(let i=0;i<=B;i++){
  R.push({id:R.length,c:1,I:Array.from({length:L},(_,k)=>j!==k?[-5,5]:s===0?[0,1]:[2,3])});
 }
 const ids=R.map(e=>e.id),G=reduce(R,L,B);
 if(G.length!==2*L*(B+1))throw Error("sharp width");
 // Direct set implementation avoids JS 32-bit limits for large examples.
 function f(A,withdrawn){return Array.from({length:L},(_,j)=>{
  const H=A.filter(e=>!withdrawn.has(e.id));
  return Math.max(-Infinity,...H.map(e=>e.I[j][0]))<=Math.min(Infinity,...H.map(e=>e.I[j][1]));
 }).some(Boolean);}
 for(const id of ids){
  const start=Math.floor(id/(B+1))*(B+1),D=new Set(Array.from({length:B+1},(_,k)=>start+k).filter(x=>x!==id));
  if(f(R,D)||!f(R.filter(e=>e.id!==id),D))throw Error("sharp failure");sharpQueries++;
 }
 sharp++;sharpExamples.push({laws:L,budget:B,required:R.length});
}
// Exact joint endpoint minimization encodes ordinary set cover at B=0.
let covers=0,coverSubsets=0,coverOptChecks=0;
for(let L=1;L<=5;L++)for(let t=0;t<400;t++){
 const n=1+t%8,all=(1<<L)-1;
 const sets=Array.from({length:n},()=>Math.floor(rnd()*(1<<L)));
 if(sets.reduce((a,b)=>a|b,0)!==all)continue;
 const R=sets.map((m,id)=>({id,c:1,I:Array.from({length:L},(_,j)=>[(m>>j)&1,2])}));
 let a=n,b=n;
 for(let mask=0;mask<(1<<n);mask++){
  const A=R.filter(e=>mask>>e.id&1);
  const c=sets.reduce((z,m,i)=>mask>>i&1?z|m:z,0)===all,ok=same(R,A,0,L);
  if(c!==ok)throw Error("cover encoding");
  if(c)a=Math.min(a,pop(mask));if(ok)b=Math.min(b,pop(mask));coverSubsets++;
 }
 if(a!==b)throw Error("cover optimum");covers++;coverOptChecks++;
}
console.log(JSON.stringify({covers,coverSubsets,coverOptChecks,families,queries,merge,updates,sideOptimal,subsets,strictGain,rawTotal,retainedTotal,unitCostCountBaseline:unweightedTotal,largestN,largestReceipt,jointGap,gapExample,sharp,sharpQueries,sharpExamples},null,2));
