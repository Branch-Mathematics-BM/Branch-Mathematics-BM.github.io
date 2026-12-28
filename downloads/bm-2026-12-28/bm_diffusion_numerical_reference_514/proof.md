# Run 514 — Diffusion, conservation, numerical and coarse receiver contracts
UTC 2026-12-28 01:30. Priority 01A, handbook edition 0.7.
Why: construct a working engineering Tree from a native differential equation, derive which reduction retains the future and the actual timestep conditions instead of calling every conserving or stable approximation exact. Classical diffusion and numerical analysis are established methods; BM structural synthesis supplies receiver and admissibility requirements. Frozen V1 canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636; https://branch-mathematics-bm.github.io/branch-mathematics.html. Native comparison: MIT 18.330 Chapter 5, https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/a9d2bd9be098f0ada172af40379a17cc_MIT18_330S12_Chapter5.pdf and MIT 18.336 Steven G. Johnson course, https://math.mit.edu/~stevenj/18.336/. Standard matrix exponential and Euler stability are not new mathematics.

## 1. Native finite graph and weighted conservation
Let n finite nodes with real states x_i, positive constant capacities c_i, symmetric nonnegative conductances w_ij=w_ji (w_ii=0). C=diag(c_i), d_i=sum_j w_ij, L=diag(d_i)-W. Assume closed boundaries, no sources, no changing coefficients; x is a temperature or concentration coordinate under this linear exchange law. Native pair flux incoming to i from j is w_ij(x_j-x_i); each edge contributes opposite flux to j. Thus C x'=-Lx, A=C^-1 L. Summing pair fluxes gives 1^T C x'=0, so weighted total conserved. For thermal example total heat content relative to reference is proportional to 1^T C x; E=x^T Cx is instead a quadratic dispersion norm, not physical thermodynamic energy. Differentiate E: E'=-2x^T Lx=-2 sum_{i<j}w_ij(x_i-x_j)^2≤0. The identity follows by expanding squared differences: each diagonal term d_i x_i² and symmetric cross term -2w_ij x_i x_j. L symmetric PSD; A similar to S=C^-1/2 L C^-1/2 symmetric PSD. Kernel is vectors constant on connected components, by zero squared differences. For connected graph, limiting constant equals weighted mean (spectral proof since all other eigenvalues positive); disconnected components each retain separate weighted means. This is a declared exchange model, not universal heat transport or SHGD.

## 2. Exact positive continuous flow
x(t)=exp(-t A)x(0). For d=max_i d_i/c_i>0, P=I-A/d is nonnegative row-stochastic, 1^T C P=1^T C. Since I and P commute,
exp(-tA)=e^(-dt) sum_{k>=0} (dt)^k P^k/k!, t>=0.
All scalar coefficients nonnegative summing to one, and each P^k preserves nonnegative cone, constants and weighted total. Thus the exact flow preserves maximum/minimum and convex interval constraints. If d=0 all weights vanish, flow identity. In finite precision the infinite sum needs a truncation/rounding bound; exact positivity is not proof of an arbitrary compiled approximation. A partial sum terms k<=K has omitted operator infinity-norm equal to Poisson tail 1-e^-dt sum_{k=0}^K(dt)^k/k! because P powers have row sums one; this exact tail bound is a computable error contract. No implicit normalization of truncated weights.

## 3. Forward Euler: conservation, positivity and norm stability not equivalent
E_h=I-hA, h>=0. 1^T C E_h=1^T C; row sums one even if some coefficients negative. Off-diagonal entries nonnegative, diagonal 1-h d_i/c_i. E_h maps every nonnegative input to nonnegative iff all matrix entries nonnegative (test each unit vector), equivalent to h<=1/d for d>0, or any h if no edges. C-norm contraction iff spectral multipliers 1-h lambda have absolute value <=1, with lambda eigenvalues of S; equivalent to h<=2/lambda_max for lambda_max>0. A finite exact gate for all rational inputs: 2C-hL PSD (congruence with 2I-hS). Equivalently C-E_h^T C E_h PSD: expand, congruence gives eigenvalues h lambda(2-h lambda), nonnegative for all eigenvalues; at h=0 both gates true. Boundary h=2/lambda_max is only nonexpansive, not convergence to equilibrium in that mode. Positivity implies contraction (weighted Jensen, with row stochastic E and C-weighted total) but not vice versa. Example unit capacity three-node complete graph each weight 1: d=2, lambda_max=3, h=3/5. E diagonal -1/5, off-diagonal 3/5; positive vector e1 gives negative first coordinate, but weighted norms contract on all nonconstant modes by |1-9/5|=4/5. Thus a receipt preserving total and norm may still leave the admissible cone. At h=1 on this graph, multiplier -2 increases norm, yet total still conserved. Numerical step law is independent of the exact continuous law.

