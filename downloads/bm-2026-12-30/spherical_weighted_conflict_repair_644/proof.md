# Run 644 — Exact weighted outlier repair for convex vector-target calibration receivers
December 30, 2026, 18:30 UTC. Conditional mathematical derivation and exact synthetic replay, extending Run 641. Frozen BM V1 unchanged. Standard finite Helly, weighted hitting set, and polyhedral geometry; no novel theorem or physical validation is asserted.

## 1. Contract and conflict certificates
Let the nonempty compact convex carrier K, affine target H, finite regimes i∈J and continuous nonnegative convex gauges f_i be as in Run 641. At λ≥0 let I_i(λ)=H({x∈K:f_i(x)≤λ}). Let r=dim aff H(K). For nonempty S⊆J let κ_S be the minimum scale at which every regime in S can realize a common target, with separate admissible witnesses allowed. Define κ_empty=0. Run 641 proves attainment and equivalence between λ≥κ_S and nonempty common intersection. For an empty retained family admit any t∈H(K).
Define the finite hypergraph E_λ={S⊆J:1≤|S|≤r+1, κ_S>λ}. Each conflict is a certificate of impossibility, not an attribution of sensor error. By finite Helly (proof in Run 641), a retained set J\D has common target at λ iff it contains no edge of E_λ. Thus deleting D repairs the contract iff every edge intersects D. Inclusion-minimal conflict edges suffice because every edge contains a minimal edge. This equivalence assumes convex target sets in the common intrinsic affine space; it can fail for nonconvex unions (Run 630).

## 2. Exact weighted optimum and kept target depth
For known nonnegative costs c_i let c(D)=Σ_{i∈D}c_i and W=c(J). Define R(λ)=min_{D⊆J:∀S∈E_λ, D∩S≠∅}c(D).
For any t∈H(K), let A(t)={i:t∈I_i(λ)}. The complement J\A(t) is feasible deletion because t witnesses all A(t), so R≤W−c(A(t)). Conversely any feasible deletion D has some common witness t, including the empty-retention convention. Then J\D⊆A(t) and nonnegative costs give W−c(A(t))≤c(D). Taking the best t and D proves
R(λ)=W−max_{t∈H(K)}c(A(t)).
The maximum exists because finitely many admission masks occur and the domain is nonempty. The formula allows zero cost, ties, empty retention, and zero repair cost even amid conflicts when a zero-cost removal suffices. Without nonnegative costs a feasible optimum might delete an admitted negative-cost obligation and the depth identity is not valid in this form. No probability or truth ranking is implied by the costs. They must be assigned independently of the observed outcome.

## 3. Exact budget threshold
Given b≥0, require c(D)≤b. By §1, the minimum feasible tolerance is
λ_b=min_{D:c(D)≤b} κ_{J\D}=min{λ∈{0}∪{κ_S:1≤|S|≤r+1}:R(λ)≤b}.
Indeed each retained family's threshold is the maximum of its small-subset thresholds by Run 641; empty threshold is 0. There are finitely many choices; all regimes retained is feasible at their finite common threshold. Conflict edges vanish exactly at their thresholds because inequalities are inclusive. Therefore R is nonincreasing, piecewise constant between threshold events, and takes its post-removal value at an event. Increasing budget cannot increase λ_b. Scales and costs are different quantities; tolerance is not a probability, and deletion does not certify a false law.

## 4. Planar exact weighted-depth execution
For the planar fixture carrier C=[0,1]² or triangle x≥0,y≥0,x+y≤1, H identity, each gauge max(0,max_k(a_ik x+b_ik y+c_ik)), membership is a finite set of closed linear inequalities. At fixed λ, enumerate intersections of every two independent boundary lines of every regime and the carrier facets, restricting to C. At each resulting point count the admitted weight. The maximum equals the continuous-domain maximum: choose an optimal admitted subset A. Its feasible intersection with C is a nonempty bounded polytope, including degenerate segments or points. It has an extreme point; active normals at an extreme point span R², else a sufficiently short segment in a direction perpendicular to every active normal lies in the polytope, contradicting extremality. Two independent active lines thus produce an enumerated point that retains A and possibly additional nonnegative weight. Empty A is covered by carrier vertices. Constant constraints have no nonzero normals; they are still evaluated during admission. The algorithm is an exact finite comparator, not a complexity advantage.

