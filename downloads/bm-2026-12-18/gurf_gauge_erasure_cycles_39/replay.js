"use strict";
let seed=0x148f562b;
function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const pop=n=>n?1+pop(n&(n-1)):0;
function rank(xs,k=28){
 const r=Array(k).fill(0);let d=0;
 for(let x of xs)for(let i=k-1;i>=0&&x;i--)if(x>>i&1){
   if(r[i])x^=r[i];else{r[i]=x;d++;break;}
 }
 return d;
}
function test(L,exhaustive){
 const [X,Y,Z]=L,N=X*Y*Z,M=3*N;
 const idx=([x,y,z])=>x+X*(y+Y*z);
 const xyz=i=>[i%X,Math.floor(i/X)%Y,Math.floor(i/(X*Y))];
 const step=(p,a,d)=>p.map((x,i)=>i===a?(x+L[i]+d)%L[i]:x);
 const bit=(p,a)=>1<<(3*idx(p)+a);
 const cells=[], dual=[];
 for(let i=0;i<N;i++)for(let a=0;a<3;a++){
   const p=xyz(i),b=(a+1)%3,c=(a+2)%3;
   cells.push(bit(p,b)^bit(p,c)^bit(step(p,b,1),c)^bit(step(p,c,1),b));
   dual.push([i,idx(step(p,a,-1)),p[a]===0?1<<a:0]);
 }
 const R=rank(cells,M);
 if(R!==2*N-2)throw Error("rank of curl");
 function audit(mask){
   const obs=[],cons=[],adj=Array.from({length:N},()=>[]);let E=0;
   for(let j=0;j<M;j++)if(mask>>j&1){
      const [u,v,f]=dual[j];E++;
      cons.push((1<<u)^(1<<v)^(f<<N));
      adj[u].push([v,f]);adj[v].push([u,f]);
   }else obs.push(cells[j]);
   const seen=Array(N).fill(-1),r=[];let C=0;
   for(let j=0;j<N;j++)if(seen[j]<0){
      C++;seen[j]=0;const queue=[j];
      for(let q=0;q<queue.length;q++){
         const u=queue[q];
         for(const [v,f] of adj[u]){
            const z=seen[u]^f;
            if(seen[v]<0){seen[v]=z;queue.push(v);}
            else r.push(seen[v]^z);
         }
      }
   }
   const cycleRank=E-N+C, h=rank(r,3), independent=R-rank(obs,M);
   if(independent!==E-rank(cons,N+3)||independent!==cycleRank-h)throw Error("erasure");
   return {nullity:independent,cycleRank,homologyRank:h};
 }
 let masksChecked=0, localFalseAmbiguity=0,maxNullity=0;
 const limit=exhaustive?1<<M:12000;
 for(let i=0;i<limit;i++){
   const mask=exhaustive?i:(rnd()&((1<<M)-1));
   const v=audit(mask);
   masksChecked++;localFalseAmbiguity+=Boolean(v.cycleRank&&!v.nullity);
   maxNullity=Math.max(maxNullity,v.nullity);
 }
 const ring=y=>Array.from({length:X},(_,x)=>1<<(3*idx([x,y,0]))).reduce((a,b)=>a|b,0);
 const one=audit(ring(0)),two=audit(ring(0)|ring(1));
 if(one.nullity!==0||one.cycleRank!==1||two.nullity!==1||two.cycleRank!==2)throw Error("winding witness");
 return {L,masksChecked,localFalseAmbiguity,maxNullity,singleWindingRing:one,twoParallelWindingRings:two};
}
console.log(JSON.stringify({cases:[test([2,2,1],true),test([2,2,2],false)]},null,2));
