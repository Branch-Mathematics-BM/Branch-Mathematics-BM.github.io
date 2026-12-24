"use strict";
const S={contracts:0,readingPolygons:0,lawPairChecks:0,tangentChecks:0,cornerChecks:0,neutralChecks:0,subsetChecks:0,dpTransitions:0,inconsistent:0,consistent:0,weightedChecks:0,greedyFailures:0,example:null};
const need=(b,m)=>{if(!b)throw Error(m);};
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(points){
 const p=points.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),l=[],u=[];
 for(let a of p){while(l.length>=2&&cross(l[l.length-2],l[l.length-1],a)<=0)l.pop();l.push(a);}
 for(let j=p.length-1;j>=0;j--){let a=p[j];while(u.length>=2&&cross(u[u.length-2],u[u.length-1],a)<=0)u.pop();u.push(a);}
 l.pop();u.pop();return l.concat(u);
}
const square=(x,y)=>[[x-1,y-1],[x+1,y-1],[x+1,y+1],[x-1,y+1]];
const inside=(poly,p)=>poly.every((q,i)=>cross(q,poly[(i+1)%poly.length],p)>=0);
function overlaps(a,b){
 for(const p of [a,b])for(let i=0;i<p.length;i++){
  const q=p[i],r=p[(i+1)%p.length],nx=r[1]-q[1],ny=q[0]-r[0];
  let alo=Infinity,ahi=-Infinity,blo=Infinity,bhi=-Infinity;
  for(const v of a){let s=nx*v[0]+ny*v[1];alo=Math.min(alo,s);ahi=Math.max(ahi,s);}
  for(const v of b){let s=nx*v[0]+ny*v[1];blo=Math.min(blo,s);bhi=Math.max(bhi,s);}
  if(ahi<blo||bhi<alo)return false;
 }
 return true;
}
function construct(h,masks){
 const Q=100*(h+1),laws=Array.from({length:h},(_,j)=>square(Q*(j+1),Q*(j+1)**2)),neutral=square(0,Q*(h*h+1)),polys=[],observed=[];
 for(const mask of masks){
  let points=neutral.slice();for(let j=0;j<h;j++)if(!(mask&(1<<j)))points.push(...laws[j]);
  let poly=hull(points),actual=0;
  need(poly.length>=4,"full-dimensional polygon");S.readingPolygons++;
  for(const p of neutral){need(inside(poly,p),"neutral not retained");S.neutralChecks++;}
  for(let j=0;j<h;j++){
   let excluded=Boolean(mask&(1<<j)),overlap=overlaps(poly,laws[j]);
   if(!overlap)actual|=1<<j;need(overlap!==excluded,"SAT classification");S.lawPairChecks++;
   if(excluded){
    const tau=v=>v[1]-2*(j+1)*v[0]+Q*(j+1)**2,maxOwn=Math.max(...laws[j].map(tau));
    for(const p of poly){need(tau(p)>maxOwn,"strict tangent");S.tangentChecks++;}
   }else{for(const p of laws[j]){need(inside(poly,p),"retained square");S.cornerChecks++;}}
  }
  need(actual===mask,"geometry-derived mask");polys.push(poly);observed.push(actual);
 }
 return {Q,laws,neutral,polys,observed};
}
function dp(h,masks,cost){
 const full=(1<<h)-1,dp=Array(full+1).fill(Infinity),w=Array(full+1).fill(0);dp[0]=0;
 for(let j=0;j<masks.length;j++){
  const next=dp.slice(),nw=w.slice();
  for(let m=0;m<=full;m++)if(Number.isFinite(dp[m])){
   let v=m|masks[j],t=dp[m]+cost[j];S.dpTransitions++;
   if(t<next[v]){next[v]=t;nw[v]=w[m]|(1<<j);}
  }
  for(let m=0;m<=full;m++){dp[m]=next[m];w[m]=nw[m];}
 }
 return [dp[full],w[full]];
}
const pc=m=>{let k=0;while(m){k+=m&1;m>>>=1;}return k;};
function greedy(h,masks){
 let full=(1<<h)-1,m=0,count=0,used=0;
 while(m!==full){let best=-1,b=0;
  for(let j=0;j<masks.length;j++){let gain=pc(masks[j]&~m);if(gain>b){best=j;b=gain;}}
  if(best<0)return [Infinity,used];m|=masks[best];used|=1<<best;count++;
 }
 return [count,used];
}
function check(h,masks,cost,example=false){
 const full=(1<<h)-1,n=masks.length,g=construct(h,masks),M=1<<n;
 let brute=Infinity,weighted=Infinity,cover=Array(M).fill(0),c=Array(M).fill(0);
 for(let m=1;m<M;m++){let bit=m&-m,j=31-Math.clz32(bit),prev=m^bit;cover[m]=cover[prev]|masks[j];c[m]=c[prev]+cost[j];}
 for(let m=0;m<M;m++){if(cover[m]===full){brute=Math.min(brute,pc(m));weighted=Math.min(weighted,c[m]);}S.subsetChecks++;}
 let [d,w]=dp(h,g.observed,Array(n).fill(1)),[v,u]=dp(h,g.observed,cost),[gr,gw]=greedy(h,g.observed);
 need(d===brute&&v===weighted,"minimum mismatch");S.weightedChecks++;
 if(Number.isFinite(d)){need(cover[w]===full&&pc(w)===d&&cover[u]===full&&c[u]===v,"witness");S.inconsistent++;if(gr>d)S.greedyFailures++;}
 else{need(gr===Infinity,"consistent greedy");S.consistent++;}
 S.contracts++;
 if(example)S.example={laws:h,masks,scale:g.Q,neutral:g.neutral,polygons:g.polys,unitOptimal:d,optimalReadingMask:w,unitGreedy:gr,greedyReadingMask:gw,weightedOptimal:v,weightedReadingMask:u};
}
let seed=330,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);};
for(let t=0;t<2400;t++){
 let h=1+rand(10),n=1+rand(12),masks=[],cost=[];
 for(let j=0;j<n;j++){let mask=0;for(let k=0;k<h;k++)if(rand(5)<(t%4+1))mask|=1<<k;masks.push(mask);cost.push(1+rand(20));}
 check(h,masks,cost);
}
check(6,[15,19,44],[1,1,1],true);
console.log(JSON.stringify(S));
