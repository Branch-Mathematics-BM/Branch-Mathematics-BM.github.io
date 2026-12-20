"use strict";
let seed=160;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
function contradiction(n,E,mask){
 const d=Array(n).fill(0),back=Array(n);
 let x;
 for(let i=0;i<n;i++){
   x=-1;
   for(const e of E){const [a,b,w,g]=e;
     if(g>=0&&(mask&(1<<g)))continue;
     if(d[a]+w<d[b]){d[b]=d[a]+w;back[b]=e;x=b;}
   }
   if(x<0)return null;
 }
 for(let i=0;i<n;i++)x=back[x][0];
 let y=x,weight=0,labels=0;
 do{const [a,,w,g]=back[y];weight+=w;if(g>=0)labels|=1<<g;y=a;}while(y!==x);
 if(weight>=0||labels&mask)throw Error("cycle");
 return labels;
}
const bit=(m,j)=>(m>>>j)&1;
const size=m=>{let c=0;for(;m;m&=m-1)c++;return c;};
function cost(m,C){return C.reduce((s,v,j)=>s+v*bit(m,j),0);}
function solve(n,E,C,byCost){
 const open=[0],seen=new Set(open);let visited=0;
 const key=m=>byCost?cost(m,C):size(m);
 while(open.length){
   open.sort((a,b)=>key(b)-key(a)||size(b)-size(a)||b-a);
   const m=open.pop(),labels=contradiction(n,E,m);visited++;
   if(labels===null)return {price:cost(m,C),count:size(m),visited};
   for(let l=labels;l;l&=l-1){const q=m|(l&-l);if(!seen.has(q)){seen.add(q);open.push(q);}}
 }
 return {price:Infinity,count:Infinity,visited};
}
function compare(known,R,k,C){
 const n=known.length,E=[];
 for(let i=0;i<n;i++){
   const x=known[i];E.push([i,i+1,x<0?1:x,-1],[i+1,i,x<0?0:-x,-1]);
   if(i+k<=n)E.push([i,i+k,k-1,-1]);
 }
 for(const [a,b,l,h,g] of R)E.push([a,b,h,g],[b,a,-l,g]);
 const byCost=solve(n+1,E,C,true),byCount=solve(n+1,E,C,false);
 let exact=Infinity,count=Infinity,bestCountCost=Infinity;
 for(let m=0;m<(1<<n);m++){
   const P=[0];let trailing=0,ok=true;
   for(let j=0;j<n;j++){
     const x=bit(m,j);trailing=x?trailing+1:0;
     if(trailing>=k||(known[j]>=0&&known[j]!==x)){ok=false;break;}
     P.push(P[j]+x);
   }
   if(!ok)continue;
   let fail=0;for(const [a,b,l,h,g] of R)if(P[b]-P[a]<l||P[b]-P[a]>h)fail|=1<<g;
   const z=size(fail),c=cost(fail,C);
   exact=Math.min(exact,c);
   if(z<count){count=z;bestCountCost=c;}else if(z===count)bestCountCost=Math.min(bestCountCost,c);
 }
 if(byCost.price!==exact||byCount.count!==count)throw Error("direct comparison");
 return {byCost,byCount,bestCountCost};
}
let cases=0,strict=0,branches=0,impossible=0;
for(let t=0;t<3000;t++){
 const n=3+rnd(7),P=[0],known=[];
 for(let j=0;j<n;j++){const x=rnd(2);P.push(P[j]+x);known.push(rnd(4)?-1:x);}
 const R=[];
 for(let j=0;j<12;j++){
   const a=rnd(n),b=a+1+rnd(n-a),q=P[b]-P[a];
   R.push([a,b,Math.max(0,q-rnd(2)),Math.min(b-a,q+rnd(2)),j>>1]);
 }
 const c=Array.from({length:6},()=>rnd(10)),ans=compare(known,R,1+rnd(n),c);
 if(ans.byCost.price<ans.bestCountCost)strict++;
 if(ans.byCost.price===Infinity)impossible++;
 branches+=ans.byCost.visited;cases++;
}
const X=compare([-1,-1,0,-1,-1],[[0,1,1,1,0],[3,4,1,1,0],[1,2,1,1,1],[4,5,1,1,2]],2,[9,1,1]);
if(X.byCost.price!==2||X.byCost.count!==2||X.bestCountCost!==9||X.byCount.count!==1)throw Error("example");
console.log(JSON.stringify({cases,strictlyCheaperThanEveryMinimumCountChoice:strict,branches,impossible,example:{minCount:X.byCount.count,minCountCost:X.bestCountCost,minCostCount:X.byCost.count,minCost:X.byCost.price}},null,2));
