"use strict";
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function intervals(x,y,e,x0){
 let best=0;const groups=new Map(),events=[];
 for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)for(const a of [-1,1])for(const b of [-1,1]){
  const q=y[i]+a*e[i],r=y[j]+b*e[j],d=x[j]-x[i],p=r-q,w=q*d-p*x[i],t=[w+p*x0,d];
  events.push(t);let mask=0,count=0;
  for(let k=0;k<x.length;k++)if(Math.abs(w+p*x[k]-d*y[k])<=d*e[k]){count++;mask|=1<<k;}
  if(count<best)continue;
  if(count>best){best=count;groups.clear();}
  const old=groups.get(mask)??[t,t];
  groups.set(mask,[cmp(old[0],t)<=0?old[0]:t,cmp(old[1],t)>=0?old[1]:t]);
 }
 const ans=[];
 for(const [l,h] of [...groups.values()].sort((a,b)=>cmp(a[0],b[0]))){
  if(ans.length&&cmp(l,ans.at(-1)[1])<=0){
   if(cmp(h,ans.at(-1)[1])>0)ans.at(-1)[1]=h;
  }else ans.push([l,h]);
 }
 return {best,ans,events};
}
function subset(x,y,e,m){
 let lo=null,hi=null;
 for(let i=0;i<x.length;i++)if((m>>i)&1)for(let j=i+1;j<x.length;j++)if((m>>j)&1){
  const d=x[j]-x[i],u=y[j]-y[i],w=e[j]+e[i],a=[u-w,d],b=[u+w,d];
  if(!lo||cmp(a,lo)>0)lo=a;if(!hi||cmp(b,hi)<0)hi=b;if(cmp(lo,hi)>0)return false;
 }
 return true;
}
function at(x,y,e,x0,t,mask){
 let lo=null,hi=null;
 for(let i=0;i<x.length;i++)if((mask>>i)&1){
  const d=x[i]-x0,l=(y[i]-e[i])*t[1]-t[0],h=(y[i]+e[i])*t[1]-t[0];
  if(!d){if(l>0||h<0)return false;continue;}
  const a=d>0?[l,d*t[1]]:[-h,-d*t[1]],b=d>0?[h,d*t[1]]:[-l,-d*t[1]];
  if(!lo||cmp(a,lo)>0)lo=a;if(!hi||cmp(b,hi)<0)hi=b;if(cmp(lo,hi)>0)return false;
 }
 return true;
}
let trials=0,queries=0,disconnected=0,point=0;
function test(x,y,e,x0){
 const C=intervals(x,y,e,x0),M=[];let best=0;
 for(let m=1;m<2**x.length;m++){
  if(!subset(x,y,e,m))continue;let n=0;for(let v=m;v;v&=v-1)n++;
  if(n<best)continue;if(n>best){M.length=0;best=n;}M.push(m);
 }
 if(C.best!==best)throw Error("support");
 const cuts=C.events.sort(cmp).filter((x,i,a)=>!i||cmp(a[i-1],x)!==0);
 const tests=[...cuts,[cuts[0][0]-cuts[0][1],cuts[0][1]],[cuts.at(-1)[0]+cuts.at(-1)[1],cuts.at(-1)[1]]];
 for(let j=1;j<cuts.length;j++){
  const [a,b]=cuts[j-1],[c,d]=cuts[j];tests.push([a*d+b*c,2*b*d]);
 }
 for(const q of tests){
  const brute=M.some(m=>at(x,y,e,x0,q,m));
  const fast=C.ans.some(([a,b])=>cmp(a,q)<=0&&cmp(q,b)<=0);
  if(brute!==fast)throw Error("projected membership");queries++;
 }
 trials++;disconnected+=Number(C.ans.length>1);
 point+=Number(C.ans.length===1&&cmp(...C.ans[0])===0);
}
for(let j=0;j<10**3;j++){
 let v=j;const d=[0,0,0].map(()=>{const k=v%10;v=Math.floor(v/10);return [k%5-2,Math.floor(k/5)];});
 test([0,1,3],d.map(x=>x[0]),d.map(x=>x[1]),4);
}
let state=331;
function rand(m){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>16)%m;}
for(let n=0;n<3300;n++){
 let v=-4;const x=Array.from({length:2+rand(5)},()=>v+=1+rand(3));
 test(x,x.map(z=>n%2?z+rand(9)-4:rand(23)-11),x.map(()=>rand(4)),-4+rand(18));
}
const ex=intervals([0,1,3],[0,1,0],[0,0,0],4);
console.log(JSON.stringify({trials,queries,disconnected,point,example:{position:4,minimumDiscard:3-ex.best,exact:ex.ans.map(pair=>pair.map(([x,y])=>x/y))}},null,2));
