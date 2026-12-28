# Run 515 — Dimensions, unit orbits and mixed-degree typed Trees
UTC 2026-12-28 02:00. Priority 01A, equation handbook 0.8.
Why: physical equations must remain meaningful under changes of units. Derive what unit constraints force about Branches, what remains arbitrary, and how real quadratic Branches can form a cubic Tree without violating dimensions. BM architecture source Frozen V1 canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html. Established dimensional analysis: E. Buckingham, Phys. Rev. 4, 345–376 (1914), https://doi.org/10.1103/PhysRev.4.345; NIST SI SP 330 §2 https://www.nist.gov/pml/special-publication-330/sp-330-section-2. No claim to originate Buckingham Pi or physical unit systems. BM uses the orbit quotient and typed admissibility to select lawful receiver contracts; a dimensionally valid guess is not a derived physical law.

## 1. Unit action and complete invariants
Pick k independent multiplicative base dimensions (e.g. length, mass, time, electric current). Assign each of n strictly positive quantities column d_i of D∈Q^{k×n} (rational powers allowed). Choose convention u∈R^k representing log numeric rescaling factors (opposite sign if using physical unit sizes instead). x_i↦x_i exp(d_i^T u). Writing z=log x componentwise gives z↦z+D^T u. These are changes of coordinates describing the same quantities, not physical changes to the system.
Let rank D=r and choose a basis v_1,…,v_{n−r} of ker D. Define Pi_j(x)=exp(v_j^T log x)=product_i x_i^{v_{ji}}. Then Pi invariant since v_j^T D^T=0. If all Pi_j(x)=Pi_j(y), log y−log x orthogonal to ker D, hence in im D^T by finite-dimensional orthogonality; there exists u taking x to y. Conversely unit-related inputs have identical Pi. These products are complete independent invariants of the positive orthant under the whole unit group. They are a quotient, not a representation of all raw numbers: a unit-dependent task such as the numerical value in metres needs a reference scale.
Every unit-invariant task T factors uniquely through Pi on its full image: define T_bar(Pi(x))=T(x), well-defined because fibres are precisely orbits. In fact Pi ranges over the full positive orthant of dimension n−r: matrix V with rows v_j has full row rank, so any desired log Pi reachable. If a smooth receipt and smooth decoder must recover all Pi, derivative rank n−r of Pi (diag factors times V times diag 1/x) gives receipt carrier dimension at least n−r, attained by Pi. This is a regular dimension bound, not bits, and not a lower bound for arbitrary discontinuous label encoders. If only one invariant task is needed fewer may suffice. Restricted domains, missing or fixed variables and additional symmetries can reduce required information.

For rational-valued dimension entries choose rational nullspace basis by rational elimination; scale each basis vector by common denominator to obtain integer monomials. This basis spans real kernel, which is enough for positive ordinary unit orbit completeness. It need not generate the entire integer kernel as a Z-lattice. No lattice-basis or integral coding optimality is claimed.

## 2. Dimensionful output and impossibility
A scalar map f(x) with dimension vector d_y must be equivariant: f(x⊙exp(D^T u))=exp(d_y^T u) f(x) on the whole positive domain. If Da=d_y has solution a, define m_a(x)=product x_i^{a_i}>0, with same output rescaling. Ratio f/m_a invariant for all u, hence
f(x)=m_a(x) F(Pi(x)).
Conversely every such F (real-valued allowed) is equivariant. If a' alternative, a'−a lies in ker D so the two prefactors differ only by an invariant monomial, absorbable into F. If d_y not in im D, take u∈ker D^T with d_y^T u≠0. This rescaling leaves every x unchanged but multiplies f by factor≠1, forcing f(x)=0 for every x. Thus a nonzero output of that dimension is impossible from those variables and assumptions alone. Add a missing dimensionful scale/constant as an explicit variable, or admit no such nonzero law. An implicit fixed dimensionful constant that changes units is not a dimensionless coefficient.
Example: input only length l, desired time t. D=(1,0)^T cannot generate (0,1)^T. A nonzero time prediction requires a further quantity, e.g. speed v with dimension L T^-1, admitting t=l/v times an unknown dimensionless constant. Dimensional feasibility does not establish that constant or mechanism.

