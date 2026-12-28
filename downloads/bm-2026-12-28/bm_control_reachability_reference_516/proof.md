# Run 516 — Reachability, forced control coordinates and bounded input admission
UTC 2026-12-28 02:30. Priority 01A, equation handbook 0.9.
Why: derive what makes a requested result physically attainable in a declared linear model, how many independent control combinations are required, and why an apparently adequate collection of individual actuators can fail jointly. Keep native reachability, receiver representation, least effort, and admission separate. Frozen BM V1 canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html; Run 509 established continuation row-space closure. Classical sources: R. E. Kalman, Mathematical Description of Linear Dynamical Systems, SIAM J. Control 1 (1963), DOI https://doi.org/10.1137/0301010 (minimal realization and controllability/observability); M. Althoff, Reachability Analysis and its Application to the Safety Assessment of Autonomous Cars (2010), Thm 2.1, https://archive.air.cit.tum.de/Main/Publications/Althoff2010a.pdf (zonotope halfspaces); Althoff and Frehse, Combining Zonotopes and Support Functions for Efficient Reachability Analysis of Linear Systems, https://archive.air.in.tum.de/Main/Publications/Althoff2016c.pdf. The equations here are classical linear algebra/control/convexity and BM structural synthesis; no originality or efficiency claim for these native results. Synthetic, normalized generic reservoir or indoor temperature example only. No real equipment settings or deployment.

## 1 Native chronological dynamics and terminal contract
Let A be n×n, B n×m, C p×n; fixed known real matrices. x_{k+1}=A x_k+B u_k, with x0 known, no state or control restrictions yet. N≥1. Let U=(u0,…,u_{N−1}) in chronological column order. Induction yields
x_N=A^N x0+K_N U, K_N=[A^{N−1}B, A^{N−2}B,…,B].
C is not necessarily the identity. Requested output y means H U=d, H=C K_N and d=y−C A^N x0. If y requested, baseline matters; terminal state and output are not interchangeable. Feasible iff d∈im H iff rank[H d]=rank H. Equivalently every z∈ker H^T has z^T d=0, since im H=(ker H^T)^perp. A violated equality is an exact impossibility certificate. If feasible all controls are U0+ker H. If H is injective only one control vector exists; if zero rank only d=0 possible. Conditions reflect native law, not a predefined number of bits.

## 2 What forces the number of command coordinates?
Two controls are equivalent for this terminal output iff H(U−V)=0. The linear quotient R^k/ker H has dimension r=rank H: choose r independent rows or coordinates of H, forming R; H=DR for some D. Conversely recovering H from a linear receipt S requires ker S subset ker H and rank S≥r. For differentiable real encoding/decoding on an open domain, differentiating H=D∘S gives the same lower dimension bound. If designing a command parametrization U=L a, all attainable directions must be representable: im H L=im H forces dim a≥r and a section of H on im H attains r. These are dimension statements, not finite bit widths. Under an exact finite field analogue with no control restrictions and rank r, q^r classes and ceil(log2(q^r)) fixed-length bits; over a finite integer box the number of distinct H U must instead be counted (real rank alone does not set it). Additional outputs, intermediate states, costs, authorization and actuator constraints may distinguish controls with same terminal response. BM uses the quotient only for declared receiver task, not silently for those expanded tasks.

## 3 Horizon growth and observability
The chronological column span S_N=span{B,AB,…,A^{N−1}B}, S_0=0, is nested. If S_{N+1}=S_N, A S_N⊆S_N and B∈S_N, so all later spaces coincide. Cayley–Hamilton expresses A^n as combination of I,…,A^{n−1}; all further powers stay within S_n. Every state displacement is reachable in ≤n steps exactly when rank K_n=n (unbounded inputs, specified horizon, moving free baseline); for output displacement use rank C K_n. Do not stop on a plateau of C S_N because it need not mean S_N plateaued. Exact delay: A=[[0,1,0],[0,0,1],[0,0,0]], B=e3, C=e1^T: C B=C AB=0, C A² B=1. Rank output 0,0,1 at horizons 1,2,3. This is the native reachability span dual to Run 509's observable row-stack, not the same obligation; reachable hidden states can be invisible and visible states uncontrollable.

