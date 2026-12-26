"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=411202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function instance(p,n){
 const N=p**n,V=Array.from({length:N},(_,j)=>Array.from({length:n},()=>{let a=j%p;j=Math.floor(j/p);return a;}));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)%p;
 const add=(a,b)=>V[a].reduce((s,x,i)=>s+((x+V[b][i])%p)*p**i,0);
 const sub=(a,b)=>V[a].reduce((s,x,i)=>s+((x-V[b][i]+p)%p)*p**i,0);
 const masks=Array.from({length:N},(_,a)=>V.map(b=>dot(V[a],b)===0));
 // Enumerate distinct side-information kernels as intersections of nullspaces.
 const kernels=new Map(),start=Array.from({length:N},(_,i)=>i);
 kernels.set(start.join(","),start);
 for(let a=1;a<N;a++)for(const H of [...kernels.values()]){
  const K=H.filter(d=>masks[a][d]);kernels.set(K.join(","),K);
 }
 const rec=new Map();
 for(const H of kernels.values())for(let l=1;l<N;l++){
  const K=H.filter(d=>masks[l][d]),D=H.filter(d=>!masks[l][d]);
  if(D.length)rec.set(H.join(",")+"|"+K.join(","),{H,K,D});
 }
 return {p,n,N,V,dot,add,sub,masks,R:[...rec.values()]};
}
function dsatur(adj,c){
 const N=adj.length,col=Array(N).fill(-1);let steps=0;
 function dfs(done,used){
  steps++;if(done===N)return true;
  let v=-1,best=-1,deg=-1,mask=0;
  for(let i=0;i<N;i++)if(col[i]<0){
   let m=0;for(const j of adj[i])if(col[j]>=0)m|=1<<col[j];
   let sat=0;for(let z=m;z;z&=z-1)sat++;
   if(sat>best||(sat===best&&adj[i].length>deg)){v=i;best=sat;deg=adj[i].length;mask=m;}
  }
  for(let k=0;k<Math.min(c,used+1);k++)if(!(mask>>k&1)){
   col[v]=k;if(dfs(done+1,Math.max(used,k+1)))return true;col[v]=-1;
  }return false;
 }
 return {ok:dfs(0,0),col,steps};
}
let counts={contracts:0,linearFeasible:0,linearInfeasible:0,dualChecks:0,coloringNodes:0,edgeChecks:0,collapseFailures:0,noncollapseCoverFailures:0},details=[],groups=[];
for(const [p,n,random] of [[2,2,0],[3,2,0],[5,2,0],[2,3,1800],[3,3,1000],[2,4,1800]]){
 const I=instance(p,n),{N,R,masks,sub,V,dot}=I;
 let total=0,yes=0,no=0;const limit=random||2**R.length;
 for(let t=random?0:1;t<limit;t++){
  let ids=[];if(random){let pool=R.map((_,j)=>j);if(t%3===0){let a=1+rnd(N-1);pool=pool.filter(j=>R[j].K.every(d=>masks[a][d])&&R[j].D.every(d=>!masks[a][d]));}const k=1+rnd(Math.min(8,pool.length));while(ids.length<k){let j=pool[rnd(pool.length)];if(!ids.includes(j))ids.push(j);}}else for(let j=0;j<R.length;j++)if(t>>j&1)ids.push(j);
  const S=ids.map(j=>R[j]),D=new Set(S.flatMap(r=>r.D));
  const adj=V.map((_,x)=>V.flatMap((_,y)=>D.has(sub(x,y))?[y]:[]));
  const sol=dsatur(adj,p);counts.coloringNodes+=sol.steps;
  // Direct dual enumeration: annihilate every target-preserving difference and be nonzero on every forbidden difference.
  const allowed=[];
  for(let a=1;a<N;a++){counts.dualChecks++;if(S.every(r=>r.K.every(d=>masks[a][d])&&r.D.every(d=>!masks[a][d])))allowed.push(a);}
  const ok=allowed.length>0;
  if(ok!==sol.ok)throw Error("coloring disagreement");
  if(ok){const a=allowed[0];for(let x=0;x<N;x++)for(const y of adj[x]){counts.edgeChecks+=2;if(sol.col[x]===sol.col[y]||dot(V[a],V[x])===dot(V[a],V[y]))throw Error("witness");}}
  else{
   let W=new Set([0]);for(const r of S)for(const d of r.K)for(const w of [...W]){let z=w;for(let j=1;j<p;j++){z=I.add(z,d);W.add(z);}}
   if([...D].some(d=>W.has(d)))counts.collapseFailures++;else {counts.noncollapseCoverFailures++;if(S.length<=p)throw Error("cover requires p+1");}
  }
  total++;counts.contracts++;if(ok){yes++;counts.linearFeasible++;}else{no++;counts.linearInfeasible++;}
  if(full)details.push({p,n,t,ids,allowed,chromaticAtP:sol.ok,steps:sol.steps});
 }
 groups.push({p,n,receivers:R.length,contracts:total,yes,no});
}
const sharp=[];for(const p of [2,3,5]){const I=instance(p,2),R=I.R.filter(r=>r.H.length===p&&r.K.length===1),D=new Set(R.flatMap(r=>r.D));if(R.length!==p+1||D.size!==p*p-1)throw Error("sharp cover");sharp.push({p,receivers:R.length,minimumAlphabet:p*p});}
console.log(JSON.stringify({sharp,scope:"finite prime-field scalar linear demands; graph coloring is an independent exhaustive oracle",counts,groups,...(full?{details}:{})}));
