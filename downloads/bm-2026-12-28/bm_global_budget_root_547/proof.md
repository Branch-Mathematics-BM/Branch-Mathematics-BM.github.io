# Run 547 — Globally budgeted projected Root, shared fault labels and exact context width
December 28, 2026, 18:00 UTC. Research reason: Run 545 established exact ratio-graph boundary projection and grouped deletion inside a Tree. Determine what a Root must retain when several Trees graft under one common fault allowance. Native references: frozen Branch Mathematics V1 §§2–6,9,22 (canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636). Core proof conditional on the following declared graft contract; ordinary optimization, diagnosis and graph mathematics retained as comparators. No physical observations, no fault diagnosis of an actual instrument, no novelty or speed claim.

## 1. Model and local projection
Each module i has a collection of directed positive-ratio inequalities x_v≤h x_u with h>0, optionally reverse arcs encoding lower bounds, grouped into records carrying global labels in L_i⊆L. Removing a label deletes all its arcs, including in every module using that same label. Global cost c(E)=Σ_{ℓ∈E}c_ℓ, c_ℓ>0 (nonnegative suffices for optimization; strict positivity used for distinguishability later). Modules have distinct private variables and named shared boundary variables; let y denote an assignment to the union of the named boundary variables, restricted locally as needed. All positive values; hard admitted boundary anchors are never deletable. Run 545 proves feasibility iff all directed cycle products≥1. For a chosen deleted label set E⊆L_i, let P_i(E) be exact boundary projection. It is empty for local infeasibility; otherwise contains exactly the assignments satisfying every finite bound from minimum products along paths between boundary names. Projection is exact because adding anchors to the boundary and applying the same cycle test extends feasible values to local private variables. If E⊆E′ then P_i(E)⊆P_i(E′), because removing more inequalities cannot invalidate an old extension. Thus for fixed y the feasible masks F_i(y)={E⊆L_i:y∈P_i(E)} are upward closed. If all records deletable and no contradictory hard constraints, L_i is feasible. No probabilistic independence assumption is used.

## 2. Exact disjoint-cost law
For a fixed boundary assignment define f_i(y)=min_{E:y∈P_i(E)}c(E), infinity for empty feasibility. If label sets are disjoint, then global minimal cost
f(y)=Σ_i f_i(y).
Necessity: restricting any global deletion to each module produces a local feasible deletion; disjoint labels decompose its cost. Sufficiency: independently select one minimizing E_i in each module; glue local extensions at the identical y, because their private names do not overlap. Their union has the sum cost. Thus admission under a supplied budget B is f(y)≤B; the exact boundary projection at budget B is {y:Σ_i f_i(y)≤B}. A single Boolean budget admission from each module is not sufficient, since it discards actual needed cost. Example two modules each insist x_1/x_0=2, fixed binding y=(1,1), labels a and b each cost1. Each separately accepts budget1, but joint cost2 rejects. If no y prescribed, global minimum is min_y Σ_i f_i(y), not Σ_i min_y f_i(y). Two disjoint exact records x_1/x_0=2 and =3 each have zero free local cost, but no common assignment achieves both, so global free cost1. This is a weighted CSP min-plus projection under disjoint labels, not new algebra. The boundary cost filtration retains f_i or all its sublevel sets; it may be nonconvex/disconnected.

## 3. Shared labels: exact union, not sum
For any upward-closed feasible mask family retain its inclusion-minimal antichain A_i(y)=min_⊆F_i(y); every feasible mask contains a minimal one by finiteness. With shared label identities, the exact minimal global mask family is
A(y)=min_⊆{ ⋃_i E_i : E_i∈A_i(y) }.
If any family is empty the product is empty. Proof: given a global feasible E, each E∩L_i is locally feasible, so contains some E_i∈A_i(y); their union is a subset of E. Conversely, if E contains a union of local minima, E∩L_i contains E_i; monotonicity preserves local admission, then private extensions glue at y. The upward closures coincide, hence their unique minimal antichains coincide. Nonnegative costs imply an optimum occurs on A(y). Therefore f(y)=min_{E∈A(y)} c(E). The operations min_⊆(A∪B) for alternative receipts and min_⊆{a∪b:a∈A,b∈B} for conjunction are associative, commutative, idempotent, and conjunction distributes over alternatives: they are the union and intersection of upward-closed families after lifting to the common global label universe. Empty family is zero for alternatives and absorbing for conjunction; {∅} is identity for conjunction. This set/antichain representation is standard monotone Boolean algebra; no claim of inventing it.