## 4 Unique minimum effort
For known feasible d minimize U^T W U with W symmetric positive definite. Let G=H W^{-1} H^T. Since z^T G z=(H^T z)^T W^{-1}(H^T z), ker G=ker H^T and im G=im H. Thus G G^+d=d, with Moore–Penrose pseudoinverse. U*=W^{-1}H^T G^+ d is feasible and W-orthogonal to ker H. Every feasible U=U*+v, v∈ker H, satisfies
U^T W U=U*^T W U*+v^T W v
=d^T G^+ d+v^T W v.
Strict positivity establishes uniqueness; W=I gives H^T(HH^T)^+d. In rank-deficient cases use the inverse on im G only, not inverse of a singular full matrix. Equivalent solve G z=d then U=W^{-1}H^T z; choice of z in its affine solution set does not change U. If d unattainable this is not an exact solution; least squares requires explicit residual objective. Cost may be dimensioned; unit rescaling changes W consistently with coordinates. W SPD is required; semidefinite losses can have nonunique minima. No dynamic feedback or uncertainty claim. Example H=(1,1), W=[[2,1],[1,3]], d=1, U*=(2/3,1/3); Wu=(5/3,5/3), orthogonal to (1,−1), cost 5/3.

## 5 Hard actuation limits and joint admission
With independent continuous symmetric bounds |U_i|≤b_i, b_i≥0, exact output displacement set Z=sum_i [−g_i,g_i], g_i=b_i h_i and h_i columns H. Each term is a segment and Z compact convex centrally symmetric. Its support s_Z(z)=max_{d∈Z} z^T d=Σ|z^T g_i| since each independent coordinate is maximized by its own sign. Thus
d∈Z iff |z^T d|≤Σ_i |z^T g_i| for every z.
Necessity by support; sufficiency by strict separating hyperplane for a point outside compact convex Z. A violated direction certifies infeasibility; conversely unbounded reachability alone is insufficient. Non-symmetric interval bounds handled by subtracting center H midpoint and using half-widths; coupled bounds, discrete controls or state/path constraints require different sets. An exact support test for a convex hull cannot declare every lattice point attainable. If p=2 and rank Gmat=2, its polygon edges are parallel to nonzero generators: exposed face in direction z consists of the sum of fixed endpoints for z^T g_i≠0 and free segments for z^T g_i=0. An edge therefore requires at least one nonzero g_i perpendicular to z; with two coordinates all perpendicular generators collinear. Every polygon is intersection of its supporting edge halfplanes, so check ±90 degree normals for each nonzero g_i (absolute value handles both). Rank zero require d=0; rank one require d on the generator line and one support test along that line. Use span of bounded generators (including zero bounds), not merely span H. This proves the finite 2D gate.

## 6 Worked unit-normalized two-channel examples
A mathematical control allocation model (ideal signed volume adjustments relative to a reference; not measured tank dynamics): h1=(1,1), h2=(1,−1), both |u_i|≤1. Individual coordinate maxima are 2; target d=(2,2) passes both marginal tests. But z=(1,1) gives z^T d=4>2=s_Z(z); exact impossible. The unique unbounded U=(2,0) exceeds limits. This is a joint-receiver contradiction rather than a need for arbitrary extra bits.
A second model H=(1,1) for one scalar balance with |u1|≤1, |u2|≤2, d=3. Min square cost ignoring bounds U*=(3/2,3/2). Clipping yields (1,3/2), misses target, yet feasible U=(1,2) is forced by sum at maximum. Exact clipped input cannot be feasible whenever any coordinate changes under independent symmetric clipping and diagonal W=diag(w_i), w_i>0: since U* is W-orthogonal to ker H, hypothetical clipped Uc feasible would imply U*^T W(Uc−U*)=0; each changed coordinate gives a strictly negative contribution w_i U*_i(Uc_i−U*_i) and unchanged terms zero. Contradiction. Same proof works for componentwise clipping toward zero (intervals containing zero), not arbitrary boxes or nondiagonal W. Therefore solve constrained quadratic program on feasible box, don't clip the unconstrained solution. Feasible set compact convex; strict convexity gives unique optimum, but not generally the displayed closed form.

