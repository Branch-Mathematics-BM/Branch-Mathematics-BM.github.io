# Run 647 — Shared deletion repair for target and hidden-law channels
December 30, 2026, 20:00 UTC. Conditional convex receiver derivation extending Run 641 product carrier and Run 644 weighted repair. Frozen BM V1 unchanged. Ordinary convex intersection and weighted hitting-set mathematics, not a new physical law or a novelty claim.

## 1. Contract and exact retained thresholds
Let C be a nonempty compact convex target carrier, K=C×[0,1], and g_i:C→[0,∞) continuous convex mismatch gauges for a finite family J. The hidden-law coordinate z is restricted to [0,1], centers c_i∈[0,1], and regime i admits (t,z) at tolerance λ≥0 exactly when max(g_i(t),|z−c_i|)≤λ. The product assumption is essential: target and hidden mismatch inequalities depend on separate coordinates and the carrier does not couple them. For any retained family S, let κ_S=min_{t∈C} max_{i∈S}g_i(t); define κ_empty=0. The hidden interval intersection is
L_S(λ)=max(0,max_{i∈S}(c_i−λ)), U_S(λ)=min(1,min_{i∈S}(c_i+λ)).
For nonempty S, L≤U iff λ≥h_S=(max_{i∈S}c_i−min_{i∈S}c_i)/2: the lower bound follows by the two extreme centers, and their midpoint belongs to [0,1] and attains it. For singleton and empty set take h_S=0, empty interval constraints admit all of [0,1]. Since the feasible set factors as (∩_{i∈S}{t:g_i≤λ})×[L_S,U_S], both conditions are jointly sufficient. Thus complete-law threshold j_S=max(κ_S,h_S) including equality, attained by separate minimizing choices on the product. No identical-law inference from a target-only certificate.

## 2. One deletion mask, not independently repaired channels
At scale λ let E_T={S:1≤|S|≤r+1, κ_S>λ}, r=dim aff C. By the finite Helly proof of Run 641, target deletion D is feasible iff D hits every E_T edge. Let E_H={{i,j}:|c_i−c_j|>2λ}. For hidden interval compatibility, every retained pair must fit; the extreme-center formula proves equivalence of pairwise/full intersection. Thus complete-law deletion requires D hit E_J=E_T∪E_H. This is a stronger same-mask requirement than finding one target repair and a potentially different hidden repair. For known nonnegative costs w_i with w(D)=Σ_{i∈D}w_i, define R_T,R_H,R_J by the minimum feasible deletion cost in each problem. Then
max(R_T,R_H)≤R_J≤R_T+R_H.
Any joint repair is individually feasible for both, establishing the lower bound. Choose a minimum target repair D_T and minimum hidden repair D_H. Their union hits all conflicts and w(D_T∪D_H)≤w(D_T)+w(D_H). This establishes the upper bound, including zero costs and ties. In particular separate optimum costs do not determine joint optimum in general. The actual union of particular individual optima can be more costly than an independently optimized joint deletion. One should return a common target and hidden coordinate and an exact deletion mask, not a claim that omitted regimes are false.

Define admission masks A_T(t)={i:g_i(t)≤λ}, A_H(z)={i:|z−c_i|≤λ}. With W=w(J), the complete-law depth is
R_J=W−max_{(t,z)∈K} w(A_T(t)∩A_H(z)).
Proof follows the complement argument of Run 644: an actual pair permits retaining all admitted obligations (nonnegative costs), and any feasible deletion has a witness pair admitting at least its retained set. The same complement proof gives the separate channel costs. Note that maximizing w(A_T) and w(A_H) separately need not maximize the weight of their intersection.

## 3. Exact budget event equation
For budget b≥0, the joint minimum tolerance is
λ_b^J=min_{D:w(D)≤b} max(κ_{J∖D},h_{J∖D}).
By Run 641 κ_S=max over its nonempty subsets of size ≤r+1; h_S=max over its pairs, with zero for no pairs. Consequently λ_b^J belongs to {0}∪{κ_A:1≤|A|≤r+1}∪{|c_i−c_j|/2:i<j}. On every interval between events no conflict edge changes, and edges disappear at exact equality. The repair cost is nonincreasing; scan event values inclusively and return the first meeting the budget. Equivalent equations for target-only and hidden-only budgets use their corresponding event subsets. A joint threshold need not equal max of the separate optimal budget thresholds because a different deletion might attain each optimum.

