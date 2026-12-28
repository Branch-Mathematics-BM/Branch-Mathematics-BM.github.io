# Run 549 — Adaptive versus committed boundary repair, exact continuous coverage
December 28, 2026 19:00 UTC. Priority 01A, unified foundations, Passport and adversarial verification.

## Why
Runs 545 and 547 preserve exact positive-ratio boundary projections for globally labelled record faults. The next question is whether a Root that can be repaired after a boundary reading is known can also commit to one repair before that reading. These are different quantifiers. Boundary uncertainty must not be replaced by a ratio interval hull or endpoint samples. This is a mathematical receiver contract, not a physical prediction, a security authorization, or a claim that BM invented robust optimization.

## Source lock and scope
Frozen Branch Mathematics V1, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, §§2–6,9,22: Branch rules, Tree composition, Root handoff and receiver, Seed state. https://branch-mathematics-bm.github.io/branch-mathematics.html. Runs 545 and 547 supply exact ratio graph projection and global shared-label deletion cost. Standard comparator: Dechter, Meiri & Pearl, Temporal Constraint Networks, Artificial Intelligence 49 (1991) 61–95, DOI 10.1016/0004-3702(91)90006-6, https://doi.org/10.1016/0004-3702(91)90006-6; Ben-Tal et al., Adjustable robust solutions of uncertain linear programs, Mathematical Programming 99 (2004) 351–376, https://www2.isye.gatech.edu/~nemirovs/MP_Elana_2004.pdf. The latter distinguishes pre-realization from post-realization decisions; it is not a claim of a new general method.

## Derivation
Let all boundary coordinates be positive. Normalize one reference coordinate when needed. Let Y be a nonempty finite union of feasible ordinary closed ratio constraint systems on the boundary; closed means relative to the positive orthant. Each permitted labelled removal set E has known nonnegative finite global cost c(E), and exact existential boundary projection P(E), either empty or a conjunction of finitely many sharp ratio bounds y_j ≤ h y_i with h>0. Internal extension may depend on y even for a fixed E. A fixed repair does not require fixing hidden states. Assume finite removal family. Define f(y)=min{c(E): y∈P(E)}, with min(empty)=∞. Define B_exist=min_y f(y), B_ad=max_y f(y), B_fix=min{c(E): Y⊆P(E)}. Since f takes finitely many values including ∞, and Y is nonempty, the extrema exist even if Y is unbounded. B_exist ≤ B_ad ≤ B_fix: for any fixed E covering Y, f(y)≤c(E) for every y. No single fixed repair may be possible even if each y has some repair. This is conditional on observing the whole relevant normalized boundary before selecting E for adaptive action; partial observations require one common decision for each observation fibre.

At budget B, existential admission means Y intersects the union of P(E) with c(E)≤B; adaptive admission means Y is contained in that union; committed admission means some one affordable P(E) contains Y. Cost search need only consider sorted distinct finite c(E) plus infinity as failure; predicates monotone in B. Empty Y is not a valid uncertainty contract, and empty projection options are ignored. A projection with no constraints on the boundary covers every y. If E⊆F under monotone removal and both affordable, then P(E)⊆P(F), so discard E in the adaptive cover search, but not when tabulating actual costs.

### Fixed inclusion
For each feasible component C of Y, let D_C(i,j) be minimum product of weights on directed i→j paths (∞ if missing), ordinary feasible closure. By the sharp ratio theorem of Run 545, C⊆P(E) iff D_C(i,j)≤h for every finite constraint y_j≤h y_i in P(E). Thus fixed inclusion needs only finite closure comparisons, including each component separately, not a sampled projection. If a comparison fails, there is a y in C violating that bound.

### Exact continuous adaptive coverage
The complement of y_j≤h y_i is y_i < h⁻¹ y_j. Reverse the directed edge, invert the weight, and mark it strict. For each feasible component C of Y, a point outside every affordable nonempty P(E) exists iff at least one system formed by combining C with one strict violated-bound edge per P(E) is feasible. This follows from distributing the finite conjunction of negated conjunctions. An empty affordable family is uncovered when Y is nonempty; an unconstrained affordable projection rules out any uncovered point. Depth-first enumeration may prune infeasible partial conjunctions. Exact but exponential in the number of nondominated projections and bounds; no universal efficiency claim.

