// Run 632: exact finite-stage trace and strong-partition comparison. Node.js [--full].
let seed=6322026,checks=0,stageCount=0,pairs=0,edgesCount=0,factorChecks=0,nativeWords=0,rankChecks=0,strictStages=0,traceFactorFails=0,depStages=0,depWitnessChecks=0,independentEdgeChecks=0,independentLocal=0,independentLocalEqual=0,posteriorChecks=0,zeroEvidence=0,quotientChecks=0,gapChecks=0;
const D=4n;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
const sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),mv=(M,x)=>M.map(r=>dot(r,x)),rm=(r,M)=>M[0].map((_,j)=>sum(r.map((v,i)=>v*M[i][j]))),unit=(n,j)=>Array.from({length:n},(_,i)=>i===j?1n:0n),eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function canon(a){let g=a.reduce(gcd,0n);return g?a.map(x=>x/g):a}
// Exact column elimination also returns a nontrivial dependency when one exists.
function columnBasis(cols){let b=[],dep=null;for(let j=0;j<cols.length;j++){let v=cols[j].slice(),c=unit(cols.length,j);
for(let q of b)if(v[q.p]){let a=q.v[q.p],z=v[q.p];let all=canon(v.map((x,i)=>a*x-z*q.v[i]).concat(c.map((x,i)=>a*x-z*q.c[i])));v=all.slice(0,v.length);c=all.slice(v.length)}let p=v.findIndex(x=>x!==0n);if(p<0){if(!dep)dep=c;}else b.push({p,v,c})}return {rank:b.length,dep}}
function partition(vectors){let M=new Map(),ids=[];for(let x of vectors){let k=x.join(',');if(!M.has(k))M.set(k,M.size);ids.push(M.get(k))}return {ids,n:M.size,reps:Array.from({length:M.size},(_,j)=>ids.indexOf(j))}}
function aggregate(P,x){let a=Array(P.n).fill(0n);x.forEach((v,i)=>a[P.ids[i]]+=v);return a}
function classes(P,M){return Array.from({length:M[0].length},(_,j)=>aggregate(P,M.map(r=>r[j])))}
function words(A,s){let out=[[]];for(let a=0;a<A[s].length;a++)for(let y=0;y<A[s][a].length;y++)for(let w of words(A,A[s][a][y].t))out.push([[a,y],...w]);return out}
function native(A,n,s,i,w){let x=unit(n[s],i);for(let [a,y] of w){let e=A[s][a][y];x=mv(e.M,x);s=e.t}return sum(x)}
function make(i){let n=Array.from({length:7},()=>2+rnd(4)),A=Array.from({length:7},()=>[]);if(i%10===1)n[1]=3;for(let s=0;s<5;s++){let next=s===0?1:s<3?3:5;for(let a=0;a<2;a++){let t=i%10===1&&s===0?[1,2]:[next+(a%2),next+((a+1)%2)],M=t.map(z=>Array.from({length:n[z]},()=>Array(n[s]).fill(0n)));
for(let j=0;j<n[s];j++)for(let k=0;k<4;k++){let y=rnd(2),z=rnd(n[t[y]]);M[y][z][j]++}
if(i%4===0)for(let y=0;y<2;y++)for(let r of M[y])r[1]=r[0];
if(i%9===0&&s>0)for(let j=0;j<n[s];j++)for(let y=0;y<2;y++)for(let r of M[y])r[j]=r[0];
if(i%10===1&&s===0){M=M.map(A=>A.map(r=>r.map(()=>0n)));for(let j=0;j<n[s];j++){let b=BigInt(j%3);M[0][0][j]=b;M[0][1][j]=4n-2n*b;M[0][2][j]=b}}if(i%10===1&&s===1){M=M.map(A=>A.map(r=>r.map(()=>0n)));for(let j=0;j<3;j++){M[0][0][j]=4n-2n*BigInt(j);M[1][0][j]=2n*BigInt(j)}}A[s].push(t.map((z,y)=>({t:z,M:M[y]})))}}return {n,A}}
function smallGap(n0){let n=[n0,3,1],A=[[],[],[]];let M=[Array(n0).fill(0n),Array(n0).fill(0n),Array(n0).fill(0n)],d=2n*BigInt(n0-1);for(let i=0;i<n0;i++){let b=BigInt(i);M[0][i]=b;M[2][i]=b;M[1][i]=d-2n*b}
A[0].push([{t:1,M}]);A[1].push([{t:2,M:[[2n,1n,0n]]},{t:2,M:[[0n,1n,2n]]}]);return {n,A,d}}
let full=[];
for(let f=0;f<120;f++){let {n,A}=make(f),S=n.length,T=Array(S),B=Array(S),G=Array(S),W=Array(S),R=Array(S),H=Array(S),F=Array(S),dep=[];
for(let s=S-1;s>=0;s--){stageCount++;W[s]=words(A,s);nativeWords+=W[s].length;
for(let a of A[s])for(let j=0;j<n[s];j++)ok(sum(a.flatMap(e=>e.M.map(r=>r[j])))===D,'column normalization');
H[s]=Array.from({length:n[s]},(_,i)=>W[s].map(w=>native(A,n,s,i,w)));T[s]=partition(H[s]);
let sig=Array.from({length:n[s]},()=>[]),predict=Array.from({length:n[s]},()=>[1n]);
for(let a of A[s])for(let e of a){let bt=classes(B[e.t],e.M),tt=classes(T[e.t],e.M);for(let i=0;i<n[s];i++){sig[i].push(...bt[i]);predict[i].push(...W[e.t].map((_,k)=>dot(G[e.t].map(v=>v[k]),tt[i])))}}
B[s]=partition(sig);ok(eq(partition(predict).ids,T[s].ids),'backward trace vs direct');
G[s]=T[s].reps.map(i=>H[s][i]);let rb=columnBasis(G[s]);R[s]=rb.rank;rankChecks++;ok(R[s]<=T[s].n,'rank <= class count');if(rb.dep){depStages++;let c=rb.dep,p=c.map(x=>x>0n?x:0n),q=c.map(x=>x<0n?-x:0n);ok(sum(p)===sum(q)&&sum(p)>0n,'mass-zero dependence');for(let i=0;i<W[s].length;i++){ok(dot(G[s].map(v=>v[i]),p)===dot(G[s].map(v=>v[i]),q),'dependent mixtures equal');depWitnessChecks++}dep.push({s,c,p,q})}
if(B[s].n>T[s].n)strictStages++;
let factors=true,independent=true,localEqual=true;for(let a of A[s])for(let e of a){edgesCount++;let ct=classes(T[e.t],e.M),cb=classes(B[e.t],e.M);if(R[e.t]!==T[e.t].n)independent=false;if(B[e.t].n!==T[e.t].n)localEqual=false;
for(let i=0;i<n[s];i++)for(let j=i+1;j<n[s];j++){if(B[s].ids[i]===B[s].ids[j]){ok(eq(cb[i],cb[j]),'strong factor');factorChecks++}
if(T[s].ids[i]===T[s].ids[j]){let same=eq(ct[i],ct[j]);if(!same)factors=false;if(R[e.t]===T[e.t].n){ok(same,'independent successor');independentEdgeChecks++}
let mi=sum(ct[i]),mj=sum(ct[j]);ok(mi===mj,'common evidence');if(mi===0n)zeroEvidence++;else for(let k=0;k<W[e.t].length;k++){let u=dot(G[e.t].map(v=>v[k]),ct[i]),v=dot(G[e.t].map(v=>v[k]),ct[j]);ok(u*mj===v*mi,'posterior effect equality');posteriorChecks++}}
}}
F[s]=factors;if(!factors)traceFactorFails++;if(independent){independentLocal++;ok(factors,'all successor effects independent');if(localEqual){independentLocalEqual++;ok(eq(B[s].ids,T[s].ids),'inductive coincidence')}}
for(let i=0;i<n[s];i++)for(let j=i+1;j<n[s];j++){pairs++;ok(B[s].ids[i]!==B[s].ids[j]||T[s].ids[i]===T[s].ids[j],'refinement');}
}
if(f%10===1){ok(T[0].n===1&&B[0].n===Math.min(n[0],3)&&!F[0]&&R[1]===2,'embedded strict trace gap')}
// Independently execute the stronger class quotient; it must reproduce every native word.
for(let s=0;s<S;s++)for(let i=0;i<n[s];i++)for(let w of W[s]){let z=unit(B[s].n,B[s].ids[i]),t=s;for(let [a,y] of w){let e=A[t][a][y],mat=classes(B[e.t],e.M),cols=B[t].reps.map(j=>mat[j]);z=Array.from({length:B[e.t].n},(_,k)=>dot(cols.map(c=>c[k]),z));t=e.t}ok(sum(z)===native(A,n,s,i,w),'class quotient native');quotientChecks++}
full.push({f,n,A,T,B,F,R,wordCounts:W.map(w=>w.length),dep});
}
let gaps=[];
for(let n0=2;n0<=64;n0++){let {n,A,d}=smallGap(n0),w=words(A,0),H=Array.from({length:n0},(_,i)=>w.map(v=>native(A,n,0,i,v))),T=partition(H),W=words(A,1),child=partition(Array.from({length:3},(_,i)=>W.map(v=>native(A,n,1,i,v)))),B=partition(classes(child,A[0][0][0].M));ok(T.n===1&&child.n===3&&B.n===n0,'gap construction');ok(columnBasis(H).rank===1,'source trace law rank');ok(columnBasis(child.reps.map(i=>W.map(v=>native(A,n,1,i,v)))).rank===2,'child rank');for(let i=0;i<n0;i++){ok(sum(A[0][0][0].M.map(r=>r[i]))===d,'silent evidence');ok(H[i][H[i].length-1]===d,'final positive numerator');gapChecks++}gaps.push({n:n0,d,source:T.n,strong:B.n,sourceBits:0,strongBits:Math.ceil(Math.log2(B.n)),childTraceRank:2,M:A[0][0][0].M,H})}
const compact={run:632,seed:6322026,fixtures:full.length,checks,stageCount,pairs,edgesCount,factorChecks,nativeWords,rankChecks,strictStages,traceFactorFails,depStages,depWitnessChecks,independentEdgeChecks,independentLocal,independentLocalEqual,posteriorChecks,zeroEvidence,quotientChecks,gapFamilies:gaps.length,gapChecks,maxStrongClasses:64,largestGapBits:gaps[gaps.length-1].strongBits};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,gaps}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

