# Run 529 — Sharp robust linear target receiver under mixed corruptions and bounded errors

## Why and source
A receiver often needs one functional, not the entire state. Derive exactly how many and which surviving readings force that functional, and the best possible worst-case error when some readings are arbitrarily corrupt and others only bounded. This addresses BM's native Tree/Root/Seed obligations, Passport admission, and GURF response completion fibres without inducing a rule from replay. Source pin: frozen BM V1 §§2–6, 9, 22, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636; earlier finite and linear receiver results. Classical baselines: linear error-correcting distance, linear-programming duality and minimax estimation. MIT 6.253 [Convex Analysis and Optimization, lecture notes](https://ocw.mit.edu/courses/6-253-convex-analysis-and-optimization-spring-2012/6c63c6219c60378bc27d5b4a9167f1bc_MIT6_253S12_lec_comp.pdf), LP duality theorem. This is a mathematical specialization; no performance, actual sensor fault, security certification, or physical inference claim.

## 1. Native contract and pair compatibility
State x∈R^n unrestricted; measurements y=Ax+e∈R^m, rows a_iᵀ; target t=cᵀx. At most k coordinates are bad (arbitrary real errors), every other coordinate has |e_i|≤b_i, with finite nonnegative known b_i. Assume 0≤k≤m. Neither a probability law nor a known common corruption set is supplied. The feasible state set at observed y is
X(y)=⋃_{G⊆[m], |G|=m−k} {x: |a_iᵀx−y_i|≤b_i for all i∈G}.
A good set of at least m−k can be truncated to this size. A datum with X(y)=∅ is inconsistent with the contract; return rejection, not a state estimate.

Let δ=x′−x and s=max(0,m−2k). Two states share at least one lawful observation iff
there exists S⊆[m], |S|=s, such that |a_iᵀδ|≤2b_i for i∈S.
Necessity: each state requires a good set of size m−k; intersection at least m−2k; the triangle inequality on each common coordinate yields the bound. Sufficiency: take this S; split its complement into two sets of sizes at most k (possible since m−s≤2k). On S choose the midpoint of the two ideal readings; outside S choose the first ideal reading on one partition and the second ideal reading on the other. Each state has at most k bad coordinates. Thus the factor of 2 in both the number of unknown bad coordinates and the interval width is compelled by indistinguishability, not extra conservatism. For asymmetric intervals e_i∈[l_i,u_i] on good rows, subtract midpoint (l_i+u_i)/2 and use b_i=(u_i−l_i)/2; same theorem.

## 2. Exact and finite recovery vs full-state recovery
When b_i=0 for all i, the scalar target is exactly recoverable iff c lies in row(A_S) for every subset of size s. If true, A_Sδ=0 implies cᵀδ=0 for every potentially shared observation. If false, some δ in ker A_S with cᵀδ≠0 is a counterexample. Equivalently, for c≠0 define target distance d_c=min_{δ:cᵀδ≠0} |supp(Aδ)|. Then exact recovery iff d_c>2k. Proof: A_Sδ=0 iff at least s zero entries, i.e. support at most 2k (trivial s=0). If c=0, target is identically known; use d_c=∞ by convention. The largest integer tolerable count is floor((d_c−1)/2) when d_c≥1, no k≥0 works if d_c=0. Exact full state needs rank(A_S)=n for every S; a particular target may be recoverable with all subsets rank deficient. A scalar with c=0 has zero error regardless of k and data consistency, but inconsistency still needs reporting.

For general finite b_i≥0, finite uniform error radius iff the same row condition holds. Failing it, scale a separating null vector arbitrarily to produce shared observations with arbitrarily separated target values. Passing it, the bound in the next section is finite. No requirement of positive noise is needed for this finiteness criterion. Individual observations may have finite conditional width in an unbounded global-radius contract; do not conflate those.

## 3. Sharp global absolute-error radius
For each subset S of size s, define
r_S = sup { cᵀz : |A_S z|≤b_S }
    = min { Σ_(i∈S) b_i |w_i| : A_Sᵀ w=c }.
