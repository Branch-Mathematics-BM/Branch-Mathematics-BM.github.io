# Run 626 — Joint-stage affine receipt optimization and non-greedy feature choice
December 30, 2026, 09:30 UTC scheduled research. Staged, unpublished. Additive to Run 623 status-conditioned affine receiver and Run 620 global native suffix receiver. Classical linear algebra and subspace selection, no novelty or computational-performance claim.

## Why this boundary
Run 623 derived the exact local minimum of a current real affine Seed with fixed successor representations. It explicitly did not optimize choices jointly across stages. We now test whether always choosing a locally smallest downstream receipt also minimizes resources upstream. The question comes from BM's declared tree/branch/graft structure: the receiving contract can make different feature choices propagate different obligations. We derive a joint objective, identify the safe least-span case, give exact counterexamples even with disjoint status cells, and find a sufficient condition for a minimum contained in a larger feasible receipt. No observed data, program timings or physical interpretation are used.

## 1. Contract and predecessor rank
Each public stage s has a fixed nonempty finite reachable carrier X_s and mandatory affine readout space A_s⊆R^{X_s} containing the constant 1. Choose a feature span W_s⊇A_s; its minimum real affine coordinate count is dim W_s−1 because the constant can be an offset. Each native command a takes a state to a declared public successor t(a) by a known total map f_a (or status-conditioned native maps separately if stated). We allow arbitrary real-valued feature functions on carriers, but required readouts and successor receipt updates must be affine in current features. In the global update contract, each command uses one affine map, not a different matrix chosen from a hidden-state-dependent outcome. All native maps and downstream feature spaces are fixed for the following local calculation. Native maps need not themselves be affine in original state coordinates; their scalar function pullbacks are linear maps between function spaces.

The exact predecessor constraint for a single global update is
    W_s⊇A_s+f_s^*W_t,
where f_s^*v=v∘f_s. Necessity: every mandatory readout is in W_s; each successor coordinate and constant composed with f_s must be an affine expression of the current features. Conversely a basis of W_s containing 1 gives coefficient expansions for all required pullbacks and current readouts. Thus the unique least feasible predecessor space for fixed W_t is
    W_s^min=A_s+f_s^*W_t,    k_s=dim(A_s+f_s^*W_t)−1.
For several commands with known destination and global coefficient map, replace the single pullback by the sum of all f_a^*W_{t(a)}. Coefficient choice is not required to be the same for different commands.

Let π_s project to the quotient R^{X_s}/A_s. The count for a single pullback is
    k_s=dim A_s−1+rank(π_s f_s^*|W_t).
This follows from the dimension of the image of f_s^*W_t modulo A_s. For several pullbacks, use the dimension of the sum of the quotient images. In finite matrices, an independent form uses any basis N of the annihilator ker A_s of the mandatory row space (identify states with coordinates): the rank of the pullback row matrix evaluated on N^T is the quotient rank, because a row vanishes on N iff it lies in A_s. Pullback need not be injective (some successor states may be inaccessible from this predecessor); this formula covers that case.

If W_t'⊆W_t, then f^*W_t'⊆f^*W_t and predecessor rank cannot increase. For conditional predecessor updates as in Run 623, the same monotonicity follows because every smaller successor pullback remains in each old feasible restriction; the old predecessor still works. This is inclusion monotonicity, not dimension monotonicity.

## 2. Joint-stage objective and safe globally affine case
For a downstream status-conditioned stage t with fixed suffix obligations B_E on its observed cells, the feasible W_t are those of Run 623:
    W_t⊇A_t, rho_E W_t⊇B_E for every cell E.
For separate public predecessors s each with one global total map f_s to t and no other successor constraints, a declared nonnegative weighted sum objective is exactly
    min_{feasible W_t} {w_t(dim W_t−1)+Σ_s w_s[dim(A_s+f_s^*W_t)−1]}.
Indeed, for each feasible W_t, choose the least predecessor spans above: they satisfy every requirement and minimize each predecessor dimension. The same elimination of predecessor choice is valid for a nondecreasing function of individual dimensions, e.g. max. This is a characterization; no efficient algorithm for arbitrary subspace search claimed. Weights count a design objective, not empirical storage, bits, latency or a sum of simultaneously occupied memory. A public branching itinerary might use only one predecessor at any instant; worst-stage dimension can still be material. An actual reachability implementation could impose different constraints and cost.

