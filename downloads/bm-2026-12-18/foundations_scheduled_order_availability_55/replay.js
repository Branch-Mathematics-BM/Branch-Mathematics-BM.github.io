"use strict";
let seed=0x853d1c9b;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function test(p,A,g,c,x,stats){
 const Q=g.length,d=x.length,L=d+1,N=Q*L,k=A.length;
 const dot=(a,b)=>a.reduce((s,v,i)=>(s+v*b[i])%p,0);
 const phys=(v,a)=>A[a].map(r=>dot(r,v));
 const enc=(s,v)=>Array.from({length:N},(_,i)=>Math.floor(i/L)!==s?0:i%L===d?1:v[i%L]);
 function lift(v,a){
   let y=Array(N).fill(0);
   for(let q=0;q<Q;q++)if(g[q][a]>=0){
      const w=[...phys(v.slice(q*L,q*L+d),a),v[q*L+d]],base=g[q][a]*L;
      for(let j=0;j<L;j++)y[base+j]=(y[base+j]+w[j])%p;
   }
   return y;
 }
 const T=A.map((_,a)=>Array.from({length:N},(_,i)=>lift(Array.from({length:N},(_,j)=>+(i===j)),a)));
 const back=(r,a)=>T[a].map(x=>dot(r,x));
 function close(seeds,f){
   const P=Array(N).fill(null),R=[];
   function add(v){
      const y=v.slice();
      for(let i=0;i<N;i++)if(y[i]){
         if(!P[i]){P[i]=y.map(z=>z*(y[i]===1?1:p-1)%p);R.push(v);return;}
         const t=y[i];for(let j=i;j<N;j++)y[j]=(y[j]-t*P[i][j]+p*p)%p;
      }
   }
   seeds.forEach(add);
   for(let i=0;i<R.length;i++)for(let a=0;a<k;a++)add(f(R[i],a));
   return R;
 }
 const Lrow=Array.from({length:N},(_,i)=>+(i%L===d));
 const Crow=Lrow.map((z,i)=>z?0:c[i%L]);
 const F=close([enc(0,x)],lift),R=close([Lrow,Crow],back),J=close([Crow],back);
 const M=p**d,kill=Q*M;
 function decode(m){return Array.from({length:d},()=>{const z=m%p;m=Math.floor(m/p);return z;});}
 const code=v=>v.reduceRight((m,t)=>m*p+t,0);
 const V=Array.from({length:M},(_,m)=>decode(m));
 const edge=Array.from({length:kill+1},(_,j)=>A.map((_,a)=>{
   if(j===kill||g[Math.floor(j/M)][a]<0)return kill;
   return g[Math.floor(j/M)][a]*M+code(phys(V[j%M],a));
 }));
 function oracle(strict){
    let C=edge.map((_,i)=>i===kill?(strict?p:0):dot(c,V[i%M]));
    for(;;){
      const H=new Map();
      const Z=C.map((v,i)=>{
         const s=[v,...edge[i].map(j=>C[j])].join();
         if(!H.has(s))H.set(s,H.size);
         return H.get(s);
      });
      stats.refinement_state_visits+=Z.length;
      if(H.size===new Set(C).size)return Z;
      C=Z;
    }
 }
 const valid=oracle(true),numbers=oracle(false);
 const q=[code(x)],seen=new Set(q);
 for(let i=0;i<q.length;i++)for(const a of edge[q[i]])if(a!==kill&&!seen.has(a)){seen.add(a);q.push(a);}
 const result=[];
 for(let s=0;s<Q;s++)for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){
   const x=q.filter(v=>Math.floor(v/M)===s);
   if(!x.length||x.some(v=>edge[edge[v][a]][b]===kill||edge[edge[v][b]][a]===kill))continue;
   const D=F.map(v=>{
     const u=v.map((z,i)=>Math.floor(i/L)===s?z:0),y=lift(lift(u,a),b),w=lift(lift(u,b),a);
     return y.map((z,i)=>(z-w[i]+p)%p);
   });
   const check=Y=>D.every(v=>Y.every(w=>dot(v,w)===0));
   const replay=C=>x.every(v=>C[edge[edge[v][a]][b]]===C[edge[edge[v][b]][a]]);
   const strong=replay(valid),numberOnly=replay(numbers);
   if(check(R)!==strong||check(J)!==numberOnly)throw Error("lift and finite-state refinement differ");
   stats.sites++;if(numberOnly&&!strong)stats.availability_only_failures++;
   result.push({phase:s,pair:[a,b],strong,numberOnly});
 }
 return result;
}
const stats={fixtures:1400,sites:0,availability_only_failures:0,refinement_state_visits:0};
for(let i=0;i<stats.fixtures;i++){
 const p=2+i%2,d=2+(i>>1)%2,Q=2+i%3,k=3,vec=()=>Array.from({length:d},()=>rng(p));
 const A=Array.from({length:k},()=>Array.from({length:d},vec)),g=Array.from({length:Q},()=>Array.from({length:k},()=>rng(Q+1)-1));
 test(p,A,g,vec(),vec(),stats);
}
const w=test(2,[[[1]],[[1]]],[[1,2],[-1,3],[4,-1],[3,-1],[-1,-1]],[0],[0],{sites:0,availability_only_failures:0,refinement_state_visits:0});
if(w.length!==1||w[0].strong||!w[0].numberOnly)throw Error("witness");
console.log(JSON.stringify({stats,witness:w[0]},null,2));
