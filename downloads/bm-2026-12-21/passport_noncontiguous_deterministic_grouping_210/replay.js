"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
function ok(a,D,d){
 if(!a.length)return true;
 const m=Math.min(...a),M=Math.max(...a),lo=Math.max(0,M-d),hi=Math.min(D,m+d);
 if(lo>hi)return false;
 const t=Math.max(lo,Math.min(hi,Math.max(m,d)));
 return a.reduce((s,x)=>s+Math.max(0,x-d,t-d),0)<=t;
}
function grouping(a,D,d){
 const n=a.length,N=1<<n,feasible=[];
 for(let S=1;S<N;S++)feasible[S]=ok(a.filter((_,i)=>S&(1<<i)),D,d);
 const T=Array(N).fill(n+1);T[0]=0;
 for(let S=1;S<N;S++){
  const anchor=S&-S;
  for(let U=S;U;U=(U-1)&S)if((U&anchor)&&feasible[U])T[S]=Math.min(T[S],1+T[S^U]);
 }
 const C=Array(n+1).fill(n+1);C[0]=0;
 for(let j=1;j<=n;j++)for(let i=0;i<j;i++){
  const S=((1<<(j-i))-1)<<i;
  if(feasible[S])C[j]=Math.min(C[j],1+C[i]);
 }
 assert(T[N-1]<=C[n]);return [T[N-1],C[n]];
}
let seed=79383801;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>15);
const summary={cases:4500,noncontiguousBetter:0,regimeChecks:0};
for(let r=0;r<summary.cases;r++){
 const n=4+rnd()%6,D=9+rnd()%40,a=Array.from({length:n},()=>rnd()%(D+1)).sort((x,y)=>x-y);
 const d=rnd()%(D+1),z=grouping(a,D,d);summary.noncontiguousBetter+=Number(z[0]<z[1]);
 for(let S=1;S<(1<<n);S++){
  const x=a.filter((_,i)=>S&(1<<i)),m=x[0],M=x.at(-1);
  if(d<=m&&M-m<=d){
   assert(ok(x,D,d)===(x.reduce((s,v)=>s+v,0)-m<=x.length*d));
   summary.regimeChecks++;
  }
 }
}
const a=[140,140,140,140,160,160],D=200,tests=[99,100,104,105].map(d=>[d,...grouping(a,D,d)]);
assert(tests.every((x,i)=>x[1]===(i===0?3:2)&&x[2]===(i===3?2:3)));
const T=[140,140,160],center=[60,40,40,60];
assert(center.reduce((a,b)=>a+b,0)===D);
for(let i=0;i<T.length;i++){const p=Array.from({length:4},(_,j)=>j===0?D-T[i]:j===i+1?T[i]:0);assert(p.reduce((z,v,j)=>z+Math.abs(v-center[j]),0)<=200);}
console.log(JSON.stringify({summary,witness:{a,D,tests,exampleTripleDecoder:center,globalTV:[1,2],contiguousTV:[21,40]}},null,2));
