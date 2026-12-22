function top(A,K){return A.slice().sort((a,b)=>b-a).slice(0,K)}
function sum(A){return A.reduce((s,v)=>s+v,0)}
function signature(base,A,K){const s=[base],L=top(A,K);for(let j=1;j<=K;j++)s.push(s[j-1]+(L[j-1]||0));return s}
function compose(A,B,K){return top(A.concat(B),K)}
function worst(base,A,K){return base+sum(top(A,K))}
function brute(base,A,K){let best=0;for(let m=0;m<1<<A.length;m++){let n=0,s=0;for(let i=0;i<A.length;i++)if((m>>i)&1){n++;s+=A[i];}if(n<=K)best=Math.max(best,s);}return base+best}
let seed=261;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
let mergeChecks=0,bruteChecks=0,contextChecks=0,dominanceCases=0,scalarFalse=0,exactWitnessChecks=0,examples=[];
for(let j=0;j<10000;j++){
 const K=Math.floor(random()*7),arr=()=>Array.from({length:1+Math.floor(random()*6)},()=>Math.floor(random()*10));
 const A=arr(),B=arr(),C=arr(),a=Math.floor(random()*20),b=Math.floor(random()*20),c=Math.floor(random()*20);
 const direct=worst(a+b+c,A.concat(B,C),K),compressed=a+b+c+sum(compose(compose(top(A,K),top(B,K),K),top(C,K),K));
 if(direct!==compressed)throw Error("merge");mergeChecks++;
 if(j<1000){if(worst(a+b,A.concat(B),K)!==brute(a+b,A.concat(B),K))throw Error("brute");bruteChecks++;}
 const x=signature(a,A,K),y=signature(b,B,K),dominates=x.every((v,i)=>v<=y[i]);
 let every=true;
 const M=1+Math.max(...A,...B,0);
 for(let i=0;i<=K;i++){
  const U=Array(K-i).fill(M),lhs=worst(a,A.concat(U),K),rhs=worst(b,B.concat(U),K);
  if(lhs-rhs!==x[i]-y[i])throw Error("exact witness");
  if(lhs>rhs)every=false;exactWitnessChecks++;
 }
 for(let i=0;i<12;i++){
  const U=arr(),lhs=worst(a,A.concat(U),K),rhs=worst(b,B.concat(U),K);
  if(dominates&&lhs>rhs)throw Error("dominance");contextChecks++;
 }
 if(every!==dominates)throw Error("iff");dominanceCases++;
 if(x[K]<=y[K]&&!dominates)scalarFalse++;
}
const K=2,A={base:8,dev:[1,1]},B={base:0,dev:[6,6]},outside=[10,10];
examples.push({K,A,B,standaloneWorstA:worst(A.base,A.dev,K),standaloneWorstB:worst(B.base,B.dev,K),withOutsideA:worst(A.base,A.dev.concat(outside),K),withOutsideB:worst(B.base,B.dev.concat(outside),K),signatureA:signature(A.base,A.dev,K),signatureB:signature(B.base,B.dev,K)});
console.log(JSON.stringify({mergeChecks,bruteChecks,contextChecks,dominanceCases,scalarFalse,exactWitnessChecks,examples},null,2));
