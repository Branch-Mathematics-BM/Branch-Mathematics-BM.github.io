"use strict";
const full=process.argv.includes("--full"), rows=[], T={monomialMasks:0,completeMonomialMasks:0,allQuadraticMasks:0,explicitLibraries:0,modularCandidates:0,modularCertifiedLibraries:0,coefficientTargets:0,coefficientChecks:0,pointChecks:0,assertions:0};
function ck(c,m){T.assertions++;if(!c)throw Error(m)}
const choose3=n=>n*(n-1)*(n-2)/6, dim3=n=>n*(n+1)*(n+2)/6, lower=n=>Math.ceil(dim3(n)/n);
const pairs=(n,repeat=false)=>Array.from({length:n},(_,i)=>Array.from({length:n-i-(repeat?0:1)},(_,j)=>[i,i+j+(repeat?0:1)])).flat();
const cubics=n=>pairs(n,true).flatMap(([i,j])=>Array.from({length:n-j},(_,k)=>[i,j,j+k]));
const triples=n=>pairs(n).flatMap(([i,j])=>Array.from({length:n-j-1},(_,k)=>[i,j,j+k+1]));
const key=v=>v.join(","), pop=x=>{let c=0;while(x){c+=x&1;x>>>=1}return c};
function sqMat(n,Q){let E=pairs(n),S=triples(n),idx=new Map(E.map((e,i)=>[key(e),i]));return S.map(t=>Q.flatMap(q=>Array.from({length:n},(_,j)=>t.includes(j)?q[idx.get(key(t.filter(x=>x!==j)))]:0)))}
function expand(n,Q){let E=pairs(n),P=pairs(n,true),idx=new Map(P.map((e,i)=>[key(e),i])),out=[];
 for(let j=0;j<n;j++)out.push(P.map(([a,b])=>a===j&&b===j?1:0));
 for(let q of Q){let coeff=P.map(()=>0);for(let i=0;i<E.length;i++)coeff[idx.get(key(E[i]))]=q[i];out.push(coeff)}return out
}
function matrix(n,B){let C=cubics(n),E=pairs(n,true),idx=new Map(C.map((t,i)=>[key(t),i])),A=C.map(()=>Array(B.length*n).fill(0));
 for(let i=0;i<B.length;i++)for(let j=0;j<n;j++)for(let k=0;k<E.length;k++){let t=[...E[k],j].sort((a,b)=>a-b);A[idx.get(key(t))][i*n+j]+=B[i][k]}return A}
function determinant(A){if(!A.length)return 1n;let M=A.map(r=>r.map(BigInt)),prev=1n,sign=1n,N=M.length;
 for(let k=0;k<N-1;k++){let i=M.findIndex((r,j)=>j>=k&&r[k]!==0n);if(i<0)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sign=-sign}let p=M[k][k];for(let i=k+1;i<N;i++){for(let j=k+1;j<N;j++){let s=M[i][j]*p-M[i][k]*M[k][j];if(s%prev)throw Error("nonexact Bareiss");M[i][j]=s/prev}M[i][k]=0n}prev=p}return sign*M[N-1][N-1]}
function adjugate(A){let N=A.length;return A.map((_,i)=>A.map((_,j)=>{let B=A.filter((r,k)=>k!==j).map(r=>r.filter((x,k)=>k!==i));return BigInt((i+j)%2?-1:1)*determinant(B)}))}
function modular(A){let p=1009;if(!A.length)return {rank:0,pivots:[],det:1};let M=A.map(r=>r.map(x=>(x%p+p)%p)),r=0,columns=[],delta=1;function pow(x,n){let z=1;for(;n;n>>=1){if(n&1)z=z*x%p;x=x*x%p}return z}
 for(let c=0;c<M[0].length&&r<M.length;c++){let j=M.findIndex((v,i)=>i>=r&&v[c]!==0);if(j<0)continue;if(j!==r){[M[r],M[j]]=[M[j],M[r]];delta=(p-delta)%p}let u=M[r][c];delta=delta*u%p;let v=pow(u,p-2);for(let t=c;t<M[r].length;t++)M[r][t]=M[r][t]*v%p;for(let i=r+1;i<M.length;i++){let f=M[i][c];for(let j=c;j<M[i].length;j++)M[i][j]=(M[i][j]-f*M[r][j]+p*p)%p}columns.push(c);r++}
 return {rank:r,pivots:columns,det:r===M.length?delta:null}}