## 4. Exact planar product-depth implementation
Replay uses C=[0,1]^2 or its triangle x+y≤1, each g_i=max(0,max_l(a_il x+b_il y+d_il)), integer primitives. For each nonempty retained subset solve target epigraph LP by exact independent active-plane determinants (Run 641); compare all subset thresholds against the smaller certificates. For fixed λ each target inequality is a closed half-plane. Include two-line intersections of every regime and carrier boundary line in C, and include z=0,1 and every clipped interval endpoint max(0,c_i−λ), min(1,c_i+λ). Evaluate weighted intersection of admission masks at each product of target and hidden candidates. Proof: a maximizing admitted subset S has nonempty retained target polytope and hidden interval. The target polytope is bounded and contains an extreme point with two linearly independent active normals, including degenerate point/segment; otherwise there exists a small line through the point preserving all active equalities and inactive inequalities, contradicting extremality. Such an extreme point lies in the enumerated target list. Its interval contains an endpoint from the finite hidden endpoint list, even with singleton/empty S. The candidate pair satisfies every member of S, so its weight is at least the optimum by nonnegative weights, and cannot exceed it. This is a finite exact comparator, not a runtime claim. Independent method enumerates deletion masks, clips the entire retained target polygon, and intersects hidden intervals directly. Compare to both hitting-set and weighted depth solutions for each event and to direct all-subset budget thresholds.

## 5. Explicit controls and failure boundaries
Disjoint conflict control: on square with target gauges (4x,4(1−x),0,0), centers (1/2,1/2,0,1), unit weights, at λ=1/4 the first pair cannot share a target and the last pair cannot share a hidden coordinate. No other target conflicts occur and any individual extreme hidden center intersects both midpoint-center intervals. Thus each channel requires one deletion, joint needs two and can attain it; the lower bound is strict, upper exact. Shared conflict: two target gauges (x,1−x) and centers (0,1), λ=0, unit weights. Deleting one fixes both; joint cost1 rather than sum2. Weighted simplex faces, impossible singleton and zero cost controls verify triple conflicts and empty retention. If carrier couples target and hidden variables, separation is false: take diagonal K={(t,z):0≤t=z≤1}, one gauge g(t)=t and hidden center1. Separate minima are 0, but min on diagonal max(t,1−t)=1/2. The product premise is indispensable; do not infer a general all-law equivalence from separable channels.

## 6. Exact synthetic replay
Fixed random seed 6472026, upper byte sampler, centers in quarters, weights integers 0–7. 40 fixtures (5 named plus35 generated),170 regimes,1,008 nonempty subset LPs,157,440 active-plane candidate systems with16,093 feasible hits (duplicates counted),227 exact scale events,6,976 native retained-mask comparisons,11,438 candidate target boundary intersections,8,715 distinct-within-event product candidate evaluations,1,830 budget comparisons,47,193 assertions. In 34 events complete-law cost strictly exceeded max of the separate costs; in 62 events it was strictly less than the sum, and in 13 both inequalities were strict. All independent native/hitting/arrangement values and budget equations agree. Full output retains laws/gauges, costs, center inputs, subset thresholds, events, conflict edges, deletion certificates and complete witness pairs. Synthetic geometry only, no observational data opened, no physical law or source transfer established. SHGD/GURF physical gate remains closed. BM and PM may use the result for declared separable convex receiver contracts, not as authority to remove obligations.

