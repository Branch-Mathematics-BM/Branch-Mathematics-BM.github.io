# Run 567 | Exact and cap multiple-resource canonical receipts
December 29, 2026, 04:00 UTC. Mathematical construction and exact synthetic replay.

## Why and scope
Run565 proved a single-resource rate signature. Systems may have several resources, such as memory and time. Is one response-rate ranking enough? Which data must a Root preserve if future independent receiver budgets are not yet known? Derive the whole family before selecting a representation. Scope: independent continuous affine Branch controls t_i∈[0,1], finite known v_i∈R^d and a_i∈R^k_+ with a_i not zero, constant p∈R^d, k≥1,d≥1. Resource consumption is additive; different units must be given consistent fixed scales before any normalization. No claim for correlated controls, integer decisions, negative resource generation, uncertain costs or general nonlinear problems. BM frozen V1 §§2–6,9,22 structural receiver and native law; Passport task and admission; GURF response equivalence. No physical input or claimed novelty of ordinary LP.

## 1. Augmented Tree and resource fibres
Write Z_i=(v_i,a_i). The joint output and resource attainable set is
Y=(p,0)+Σ_i[0,Z_i].
Let A be the k×n resource matrix. At exact budget b, M_b={p+Σv_i t_i: At=b,0≤t≤1}. It is empty outside the resource zonotope Σ[0,a_i]; otherwise compact convex. Cap N_b uses At≤b componentwise and 0≤t≤1, and is nonempty for every b≥0 since t=0. Equality of all M_b (including infeasibility) means equality of Y, not merely equality of projected outputs.

For a linear output query λ, lifted support for unrestricted sign ρ on resources is h_Y(λ,ρ)=λ·p+Σ(λ·v_i+ρ·a_i)_+. This is derived by independently maximizing each segment parameter. For shared resource graft, add augmented sets before imposing constraint, treating p offsets additively. Conditioning separately on arbitrary allocations can be too restrictive: exact shared slice is the union over b1+b2=b of M^1_b1+M^2_b2 on feasible resource splits; cap slice uses b1,b2≥0 and b1+b2≤b. Taking the supremum of signed supports over allocations recovers the shared optimum.

## 2. Exact family canonical receipt
Declare c_i=1ᵀa_i>0 in chosen normalized resource units, r_i=(v_i/c_i,a_i/c_i). Let L_r=Σ_{i:r_i=r} c_i. Every ray has a unique orientation because a_i≥0 and not zero. Along a given ray [0,c1 r]+[0,c2 r]=[0,(c1+c2)r]. Thus p and finite nonzero ray capacities L_r reconstruct Y exactly. Necessity: p=M_0 singleton since At=0 and positive total costs force all t=0. Run564 finite-zonotope theorem proves center and total length on each unoriented line are unique; because orientation fixed, that yields each ray and L. Alternatively use isolated kink of h_Y on a hyperplane for any fixed ray r, avoiding other ray hyperplanes: second directional difference crossing just that hyperplane recovers its length. L=0 absent. Therefore no further ray removal is possible for all exact budgets, including zero-output ray v=0 (it can spend resource without changing output). Minimal count of nonzero segment generators in declared class is occupied ray count. For integer vectors use primitive oriented u=Z/gcd(abs coordinates), integer k_u=Σ gcd, h_Y=λ·p+Σ k_u(w·u)_+. A fixed dictionary with independent feasible mass counters 0..B_j and fixed p requires ceil(log2 Π(B_j+1)) fixed-length bits, because these are pairwise distinct exact families; correlated feasibility needs actual state count. This is not a forced bit count for arbitrary unknown continuous coefficients.

## 3. Cap-family canonical receipt, necessity even with multiple resources
Define C=Y+({0}×R_+^k). It is closed (compact Y and closed cone: any convergent sequence has subsequence of Y components converging, then cone components converge), convex, nonempty. At resource coordinate b its section is N_b. C lies over nonnegative b, so equality of all cap sections is equivalent to equality of C. For dual direction w=(λ,−μ), μ≥0,
h_C(λ,−μ)=λ·p+Σ(λ·v_i−μ·a_i)_+.
For any positive coordinate of the resource dual, h_C=+∞ by cone recession. A nonempty closed convex set is determined by its support halfspaces (separate any exterior point); the domain of finite support is exactly μ≥0. Each zero-output segment makes identically zero contribution to finite support, so deleting it preserves C. Also p=N_0 singleton.