for(let n=1;n<=6;n++){
 let E=pairs(n),S=triples(n),idx=new Map(E.map((e,i)=>[key(e),i])),sm=S.map(t=>pairs(3).reduce((m,[i,j])=>m|(1<<idx.get(key([t[i],t[j]]))),0)),wanted=n+E.length-Math.floor(n*n/4),best=Infinity,maskRows=[];
 for(let M=0;M<1<<E.length;M++){
   let failures=sm.filter(m=>(M&m)===0).length,e=pop(M);T.monomialMasks++;if(!failures){T.completeMonomialMasks++;best=Math.min(best,n+e);ck(n+e>=wanted,"Mantel bound")}
   let compDegrees=Array(n).fill(0);for(let j=0;j<E.length;j++)if(!(M>>j&1)){for(let i of E[j])compDegrees[i]++}
   if(failures===0){let edges=E.length-e;ck(compDegrees.reduce((s,x)=>s+x*x,0)<=n*edges,"degree inequality")}
   maskRows.push([M,e,failures]);
 }
 ck(best===wanted,"exact monomial minimum");rows.push({kind:"monomialMasks",n,minimum:best,edges:E,maskRows});
 if(n<=4){let P=pairs(n,true),C=cubics(n),D=P.map(e=>C.map(t=>{let u=t.slice();for(let j of e){let k=u.indexOf(j);if(k<0)return false;u.splice(k,1)}return true})),other=[];
  for(let M=0;M<1<<P.length;M++){let hit=C.filter((_,j)=>D.some((r,k)=>(M>>k&1)&&r[j])).length,allSquares=P.every(([a,b],i)=>a!==b||(M>>i&1)),allTriples=S.every(t=>P.some(([a,b],i)=>a!==b&&(M>>i&1)&&t.includes(a)&&t.includes(b))),ok=hit===C.length;ck(ok===(allSquares&&allTriples),"full monomial equivalence");T.allQuadraticMasks++;other.push([M,hit,ok])}
  rows.push({kind:"allQuadraticMasks",n,rows:other})
 }
}
let seed=568;
const rand=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%k};
function exactTargets(n,Q){let B=expand(n,Q),A=matrix(n,B),C=cubics(n),S=triples(n),F=sqMat(n,Q),D=determinant(F),Adj=adjugate(F);ck(D!==0n,"squarefree full rank");
 for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++){let v=F[i].reduce((s,x,k)=>s+BigInt(x)*Adj[k][j],0n);ck(v===(i===j?D:0n),"adjugate")}
 let Cidx=new Map(C.map((t,i)=>[key(t),i])),Sidx=S.map(t=>Cidx.get(key(t))),targets=[];
 for(let t=0;t<C.length+72;t++){
   let y=C.map((_,i)=>t<C.length?Number(i===t):rand(13)-6),rhs=Sidx.map(i=>BigInt(y[i])),z=Adj.map(r=>r.reduce((s,x,i)=>s+x*rhs[i],0n)),coeff=Array(n*n).fill(0n).concat(z);
   for(let i=0;i<C.length;i++){let rem=D*BigInt(y[i])-A[i].reduce((s,x,k)=>s+BigInt(x)*coeff[k],0n),u=C[i];if(u[0]===u[1]||u[1]===u[2]){let j=u[0]===u[1]?u[0]:u[1],k=u[0]===u[1]?u[2]:u[0];coeff[j*n+k]+=rem}else ck(rem===0n,"squarefree reconstruction")}
   for(let i=0;i<C.length;i++){ck(A[i].reduce((s,x,k)=>s+BigInt(x)*coeff[k],0n)===D*BigInt(y[i]),"coefficient receiver");T.coefficientChecks++}
   let points=[];
   for(let k=0;k<5;k++){let x=Array.from({length:n},()=>BigInt(rand(7)-3)),quad=B.map(q=>pairs(n,true).reduce((s,[a,b],i)=>s+BigInt(q[i])*x[a]*x[b],0n)),value=quad.reduce((s,q,i)=>s+q*x.reduce((t,v,j)=>t+v*coeff[i*n+j],0n),0n),expected=D*C.reduce((s,[a,b,c],i)=>s+BigInt(y[i])*x[a]*x[b]*x[c],0n);ck(value===expected,"direct value");T.pointChecks++;points.push(x.map(String))}
   T.coefficientTargets++;targets.push({y,numerators:coeff.map(String),D:String(D),points})
 }
 T.explicitLibraries++;ck(B.length===lower(n),"optimal carrier count");rows.push({kind:"exactLibrary",n,Q,B,det:String(D),F,Adj:Adj.map(r=>r.map(String)),targets})
}
exactTargets(4,[pairs(4).map(()=>1)]);
exactTargets(5,[pairs(5).map(([i,j])=>Number(j-i===1||j-i===4)),pairs(5).map(([i,j])=>Number(j-i!==1&&j-i!==4))]);
for(let n=3;n<=10;n++){
 let E=pairs(n),S=triples(n),m=lower(n)-n,attempts=[],win=null;
 for(let t=0;t<128;t++){let Q=Array.from({length:m},()=>E.map(()=>rand(7)-3)),F=sqMat(n,Q),mod=modular(F);T.modularCandidates++;attempts.push({Q,rank:mod.rank});if(mod.rank===S.length){let f=F.map(r=>mod.pivots.map(i=>r[i])),det=determinant(f);ck(det!==0n,"integer minor");ck(Number((det%1009n+1009n)%1009n)===mod.det,"modular minor oracle");let B=expand(n,Q),A=matrix(n,B),rank=modular(A).rank;ck(rank===dim3(n),"full multiplication rank");ck(B.length===lower(n),"dimension bound attained");T.modularCertifiedLibraries++;win={Q,pivots:mod.pivots,minorDet:String(det),minorMod:mod.det,fullRank:rank};break}}
 ck(win!==null,"finite construction not found");rows.push({kind:"modularLibrary",n,m:lower(n),attempts,win})
}
console.log(JSON.stringify({run:568,totals:T,rawRows:rows.length,...(full?{rows}:{})}));
