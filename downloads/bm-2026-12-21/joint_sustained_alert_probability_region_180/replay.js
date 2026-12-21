"use strict";
const M=[[0,0,1,5],[0,1,4,1],[0,4,1,1],[0,1,3,2],[1,2,1,2],[2,0,2,2]].flat();
const words=Array.from({length:128},(_,w)=>{
 const q=Array.from({length:6},(_,i)=>4*i+2*((w>>i)&1)+((w>>(i+1))&1));
 let r=0,L=0;
 for(let i=0;i<7;i++){r=(w>>i)&1?r+1:0;L=Math.max(r,L);}
 return {w,q,a:+(L>=4),b:+(L>=5)};
}).filter(x=>x.q.every(j=>M[j]>0));
const assert=b=>{if(!b)throw Error("Certificate failure");};
for(const {q,a,b} of words){
 assert(b<=Number(q.includes(11)));
 assert(a+b<=Number(q.includes(11))+Number(q.includes(15)));
}
function complete(selected){
 const counts=M.slice(), law=selected.slice();
 function use(w){const x=words.find(v=>v.w===w);assert(x&&x.q.every(j=>counts[j]>0));for(const j of x.q)counts[j]--;}
 for(const w of selected)use(w);
 while(law.length<6){const x=words.find(v=>v.q.every(j=>counts[j]>0));assert(x);use(x.w);law.push(x.w);}
 assert(counts.every(x=>x===0));
 const result=law.reduce(([a,b],w)=>{const z=words.find(v=>v.w===w);return [a+z.a,b+z.b];},[0,0]);
 return {law,result};
}
const left=complete([31,123]),right=complete([15,123,123]);
assert(left.result.join()==="2,1"&&right.result.join()==="3,0");
let grids=0;const tally={}, witnesses={};
function grid(counts,start,left,a,b,law){
 if(!left){assert(counts.every(x=>x===0));grids++;const key=[a,b].join(",");tally[key]=(tally[key]||0)+1;if(!witnesses[key])witnesses[key]=law;return;}
 for(let i=start;i<words.length;i++){const x=words[i];if(x.q.every(j=>counts[j]>0)){const B=counts.slice();for(const j of x.q)B[j]--;grid(B,i,left-1,a+x.a,b+x.b,[...law,x.w]);}}
}
grid(M,0,6,0,0,[]);
assert(grids===58&&witnesses["0,0"]&&witnesses["1,1"]);
for(const {a,b} of words)assert(b<=a);
console.log(JSON.stringify({tables:M,legalWords:words.map(w=>w.w),pointwiseChecks:2*words.length,denominator:6,sumCap:M[11]+M[15],longCap:M[11],left,right,grids,gridCounts:tally,gridWitnesses:witnesses},null,2));
