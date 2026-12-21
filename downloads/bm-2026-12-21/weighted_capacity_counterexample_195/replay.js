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
 return {peak,trace};
}

const weight=(m,w)=>bits(m).reduce((s,p)=>s+w[p],0);
function exact(a,b,I,w){
 const moves=bits(a^b),n=1<<moves.length,dp=Array(n).fill(Infinity),P=[],S=[a];
 dp[0]=weight(a,w);
 for(let t=1;t<n;t++){
  const q=t&-t,j=31-Math.clz32(q);S[t]=S[t^q]^(1<<moves[j]);
  if(!covered(S[t],I))continue;
  for(let rest=t;rest;rest&=rest-1){
   const v=rest&-rest,h=t^v;
   if(dp[h]<dp[t]){dp[t]=dp[h];P[t]=h;}
  }
  dp[t]=Math.max(dp[t],weight(S[t],w));
 }
 const trace=[];for(let t=n-1;t;t=P[t]){assert(Number.isFinite(dp[t]));trace.push(S[t]);}
 trace.push(a);trace.reverse();
 return {peak:dp.at(-1),trace};
}
function feasible(a,b,I,w,cap){
 if(weight(a,w)>cap)return false;
 const seen=new Set([a]),todo=[a];
 for(let i=0;i<todo.length;i++){
  const m=todo[i];if(m===b)return true;
  for(const p of bits(m^b)){
   const x=m^(1<<p);
   if(!seen.has(x)&&weight(x,w)<=cap&&covered(x,I)){seen.add(x);todo.push(x);}
  }
 }
 return false;
}
let seed=193842701;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const counts={cases:18000,cardinalityScheduleWorse:0,aboveLargestItemHeuristic:0};
let example=null,failure=null;
for(let i=0;i<counts.cases;i++){
 const n=2+random()%10,a=random()%(1<<n),b=random()%(1<<n),I=[];
 const w=Array.from({length:n},()=>1+random()%25);
 for(let l=0;l<n;l++)for(let r=l;r<n;r++){
  const m=((1<<(r-l+1))-1)<<l,q=Math.min(size(m&a),size(m&b));
  if(q&&random()%3===0)I.push([m,1+random()%q]);
 }
 const dp=exact(a,b,I,w),s=plan(a,b,I),base=Math.max(weight(a,w),weight(b,w)),spare=Math.max(0,...bits(a^b).map(p=>w[p]));
 const planWeight=Math.max(...s.trace.map(m=>weight(m,w)));
 assert(dp.trace.slice(1).every((v,j)=>size(v^dp.trace[j])===1)&&dp.trace.length===size(a^b)+1);
 assert(Math.max(...dp.trace.map(m=>weight(m,w)))===dp.peak);
 assert(feasible(a,b,I,w,dp.peak)&&!feasible(a,b,I,w,dp.peak-1)&&dp.peak<=planWeight);
 const snap=()=>({a,b,I,w,base,spare,optimal:dp,cardinalityPlan:{trace:s.trace,peak:planWeight}});
 if(dp.peak<planWeight){counts.cardinalityScheduleWorse++;if(!example||planWeight-dp.peak>example.cardinalityPlan.peak-example.optimal.peak)example=snap();}
 if(dp.peak>base+spare){counts.aboveLargestItemHeuristic++;if(!failure||dp.peak-base-spare>failure.optimal.peak-failure.base-failure.spare)failure=snap();}
}

assert(failure);
let {a,b,I,w}=failure;I=I.slice();w=w.slice();
function gap(a,b,I,w){
 const d=exact(a,b,I,w),base=Math.max(weight(a,w),weight(b,w)),spare=Math.max(0,...bits(a^b).map(p=>w[p]));
 return d.peak-base-spare;
}
for(let j=I.length-1;j>=0;j--){const J=I.filter((_,i)=>i!==j);if(gap(a,b,J,w)>0)I=J;}
const positions=bits(a|b);
const translate=s=>positions.reduce((q,p,i)=>q|(((s>>p)&1)<<i),0);
a=translate(a);b=translate(b);I=I.map(([m,q])=>[translate(m),q]);w=positions.map(p=>w[p]);
let change=true;
while(change){
 change=false;
 for(let j=0;j<w.length;j++)for(let k=1;k<w[j];k++){
  const W=w.slice();W[j]=k;
  if(gap(a,b,I,W)>0){w=W;change=true;break;}
 }
}
const x=exact(a,b,I,w),base=Math.max(weight(a,w),weight(b,w)),spare=Math.max(...bits(a^b).map(p=>w[p]));
assert(x.peak>base+spare&&feasible(a,b,I,w,x.peak)&&!feasible(a,b,I,w,x.peak-1));
const reduced={a,b,I,w,base,spare,optimal:x};
console.log(JSON.stringify({counts,example,failure,reduced},null,2));
