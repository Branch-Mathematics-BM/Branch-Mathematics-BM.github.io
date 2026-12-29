# Run 565 — Exact shared-resource interval receivers
Date 2026-12-29 UTC. Edition 5.8, chapter 58. Verified mathematics and reproducible synthetic replay; staged for next daily website release.

## Why
Run 564 characterized independent finite interval-response Trees by canonical directional mass. It expressly does not authorize an independent merge once resource consumption couples Branches. Here derive an exact receiver for one shared additive resource, not another arbitrary bit label. Distinguish an exact expenditure from a capacity ceiling; determine which representation is necessary across *all* future budgets, including what can be omitted safely. Source contract: frozen BM V1 §§2–6,9,22, Passport typed receipts, Run 564. Standard optimization baseline: fractional knapsack, e.g. Jessica Su, Stanford CS161 Lecture 13 https://web.stanford.edu/class/archive/cs/cs161/cs161.1168/lecture13.pdf and MIT 6.046J 2015 problem set 9 solutions https://live.ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/ff14ef9418b742bf99cfa9f52c6accd7_MIT6_046JS15_pset9sols.pdf. No novelty claim to greedy sorting or convex geometry; the contract-specific synthesis gives exact canonical receiver and boundary. No observational data, latency benchmark, or physical conclusion.

## 1. Definitions and one-budget support theorem
Let V=(v_i) in R^d, p in R^d, costs a_i>0, independent continuous settings t_i∈[0,1]. A=Σ a_i, output y=p+Σ v_i t_i, consumed resource q=Σ a_i t_i. Exact output M_b={y:q=b}; cap output N_b={y:q≤b}. M_b nonempty iff 0≤b≤A: choose t_i=b/A for A>0, including endpoints; empty family A=0 admits b=0 only. N_b nonempty iff b≥0, since t=0 always allowed. For feasible b, both are compact convex as linear images of compact convex slices. Therefore all signed support values determine admissibility exactly, not merely coordinate ranges. For infeasible b report empty, not support equal to zero.

For λ∈R^d, define q_i=λ·v_i, scores s_i=q_i/a_i, allocated resource x_i=a_i t_i. Then maximize λ·p+Σ s_i x_i with 0≤x_i≤a_i and Σ x_i=b. Sort indices with s_(1)≥…≥s_(n), fill x_(i)=min(a_(i),remaining b) in that order. Equality may require spending on negative scores. If some earlier i not full while later j has positive allocated amount, transfer δ=min(a_i−x_i,x_j)>0 from j to i, not decreasing objective since s_i≥s_j. Repeating fills earlier slots in order; ties allow different maximizers. Nothing requires prior knowledge of optimal output.
Let A_k=Σ_{i≤k}a_(i). For b in [A_{k−1},A_k]:
h_{M_b}(λ)=λ·p+Σ_{i<k}q_(i)+(b−A_{k−1})s_(k).
For n=0, h_{M_0}=λ·p. At shared endpoints either adjacent expression is identical. For cap, fill only strictly positive scores, until b is used or all positive scores exhausted; add no negative score. This follows by dropping any negative allocation and ignoring any zero allocation. Equivalent to adding non-output slack branch (0,b) to turn ≤ into equality for b>0; at b=0 no slack branch needed. For b>A equality is empty but cap equals whole unrestricted zonotope. Cap h is nondecreasing, concave piecewise affine in b≥0; exact h concave piecewise affine on [0,A], not necessarily increasing. Their slopes are sorted scores with multiplicity equal to interval resource length (aggregate ties). At b=0 both y=p.

## 2. Exact primal-dual certificate
For arbitrary real μ and feasible equality allocation,
Σ q_i t_i=μ b+Σ (q_i−μ a_i)t_i≤μ b+Σ max(0,q_i−μ a_i).
Hence h_{M_b}(λ)≤λ·p+μ b+Σ(q_i−μ a_i)_+ for all μ; at sorted threshold μ=s_(k), all earlier positive reduced coefficients have t_i=1, later negative have t_i=0, and partial/tied reduced coefficients are zero. Thus equality is attained. At b=0 choose μ≥max s, at b=A choose μ≤min s; n=0 any μ. The minimum over μ∈R equals support. For cap the same bound holds for μ≥0; choose threshold if resource binds with positive scores, otherwise μ=0. If b=0 choose μ=max(0,max s). It is not safe to impose μ≥0 for an equality; that would instead compute a cap. The exact receipt can carry sorted score, allocation, μ, attained lower bound and matching upper bound; verification needs no sorting if given a candidate: bounds and equality/cap plus matching primal/dual values suffice. This is a standard linear-program certificate derived directly, no claim of better asymptotic complexity than optimized fractional knapsack.