## Standalone JavaScript replay
Node.js; default compact result, --full includes all fixture outputs. Exact rational arithmetic, numerator/denominator serialized as strings.
```js
const full=process.argv.includes("--full");let seed=6472026,checks=0,systems=0,feasible=0,clipCalls=0;const records=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>24)%n}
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


let eventsCount=0,maskChecks=0,vertices=0,productPoints=0,thresholdChecks=0,strictLower=0,strictUpper=0,strictBoth=0;
const min=(a,b)=>cmp(a,b)<=0?a:b,abs=a=>a[0]<0n?q(-a[0],a[1]):a;
function fixture(name,base,regimes,centers,costs){
 let m=regimes.length,all=(1<<m)-1,ids=mask=>Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1),cost=mask=>ids(mask).reduce((s,i)=>s+costs[i],0),W=cost(all),prims=mask=>ids(mask).flatMap(i=>regimes[i]),U=Math.max(0,...prims(all).map(([a,b,c])=>Math.max(a,0)+Math.max(b,0)+c)),baseRows=[[-1,0,0],[0,-1,0],[1,0,-1],[0,1,-1]];
 if(base===triangle)baseRows.push([1,1,-1]);
 let fixed=baseRows.map(([a,b,c])=>[a,b,0,-c]).concat([[0,0,-1,0],[0,0,1,U]]);
 let ts=[zero],hs=[zero],js=[zero],small=[],pairs=[];
 for(let mask=1;mask<=all;mask++){let s=lp(fixed.concat(prims(mask).map(([a,b,c])=>[a,b,-1,-c]))).scale,z=ids(mask).map(i=>centers[i]),h=q(Math.max(...z)-Math.min(...z),8);ts.push(s);hs.push(h);js.push(max(s,h));if(pop(mask)<=3)small.push(mask);if(pop(mask)===2)pairs.push(mask)}
 for(let mask=1;mask<=all;mask++){let t=small.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,ts[k]),zero),h=pairs.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,hs[k]),zero);ok(cmp(t,ts[mask])===0&&cmp(h,hs[mask])===0,"small conflict threshold")}
 let ev=[...new Map([zero,...small.map(k=>ts[k]),...pairs.map(k=>hs[k])].map(v=>[v.join("/"),v])).values()].sort(cmp);
 let points=[],old=[W,W,W],first=Array.from({length:3},()=>Array(W+1).fill(null));
 for(let lambda of ev){
  let eT=small.filter(k=>cmp(ts[k],lambda)>0),eH=pairs.filter(k=>cmp(hs[k],lambda)>0),eJ=[...new Set(eT.concat(eH))],edges=[eT,eH,eJ],minHit=[W+1,W+1,W+1],minNative=[W+1,W+1,W+1],rep=[-1,-1,-1],repNative=[-1,-1,-1];
  for(let d=0;d<=all;d++){
   let s=all^d,t=clipped(base,prims(s),lambda).length>0,lo=zero,hi=one;
   for(let i of ids(s)){lo=max(lo,sub(q(centers[i],4),lambda));hi=min(hi,add(q(centers[i],4),lambda))}
   let h=cmp(lo,hi)<=0,valid=[t,h,t&&h];maskChecks++;
   for(let k=0;k<3;k++){let hit=edges[k].every(e=>e&d);ok(hit===valid[k],"conflict vs native");ok(valid[k]===(cmp([ts,hs,js][k][s],lambda)<=0),"native vs threshold");if(hit&&cost(d)<minHit[k]){minHit[k]=cost(d);rep[k]=d}if(valid[k]&&cost(d)<minNative[k]){minNative[k]=cost(d);repNative[k]=d}}
  }
  let lines=baseRows.map(([a,b,c])=>[BigInt(a),BigInt(b),q(-c)]).concat(prims(all).map(([a,b,c])=>[BigInt(a),BigInt(b),sub(lambda,q(c))]));
  const lin=(a,b,p)=>add(mul(q(a),p[0]),mul(q(b),p[1]));
  let tp=[];
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
   let [a,b,c]=lines[i],[d,e,f]=lines[j],D=a*e-b*d;if(!D)continue;
   let p=[div(sub(mul(c,q(e)),mul(f,q(b))),q(D)),div(sub(mul(f,q(a)),mul(c,q(d))),q(D))];vertices++;
   if(baseRows.some(([a,b,c])=>cmp(lin(a,b,p),q(-c))>0))continue;
   let k=0;for(let z=0;z<m;z++)if(regimes[z].every(([a,b,c])=>cmp(add(lin(a,b,p),q(c)),lambda)<=0))k|=1<<z;
   tp.push({p,k});
  }
  let ze=[zero,one];for(let c of centers){ze.push(max(zero,sub(q(c,4),lambda)),min(one,add(q(c,4),lambda)))}
  let zp=[...new Map(ze.map(v=>[v.join("/"),v])).values()].map(z=>({z,k:centers.reduce((k,c,i)=>cmp(abs(sub(z,q(c,4))),lambda)<=0?k|1<<i:k,0)}));
  let a=[...new Map(tp.map(v=>[key(v.p),v])).values()],best=[-1,-1,-1],witness=[null,null,null];
  for(let t of a){if(cost(t.k)>best[0]){best[0]=cost(t.k);witness[0]=t}for(let z of zp){productPoints++;if(cost(z.k)>best[1]){best[1]=cost(z.k);witness[1]=z}let k=t.k&z.k;if(cost(k)>best[2]){best[2]=cost(k);witness[2]={p:t.p,z:z.z,k}}}}
  for(let k=0;k<3;k++){ok(minHit[k]===minNative[k]&&minHit[k]===W-best[k],"three exact repair methods");ok(edges[k].every(e=>e&(all^witness[k].k)),"arrangement witness");ok(minHit[k]<=old[k],"monotone");old[k]=minHit[k];for(let b=minHit[k];b<=W;b++)if(first[k][b]===null)first[k][b]=lambda}
  let [t,h,j]=minHit,lo=Math.max(t,h),hi=t+h;ok(lo<=j&&j<=hi,"cost sandwich");ok(eJ.every(e=>e&(rep[0]|rep[1])),"union repair witness");if(j>lo)strictLower++;if(j<hi)strictUpper++;if(j>lo&&j<hi)strictBoth++;
  points.push({lambda,eT,eH,minHit,minNative,rep,repNative,best,witness,lo,hi});eventsCount++;
 }
 for(let k=0;k<3;k++)for(let b=0;b<=W;b++){let best=null;for(let d=0;d<=all;d++)if(cost(d)<=b){let s=[ts,hs,js][k][all^d];if(best===null||cmp(s,best)<0)best=s}ok(cmp(best,first[k][b])===0,"budget event vs native subset thresholds");thresholdChecks++}
 if(name==="disjoint conflicts"){let v=points.find(p=>cmp(p.lambda,q(1,4))===0);ok(v&&v.minHit.join(",")==="1,1,2","strict lower equality upper control")}
 if(name==="shared conflict"){ok(points[0].minHit.join(",")==="1,1,1","strict upper equality lower control")}
 records.push({name,base,regimes,centers,costs,W,m,U,atZero:points[0],thresholdsByBudget:first,...(full?{points,ts,hs,js}:{})});
}
fixture("disjoint conflicts",square,[[[4,0,0]],[[-4,0,4]],[[0,0,0]],[[0,0,0]]],[2,2,0,4],[1,1,1,1]);
fixture("shared conflict",square,[[[1,0,0]],[[-1,0,1]]],[0,4],[1,1]);
fixture("weights free impossible singleton",square,[[[0,0,2]],[[0,0,1]],[[0,0,0]]],[0,4,2],[0,4,2]);
fixture("simplex target triple and hidden pair",triangle,[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],[0,2,4],[2,7,5]);
fixture("all zero weights",square,[[[0,0,3]],[[0,0,2]]],[0,4],[0,0]);
for(let t=0;t<35;t++){let m=3+rnd(4);fixture("rational "+t,t%3===0?triangle:square,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(7)-3,rnd(7)-3,rnd(7)-3])),Array.from({length:m},()=>rnd(5)),Array.from({length:m},()=>rnd(8)))}
let summary={run:647,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,clipCalls,eventsCount,maskChecks,vertices,productPoints,strictLower,strictUpper,strictBoth,thresholdChecks};
console.log(JSON.stringify({summary,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
```

