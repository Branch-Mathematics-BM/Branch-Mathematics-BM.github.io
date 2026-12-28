# Run 538 — Multi-direction spectral receiver for arbitrary local velocity
Date: 2026-12-28 13:30 UTC. Priority 01A, standard physical mathematics and adversarial verification. Frozen BM V1 unchanged. Extends Run 536 beyond circular emitters, with no new gravity law, observational inference, or claim of SHGD validation.

## Why investigate
A directional spectral reading does not directly measure a clock or the complete velocity. Derive the exact information requirements for an arbitrary emitter velocity from the standard local photon contraction. Test when individually plausible measurements are jointly impossible and when common calibration can be recovered rather than assumed.

## 1. Native standard physical equation
Use an orthonormal local tetrad at a fixed event, c=1 and Minkowski inner product [A,B]=A0 B0−A_spatial·B_spatial (signature +---). Future emitter velocity U=(u0,u) satisfies [U,U]=1,u0>0; physical three-velocity v=u/u0. A future null photon p_i=η_i V_i, V_i=(1,n_i), ||n_i||=1, η_i>0. Local reference observer e0 measures η_i, emitter measures [p_i,U]=η_i(u0−n_i·u)>0. The local reference/emitter frequency ratio is g_i=1/(u0−n_i·u); write z_i=1/g_i=[V_i,U]. Positive z_i is necessary. These are standard local Lorentz kinematics, not a model of spectral transfer to a distant observer. Need actual ray directions in the same tetrad and one common U justified for every reading; different positions/events and unknown emitting line identity cannot be merged as if they shared U.

Let A have rows (1,−n_i^T), z vector. Receiver linear gate z∈im A iff rank[A|z]=rank A. Rank r equals the dimension of the span of V_i, equivalently one plus affine dimension of n_i. Four affinely independent directions guarantee rank four; four merely distinct directions need not. Rank four determines one U, which still must satisfy unit norm and future orientation. A linear solution alone is not a physical solution.

## 2. Exact completion geometry for rank ≥2
Select r independent V_i as columns/basis W_i and matching measurements y. Their span L contains the future timelike W_i+W_j for any distinct directions, since [V_i,V_j]=1−n_i·n_j>0 and sum has squared norm 2[V_i,V_j]. In a rest frame of this timelike vector, its orthogonal complement is Euclidean negative definite under the Lorentz form. Thus K=L^⊥ is negative definite, L is nondegenerate: if a vector lies in L∩K it has zero norm and therefore is zero. Gram G_ij=[W_i,W_j] is invertible, with one positive and r−1 negative directions; no ordinary positive-definite Gram assumption.

Define P=Σ_i W_i (G^{-1}y)_i, q=[P,P]=y^T G^{-1}y. If all linear equations consistent, every solution U=P+k with k∈K, and [U,U]=q−||k||_K² where ||k||_K²=−[k,k]. The physical fibre is precisely the sphere ||k||_K²=q−1 subject to future sign. With at least one positive measurement, any unit timelike solution is automatically future: a past timelike U has negative contraction with every future null vector, as follows in its rest frame. Hence:
- r=4 (K={0}): feasible exactly when q=1, unique.
- 2≤r<4: feasible exactly when q≥1; q=1 has unique U=P; q>1 and dim K=1 gives two points; q>1 and dim K≥2 gives continuum.
Reject nonpositive measurements and inconsistent linear data. If linear consistency holds and one positive reading plus q≥1 is established, the other readings necessarily positive for a constructed physical solution; explicit positivity checking is safe.
For two distinct rays, G=[[0,c],[c,0]], c=1−n1·n2>0, q=2z1z2/c. For antipodal rays c=2, feasibility z1 z2≥1. Example z1=z2=1/2 fails; z1=z2=1 yields rest, unique despite rank two.

In three independent directions n=(+e_x,−e_x,+e_y), equal z=5/3 forces u0=5/3,u_x=u_y=0; normalization gives u_z=±4/3. The data alone cannot choose branch; z=1 gives uniquely U=e0. A fourth independent direction resolves the ambiguity or rejects both. Four directions +e_x,−e_x,+e_y,+e_z, all z=2 give U=(2,0,0,0) with norm 4, impossible. Every three-direction subset separately admits a velocity: since this U lies in each affine solution fibre, its Lorentz-orthogonal center has q≥4, with a one-dimensional negative kernel. All triple feasibility therefore does not certify four readings. Any infeasible finite exact system has a witness of at most five readings: one nonpositive, or independent basis (≤4) plus one inconsistent row, or basis itself with failed norm gate. This is an upper bound, not proof that five is necessary.

