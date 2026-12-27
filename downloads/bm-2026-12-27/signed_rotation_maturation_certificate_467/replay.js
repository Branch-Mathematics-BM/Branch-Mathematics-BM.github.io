// Run 467: node replay.js [--full]
"use strict";
const full=process.argv.includes("--full");
let seed=467202612;const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)};
const range=n=>Array.from({length:n},(_,i)=>i),sum=x=>x.reduce((a,b)=>a+b,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const assert=(p,m)=>{if(!p)throw Error(m)};
function combos(n,k){let out=[];function go(a,j){if(a.length===k){out.push(a.slice());return}for(let i=j;i<=n-k+a.length;i++){a.push(i);go(a,i+1);a.pop()}}go([],0);return out}
function det(A){let n=A.length;if(n===0)return 1;if(n===1)return A[0][0];let s=0;for(let j=0;j<n;j++)s+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(x=>x.filter((_,k)=>k!==j)));assert(Number.isSafeInteger(s),"det safe");return s}
function solve(A,b){let D=det(A);if(!D)return null;let N=range(b.length).map(j=>det(A.map((x,i)=>x.map((v,k)=>k===j?b[i]:v))));if(D<0){D=-D;N=N.map(x=>-x)}return {N,D}}
function simplex(v,idx){
 let a=v[idx[0]],ds=idx.slice(1).map(i=>v[i].map((x,j)=>x-a[j]));
 let z=solve(ds.map(x=>ds.map(y=>dot(x,y))),ds.map(x=>-dot(x,a)));
 if(!z)return null;let {N,D}=z,weights=[D-sum(N),...N];if(weights.some(x=>x<0))return null;
 let p=range(3).map(j=>sum(idx.map((i,k)=>v[i][j]*weights[k]))),norm=dot(p,p);
 assert(Number.isSafeInteger(norm),"norm safe");
 return {idx,weights,D,p,norm}
}
const less=(a,b)=>BigInt(a.norm)*BigInt(b.D)**2n<BigInt(b.norm)*BigInt(a.D)**2n;
const conflict=(a,e)=>BigInt(a.norm)*BigInt(e[1])**2n<=BigInt(e[0])**2n*BigInt(a.D)**2n;
function nearest(v,indices=range(v.length)){
 if(!indices.length)return null;
 let best=null;
 for(let k=1;k<=Math.min(4,indices.length);k++)for(let c of combos(indices.length,k)){
  let z=simplex(v,c.map(j=>indices[j]));if(z&&(!best||less(z,best)))best=z
 }
 assert(best,"no simplex");
 // Exact supporting-plane dual certificate for all retained points.
 assert(indices.every(i=>dot(best.p,v[i])*best.D>=best.norm),"projection dual");
 assert(sum(best.weights)===best.D&&best.weights.every(x=>x>=0),"convex primal");
 return best
}
// Independent cube LP for strict sign: maximize integer-coordinate margin t
// with -1<=J_j<=1 and t<=J dot v_i, t bounded below by -(sum(max |v|)+1).
// Full 4-D vertex enumeration, Cramer exact, no convex hull or distance.
function strictLP(v){
 let C=[];for(let i=0;i<3;i++)for(let s of [-1,1]){let a=[0,0,0,0];a[i]=s;C.push([a,1])}
 for(let x of v)C.push([x.map(a=>-a).concat(1),0]);
 C.push([[0,0,0,-1],20]);let best=null,n=0;
 for(let c of combos(C.length,4)){
  let z=solve(c.map(i=>C[i][0]),c.map(i=>C[i][1]));if(!z)continue;
  if(C.every(([a,b])=>dot(a,z.N)<=b*z.D)){n++;if(!best||z.N[3]*best.D>best.N[3]*z.D)best=z}
 }
 assert(best,"missing LP");return {strict:best.N[3]>0,vertices:n,best}
}
// Weak sign with nonzero J: normalize max |coordinate|=1; test each cube
// face via exact 2-D vertex enumeration. Zero vector alone is not accepted.
function weakLP(v){
 let tests=0,witness=null;
 for(let i=0;i<3;i++)for(let s of [-1,1]){
  let js=range(3).filter(j=>j!==i),C=[[[1,0],1],[[-1,0],1],[[0,1],1],[[0,-1],1]];
  for(let x of v)C.push([js.map(j=>-x[j]),x[i]*s]);
  for(let c of combos(C.length,2)){
   let z=solve(c.map(k=>C[k][0]),c.map(k=>C[k][1]));if(!z)continue;
   tests++;if(C.every(([a,b])=>dot(a,z.N)<=b*z.D)){let J=range(3).map(k=>k===i?s*z.D:z.N[js.indexOf(k)]);witness={J,D:z.D};return {weak:true,tests,witness}}
  }
 }return {weak:false,tests,witness}
}
function ageFromSubsets(v,ages,e){
 let best=null,all=[],checks=0;
 for(let k=1;k<=Math.min(4,v.length);k++)for(let c of combos(v.length,k)){
  let z=simplex(v,c);if(!z)continue;checks++;
  if(conflict(z,e)){let t=Math.min(...c.map(i=>ages[i]));if(best===null||t>best.t)best={t,z};
   if(full)all.push({t,z})}
 }
 return {best,checks,...(full?{all}:{})}
}
function scanAges(v,ages,e){
 let levels=[...new Set(ages)].sort((a,b)=>a-b),best=null,rows=[];
 for(let t of levels){
  let ids=range(v.length).filter(i=>ages[i]>=t),z=nearest(v,ids),bad=conflict(z,e);
  if(bad)best=t;if(full)rows.push({t,ids,z,bad});
 }
 return {best,checks:levels.length,...(full?{rows}:{})}
}
function fixture(id,v,L,U,e){return {id,v,L,U,e}}
function calc(f){
 let {v,L,U,e}=f,n=v.length,z=nearest(v),zero=z.norm===0,LP=strictLP(v),W=weakLP(v);
 assert(LP.strict===!zero,"LP strict");
 if(LP.strict)assert(W.weak,"strict weak");
 // In the weak-infeasible case no unit direction avoids a negative dot;
 // this is stronger than excluding simultaneous positive dots.
 if(W.witness)assert(v.every(x=>dot(x,W.witness.J)>=0),"weak witness");
 let robust=!conflict(z,e);
 let A=ageFromSubsets(v,L,e),B=ageFromSubsets(v,U,e),a=scanAges(v,L,e),b=scanAges(v,U,e);
 assert((A.best?.t??null)===a.best&&(B.best?.t??null)===b.best,"age bound");
 if(A.best)assert(B.best&&B.best.t>=A.best.t,"age monotone");
 let ages=[...new Set(L.concat(U))].sort((a,b)=>a-b),check=0,rows=[];
 // independently enumerate every endpoint age assignment and exact scan for
 // every maturity threshold. Since mature set is monotone, endpoints suffice
 // to cover both possible and robust cases.
 let distinct=range(n).filter(i=>L[i]!==U[i]);
 for(let t of ages){
  let can=false,must=true;
  let masks=[];
  for(let m=0;m<(1<<distinct.length);m++){
   let aa=L.slice();for(let j=0;j<distinct.length;j++)if(m>>j&1)aa[distinct[j]]=U[distinct[j]];
   let ids=range(n).filter(i=>aa[i]>=t),q=nearest(v,ids),ok=q===null||!conflict(q,e);
   can ||=ok;must&&=ok;check++;if(full)masks.push([m,ok])
  }
  assert(can===(A.best===null||t>A.best.t)&&must===(B.best===null||t>B.best.t),"age uncertainty");
  if(full)rows.push({t,can,must,masks});
 }
 return {id:f.id,n,strict:LP.strict,weak:W.weak,robust,z,A:A.best,B:B.best,subsets:A.checks+B.checks,ageScans:a.checks+b.checks,ageEndpointChecks:check,lpVertices:LP.vertices,weakChecks:W.tests,...(full?{fixture:f,LP,W,thresholdsLow:A,thresholdsHigh:B,scans:[a,b],rows}:{})}
}
let fixtures=[
 fixture(0,[[1,0,0],[-1,0,0]],[7,7],[7,7],[0,1]),
 fixture(1,[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],[8,7,6,5],[9,8,7,6],[0,1]),
 fixture(2,[[1,1,0],[-1,1,0]],[5,5],[6,6],[1,1]),
 fixture(3,[[3,0,0],[3,1,0]],[5,3],[7,4],[2,1]),
 fixture(4,[[1,0,0],[-1,1,0]],[10,10],[10,10],[1,2])
];
for(let id=5;id<170;id++){
 let n=2+r(6),v=range(n).map(()=>{let x;do{x=range(3).map(()=>r(7)-3)}while(x.every(a=>!a));return x}),L=range(n).map(()=>r(10)),U=L.map(x=>x+(r(3)===0?1+r(3):0)),e=[[0,1],[1,4],[1,2],[1,1],[3,2]][r(5)];
 fixtures.push(fixture(id,v,L,U,e))
}
let out=fixtures.map(calc);
assert(!out[0].strict&&out[0].weak,"antipodal");
assert(!out[1].strict&&!out[1].weak&&out[1].A.z.idx.length===4,"tetrahedron");
assert(out[2].strict&&!out[2].robust,"uncertainty");
let M={systems:out.length,components:sum(out.map(x=>x.n)),strictImpossible:out.filter(x=>!x.strict).length,weakImpossible:out.filter(x=>!x.weak).length,strictButNotRobust:out.filter(x=>x.strict&&!x.robust).length,lpVertices:sum(out.map(x=>x.lpVertices)),weakChecks:sum(out.map(x=>x.weakChecks)),subsetChecks:sum(out.map(x=>x.subsets)),ageScans:sum(out.map(x=>x.ageScans)),ageEndpointChecks:sum(out.map(x=>x.ageEndpointChecks)),ageUncertaintyGap:out.filter(x=>(x.A?.t??-1)!==(x.B?.t??-1)).length,fourComponentCertificates:out.filter(x=>x.A?.z.idx.length===4||x.B?.z.idx.length===4).length};
console.log(JSON.stringify({M,witnesses:out.slice(0,5).map(x=>({id:x.id,strict:x.strict,weak:x.weak,robust:x.robust,z:x.z,A:x.A,B:x.B,fixture:fixtures[x.id]})),...(full?{out}:{})}));