## 7 Implementation / verification
The reproducible Node program below has no third-party deps, fixed ternary matrices and seeded bounded random four-generator cases. It enumerates 729 two-state native systems (all 81 A and 9 scalar B), four horizons each, three literal trajectory controls per horizon; direct chronological power stack compared with literal iteration. Rank determinants from a Gram matrix are compared with column cross products; n-bound stabilization checked. Separate output-delay witness. 1,333 generator cases: all 9, 81, 729 one/two/three-column lists, 512 seeded four-column lists, two worked witnesses. Bounds and diagonal SPD weights deterministically assigned; target integer grid [−4,4]^2 includes 107,973 queries. The exact 2D finite support gate compared with explicit vertices from every 2^k box corner and independent monotone-chain convex hull containment (rank0/1 treated separately). Unbounded feasibility independently checked via rank[H,d]; weighted minimum computed using scaled integer Gram inverse (rank-one special case); check exact H u=D d, an explicit independent kernel basis via pivot determinants, orthogonality and strict cost increase for each basis direction. Integer intermediates remain in safe exact JS range for this fixture. General SPD formula proved; non-diagonal worked witness tested separately. No claim of empirical physical performance or a general constrained optimizer. Full raw ledger is 2064 top-level records (includes nested per-target/trajectory arrays), 8,374,177 UTF-8 bytes, reproduced byte-identically. Coordinate-only false accepts 19,076; bounded feasible 19,931; among these 15,050 unconstrained minimum outputs violate bounds and all fail if clipped. Exact 133,908 orthogonality and energy perturbation checks. These are counts inside declared synthetic fixtures, not prevalence. 
Run: node replay.js ; full raw output: node replay.js --full. Preserve native result; default compact output follows.