Prove remaining rays are necessary, not just sufficient. Suppose two finite ray dictionaries yield the same cap family. Take a ray with v≠0 in their union. Its orthogonality hyperplane intersects the open region μ>0: choose μ=(1,…,1), λ=(μ·a)v/||v||². In the hyperplane this is a nonempty relatively open set. Every other distinct ray yields a different hyperplane since all cost vectors fix orientation; intersection cuts a proper subspace of the first. A finite union of proper subspaces cannot cover an open subset (e.g. product of nonzero linear forms cannot vanish identically on an open set). Choose w0 in the first, inside μ>0, outside all the others. With u the unit vector in the chosen ray and sufficiently small δ>0, w0±δu stay in the open region and every other generator maintains the same sign. The central difference
h_C(w0+δu)+h_C(w0−δu)−2h_C(w0)=δ Σ_{i:Z_i∥u}||Z_i||.
Linear p cancels and all other terms are affine there. On the chosen ray the one-sided positive part produces this jump. Equality of support gives equal aggregate length, hence same L_r for given normalization. If absent on either side, mass zero, contradiction to a positive mass. Repeat all nonzero-output rays. Converse follows immediately by support equality including infinite directions. Thus **all cap budgets are equivalent iff p and the nonzero-output ray dictionary coincide**. Zero-output resource segments are invisible for every cap budget, not necessarily exact budget. Minimal positive-output generator count equals occupied nonzero-output rays; no zero-output segments needed for caps. This is a stronger multi-resource cap characterization than equality of unrestricted response projection or total resource amounts. Cannot use a cap-only receipt to answer future exact constraints in general.

For finite integer ray dictionaries the kink witness is exact, with no numerical differentiation. For a primitive integer target u, pick pivot u_j≠0, integer basis w_i=u_j e_i−u_i e_j for i≠j. These span u⊥. For q(t)=Σ t^l w_l, each other distinct direction gives a nonzero polynomial of degree at most d+k−2; pick integer t avoiding finitely many roots. Let base w0=( (Σa) v, −||v||² 1_k ) for u=(v,a), nonzero v. Then w0·u=0, resource dual strictly negative. Take integer M>max(|q resource coordinates|,|q·u_other|) so w=Mw0+q avoids other hyperplanes and retains negative resources. If w0·u_other=0, the q term is nonzero; otherwise M dominates. For exact support use q directly, no sign restriction. Scale w by L=1+max(|u·u_other|,|u_resource coordinates|); dot products are integral, so signs stay fixed for w±u and the cap directions stay admissible. Then jump h(Lw+u)+h(Lw−u)−2h(Lw)=k_u||u||², with zero for omitted ray. This supplies a constructive distinction for known finite union dictionaries, not a blind recovery algorithm for unknown continuous directions. Each change in positive ray mass has a witness in the finite dual cone. Same fixed-dictionary bit count for cap-only receipts after deleting zero-output counters.

## 4. Budget-specific optimization and proof of finite oracle
The classical LP support dual for exact b in the feasible set is
h_M(λ)=λ·p+min_{μ∈R^k}[ μ·b+Σ_i(λ·v_i−μ·a_i)_+ ].
For cap b≥0, same expression with μ≥0. Weak bound directly: λ·Σv_i t_i≤μ·b+Σ max(0,λ·v_i−μ·a_i) by adding resource equation (or nonnegative μ times inequality) and t∈[0,1]. Equality/attainment for feasible bounded LP follows from standard LP strong duality after introducing multipliers for box upper bounds and minimizing those independently. Complementary slackness certificate: positive residual chooses t=1, negative residual t=0, zero arbitrary; μ_j(b_j−(At)_j)=0 for cap. Exact infeasibility is not a support value; use resource feasibility first. Comparator Boyd–Vandenberghe, Convex Optimization §§4.3,5.2 https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf ; zonotope measure uniqueness Braides–Chambolle §§2.1–2.2 https://cvgmt.sns.it/media/doc/paper/6044/Bra-Cha-2023.pdf . Ordinary LP works without storing all whole-family signatures, and may be preferable for a single fixed budget.

