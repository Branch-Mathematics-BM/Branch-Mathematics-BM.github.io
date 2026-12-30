# Run 611 — Finite continuous-control probes with free and paid Branch interactions

Date 2026-12-30 UTC. Proved conditional mathematical specialization; staged, unpublished. No physical prediction.

## Why

Run 599 establishes exact finite probe substitution for continuously controlled affine polynomial systems. Run 608 establishes a resource-layer receiver even when a free interaction may be repeated arbitrarily often. A Tree can have both features: e.g. a free adjustable internal transformation and a paid external graft. The goal is to derive whether finite actual probes suffice without assuming finite histories or pooling controls with different costs. Frozen BM V1 §§2–6,9 supply the Branch/Tree/Seed/Root interface; polynomial interpolation, invariant subspace closure and Hankel realization are standard mathematical methods. No novelty, performance, or physical claim is made.

## 1. Contract and exact feature substitution

Known x₀ in Rⁿ, known total integer capacity B in N₀ᵐ, public spent vector b≤B componentwise. There are finitely many action classes a, each with fixed nonnegative vector cost c_a, possibly zero. Inside a class independently choose u in a fixed nonempty U_a⊆R^{p_a}. No hidden law, state-dependent guard, resource-dependent control domain or unobserved cost. Every action f_a,u(x)=A_a(u)x+t_a(u) is total affine in x; entries are polynomials in u of degree at most e_a. All finite affordable words and arbitrary stopping are allowed. H_i(x) polynomial of degree≤d, passive observation. Let φ(x) be every monomial through degree d, first 1, D=binom(n+d,d), constant row c and H_i=h_iφ. Substitution yields φ(f_a,u(x))=K_a(u)φ(x), cK_a(u)=c. Each matrix coefficient has control degree≤L_a=e_a d (a product of at most d affine factors, each control degree≤e_a). Define ψ_a(u) as monomial vector in u through degree L_a; then K_a(u)=Σ_α ψ_a,α(u) K_a,α.

W_a=span{ψ_a(u):u∈U_a}. Choose a finite set P_a of actual controls whose feature vectors form a basis, t_a=dim W_a≤binom(p_a+L_a,L_a). Existence follows from finite dimension and basis extraction, not from random sampling or a particular rectangular domain. For each u, write ψ_a(u)=Σ_{v∈P_a} λ_a,v(u)ψ_a(v). A fixed linear left inverse of the basis-column matrix yields polynomial coefficients λ of degree≤L_a restricted to the domain; the first coordinate implies Σ_v λ=1. Linearity gives K_a(u)=Σ_v λ_a,v(u)K_a(v). Coefficients may be negative. Actual states, costs and actions are never replaced by this formal linear combination. It establishes equality of matrix spans within each class. Matrix-span or reachable-restricted rank can be smaller than the feature rank for a specific system; this is a universal sufficient probe bound, not a generic assertion of necessary count.

For example on a line, U=R and e=1,d=2, three distinct scalar probes span all degree≤2 features. On the parabola (u₁,u₂)=(t,t²), a degree≤L polynomial restricts to degree≤2L in t and spans exactly all powers 0..2L (t^{2j}=u₂^j; t^{2j+1}=u₁u₂^j with j+1≤L). If t ranges over R, feature rank is 2L+1 rather than binom(2+L,L). For d=2,e=1, five distinct actual points suffice, not six. For a finite t-domain use its actual evaluation rank.

## 2. Resource-typed forward and backward closure

Let Z={a:c_a=0}, P={a:c_a≠0}. For any space S of columns, sum over all u∈U_a of K_a(u)S equals sum over probes v∈P_a, because the latter are actual members of the class and the former are their linear combinations. Exactly the same statement for pulled row spaces, and for restrictions to a fixed domain subspace. The class cost stays c_a for every substitution. Consequently the incoming at layer b,
S_b=span({φ(x₀) if b=0} ∪ ⋃_{a∈P:c_a≤b,u∈U_a} K_a(u)U_{b−c_a}),
is unchanged by using only class probes when lower layers agree. Define U_b=cl_Z(S_b) using repeated S←S+Σ_{a∈Z,u}K_a(u)S. The probe and full recursions coincide at every iteration: same seed by induction in |b|₁, same image span by above, and no dependency on arbitrary control histories. Free closure is reached after at most D−rank S_b strict growth steps. Thus U_b exactly equals the span of actual reachable feature vectors even if infinitely many distinct actual states occur.