## 3. Typed polynomial interactions, cancellation, and mixed degrees
For polynomial P(x)=Σ_α c_α x^α in positive inputs, first collect identical exponent vectors; coefficients fixed dimensionless reals. Under unit rescale, monomial x^α multiplied by exp((Dα)^T u). Polynomial equivariant of dimension d_y iff every surviving nonzero coefficient has Dα=d_y. Sufficiency termwise. Necessity: for fixed u, subtract target-scaled polynomial; equality for all x in open positive orthant implies each coefficient c_α(exp((Dα)^T u)−exp(d_y^T u)) is zero by independence of distinct monomials. Vary u to force Dα=d_y. Zero polynomial vacuously equivariant for all d_y, but is not a nonzero measurement. Dimensionful coefficients must be supplied as dimensions in their own right, so d_c+Dα=d_y; formally add coefficient quantities to the input. Numeric cancellation can remove an algebraic monomial after collection; it does not establish that physically different typed quantities may be added or that a law holds outside its domain. Equal dimensions are required for addition of physical scalars but not sufficient to establish same quantity type, semantic role or coordinate system (energy and torque share dimension yet are different).
Reconcile Run 510 mixed degree result with unit safety. If x dimension length and a another length, B1=x²+ax and B2=x² are lawful quadratic Branches in x (a fixed physical parameter, transformed when changing units), both area dimension. Their quadratic outer Tree is T=B1²−B2²=2a x³+a²x², exactly cubic in x for nonzero a, and both terms have dimension L^4. Example x=3 m, a=2 m: B1=15 m², B2=9 m², T=144 m⁴. Compute in cm x=300,a=200: B1=150000 cm²,B2=90000 cm², T=14,400,000,000 cm⁴, same quantity. Without a, expression x²+x combines unlike dimensions for dimensionful x, unless x is a normalized dimensionless coordinate. This does not contradict the algebraic degree theorem: degree in x and dimension under joint unit action are different invariants. No forced polynomial degree merely because dimension is specified.

## 4. Native scaling examples
(a) Pendulum idealized law with length l, gravitational acceleration g, dimensionless angle θ0, period T. Dimension equations D a=d_T force a_l=1/2,a_g=−1/2. Hence T=√(l/g)F(θ0), assuming no missing dimensions or other variables and fixed remaining controls. Native small-angle ideal simple pendulum equation θ''+(g/l)θ=0 derives T=2π√(l/g) for nonzero oscillation amplitude in the linear approximation; 2π is not forced by units. Larger angle yields different F determined by the nonlinear equation. No actual pendulum calibration implied.
(b) Cylinder radius r, height h, volume V. r,h both dimension L, so V=r³ F(h/r). Native circular cross-section area πr² and constant section along axis yield F(s)=πs; units alone cannot distinguish a cylinder from a cone or other shape.
(c) First-order RC circuit: resistance dimension M L² T^-3 I^-2, capacitance M^-1 L^-2 T^4 I², product has T dimension. Rank of the two columns two, so time-scale built solely from R,C is proportional to RC. For native ideal capacitor discharge dq/dt=−q/(RC), q(t)=q0 exp[−t/(RC)]. Rescale q/q0 and t/(RC), dimensionless normalized ODE du/dτ=−u. This is the assumed ideal passive circuit model, not dimensional analysis proving the equation. Extra leakage, nonlinear devices or applied sources change it.
(d) Heat equation ∂T/∂t=κ ∂²T/∂x² (one-dimensional constant diffusivity). Pick length scale L0, temperature difference ΔT>0, reference T0, τ=κt/L0², ξ=x/L0, u=(T−T0)/ΔT. Chain rule gives ∂u/∂τ=∂²u/∂ξ² with appropriately transformed initial/boundary conditions. Equal dimensionless groups permit similarity only under same dimensionless native equations and conditions. Changing the units is not making a physically similar new experiment. Absolute Celsius is an affine offset, not a directly rescalable positive absolute temperature; thermodynamic T in kelvins or properly defined temperature intervals needed, and ratios of Celsius readings generally wrong. For zero or signed variables, separate sign/zero support strata; log not defined at zero and fractional exponents need actual domains. For vector quantities, transformation of axes is another independent typed obligation.