At any vertex of {0≤t≤1,At=b} or cap version, let F be fractional indices and R active resource rows (all exact rows). If |F|>rank A_{R,F}, exists nonzero vector supported on F in kernel of active rows. Small positive and negative movement keeps box and slack inactive rows valid. Then t is midpoint of distinct feasible points, contradiction. Conversely, if fractional columns independent on active rows: any midpoint feasible representation fixes all endpoint coordinates, and active inequalities must bind on both points; for remaining columns full rank forces equality. Thus vertex criterion |F|=rank A_{R,F}, at most k. For k=2 enumerate endpoints except at most two fractional coordinates; 0 free check feasibility, 1 free use a nonzero active cost coordinate, 2 free solve a 2×2 nonsingular active subsystem, then verify the entire box and resource contract. Exact rational support via compare of fractions. Duplicated vertices do not affect extremum. For independent 2 row resource rank and μ∈R², the dual piecewise-linear cells defined by residual lines have no lineality (normals span), hence if a minimum attained, one cell has an optimal vertex; minimizing linear functional over a pointed polyhedral cell with finite attained minimum gives vertex. Cap adds coordinate axes and is pointed regardless. Enumerate all nonsingular line pairs, reject μ<0 for cap, evaluate objective with exact integer numerator/denominator. This is independent dual oracle for fixtures, not general exponential-search speed claim.

## 5. Counterexamples
Single scalar sorting breaks with two resources. Equal output v1=v2=1, costs a1=(1,2),a2=(2,1). Cap b=(1,2) gives unique optimum t=(1,0) (first inequality t1+2t2≤1 ⇒ total≤1, equality only t2=0); b=(2,1) unique optimum t=(0,1). A fixed priority ordering with greedy allocation fails in one. This does not rule out solving LP for each budget.

Equal unrestricted output box and resource totals do not imply equal cap families. Branch outputs e1,e2, costs e1,e2; swap the costs. At cap (1,0), first gives output along e1, swapped along e2; signed query λ=e1 gives 1 versus 0. Adding zero-output cost (1,1) to unswapped pair leaves all cap queries identical, but exact b=(2,2) now feasible (previously not). The original t history, discrete endpoint set, probability or provenance is not preserved by continuous segment aggregation. Negative cost or zero-total nonzero response requires different receipt (could invalidate p=N0 and orientation). Restricted budgets may identify fewer distinctions. No physics, external data, or measured timing.

## 6. Verification
JavaScript deterministic 64 contracts with two independent resource axes, mixed cost, split ray and zero-output ray; 12 budget vectors per contract (including duplicates and infeasible exact), seven signed output directions, both exact and cap. Original and full canonical receipts independently enumerate box/resource vertices; cap-only canonical drops zero-output rays. Exact integer numerator and denominator arithmetic (small integers comfortably inside safe-integer range); repeated vertex candidates count is not number of distinct vertices. Each feasible query compared with dual line-intersection oracle; infeasible exact remain typed undefined, not scored with finite dual. 448 isolated integer cusp witnesses, each with positive-mass change control. 10,752 queries, 589 exact feasible and 179 exact infeasible budget rows, 5,376 cap queries, 67,428 accepted vertex evaluations among all enumerations, 86,556 dual candidates including infeasible exact line evaluations (not counted as matches), 9,499 matching feasible primal-dual queries, 10,752 exact/cap compression comparisons, 5,376 cap zero-removal, 448 positive mass change witnesses. 31,647 assertions. No random claim, no timing test. Proof supplies general result beyond fixtures.

