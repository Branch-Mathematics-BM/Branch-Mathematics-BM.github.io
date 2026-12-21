"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function caseCheck(widths){
 let n=0;const blocks=widths.map(b=>{const m=((1<<b)-1)<<n;n+=b;return m;});
 const N=1<<n,K=1<<widths.length,sizes=Array(K).fill(0);
 const parity=x=>{let b=0;while(x){b^=1;x&=x-1;}return b;};
 const labels=Array.from({length:N},(_,x)=>blocks.reduce((s,m,i)=>s|(parity(x&m)<<i),0));
 for(const k of labels)sizes[k]++;
 assert(sizes.every(v=>v*K===N));
 let validMasks=0,projectionCells=0,wordVisits=0;
 for(let m=0;m<N;m++){
  if(blocks.some(b=>(b&m)===b))continue;
  const counts=new Map();validMasks++;
  for(let x=0;x<N;x++){
   const key=labels[x]*N+(x&m);
   counts.set(key,(counts.get(key)||0)+1);wordVisits++;
  }
  let b=0;for(let x=m;x;x&=x-1)b++;const expected=N/(K*(1<<b));
  assert(counts.size===K*(1<<b)&&[...counts.values()].every(v=>v===expected));
  projectionCells+=counts.size;
 }
 // Adding a complete block lets the receiver distinguish contexts on that block.
 assert(blocks.every((b,i)=>labels.every((k,x)=>parity(x&b)===((k>>i)&1))));
 return {widths,n,K,words:N,validMasks,projectionCells,wordVisits};
}
function exhaustiveSize(K,L){
 let min=Infinity;
 function recurse(i,left,peak){
  if(i===L){if(!left)min=Math.min(min,peak);return;}
  for(let j=0;j<=left;j++)recurse(i+1,left-j,Math.max(peak,j));
 }
 recurse(0,K,0);return min;
}
let partitions=0;
for(let K=1;K<=9;K++)for(let L=1;L<=K;L++){
 const size=Math.ceil(K/L);assert(exhaustiveSize(K,L)===size);
 const g=Array.from({length:L},(_,i)=>Math.floor((i+1)*K/L)-Math.floor(i*K/L));
 assert(Math.max(...g)===size&&g.reduce((a,b)=>a+b,0)===K);partitions++;
}
const rows=[[2,2,2,2],[3,3,3],[2,3,4],[4,4],[2,2,2,2,2]].map(caseCheck);
const examples=[1,16,32,64,128,255,256].map(L=>{const s=Math.ceil(256/L);return {K:256,L,error:[s-1,s]};});
console.log(JSON.stringify({rows,partitions,examples,totalWordVisits:rows.reduce((s,r)=>s+r.wordVisits,0),totalProjectionCells:rows.reduce((s,r)=>s+r.projectionCells,0)},null,2));