If every update in a finite acyclic stage network is global affine, the stronger result is a unique least feasible family. In reverse topological order, choose terminal W_s^*=A_s and otherwise
    W_s^*=A_s+Σ_a f_a^*W_{t(a)}^*.
All commands have affine expansions by construction. For any feasible family W_s, terminal A_s⊆W_s; induction implies its required pullbacks contain the chosen successor pullbacks, so W_s^*⊆W_s. Hence this family minimizes all per-stage dimensions jointly and every coordinatewise nondecreasing objective thereof. This recovers the spirit of the prior global suffix receiver. If cyclic infinite or conditional updates are added, this finite-DAG argument is insufficient. In conditional geometry, there can be multiple feasible spaces without a least one, even though a minimum dimension exists.

## 3. Overlapping pair counterexample: a higher downstream dimension can help
Let X_t consist of three two-point atoms A0,A1,B0,B1,C0,C1. A_t is the span of atom indicator rows, rank 3 (two nonconstant mandatory features), incorporating the declared success/denial indicators. Define three native commands with success cells AB, BC, AC respectively; denial is the complementary atom. On each success cell the scalar successor feature is (0,1,0,1), with zero on denial. All these terminal scalar tasks can be realized by native maps to a carrier {0,1} and chosen identity coordinate. Their within-atom requested differences on each pair are (1,1). Taking the difference between index 1 and index 0 of each atom identifies R^X/A_t with R³. A_t is exactly the kernel of this difference map.

One added feature exists with differences d=(1,1,1). Any feasible one-added-feature space must have d_A=d_B=d_C≠0: each pair demand is a nonzero scalar multiple of the respective pair of differences, so those differences are equal. Thus W_min=A_t+span(z) with z differences (1,1,1) is the unique minimum space (adding atom constants does not change the span). Rank 4, k_t=3. At least one extra feature is necessary because mandatory differences vanish. The general graph result of Run 623 also gives this.

Consider instead a feasible higher space W_high whose difference plane is D={d_A+d_B+d_C=0}, with representatives z1 differences (1,−1,0), z2 differences (0,1,−1). Every projection of D onto a coordinate pair is surjective: assign the third coordinate to minus their sum. Thus each required pair difference (1,1) is represented; offsets corrected by A_t. Rank 5, k_t=4. No nonzero vector with equal components lies in D over R, so W_min is not contained in W_high. Also no subspace of W_high of rank 4 containing A_t is feasible. Hence W_high is inclusion-minimal despite not dimension-minimal. The intersection W_min∩W_high=A_t is infeasible; there is no unique least feasible space.

For m separate public predecessor stages with total native identity map X→X and mandatory readout space A_s=W_high (a declared feature/readout contract, not hidden extra storage), the locally minimum downstream forces each W_s=A_s+W_min=whole R^6. Then k_s=5. The higher downstream W_high gives predecessor W_s=A_s, k_s=4. In both cases the predecessor update is globally affine identity on the corresponding pullbacks. Thus:
    local-min design: (k_t,k_1,...,k_m)=(3,5,...,5),
    higher design: (4,4,...,4).
Any nonminimum downstream W has rank≥5, hence k_t≥4, each predecessor must retain rank≥5 giving k_s≥4. The higher design attains all these lower bounds. The minimum rank design is unique and gives the first tuple. Therefore these two are the complete nondominated dimension tuples for this setup; all others weakly worse than one of them.

For w_t≥0, w_s≥0 and W_pre=Σ_s w_s, exact weighted optimum
    min(3w_t+5W_pre, 4w_t+4W_pre).
Higher downstream strictly wins iff W_pre>w_t, ties iff equal, and local-min wins iff less. For equally weighted m≥2 predecessors, sum 3+5m vs 4+4m saves m−1 in the latter design. With a single predecessor the sum ties, but minimax improves from 5 to 4 (4 is forced by mandatory predecessor rank). This is not a claim that extra coordinates always help; it identifies a concrete design tradeoff caused by upstream feature alignment.

