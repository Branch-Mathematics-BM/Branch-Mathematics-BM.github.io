'use strict';
const N=240, pow=base=>{const a=[1n];for(let i=0;i<N;i++)a.push(a.at(-1)*BigInt(base));return a;};
const P4=pow(4),P16=pow(16),P19=pow(19);
const show=([a,b])=>({numerator:a.toString(),denominator:b.toString(),decimal:Number(a*1000000000n/b)/1e9});
const pass=(t,k,T)=>P19[t-k]>=BigInt(T)*P16[t-k]*P4[k];
function ever(fail,ok,T){
 const f=BigInt(fail),s=BigInt(ok), Q=f+s;let v=[1n],hit=0n,den=1n;
 for(let i=1;i<=N;i++){
   const shifted=Array(i+1).fill(0n);for(let k=0;k<i;k++){shifted[k]+=s*v[k];shifted[k+1]+=f*v[k];}
   hit*=Q;den*=Q;
   for(let k=0;k<=i;k++)if(pass(i,k,T)){hit+=shifted[k];shifted[k]=0n;}
   if(hit+shifted.reduce((a,b)=>a+b,0n)!==den)throw Error('mass');
   v=shifted;
 }
 return [hit,den];
}
function family([x,d],m){return [d**BigInt(m)-(d-x)**BigInt(m),d**BigInt(m)];}
const O={horizon:N,local:show(ever(1,4,20)),families:[],policyOracleStates:0,
 predictable:show(ever(1,4,20)),currentWinner:show(ever(1,24,20)),mixtureWitness:null};
for(const m of [2,3,5]){
 O.families.push({m,unweighted:show(family(ever(1,4,20),m)),
                    individuallyBudgeted:show(family(ever(1,4,20*m),m))});
}
// Enumerate both streams at each time with exact integer weights (p=1/5 each).
// Compare failure-count laws of choosing from the past versus the current reply.
let previous=0;
function count(depth,visible){
 const arr=Array(depth+1).fill(0n);
 function dfs(t,k,w,choice){
  if(t===depth){arr[k]+=w;O.policyOracleStates++;return;}
  for(let a=0;a<=1;a++)for(let b=0;b<=1;b++){
    const selected=visible?Math.min(a,b):(choice?b:a);
    const next=a<=b?0:1;
    dfs(t+1,k+selected,w*BigInt((a?1:4)*(b?1:4)),next);
  }
 }
 dfs(0,0,1n,previous);
 let C=1n;
 for(let k=0;k<=depth;k++){
   const exp=C*(visible?1n:5n)**BigInt(k)*(visible?24n:20n)**BigInt(depth-k);
   if(exp!==arr[k])throw Error('observable-selection oracle');
   C=C*BigInt(depth-k)/BigInt(k+1);
 }
}
for(let n=1;n<=9;n++){count(n,false);count(n,true);}
for(let i=1;i<=N;i++){
 // One stream all fail, one stream no fails, equal prior weights.
 if(P16[i]+P19[i]*P4[i]>=40n*P16[i]*P4[i]){
   O.mixtureWitness={look:i,nullStreamNeverCrossed:true,alternativeCrossed:pass(i,0,20)};break;
 }
}
console.log(JSON.stringify(O,null,2));
