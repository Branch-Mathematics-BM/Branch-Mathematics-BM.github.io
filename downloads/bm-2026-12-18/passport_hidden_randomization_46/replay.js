"use strict";
let seed=0x4e51c60d;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function solve(P,menu){
 const X=P.slice().sort((a,b)=>a[1]*b[0]-b[1]*a[0]),T=menu.slice().sort((a,b)=>a[0]*b[1]-b[0]*a[1]),n=X.length;
 const add=([a,b],[c,d])=>[a+c,b+d],sum=X.reduce(add,[0,0]),[A,B]=sum;
 const p=[[0,0]];for(const x of X)p.push(add(p.at(-1),x));
 const V=[...p,...p.map(([a,b])=>[A-a,B-b])];
 const G=T.map(([u,v])=>X.reduce((s,[a,b])=>s+Math.max(0,v*b-u*a),0));
 const loss=([a,b])=>T.map(([u,v],i)=>G[i]-Math.max(0,v*b-u*a)-Math.max(0,v*(B-b)-u*(A-a)));
 function opt(lines,pts){
   let best=null;
   const put=(n,d,w)=>{if(!best||n*best.d<best.n*d)best={n,d,w};};
   for(let i=0;i<lines.length;i++){
     const a=lines[i];put(Math.max(...a),1,{a:pts[i],loss:a});
     for(let j=0;j<lines.length;j++){
       const b=lines[j],d=a[0]-a[1],e=b[0]-b[1];
       if(d>0&&e<0)put(-e*a[0]+d*b[0],d-e,{a:pts[i],b:pts[j],lossA:a,lossB:b,probA:[-e,d-e]});
     }
   }
   return best;
 }
 const visible=opt(p.map(loss),p);let hidden=null;
 for(let lo=0;lo<=2;lo++)for(let hi=lo;hi<=2;hi++){
   const lines=V.map(([a,b])=>T.map(([u,v],j)=>G[j]-(j<lo?v*B-u*A:j<hi?v*b-u*a:0)));
   const z=opt(lines,V);
   if(!hidden||z.n*hidden.d<hidden.n*z.d)hidden={...z,lo,hi};
 }
 let deterministic=Infinity;
 for(let i=0;i<1<<n;i++){
   const v=X.reduce((s,x,j)=>i>>j&1?add(s,x):s,[0,0]);
   deterministic=Math.min(deterministic,Math.max(...loss(v)));
 }
 if(hidden.n*visible.d<visible.n*hidden.d||hidden.n>deterministic*hidden.d)throw Error("ordering");
 return {X,T,visible,hidden,deterministic};
}
const stats={fixtures:8000,visibleStrictlyBetter:0,hiddenStrictlyBetterThanDeterministic:0};
let witness=null,work=null;
for(let f=0;f<stats.fixtures;f++){
 const n=3+rng(6),X=Array.from({length:n},()=>[1,1]);
 for(let i=0;i<4*n;i++){X[rng(n)][0]++;X[rng(n)][1]++;}
 const T=Array.from({length:2},()=>[1+rng(11),1+rng(11)]),R=solve(X,T);
 if(R.hidden.n*R.visible.d>R.visible.n*R.hidden.d){
   stats.visibleStrictlyBetter++;if(!witness||n<witness.X.length)witness=R;
 }
 if(R.hidden.n<R.deterministic*R.hidden.d){
   stats.hiddenStrictlyBetterThanDeterministic++;if(!work||n<work.X.length)work=R;
 }
}
let gridChecks=0;
for(const R of [witness,work]){
 const X=R.X,T=R.T,[A,B]=X.reduce(([a,b],[p,q])=>[a+p,b+q],[0,0]),J=24;
 const G=T.map(([u,v])=>X.reduce((s,[p,q])=>s+Math.max(0,v*q-u*p),0));
 function rec(i,a,b){
   if(i===X.length){
      const worst=Math.max(...T.map(([u,v],j)=>J*G[j]-Math.max(0,v*b-u*a)-Math.max(0,v*(J*B-b)-u*(J*A-a))));
      if(worst*R.hidden.d<J*R.hidden.n)throw Error("grid below optimum");
      gridChecks++;return;
   }
   for(let z=0;z<=J;z++)rec(i+1,a+z*X[i][0],b+z*X[i][1]);
 }
 rec(0,0,0);
}
console.log(JSON.stringify({stats,gridChecks,witness,work},null,2));
