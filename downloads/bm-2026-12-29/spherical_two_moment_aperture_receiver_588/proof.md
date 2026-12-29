# Run 588 — Two independent exterior moments: sharp finite-aperture spherical stress and force bounds
Date: 2026-12-29 UTC. Status: analytic proof, exact rational envelope tests and separately labeled floating uniform-kernel evaluation. Conventional isotropic Abel/Jeans moment reconstruction only; no new physical gravity law.

## Why and source lock
Run 584 showed that knowing a finite aperture and one independent outer integrated pressure does not fix the missing spherical stress tail. If a second independent exterior moment were measured, what precisely could it force? Derive the sharp extrema and their simultaneous compatibility, not a fit to desired acceleration. Use the classical spherical projection/Jeans framework as in Runs 581/584 and Cappellari (2015), https://arxiv.org/abs/1504.05533. The SHGD native source readiness gate remains closed: no native independent writer/H, compact-to-galactic transfer, relativistic field closure or unused target velocities supplied. AeST remains a comparison candidate, not foundation.

## 1. Observations, support and two exterior moments
Spherical, stationary, nonrotating isotropic tracer, known matched positive density ν(r) wherever force is discussed. Intrinsic stress p=ν σ_r², all three matched projected stresses coincide with P(R)=2∫_R^∞ p(r)r dr/√(r²−R²). Do not substitute normalized dispersion without matched surface density. Known nonincreasing positive aperture profile through A, P_A>0. Unknown monotone exterior drop profile supported at projected radii A≤R≤B, B>A finite and independently known, tending to zero beyond B. Write a=A²,b=B²,h=r²<a. In relaxed drop class, μ probability on [a,b] of squared drop locations S, P(R)=P_A Pr(S>R²) for R>A. Endpoint atom at A denotes a jump just beyond measured boundary, and smooth support restrictions are considered separately. Run 584 derives by direct step projection and Tonelli:
p_tail=(P_A/π) E F_h, F_h=(S−h)^−1/2,
p'_tail=(P_A r/π) E G_h, G_h=(S−h)^−3/2.
Add p_in=−(1/π)∫_r^A P'(R)/√(R²−r²)dR. For nonincreasing aperture, inverse stress is nonnegative. This is not a guarantee of nonnegative phase-space distribution, equilibrium, physical mass profile, or attractive force.

Two independent outer measurements:
J_1=∫_A^B 2R P(R)dR=P_A E(S−a),
J_2=∫_A^B 4R(R²−a)P(R)dR=P_A E[(S−a)²].
The second identity follows with u=R², 4R dR=2du and nonnegative layer-cake ∫_a^b 2(u−a) 1_{S>u}du=(S−a)². The first is analogous. Thus m=E S=a+J_1/P_A, v=Var S=J_2/P_A−(J_1/P_A)², with dimensions length² and length⁴ respectively. The integral weights must be independently measured outside A; one cannot infer them from the known aperture or adjust them to match a preferred force.

## 2. Exact feasible moment region and extremal measures
For probability on [a,b], a≤m≤b. Variance v≥0. Since (S−a)(b−S)≥0, its expectation is (m−a)(b−m)−v≥0. Hence 0≤v≤vmax=(m−a)(b−m). Conversely for m interior, mix δ_m (variance 0) with the unique endpoint law of mean m (variance vmax); mixing preserves mean and yields every variance in between. At m=a or b the only mean-compatible distribution is that endpoint. At v=0 only δ_m; at v=vmax only endpoint mixture. These are necessary and sufficient for the relaxed positive drop class, not sufficient for physical phase-space equilibrium.

For a<m<b and 0<v<vmax, put
t=m+v/(m−a), s=m−v/(b−m).
Then a<s<m<t<b. Define
μ_U=((t−m)/(t−a)) δ_a + ((m−a)/(t−a)) δ_t,
μ_L=((b−m)/(b−s)) δ_s + ((m−s)/(b−s)) δ_b.
Both have probability one and mean m by direct substitution. For any two-point law at l≤m≤r with these mean weights, variance=(m−l)(r−m), hence both have variance v. At v=0, both collapse to δ_m, and at vmax both reduce to the same endpoint mixture. These elementary facts predate the numerical replay.