## 4. Backward Euler and accuracy
U_h=(I+hA)^-1, or solve (C+hL)y=Cx. For h>=0, C+hL symmetric positive definite, hence invertible. At minimum component y_i, (L y)_i=sum w_ij(y_i-y_j)<=0, so c_i x_i=c_i y_i+h(L y)_i<=c_i y_i; x_i>=0 implies y_i>=0. Consequently nonnegative input -> nonnegative y; U_h 1=1 and weighted total conserved from left multiplying by 1^T. S spectral factors 1/(1+h lambda) in (0,1] prove weighted contraction, for any h>=0. Does not imply arbitrarily large h is accurate.
For scalar k>=0, exact decay e^-z, z=hk, forward factor 1-z, backward factor 1/(1+z). Integral Taylor remainder gives 0<=e^-z-(1-z)<=z²/2 for all z>=0 (e^-t<=1). Also e^z>=1+z hence backward factor >=e^-z; using e^-z>=1-z gives backward error <=z²/(1+z)<=z². Apply by S spectral theorem: one-step C-induced operator norm errors <= h² lambda_max²/2 for Euler, <= h² lambda_max² for backward. For N same steps, when both evolution factors nonexpansive (Euler h lambda_max<=2), telescoping difference U^N-V^N is sum of N single-step errors multiplied by contractions; at T=Nh, global <= T h lambda_max²/2 or T h lambda_max². Coefficients and dimensions constant, exact arithmetic, error bound conservative and distinct from stability. Example k=1 and h=1: Euler 0, backward 1/2, true e^-1; both stable, neither exact. Roundoff and integration with external sources require additional analysis.

## 5. Exact weighted-average Branches and forced closure
Partition nodes into nonempty blocks G_k, mass m_k=sum_{i∈G_k} c_i. Receiver R maps x to block averages (Rx)_k=sum_{i∈G_k}c_i x_i/m_k. R surjective. For x'=-Ax, autonomous linear evolution of receipt exists iff ker R subset ker RA iff RA=F R. Necessity follows by differentiating two states of same receipt at t=0; sufficiency by applying R to ODE giving y'=-Fy, unique solution. Eq uses known native carrier all real states, or interior-positive differences enough.
Define rate r_{i→l}=sum_{j∈G_l} w_ij/c_i for i∈G_k, l≠k. Coarse closure iff for each fixed pair k≠l this rate is the same for every i∈G_k. Derive: column i of RA at row l≠k is -sum_{j∈G_l}w_ji/m_l; column i of F R equals F_lk c_i/m_k. Thus ratio after dividing by c_i constant equivalent to the rate condition. Diagonal row k follows from mass balance (m^T RA=1^T C A=0) and off-diagonals. Let W_kl=sum_{i∈G_k,j∈G_l}w_ij; F=diag(m)^-1 L_coarse, W symmetric. For block k varying i, if rates constant r_kl, W_kl=m_k r_kl; actual derivative agrees with coarse matrix by previous columns. Native receiver law retains mass and positivity; reduced state is not automatically exact for per-node temperatures or quadratic norm, since hidden within-block differences change those tasks. A nonconstant rate supplies an immediate witness h=e_i/c_i-e_j/c_j with Rh=0 but RA h ≠0 for measured block l. A positive state pair can be formed by adding a sufficiently large uniform interior vector. E.g. nodes 1,2 in block A capacities 1,2, node3 in B; w13=1,w23=2 gives rates equal 1 and exact average closure; w23=1 gives rates 1,1/2 and fails. Native total edge weight alone cannot repair failed closure.

