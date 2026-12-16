"use strict";
const W=[0,1,2,3,4,5,6,7],bit=(w,i)=>w>>i&1,y=w=>bit(w,bit(w,0)?2:1);
function solve(c,modeFirst){
 const memo=new Map(),a=[0,0,0,0,0,0];
 function v(){
  const key=a.join(",");if(memo.has(key))return memo.get(key);
  const S=W.filter(w=>a[1-bit(w,0)]+a[3-bit(w,1)]+a[5-bit(w,2)]<=1);
  if(S.every(w=>y(w)===y(S[0])))return 0;
  let best=Infinity;
  for(let i=0;i<3;i++){
   if(modeFirst&&i!==0&&S.some(w=>bit(w,0)!==bit(S[0],0)))continue;
   const n=a[2*i]+a[2*i+1];if(n>=c[i].length)continue;
   let worst=0;
   for(let b=0;b<2;b++){a[2*i+b]++;worst=Math.max(worst,v());a[2*i+b]--;}
   best=Math.min(best,c[i][n]+worst);
  }
  memo.set(key,best);return best;
 }return v();
}
function oracle(c){
 const Q=c.flatMap((row,i)=>row.map(cost=>[i,cost])),p=Q.map(()=>-1),memo=new Map();
 function v(){
  const key=p.join(",");if(memo.has(key))return memo.get(key);
  const S=W.filter(w=>p.reduce((s,r,i)=>s+ +(r>=0&&r!==bit(w,Q[i][0])),0)<=1);
  if(S.every(w=>y(w)===y(S[0])))return 0;
  let best=Infinity;
  for(let i=0;i<Q.length;i++)if(p[i]<0){
   p[i]=0;const l=v();p[i]=1;const r=v();p[i]=-1;
   best=Math.min(best,Q[i][1]+Math.max(l,r));
  }memo.set(key,best);return best;
 }return v();
}
const T=[];for(let a=1;a<=3;a++)for(let b=a;b<=3;b++)for(let c=b;c<=3;c++)T.push([a,b,c]);
const out={cases:0,strictVsModeFirst:0,maxSavings:0,oracleChecks:0,witness:null,insufficient:[]};
for(const m of T)for(const a of T)for(const b of T){
 const c=[m,a,b],adaptive=solve(c,false),modeFirst=solve(c,true),fixed=c.flat().reduce((x,y)=>x+y);
 if(adaptive>modeFirst||modeFirst>fixed)throw Error("order");
 out.cases++;
 if(adaptive<modeFirst){
  out.strictVsModeFirst++;
  if(modeFirst-adaptive>out.maxSavings){out.maxSavings=modeFirst-adaptive;out.witness={c,adaptive,modeFirst,fixed};}
 }
}
for(const c of [[[1,1,1],[1,1,1],[1,1,1]],[[3,3,3],[1,1,1],[1,1,1]],out.witness?.c].filter(Boolean)){
 const v=oracle(c);if(v!==solve(c,false))throw Error("oracle");out.oracleChecks++;
}
for(let i=0;i<3;i++){
 const c=[[1,1,1],[1,1,1],[1,1,1]];c[i].pop();
 if(solve(c,false)<Infinity||oracle(c)<Infinity)throw Error("short");
 out.oracleChecks++;out.insufficient.push(i);
}
console.log(JSON.stringify(out,null,2));