Example V=(3,1) scalar, a=(1,1), b=1: h_M=3 at λ=1, threshold μ=3 or 1 at breakpoint; equal predetermined split t=(1/2,1/2) gives 2, misses feasible optimum. For V=(-2), a=2, b=1, λ=1, equality support −1, cap support 0. Output zero costs still affect exact resource feasibility; a_i=0 excluded by score division, can be handled as separate independent zero-cost unconstrained terms if declared, but not part of theorem.

## 3. Carrier for later exact-budget queries (all budgets)
Build augmented reachable set
Y=(p,0)+Σ_i[0,(v_i,a_i)]⊂R^{d+1}.
A later exact-budget query is horizontal section Y_b projected to y. The cap query permits resource coordinates ≤b. In particular all exact sections (including emptiness) uniquely recover Y as their disjoint union labeled by b. Run 564's canonical center and unoriented direction masses characterize Y. Because a_i>0, orientation is fixed by positive last coordinate, and generators on same augmented line are precisely those with the same rate vector r_i=v_i/a_i. Let L_r=Σ_{i:r_i=r}a_i. Combining them yields segment [0,L_r(r,1)] without changing Y. Since p is known from M_0 and directional masses W_r=L_r√(1+||r||²) are unique by Run 564, all-budget exact equivalence is precisely (p,{(r,L_r)} for nonzero L_r), including r=0. Thus one nonzero augmented segment per distinct rate, minimal among positive-cost interval representations. A different p or rate-mass dictionary must produce a differing budget section. This representation follows from the receiver, not an assumed compression scheme.
For integers, canonical primitive augmented vector can instead be computed by dividing (v_i,a_i) by gcd of all absolute coordinates, choosing positive last coordinate, aggregating gcd multipliers. A positive capacity with zero output is direction (0,1) and is not a zero augmented vector. The result stores output per unit resource and the total capacity of each rate, preserving exactly each allowed total output under later resource caps/equalities, not the source identity or original allocation, actual spending, or individual limits after merge. To reconstruct some original allocation for a given merged rate, fill contributing slots up to the merged resource allocation; requires original capacity list if that is a requested downstream output.

## 4. Canonical cap-only receipt: zero-rate capacity is unobservable
Let N_b be known for all b≥0, unrestricted max budget domain (not only a bounded initial interval), all signed λ. Their equality iff p and the positive total capacities L_r for every **nonzero** rate r coincide. Sufficiency follows directly: for cap, zero-output spending may be removed without changing any y or violating ≤. Combine equal nonzero rates as above. Necessity independent proof:
Take the finite union D of the candidate nonzero rate dictionaries. Choose one λ such that λ·r≠0 for all r∈D and λ·r≠λ·r' for all different r,r'∈D. Exclude finitely many proper hyperplanes, so possible even d=1; for rational vectors an integer λ=(1,t,…,t^{d−1}) with integer t outside the finite polynomial root set suffices. If D empty p is the only distinction. Along positive budgets, support h_{N_b}(λ) is concave with strictly decreasing successive *positive* slopes λ·r, each lasting total resource L_r, flat after last positive rate. Thus equality of h for all b forces same slope values and same positive slope interval lengths. Apply −λ to retrieve rates with negative first projection; all D covered. Since λ separates union D and signs identify which half, each candidate must agree on capacity of every nonzero r. p from N_0. Unlike exact-budget receipt, any amount of zero-output resource capacity is invisible to cap-only queries. This is a necessary/sufficient full-family equivalence, not a finite blind discovery of unknown rate directions or a claim about arbitrary nonlinear costs. A finite upper bound on permitted budgets may hide later positive-score intervals, so theorem does not apply to a restricted budget family. For integer capacities, slope lengths reconstruct by unit-b increments at integer breakpoints. For arbitrary real capacities the full continuous function is needed. 
Counterexample: v=1,a=2 vs same plus v=0,a=2. Cap sets equal for all b≥0, but exact family feasible domains [0,2] versus [0,4], and exact at b=1 includes additional y=0 in second. This makes the cap-only quotient strictly coarser.