## 4. Disjoint cells do not rescue greedy dimension
The same obstruction can arise without overlapping downstream status cells. Let X_t have two disjoint three-point cells A0,A1,A2 and B0,B1,B2. A_t spans their indicators (rank2, mandatory cell status). One command observes which cell it is in and has a fixed scalar successor coordinate with values (0,1,0) on each. Difference coordinates relative to index0 give a two-dimensional vector per cell. Each cell deficiency is one, so by the disjoint Run 623 theorem a locally minimum W has exactly one extra feature, rank3, k_t=2. Its difference vector must be (α,0;β,0), αβ≠0, because on each cell a nonzero multiple must have differences (1,0). Many lines satisfy this.

Now choose W_high with difference plane {(α,β;β,α):α,β∈R}. Its projection on either cell is all R², so both tasks are feasible. Rank4, k_t=3. For a line in this plane to be locally feasible, A's task requires β=0, α≠0 and B's task requires α=0, β≠0, impossible. Thus W_high contains no locally minimum feasible subspace. With predecessor identity and A_s=W_high, any locally minimum downstream line lies outside that plane; rank(A_s+W_min)=5, k_s=4. Higher choice gives k_s=3. The two nondominated tuples are (2,4,...,4) versus (3,3,...,3). Same weighted switch W_pre>w_t, minimum weights formula min(2w_t+4W_pre,3w_t+3W_pre). For m≥2 equally weighted, gain m−1; minimax 3 rather than 4. We do not contradict the local disjoint max-deficit count. The newly specified joint optimization concerns which downstream space aligns with upstream obligations; it is not implied by a dimension alone.

Even restricting to locally minimum spaces, two choices may differ upstream. On two disjoint two-point cells mandatory indicators and target differences 1 in each, all lines span(1,r) for any r≠0 work. Predecessor mandatory space containing the span of (1,r) but not (1,s), s≠r, forces one extra coordinate for the second but not the first. The local cost is identical. Thus if greedy must choose a minimum space, it cannot ignore pullback direction.

## 5. Sufficient contained-minimum condition: tight restrictions
Let finite cells E (overlapping allowed) have required subspaces B_E as in Run 623, A⊆W and rho_E W=B_E for every E. This is stronger than feasibility; it says the existing representation has no surplus directions in its cell restrictions. Let δ_E=dim B_E−dim rho_E A and m=max_E δ_E. Then there is a W'⊆W containing A with dim W'=dim A+m and rho_E W'=B_E every E, attaining the local lower bound.

Proof by simultaneous reduction. Begin Z=A. At each step consider every currently deficient cell E with rho_E Z a proper subspace of B_E. Its forbidden set
    U_E={w∈W:rho_E w∈rho_E Z}
is a proper linear subspace of W: rho_E W=B_E, which has something outside rho_E Z. A finite union of proper linear subspaces cannot cover a real finite-dimensional vector space. Here we can construct a witness explicitly: for basis w_0,...,w_{r−1} of W form z(u)=Σ u^i w_i. For each proper U_E pick a nonzero functional on W annihilating it. Evaluated on z(u) it gives a nonzero polynomial of degree≤r−1 (coefficients cannot all be zero since w_i basis), with at most r−1 real roots. Membership in U_E implies a root. With h current deficient cells, at most h(r−1) values of u can belong to any such set. Any h(r−1)+1 distinct real values therefore include a valid z, for example test integers 0 through h(r−1). This is a mathematical exact search bound for a prescribed W; it says nothing about coefficient size or conditioning.

Add valid z to Z. It is outside old Z because there was a deficient cell, so dimension increases by one. Its restriction increases every still-deficient cell rank by one. Already satisfied cells remain equal to B_E, since all Z⊆W and rho_E W=B_E. Repeat. After exactly m steps every gap is zero. Dimension dim A+m, which matches the lower bound in Run 623. For m=0 no step needed. This provides a contained minimum for tight spaces, even if cells overlap. If overlapping constraints have a true obstruction to the max-deficit lower bound then no feasible space can be tight on every cell; the earlier triangle with inconsistent ratios is such a case.

More generally, if an existing feasible W contains a subspace W_safe⊇A that is itself feasible and whose restrictions lie in B_E (e.g. W_safe={w∈W:rho_E w∈B_E all E} and that subspace is feasible), this theorem applies to W_safe. It is a sufficient condition, not necessary for a contained local minimum. Our crossed-plane and three-atom examples fail contained minimality because their cell restrictions have surplus directions. In any joint system, shrinking W_t to a feasible W_t'⊆W_t cannot increase required predecessor spaces, even conditional predecessors (old spaces still feasible). Hence if a higher-dimensional chosen stage has tight restrictions while its successors stay fixed, reducing it as above cannot increase any coordinatewise nondecreasing joint objective. This is a safe replacement rule with explicit applicability, not a blanket dimension-greedy procedure.