## 5. Packing lower bound and controls
For a collection of vertex-disjoint conflict edges S_j, every hitting deletion pays at least Σ_j min_{i∈S_j}c_i, since distinct edges require distinct selected vertices. Taking the maximum over such packings remains a lower bound, not equality in general. Three distinct point targets at λ=0 give three pair conflicts, unit costs: only one edge can be packed, yet two deletions are necessary. In the planar simplex face control, each pair is compatible at zero, all three conflict; costs (2,7,5) require cost 2 (discard only the first). Impossible singleton with cost 0 and another cost 4 shows zero cost can remove a regime without supporting its validity. Two impossible positive-cost regimes force empty retention at zero. Two opposing x and 1−x gauges become compatible exactly at λ=1/2 with no deletion. These are derived from the listed inequalities, not fitted patterns.

## 6. Exact replay and scope
Independent comparisons: (i) all masks for hitting set using thresholds of size≤3; (ii) native clipping of the full retained subset for each deletion; (iii) exact arrangement point weighted admission. Additionally solve every subset's own bounded epigraph LP using integer Cramer's rule and compare its threshold to small subsets; for every integer budget through total fixture cost independently minimize direct subset LP thresholds and compare event scanning. Packing DP computes maximum sum of disjoint-edge minimum costs. The finite fixture costs are integers 0–7; the proof holds for arbitrary nonnegative real costs. Exact rational arithmetic, fixed seed 6442026. 40 fixtures (5 named,35 generated),187 regimes,1,344 nonempty subset LPs,227,637 active-plane candidate systems,21,956 feasible hits (duplicates counted),127 distinct fixture scale events,5,004 mask/clip comparisons,6,982 independent boundary-line intersections,679 budget comparisons,12,544 assertions. Five strict packing gaps; 12 event cases of zero repair cost despite conflict. All three repair methods and threshold comparisons agreed. Full output stores every fixture, costs, all thresholds, every event, all conflict edges, chosen deletions, exact target witness and packing bound. No observational data used; no compact-to-galactic transfer or physical inference. SHGD/GURF physical gate remains closed. BM/PM can use the result only under the stated convex and lawful receiver contract.