## 5. Independent merge before shared resource, not after
Two independent holders with augmented sets Y_1,Y_2 and shared total b have Y=Y_1+Y_2 and M_b=⋃_{b1+b2=b}(M^1_{b1}+M^2_{b2}), over feasible splits. Hence support equals max over b1∈[max(0,b−A2),min(A1,b)] of h^1_{b1}(λ)+h^2_{b−b1}(λ); if split range empty no overall allocation. For cap, use nonnegative splits summing to ≤b or ≤ split budgets summing exactly b (slack allowed); optimizing split is forced, not fixed independently. The aggregate augmented rate dictionary adds L_r across holders and p adds. Therefore one can merge exact receipts or cap-only receipts separately, preserving their respective contracts for all later budget queries. Cap-only receipt cannot later answer an exact resource question; changing contract needs restoration of omitted zero-rate capacity and any provenance. Data sharing in a BM Root is lawful only if receiver expects exactly that contract.
Counterexample unconditioned M identical square [0,1]^2 with a=(1,2) vs a'=(2,1) for vectors e1,e2, same total A=3. At b=1 and λ=e1 first support 1, second 1/2, for both equality and cap: same output zonotope plus total resource alone insufficient. Predetermined equal split example above gives 2 vs optimum 3. User may require discrete actions: no fractional greedy claim there. Negative costs, interacting controls, multiple resources, nonlinear response, probabilities require separate derivations.

## 6. Independent exact verification method
For equality polytope in box, any vertex has at most one strictly fractional t_i: two fractional variables permit a small opposite signed weighted perturbation (a_j,−a_i), preserving resource, so point is midpoint of two distinct feasible points, not extreme. Conversely fixing all but one to endpoints plus resource equality uniquely fixes remaining coordinate, gives a vertex when feasible. For cap polytope, any fractional coordinate when constraint slack permits small perturbation, so a nonbinary vertex has binding constraint and at most one fractional coordinate. Therefore exhaustive endpoint masks plus one fractional boundary variable cover both vertex sets. Compact linear maxima attained at a vertex. Repeated enumerations can include duplicate vertices; counts are comparisons, not unique vertex cardinalities. Program computes fractions via reduced integer numerator/denominator, no floats except integer-safe arithmetic. Half-unit budget fixtures and integer capacities imply split optimum at some half-unit because conditional h functions have integer breakpoints and shifted half-integer breakpoints; proof follows from piecewise affine maximum at a breakpoint or endpoint. Replay compares this finite split search, not a general discretization algorithm.

240 deterministic synthetic contracts in dimensions 1–3, with 19,200 signed equality/cap objectives against independent vertex enumerator (175,600 vertex evaluations, including duplicates), 19,200 canonical-compression comparisons, 7,200 exact split checks, 8,400 null-capacity controls, 476 tied-score probes, 3,600 invalid requests and 15,600 feasible dual checks (not including nested replay calls). In addition 960 generic projected slope histograms from 10,340 unit-budget bins using independent vertex enumeration, matching canonical capacities including zero only for equality. 500,086 arithmetic and logical assertions passed. Larger arithmetic requires arbitrary precision; fixture integers are safe. Verified exact source replay, not proof by sampling and no speedup claim. Full raw output --full 3377284 ASCII bytes including newline, 253 raw rows (240 contracts, 13 control rows; nested objective details included).
 
