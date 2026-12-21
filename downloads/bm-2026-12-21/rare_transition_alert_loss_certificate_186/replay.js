"use strict";
const assert=b=>{if(!b)throw Error("Certificate failed");};
function suite(n,D){
 const E=n-1,maskMax=1<<E, configs=[];
 for(let k=2;k<=n;k++)for(let M=1;M<maskMax;M++){
  const windows=Array.from({length:n-k+1},(_,i)=>((1<<(k-1))-1)<<i);
  const dirty=windows.filter(W=>W&M),clean=windows.filter(W=>!(W&M));
  const covers=Array.from({length:maskMax},(_,i)=>i).filter(H=>dirty.every(W=>W&H));
  assert(covers.includes(M));
  configs.push({k,M,covers,loss:Array.from({length:maskMax},(_,p)=>Number(dirty.some(W=>(p&W)===W)&&!clean.some(W=>(p&W)===W)))});
 }
 const W=Array.from({length:1<<n},(_,w)=>(w&(w>>1))&(maskMax-1));
 const counts=Array(E).fill(0),law=[];
 let laws=0,checks=0,strict=0,exact=0,largestSaving=0;
 function run(start,left){
  if(!left){
   laws++;const costs=Array(maskMax).fill(0);
   for(let h=1;h<maskMax;h++){const bit=h&-h;costs[h]=costs[h^bit]+counts[Math.log2(bit)];}
   for(const C of configs){
    let best=D;
    for(const H of C.covers)best=Math.min(best,costs[H]);
    const union=Math.min(D,costs[C.M]);
    const actual=law.reduce((s,p)=>s+C.loss[p],0);
    assert(actual<=best&&best<=union);checks++;
    strict+=Number(best<union);exact+=Number(actual===best);largestSaving=Math.max(largestSaving,union-best);
   }
   return;
  }
  for(let i=start;i<W.length;i++){
   const p=W[i];law.push(p);for(let j=0;j<E;j++)counts[j]+=(p>>j)&1;
   run(i,left-1);
   law.pop();for(let j=0;j<E;j++)counts[j]-=(p>>j)&1;
  }
 }
 run(0,D);
 return {n,D,configs:configs.length,laws,checks,strict,exact,largestSaving};
}
const rows=[];
for(let n=3;n<=7;n++)rows.push(suite(n,2));
for(let n=3;n<=5;n++)rows.push(suite(n,3));
function witness(D){
 const words=Array(D-1).fill(0).concat(7),tables=[];
 for(let i=0;i<2;i++){const a=[0,0,0,0];for(const w of words)a[2*((w>>i)&1)+((w>>(i+1))&1)]++;tables.push(a);}
 assert(tables.every(a=>a.join()===([D-1,0,0,1].join())));
 return {D,tables,alert:[1,D],trusted:[0,D],coverCap:[1,D],naiveCap:[2,D]};
}
const totals=Object.fromEntries(["laws","checks","strict","exact"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]));
console.log(JSON.stringify({rows,totals,witnesses:[3,10,100,1000].map(witness)},null,2));