## 6. Exact closure across numerical and continuous execution
For any nonzero h>0, R E_h=G R iff RA=F R (subtract R and divide by -h). Implicit equivalence: if R U_h=G R, then R surjective and U_h invertible imply G surjective/invertible, so R(I+hA)=G^-1 R and RA=(G^-1-I)R/h. Other direction follows from R(I+hA)=(I+hF)R, and F is the induced linear action on quotient so its eigenvalues are a subset of those of A (basis of ker R extended), hence invertibility. For exact sampled flow at any t>0, exp(-t A) is diagonalizable with distinct spectral values e^-tλ for distinct real eigenvalues λ. There is a real interpolation polynomial p on this finite spectral set with p(e^-tλ)=λ, so A=p(exp(-tA)). Thus ker R invariant under one sampled map iff invariant under A, because matrix polynomials preserve invariant subspaces. The reverse uses exponential series. Hypothesis matters: general rotation generator A in 2D with exp(-2π A)=I can hide mixing at one sample (one-coordinate receipt not autonomously valid for intermediate times). Zero time hides all mixing. Under exact closure all three reduced evolutions use F (Euler, backward, exponential); stability/admissibility of native and reduced steps must still be judged for whichever state/task the Passport admits. This is a BM construction gate synthesized from standard invariant-subspace mathematics, not a claim of originating it.

## 7. Independent verification
All 2–3 node graphs with w∈{0,1,2}; four nodes all unweighted plus deterministic every-17th weighted cases including weight2. Every c_i in {1,2}; 1,892 graph/capacity fixtures. Eight h in {0,1/8,1/4,1/2,3/5,1,2,4}; exact integers scaled by denominator. Direct pair-edge flow and quadratic derivative for all binary native states. Explicit positivity checks all matrix entries independently from bound, conservation from column sums, exact energy contraction via ALL principal minors of C-E^T C E compared with spectral gate 2C-hL. Implicit adjugate inverse multiplied back by literal integer coefficient matrix; all principal minors of contraction form, positivity, weighted mass, constants. Uniformization positivity/row sums and weighted stationarity, first four powers checked, not approximation of transcendental flow. All label-free partitions generated, compare per-node rates with native difference vectors; explicit and implicit at h=1/2 checked separately; coarse matrix coefficients verify exact mass-weighted identity. 1,025 stable-but-nonpositive steps, 6,616 unstable yet conserving, 6,449 closed vs19,615 nonclosed partitions. strictCapacity counts unequal-capacity fixtures where unit-capacity positivity test differs, not an error in true model. No numerical rounding claims, practical speed claims, PDE continuum convergence or physical observational inference. Proof applies beyond enumerated values within stated assumptions. Two identical full deterministic replay runs, then saved code replay.

## Runnable program
node replay.js or node replay.js --full. Full ASCII output 7758533 bytes, 41200 rows. Input fixtures embedded, exact BigInt output encoded decimal strings.