## 5. Exact finite verification
985 matrices: all 729 two-by-three entries in {-1,0,1} and 256 seeded three-by-four cases, including rank defects. RREF with exact reduced rational pairs vs independent all-minor determinant rank; integral nullspace vectors checked for rank and exact annihilation. Orbit acceptance for 114,165 integer log-difference fixtures compared with augmented row rank. 23,640 paired two-prime exponent witnesses and explicit unit rescalings: x_i=2^a_i 3^b_i, scaled by integer prime exponents of base factors. Since integer/rational powers of 2 and 3 are multiplicatively independent, equality of each integral nullspace monomial is exact exponent equality separately for both primes. Independent rank membership for each exponent difference agrees; general real orbit claim from proof, not this finite test. 50,225 output dimensions, rank augmented by output vs rational elimination; 40,821 feasible, 9,404 impossible. For feasible exponent vector a/q, exact Da=q d_y and powered rescaling checked in 262,084 tests (no floating logs).
59,049 degree≤2 polynomial contracts across all 81 two-by-two integer dimension matrices with entries {-1,0,1}; all 729 coefficient vectors in {-1,0,1}^6, deterministic output choice. Gate compared to actual scaled polynomial at nine positive integer inputs for each of two unit bases (1,062,882 direct comparisons), all values exact safe integers after clearing powers of 2. The finite grid is a valid polynomial identity check here because degree at most two separately and three distinct samples per coordinate; scaling by factor two separates integer dimensions on each base. 470 pass including 81 all-zero polynomials, 58,579 fail. No estimated physical constants, no data fitting, no bit-width or global dimension lower bound beyond smooth invariant task assumptions. Program produces raw generated input and exact outputs; two full runs and saved replay match.

## Replay
node replay.js or node replay.js --full. Raw 12436494 ASCII bytes including newline, 133899 records. Embedded deterministic fixtures.