For reachable b, use the reverse order of |b|₁ and
T_b=span({c,h_i}|U_b ∪ ⋃_{a∈P,b+c_a≤B,u∈U_a} V_{b+c_a}K_a(u)|U_b),
V_b=cl_Z*(T_b) by row pullback. Representatives of rows at b+c_a are immaterial since K_a(u)U_b⊆U_{b+c_a}. For a free action K_a(u)U_b⊆U_b. Again the probe and full seeds and each iteration coincide, with ≤dim U_b−rank T_b strict increases. Empty layers require no receipt. The backward space is exactly the span of constant plus all affordable future readout rows restricted to U_b, by induction on paid progression and free suffix length.

## 3. Forced execution coordinates and continuous update

Choose rows of V_b with c first and r_b=dim V_b, then y_b(x) consists of the remaining r_b−1 evaluations. Every h_i|U_b belongs to V_b; every row at the destination pulled by any actual control belongs to V_b. Thus instantaneous readout is affine in y_b; the update is y_{b+c_a}(f_a,u(x))=F_{b,a}(u)y_b(x)+g_{b,a}(u). The row coordinates in a fixed basis on U_b are obtained by a fixed linear map of the restricted pullback rows. Since K_a(u) is polynomial in u through degree L_a, F,g have that degree bound, including the square free-action case and rectangular paid case. The actual control is used at execution, not replaced by a probe command.

Necessity: suppose k mutable coordinates, arbitrary functions of actual reachable state, permit affine readout and affine stage/action update for each actual control. Composition for any finite affordable suffix produces an affine function of the original k coordinates, with constant. The span of those evaluated functions on reachable states has dimension r_b because restriction to reachable φ states determines a linear row on U_b. It must be at most k+1, so k≥r_b−1. This matches construction and proves exact minimum under affine execution; not a bit count, not a lower bound for arbitrary nonlinear updates/decoders, and not a claim that the coefficients are numerically well-conditioned.

## 4. Finite actual-word certificate

Insert the probe alphabet (a,v), v∈P_a, in the bounded-zero-block construction of Run 608. A chronological word w of cost b contributes column φ(f_w(x₀)); an affordable suffix z contributes row h_iK_z, plus constant. Every zero block acting on a vector or row has images spanned by words of length at most D−1: successive span of lengths ≤j starts at rank one for a nonzero vector, cannot grow after equality, and dimension≤D. A zero seed contributes nothing. Replace overlong zero blocks by linear combinations of shorter blocks with the same zero vector cost and identical paid class skeleton; recursively expand from the adjoining fixed prefix or suffix. Paid word length ≤|b|₁ or |B−b|₁. Hence the actual probe Hankel matrix M_b built from prefixes of cost exactly b and suffixes of cost≤B−b with each zero block≤D−1 has rank r_b. Maximum prefix length |b|₁+(|b|₁+1)(D−1), similarly suffix with B−b. No finite bound on the length of a real history is inferred. The rank certificate is constructed from finite words, not from averaging them.

## 5. Sharpness and failed shortcuts

Universal worst-case probe feature rank: let a nonempty sample P fail to span W_a. There is a polynomial Q of degree≤ed vanishing on P but nonzero at some u*∈U_a. For sufficiently many state coordinates, use the total reset action f_u(x) whose output coordinates are every monomial in u through degree e. Every u-monomial of degree≤ed is a product of ≤d such monomials (split the factors into blocks of ≤e), so there exists a polynomial H of degree≤d in the reset coordinates satisfying H(f_u(x))=Q(u). Choose x₀=f_v(x) for v∈P. For a free class alone at B=0, every sampled word, including empty, returns H=0 even with arbitrarily many free actions. Full control includes one step u* with nonzero output and changes the rank from one to at least two at b=0. The sampled zero-coordinate constant receiver is invalid. For a paid class, select a budget permitting one class action, known start as above, and at stage c_a the sampled outputs are constant while full controls distinguish. The construction is worst-case across admitted state dimensions/maps/readouts; actual map rank may permit fewer. No deficit exists for a nonempty sample and e d=0.

