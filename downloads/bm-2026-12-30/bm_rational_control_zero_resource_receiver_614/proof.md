# Run 614 — Denominator-aware actual-control probes with free and paid affine Branches

Date 2026-12-30 UTC. Proved conditional finite-dimensional mathematical specialization, staged and unpublished.

## Why
Run 611 established exact cost-class-local probes for polynomially controlled affine state updates, even with zero-resource loops. A control may appear through a ratio instead (a known gain divided by a calibration factor). Clearing a denominator indiscriminately can overstate the number of probes. Derive which feature functions are actually required and exactly when the reduction works. Frozen BM V1 §§2–6,9 supply the typed Branch, Tree and Seed receiver interface. Standard rational interpolation, finite-dimensional invariant closure, affine realization and Hankel rank are used; no general novelty, deployment, performance or physics claim.

## 1. Contract
Known initial x₀∈Rⁿ, known capacity B∈N₀ᵐ, public spent b≤B. Finitely many classes a, each fixed cost c_a∈N₀ᵐ (zero allowed), independent actual controls u∈Ω_a⊆R^{p_a}, Ω nonempty. For each class a, fixed polynomial δ_a(u) nonzero throughout Ω_a (may change sign between components). Total affine state law
f_{a,u}(x)=(A_a^{num}(u)x+t_a^{num}(u))/δ_a(u),
with every numerator entry polynomial of total control degree≤e_a. No rational state dependence, hidden guard, history-dependent law, budget-dependent control domain or resource renewal. Observation H_i(x) polynomial degree≤d; all finite affordable words and arbitrary stopping admitted. The denominator and domain are stipulated, not inferred from samples.

Let φ(x) list monomials of degree≤d with first entry1, D=binom(n+d,d). Constant row cφ=1, H_i=h_iφ. Substitution defines K_a(u) with φ(f_{a,u}(x))=K_a(u)φ(x), cK_a=c. Every entry in a lift row of degree k≤d is a polynomial numerator of degree≤ke_a divided by δ_a^k. Indeed that row is the product of k affine rational factors, and collecting powers of x produces sums of products of k numerator coefficients. Thus there is a common denominator δ_a^d, with numerator entries in span of
g_{k,α}(u)=δ_a(u)^{d−k}u^α, 0≤k≤d, |α|≤ke_a.
Equivalently define ψ_{k,α}(u)=u^α/δ_a(u)^k. For k=0 the feature is1. K_a(u)=Σ_{k,α} ψ_{k,α}(u)K_{a,k,α} with constant matrices. This is a sharper sufficient family than all monomials through d max(e_a,deg δ_a) divided by δ_a^d, because the higher-degree terms cannot vary independently in this law class. Both families may have additional dependencies on Ω. The dimension bound of the indexed sharper family is Σ_{k=0}^d binom(p_a+ke_a,ke_a), with repetition/dependence removed by actual feature rank.

## 2. Actual probes and exact interpolation
W_a=span{ψ_a(u):u∈Ω_a}, t_a=dim W_a. As g_a(u)=δ_a(u)^d ψ_a(u), nonzero pointwise scalar, both families give equal span/rank for every set of controls, including finite sample. Choose basis of actual controls P_a⊆Ω_a with |P_a|=t_a by finite-dimensional basis extraction. For each u, ψ_a(u)=Σ_{v∈P_a} λ_v(u)ψ_a(v). A fixed linear left inverse of basis-column matrix produces λ_v(u) as a linear combination of ψ functions, hence rational with common denominator δ_a(u)^d and numerator in span of g. Since ψ contains1, Σ_v λ_v(u)=1. Equivalently if g(u)=Σ β_v(u)g(v), then λ_v(u)=β_v(u)δ_a(v)^d/δ_a(u)^d. This is valid for negative δ as well; no positive-weight condition. Entrywise linearity gives K_a(u)=Σ_v λ_v(u)K_a(v). Actual control u is executed with its actual parameters; the formal signed combination is only for spaces and proofs, not a mixture of histories. Equality is class local; class cost remains c_a.

A concrete reduction on Ω=R∖{0}: scalar u, e=1,d=2, δ=u^4. Cleared numerator features are u^8,u^4,u^5,1,u,u². Distinct powers linearly independent on Ω, so rank6, rather than all nine powers 0..8. A basis of six actual control values exists (not every six-point sample is automatically a basis). The program obtains rank6 using finite grid −6,…,6 with zero excluded. Another example Ω={(t,t²): t≠0}, e=1,d=2, δ=u₁^5=t^5. After clearing denominator, features span t^10, t^5,t^6,t^7, and 1,t,t²,t³,t⁴, rank9 on full real parameter domain. The crude ambient degree10 family restricts to powers0..20 (rank21 on continuum; finite tested grid ranks12). A polynomial δ=1 recovers exactly monomials up to ed after duplicate removal. A constant nonzero δ similarly rescales. With e=0,d>0, the features can still vary through 1/δ, so numerator degree zero is not automatically constant control.