## 3. Sharp upper and lower bounds via quadratic Hermite certificates
Let K∈C³([a,b]) with K'''<0 (strict). Let q_U be the polynomial of degree≤2 matching K(a), K(t), K'(t):
q_U(x)=K(t)+K'(t)(x−t)+c_U(x−t)²,
c_U=[K(a)−K(t)−K'(t)(a−t)]/(a−t)².
There is a unique coefficient since a≠t. For x≠a,t, subtract q_U from K and subtract C(z−a)(z−t)² with C chosen so the expression vanishes also at z=x. It has zeros at a,t,x with the zero t of multiplicity at least two. Repeated Rolle gives an interior ξ between these points where its third derivative vanishes, whence C=K'''(ξ)/6. Therefore
K(x)−q_U(x)=(K'''(ξ)/6)(x−a)(x−t)²≤0,
strict except at a,t. Similarly q_L matches K(b),K(s),K'(s), and
K(x)−q_L(x)=(K'''(η)/6)(x−b)(x−s)²≥0,
strict except at s,b. Endpoints and repeated nodes are exact by construction. Taking expectations, E q_U and E q_L depend only on m and M2=m²+v. They equal the respective expectations for μ_U and μ_L, where the interpolants equal K on their support. Thus for every admissible μ,
E_{μ_L} K ≤ E_μ K ≤ E_{μ_U} K.
Equality forces support on the matching pair because the integrand gap is strictly positive elsewhere, and the mean then fixes weights. Hence unique extrema for interior moment case. Both endpoints attained in relaxed class. Every intermediate scalar value attained by mixing μ_L and μ_U, since they share the moments. For K''' positive the inequalities reverse; if merely nonpositive, sharp values still hold but uniqueness need not. This is an ordinary third-convex-order/Hermite moment result; not claimed new.

For K_h(S)=(S−h)^−α, α>0, K'''=−α(α+1)(α+2)(S−h)^−α−3<0. The same μ_L and μ_U therefore optimize ALL radii h<a and ALL positive powers α, including F_h, G_h, and higher h-derivative kernels: ∂_h^j F_h=(1/2)_j(S−h)^−1/2−j with positive rising factorial. Derivatives in h are meant here; general mixed signs in arbitrary coordinate combinations are not automatically covered. At any inner r>0, p'_tail also has a positive r factor. If the exact upper at one radius is required, the common μ is μ_U, so every other nondegenerate tail kernel is at its upper, not lower, value. This rejects rectangular independent-extreme combinations. No claim that the whole joint feasible set is characterized by those scalar inequalities.