Concrete d=2,e=1: free reset x←u, U=R, H=x²−x, x₀=0. Probes 0,1 give zero forever; actual u=2 gives 2. In contrast full free translation x←x+u with H=x² requires two mutable coordinates at B=0 (1,x,x² span); finite sampled rank is identical although real reachability is infinite. Class pooling is invalid regardless of matrix span: free identity and paid x←x+1 with x₀=0 and B=0, H=x, exact stage has constant zero. Treating paid shift as free to span a pooled class makes x=1 reachable illegally; conversely ignoring it when paid capacity is available loses obligations. Cost constraints belong to the class, not to an unconditional global feature basis.

Failures outside theorem: state-dependent admissibility, cost varying within a class, dependence on persistent hidden control, nonlinear state updates that grow degree, approximate observations, unobserved spent stage, and infinite time/termination. These need separate derivation; exact interpolation alone does not extend this theorem. No security, physical or speed claim.

## 6. Independent exact replay

Node.js BigInt integer computations. The program constructs scalar-state lifted matrices, uses exact integer-scaled Lagrange coefficients to check all entries at extra actual controls, compares full finite alphabet against class probes at every closure iteration, and independently enumerates original affine-map compositions with bounded zero blocks (not lifted recurrences) for both alphabets. Direct evaluation of the original-state Hankel checks rank and row span, and each full-control update row is tested for membership of the receiver. Univariate degree-one and degree-two polynomial controls, plus parabola-parametrized cases, two resource components, zero and nonzero costs, scalar-control-dependent linear part cases. Finite replay does not itself test all real u; polynomial identity proof supplies that step. Distinct maps in full and probe sets differ: span, not orbit, is preserved. Exact counterexamples included. No timing benchmark; repeated finite counts are not universal evidence without the proof.

Results: 7,533 exact assertions, 72 systems, 150 stages (103 nonempty), 3,761 interpolation entries, 329 same-iteration closure comparisons, 1,218 update-row memberships, 206 direct original-state Hankel checks, 3,871 full versus 846 probe distinct-map counts summed over prefix stages, 12 parabola class fixtures, 60 free classes. Full output: 72 groups, 91,578 ASCII bytes including newline. Compact output retains first four fixtures, counters and counterexamples; full output retains all stage bases, receiver rows, ranks, class probes and interpolation coefficients. These tests do not establish handling of arbitrary nonlinear dynamics.

## Program

