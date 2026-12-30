# Run 623 — Local status-conditioned affine receipt dimensions
December 30, 2026, 08:00 UTC scheduled research. Staged, not yet published. Additive to Frozen V1 §§2–6 and Run 620 finite-horizon guarded receiver. Ordinary finite-dimensional linear algebra; no claim of originality, global optimization, benchmark superiority, or physical validation.

## Why this boundary
Run 620 found two different affine dimensions depending on whether a command may choose its update matrix after observing its declared status. The prior global suffix-space rank is exact for a single affine update, but conditional update need not preserve every global pullback. We ask for the exact number of current real-valued coordinates when a common input Seed must work for any permitted command, and each updater may use the status it actually observes. No input is reconstructed by fitting test outcomes.

## Contract
Let X be a nonempty finite reachable current carrier at a fixed public stage. The native equations and admitted commands are pinned. A command a is total on X, including valid failure/denial branches, and has an observed finite status which determines its public successor stage t; charged cost may be part of that status. The status cells E partition X for that command. The native next-state map f_a on E takes values in the declared successor carrier X_t. The successor receiver has already been chosen: V_t is the span of its coordinate functions together with the constant 1. Different E can go to different t.

A is the linear span in R^X of the constant 1, all current mandatory affine readouts H, and declared status indicators g_a (one-hot rows for finite multiway status). These are additional affine obligations, regardless of how the native engine resolves status. The current feature span W=span(1,R_1,...,R_k) must contain A. Coordinates may be arbitrary real-valued functions of the current state; affine maps are permitted on the current features. For each command, the affine update coefficients may be selected solely using the permitted public stage, command and its observed outcome. In particular, the update does not get to use an unobserved finer subdivision or an arbitrary nonlinear branch on the Seed. Side information treated as affine readouts is not automatically a permission to choose arbitrary update matrices. Native successor choices, status generation, authorization, and receipt features are fixed; no hidden-law reselection. This is local minimization for those fixed downstream choices; optimizing downstream and upstream jointly over a horizon is not solved here.

## 1. Exact restriction
Let rho_E: R^X→R^E be restriction. For each observed cell E and command a define the space of required restricted rows
    B_E = span(rho_E A, {v∘f_a|E : v∈V_t}).
If several commands have exactly the same E, aggregate their required rows; this changes neither the domain nor the criterion. Only nonempty cells enter the optimization.

Theorem. W is feasible iff A⊆W and rho_E W⊇B_E for every E.
Proof: if a conditional affine map computes the successor coordinates, each successor row restricted to E is the restriction of an affine linear combination of the current coordinates. The mandatory current affine rows must also be retained; hence the inclusion. Conversely, choose a basis of W containing 1. The inclusion supplies an expansion in the restricted basis for every successor coordinate on E. Use the coefficients as the corresponding affine matrix and offset in that observed branch. Nonunique coefficient choices on E do not alter the function on E. Any mandatory row in A is recovered globally by a single affine expansion. This constructs all legal updates, proving sufficiency. A known public destination t allows its own output feature dimension. No claim about hidden t.

As a basis of W containing 1 has dim W−1 nonconstant coordinates, and k coordinates can span at most k+1 including 1, the exact local optimum is
    k_min = min{dim W−1 : A⊆W, rho_E W⊇B_E for every E}.
Full W=R^X is always feasible, so the minimum exists. Affine dimension is not the number of bits or the complexity of computing, storing or evaluating features.

## 2. Partial-row completion
Define δ_E=dim B_E−dim(rho_E A)≥0. Select β_E1,...,β_Eδ_E in B_E representing a quotient basis modulo rho_E A. Each is a partial row fixed on E only. Complete its other entries arbitrarily in R. Write A_basis for any row basis of A.
    k_min = min_{all such completions} rank([A_basis; all completed β_Ej])−1.
Necessity: every feasible W contains extensions of each β_Ej by the restriction criterion. The stacked matrix lies in W, so the minimum rank is no larger than dim W. Sufficiency: each completion stacked with A spans a W whose restriction contains rho_E A and all quotient basis rows, thus contains B_E. Then the rank minus one is a feasible coordinate count. Both inequalities give equality. The optimization is over real completions, not over a finite sample of candidates. It is a characterization, not a claimed efficient general algorithm. Ordinary full-carrier row rank and matrix completion are the standard mathematical comparators.

For each E, any W⊇A adds at most dim W−dim A independent restricted rows beyond rho_E A. Hence
    dim A−1+max_E δ_E ≤ k_min ≤ min(|X|−1, dim A−1+Σ_E δ_E).
The upper bound follows by independently extending all deficiency rows with zeros off their cells (or use R^X). The lower bound does not in general meet the upper.