```js
"use strict";
const full=process.argv.includes("--full"), ledger=[], c={systems:0,horizons:0,iterative:0,rank:0,stabilized:0,lateOutput:0,boxes:0,targets:0,coordinateFalse:0,reachable:0,bounded:0,unreachable:0,weightedFeasible:0,weightedNull:0,energyPerturb:0,minOutsideBox:0,clipFails:0,rank0:0,rank1:0,rank2:0};
function check(v,m){if(!v)throw Error(m)}
const add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,k)=>a.map(x=>x*k), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), cross=(a,b)=>a[0]*b[1]-a[1]*b[0], mv=(A,x)=>A.map(r=>dot(r,x)), eq=(a,b)=>a.every((v,i)=>v===b[i]), zero=a=>a.every(x=>x===0), tr=A=>A[0].map((_,i)=>A.map(r=>r[i])), mm=(A,B)=>tr(tr(B).map(b=>mv(A,b))), basis=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]];
function rank(H){let p=H.find(h=>!zero(h));return !p?0:H.some(h=>cross(p,h)!==0)?2:1}
function rank2(H){let g=H.reduce((s,h)=>add(s,[h[0]*h[0],h[0]*h[1],h[1]*h[1]]),[0,0,0]);return g[0]+g[2]===0?0:g[0]*g[2]-g[1]*g[1]===0?1:2}
function solveColumns(H,u){return H.reduce((v,h,i)=>add(v,sc(h,u[i])),[0,0])}
function emit(row){if(full)ledger.push(row)}
for(const r of basis)for(const s of basis)for(const B of basis){const A=[r,s], x0=[2,-1], C=[[1,0],[0,1]];let P=B, stack=[], hist=[], xnorm=x0, rankHist=[];c.systems++;
for(let n=1;n<=4;n++){stack.unshift(P);P=mv(A,P);xnorm=mv(A,xnorm);let rk=rank(stack);check(rk===rank2(stack),"rank native");c.rank++;rankHist.push(rk);if(n>=3){check(rk===rankHist[1],"Cayley Hamilton");c.stabilized++}
let samples=[];for(let j=0;j<3;j++){let U=Array.from({length:n},(_,i)=>(i+j)%3-1), x=x0;for(const u of U)x=add(mv(A,x),sc(B,u));let direct=add(xnorm,solveColumns(stack,U));check(eq(x,direct),"native iteration");c.iterative++;samples.push([U,x,direct])}c.horizons++;hist.push([n,stack.slice(),rk,xnorm,samples]);}emit(["dynamics",A,B,x0,hist])}
const dA=[[0,1,0],[0,0,1],[0,0,0]], dB=[0,0,1];let p=dB, out=[];for(let n=1;n<=4;n++){out.push(p[0]);p=mv(dA,p)}check(eq(out,[0,0,1,0]),"delayed output");c.lateOutput=1;emit(["delayed",dA,dB,out]);
// independent geometric oracle: convex hull of explicitly enumerated box corners.
function hull(points){const a=[...new Map(points.map(p=>[p.join(","),p])).values()].sort((p,q)=>p[0]-q[0]||p[1]-q[1]);if(a.length<2)return a;
function chain(l){let h=[];for(const p of l){while(h.length>=2&&cross(add(h.at(-1),sc(h.at(-2),-1)),add(p,sc(h.at(-1),-1)))<=0)h.pop();h.push(p)}return h}
return chain(a).slice(0,-1).concat(chain(a.slice().reverse()).slice(0,-1))}
function contains(P,d){if(P.length===1)return eq(P[0],d);if(P.length===2){let x=add(d,sc(P[0],-1)),v=add(P[1],sc(P[0],-1));return cross(x,v)===0&&dot(x,v)>=0&&dot(x,v)<=dot(v,v)}return P.every((p,i)=>cross(add(P[(i+1)%P.length],sc(p,-1)),add(d,sc(p,-1)))>=0)}
function inspan(H,d){const h=H.find(x=>!zero(x));return !h?zero(d):rank(H)===2||cross(h,d)===0}
function boundedGate(G,d){const r=rank(G);if(!inspan(G,d))return false;if(r===0)return true;const normals=r===1?[G.find(h=>!zero(h))]:G.filter(h=>!zero(h)).map(h=>[-h[1],h[0]]);return normals.every(z=>Math.abs(dot(z,d))<=G.reduce((s,h)=>s+Math.abs(dot(z,h)),0))}
function minSolution(H,w,d){const r=rank(H);if(!inspan(H,d))return null;if(!r)return [H.map(()=>0),1];
const m=H.map((h,i)=>sc(h,12/w[i]));let g=[0,0,0];for(let i=0;i<H.length;i++)g=add(g,[H[i][0]*m[i][0],H[i][0]*m[i][1],H[i][1]*m[i][1]]);
if(r===1){let k=g[0]?0:1;return [m.map(h=>h[k]*12*d[k]),12*(k===0?g[0]:g[2])]}
let det=g[0]*g[2]-g[1]*g[1], z=[g[2]*d[0]-g[1]*d[1],g[0]*d[1]-g[1]*d[0]];return [m.map(h=>dot(h,z)),det]}
function kernelWitnesses(H){const r=rank(H), k=H.length, i=H.findIndex(h=>!zero(h));let result=[];if(!r)return H.map((_,j)=>H.map((_,t)=>+(j===t)));let j=r===2?H.findIndex(h=>cross(H[i],h)!==0):-1;for(let t=0;t<k;t++)if(t!==i&&t!==j){let z=H.map(()=>0);if(r===1){let a=H[i][0]?0:1;z[t]=H[i][a];z[i]=-H[t][a]}else{z[t]=cross(H[i],H[j]);z[i]=-cross(H[t],H[j]);z[j]=-cross(H[i],H[t])}result.push(z)}return result}
let sets=[];for(let k=1;k<=3;k++){for(let n=0;n<9**k;n++){let a=n,H=[];for(let i=0;i<k;i++){H.push(basis[a%9]);a=Math.floor(a/9)}sets.push(H)}}let seed=264991;function random(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
for(let i=0;i<512;i++)sets.push(Array.from({length:4},()=>basis[random(9)]));sets.push([[1,1],[1,-1]],[[1,0],[1,0]]);
for(let idx=0;idx<sets.length;idx++){let H=sets[idx],k=H.length,r=rank(H),w=H.map((_,i)=>1+((idx+i)%4)),b=H.map((_,i)=>(idx+2*i)%3);if(idx===sets.length-2){b=[1,1];w=[1,1]}if(idx===sets.length-1){b=[1,2];w=[1,1]}let G=H.map((h,i)=>sc(h,b[i])),P=hull(Array.from({length:2**k},(_,m)=>solveColumns(G,G.map((_,i)=>(m>>i&1)?1:-1)))),Z=kernelWitnesses(H), rows=[];check(r===rank2(H),"independent rank");check(Z.length===k-r,"kernel size");c["rank"+r]++;c.boxes++;for(const z of Z)check(zero(solveColumns(H,z)),"null witness");
for(let a=-4;a<=4;a++)for(let v=-4;v<=4;v++){let d=[a,v],bound=boundedGate(G,d),oracle=contains(P,d),coords=d.every((x,j)=>Math.abs(x)<=G.reduce((s,h)=>s+Math.abs(h[j]),0));check(bound===oracle,"bounded support vs corners");c.targets++;if(bound)c.bounded++;if(coords&&!bound)c.coordinateFalse++;
let sol=minSolution(H,w,d),reach=rank(H.concat([d]))===r;check(!!sol===reach,"reachability");let energy=null,outside=false,clipOK=null;
if(sol){c.reachable++;let [u,D]=sol;if(D<0){u=sc(u,-1);D=-D}check(D>0&&eq(solveColumns(H,u),sc(d,D)),"min solution feasibility");c.weightedFeasible++;const wu=u.map((x,i)=>x*w[i]);energy=[dot(wu,u),D*D];for(const z of Z){check(dot(wu,z)===0,"stationarity");c.weightedNull++;let p=add(u,sc(z,D));check(dot(p,p.map((x,i)=>x*w[i]))===energy[0]+D*D*dot(z,z.map((x,i)=>x*w[i])),"strict energy Pythagoras");c.energyPerturb++}
outside=u.some((x,i)=>Math.abs(x)>b[i]*D);if(bound&&outside){c.minOutsideBox++;let cl=u.map((x,i)=>Math.max(-b[i]*D,Math.min(b[i]*D,x)));clipOK=eq(solveColumns(H,cl),sc(d,D));if(!clipOK)c.clipFails++}}
else c.unreachable++;
rows.push([d,bound,oracle,coords,reach,sol,energy,outside,clipOK]);}emit(["box",H,b,w,P,Z,rows])}
// Non-diagonal SPD W=[[2,1],[1,3]], equality u+v=1. W^-1 H^T proportional [2,1], optimum (2/3,1/3).
const W=[[2,1],[1,3]], u=[2,1];check(dot([1,-1],mv(W,u))===0&&dot([1,1],u)===3,"SPD example");emit(["nondiagonal",W,u,3,dot(u,mv(W,u)),[1,-1]]);
console.log(JSON.stringify({run:516,counts:c,witnesses:{lateOutput:out,coordinateFalse:{H:[[1,1],[1,-1]],bounds:[1,1],target:[2,2]},clip:{H:[[1,0],[1,0]],bounds:[1,2],target:[3,0],unconstrained:[1.5,1.5],clip:[1,1.5],feasible:[1,2]},SPD:{W,u:[2,1],den:3}},...(full?{ledger}:{})}));
```