By convention infeasible dual has value +∞. The primal contains z=0. If c not in row A_S, a null direction makes it unbounded. Otherwise c can be represented by the rows, giving finite upper bound directly by triangle inequality. Introduce dual variables λ_i^+,λ_i^-≥0 for A_S z≤b and −A_S z≤b. LP dual is min Σ b_i(λ_i^++λ_i^-) subject to A_Sᵀ(λ^+−λ^-)=c. Since b_i≥0, for a given difference w use its positive/negative parts; opposite signs need not both be positive. Standard LP strong duality proves equality including zero bounds and attainment when finite. A basic feasible solution of the split-variable LP has at most rank(A_S) positive variables, so some optimal certificate uses at most rank(A_S) rows. No assertion every optimizer is sparse.

The global minimax error over arbitrary deterministic scalar estimators d(y) is
R* = inf_d sup_{x,y lawful} |d(y)−cᵀx| = max_{S:|S|=s} r_S.
Proof: for each lawful y, its feasible target set T(y)={cᵀx:x∈X(y)} is a finite union of polyhedral intervals, rays, or points, possibly disconnected. If finite, let L(y)=min T(y), U(y)=max T(y). Midpoint d=(L+U)/2 attains conditional worst-case error (U−L)/2; no estimator can do better because both endpoints are feasible. If unbounded, conditional error infinite. For any feasible pair at same y, δ/2 obeys centered strip bounds on a shared S; therefore |cᵀδ|/2≤r_S≤R*. Conversely pick a maximizing S and primal optimizer z (or a sequence of increasingly large targets if unbounded). States x=z and x′=−z obey the pair criterion; construct a shared y explicitly as in §1. Their difference in target is 2r_S, so any scalar estimate has error at least r_S. In the finite case exact sharpness is attained. If uniform b_i=ε>0, R*=ε max_S min_{A_Sᵀw=c}||w||₁; ε=0 with a missing row span remains +∞, never 0×∞. In a weighted case, row errors and sensitivity jointly determine the bound.

The exact zero-error criterion with mixed b is stronger than finiteness: r_S=0 iff c can be represented by the rows i∈S with b_i=0 (nonnegative objective, optimum attained). Equivalently, exact target recovery requires c in the span of the zero-bound rows after any deletion of at most 2k rows, or every δ changing target affects more than 2k zero-bound coordinates. Arbitrarily high precision but nonzero b is not exact.

## 4. Algorithm and receipt semantics
Enumerate good subsets G of size m−k. Solve feasibility and the two LPs min/max cᵀx for each. Union of feasible target intervals yields complete target receipt; global extremes define midpoint and conditional radius. Retain the union rather than just extremes when a downstream receiver requires actual admissibility or holes in the target set. For a predeployment/uniform guarantee, enumerate smaller overlap subsets S of size s, compute dual certificate costs and take maximum. Reject a failed row-span test with separating kernel direction rather than a misleading finite error. This exact procedure is combinatorial in m; no claim of faster complexity than standard LP or robust decoding. Can prune duplicate subsets or exploit structure, but no approximation presented as exact. A sparse dual certificate is a witness for an identified S, not an instruction to ignore arbitrary corruptions.

Example 1: A rows (1,0),(1,0),(1,0),(0,0),(0,0), k=1, uniform b=1, c=(1,0). Every three-row overlap includes a row (1,0), giving R*=1 even though x₂ cannot be recovered. For b=0 exact x₁. Compare A=(1,0),(1,0),(0,1),(0,1),(0,0): two target-sensitive rows can both disappear in the overlap, so target error is unbounded despite five rows. More rows alone do not force a result.

Example 2: A=(1,0),(0,1),(1,1),(2,0),(0,2), k=1 and b=1. For c=(1,0) worst S rows (0,1),(1,1),(0,2). Certificate w=(0,1,−1/2) gives bound 3/2; z=(3/2,−1/2) satisfies all three strips, achieves bound. The other overlaps can be bounded by the direct x₁ row or doubled x₁ row, or by the displayed reconstruction, so worst is exactly 3/2. With zero errors, all three-row overlaps span R² and both state coordinates exact.

Example 3: three repeated x readings, b=1, k=1, y=(0,2,4). At least two of [-1,1],[1,3],[3,5] must contain x, so only x=1 or3 feasible. Global scalar error R*=1. Midpoint 2 is optimal unconstrained estimate, yet not a lawful target. If downstream demands an admitted physical state, insist on the nonconvex receipt and change the optimization (choosing 1 or3 has conditional error2). This is an exact distinction between a numerical estimate and Passport admission.