## 4. How a second moment narrows the Run 584 envelope
For fixed m, v rises from 0 to vmax. For strictly convex K with K'''<0, upper E_{μ_U}K=K(a)+(m−a)[K(t)−K(a)]/(t−a), where t increases with v; the chord slope from a strictly increases. Lower E_{μ_L}K=K(b)−(b−m)[K(b)−K(s)]/(b−s), and s decreases as v rises; strict convexity makes the chord slope to b strictly decrease, so this lower increases as well. Both equal K(m) at v=0, both equal the endpoint chord at vmax. For fixed strictly intermediate v each lies strictly between the old Jensen and chord bounds. Hence the new nondegenerate interval is a strict subset of the old mean-only interval. If only an independently justified variance interval v_min≤v≤v_max' is known within feasibility, then union of the fixed-v families has exact lower E_{μ_L(v_min)}K and upper E_{μ_U(v_max')}K, directly by these monotonicities; do not impose a variance estimate as an equality unless measured. The case of no finite support B is not covered by this two-endpoint argument.

## 5. Transfer to ordinary isotropic Jeans force
For known ν>0 and differentiable p_in, g=−p'(r)/ν (positive inward). Thus
g_min=−p'_in/ν−(P_A r/(πν)) E_{μ_U}G_h,
g_max=−p'_in/ν−(P_A r/(πν)) E_{μ_L}G_h.
The order reverses since coefficient is negative, r>0. At center r=0 the tail derivative vanishes. The upper-tail law minimizes inferred g simultaneously at every such radius; no independent per-radius choosing. If an attractive model is required, g_max<0 excludes all completions at that radius under the stated moment assumptions, but g_max≥0 alone is not a global equilibrium witness. Equality g_max=0 only admits a marginal nonnegative sign at that radius. The shape of actual mass and kinetic distribution remains separate.

## 6. Explicit same-aperture, same-two-moments counterexample
Choose numerical units A²=2, B²=26, h=r²=1, P_A=1, aperture P(R)=1+C(2−R²) for R≤A, C>0. m=8, v=54, vmax=108; t=17,s=5. J_1=6,J_2=90. Two extremal laws are μ_U=(3/5)δ_2+(2/5)δ_17; μ_L=(6/7)δ_5+(1/7)δ_26. The two moment pairs are exactly equal. Their F_h and G_h can be evaluated with integral square roots since S−h∈{1,4,16,25}. Specifically E_U G=97/160, E_L G=3/28+1/875=379/3500. The aperture inverse is p_in=(2C/π)√(2−r²), p'_in=−2Cr/(π√(2−r²)). At r=1, πνg/r=2C−E G.
For C=1/10, g_min scaled equals −13/32 and g_max equals 321/3500, opposite signs even with TWO external moments. For C=1/2 both scaled forces inward and unequal 63/160 vs 3121/3500. The inverse pressures are nonnegative by the positive drop construction, since the aperture also decreases. The example is a receiver ambiguity within a relaxed stress completion class; it is not a counterexample consisting of two verified globally self-consistent galaxies, nor evidence for actual repulsive gravity or a new halo.
Second moment is genuinely informative: Run584 mean-only bounds at m=8 are K(8) vs endpoint-mixture; the intermediate-variance extrema give stricter endpoints, but not uniqueness. Specifying more independent moments can further narrow the receiver and may change the sign test.

## 7. Smooth completions with exactly the same moments
The endpoint atoms represent outer limiting jumps; for strict support interior and smoothness, approximate them without changing either moment. Let a_e=a+2ε, b_e=b−2ε. Pick a symmetric smooth probability density supported on [−ε,ε], mean zero and variance σ²_ε∈(0,ε²). For upper choose center a_e and t_e=m+(v−σ²_ε)/(m−a_e); lower choose b_e and s_e=m−(v−σ²_ε)/(b_e−m). For sufficiently small ε, m lies between the two centers, both centers' neighborhoods are inside (a,b), and v−σ²_ε>0. Use their two-point mean weights and convolve each atom with the same symmetric bump. Mixture mean stays m; variance of independent sum equals center variance plus σ²_ε=v. These smooth interior laws converge weakly to μ_U/μ_L and K_h is continuous bounded at fixed h<a, hence expectations converge. For v=0 or vmax, smooth exact laws are generally impossible because uniqueness forces atoms; do not assert smooth feasibility there. For strict interior v this proves the sharp limiting bounds and persistence of strict opposite or unequal force signs in the example. Aperture derivative need not match exterior derivative at A in this construction; if global higher smoothness across A is demanded, it is an extra constraint. Exterior P is smooth on R>A and continuous at A.

## 8. Reproducible tests, comparison and limits
Exact rational family: choose four squared radii a<s<t<b from S=1+j² for j=1..9, m=(b s−a t)/(b+s−a−t), v=(m−a)(t−m). Then v=(m−s)(b−m), so both extremal sets have the same rational moments. For each contract, derive all feasible three-atom probabilities on the squared-offset grid by independent moment solution w_i=[M2−(x_j+x_l)m+x_jx_l]/[(x_i−x_j)(x_i−x_l)]. Check upper/lower Hermite polynomial at every grid point, exact expectation including equality support condition, all feasible triples, mixtures, and an explicit four-atom mixture; verify J_1,J_2 by integrating the piecewise constant survival function rather than simply reusing moment identity. Use kernels α=1/2,3/2,5/2 with rational values and derivatives. For uniform continuous approximations, use half-width ε, variance ε²/3, exact center and weight adjustment. Direct independent piecewise linear survival integration verifies both moment integrals in rational arithmetic. Floating stable expressions evaluate uniform F,G and (S−h)^−5/2: for u=√(L−h),w=√(R−h), means 2/(u+w),2/[uw(u+w)],2(u²+uw+w²)/[3u³w³(u+w)], respectively. Floating envelope tests are not interval proofs. Smooth bump feasibility follows from the proof above, not the numeric uniform test.
Classical comparisons: Cappellari projection https://arxiv.org/abs/1504.05533; Denuit/Lefèvre/Shaked On the Theory of High Convexity Stochastic Orders, https://doi.org/10.1016/S0167-7152(99)00166-2, and On s-convex Approximations https://www.cambridge.org/core/journals/advances-in-applied-probability/article/abs/on-sconvex-approximations/7BAE60A5FD69EC39FF11E71F5FA7E60F. The moment extremum and Hermite technique are established mathematics; the engineering application here is explicit receiver and force intervals for missing exterior projected stress. No observational data, physically inferred moments, nonlinear field validation, or claim of novelty.

## Original runnable program
```js
// Run 588: exact two-moment finite-aperture kernel envelopes and uniform approximations.
// node run588.js [--full], no dependencies.
let assertions=0;const groups=[];function ck(v){assertions++;if(!v)throw Error('assertion '+assertions)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>le(a,b)&&!le(b,a),eq=(a,b)=>le(a,b)&&le(b,a),sum=a=>a.reduce(plus,Q(0)),str=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]);const zero=Q(0),one=Q(1),two=Q(2);
const expectation=(law,k)=>sum(law.map(([x,w])=>mul(w,k(x))));
const moments=law=>[expectation(law,x=>one),expectation(law,x=>x),expectation(law,sq)];
function mix2(l,r,m){return [[l,div(sub(r,m),sub(r,l))],[r,div(sub(m,l),sub(r,l))]]}
function trio(xs,m,M2){return xs.map((x,i)=>{let [y,z]=xs.filter((_,j)=>j!==i);let w=div(plus(sub(M2,mul(plus(y,z),m)),mul(y,z)),mul(sub(x,y),sub(x,z)));return [x,w]})}
function* comb(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield* comb(a,k-1,j+1,p.concat([a[j]]))}
const lawstr=l=>l.map(([s,w])=>[str(s),str(w)]);
const h=Q(1),roots=Array.from({length:9},(_,i)=>i+1),S=r=>Q(1+r*r);
const rootmap=new Map(roots.map(r=>[str(S(r)),r]));
const K=(s,k)=>Q(1,BigInt(rootmap.get(str(s)))**BigInt(k));
const Kp=(s,k)=>mul(Q(-k,2),K(s,k+2));
function hermite(s,a,t,k){let z=sub(s,t),l=sub(a,t),v=K(t,k),d=Kp(t,k);let c=div(sub(sub(K(a,k),v),mul(d,l)),sq(l));return plus(plus(v,mul(d,z)),mul(c,sq(z)))}
function pointLayer(law,a,b){let nodes=[a,...law.map(x=>x[0]),b].sort((x,y)=>num(x)-num(y)).filter((x,i,z)=>i===0||!eq(x,z[i-1]));let I=zero,J=zero;for(let j=0;j+1<nodes.length;j++){let l=nodes[j],r=nodes[j+1],p=expectation(law,s=>lt(l,s)?one:zero);I=plus(I,mul(p,sub(r,l)));J=plus(J,mul(p,sub(sq(sub(r,a)),sq(sub(l,a)))))}return [I,J]}
let contracts=0,triples=0,mixes=0,hermiteChecks=0,layerChecks=0;
for(const [A,L,T,B] of comb(roots,4)){let a=S(A),s=S(L),t=S(T),b=S(B),m=div(sub(mul(b,s),mul(a,t)),sub(plus(b,s),plus(a,t))),v=mul(sub(m,a),sub(t,m)),M2=plus(sq(m),v);
ck(lt(s,m)&&lt(m,t)&&lt(zero,v)&&lt(v,mul(sub(m,a),sub(b,m))));ck(eq(v,mul(sub(m,s),sub(b,m))));
let U=mix2(a,t,m),D=mix2(s,b,m);
for(let law of [U,D]){let z=moments(law);ck(eq(z[0],one)&&eq(z[1],m)&&eq(z[2],M2));let J=pointLayer(law,a,b);ck(eq(J[0],sub(m,a)));ck(eq(J[1],plus(v,sq(sub(m,a)))));layerChecks++}
let bounds=[1,3,5].map(k=>[expectation(D,x=>K(x,k)),expectation(U,x=>K(x,k))]);
for(let [i,k] of [1,3,5].entries()){ck(lt(bounds[i][0],bounds[i][1]));for(let r=A;r<=B;r++){let x=S(r),lo=hermite(x,b,s,k),hi=hermite(x,a,t,k),val=K(x,k);ck(le(lo,val)&&le(val,hi));ck(eq(lo,val)===(r===L||r===B));ck(eq(hi,val)===(r===A||r===T));hermiteChecks++}}
const laws=[],records=[];
function evaluate(law,tag){let z=moments(law);ck(eq(z[0],one)&&eq(z[1],m)&&eq(z[2],M2));let values=[1,3,5].map((k,i)=>{let val=expectation(law,x=>K(x,k));let lo=expectation(law,x=>hermite(x,b,s,k)),hi=expectation(law,x=>hermite(x,a,t,k));ck(eq(lo,bounds[i][0])&&eq(hi,bounds[i][1]));ck(le(lo,val)&&le(val,hi));let lowerOnly=law.every(([x,w])=>eq(w,zero)||eq(x,s)||eq(x,b)),upperOnly=law.every(([x,w])=>eq(w,zero)||eq(x,a)||eq(x,t));ck(eq(lo,val)===lowerOnly);ck(eq(hi,val)===upperOnly);return str(val)});let J=pointLayer(law,a,b);ck(eq(J[0],sub(m,a))&&eq(J[1],plus(v,sq(sub(m,a)))));layerChecks++;records.push({tag,law:lawstr(law),values,J:J.map(str)})}
for(const rr of comb(roots.filter(r=>A<=r&&r<=B),3)){let law=trio(rr.map(S),m,M2);if(law.every(([,w])=>le(zero,w))){laws.push(law);evaluate(law,'three-atom');triples++}}
for(let j=0;j<laws.length;j++){let p=laws[j],q=laws[(j*7+3)%laws.length];let law=[...p.map(([x,w])=>[x,mul(w,Q(2,5))]),...q.map(([x,w])=>[x,mul(w,Q(3,5))])];evaluate(law,'mixture');mixes++}
let witness=[...U.map(([x,w])=>[x,mul(w,Q(2,5))]),...D.map(([x,w])=>[x,mul(w,Q(3,5))])];evaluate(witness,'four-atom');mixes++;
groups.push({type:'exact',A,L,T,B,m:str(m),v:str(v),lower:lawstr(D),upper:lawstr(U),bounds:bounds.map(p=>p.map(str)),records});contracts++;
}
// Uniform bumps: replace two atoms by symmetric uniform drops of half-width eps,
// with variance v-eps^2/3 in the atom centers; enforce mean/variance exactly.
let bumps=0,maxMomentError=0,bumpRows=[];
function integrateUniformLayer(law,a,b){let nodes=[a,b,...law.flatMap(([c,w,e])=>[sub(c,e),plus(c,e)])].sort((x,y)=>num(x)-num(y)).filter((x,i,z)=>i===0||!eq(x,z[i-1]));
function surv(x){return sum(law.map(([c,w,e])=>{let l=sub(c,e),r=plus(c,e);return mul(w,le(x,l)?one:le(r,x)?zero:div(sub(r,x),mul(two,e)))}))}
let I=zero,J=zero;for(let j=0;j+1<nodes.length;j++){let l=nodes[j],r=nodes[j+1],d=sub(r,l),p=surv(l),q=surv(r);I=plus(I,mul(d,div(plus(p,q),two)));let term=mul(d,mul(sub(l,a),plus(p,q)));let t=div(mul(sq(d),plus(p,mul(two,q))),Q(3));J=plus(J,plus(term,t))}return [I,J]}
function approxK(c,e,k){let l=num(sub(c,e))-1,r=num(plus(c,e))-1,u=Math.sqrt(l),v=Math.sqrt(r);if(k===1)return 2/(u+v);if(k===3)return 2/(u*v*(u+v));return 2*(u*u+u*v+v*v)/(3*u**3*v**3*(u+v))}
for(const [A,L,T,B] of comb(roots,4)){let a=S(A),s=S(L),t=S(T),b=S(B),m=div(sub(mul(b,s),mul(a,t)),sub(plus(b,s),plus(a,t))),v=mul(sub(m,a),sub(t,m)),M2=plus(sq(m),v);
for(let side of ['upper','lower'])for(let den of [100,1000]){let e=Q(1,den),sig=div(sq(e),Q(3)),vc=sub(v,sig),left=side==='upper'?plus(a,mul(two,e)):sub(m,div(vc,sub(sub(b,mul(two,e)),m))),right=side==='lower'?sub(b,mul(two,e)):plus(m,div(vc,sub(m,left)));if(!lt(left,m)||!lt(m,right)||!le(a,sub(left,e))||!le(plus(right,e),b))continue;
let law=mix2(left,right,m).map(([c,w])=>[c,w,e]);let center=law.map(([c,w])=>[c,w]);let z=moments(center);ck(eq(z[0],one)&&eq(z[1],m)&&eq(plus(z[2],sig),M2));let J=integrateUniformLayer(law,a,b);ck(eq(J[0],sub(m,a))&&eq(J[1],plus(v,sq(sub(m,a)))));
let vals=[1,3,5].map(k=>law.reduce((acc,[c,w,e])=>acc+num(w)*approxK(c,e,k),0));let lows=[1,3,5].map(k=>num(expectation(mix2(s,b,m),x=>K(x,k)))),highs=[1,3,5].map(k=>num(expectation(mix2(a,t,m),x=>K(x,k))));vals.forEach((z,i)=>ck(z>=lows[i]-1e-12&&z<=highs[i]+1e-12));bumps++;bumpRows.push({A,L,T,B,side,den,law:law.map(x=>x.map(str)),J:J.map(str),vals,lows,highs});
}}groups.push({type:'uniform-bumps',bumpRows});
const a=Q(2),b=Q(26),m=Q(8),v=Q(54),U=mix2(a,Q(17),m),D=mix2(Q(5),b,m);
const Uval=expectation(U,x=>K(x,3)),Dval=expectation(D,x=>K(x,3));ck(eq(Uval,Q(97,160)));ck(eq(Dval,plus(Q(3,28),Q(1,875))));const forces=[Q(1,10),Q(1,2)].map(C=>({C:str(C),lower:str(sub(mul(two,C),Uval)),upper:str(sub(mul(two,C),Dval))}));ck(lt(sub(Q(1,5),Uval),zero)&&lt(zero,sub(Q(1,5),Dval)));ck(lt(zero,sub(one,Uval))&&lt(sub(one,Uval),sub(one,Dval)));groups.push({type:'force-witness',a:str(a),b:str(b),m:str(m),v:str(v),J1:str(sub(m,a)),J2:str(plus(v,sq(sub(m,a)))),upper:lawstr(U),lower:lawstr(D),Gupper:str(Uval),Glower:str(Dval),forces});
const compact={run:588,assertions,groups:groups.length,contracts,triples,mixes,hermiteChecks,layerChecks,bumps,forces,scope:'conventional isotropic Abel/Jeans, fixed finite support and two outer moments; not physical equilibrium or native halo validation'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
```

## Original compact result
```json
{"run":588,"assertions":69892,"groups":128,"contracts":126,"triples":2010,"mixes":2136,"hermiteChecks":2646,"layerChecks":4398,"bumps":504,"forces":[{"C":"1/10","lower":"-13/32","upper":"321/3500"},{"C":"1/2","lower":"63/160","upper":"3121/3500"}],"scope":"conventional isotropic Abel/Jeans, fixed finite support and two outer moments; not physical equilibrium or native halo validation"}
```
Full mode regenerates 128 groups and 950939 ASCII bytes including terminal newline. 69892 assertions include exact and numerical tasks: 126 moment contracts, 2010 feasible triples, 2136 mixtures, 2646 Hermite point checks, 4398 exact point-law layer integrations, and 504 uniform bump approximations with exact moment integrations and floating kernel evaluations.