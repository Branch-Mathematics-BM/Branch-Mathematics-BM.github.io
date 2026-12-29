# Run 563 — Shared bounded response: multi-impact exact admission, finite switches and a three-ray counterexample
Date: 2026-12-29 02:00 UTC. Derived conditional theorem and replay verified, staged not published.

## Why and source boundary
Run 562 derived a sharp two-impact interval for one shared bounded spatial-potential derivative slip, under a specified spherical weak-field force. The next question is whether pairwise checks suffice for three or more rays, and whether the infinite-dimensional shared field can be represented by finitely parameterized lawful receivers. No physical target data accessed. Frozen BM V1 §§2–6,9,22, canonical blob 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html; GURF public response-fibre architecture https://branch-mathematics-bm.github.io/gurf.html; PM independent calibration and provenance https://branch-mathematics-bm.github.io/passports.html. Standard mathematical comparators: Aubrun and Lancien, Zonoids and sparsification of quantum measurements, https://arxiv.org/abs/1309.6003 (support characterization and finite segment sums); Karp, Wronskians, total positivity, and real Schubert calculus, https://arxiv.org/abs/2110.02301 (Markov/Chebyshev spaces); standard weak-star compactness, convex separation, Carathéodory, and Rolle. The lens kernel comes from conventional first-order weak metric bending, as in Liu–Prokopec https://arxiv.org/abs/1612.00861 Eq.12 and Run 562. No novelty priority, quantum-measurement equivalence, or physical confirmation is claimed.

## 1. Exact joint response set and signed certificate
Retain Run 562's explicit assumptions: finite symmetric spherical aperture R1<...<Rn<U, R1>0, known positive continuous g(r), known outer-tail contribution, signed calibrated first-order bending. A shared measurable derivative slip eta(r) in [eta_-,eta_+] with eta_+>eta_- becomes x(r)=(eta(r)−eta_-)/(eta_+−eta_-) in [0,1]. Define w_i(r)=2R_i g(r)/(c_light² sqrt(r²−R_i²)) for r>R_i, and zero below R_i (value at endpoint irrelevant). J_i=∫_{R1}^U w_i; subtract fixed lower-slip deflection and divide by slip width to get normalized moments m_i. The admissible set is
M={∫ w(r)x(r)dr: x measurable, 0≤x≤1 a.e.}⊂R^n.
The components w_i are integrable, despite the inverse square-root turning endpoints. M convex by mixing fields, bounded by ∏[0,J_i], compact because the L-infinity unit box 0≤x≤1 is weak-star closed (tested against nonnegative L1 functions) inside a weak-star compact unit ball, and each component integral is weak-star continuous. This is the standard bounded vector-moment set, a translated zonoid. Center J/2: x→1−x maps m→J−m. No discreteness is assumed.

For arbitrary signed direction lambda∈R^n, maximizing integrand pointwise gives the support
h_M(lambda)=∫_{R1}^U max(0,lambda·w(r))dr.
An extremizing measurable field is x_lambda=1 where lambda·w>0 and 0 where negative (arbitrary in [0,1] at zero). By compact convex separation, exact admission is
m∈M iff lambda·m≤h_M(lambda) for every lambda∈R^n.
If not, any direction with positive gap is a finite signed rejection certificate, even when every coordinate and pair is admitted. Checking a finite sample of directions establishes only a relaxation unless a complete certificate set or error bound is supplied.

A practical residual for exact normalized readings: dist_2(m,M)=max_{||lambda||_2≤1}(lambda·m−h_M(lambda)). Upper bound follows from Cauchy–Schwarz against any m'∈M; if m outside, take nearest p∈M, lambda=(m−p)/||m−p||. Projection optimality ((m−p)·(q−p)≤0 for all q∈M) from derivative of squared distance along line segments shows h_M(lambda)=lambda·p, attaining the distance. If m∈M, lambda=0 attains zero. For a closed bounded coordinate error box Y=∏[lo_i,hi_i], admission iff Y∩M≠∅, equivalently inf_{y∈Y}lambda·y≤h_M(lambda) for every signed lambda (otherwise disjoint compact convex sets strictly separate). The infimum is Σ_i lambda_i lo_i for lambda_i≥0 and lambda_i hi_i otherwise, summed across coordinates. This is a conditional error contract; it does not assume statistically independent instruments or physical parameter uncertainty represented by a box.

