# Run 599 — Continuously controlled affine-polynomial execution: exact finite probe substitution

Date 2026-12-29 UTC. Conditional mathematical theorem and exact finite replays; staged, not published. No physical prediction.

## Why
A Tree may allow a continuously adjustable Branch interaction rather than a finite alphabet. The receiver should not be designed from arbitrary sampled actions, nor should every real control need its own stored matrix. Derive when finitely many actual controls force the entire future observation space, including known-start savings. This combines Run 586 (polynomial control evaluations) with Runs 593 and 596 (affine polynomial execution and known-start Hankel rank). BM Frozen V1 §§2–6,9 provide the structural interface; polynomial interpolation and linear reachability/observability are established mathematics, not claimed inventions.

## Contract and lift
Let U_c⊂R^p be a fixed nonempty control domain; each step can independently choose any u∈U_c. The state update f_u(x)=A(u)x+b(u) is total affine in x, with every entry a polynomial in u of total degree at most e. Readout H_i(x) has total degree at most d. State domain is all R^n or the forward orbit of a known x₀. No hidden law, guard, or fixed unknown control. Use inclusive monomial vector φ(x) of degree≤d, with constant first, D=binom(n+d,d). Substitution gives unique K(u) satisfying φ(f_u(x))=K(u)φ(x), since coefficients of φ are unique. Every entry is a polynomial of control degree ≤L=ed: expand each product of at most d factors, each control degree ≤e. Write ψ(u)=[u^α]_{|α|≤L} and K(u)=Σα ψα(u)Kα; h_i coefficient rows, c constant.

## Theorem 1: finite probe sufficiency
Let W=span{ψ(u):u∈U_c}. Choose P⊂U_c whose ψ rows span W (exists by finite-dimensional basis selection, size t=dim W). Matrix map T(w)=Σα wα Kα is linear. Thus span K(P)=T(W)=span K(U_c). For every u, K(u)=Σ_{v∈P} λ_v(u)K(v); choose any basis of W and its fixed linear coordinate map, so λ_v are restrictions of polynomials of degree ≤L, with Σ_v λ_v=1 because the constant coordinate of ψ is one. Coefficients need not be nonnegative. Matrix substitution is exact on the domain, not statistical interpolation of trajectories.

For any subspace S of feature vectors, S+Σ_{u∈U_c}K(u)S = S+Σ_{v∈P}K(v)S by linearity (sum of an arbitrary family means finite linear combinations). The dual equality holds for row subspaces. Starting at span φ(x₀), every forward stage and its first plateau are therefore identical for both control alphabets; the resulting U is the span of actual full-control reachable features. The actual orbit, as a set of feature points, need not be equal to the orbit under P. For the all-state problem use the whole feature space; for known start use U. This space is invariant for every K(u). Restricting rows to U commutes with right multiplication because K(u)U⊆U. Starting at c and h_i, backward row closures and first plateaus are identical for the full and probe alphabets. In particular V is the restricted future span for the full control family; actual continuous-control states are distinguished by finite suffix words of probes, not merely by outputs at sampled pasts. Inductively a product of m arbitrary K(u) expands into a linear combination of probe-word products of exactly m steps. Thus probe prefix and suffix spans at every depth coincide with full-control prefix and suffix spans at the same depth, and the augmented finite Hankel rank from 596 still applies with finite P.

## Theorem 2: exact affine coordinate count and polynomial control update
Let r=dim V, with basis c,p₁,...,p_{r−1}. On the full-control orbit define y_j=p_jφ(x). Same y iff all future readouts agree. For each u, p_i K(u)|U lies in V; expand uniquely in this basis as g_i(u)c+Σ_j F_ij(u)p_j. Fixed coordinate extraction from V is linear, hence F,g are restrictions of polynomial functions of degree at most L (compose T with λ and fixed basis expansion). One may extend coordinate extraction linearly to the ambient dual of U; no need for every individual Kα to preserve U or V outside control domain. The readout is fixed affine in y. This attains r−1 mutable real coordinates, even on full continuous-control orbit. For any alternative k coordinate functions with affine-in-state receipt update and readout (coefficients may depend arbitrarily on u), span{1,T₁,...,T_k} is invariant under all pullbacks and contains all future outputs. Evaluations of restricted linear rows on actual feature points identify V injectively since those points span U. Therefore r≤k+1. This lower bound is for affine execution/readout only, not bits, nonlinear receipt dimension, numerical conditioning, or storage of arbitrary real inputs. Forward depth J≤dim U−1, backward K≤r−r₀, where r₀ is initial restricted rank with c.

