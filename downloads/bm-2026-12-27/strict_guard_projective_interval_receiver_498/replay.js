'use strict';
const full=process.argv.includes('--full');
let seed=4982026;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const zero=n=>Array(n).fill(0n), unit=(n,i)=>zero(n).map((_,j)=>i===j?1n:0n);
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
const sum=a=>a.reduce((s,x)=>s+x,0n), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const scale=(a,k)=>a.map(x=>x*k), add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>add(a,scale(b,-1n));
const prim=a=>{const d=a.reduce(gcd,0n);return d?a.map(x=>x/d):a};
const key=a=>a.join(','), str=a=>a.map(String), one=n=>Array(n).fill(1n);
const rowmul=(a,M)=>M[0].map((_,j)=>sum(a.map((x,i)=>x*M[i][j])));
const colmul=(M,b)=>M.map(r=>dot(r,b));
const matmul=(A,B)=>A.map(r=>rowmul(r,B));
const ident=n=>Array.from({length:n},(_,i)=>unit(n,i));
const all=G=>(1n<<BigInt(G.length))-1n;
const union=R=>R.reduce((s,r)=>s|r.t,0n);
const tags=(v,G)=>G.reduce((s,g,i)=>dot(v,g)>0n?s|(1n<<BigInt(i)):s,0n);
const counts={systems:0,stages:0,oracleSubsets:0,membership:0,range:0,attainment:0,undefined:0,closedFalse:0,zeroTagEssential:0,marginalFalse:0,guardEmpty:0,updates:0,generatorsMax:0,oracleRays:0,duplicateMerges:0};
const records=[];
function assert(ok,msg){if(!ok)throw Error(msg)}
function det(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];return sum(A[0].map((v,j)=>(j%2?-1n:1n)*v*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)))))}
function choose(a,k,fn,i=0,p=[]){if(k===0){fn(p);return}for(let j=i;j<=a.length-k;j++)choose(a,k-1,fn,j+1,[...p,a[j]])}
function oracle(n,H,G){let V=new Map();const A=[...ident(n),...H];choose(A,n-1,R=>{counts.oracleSubsets++;
 let v=Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(R.map(r=>r.filter((_,k)=>k!==j))));
 if(v.every(x=>x===0n))return;if(v.every(x=>x<=0n))v=scale(v,-1n);
 if(v.some(x=>x<0n)||H.some(h=>dot(v,h)<0n))return;
 v=prim(v);V.set(key(v),{v,t:tags(v,G)});
 });counts.oracleRays+=V.size;return [...V.values()]}
function compress(R){const A=new Map();for(let {v,t} of R){v=prim(v);const k=key(v);if(A.has(k)){counts.duplicateMerges++;A.get(k).t|=t}else A.set(k,{v,t})}counts.generatorsMax=Math.max(counts.generatorsMax,A.size);return [...A.values()]}
function clip(R,h){let P=[],N=[],Z=[];for(const r of R){const d=dot(r.v,h);(d>0n?P:d<0n?N:Z).push([r,d])}
 let out=[...P,...Z].map(x=>x[0]);for(const [p,a] of P)for(const [q,b] of N)out.push({v:add(scale(p.v,-b),scale(q.v,a)),t:p.t|q.t});return compress(out)}
function guard(R,g,k){return R.map(r=>({v:r.v,t:r.t|(dot(r.v,g)>0n?1n<<BigInt(k):0n)}))}
function feasible(R,mask,positive){return union(R)===mask&&(!positive||R.some(r=>sum(r.v)>0n))}
function range(R,f,g,mask){const Z=R.filter(r=>dot(r.v,g)===0n),P=R.filter(r=>dot(r.v,g)>0n);const und=feasible(Z,mask,true);
 if(!P.length||union(R)!==mask)return {und,defined:false};
 // f=0 where g=0 is part of this contract; each positive ray ratio is finite.
 const cmp=(a,b)=>dot(a.v,f)*dot(b.v,g)-dot(b.v,f)*dot(a.v,g);
 let l=P[0],u=P[0];for(const r of P){if(cmp(r,l)<0n)l=r;if(cmp(r,u)>0n)u=r}
 const q=r=>{const a=dot(r.v,f),b=dot(r.v,g),d=gcd(a,b);return [a/d,b/d]};
 return {und,defined:true,lo:q(l),hi:q(u),loHit:(union(Z)|union(P.filter(r=>cmp(r,l)===0n)))===mask,hiHit:(union(Z)|union(P.filter(r=>cmp(r,u)===0n)))===mask}}