## 2. Finite radial-zone receiver and convergence
For a finite partition into disjoint intervals I_j on [R1,U], restrict x to constant t_j∈[0,1] on each zone. Put v_j=∫_{I_j}w. Then M_P=Σ_j[0,v_j], a zonotope (Minkowski sum of segments). Its exact support is Σ_j max(0,lambda·v_j), and the support-maximizing t_j is the sign decision on that dot product. The same formula holds for general signed vector weights in an abstract finite BM receiver, not only positive physical kernels. Direct enumeration of all 2^k binary vertices for k zones is an independent verifier; not a claim of efficient universal inverse membership. M_P⊆M and partitions refined by splitting zones expand M_P because old assignments remain valid. Coarse-zone rejection can be false for the continuous law.

For nested partitions with mesh tending to zero, M_P approaches M in Hausdorff distance. For any feasible x let x_P on each interval equal its ordinary Lebesgue average; define w_P as the vector average of w there. Then ∫ w_P (x−x_P)=0 componentwise, so
||m−m_P||_2≤∫ ||w−w_P||_2 |x−x_P|≤∫ ||w−w_P||_2.
These L1 errors vanish as mesh→0: approximate each integrable component by a continuous function in L1, cell averaging is an L1 contraction, and continuous functions uniformly approximate their cell averages on sufficiently small cells. Bound independent of x, so one-sided containment plus uniform approximation proves Hausdorff convergence and support errors ≤||lambda||_2 times the same bound. A validated numerical zone error bound could safely certify rejection only if the proposed gap exceeds this margin; a sample refinement sequence alone does not certify a tolerance.

## 3. Finite support switch bound for the actual lens kernel
For the spherical law, let R_{n+1}=U. On interval (R_k,R_{k+1}) the only active weights have i≤k. Since g>0, the sign of lambda·w equals the sign of
f(s)=Σ_{i≤k} lambda_i R_i (s−a_i)^−1/2, s=r², a_i=R_i².
These k real functions are an extended complete Chebyshev system on the common nonsingular interval s>a_k. To verify, let f_i(s)=(s−a_i)^−1/2. Its j-th derivative is (-1)^j (1/2)_j (s−a_i)^−1/2-j. With u_i=1/(s−a_i), the Wronskian of the first p functions is
W_p(s)=[∏_{i=1}^p sqrt(u_i)] [∏_{j=0}^{p−1}(-1)^j(1/2)_j] [∏_{1≤i<l≤p}(u_l−u_i)].
All factors nonzero on s>a_k because distinct a_i give distinct u_i.

For completeness the zero bound follows by induction on p. The first function never vanishes. Dividing a linear combination by f_1 preserves its zeros with multiplicity. Differentiating gives a combination of (f_i/f_1)' for i≥2. The initial Wronskians of these p−1 functions are nonzero, from W(f_1,...,f_j)=f_1^j W((f_2/f_1)',...,(f_j/f_1)'); this identity follows by factoring f_1 out of each column via triangular product-rule row operations then expanding the first column of the Wronskian of 1,f_2/f_1,... . By induction any nonzero derivative combination has at most p−2 zeros with multiplicity; generalized Rolle gives at least N−1 derivative zeros from N original zeros on any compact subinterval containing them. Thus at most p−1 zeros for nonzero combination. If the derivative is identically zero, the ratio is constant and a nonzero combination has no zeros. Nonzero Wronskian also establishes linear independence, so f≡0 on an interval precisely when all its active coefficients vanish. The result does not count singular endpoints as internal zeros.