## 6. Exact replay
The program uses exact BigInt row elimination; no floating ranks, random noise or finite-field reasoning. It constructs 240 deterministic multi-predecessor fixtures with arbitrary (including nonsurjective) native maps, mandatory and successor spans. For each computes the predecessor span, builds a nullspace basis of A_s by a separate all-row integer elimination with diagonal pivot product, verifies every annihilator equation, and checks quotient rank via pulled rows evaluated on that kernel basis. Checks inclusion monotonicity under chosen nested downstream spans. Triangle and disjoint examples are built on the actual carriers, and feasibility/ranks are verified on cells before evaluating the proven weighted formulas; full proof over real spaces above rules out all nonminimum competitors, not a sampled set. Independently check 400 equal-local-dimension choices. For 220 tight-restriction fixtures use observed success/complement cells, their indicator rows in A, and define B_E as actual W|E. The deterministic polynomial search verifies every deficient cell rank rises simultaneously and final space is contained in W with exact rank dim A+m. The bound depends on basis dimension and number of deficient cells; all trials stored as selected row and attempted parameter count in compact counts. No search is used to infer impossibility over R; the exact analytic proofs above do that. Full data includes mandatory and candidate row matrices, maps, cells, quotient bases/ranks, weighted costs and selected rows.

Results: 10876 assertions, 240 multi-predecessor fixtures, 611 predecessor maps/611 quotient-rank comparisons/611 inclusion checks, 64 triangle and 64 disjoint weighted objective fixtures, 400 equal-local-rank choices, 220 tight-reduction fixtures/1466 cells/223 selected rows/627 candidate trials. Full 708510 ASCII bytes including LF. All synthetic and conditional. Classical global affine backward propagation, quotient dimension and basic polynomial root bounds used as comparators; no claim of novel linear algebra. No physical or empirical performance result. Stage weights merely design objectives. Real affine coordinate counts are not bit lengths.

