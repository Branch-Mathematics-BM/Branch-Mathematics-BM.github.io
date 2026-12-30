# Run 633 — Exact shared-law minimum calibration scale under independently fixed batch modes

## Purpose and source boundary

Run 627 addresses finite fixed-mode uncertainty for one shared-law reading, and Run 630 extends it to multiple batches with separate internally fixed modes, including arbitrarily large minimal conflicts. A practical receiver also needs the minimum tolerance scale that could make every batch compatible with one law. We derive the exact optimization, including a finite rational algorithm for a shared affine line, and test it against an independent fixed-assignment inequality solver and direct native interval admission. This is a scoped convex/disjunctive optimization result. It does not select physical calibration modes, fit observed gravity data or establish a physical law.

## 1. Native calibration budget and exact minimax

Let K be a nonempty compact feasible shared-law moment body (e.g. the compact convex hull of a continuous response F over a compact carrier, when every probability law is allowed). Let g index finitely many nonempty observation batches, each with a finite nonempty mode list J_g. Batch g has observed vector y_g, linear reading map P_g, and a known positive scale factor β_g. For its possible fixed calibration mode j, let U_gj be a full-dimensional compact symmetric convex neighborhood of zero. Its Minkowski gauge is γ_gj(z)=inf{a≥0:z∈a U_gj}; it is finite and continuous, and γ_gj(z)≤a iff z∈a U_gj for a≥0. In detail, symmetry and convexity give homogeneity and the triangle inequality; since a ball of radius ε>0 lies in U_gj, γ_gj(z)≤||z||/ε and |γ_gj(z)−γ_gj(w)|≤γ_gj(z−w). Compactness gives positive definiteness and the closed gauge sublevel, including a=0. These facts use full dimension; singular tolerance bodies need the projection gate of Run 624 and are not silently included here.

A common scale λ≥0 admits a law x iff for every batch g some one mode j satisfies

    y_g−P_g x ∈ λ β_g U_gj.

Mode choice is existential, fixed for that entire batch and independent across batches, while x is one shared law. Define

    f_gj(x)=γ_gj(y_g−P_g x)/β_g,
    f(x)=max_g min_{j∈J_g} f_gj(x).

For each x, simultaneous admission is exactly f(x)≤λ. The sharp least scale is

    λ*=min_{x∈K} f(x)
       =min_{α∈∏_g J_g} min_{x∈K} max_g f_g,α_g(x).

Indeed at fixed x, minimizing the maximum over assignments equals max of individual mode minima: the maximum is at least that quantity for every assignment, and choosing one minimizing mode per batch attains it. The finite assignment minimum and compact-law minimum can be exchanged; both sides minimize the same function over the product. Since finite minima and maxima of continuous functions are continuous, the minimum is attained. The law and its selected mode assignment jointly witness λ*. This does not imply f itself is convex; each fixed-assignment maximum is convex on convex K, while the finite minimum can be nonconvex.

If mode choices must obey a shared calibration label or another coupling constraint, replace the full Cartesian assignment set by the declared allowed assignment set; in that case independently minimizing over each batch may understate the true minimum. A smaller nonempty assignment set can only increase or leave unchanged λ*. Empty allowed assignments are infeasible at every scale. An independent separate-law lower bound is

    max_g min_{x∈K} min_{j∈J_g} f_gj(x) ≤ λ*.

Proof: every shared x has each batch cost at least the corresponding individual optimum, hence its maximum is at least the max of those minima. Equality need not hold. For t∈[0,1] and two single-mode scalar observations seeking t=0 and t=1 with unit widths, both separate minima equal zero but λ*=min max(t,1−t)=1/2 at t=1/2. This is a calibrated incompatibility threshold, not evidence of measurement error or any specific cause.

## 2. Sharp optimum law set and conditional target

At λ* the exact optimum law set is

    C*=∩_g ∪_j {x∈K : f_gj(x)≤λ*}.

Every admitted x has f(x)=λ* by minimality. For a compact augmented moment body K̃=conv{(F(s),H(s))} under the same law assumptions, the sharp optimum target is the union across allowed assignments of projections of

    {(x,h)∈K̃ : f_g,α_g(x)≤λ* for all g}.