```js
"use strict";
const full=process.argv.includes("--full"), rows=[], T={contracts:0,queries:0,exactFeasible:0,exactInfeasible:0,capQueries:0,primalVertices:0,dualCandidates:0,dualMatches:0,compressionMatches:0,capNullMatches:0,cuspWitnesses:0,rayChanges:0,assertions:0};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), times=(a,n)=>a.map(x=>x*n), add=(a,b)=>a.map((v,i)=>v+b[i]), gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fr(n,d=1){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const compare=(a,b)=>a[0]*b[1]-b[0]*a[1], txt=r=>r?r.join("/") : null;
function ck(x,msg){T.assertions++;if(!x)throw Error(msg)}
function canonical(Z,cap){let m=new Map;for(let z of Z){if(cap&&z[0]===0&&z[1]===0)continue;let w=z.reduce(gcd,0),u=z.map(x=>x/w),key=u.join(",");m.set(key,{u,k:(m.get(key)?.k||0)+w})}return [...m.values()].sort((a,b)=>a.u.join(",")<b.u.join(",")?-1:a.u.join(",")>b.u.join(",")?1:0)}
const expand=C=>C.map(({u,k})=>times(u,k));
function solve2(a,b,c,d,x,y){let D=a*d-b*c;if(!D)return null;let u=x*d-b*y,v=a*y-x*c;if(D<0){D=-D;u=-u;v=-v}return [u,v,D]}
function vertices(Z,b,cap){
  let n=Z.length,out=[];
  for(let mask=0;mask<1<<n;mask++){
    let free=[];for(let i=0;i<n;i++)if(mask>>i&1)free.push(i);
    if(free.length>2)continue;
    for(let bits=0;bits<1<<n;bits++){
      if(bits&mask)continue;let t=Array.from({length:n},(_,i)=>bits>>i&1),u=[0,0];for(let i=0;i<n;i++){u[0]+=t[i]*Z[i][2];u[1]+=t[i]*Z[i][3]}
      const r=b.map((x,j)=>x-u[j]),f=free.length;
      function admit(N,D){if(N.some(x=>x<0||x>D))return;let v=t.map(x=>x*D);for(let j=0;j<f;j++)v[free[j]]=N[j];let a=[0,0],y=[0,0];for(let i=0;i<n;i++){a[0]+=Z[i][2]*v[i];a[1]+=Z[i][3]*v[i];y[0]+=Z[i][0]*v[i];y[1]+=Z[i][1]*v[i]}
        if(a.some((x,j)=>cap?x>b[j]*D:x!==b[j]*D))return;out.push({y,D});T.primalVertices++;
      }
      if(f===0)admit([],1);
      else if(f===1){for(let j=0;j<2;j++){let D=Z[free[0]][2+j];if(D)admit([r[j]],D)}}
      else{let x=Z[free[0]],y=Z[free[1]],s=solve2(x[2],y[2],x[3],y[3],r[0],r[1]);if(s)admit(s.slice(0,2),s[2])}
    }
  }
  return out;
}
function support(V,l,p){let best=null;for(let {y,D} of V){let f=fr(dot(l,y)+D*dot(l,p),D);if(!best||compare(f,best)>0)best=f}return best}
function dual(Z,b,l,cap,p){
  let lines=Z.map(z=>[z[2],z[3],dot(z.slice(0,2),l)]);if(cap)lines.push([1,0,0],[0,1,0]);
  let min=null,where=null;
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let a=lines[i],c=lines[j],s=solve2(a[0],a[1],c[0],c[1],a[2],c[2]);if(!s)continue;let [u,v,D]=s;if(cap&&(u<0||v<0))continue;
  let N=dot(l,p)*D+b[0]*u+b[1]*v;for(let z of Z)N+=Math.max(0,dot(l,z.slice(0,2))*D-u*z[2]-v*z[3]);let f=fr(N,D);T.dualCandidates++;if(!min||compare(f,min)<0){min=f;where=s}}
  return {min,where}
}
const h=(Z,w,p)=>dot(p,w.slice(0,2))+Z.reduce((s,z)=>s+Math.max(0,dot(w,z)),0);
function witness(Z,u,cap){
 let U=canonical(Z,false).map(x=>x.u).filter(z=>z.join(",")!==u.join(","));
 let pivot=u.findIndex(x=>x!==0),idx=[0,1,2,3].filter(i=>i!==pivot),basis=idx.map(i=>Array.from({length:4},(_,j)=>j===i?u[pivot]:j===pivot?-u[i]:0));
 let q=null;for(let n=0;n<=2*U.length+2;n++){let q0=basis.reduce((s,z,i)=>add(s,times(z,n**i)),[0,0,0,0]);if(U.every(z=>dot(q0,z)!==0)){q=q0;break}}
 ck(q!==null&&dot(q,u)===0,"orthogonal distinct");
 let w=q;
 if(cap){let vv=u[0]**2+u[1]**2,a=u[2]+u[3];let w0=[a*u[0],a*u[1],-vv,-vv];ck(vv>0&&dot(w0,u)===0,"interior direction");
 let M=1+Math.max(...U.map(z=>Math.abs(dot(q,z))),...q.map(Math.abs));w=add(times(w0,M),q);
 ck(w[2]<0&&w[3]<0,"strict resource interior")}
 ck(dot(w,u)===0&&U.every(z=>dot(w,z)!==0),"isolated cusp");
 let L=1+Math.max(...U.map(z=>Math.abs(dot(u,z))),...u.map(Math.abs));w=times(w,L);
 let plus=add(w,u),minus=add(w,times(u,-1));
 ck(!cap||[plus,minus].every(v=>v[2]<0&&v[3]<0),"interior both sides");
 ck(U.every(z=>Math.sign(dot(plus,z))===Math.sign(dot(minus,z))),"other signs fixed");
 return {w,plus,minus}
}
let seed=567;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}, dirs=[[1,0],[0,1],[-1,0],[0,-1],[1,-1],[1,1],[-2,3]];
for(let i=0;i<64;i++){
  // Two nonzero independent cost axes, a general branch, one proportional split and one pure resource branch.
  let z1=[random(7)-3,random(7)-3,1+random(3),0],z2=[random(7)-3,random(7)-3,0,1+random(3)];
  if(z1[0]===0&&z1[1]===0)z1[0]=1;if(z2[0]===0&&z2[1]===0)z2[1]=1;
  let z3=[random(7)-3,random(7)-3,1+random(3),1+random(3)],z4=times(z1,1+random(3)),z5=[0,0,random(3),1+random(3)];
  let Z=[z1,z2,z3,z4,z5],p=[random(7)-3,random(7)-3],C=canonical(Z,false),CC=canonical(Z,true),M=expand(C),MC=expand(CC),sum=Z.reduce(add,[0,0,0,0]);T.contracts++;
  let budgets=[[0,0],[1,0],[0,1],[1,1],[sum[2],sum[3]],[sum[2]+1,sum[3]],[Math.floor(sum[2]/2),Math.floor(sum[3]/2)]];
  for(let j=0;j<5;j++)budgets.push([random(sum[2]+2),random(sum[3]+2)]);
  const tests=[];
  for(let b of budgets)for(let cap of [false,true]){
    let V=vertices(Z,b,cap),W=vertices(M,b,cap),X=cap?vertices(MC,b,cap):null;
    ck(!!V.length===!!W.length,"compressed feasible");
    if(cap)ck(!!V.length&&!!X.length,"cap always feasible");else if(V.length)T.exactFeasible++;else T.exactInfeasible++;
    let out=[];
    for(let l of dirs){
      T.queries++;if(cap)T.capQueries++;
      let v=support(V,l,p),w=support(W,l,p);ck(txt(v)===txt(w),"canonical support");T.compressionMatches++;
      if(cap){ck(txt(v)===txt(support(X,l,p)),"cap null invariance");T.capNullMatches++}
      let d=dual(Z,b,l,cap,p);
      if(v){ck(d.min&&compare(v,d.min)===0,"primal-dual");T.dualMatches++}
      out.push({l,primal:txt(v),dual:txt(v?d.min:null),mu:v?d.where:null});
    }
    tests.push({b,cap,vertices:V.length,compressed:W.length,nullFree:X?.length??null,out});
  }
  let cw=[];
  for(let {u,k} of C)for(let cap of [false,true]){
    if(cap&&!u[0]&&!u[1])continue;
    let W=witness(Z,u,cap),a=h(Z,W.plus,p)+h(Z,W.minus,p)-2*h(Z,W.w,p),expect=k*dot(u,u);
    ck(a===expect,"jump");ck(h(M,W.plus,p)+h(M,W.minus,p)-2*h(M,W.w,p)===expect,"canonical jump");
    if(cap)ck(h(MC,W.plus,p)+h(MC,W.minus,p)-2*h(MC,W.w,p)===expect,"cap jump");
    let extra=[...Z,u];ck(h(extra,W.plus,p)+h(extra,W.minus,p)-2*h(extra,W.w,p)===expect+dot(u,u),"changed ray detectable");T.rayChanges++;T.cuspWitnesses++;cw.push({u,k,cap,w:W.w,jump:a,expected:expect});
  }
  rows.push({Z,p,canonical:C,capCanonical:CC,tests,cw});
}
const z=[[1,0,1,2],[1,0,2,1]],p=[0,0];
const examples=[];
for(let b of [[1,2],[2,1]]){let v=support(vertices(z,b,true),[1,0],p);ck(txt(v)==="1/1","opposite budget optimum");examples.push({b,value:txt(v)})}
const base=[[1,0,1,0],[0,1,0,1]],swap=[[1,0,0,1],[0,1,1,0]];
ck(txt(support(vertices(base,[1,0],true),[1,0],p))==="1/1"&&txt(support(vertices(swap,[1,0],true),[1,0],p))==="0/1","swapped same projection");
let extra=[...base,[0,0,1,1]];ck(vertices(extra,[2,2],false).length>0&&vertices(base,[2,2],false).length===0,"zero ray changes exact");
rows.push({kind:"counterexamples",ranking:examples,base,swap,extra});
console.log(JSON.stringify({run:567,totals:T,rawRows:rows.length,...(full?{rows}:{})}));
```

## Original compact result
```json
{"run":567,"totals":{"contracts":64,"queries":10752,"exactFeasible":589,"exactInfeasible":179,"capQueries":5376,"primalVertices":67428,"dualCandidates":86556,"dualMatches":9499,"compressionMatches":10752,"capNullMatches":5376,"cuspWitnesses":448,"rayChanges":448,"assertions":31647},"rawRows":65}
```