## Original compact result
```json
{"summary":{"run":647,"checks":47193,"fixtures":40,"regimes":170,"subsets":1008,"systems":157440,"feasible":16093,"clipCalls":6976,"eventsCount":227,"maskChecks":6976,"vertices":11438,"productPoints":8715,"strictLower":34,"strictUpper":62,"strictBoth":13,"thresholdChecks":1830},"records":[{"name":"disjoint conflicts","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[4,0,0]],[[-4,0,4]],[[0,0,0]],[[0,0,0]]],"centers":[2,2,0,4],"costs":[1,1,1,1],"W":4,"m":4,"U":4,"atZero":{"lambda":["0","1"],"eT":[3,7,11],"eH":[5,6,9,10,12],"minHit":[1,2,3],"minNative":[1,2,3],"rep":[1,12,7],"repNative":[1,12,7],"best":[3,2,1],"witness":[{"p":[["0","1"],["0","1"]],"k":13},{"z":["1","2"],"k":3},{"p":[["0","1"],["0","1"]],"z":["0","1"],"k":4}],"lo":2,"hi":3},"thresholdsByBudget":[[["2","1"],["0","1"],["0","1"],["0","1"],["0","1"]],[["1","2"],["1","4"],["0","1"],["0","1"],["0","1"]],[["2","1"],["1","2"],["1","4"],["0","1"],["0","1"]]]},{"name":"shared conflict","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[1,0,0]],[[-1,0,1]]],"centers":[0,4],"costs":[1,1],"W":2,"m":2,"U":1,"atZero":{"lambda":["0","1"],"eT":[3],"eH":[3],"minHit":[1,1,1],"minNative":[1,1,1],"rep":[1,1,1],"repNative":[1,1,1],"best":[1,1,1],"witness":[{"p":[["0","1"],["0","1"]],"k":1},{"z":["0","1"],"k":1},{"p":[["0","1"],["0","1"]],"z":["0","1"],"k":1}],"lo":1,"hi":2},"thresholdsByBudget":[[["1","2"],["0","1"],["0","1"]],[["1","2"],["0","1"],["0","1"]],[["1","2"],["0","1"],["0","1"]]]},{"name":"weights free impossible singleton","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[0,0,2]],[[0,0,1]],[[0,0,0]]],"centers":[0,4,2],"costs":[0,4,2],"W":6,"m":3,"U":2,"atZero":{"lambda":["0","1"],"eT":[1,2,3,5,6,7],"eH":[3,5,6],"minHit":[4,2,4],"minNative":[4,2,4],"rep":[3,5,3],"repNative":[3,5,3],"best":[2,4,2],"witness":[{"p":[["0","1"],["0","1"]],"k":4},{"z":["1","1"],"k":2},{"p":[["0","1"],["0","1"]],"z":["1","2"],"k":4}],"lo":4,"hi":6},"thresholdsByBudget":[[["1","1"],["1","1"],["1","1"],["1","1"],["0","1"],["0","1"],["0","1"]],[["1","4"],["1","4"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"]],[["1","1"],["1","1"],["1","1"],["1","1"],["0","1"],["0","1"],["0","1"]]]},{"name":"simplex target triple and hidden pair","base":[[0,0],[1,0],[0,1]],"regimes":[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],"centers":[0,2,4],"costs":[2,7,5],"W":14,"m":3,"U":1,"atZero":{"lambda":["0","1"],"eT":[7],"eH":[3,5,6],"minHit":[2,7,7],"minNative":[2,7,7],"rep":[1,5,5],"repNative":[1,5,5],"best":[12,7,7],"witness":[{"p":[["1","1"],["0","1"]],"k":6},{"z":["1","2"],"k":2},{"p":[["0","1"],["0","1"]],"z":["1","2"],"k":2}],"lo":7,"hi":9},"thresholdsByBudget":[[["1","3"],["1","3"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"]],[["1","2"],["1","2"],["1","4"],["1","4"],["1","4"],["1","4"],["1","4"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"]],[["1","2"],["1","2"],["1","4"],["1","4"],["1","4"],["1","4"],["1","4"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"],["0","1"]]]},{"name":"all zero weights","base":[[0,0],[1,0],[1,1],[0,1]],"regimes":[[[0,0,3]],[[0,0,2]]],"centers":[0,4],"costs":[0,0],"W":0,"m":2,"U":3,"atZero":{"lambda":["0","1"],"eT":[1,2,3],"eH":[3],"minHit":[0,0,0],"minNative":[0,0,0],"rep":[3,1,3],"repNative":[3,1,3],"best":[0,0,0],"witness":[{"p":[["0","1"],["0","1"]],"k":0},{"z":["0","1"],"k":1},{"p":[["0","1"],["0","1"]],"z":["0","1"],"k":0}],"lo":0,"hi":0},"thresholdsByBudget":[[["0","1"]],[["0","1"]],[["0","1"]]]}]}
```