## 5. Independent replay and limitations
2D exact rational program (BigInt fractions). Test 334 matrix fixtures (includes a repeated named benchmark), 3 bound regimes (zero, uniform unit, heterogeneous including exact rows), 4 targets and allowed k≤2. Primal solver independently finds feasible vertices from shifted strip intersections in rank 2, interval endpoints in rank 1, rank-0 feasibility and separating directions. Dual solver enumerates independent supports of size≤2 and solves coefficient equations; no primal vertex information used for dual selection. For each contract, construct a shared datum attaining radius or a scaled kernel witness and recompute full good-subset decoder independently. Sweep finite coordinate-grid pairs, compare overlap formula with literal enumeration of both good sets, and test additional arbitrary observations including impossible data. Check distance and zero-bound span criterion, and the disconnected lawful-target example. All finite exact checks passed. Counts: {"matrices":334,"contracts":11940,"subsetPrimalDual":27204,"finiteSubset":16938,"infiniteSubset":10266,"exactSubset":11550,"feasibleVertexVisits":58600,"finiteContracts":5811,"unboundedContracts":6129,"exactContracts":4372,"targetOnlyContracts":405,"midpointWitnesses":11940,"decoderChecks":11940,"decoderSubsetAdmits":33549,"ordinaryDataChecks":1086,"impossibleData":453,"pairCompatibilityChecks":10395,"goodSetPairChecks":134325,"distanceChecks":3980,"zeroErrorSpanChecks":11940,"disconnectedDecoderWitnesses":1}. The `exactContracts` counter includes the zero target; `targetOnlyContracts` omits zero target and counts finite scalar bounds when full-state uniform recovery is impossible. Feasible vertex visits include duplicates from degeneracy. Full raw ledger has 12171 rows and 4233643 ASCII bytes including newline, identical across two complete replays. Reproduce node replay.js and node replay.js --full. This establishes exact conditions in the declared linear unrestricted model, not actual faults, speed, finite-bit analog quantization, or robustness to unknown A, changing b, or dynamics. Bounded state constraints, correlated errors, fixed corruption identities, probability or nonlinear receivers produce different fibres and must be declared. No physical data used.

