"use strict";
function maxConsensus(x,y,e){
 const n=x.length;let best=0,patterns=new Map();
 if(n===1)return {best:1,patterns:new Map([[1,[y[0],0,1]]])};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(const a of [-1,1])for(const b of [-1,1]){
  const yi=y[i]+a*e[i],yj=y[j]+b*e[j];
  const d=x[j]-x[i],p=yj-yi,w=yi*d-p*x[i];
  let mask=0,count=0;
  for(let k=0;k<n;k++)if(Math.abs(w+p*x[k]-d*y[k])<=d*e[k]){mask|=1<<k;count++;}
  if(count>best){best=count;patterns=new Map();}
  if(count===best)patterns.set(mask,[w,p,d]);
 }
 return {best,patterns};
}
function possible(x,y,e,mask){
 let l=null,h=null;
 for(let i=0;i<x.length;i++)if((mask>>i)&1)for(let j=i+1;j<x.length;j++)if((mask>>j)&1){
  const d=x[j]-x[i],p=y[j]-y[i],w=e[j]+e[i];
  if(!l||(p-w)*l[1]>l[0]*d)l=[p-w,d];
  if(!h||(p+w)*h[1]<h[0]*d)h=[p+w,d];
  if(l[0]*h[1]>h[0]*l[1])return false;
 }
 return true;
}
let trials=0,subsets=0,removal=0,ambiguous=0,maxDeleted=0;
function verify(x,y,e){
 const a=maxConsensus(x,y,e);let best=0;const S=new Set();
 for(let b=1;b<(1<<x.length);b++){
  subsets++;
  if(!possible(x,y,e,b))continue;
  let count=0;for(let v=b;v;v&=v-1)count++;
  if(count>best){best=count;S.clear();}if(count===best)S.add(b);
 }
 if(best!==a.best||S.size!==a.patterns.size)throw Error("support size");
 for(const b of S){
  const w=a.patterns.get(b);if(!w)throw Error("support witness");
  const [q,p,d]=w;
  for(let i=0;i<x.length;i++)if(Boolean((b>>i)&1)!==(Math.abs(q+p*x[i]-d*y[i])<=d*e[i]))throw Error("conditional witness");
 }
 const k=x.length-best;removal+=Number(k>0);ambiguous+=Number(k>0&&S.size>1);maxDeleted=Math.max(k,maxDeleted);trials++;
}
for(let v=0;v<1e4;v++){
 let z=v;const data=Array.from({length:4},()=>{const q=z%10;z=Math.floor(z/10);return [q%5-2,Math.floor(q/5)];});
 verify([-3,0,2,5],data.map(a=>a[0]),data.map(a=>a[1]));
}
let seed=3711;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
for(let j=0;j<4200;j++){
 const n=2+take(7);let q=-3;const x=Array.from({length:n},()=>q+=1+take(3));
 verify(x,x.map(v=>j%2?2*v-2+take(15)-7:take(31)-15),x.map(()=>take(5)));
}
const x=[0,1,3],y=[0,1,0],e=[0,0,0],r=maxConsensus(x,y,e);
const example={x,y,e,minimumDiscard:x.length-r.best,supportedMasks:[...r.patterns.keys()].sort((a,b)=>a-b)};
console.log(JSON.stringify({trials,subsets,removal,ambiguous,maxDeleted,example},null,2));