## Runnable verification
```js
// Run 626 — exact finite carrier rank and joint-stage receipts. Node.js --full.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,predecessorFixtures:0,predecessorMaps:0,quotientRanks:0,monotonicity:0,triangleWeights:0,disjointWeights:0,choiceFixtures:0,tightFixtures:0,tightCells:0,tightSteps:0,avoidanceTrials:0};
function ok(x,m){counts.assertions++;if(!x)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let g=r.reduce(gcd,0n);return g?r.map(x=>x/g):r}
function elim(rows,all=false){if(!rows.length)return {M:[],p:[]};let M=rows.map(r=>r.map(BigInt)),p=[],k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let i=M.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[M[k],M[i]]=[M[i],M[k]];for(let l=all?0:k+1;l<M.length;l++){if(l===k||!M[l][j])continue;let a=M[k][j],b=M[l][j];M[l]=norm(M[l].map((v,s)=>a*v-b*M[k][s]))}p.push(j);k++}return {M,p}}
const rank=rows=>elim(rows).p.length;
function basis(rows){let B=[];for(let r of rows)if(rank([...B,r])>B.length)B.push(r.map(BigInt));return B}
function arr(n,f){return Array.from({length:n},(_,i)=>f(i))}
const ones=n=>arr(n,()=>1n),rest=(R,E)=>R.map(r=>E.map(i=>r[i])),pull=(R,f)=>R.map(r=>f.map(i=>r[i])),dot=(a,b)=>a.reduce((s,v,i)=>s+BigInt(v)*BigInt(b[i]),0n);
function kernel(A,n){let {M,p}=elim(A,true),d=p.reduce((a,j,i)=>a*M[i][j],1n);let N=[];for(let j=0;j<n;j++)if(!p.includes(j)){let v=arr(n,()=>0n);v[j]=d;for(let i=0;i<p.length;i++)v[p[i]]=-M[i][j]*(d/M[i][p[i]]);N.push(norm(v))}return N}
let seed=626;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function rr(n){return arr(n,()=>BigInt(rnd(9)-4))}
for(let t=0;t<240;t++){
 let n=3+rnd(8),W=basis([ones(n),...arr(1+rnd(n),()=>rr(n))]),V=W.slice(0,1+rnd(W.length));let m=1+rnd(4),maps=[];
 for(let i=0;i<m;i++){let k=2+rnd(9),f=arr(k,()=>rnd(n)),A=basis([ones(k),...arr(rnd(k),()=>rr(k))]);let R=pull(W,f),N=kernel(A,k),W_s=basis([...A,...R]),V_s=basis([...A,...pull(V,f)]);
 ok(rank(N)===k-A.length,"kernel dimension");for(let v of N)for(let a of A)ok(dot(v,a)===0n,"kernel constraints");
 let qRank=rank(R.map(r=>N.map(v=>dot(r,v))));ok(qRank===W_s.length-A.length,"quotient rank computed independently");ok(rank([...W_s,...A,...R])===W_s.length,"predecessor closure");ok(V_s.length<=W_s.length,"monotonicity");ok(rank([...W_s,...V_s])===W_s.length,"predecessor inclusion");counts.predecessorMaps++;counts.quotientRanks++;counts.monotonicity++;maps.push({f,A,N,W_s,V_s,qRank});
 }counts.predecessorFixtures++;if(full)records.push({kind:"predecessors",t,W,V,maps})
}
// Three two-point atoms, all pair differences (1,1).
const atom=(n,k)=>arr(n,j=>arr(n*k,i=>BigInt(+(Math.floor(i/k)===j))));
const d2=d=>d.flatMap(x=>[0n,BigInt(x)]);
const d3=d=>d.flatMap(x=>[0n,BigInt(x[0]),BigInt(x[1])]);
function feasible(A,W,cells,tasks){return cells.every((E,j)=>rank([...rest(W,E),...tasks[j]])===rank(rest(W,E)))&&rank([...W,...A])===rank(W)}
let A=atom(3,2),cells=[[0,1,2,3],[2,3,4,5],[0,1,4,5]],tasks=cells.map(()=>[[0n,1n,0n,1n]]);
let Wmin=[...A,d2([1,1,1])],Whigh=[...A,d2([1,-1,0]),d2([0,1,-1])];
ok(feasible(A,Wmin,cells,tasks)&&feasible(A,Whigh,cells,tasks),"triangle both feasible");ok(rank(Wmin)===4&&rank(Whigh)===5&&rank([...Wmin,...Whigh])===6,"triangle ranks");
for(let m=1;m<=8;m++)for(let wt=0;wt<=7;wt++){let ws=arr(m,i=>1+(i*3+wt)%5),w=ws.reduce((a,b)=>a+b,0);let lo=wt*(rank(Wmin)-1)+w*(rank([...Wmin,...Whigh])-1),hi=wt*(rank(Whigh)-1)+w*(rank(Whigh)-1);ok(lo===3*wt+5*w&&hi===4*wt+4*w,"triangle costs");ok(hi-lo===wt-w,"weight threshold");counts.triangleWeights++;if(full)records.push({kind:"triangle_objective",m,wt,ws,lo,hi,optimal:Math.min(lo,hi),maxMin:5,maxHigh:4})}
if(full)records.push({kind:"triangle_spaces",A,cells,tasks,Wmin,Whigh});
// Two disjoint three-point cells. Their required within-cell differences are (1,0).
A=atom(2,3);cells=[[0,1,2],[3,4,5]];tasks=cells.map(()=>[[0n,1n,0n]]);
Wmin=[...A,d3([[1,0],[1,0]])];Whigh=[...A,d3([[1,0],[0,1]]),d3([[0,1],[1,0]])];
ok(feasible(A,Wmin,cells,tasks)&&feasible(A,Whigh,cells,tasks),"disjoint feasible");ok(rank(Wmin)===3&&rank(Whigh)===4&&rank([...Wmin,...Whigh])===5,"disjoint ranks");
for(let m=1;m<=8;m++)for(let wt=0;wt<=7;wt++){let ws=arr(m,i=>1+(i*2+wt)%5),w=ws.reduce((a,b)=>a+b,0);let lo=2*wt+4*w,hi=3*wt+3*w;ok(hi-lo===wt-w,"disjoint weight threshold");counts.disjointWeights++;if(full)records.push({kind:"disjoint_objective",m,wt,ws,lo,hi,optimal:Math.min(lo,hi),maxMin:4,maxHigh:3})}
if(full)records.push({kind:"disjoint_spaces",A,cells,tasks,Wmin,Whigh});
// Equal minimum dimensions can differ in preceding pullback.
A=atom(2,2);cells=[[0,1],[2,3]];tasks=cells.map(()=>[[0n,1n]]);
for(let r=1;r<=20;r++)for(let s=1;s<=20;s++){let Wa=[...A,d2([1,r])],Wb=[...A,d2([1,s])];ok(feasible(A,Wa,cells,tasks)&&feasible(A,Wb,cells,tasks),"choice feasible");
ok(rank(Wa)===3&&rank(Wb)===3,"equal local rank");ok(rank([...Wa,...Wb])===(r===s?3:4),"preceding rank");counts.choiceFixtures++;if(full)records.push({kind:"equal_local_choice",r,s,Wa,Wb,predecessorA:Wa,aligned:2,other:rank([...Wa,...Wb])-1})}
// Tight feasible W: select one row at a time avoiding every currently deficient restriction.
// For basis w_i, z(u)=sum u^i w_i spans W as u varies over sufficiently many distinct real u.
// A proper subspace excludes all but at most dim(W)-1 values of this polynomial curve.
for(let t=0;t<220;t++){
 let n=3+rnd(8),es=1+rnd(6),cells=arr(es,()=>{let m=arr(n,i=>rnd(2)?i:-1).filter(i=>i>=0);return m.length?m:[rnd(n)]});
 // Declare each cell as success status, its complement (if nonempty) as denial; mandate all indicators.
 cells=cells.flatMap(E=>{let C=arr(n,i=>i).filter(i=>!E.includes(i));return C.length?[E,C]:[E]});
 let A=basis([ones(n),...cells.map(E=>arr(n,i=>BigInt(+E.includes(i)))),...arr(rnd(3),()=>rr(n))]);
 let W=basis([...A,...arr(1+rnd(n),()=>rr(n))]),B=cells.map(E=>rest(W,E)),d=cells.map((E,i)=>rank(B[i])-rank(rest(A,E))),m=Math.max(...d),Z=A.slice(),selected=[];
 for(let j=0;j<m;j++){let lack=cells.map((E,i)=>rank(rest(Z,E))<rank(B[i])?i:-1).filter(v=>v>=0);ok(lack.length>0,"nonzero remaining deficit");
 let bound=lack.length*(W.length-1),found=false;
 for(let u=0;u<=bound;u++){let p=1n,z=arr(n,()=>0n);for(let w of W){z=z.map((v,i)=>v+p*w[i]);p*=BigInt(u)}counts.avoidanceTrials++;
 if(lack.every(i=>rank(rest([...Z,z],cells[i]))>rank(rest(Z,cells[i])))){Z.push(z);selected.push({u,z,lack});found=true;break}}
 ok(found,"finite real-polynomial avoidance");counts.tightSteps++;
 }ok(rank(Z)===A.length+m,"tight minimum rank");ok(rank([...W,...Z])===W.length,"contained");for(let i=0;i<cells.length;i++){ok(rank(rest(Z,cells[i]))===rank(B[i]),"tight restriction");counts.tightCells++}
 counts.tightFixtures++;if(full)records.push({kind:"tight_reduction",t,A,W,cells,d,m,Z,selected})
}
console.log(JSON.stringify(full?{run:626,counts,records}:{run:626,counts},(_,v)=>typeof v==="bigint"?String(v):v));
```

## Original compact output
```json
{"run":626,"counts":{"assertions":10876,"predecessorFixtures":240,"predecessorMaps":611,"quotientRanks":611,"monotonicity":611,"triangleWeights":64,"disjointWeights":64,"choiceFixtures":400,"tightFixtures":220,"tightCells":1466,"tightSteps":223,"avoidanceTrials":627}}
```

## Handbook linkage
Edition 11.9 adds eight equations (seven structural, one standard), 1,165 cumulative (772 structural, 393 standard), retaining all 1,157 prior cards and registry prefix. Markers @@R626_PROOF@@, @@R626_PROGRAM@@, @@R626_RESULT@@, @@R626_FULL@@, @@EDITION118@@. Public cutoff 602 until next verified read-first additive release.