## Runnable program
```js
"use strict";
const full=process.argv.includes("--full");
const ck=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const z=R(0),one=R(1),add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,txt=a=>a==null?null:a[1]===1n?String(a[0]):a.join("/"),vtxt=v=>v&&v.map(txt);
const det=(a,b)=>a[0]*b[1]-a[1]*b[0],nonzero=a=>a[0]!==0||a[1]!==0,dot=(a,x)=>add(mul(R(a[0]),x[0]),mul(R(a[1]),x[1]));
const allSub=(m,s)=>{let ar=[];for(let i=0;i<1<<m;i++){let a=[];for(let j=0;j<m;j++)if(i>>j&1)a.push(j);if(a.length===s)ar.push(a)}return ar};
function solve(a,b,u,v){let d=R(det(a,b));return [div(sub(mul(u,R(b[1])),mul(v,R(a[1]))),d),div(sub(mul(v,R(a[0])),mul(u,R(b[0]))),d)]}
function range(A,b,c,S,y){
 // independent primal shifted-strip intersect; null endpoints denote unbounded.
 let i0=S.find(i=>nonzero(A[i]));if(i0===undefined){if(S.some(i=>cmp(abs(y[i]),b[i])>0))return {ok:false};return nonzero(c)?{ok:true,lo:null,hi:null}:{ok:true,lo:z,hi:z,hiX:[z,z]}}
 let a=A[i0],rank2=S.some(i=>det(a,A[i]));
 if(!rank2){
  let j=a[0]!==0?0:1,lo=null,hi=null;
  for(let i of S){if(!nonzero(A[i])){if(cmp(abs(y[i]),b[i])>0)return {ok:false};continue}
   let lam=R(A[i][j],a[j]),l=div(sub(y[i],b[i]),lam),h=div(add(y[i],b[i]),lam);if(cmp(l,h)>0)[l,h]=[h,l];lo=lo===null?l:max(lo,l);hi=hi===null?h:min(hi,h)}
  if(cmp(lo,hi)>0)return {ok:false};if(det(a,c))return {ok:true,lo:null,hi:null};
  let fac=R(c[j],a[j]),L=mul(fac,lo),H=mul(fac,hi),t=hi;if(cmp(L,H)>0){[L,H]=[H,L];t=lo}
  let x=[z,z];x[j]=div(t,R(a[j]));return {ok:true,lo:L,hi:H,hiX:x}
 }
 let lo=null,hi=null,hiX=null,vertices=0;
 for(let a0=0;a0<S.length;a0++)for(let b0=a0+1;b0<S.length;b0++){
  let i=S[a0],j=S[b0];if(!det(A[i],A[j]))continue;
  for(let si of [-1,1])for(let sj of [-1,1]){
   let x=solve(A[i],A[j],add(y[i],mul(R(si),b[i])),add(y[j],mul(R(sj),b[j])));
   if(S.some(t=>cmp(abs(sub(dot(A[t],x),y[t])),b[t])>0))continue;
   let v=dot(c,x);vertices++;lo=lo===null?v:min(lo,v);if(hi===null||cmp(v,hi)>0){hi=v;hiX=x}
  }
 }
 return hi===null?{ok:false}:{ok:true,lo,hi,hiX,vertices}
}
function dual(A,b,c,S){
 if(!nonzero(c))return {cost:z,support:[],w:[]};
 let best=null;
 function cand(ii,w){let sum=[z,z];for(let j=0;j<2;j++)for(let n=0;n<ii.length;n++)sum[j]=add(sum[j],mul(R(A[ii[n]][j]),w[n]));ck(eq(sum[0],R(c[0]))&&eq(sum[1],R(c[1])),"dual constraint");let cost=w.reduce((s,v,j)=>add(s,mul(abs(v),b[ii[j]])),z);if(!best||cmp(cost,best.cost)<0)best={cost,support:ii,w}}
 for(let i of S)if(nonzero(A[i])&&!det(A[i],c)){let j=A[i][0]?0:1;cand([i],[R(c[j],A[i][j])])}
 for(let a=0;a<S.length;a++)for(let d=a+1;d<S.length;d++){let i=S[a],j=S[d];if(!det(A[i],A[j]))continue;let w=solve([A[i][0],A[j][0]],[A[i][1],A[j][1]],R(c[0]),R(c[1]));cand([i,j],w)}
 return best
}
function unionRange(A,b,c,k,y){
 let lo=null,hi=null,unbounded=false,admit=0;
 for(let S of allSub(A.length,A.length-k)){let r=range(A,b,c,S,y);if(!r.ok)continue;admit++;if(r.hi===null){unbounded=true;continue}lo=lo===null?r.lo:min(lo,r.lo);hi=hi===null?r.hi:max(hi,r.hi)}
 return {ok:admit>0,lo:unbounded?null:lo,hi:unbounded?null:hi,admit}
}
function nullVector(A,c,S){let a=S.map(i=>A[i]).find(nonzero);let d=a?[R(-a[1]),R(a[0])]:c.map(x=>R(x));ck(!eq(dot(c,d),z)&&S.every(i=>eq(dot(A[i],d),z)),"null witness");return d}
function witness(A,b,c,k,S,x){let plus=x,minus=x.map(neg),set=new Set(S),outside=A.map((_,i)=>i).filter(i=>!set.has(i)),p=new Set(outside.slice(0,k)),y=A.map((a,i)=>set.has(i)?z:p.has(i)?dot(a,plus):dot(a,minus));
 const bad=t=>A.filter((a,i)=>cmp(abs(sub(y[i],dot(a,t))),b[i])>0).length;ck(bad(plus)<=k&&bad(minus)<=k,"witness shared datum");return {y,bad:[bad(plus),bad(minus)]}
}
const stats={matrices:0,contracts:0,subsetPrimalDual:0,finiteSubset:0,infiniteSubset:0,exactSubset:0,feasibleVertexVisits:0,finiteContracts:0,unboundedContracts:0,exactContracts:0,targetOnlyContracts:0,midpointWitnesses:0,decoderChecks:0,decoderSubsetAdmits:0,ordinaryDataChecks:0,impossibleData:0,pairCompatibilityChecks:0,goodSetPairChecks:0,distanceChecks:0,zeroErrorSpanChecks:0,disconnectedDecoderWitnesses:0};
const raw={contracts:[],pairChecks:[],examples:[]};
const types=[[0,0],[1,0],[0,1],[1,1],[1,-1],[2,1],[2,0]],targets=[[0,0],[1,0],[0,1],[1,1]],matrices=[];
function gen(start,m,a){if(!m){matrices.push(a);return}for(let i=start;i<types.length;i++)gen(i,m-1,[...a,types[i]])}
for(let m=1;m<=4;m++)gen(0,m,[]);
const extra=[[[1,0],[1,0],[1,0],[0,0],[0,0]],[[1,0],[0,1],[1,1],[1,-1],[2,1]],[[1,0],[1,0],[0,1],[0,1],[0,0]],[[1,0],[1,0],[2,0]],[[1,0],[0,1],[1,1],[2,0],[0,2]]];matrices.push(...extra);
const grid=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)grid.push([R(x),R(y)]);
for(let A of matrices){
 let m=A.length,Z=A.map(()=>z),subsetCache=Array.from({length:m+1},(_,i)=>allSub(m,i));stats.matrices++;
 for(let mode=0;mode<3;mode++){
  let b=A.map((_,i)=>R(mode===0?0:mode===1?1:[0,1,2][i%3]));
  for(let c of targets){
   let zeroDistance=nonzero(c)?m+1:Infinity;
   if(nonzero(c))for(let s=0;s<=m;s++)for(let S of subsetCache[s])if(!dual(A,Z,c,S))zeroDistance=Math.min(zeroDistance,m-s);
   for(let k=0;k<=Math.min(2,m);k++){
    let s=Math.max(0,m-2*k),worst=null,arg=null,x=null,certificate=null,subRows=[];
    for(let S of subsetCache[s]){
     let primal=range(A,b,c,S,Z),d=dual(A,b,c,S);ck(primal.ok,"centered feasible");stats.subsetPrimalDual++;stats.feasibleVertexVisits+=primal.vertices||0;
     ck((primal.hi===null)===(d===null),"bounded iff dual feasible");
     if(!d){stats.infiniteSubset++;if(arg===null||worst!==null){worst=null;arg=S;x=null;certificate=null}}
     else {stats.finiteSubset++;ck(eq(primal.hi,d.cost)&&eq(primal.lo,neg(d.cost)),"primal/dual exact radius");if(eq(d.cost,z))stats.exactSubset++;if(arg===null||worst!==null&&cmp(d.cost,worst)>0){worst=d.cost;arg=S;x=primal.hiX;certificate=d}}
     if(full)subRows.push({S,radius:d?txt(d.cost):"inf",support:d?.support,w:d?vtxt(d.w):undefined});
    }
    ck(arg!==null,"subset");stats.contracts++;
    let fullState=subsetCache[s].every(S=>S.some(i=>S.some(j=>det(A[i],A[j]))));
    if(worst===null){stats.unboundedContracts++;let v=nullVector(A,c,arg);x=v.map(a=>mul(a,R(7)));}else {stats.finiteContracts++;if(eq(worst,z))stats.exactContracts++;if(!fullState&&nonzero(c))stats.targetOnlyContracts++}
    let zeroAble=subsetCache[s].every(S=>dual(A,Z,c,S.filter(i=>!b[i][0]))!==null);ck(zeroAble===(worst!==null&&eq(worst,z)),"zero-error span criterion");stats.zeroErrorSpanChecks++;
    if(mode===0){ck((worst!==null)===(zeroDistance>2*k||!nonzero(c)),"support distance criterion");stats.distanceChecks++}
    let w=witness(A,b,c,k,arg,x),dec=unionRange(A,b,c,k,w.y);stats.midpointWitnesses++;stats.decoderChecks++;stats.decoderSubsetAdmits+=dec.admit;ck(dec.ok,"witness admitted");let v=abs(dot(c,x));
    if(worst!==null){ck(dec.hi!==null&&eq(dec.hi,worst)&&eq(dec.lo,neg(worst))&&eq(v,worst),"attained minimax diameter")}
    else if(dec.hi!==null)ck(cmp(dec.hi,v)>=0&&cmp(dec.lo,neg(v))<=0,"unbounded global witness");
    // Independent arbitrary-data decoder check, sometimes impossible.
    if((stats.contracts-1)%11===0){
     let y=A.map((a,i)=>add(dot(a,[R(1),R(-2)]),R((i*3+mode+k)%7-3))),o=unionRange(A,b,c,k,y);stats.ordinaryDataChecks++;if(!o.ok)stats.impossibleData++;else if(worst!==null)ck(o.hi!==null&&cmp(sub(o.hi,o.lo),mul(R(2),worst))<=0,"ordinary datum width");
    }
    if(full)raw.contracts.push({A,b:vtxt(b),c,k,s,radius:worst===null?"inf":txt(worst),distance:nonzero(c)?zeroDistance:"inf",fullState,arg,certificate:certificate?{support:certificate.support,w:vtxt(certificate.w)}:null,x:vtxt(x),y:vtxt(w.y),bad:w.bad,decoder:{lo:txt(dec.lo),hi:txt(dec.hi),admit:dec.admit},subsets:subRows});
    const named=extra.findIndex(E=>JSON.stringify(E)===JSON.stringify(A));
    if(named>=0&&mode===1&&k===1&&nonzero(c))raw.examples.push({named,A,c,k,radius:worst===null?"inf":txt(worst),fullState,arg,certificate:certificate?{support:certificate.support,w:vtxt(certificate.w)}:null});
   }
  }
  // Independent literal overlap of all possible good-set pairs, on a small finite grid.
  if((stats.matrices-1)%13===0)for(let k=0;k<=Math.min(2,m);k++){
   let G=subsetCache[m-k],count=0,pass=0;
   for(let a=0;a<grid.length;a++)for(let d=a;d<grid.length;d++){
    let x=grid[a],x2=grid[d],compatible=A.map((r,i)=>cmp(abs(sub(dot(r,x),dot(r,x2))),mul(R(2),b[i]))<=0),formula=compatible.filter(Boolean).length>=Math.max(0,m-2*k),literal=false;
    for(let S of G)for(let T of G){stats.goodSetPairChecks++;if(S.every(i=>!T.includes(i)||compatible[i]))literal=true}
    ck(formula===literal,"literal shared observation");stats.pairCompatibilityChecks++;count++;if(formula)pass++;
   }
   if(full)raw.pairChecks.push({A,b:vtxt(b),k,count,pass});
  }
 }
}
// A minimax estimate may be outside the admissible target set even at finite worst-case radius.
const exA=[[1,0],[1,0],[1,0]],exB=[one,one,one],exY=[R(0),R(2),R(4)],exC=[1,0],ex=unionRange(exA,exB,exC,1,exY);
ck(ex.ok&&eq(ex.lo,R(1))&&eq(ex.hi,R(3))&&ex.admit===2,"disconnected receiver");
const mid=div(add(ex.lo,ex.hi),R(2)),midGood=exY.filter((yi,i)=>cmp(abs(sub(yi,mid)),exB[i])<=0).length;
ck(eq(mid,R(2))&&midGood===1,"midpoint not feasible");stats.disconnectedDecoderWitnesses++;
raw.examples.push({name:"disconnected feasible targets",A:exA,b:vtxt(exB),c:exC,k:1,y:vtxt(exY),targets:["1","3"],midpoint:txt(mid),midGood});
const out={run:529,scope:"Scalar target robust linear receiver; arbitrary k corrupt coordinates and nonuniform bounded remaining errors",stats,examples:raw.examples,full};if(full)delete raw.examples;
console.log(JSON.stringify(full?{...out,raw}:out));
```

