# Run 608 — Zero-resource loops in multi-resource affine-polynomial execution

Date 2026-12-30 UTC. Conditional exact mathematical result, staged and unpublished.

## Why this investigation was necessary
Run 605 assumed every action spent a positive total resource. A real system may have free navigation, bookkeeping, or internal transitions that still change a Branch. Cost zero cannot be treated as no action; the number of admissible histories can be infinite even when the total budget is zero. Derive the exact affine receiver in this case without pretending finite history enumeration suffices. This extends the typed native Branch, Tree, Seed and Root contracts of frozen BM V1 §§2–6,9 and the polynomial realization/Hankel constructions of Runs 593, 596, 599, 602 and 605. Standard invariant-subspace closure and linear realization are the comparator; no priority or speed claim.

## 1. Model
Known x₀∈Rⁿ, fixed known integer resource capacity B∈N₀ᵐ, known spent vector b≤B. A finite set of total affine actions f_a(x)=A_a x+t_a; fixed c_a∈N₀ᵐ, now including c_a=0. Z is the zero-cost action set; P is the positive-total-cost set. All affordable finite words are admissible, with arbitrary stopping. Outputs H_i(x) are polynomials of degree≤d; observing them has no state or resource effect. The receiver is required to use stage-dependent affine readout and stage/action affine updates with arbitrary coordinate functions at actual reachable states. Costs, stage and action identity are free public side information; memory of elapsed time is not. Let φ be the vector of monomials through total degree d, first entry 1, D=binom(n+d,d), H_i=h_iφ, cφ=1 and φ(f_a x)=K_aφ(x). cK_a=c. All matrices and row restrictions below are over the real numbers. Componentwise integer costs mean P increases |b|₁ strictly, but Z stays at b.

For chronological word w=(a₁,…,a_l), K_w=K_{a_l}…K_{a₁}. Define X_b={f_w(x₀):Σc_a=b}, and U_b=span φ(X_b). Distinguish this linear span from the actual set X_b.

## 2. Forward closure at a spent layer
For each b in increasing |b|₁, let S_b=span({φ(x₀) if b=0} ∪ ⋃_{a∈P:c_a≤b} K_a U_{b−c_a}). Then
U_b=cl_Z(S_b), cl_Z(S)=span{K_w v:w∈Z*,v∈S}.
Compute U^(0)=S, U^(j+1)=U^(j)+Σ_{a∈Z}K_aU^(j).
Induction on j: U^(j) is precisely the span of zero-word images through length j. At first equality the subspace is invariant under every K_a for a∈Z, so all later stages equal it. Before equality each step raises dimension by at least one. Hence at most D−dim S strict increases; if S=0 closure is immediately zero. Induct on |b|₁. Every word ending at b either is all-zero (only b=0) or has a last positive-cost action preceded by a word reaching the earlier spent stage, followed by zero-cost actions. Conversely any such prefix, positive action, and zero suffix is allowed. This proves the recurrence, including correctness of unreachable layers. Positive transitions satisfy K_a U_b⊆U_{b+c_a}; free transitions satisfy K_a U_b⊆U_b.

## 3. Backward row closure
For U_b≠0, let V_b be the span in U_b* of c|U_b and h_iK_w|U_b for all suffixes costing at most B−b. Process decreasing |b|₁. Define
T_b=span({c,h_i}|U_b ∪ ⋃_{a∈P:b+c_a≤B} {v K_a|U_b:v∈V_{b+c_a}}).
V_b=cl_Z^*(T_b) with iteration V^(j+1)=V^(j)+Σ_{a∈Z}V^(j)K_a|U_b.
This is well-defined on restrictions since K_aU_b⊆U_b; likewise the positive-action pullback does not depend on the ambient representative on the successor. Every legal suffix consists either solely of zeros or of a free initial block followed by the first positive action and a legal suffix at its successor. The row compositions are in reverse chronological matrix order, exactly as in h_iK_w. Thus induction on reverse |b|₁ proves equality. The iteration adds all zero-prefix pullbacks through length j; at first equality closure is invariant, with at most dim U_b−dim T_b strict increases. For an empty layer set V_b=0 and require no execution there.

## 4. Exact minimal coordinate count
At reachable b set r_b=dim V_b≥1. Choose a basis c|U_b,p_{b,1}|U_b,…,p_{b,r_b−1}|U_b, and y_b(x)=(p_{b,j}φ(x))_j. Every output and every pulled successor basis row belongs to V_b. Therefore unique coefficients in these bases give H=C_by_b+e_b and y_{b+c_a}(f_a x)=F_{b,a}y_b(x)+g_{b,a}; free actions use the same stage and square coordinate map, positive actions may be rectangular. This proves simultaneous attainability at all stages.

