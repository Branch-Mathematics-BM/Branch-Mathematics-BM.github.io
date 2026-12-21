"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function bits(m){const q=[];for(let p=0;m;m>>>=1,p++)if(m&1)q.push(p);return q;}
const size=m=>bits(m).length;
const covered=(m,I)=>I.every(([x,q])=>size(m&x)>=q);
function plan(a,b,I){
 let current=a;const trace=[a];
 function move(p,add){
  const f=1<<p;assert(Boolean(current&f)!==add);
  current^=f;assert(covered(current,I));trace.push(current);
 }
 let A=a,B=b;
 if(size(A)<size(B))for(const p of bits(B&~A).slice(0,size(B)-size(A))){move(p,true);A|=1<<p;}
 if(size(B)<size(A))for(const p of bits(A&~B).slice(0,size(A)-size(B)))B|=1<<p;
 const x=bits(A&~B),y=bits(B&~A);assert(x.length===y.length);
 function swap(i){move(y[i],true);move(x[i],false);}
 for(let i=x.length-1;i>=0;i--)if(y[i]<x[i])swap(i);
 for(let i=0;i<x.length;i++)if(x[i]<y[i])swap(i);
 assert(current===B);for(const p of bits(B&~b))move(p,false);
 const peak=Math.max(...trace.map(size)),k=Math.max(size(a),size(b));
 assert(current===b&&trace.length===size(a^b)+1&&peak<=k+1);
 assert(trace.every(m=>(m&(a&b))===(a&b)&&(m&~(a|b))===0));
 return {peak,steps:trace.length-1};
}
function bfs(a,b,I,k){
 const queue=[a],seen=new Set(queue),positions=bits(a^b);
 for(let i=0;i<queue.length;i++){
  const m=queue[i];if(m===b)return true;
  for(const p of positions){
   const f=1<<p;if((m&f)===(b&f))continue;
   const x=m^f;if(!seen.has(x)&&size(x)<=k&&covered(x,I)){queue.push(x);seen.add(x);}
  }
 }
 return false;
}
let seed=113783631;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const tally={cases:22000,steps:0,hasMultipleCoverage:0,spareRequiredWithinOnceOnly:0};
for(let i=0;i<tally.cases;i++){
 const n=2+random()%10,a=random()%(1<<n),b=random()%(1<<n),I=[];
 for(let l=0;l<n;l++)for(let r=l;r<n;r++){
  const m=((1<<(r-l+1))-1)<<l,both=Math.min(size(m&a),size(m&b));
  if(both&&random()%4===0)I.push([m,1+random()%both]);
 }
 const s=plan(a,b,I);tally.steps+=s.steps;tally.hasMultipleCoverage+=Number(I.some(([,q])=>q>1));
 if(!bfs(a,b,I,Math.max(size(a),size(b)))){
  assert(s.peak===Math.max(size(a),size(b))+1);tally.spareRequiredWithinOnceOnly++;
 }
}
const a=0b00111,b=0b11100,I=[[0b11111,3]];
const witness=plan(a,b,I);
assert(witness.peak===4&&witness.steps===4&&!bfs(a,b,I,3));
console.log(JSON.stringify({tally,witness:{a,b,I,...witness}},null,2));