```js
// Run 565: exact shared-resource interval receivers, small integer fixtures.
let full=typeof process!=="undefined"&&process.argv.includes("--full"),seed=5652026,checks=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function ok(x,m){checks++;if(!x)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
function F(n,d=1){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function plus(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function times(a,b){return F(a[0]*b[0],a[1]*b[1])}
const neg=a=>[-a[0],a[1]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],max=(a,b)=>cmp(a,b)>=0?a:b;
function greedy(V,a,p,l,b2,cap){const A=sum(a),base=F(dot(p,l));if(b2<0||(!cap&&b2>2*A))return null;
 const q=V.map(v=>dot(v,l)),idx=q.map((_,i)=>i).sort((i,j)=>q[j]*a[i]-q[i]*a[j]||i-j);
 let rem=Math.min(b2,2*A),h=base,allocation=a.map(()=>0),mu=F(0);
 for(let i of idx){if(cap&&q[i]<=0)break;let x=Math.min(rem,2*a[i]);allocation[i]=x;h=plus(h,F(q[i]*x,2*a[i]));rem-=x;mu=F(q[i],a[i]);if(!rem)break}
 if(cap&&(rem||b2>2*A||cmp(mu,F(0))<0))mu=F(0);
 if(!idx.length)mu=F(0);
 if(!cap&&b2===0&&idx.length)mu=F(q[idx[0]],a[idx[0]]);
 if(cap&&b2===0)mu=max(F(0),mu);
 let dual=plus(base,times(mu,F(b2,2)));
 for(let i=0;i<a.length;i++)dual=plus(dual,max(F(0),plus(F(q[i]),neg(times(mu,F(a[i]))))));
 ok(eq(h,dual),"dual");ok(cap?sum(allocation)<=b2:sum(allocation)===b2,"resource");ok(allocation.every((x,i)=>x>=0&&x<=2*a[i]),"bounds");
 return {h,mu,allocation,dual}
}
function brute(V,a,p,l,b2,cap){let n=a.length,q=V.map(v=>dot(v,l)),base=dot(p,l),best=null,count=0;
 if(b2<0)return {best,count};
 function add(n,d){let h=F(n,d);if(!best||cmp(h,best)>0)best=h;count++}
 for(let mask=0;mask<2**n;mask++){
 let cost=0,value=base;for(let i=0;i<n;i++)if(mask>>i&1){cost+=2*a[i];value+=q[i]}
 if(cap?cost<=b2:cost===b2)add(value,1);
 if(cost<=b2)for(let j=0;j<n;j++)if(!(mask>>j&1)){let rem=b2-cost;if(rem>0&&rem<2*a[j])add(value*2*a[j]+q[j]*rem,2*a[j])}
 }return {best,count}}
function compress(V,a,cap){let m=new Map();for(let i=0;i<V.length;i++){if(cap&&V[i].every(v=>v===0))continue;let g=V[i].concat(a[i]).reduce(gcd,0),u=V[i].concat(a[i]).map(x=>x/g),key=u.join(",");m.set(key,[u,(m.get(key)?.[1]??0)+g])}
 let z=[...m.values()].sort((a,b)=>a[0].join(",").localeCompare(b[0].join(",")));return {V:z.map(([u,g])=>u.slice(0,-1).map(x=>x*g)),a:z.map(([u,g])=>u.at(-1)*g)}}
let cases=[],tot={slopeReceipts:0,slopeBins:0,contracts:0,objectives:0,vertexChecks:0,compressedChecks:0,graftChecks:0,capNullChecks:0,ties:0,invalid:0,dualChecks:0};
for(let d=1;d<=3;d++)for(let j=0;j<80;j++){
 let n=j%6+1,a=Array.from({length:n},()=>1+rnd(5)),V=Array.from({length:n},()=>Array.from({length:d},()=>rnd(9)-4)),p=Array.from({length:d},()=>rnd(5)-2);
 if(j%4===0)V[0]=Array(d).fill(0);
 if(j%7===0&&n>1){V[1]=V[0].map(x=>2*x);a[1]=2*a[0]}
 let A=sum(a),b2s=[-1,0,1,rnd(2*A+1),A,2*A-1,2*A,2*A+3],out=[],C=compress(V,a,false),D=compress(V,a,true);
 for(let k=0;k<5;k++){
  let l=Array.from({length:d},()=>rnd(9)-4);if(k===0)l=Array(d).fill(0);
  let q=V.map(v=>dot(v,l));if(q.some((x,i)=>q.some((y,h)=>h!==i&&x*a[h]===y*a[i])))tot.ties++;
  for(let b2 of b2s){let row={l,b2};
   for(let cap of [false,true]){
    let G=greedy(V,a,p,l,b2,cap),B=brute(V,a,p,l,b2,cap);
    ok(eq(G?.h??null,B.best),"enumeration");tot.objectives++;tot.vertexChecks+=B.count;
    if(!G)tot.invalid++;else tot.dualChecks++;
    let Z=cap?D:C,R=greedy(Z.V,Z.a,p,l,b2,cap);
    ok(eq(G?.h??null,R?.h??null),"canonical compression");tot.compressedChecks++;
    row[cap?"cap":"eq"]={G,B,compressed:R};
    if(cap&&b2>=0){let E=greedy(V.concat([Array(d).fill(0)]),a.concat(3),p,l,b2,true);ok(eq(G.h,E.h),"zero rate cap");tot.capNullChecks++}
   }
   // split budget: test integer/half-integer split for this half-integer b; vertices give splits on this grid.
   if(b2>=0&&b2<=2*A){let m=Math.floor(n/2),a1=a.slice(0,m),a2=a.slice(m),V1=V.slice(0,m),V2=V.slice(m),best=null;
    for(let b=0;b<=b2;b++){let x=greedy(V1,a1,p,l,b,false),y=greedy(V2,a2,Array(d).fill(0),l,b2-b,false);if(x&&y){let h=plus(x.h,y.h);best=best?max(h,best):h}}
    ok(eq(best,row.eq.G.h),"shared split");row.splitBest=best;tot.graftChecks++}
   out.push(row)
  }
 }
 // A generic integer direction isolates all distinct nonzero rates in this dictionary.
 let probe=null;for(let t=1;t<=100;t++){
  let l=Array.from({length:d},(_,i)=>t**i),s=C.V.map((v,i)=>F(dot(v,l),C.a[i]));
  if(s.every((x,i)=>((x[0]===0)===C.V[i].every(y=>y===0))&&s.every((y,h)=>h===i||cmp(x,y)!==0))){probe=l;break}
 }
 ok(!!probe,"generic probe");
 let recover=[];
 for(let cap of [false,true])for(let sign of [1,-1]){
  let l=probe.map(x=>sign*x),hist={};
  for(let b=0;b<A;b++){let low=brute(V,a,p,l,2*b,cap).best,hi=brute(V,a,p,l,2*b+2,cap).best,s=plus(hi,neg(low));if(!cap||s[0]>0){let k=s.join("/");hist[k]=(hist[k]??0)+1}tot.slopeBins++}
  let expected={};for(let i=0;i<C.a.length;i++){let s=F(dot(C.V[i],l),C.a[i]);if(!cap||s[0]>0)expected[s.join("/")]=C.a[i]}
  const ordered=x=>Object.entries(x).sort((a,b)=>a[0].localeCompare(b[0]));
  ok(eq(ordered(hist),ordered(expected)),"slope recovery");recover.push({cap,sign,hist,expected});tot.slopeReceipts++;
 }
 cases.push({d,j,V,a,p,C,D,out,probe,recover});tot.contracts++;
}
let counter={swappedCost:[],nullRate:[],capVsEquality:[],splitFixed:[]};
const V=[[1,0],[0,1]],p=[0,0],l=[1,0];
for(let cap of [false,true]){let x=greedy(V,[1,2],p,l,2,cap),y=greedy(V,[2,1],p,l,2,cap);ok(!eq(x.h,y.h),"cost alias");counter.swappedCost.push({cap,x,y})}
for(let b2=0;b2<=8;b2++){let x=greedy([[1]],[2],[0],[1],b2,true),y=greedy([[1],[0]],[2,2],[0],[1],b2,true),u=greedy([[1]],[2],[0],[1],b2,false),v=greedy([[1],[0]],[2,2],[0],[1],b2,false);ok(eq(x.h,y.h),"null cap");counter.nullRate.push({b2,x,y,u,v})}
let x=greedy([[-2]],[2],[0],[1],2,false),y=greedy([[-2]],[2],[0],[1],2,true);ok(cmp(x.h,y.h)<0,"cap versus exact");counter.capVsEquality.push({x,y});
let z=greedy([[3],[1]],[1,1],[0],[1],2,false),fixed=plus(greedy([[3]],[1],[0],[1],1,false).h,greedy([[1]],[1],[0],[1],1,false).h);ok(cmp(z.h,fixed)>0,"fixed split loss");counter.splitFixed.push({z,fixed});
const result={run:565,scope:"finite continuous intervals, exact one-resource equality or cap",checks,...tot,rawRows:cases.length+counter.swappedCost.length+counter.nullRate.length+counter.capVsEquality.length+counter.splitFixed.length,counter};console.log(JSON.stringify(full?{...result,cases}:result));
```