```js
// Run 515: exact dimensional quotient, typed polynomial and scaling replay.
const full=process.argv.includes("--full"),rows=[],count={matrices:0,rank:0,kernel:0,orbit:0,primePairs:0,rescales:0,output:0,outputScale:0,poly:0,polyEval:0};
let feasible=0,infeasible=0,polyPass=0,polyFail=0,zero=0,rankCounts={};
const ok=(b,m)=>{if(!b)throw Error(m)},emit=x=>{if(full)rows.push(x)};
const rg=n=>Array.from({length:n},(_,i)=>i),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),tr=A=>rg(A[0].length).map(j=>A.map(r=>r[j]));
function* words(a,n){if(!n){yield [];return}for(let w of words(a,n-1))for(let x of a)yield [...w,x]}
function* comb(n,k,i=0,a=[]){if(!k){yield a;return}for(let j=i;j<=n-k;j++)yield*comb(n,k-1,j+1,[...a,j])}
function det(M){if(!M.length)return 1;return M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0)}
function rank(A){for(let k=Math.min(A.length,A[0].length);k>0;k--)for(let I of comb(A.length,k))for(let J of comb(A[0].length,k))if(det(I.map(i=>J.map(j=>A[i][j])))!==0)return k;return 0}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function rat(a,b=1){if(b<0){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function sub(a,b){return rat(a[0]*b[1]-a[1]*b[0],a[1]*b[1])}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function rref(A,col=A[0].length){let M=A.map(r=>r.map(x=>rat(x))),p=[],i=0;for(let j=0;j<col&&i<M.length;j++){let k=M.findIndex((r,k)=>k>=i&&r[j][0]);if(k<0)continue;[M[i],M[k]]=[M[k],M[i]];let x=M[i][j];M[i]=M[i].map(z=>div(z,x));for(let l=0;l<M.length;l++)if(l!==i){let v=M[l][j];M[l]=M[l].map((z,m)=>sub(z,mul(v,M[i][m])))}p.push(j);i++}return [M,p]}
function integral(v){let den=v.reduce((a,b)=>a*b[1]/gcd(a,b[1]),1);return [v.map(x=>x[0]*(den/x[1])),den]}
function kernel(D){let [M,p]=rref(D),n=D[0].length;return [p,rg(n).filter(j=>!p.includes(j)).map(j=>{let v=rg(n).map(i=>rat(+(i===j)));p.forEach((i,k)=>v[i]=rat(-M[k][j][0],M[k][j][1]));return integral(v)[0]})]}
function solve(D,y){let n=D[0].length,[M,p]=rref(D.map((r,i)=>[...r,y[i]]),n);if(M.some(r=>r.slice(0,n).every(x=>!x[0])&&r[n][0]))return null;let v=rg(n).map(()=>rat(0));p.forEach((j,i)=>v[j]=M[i][n]);return integral(v)}
let seed=515;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let Ds=[...words([-1,0,1],6)].map(w=>[w.slice(0,3),w.slice(3)]);
for(let i=0;i<256;i++){let D=rg(3).map(()=>rg(4).map(()=>rnd()%5-2));if(i%4===0)D[2]=D[0].map((x,j)=>x-D[1][j]);Ds.push(D)}
for(let D of Ds){
 let k=D.length,n=D[0].length,[p,V]=kernel(D),r=rank(D);ok(r===p.length&&V.length===n-r,"rank/nullity");count.matrices++;count.rank++;rankCounts[r]=(rankCounts[r]??0)+1;
 if(V.length)ok(rank(V)===V.length,"kernel independent");
 for(let v of V){ok(D.every(a=>dot(a,v)===0),"kernel");count.kernel++}
 let T=[...words([-2,-1,0,1,2],n)].filter((_,i)=>n===3||i%7===0),accepted=0;
 for(let d of T){let a=V.every(v=>dot(v,d)===0),b=rank([...D,d])===r;ok(a===b,"orbit");if(a)accepted++;count.orbit++}
 // Two-prime log coordinates. Since rational powers of distinct primes are independent, test each exponent using row rank.
 for(let j=0;j<24;j++){
  let a=rg(n).map(()=>rnd()%5-2),b=rg(n).map(()=>rnd()%5-2),u=rg(k).map(()=>rnd()%5-2),v=rg(k).map(()=>rnd()%5-2);
  let A=a.map((z,i)=>z+dot(tr(D)[i],u)),B=b.map((z,i)=>z+dot(tr(D)[i],v));
  let sa=V.map(x=>[dot(x,a),dot(x,b)]),sb=V.map(x=>[dot(x,A),dot(x,B)]);ok(JSON.stringify(sa)===JSON.stringify(sb),"actual rescale");count.rescales++;
  let c=rg(n).map(()=>rnd()%5-2),d=rg(n).map(()=>rnd()%5-2);
  if(j%3===0){c=A;d=B}
  let dc=c.map((z,i)=>z-a[i]),dd=d.map((z,i)=>z-b[i]),same=V.every(x=>dot(x,dc)===0&&dot(x,dd)===0);
  ok(same===(rank([...D,dc])===r&&rank([...D,dd])===r),"prime orbit");count.primePairs++;
  emit({kind:"prime",D,a,b,c,d,receipt:sa,same});
 }
 for(let y of words([-2,-1,0,1,2],k)){
  let s=solve(D,y),f=rank(D.map((a,i)=>[...a,y[i]]))===r;ok(!!s===f,"output feasibility");count.output++;
  if(s){feasible++;let [a,q]=s;ok(D.every((v,i)=>dot(v,a)===q*y[i]),"output exponents");
   for(let u of words([-1,1],k)){let x=tr(D).map(v=>dot(v,u));ok(dot(a,x)===q*dot(y,u),"powered equivariance");count.outputScale++}
  }else infeasible++;
  emit({kind:"output",D,y,exponents:s});
 }
 emit({kind:"matrix",D,rank:r,kernel:V,orbitFixtures:T.length,accepted});
}
// Polynomial over 2 positive variables, degree <=2, dimensionless coefficients.
// Scale each base by 2. Compare direct polynomial evaluations after rescale, cleared by 2^8.
let mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],coeffs=[...words([-1,0,1],6)];
function pow2(z){ok(z>=0,"nonnegative shift");return 2**z}
for(let w of words([-1,0,1],4)){
 let D=[w.slice(0,2),w.slice(2)],weights=mons.map(a=>D.map(r=>dot(r,a)));
 for(let i=0;i<coeffs.length;i++){
  let c=coeffs[i],y=i%3===0?weights[i%6]:[i%5-2,Math.floor(i/5)%5-2],isZero=c.every(x=>!x),gate=c.every((x,j)=>!x||weights[j].every((z,k)=>z===y[k])),literal=true;
  for(let l=0;l<2;l++)for(let x of [1,2,3])for(let z of [1,2,3]){
   let vals=mons.map(([a,b])=>x**a*z**b),lhs=c.reduce((s,v,j)=>s+v*vals[j]*pow2(8+weights[j][l]),0),rhs=c.reduce((s,v,j)=>s+v*vals[j],0)*pow2(8+y[l]);if(lhs!==rhs)literal=false;count.polyEval++;
  }
  ok(gate===literal,"polynomial grading");count.poly++;if(gate)polyPass++;else polyFail++;if(isZero)zero++;
  emit({kind:"poly",D,c,y,gate});
 }
}
console.log(JSON.stringify({run:515,count,rankCounts,feasible,infeasible,polyPass,polyFail,zero,...(full?{rows}:{})}));
```

```json
{"run":515,"count":{"matrices":985,"rank":985,"kernel":1160,"orbit":114165,"primePairs":23640,"rescales":23640,"output":50225,"outputScale":262084,"poly":59049,"polyEval":1062882},"rankCounts":{"0":1,"1":104,"2":693,"3":187},"feasible":40821,"infeasible":9404,"polyPass":470,"polyFail":58579,"zero":81}
```