## 3. Resource-typed invariant spaces
At exact spent b, let S_b comprise span of φ(x₀) if b=0 and all paid incoming K_a(u)U_{b−c_a}, c_a≤b nonzero. U_b is the span closure under free K:
U_b=cl_Z(S_b), iterating S←S+Σ_{a∈Z,u}K_a(u)S, at most D−rank S_b strict increases.
Because all matrices in each class lie in the actual probe span, for any fixed column subspace S, Σ_u K_a(u)S=Σ_{v∈P_a}K_a(v)S. Correctness does not require every K to be invertible or every feature to occur as an actual state. Induct in |b|₁ over paid incoming layers, then at each free closure iteration; full and probe seeds agree and each iterated space agrees. U_b is exactly the span of reachable features from full controls and from probes; exact individual orbits can differ.

For nonempty U_b use reverse order of |b|₁. Let
T_b=span({c,h_i}|U_b ∪ ⋃_{a:c_a≠0,b+c_a≤B,u} V_{b+c_a}K_a(u)|U_b).
Then V_b=cl*_Z(T_b) under free row pullbacks, at most dim U_b−rank T_b strict increases. For paid rows at successor layers, choice of representative is immaterial because K_a(u)U_b⊆U_{b+c_a}. For free, K_a(u)U_b⊆U_b. Row pullbacks are linear in matrices; the class span equality proves seed and every free refinement agree for full/probe. V_b consists exactly of the span of constant and all affordable finite future readout rows restricted to U_b. Empty layer needs no receipt.

## 4. Forced affine execution coordinates and rational update
Let r_b=dim V_b, choose basis with constant c first; mutable entries y_b(x) are evaluations of other r_b−1 rows. The current H and every destination basis row pulled through actual K_a(u) belong to V_b. A fixed linear extraction map on U_b writes each actual pullback row in this basis. It follows that the updates are
y_{b+c_a}(f_{a,u}(x))=F_{b,a}(u)y_b(x)+g_{b,a}(u),
with rational matrix/offset coefficients in span of the denominator-aware ψ_a family. A common denominator δ_a^d suffices, with cleared numerator in span of g_{k,α}. This follows from linear extraction; the coefficients may have cancellations and lower degrees. Free updates square, paid possibly rectangular. The actual value of u and δ(u) are used, and poles are excluded by contract.

For necessity, suppose any k mutable coordinate functions on reachable states permit affine readout and affine update for each actual control/stage. Every affordable future composition yields an affine function of initial coordinates. The function space they span plus constant has dimension r_b, since a row restriction on U_b is uniquely determined by evaluations on its spanning actual reachable features. Thus r_b≤k+1. Construction attains k_b=r_b−1. This is an exact minimal affine execution dimension, not a bit bound or arbitrary nonlinear decoder result.

For an independent finite certificate use all actual probe words with each zero-cost block length≤D−1. The span of images of any nonzero vector/row under free words of lengths≤j starts with rank1, cannot grow after plateau, and reaches dimension≤D. Thus every longer free block lies in the linear span of shorter block actions on the adjoining prefix/suffix. Replace successively, retaining the paid class skeleton and exact spent vector. Paid action count≤|b|₁ (or |B−b|₁). Direct probe Hankel prefixes exact b and suffixes≤B−b have rank r_b; maximal prefix length |b|₁+(|b|₁+1)(D−1), suffix bound analogous. This proves a span certificate, not a maximum real history length or termination claim.

## 5. Universal sharpness of the denominator-aware feature criterion
Fix a nonempty P⊆Ω failing to span W. There is a linear functional on W vanishing on P but not on some u*, giving nonzero
Q(u)=Σ_{k=0}^d Σ_{|α|≤ke} C_{k,α}u^α/δ(u)^k
on Ω with Q|P=0. For sufficiently many state coordinates, build reset f_u(x) with one output coordinate x_m=u^m/δ(u) for each |m|≤e, including m=0. This is total affine in x (matrix zero), numerator degree≤e, declared denominator exactly δ. Every multiindex |α|≤ke splits into k multiindices each of total degree≤e, using zeros as needed; for k=0 only α=0. Hence a polynomial H of degree≤d in reset coordinates realizes Q(u), by products of k reset coordinates and the constant for k=0. Choose initial state from any sampled reset. Then for a free class at B=0, every sampled word including empty returns zero, but actual word u* returns nonzero. Sampled affine receiver needs zero mutable dimensions, full needs at least one (both initial zero and actual nonzero reachable). For a paid class consider capacity exactly c_a and spent c_a: reachable sampled reset states return zero, full has sampled zero and u* nonzero. Thus deficient probe sets fail for some admitted law and readout. This establishes necessity for universal preservation over the specified law family with unrestricted finite state dimension. For a particular law or fixed smaller n, the matrix/receiver span may require fewer probes; no unnecessary claim of exact minimum for each system.

Concrete denominator δ=u⁴, e=1,d=2. Reset (x₀,x₁)=(1/u⁴,u/u⁴), H=x₁²−3x₀x₁+2x₀². Its output is (u−1)(u−2)/u⁸. Controls1,2 yield0 and actual3 yields2/6561. If δ=0 at a proposed point, it is not an admitted probe or a command. Likewise unequal cost classes must never be pooled: free identity and paid increment x←x+1 at B=0 cannot both become free through span substitution. No state-dependent guards, hidden control, arbitrary rational state maps, time/renewal or numerical conditioning claim.

