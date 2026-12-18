"use strict";
function oracle(w,k,H){
 const q=w.split("").reduce((a,x)=>a+Number(x==="?"),0), sets=Array.from({length:q+1},()=>new Set());
 function walk(i,r,c,b){
   if(i===w.length){sets[b].add(c);return;}
   if(w[i]!=="1")walk(i+1,0,c,b);
   if(w[i]!=="0")walk(i+1,Math.min(k,r+1),Math.min(H,c+Number(r===k-1)),b+Number(w[i]==="?"));
 }
 walk(0,0,0,0);return sets;
}
function dp(w,k,H){
 let S=new Map([["0,0",0]]);
 for(const x of w){
   const N=new Map();
   function put(r,c,z){const a=r+","+c;N.set(a,Math.min(N.get(a)??Infinity,z));}
   for(const [a,z] of S){
     const [r,c]=a.split(",").map(Number);
     if(x!=="1")put(0,c,z);
     if(x!=="0")put(Math.min(k,r+1),Math.min(H,c+Number(r===k-1)),z+Number(x==="?"));
   }
   S=N;
 }
 const cost=Array(H+1).fill(Infinity);
 for(const [a,z] of S){const c=Number(a.split(",")[1]);cost[c]=Math.min(cost[c],z);}
 return cost;
}
const stats={words:0,budget_checks:0,cost_checks:0};
let exactBudgetGap=null, allHighNotMinimal=null;
for(let n=0;n<=8;n++)for(let z=0;z<3**n;z++){
 let q=z,w="";for(let i=0;i<n;i++){w+="01?"[q%3];q=Math.floor(q/3);}
 for(let k=1;k<=Math.max(1,Math.min(5,n));k++){
   const H=3,O=oracle(w,k,H),C=dp(w,k,H);let U=new Set();
   stats.words++;
   for(let b=0;b<O.length;b++){
     for(const c of O[b])U.add(c);
     const A=[...U].sort(),B=C.flatMap((z,c)=>z<=b?[c]:[]);
     if(A.join()!==B.join()||A.at(-1)-A[0]+1!==A.length)throw Error("at-most");
     const Z=[...O[b]].sort();
     if(!exactBudgetGap&&Z.at(-1)-Z[0]+1!==Z.length)exactBudgetGap={w,k,b,exact:Z,atMost:A};
     if(!allHighNotMinimal&&A[0]<[...O[0]][0])allHighNotMinimal={w,k,b,allHigh:[...O[0]][0],minimum:A[0]};
     stats.budget_checks++;
   }
   for(let c=0;c<=H;c++){
      const min=O.findIndex(s=>s.has(c));
      if(C[c]!== (min<0?Infinity:min))throw Error("cost");
      stats.cost_checks++;
   }
 }
}
if(!exactBudgetGap||!allHighNotMinimal)throw Error("missing counterexample");
console.log(JSON.stringify({stats,exactBudgetGap,allHighNotMinimal},null,2));