```js
// Run 611. Node.js, no dependencies. --full emits all fixture/stage traces.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const norm=v=>{let g=v.reduce(gcd,0n);if(g===0n)return v;let s=v.find(x=>x!==0n)<0n?-g:g;return v.map(x=>x/s)};
function basis(rows){let out=[];for(let v of rows){v=norm(v.slice());for(const q of out){let j=q.findIndex(t=>t!==0n);if(v[j]!==0n)v=norm(v.map((x,k)=>q[j]*x-v[j]*q[k]));}if(v.some(x=>x!==0n))out.push(v);}return out}
function independent(rows){let out=[];for(const r of rows)if(basis([...out,r]).length>out.length)out.push(r);return out}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const mul=(K,v)=>K.map(r=>dot(r,v)), pull=(r,K)=>K[0].map((_,j)=>dot(r,K.map(q=>q[j])));
const phi=(x,d)=>Array.from({length:d+1},(_,j)=>x**BigInt(j));
const bin=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const lift=(a,t,d)=>Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>j<=i?bin(i,j)*a**BigInt(j)*t**BigInt(i-j):0n));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),zero=c=>c.every(v=>v===0),key=a=>a.join(',');
const stages=B=>Array.from({length:B[0]+1},(_,i)=>Array.from({length:B[1]+1},(_,j)=>[i,j])).flat().sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]);
const encode=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?String(v):v);

let counts={assertions:0,systems:0,stages:0,nonempty:0,interpolation:0,closureRounds:0,updateRows:0,directHankel:0,fullMaps:0,probeMaps:0,parabolas:0,freeClasses:0},groups=[];
const check=(p,l)=>{counts.assertions++;if(!p)throw Error(l)};
const same=(a,b)=>a.length===b.length&&basis([...a,...b]).length===a.length;
function closure(seed,ops,red,D){let v=red(seed),hist=[v];while(true){let w=red([...v,...ops.flatMap(op=>v.map(op))]);if(w.length===v.length){check(hist.length-1<=D-hist[0].length,'bound');return hist}v=w;hist.push(v)}}
function direct(B,A,d){
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n]];
 while(stack.length){let [i,j,z,a,t]=stack.pop(),id=[i,j,z,a,t].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t]),[a,t]);
 for(let q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,q.a*a,q.a*t+q.t]);}}
 return maps
}
function run(spec){let {B,d,x0,H,classes}=spec; x0=BigInt(x0);H=H.map(r=>r.map(BigInt));let D=d+1,C=phi(0n,d),S=stages(B);
 let A=[],P=[],trace=[];
 for(let q of classes){ // scalar control t; degree 1/2, latter also parameterization (t,t²).
  let L=q.e*d, p=Array.from({length:L+1},(_,i)=>BigInt(i)), controls=[...p,-1n,BigInt(L+1)];
  const evalP=(v,t)=>v.reduce((s,x,i)=>s+BigInt(x)*t**BigInt(i),0n);
  let a=controls.map(t=>{let r=evalP(q.a,t),s=evalP(q.t,t);return {u:t,a:r,t:s,c:q.c,K:lift(r,s,d)}});
  let sample=a.slice(0,p.length);A.push(...a);P.push(...sample);
  if(q.curve){counts.parabolas++;check(basis(p.map(t=>phi(t,2*d))).length===2*d+1,'curve dimension')}
  if(zero(q.c))counts.freeClasses++;
  // Exact integer-scaled Lagrange coefficients on every tested actual control.
  let den=p.map(v=>p.filter(w=>w!==v).reduce((s,w)=>s*(v-w),1n)), common=den.reduce((s,x)=>s*x,1n);
  let checks=[];
  for(let v of a){let lambda=p.map((r,i)=>p.filter(w=>w!==r).reduce((s,w)=>s*(v.u-w),1n)*(common/den[i]));
   check(lambda.reduce((s,x)=>s+x,0n)===common,'partition unity');
   for(let i=0;i<D;i++)for(let j=0;j<D;j++){check(sample.reduce((s,r,k)=>s+lambda[k]*r.K[i][j],0n)===common*v.K[i][j],'interpolation');counts.interpolation++}
   checks.push({u:v.u,numerators:lambda,denominator:common});
  }trace.push({class:q,L,probes:p,interpolation:checks});
 }
 let F=direct(B,A,d),G=direct(B,P,d),U=new Map(),V=new Map(),T=new Map();
 const incoming=(b,actions)=>[...(zero(b)?[phi(x0,d)]:[]),...actions.filter(a=>!zero(a.c)&&le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 for(let b of S){let id=key(b),z=a=>a.filter(q=>zero(q.c)).map(q=>v=>mul(q.K,v));
  let f=closure(incoming(b,A),z(A),basis,D),g=closure(incoming(b,P),z(P),basis,D);
  check(f.length===g.length,'forward steps');
  for(let i=0;i<f.length;i++){check(same(f[i],g[i]),'forward same subspace');counts.closureRounds++}
  let u=g.at(-1);U.set(id,u);
  let pts=M=>[...(M.get(id)?.values()||[])].map(([a,t])=>phi(a*x0+t,d));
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
  let directH=(M,acts)=>{let points=[...new Set([...(M.get(id)?.values()||[])].map(([a,t])=>String(a*x0+t)))].map(BigInt);
   let suffix=[...direct(sub(B,b),acts,d).values()].flatMap(m=>[...m.values()]);
   let h=basis([points.map(()=>1n),...suffix.flatMap(([a,t])=>H.map(r=>points.map(x=>dot(r,phi(a*x+t,d)))))]);
   let rows=basis(v.map(r=>points.map(x=>dot(r,phi(x,d)))));check(same(h,rows)&&h.length===v.length,'direct original-state Hankel');counts.directHankel++;return [points.length,suffix.length,h.length]};
  let full=directH(F,A),probe=directH(G,P);
  for(let a of A.filter(q=>le(add(b,q.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=V.get(nb);
    check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward update');
    for(let r of vv){check(red([...v,pull(r,a.K)]).length===v.length,'row update');counts.updateRows++}
  }
  Object.assign(T.get(id),{backwardRanks:g.map(v=>v.length),coordinates:v.length-1,receiverRows:v,fullHankel:full,probeHankel:probe});
 }
 groups.push({spec,classes:trace,stages:[...T.values()]});counts.systems++;
}
const q=(a,t,c,e=1,curve=false)=>({a,t,c,e,curve});
run({B:[0,0],d:2,x0:0,H:[[0,0,1]],classes:[q([1,0],[0,1],[0,0])]});
run({B:[1,1],d:2,x0:1,H:[[0,0,1]],classes:[q([-1,0],[0,0],[0,0]),q([1,0],[0,1],[1,0]),q([0,0],[1,1],[0,1])]});
run({B:[0,1],d:2,x0:0,H:[[0,1,0]],classes:[q([1,0,0],[0,0,1],[0,0],2,true),q([0,0],[0,1],[0,1])]});
run({B:[1,0],d:1,x0:0,H:[[0,1]],classes:[q([1,0],[0,0],[0,0]),q([1,0],[1,0],[1,0])]});
let seed=6112026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let i=0;i<60;i++){let d=1+i%2,B=[rnd(2),rnd(2)],classes=[];
 for(let j=0;j<1+rnd(2);j++){let e=i%4===0?2:1,c=j===0&&i%3!==0?[0,0]:[rnd(2),rnd(2)];classes.push(q(Array.from({length:e+1},(_,k)=>k===0?rnd(3)-1:0),Array.from({length:e+1},()=>rnd(3)-1),c,e,e===2&&i%8===0))}
 run({B,d,x0:rnd(3)-1,H:[Array.from({length:d+1},()=>rnd(5)-2)],classes})
}
for(let i=0;i<8;i++){let d=1+i%2;run({B:[1,0],d,x0:i%3-1,H:[Array.from({length:d+1},(_,j)=>j===d?1:0)],classes:[q([0,1],[i%2,1],[0,0]),q([1,-1],[1,0],[1,0])]})}
check(groups[0].stages[0].coordinates===2,'free continuous square');
check(groups[3].stages[0].coordinates===0,'cost class separation');
const bad={deficient:{probes:[0,1],control:2,H:[0,-1,1],sampledStates:[0,1],sampledOutput:[0,0],actualOutput:2},costMixing:{B:[0,0],free:'identity',paid:'x+1',correctReachable:[0],incorrectReachable:[0,1]}};
check(bad.deficient.probes.every(t=>t*(t-1)===0)&&2*(2-1)===2,'deficient free resets');
check(bad.costMixing.correctReachable.length!==bad.costMixing.incorrectReachable.length,'invalid mixing');
let result={run:611,counts,fixtures:groups.slice(0,4),counterexamples:bad,status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));

```