## Theorem 3: exact universal control probe count
If U_c contains any nonempty open set then a real polynomial vanishing there is identically zero, so t=binom(p+L,L). An explicit basis of actual probe points is a sufficiently small translated/scaled integer simplex {α∈N^p: |α|≤L} inside an open ball in the domain. Before translation/scaling, the interpolation basis N_β(u)=Π_j binom(u_j,β_j) consists of degree≤L polynomials with nonzero triangular leading coefficients. Order indices by total degree then any fixed tie order: N_β(α)=0 unless β≤α coordinatewise, diagonal one; for equal degree unequal indices zero. Hence the evaluation matrix is triangular invertible. Affine nonsingular translation/scale preserves polynomial space and unisolvence. If U_c is not open, choose its actual intrinsic feature rank t; e.g. for U_c={(s,s²):s∈R}, monomials u₁^a u₂^b restrict to s^{a+2b}, a+b≤L, all powers 0 through 2L occur. Distinct 2L+1 parameter values suffice by Vandermonde. For finite or arbitrary restricted U_c use its actual feature rank, not ambient binomial count.

Universal sharpness for a fixed nonempty probe set P of deficient feature rank, with e,d≥1 and sufficiently many state variables: a linear functional on W vanishing on span ψ(P) but not W defines polynomial Q(u) of degree≤ed zero on P and nonzero for some admissible u. Use reset f_u(x)=(u^β)_{1≤|β|≤e}, with n=binom(p+e,e)−1 (pad extra state dimensions if desired). This is affine in x with A=0 and control degree≤e. Every monomial u^α through ed factors into at most d monomials of degree≤e, by partitioning its multiset of variable factors into groups of size≤e. Hence Q is H(f_u(x)) for some polynomial H in reset coordinates of degree≤d. Pick x₀=f_v(x) for sampled v∈P. Every probe trajectory has H=0 at every step; some actual one-step action has H≠0. Consequently deficient probes cannot be universally sufficient for these systems. This proves sharp worst-case count for nonempty probes, not necessity for each fixed system, not minimal action count after structure-specific matrix/observability reduction. For e=0 or d=0 the control feature dimension is 1 and any single admissible probe suffices; a constant readout needs no action to evaluate. Empty probes are outside the sharpness statement.

## Worked examples, failures, and standard baseline
* Translation x′=x+u, H=x², real u, x₀=0. L=2, three control samples 0,1,2 span all control features. K(u) in basis (1,x,x²) has rows (1,0,0),(u,1,0),(u²,2u,1). The probe orbit is nonnegative integers, full orbit all real x. Both feature spans are R³. Future rows H(x+u)=x²+2ux+u², plus c, span all three, giving exact two mutable affine coordinates. y=(x,x²), y′=(y₁+u,y₂+2uy₁+u²). One nonlinear coordinate x suffices if readout may square. This is ordinary expansion, with BM's receiver contract determining what must be retained.
* Parabola controls with L=2: (1,u₁,u₂,u₁²,u₁u₂,u₂²) restrict to (1,s,s²,s²,s³,s⁴), rank five, not six. A control-coefficient decomposition may include a nonzero coefficient of u₂−u₁² even though this term disappears on domain. Do not require separate unrestricted coefficient matrices to preserve a domain-specific reachable subspace.
* Sharp missing control: p=1,e=2,d=2, reset x=(u,u²), H=x₂(x₂−6x₁+11)−6x₁. This is u(u−1)(u−2)(u−3), degree four in control, zero at 0,1,2,3, nonzero 24 at 4. Four samples fail, five simplex points suffice in the universal contract. Starting from reset at 0, the deficient sampled receiver falsely reports constant output. The result is algebraically derived, not fitted.
* The constant-control experiment is not the arbitrary-switching contract: a proof of equality under words (u,u,...) does not imply equality for words (u,v,...). Run 586 already gives that witness. If the allowed controls depend on state/history, or are constrained by a shared hidden parameter, this theorem does not authorize arbitrary independent controls. If f is nonlinear in x, this finite-degree lift need not close; see 585. Loss of rank under floating point tolerance is not exact rank.

