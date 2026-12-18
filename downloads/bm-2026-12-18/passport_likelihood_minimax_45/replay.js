"use strict";
let seed=0x8f321a60;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function solve(P,T,K){
 const n=P.length,X=P.slice().sort((x,y)=>x[1]*y[0]-x[0]*y[1]);
 const gain=([a,b],[u,v])=>Math.max(0,v*b-u*a);
 const full=T.map(t=>X.reduce((s,x)=>s+gain(x,t),0));
 const L=Array.from({length:K},()=>[0,0]),labels=[];
 let all=null,ordered=null, checks=0,ordChecks=0;const front=[];
 function rec(i,used,isOrdered){
   if(i===n){
     const loss=T.map((t,j)=>full[j]-L.reduce((s,x)=>s+gain(x,t),0));
     const m=Math.max(...loss);checks++;
     const q={loss,max:m,labels:labels.slice()};
     if(!all||m<all.max)all=q;
     if(isOrdered){ordChecks++;if(!ordered||m<ordered.max)ordered=q;front.push(q);}
     return;
   }
   for(let j=0;j<Math.min(used+1,K);j++){
     L[j][0]+=X[i][0];L[j][1]+=X[i][1];labels.push(j);
     rec(i+1,Math.max(used,j+1),isOrdered&&(!i||j>=labels[i-1]));
     L[j][0]-=X[i][0];L[j][1]-=X[i][1];labels.pop();
   }
 }
 rec(0,0,true);return {X,T,K,all,ordered,checks,ordChecks,front};
}
function mix2(front){
 // Exact minimax of two loss coordinates over convex combinations of ordered designs.
 let best=null;
 const put=(n,d,w)=>{if(!best||n*best.d<best.n*d)best={n,d,w};};
 for(const p of front)put(p.max,1,{one:p});
 for(const a of front)for(const b of front){
    const x=a.loss[0]-a.loss[1],y=b.loss[0]-b.loss[1];
    if(x<=0||y>=0)continue;
    put(-y*a.loss[0]+x*b.loss[0],x-y,{a,b,prob_a:[-y,x-y]});
 }
 return best;
}
const stats={fixtures:4800,all_partitions:0,ordered_partitions:0,strict_ordered_minimax_losses:0};
let witness=null;
for(let f=0;f<stats.fixtures;f++){
 const n=3+rng(6),K=2+rng(Math.min(4,n)-1),X=Array.from({length:n},()=>[1,1]);
 for(let j=0;j<4*n;j++){X[rng(n)][0]++;X[rng(n)][1]++;}
 const T=Array.from({length:2},()=>[1+rng(9),1+rng(8)]);
 const z=solve(X,T,K);
 stats.all_partitions+=z.checks;stats.ordered_partitions+=z.ordChecks;
 if(z.ordered.max>z.all.max){
   stats.strict_ordered_minimax_losses++;
   if(!witness||n<witness.X.length){const {front, ...rest}=z;witness={...rest,mix:mix2(front),ordered_choices:front};}
 }
}
if(!witness||witness.mix.n>witness.all.max*witness.mix.d)throw Error("witness");
const shifted=witness.X.map(([a,b],i)=>[10*a,10*b+(i===3?-1:i===4?1:0)]);
const z=solve(shifted,witness.T,witness.K),{front,...r}=z;
if(z.X.some((x,i)=>i&&x[1]*z.X[i-1][0]===x[0]*z.X[i-1][1])||z.ordered.max<=z.all.max)throw Error("strict ratios");
const strictWitness={...r,mix:mix2(front),ordered_choices:front};
console.log(JSON.stringify({stats,strictWitness},null,2));
