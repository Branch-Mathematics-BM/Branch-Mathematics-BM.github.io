"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=413202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const zero=n=>Array(n).fill(0),mod=(x,p)=>((x%p)+p)%p;
function solve(cols,b,p){
 const n=b.length,m=cols.length,A=b.map((v,i)=>[...cols.map(c=>c[i]),v]),pivot=[];
 let r=0;for(let j=0;j<m&&r<n;j++){
  let k=r;while(k<n&&!A[k][j])k++;if(k===n)continue;[A[k],A[r]]=[A[r],A[k]];
  let inv=1;while(mod(A[r][j]*inv,p)!==1)inv++;
  for(let l=j;l<=m;l++)A[r][l]=mod(A[r][l]*inv,p);
  for(let i=0;i<n;i++)if(i!==r&&A[i][j]){let v=A[i][j];for(let l=j;l<=m;l++)A[i][l]=mod(A[i][l]-v*A[r][l],p);}
  pivot.push(j);r++;
 }
 if(A.slice(r).some(row=>row[m]))return null;
 const out=zero(m);pivot.forEach((j,i)=>out[j]=A[i][m]);return out;
}
function basis(cols,p){const b=[];for(const c of cols)if(solve(b,c,p)===null)b.push(c);return b;}
function linear(cols,x,p,output=cols.length?cols[0].length:0){return Array.from({length:output},(_,j)=>mod(x.reduce((s,t,i)=>s+t*cols[i][j],0),p));}
function vectors(p,n){return Array.from({length:p**n},(_,i)=>Array.from({length:n},()=>{let d=i%p;i=Math.floor(i/p);return d;}));}
function embed(x,ids,n){let a=zero(n);ids.forEach((j,i)=>a[j]=x[i]);return a;}
function construct(p,n,w,petals,L){
 const common=Array.from({length:w},(_,j)=>L.flatMap(cols=>cols[j])),B=basis(common,p),c=B.length;
 const H=petals.map(P=>[...Array.from({length:w},(_,i)=>i),...P]);
 const ranks=H.map((ids,i)=>basis(ids.map(j=>L[i][j]),p).length),aRanks=L.map(cols=>basis(cols.slice(0,w),p).length),k=c+Math.max(...ranks.map((r,i)=>r-aRanks[i]));
 const E=Array.from({length:n},()=>zero(k)),D=[];for(let j=0;j<w;j++)E[j]=[...solve(B,common[j],p),...zero(k-c)];
 let offset=0;
 for(let i=0;i<L.length;i++){
  const d=L[i][0].length,cols=B.map(v=>v.slice(offset,offset+d)),scope=H[i].map(j=>L[i][j]);
  let span=basis(cols,p);
  for(const v of scope)if(solve(span,v,p)===null){cols.push(v);span.push(v);}
  if(cols.length>k)throw Error("decoder dimension");
  while(cols.length<k)cols.push(zero(d));
  D.push(cols);for(const j of petals[i]){let z=solve(cols,L[i][j],p);if(!z)throw Error("no preimage");E[j]=z;}offset+=d;
 }
 return {E,D,H,k,c,ranks,aRanks};
}
// Independent exact DSATUR coloring; one color per nonempty clique lower bound.
function colorable(adj,c){
 if(c===1)return {ok:adj.every(x=>x.length===0),nodes:1};
 const N=adj.length,col=Array(N).fill(-1);let nodes=0;
 function dfs(done,used){
  nodes++;if(done===N)return true;
  let v=-1,score=-1,deg=-1,ban;
  for(let i=0;i<N;i++)if(col[i]<0){
   const b=new Set(adj[i].map(j=>col[j]).filter(x=>x>=0));
   if(b.size>score||(b.size===score&&adj[i].length>deg)){v=i;score=b.size;deg=adj[i].length;ban=b;}
  }
  for(let q=0;q<Math.min(c,used+1);q++)if(!ban.has(q)){col[v]=q;if(dfs(done+1,Math.max(used,q+1)))return true;col[v]=-1;}
  return false;
 }
 return {ok:dfs(0,0),nodes};
}
let counts={contracts:0,basisChanges:0,decoderColumns:0,differenceChecks:0,cliquePairs:0,coloringContracts:0,coloringNodes:0,naiveMaxTooSmall:0,commonPlusMaxTooSmall:0,beatsSeparateReceipts:0,constantCases:0,twoReceivers:0,multipleReceivers:0},group=[],details=[];
for(const [p,n,tests] of [[2,2,300],[2,3,500],[2,4,700],[2,5,500],[3,2,300],[3,3,500],[3,4,500],[5,3,300]]){
 let total=0;
 for(let t=0;t<tests;t++){
  const m=2+rnd(4),w=rnd(n+1),P=Array.from({length:m},()=>[]);
  for(let j=w;j<n;j++){const i=rnd(m+1);if(i<m)P[i].push(j);}
  const L=P.map(()=>{let d=1+rnd(3);return Array.from({length:n},()=>Array.from({length:d},()=>rnd(p)));});
  const {E,D,H,k,c,ranks,aRanks}=construct(p,n,w,P,L);const Q=p**k;
  if(m===2)counts.twoReceivers++;else counts.multipleReceivers++;
  if(k>Math.max(...ranks))counts.naiveMaxTooSmall++;if(k>Math.max(c,...ranks))counts.commonPlusMaxTooSmall++;
  if(k<ranks.reduce((s,x)=>s+x,0))counts.beatsSeparateReceipts++;
  if(!k)counts.constantCases++;
  // Random invertible basis; independent coordinate change checked on all basis vectors.
  const change=[];while(change.length<n){const v=Array.from({length:n},()=>rnd(p));if(solve(change,v,p)===null)change.push(v);}
  for(let j=0;j<n;j++){let z=solve(change,change[j],p);if(!z||z.some((x,i)=>x!==+(i===j)))throw Error("basis");counts.basisChanges++;}
  for(let i=0;i<m;i++)for(const j of H[i]){
   if(linear(D[i],E[j],p,L[i][j].length).join()!=L[i][j].join())throw Error("decoder column");counts.decoderColumns++;
  }
  // Enumerate every vector on each side-information kernel, independently verify equality of actual outputs.
  for(let i=0;i<m;i++)for(const v of vectors(p,H[i].length)){
   const d=embed(v,H[i],n),physical=linear(change,d,p,n),z=solve(change,physical,p);
   if(!z||z.join()!=d.join())throw Error("coordinate");
   const receipt=linear(E,z,p,k),truth=linear(L[i],z,p,L[i][0].length),got=linear(D[i],receipt,p,truth.length);
   counts.differenceChecks++;if(got.join()!=truth.join())throw Error("decoder");
  }
  // Explicit independent lower clique by grouping outputs on each H_i or on W.
  const common=Array.from({length:w},(_,j)=>j);
  const commonReps=new Map();for(const v of vectors(p,w)){
   const d=embed(v,common,n),target=L.flatMap(cols=>linear(cols,d,p,cols[0].length)).join();
   if(!commonReps.has(target))commonReps.set(target,d);
  }
  let clique=[];
  for(let i=0;i<m;i++){
   const span=basis(L[i].slice(0,w),p),reps=[];
   for(const v of vectors(p,P[i].length)){
    const d=embed(v,P[i],n),target=linear(L[i],d,p,L[i][0].length);
    if(reps.every(r=>solve(span,target.map((x,j)=>mod(x-r.target[j],p)),p)===null))reps.push({d,target});
   }
   const candidate=reps.flatMap(r=>[...commonReps.values()].map(z=>z.map((x,j)=>mod(x+r.d[j],p))));
   if(candidate.length>clique.length)clique=candidate;
  }
  if(clique.length!==Q)throw Error("lower clique count");
  const conflict=d=>H.some((ids,i)=>d.every((x,j)=>!x||ids.includes(j))&&linear(L[i],d,p,L[i][0].length).some(Boolean));
  for(let i=0;i<clique.length;i++)for(let j=0;j<i;j++){
   if(!conflict(clique[i].map((x,h)=>mod(x-clique[j][h],p))))throw Error("lower clique");counts.cliquePairs++;
  }
  if(p**n<=16){
   const V=vectors(p,n),adj=V.map(a=>V.flatMap((b,j)=>conflict(a.map((x,h)=>mod(x-b[h],p)))?[j]:[]));
   const oracle=colorable(adj,Q);if(!oracle.ok)throw Error("independent coloring");
   counts.coloringContracts++;counts.coloringNodes+=oracle.nodes;
  }
  counts.contracts++;total++;if(full)details.push({p,n,m,w,petals:P,L,k,c,ranks,aRanks,E,D});
 }
 group.push({p,n,contracts:total});
}
const mixedExample=construct(2,2,1,[[1],[]],[[[0],[1]],[[1],[0]]]);
if(mixedExample.k!==2||mixedExample.c!==1||Math.max(...mixedExample.ranks)!==1)throw Error("mixed example");
const counterexamples=[];for(const p of [2,3,5]){
 // all p+1 one-dimensional kernels in F_p^2; pairwise zero intersections, not direct sum
 const lines=[...Array.from({length:p},(_,j)=>[1,j]),[0,1]],N=p*p;
 let edges=0;const V=vectors(p,2);
 for(let x=0;x<N;x++)for(let y=0;y<x;y++){
  const d=V[x].map((v,j)=>mod(v-V[y][j],p));
  if(!lines.some(l=>mod(d[0]*l[1]-d[1]*l[0],p)===0))throw Error("not complete");edges++;
 }
 counterexamples.push({p,receivers:p+1,naiveRank:1,trueMinimum:N,edges});
}
console.log(JSON.stringify({scope:"exact prime-field arbitrary vector demands with common-plus-independent-petal side-information kernels",counts,group,mixedExample:{p:2,c:1,individualRanks:mixedExample.ranks,commonRanks:mixedExample.aRanks,minimum:4},counterexamples,...(full?{details}:{})}));