Shared cost obeys max_i f_i(y)≤f(y)≤Σ_i f_i(y) when all are finite: a feasible union contains local feasible subsets and costs at least the maximum; union of independently chosen minima costs at most their sum. Neither bound must be attained. Shared version of first example: both records use a single global label a, cost1. Joint cost1 accepts, while naive sum2 falsely rejects. Distinct labels must never be merged just because constraints have equal numeric value.

A more consequential example: module A requires its private x=1 (label a) and x=2 (two records, labels c,d) with x_0=1. Minimal repairs {a} or {c,d}. Module B at y=(1,1) has two records requiring ratio2 carrying c and d, so must remove both. Unit costs: A scalar cost1, B scalar cost2. Choosing only A's cheapest local repair {a} yields union {a,c,d} cost3; preserving the incomparable alternative {c,d} yields global optimum2. More expensive local masks can be essential in a shared contract. There is no general greedy bound from these examples.

## 4. Projection-pair reduction and context completeness
For each module one can store labelled pairs (E,P_i(E)) from exact ratio projection. Discard pair (E′,P_i(E′)) only if another E⊆E′ admits every assignment admitted by E′ (P_i(E′)⊆P_i(E)). Then every future shared-label union extends no more than before, and any y witnessed by dropped pair has witness E. With monotone deletion the opposite inclusion already holds, so equality of the two projections is sufficient and necessary for this particular global subset-dominance criterion. Empty projections contribute no witness. For fixed y, subset reduction is exact; scalar cost reduction without label containment is not. An antichain is canonical for the declared set of boundary and label queries, not necessarily optimal computational storage.

Stronger finite distinguishability claim at fixed y. Suppose two upward-closed mask families F,G on the same finite label universe differ. Choose E in their symmetric difference. An allowed future module can force removal of every label in E (one incompatible ratio record per label relative to fixed common positive y); impose total budget c(E). With strictly positive label weights, the only permitted global superset of E is E itself. The graft succeeds exactly for the family containing E. Thus the distinct minimal antichains are distinct future behaviors for this receiver class. If arbitrary such context modules are allowed, any deterministic fixed-width Seed must distinguish all possible antichains, not just the least cost; exact width is ceil(log2 number of attainable different families), with enumeration as a sufficient encoder, not a practical recommendation. If the receiver exposes only isolated minimum cost, future context unavailable, or label weights zero, this particular lower bound need not hold.

## 5. Realizability and forced finite bit counts
Every nonempty upward-closed family F on L is realizable in the all-deletable positive-ratio module model. Let M range over inclusion-maximal masks not in F. Then E∈F iff E meets each nonempty set L\M: otherwise E⊆M is bad, and any bad E is contained in some maximal bad mask. Build disjoint groups of private vertices, one directed cycle per complement L\M. Each cycle has one arc per label, a product of 1/2 (one coefficient 1/2 and the rest1); if a single label, use a two-edge cycle both carrying that label. A cycle survives exactly when E fails to meet that complement. On removal of any one label the cycle is broken and no other cycle exists within that private group. Run 545's feasibility criterion proves the mask family exactly. Full deletion is feasible, so the empty family is excluded in this all-deletable class. (With irreparable hard conflict it can be admitted as an additional state.) Consequently for 1,2,3,4 shared labels, exhaustive enumeration of all antichains gives 2,5,19,167 nonempty possibilities respectively. Required bits for an exact universal fixed-y future receipt are 1,3,5,8 respectively, under the contextual condition of §4. A four-label system does not imply a four-bit receipt. A 4-bit receipt can encode only16 states, far fewer than167. This is the standard count of monotone Boolean families (Dedekind numbers minus the empty family), transferred to a realizable ratio-graph Root contract, not a new combinatorial sequence. Direct bitmask of one selected repair is a different receiver and cannot preserve every shared-label context.

