"use strict";
const d=5, pmod=1009, ix=Array.from({length:d},(_,i)=>i);
const mons=[]; for(let i=0;i<d;i++)for(let j=i;j<d;j++)for(let k=j;k<d;k++)mons.push([i,j,k]);
const key=a=>a.slice().sort((a,b)=>a-b).join("");
const index=new Map(mons.map((a,i)=>[key(a),i]));
const z=()=>Array(35).fill(0n), I=ix.map(i=>ix.map(j=>BigInt(i===j)));
let checks=0; const assert=(b,m)=>{checks++; if(!b)throw Error(m);};
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0n)));
const mv=(A,v)=>A.map(r=>r.reduce((s,a,k)=>s+a*v[k],0n));
const det=A=>{let M=A.map(r=>r.slice()), s=1n, old=1n,n=M.length;for(let k=0;k<n-1;k++){let r=k;while(r<n&&!M[r][k])r++;if(r===n)return 0n;if(r!==k){[M[r],M[k]]=[M[k],M[r]];s=-s;} let h=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=h*M[i][j]-M[i][k]*M[k][j];if(num%old)throw Error("nonexact Bareiss");M[i][j]=num/old;}M[i][k]=0n;}old=h;}return s*M[n-1][n-1];};
const adj=A=>A.map((r,i)=>r.map((_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(row=>row.filter((_,k)=>k!==i))):det(A.filter((_,k)=>k!==j).map(row=>row.filter((_,k)=>k!==i)))));
function matrix(vs){let A=mons.map(()=>Array(vs.length*d).fill(0n));vs.forEach((v,s)=>ix.forEach(j=>ix.forEach(a=>ix.forEach(b=>{A[index.get(key([j,a,b]))][s*d+j]+=v[a]*v[b];}))));return A;}
const mod=n=>Number((n%1009n+1009n)%1009n);
function inv(a){let b=1,e=pmod-2;while(e){if(e&1)b=b*a%pmod;a=a*a%pmod;e>>=1;}return b;}
function rank(A){let B=A.map(r=>r.map(mod)), rows=A.map((_,i)=>i), cols=[],r=0; for(let c=0;c<B[0].length&&r<B.length;c++){let s=r;while(s<B.length&&!B[s][c])s++;if(s===B.length)continue;[B[s],B[r]]=[B[r],B[s]];[rows[s],rows[r]]=[rows[r],rows[s]];let h=inv(B[r][c]);for(let j=c;j<B[0].length;j++)B[r][j]=B[r][j]*h%pmod;for(let i=r+1;i<B.length;i++){let k=B[i][c];for(let j=c;j<B[0].length;j++)B[i][j]=(B[i][j]-k*B[r][j]+pmod*pmod)%pmod;}cols.push(c);r++;}return {r,rows:rows.slice(0,r),cols};}
function minor(A,R){return det(R.rows.map(i=>R.cols.map(j=>A[i][j])));}
function fmap(p){return p.map((v,i)=>{let a=[v];p.forEach((w,j)=>{if(i!==j){let b=Array(a.length+1).fill(0n);a.forEach((x,k)=>{b[k]-=x;b[k+1]+=w*x;});a=b;}});return a;});}
const terms=[[1n,0,2,4],[2n,1,2,3],[-1n,0,3,3],[-1n,1,1,4],[-1n,2,2,2]];
function dual(A){const c=z();terms.forEach(([h,i,j,k])=>ix.forEach(a=>ix.forEach(b=>ix.forEach(e=>{c[index.get(key([a,b,e]))]+=h*A[i][a]*A[j][b]*A[k][e];}))));return c;}
function evalPoly(c,v){return mons.reduce((s,m,i)=>s+c[i]*m.reduce((a,j)=>a*v[j],1n),0n);}
function gradient(c,v){let g=Array(d).fill(0n);mons.forEach((m,i)=>m.forEach((j,a)=>{g[j]+=c[i]*m.filter((_,b)=>a!==b).reduce((s,k)=>s*v[k],1n);}));return g;}
const factorial=mons.map(m=>{let n=1n;for(let j of ix){let k=m.filter(i=>i===j).length;if(k===2)n*=2n;if(k===3)n*=6n;}return n;});
const pairing=(c,A,j)=>c.reduce((s,x,i)=>s+x*factorial[i]*A[i][j],0n);
let state=569;const rand=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;};
const randvec=()=>ix.map(()=>BigInt(rand(19)-9));
const rows=[],stats={generic:0,rank34:0,rank33orlessMod:0,rank35Eight:0,degenerate:0,gradientChecks:0,pairingChecks:0};
let cert=null;
for(let run=0;run<81;run++){
 let p=run===0?[1n,2n,3n,4n,5n]:[];while(p.length<d){let n=BigInt(1+rand(40));if(!p.includes(n))p.push(n);}
 let T=I;if(run>0){do{T=ix.map(randvec);}while(!det(T));}
 let vs=I.concat([ix.map(()=>1n),p]).map(v=>mv(T,v));
 let F=mul(T,fmap(p)), A=adj(F), D=det(F);assert(D!==0n,"F invertible");
 assert(mul(A,F).every((r,i)=>r.every((x,j)=>x===(i===j?D:0n))),"adjugate");
 let c=dual(A);assert(c.some(x=>x!==0n),"nonzero cubic");
 assert(evalPoly(c,mv(F,[1n,0n,1n,0n,2n]))===D**3n,"nonzero value");
 let M=matrix(vs), R=rank(M);assert(R.r<=34,"seven rank obstruction");
 let exact=minor(M,R);assert(exact!==0n && mod(exact)!==0,"rank certificate");
 stats.generic++;if(R.r===34)stats.rank34++;else stats.rank33orlessMod++;
 for(let i=0;i<7;i++){let g=gradient(c,vs[i]);assert(g.every(x=>x===0n),"singular");
 for(let j=0;j<d;j++){assert(pairing(c,M,i*d+j)===2n*g[j],"differential pairing");stats.pairingChecks++;stats.gradientChecks++;}}
 for(let t=0;t<5;t++){let v=randvec(),G=gradient(c,v),N=matrix([v]);ix.forEach(j=>{assert(pairing(c,N,j)===2n*G[j],"independent arbitrary pairing");stats.pairingChecks++;});}
 let v=run===0?[1n,-1n,2n,-2n,3n]:randvec(), tries=0, N,S;
 do{N=matrix(vs.concat([v]));S=rank(N);if(S.r===35)break;v=randvec();}while(++tries<100);
 let det8=S.r===35?minor(N,S):0n;
 if(S.r===35){assert(det8!==0n&&mod(det8)!==0,"eight exact certificate");assert(gradient(c,v).some(x=>x!==0n),"new square escapes obstruction");stats.rank35Eight++;}
 const row={kind:"normalized-transformed",run,p,T,vs,F,D,dual:c,rank7Mod:R.r,minor7:exact,minor7Rows:R.rows,minor7Cols:R.cols,eighth:v,rank8Mod:S.r,minor8:det8,minor8Cols:S.cols,attempts:tries+1};
 rows.push(row);if(run===0){assert(R.r===34&&S.r===35,"explicit certificate");cert=row;}
}
for(let run=0;run<120;run++){let vs=Array.from({length:7},randvec);if(run%3===0)vs[6]=vs[0];if(run%3===1)vs.forEach(v=>v[4]=0n);if(run%3===2)vs[6]=vs[5].map(x=>2n*x);let R=rank(matrix(vs));assert(R.r<=34,"degenerate seven");stats.degenerate++;rows.push({kind:"degenerate",run,vs,rankMod:R.r});}
const result={run:569,domain:"real homogeneous cubics in 5 variables; fixed squared linear Branch outputs with separate coordinate carriers",minimum:{unrestricted:7,squaredLinear:8,monomialOnly:9},stats,checks,certificate:cert,rawGroups:rows.length};
const stringify=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v);
if(process.argv.includes("--full"))console.log(stringify({result,rows}));else console.log(stringify(result));