Lower bound even for arbitrary (not necessarily polynomial) functions y'_{b,j}(x): let W_b be the span of 1 and those functions on X_b. Affine readout gives current outputs in W_b; affine transitions give pullback W_{b+c_a} into W_b for every affordable a, including a∈Z. For a suffix of any finite length, induction on that length puts every future output in W_b. No induction over an infinite execution is needed. The natural map U_b*→ functions on X_b by evaluating φ is injective because φ(X_b) spans U_b. Its image of V_b therefore has dimension r_b, implying 1+k'_b≥r_b. The exact minimum is
k_b^*=r_b−1, k_max=max_{reachable b}(r_b−1)
for a known stage with a single padded mutable array; not a bit lower bound, not a bound on arbitrary nonlinear encodings. Equality of y_b iff equality of every affordable finite suffix output follows immediately from the span. Future action choice based on common previous outputs and the known stage is preserved. This is not recovery of the whole native state unless the admitted queries separate states.

## 5. Finite exact certificate despite arbitrarily long admissible histories
Each zero block acting on a single incoming feature vector v has orbit span generated by words of length≤D−1: if v≠0, start at dimension one and apply the closure lemma with D as ambient dimension; if v=0 trivial. Fix a positive-action skeleton. Replace its first zero block image by a linear combination of bounded zero-block images of the same incoming vector. Apply the next positive action linearly. For each resulting vector repeat at the next zero block, through the final block. Every bounded replacement preserves the spent vector and positive skeleton; it substitutes a linear combination of feature points, not a physically equivalent history. Thus U_b is spanned by prefix features with every zero block of length≤D−1. The dual argument starts from an output row at the far end of the suffix and processes blocks backwards, using right multiplication by free K_a. It proves V_b is spanned by bounded-block suffix rows (and c). This argument on ambient D-dimensional rows is valid before restriction to U_b. All earlier and later stages of substituted words remain affordable owing to nonnegative costs.

For a word of cost b, the positive-action count is at most |b|₁; there are at most |b|₁+1 zero blocks. Total length for the bounded generators is at most
L(b)=|b|₁+(|b|₁+1)(D−1).
For suffix generators use L(B−b). Define M_b with columns for bounded-block prefixes of spent b, 1-row, and rows indexed by outputs and bounded-block affordable suffixes; entries H_i(f_v(f_w(x₀))). Because its columns span U_b and evaluation of restrictions is injective, rank M_b=r_b and k_b=rank M_b−1. The finite matrix can be extremely large; closure is a dimension-restricted alternative, not a demonstrated speedup. The bound on word length does not imply all words with that total bound are needed; the bounded-block set suffices. It also does not imply a long history can be replaced by one shorter history or its actual state recovered.

## 6. Worked cases and boundaries
* With B=(0,0), x₀=0, free x↦x+1, H=x², the actual states are 0,1,2,… and φ=(1,x,x²). U grows 1→2→3. Emitting x² currently, plus its free next output (x+1)², yields row span {1,x,x²}; V grows 2→3. Exact affine coordinates 2, e.g. (x,x²), update (x+1,x²+2x+1), read second coordinate. If no actions allowed, only x=0, k=0. The stage and budget were unchanged, but the native obligation changed. This is the reason zero resource is not zero information.
* With free reflection x↦−x, x₀=1, H=x² and no positive actions, U has rank 2 (two actual feature points), H is constantly 1, so r=1 and k=0. If translation x↦x+1 costing (1,0) is available with B=(1,0), future H sees 0 versus 4, so that earlier layer requires k=1. Positive cost re-exposes an otherwise hidden distinction.
* With no Z, both closures equal their seeds and all formulas reduce exactly to Run 605. With only Z the only occupied layer is b=0 and the invariant-orbit construction reduces to the known-start free-word model.
* A zero-cost loop can run forever. The theorem concerns all finite prefixes and output words; it supplies no liveness, termination, timing, physical resource or security guarantee. State-dependent guards, edge-dependent hidden costs, nonaffine updates, uncertain controls or a budget renewal not in this model invalidate the proof unless separately incorporated.
* The lift is exact over reals; numerical rank under finite precision is a separate engineering contract.

