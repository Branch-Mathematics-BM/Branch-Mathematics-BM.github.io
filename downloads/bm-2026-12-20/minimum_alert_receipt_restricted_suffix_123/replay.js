"use strict";
function counts(word,k){return (word.match(/1+/g)??[]).filter(s=>s.length>=k).length;}
function history(p,r,k){
 if(r===k)return ("1".repeat(k)+"0").repeat(Math.max(0,p-1))+"1".repeat(k);
 return ("1".repeat(k)+"0").repeat(p)+"1".repeat(r);
}
function audit(words,k,M){
 const lengths=[...new Set(words.map(s=>Math.min(k,s.match(/^1*/)[0].length)))].sort((a,b)=>a-b);
 const h=new Set(),legal=new Set(),all=new Set();
 for(let r=0;r<=k;r++){
   const w=history(1,r,k);
   h.add(words.map(s=>counts(w+s,k)-counts(w,k)).join(","));
   for(let p=0;p<=M;p++){
     // The virtual class (0,k) subtracts one from its real-prefix stand-in.
     const virtual=r===k&&p===0;
     const prefix=history(p,r,k);
     const signature=words.map(s=>counts(prefix+s,k)-Number(virtual)).join(",");
     all.add(signature);if(!virtual)legal.add(signature);
   }
 }
 const n=lengths.length,lo=lengths[0],hi=lengths.at(-1),extra=Number(lo>0),remove=Number(hi===k);
 const ans={increment:n?n+extra:1,virtual:n?(M+1)*n+extra:1,legal:n?(M+1)*n+extra-remove:1};
 if(h.size!==ans.increment||all.size!==ans.virtual||legal.size!==ans.legal)throw Error(JSON.stringify({k,M,lengths,ans}));
 return ans;
}
let fixtures=0,empty=0,reductions=0,virtualOvercounts=0;
for(let k=1;k<=8;k++)for(let mask=0;mask<2**(k+1);mask++){
 const words=Array.from({length:k+1},(_,j)=>j).filter(j=>mask>>j&1).map(j=>"1".repeat(j)+"0"+"1".repeat((j+2)%5));
 for(let M=0;M<=5;M++){
   const a=audit(words,k,M);fixtures++;
   if(!words.length)empty++;
   if(a.legal<(M+1)*(k+1)-1)reductions++;
   if(a.legal<a.virtual)virtualOvercounts++;
 }
}
let seed=23;const rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let i=0;i<4096;i++){
 const k=1+rnd()%8,M=rnd()%6;
 const words=Array.from({length:rnd()%14},()=>Array.from({length:rnd()%28},()=>String((rnd()>>>24)&1)).join(""));
 audit(words,k,M);fixtures++;
}
const example=audit(["11","11111111"],8,3);
if(example.increment!==3||example.legal!==8)throw Error("example");
console.log(JSON.stringify({fixtures,emptyInSubsetAudit:empty,reductionsInSubsetAudit:reductions,virtualOvercountsInSubsetAudit:virtualOvercounts,example}));