## 3. Rank-one light-cone completion
With identical directions n and common z>0, decompose u=u_parallel n+w with w⊥n arbitrary. Put h=(1+||w||²)/z. Then u0=(h+z)/2, u_parallel=(h−z)/2. Substituting gives u0−u_parallel=z and (u0−u_parallel)(u0+u_parallel)−||w||²=1, hence all future physical solutions and no others. Infinite unbounded fibre; min u0=(z+1/z)/2, not generally a uniquely recoverable speed. Duplicate conflicting readings fail the linear gate. No named direction or measurement (rank zero) would leave the full future unit hyperboloid.

## 4. Sharp linear-output receiver on the sphere
For any declared Lorentz-linear output [a,U], decompose a=a_L+a_K using a_L=Σ W_i(G^{-1}([W_j,a])_j)_i, a_K∈K. Mean m=[a,P]. Squared amplitude A²=(q−1)(−[a_K,a_K]); by Cauchy–Schwarz for the positive norm on K, sharp extrema m±√A². If A=0, unique output. If dim K=1 and radius positive, the image is the two endpoints only (unless amplitude zero). If dim K≥2 and positive radius, every intermediate value is attained by a point of the sphere. This is exact for a linear output, not for a nonlinear velocity ratio or for jointly independent coordinate bounds. Output u0 uses a=e0, hence sharp Lorentz-factor bounds; then speed magnitude ||v||=sqrt(1−1/u0²) is increasing in u0≥1 and inherits the corresponding attainable endpoints/two points/interval. Distinct vectors can have equal speed or γ. If uncertainty ranges are independent only in appearance, all outputs must share one k.

## 5. Unknown common positive spectral scale
Let the measured reciprocal readings be \tilde z=s z with unknown shared s>0. Linear consistency and positivity unaffected. Project measured readings to \tilde P=s P and \tilde q=s² q. If r=4, physical completion exists iff \tilde q>0 and future orientation; then s=√\tilde q, U=\tilde P/s uniquely, v=\tilde u/\tilde u0 is scale-invariant. If 2≤r<4, compatible scales are precisely 0<s≤√\tilde q when \tilde q>0, with radius²=\tilde q/s²−1. Positive measurements fix orientation once normalized. The upper endpoint is tangent; any lower positive scale yields two or continuum depending on kernel dimension. If independent allowed calibration interval [s_min,s_max] is provided, intersect it with this exact set (or singleton for r=4); no independent scales can be substituted. Rank1 all positive common scales are admissible by the light-cone formula. Per-ray arbitrary positive scales erase the restriction: for any chosen U, s_i=\tilde z_i/[V_i,U] satisfies the readings. Hence a joint common calibration assumption is indispensable.

## 6. Source comparison and physical limits
Standard photon energy contraction and longitudinal Doppler example: MIT 8.033 (Fall 2024), lecture notes pp.114–115, equations 14.17–14.21, https://ocw.mit.edu/courses/8-033-introduction-to-relativity-and-spacetime-physics-fall-2024/mit8_033_f24_lec_full.pdf . Standard curved spacetime tetrad emission/observation contraction: arXiv:1908.04223, equations 43–47, https://arxiv.org/abs/1908.04223 . Our local metric uses opposite signature but identical positive energy. BM's synthesis is the explicit receiver contract, completion fibre, source/calibration gates and sufficient readings; Passport verifies consistency and GURF separates possible responses. No SHGD physics assumption appears. A real distant spectrum needs transfer through geometry, ray identity, emitting region, instrumental calibration and a correct line model. No inference about black-hole locking, horizon motion, gravity, observational fit or holdout.

