"use strict";
const M=[[0,0,1,5],[0,1,4,1],[0,4,1,1],[0,1,3,2],[1,2,1,2],[2,0,2,2]].flat();
const features=w=>Array.from({length:6},(_,i)=>4*i+2*((w>>i)&1)+((w>>(i+1))&1));
const alert=w=>Number(Boolean(w&(w>>1)&(w>>2)));
const support=Array.from({length:128},(_,w)=>w).filter(w=>(w&1)&&features(w).every(j=>M[j]>0));
const upper={2:1,7:2,15:1,19:1}, complement={2:1,14:1,18:1};
const value=(c,w)=>features(w).reduce((s,j)=>s+(c[j]||0),0);
const cost=c=>M.reduce((s,m,j)=>s+m*(c[j]||0),0);
const assert=b=>{if(!b)throw Error("Certificate mismatch");};
for(const w of support){assert(value(upper,w)>=2*alert(w));assert(value(complement,w)>=1-alert(w));}
function check(words){
 const N=words.length, counts=M.map(()=>0);
 for(const w of words){assert(support.includes(w));for(const j of features(w))counts[j]++;}
 assert(counts.every((v,j)=>6*v===N*M[j]));
 return [words.reduce((s,w)=>s+alert(w),0),N];
}
const wordsMax=[11,11,23,29,43,43,43,47,117,123,123,123];
const wordsMin=[11,11,27,27,43,43,53,53,107,107,127,127];
const previous=[43,43,43,43,43,11,11,11,117,117,123,123,123,123,29,31,47,23];
const lo=check(wordsMin),hi=check(wordsMax);
assert(6*lo[0]===(6-cost(complement))*lo[1]);
assert(12*hi[0]===cost(upper)*hi[1]);
let laws=0,min=Infinity,max=-Infinity;
function grid(counts,start,left,n){
 if(!left){assert(counts.every(x=>x===0));laws++;min=Math.min(min,n);max=Math.max(max,n);return;}
 for(let i=start;i<support.length;i++){const w=support[i],q=features(w);if(q.every(j=>counts[j]>0)){const B=counts.slice();for(const j of q)B[j]--;grid(B,i,left-1,n+alert(w));}}
}
grid(M,0,6,0);
assert(min===1&&max===3&&laws>0);
console.log(JSON.stringify({M,legalWords:support,dualWordChecks:2*support.length,upperTwelfthNumerator:cost(upper),complementSixthNumerator:cost(complement),lo,hi,wordsMin,wordsMax,previous:check(previous),coarse:{laws,min,max,denominator:6}},null,2));