## 6. Comparators and verification
Standard min-plus weighted CSP: Bistarelli, Montanari and Rossi (1997), *Semiring-based Constraint Satisfaction and Optimization*, JACM, DOI 10.1145/256303.256306 (https://arpi.unipi.it/handle/11568/53699). Standard diagnosis via hitting sets: Reiter (1987), *A Theory of Diagnosis from First Principles*, Artificial Intelligence, DOI 10.1016/0004-3702(87)90062-2 (https://www.sciencedirect.com/science/article/pii/0004370287900622). Run 545 cites Floyd and Dechter–Meiri–Pearl for difference constraints; this work uses exact positive rational multiplication instead of floating logarithms.

Replay compares projected Floyd-style closure and graft with independent multiplicative Bellman–Ford feasibility over full unprojected graphs. Each named record deletion is global; randomly generated positive rational endpoints and one-sided bounds, disconnected graphs, multiple labels and exact controls. Deterministic seed 54720261228. 184 contracts (107 disjoint,77 shared), 2,252 local mask closures, 72,290 global mask evaluations including unanchored and anchored cases; 13,408 anchored local checks, 10,338 unanchored graft comparisons, 1,088 boundary queries, 15,767 exact threshold checks, 635 disjoint cost checks, 688 projection-pair dominances, 36 disjoint free-boundary failures of sum of separate local minima. Across budget thresholds: 1,664 false admissions from local maximum, 318 false rejections from local sum, 46 false rejections retaining only individually cheapest options (34 queries exhibit a higher cheapest-only cost). These are synthetic diagnostic counts, not empirical error rates. All 20 monotone families on three labels (including the generic impossible family) tested against each other with 190 distinguishing contexts. All 193 nonempty families across 1–4 labels realized using negative-product cycles, with 2,848 direct mask evaluations. 64,111 assertions passed. Full output contains 184 contract rows and 383 context/realization rows; 483,629 ASCII bytes, exact deterministic replay. Algorithms exponential in number of labels; no optimized implementation or runtime improvement claimed. Unknown y still requires joint projection or optimization; correlated global labels require consistent IDs and versioning, not a probabilistic assumption. No physical inference, new gravity law or claim of all-framework completion.

## Runnable replay

```js
"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]};
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),inv=a=>[a[1],a[0]],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],le=(a,b)=>!lt(b,a),str=a=>a[1]===1n?String(a[0]):a.join("/");
const one=q(1), vals=[q(1,3),q(1,2),one,q(3,2),q(2),q(3),q(4)];
let seed=54720261228>>>0;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
const sub=(a,b)=>(a&b)===a, masks=n=>Array.from({length:1<<n},(_,i)=>i);
function minimal(ms){return ms.filter(m=>!ms.some(k=>k!==m&&sub(k,m))).sort((a,b)=>a-b)}
function union(A,B){return minimal([...new Set(A.flatMap(a=>B.map(b=>a|b)))])}
const mincost=(ms,c)=>ms.length?Math.min(...ms.map(m=>c[m])):null;
function fw(n,edges){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:null));for(const [i,j,v] of edges)if(!d[i][j]||lt(v,d[i][j]))d[i][j]=v;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(d[i][k])for(let j=0;j<n;j++)if(d[k][j]){let x=mul(d[i][k],d[k][j]);if(!d[i][j]||lt(x,d[i][j]))d[i][j]=x}
 return d.some((r,i)=>lt(r[i],one))?null:d;
}
function bf(n,edges){let d=Array(n).fill(one);for(let k=0;k<n;k++){let ch=false;for(const [i,j,h] of edges){let v=mul(d[i],h);if(lt(v,d[j])){d[j]=v;ch=true}}if(!ch)return true}return false}
function arcs(records,m){return records.flatMap(({id,i,j,l,h})=>m&(1<<id)?[]:[...(h===null?[]:[[i,j,vals[h]]]),...(l===null?[]:[[j,i,inv(vals[l])]])])}
function rect(d,B){return d?d.slice(0,B).map(z=>z.slice(0,B)):null}
function admit(d,y){return !!d&&d.every((row,i)=>row.every((x,j)=>!x||le(y[j],mul(x,y[i]))))}
function anchor(y,n){return y.flatMap((v,i)=>[[n,i,v],[i,n,inv(v)]])}
const record=(id,i,j,l,h=l)=>({id,i,j,l,h});
const C={contracts:0,disjoint:0,shared:0,localMasks:0,globalMasks:0,anchoredChecks:0,unanchoredChecks:0,queries:0,thresholds:0,minimumAntichains:0,disjointCostChecks:0,maxFalseAccept:0,sumFalseReject:0,cheapestUnionFalseReject:0,nonminimalChoices:0,unknownBoundaryCostDiff:0,dominatedPairs:0,contextFamilies:0,contextPairs:0,contextWitnesses:0,realizationFamilies:0,realizationMaskChecks:0};
let rows=[];
function run(name,B,mods,costs,ys){
 const L=costs.length,ms=masks(L),c=ms.map(m=>costs.reduce((s,v,i)=>s+((m>>i&1)?v:0),0));
 const use=mods.map(r=>r.reduce((s,v)=>s|(1<<v.id),0));
 const dis=use.every((m,i)=>use.slice(0,i).every(k=>!(k&m)));C.contracts++;C[dis?"disjoint":"shared"]++;
 const n=B+mods.length;
 // local modules have boundary vertices 0..B-1 and one private vertex B, globally renamed B+i.
 const glob=mods.flatMap((r,k)=>r.map(z=>({...z,i:z.i===B?B+k:z.i,j:z.j===B?B+k:z.j})));
 const projections=mods.map((r,k)=>ms.map(m=>{if(m&~use[k])return undefined;let e=arcs(r,m),d=fw(B+1,e);ck(!!d===bf(B+1,e),"local unanchored");C.localMasks++;return rect(d,B)}));
 // For every global mask combine reduced boundary closures independently of anchored data.
 const gfree=ms.map(m=>{let ds=projections.map((p,i)=>p[m&use[i]]);let e=ds.flatMap(d=>d?d.flatMap((r,i)=>r.flatMap((h,j)=>h?[[i,j,h]]:[])):[]);
 let good=ds.every(Boolean)&&!!fw(B,e),brute=bf(n,arcs(glob,m));ck(good===brute,"unanchored graft");C.unanchoredChecks++;C.globalMasks++;return brute});
 const globFreeCost=mincost(ms.filter(m=>gfree[m]),c);
 const freeLocal=projections.map((p,i)=>mincost(ms.filter(m=>sub(m,use[i])&&!!p[m]),c));
 if(dis&&freeLocal.reduce((a,b)=>a+b,0)!==globFreeCost)C.unknownBoundaryCostDiff++;
 // Only discard a projection pair if subset mask gives the same nonempty region, including all finite sharp bounds.
 function key(d){return d?JSON.stringify(d.map(r=>r.map(x=>x?str(x):null))):"null"}
 const keep=projections.map((p,i)=>ms.filter(m=>sub(m,use[i])&&p[m]&&!ms.some(k=>k!==m&&sub(k,m)&&key(p[k])===key(p[m]))));
 for(let i=0;i<mods.length;i++)C.dominatedPairs+=ms.filter(m=>sub(m,use[i])&&projections[i][m]).length-keep[i].length;
 let queryRows=[];
 for(const y0 of ys){const y=y0.map(i=>vals[i]);C.queries++;
 const local=projections.map((p,i)=>ms.filter(m=>{if(!sub(m,use[i]))return false;let a=admit(p[m],y),b=bf(B+2,[...arcs(mods[i],m),...anchor(y,B+1)]);ck(a===b,"anchored projected receipt");C.anchoredChecks++;return a}));
 const ant=local.map(minimal);C.minimumAntichains+=ant.reduce((s,a)=>s+a.length,0);
 for(let i=0;i<mods.length;i++){
  for(const m of ms.filter(m=>sub(m,use[i])))ck(local[i].includes(m)===ant[i].some(k=>sub(k,m)),"upward closure");
  ck(JSON.stringify(ant[i])===JSON.stringify(minimal(keep[i].filter(m=>admit(projections[i][m],y)))),"dominance");
 }
 let out=ant.reduce(union,[0]),cost=mincost(out,c),all=ms.filter(m=>bf(n+1,[...arcs(glob,m),...anchor(y,n)]));C.globalMasks+=ms.length;
 ck(JSON.stringify(out)===JSON.stringify(minimal(all)),"labelled global minima");
 ck(cost===mincost(all,c),"union optimum");
 const scalar=ant.map(a=>mincost(a,c)),sum=scalar.reduce((a,b)=>a+b,0),max=Math.max(...scalar);
 if(dis){ck(cost===sum,"disjoint minsum");C.disjointCostChecks++}
 else ck(max<=cost&&cost<=sum,"shared bounds");
 const cheapest=ant.map((a,i)=>a.filter(m=>c[m]===scalar[i])).reduce(union,[0]),cheap=mincost(cheapest,c);
 if(cheap>cost)C.nonminimalChoices++;
 for(let B0=0;B0<=c.at(-1);B0++){let expected=all.some(m=>c[m]<=B0);ck(expected===(cost<=B0),"budget gate");C.thresholds++;if(max<=B0&&!expected)C.maxFalseAccept++;if(sum>B0&&expected)C.sumFalseReject++;if(cheap>B0&&expected)C.cheapestUnionFalseReject++}
 if(full)queryRows.push({y:y.map(str),local_minimal_masks:ant,local_cost:scalar,global_minimal_masks:out,global_cost:cost,global_feasible_masks:all,cheapest_only_cost:cheap});
 }
 if(full)rows.push({name,boundary_count:B,records:mods,costs,disjoint:dis,unanchored_global_cost:globFreeCost,unanchored_local_cost:freeLocal,projection_masks:projections.map((p,i)=>ms.filter(m=>sub(m,use[i])).map(m=>({m,projection:p[m]?p[m].map(r=>r.map(x=>x?str(x):null)):null}))),queries:queryRows});
}
run("disjoint fault disagreement",2,[[record(0,0,1,4)],[record(1,0,1,4)]],[1,1],[[2,2],[2,4]]);
run("shared fault agreement",2,[[record(0,0,1,4)],[record(0,0,1,4)]],[1],[[2,2],[2,4]]);
run("noncheapest local optimum required",2,[[record(0,0,2,2),record(1,0,2,4),record(2,0,2,4)],[record(1,0,1,4),record(2,0,1,4)]],[1,1,1],[[2,2]]);
run("unknown common boundary",2,[[record(0,0,1,4)],[record(1,0,1,5)]],[1,1],[[2,2],[2,4],[2,5]]);
for(let k=0;k<180;k++){let B=2+(k%3===0?1:0),M=2+(k%4===0?1:0),L=k%2===0?M*2:5+(k%3),mods=[];
 for(let i=0;i<M;i++){let r=[],N=2+rnd(4);for(let j=0;j<N;j++){let a=rnd(B+1),b=rnd(B);if(b>=a)b++;let l=rnd(vals.length),h=l+rnd(vals.length-l);const mode=rnd(5);if(mode===0)l=null;if(mode===1)h=null;let id=k%2===0?2*i+rnd(2):rnd(L);r.push(record(id,a,b,l,h))}mods.push(r)}
 let costs=Array.from({length:L},()=>1+rnd(4)),ys=Array.from({length:6},()=>[2,...Array.from({length:B-1},()=>rnd(vals.length))]);run("seeded rational "+k,B,mods,costs,ys)
}
// Canonical-context lower bound for all monotone families on three labels.
const m3=masks(3),allA=[];for(let f=0;f<256;f++){let a=m3.filter(m=>f&(1<<m));if(a.every(m=>a.every(k=>m===k||!sub(m,k))))allA.push(a)}
C.contextFamilies=allA.length;const ctx=[];
const c3=[0,1,2,3,4,5,6,7]; // positive distinct costs 1,2,4
for(let i=0;i<allA.length;i++)for(let j=0;j<i;j++){let A=allA[i],B=allA[j];C.contextPairs++;
 let E=m3.find(e=>A.some(m=>sub(m,e))!==B.some(m=>sub(m,e)));ck(E!==undefined,"distinct families");
 let p=mincost(union(A,[E]),c3),q0=mincost(union(B,[E]),c3),b=c3[E],pass=x=>x!==null&&x<=b;ck(pass(p)!==pass(q0),"context distinguish");C.contextWitnesses++;if(full)ctx.push({A,B,required:E,budget:b,costA:p,costB:q0});
}
// Every nonempty upward mask family is realized by disjoint negative-product cycles.
for(let L=1;L<=4;L++){let ms=masks(L);
 for(let f=1;f<(1<<ms.length);f++){let A=ms.filter(m=>f&(1<<m));if(!A.every(m=>A.every(k=>m===k||!sub(m,k))))continue;
 let bad=ms.filter(e=>!A.some(a=>sub(a,e))),maxbad=bad.filter(e=>!bad.some(d=>d!==e&&sub(e,d)));
 let n=0,es=[];for(const e of maxbad){let labels=Array.from({length:L},(_,j)=>j).filter(j=>!(e&(1<<j)));let k=labels.length;
 if(k===1){es.push([n,n+1,q(1,2),labels[0]],[n+1,n,one,labels[0]]);n+=2}
 else{labels.forEach((id,j)=>es.push([n+j,n+(j+1)%k,j===0?q(1,2):one,id]));n+=k}
 }
 for(const m of ms){let good=bf(n||1,es.filter(e=>!(m&(1<<e[3]))));ck(good===A.some(a=>sub(a,m)),"antichain graph realization");C.realizationMaskChecks++}
 C.realizationFamilies++;
 if(full)ctx.push({kind:"cycle realization",labels:L,antichain:A,maximal_bad:maxbad,edges:es.map(([i,j,v,id])=>[i,j,str(v),id])});
 }
}
const out={schema:"bm-run547",counts:C,assertions:checks,full_rows:rows.length||C.contracts,context_rows:C.contextWitnesses+C.realizationFamilies};
if(full){out.schema="bm-run547-full";out.ratio_values=vals.map(str);out.rows=rows;out.contexts=ctx}
console.log(JSON.stringify(out));
```

## Compact result
```json
{"schema":"bm-run547","counts":{"contracts":184,"disjoint":107,"shared":77,"localMasks":2252,"globalMasks":72290,"anchoredChecks":13408,"unanchoredChecks":10338,"queries":1088,"thresholds":15767,"minimumAntichains":2897,"disjointCostChecks":635,"maxFalseAccept":1664,"sumFalseReject":318,"cheapestUnionFalseReject":46,"nonminimalChoices":34,"unknownBoundaryCostDiff":36,"dominatedPairs":688,"contextFamilies":20,"contextPairs":190,"contextWitnesses":190,"realizationFamilies":193,"realizationMaskChecks":2848},"assertions":64111,"full_rows":184,"context_rows":383}
```
