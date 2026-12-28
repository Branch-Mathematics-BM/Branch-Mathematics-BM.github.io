# Run 545 | Positive ratio graph receiver and robust calibration
2026-12-28 17:00 UTC. Frozen BM V1 §§2–6,9,22: Branches execute typed rules, Trees connect functions, Roots and receiver admission preserve sufficient information. This chapter derives a concrete Root for positive ratio constraints using established difference-constraint mathematics. Motivated by scale calibration after Run 544; no physical data or claims.
## 1. Native problem
Unknown positive numbers x_i, finite vertex list V. Each record e=(i,j,l,h,c) constrains l≤x_j/x_i≤h, with positive finite l,h when supplied and l≤h, integer deletion cost c≥1. Missing lower means zero infimum, missing upper infinity. Ratios require compatible dimensionless quantities or declared unit conversion. Encode x_j≤h x_i as arc i→j with h; x_i≤x_j/l as arc j→i with 1/l. Both arcs are owned by the same record. Repeated records and one-sided arcs allowed. Equality is l=h. Log transform y_i=ln x_i turns each arc into y_j−y_i≤ln w; the calculation can remain in exact rational products for rational w.
## 2. Joint admission and constructive assignment
Every directed closed walk C in a feasible graph has product P(C)=∏w_e≥1 by multiplying inequalities and canceling positive values. A closed walk with product<1 contains a simple directed cycle with product<1, by decomposing at repeated vertices. Conversely add a super-source with unit arcs to every vertex, define x_j as the minimum path product from it. If no cycle has product<1, deleting cycles never increases path product, hence finite positive minima attained on simple paths. For each arc i→j of weight w, path extension gives x_j≤w x_i, proving feasibility. With rational arc weights the constructed x are rational. Two readings can agree pairwise but fail jointly: x_1/x_0=2, x_2/x_1=2, x_2/x_0=3. All pairs feasible; cycle gives weight product 3/4. This is a traditional difference-constraint certificate, not a new algebraic law.
## 3. Sharp single-ratio receiver
In feasible graph let D_st be minimum positive product over directed paths s→t, including empty path D_ss=1, ∞ if no path. Multiplication gives x_t/x_s≤D_st and x_t/x_s≥1/D_ts (1/∞=0). Every positive z between these bounds is attainable: add equality x_t/x_s=z using arcs s→t weight z and t→s weight 1/z. Any new simple negative-product cycle containing one new arc must use an old path in reverse direction; products zD_ts≥1 and D_st/z≥1 hold. A simple cycle using both new opposite arcs has product1. No new bad cycle; §2 constructs a witness. Thus the entire interval intersected with (0,∞) is exact. A finite nonzero endpoint is attained, zero and infinity are not. Unique exactly when both finite positive bounds equal, equivalently D_st D_ts=1. Example upper-only x_1≤2x_0,x_2≤3x_1 yields ratio x_2/x_0 in (0,6], not [0,6]. No directed path does not imply nothing is known: reverse path can bound lower. With exact records all directed cycles must have product1 (reverse exists), scale free independently on each connected component and relative values uniquely determined within each via spanning forest. Choose one reference value per component to reconstruct. Interval records can have additional continuous ambiguity inside components. A finite receipt cannot encode arbitrary real-valued quantities exactly in fixed finite bits absent a finite alphabet or specified precision.
## 4. Root projection and modular graft
Let B⊆V retained boundary vertices, discard internal vertices. For feasible graph the exact projected set is positive assignments b_i satisfying b_j≤D_ij b_i for every i,j∈B with finite D_ij. Necessity immediate. Sufficiency: add dummy vertex a, arcs a→i weight b_i and i→a weight 1/b_i for i∈B. Any new simple cycle through a has product b_i P(i→j)/b_j≥1 by the retained bound (also product1 for path of length0). Therefore augmented graph feasible; globally scale all x so x_a=1. Exact boundary values extend. B empty trivially extends if local graph feasible. A graph with internal contradiction must export an explicit impossible receipt even if B empty. A Root containing the closure on retained vertices plus feasible flag thus preserves every future conjunction of these ratio constraints on the retained interface. It is sufficient; a smaller encoding may be possible because entries are not all independent. Conversely unequal sharp bounds yield a future exact-value query accepted by one projected set but not the other, so treating unequal reachable sets as identical is unlawful for that query class. 
For two modules whose interiors are disjoint and whose shared vertex set B is correctly labeled, joint feasibility iff both internal networks feasible and the union of their B closure constraints is feasible. Construct common positive b, extend into each, glue assignments. If target is internal, retain it in its own receipt before elimination. If a future rule references a discarded internal value, the receipt is insufficient. A one-number status 'feasible' is not compositional. Example first module has boundary ratio x_b/x_a=2 (through internal paths), second ratio 3, each separately passes yet combined fails. For further modules, apply similarly with the retained interfaces. For arbitrary faulty records, project separately per retained subset; merging interval hulls or forgetting shared fault state is not exact.
## 5. Whole-record corruption, repair and exact union
Budget K allows deleting record set R with cost Σ_R c_e≤K. Deletion models unknown arbitrary corrupt measurements; the deleted values impose no constraint. It does not establish they physically failed. All true candidates lie in union over feasible surviving networks G\R. For target ratio,
S_K= ⋃_{R:cost≤K, G\R feasible} ([1/D_ts^(R),D_st^(R)]∩(0,∞)).
No feasible network gives empty set; each interval may be degenerate or unbounded. A single interval hull is not generally admissible. Two records x_1/x_0=2 and =3 with unit costs and budget1 give exactly {2,3}; 5/2 rejected. Triangle above with one deletion gives ratio {3,4}. Under larger budgets an entire positive ray may appear. Any statement true for every feasible retained subset is robust, not a proof of which records to trust. Joint targets require union of joint closure receipts with same deletion subset, not independent scalar unions.
A removal set restores consistency iff it hits the record-label support of every original negative-product simple cycle. Proof deleting arcs only removes cycles, cannot introduce new ones; all bad cycles must lose at least one record, deleting a record deletes both its arcs. Weighted minimum repair is the minimum cost hitting set of these supports (potentially exponentially many). Minimum cardinality conflicting subset equals minimum number of distinct record labels on any negative-product simple cycle: a conflicting subset itself contains such a cycle, and any such cycle's labels suffice. This is not greedy-optimal and not per-arc fault accounting. Record costs encode a declared hypothesis, not probabilities. Whole-record grouping matters for error accounting.
## 6. Implementation, comparisons, and scope
Exact BigInt rational arithmetic, min-product Floyd–Warshall, Bellman–Ford with all initial potentials 1, independently enumerate all simple paths and negative cycles with parallel arcs, all deletion masks, compare sharp bounds and explicit rational endpoint/one-sided witnesses. For robust queries compare merged interval membership to feasibility after imposing exact target value. For grafts split records by parity, compute shared boundary closure; compare joint feasibility against uncompressed graph and test arbitrary boundary values by adding exact anchors. Finite tests verify execution; proof establishes general finite-graph result. Complexity standard O(n³) arithmetic operations for closure, O(nm) Bellman–Ford; bit complexity varies with weights; all deletion masks and simple-cycle enumeration exponential reference, not a speed claim.
Primary comparison: R. Floyd, Algorithm 97: Shortest path, https://doi.org/10.1145/367766.368168 (1962). Dechter, Meiri, Pearl, Temporal constraint networks, https://doi.org/10.1016/0004-3702(91)90006-6 (1991): standard additive difference constraints and interval reasoning; log transformation recovers them. No novelty claim, no real sensor fault, no physical gravity or SHGD prediction. 
## 7. Reproducible results
484 contracts (283 feasible,201 reject); 20,096 deletion masks (15,334 feasible,4,762 rejected), 223,926 exact path comparisons,17,971 finite endpoint and12,697 unbounded/zero-infimum witnesses,21,474 robust target checks,148 false interval-hull admissions and103 disconnected unions,484 weighted repair/minimum conflict checks and boundary grafts,6,592 arbitrary boundary assignments (4,169 rejected),538 boundary extension witnesses from feasible full graphs. 337,837 assertions; full 484 records,3,030,013 ASCII bytes twice identical. Command node replay.js, node replay.js --full. Null upper means +infinity; lower 0 excluded. Ledger masks are integer bit masks in original record order, minConflict null if feasible. Raw records are synthetic.
## Runnable program
```js
// Run545 exact positive-ratio constraints, grouped faults, boundary graft.
// node replay.js [--full]; no dependencies.
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a||1n}
class Q{constructor(a,b=1){a=BigInt(a);b=BigInt(b);if(a<0n||b<=0n)throw Error("domain");let g=gcd(a,b);this.a=a/g;this.b=b/g}mul(y){return new Q(this.a*y.a,this.b*y.b)}inv(){return new Q(this.b,this.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),one=q(1),zero=q(0);
const eq=(a,b)=>a===null||b===null?a===b:a.cmp(b)===0,min=(a,b)=>a===null?b:b===null?a:a.cmp(b)<=0?a:b;
const gt=(a,b)=>a===null?b!==null:b===null?false:a.cmp(b)>0;
let seed=5452026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let checks=0,counts={contracts:0,fullFeasible:0,fullReject:0,subsets:0,feasibleMasks:0,negativeMasks:0,pathPairs:0,endpointWitness:0,unboundedWitness:0,robustQueries:0,hullFalse:0,disconnectedUnion:0,exactRatio:0,oneSided:0,wholeRepair:0,negativeCycleMasks:0,grafts:0,graftReject:0,projectionWitness:0,projectionTests:0,projectionReject:0},rows=[];
function ck(c,l){checks++;if(!c)throw Error(l)}
function arcs(rec,mask=0){let es=[];rec.forEach((r,i)=>{if(mask&(1<<i))return;let [u,v,l,h]=r;if(h)es.push([u,v,h,i]);if(l)es.push([v,u,l.inv(),i])});return es}
function floyd(n,es){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:null));for(let [u,v,w] of es)d[u][v]=min(d[u][v],w);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(d[i][k])for(let j=0;j<n;j++)if(d[k][j])d[i][j]=min(d[i][j],d[i][k].mul(d[k][j]));return d.some((r,i)=>r[i].cmp(one)<0)?null:d}
function bf(n,es){let d=Array(n).fill(one);for(let t=0;t<n;t++){let change=false;for(let [u,v,w] of es){let a=d[u].mul(w);if(a.cmp(d[v])<0){d[v]=a;change=true}}if(!change)return d}return null}
function valid(x,es){return !!x&&es.every(([u,v,w])=>x[v].cmp(x[u].mul(w))<=0)}
// Independent exhaustive simple paths and negative simple cycles, including parallel arcs.
function enumerate(n,es){let d=Array.from({length:n},()=>Array(n).fill(null)),bad=new Set();let adj=Array.from({length:n},()=>[]);for(let e of es)adj[e[0]].push(e);
 for(let s=0;s<n;s++){function dfs(u,seen,p,mask){d[s][u]=min(d[s][u],p);for(let [_,v,w,i] of adj[u]){let z=p.mul(w),m=mask|(1<<i);if(v===s){if(z.cmp(one)<0)bad.add(m)}else if(!(seen&(1<<v)))dfs(v,seen|(1<<v),z,m)}}dfs(s,1<<s,one,0)}
 return {d,bad:[...bad].sort((a,b)=>a-b)}
}
function iv(d,s,t){return [d[t][s]?d[t][s].inv():zero,d[s][t]]}
function admit(n,es,s,t,z){return bf(n,[...es,[s,t,z,-1],[t,s,z.inv(),-1]])}
function has([l,h],z){return z.cmp(l)>=0&&(!h||z.cmp(h)<=0)&&z.cmp(zero)>0}
function merge(v){let a=v.slice().sort((a,b)=>a[0].cmp(b[0])),u=[];for(let x of a){let last=u.at(-1);if(!last||last[1]&&last[1].cmp(x[0])<0)u.push(x.slice());else if(gt(x[1],last[1]))last[1]=x[1]}return u}
function nbits(m){let k=0;while(m){m&=m-1;k++}return k}
function closureArcs(d,B){let a=[];for(let i of B)for(let j of B)if(i!==j&&d[i][j])a.push([i,j,d[i][j],-1]);return a}
const vals=[q(1,4),q(1,3),q(1,2),q(2,3),q(1),q(3,2),q(2),q(3),q(4)];
function run(n,rec,s,t,tag){counts.contracts++;const m=rec.length,all=(1<<m)-1,es=arcs(rec),ex=enumerate(n,es),full=floyd(n,es);counts[full?"fullFeasible":"fullReject"]++;counts.negativeCycleMasks+=ex.bad.length;
 let masks=[],repair=Infinity,minconf=Infinity,fullBad=ex.bad;
 for(let mask=0;mask<=all;mask++){let ee=arcs(rec,mask),dd=floyd(n,ee),x=bf(n,ee),expected=!fullBad.some(c=>(c&mask)===0);
 ck(!!dd===expected&&!!x===expected,"cycle mask & BF");counts.subsets++;
 let cost=rec.reduce((a,r,i)=>a+((mask>>i)&1?r[4]:0),0);
 if(!dd){counts.negativeMasks++;minconf=Math.min(minconf,m-nbits(mask));masks.push({mask,cost,ok:false});continue}
 counts.feasibleMasks++;repair=Math.min(repair,cost);ck(valid(x,ee),"potential");
 let v=iv(dd,s,t);if(v[1]&&v[0].cmp(v[1])===0)counts.exactRatio++;if(v[0].cmp(zero)===0||!v[1])counts.oneSided++;
 let brute=enumerate(n,ee);ck(!brute.bad.length,"no negative cycle");for(let i=0;i<n;i++)for(let j=0;j<n;j++){ck(eq(dd[i][j],brute.d[i][j]),"simple path");counts.pathPairs++}
 let ws=[];for(let z of [v[0].cmp(zero)>0?v[0]:null,v[1]])if(z){let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"attain");counts.endpointWitness++;ws.push({z,w})}
 if(!v[1]){let z=v[0].cmp(zero)>0?v[0].mul(q(101)):q(101);let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"unbounded");counts.unboundedWitness++;ws.push({z,w})}
 if(v[0].cmp(zero)===0){let z=v[1]?v[1].mul(q(1,101)):q(1,101);let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"zero infimum");counts.unboundedWitness++;ws.push({z,w})}
 masks.push({mask,cost,ok:true,v,x,ws});
 }
 const hit=Math.min(...masks.filter(z=>!fullBad.some(c=>(c&z.mask)===0)).map(z=>z.cost));
 ck(hit===repair,"group repair");counts.wholeRepair++;
 ck((full?Infinity:Math.min(...fullBad.map(nbits)))===minconf,"min conflicting group certificate");
 let robust=[];
 for(let budget=0;budget<=Math.min(4,rec.reduce((a,r)=>a+r[4],0));budget++){
  let v=masks.filter(z=>z.ok&&z.cost<=budget),un=merge(v.map(z=>z.v));if(un.length>1)counts.disconnectedUnion++;
  for(let z of vals){let inside=un.some(i=>has(i,z)),truth=v.some(i=>!!admit(n,arcs(rec,i.mask),s,t,z));ck(inside===truth,"robust exact union");counts.robustQueries++;if(!inside&&un.length&&has([un[0][0],un.at(-1)[1]],z))counts.hullFalse++}
  robust.push({budget,union:un});
 }
 // Two modules from a record partition. Retain exact directed closure on shared boundary.
 const r1=rec.filter((_,i)=>i%2===0),r2=rec.filter((_,i)=>i%2!==0);
 const e1=arcs(r1),e2=arcs(r2),d1=floyd(n,e1),d2=floyd(n,e2);
 const used=a=>new Set(a.flatMap(e=>e.slice(0,2))),B=[...used(e1)].filter(i=>used(e2).has(i));
 let combined=null;if(d1&&d2)combined=floyd(n,[...closureArcs(d1,B),...closureArcs(d2,B)]);
 ck(!!combined===!!full,"boundary graft");counts.grafts++;if(!combined)counts.graftReject++;
 if(full&&B.length){let w=bf(n,es),a=B[0];for(let ee of [e1,e2]){let constraints=[...ee];for(let i of B){let z=w[i].mul(w[a].inv());constraints.push([a,i,z,-1],[i,a,z.inv(),-1])}let x=bf(n,constraints);ck(valid(x,constraints),"boundary extend");counts.projectionWitness++}}
 // Independently proposed boundary values: closure membership iff interior extension.
 let projection=[];
 for(let [ee,dd] of [[e1,d1],[e2,d2]])if(dd&&B.length){
  for(let k=0;k<8;k++){let a=B[0],x=Array(n).fill(one);for(let i of B)x[i]=vals[rnd(vals.length)];let ok=valid(x,closureArcs(dd,B)),cc=[...ee];
   for(let i of B){let z=x[i].mul(x[a].inv());cc.push([a,i,z,-1],[i,a,z.inv(),-1])}
   let w=bf(n,cc);ck(ok===!!w,"arbitrary projection");counts.projectionTests++;if(!ok)counts.projectionReject++;else ck(valid(w,cc),"projection witness");projection.push({x,ok,w});
  }
 }
 rows.push({projection,tag,n,rec,s,t,negativeCycleMasks:fullBad,full:!!full,minRepair:repair,minConflict:isFinite(minconf)?minconf:null,masks,robust,boundary:B,graft:!!combined});
}
run(2,[[0,1,q(2),q(2),1],[0,1,q(3),q(3),1]],0,1,"disconnected exact 2 or 3");
run(3,[[0,1,q(2),q(2),1],[1,2,q(2),q(2),1],[0,2,q(3),q(3),1]],0,2,"triangle contradiction");
run(4,[[0,1,null,q(2),2],[1,2,q(1,2),null,1]],0,3,"disconnected");
run(3,[[0,1,null,q(2),1],[1,2,null,q(3),1]],0,2,"one-sided");
for(let c=0;c<480;c++){let n=2+rnd(4),m=2+rnd(6),rec=[],truth=Array.from({length:n},()=>vals[rnd(vals.length)]);
 for(let i=0;i<m;i++){let u=rnd(n),v=rnd(n-1);if(v>=u)v++;
 let l=vals[rnd(vals.length)],h=vals[rnd(vals.length)];if(l.cmp(h)>0)[l,h]=[h,l];
 if(c%3===0){let z=truth[v].mul(truth[u].inv());l=z.mul(q(1,1+rnd(3)));h=z.mul(q(1+rnd(3)))}
 let kind=rnd(5);if(kind===0)l=null;else if(kind===1)h=null;else if(kind===2)h=l;
 rec.push([u,v,l,h,1+rnd(3)]);
 }
 let s=rnd(n),t=rnd(n-1);if(t>=s)t++;run(n,rec,s,t,"deterministic synthetic "+c)
}
let out={run:545,scope:"positive ratios; grouped integer-cost record deletion; exact rational reference",counts,checks,full_rows:rows.length,examples:rows.slice(0,4).map(({masks,...r})=>r)};
if(process.argv.includes("--full"))console.log(JSON.stringify({...out,rows}));else console.log(JSON.stringify(out,null,2));
```
## Original compact result
```json
{
  "run": 545,
  "scope": "positive ratios; grouped integer-cost record deletion; exact rational reference",
  "counts": {
    "contracts": 484,
    "fullFeasible": 283,
    "fullReject": 201,
    "subsets": 20096,
    "feasibleMasks": 15334,
    "negativeMasks": 4762,
    "pathPairs": 223926,
    "endpointWitness": 17971,
    "unboundedWitness": 12697,
    "robustQueries": 21474,
    "hullFalse": 148,
    "disconnectedUnion": 103,
    "exactRatio": 3032,
    "oneSided": 7787,
    "wholeRepair": 484,
    "negativeCycleMasks": 491,
    "grafts": 484,
    "graftReject": 201,
    "projectionWitness": 538,
    "projectionTests": 6592,
    "projectionReject": 4169
  },
  "checks": 337837,
  "full_rows": 484,
  "examples": [
    {
      "projection": [
        {
          "x": [
            "3",
            "2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "3",
            "4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1/3",
            "3/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "2/3",
            "1/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "2/3",
            "1"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "3/2",
            "1"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/3"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1/4",
            "3/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "4",
            "2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "3/2",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1/3",
            "4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1/2",
            "3/2"
          ],
          "ok": true,
          "w": [
            "1/3",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "2/3"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "2",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "4",
            "3"
          ],
          "ok": false,
          "w": null
        }
      ],
      "tag": "disconnected exact 2 or 3",
      "n": 2,
      "rec": [
        [
          0,
          1,
          "2",
          "2",
          1
        ],
        [
          0,
          1,
          "3",
          "3",
          1
        ]
      ],
      "s": 0,
      "t": 1,
      "negativeCycleMasks": [
        3
      ],
      "full": false,
      "minRepair": 1,
      "minConflict": 2,
      "robust": [
        {
          "budget": 0,
          "union": []
        },
        {
          "budget": 1,
          "union": [
            [
              "2",
              "2"
            ],
            [
              "3",
              "3"
            ]
          ]
        },
        {
          "budget": 2,
          "union": [
            [
              "0",
              null
            ]
          ]
        }
      ],
      "boundary": [
        0,
        1
      ],
      "graft": false
    },
    {
      "projection": [
        {
          "x": [
            "1",
            "3/2",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/3",
            "3/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1",
            "2/3"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/3",
            "3"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "3",
            "1"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "2",
            "3/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "2",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1",
            "3"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "3",
            "2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/2",
            "4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "3/2",
            "3"
          ],
          "ok": true,
          "w": [
            "1",
            "1/2",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2/3",
            "4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "2/3",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "2",
            "1/4"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/2",
            "1/2"
          ],
          "ok": false,
          "w": null
        },
        {
          "x": [
            "1",
            "1/4",
            "1/3"
          ],
          "ok": false,
          "w": null
        }
      ],
      "tag": "triangle contradiction",
      "n": 3,
      "rec": [
        [
          0,
          1,
          "2",
          "2",
          1
        ],
        [
          1,
          2,
          "2",
          "2",
          1
        ],
        [
          0,
          2,
          "3",
          "3",
          1
        ]
      ],
      "s": 0,
      "t": 2,
      "negativeCycleMasks": [
        7
      ],
      "full": false,
      "minRepair": 1,
      "minConflict": 3,
      "robust": [
        {
          "budget": 0,
          "union": []
        },
        {
          "budget": 1,
          "union": [
            [
              "3",
              "3"
            ],
            [
              "4",
              "4"
            ]
          ]
        },
        {
          "budget": 2,
          "union": [
            [
              "0",
              null
            ]
          ]
        },
        {
          "budget": 3,
          "union": [
            [
              "0",
              null
            ]
          ]
        }
      ],
      "boundary": [
        1,
        2
      ],
      "graft": false
    },
    {
      "projection": [
        {
          "x": [
            "1",
            "4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3/2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "4",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2/3",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3/2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3/2",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1",
            "1"
          ]
        }
      ],
      "tag": "disconnected",
      "n": 4,
      "rec": [
        [
          0,
          1,
          null,
          "2",
          2
        ],
        [
          1,
          2,
          "1/2",
          null,
          1
        ]
      ],
      "s": 0,
      "t": 3,
      "negativeCycleMasks": [],
      "full": true,
      "minRepair": 0,
      "minConflict": null,
      "robust": [
        {
          "budget": 0,
          "union": [
            [
              "0",
              null
            ]
          ]
        },
        {
          "budget": 1,
          "union": [
            [
              "0",
              null
            ]
          ]
        },
        {
          "budget": 2,
          "union": [
            [
              "0",
              null
            ]
          ]
        },
        {
          "budget": 3,
          "union": [
            [
              "0",
              null
            ]
          ]
        }
      ],
      "boundary": [
        1
      ],
      "graft": true
    },
    {
      "projection": [
        {
          "x": [
            "1",
            "2/3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "4",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3/2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/4",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3/2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "1/2",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2/3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2/3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "2/3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        },
        {
          "x": [
            "1",
            "3",
            "1"
          ],
          "ok": true,
          "w": [
            "1",
            "1",
            "1"
          ]
        }
      ],
      "tag": "one-sided",
      "n": 3,
      "rec": [
        [
          0,
          1,
          null,
          "2",
          1
        ],
        [
          1,
          2,
          null,
          "3",
          1
        ]
      ],
      "s": 0,
      "t": 2,
      "negativeCycleMasks": [],
      "full": true,
      "minRepair": 0,
      "minConflict": null,
      "robust": [
        {
          "budget": 0,
          "union": [
            [
              "0",
              "6"
            ]
          ]
        },
        {
          "budget": 1,
          "union": [
            [
              "0",
              null
            ]
          ]
        },
        {
          "budget": 2,
          "union": [
            [
              "0",
              null
            ]
          ]
        }
      ],
      "boundary": [
        1
      ],
      "graft": true
    }
  ]
}
```
