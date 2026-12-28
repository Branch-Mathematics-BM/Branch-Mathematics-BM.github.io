# Run 531 — Robust finite vector receiver: sharp minimax radius, joint witnesses and admission
Dec 28 2026, 10:00 UTC. Mathematical derivation and independent exact finite replay. No physical measurement, field deployment or novelty assertion.

## 1. Scope, motivation and native law
The prior scalar linear receiver (Run 529) has a sharp half-diameter worst-case error. Do not simply apply scalar midpoint reasoning to vector targets, nonlinear finite native states, or outputs that must themselves be admissible. Pin BM V1 §§2–6,22 (https://branch-mathematics-bm.github.io/branch-mathematics.html) for the receiver/Tree/Root obligations, not for classical geometric theorems. Let X be a finite nonempty set of native worlds, known measurement writer a:X→R^m, known requested output t:X→R^d, coordinate error bounds b_i≥0 finite, m≥1, 0≤k≤m integer. Each possible world has at most k arbitrary bad coordinates for a given observation; good readings satisfy |y_i−a_i(x)|≤b_i. No probabilities, independence, affine linearity, or common bad-set requirement between different potential worlds. The actual observation y is shared across possible worlds; bad masks need not be. Deterministic worst-case Euclidean loss on target output, initially with unrestricted center. If the target must be a valid native output, declare that as a different receiver.

Standard baseline: Emo Welzl, Smallest enclosing disks (balls and ellipsoids), LNCS 555, 1991, pp. 359–370, author publication list https://people.inf.ethz.ch/emo/MiscellaneousPubl.html and original paper https://www.ibr.cs.tu-bs.de/courses/ws2122/ag/otherstuff/smallest-disk-welzl.pdf?lang=en . The enclosing-ball and dimension support theorem are classical; efficient implementations exist. Jung's classical Euclidean radius bound is derived below. BM/Passport contribution is the typed measurement-to-joint-target witness and admission contract, not a claim of inventing computational geometry, error correction, or faster solvers.

## 2. Exact joint feasibility, not pairwise
Let I_{xi}=[a_i(x)−b_i,a_i(x)+b_i]. A candidate world belongs to X(y) exactly if at most k coordinates fall outside I_{xi}; nonempty X(y) admits y, empty rejects. A set W⊆X has a shared datum if and only if there exists a choice of masks B_x⊆[m], |B_x|≤k for each x∈W such that for every i, max lower endpoint among x with i∉B_x is ≤ min upper endpoint among the same worlds. For empty good set the coordinate is free. Necessity: use actual failing coordinates. Sufficiency: pick any point of each nonempty joint interval intersection (or arbitrary coordinate for empty good set). It suffices to enumerate masks of size exactly k, because padding the set of excluded constraints cannot destroy feasibility. Equivalently, for each pair x,z∈W and coordinate i with |a_i(x)−a_i(z)|>2b_i, require i∈B_x or i∈B_z. This is necessary by disjointness; sufficient since pairwise intersections of finitely many closed intervals imply complete intersection, coordinate by coordinate. This is a finite conflict-cover problem with per-world cardinality budgets. It does not use one independent datum for each edge.

For two worlds, the number of disjoint coordinates must be ≤2k: at least one exclusion each, and a partition into two masks of size ≤k proves sufficiency. For k=0 each world is a box; pairwise box intersection gives common intersection by the interval argument. For k>0 this property fails:

Exact counterexample A: m=2,k=1,b=(0,0), measurement words (0,0),(1,1),(2,2). Every pair differs in two coordinates, so is compatible; y=(0,1),(0,2),(1,2) give pair witnesses. A jointly admitted datum would have to match at least one coordinate of each of three distinct symbols. Two coordinates can match at most two symbols. Therefore no triple exists. This does not depend on restricting y to the alphabet.

Exact counterexample B: m=3,k=1,b=0, words 000,110,101,011. Every pair distance 2, each triple has a common central odd-parity neighboring word (for triples omitting 000,110,101,011 respectively use 111,001,010,100). No common datum for all four: distinct alphabet values other than 0/1 cannot improve agreement relative to a binary replacement; within binary domain any word of even parity is either itself or distance 2 from others, and every odd-parity word has three neighbors among the four even-parity words, not all four. Thus even all triples can pass while the four-world test fails. The two- or three-world support bound below concerns target radius, NOT complete admissibility of an arbitrary large world set.

## 3. Exact finite arrangement and endpoint reduction
For coordinate i let E_i be the sorted unique endpoints of all I_{xi}. Membership in each interval is constant on each open cell between consecutive endpoints, on the two exterior open intervals, and at each endpoint considered individually. Hence evaluating one representative of each such cell in every coordinate produces exactly every potential candidate fibre X(y). At most ∏_i(2|E_i|+1) tuples, including rejected data; with integer endpoints we use twice each y-coordinate as an integer for exact midpoint arithmetic. No assumption that the arrangement is computationally cheap.

For the global maximum of any inclusion-monotone function of nonempty target candidate sets (such as minimum unrestricted enclosing radius) only endpoint tuples are required. In any open interval cell, move to one finite boundary endpoint (nearest endpoint for an exterior cell). Closed intervals that contained the original coordinate also contain that endpoint, so all previously good coordinates remain good; other worlds can enter but not leave. Repeat each coordinate. Thus the new fibre contains the old fibre, and radius cannot decrease. All endpoint tuples were already valid data in the arrangement, so their maximum equals the original maximum. At most ∏_i|E_i| ≤ (2|X|)^m endpoint tuples. This is not a claim that endpoints preserve exact fibres or that they suffice for nonmonotone receiver objectives; §6 gives a sharp failure.

## 4. Enclosing ball theorem and constructive support
For any nonempty finite P⊂R^d let r(P)=min_c max_{p∈P}||c−p||. A minimizer exists because the continuous objective is coercive. Uniqueness follows from the parallelogram identity: for two distinct optimal centers c1,c2 of radius r, every point has squared distance to their midpoint ≤r²−||c1−c2||²/4, contradiction. The unique center c is in the convex hull of its active points A={p:||p−c||=r}. Otherwise a separating direction v has (p−c)·v>0 for every active p; moving c slightly in direction v decreases all active squared distances, while finitely many inactive points have strict slack. That contradicts optimality. Conversely if c lies in the convex hull of points at the same radius, write c=Σ λ_i p_i with positive weights summing to 1. For any proposed center z, the exact identity
Σ λ_i ||p_i−z||² = Σ λ_i||p_i−c||² + ||c−z||² = r²+||c−z||²
makes r a lower bound on maximum error. The same weighted variance equals Σ_{i<j} λ_i λ_j ||p_i−p_j||². With more than d+1 positive weights, the support points are affinely dependent: choose nonzero h with Σh_i=0, Σ h_i p_i=0; move λ along h to the first nonnegativity boundary, leaving the center and sum unchanged and removing at least one weight. Repeat to ≤d+1. If affine dimension is r_aff≤d, replace d by r_aff, or work in its affine hull since perpendicular displacement only increases all distances. Radius zero uses one target point.

This shows r(P)=max_{S⊆P,1≤|S|≤d+1}r(S). In 2D candidate centers are target points, pair midpoints, and circumcenters of noncollinear triples. Independently, for a three-point set with squared side lengths a,b,c and L=max(a,b,c), if L≥a+b+c−L the longest-side diameter disk contains all points (dot-product criterion), giving r²=L/4. This includes all collinear/repeated cases. Otherwise triangle is acute, all three points are active, and r²=abc/(4z²) where z is oriented twice-area from determinant (sine rule or solve equal squared distances). No nonzero denominator in degenerate branch. The direct candidate-center replay and independent side formula are compared.

## 5. The sharp global vector target theorem
For a fixed admitted y, the smallest enclosing ball of t(X(y)) is exactly minimax for Euclidean error, with center unique and squared radius r². Worst-case across all y is finite (X finite). For each admitted y the ball support can be lifted to ≤d+1 native worlds W⊆X(y) (choose one world per target); such W is jointly admissible because it shares y. Conversely every jointly admissible W has some y with W⊆X(y); monotonic radius makes its support radius ≤ that of X(y). Thus
R²=max_{y:X(y)≠∅} r²(t(X(y)))=max_{W jointly admissible,1≤|W|≤d+1} r²(t(W)).
Both maxima exist; finite arrangement or finite witness enumeration attains them. The receiver can return a center and its exact weighted support certificate plus candidate admission proof; empty fibre must reject, not invent a result. This is sharp even if a(x) and t(x) are entirely nonlinear. It generalizes scalar radius, but not unrestricted infinite or unbounded source spaces without separate hypotheses.

Let D_* be maximum distance between targets of a jointly admissible pair (zero if no distinct pair). All such pair radii are at most R and some pair realizes D_*; lower bound R²≥D_*²/4. Every local active support of size s≤d+1 satisfies pair distances≤D_*. Its variance r²≤D_*²(1−Σ λ_i²)/2≤D_*²(s−1)/(2s)≤d D_*²/(2(d+1)), by Cauchy. Upper bound attained by a regular d-simplex all of whose worlds have the same measurements; lower by two target points with a common datum. These are standard Jung bounds; no novelty claim. A more precise upper bound is max radius of a ≤d+1 clique in the pair-compatibility graph, but a clique need not be jointly compatible as §2 showed. The upper bound and exact support should not be conflated.

Worked target triangle (0,0),(4,0),(2,3). Longest squared side16, other sides13 each, z=12. A common datum for all implies center (2,5/6), radius²=169/36≈4.6944, larger than pair-only4. A coordinatewise midrange center (2,1.5) has squared maximum error25/4=6.25. If instead use the ternary measurement words of §2, all pairs still share data but no triple; exact global radius²=4, while the clique estimate stays169/36. For binary four fixture, no 4-way common observation despite every triple admitting; its square target geometry needs only two active diagonal points, so absence of 4-way joint data does not change radius. This separates geometric support from measurement consistency.

## 6. Admissible output is a distinct problem
If center must equal a native target in the fibre, the correct objective is min_{v∈t(X(y))} max_{u∈t(X(y))}||u−v||². This minimum is attained but may not equal unrestricted ball radius (acute triple gives squared13 rather than169/36). Adding targets may DECREASE radius here: {−1,+1} requires admitted radius²4; add 0 and it becomes1. Endpoint-only maximum can therefore fail. Explicit one-dimensional measurements a=(0,0,−2,2), b=1,k=0 with targets (−1,+1,0,0), embedded on a line in R². For interior y∈(−1,1) only targets −1,+1 admitted; radius²4 if output must be one of them. At y=±1 an additional target 0 enters; radius²1. At exterior endpoint ±3 only 0 admitted. Thus endpoint-only restricted maximum1 underestimates true4. Unrestricted maximum1 remains correct. No claim of a d+1-support theorem for the restricted problem or that an unrestricted answer is itself a valid native state. A report can distinguish admissible outputs, estimates, uncertainty and rejection.

## 7. Implementation and independent verification
Dependency-free Node replay uses deterministic seed, integer source coordinates and target points, doubled measurements at interval endpoints/midpoints/exterior representatives. Geometry uses normalized exact rational pairs backed by checked safe integers. Independent center enumeration uses native target coordinates, pair midpoints and triangle circumcenters; second radius evaluator uses squared side lengths and area determinants. The active convex-combination certificate is checked by exact barycentric rational arithmetic and weighted variance. The exact arrangement candidate sets are compared with mask recursion on all ≤3-world subsets and larger cliques, checked pairwise overlap criterion, explicit coordinate conflict covers and witnesses; non-cliques cannot have joint data. No empirical inference from finite tests.

{"run":531,"contracts":1084,"cells":5433900,"receipts":14171,"emptyReceipts":976,"subsets":29924,"pairTests":8826,"jointTests":27243,"maskAttempts":138152,"conflictChecks":166948,"pairFalse":462,"tripleFalse":143,"cliqueFalse":319,"zeroKChecks":9982,"smallChecks":22533,"certificates":14682,"globalWitnesses":1084,"globalPairMiss":283,"globalCliqueOver":12,"localPairMiss":1817,"admissionPenalty":10251,"boxPenalty":3320,"endpointCells":256552,"endpointChecks":1084,"endpointAdmissionUnder":78,"geoSets":511,"geoTriples":729,"examples":{"tripleJoint":{"best":[169,36],"bestPair":[4,1],"bestClique":[169,36],"bestAdm":[13,1],"bestBox":[25,4],"endpointBest":[169,36],"endpointAdm":[13,1],"receiptCount":2},"tripleFalseEx":{"best":[4,1],"bestPair":[4,1],"bestClique":[169,36],"bestAdm":[16,1],"bestBox":[4,1],"endpointBest":[4,1],"endpointAdm":[16,1],"receiptCount":7},"binaryFour":{"best":[2,1],"bestPair":[2,1],"bestClique":[2,1],"bestAdm":[4,1],"bestBox":[2,1],"endpointBest":[2,1],"endpointAdm":[4,1],"receiptCount":9},"endpointEx":{"best":[1,1],"bestPair":[1,1],"bestClique":[1,1],"bestAdm":[4,1],"bestBox":[1,1],"endpointBest":[1,1],"endpointAdm":[1,1],"receiptCount":6}}}

Totals: 1,084 contracts including four worked fixtures, 5,433,900 arrangement tuples and 14,171 nonempty distinct candidate sets per contract (sum; 976 rejected-set receipts), 29,924 native nonempty subsets, 27,243 independent joint-mask decisions, 8,826 pair gates, 138,152 mask visits and 166,948 coordinate conflict-checks, 9,982 k=0 box-Helly checks. 462 pairwise-feasible but joint-infeasible subsets (143 triples,319 larger); 22,533 small support radii, 14,682 exact active certificates, 511 grid subsets and 729 ordered repeated-point triples. 283 global pair-only underestimates, 12 global clique upper bounds strictly over, 1,817 local pair radius misses, 10,251 local admitted-center penalties, 3,320 local box-center penalties. 256,552 endpoint tuples and 1,084 equality checks for global unrestricted radius; endpoint-only restricted maximum underestimated in 78 contracts. These counts characterize this designed synthetic batch, not real-world failure rates. Full ledger 1595 records, 3903476 newline-terminated ASCII bytes, two fresh byte-identical executions and compact agreement. No timing superiority or physical fit. Direct exponential enumeration is intentionally auditable; standard smallest-enclosing-ball optimization (Welzl) and constraint solvers are baselines for performance work, not beaten here. The mathematical proof, rather than testing, determines scope.

## 8. Handbook additions
- BM-REF-132 Finite robust receiver candidate fibre: X(y)={x∈X: |{i: |y_i−a_i(x)|>b_i}|≤k}. finite native worlds, real readings, nonnegative finite coordinate bounds, ≤k arbitrary corrupt readings per world. admission uses all readings and shared worlds; can reject empty fibre. Example: a=00,11,22; k=1,b=0, y=(0,1) admits first two only. Boundary: not stochastic confidence, not independent per-pair calibration. BM/Passport receiver construction, V1 §§2–6,22; Run 531.
- BM-REF-133 Joint corruption compatibility: ∃B_x⊆[m], |B_x|≤k: max_{x:i∉B_x}(a_i(x)−b_i)≤min_{x:i∉B_x}(a_i(x)+b_i) for every i. finite W subset X, closed independent coordinate intervals; no constraint when good set empty. one datum must satisfy all native worlds; equivalently each conflicting pair at each coordinate is covered by one bad declaration. Example: 00,11,22 at k=1,b=0: pairwise overlap, no three-world overlap. Boundary: pairwise compatibility alone is insufficient except k=0 interval boxes; budgets are per world. BM/Passport joint admission, interval intersection; Run 531.
- BM-REF-134 Exact measurement arrangement: y_i∈E_i∪{one point in each complementary interval}, E_i={a_i(x)±b_i:x∈X}. finite X, real coordinates, finite closed bounds; E_i nonempty. enumerates every exact candidate fibre using at most ∏_i(2|E_i|+1) sample tuples. Example: expected 0,±2, b=1: endpoints −3,−1,1,3 and five open cells. Boundary: endpoint-only does not enumerate exact candidate sets or all admission decisions. BM finite receiver and arrangement construction; Run 531.
- BM-REF-135 Sharp global robust vector minimax radius: R²=max_y r²(t(X(y)))=max_{W jointly admissible,1≤|W|≤d+1}r²(t(W)). finite X, nonempty admitted y, Euclidean target R^d, unrestricted center; d may reduce to affine dimension. worst case needs joint support witness of at most d+1 native worlds, not just pair differences. Example: acute targets (0,0),(4,0),(2,3) share y: R²=169/36, pair bound=4. Boundary: non-Euclidean loss, constrained center and unbounded native set require separate proof. BM robust receiver synthesis of standard enclosing balls; Run 531.
- BM-REF-136 Endpoint reduction for unconstrained radius: max_y r²(t(X(y)))=max_{y∈∏_i E_i}r²(t(X(y))). closed finite intervals, finite native worlds, monotone set radius. moving to endpoint preserves all prior admitted worlds, can add more; worst unrestricted radius not reduced. Example: in 1D with a=0,0,−2,2 and b=1,k=0, endpoint maximum unrestricted radius²=1. Boundary: candidate identity and restricted output radius not monotone; endpoint-only misses admitted worst-case. BM finite robust endpoint reduction; Run 531.
- BM-REF-137 Admitted center minimax: R_adm²(y)=min_{v∈t(X(y))}max_{u∈t(X(y))}||u−v||². nonempty finite target fibre, output must be realized by one admitted world. choice of actual admitted target may cost more; adding candidates can lower this radius. Example: targets ±1 at y interior: radius²4; adding 0 gives1, despite larger fibre. Boundary: unrestricted center support and endpoint theorem do not transfer. BM/Passport constrained output rule; Run 531.
- BM-REF-138 Pair and joint-clique radius bounds: D_*²/4≤R²≤d D_*²/(2(d+1)); D_*=max jointly admissible pair ||t(x)−t(x′)||. finite nonempty native X and Euclidean target; unrestricted center; D_*=0 if only singleton overlaps. pair graph gives lower and Jung upper bound; d+1-clique support gives sharper upper bound but still may overadmit. Example: ternary 00,11,22 acute targets: pair 4, clique bound 169/36, true4. Boundary: unconditional target diameter, independently chosen corruption and coordinate bounding boxes cannot substitute for joint observation fibre. BM receiver synthesis plus standard Jung inequality; Run 531.
- GEO-REF-011 Minimum enclosing ball support: c=Σ_i λ_i p_i, λ_i≥0, Σλ_i=1, ||p_i−c||=r for active i≤d+1; r²=Σ_{i<j}λ_iλ_j||p_i−p_j||². finite nonempty target points in Euclidean R^d; unrestricted center. active points prove lower bound by weighted variance; center unique. Example: two endpoints p,q give midpoint and r²=||p−q||²/4. Boundary: not an arbitrary coordinate midpoint or a requirement to pick a target point. Standard computational geometry: Welzl 1991; Run 531.
- GEO-REF-012 Exact three-point enclosing radius: r²=L/4 if L≥a+b+c−L; otherwise r²=abc/(4 z²). a,b,c squared side lengths, L=max(a,b,c), z oriented double area, including collinear/repeated points in first case. longest diameter handles obtuse/right/degenerate triangle; acute needs circumcircle. Example: (0,0),(4,0),(2,3): a,b,c=16,13,13,z=12; r²=169/36. Boundary: do not divide by zero on collinear cases; formula limited to three points. Standard plane triangle geometry; Run 531.
- GEO-REF-013 Jung diameter inequality: D²/4≤r²≤d D²/[2(d+1)]. finite nonempty Euclidean targets in affine dimension ≤d, d≥1. pair bound lower; active weighted variance plus Σλ²≥1/(d+1) upper; regular simplex sharp. Example: equilateral triangle side D has r²=D²/3. Boundary: not generally same constant in another metric; singleton d=0 radius0. Classical Jung theorem; active-support derivation Run 531.
Edition 2.4 adds 7 structural and 3 classical reference entries, retaining the earlier 236. BM applies the joint native state witness, Passport declares observation/admission and loss obligations, GURF can use the ball as a conditional response uncertainty receiver, and SHGD is not required by this pure mathematical construction.

## Appendix A — standalone executable program
Run using node replay.js or node replay.js --full.
```js
// Run 531: exact rational finite robust vector receiver.
const full=process.argv.includes("--full"), rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)), pop=n=>{let s=0;while(n){n&=n-1;s++}return s}, ids=(b,n)=>A(n,i=>i).filter(i=>b>>i&1);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1};
const safe=n=>{if(!Number.isSafeInteger(n))throw Error("unsafe integer "+n);return n};
const Q=(a,b=1)=>{safe(a);safe(b);if(!b)throw Error("zero denom");let g=gcd(a,b)*(b<0?-1:1);return [a/g,b/g]};
const cmp=(a,b)=>Math.sign(safe(a[0]*b[1])-safe(b[0]*a[1])), add=(a,b)=>Q(safe(a[0]*b[1]+b[0]*a[1]),safe(a[1]*b[1])), mul=(a,b)=>Q(safe(a[0]*b[0]),safe(a[1]*b[1]));
const max=(a,b)=>cmp(a,b)>=0?a:b, min=(a,b)=>cmp(a,b)<=0?a:b;
const sq=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2, dist=(p,c)=>Q(safe((p[0]*c[2]-c[0])**2+(p[1]*c[2]-c[1])**2),safe(c[2]**2));
const center=(x,y,d)=>{let g=gcd(gcd(x,y),d)*(d<0?-1:1);return [x/g,y/g,d/g]};
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function circle(a,b,c){
 const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],d=2*(ux*vy-uy*vx);
 if(d===0)return null;
 const q=ux*ux+uy*uy,r=vx*vx+vy*vy;
 return center(a[0]*d+q*vy-r*uy,a[1]*d+ux*r-vx*q,d);
}
// Direct candidate center enumeration, exact rational distances.
function ball(P){let best=null;
 function offer(c){const r=P.map(p=>dist(p,c)).reduce(max,Q(0));if(!best||cmp(r,best.r)<0)best={c,r};}
 for(let i=0;i<P.length;i++){offer([...P[i],1]);for(let j=0;j<i;j++){
  offer(center(P[i][0]+P[j][0],P[i][1]+P[j][1],2));
  for(let k=0;k<j;k++){const c=circle(P[i],P[j],P[k]);if(c)offer(c);}
 }}
 return best;
}
// Independent exact radius for <=3 points via side lengths and triangle area.
function small(P){
 if(P.length<=1)return Q(0);
 const a=sq(P[0],P[1]);if(P.length===2)return Q(a,4);
 const b=sq(P[0],P[2]),c=sq(P[1],P[2]),l=Math.max(a,b,c),z=orient(...P);
 return l>=a+b+c-l?Q(l,4):Q(safe(a*b*c),safe(4*z*z));
}
function diam(P){return Math.max(0,...P.flatMap(p=>P.map(q=>sq(p,q))))}
function admitted(P){return Q(Math.min(...P.map(p=>Math.max(...P.map(q=>sq(p,q))))))}
function coordBox(P){const c=[0,1].map(i=>Math.min(...P.map(p=>p[i]))+Math.max(...P.map(p=>p[i])));return P.map(p=>dist(p,center(...c,2))).reduce(max,Q(0))}
let certificates=0;
function cert(P,b){
 const active=P.filter(p=>cmp(dist(p,b.c),b.r)===0),[x,y,d]=b.c;
 // Exact barycentric positive weights of <=3 active points; check variance lower bound.
 for(let i=0;i<active.length;i++)for(let j=i;j<active.length;j++)for(let k=j;k<active.length;k++){
  const a=active[i],v=active[j],w=active[k];let weights=null;
  if(i===j&&j===k){if(a[0]*d===x&&a[1]*d===y)weights=[Q(1),Q(0),Q(0)]}
  else if(i===j||j===k){
   const s=i===j?w:v;
   if(x*2===(a[0]+s[0])*d&&y*2===(a[1]+s[1])*d)weights=i===j?[Q(1,2),Q(0),Q(1,2)]:[Q(1,2),Q(1,2),Q(0)];
  }else{
   const ux=v[0]-a[0],uy=v[1]-a[1],vx=w[0]-a[0],vy=w[1]-a[1],z=ux*vy-uy*vx;
   if(z){let p=Q((x-a[0]*d)*vy-(y-a[1]*d)*vx,d*z),q=Q(ux*(y-a[1]*d)-uy*(x-a[0]*d),d*z);weights=[add(Q(1),Q(-add(p,q)[0],add(p,q)[1])),p,q]}
  }
  if(weights&&weights.every(p=>p[0]>=0)){
   const pts=[a,v,w];for(let j=0;j<2;j++){const z=weights.map((p,i)=>mul(p,Q(pts[i][j]))).reduce(add,Q(0));if(cmp(z,Q(b.c[j],d)))throw Error("center certificate")}
   let r=Q(0);for(let i=0;i<3;i++)for(let j=0;j<i;j++)r=add(r,mul(mul(weights[i],weights[j]),Q(sq(pts[i],pts[j]))));
   if(cmp(r,b.r))throw Error("variance certificate");certificates++;return {pts,weights};
  }
 }
 throw Error("no active certificate");
}
const reps=E=>{E=[...new Set(E)].sort((a,b)=>a-b);let q=[2*E[0]-1];for(let j=0;j<E.length;j++){q.push(2*E[j]);if(j)q.push(E[j-1]+E[j]);}q.push(2*E.at(-1)+1);return q.sort((a,b)=>a-b)};
// y2 is twice measurement; exact closed interval membership.
function candidate(obs,b,k,y2){let z=0;for(let i=0;i<obs.length;i++)if(obs[i].filter((a,j)=>Math.abs(y2[j]-2*a)>2*b[j]).length<=k)z|=1<<i;return z;}
function arrangement(obs,b,k){const m=b.length,R=A(m,j=>reps(obs.flatMap(a=>[a[j]-b[j],a[j]+b[j]]))),map=new Map();let cells=0;
 function go(y){if(y.length===m){let z=candidate(obs,b,k,y);if(!map.has(z))map.set(z,y);cells++;return;}for(const u of R[y.length])go([...y,u]);}go([]);return {map,cells,R};
}
// Independent exact joint certificate: choose <= k bad coords per world.
// For each coordinate remaining interval endpoints max(lower)<=min(upper).
let maskAttempts=0,conflictChecks=0;
function joint(obs,b,k,W){
 const m=b.length,all=A(1<<m,i=>i).filter(i=>pop(i)===k),chosen=[];
 let lo=A(m,()=>-Infinity),hi=A(m,()=>Infinity),result=null;
 function go(j,lo,hi){if(j===W.length){const y2=lo.map((l,i)=>Number.isFinite(l)?l+hi[i]:0);result={bad:[...chosen],y2};return true;}
  for(const bad of all){maskAttempts++;const nl=lo.map((l,i)=>bad>>i&1?l:Math.max(l,obs[W[j]][i]-b[i])),nh=hi.map((h,i)=>bad>>i&1?h:Math.min(h,obs[W[j]][i]+b[i]));
   if(nl.some((l,i)=>l>nh[i]))continue;chosen.push(bad);if(go(j+1,nl,nh))return true;chosen.pop();
  }return false;
 }
 go(0,lo,hi);
 if(result){
  if(W.some(i=>!(candidate(obs,b,k,result.y2)>>i&1)))throw Error("witness");
  for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)for(let l=0;l<m;l++){
   if(Math.abs(obs[W[i]][l]-obs[W[j]][l])>2*b[l]&&!((result.bad[i]|result.bad[j])>>l&1))throw Error("conflict cover");conflictChecks++;
  }
 }return result;
}
let seed=5312026;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rand()%n;
let contracts=0,cells=0,receipts=0,subsets=0,pairTests=0,jointTests=0,pairFalse=0,tripleFalse=0,cliqueFalse=0,globalPairMiss=0,globalCliqueOver=0,admissionPenalty=0,boxPenalty=0,emptyReceipts=0,zeroKChecks=0,smallChecks=0,globalWitnesses=0,localPairMiss=0,endpointCells=0,endpointChecks=0,endpointAdmissionUnder=0;
function run(obs,b,k,T,label){
 const n=obs.length,{map,cells:cc,R}=arrangement(obs,b,k);cells+=cc;contracts++;let best=Q(0),bestPair=Q(0),bestClique=Q(0),bestWitness=Q(0),bestAdm=Q(0),bestBox=Q(0),witness=[],local=[];
 // All native subset radii by exact support formula (<=3), compared to direct center search.
 const rad=new Map(),feas=new Map(),pairs=new Map();
 for(let mask=1;mask<(1<<n);mask++)if(pop(mask)<=3){
  const I=ids(mask,n),P=I.map(i=>T[i]);let r=small(P);rad.set(mask,r);smallChecks++;
  const j=joint(obs,b,k,I),literal=[...map.keys()].some(z=>(z&mask)===mask);
  if(!!j!==literal)throw Error("joint mismatch");jointTests++;feas.set(mask,!!j);
  if(I.length===2){
   const expected=obs[I[0]].filter((a,l)=>Math.abs(a-obs[I[1]][l])>2*b[l]).length<=2*k;
   if(expected!==!!j)throw Error("pair formula");pairTests++;pairs.set(mask,expected);
   if(j)bestPair=max(bestPair,r);
  }
  if(j&&cmp(r,bestWitness)>0){bestWitness=r;witness=I;}
 }
 for(let mask=1;mask<(1<<n);mask++){
  const I=ids(mask,n);let clique=true;
  for(let i=0;i<I.length;i++)for(let j=0;j<i;j++)if(!pairs.get((1<<I[i])|(1<<I[j])))clique=false;
  const truth=[...map.keys()].some(z=>(z&mask)===mask);
  // Compare independent bad-set enumeration even for >3 when pairwise compatible.
  if(I.length>3&&clique){const j=joint(obs,b,k,I);if(!!j!==truth)throw Error("higher subset mismatch");jointTests++;}
  if(!clique&&truth)throw Error("joint implies pairs");
  if(clique&&!truth){pairFalse++;if(I.length===3)tripleFalse++;else if(I.length>3)cliqueFalse++;}
  if(k===0){if(clique!==truth)throw Error("box Helly");zeroKChecks++}
  if(clique&&I.length<=3)bestClique=max(bestClique,rad.get(mask));
  subsets++;
 }
 for(const [mask,y2] of map){
  if(!mask){emptyReceipts++;continue}
  receipts++;const I=ids(mask,n),P=I.map(i=>T[i]),B=ball(P),D=diam(P),C=cert(P,B),ad=admitted(P),box=coordBox(P);
  let r=Q(0),support=0;for(const [s,v] of rad)if((s&mask)===s&&cmp(v,r)>0){r=v;support=s}
  if(cmp(B.r,r))throw Error("support mismatch");if(cmp(B.r,Q(D,4))<0||cmp(B.r,Q(D,3))>0)throw Error("Jung");
  if(cmp(B.r,Q(D,4))>0)localPairMiss++;
  if(cmp(ad,B.r)<0||cmp(box,B.r)<0)throw Error("constrained result");
  if(cmp(ad,B.r)>0)admissionPenalty++;
  if(cmp(box,B.r)>0)boxPenalty++;
  best=max(best,B.r);bestAdm=max(bestAdm,ad);bestBox=max(bestBox,box);
  if(full)local.push({mask,y2,ball:B,cert:C,diam2:D,ad,box,support});
 }
 // For unconstrained Euclidean center, radius is monotone under adjoining candidates.
 // Closed intervals admit endpoint reduction; no such monotonicity for admitted-center radius.
 let endpointBest=Q(0),endpointAdm=Q(0),E=b.map((v,j)=>[...new Set(obs.flatMap(a=>[2*(a[j]-v),2*(a[j]+v)]))]);
 const cache=new Map();
 function endpoint(y){if(y.length===b.length){endpointCells++;const mask=candidate(obs,b,k,y);if(!mask)return;let v=cache.get(mask);if(!v){const P=ids(mask,n).map(i=>T[i]);v={r:ball(P).r,ad:admitted(P)};cache.set(mask,v)}endpointBest=max(endpointBest,v.r);endpointAdm=max(endpointAdm,v.ad);return;}for(const z of E[y.length])endpoint([...y,z]);}
 endpoint([]);if(cmp(endpointBest,best))throw Error("endpoint radius");endpointChecks++;if(cmp(endpointAdm,bestAdm)<0)endpointAdmissionUnder++;
 if(cmp(best,bestWitness))throw Error("global support");globalWitnesses++;
 if(cmp(best,bestPair)>0)globalPairMiss++;
 if(cmp(bestClique,best)>0)globalCliqueOver++;
 if(full)rows.push({label,obs,b,k,T,cellCount:cc,representatives:R,receiptCount:map.size,global:best,globalPair:bestPair,cliqueBound:bestClique,globalAdmitted:bestAdm,globalBox:bestBox,endpointRadius:endpointBest,endpointAdmitted:endpointAdm,witness,local,subsets:[...feas].map(([s,v])=>({mask:s,admitted:v,r:rad.get(s)}))});
 return {best,bestPair,bestClique,bestAdm,bestBox,endpointBest,endpointAdm,receiptCount:map.size};
}
const acute=[[0,0],[4,0],[2,3]];
const tripleJoint=run([[0,0],[0,0],[0,0]],[0,0],0,acute,"acute common data");
if(cmp(tripleJoint.best,Q(169,36))||cmp(tripleJoint.bestPair,Q(4)))throw Error("acute example"); // box y=1.5, not minimax
const tripleFalseEx=run([[0,0],[1,1],[2,2]],[0,0],1,acute,"three ternary words pairwise but not joint");
if(cmp(tripleFalseEx.best,Q(4))||cmp(tripleFalseEx.bestClique,Q(169,36)))throw Error("ternary example");
const binaryFour=run([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,[[0,0],[2,0],[0,2],[2,2]],"binary four pairwise/triple but not quadruple");
const cover=joint([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,[0,1,2,3]);
if(cover)throw Error("binary quad");
for(let omit=0;omit<4;omit++)if(!joint([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,A(4,i=>i).filter(i=>i!==omit)))throw Error("binary triple");
const endpointEx=run([[0],[0],[-2],[2]],[1],0,[[-1,0],[1,0],[0,0],[0,0]],"endpoint-only admitted center failure");
if(cmp(endpointEx.bestAdm,Q(4))||cmp(endpointEx.endpointAdm,Q(1))||cmp(endpointEx.best,Q(1)))throw Error("endpoint example");
for(let t=0;t<360;t++){
 let n=3+ri(4),m=2+ri(3),obs=A(n,()=>A(m,()=>ri(5)-2)),b=A(m,()=>ri(3)),T=A(n,()=>[ri(9)-4,ri(9)-4]);
 for(let k=0;k<=Math.min(2,m);k++)run(obs,b,k,T,"seeded "+t);
}
// Pure geometry exhaustive distinct subsets on a 3x3 grid, plus all ordered triples with repeats.
const grid=A(9,i=>[i%3,Math.floor(i/3)]);let geoSets=0,geoTriples=0;
for(let mask=1;mask<512;mask++){const P=ids(mask,9).map(i=>grid[i]),B=ball(P);let r=Q(0);
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){r=max(r,small([P[i],P[j]]));for(let k=0;k<j;k++)r=max(r,small([P[i],P[j],P[k]]));}
 if(cmp(B.r,r))throw Error("geo support");cert(P,B);geoSets++;if(full)rows.push({kind:"geometry",mask,ball:B,supportRadius:r});
}
for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let k=0;k<9;k++){const P=[grid[i],grid[j],grid[k]];if(cmp(ball(P).r,small(P)))throw Error("repeat triple");geoTriples++;}
const result={run:531,contracts,cells,receipts,emptyReceipts,subsets,pairTests,jointTests,maskAttempts,conflictChecks,pairFalse,tripleFalse,cliqueFalse,zeroKChecks,smallChecks,certificates,globalWitnesses,globalPairMiss,globalCliqueOver,localPairMiss,admissionPenalty,boxPenalty,endpointCells,endpointChecks,endpointAdmissionUnder,geoSets,geoTriples,examples:{tripleJoint,tripleFalseEx,binaryFour,endpointEx}};
console.log(JSON.stringify(full?{result,rows}:result));
```

## Appendix B — original compact output
```json
{"run":531,"contracts":1084,"cells":5433900,"receipts":14171,"emptyReceipts":976,"subsets":29924,"pairTests":8826,"jointTests":27243,"maskAttempts":138152,"conflictChecks":166948,"pairFalse":462,"tripleFalse":143,"cliqueFalse":319,"zeroKChecks":9982,"smallChecks":22533,"certificates":14682,"globalWitnesses":1084,"globalPairMiss":283,"globalCliqueOver":12,"localPairMiss":1817,"admissionPenalty":10251,"boxPenalty":3320,"endpointCells":256552,"endpointChecks":1084,"endpointAdmissionUnder":78,"geoSets":511,"geoTriples":729,"examples":{"tripleJoint":{"best":[169,36],"bestPair":[4,1],"bestClique":[169,36],"bestAdm":[13,1],"bestBox":[25,4],"endpointBest":[169,36],"endpointAdm":[13,1],"receiptCount":2},"tripleFalseEx":{"best":[4,1],"bestPair":[4,1],"bestClique":[169,36],"bestAdm":[16,1],"bestBox":[4,1],"endpointBest":[4,1],"endpointAdm":[16,1],"receiptCount":7},"binaryFour":{"best":[2,1],"bestPair":[2,1],"bestClique":[2,1],"bestAdm":[4,1],"bestBox":[2,1],"endpointBest":[2,1],"endpointAdm":[4,1],"receiptCount":9},"endpointEx":{"best":[1,1],"bestPair":[1,1],"bestClique":[1,1],"bestAdm":[4,1],"bestBox":[1,1],"endpointBest":[1,1],"endpointAdm":[1,1],"receiptCount":6}}}
```