## 7. Independent replay
The standalone Node.js replay uses integral one-variable affine commands, polynomial output degree 1–3, exact BigInt fraction-free rank (gcd row normalization). It computes forward and backward closures. Independently enumerates bounded zero blocks as original affine maps (x↦ax+t), not as lifted matrices, remembering the current zero-block length, deduplicating identical maps for each spent stage. It directly evaluates all current states and affordable suffix maps, computes augmented Hankel rank, and tests span equality by concatenated rank, forward invariance, each pulled update basis row's membership, plateau bounds, constant-basis inclusion, zero-action reduction, and examples above. This is evidence for the stated fixtures, not proof for arbitrary reals, continuous controls, multivariate systems, general nonlinear dynamics or deployed performance. The code includes all deterministic fixture generation and full traces of stage bases, closure ranks, direct states and suffix maps. Unedited compact result below; run --full for full data. Standard method: finite-dimensional invariant spans and polynomial substitution (prior Run 605 and its pinned references); no claim of a novel mathematical theorem in the literature.

## Program

```js
// Run 608. Node.js, no dependencies. --full emits all fixture/stage traces.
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
let counts={assertions:0,systems:0,stages:0,empty:0,updates:0,rankChecks:0,plateaus:0,zeroGains:0,noZeroReduction:0,distinctMaps:0},groups=[];
const check=(p,label)=>{counts.assertions++;if(!p)throw Error(label)};
function closure(seed,ops,reduce,dimension){let v=reduce(seed),r=[v.length];while(true){let w=reduce([...v,...ops.flatMap(op=>v.map(op))]);counts.plateaus++;check(w.length>=v.length,'monotone');if(w.length===v.length){check(r.length-1<=dimension-r[0],'closure bound');return [v,r]}v=w;r.push(v.length)}}
function direct(B,A,d){ // Independent bounded-block enumeration, on original affine maps, not feature matrices.
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n]];
 while(stack.length){let [i,j,z,a,t]=stack.pop(),id=[i,j,z,a,t].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t]),[a,t]);
 for(const q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,q.a*a,q.a*t+q.t]);}}
 return maps
}
function run(spec){let {B,d,x0,H,A}=spec;x0=BigInt(x0);H=H.map(r=>r.map(BigInt));A=A.map(q=>({a:BigInt(q[0]),t:BigInt(q[1]),c:q.slice(2)}));for(const a of A)a.K=lift(a.a,a.t,d);
 let D=d+1,C=phi(0n,d),S=stages(B),U=new Map(),V=new Map(),tr=new Map(),Z=A.filter(a=>zero(a.c)),P=A.filter(a=>!zero(a.c));
 let maps=direct(B,A,d);counts.distinctMaps+=[...maps.values()].reduce((s,m)=>s+m.size,0);
 for(let b of S){let id=key(b),seed=[...(zero(b)?[phi(x0,d)]:[]),...P.filter(a=>le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 let [u,r]=closure(seed,Z.map(a=>v=>mul(a.K,v)),basis,D);U.set(id,u);tr.set(id,{b,forward:r});
 const points=[...(maps.get(id)?.values()||[])].map(([a,t])=>phi(a*x0+t,d));
 check(basis(points).length===u.length&&basis([...points,...u]).length===u.length,'forward direct span');counts.rankChecks++;
 if(!u.length)counts.empty++;
 if(r.length>1)counts.zeroGains++;
 if(!Z.length){check(u.length===basis(seed).length,'positive-only forward');counts.noZeroReduction++}
 }
 for(let b of S.slice().reverse()){let id=key(b),u=U.get(id);counts.stages++;if(!u.length){V.set(id,[]);continue}
 let restrict=r=>u.map(v=>dot(r,v));let reduce=rows=>{let out=[];for(let r of rows)if(basis([...out,r].map(restrict)).length>out.length)out.push(r);return out};
 let seed=[C,...H,...P.filter(a=>le(add(b,a.c),B)).flatMap(a=>V.get(key(add(b,a.c))).map(r=>pull(r,a.K)))];
 let [v,rr]=closure(seed,Z.map(a=>r=>pull(r,a.K)),reduce,u.length);V.set(id,v);
 let points=[...new Set([...(maps.get(id)?.values()||[])].map(([a,t])=>String(a*x0+t)))].map(BigInt);
 let suffix=[...direct(sub(B,b),A,d).values()].flatMap(m=>[...m.values()]);
 let hankel=[points.map(()=>1n),...suffix.flatMap(([a,t])=>H.map(h=>points.map(x=>dot(h,phi(a*x+t,d)))))];
 let hv=basis(hankel),vr=v.map(r=>points.map(x=>dot(r,phi(x,d))));
 check(hv.length===v.length&&basis([...hv,...vr]).length===v.length,'direct Hankel');counts.rankChecks++;
 check(v[0].every((x,i)=>x===C[i]),'constant first');check(v.length<=u.length,'dimension cap');
 for(let a of A.filter(a=>le(add(b,a.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=zero(a.c)?v:V.get(nb);
 check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward invariant');
 for(let r of vv){check(basis([...v,pull(r,a.K)].map(restrict)).length===v.length,'update membership');counts.updates++}
 }
 if(!Z.length){check(v.length===reduce(seed).length,'positive-only reverse');counts.noZeroReduction++}
 Object.assign(tr.get(id),{backward:rr,coordinates:v.length-1,prefixPoints:points.length,suffixMaps:suffix.length,directStates:points,directSuffixMaps:suffix,hankelRank:hv.length,forwardBasis:u,receiverRows:v});
 }
 groups.push({spec,stages:[...tr.values()]});counts.systems++;
}
const fixtures=[
 {B:[0,0],d:2,x0:0,H:[[0,0,1]],A:[[1,1,0,0]]},
 {B:[0,0],d:2,x0:1,H:[[0,0,1]],A:[[-1,0,0,0]]},
 {B:[1,0],d:2,x0:1,H:[[0,0,1]],A:[[-1,0,0,0],[1,1,1,0]]},
 {B:[0,0],d:2,x0:0,H:[[0,0,1]],A:[]},
 {B:[1,1],d:3,x0:0,H:[[0,0,0,1]],A:[[1,1,0,0],[0,2,1,0],[1,-1,0,1]]},
 {B:[1,1],d:3,x0:1,H:[[1,2,0,1]],A:[[-1,0,0,0],[1,2,0,0],[2,0,1,0],[0,-1,0,1]]}
];for(let f of fixtures)run(f);
let seed=6082026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<180;i++){let d=1+(i%3),B=[rnd(3),rnd(2)],A=[];let n=1+rnd(4);
 for(let j=0;j<n;j++){let c=(i%5===0)?[1+rnd(2),rnd(2)]:[rnd(2),rnd(2)];if(i%5!==0&&j===0)c=[0,0];A.push([rnd(3)-1,rnd(5)-2,...c])}
 let H=[Array.from({length:d+1},()=>rnd(5)-2)];if(i%7===0)H.push(Array.from({length:d+1},()=>rnd(5)-2));
 run({B,d,x0:rnd(5)-2,H,A});
}
check(groups[0].stages[0].coordinates===2,'translation square');
check(groups[1].stages[0].coordinates===0,'reflection even');
check(groups[2].stages[0].coordinates===1,'reflection revealed later');
check(groups[3].stages[0].coordinates===0,'no action');
const result={run:608,counts,fixtures:groups.slice(0,5),status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));
```

