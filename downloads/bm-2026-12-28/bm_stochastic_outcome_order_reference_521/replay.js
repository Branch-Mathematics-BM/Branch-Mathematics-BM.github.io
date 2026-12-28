// Run 521 — exact classical finite stochastic instruments, integer weights.
// Every action in a fixture uses the same D; divide k-step matrix product by D^k.
// node replay.js [--full] (no dependencies).
const full=process.argv.includes('--full'),records=[],C={models:0,ranks:0,basisContexts:0,literalContexts:0,contrastChecks:0,partialGates:0,marginalFalse:0,bothSingleFalse:0,unobservedFalse:0,immediateBothSingleFalse:0,strongFutureOnly:0,zeroGuards:0,tableGroups:0,tablePairs:0,frechetChecks:0,walshContracts:0,walshOrthogonality:0,marginalRankChecks:0,parityWitnesses:0,transportDimensionChecks:0};
function assert(c,m){if(!c)throw Error(m)}
let seed=5212026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%n}
const z=n=>Array(n).fill(0),e=(n,i)=>z(n).map((_,j)=>+(i===j)),ones=n=>z(n).map(()=>1),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mv=(A,x)=>A.map(r=>dot(r,x)),rm=(x,A)=>A[0].map((_,j)=>A.reduce((s,r,i)=>s+x[i]*r[j],0));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),ma=(A,B)=>A.map((r,i)=>add(r,B[i])),ms=(A,B)=>A.map((r,i)=>sub(r,B[i]));
const nonzero=a=>a.some(x=>x!==0),eq=(a,b)=>a.every((x,i)=>x===b[i]);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a};
function reduce(x){let g=x.reduce(gcd,0);return g?x.map(v=>v/g):x}
function insert(B,x,w){
 let y=reduce(x);for(const a of B){let v=y[a.p];if(v)y=reduce(y.map((t,i)=>t*a.y[a.p]-v*a.y[i]));assert(y.every(Number.isSafeInteger),'rank overflow')}
 let p=y.findIndex(v=>v);if(p<0)return false;B.push({x:x.slice(),w:w.slice(),p,y});return true
}
function closure(mats,init,left){
 const B=[];init.forEach((x,i)=>insert(B,x,[i]));
 for(let k=0;k<B.length;k++)for(let i=0;i<mats.length;i++)insert(B,left?rm(B[k].x,mats[i]):mv(mats[i],B[k].x),[...B[k].w,i]);
 return B;
}
function literal(mats,init,left,depth){
 let all=init.map((x,i)=>({x,w:[i]})),level=all.slice();
 for(let k=0;k<depth;k++){
  let next=[];for(const v of level)for(let i=0;i<mats.length;i++)next.push({x:left?rm(v.x,mats[i]):mv(mats[i],v.x),w:[...v.w,i]});
  all.push(...next);level=next;
 }return all;
}
function comm(A,B,x){return sub(mv(B,mv(A,x)),mv(A,mv(B,x)))}
function masks(A,B,u,v){
 return A.flatMap(a=>B.map(b=>dot(v,comm(a,b,u))));
}
function ctr(d){return [d[0]+d[1]+d[2]+d[3],d[0]+d[1]-d[2]-d[3],d[0]-d[1]+d[2]-d[3],d[0]-d[1]-d[2]+d[3]]}
function observe(d){const f=ctr(d);return [f[0]===0,f[0]===0&&f[1]===0,f[0]===0&&f[2]===0,f.every(x=>x===0)]}
const and=(a,b)=>a.map((x,i)=>x&&b[i]);
function direct(A,B,u,v){
 // Independent literal sum over initial, intermediate and terminal state.
 let ab=[],ba=[],n=u.length;
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  let P=0,Q=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
   P+=u[i]*A[a][j][i]*B[b][k][j]*v[k];Q+=u[i]*B[b][j][i]*A[a][k][j]*v[k];
  }ab.push(P);ba.push(Q);
 }
 return {ab,ba,d:sub(ab,ba)};
}
function check(A,B,extra,P,D,tag){
 const n=P.length,cols=ones(n),H=ma(A[0],A[1]),J=ma(B[0],B[1]),all=[...A,...B,...extra],totals=[H,J];
 for(const M of [A,B])for(let i=0;i<n;i++)assert(M.reduce((s,m)=>s+dot(cols,m.map(r=>r[i])),0)===D,'column probability');
 assert(all.every(m=>m.every(r=>r.every(x=>Number.isInteger(x)&&x>=0))),'nonnegative');
 const U=closure(all,[P],false),V=closure(all,[cols],true),L=literal(all,[P],false,n-1),R=literal(all,[cols],true,n-1);
 const UL=[],VR=[];for(const u of L)insert(UL,u.x,u.w);for(const v of R)insert(VR,v.x,v.w);
 assert(UL.length===U.length&&VR.length===V.length,'closure ranks');C.ranks+=2;
 const TA=ma(A[0],A[1]),TB=ma(B[0],B[1]),HA=ms(A[0],A[1]),HB=ms(B[0],B[1]);
 let gate=[true,true,true,true],brute=[true,true,true,true],witness=[null,null,null,null];
 for(const u of U)for(const v of V){
  const d=masks(A,B,u.x,v.x),f=ctr(d),
  g=[dot(v.x,comm(TA,TB,u.x)),dot(v.x,comm(HA,TB,u.x)),dot(v.x,comm(TA,HB,u.x)),dot(v.x,comm(HA,HB,u.x))];
  assert(eq(f,g),'contrast commutators');C.contrastChecks+=4;
  const good=observe(d);gate=and(gate,good);C.basisContexts++;
  good.forEach((yes,i)=>{if(!yes&&!witness[i])witness[i]={prefix:u.w.slice(1),suffix:v.w.slice(1).reverse(),d,contrasts:f}});
 }
 for(const u of L)for(const v of R){
  const a=direct(A,B,u.x,v.x);assert(eq(a.d,masks(A,B,u.x,v.x)),'literal path');
  const g=observe(a.d);brute=and(brute,g);C.literalContexts++;
  const d=a.d,f=ctr(d);
  if(f[0]===0&&f[1]===0&&f[2]===0){
   assert(d[0]===d[3]&&d[1]===d[2]&&d[0]===-d[1],'hidden interaction');
   assert(d.reduce((s,x)=>s+Math.abs(x),0)===4*Math.abs(d[0]),'TV identity');
  }
  for(let i=0;i<4;i++)if(a.ab[i]===0||a.ba[i]===0){C.zeroGuards++;assert(a.ab[i]>=0&&a.ba[i]>=0,'zero mass')}
 }
 assert(eq(gate,brute),'basis literal equivalence');
 for(let i=0;i<4;i++)if(witness[i]){
  const w=witness[i];let u=P;for(const k of w.prefix)u=mv(all[k],u);
  let v=cols;for(const k of w.suffix.slice().reverse())v=rm(v,all[k]);
  assert(eq(direct(A,B,u,v).d,w.d)&&!observe(w.d)[i],'literal witness');
 }
 // Fully outcome-hidden contexts, and immediate only (distinguish context obligations).
 const U0=closure(totals,[P],false),V0=closure(totals,[cols],true);
 // With terminal mass only, all-hidden actions are stochastic so this always passes.
 const unobs=U0.every(u=>V0.every(v=>dot(v.x,comm(H,J,u.x))===0));
 const now=direct(A,B,P,cols),nowGate=observe(now.d);
 if(gate[0]&&!gate[3])C.marginalFalse++;
 if(gate[1]&&gate[2]&&!gate[3])C.bothSingleFalse++;
 if(unobs&&!gate[0])C.unobservedFalse++;
 if(nowGate[1]&&nowGate[2]&&!nowGate[3])C.immediateBothSingleFalse++;
 if(nowGate[3]&&!gate[3])C.strongFutureOnly++;
 C.models++;C.partialGates+=4;
 const rec={type:'instrument',tag,D,P,A,B,extra,rankU:U.length,rankV:V.length,gate,unobservedOnly:unobs,immediate:nowGate,ab:now.ab,ba:now.ba,witness};
 if(full)records.push(rec);return rec;
}
function det(k){let M=[[[0,0],[0,0]],[[0,0],[0,0]]];for(let i=0;i<2;i++){let t=Math.floor(k/4**i)%4;M[t>>1][t%2][i]=1}return M}
const ex={};
function remember(r){
 if(r.immediate[1]&&r.immediate[2]&&!r.immediate[3]&&!ex.immediate)ex.immediate=r;
 if(r.gate[1]&&r.gate[2]&&!r.gate[3]&&!ex.strong)ex.strong=r;
 if(r.gate[0]&&!r.gate[3]&&!ex.hidden)ex.hidden=r;
}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(const p of [[1,0],[0,1],[1,1]])remember(check(det(a),det(b),[],p,1,'exhaustive deterministic'));
function randomInst(n,D){
 let M=[Array.from({length:n},()=>z(n)),Array.from({length:n},()=>z(n))];
 for(let i=0;i<n;i++)for(let k=0;k<D;k++)M[rand(2)][rand(n)][i]++;
 return M;
}
for(let k=0;k<900;k++){
 let n=2+k%2,D=2+k%3,P=Array.from({length:n},()=>rand(3));if(!nonzero(P))P[0]=1;
 remember(check(randomInst(n,D),randomInst(n,D),[],P,D,'seeded rational'));
}
// All 2-state denominator-two actions: 10 possible columns per instrument.
const cs=[];for(let i=0;i<=2;i++)for(let j=0;j<=2-i;j++)for(let k=0;k<=2-i-j;k++)cs.push([i,j,k,2-i-j-k]);
function inst(c,d){return [[[c[0],d[0]],[c[1],d[1]]],[[c[2],d[2]],[c[3],d[3]]]]}
for(let a=0;a<100;a++)for(let b=0;b<100;b++){
 let A=inst(cs[a%10],cs[Math.floor(a/10)]),B=inst(cs[b%10],cs[Math.floor(b/10)]);
 remember(check(A,B,[],[1,1],2,'all denominator-two'));
}
// Worked two-state example: A emits next fair bit; B emits old bit then resets uniformly.
const A=[[[1,1],[0,0]],[[0,0],[1,1]]],B=[[[1,0],[1,0]],[[0,1],[0,1]]];
const fair=check(A,B,[],[1,1],2,'worked fair vs correlated');
assert(eq(fair.ab,[4,0,0,4])&&eq(fair.ba,[2,2,2,2]),'fair worked');
// All binary marginals equal for every labelled context, yet joint outcomes reveal a future state.
// J all ones; K,L rank-one signed contrasts with zero row and column sums.
const J=Array.from({length:3},()=>ones(3)),outer=x=>x.map(v=>x.map(w=>v*w)),K=outer([1,-1,0]),L=outer([0,1,-1]);
const a=[ma(J,K),ms(J,K)],b=[ma(J,L),ms(J,L)],probe=[0,1,2].map(i=>Array.from({length:3},(_,j)=>e(3,i).map((v,k)=>j===i?6*v:0)));
const strong=check(a,b,probe,[1,0,0],6,'worked universally hidden marginals');
assert(strong.gate[1]&&strong.gate[2]&&!strong.gate[3]&&strong.immediate[3],'strong marginal worked');
ex.worked={fair,strong};
// Sharp 2x2 probability table bounds with fixed row/column sums; denominator N.
for(let N=1;N<=12;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
 const lo=Math.max(0,a+b-N),hi=Math.min(a,b),tables=[];
 for(let t=0;t<=N;t++){
  let d=[t,a-t,b-t,N-a-b+t],feasible=d.every(v=>v>=0);
  assert(feasible===(t>=lo&&t<=hi),'Frechet');
  C.frechetChecks++;if(feasible)tables.push(d);
 }
 let maxTV2=0;
 for(const d of tables)for(const f of tables){
  let x=sub(d,f),tv2=x.reduce((s,v)=>s+Math.abs(v),0);
  assert(tv2===4*Math.abs(d[0]-f[0]),'binary interaction TV');
  maxTV2=Math.max(maxTV2,tv2);C.tablePairs++;
 }
 assert(maxTV2===4*(hi-lo),'sharp TV');C.tableGroups++;
 if(full)records.push({type:'frechet',N,a,b,lo,hi,maxTVNumerator:maxTV2/2,tables});
}
// Marginal hierarchy: independent literal marginal rows compared with Walsh characters.
for(let k=1;k<=6;k++){
 const n=1<<k,pc=x=>{let t=0;while(x){t+=x&1;x>>=1}return t},W=Array.from({length:n},(_,S)=>Array.from({length:n},(_,x)=>pc(S&x)%2?-1:1));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){assert(dot(W[i],W[j])===(i===j?n:0),'orthogonal characters');C.walshOrthogonality++}
 for(let r=0;r<k;r++){
  let B=[],low=0,high=[];
  for(let S=0;S<n;S++){
    if(pc(S)<=r){
     low++;for(let a=0;a<n;a++)if((a&S)===a){let row=Array.from({length:n},(_,x)=>+( (x&S)===a));insert(B,row,[])}
    }else high.push(S);
  }
  assert(B.length===low&&high.length===n-low,'marginal null dimension');C.marginalRankChecks++;
  for(const i of high)for(const b of B)assert(dot(b.x,W[i])===0,'high contrast invisible');
  const plus=W[n-1].map(x=>1+x),minus=W[n-1].map(x=>1-x);
  assert(!plus.some((x,i)=>x&&minus[i])&&B.every(b=>dot(b.x,plus)===dot(b.x,minus)),'disjoint parity distributions');
  C.parityWitnesses++;C.walshContracts++;
  if(full)records.push({type:'walsh',k,r,dim:n-low,rank:low,high,parityPlus:plus,parityMinus:minus});
 }
}
// m by n tables with all row and column marginals fixed. Explicit rectangle basis.
for(let m=2;m<=6;m++)for(let n=2;n<=6;n++){
 let B=[],M=[];
 for(let i=0;i<m-1;i++)for(let j=0;j<n-1;j++){
  let v=z(m*n);v[i*n+j]=1;v[(m-1)*n+j]=-1;v[i*n+n-1]=-1;v[m*n-1]=1;
  for(let a=0;a<m;a++)assert(v.slice(a*n,(a+1)*n).reduce((s,x)=>s+x,0)===0,'row zero');
  for(let a=0;a<n;a++)assert(v.filter((_,b)=>b%n===a).reduce((s,x)=>s+x,0)===0,'col zero');
  insert(B,v,[]);M.push(v);
 }
 let R=[];for(let i=0;i<m;i++)insert(R,z(m*n).map((_,j)=>+(Math.floor(j/n)===i)),[]);
 for(let i=0;i<n;i++)insert(R,z(m*n).map((_,j)=>+(j%n===i)),[]);
 assert(B.length===(m-1)*(n-1)&&R.length===m+n-1&&B.length+R.length===m*n,'transport dimension');C.transportDimensionChecks++;
 if(full)records.push({type:'table_basis',m,n,dim:B.length,rank:R.length,basis:M});
}
console.log(JSON.stringify(full?{summary:{...C,examples:ex},records}:{...C,examples:ex}));
