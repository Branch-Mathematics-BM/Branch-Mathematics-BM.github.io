'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=x=>x.reduce((a,b)=>a+b,0);
const comp=(v,M)=>v.slice().reverse().map(x=>M-x);
function upper(P,T,M){
 const n=P.length,R=Array.from({length:M},(_,k)=>T.filter(x=>x>k).length);
 const N=M+n+2,s=N-2,t=N-1,Q=Array.from({length:N},()=>Array(N).fill(0));
 R.forEach((x,i)=>Q[s][i]=x);
 P.forEach(([l],i)=>Q[M+i][t]=l);
 for(let a=0;a<M;a++)for(let b=0;b<n;b++)Q[a][M+b]=1;
 function grow(){
  let count=0;
  for(;;){
   const p=Array(N).fill(-1),L=[s];p[s]=s;
   for(let i=0;i<L.length&&p[t]<0;i++)for(let q=0;q<N;q++)if(Q[L[i]][q]>0&&p[q]<0){p[q]=L[i];L.push(q)}
   if(p[t]<0)return count;
   let d=Infinity;
   for(let i=t;i!==s;i=p[i])d=Math.min(d,Q[p[i]][i]);
   for(let i=t;i!==s;i=p[i]){Q[p[i]][i]-=d;Q[i][p[i]]+=d}count+=d;
  }
 }
 const min=sum(P.map(x=>x[0]));if(grow()!==min)return null;
 P.forEach(([l,u],i)=>Q[M+i][t]+=u-l);
 const max=min+grow();
 for(let i=0;i<n;i++)ok(Q[t][M+i]>=P[i][0]&&Q[t][M+i]<=P[i][1]);
 return [min,max];
}
function fit(P,T,M){
 const A=T.map(x=>x[1]), B=T.map(x=>x[0]),n=P.length;
 for(let i=n-2;i>=0;i--)B[i]=Math.max(B[i],B[i+1]);
 for(let i=1;i<n;i++)A[i]=Math.min(A[i],A[i-1]);
 if(B.some((l,i)=>l>A[i]))return {band:false};
 const u=upper(P,A,M),v=upper(P.map(([l,h])=>[M-h,M-l]),comp(B,M),M);
 if(!u||!v)return {oneSide:false};
 const I=[Math.max(u[0],n*M-v[1]),Math.min(u[1],n*M-v[0])];
 return {I:I[0]<=I[1]?I:null,u,v};
}
function* tape(n,m,p=[]){if(n===1){yield [...p,m];return}for(let i=0;i<=m;i++)yield* tape(n-1,m-i,[...p,i])}
let s=251602;function rand(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return(s>>>7)%n}
const out={cases:[],witness:null};
for(const [n,M] of [[2,4],[3,4],[4,4]]){
 const F=new Map();
 for(const X of tape(1<<n,M)){
  const p=Array(n).fill(0),q=Array(n).fill(0);
  X.forEach((x,k)=>{let c=0;for(let i=0;i<n;i++)if(k>>i&1){p[i]+=x;c++}for(let i=0;i<c;i++)q[i]+=x});
  F.set([...p,...q].join(),{p,q,z:sum(p)});
 }
 const B=[];for(let l=0;l<=M;l++)for(let h=l;h<=M;h++)B.push([l,h]);
 const inBox=(x,B)=>x.every((v,i)=>v>=B[i][0]&&v<=B[i][1]);
 let yes=0,separated=0;
 for(let k=0;k<6000;k++){
  const P=Array.from({length:n},()=>B[rand(B.length)]),T=Array.from({length:n},()=>B[rand(B.length)]);
  const R=fit(P,T,M),S=new Set();for(const {p,q,z} of F.values())if(inBox(p,P)&&inBox(q,T))S.add(z);
  const I=S.size?[Math.min(...S),Math.max(...S)]:null;
  ok(JSON.stringify(R.I??null)===JSON.stringify(I));
  if(I){yes++;for(let v=I[0];v<=I[1];v++)ok(S.has(v))}
  if(R.u&&!R.I){separated++;out.witness??={P,T,M,...R}}
 }
 out.cases.push({n,M,profiles:F.size,queries:6000,yes,separated});
}
console.log(JSON.stringify(out,null,2));