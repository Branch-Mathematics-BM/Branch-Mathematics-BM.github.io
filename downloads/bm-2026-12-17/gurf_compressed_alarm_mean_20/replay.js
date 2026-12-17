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

const S=x=>x.reduce((a,b)=>a+b,0n);
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,desc=(a,b)=>a>b?-1:a<b?1:0;
function shortUpper(P,A){
 const L=P.map(x=>x[0]).sort(desc),U=P.map(x=>x[1]).sort(desc);
 const total=S(U);let a=0n,l=0n,u=0n,upper=total,at=0;
 for(let i=0;i<A.length;i++){
  a+=A[i];l+=L[i];u+=U[i];
  if(l>a)return {reject:i+1,demand:l,cap:a};
  const candidate=a+total-u;
  if(candidate<upper){upper=candidate;at=i+1}
 }
 return {interval:[S(L),upper],at};
}
function fast(P,T,M){
 const A=T.map(x=>x[1]),B=T.map(x=>x[0]),n=P.length;
 for(let i=n-2;i>=0;i--)B[i]=max(B[i],B[i+1]);
 for(let i=1;i<n;i++)A[i]=min(A[i],A[i-1]);
 if(B.some((l,i)=>l>A[i]))return {interval:null,kind:'tail ordering'};
 const u=shortUpper(P,A),v=shortUpper(P.map(([l,h])=>[M-h,M-l]),comp(B,M));
 if(!u.interval||!v.interval)return {interval:null,kind:'one-sided cut',u,v};
 const total=BigInt(n)*M,a=max(u.interval[0],total-v.interval[1]),b=min(u.interval[1],total-v.interval[0]);
 return {interval:a<=b?[a,b]:null,kind:'two-sided',u,v};
}
function emit(x){return JSON.stringify(x,(_,v)=>typeof v==='bigint'?v.toString():v,null,2)}
let seed=142738;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>9)%n};
const out={tests:0,yes:0,nontrivialUpperCuts:0,huge:null};
for(let q=0;q<18000;q++){
 const n=2+rand(6),M=1+rand(14),box=()=>Array.from({length:n},()=>{const a=rand(M+1),b=rand(M+1);return[Math.min(a,b),Math.max(a,b)]});
 const P=box(),T=box(),B=v=>v.map(x=>x.map(BigInt)),ref=fit(P,T,M),r=fast(B(P),B(T),BigInt(M));
 ok(JSON.stringify(r.interval?.map(Number)??null)===JSON.stringify(ref.I??null));
 out.tests++;out.yes+=+(r.interval!==null);out.nontrivialUpperCuts+=+(r.u?.at>0||r.v?.at>0);
}
{const h=10n**24n, P=[[1n,4n],[0n,4n],[0n,4n]],T=[[1n,4n],[1n,2n],[0n,1n]],big=x=>x.map(r=>r.map(v=>v*h));
 const v=fast(P,T,4n),w=fast(big(P),big(T),4n*h);
 ok(v.interval&&emit(v.interval.map(x=>x*h))===emit(w.interval));
 out.huge={mass:4n*h,base:v.interval,interval:w.interval};
}
console.log(emit(out));