"use strict";
const W=Array.from({length:8},(_,i)=>i),bit=(w,i)=>(w>>i)&1;
const y=w=>bit(w,bit(w,0)?2:1);
function solve(e,limit){
 const memo=new Map();let states=0;
 function win(a,left){
  const k=a.join(",")+":"+left;if(memo.has(k))return memo.get(k);
  states++;
  let labels=0;
  for(const w of W){
   const mismatch=a[1-bit(w,0)]+a[3-bit(w,1)]+a[5-bit(w,2)];
   if(mismatch<=e)labels|=1<<y(w);
  }
  if(labels!==3)return true;
  if(!left)return false;
  for(let i=0;i<3;i++){
   let good=true;
   for(let b=0;b<2;b++){
    a[2*i+b]++;const z=win(a,left-1);a[2*i+b]--;if(!z){good=false;break;}
   }
   if(good){memo.set(k,true);return true;}
  }
  memo.set(k,false);return false;
 }
 return {winning:win(Array(6).fill(0),limit),states};
}
// Independent oracle uses transcript order and per-world mismatch replay.
function oracle(e,T,k){
 const w=W.filter(w=>T.reduce((s,[i,b])=>s+ +(bit(w,i)!==b),0)<=e);
 if(w.every(x=>y(x)===y(w[0])))return true;
 return k>0&&[0,1,2].some(i=>[0,1].every(b=>oracle(e,[...T,[i,b]],k-1)));
}
const result=[];
for(let e=0;e<=7;e++){
 const runs=[];let best;
 for(let k=2*e+2;k<=3*e+2;k++){
  const r=solve(e,k);runs.push({k,...r});
  if(e<=2&&r.winning!==oracle(e,[],k))throw Error("oracle");
  if(r.winning){best=k;break;}
 }
 if(best===undefined||solve(e,best-1).winning)throw Error("boundary");
 result.push({e,best,fixed:3*(2*e+1),adaptiveErasure:e+2,fixedErasure:3*(e+1),runs});
}
console.log(JSON.stringify(result,null,2));
