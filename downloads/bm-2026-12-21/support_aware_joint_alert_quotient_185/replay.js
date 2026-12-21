"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function engine(M,T,compact){
 const live=Array(M.length+1).fill(0);
 for(let i=M.length-1;i>=0;i--)if(M[i][3]>0)live[i]=1+live[i+1];
 const J=T.length,B=T.at(-1)+2,F=B-1;
 function step(s,b,h){
  const j=Math.floor(s/B),r=s%B;
  if(j===J)return J*B+b;
  if(!b)return j*B;
  if(r===F)return j*B+F;
  const R=r+1,d=j+Number(R===T[j]);
  if(d===J)return J*B+1;
  return d*B+(compact&&T[d]-R>h?F:R);
 }
 const z=M[0][0]+M[0][1],D=M[0].reduce((s,v)=>s+v,0);
 const init=Array(z).fill(0).concat(Array(D-z).fill(step(0,1,compact===2?live[0]:M.length)));
 let pool=new Map([[init.join(),init]]);
 const stats=[];
 function measure(){stats.push([pool.size,new Set([...pool.values()].flat()).size]);}
 measure();
 for(let i=0;i<M.length;i++){
  const next=new Map(),h=compact===2?live[i+1]:M.length-i-1;
  for(const ids of pool.values()){
   const groups=[];
   for(const s of ids){if(groups.at(-1)?.[0]===s)groups.at(-1)[1]++;else groups.push([s,1]);}
   function place(g,rem,out){
    if(g===groups.length){
     if(!rem.some(Boolean)){const q=out.slice().sort((a,b)=>a-b);next.set(q.join(),q);}
     return;
    }
    const [s,n]=groups[g],p=s%B===0?0:2;
    for(let z=0;z<=n;z++)if(rem[p]>=z&&rem[p+1]>=n-z){
     const c=rem.slice();c[p]-=z;c[p+1]-=n-z;
     place(g+1,c,out.concat(Array(z).fill(step(s,0,h)),Array(n-z).fill(step(s,1,h))));
    }
   }
   place(0,M[i],[]);
  }
  pool=next;measure();
 }
 const out=new Set();
 for(const ids of pool.values()){
  const h=Array(J+1).fill(0);for(const q of ids)h[Math.floor(q/B)]++;out.add(h.join());
 }
 return {out,stats};
}
function compare(M,T,reference){
 const A=engine(M,T,0),B=engine(M,T,1),C=engine(M,T,2);
 function eq(a,b){assert(a.size===b.size&&[...a].every(x=>b.has(x)));}
 eq(A.out,B.out);eq(B.out,C.out);if(reference)eq(C.out,reference);
 assert(B.stats.every((row,i)=>row.every((v,j)=>v<=A.stats[i][j])));
 assert(C.stats.every((row,i)=>row.every((v,j)=>v<=B.stats[i][j])));
 return {A:A.stats,B:B.stats,C:C.stats,out:[...C.out].sort()};
}
function brute(n,D,T){
 const W=Array.from({length:2**n},(_,w)=>{
  let r=0,m=0,last=0;const q=[];
  for(let i=0;i<n;i++){const b=(w>>i)&1;if(i)q.push(4*(i-1)+2*last+b);last=b;r=b?r+1:0;m=Math.max(r,m);}
  return {q,j:T.filter(t=>t<=m).length};
 });
 const by=new Map(),A=Array(4*(n-1)).fill(0),H=Array(T.length+1).fill(0);
 function visit(start,left){
  if(!left){const k=A.join();if(!by.has(k))by.set(k,new Set());by.get(k).add(H.join());return;}
  for(let i=start;i<W.length;i++){
   const {q,j}=W[i];for(const x of q)A[x]++;H[j]++;visit(i,left-1);H[j]--;for(const x of q)A[x]--;
  }
 }
 visit(0,D);
 let occupancyCuts=0,labelCuts=0,answers=0;
 for(const [k,H] of by){
  const a=k.split(",").map(Number),M=Array.from({length:n-1},(_,i)=>a.slice(4*i,4*i+4));
  const r=compare(M,T,H);answers+=H.size;
  for(let i=0;i<n;i++){occupancyCuts+=r.B[i][0]-r.C[i][0];labelCuts+=r.B[i][1]-r.C[i][1];}
 }
 return {n,D,T,contracts:by.size,answers,occupancyCuts,labelCuts};
}
const suite=[];
for(const [D,max] of [[2,7],[3,5]])for(let n=2;n<=max;n++){
 const cases=[[n],[n-1,n]];
 if(n>=4)cases.push([2,n]);
 for(const T of cases)suite.push(brute(n,D,T));
}
const M=[[0,0,1,5],[0,1,4,1],[0,4,1,1],[0,1,3,2],[1,2,1,2],[2,0,2,2]];
const forced=[...[0,1,2,3].map(()=>[1,2,2,1]),[3,0,3,0],[3,3,0,0],...[0,1,2,3].map(()=>[1,2,2,1])];
const examples=[{T:[4,5],M},{T:[4,8],M:forced},{T:[4,8],M:Array.from({length:9},()=>[1,2,2,1])}].map(({M,T})=>({M,T,...compare(M,T)}));
const totals=Object.fromEntries(["contracts","answers","occupancyCuts","labelCuts"].map(k=>[k,suite.reduce((s,v)=>s+v[k],0)]));
console.log(JSON.stringify({suite,totals,examples},null,2));