function eqrows(y){const s=sum(y);return y.map((z,i)=>sub(scale(unit(y.length,i),s),scale(one(y.length),z)))}
function point(R,y,mask){let T=R;for(const h of eqrows(y)){T=clip(T,h);T=clip(T,scale(h,-1n))}return feasible(T,mask,true)}
function boundsRows(f,g,L,U,D){return [sub(scale(f,D),scale(g,L)),sub(scale(g,U),scale(f,D))]}
const json=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?v.toString():v);
const same=(a,b)=>json(a)===json(b);
function evaluate(id,n,H,G,M,R,stage){
 const O=oracle(n,H,G),mask=all(G),m=M[0].length, A=O.map(r=>({v:rowmul(r.v,M),t:r.t}));
 const ok=feasible(A,mask,true);assert(feasible(R,mask,true)===ok,'feasible '+id);
 if(!ok&&A.some(r=>sum(r.v)>0n))counts.guardEmpty++;
 const pts=new Map(),padd=v=>{if(sum(v)>0n){v=prim(v);pts.set(key(v),v)}};
 for(const r of A)padd(r.v);for(const r of R)padd(r.v);
 const B=[...pts.values()];for(let j=0;j<Math.min(8,B.length);j++)for(let k=j+1;k<Math.min(8,B.length);k++)padd(add(B[j],B[k]));
 if(B.length)padd(B.reduce(add));for(let j=0;j<4;j++)padd(Array.from({length:m},()=>BigInt(rnd(4))));for(let i=0;i<m;i++)padd(unit(m,i));
 const cases=[];for(const y of pts.values()){
  const W=eqrows(y).map(h=>colmul(M,h));const C=oracle(n,[...H,...W,...W.map(h=>scale(h,-1n))],G).map(r=>({v:rowmul(r.v,M),t:r.t}));
  const truth=feasible(C,mask,true),pred=point(R,y,mask);assert(pred===truth,'membership '+id+' '+key(y));counts.membership++;
  const close=C.some(r=>sum(r.v)>0n);if(close&&!truth&&ok)counts.closedFalse++;
  const withoutZero=feasible(C.filter(r=>sum(r.v)>0n),mask,true);if(truth&&!withoutZero)counts.zeroTagEssential++;
  cases.push({y,truth,closed:close,zeroTagEssential:truth&&!withoutZero});
 }
 const queries=[];for(let j=0;j<4;j++){
  const g=j===0?one(m):Array.from({length:m},()=>BigInt(rnd(3))), f= g.map(x=>BigInt(rnd(Number(x)+1)));
  const a=range(R,f,g,mask),b=range(A,f,g,mask);assert(same(a,b),'range '+id);counts.range++;
  const gp=colmul(M,g),fp=colmul(M,f), mass=colmul(M,one(m));
  const undefinedOracle=oracle(n,[...H,scale(gp,-1n)],G).map(r=>({v:rowmul(r.v,M),t:r.t}));
  assert(a.und===feasible(undefinedOracle,mask,true),'undefined '+id);counts.undefined++;
  const D=oracle(n,H,[...G,gp]);const defined=D.length>0&&union(D)===all([...G,gp]);assert(a.defined===defined,'defined '+id);
  if(a.defined){for(const side of ['lo','hi']){
    const [num,den]=a[side], h=sub(scale(fp,den),scale(gp,num));
    const W=oracle(n,[...H,h,scale(h,-1n)],[...G,gp]);
    const hit=union(W)===all([...G,gp]);assert(hit===a[side+'Hit'],'endpoint '+id);counts.attainment++;
    // Independent feasibility for strictly better ratio disproves any missed extreme.
    const better=scale(h,side==='lo'?-1n:1n);
    const WW=oracle(n,[...H,better],[...G,gp,better]);
    assert(union(WW)!==all([...G,gp,better]),'nonoptimal '+id);counts.attainment++;
  }}queries.push({f,g,result:a});
 }
 // Relaxing current joint set to coordinatewise intervals; check points already generated.
 if(ok){const marg=Array.from({length:m},(_,i)=>range(R,unit(m,i),one(m),mask));
 for(const c of cases){if(c.truth)continue;const s=sum(c.y);if(marg.every((q,i)=>q.lo[0]*s<=q.lo[1]*c.y[i]&&q.hi[0]*s>=q.hi[1]*c.y[i]))counts.marginalFalse++;}
 }
 counts.stages++;records.push({id,stage,n,H,G,M,sourceRays:O,receipt:R,feasible:ok,cases,queries});
}
function run(id,n,ops){let H=[],G=[],M=ident(n),R=ident(n).map(v=>({v,t:0n}));counts.systems++;
 for(let stage=0;stage<ops.length;stage++){const op=ops[stage];if(op.M){M=matmul(M,op.M);R=compress(R.map(r=>({v:rowmul(r.v,op.M),t:r.t})))}
 else if(op.undefined){const h=scale(op.g,-1n);H.push(colmul(M,h));R=clip(R,h)}
 else if(op.guard){R=guard(R,op.g,G.length);G.push(colmul(M,op.g))}
 else {R=guard(R,op.g,G.length);G.push(colmul(M,op.g));for(const h of boundsRows(op.f,op.g,op.L,op.U,op.D)){H.push(colmul(M,h));R=clip(R,h)}}
 counts.updates++;evaluate(id,n,H.slice(),G.slice(),M,R,stage);
 }}
