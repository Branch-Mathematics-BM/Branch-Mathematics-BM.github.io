"use strict";
let state=158;
function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>11)%n;}
function close(n,E){
 const D=Array.from({length:n},(_,s)=>Array.from({length:n},(_,t)=>s===t?0:Infinity));
 for(const [a,b,w] of E)D[a][b]=Math.min(D[a][b],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D;
}
function flow(n,E,d,s,t,infinity){
 const C=Array.from({length:n},()=>Array(n).fill(0));
 for(const [a,b,w,j] of E)if(d[a]+w===d[b])C[a][b]+=j<0?infinity:1;
 let f=0;
 while(f<infinity){
   const p=Array(n).fill(-1),q=[s];p[s]=s;
   for(let i=0;i<q.length&&p[t]<0;i++)for(let v=0;v<n;v++)if(C[q[i]][v]>0&&p[v]<0){p[v]=q[i];q.push(v);}
   if(p[t]<0)return f;
   let delta=infinity-f;for(let v=t;v!==s;v=p[v])delta=Math.min(delta,C[p[v]][v]);
   for(let v=t;v!==s;v=p[v]){C[p[v]][v]-=delta;C[v][p[v]]+=delta;}
   f+=delta;
 }
 return Infinity;
}
let tests=0,cutComparisons=0,maskRecomputations=0,protectedPairs=0,groupedMoreFragile=0;
const pop=z=>{let s=0;for(;z;z&=z-1)s++;return s;};
for(let test=0;test<450;test++){
 const n=3+rnd(5), E=[],P=[0];
 for(let i=0;i<n-1;i++){P.push(P[i]+rnd(2));E.push([i,i+1,1,-1],[i+1,i,0,-1]);}
 const B=2*(n-1),m=8;
 for(let j=0;j<m;j++){
   const a=rnd(n-1),b=a+1+rnd(n-a-1),sum=P[b]-P[a],h=rnd(2);
   E.push(h?[a,b,sum+rnd(2),j>>1]:[b,a,-sum+rnd(2),j>>1]);
 }
 const D=close(n,E),make=()=>Array.from({length:n},()=>Array(n).fill(Infinity)), A=make(),G=make();
 for(const [grouped,R,limit] of [[false,A,1<<m],[true,G,1<<(m/2)]]){
   for(let mask=1;mask<limit;mask++){
     const K=close(n,E.filter((e,i)=>i<B||!((mask>>>(grouped?e[3]:i-B))&1)));
     const q=pop(mask);
     for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(K[s][t]>D[s][t])R[s][t]=Math.min(R[s][t],q);
     maskRecomputations++;
   }
 }
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){
   const cut=flow(n,E,D[s],s,t,m+1);
   if(cut!==A[s][t]||G[s][t]>cut)throw Error("cut mismatch");
   if(cut===Infinity)protectedPairs++;if(G[s][t]<cut)groupedMoreFragile++;
   cutComparisons++;
 }
 tests++;
}
const e=[[0,1,1,-1],[1,0,0,-1],[0,1,0,0],[0,1,0,0]];
const z=close(2,e);
if(flow(2,e,z[0],0,1,3)!==2||close(2,e.slice(0,2))[0][1]!==1)throw Error("group example");
console.log(JSON.stringify({tests,cutComparisons,maskRecomputations,protectedPairs,groupedMoreFragile,sharedProvider:{independentBoundEdges:2,providerFailures:1}},null,2));