### Strict ratio feasibility
For a mixed strict/weak directed graph on positive unknowns, feasibility iff every directed cycle has product ≥1 and no cycle of product exactly 1 contains a strict edge. Necessity follows by multiplying along the cycle. Sufficiency: there are finitely many simple cycles. Multiply every strict edge weight by (1−epsilon), for a sufficiently small positive rational epsilon<1. A cycle with strict edge had product strictly greater than 1, so choose epsilon small enough that all such simple cycle products remain at least 1; all other cycles unchanged. Any closed walk decomposes into simple cycles. The shrunk weak system is feasible by ordinary positive-ratio difference-graph theorem. Its solution satisfies the original strict constraints. For rational weights this yields rational witnesses, since ordinary super-source shortest products are rational. The demonstration program uses a bounded shrink search (128 dyadic attempts) only for small declared test fixtures, not a universal numerical bound.

For closure, represent a finite path by (product, strict flag). Concatenation multiplies product and ORs the flags; tighter means smaller product, or equal product with strict flag true. Missing path = infinity. The empty diagonal path is (1,false). Floyd–Warshall relaxation with the above ordering detects infeasibility iff some diagonal improves to product<1 or product=1 with strict flag true. In a feasible graph cycles cannot tighten a path, thus a best simple path or empty path suffices. Repeated or parallel edges are allowed; simple cycle enumeration is the independent checker.

### Exact finite grid comparator, only for bounded integer-log fixtures
For weights 2^k, let z_i=log2(y_i). Weak/strict constraints are z_j−z_i≤k or <k. In a graph of n vertices, replace strict k by k−1/n. Every simple cycle has length ≤n; any cycle with strict edge has integer sum ≥1 if feasible, so new sum ≥0, and cycles with no strict edge unchanged. Scaling by n yields integer weak difference constraints, whose super-source shortest-path solution is integral. Subtract z_0 to normalize. Hence any feasible mixed cell in these fixtures has a witness on grid z_i∈(1/n)Z. If Y bounds every difference from z_0 in [−3,3], enumerate that finite grid exactly. This is an independent exhaustive comparator for the fixture family, not valid for arbitrary rational ratios or arbitrary real bounds. The program computes log2 only for exactly representable small powers of two and multiplies by integer n; strict solver uses rational products, never floating logs.

### Worked examples
For x=y_1/y_0 ∈[1,4], record A requires x∈[1,2], record B requires x∈[2,4], each deletion costs one. At x=2 no removal needed; anywhere else remove the incompatible record. Existential cost 0, adaptive 1, fixed 2: to cover all Y one must remove both. Compare two exact records x=1 and x=4, still unit costs. The affordable one-removal union is {1,4}; both endpoints accepted but x=2 rejected. Adaptive and fixed both 2, existential 1. The strict complement avoids incorrectly filling the gap.

Unbounded commitment penalty: take k boundary coordinates relative to y_0=1 with Y the union of k points y^(i), each with coordinate i equal to 2 and all others 1. Record j requires y_j≤1, unit costs. At y^(i) exactly record i must be removed; adaptive 1, committed k. This holds for every positive integer k. Conversely, if the cheapest options include a single one covering Y then fixed equals adaptive; adaptive information only has value when it changes required action. No probability distribution or stochastic assumption is needed.

### Operational implications
A Tree combining labelled correction receipts into a Root must keep enough coverage information for its declared timing contract. A Boolean answer at one proposed boundary, an existential flag, min local repair cost, or single interval hull is not a universally accurate substitute. When full boundary is revealed before action, select any feasible affordable global mask; before revelation use only a single universally admissible mask, otherwise report inability to commit. In partial observation require coverage by a common mask on each observation fibre, not merely pointwise individual eligibility. A finite mask selector with K distinct available actions may encode identities in ceil(log2 K) fixed binary bits, but finding the minimum K requires a cover search and the receiver may need additional state; no forced bit count asserted without that contract.