## Replay and results
BigInt rational arithmetic throughout rank, Gram norm, all exact comparisons. Gram projection independently verified with ordinary rational RREF affine particular solution projected away from the nullspace using the negative metric. True four-velocities are generated by rational hyperboloid parameter t in unit ball: U=((1+||t||²)/(1−||t||²), 2t/(1−||t||²)), directly verified by norm and measurement reconstruction. Rational direction stereographic controls and explicit impossible, duplicate, rank-one and two-branch cases. Support endpoints are additionally checked numerically; exact sharpness follows the Cauchy–Schwarz proof, not these floating checks. Node.js, no external input. Compact: node replay.js; full: node replay.js --full. Full 2761 data rows, 1,003,724 ASCII bytes including final summary. Rank counts 346/464/636/1315; 1802 feasible, 959 rejected (697 linear inconsistency,107 nonpositive after consistency,155 norm rejection); 734 unique,383 two-point,685 continuum. 6338 Gram residual checks,1643 independent projections,383 two-ray formulas,1287 true completions,4929 exact common scale checks,7440 sharp-output gates,942 exact light-cone examples,6678 numerical support endpoint controls, max absolute error 2.7284841053187847e-12. These finite tests are verification, not proof or physical evidence.

## Replay program
```js
// Run 538: exact rational local Doppler receiver and completion geometry
const full=process.argv.includes("--full"), stats={contracts:0,rank:[0,0,0,0,0],valid:0,rejected:0,linearInconsistent:0,nonpositive:0,unitRejected:0,unique:0,two:0,continuum:0,gramChecks:0,independentProjection:0,rankTwoFormula:0,truthChecks:0,calibrationChecks:0,supportChecks:0,rankOneChecks:0,extraRowChecks:0,numericChecks:0,maxNumericError:0};
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],sign=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sign(sub(a,b)),sq=a=>mul(a,a),num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
const sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),M=(a,b)=>sub(mul(a[0],b[0]),dot(a.slice(1),b.slice(1))),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>plus(a,scale(b,Q(-1))),same=(a,b)=>a.every((v,i)=>eq(v,b[i])),vec=a=>a.map(v=>Q(v)),unit=i=>Array.from({length:4},(_,j)=>i===j?O:Z);
function rref(A,b,n=4){let R=A.map((a,i)=>[...a,b[i]]),p=[],r=0;for(let j=0;j<n;j++){let k=R.findIndex((a,i)=>i>=r&&sign(a[j]));if(k<0)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=0;i<R.length;i++)if(i!==r&&sign(R[i][j])){let c=R[i][j];R[i]=R[i].map((x,k)=>sub(x,mul(c,R[r][k])))}p.push(j);r++}let bad=R.slice(r).some(a=>sign(a[n]));let x=Array(n).fill(Z);p.forEach((j,i)=>x[j]=R[i][n]);let K=Array.from({length:n},(_,j)=>j).filter(j=>!p.includes(j)).map(j=>{let v=Array(n).fill(Z);v[j]=O;p.forEach((k,i)=>v[k]=neg(R[i][j]));return v});return {r,bad,x,K,p}}
function lincomb(V,c){return V.reduce((a,v,i)=>plus(a,scale(v,c[i])),vec([0,0,0,0]))}
function gramProject(V,x){let G=V.map(v=>V.map(w=>M(v,w))),c=rref(G,V.map(v=>M(v,x)),V.length);assert(c.r===V.length&&!c.bad,"projection rank");return lincomb(V,c.x)}
function emitted(D,U){return D.map(n=>M([O,...n],U))}
function fmt(x){return JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v))}
function run(D,z,tag,truth=null){
 let V=D.map(n=>[O,...n]),A=V.map(v=>[v[0],...v.slice(1).map(neg)]);D.forEach(n=>assert(eq(dot(n,n),O),"not unit direction"));let R=rref(A,z),rank=R.r;stats.contracts++;stats.rank[rank]++;let row={tag,D:D.map(v=>v.map(str)),z:z.map(str),rank,truth:truth?.map(str)??null};let result=null;
 if(R.bad){stats.linearInconsistent++;result="linear-inconsistent"}
 else if(z.some(v=>sign(v)<=0)){stats.nonpositive++;result="nonpositive"}
 else if(rank===1){result="continuum";let n=D[0],xi=z[0];for(let t of [vec([0,0,0]),vec([1,2,-1]),[Q(1,3),Q(-2,5),Q(7,4)]]){let p=minus(t,scale(n,dot(n,t))),h=div(add(O,dot(p,p)),xi),u0=div(add(h,xi),Q(2)),par=div(sub(h,xi),Q(2)),U=[u0,...plus(p,scale(n,par))];assert(eq(M(U,U),O)&&sign(u0)>0&&same(emitted(D,U),z),"rank1 param");stats.rankOneChecks++}if(truth)stats.truthChecks++}
 else{
 let I=[],B=[];for(let i=0;i<V.length;i++){let next=[...B,A[i]];if(rref(next,next.map(()=>Z)).r>B.length){B=next;I.push(i)}}let W=I.map(i=>V[i]),y=I.map(i=>z[i]),G=W.map(v=>W.map(w=>M(v,w))),g=rref(G,y,rank);assert(g.r===rank&&!g.bad,"gram inverse");let P=lincomb(W,g.x),q=M(P,P);assert(same(emitted(D,P),z),"gram residual");stats.gramChecks+=D.length;
 // Independent route: project ordinary affine particular solution away from its RREF nullspace using negative metric.
 let K=R.K,P2=R.x;if(K.length){let H=K.map(v=>K.map(w=>neg(M(v,w)))),h=rref(H,K.map(v=>neg(M(v,R.x))),K.length);assert(h.r===K.length&&!h.bad,"kernel positive definite");P2=minus(R.x,lincomb(K,h.x));for(let v of K){assert(sign(M(v,v))<0&&eq(M(v,P),Z),"orthogonal kernel")}}
 assert(same(P,P2)&&eq(q,dot(y,g.x)),"independent projection");stats.independentProjection++;
 if(rank===2){assert(eq(q,div(mul(Q(2),mul(y[0],y[1])),M(W[0],W[1]))),"two ray formula");stats.rankTwoFormula++}
 let d=sub(q,O),dim=4-rank;result=sign(d)<0||(!dim&&sign(d)!==0)?"unit-rejected":!sign(d)||!dim?"unique":dim===1?"two":"continuum";
 row.center=P.map(str);row.q=str(q);row.dim=dim;row.radius2=str(d);row.basis=I;row.kernel=K.map(v=>v.map(str));
 if(result!=="unit-rejected"){
  assert(sign(P[0])>0,"future center");if(truth){let U=truth,delta=minus(U,P);assert(eq(M(U,U),O)&&same(emitted(D,U),z)&&eq(M(delta,delta),neg(d))&&eq(M(P,delta),Z),"true completion");stats.truthChecks++;if(result==="unique")assert(same(U,P),"unique truth");if(result==="two"){let mirror=minus(scale(P,Q(2)),U);assert(eq(M(mirror,mirror),O)&&sign(mirror[0])>0&&same(emitted(D,mirror),z),"mirror");row.mirror=mirror.map(str)}}
  // Sharp affine outputs: for a=<a,U>, project a into K, amplitude^2=(q−1)(−<a_K,a_K>).
  row.support=[];for(let a of [unit(0),unit(1),unit(2),unit(3),vec([2,1,-1,1])]){let ak=minus(a,gramProject(W,a)),amp=mul(d,neg(M(ak,ak))),mean=M(a,P);assert(sign(amp)>=0,"support nonnegative");if(truth){let delta=sub(M(a,truth),mean);assert(cmp(sq(delta),amp)<=0,"support bound");if(dim===1&&sign(d)>0)assert(eq(sq(delta),amp),"two point endpoint")}
   if(sign(amp)>0){let f=Math.sqrt(num(div(d,neg(M(ak,ak))))),p=P.map(num),v=ak.map(num),aa=a.map(num);for(let e of [-1,1]){let U=p.map((x,i)=>x+e*f*v[i]),mn=(x,y)=>x[0]*y[0]-x.slice(1).reduce((s,t,i)=>s+t*y[i+1],0),err=Math.max(Math.abs(mn(U,U)-1),Math.abs(Math.abs(mn(aa,U)-num(mean))-Math.sqrt(num(amp))),...V.map((w,i)=>Math.abs(mn(w.map(num),U)-num(z[i]))));assert(err<1e-7&&U[0]>0,"support numeric endpoint");stats.maxNumericError=Math.max(stats.maxNumericError,err);stats.numericChecks++}}
   stats.supportChecks++;row.support.push([a.map(str),str(mean),str(amp)])
  }
 }
 // Shared positive scale z_obs=k*z_true: q_obs=k^2 q; rank four pins k, deficient permits any 0<k<=sqrt(q).
 for(let k of [Q(1,2),Q(3,2),Q(4)]){let yy=y.map(x=>mul(x,k)),gg=rref(G,yy,rank),PP=lincomb(W,gg.x),qq=M(PP,PP);assert(same(PP,scale(P,k))&&eq(qq,mul(sq(k),q)),"common scale");if(rank===4&&truth&&result==="unique"){assert(eq(qq,sq(k))&&same(PP.map(v=>div(v,PP[0])),truth.map(v=>div(v,truth[0]))),"scale normalized velocity")}stats.calibrationChecks++}
 }
 if(result==="unit-rejected")stats.unitRejected++;if(["unique","two","continuum"].includes(result)){stats.valid++;stats[result]++}else stats.rejected++;
 row.result=result;if(full)console.log(JSON.stringify(row));return row;
}
const dirs=[vec([1,0,0]),vec([-1,0,0]),vec([0,1,0]),vec([0,-1,0]),vec([0,0,1]),vec([0,0,-1]),[Q(3,5),Q(4,5),Z],[Q(3,5),Z,Q(4,5)],[Z,Q(3,5),Q(4,5)],[Q(-2,3),Q(2,3),Q(1,3)]];
function truth(t){let x=dot(t,t);assert(cmp(x,O)<0,"truth ball");return [div(add(O,x),sub(O,x)),...scale(t,div(Q(2),sub(O,x)))]}
let U0=vec([1,0,0,0]),U1=truth([Q(1,3),Q(1,4),Q(1,5)]),U2=[Q(5,3),Z,Z,Q(4,3)];
assert(run(dirs.slice(0,3),emitted(dirs.slice(0,3),U2),"explicit-two",U2).result==="two","explicit");
assert(run(dirs.slice(0,3),emitted(dirs.slice(0,3),U0),"explicit-tangent",U0).result==="unique","tangent");
assert(run(dirs.slice(0,2),[Q(1,2),Q(1,2)],"explicit-impossible").result==="unit-rejected","impossible");
const four=[dirs[0],dirs[1],dirs[2],dirs[4]];assert(run(four,vec([2,2,2,2]),"rank-four-not-unit").result==="unit-rejected","not unit");for(let i=0;i<4;i++){let r=run(four.filter((_,j)=>i!==j),vec([2,2,2]),"all-triples-pass");assert(r.result==="two","triple feasibility")}

assert(run([dirs[0],dirs[0]],vec([1,2]),"duplicate-conflict").result==="linear-inconsistent","duplicate");
for(let mask=1;mask<1<<6;mask++){let D=dirs.slice(0,6).filter((_,i)=>mask&(1<<i));for(let U of [U0,U1,U2,truth([Q(-1,3),Z,Q(1,3)])])run(D,emitted(D,U),"axis-exhaustive",U)}
let seed=538;const rng=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let i=0;i<2200;i++){let k=1+rng(7),D=Array.from({length:k},()=>dirs[rng(dirs.length)]),U=truth(Array.from({length:3},()=>Q(rng(7)-3,7)));let z=emitted(D,U);if(i%3===0){let j=rng(k);z[j]=add(z[j],Q(1,5));stats.extraRowChecks++;run(D,z,"one-reading-altered")}else if(i%3===1)run(D,z,"exact-generated",U);else run(D,Array.from({length:k},()=>Q(rng(17)-2,4)),"arbitrary-readings")}
for(let i=0;i<300;i++){let a=Q(rng(9)-4,5),b=Q(rng(9)-4,5),d=add(O,add(sq(a),sq(b))),n=[div(mul(Q(2),a),d),div(mul(Q(2),b),d),div(sub(O,add(sq(a),sq(b))),d)],D=[n,dirs[0],dirs[2],dirs[4]],U=truth(Array.from({length:3},()=>Q(rng(5)-2,6)));run(D,emitted(D,U),"rational-stereographic",U)}
console.log(JSON.stringify({run:538,stats}));

```

## Compact result
```json
{"run":538,"stats":{"contracts":2761,"rank":[0,346,464,636,1315],"valid":1802,"rejected":959,"linearInconsistent":697,"nonpositive":107,"unitRejected":155,"unique":734,"two":383,"continuum":685,"gramChecks":6338,"independentProjection":1643,"rankTwoFormula":383,"truthChecks":1287,"calibrationChecks":4929,"supportChecks":7440,"rankOneChecks":942,"extraRowChecks":734,"numericChecks":6678,"maxNumericError":2.7284841053187847e-12}}
```