Therefore on (R_k,R_{k+1}) a support-maximizing binary slip has at most k−1 internal switches; a zero-level interval may be filled identically zero. At the n−1 interior impact boundaries allow one additional switch each. A universal sufficient bound on switch count is
S=n(n−1)/2+n−1.
Even-multiplicity roots may not switch, so this is not necessarily tight. The proof relies on strictly positive shared g and distinct impacts; arbitrary kernels, sign-changing force, non-spherical laws, unknown tail, or derivatives constrained by a smoothness law change the receiver. No numerical root count proves the bound.

## 4. Finite-parametric realization of every moment
Let C_S be the moment set from binary step fields with at most S switches on [R1,U]. It is compact: choose initial bit 0 or 1 and sorted S switch locations in the closed interval, allowing coincident locations and locations at endpoints (redundant toggles or zero-length end intervals permit fewer switches). The vector integral depends continuously on the endpoints since w is L1. Hence this is a compact image of two compact simplices; if necessary take the finite union of all counts ≤S. Every direction attains the full support of M in C_S by section 3. Convex hull of C_S is compact by Carathéodory in R^n; its support equals h_M, so by separation
M=conv(C_S).
Consequently every admitted m is realized by a convex mixture of at most n+1 such finite-switch binary fields; mix pointwise with the same coefficients, preserving 0≤x≤1. This gives an exact finite-parametric representational family for the continuum receiver, not a guarantee that a single binary field with this bound realizes each interior moment, nor an easy global numerical search. It is distinct from the fixed-mesh receiver. This is the particular mathematical extension beyond checking each ray or merely assigning a discretized law.

## 5. Three-impact pairwise-pass/global-fail witness
Use point-mass kernel g=1/r² in dimensionless GM/c_light²=1 integral units, R1=1,R2=2,R3=3,U=4, t=5/2. Define primitive F_R(v)=2/R sqrt(1−R²/v²) for v≥R, zero below. Put
m1=F_1(t)−F_1(2)=2sqrt(21)/5−sqrt(3);
m2=F_2(t)=3/5;
m3=F_3(4)/2=sqrt(7)/12.
For pair (1,2), the Run 562 upper endpoint at m1 is exactly m2, attained by x=1 on [2,t] and 0 outside; ratio rho12=w2/w1 strictly decreasing above 2, zero below. Since m1 is strictly between zero and C_12(U), threshold is unique up to null sets by the strict weighted comparison (rho12 equal to its threshold only at one point). In particular every field realizing that pair has zero mass in [3,4], so m3 must be zero. Yet m3>0.

Check the other pairs independently: in pair (1,3), E=F_1(3)=4sqrt(2)/3 and C=F_1(4)−F_1(3)=sqrt(15)/2−4sqrt(2)/3. Direct rational square bounds give C<0.06<m1<0.11<E. In pair (2,3), E=F_2(3)=sqrt(5)/3>0.7, C=F_2(4)−F_2(3)=sqrt(3)/2−sqrt(5)/3<0.2. Thus C<m2=0.6<E. Run 562 lower/upper formulas consequently give the entire [0,F_3(4)] for m3 in both these pairs, including m3=F_3(4)/2. Every pair admitted, no common field.

There is also a strict signed support certificate, not solely a boundary uniqueness argument. Let rho_ij(r)=w_j/w_i above R_j, lambda=(-rho12(t),1,1/100), d=301/100. Pair support h0=−rho12(t)m1+m2. For r≥3, rho12(t)>3 (square directly), rho12(r)≤rho12(3)<2.6. For r≥d, rho13(r)≤rho13(d)=3sqrt(80601/601)<36. Thus w2−rho12(t)w1+(1/100)w3 is negative on [d,4] (gap>0.4−0.36>0). Below 3, the third weight vanishes. On [3,d] any incremental positive part is at most (1/100) w3 because the pair functional there is negative. Hence
h_M(lambda)≤h0+(1/100)F_3(d).
But F_3(d)=2sqrt(601)/903<50/903<0.056 and m3=sqrt(7)/12>0.216. Therefore lambda·m−h_M(lambda)>0.0016, strict certified separation. Small enough perturbations of the target still fail full membership; pair (1,2) was on a boundary, so arbitrary perturbations need not preserve pairwise admission. If desired, strict interior pairwise failures can be obtained by a sufficiently small convex move toward a common relative-interior point of the projected sets, keeping the strict violation; not needed for this witness. This is a synthetic conditional lens example, not an observed galaxy or a physical deviation from GR.

