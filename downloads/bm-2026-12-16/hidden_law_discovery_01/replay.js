"use strict";
const N=256, W=Array.from({length:16},(_,i)=>i), V=[1,2,4,8];
const P=V.flatMap((x,i)=>V.slice(i+1).map(y=>x|y));
const f=x=>[0,...V,...P].reduce((m,t,i)=>m|(((x&t)===t?1:0)<<i),0);
const parity=x=>{let z=0;while(x){z^=1;x&=x-1;}return z;};
const T=[0,...V,...P.filter(x=>x!==3)], H=W.filter(x=>!T.includes(x)), Q=3;
function predict(rows){
 const allowed=[];
 for(let a=0;a<2048;a++) if(rows.every(([x,y])=>parity(f(x)&a)===y)) allowed.push(a);
 const span=new Map([[0,0]]);
 for(const [x,y] of rows) for(const [u,v] of [...span]){
  if(span.has(u^f(x))&&span.get(u^f(x))!==(v^y))throw Error("inconsistent");
  span.set(u^f(x),v^y);
 }
 return {
  n:allowed.length,
  values:W.map(x=>{
   const p=allowed.map(a=>parity(f(x)&a));
   const exact=p.every(y=>y===p[0])?p[0]:null;
   if(exact!==(span.get(f(x))??null))throw Error("span");
   return [exact,p[0]];
  })
 };
}
function run(seed,full=false){
 let u=seed>>>0;if(!u)throw Error("zero seed");
 const next=()=>{u^=u<<13;u^=u>>>17;u^=u<<5;return u>>>0;};
 const sum={seed,N,train:T,holdout:H,measurement:Q,checks:0,first:{},after:{}};
 const agg=(g,x,truth,[exact,guess])=>{g.n=(g.n||0)+1;g.exact=(g.exact||0)+ +(exact!==null);
  g.exactWrong=(g.exactWrong||0)+ +(exact!==null&&exact!==truth[x]);
  g.guessWrong=(g.guessWrong||0)+ +(guess!==truth[x]);};
 for(let i=0;i<N;i++){
  const a=next()&2047, b=next()&65535;
  const target=W.map(x=>parity(f(x)&a));
  const rows=T.map(x=>[x,target[x]]);
  const first=predict(rows);
  const nullTruth=W.map(x=>T.includes(x)?target[x]:(b>>x)&1);
  const late={}, labels={quadratic:target,pairedNull:nullTruth};
  for(const [key,y] of Object.entries(labels)){
   const after=predict([...rows,[Q,y[Q]]]);late[key]=after;
   sum.checks+=16;
   sum.first[key]??={};sum.after[key]??={};
   for(const x of H)agg(sum.first[key],x,y,first.values[x]);
   for(const x of H)if(x!==Q)agg(sum.after[key],x,y,after.values[x]);
  }
  sum.checks+=16;
  if(full)console.log(JSON.stringify({i,rows,target,nullTruth,first,late}));
 }
 console.log(JSON.stringify(sum,null,2));
}
if(typeof process!=="undefined")run(Number(process.argv[2]),process.argv.includes("--full"));