## Original compact result

```json
{"run":611,"counts":{"assertions":7533,"systems":72,"stages":150,"nonempty":103,"interpolation":3761,"closureRounds":329,"updateRows":1218,"directHankel":206,"fullMaps":3871,"probeMaps":846,"parabolas":12,"freeClasses":60},"fixtures":[{"spec":{"B":[0,0],"d":2,"x0":0,"H":[[0,0,1]],"classes":[{"a":[1,0],"t":[0,1],"c":[0,0],"e":1,"curve":false}]},"classes":[{"class":{"a":[1,0],"t":[0,1],"c":[0,0],"e":1,"curve":false},"L":2,"probes":["0","1","2"],"interpolation":[{"u":"0","numerators":["-4","0","0"],"denominator":"-4"},{"u":"1","numerators":["0","-4","0"],"denominator":"-4"},{"u":"2","numerators":["0","0","-4"],"denominator":"-4"},{"u":"-1","numerators":["-12","12","-4"],"denominator":"-4"},{"u":"3","numerators":["-4","12","-12"],"denominator":"-4"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,3],"fullPrefixMaps":9,"probePrefixMaps":5,"forwardBasis":[["1","0","0"],["0","1","1"],["0","0","1"]],"backwardRanks":[2,3],"coordinates":2,"receiverRows":[["1","0","0"],["0","0","1"],["1","2","1"]],"fullHankel":[9,9,3],"probeHankel":[5,5,3]}]},{"spec":{"B":[1,1],"d":2,"x0":1,"H":[[0,0,1]],"classes":[{"a":[-1,0],"t":[0,0],"c":[0,0],"e":1,"curve":false},{"a":[1,0],"t":[0,1],"c":[1,0],"e":1,"curve":false},{"a":[0,0],"t":[1,1],"c":[0,1],"e":1,"curve":false}]},"classes":[{"class":{"a":[-1,0],"t":[0,0],"c":[0,0],"e":1,"curve":false},"L":2,"probes":["0","1","2"],"interpolation":[{"u":"0","numerators":["-4","0","0"],"denominator":"-4"},{"u":"1","numerators":["0","-4","0"],"denominator":"-4"},{"u":"2","numerators":["0","0","-4"],"denominator":"-4"},{"u":"-1","numerators":["-12","12","-4"],"denominator":"-4"},{"u":"3","numerators":["-4","12","-12"],"denominator":"-4"}]},{"class":{"a":[1,0],"t":[0,1],"c":[1,0],"e":1,"curve":false},"L":2,"probes":["0","1","2"],"interpolation":[{"u":"0","numerators":["-4","0","0"],"denominator":"-4"},{"u":"1","numerators":["0","-4","0"],"denominator":"-4"},{"u":"2","numerators":["0","0","-4"],"denominator":"-4"},{"u":"-1","numerators":["-12","12","-4"],"denominator":"-4"},{"u":"3","numerators":["-4","12","-12"],"denominator":"-4"}]},{"class":{"a":[0,0],"t":[1,1],"c":[0,1],"e":1,"curve":false},"L":2,"probes":["0","1","2"],"interpolation":[{"u":"0","numerators":["-4","0","0"],"denominator":"-4"},{"u":"1","numerators":["0","-4","0"],"denominator":"-4"},{"u":"2","numerators":["0","0","-4"],"denominator":"-4"},{"u":"-1","numerators":["-12","12","-4"],"denominator":"-4"},{"u":"3","numerators":["-4","12","-12"],"denominator":"-4"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,2],"fullPrefixMaps":2,"probePrefixMaps":2,"forwardBasis":[["1","1","1"],["0","1","0"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["1","2","1"]],"fullHankel":[2,40,2],"probeHankel":[2,29,2]},{"b":[0,1],"forwardRanks":[3],"fullPrefixMaps":9,"probePrefixMaps":6,"forwardBasis":[["1","1","1"],["0","1","3"],["0","0","1"]],"backwardRanks":[3],"coordinates":2,"receiverRows":[["1","0","0"],["0","0","1"],["1","2","1"]],"fullHankel":[9,16,3],"probeHankel":[6,12,3]},{"b":[1,0],"forwardRanks":[3],"fullPrefixMaps":14,"probePrefixMaps":10,"forwardBasis":[["1","1","1"],["0","1","0"],["0","0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["0","0","1"]],"fullHankel":[9,11,2],"probeHankel":[7,8,2]},{"b":[1,1],"forwardRanks":[3],"fullPrefixMaps":15,"probePrefixMaps":11,"forwardBasis":[["1","1","1"],["0","1","3"],["0","0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["0","0","1"]],"fullHankel":[15,2,2],"probeHankel":[11,2,2]}]},{"spec":{"B":[0,1],"d":2,"x0":0,"H":[[0,1,0]],"classes":[{"a":[1,0,0],"t":[0,0,1],"c":[0,0],"e":2,"curve":true},{"a":[0,0],"t":[0,1],"c":[0,1],"e":1,"curve":false}]},"classes":[{"class":{"a":[1,0,0],"t":[0,0,1],"c":[0,0],"e":2,"curve":true},"L":4,"probes":["0","1","2","3","4"],"interpolation":[{"u":"0","numerators":["82944","0","0","0","0"],"denominator":"82944"},{"u":"1","numerators":["0","82944","0","0","0"],"denominator":"82944"},{"u":"2","numerators":["0","0","82944","0","0"],"denominator":"82944"},{"u":"3","numerators":["0","0","0","82944","0"],"denominator":"82944"},{"u":"4","numerators":["0","0","0","0","82944"],"denominator":"82944"},{"u":"-1","numerators":["414720","-829440","829440","-414720","82944"],"denominator":"82944"},{"u":"5","numerators":["82944","-414720","829440","-829440","414720"],"denominator":"82944"}]},{"class":{"a":[0,0],"t":[0,1],"c":[0,1],"e":1,"curve":false},"L":2,"probes":["0","1","2"],"interpolation":[{"u":"0","numerators":["-4","0","0"],"denominator":"-4"},{"u":"1","numerators":["0","-4","0"],"denominator":"-4"},{"u":"2","numerators":["0","0","-4"],"denominator":"-4"},{"u":"-1","numerators":["-12","12","-4"],"denominator":"-4"},{"u":"3","numerators":["-4","12","-12"],"denominator":"-4"}]}],"stages":[{"b":[0,0],"forwardRanks":[1,3],"fullPrefixMaps":20,"probePrefixMaps":15,"forwardBasis":[["1","0","0"],["0","1","1"],["0","0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["0","1","0"]],"fullHankel":[20,69,2],"probeHankel":[15,44,2]},{"b":[0,1],"forwardRanks":[3],"fullPrefixMaps":49,"probePrefixMaps":29,"forwardBasis":[["1","0","0"],["0","1","1"],["0","0","1"]],"backwardRanks":[2],"coordinates":1,"receiverRows":[["1","0","0"],["0","1","0"]],"fullHankel":[49,20,2],"probeHankel":[29,15,2]}]},{"spec":{"B":[1,0],"d":1,"x0":0,"H":[[0,1]],"classes":[{"a":[1,0],"t":[0,0],"c":[0,0],"e":1,"curve":false},{"a":[1,0],"t":[1,0],"c":[1,0],"e":1,"curve":false}]},"classes":[{"class":{"a":[1,0],"t":[0,0],"c":[0,0],"e":1,"curve":false},"L":1,"probes":["0","1"],"interpolation":[{"u":"0","numerators":["-1","0"],"denominator":"-1"},{"u":"1","numerators":["0","-1"],"denominator":"-1"},{"u":"-1","numerators":["-2","1"],"denominator":"-1"},{"u":"2","numerators":["1","-2"],"denominator":"-1"}]},{"class":{"a":[1,0],"t":[1,0],"c":[1,0],"e":1,"curve":false},"L":1,"probes":["0","1"],"interpolation":[{"u":"0","numerators":["-1","0"],"denominator":"-1"},{"u":"1","numerators":["0","-1"],"denominator":"-1"},{"u":"-1","numerators":["-2","1"],"denominator":"-1"},{"u":"2","numerators":["1","-2"],"denominator":"-1"}]}],"stages":[{"b":[0,0],"forwardRanks":[1],"fullPrefixMaps":1,"probePrefixMaps":1,"forwardBasis":[["1","0"]],"backwardRanks":[1],"coordinates":0,"receiverRows":[["1","0"]],"fullHankel":[1,2,1],"probeHankel":[1,2,1]},{"b":[1,0],"forwardRanks":[1],"fullPrefixMaps":1,"probePrefixMaps":1,"forwardBasis":[["1","1"]],"backwardRanks":[1],"coordinates":0,"receiverRows":[["1","0"]],"fullHankel":[1,1,1],"probeHankel":[1,1,1]}]}],"counterexamples":{"deficient":{"probes":[0,1],"control":2,"H":[0,-1,1],"sampledStates":[0,1],"sampledOutput":[0,0],"actualOutput":2},"costMixing":{"B":[0,0],"free":"identity","paid":"x+1","correctReachable":[0],"incorrectReachable":[0,1]}},"status":"pass"}
```