## 3. Common disjoint partition
If all constraints use a common disjoint partition E_1,...,E_p which the updater is actually permitted to observe, the lower bound is exact. Put m=max δ_E. For j=1,...,m define a global z_j(x) by β_Ej(x) on E if j≤δ_E, zero otherwise. This makes sense because cells are disjoint. Every required restricted row is then in span(rho_E A,rho_E z_j). Thus dim span(A,z_1,...,z_m)≤dim A+m; the lower bound forces equality and
    k_min = dim A−1+m.
The rule includes one command with many observed outcomes; if all commands can observe the same jointly declared status vector, it also applies after aggregating permissible updates on that common partition. If each command may only select on its own status, replacing it by the common refinement changes the contract and cannot be used to claim a cheaper receipt.

## 4. Exact six-state overlap obstruction
Take X=(A0,A1,B0,B1,C0,C1). Mandatory rows span the three atom indicators, rank 3 (so 2 nonconstant mandatory features). Three commands have success cells AB, BC, AC and complementary single-atom denial cells. The fixed scalar successor coordinate has success-cell values (0,1,0,1) on AB, (0,1,0,1) on BC, and (0,1,0,2) on AC, with zero on denial. This is realizable by native maps to a scalar successor whose carrier is {0,1,2} and whose chosen feature is identity; status is pinned by the respective success set. Each success cell has deficiency one, each denial zero. The separate lower bound would give k≥3.

Subtract the value at index 0 of each atom from its value at index 1. Mandatory rows vanish under these difference maps. If only one added feature z exists, let its differences be d_A,d_B,d_C. On AB both requested differences are 1, so some scalar multiple of (d_A,d_B) must equal (1,1), yielding d_A=d_B≠0. On BC we obtain d_B=d_C≠0. On AC the demand (1,2) yields d_C=2 d_A. Contradiction over R. The missing coordinate is forced by overlap, not by numerical fitting.

Two added features z=(0,1,0,1,0,1) and w=(0,0,0,0,0,1) suffice: AB and BC use z, AC uses z+w. Denial uses constant zero. Values at index 0 already match; the mandatory atom indicators would also permit arbitrary offsets per atom. W has rank 5, so the true minimum k=4. The disjoint refinement of the three success statuses has atom cells, but own-status update cannot silently choose on that refinement. Even if status indicator readouts are retained, their use to select coefficients in this model is restricted to the current command.

## 5. General pair graph with nonzero required differences
A slightly broader exact result explains the obstruction. Let n≥2 two-point atoms, mandatory span all atom indicators. For every edge (i,j) of a finite graph (at least one edge), one command success cell is union of atoms i,j; its required scalar task has within-atom differences r_ij,s_ij both nonzero and may have arbitrary offsets. Complement tasks require only mandatory rows. Distinct tasks on identical pairs may be represented as parallel edges; the statement covers them with the two-edge consistency condition. A one-extra-feature receipt exists iff there is a vector d_i with all incident-vertex entries nonzero and d_j=(s_ij/r_ij)d_i for each oriented edge. Necessity follows by subtracting within-atom values as above. Sufficiency: choose one global feature with values (0,d_i) per atom, let the success affine coefficient be r_ij/d_i=s_ij/d_j, and correct any baseline offsets using the mandatory atom indicators. Isolated atoms can have arbitrary nonzero d_i.

Equivalently the product of ratios around every oriented cycle is 1, reversing an edge inverts its ratio. If a potential exists the products telescope. Conversely choose one nonzero root value per connected component, propagate along paths; cycle consistency makes all path assignments identical. This is an exact rational or real algebraic test on edge ratios. If any cycle fails, at least two extra features are necessary. Two always suffice: choose their difference vectors as (1,...,1) and (t_1,...,t_n) with distinct real t_i; on every edge the 2×2 difference matrix has determinant t_j−t_i≠0 and hence represents every requested pair of differences. Mandatory rows adjust offsets. With an edge present at least one feature is forced, so the exact k is n for consistent ratios and n+1 otherwise. No edge case: no extra feature forced. Zero required differences, nonconstant mandatory readouts, higher-dimensional atoms or more general cell structures require the general rank-completion criterion, not this formula.

## 6. Connection and boundaries
Run 620's sign-flip command on x∈{−2,−1,1,2}: A=span(1,x,g), g=1[x≥0], rank 3. f(x)=−x on g=1 and x on g=0. A single affine update needs rank 4 because f independent of 1,x,g; with observed status, each cell uses ±x, so no additional coordinate. This is not a contradiction of the global suffix theorem; it demonstrates the effect of a different updater contract.

Unconstrained discrete encoding, nonlinear decoding, arbitrary status-dependent computations, total information carried by a status signal, and stability/quantization constraints are not priced by k_min. A physical system would require independent validation of its native equations and observation mechanism. Here there are no physical observations. No general speed, memory-size or novelty claims. The reusable mathematical distinction is whether all receiver updates share a global affine map or may use declared status-conditioned maps, and whether permitted cells overlap.