## Standalone JavaScript replay
Node.js; default compact result, --full includes all fixture outputs. Exact rationals serialized as numerator/denominator strings.
```js
const full=process.argv.includes("--full");let seed=6442026,checks=0,systems=0,feasible=0,clipCalls=0;const records=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},zero=q(0),one=q(1),max=(a,b)=>cmp(a,b)>=0?a:b,key=p=>p.map(v=>v.join("/")).join(","),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function lp(rows){let R=rows.map(row=>row.map(BigInt)),best=null,witness=null;
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){systems++;let v=[R[i],R[j],R[k]],d=det(...v);if(!d)continue;let n=[0,1,2].map(l=>det(...v.map(row=>row.slice(0,3).map((val,c)=>c===l?row[3]:val))));if(d<0n){d=-d;n=n.map(x=>-x)}if(R.some(r=>r[0]*n[0]+r[1]*n[1]+r[2]*n[2]>r[3]*d))continue;feasible++;if(best===null||n[2]*best[1]<best[0]*d){best=q(n[2],d);witness=n.map(x=>q(x,d))}}
if(best===null)throw Error("bounded LP empty");return {scale:best,witness}}
const square=[[0,0],[1,0],[1,1],[0,1]],triangle=[[0,0],[1,0],[0,1]];
function clipped(base,prims,lambda){clipCalls++;let p=base.map(v=>v.map(x=>q(x)));for(let [a,b,c] of prims){if(!p.length)break;let out=[],val=v=>sub(add(add(mul(q(a),v[0]),mul(q(b),v[1])),q(c)),lambda);for(let i=0;i<p.length;i++){let x=p[i],y=p[(i+1)%p.length],u=val(x),v=val(y),xi=cmp(u,zero)<=0,yi=cmp(v,zero)<=0;if(xi)out.push(x);if(xi!==yi){let t=div(u,sub(u,v));out.push(x.map((z,j)=>add(z,mul(t,sub(y[j],z)))))}}
p=[...new Map(out.map(v=>[key(v),v])).values()]}return p}
function pop(n){let k=0;while(n){k+=n&1;n>>=1}return k}

let eventsCount=0,maskChecks=0,vertices=0,packingGaps=0,zeroCost=0,thresholdChecks=0;
function fixture(name,base,regimes,costs){
 let m=regimes.length,all=(1<<m)-1,ids=mask=>Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1),cost=mask=>ids(mask).reduce((s,i)=>s+costs[i],0),W=cost(all),prims=mask=>ids(mask).flatMap(i=>regimes[i]),U=Math.max(0,...prims(all).map(([a,b,c])=>Math.max(a,0)+Math.max(b,0)+c)),baseRows=[[-1,0,0],[0,-1,0],[1,0,-1],[0,1,-1]];
 if(base===triangle)baseRows.push([1,1,-1]);
 let fixed=baseRows.map(([a,b,c])=>[a,b,0,-c]).concat([[0,0,-1,0],[0,0,1,U]]);
 let thresholds=[zero],small=[];
 for(let mask=1;mask<=all;mask++){let s=lp(fixed.concat(prims(mask).map(([a,b,c])=>[a,b,-1,-c]))).scale;thresholds.push(s);if(pop(mask)<=3)small.push(mask)}
 for(let mask=1;mask<=all;mask++){let h=small.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,thresholds[k]),zero);ok(cmp(h,thresholds[mask])===0,"Helly threshold")}
 let ev=[...new Map([zero,...small.map(k=>thresholds[k])].map(v=>[v.join("/"),v])).values()].sort(cmp);
 let points=[],old=W,first=Array(W+1).fill(null);
 for(let lambda of ev){
  let conflicts=small.filter(k=>cmp(thresholds[k],lambda)>0);
  let minH=W+1,minC=W+1,repair=-1,native=-1;
  for(let d=0;d<=all;d++){
   let hit=conflicts.every(k=>k&d),p=clipped(base,prims(all^d),lambda),valid=p.length>0;maskChecks++;
   ok(hit===valid,"native clipping vs conflict deletion");ok(valid===(cmp(thresholds[all^d],lambda)<=0),"native vs direct LP");
   if(hit&&cost(d)<minH){minH=cost(d);repair=d;}
   if(valid&&cost(d)<minC){minC=cost(d);native=d;}
  }
  // Exact intersection of two independent lines, including base facets.
  let lines=baseRows.map(([a,b,c])=>[BigInt(a),BigInt(b),q(-c)]).concat(prims(all).map(([a,b,c])=>[BigInt(a),BigInt(b),sub(lambda,q(c))]));
  let best=-1,target=null,kept=null;
  const lin=(a,b,p)=>add(mul(q(a),p[0]),mul(q(b),p[1]));
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
   let [a,b,c]=lines[i],[d,e,f]=lines[j],D=a*e-b*d;if(!D)continue;
   let p=[div(sub(mul(c,q(e)),mul(f,q(b))),q(D)),div(sub(mul(f,q(a)),mul(c,q(d))),q(D))];vertices++;
   if(baseRows.some(([a,b,c])=>cmp(lin(a,b,p),q(-c))>0))continue;
   let k=0;for(let z=0;z<m;z++)if(regimes[z].every(([a,b,c])=>cmp(add(lin(a,b,p),q(c)),lambda)<=0))k|=1<<z;
   if(cost(k)>best){best=cost(k);target=p;kept=k;}
  }
  ok(best>=0&&minH===minC&&minH===W-best,"three methods");
  ok(conflicts.every(k=>k&(all^kept)),"arrangement target hits every conflict");
  ok(minH<=old,"monotone");old=minH;
  // maximum weight pairwise disjoint packing, exact DP over used vertices.
  let dp=Array(all+1).fill(-Infinity);dp[0]=0;
  for(let k of conflicts){let v=Math.min(...ids(k).map(i=>costs[i]));for(let u=0;u<=all;u++)if(!(u&k)&&Number.isFinite(dp[u]))dp[u|k]=Math.max(dp[u|k],dp[u]+v)}
  let packing=Math.max(...dp);ok(packing<=minH,"packing lower bound");if(packing<minH)packingGaps++;
  if(minH===0&&conflicts.length)zeroCost++;
  for(let b=minH;b<=W;b++)if(first[b]===null)first[b]=lambda;
  points.push({lambda,conflicts,minH,minC,repair,native,best,target,kept,packing});eventsCount++;
 }
 for(let b=0;b<=W;b++){let direct=null;for(let d=0;d<=all;d++)if(cost(d)<=b){let s=thresholds[all^d];if(direct===null||cmp(s,direct)<0)direct=s}ok(cmp(direct,first[b])===0,"event threshold vs independent subset LP");thresholdChecks++}
 records.push({name,base,regimes,costs,W,m,U,atZero:points[0],thresholdsByBudget:first,...(full?{points,thresholds}: {})});
}
fixture("weighted simplex faces",triangle,[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],[2,7,5]);
fixture("three distinct point targets",square,[[[1,0,0],[0,1,0]],[[-1,0,1],[0,1,0]],[[1,0,0],[0,-1,1]]],[1,1,1]);
fixture("impossible singleton and free deletion",square,[[[0,0,2]],[[0,0,1]],[[0,0,0]]],[0,4,2]);
fixture("all removed required at zero",square,[[[0,0,1]],[[0,0,3]]],[4,2]);
fixture("boundary equality",square,[[[1,0,0]],[[-1,0,1]]],[2,2]);
for(let t=0;t<35;t++){let m=3+rnd(4);fixture("rational "+t,t%3===0?triangle:square,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(7)-3,rnd(7)-3,rnd(7)-3])),Array.from({length:m},()=>rnd(8)))}
ok(records[0].atZero.minH===2,"weighted simplex");ok(records[1].atZero.minH===2&&records[1].atZero.packing===1,"packing gap");ok(records[2].atZero.minH===4,"free deletion");ok(records[3].atZero.repair===3,"empty retention");ok(cmp(records[4].thresholdsByBudget[0],q(1,2))===0,"boundary");
let summary={run:644,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,clipCalls,eventsCount,maskChecks,vertices,packingGaps,zeroCost,thresholdChecks};
console.log(JSON.stringify({summary,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
```