```json
{
  "run": 516,
  "counts": {
    "systems": 729,
    "horizons": 2916,
    "iterative": 8748,
    "rank": 2916,
    "stabilized": 1458,
    "lateOutput": 1,
    "boxes": 1333,
    "targets": 107973,
    "coordinateFalse": 19076,
    "reachable": 96357,
    "bounded": 19931,
    "unreachable": 11616,
    "weightedFeasible": 96357,
    "weightedNull": 133908,
    "energyPerturb": 133908,
    "minOutsideBox": 15050,
    "clipFails": 15050,
    "rank0": 3,
    "rank1": 158,
    "rank2": 1172
  },
  "witnesses": {
    "lateOutput": [
      0,
      0,
      1,
      0
    ],
    "coordinateFalse": {
      "H": [
        [
          1,
          1
        ],
        [
          1,
          -1
        ]
      ],
      "bounds": [
        1,
        1
      ],
      "target": [
        2,
        2
      ]
    },
    "clip": {
      "H": [
        [
          1,
          0
        ],
        [
          1,
          0
        ]
      ],
      "bounds": [
        1,
        2
      ],
      "target": [
        3,
        0
      ],
      "unconstrained": [
        1.5,
        1.5
      ],
      "clip": [
        1,
        1.5
      ],
      "feasible": [
        1,
        2
      ]
    },
    "SPD": {
      "W": [
        [
          2,
          1
        ],
        [
          1,
          3
        ]
      ],
      "u": [
        2,
        1
      ],
      "den": 3
    }
  }
}
```