## 6. Exact independent finite replay
Node.js BigInt integer arithmetic. Scalar state lift numerator matrices encode each rational entry with common denominator δ^d; nonzero scaling of vector/row images preserves spans, not evaluation values. Probe selection via exact integer feature rank. Integer cross-multiplication solves actual cleared feature coordinates and reconstructs both feature and matrix entries exactly, including λ sum1 after scaling. Native original-state affine rational maps compose via homogeneous triples (a,t,z), normalized by gcd and sign; direct original-state bounded-zero words enumerate full finite controls and probes separately without lifted recurrence. For direct Hankel, multiply column by original state's nonzero denominator^d and row by composed suffix denominator^d. The resulting values are actual polynomial readout numerators; rank unchanged by nonzero row/column scalings. Compare row spans with the receiver, compare every forward/reverse closure iteration, and check pulled receiver rows and coordinate identities. These exact finite domains exercise univariate ratios, zeros excluded, negative denominators, high denominator degree, an algebraic control curve, a finite plane, free and paid classes. Continuous-domain conclusion follows from the derived identity, not from sample success. No runtime benchmark.

## Program

```js
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const norm=v=>{let g=v.reduce(gcd,0n);if(g===0n)return v;let s=v.find(x=>x!==0n)<0n?-g:g;return v.map(x=>x/s)};
function basis(rows){let out=[];for(let v of rows){v=norm(v.slice());for(const q of out){let j=q.findIndex(t=>t!==0n);if(v[j]!==0n)v=norm(v.map((x,k)=>q[j]*x-v[j]*q[k]));}if(v.some(x=>x!==0n))out.push(v);}return out}
function independent(rows){let out=[];for(const r of rows)if(basis([...out,r]).length>out.length)out.push(r);return out}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const mul=(K,v)=>K.map(r=>dot(r,v)), pull=(r,K)=>K[0].map((_,j)=>dot(r,K.map(q=>q[j])));
const phi=(x,z,d)=>Array.from({length:d+1},(_,j)=>x**BigInt(j)*z**BigInt(d-j));
const bin=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const lift=(a,t,z,d)=>Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>j<=i?bin(i,j)*a**BigInt(j)*t**BigInt(i-j)*z**BigInt(d-i):0n));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),zero=c=>c.every(v=>v===0),key=a=>a.join(',');
const stages=B=>Array.from({length:B[0]+1},(_,i)=>Array.from({length:B[1]+1},(_,j)=>[i,j])).flat().sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]);
const encode=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?String(v):v);


let counts={assertions:0,systems:0,classes:0,freeClasses:0,stages:0,nonempty:0,interpolation:0,featureEquations:0,closureRounds:0,updateRows:0,directHankel:0,fullMaps:0,probeMaps:0,negativeDenominators:0,excludedPoles:0,rankSavings:0,parabolas:0,planeClasses:0},groups=[];
const check=(p,l)=>{counts.assertions++;if(!p)throw Error(l)};
const same=(a,b)=>a.length===b.length&&basis([...a,...b]).length===a.length;
function closure(seed,ops,red,D){let v=red(seed),hist=[v];while(true){let w=red([...v,...ops.flatMap(op=>v.map(op))]);if(w.length===v.length){check(hist.length-1<=D-hist[0].length,'closure bound');return hist}v=w;hist.push(v)}}
function mon(p,d){if(p===0)return [[]];return Array.from({length:d+1},(_,i)=>mon(p-1,d-i).map(a=>[i,...a])).flat();}
function ev(u,a){return a.reduce((s,e,i)=>s*u[i]**BigInt(e),1n)}
function poly(terms,u){return terms.reduce((s,[c,a])=>s+BigInt(c)*ev(u,a),0n)}
function degree(terms){return Math.max(0,...terms.filter(t=>t[0]!==0).map(t=>t[1].reduce((s,x)=>s+x,0)))}
function hom(a,t,z){let g=gcd(gcd(a,t),z);if(z<0n)g=-g;return [a/g,t/g,z/g]}
function direct(B,A,d){
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n,1n]];
 while(stack.length){let [i,j,z,a,t,h]=stack.pop(),id=[i,j,z,a,t,h].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t,h]),[a,t,h]);
 for(let q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,...hom(q.a*a,q.a*t+q.t*h,q.z*h)]);}}
 return maps
}
// Solve independent columns P with target v using integer cross-multiplication.
function coordinates(P,v){let n=P.length,eq=v.map((x,i)=>[...P.map(r=>r[i]),x]),row=0;
 for(let k=0;k<n;k++){let ix=eq.findIndex((r,i)=>i>=row&&r[k]!==0n);check(ix>=row,'independent pivot');[eq[row],eq[ix]]=[eq[ix],eq[row]];let p=eq[row];for(let i=0;i<eq.length;i++)if(i!==row&&eq[i][k]!==0n){let a=eq[i][k];eq[i]=norm(eq[i].map((x,j)=>p[k]*x-a*p[j]));}row++;}
 check(eq.slice(n).every(r=>r.every(x=>x===0n)),'consistent target');
 let den=eq.slice(0,n).reduce((s,r,i)=>s*r[i],1n),num=eq.slice(0,n).map((r,i)=>r[n]*(den/r[i]));
 let g=[den,...num].reduce(gcd,0n);if(den<0n)g=-g;return {den:den/g,num:num.map(x=>x/g)}
}
function feature(q,u,d,z){let a=[];for(let k=0;k<=d;k++)for(let m of mon(u.length,k*q.e))a.push(z**BigInt(d-k)*ev(u,m));return a}
function controlValues(q){if(q.domain==="parabola")return q.grid.map(t=>[BigInt(t),BigInt(t)**2n]);if(q.domain==="plane")return q.grid.flatMap(x=>q.grid.map(y=>[BigInt(x),BigInt(y)]));return q.grid.map(t=>[BigInt(t)]);}
function run(spec){let {B,d,x0,H,classes}=spec; x0=x0.map(BigInt);H=H.map(r=>r.map(BigInt));let D=d+1,C=phi(0n,1n,d),S=stages(B),A=[],P=[],trace=[];
 for(let q of classes){
  check(degree(q.a)<=q.e&&degree(q.t)<=q.e,'numerator degree');
  let all=controlValues(q),actual=[];
  for(let u of all){let z=poly(q.delta,u);if(z===0n){counts.excludedPoles++;continue}if(z<0n)counts.negativeDenominators++;let a=poly(q.a,u),t=poly(q.t,u);actual.push({u,a,t,z,c:q.c,K:lift(a,t,z,d),psi:feature(q,u,d,z)});}
  check(actual.length>0,'nonempty domain');let sample=[];
  for(let v of actual)if(basis([...sample.map(r=>r.psi),v.psi]).length>sample.length)sample.push(v);
  A.push(...actual);P.push(...sample);let sf=sample.map(r=>r.psi);
  let crude=mon(actual[0].u.length,d*Math.max(q.e,degree(q.delta)));
  let crudeRank=basis(actual.map(r=>crude.map(a=>ev(r.u,a)))).length;
  check(crudeRank>=sample.length,'feature rank bound');if(crudeRank>sample.length)counts.rankSavings++;
  if(q.domain==='parabola')counts.parabolas++;if(q.domain==='plane')counts.planeClasses++;
  if(zero(q.c))counts.freeClasses++;counts.classes++;
  let checks=[];
  for(let v of actual){let beta=coordinates(sf,v.psi);let lambda=beta.num.map((n,i)=>n*sample[i].z**BigInt(d)),den=beta.den*v.z**BigInt(d);
   check(lambda.reduce((s,x)=>s+x,0n)===den,'partition unity');
   for(let j=0;j<v.psi.length;j++){check(sample.reduce((s,r,i)=>s+beta.num[i]*r.psi[j],0n)===beta.den*v.psi[j],'feature reconstruction');counts.featureEquations++}
   // Exact K(u)=sum lambda_i K(v_i), with each K represented by K_num/z^d.
   for(let i=0;i<D;i++)for(let j=0;j<D;j++){check(sample.reduce((s,r,k)=>s+beta.num[k]*r.K[i][j],0n)===beta.den*v.K[i][j],'matrix interpolation');counts.interpolation++}
   checks.push({u:v.u,z:v.z,beta,lambda,den});
  }
  trace.push({class:q,rawFeatureCount:actual[0].psi.length,featureRank:sample.length,crudeRank,probes:sample.map(r=>r.u),interpolation:checks});
 }
 let F=direct(B,A,d),G=direct(B,P,d),U=new Map(),V=new Map(),T=new Map();
 const incoming=(b,actions)=>[...(zero(b)?[phi(x0[0],x0[1],d)]:[]),...actions.filter(a=>!zero(a.c)&&le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 const points=(M,id)=>{let p=new Map();for(let [a,t,z] of (M.get(id)?.values()||[])){let [_,N,D0]=hom(0n,a*x0[0]+t*x0[1],z*x0[1]);p.set(key([N,D0]),[N,D0]);}return [...p.values()]};
 for(let b of S){let id=key(b),z=a=>a.filter(q=>zero(q.c)).map(q=>v=>mul(q.K,v));
  let f=closure(incoming(b,A),z(A),basis,D),g=closure(incoming(b,P),z(P),basis,D);
  check(f.length===g.length,'forward steps');
  for(let i=0;i<f.length;i++){check(same(f[i],g[i]),'forward same subspace');counts.closureRounds++}
  let u=g.at(-1);U.set(id,u);
  let pts=M=>points(M,id).map(([n,z])=>phi(n,z,d));
  check(same(basis(pts(F)),u)&&same(basis(pts(G)),u),'direct forward');
  counts.fullMaps+=F.get(id)?.size||0;counts.probeMaps+=G.get(id)?.size||0;
  T.set(id,{b,forwardRanks:g.map(v=>v.length),fullPrefixMaps:F.get(id)?.size||0,probePrefixMaps:G.get(id)?.size||0,forwardBasis:u});counts.stages++;
 }
 for(let b of S.slice().reverse()){let id=key(b),u=U.get(id);if(!u.length){V.set(id,[]);continue}counts.nonempty++;
  let restrict=r=>u.map(v=>dot(r,v)),red=rows=>{let out=[];for(let r of rows)if(basis([...out,r].map(restrict)).length>out.length)out.push(r);return out};
  let seed=actions=>[C,...H,...actions.filter(a=>!zero(a.c)&&le(add(b,a.c),B)).flatMap(a=>V.get(key(add(b,a.c))).map(r=>pull(r,a.K)))];
  let z=a=>a.filter(q=>zero(q.c)).map(q=>r=>pull(r,q.K));
  let f=closure(seed(A),z(A),red,u.length),g=closure(seed(P),z(P),red,u.length);
  check(f.length===g.length,'backward steps');
  for(let i=0;i<f.length;i++){check(same(basis(f[i].map(restrict)),basis(g[i].map(restrict))),'backward same subspace');counts.closureRounds++}
  let v=g.at(-1);V.set(id,v);
  let directH=(M,acts)=>{let pts=points(M,id),suffix=[...direct(sub(B,b),acts,d).values()].flatMap(m=>[...m.values()]);
   // Columns scaled by each input denominator^d; rows by each suffix denominator^d.
   let h=basis([pts.map(([n,z])=>z**BigInt(d)),...suffix.flatMap(([a,t,z])=>H.map(r=>pts.map(([n,q])=>dot(r,phi(a*n+t*q,z*q,d)))))]);
   let rows=basis(v.map(r=>pts.map(([n,q])=>dot(r,phi(n,q,d)))));check(same(h,rows)&&h.length===v.length,'direct original-state Hankel');counts.directHankel++;return [pts.length,suffix.length,h.length]};
  let full=directH(F,A),probe=directH(G,P);
  for(let a of A.filter(q=>le(add(b,q.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=V.get(nb);
    check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward update');
    for(let r of vv){check(red([...v,pull(r,a.K)]).length===v.length,'row update');let co=coordinates(v.map(restrict),restrict(pull(r,a.K)));for(let x of u)check(co.num.reduce((s,n,j)=>s+n*dot(v[j],x),0n)===co.den*dot(r,mul(a.K,x)),'update coordinate identity');counts.updateRows++}
  }
  Object.assign(T.get(id),{backwardRanks:g.map(v=>v.length),coordinates:v.length-1,receiverRows:v,fullHankel:full,probeHankel:probe});
 }
 groups.push({spec,classes:trace,stages:[...T.values()]});counts.systems++;
}
const line=Array.from({length:13},(_,i)=>i-6),short=[-3,-2,-1,0,1,2,3];
const terms=a=>a.map((x,i)=>[x,[i]]);
function q(a,t,delta,c,e=1,grid=short){return {a:terms(a),t:terms(t),delta:terms(delta),c,e,grid,domain:'line'}}
run({B:[0,0],d:2,x0:[1,2],H:[[0,0,1]],classes:[q([1],[0,1],[0,0,0,0,1],[0,0],1,line)]});
run({B:[1,0],d:2,x0:[1,1],H:[[0,0,1]],classes:[q([1],[0,1],[0,1],[0,0]),q([1],[1],[2,0,1],[1,0])]});
run({B:[0,0],d:2,x0:[0,1],H:[[0,1,0]],classes:[{a:[[1,[0,0]]],t:[[1,[0,1]]],delta:[[1,[5,0]]],c:[0,0],e:1,grid:line,domain:'parabola'}]});
run({B:[0,1],d:1,x0:[1,3],H:[[0,1]],classes:[{a:[[1,[0,0]],[1,[1,0]]],t:[[1,[0,1]]],delta:[[1,[0,0]],[1,[2,0]],[1,[0,2]]],c:[0,1],e:1,grid:[-1,0,1],domain:'plane'}]});
run({B:[0,0],d:2,x0:[0,1],H:[[0,0,1]],classes:[q([0],[0,1],[1],[0,0])]});
let seed=6142026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let i=0;i<42;i++){let d=1+i%2,B=[rnd(2),rnd(2)],classes=[];
 for(let j=0;j<1+rnd(2);j++){let e=i%5===0?2:1,c=j===0&&i%3!==0?[0,0]:[rnd(2),rnd(2)],delta=[[1],[0,1],[1,0,1],[0,0,0,1],[1,-1]][(i+j)%5];classes.push(q(Array.from({length:e+1},(_,k)=>k===0?rnd(3)-1:0),Array.from({length:e+1},()=>rnd(3)-1),delta,c,e,[-2,-1,0,1,2]));}
 run({B,d,x0:[rnd(3)-1,1+rnd(2)],H:[Array.from({length:d+1},()=>rnd(5)-2)],classes})
}
for(let i=0;i<6;i++){let d=1+i%2;run({B:[1,0],d,x0:[i%3-1,2],H:[Array.from({length:d+1},(_,j)=>j===d?1:0)],classes:[q([0,1],[i%2,1],[1,0,1],[0,0]),q([1,-1],[1,0],[1,-1],[1,0])]})}
check(groups[0].classes[0].featureRank===6&&groups[0].classes[0].crudeRank===9,'sharper high denominator rank');
check(groups[2].classes[0].featureRank===9&&groups[2].classes[0].crudeRank===12,'parabola high denominator rank');
check(groups[4].classes[0].featureRank===3&&groups[4].stages[0].coordinates===1,'ordinary polynomial reduction');
let bad={deficient:{probes:[1,2],actual:3,denominator:'u^4',reset:'(1/u^4,u/u^4)',H:'x1^2-3*x0*x1+2*x0^2',sampledNumerators:[0,0],actualNumerator:2,actualDenominator:6561},costMixing:{B:[0,0],free:'identity',paid:'x+1',correctReachable:[0],incorrectReachable:[0,1]}};
check(bad.deficient.probes.every(t=>t*t-3*t+2===0)&&3*3-3*3+2===2&&3**8===6561,'deficient rational reset');
let result={run:614,counts,fixtures:groups.slice(0,4),counterexamples:bad,status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));
```