## Original compact result
```json
{"summary":{"run":644,"checks":12544,"fixtures":40,"regimes":187,"subsets":1344,"systems":227637,"feasible":21956,"clipCalls":5004,"eventsCount":127,"maskChecks":5004,"vertices":6982,"packingGaps":5,"zeroCost":12,"thresholdChecks":679},"records":[{"name":"weighted simplex faces","base":[[0,0],[1,0],[0,1]],"regimes":[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],"costs":[2,7,5],"W":14,"m":3,"U":1,"atZero":{"lambda":["0","1"],"conflicts":[7],"minH":2,"minC":2,"repair":1,"native":1,"best":12,"target":[["1","1"],["0","1"]],"kept":6,"packing":2},"thresholdsByBudget":[["1","3"],["1","3"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"]]},{"name":"three distinct point targets","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[1,0,0],[0,1,0]],[[-1,0,1],[0,1,0]],[[1,0,0],[0,-1,1]]],"costs":[1,1,1],"W":3,"m":3,"U":1,"atZero":{"lambda":["0","1"],"conflicts":[3,5,6,7],"minH":2,"minC":2,"repair":3,"native":3,"best":1,"target":[["0","1"],["0","1"]],"kept":1,"packing":1},"thresholdsByBudget":[["1","2"],["1","2"],["0","1"],["0","1"]]},{"name":"impossible singleton and free deletion","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[0,0,2]],[[0,0,1]],[[0,0,0]]],"costs":[0,4,2],"W":6,"m":3,"U":2,"atZero":{"lambda":["0","1"],"conflicts":[1,2,3,5,6,7],"minH":4,"minC":4,"repair":3,"native":3,"best":2,"target":[["0","1"],["0","1"]],"kept":4,"packing":4},"thresholdsByBudget":[["1","1"],["1","1"],["1","1"],["1","1"],["0","1"],["0","1"],["0","1"]]},{"name":"all removed required at zero","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[0,0,1]],[[0,0,3]]],"costs":[4,2],"W":6,"m":2,"U":3,"atZero":{"lambda":["0","1"],"conflicts":[1,2,3],"minH":6,"minC":6,"repair":3,"native":3,"best":0,"target":[["0","1"],["0","1"]],"kept":0,"packing":6},"thresholdsByBudget":[["3","1"],["3","1"],["1","1"],["1","1"],["1","1"],["1","1"],["0","1"]]},{"name":"boundary equality","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[1,0,0]],[[-1,0,1]]],"costs":[2,2],"W":4,"m":2,"U":1,"atZero":{"lambda":["0","1"],"conflicts":[3],"minH":2,"minC":2,"repair":1,"native":1,"best":2,"target":[["0","1"],["0","1"]],"kept":1,"packing":2},"thresholdsByBudget":[["1","2"],["1","2"],["0","1"],["0","1"],["0","1"]]}]}
```