Each fixed-assignment set is compact convex and its scalar target projection is a closed interval if nonempty. The union, not merely the minimum-to-maximum interval, is the complete target set under the stipulated optimal scale. We do not infer that physical readings must have the smallest possible calibration scale; the objective is an exact diagnostic assuming the declared scales and laws.

## 3. Exact finite arrangement on a shared affine line

Now restrict K to x=x0+t v for t∈[l,h] (allow l=h), and U_gj to positive axis-aligned rectangular boxes. Include β_g in each width. Each residual coordinate is of the form a_gk t+b_gk, with signs determined by the linear reading and y. The mode cost is

    f_gj(t)=max_k |a_gk t+b_gk|/w_gjk,   w_gjk>0.

Write the 2 primitive affine lines per coordinate and mode as

    ℓ_(g,j,k,±)(t)= ±(a_gk t+b_gk)/w_gjk.

Then f(t)=max_g min_j max_{k,±} ℓ_(g,j,k,±)(t). Let P be the finite list of all such primitive lines (duplicates allowed) and let L=|P|. Construct a set A containing l,h and every crossing of two nonparallel lines lying in [l,h]:

    t_ij=(b_j−b_i)/(a_i−a_j), a_i≠a_j,

where a_i,b_i here are the slope/intercept of primitive line i after scaling. Parallel distinct lines never cross; identical lines represent the same value everywhere. Deduplicate and sort the candidates. Between consecutive distinct candidates the ordering of every primitive value is constant: a difference of affine lines cannot change sign without a zero there. Hence each max/min selector is a fixed primitive line on that open cell (ties between identical lines make no difference), and f is affine there. Max/min of continuous functions is continuous, so the same affine formula extends to the cell endpoints.

Therefore

    λ*=min_{t∈A} f(t).

If l=h only that point is needed. Otherwise every affine cell reaches its minimum at an endpoint, or is constant; no interior strict minimum is missed. The candidate count is at most 2+L(L−1)/2, often much less after dropping exterior points and equal crossings. Evaluating f by its nested finite operations costs O(L) elementary arithmetic comparisons per candidate, so the direct arrangement candidate algorithm uses O(L³) arithmetic operations plus sorting and deduplication. This is an upper bound in an exact arithmetic model, not a bit-complexity, runtime or memory claim. It avoids enumerating the Cartesian set of mode assignments for this one-dimensional box contract; it is not a general higher-dimensional algorithm.

The exact optimum set can be constructed from the arrangement: retain all minimizing points; retain any whole closed cell whose two ends both give λ*, and merge only touching cells/points. This works because f is affine in every such cell and there are no omitted breakpoints. Equivalently use the original mode inequality interval unions at λ*, intersecting across batches as in Run 630. Both methods preserve singleton optima and disconnected optimal sets.

## 4. Independent fixed-assignment minimax via scalar inequalities

For comparison, consider one fixed assignment whose primitive affine lines form a list P_α. At its optimum λ, require for each i that a_i t+b_i≤λ and l≤t≤h. Define I_+={i:a_i>0}, I_-={j:a_j<0}, I_0={k:a_k=0}. Each positive-slope line gives an upper bound on t, each negative-slope line a lower bound; constant lines bound λ. Necessary lower bounds on λ are

    λ≥0;
    λ≥a_i l+b_i for i∈I_+;
    λ≥a_j h+b_j for j∈I_-;
    λ≥b_k for k∈I_0;
    λ≥(a_i b_j−a_j b_i)/(a_i−a_j) for i∈I_+,j∈I_-.

The last bound follows either by eliminating t with a convex combination of opposite slopes or by requiring the lower bound (λ−b_j)/a_j not to exceed the upper bound (λ−b_i)/a_i. The endpoint bounds ensure each positive upper bound is at least l and each negative lower bound at most h. At the maximum of all displayed lower bounds (empty index families contribute none), every lower bound is ≤ every upper bound (including l,h), constants are satisfied, and so an admissible t exists. Therefore the maximum is the exact fixed-assignment optimum λ_α. Its minimizer interval is

    [max(l,(λ_α−b_j)/a_j over j∈I_-),
     min(h,(λ_α−b_i)/a_i over i∈I_+)].