## Reproducibility and limitations
Seeded small synthetic cases only. 192 exact bounded power-of-two ratio contracts, including two explicit counterexamples; every cost threshold compared with exact finite log lattice and independent cycle enumeration. 750 arbitrary rational mixed strict/weak feasibility cases compared with simple cycles; feasible cases verified by rational witness. All 483 uncovered witnesses independently tested against original conjunctions for every affordable mask; 12 gap-family instances verify mask costs. Feasible ordinary projections are represented by closure in full output; the adaptive search uses equivalent original boundary inequalities. This replay uses all vertices as boundary, while general projection extension relies on the preceding proof Run 545. Full output includes masks, original inequalities, projected bounds, budget predicates, grid count, rational witnesses and gap cases; null numerical cost in JSON denotes infinity. No claim that a fixed null means missing data. This run does not establish physical SHGD, GR, or GURF validation.

Run command: node replay.js; full data: node replay.js --full. Full output 418005 ASCII bytes with terminal newline, 192 contract rows, 750 rational rows, 12 gap rows. All results reproduced from code.
```js
// Run 549: exact positive-ratio robust coverage, Node.js/V8, no dependencies.
const full=process.argv.includes("--full");
let checks=0,strictCalls=0,cycleChecks=0,gridChecks=0,prunes=0,branches=0;
function ok(c,m){checks++;if(!c)throw Error(m);}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function inv(a){return [a[1],a[0]]}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const one=q(1);function exp(k){return k>=0?q(2n**BigInt(k)):q(1,2n**BigInt(-k))}
function edge(i,j,k,s=false){return [i,j,exp(k),s]}
function rev(e){return [e[1],e[0],inv(e[2]),true]}
function tighter(a,b){return !b||cmp(a[0],b[0])<0||(cmp(a[0],b[0])===0&&a[1]&&!b[1])}
function closure(n,E){let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?[one,false]:null));
 for(let [i,j,h,s] of E){let v=[h,s];if(tighter(v,D[i][j]))D[i][j]=v}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]&&D[k][j]){let a=D[i][k],b=D[k][j],v=[mul(a[0],b[0]),a[1]||b[1]];if(tighter(v,D[i][j]))D[i][j]=v}
 return D.some((r,i)=>cmp(r[i][0],one)<0||(cmp(r[i][0],one)===0&&r[i][1]))?null:D;
}
function cycles(n,E){cycleChecks++;let adj=Array.from({length:n},()=>[]);for(let e of E)adj[e[0]].push(e);
 function dfs(root,v,seen,p,s){for(let [,j,h,t] of adj[v]){let z=mul(p,h),u=s||t;if(j===root){if(cmp(z,one)<0||(cmp(z,one)===0&&u))return false;}else if(!seen.includes(j)&&!dfs(root,j,[...seen,j],z,u))return false;}return true}
 for(let i=0;i<n;i++)if(!dfs(i,i,[i],one,false))return false;return true;
}
function gate(n,E){strictCalls++;const D=closure(n,E);ok(!!D===cycles(n,E),"simple cycles vs closure");return D}
function point(n,E){ // rational witness via strict shrink and super-source Bellman-Ford
 for(let k=1;k<=128;k++){let a=2n**BigInt(k),w=q(a-1n,a),A=E.map(([i,j,h,s])=>[i,j,s?mul(h,w):h,false]);if(!closure(n,A))continue;
 let x=Array.from({length:n},()=>one);for(let t=0;t<n;t++)for(let [i,j,h] of A){let z=mul(x[i],h);if(cmp(z,x[j])<0)x[j]=z}
 ok(E.every(([i,j,h,s])=>{let c=cmp(x[j],mul(x[i],h));return s?c<0:c<=0}),"shrink witness");return x;
 }throw Error("bounded fixture shrink search exhausted")
}
function edgesOf(D){let E=[];for(let i=0;i<D.length;i++)for(let j=0;j<D.length;j++)if(i!==j&&D[i][j])E.push([i,j,D[i][j][0],false]);return E}
function contains(D,P){return P.every(([i,j,h])=>D[i][j]&&cmp(D[i][j][0],h)<=0)}
function uncovered(n,Y,Ps){ // use original equivalent conjunction, not redundant closure arcs
 function dfs(E,k){branches++;if(k===Ps.length)return point(n,E);
 for(let e of Ps[k]){let A=[...E,rev(e)];if(gate(n,A)){let w=dfs(A,k+1);if(w)return w}else prunes++;}
 return null;}
 for(let C of Y){if(gate(n,C)){let w=dfs(C,0);if(w)return w;}}return null;
}
function encode(E){return E.map(([i,j,h,s])=>[i,j,h[0].toString(),h[1].toString(),s])}
function accepts(E,x){return E.every(([i,j,h,s])=>{let c=cmp(x[j],mul(x[i],h));return s?c<0:c<=0})}
function maskcost(mask,c){return c.reduce((s,v,i)=>s+((mask>>i)&1)*v,0)}
let state=54920261228;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function interval(i,j,l,h){return [edge(i,j,h),edge(j,i,-l)]}
const logs=[-3,-2,-1,0,1,2,3],records=[],results=[];let adaptiveBetter=0,existBetter=0,endpointFalse=0,uncoveredCount=0,projectionCount=0;
function makeCase(n,Y,rec,cost,base=[],id=""){ // all edges are powers of two, bounded Y for independent exact grid
 let YC=Y.map(E=>gate(n,E)).filter(Boolean);Y=Y.filter(E=>!!closure(n,E));
 ok(Y.length>0,"nonempty uncertainty");let options=[];for(let mask=0;mask<2**rec.length;mask++){
 let E=base.concat(...rec.filter((r,i)=>!((mask>>i)&1)));let D=gate(n,E);if(D){options.push({mask,c:maskcost(mask,cost),E,D});projectionCount++}}
 let levels=[...new Set([0,...options.map(o=>o.c)])].sort((a,b)=>a-b);
 let grid=[];function gr(x){if(x.length===n){if(Y.some(E=>E.every(([i,j,h])=>x[j]-x[i]<=n*Math.log2(Number(h[0])/Number(h[1])))))grid.push(x);return}for(let v=-3*n;v<=3*n;v++)gr([...x,v])}gr([0]);
 ok(grid.length>0,"grid witness");let data=grid.map(x=>{let allowed=options.filter(o=>o.E.every(([i,j,h])=>x[j]-x[i]<=n*Math.log2(Number(h[0])/Number(h[1]))));return {x,c:allowed.length?Math.min(...allowed.map(o=>o.c)):Infinity,masks:allowed.map(o=>o.mask)}});
 let adapt=Infinity,fixed=Infinity,exist=Infinity,queries=[];
 for(let B of levels){let P=options.filter(o=>o.c<=B),w=uncovered(n,Y,P.filter(o=>!P.some(p=>p.mask!==o.mask&&(p.mask&o.mask)===o.mask)).map(o=>o.E)),a=!w,f=P.some(o=>YC.every(D=>contains(D,o.E))),e=P.some(o=>Y.some(E=>!!gate(n,E.concat(o.E))));
 let ga=data.every(d=>d.c<=B),gf=P.some(o=>data.every(d=>d.masks.includes(o.mask))),ge=data.some(d=>d.c<=B);gridChecks+=3;ok(a===ga&&f===gf&&e===ge,"coverage vs exact integer log grid "+id);
 if(w){ok(Y.some(E=>accepts(E,w))&&P.every(o=>!accepts(o.E,w)),"uncovered witness");uncoveredCount++}
 if(a)adapt=Math.min(adapt,B);if(f)fixed=Math.min(fixed,B);if(e)exist=Math.min(exist,B);
 queries.push({B,adaptive:a,fixed:f,existential:e,witness:w?.map(z=>z.map(String))??null,admissibleMasks:P.map(o=>o.mask),gridCovered:data.filter(d=>d.c<=B).length});}
 ok(exist<=adapt&&adapt<=fixed,"quantifier ordering");if(adapt<fixed)adaptiveBetter++;if(exist<adapt)existBetter++;
 let row={id,n,Y:Y.map(encode),records:rec.map(encode),cost,base:encode(base),options:options.map(o=>({mask:o.mask,c:o.c,projection:encode(edgesOf(o.D))})),gridSize:grid.length,exist,adapt,fixed,queries};results.push(row);return row;
}
let A=makeCase(2,[interval(0,1,0,2)],[interval(0,1,0,1),interval(0,1,1,2)],[1,1],[],"overlap");ok(A.adapt===1&&A.fixed===2&&A.exist===0,"overlap costs");
let H=makeCase(2,[interval(0,1,0,2)],[interval(0,1,0,0),interval(0,1,2,2)],[1,1],[],"endpoint-hole");ok(H.adapt===2&&H.fixed===2&&H.exist===1,"interior hole");endpointFalse++;
for(let z=0;z<190;z++){let n=2+z%2,Y=[];for(let t=0;t<1+z%3;t++){let E=[];for(let j=1;j<n;j++){let l=rand(5)-3,h=l+rand(4);E.push(...interval(0,j,l,Math.min(h,3)))}if(n===3&&z%4===0)E.push(edge(1,2,rand(5)-2));if(closure(n,E))Y.push(E)}if(!Y.length)Y=[Array.from({length:n-1},(_,j)=>interval(0,j+1,-2,2)).flat()];let rec=[],cost=[];for(let i=0;i<2+z%3;i++){let u=rand(n),v=(u+1+rand(n-1))%n,k=rand(7)-3;rec.push(z%3===0?interval(u,v,k,k+rand(3)):[edge(u,v,k)]);cost.push(1+rand(4))}
 let base=z%7===0?[edge(0,1,0)]:[];makeCase(n,Y,rec,cost,base,"random-"+z);}
 // Arbitrary rational strict cycles, including parallel edges, exact witnesses
 let rational=[];for(let z=0;z<750;z++){let n=2+z%4,E=[];for(let k=0;k<2+z%9;k++){let i=rand(n),j=(i+1+rand(n-1))%n;E.push([i,j,q(1+rand(9),1+rand(9)),rand(3)===0])}if(z%5===0)E.push([0,1,q(3,2),false],[1,0,q(2,3),true]);let D=gate(n,E),w=D?point(n,E):null;rational.push({n,E:encode(E),feasible:!!D,witness:w?.map(x=>x.map(String))??null});}
 // unbounded adaptivity gap: n disjoint scenarios, one record fault per state
 let gap=[];for(let k=1;k<=12;k++){let masks=Array.from({length:k},(_,i)=>1<<i);let min=Infinity;for(let m=0;m<2**k;m++)if(masks.every(v=>(m&v)===v))min=Math.min(min,maskcost(m,Array(k).fill(1)));ok(min===k,"fixed gap");gap.push({k,scenarios:masks,adaptive:1,fixed:min});}
 const summary={run:549,contracts:results.length,projectionCount,strictCalls,cycleChecks,gridChecks,branches,prunes,uncoveredCount,adaptiveBetter,existBetter,endpointFalse,rationalCases:rational.length,rationalFeasible:rational.filter(x=>x.feasible).length,gapCases:gap.length,assertions:checks,scope:"synthetic exact ratio contracts; no physical or performance claim"};
 console.log(JSON.stringify(full?{summary,contracts:results,rational,gap}:summary));
```

```json
{
  "run": 549,
  "contracts": 192,
  "projectionCount": 1662,
  "strictCalls": 10400,
  "cycleChecks": 10400,
  "gridChecks": 2457,
  "branches": 2723,
  "prunes": 1466,
  "uncoveredCount": 483,
  "adaptiveBetter": 8,
  "existBetter": 149,
  "endpointFalse": 1,
  "rationalCases": 750,
  "rationalFeasible": 194,
  "gapCases": 12,
  "assertions": 12969,
  "scope": "synthetic exact ratio contracts; no physical or performance claim"
}
```
