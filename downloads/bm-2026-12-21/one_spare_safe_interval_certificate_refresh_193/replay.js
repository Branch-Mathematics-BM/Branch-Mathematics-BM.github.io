"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const bits=m=>{const out=[];for(let p=0;m;m>>>=1,p++)if(m&1)out.push(p);return out;};
const mask=xs=>xs.reduce((m,i)=>m|(1<<i),0),size=m=>bits(m).length;
const covered=(m,I)=>I.every(x=>m&x);
function construct(a,b,I){
 const common=a&b,U=a|b;
 const v=bits(a^common),w=bits(b^common),k=Math.max(v.length,w.length);
 function pad(s){for(const i of bits(U^common))if(s.length<k&&!s.includes(i))s.push(i);return s.sort((a,b)=>a-b);}
 pad(v);pad(w);
 const c=v.map((x,i)=>Math.min(x,w[i]));
 const bridge=s=>Array.from({length:k+1},(_,j)=>common|mask(s.slice(0,k-j).concat(c.slice(k-j))));
 const phases=[a,...bridge(v),...bridge(w).reverse(),b],trace=[a];
 for(let i=1;i<phases.length;i++){
  const p=trace.at(-1),q=phases[i];
  assert(covered(q,I));
  let m=p;
  for(const j of bits(q&~p)){m|=1<<j;trace.push(m);}
  for(const j of bits(p&~q)){m&=~(1<<j);trace.push(m);}
  assert(m===q);
 }
 const peak=Math.max(...trace.map(size));assert(peak<=Math.max(size(a),size(b))+1);
 assert(trace.every(m=>covered(m,I)&&(m&common)===common&&(m&~U)===0));
 assert(trace.at(-1)===b&&trace.slice(1).every((m,i)=>size(m^trace[i])===1));
 return {trace,peak};
}
function bfs(a,b,I,cap){
 const common=a&b,U=a|b,queue=[a],seen=new Set(queue),V=bits(U^common);
 for(let i=0;i<queue.length;i++){
  const m=queue[i];if(m===b)return true;
  for(const v of V){const x=m^(1<<v);if(!seen.has(x)&&size(x)<=cap&&covered(x,I)){seen.add(x);queue.push(x);}}
 }
 return false;
}
let seed=0xbef34091;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const tally={cases:16000,steps:0,provedSpareNeeded:0};
for(let i=0;i<tally.cases;i++){
 const n=2+random()%9,a=random()%(1<<n),b=random()%(1<<n),I=[];
 for(let l=0;l<n;l++)for(let r=l;r<n;r++){const m=((1<<(r-l+1))-1)<<l;if((m&a)&&(m&b)&&random()%3===0)I.push(m);}
 const rho=Math.max(size(a),size(b)),s=construct(a,b,I);
 tally.steps+=s.trace.length-1;
 if(!bfs(a,b,I,rho)){assert(s.peak===rho+1);tally.provedSpareNeeded++;}
}
const sharp=[];
for(let k=1;k<=5;k++){
 const a=(1<<k)-1,b=a<<k;
 const intervals=Array.from({length:k},(_,i)=>3<<(2*i));
 const u=mask(Array.from({length:k},(_,i)=>2*i)),v=mask(Array.from({length:k},(_,i)=>2*i+1));
 const s=construct(u,v,intervals);assert(s.peak===k+1&&!bfs(u,v,intervals,k));
 const cross=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++)cross.push((1<<i)|(1<<(k+j)));
 assert(!bfs(a,b,cross,2*k-1)&&bfs(a,b,cross,2*k));
 sharp.push({k,intervals,intervalPeak:s.peak,arbitrarySetPeak:2*k});
}
console.log(JSON.stringify({tally,sharp},null,2));