Every t in that interval attains the optimum, because no lower λ is possible. The nonnegative bound is redundant for absolute-value mode gauges but appropriate for the physical scale. With l=h this formula remains valid. Parallel and zero slopes are handled explicitly. The derivation provides an independent exact comparator: enumerate allowed finite assignments, compute each maximum lower bound and interval, take smallest λ_α, and merge intervals of assignments attaining that value. This is independent of the global all-primitive crossing candidate procedure. It can also give individual assignment witnesses useful for diagnosing incompatibility.

The original box inequalities give a third direct feasibility implementation at any λ. For each coordinate enforce |a t+b|≤λw. If a≠0, the allowed interval before clipping is between (-λw−b)/a and (λw−b)/a (reorder for negative a). If a=0, it is the entire carrier iff |b|≤λw, otherwise empty. Intersect coordinates to obtain a mode interval, union modes by batch, then intersect across batches. A coupled assignment set has to be respected rather than using independent batch unions. At λ* this original-instrument operation agrees with the arrangement optimum set. This check does not rely on sampling a grid.

## 5. Worked boundary examples

One shared mean t∈[0,1], residual vector (t,1−t), two full-dimensional symmetric rectangles with widths (2,1) and (1,2). The first gauge is max(t/2,1−t), whose unique minimum equals 1/3 at t=2/3. The second gauge max(t,(1−t)/2) has unique minimum 1/3 at t=1/3. Allowing either internally fixed mode yields λ*=1/3 and exactly two disjoint singleton optima {1/3,2/3}. The midpoint t=1/2 has f=1/2, not 1/3. In a sharp optimum receiver the interval between the extrema is not generally admissible.

Now take two identical-reading batches but swap the mode labels in the second batch. With independent allowed choices both use the preceding low-width/high-width alternatives and the same exact optimum law set. If the model instead requires a matched label across the two batches, each label entails both rectangular gauges simultaneously. Their maximum equals max(t,1−t); the optimum becomes λ_common=1/2, unique t=1/2. Thus one cannot interchange independently fixed and coupled calibration assumptions. This example only illustrates the mathematical consequence of the declared label map, not an inference about physical calibration.

Flat optimum: with one fixed box and residual vector (1,t) on [0,1], unit widths, f=1 throughout. Every t is an optimum. Boundary optimum: residual 2+t on [0,1] with unit width gives λ*=2 at t=0. Exact fit: residual (2t,−3t) on [−1,1] with widths (1,2) has λ*=0 at t=0. The point carrier t=1 is handled without a crossing search. These show why the receiver must return sets (and not just one guessed t) when exact optimum law information matters.

## 6. Verification, comparator and limits

The synthetic program uses signed integer affine residual coefficients, positive integer box widths and rational carrier endpoints. It computes exact BigInt rational arithmetic (normalized numerator and denominator), no floating minimizer or grid inference. It independently compares: (1) all-primitive arrangement with direct native evaluations at every candidate and midpoint-affinity checks, (2) fixed-assignment bound formula and assignment-optimal interval union, and (3) original box inequality interval admission at λ*. It checks separate-law lower bounds and common-label penalties, native equations at all optimum interval endpoints and midpoints, and rejection at a smaller positive scale when λ*>0. The explicit controls include disconnected, flat, boundary, point-carrier, exact-fit and coupled-mode cases. The random fixture generator gives 1–4 batches with 1–3 modes, 1–2 affine residuals per batch, and several canonical two-coordinate response lines. The finite replay checks implementation and examples; the algebraic argument establishes the stated results for all inputs satisfying the contract. Counts describe synthetic fixtures only.