```js
// Run 514: exact weighted diffusion and numerical receivers; node replay.js --full.
const full=process.argv.includes("--full"), rows=[], counts={networks:0,steps:0,psdMinors:0,positivity:0,conservation:0,implicit:0,edge:0,partitions:0,partitionPairs:0,closure:0,uniformization:0,uniformPower:0,stepClosure:0};
let positive=0,stable=0,stableNonpositive=0,unstable=0,closed=0,nonclosed=0,strictCapacity=0;
function ok(a,b){if(!a)throw Error(b)}
function emit(x){if(full)rows.push(x)}
const range=n=>Array.from({length:n},(_,i)=>i);
const mat=(n,m,f)=>range(n).map(i=>range(m).map(j=>f(i,j)));
const sum=a=>a.reduce((x,y)=>x+y,0n);
const mul=(A,B)=>mat(A.length,B[0].length,(i,j)=>sum(A[i].map((x,k)=>x*B[k][j])));
const tr=A=>mat(A[0].length,A.length,(i,j)=>A[j][i]);
const eye=n=>mat(n,n,(i,j)=>BigInt(i===j));
const eq=(a,b)=>JSON.stringify(a,(_,x)=>typeof x==="bigint"?String(x):x)===JSON.stringify(b,(_,x)=>typeof x==="bigint"?String(x):x);
const jmat=A=>A.map(x=>x.map(String));
function det(A){let n=A.length;if(n===0)return 1n;if(n===1)return A[0][0];return sum(A[0].map((v,j)=>v*BigInt(j%2?-1:1)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
function psd(A){let n=A.length,mins=[];for(let mask=1;mask<(1<<n);mask++){let I=range(n).filter(i=>(mask>>i)&1);mins.push(det(I.map(i=>I.map(j=>A[i][j]))));counts.psdMinors++}return mins.every(x=>x>=0n)}
function adj(A){let n=A.length;return mat(n,n,(i,j)=>BigInt((i+j)%2?-1:1)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i))))}
function* words(a,n){if(!n){yield [];return}for(let w of words(a,n-1))for(let x of a)yield [...w,x]}
function* partitions(n){function* go(a){if(a.length===n){yield a;return}for(let i=0;i<=Math.max(...a)+1;i++)yield*go([...a,i])}yield*go([0])}
function fixtures(n){let m=n*(n-1)/2;return n<4?[...words([0,1,2],m)]:[...words([0,1],m),...[...words([0,1,2],m)].filter((w,i)=>i%17===0&&w.includes(2))]}
let steps=[[0,1],[1,8],[1,4],[1,2],[3,5],[1,1],[2,1],[4,1]];
for(let n=2;n<=4;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let w of fixtures(n))for(let c0 of words([1,2],n)){
  let c=c0.map(BigInt),D=c.reduce((a,b)=>a*b,1n),W=mat(n,n,()=>0n);
  edges.forEach(([i,j],k)=>W[i][j]=W[j][i]=BigInt(w[k]));
  let deg=W.map(sum),L=mat(n,n,(i,j)=>i===j?deg[i]:-W[i][j]),C=mat(n,n,(i,j)=>i===j?c[i]:0n);
  // B = D C^-1 L (integer). Native edge flow gives independent reference.
  let B=mat(n,n,(i,j)=>(D/c[i])*L[i][j]);
  ok(B.every(r=>sum(r)===0n)&&range(n).every(j=>sum(range(n).map(i=>c[i]*B[i][j]))===0n),"generator");
  counts.networks++;
  for(let x0 of words([0,1],n)){
   let x=x0.map(BigInt), flow=range(n).map(()=>0n),energy=0n;
   edges.forEach(([i,j],k)=>{let f=BigInt(w[k])*(x[j]-x[i]);flow[i]+=f;flow[j]-=f;energy+=BigInt(w[k])*(x[j]-x[i])**2n});
   ok(eq(flow,range(n).map(i=>-sum(L[i].map((v,j)=>v*x[j])))),"edge flow");
   ok(sum(flow.map((f,i)=>x[i]*f))===-energy,"energy");counts.edge++;
  }
  let d=deg.reduce((a,b,i)=>{let z=deg[i]*(D/c[i]);return z>a?z:a},0n);
  if(d){let P=mat(n,n,(i,j)=>d*BigInt(i===j)-B[i][j]);ok(P.every(r=>r.every(x=>x>=0n)&&sum(r)===d),"uniform stochastic");ok(range(n).every(j=>sum(range(n).map(i=>c[i]*P[i][j]))===d*c[j]),"uniform conservation");counts.uniformization++;
   let M=eye(n),den=1n;for(let k=1;k<=4;k++){M=mul(M,P);den*=d;ok(M.every(r=>r.every(x=>x>=0n)&&sum(r)===den),"uniform powers");counts.uniformPower++}
  }
  let H0=mat(n,n,(i,j)=>2n*C[i][j]+L[i][j]),U0=mul(adj(H0),mat(n,n,(i,j)=>2n*C[i][j]));
  let E0=mat(n,n,(i,j)=>2n*D*BigInt(i===j)-B[i][j]);
  for(let g of partitions(n)){
   let m=Math.max(...g)+1,cap=range(m).map(k=>sum(c.filter((_,i)=>g[i]===k))),R=mat(m,n,(k,i)=>g[i]===k?c[i]:0n),RB=mul(R,B);
   let closedRate=true, literal=true, witness=null;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j]){
    for(let k=0;k<m;k++)if(k!==g[i]){
     let si=sum(W[i].filter((_,l)=>g[l]===k)),sj=sum(W[j].filter((_,l)=>g[l]===k));
     if(si*c[j]!==sj*c[i])closedRate=false;
    }
    for(let k=0;k<m;k++){if(RB[k][i]*c[j]!==RB[k][j]*c[i]){literal=false;if(!witness)witness=[i,j,k,String(RB[k][i]*c[j]-RB[k][j]*c[i])]}counts.partitionPairs++}
   }
   ok(closedRate===literal,"partition iff");counts.partitions++;
   for(let M of [E0,U0]){let RM=mul(R,M),test=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j])for(let k=0;k<m;k++)if(RM[k][i]*c[j]!==RM[k][j]*c[i])test=false;ok(test===literal,"nonzero step closure");counts.stepClosure++}
   if(literal){
    closed++;let coarse=mat(m,m,(k,l)=>sum(W.flatMap((r,i)=>g[i]===k?r.filter((_,j)=>g[j]===l):[])));
    // Coarse L and exact intertwining on average (fraction-free).
    for(let k=0;k<m;k++)for(let j=0;j<n;j++){let l=g[j],q=k===l?sum(coarse[k].filter((_,z)=>z!==k)):-coarse[k][l];
     ok(RB[k][j]*cap[l]===D*q*c[j],"coarse generator");counts.closure++}
   }else nonclosed++;
   emit({kind:"partition",n,w,c:c0,g,closed:literal,witness});
  }
  for(let [p0,q0] of steps){
   let p=BigInt(p0),q=BigInt(q0),s=q*D,E=mat(n,n,(i,j)=>s*BigInt(i===j)-p*B[i][j]);
   let predPos=range(n).every(i=>p*deg[i]<=q*c[i]),actualPos=E.every(r=>r.every(x=>x>=0n));
   ok(predPos===actualPos,"explicit positive");counts.positivity++;if(actualPos)positive++;
   ok(range(n).every(j=>sum(range(n).map(i=>c[i]*E[i][j]))===s*c[j]),"explicit mass");counts.conservation++;
   let K=mat(n,n,(i,j)=>2n*q*C[i][j]-p*L[i][j]),ETE=mul(mul(tr(E),C),E),Q=mat(n,n,(i,j)=>s*s*C[i][j]-ETE[i][j]);
   let predStable=psd(K), actualStable=psd(Q);ok(predStable===actualStable,"spectral gate");
   if(actualStable){stable++;if(!actualPos)stableNonpositive++}else unstable++;
   if(c0.some(x=>x!==c0[0])&&actualPos!==deg.every(x=>p*x<=q))strictCapacity++;
   // Backward Euler: (q C+p L) y=q C x. Verify adjugate independently by matrix product.
   let H=mat(n,n,(i,j)=>q*C[i][j]+p*L[i][j]),den=det(H);ok(den>0n,"implicit SPD");
   let U=mul(adj(H),mat(n,n,(i,j)=>q*C[i][j]));
   let HU=mul(H,U);
   ok(eq(HU,mat(n,n,(i,j)=>den*q*C[i][j])),"implicit equation");
   ok(U.every(r=>r.every(x=>x>=0n)&&sum(r)===den),"implicit positivity");
   ok(range(n).every(j=>sum(range(n).map(i=>c[i]*U[i][j]))===den*c[j]),"implicit conservation");
   let UTCU=mul(mul(tr(U),C),U);ok(psd(mat(n,n,(i,j)=>den*den*C[i][j]-UTCU[i][j])),"implicit contraction");
   counts.implicit++;counts.steps++;
   emit({kind:"step",n,w,c:c0,h:[p0,q0],explicit:{den:String(s),numer:jmat(E),positive:actualPos,stable:actualStable},implicit:{den:String(den),numer:jmat(U)}});
  }
 }
}
console.log(JSON.stringify({run:514,counts,summary:{positive,stable,stableNonpositive,unstable,closed,nonclosed,strictCapacity},...(full?{rows}:{})}));
```

```json
{"run":514,"counts":{"networks":1892,"steps":15136,"psdMinors":636192,"positivity":15136,"conservation":15136,"implicit":15136,"edge":28400,"partitions":26064,"partitionPairs":101796,"closure":61832,"uniformization":1864,"uniformPower":7456,"stepClosure":52128},"summary":{"positive":7495,"stable":8520,"stableNonpositive":1025,"unstable":6616,"closed":6449,"nonclosed":19615,"strictCapacity":668}}
```
