'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=a=>a.reduce((x,y)=>x+y,0);
function* comp(n,M,p=[]){if(n===1){yield [...p,M];return}for(let i=0;i<=M;i++)yield* comp(n-1,M-i,[...p,i])}
function solve(p,B){
 const L=B.map(x=>x[0]),U=B.map(x=>x[1]),n=p.length,mu=sum(p);
 for(let i=n-2;i>=0;i--)L[i]=Math.max(L[i],L[i+1]);
 for(let i=1;i<n;i++)U[i]=Math.min(U[i],U[i-1]);
 if(L.some((l,i)=>l>U[i])||sum(L)>mu||sum(U)<mu)return {kind:'profile-defect'};
 const q=L.slice();let z=mu-sum(L);
 for(let i=0;i<n;i++){const d=Math.min(z,U[i]-L[i]);q[i]+=d;z-=d}
 ok(!z&&q.every((x,i)=>!i||q[i-1]>=x));
 let a=0,b=0;p=p.slice().sort((a,b)=>b-a);
 for(let i=0;i<n;i++){a+=p[i];b+=q[i];if(a>b)return {kind:'prefix-defect',at:i+1,required:a,maximum:b,profile:q}}
 return {kind:'consistent',profile:q};
}
const tuples=(x,n)=>n===0?[[]]:x.flatMap(a=>tuples(x,n-1).map(p=>[a,...p]));
const M=4,B=[];for(let i=0;i<=M;i++)for(let j=i;j<=M;j++)B.push([i,j]);
const out={tapes:0,queries:0,consistent:0,prefixDefect:0,profileDefect:0,witness:null};
let seed=41029;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>9)%n}
for(const n of [3,4]){
 const G=new Map();
 for(const t of comp(1<<n,M)){
  const p=Array(n).fill(0),q=Array(n).fill(0);
  for(let a=0;a<t.length;a++){
   let j=0;for(let i=0;i<n;i++)if((a>>i)&1){j++;p[i]+=t[a]}
   for(let i=0;i<j;i++)q[i]+=t[a];
  }
  const k=p.join();if(!G.has(k))G.set(k,new Set());G.get(k).add(q.join());out.tapes++;
 }
 const P=tuples([0,1,2,3,4],n);
 const Q=n===3?tuples(B,n):Array.from({length:128},()=>Array.from({length:n},()=>B[rand(B.length)]));
 for(const p of P){
  const T=[...(G.get(p.join())??[])].map(k=>k.split(',').map(Number));
  for(const b of Q){
   const v=solve(p,b),U=T.filter(t=>t.every((x,i)=>b[i][0]<=x&&x<=b[i][1]));
   ok((v.kind==='consistent')===Boolean(U.length));
   if(U.length){
    ok(U.some(t=>t.join()===v.profile.join()));
    for(const t of U)for(let k=1;k<=n;k++)ok(sum(t.slice(0,k))<=sum(v.profile.slice(0,k)));
   }
   out.queries++;out[v.kind==='consistent'?'consistent':v.kind==='prefix-defect'?'prefixDefect':'profileDefect']++;
  }
 }
 if(n===4){
  const p=[3,3,1,1],t=[3,2,2,1],F=[...G.get(p.join())].map(k=>k.split(',').map(Number)),local=t.map((v,i)=>F.find(u=>u[i]===v));
  const joint=solve(p,t.map(v=>[v,v]));ok(local.every(Boolean)&&joint.kind==='prefix-defect');out.witness={p,t,local,joint};
 }
}
console.log(JSON.stringify(out,null,2));