## 6. Replay and scope
Finite signed integer bin vectors: compute support by sign and independently exhaust all binary vertices for k≤8, test fractional assignments (integer scaled). Numerical controls for Wronskian Vandermonde identity using independent determinant elimination. Prescribe k−1 roots in a nonsingular active interval, solve approximate coefficient null system with last coefficient fixed; ECT proof ensures exact-coefficient roots would exhaust possible roots, while numerical check verifies residual and alternating signs, not a certified numerical root solver. Compare analytic point primitives on sign intervals with independent Simpson integration in t=sqrt(r²−R_k²), removing turning singularity, using stated tolerances. Nested point-mass bin supports are checked monotone. Three-ray witness verified numerically but its displayed rational bounds separately prove strict rejection. All full numerical values rounded eleven decimals for portable replay. Units are dimensionless arithmetic; actual weak-potential validity and source normalization need physical calibration.

BM/PM consequence: a collection of pairwise lawful receipts is not necessarily one lawful shared Root. Support direction and gap are an exact joint failure certificate; the continuum law and grid-restricted law must be typed separately. GURF's completion fibre becomes empty on the full three-output contract despite every two-output fibre nonempty. SHGD's native dynamic candidate still does not determine spatial law or data calibration; these results constrain only a declared family of kinematic lens completions and cannot prove or disprove the physical hypothesis. No observational score or holdout opened.