## Original compact result

```json
{"run":608,"counts":{"assertions":5144,"systems":186,"stages":527,"empty":217,"updates":1102,"rankChecks":837,"plateaus":1105,"zeroGains":160,"noZeroReduction":157,"distinctMaps":1014},"fixtures":[{"spec":{"B":[0,0],"d":2,"x0":0,"H":[[0,0,1]],"A":[[1,1,0,0]]},"stages":[{"b":[0,0],"forward":[1,2,3],"backward":[2,3],"coordinates":2,"prefixPoints":3,"suffixMaps":3,"directStates":["0","1","2"],"directSuffixMaps":[["1","0"],["1","1"],["1","2"]],"hankelRank":3,"forwardBasis":[["1","0","0"],["0","1","1"],["0","0","1"]],"receiverRows":[["1","0","0"],["0","0","1"],["1","2","1"]]}]},{"spec":{"B":[0,0],"d":2,"x0":1,"H":[[0,0,1]],"A":[[-1,0,0,0]]},"stages":[{"b":[0,0],"forward":[1,2],"backward":[1],"coordinates":0,"prefixPoints":2,"suffixMaps":2,"directStates":["1","-1"],"directSuffixMaps":[["1","0"],["-1","0"]],"hankelRank":1,"forwardBasis":[["1","1","1"],["0","1","0"]],"receiverRows":[["1","0","0"]]}]},{"spec":{"B":[1,0],"d":2,"x0":1,"H":[[0,0,1]],"A":[[-1,0,0,0],[1,1,1,0]]},"stages":[{"b":[0,0],"forward":[1,2],"backward":[2],"coordinates":1,"prefixPoints":2,"suffixMaps":6,"directStates":["1","-1"],"directSuffixMaps":[["1","0"],["-1","0"],["1","1"],["-1","-1"],["-1","1"],["1","-1"]],"hankelRank":2,"forwardBasis":[["1","1","1"],["0","1","0"]],"receiverRows":[["1","0","0"],["1","2","1"]]},{"b":[1,0],"forward":[2,3],"backward":[2],"coordinates":1,"prefixPoints":3,"suffixMaps":2,"directStates":["2","-2","0"],"directSuffixMaps":[["1","0"],["-1","0"]],"hankelRank":2,"forwardBasis":[["1","2","4"],["0","1","2"],["0","0","1"]],"receiverRows":[["1","0","0"],["0","0","1"]]}]},{"spec":{"B":[0,0],"d":2,"x0":0,"H":[[0,0,1]],"A":[]},"stages":[{"b":[0,0],"forward":[1],"backward":[1],"coordinates":0,"prefixPoints":1,"suffixMaps":1,"directStates":["0"],"directSuffixMaps":[["1","0"]],"hankelRank":1,"forwardBasis":[["1","0","0"]],"receiverRows":[["1","0","0"]]}]},{"spec":{"B":[1,1],"d":3,"x0":0,"H":[[0,0,0,1]],"A":[[1,1,0,0],[0,2,1,0],[1,-1,0,1]]},"stages":[{"b":[0,0],"forward":[1,2,3,4],"backward":[4],"coordinates":3,"prefixPoints":4,"suffixMaps":22,"directStates":["0","1","2","3"],"directSuffixMaps":[["1","0"],["1","1"],["1","2"],["1","3"],["1","-1"],["1","0"],["1","1"],["1","2"],["1","3"],["1","4"],["1","5"],["0","2"],["0","3"],["0","4"],["0","5"],["0","1"],["0","6"],["0","7"],["0","2"],["0","3"],["0","4"],["0","5"]],"hankelRank":4,"forwardBasis":[["1","0","0","0"],["0","1","1","1"],["0","0","1","3"],["0","0","0","1"]],"receiverRows":[["1","0","0","0"],["0","0","0","1"],["-1","3","-3","1"],["1","3","3","1"]]},{"b":[0,1],"forward":[4],"backward":[2,3,4],"coordinates":3,"prefixPoints":7,"suffixMaps":8,"directStates":["-1","0","1","2","3","4","5"],"directSuffixMaps":[["1","0"],["1","1"],["1","2"],["1","3"],["0","2"],["0","3"],["0","4"],["0","5"]],"hankelRank":4,"forwardBasis":[["1","-1","1","-1"],["0","1","-1","1"],["0","0","1","0"],["0","0","0","1"]],"receiverRows":[["1","0","0","0"],["0","0","0","1"],["1","3","3","1"],["8","12","6","1"]]},{"b":[1,0],"forward":[1,2,3,4],"backward":[4],"coordinates":3,"prefixPoints":4,"suffixMaps":11,"directStates":["2","3","4","5"],"directSuffixMaps":[["1","0"],["1","1"],["1","2"],["1","3"],["1","-1"],["1","0"],["1","1"],["1","2"],["1","3"],["1","4"],["1","5"]],"hankelRank":4,"forwardBasis":[["1","2","4","8"],["0","1","5","19"],["0","0","1","9"],["0","0","0","1"]],"receiverRows":[["1","0","0","0"],["0","0","0","1"],["-1","3","-3","1"],["1","3","3","1"]]},{"b":[1,1],"forward":[4],"backward":[2,3,4],"coordinates":3,"prefixPoints":7,"suffixMaps":4,"directStates":["2","3","4","5","1","6","7"],"directSuffixMaps":[["1","0"],["1","1"],["1","2"],["1","3"]],"hankelRank":4,"forwardBasis":[["1","2","4","8"],["0","1","3","7"],["0","0","1","6"],["0","0","0","1"]],"receiverRows":[["1","0","0","0"],["0","0","0","1"],["1","3","3","1"],["8","12","6","1"]]}]}],"status":"pass"}
```

Full result: 186 groups, 121947 ASCII bytes including final newline. 5144 exact checks. Program invocation: node run608.js --full.