## 7. Exact replay
The program constructs 300 deterministic finite partition fixtures with mandatory rows, native pullback tasks, deficiency bases and aligned extensions; exact BigInt row elimination checks rank, every required restricted row, and the upper bound from zero extensions of all tasks. Tasks are synthetic, realized if desired by maps to a successor vector of their values. It then checks the explicit triangle construction and 400 synthetic graph fixtures. The independent graph check uses linear equations s_ij d_i−r_ij d_j=0: a coordinate is forced zero iff its singleton coordinate row is in the row span. Over R the union of finitely many proper hyperplanes cannot cover a vector space, so absence of forced-zero coordinates is equivalent to a solution with all nonzero (also follows by components). Exact rational propagation is checked against that rank test. Two-feature and consistent one-feature constructions are checked on every edge. The sign-flip comparison is exact. No enumeration is used to infer the real impossibility of a one-row completion; the proof above supplies that conclusion. All fixtures and exact outcomes are emitted by --full.

Results: 12387 assertions, 300 partitions, 838 cells, 2878 pullback checks, 3 explicit triangle cell checks, 400 graph fixtures (259 ratio-consistent, 141 inconsistent). Full replay 249785 ASCII bytes including LF. Tests independently verify construction and constraints, do not replace general proof. No external data used.