## Original replay program
```js
"use strict";
// Run 563: exact finite zonotope supports, continuous point-kernel support controls,
// prescribed roots, Wronskian checks, analytic three-impact separation.
const rows=[],counts={assertions:0,finite:0,vertices:0,finiteObjectives:0,wronskians:0,rootContracts:0,rootChecks:0,quadratures:0,mesh:0,triple:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
function near(a,b,t=3e-8){ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)));}
let seed=563;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
function dot(a,b){return a.reduce((s,v,i)=>s+v*b[i],0);}
function sumVec(v,X,n){return Array.from({length:n},(_,i)=>v.reduce((s,w,j)=>s+w[i]*X[j],0));}
function support(v,l){return v.reduce((s,q)=>s+Math.max(0,dot(q,l)),0);}
function pack(x){if(typeof x==="number")return Number(x.toFixed(11));if(Array.isArray(x))return x.map(pack);if(x&&typeof x==="object")return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,pack(v)]));return x;}
for(let n=2;n<=5;n++)for(let k=2;k<=8;k++)for(let j=0;j<12;j++){
 let v=Array.from({length:k},()=>Array.from({length:n},()=>rnd(9)-4)),vs=Array.from({length:1<<k},(_,m)=>sumVec(v,Array.from({length:k},(_,i)=>(m>>i)&1),n));counts.vertices+=vs.length;
 let rec=[];for(let z=0;z<8;z++){let l=Array.from({length:n},()=>rnd(9)-4),h=support(v,l),oracle=Math.max(...vs.map(a=>dot(l,a))),x=v.map(a=>+(dot(a,l)>0)),y=sumVec(v,x,n);ok(h===oracle&&dot(y,l)===h);let q=v.map(()=>rnd(5)),m=sumVec(v,q,n);ok(dot(l,m)<=4*h);counts.finiteObjectives++;rec.push({l,h,x,y,q,scaledM:m});}
 counts.finite++;rows.push({kind:"finite",n,k,v,rec});
}
function det(A){let m=A.map(r=>r.slice()),r=1;for(let j=0;j<m.length;j++){let k=j;for(let i=j+1;i<m.length;i++)if(Math.abs(m[i][j])>Math.abs(m[k][j]))k=i;if(m[k][j]===0)return 0;if(k!==j){[m[k],m[j]]=[m[j],m[k]];r=-r;}let p=m[j][j];r*=p;for(let i=j+1;i<m.length;i++){let q=m[i][j]/p;for(let l=j+1;l<m.length;l++)m[i][l]-=q*m[j][l];}}return r;}
function rising(j){let p=1;for(let i=0;i<j;i++)p*=i+0.5;return p;}
for(let k=1;k<=5;k++)for(let j=0;j<80;j++){let a=Array.from({length:k},(_,i)=>i+1+rnd(3)/10),s=a[k-1]+0.5+rnd(12)/8,v=a.map(x=>1/(s-x)),M=Array.from({length:k},(_,i)=>v.map(x=>(-1)**i*rising(i)*Math.sqrt(x)*x**i)),d=det(M),formula=v.reduce((p,x)=>p*Math.sqrt(x),1);
 for(let i=0;i<k;i++){formula*=(-1)**i*rising(i);for(let z=i+1;z<k;z++)formula*=v[z]-v[i];}
 near(d/formula,1,2e-6);ok(d!==0&&Math.sign(d)===Math.sign(formula));counts.wronskians++;rows.push({kind:"wronskian",k,a,s,d,formula,relative:d/formula});
}
function sim(f,a,b,N=1024){if(a===b)return 0;let h=(b-a)/N,s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return h*s/3;}
function primitive(R,t){return t<=R?0:2/R*Math.sqrt(Math.max(0,1-(R/t)**2));}
function window(R,a,b){return primitive(R,b)-primitive(R,a);}
function solve(A,b){let M=A.map((r,i)=>r.concat([b[i]])),n=A.length;for(let j=0;j<n;j++){let k=j;for(let i=j+1;i<n;i++)if(Math.abs(M[i][j])>Math.abs(M[k][j]))k=i;[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];ok(Math.abs(p)>1e-13);for(let i=j;i<=n;i++)M[j][i]/=p;for(let i=0;i<n;i++)if(i!==j){let q=M[i][j];for(let l=j;l<=n;l++)M[i][l]-=q*M[j][l];}}return M.map(r=>r[n]);}
function fsum(R,l,r){return R.reduce((s,v,i)=>s+(r>v?l[i]*v/Math.sqrt(r*r-v*v):0),0);}
function integralSegment(R,l,a,b){return R.reduce((s,v,i)=>s+l[i]*window(v,a,b),0);}
function localQuad(R,l,a,b,lower){let u=Math.sqrt(Math.max(0,a*a-lower*lower)),v=Math.sqrt(Math.max(0,b*b-lower*lower));return sim(t=>{let r=Math.sqrt(lower*lower+t*t);return R.reduce((s,Ri,i)=>s+l[i]*(Ri===lower?2*Ri/r**3:2*Ri*t/(r**3*Math.sqrt(r*r-Ri*Ri))),0);},u,v);}
for(let k=2;k<=4;k++)for(let j=0;j<36;j++){
 let R=Array.from({length:k},(_,i)=>1+i+(rnd(3))/10),lower=R[k-1],U=lower+1.8+rnd(5)/10,roots=Array.from({length:k-1},(_,i)=>lower+(i+1)*(U-lower)/k),M=roots.map(r=>R.slice(0,k-1).map(v=>v/Math.sqrt(r*r-v*v))),b=roots.map(r=>-lower/Math.sqrt(r*r-lower*lower)),l=solve(M,b).concat([1]);
 for(let r of roots){near(fsum(R,l,r),0,1e-8);counts.rootChecks++;}
 let knots=[lower,...roots,U],h=0,quad=0,signs=[];for(let i=1;i<knots.length;i++){let a=knots[i-1],b=knots[i],sg=Math.sign(fsum(R,l,(a+b)/2));ok(sg!==0);if(signs.length)ok(sg!==signs[signs.length-1]);signs.push(sg);let z=integralSegment(R,l,a,b),q=localQuad(R,l,a,b,lower);near(z,q,2e-7);counts.quadratures++;if(sg>0){h+=z;quad+=q;}}
 near(h,quad,2e-7);counts.rootContracts++;rows.push({kind:"localSupport",R,l,lower,U,roots,signs,h,quad});
}
function pair(R,S,U,m){let J=primitive(R,U),E=primitive(R,S),C=J-E,K=primitive(S,U),inv=v=>R/Math.sqrt(1-(v*R/2)**2);return {lo:m<=E?0:K-primitive(S,inv(J-m+E)),hi:m>=C?K:primitive(S,inv(E+m)),E,C,J,K};}
const R=[1,2,3],U=4,t=2.5,d=3.01,m=[window(1,2,t),primitive(2,t),primitive(3,U)/2],rho=(A,B,r)=>B/A*Math.sqrt((r*r-A*A)/(r*r-B*B)),lambda=[-rho(1,2,t),1,0.01];
let pairs=[[0,1],[0,2],[1,2]].map(([i,j])=>{let p=pair(R[i],R[j],U,m[i]);ok(m[j]>=p.lo-1e-10&&m[j]<=p.hi+1e-10);return {i,j,...p};});
ok(lambda[0]<-3&&rho(1,2,3)<2.6&&rho(1,3,d)<36);ok(-lambda[0]-rho(1,2,3)>lambda[2]*rho(1,3,d));ok(primitive(3,d)<0.056&&m[2]>0.216);
let h0=lambda[0]*m[0]+m[1],upper=h0+lambda[2]*primitive(3,d),value=dot(lambda,m);ok(value-upper>0.0016);counts.triple++;rows.push({kind:"triple",R,U,t,d,m,pairs,lambda,h0,upper,value,certifiedGap:value-upper});
for(let j=0;j<96;j++){let n=3+rnd(2),R=Array.from({length:n},(_,i)=>1+i/2),U=R[n-1]+1,l=R.map(()=>rnd(9)-4);
 function bin(N){let all=[...new Set([...R,U,...Array.from({length:N+1},(_,i)=>R[0]+i*(U-R[0])/N)])].sort((a,b)=>a-b);return support(all.slice(1).map((q,i)=>R.map(v=>window(v,all[i],q))),l);}
 let hs=[8,16,32,64,128].map(bin);for(let i=1;i<hs.length;i++)ok(hs[i]>=hs[i-1]-1e-9);counts.mesh++;rows.push({kind:"mesh",R,U,l,hs});
}
const summary={run:563,counts,rows:rows.length,scope:"Exact finite support comparisons; numerical Wronskians and quadrature controls; universal support and three-ray rejection derived analytically."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows:rows.map(pack)}:summary));
```

## Original compact output
```json
{"run":563,"counts":{"assertions":7971,"finite":336,"vertices":24384,"finiteObjectives":2688,"wronskians":400,"rootContracts":108,"rootChecks":216,"quadratures":324,"mesh":96,"triple":1},"rows":941,"scope":"Exact finite support comparisons; numerical Wronskians and quadrature controls; universal support and three-ray rejection derived analytically."}
```
Full --full output 354465 ASCII bytes including newline, 941 rows. 7971 assertions; 336 finite contracts, 24384 binary vertices, 2688 exact support objectives, 400 numeric Wronskians, 108 prescribed-root contracts, 216 root residual checks, 324 interval quadratures, 96 nested-mesh controls; one explicit three-impact failure with analytically certified positive support gap. Preserve original outputs. No large-scale efficiency or physical claims.