## Original compact result
```json
{"run":529,"scope":"Scalar target robust linear receiver; arbitrary k corrupt coordinates and nonuniform bounded remaining errors","stats":{"matrices":334,"contracts":11940,"subsetPrimalDual":27204,"finiteSubset":16938,"infiniteSubset":10266,"exactSubset":11550,"feasibleVertexVisits":58600,"finiteContracts":5811,"unboundedContracts":6129,"exactContracts":4372,"targetOnlyContracts":405,"midpointWitnesses":11940,"decoderChecks":11940,"decoderSubsetAdmits":33549,"ordinaryDataChecks":1086,"impossibleData":453,"pairCompatibilityChecks":10395,"goodSetPairChecks":134325,"distanceChecks":3980,"zeroErrorSpanChecks":11940,"disconnectedDecoderWitnesses":1},"examples":[{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[1,0],"k":1,"radius":"1","fullState":false,"arg":[0],"certificate":{"support":[0],"w":["1"]}},{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[0,1],"k":1,"radius":"inf","fullState":false,"arg":[0],"certificate":null},{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[1,1],"k":1,"radius":"inf","fullState":false,"arg":[0],"certificate":null},{"named":0,"A":[[1,0],[1,0],[1,0],[0,0],[0,0]],"c":[1,0],"k":1,"radius":"1","fullState":false,"arg":[0,1,2],"certificate":{"support":[0],"w":["1"]}},{"named":0,"A":[[1,0],[1,0],[1,0],[0,0],[0,0]],"c":[0,1],"k":1,"radius":"inf","fullState":false,"arg":[0,1,2],"certificate":null},{"named":0,"A":[[1,0],[1,0],[1,0],[0,0],[0,0]],"c":[1,1],"k":1,"radius":"inf","fullState":false,"arg":[0,1,2],"certificate":null},{"named":1,"A":[[1,0],[0,1],[1,1],[1,-1],[2,1]],"c":[1,0],"k":1,"radius":"1","fullState":true,"arg":[0,1,2],"certificate":{"support":[0],"w":["1"]}},{"named":1,"A":[[1,0],[0,1],[1,1],[1,-1],[2,1]],"c":[0,1],"k":1,"radius":"2","fullState":true,"arg":[0,2,4],"certificate":{"support":[0,2],"w":["-1","1"]}},{"named":1,"A":[[1,0],[0,1],[1,1],[1,-1],[2,1]],"c":[1,1],"k":1,"radius":"2","fullState":true,"arg":[0,1,3],"certificate":{"support":[0,1],"w":["1","1"]}},{"named":2,"A":[[1,0],[1,0],[0,1],[0,1],[0,0]],"c":[1,0],"k":1,"radius":"inf","fullState":false,"arg":[2,3,4],"certificate":null},{"named":2,"A":[[1,0],[1,0],[0,1],[0,1],[0,0]],"c":[0,1],"k":1,"radius":"inf","fullState":false,"arg":[0,1,4],"certificate":null},{"named":2,"A":[[1,0],[1,0],[0,1],[0,1],[0,0]],"c":[1,1],"k":1,"radius":"inf","fullState":false,"arg":[0,1,4],"certificate":null},{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[1,0],"k":1,"radius":"1","fullState":false,"arg":[0],"certificate":{"support":[0],"w":["1"]}},{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[0,1],"k":1,"radius":"inf","fullState":false,"arg":[0],"certificate":null},{"named":3,"A":[[1,0],[1,0],[2,0]],"c":[1,1],"k":1,"radius":"inf","fullState":false,"arg":[0],"certificate":null},{"named":4,"A":[[1,0],[0,1],[1,1],[2,0],[0,2]],"c":[1,0],"k":1,"radius":"3/2","fullState":true,"arg":[1,2,4],"certificate":{"support":[2,4],"w":["1","-1/2"]}},{"named":4,"A":[[1,0],[0,1],[1,1],[2,0],[0,2]],"c":[0,1],"k":1,"radius":"3/2","fullState":true,"arg":[0,2,3],"certificate":{"support":[2,3],"w":["1","-1/2"]}},{"named":4,"A":[[1,0],[0,1],[1,1],[2,0],[0,2]],"c":[1,1],"k":1,"radius":"3/2","fullState":true,"arg":[0,1,3],"certificate":{"support":[1,3],"w":["1","1/2"]}},{"name":"disconnected feasible targets","A":[[1,0],[1,0],[1,0]],"b":["1","1","1"],"c":[1,0],"k":1,"y":["0","2","4"],"targets":["1","3"],"midpoint":"2","midGood":1}],"full":false}
```