## Original compact result

```json
{"run":614,"counts":{"assertions":15335,"systems":53,"classes":82,"freeClasses":44,"stages":115,"nonempty":70,"interpolation":2783,"featureEquations":2119,"closureRounds":241,"updateRows":922,"directHankel":140,"fullMaps":31001,"probeMaps":5736,"negativeDenominators":88,"excludedPoles":48,"rankSavings":8,"parabolas":1,"planeClasses":1},"fixtures":[{"spec":{"B":[0,0],"d":2,"x0":[1,2],"H":[[0,0,1]],"classes":[{"a":[[1,[0]]],"t":[[0,[0]],[1,[1]]],"delta":[[0,[0]],[0,[1]],[0,[2]],[0,[3]],[1,[4]]],"c":[0,0],"e":1,"grid":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"domain":"line"}]},"classes":[{"class":{"a":[[1,[0]]],"t":[[0,[0]],[1,[1]]],"delta":[[0,[0]],[0,[1]],[0,[2]],[0,[3]],[1,[4]]],"c":[0,0],"e":1,"grid":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"domain":"line"},"rawFeatureCount":6,"featureRank":6,"crudeRank":9,"probes":[["-6"],["-5"],["-4"],["-3"],["-2"],["-1"]],"interpolation":[{"u":["-6"],"z":"1296","beta":{"den":"1","num":["1","0","0","0","0","0"]},"lambda":["1679616","0","0","0","0","0"],"den":"1679616"},{"u":["-5"],"z":"625","beta":{"den":"1","num":["0","1","0","0","0","0"]},"lambda":["0","390625","0","0","0","0"],"den":"390625"},{"u":["-4"],"z":"256","beta":{"den":"1","num":["0","0","1","0","0","0"]},"lambda":["0","0","65536","0","0","0"],"den":"65536"},{"u":["-3"],"z":"81","beta":{"den":"1","num":["0","0","0","1","0","0"]},"lambda":["0","0","0","6561","0","0"],"den":"6561"},{"u":["-2"],"z":"16","beta":{"den":"1","num":["0","0","0","0","1","0"]},"lambda":["0","0","0","0","256","0"],"den":"256"},{"u":["-1"],"z":"1","beta":{"den":"1","num":["0","0","0","0","0","1"]},"lambda":["0","0","0","0","0","1"],"den":"1"},{"u":["1"],"z":"1","beta":{"den":"259","num":["-160","1275","-4208","7351","-6896","2897"]},"lambda":["-268738560","498046875","-275775488","48229911","-1765376","2897"],"den":"259"},{"u":["2"],"z":"16","beta":{"den":"259","num":["-271","2200","-7464","13456","-12742","5080"]},"lambda":["-455175936","859375000","-489160704","88284816","-3261952","5080"],"den":"66304"},{"u":["3"],"z":"81","beta":{"den":"259","num":["-88","1025","-5008","12344","-14360","6346"]},"lambda":["-147806208","400390625","-328204288","80988984","-3676160","6346"],"den":"1699299"},{"u":["4"],"z":"256","beta":{"den":"259","num":["1026","-6800","15795","-12960","-690","3888"]},"lambda":["1723286016","-2656250000","1035141120","-85030560","-176640","3888"],"den":"16973824"},{"u":["5"],"z":"625","beta":{"den":"259","num":["4296","-29766","77968","-92829","47784","-7194"]},"lambda":["7215630336","-11627343750","5109710848","-609051069","12232704","-7194"],"den":"101171875"},{"u":["6"],"z":"1296","beta":{"den":"259","num":["11990","-83000","221320","-278608","163493","-34936"]},"lambda":["20138595840","-32421875000","14504427520","-1827947088","41854208","-34936"],"den":"435020544"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,3],"fullPrefixMaps":155,"probePrefixMaps":43,"forwardBasis":[["4","2","1"],["0","2592","1285"],["0","0","1"]],"backwardRanks":[2,3],"coordinates":2,"receiverRows":[["1","0","0"],["0","0","1"],["36","-12","1"]],"fullHankel":[155,155,3],"probeHankel":[43,43,3]}]},{"spec":{"B":[1,0],"d":2,"x0":[1,1],"H":[[0,0,1]],"classes":[{"a":[[1,[0]]],"t":[[0,[0]],[1,[1]]],"delta":[[0,[0]],[1,[1]]],"c":[0,0],"e":1,"grid":[-3,-2,-1,0,1,2,3],"domain":"line"},{"a":[[1,[0]]],"t":[[1,[0]]],"delta":[[2,[0]],[0,[1]],[1,[2]]],"c":[1,0],"e":1,"grid":[-3,-2,-1,0,1,2,3],"domain":"line"}]},"classes":[{"class":{"a":[[1,[0]]],"t":[[0,[0]],[1,[1]]],"delta":[[0,[0]],[1,[1]]],"c":[0,0],"e":1,"grid":[-3,-2,-1,0,1,2,3],"domain":"line"},"rawFeatureCount":6,"featureRank":3,"crudeRank":3,"probes":[["-3"],["-2"],["-1"]],"interpolation":[{"u":["-3"],"z":"-3","beta":{"den":"1","num":["1","0","0"]},"lambda":["9","0","0"],"den":"9"},{"u":["-2"],"z":"-2","beta":{"den":"1","num":["0","1","0"]},"lambda":["0","4","0"],"den":"4"},{"u":["-1"],"z":"-1","beta":{"den":"1","num":["0","0","1"]},"lambda":["0","0","1"],"den":"1"},{"u":["1"],"z":"1","beta":{"den":"1","num":["3","-8","6"]},"lambda":["27","-32","6"],"den":"1"},{"u":["2"],"z":"2","beta":{"den":"1","num":["6","-15","10"]},"lambda":["54","-60","10"],"den":"4"},{"u":["3"],"z":"3","beta":{"den":"1","num":["10","-24","15"]},"lambda":["90","-96","15"],"den":"9"}]},{"class":{"a":[[1,[0]]],"t":[[1,[0]]],"delta":[[2,[0]],[0,[1]],[1,[2]]],"c":[1,0],"e":1,"grid":[-3,-2,-1,0,1,2,3],"domain":"line"},"rawFeatureCount":6,"featureRank":5,"crudeRank":5,"probes":[["-3"],["-2"],["-1"],["0"],["1"]],"interpolation":[{"u":["-3"],"z":"11","beta":{"den":"1","num":["1","0","0","0","0"]},"lambda":["121","0","0","0","0"],"den":"121"},{"u":["-2"],"z":"6","beta":{"den":"1","num":["0","1","0","0","0"]},"lambda":["0","36","0","0","0"],"den":"36"},{"u":["-1"],"z":"3","beta":{"den":"1","num":["0","0","1","0","0"]},"lambda":["0","0","9","0","0"],"den":"9"},{"u":["0"],"z":"2","beta":{"den":"1","num":["0","0","0","1","0"]},"lambda":["0","0","0","4","0"],"den":"4"},{"u":["1"],"z":"3","beta":{"den":"1","num":["0","0","0","0","1"]},"lambda":["0","0","0","0","9"],"den":"9"},{"u":["2"],"z":"6","beta":{"den":"1","num":["1","-5","10","-10","5"]},"lambda":["121","-180","90","-40","45"],"den":"36"},{"u":["3"],"z":"11","beta":{"den":"1","num":["5","-24","45","-40","15"]},"lambda":["605","-864","405","-160","135"],"den":"121"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,3],"fullPrefixMaps":42,"probePrefixMaps":12,"forwardBasis":[["1","1","1"],["0","3","5"],["0","0","1"]],"backwardRanks":[3],"coordinates":2,"receiverRows":[["1","0","0"],["0","0","1"],["1","2","1"]],"fullHankel":[25,3508,3],"probeHankel":[8,423,3]},{"b":[1,0],"forwardRanks":[3],"fullPrefixMaps":3466,"probePrefixMaps":411,"forwardBasis":[["121","22","4"],["0","3","1"],["0","0","1"]],"backwardRanks":[2,3],"coordinates":2,"receiverRows":[["1","0","0"],["0","0","1"],["9","-6","1"]],"fullHankel":[1247,42,3],"probeHankel":[187,12,3]}]},{"spec":{"B":[0,0],"d":2,"x0":[0,1],"H":[[0,1,0]],"classes":[{"a":[[1,[0,0]]],"t":[[1,[0,1]]],"delta":[[1,[5,0]]],"c":[0,0],"e":1,"grid":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"domain":"parabola"}]},"classes":[{"class":{"a":[[1,[0,0]]],"t":[[1,[0,1]]],"delta":[[1,[5,0]]],"c":[0,0],"e":1,"grid":[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],"domain":"parabola"},"rawFeatureCount":10,"featureRank":9,"crudeRank":12,"probes":[["-6","36"],["-5","25"],["-4","16"],["-3","9"],["-2","4"],["-1","1"],["1","1"],["2","4"],["3","9"]],"interpolation":[{"u":["-6","36"],"z":"-7776","beta":{"den":"1","num":["1","0","0","0","0","0","0","0","0"]},"lambda":["60466176","0","0","0","0","0","0","0","0"],"den":"60466176"},{"u":["-5","25"],"z":"-3125","beta":{"den":"1","num":["0","1","0","0","0","0","0","0","0"]},"lambda":["0","9765625","0","0","0","0","0","0","0"],"den":"9765625"},{"u":["-4","16"],"z":"-1024","beta":{"den":"1","num":["0","0","1","0","0","0","0","0","0"]},"lambda":["0","0","1048576","0","0","0","0","0","0"],"den":"1048576"},{"u":["-3","9"],"z":"-243","beta":{"den":"1","num":["0","0","0","1","0","0","0","0","0"]},"lambda":["0","0","0","59049","0","0","0","0","0"],"den":"59049"},{"u":["-2","4"],"z":"-32","beta":{"den":"1","num":["0","0","0","0","1","0","0","0","0"]},"lambda":["0","0","0","0","1024","0","0","0","0"],"den":"1024"},{"u":["-1","1"],"z":"-1","beta":{"den":"1","num":["0","0","0","0","0","1","0","0","0"]},"lambda":["0","0","0","0","0","1","0","0","0"],"den":"1"},{"u":["1","1"],"z":"1","beta":{"den":"1","num":["0","0","0","0","0","0","1","0","0"]},"lambda":["0","0","0","0","0","0","1","0","0"],"den":"1"},{"u":["2","4"],"z":"32","beta":{"den":"1","num":["0","0","0","0","0","0","0","1","0"]},"lambda":["0","0","0","0","0","0","0","1024","0"],"den":"1024"},{"u":["3","9"],"z":"243","beta":{"den":"1","num":["0","0","0","0","0","0","0","0","1"]},"lambda":["0","0","0","0","0","0","0","0","59049"],"den":"59049"},{"u":["4","16"],"z":"1024","beta":{"den":"2","num":["1","-10","42","-96","126","-84","48","-39","14"]},"lambda":["60466176","-97656250","44040192","-5668704","129024","-84","48","-39936","826686"],"den":"2097152"},{"u":["5","25"],"z":"3125","beta":{"den":"1","num":["4","-39","160","-357","456","-294","150","-108","29"]},"lambda":["241864704","-380859375","167772160","-21080493","466944","-294","150","-110592","1712421"],"den":"9765625"},{"u":["6","36"],"z":"7776","beta":{"den":"1","num":["19","-180","720","-1568","1953","-1224","576","-387","92"]},"lambda":["1148857344","-1757812500","754974720","-92588832","1999872","-1224","576","-396288","5432508"],"den":"60466176"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,3],"fullPrefixMaps":156,"probePrefixMaps":90,"forwardBasis":[["1","0","0"],["0","216","-1"],["0","0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["0","1","0"]],"fullHankel":[155,156,2],"probeHankel":[89,90,2]}]},{"spec":{"B":[0,1],"d":1,"x0":[1,3],"H":[[0,1]],"classes":[{"a":[[1,[0,0]],[1,[1,0]]],"t":[[1,[0,1]]],"delta":[[1,[0,0]],[1,[2,0]],[1,[0,2]]],"c":[0,1],"e":1,"grid":[-1,0,1],"domain":"plane"}]},"classes":[{"class":{"a":[[1,[0,0]],[1,[1,0]]],"t":[[1,[0,1]]],"delta":[[1,[0,0]],[1,[2,0]],[1,[0,2]]],"c":[0,1],"e":1,"grid":[-1,0,1],"domain":"plane"},"rawFeatureCount":4,"featureRank":4,"crudeRank":6,"probes":[["-1","-1"],["-1","0"],["-1","1"],["0","-1"]],"interpolation":[{"u":["-1","-1"],"z":"3","beta":{"den":"1","num":["1","0","0","0"]},"lambda":["3","0","0","0"],"den":"3"},{"u":["-1","0"],"z":"2","beta":{"den":"1","num":["0","1","0","0"]},"lambda":["0","2","0","0"],"den":"2"},{"u":["-1","1"],"z":"3","beta":{"den":"1","num":["0","0","1","0"]},"lambda":["0","0","3","0"],"den":"3"},{"u":["0","-1"],"z":"2","beta":{"den":"1","num":["0","0","0","1"]},"lambda":["0","0","0","2"],"den":"2"},{"u":["0","0"],"z":"1","beta":{"den":"1","num":["-1","1","0","1"]},"lambda":["-3","2","0","2"],"den":"1"},{"u":["0","1"],"z":"2","beta":{"den":"1","num":["-1","0","1","1"]},"lambda":["-3","0","3","2"],"den":"2"},{"u":["1","-1"],"z":"3","beta":{"den":"1","num":["0","-2","1","2"]},"lambda":["0","-4","3","4"],"den":"3"},{"u":["1","0"],"z":"2","beta":{"den":"1","num":["-1","-1","1","2"]},"lambda":["-3","-2","3","4"],"den":"2"},{"u":["1","1"],"z":"3","beta":{"den":"1","num":["-1","-2","2","2"]},"lambda":["-3","-4","6","4"],"den":"3"}]}],"stages":[{"b":[0,0],"forwardRanks":[1],"fullPrefixMaps":1,"probePrefixMaps":1,"forwardBasis":[["3","1"]],"backwardRanks":[1],"coordinates":0,"receiverRows":[["1","0"]],"fullHankel":[1,9,1],"probeHankel":[1,5,1]},{"b":[0,1],"forwardRanks":[2],"fullPrefixMaps":8,"probePrefixMaps":4,"forwardBasis":[["3","-1"],["0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0"],["0","1"]],"fullHankel":[6,1,2],"probeHankel":[3,1,2]}]}],"counterexamples":{"deficient":{"probes":[1,2],"actual":3,"denominator":"u^4","reset":"(1/u^4,u/u^4)","H":"x1^2-3*x0*x1+2*x0^2","sampledNumerators":[0,0],"actualNumerator":2,"actualDenominator":6561},"costMixing":{"B":[0,0],"free":"identity","paid":"x+1","correctReachable":[0],"incorrectReachable":[0,1]}},"status":"pass"}
```

Full replay: 53 groups, 109273 ASCII bytes including final newline. Invocation: node run614.js --full.