// Explicit boundary witnesses: loss of dependence, strict endpoint, and zero-image guard.
run('equal-components',3,[{f:unit(3,0),g:[1n,1n,0n],L:1n,U:1n,D:2n},{M:ident(3)}]);
run('zero-image-guard',3,[{guard:true,g:unit(3,0)},{M:[[0n,0n],[1n,0n],[0n,1n]]},{f:unit(2,0),g:one(2),L:1n,U:2n,D:2n}]);
run('strict-face',3,[{guard:true,g:unit(3,0)},{M:ident(3)},{undefined:true,g:unit(3,0)}]);
run('zero-evidence',3,[{undefined:true,g:[1n,0n,1n]},{M:[[1n,0n],[0n,0n],[0n,1n]]}]);
run('nonextreme-guard',3,[{guard:true,g:unit(3,2)},{M:[[2n,0n],[0n,2n],[1n,1n]]}]);
for(let i=0;i<144;i++){
 const n=3+(i%3===0?1:0),ops=[];let m=n;
 for(let j=0;j<4;j++){
  if(j===1||j===3){const k=2+(rnd(3)===0?1:0);const M=Array.from({length:m},()=>Array.from({length:k},()=>BigInt(rnd(4)===0?0:rnd(3))));ops.push({M});m=k}
  else {const g=Array.from({length:m},()=>BigInt(rnd(3))),f=g.map(x=>BigInt(rnd(Number(x)+1)));
   if(i%11===0&&j===2)ops.push({undefined:true,g});
   else if(i%7===0&&j===0)ops.push({guard:true,g});
   else {let a=rnd(5),b=rnd(5);ops.push({f,g,L:BigInt(Math.min(a,b)),U:BigInt(Math.max(a,b)),D:4n})}
  }
 }run('synthetic-'+i,n,ops)
}
const raw=json(records);console.log(json({result:'pass',counts,fullRecords:records.length,fullBytes:raw.length}));if(full)console.log(raw);