This is ordinary scalar piecewise-affine/disjunctive optimization and interval elimination. The integration into the shared-law response receiver provides a useful exact conditional scale diagnostic, not a claim of new foundational optimization mathematics or superiority over an optimized standard solver. No actual calibrated measurement, physical distribution function, native response writer, dark matter inference, or genuinely held-out velocity curve is supplied. The compact-to-galactic transfer remains open. For a real application, source-pin native affine or actual nonlinear response, error scales and mode couplings before interpreting λ*. Degenerate modes, nonlinear response curves, noncompact carriers and constrained nonconvex law families require explicit additional treatment.

## 7. Reproduction

Save the following program as run633.js and execute with Node.js. The --full switch emits original fixtures, exact rational candidate sets and objective values, every fixed-assignment minimum and optimum interval, the final interval admission and separate/coupled comparisons. Exact rational quantities are serialized as numerator and denominator decimal strings. No personal or external observation data appears.


```js
// Run 633: exact scalar minimax with finite fixed batch modes. Node.js [--full].
let seed=6332026,checks=0,primitiveCount=0,crossings=0,cellChecks=0,assignmentCount=0,pairBounds=0,nativeChecks=0,intervalChecks=0,lowerStrict=0,coupledStrict=0,disconnected=0,plateaus=0,boundary=0,zero=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const Z=R(0),O=R(1),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,lt=(a,b)=>cmp(a,b)<0,le=(a,b)=>cmp(a,b)<=0,eq=(a,b)=>cmp(a,b)===0,abs=a=>R(a[0]<0n?-a[0]:a[0],a[1]),max=(a,b)=>lt(a,b)?b:a,min=(a,b)=>lt(a,b)?a:b,key=a=>a.join('/'),mid=(a,b)=>div(add(a,b),R(2)),at=(l,t)=>add(mul(l.a,t),l.b);
function merge(A){let s=A.filter(x=>x&&le(x[0],x[1])).map(x=>x.slice()).sort((x,y)=>cmp(x[0],y[0])||cmp(x[1],y[1])),out=[];for(let [a,b] of s){if(!out.length||lt(out[out.length-1][1],a))out.push([a,b]);else out[out.length-1][1]=max(out[out.length-1][1],b)}return out}
function meet(A,B){let out=[];for(let x of A)for(let y of B){let a=max(x[0],y[0]),b=min(x[1],y[1]);if(le(a,b))out.push([a,b])}return merge(out)}
function sameSet(A,B){return A.length===B.length&&A.every((x,i)=>eq(x[0],B[i][0])&&eq(x[1],B[i][1]))}
function native(g,w,t){return g.a.reduce((v,a,i)=>max(v,div(abs(add(mul(R(a),t),R(g.b[i]))),R(w[i]))),Z)}
function fNative(G,t){nativeChecks++;return G.reduce((v,g)=>max(v,g.m.map(w=>native(g,w,t)).reduce(min)),Z)}
function lines(g,w){let out=[];for(let i=0;i<g.a.length;i++)for(let s of [-1,1])out.push({a:R(s*g.a[i],w[i]),b:R(s*g.b[i],w[i])});return out}
function Lval(L,t){return L.reduce((v,l)=>max(v,at(l,t)),Z)}
function graph(G){return G.map(g=>g.m.map(w=>lines(g,w)))}
function fLine(L,t){return L.reduce((v,g)=>max(v,g.map(l=>Lval(l,t)).reduce(min)),Z)}
function arrangement(G,l,h){let L=graph(G),P=L.flat(2),X=new Map([[key(l),l],[key(h),h]]);
primitiveCount+=P.length;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=sub(P[i].a,P[j].a);if(eq(a,Z))continue;let t=div(sub(P[j].b,P[i].b),a);if(le(l,t)&&le(t,h)){crossings++;X.set(key(t),t)}}
let cuts=[...X.values()].sort(cmp),V=cuts.map(t=>{let v=fLine(L,t);ok(eq(v,fNative(G,t)),'native value at crossing');return v}),lambda=V.reduce(min),sol=[];
for(let i=0;i<cuts.length;i++){if(eq(V[i],lambda))sol.push([cuts[i],cuts[i]]);if(i+1<cuts.length){let t=mid(cuts[i],cuts[i+1]),v=fNative(G,t);ok(eq(v,mid(V[i],V[i+1])),'piecewise affine cell');cellChecks++;if(eq(V[i],lambda)&&eq(V[i+1],lambda))sol.push([cuts[i],cuts[i+1]])}}
return {lambda,sol:merge(sol),cuts,V}
}
// Independent fixed-assignment minimax using lower bounds from all slopes and opposite slope pairs.
function fixed(L,l,h){let lambda=Z,up=[],down=[];for(let p of L){if(lt(Z,p.a)){lambda=max(lambda,at(p,l));up.push(p)}else if(lt(p.a,Z)){lambda=max(lambda,at(p,h));down.push(p)}else lambda=max(lambda,p.b)}
for(let a of up)for(let b of down){let v=div(sub(mul(a.a,b.b),mul(b.a,a.b)),sub(a.a,b.a));lambda=max(lambda,v);pairBounds++}
let lo=l,hi=h;for(let p of L){if(lt(Z,p.a))hi=min(hi,div(sub(lambda,p.b),p.a));else if(lt(p.a,Z))lo=max(lo,div(sub(lambda,p.b),p.a));else ok(le(p.b,lambda),'constant bound')}
ok(le(lo,hi),'fixed assignment bound attained');for(let t of [lo,hi])ok(eq(Lval(L,t),lambda),'fixed optimum attained');return {lambda,sol:[[lo,hi]]}
}
function assignments(G,l,h){let L=graph(G),rows=[];function visit(i,w,P){if(i===G.length){assignmentCount++;let x=fixed(P,l,h);rows.push({w,...x});return}for(let j=0;j<L[i].length;j++)visit(i+1,[...w,j],[...P,...L[i][j]])}visit(0,[],[]);let lambda=rows.map(r=>r.lambda).reduce(min),sol=merge(rows.filter(r=>eq(r.lambda,lambda)).flatMap(r=>r.sol));let coupled=rows.filter(r=>r.w.every(j=>j===r.w[0])),common=coupled.map(r=>r.lambda).reduce(min);
return {lambda,sol,common,rows}
}
// Native inequalities for lambda: |a_i t+b_i| <= lambda*w_i.
function nativeInterval(g,w,lambda,l,h){let lo=l,hi=h;for(let i=0;i<g.a.length;i++){let a=R(g.a[i]),b=R(g.b[i]),c=mul(lambda,R(w[i]));if(eq(a,Z)){if(lt(c,abs(b)))return null;continue}let v=div(sub(sub(Z,c),b),a),u=div(sub(c,b),a);lo=max(lo,min(v,u));hi=min(hi,max(v,u));if(lt(hi,lo))return null}return [lo,hi]}
function admission(G,lambda,l,h){let S=[[l,h]];for(let g of G){S=meet(S,merge(g.m.map(w=>nativeInterval(g,w,lambda,l,h))));intervalChecks++}return S}
let fixtures=[
{name:'shared law strict local bound',l:0,h:1,G:[{a:[1],b:[0],m:[[1]]},{a:[1],b:[-1],m:[[1]]}]},
{name:'disconnected optimal modes',l:0,h:1,G:[{a:[1,-1],b:[0,1],m:[[2,1],[1,2]]}]},
{name:'coupled mode penalty',l:0,h:1,G:[{a:[1,-1],b:[0,1],m:[[2,1],[1,2]]},{a:[1,-1],b:[0,1],m:[[1,2],[2,1]]}]},
{name:'flat optimum',l:0,h:1,G:[{a:[0,1],b:[1,0],m:[[1,1]]}]},
{name:'boundary optimum',l:0,h:1,G:[{a:[1],b:[2],m:[[1]]}]},
{name:'exact fit',l:-1,h:1,G:[{a:[2,-3],b:[0,0],m:[[1,2]]}]},
{name:'point carrier',l:1,h:1,G:[{a:[1,-1],b:[0,1],m:[[1,1],[2,2]]}]}
];
for(let i=0;i<126;i++){let G=[],n=1+rnd(4);for(let g=0;g<n;g++){let d=1+rnd(2),m=1+rnd(3),a=Array.from({length:d},()=>rnd(9)-4),b=Array.from({length:d},()=>rnd(9)-4);if(i%5===0){a=[1,-1];b=[0,1];d=2}G.push({a,b,m:Array.from({length:m},()=>Array.from({length:d},()=>1+rnd(6)))})}fixtures.push({name:'seed '+i,l:i%4===0?-2:0,h:i%4===0?2:1,G})}
let full=[];
for(let f of fixtures){let l=R(f.l),h=R(f.h),A=arrangement(f.G,l,h),B=assignments(f.G,l,h),S=admission(f.G,A.lambda,l,h);ok(eq(A.lambda,B.lambda)&&sameSet(A.sol,B.sol)&&sameSet(A.sol,S),'three optimal solvers');
let local=f.G.map(g=>g.m.map(w=>fixed(lines(g,w),l,h).lambda).reduce(min)).reduce(max);ok(le(local,A.lambda)&&le(A.lambda,B.common),'bound ordering');if(lt(local,A.lambda))lowerStrict++;if(lt(A.lambda,B.common))coupledStrict++;if(A.sol.length>1)disconnected++;if(A.sol.some(([v,w])=>lt(v,w)))plateaus++;if(A.sol.some(([v,w])=>eq(v,l)||eq(w,h)))boundary++;if(eq(A.lambda,Z))zero++;
for(let [a,b] of A.sol)for(let t of [a,mid(a,b),b])ok(eq(fNative(f.G,t),A.lambda),'native minimizer');
if(lt(Z,A.lambda)){let below=div(A.lambda,R(2));ok(!admission(f.G,below,l,h).length,'strict lower-scale reject')}
full.push({...f,A,B,S,local})
}
ok(eq(full[0].A.lambda,R(1,2))&&eq(full[0].local,Z),'shared law');
ok(eq(full[1].A.lambda,R(1,3))&&sameSet(full[1].A.sol,[[R(1,3),R(1,3)],[R(2,3),R(2,3)]]),'separated optimizers');
ok(eq(full[2].A.lambda,R(1,3))&&eq(full[2].B.common,R(1,2)),'coupling gap');
ok(sameSet(full[3].A.sol,[[Z,O]])&&eq(full[3].A.lambda,O),'flat');
const compact={run:633,seed:6332026,fixtures:fixtures.length,checks,primitiveCount,crossings,cellChecks,assignmentCount,pairBounds,nativeChecks,intervalChecks,lowerStrict,coupledStrict,disconnected,plateaus,boundary,zero,controls:full.slice(0,7).map(f=>({name:f.name,lambda:key(f.A.lambda),sol:f.A.sol.map(x=>x.map(key)),local:key(f.local),common:key(f.B.common)}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

```