```json
{"run":565,"scope":"finite continuous intervals, exact one-resource equality or cap","checks":500086,"slopeReceipts":960,"slopeBins":10340,"contracts":240,"objectives":19200,"vertexChecks":175600,"compressedChecks":19200,"graftChecks":7200,"capNullChecks":8400,"ties":476,"invalid":3600,"dualChecks":15600,"rawRows":253,"counter":{"swappedCost":[{"cap":false,"x":{"h":[1,1],"mu":[1,1],"allocation":[2,0],"dual":[1,1]},"y":{"h":[1,2],"mu":[1,2],"allocation":[2,0],"dual":[1,2]}},{"cap":true,"x":{"h":[1,1],"mu":[1,1],"allocation":[2,0],"dual":[1,1]},"y":{"h":[1,2],"mu":[1,2],"allocation":[2,0],"dual":[1,2]}}],"nullRate":[{"b2":0,"x":{"h":[0,1],"mu":[1,2],"allocation":[0],"dual":[0,1]},"y":{"h":[0,1],"mu":[1,2],"allocation":[0,0],"dual":[0,1]},"u":{"h":[0,1],"mu":[1,2],"allocation":[0],"dual":[0,1]},"v":{"h":[0,1],"mu":[1,2],"allocation":[0,0],"dual":[0,1]}},{"b2":1,"x":{"h":[1,4],"mu":[1,2],"allocation":[1],"dual":[1,4]},"y":{"h":[1,4],"mu":[1,2],"allocation":[1,0],"dual":[1,4]},"u":{"h":[1,4],"mu":[1,2],"allocation":[1],"dual":[1,4]},"v":{"h":[1,4],"mu":[1,2],"allocation":[1,0],"dual":[1,4]}},{"b2":2,"x":{"h":[1,2],"mu":[1,2],"allocation":[2],"dual":[1,2]},"y":{"h":[1,2],"mu":[1,2],"allocation":[2,0],"dual":[1,2]},"u":{"h":[1,2],"mu":[1,2],"allocation":[2],"dual":[1,2]},"v":{"h":[1,2],"mu":[1,2],"allocation":[2,0],"dual":[1,2]}},{"b2":3,"x":{"h":[3,4],"mu":[1,2],"allocation":[3],"dual":[3,4]},"y":{"h":[3,4],"mu":[1,2],"allocation":[3,0],"dual":[3,4]},"u":{"h":[3,4],"mu":[1,2],"allocation":[3],"dual":[3,4]},"v":{"h":[3,4],"mu":[1,2],"allocation":[3,0],"dual":[3,4]}},{"b2":4,"x":{"h":[1,1],"mu":[1,2],"allocation":[4],"dual":[1,1]},"y":{"h":[1,1],"mu":[1,2],"allocation":[4,0],"dual":[1,1]},"u":{"h":[1,1],"mu":[1,2],"allocation":[4],"dual":[1,1]},"v":{"h":[1,1],"mu":[1,2],"allocation":[4,0],"dual":[1,1]}},{"b2":5,"x":{"h":[1,1],"mu":[0,1],"allocation":[4],"dual":[1,1]},"y":{"h":[1,1],"mu":[0,1],"allocation":[4,0],"dual":[1,1]},"u":null,"v":{"h":[1,1],"mu":[0,1],"allocation":[4,1],"dual":[1,1]}},{"b2":6,"x":{"h":[1,1],"mu":[0,1],"allocation":[4],"dual":[1,1]},"y":{"h":[1,1],"mu":[0,1],"allocation":[4,0],"dual":[1,1]},"u":null,"v":{"h":[1,1],"mu":[0,1],"allocation":[4,2],"dual":[1,1]}},{"b2":7,"x":{"h":[1,1],"mu":[0,1],"allocation":[4],"dual":[1,1]},"y":{"h":[1,1],"mu":[0,1],"allocation":[4,0],"dual":[1,1]},"u":null,"v":{"h":[1,1],"mu":[0,1],"allocation":[4,3],"dual":[1,1]}},{"b2":8,"x":{"h":[1,1],"mu":[0,1],"allocation":[4],"dual":[1,1]},"y":{"h":[1,1],"mu":[0,1],"allocation":[4,0],"dual":[1,1]},"u":null,"v":{"h":[1,1],"mu":[0,1],"allocation":[4,4],"dual":[1,1]}}],"capVsEquality":[{"x":{"h":[-1,1],"mu":[-1,1],"allocation":[2],"dual":[-1,1]},"y":{"h":[0,1],"mu":[0,1],"allocation":[0],"dual":[0,1]}}],"splitFixed":[{"z":{"h":[3,1],"mu":[3,1],"allocation":[2,0],"dual":[3,1]},"fixed":[2,1]}]}}
```