## Runnable verification
```js
// Run 623: exact integer rank and rational edge consistency.
// Node.js; run with --full for all deterministic fixtures.
const full=process.argv.includes("--full"), records=[], counts={assertions:0,partitions:0,cells:0,pullbacks:0,overlap:0,graphs:0,consistent:0,inconsistent:0};
function ok(t,msg){counts.assertions++;if(!t)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a}
function rank(rows){if(!rows.length)return 0;let m=rows.map(r=>r.map(BigInt)),k=0;for(let j=0;j<m[0].length&&k<m.length;j++){let i=m.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[m[k],m[i]]=[m[i],m[k]];for(let l=k+1;l<m.length;l++){if(!m[l][j])continue;let a=m[k][j],b=m[l][j];m[l]=m[l].map((v,s)=>a*v-b*m[k][s]);let g=m[l].reduce(gcd,0n);if(g)m[l]=m[l].map(v=>v/g)}k++}return k}
function basis(rows){let r=[];for(let v of rows)if(rank([...r,v])>r.length)r.push(v);return r}
function rest(rows,E){return rows.map(r=>E.map(i=>r[i]))}
let seed=623;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function arr(n,f){return Array.from({length:n},(_,i)=>f(i))}
for(let t=0;t<300;t++){
 let n=3+rnd(10),p=1+rnd(Math.min(n,5)),label=arr(n,i=>i<p?i:rnd(p)),cells=arr(p,j=>arr(n,i=>i).filter(i=>label[i]===j));
 let A=basis([arr(n,()=>1),...arr(p,j=>label.map(i=>+(i===j))),...arr(rnd(4),()=>arr(n,()=>rnd(7)-3))]);
 let tasks=cells.map(E=>arr(1+rnd(6),()=>E.map(()=>rnd(11)-5)));
 let def=cells.map((E,j)=>{let a=basis(rest(A,E)),b=basis([...a,...tasks[j]]);return b.slice(a.length)});
 let k=Math.max(...def.map(d=>d.length)),W=[...A,...arr(k,j=>arr(n,i=>{let h=label[i];return def[h][j]?.[cells[h].indexOf(i)]??0}))];
 ok(rank(W)===A.length+k,"global rank");
 for(let h=0;h<p;h++){let E=cells[h],R=rest(W,E),a=rank(rest(A,E)),b=rank([...rest(A,E),...tasks[h]]);
 ok(def[h].length===b-a,"deficit");ok(rank(R)===b,"cell rank");for(let v of tasks[h]){ok(rank([...R,v])===b,"pullback");counts.pullbacks++}counts.cells++}
 // independent full global pullback with zero extensions, never smaller.
 let G=[...A,...cells.flatMap((E,h)=>tasks[h].map(v=>arr(n,i=>E.includes(i)?v[E.indexOf(i)]:0)))];let rG=rank(G);
 ok(rG>=rank(W),"global >= conditional");ok(rank(W)<=n,"carrier bound");
 counts.partitions++;if(full)records.push({kind:"partition",t,n,labels:label,A,tasks,def,W,globalRank:rG,conditionalRank:rank(W)});
}
const atomA=arr(3,j=>arr(6,i=>+(Math.floor(i/2)===j)));
const diffRow=ds=>ds.flatMap(d=>[0,d]);
const E=[[0,1,2,3],[2,3,4,5],[0,1,4,5]], target=[[0,1,0,1],[0,1,0,1],[0,1,0,2]];
let W=[...atomA,diffRow([1,1,1]),diffRow([0,0,1])];
ok(rank(W)===5,"overlap W");
for(let i=0;i<3;i++){let r=rest(atomA,E[i]);ok(rank([...r,target[i]])-rank(r)===1,"overlap deficit");let w=rest(W,E[i]);ok(rank([...w,target[i]])===rank(w),"overlap extension");counts.overlap++}
if(full)records.push({kind:"triangle",A:atomA,E,target,W,rank:rank(W),oneRowInconsistent:"d0=d1=d2 != 0 and d2=2*d0"});
// Exact nonzero rational ratios in graph. Propagate via cross multiplication.
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function mul(x,a,b){return rat(x[0]*BigInt(a),x[1]*BigInt(b))}
function eq(x,y){return x[0]===y[0]&&x[1]===y[1]}
function propagate(n,edges){let d=arr(n,()=>null),consistent=true;for(let i=0;i<n;i++)if(d[i]===null){d[i]=rat(1);let Q=[i];while(Q.length){let u=Q.shift();for(let [a,b,r,s] of edges){let v,m,l;if(a===u){v=b;m=s;l=r}else if(b===u){v=a;m=r;l=s}else continue;let w=mul(d[u],m,l);if(d[v]===null){d[v]=w;Q.push(v)}else if(!eq(w,d[v]))consistent=false}}}return {consistent,d}}
for(let t=0;t<400;t++){
 let n=3+rnd(6),d0=arr(n,()=>{let x=rnd(9)-4;return x||1}),edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(3)!==0){let r=d0[i],s=d0[j];if(t%2===1&&rnd(4)===0)s*=-2;edges.push([i,j,r,s])}
 if(!edges.length)edges.push([0,1,1,1]);
 let {consistent,d}=propagate(n,edges),M=edges.map(([i,j,r,s])=>arr(n,k=>k===i?s:k===j?-r:0)),rk=rank(M);
 // Independent check: if equations force coordinate i to zero, e_i belongs to row space.
 let forced=arr(n,i=>rank([...M,arr(n,j=>+(j===i))])===rk);
 ok(consistent===!forced.some(Boolean),"graph vs independent nullspace");
 let A=arr(n,i=>arr(2*n,j=>+(Math.floor(j/2)===i)));
 let W2=[...A,diffRow(arr(n,()=>1)),diffRow(arr(n,i=>i+1))];
 ok(rank(W2)===n+2,"graph two features");
 let k=consistent?1:2;
 if(consistent){let common=d.reduce((a,x)=>a*x[1],1n),integer=d.map(x=>Number(x[0]*(common/x[1])));ok(integer.every(Number.isSafeInteger),"safe fixture");let W1=[...A,diffRow(integer)];ok(rank(W1)===n+1,"graph one feature");for(let [i,j,r,s] of edges){let E=[2*i,2*i+1,2*j,2*j+1];let z=rest(W1,E);ok(rank([...z,[0,r,0,s]])===rank(z),"graph one update")}}
 for(let [i,j,r,s] of edges){let E=[2*i,2*i+1,2*j,2*j+1];let z=rest(W2,E);ok(rank([...z,[0,r,0,s]])===rank(z),"graph two update")}
 counts.graphs++;counts[consistent?"consistent":"inconsistent"]++;
 if(full)records.push({kind:"graph",t,n,edges,rank:rk,forced,consistent,potential:d.map(x=>x.map(String)),added:k});
}
// Run 620 sign flip: current x and status already suffice.
let x=[-2,-1,1,2],g=x.map(v=>+(v>=0)),A=[[1,1,1,1],x,g],f=x.map(v=>v>=0?-v:v);
ok(rank([...A,f])===4,"global sign flip");
for(let E of [[0,1],[2,3]])ok(rank(rest([...A,f],E))===rank(rest(A,E)),"conditional sign flip");
if(full)records.push({kind:"sign_flip",A,f,globalRank:4,conditionalRank:3});
console.log(JSON.stringify(full?{run:623,counts,records}:{run:623,counts}));
```

## Original compact output
```json
{"run":623,"counts":{"assertions":12387,"partitions":300,"cells":838,"pullbacks":2878,"overlap":3,"graphs":400,"consistent":259,"inconsistent":141}}
```

## Handbook linkage
Edition 11.6 adds six equations (five structural, one standard algebra), 1,143 cumulative (754 structural, 389 standard), keeps all 1,137 existing cards and registry prefix. Markers @@R623_PROOF@@, @@R623_PROGRAM@@, @@R623_RESULT@@, @@R623_FULL@@, @@EDITION115@@. Separate human equation handbook and AI raw-data catalogue. Public cutoff remains 602 until daily verified publication.