## Original compact result

```json
{"run":633,"seed":6332026,"fixtures":133,"checks":10456,"primitiveCount":2136,"crossings":11928,"cellChecks":1509,"assignmentCount":1148,"pairBounds":35872,"nativeChecks":3565,"intervalChecks":632,"lowerStrict":35,"coupledStrict":46,"disconnected":5,"plateaus":11,"boundary":61,"zero":10,"controls":[{"name":"shared law strict local bound","lambda":"1/2","sol":[["1/2","1/2"]],"local":"0/1","common":"1/2"},{"name":"disconnected optimal modes","lambda":"1/3","sol":[["1/3","1/3"],["2/3","2/3"]],"local":"1/3","common":"1/3"},{"name":"coupled mode penalty","lambda":"1/3","sol":[["1/3","1/3"],["2/3","2/3"]],"local":"1/3","common":"1/2"},{"name":"flat optimum","lambda":"1/1","sol":[["0/1","1/1"]],"local":"1/1","common":"1/1"},{"name":"boundary optimum","lambda":"2/1","sol":[["0/1","0/1"]],"local":"2/1","common":"2/1"},{"name":"exact fit","lambda":"0/1","sol":[["0/1","0/1"]],"local":"0/1","common":"0/1"},{"name":"point carrier","lambda":"1/2","sol":[["1/1","1/1"]],"local":"1/2","common":"1/2"}]}
```