Standard comparison: ordinary multivariate polynomial interpolation, monomial lifting/Koopman-invariant polynomial coordinates, and finite-dimensional linear reachability/observability/Hankel realization. Prior Runs 586, 593, 596 pin these baselines; do not infer novelty from recombining them. The exact receiver interpretation adds an explicit known-start/full-control contract and sharp counterexample to under-sampling. No performance advantage asserted.

## Replay
Deterministic integer coefficient systems, exact BigInt polynomial multiplication, integer primitive-row elimination (rational rank), not numerical tolerances. Compare finite simplex or parabola probe feature span against expanded control grids, lifted-matrix span, independently calculated forward/backward stage ranks and union ranks, all-state observation spans, actual affine state updates versus lifted products over three-step arbitrary words, and receiver row closure restricted to reachable feature span. For deficient simplex samples omit the top node and evaluate the derived falling-factorial polynomial represented in reset coordinates; test all retained nodes and missing node. Finite checks audit the algebra; universal results above follow from proof. Full raw rows, coefficients, actions and witnesses retained. Seed 599.

## Original runnable program (Node.js)
```js
"use strict";
const full=process.argv.includes("--full"), groups=[];let checks=0;
function ok(b,msg){checks++;if(!b)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
function norm(a){let g=a.reduce(gcd,0n);if(!g)return a;let f=a.find(x=>x!==0n);if(f<0n)g=-g;return a.map(x=>x/g);}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function basis(){let rows=[],piv=[];return {rows,add(v){v=norm(v);for(let i=0;i<rows.length;i++){let p=piv[i],r=rows[i];if(v[p])v=norm(v.map((x,j)=>r[p]*x-v[p]*r[j]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;rows.push(v);piv.push(p);return true;}}}
function rank(vs){let b=basis();for(let v of vs)b.add(v);return b.rows.length;}
function mon(n,d){let a=[];function rec(v,left){if(v.length===n){a.push(v);return;}for(let i=0;i<=left;i++)rec([...v,i],left-i);}rec([],d);return a;}
const key=a=>a.join(","), zero=n=>Array(n).fill(0n);
const feat=(x,ms)=>ms.map(m=>m.reduce((v,k,i)=>v*x[i]**BigInt(k),1n));
const grid=(n,k)=>{let a=[[]];for(let i=0;i<n;i++)a=a.flatMap(v=>Array.from({length:2*k+1},(_,j)=>[...v,BigInt(j-k)]));return a;};
function pmul(a,b,n){let c=new Map;for(let [i,v] of a)for(let [j,w] of b){let k=key(i.split(",").map((x,t)=>+x+ +j.split(",")[t]));c.set(k,(c.get(k)||0n)+v*w);}return c;}
function lift(line,ms){let n=line.length,z=key(Array(n).fill(0)), polys=line.map(l=>new Map([[z,l[0]],...Array.from({length:n},(_,j)=>[key(Array.from({length:n},(_,i)=>i===j?1:0)),l[j+1]])]));return ms.map(m=>{let a=new Map([[z,1n]]);for(let j=0;j<n;j++)for(let t=0;t<m[j];t++)a=pmul(a,polys[j],n);return ms.map(k=>a.get(key(k))||0n);});}
const mv=(K,x)=>K.map(r=>dot(r,x)), vm=(x,K)=>K[0].map((_,j)=>x.reduce((s,v,i)=>s+v*K[i][j],0n));
const seqeq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function forward(K,x){let b=basis();b.add(x);let counts=[1];while(true){let old=b.rows.slice();for(let v of old)for(let M of K)b.add(mv(M,v));counts.push(b.rows.length);if(b.rows.length===old.length)return {U:b.rows,counts};}}
function backward(K,H,U){let b=basis(), rows=[],counts=[];let proj=r=>U.map(v=>dot(r,v));function add(r){if(b.add(proj(r)))rows.push(r);}for(let r of H)add(r);counts.push(rows.length);while(true){let old=rows.slice();for(let r of old)for(let M of K)add(vm(r,M));counts.push(rows.length);if(rows.length===old.length)return {rows,counts};}}
let seed=599;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
function test(n,d,p,e,domain,trial){let M=mon(n,d), C=mon(p,e),D=mon(p,e*d), N=M.length;
let P=domain==="parabola"?Array.from({length:2*e*d+1},(_,i)=>[BigInt(i),BigInt(i*i)]):mon(p,e*d).map(v=>v.map(BigInt));
let X=domain==="parabola"?Array.from({length:2*e*d+3},(_,i)=>{let t=BigInt(i-e*d-1);return[t,t*t]}):grid(p,2);
let all=[...P,...X], coeff=Array.from({length:n},()=>Array.from({length:n+1},()=>C.map(()=>BigInt(rnd(5)-2))));
if(trial===0)coeff=coeff.map((row,i)=>row.map((a,j)=>a.map((v,k)=>i===n-1&&j!==0?0n:(k===0&&j===i+1?1n:k===0||rnd(3)?0n:v))));
let evalF=u=>coeff.map(r=>r.map(a=>dot(a,feat(u,C))));
let KP=P.map(u=>lift(evalF(u),M)), KA=all.map(u=>lift(evalF(u),M));
let fr=rank(P.map(u=>feat(u,D))), ar=rank(all.map(u=>feat(u,D)));
ok(fr===ar&&fr===P.length,"control rank");
let kr=rank(KP.map(k=>k.flat())), kar=rank(KA.map(k=>k.flat()));ok(kr===kar,"matrix span");
let x0=Array.from({length:n},()=>BigInt(rnd(5)-2)), init=feat(x0,M);
for(let u of all){let A=evalF(u),K=lift(A,M);for(let i=0;i<3;i++){let x=Array.from({length:n},()=>BigInt(rnd(7)-3));let y=A.map(r=>dot(r,[1n,...x]));ok(seqeq(feat(y,M),mv(K,feat(x,M))),"direct lift");}}
let c=zero(N);c[0]=1n;let H=[c,M.map(()=>BigInt(rnd(5)-2))];if(trial%3===0)H[1]=M.map((_,i)=>i===N-1?1n:0n);
let Fp=forward(KP,init), Fa=forward(KA,init);
ok(seqeq(Fp.counts,Fa.counts)&&rank([...Fp.U,...Fa.U])===Fp.U.length,"forward");
let Bp=backward(KP,H,Fp.U),Ba=backward(KA,H,Fp.U);
const project=r=>Fp.U.map(v=>dot(r,v));ok(seqeq(Bp.counts,Ba.counts)&&rank([...Bp.rows,...Ba.rows].map(project))===Bp.rows.length,"backward");
let Bglobal=backward(KP,H,Array.from({length:N},(_,i)=>M.map((_,j)=>i===j?1n:0n)));
let BglobalAll=backward(KA,H,Array.from({length:N},(_,i)=>M.map((_,j)=>i===j?1n:0n)));
ok(seqeq(Bglobal.counts,BglobalAll.counts)&&rank([...Bglobal.rows,...BglobalAll.rows])===Bglobal.rows.length,"global");
let receiptUpdates=[];for(let i=0;i<all.length;i++)for(let r of Bp.rows){let next=project(vm(r,KA[i]));ok(rank([...Bp.rows.map(project),next])===Bp.rows.length,"update");receiptUpdates.push(next);}
let itineraries=[];for(let t=0;t<5;t++){let x=x0.slice(),v=init.slice(),word=[];for(let j=0;j<3;j++){let i=rnd(all.length),A=evalF(all[i]);x=A.map(r=>dot(r,[1n,...x]));v=mv(KA[i],v);word.push(i);ok(seqeq(feat(x,M),v),"word");ok(rank([...Fp.U,v])===Fp.U.length,"orbit span");}itineraries.push({word,x,v,outputs:H.map(r=>dot(r,v)),receipt:Bp.rows.map(r=>dot(r,v))});}
groups.push({type:"system",n,d,p,e,domain,trial,monomials:M,controlMonomials:C,degreeBound:e*d,coeff,x0,H,P,extra:X,featureRank:fr,matrixRank:kr,forward:Fp.counts,backward:Bp.counts,global:Bglobal.counts,U:Fp.U,receiptRows:Bp.rows,receiptUpdates,itineraries});
}
for(let n of [1,2,3])for(let d of [1,2,3])for(let p of [1,2])for(let e of [1,2])if(n+d+p+e<=9){for(let trial=0;trial<2;trial++)test(n,d,p,e,"open",trial);if(p===2)test(n,d,p,e,"parabola",1);}
// Sharp deficient simplex: omit the top-degree node alpha; falling-factorial polynomial vanishes on every other simplex node.
for(let p of [1,2,3])for(let e of [1,2])for(let d of [1,2,3]){let D=e*d, alpha=Array(p).fill(0);alpha[0]=D;let P=mon(p,D).filter(m=>key(m)!==key(alpha)).map(x=>x.map(BigInt)), u=alpha.map(BigInt);
let falling=x=>Array.from({length:D},(_,i)=>x-BigInt(i)).reduce((a,b)=>a*b,1n);
let coeff=[1n];for(let k=0;k<D;k++){let next=zero(coeff.length+1);coeff.forEach((c,i)=>{next[i]-=BigInt(k)*c;next[i+1]+=c;});coeff=next;}
let rep=coeff.map((c,k)=>({c,exponents:Array.from({length:d},(_,i)=>Math.min(e,Math.max(0,k-i*e)))}));
let reset=t=>Array.from({length:e+1},(_,i)=>t**BigInt(i));let H=t=>rep.reduce((s,v)=>s+v.c*v.exponents.reduce((a,i)=>a*reset(t)[i],1n),0n);
for(let v of P){ok(falling(v[0])===0n&&H(v[0])===0n,"deficient");}ok(H(u[0])===falling(u[0])&&H(u[0])!==0n,"missing control");
groups.push({type:"deficiency",p,e,d,P,omitted:u,coeff,rep,actualOutput:H(u[0]),sampledOutput:0n});}
const summary={run:599,checks,groups:groups.length,systems:groups.filter(g=>g.type==="system").length,deficiency:groups.filter(g=>g.type==="deficiency").length,reducedMatrix:groups.filter(g=>g.type==="system"&&g.matrixRank<g.featureRank).length,restrictedSavings:groups.filter(g=>g.type==="system"&&g.backward.at(-1)<g.global.at(-1)).length,maxControlRank:Math.max(...groups.filter(g=>g.type==="system").map(g=>g.featureRank)),maxFeatureRank:Math.max(...groups.filter(g=>g.type==="system").map(g=>g.forward.at(-1)))};
console.log(JSON.stringify(full?{summary,groups}:summary,(_,v)=>typeof v==="bigint"?String(v):v));
```

## Original compact result
```json
{"run":599,"checks":18289,"groups":105,"systems":87,"deficiency":18,"reducedMatrix":31,"restrictedSavings":9,"maxControlRank":28,"maxFeatureRank":20}
```
Full mode emits 105 groups and 1177917 ASCII bytes including final newline. No empirical claim.
