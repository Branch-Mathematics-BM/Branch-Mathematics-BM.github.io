# Run 594 — Fourth exterior moment: sharp finite-aperture Gauss–Radau receiver

Date: 2026-12-29 UTC. Status: analytic proof, exact rational replay and separately labeled numerical tests. Conventional spherical isotropic Abel/Jeans stress completion. No new physical gravity law, no unused observations opened.

## Why and source
Runs 584, 588 and 591 derived successive sharp bounds for an unknown outer projected-stress profile when independent aperture-tail moments are available. Does the fourth observation force an unambiguous force, and how much freedom remains? We derive the exact admissibility of a fourth moment, its two simultaneous extremizing laws, and an explicit opposite-sign force pair that matches all four. The mathematical comparison is ordinary Gauss quadrature and interpolation, NIST DLMF §3.5 (https://dlmf.nist.gov/3.5); conventional spherical Jeans projection source Cappellari 2015 (https://arxiv.org/abs/1504.05533). This is a derived specialization to the declared receiver, not a novelty claim. Native SHGD field writer and physical evidence are separate.

## 1. Same matched aperture contract
Stationary nonrotating spherical isotropic tracer, known positive tracer density ν at evaluated inner radius, matched projected stress P(R)=2∫_R^∞ p_rad(r)r/√(r²−R²)dr, p_rad=νσ_r². Known nonincreasing aperture through radius A with P_A>0; monotone outer stress-drop probability μ at squared locations S∈[a,b], a=A², b=B² known and finite. For R>A, P(R)=P_A Pr(S>R²) with jumps allowed in the relaxed completion model. At h=r²<a the Abel-tail contribution is p_tail=P_A/π E(S−h)^−1/2, derivative p'_tail=P_A r/π E(S−h)^−3/2. Add the inversion of the known inner profile.

For k=1,2,3,4 the independent exterior moment is
  J_k=∫_A^B 2k R(R²−a)^{k−1}P(R)dR=P_A E(S−a)^k.
This follows by substituting z=R² and Tonelli over each nonnegative drop: ∫_a^S k(z−a)^{k−1} dz=(S−a)^k. J_k/P_A has units length^{2k}. Set X=(S−a)/(b−a), moments p=E X, q=E X², r₃=E X³, s=E X⁴; they are the normalized J_k. Here r₃ is not physical radius.

## 2. Fourth-moment feasibility: exact interval
Recall Run 591: 0≤p≤1, p²≤q≤p; for strict first-two moments, l₃=q²/p≤r₃≤u₃=q−(p−q)²/(1−p). If p=0 or 1, q=p² or q=p, the measure is uniquely point or endpoint mixture, so s=p⁴ for point and s=p for endpoint mixture. When strict first-two but r₃=l₃ or u₃ the unique two-node law is {0,q/p} or {y,1} where y=(p−q)/(1−p), with weights from mean; s=q³/p² for the former, or s=w_y y⁴+(1−w_y) with w_y=(1−p)/(1−y) for the latter. Violating prior feasibility rejects before applying interior formulas.

For strict first-three interior, V=q−p²>0. Let u=(p q−r₃)/V, v=(p r₃−q²)/V. Polynomial P₂=X²+uX+v is orthogonal to 1,X with respect to any law with first three moments. Consequently
  E P₂²=s+u r₃+v q=s−L≥0,
  L=−u r₃−v q=(q,r₃)[[1,p],[p,q]]^{-1}(q,r₃)^T.
For t=(q−r₃)/(p−q)∈(0,1), a second nonnegative square:
  E[X(1−X)(X−t)²]=r₃−s−(q−r₃)²/(p−q)=U−s≥0,
  U=r₃−(q−r₃)²/(p−q).
This proves necessity of L≤s≤U. Attainment: Run 591's Gaussian two-node law at the two interior roots of P₂ annihilates the first square, so its fourth moment is L; the Lobatto three-node law {0,t,1} annihilates the second square, so its fourth moment is U. The Gaussian law has positive weights at two distinct interior nodes, at least one not t, so the weighted square for U is strictly positive there. Thus L<U. Each equality law is unique by forced support and moment equations (weights uniquely determined by the Vandermonde linear system). Every intermediate s is realized by mixing the two laws with Lobatto weight (s−L)/(U−L), retaining first three moments. The exact interval therefore is sufficient, not merely a matrix necessary condition.

## 3. Left and right Gauss–Radau laws from four moments
Assume strict L<s<U in addition to prior strict inequalities. The above mixture provides at least three distinct positive support points for each weighted measure X dμ and (1−X)dμ: the two interior Gaussian nodes, and respectively the right or left endpoint of the Lobatto law. If the Lobatto interior node differs, it adds support. This witness can be used for all following existence proofs; all needed linear equations depend only on the measured moments.

Left polynomial P_L(z)=z²+u_L z+v_L is defined by
  r₃+u_L q+v_L p=0,  s+u_L r₃+v_L q=0.
It is monic orthogonal degree 2 for X dμ. The 2×2 Gram matrix of 1,z under that weight is positive definite since its positive support contains ≥3 distinct points. Thus a unique solution. Right polynomial P_R=z²+u_R z+v_R is monic orthogonal degree 2 for (1−X)dμ:
  (q−r₃)+u_R(p−q)+v_R(1−p)=0,
  (r₃−s)+u_R(q−r₃)+v_R(p−q)=0.
Similarly unique. For either weighted measure the monic orthogonal polynomial has two distinct roots in (0,1). Proof by sign changes: if fewer than two sign-changing roots inside (0,1), multiply the polynomial by the product of the corresponding distinct linear factors (degree≤1). Product has a constant sign throughout [0,1] and is nonzero on some positive support point because the polynomial itself has at most two roots and the support has at least three. Its integral cannot be zero, contradicting orthogonality to all degree≤1 polynomials. Therefore both roots are simple and interior.

Left node set N_L={0,x_L,y_L}, right N_R={x_R,y_R,1} with roots as above. For either triple of distinct nodes z_i, take the explicit weights
  w_i=E ℓ_i(X)=[q−(z_j+z_k)p+z_j z_k]/[(z_i−z_j)(z_i−z_k)]
where {i,j,k}={1,2,3}, ℓ_i is the degree-two Lagrange cardinal polynomial. These weights match every polynomial of degree≤2. For any polynomial degree≤4, divide by X P_L or (X−1)P_R respectively: quotient degree≤1, remainder degree≤2. Both the integral of the divisor times quotient and its node sum are zero by orthogonality and the chosen nodes. Hence this rule matches all moments through degree 4. Applying this exactness to ℓ_i² (degree4) shows w_i=E ℓ_i²>0, because the original witness law has more than two distinct support points. Sum weights1. We have constructive left and right probability laws, not assumptions about a physical galaxy.

## 4. Sharp simultaneous response envelopes
For K∈C⁵([0,1]) and K'''''<0, interpolate K by quartic H_L at node 0 and with value+first derivative at the two interior left nodes; H_R at node1 and with value+first derivative at right interior nodes. Five conditions uniquely define a degree≤4 polynomial because any homogeneous solution would have five zeros counting multiplicity. Repeated Rolle after subtracting an appropriate multiple of the nodal product gives the remainder:
  K(z)−H_L(z) = K'''''(ξ)/5! · z(z−x_L)²(z−y_L)² ≤0;
  K(z)−H_R(z) = K'''''(η)/5! · (z−1)(z−x_R)²(z−y_R)² ≥0.
Inequalities strict off the respective nodes. Their expectations depend only on first four moments, and at each matching Radau law equal its actual kernel expectation. Therefore
  E_R K ≤ E_μ K ≤ E_L K.
Each exact equality forces support on the corresponding node set and unique weights. Since the left law has positive mass at 0 and right at1 they differ, so the interval is strict. Mixing the two yields every intermediate scalar value at a given kernel. For K''''' positive, reverse inequalities. A non-strict derivative sign does not guarantee uniqueness.

For K=(a+(b−a)X−h)^−λ with h<a, λ>0, derivative of order5 equals −(λ)_5 (b−a)^5 (a+(b−a)X−h)^−λ−5<0. Hence the same two laws simultaneously minimize/maximize every positive inverse power, every inner radius, and every positive h derivative kernel. This is a joint extremizing law, not permission to select independent scalar endpoint combinations at different radii. Force reverses because Jeans gives −p'_rad/ν. In particular at r>0:
  g_min=−p'_in/ν−P_A r/(πν) E_L(S−h)^−3/2,
  g_max=−p'_in/ν−P_A r/(πν) E_R(S−h)^−3/2.
At r=0 the outer derivative contribution vanishes. Positive inward convention. Because old Run 591 unique Gaussian/Lobatto minimizer/maximizer have respective fourth moments L,U, neither is feasible when s strict. The attained new lower is strictly above old lower, new upper strictly below old upper. Fourth independent measurement therefore strictly tightens ALL these kernel bounds but still leaves a nonzero interval. At boundary s=L or U the entire law and all responses are unique.

## 5. Exact rational worked counterexample
Choose h=1, a=2, b=37, P_A=1; six squared S offsets S−h=1,4,9,16,25,36. The normalized six distinct increasing x_i=(S_i−a)/35 have signed barycentric coefficients b_i=1/∏_{j≠i}(x_i−x_j). By Lagrange interpolation of a degree≤4 polynomial at six nodes, its x⁵ coefficient vanishes, so Σ b_i x_i^k=0 for k=0..4. Signs alternate −,+,−,+,−,+. Normalizing negative and positive weights separately gives two probability distributions sharing all four moments. Left L takes S=2,10,26 weights (33/128,165/256,25/256); right R takes S=5,17,37 weights (165/256,11/32,3/256). Each matches formulas above, with positive weights and strict fourth interior. Shared
  (p,q,r₃,s)=(3/14,39/490,48/1225,7008/300125),
  (J₁,J₂,J₃,J₄)=(15/2,195/2,1680,35040).
Fourth interval endpoints L=12531/600250 and U=663/24500. Exact force kernel endpoints
  E_L(S−h)^−3/2=1627/5760,
  E_R(S−h)^−3/2=1585/18432.
Let inner measured aperture P(R)=1+C(2−R²) for R≤√2. Its Abel interior stress is (2C/π)√(2−r²) and derivative −2Cr/(π√(2−r²)). At r=1, πνg/r=2C−E G. Choose C=3773/40960 positive (half the midpoint of kernel endpoints). Scaled inward force interval is exactly [−18107/184320,+18107/184320]. Thus even with all four independent exterior moments AND same matched aperture, opposite signs remain possible in the relaxed monotone stress completion class. This does NOT show two admissible mass distributions or nonnegative equilibrium distribution functions, nor actual repulsive gravity. It precisely shows that these measurements alone cannot certify the sign under this declared inverse receiver. The original S-nodes at endpoints allow jumps; the next result handles smooth positive drops.

## 6. Smooth strict-interior approximation preserving all four moments
Let Z_ε independent symmetric C∞ compact support in [−ε,ε], mean and third moment 0, variance v_b, fourth moment m₄,b. Set center Y target moments p_c=p, q_c=q−v_b, r_c=r₃−3p v_b, s_c=s−6q_c v_b−m₄,b. Choose center support [2ε,1−2ε]. To construct a center law, write Y=2ε+(1−4ε)U and compute normalized moments of U by binomial inversion. They converge to original moments as ε→0. All strict inequalities are open, so for sufficiently small ε the perturbed four moments stay strict admissible. Use either Radau construction on U. Then X=Y+Z_ε is in (0,1), and exact first four moments follow from binomial expansion and independence: E X²=q_c+v_b, E X³=r_c+3p_c v_b, E X⁴=s_c+6q_c v_b+m₄,b. Convolving a finite center measure with the smooth bump gives smooth nonnegative interior density. Distinct roots and positive denominators imply continuity of Radau nodes and weights in strict interior; shrinking bump and center converge weakly to original extremizers, bounded continuous kernels at h<a converge. Hence the same sharp bounds are infimum/supremum over smooth interior drop densities, and strictly opposite force signs persist for sufficiently small epsilon. Strict equality generally forces atoms; degenerate boundary cannot be smoothed preserving exact moments. Smooth matching of arbitrary inner aperture derivatives is not part of this contract. Numeric replay of uniform bump moment transformations checks algebra; uniform bump is not C∞, analytically smooth existence is separate.

## 7. Reproducible checks, boundaries and publication status
The standalone JavaScript below calculates rational moments, weighted-square residuals, orthogonal quadratics, exact nodes/weights from independently generated six-point barycentric identities, quartic Hermite interpolants and exact probes at rational square-offset locations. Exact 210 distinct six-node fixtures using increasing subsets of integers 1..10 as square roots; 4 kernel powers per fixture and 14,040 exact interpolation point checks, exact weighted square and force witnesses. 360 seeded independent rational six-point distributions for generic moments, numerical Radau roots and weights/previous versus new response checks separately counted. 43 degenerate fixtures (points, endpoints, first-three boundaries, fourth boundaries), six exact uniform-bump transformations. Overall 66596 assertions (54956 exact, 11640 numerical). Full 619 groups, 2816661 ASCII bytes incl final newline; full output includes input measures, moments, polynomial certificates, actual interpolation probes, response values, force examples, perturbation records. Exact rational pairs give proof checks not a statistical experiment; finite numerical checks are illustrative, analytic proof above is universal for the relaxed class. Node default compact and --full original raw output.

The native SHGD source readiness gate remains closed: no independent actual exterior moments and native response closure or compact-to-galactic transfer established. No held-out velocities opened. No standalone physical attraction theorem, no dynamical stability or equilibrium model, no new observed galaxy inference. It is conventional matched aperture algebra with a precise nonidentifiability boundary. Standard methods already solve the quadrature; no claim of invention or runtime advantage.

```js
"use strict";
const full=process.argv.includes("--full"), groups=[];
let exact=0,numerical=0,hermiteChecks=0,exactPairs=0,generic=0,boundary=0,bumpChecks=0,example;
function ck(v,msg){exact++;if(!v)throw Error(msg);}
function nk(v,msg){numerical++;if(!v)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),T=Q(2);
const ad=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),su=(a,b)=>ad(a,neg(b)),mu=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,num=x=>Number(x[0])/Number(x[1]),sum=x=>x.reduce(ad,Z),str=x=>x[0]+"/"+x[1];
function moments(x,w){return Array.from({length:5},(_,k)=>sum(x.map((v,i)=>mu(w[i],pow(v,k)))));}
function equalM(a,b){return a.length===b.length&&a.every((x,i)=>eq(x,b[i]));}
function evalp(c,x){return c.reduceRight((t,a)=>ad(mu(t,x),a),Z);}
function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&eq(M[j][i],Z))j++;if(j===n)throw Error("singular");[M[i],M[j]]=[M[j],M[i]];let pivot=M[i][i];M[i]=M[i].map(x=>di(x,pivot));for(let j=0;j<n;j++)if(j!==i){let c=M[j][i];M[j]=M[j].map((x,k)=>su(x,mu(c,M[i][k])));}}return M.map(r=>r[n]);}
function third(m){const [,p,q,r]=m,V=su(q,pow(p,2));let L=di(pow(q,2),p),U=su(q,di(pow(su(p,q),2),su(O,p)));return {V,L,U};}
function fourth(m){const [,p,q,r,s]=m,{V,L:l3,U:u3}=third(m);const u=di(su(mu(p,q),r),V),v=di(su(mu(p,r),pow(q,2)),V);
 const L=neg(ad(mu(u,r),mu(v,q))), t=di(su(q,r),su(p,q)), U=su(r,di(pow(su(q,r),2),su(p,q)));
 return {L,U,u,v,t,l3,u3};
}
function radauPoly(m,side){const [,p,q,r,s]=m;
 const z=side===0?[p,q,r,s]:[su(O,p),su(p,q),su(q,r),su(r,s)];
 const [a,b,c,d]=z,det=su(mu(a,c),pow(b,2));
 ck(cmp(det,Z)>0,"weighted gram positive");
 // v*a+u*b=-c; v*b+u*c=-d
 const u=di(su(mu(b,c),mu(a,d)),det),v=di(su(mu(b,d),pow(c,2)),det);
 ck(eq(ad(c,ad(mu(u,b),mu(v,a))),Z)&&eq(ad(d,ad(mu(u,c),mu(v,b))),Z),"orthogonality");
 return {u,v};
}
function weightExact(m,x){return x.map((v,i)=>{let [a,b]=x.filter((_,j)=>j!==i);return di(ad(su(m[2],mu(ad(a,b),m[1])),mu(a,b)),mu(su(v,a),su(v,b)));});}
function verifyInterior(m){const [,p,q,r,s]=m,{L,U,u,v,t,l3,u3}=fourth(m);
 ck(cmp(p,Z)>0&&cmp(p,O)<0&&cmp(q,pow(p,2))>0&&cmp(q,p)<0,"first two strict");
 ck(cmp(r,l3)>0&&cmp(r,u3)<0,"third strict");
 ck(cmp(L,U)<0&&cmp(s,L)>0&&cmp(s,U)<0,"fourth strict");
 return {L,U,u,v,t,l3,u3};
}
function squareCertificate(x,w,m){const b=fourth(m);const a=sum(w.map((v,i)=>mu(v,pow(evalp([b.v,b.u,O],x[i]),2))));const c=sum(w.map((v,i)=>mu(mu(mu(v,x[i]),su(O,x[i])),pow(su(x[i],b.t),2))));ck(eq(a,su(m[4],b.L))&&eq(c,su(b.U,m[4])),"weighted square certificates");return [a,c];}
function signWeights(x){const v=x.map((z,i)=>di(O,x.filter((_,j)=>j!==i).map(y=>su(z,y)).reduce(mu,O)));
 for(let k=0;k<5;k++)ck(eq(sum(v.map((w,i)=>mu(w,pow(x[i],k)))),Z),"barycentric matching");
 const l=[0,2,4],r=[1,3,5],s=sum(r.map(i=>v[i]));
 return [l.map(i=>di(neg(v[i]),s)),r.map(i=>di(v[i],s))];
}
function hermite(xs,ts,lambda2,span,side){
 const A=[],b=[];for(let i=0;i<xs.length;i++){const x=xs[i],t=ts[i],val=di(O,pow(t,lambda2));A.push(Array.from({length:5},(_,k)=>pow(x,k)));b.push(val);
 if(!eq(x,Z)&&!eq(x,O)){A.push(Array.from({length:5},(_,k)=>k?mu(Q(k),pow(x,k-1)):Z));b.push(neg(mu(di(mu(Q(lambda2,2),span),pow(t,2)),val)));}}
 const C=solve(A,b);for(let i=0;i<A.length;i++)ck(eq(sum(A[i].map((v,j)=>mu(v,C[j]))),b[i]),"interpolation identity");
 return C;
}
function oldNumeric(m,a,b,h,lambda){const [,p,q,r]=m.map(num),V=q-p*p,u=(p*q-r)/V,v=(p*r-q*q)/V,D=Math.sqrt(u*u-4*v),x=(-u-D)/2,y=(-u+D)/2,wt=(q-r)/(p-q),w=(p-q)/(wt*(1-wt)),w1=p-wt*w,w0=1-w-w1;
 const K=z=>(a+(b-a)*z-h)**(-lambda);
 return {lo:((y-p)*K(x)+(p-x)*K(y))/(y-x),hi:w0*K(0)+w*K(wt)+w1*K(1)};
}
function exactFixture(ts){
 const t=ts.map(a=>Q(a)),sq=t.map(x=>pow(x,2)),span=su(sq[5],sq[0]),x=sq.map(z=>di(su(z,sq[0]),span));
 const [wl,wr]=signWeights(x),xl=[x[0],x[2],x[4]],xr=[x[1],x[3],x[5]],tl=[t[0],t[2],t[4]],tr=[t[1],t[3],t[5]];
 const m=moments(xl,wl);ck(equalM(m,moments(xr,wr)),"four matched moments");ck([...wl,...wr].every(w=>cmp(w,Z)>0),"positive weights");
 const bounds=verifyInterior(m),pl=radauPoly(m,0),pr=radauPoly(m,1);squareCertificate(xl,wl,m);squareCertificate(xr,wr,m);
 for(const [xx,w,p] of [[xl,wl,pl],[xr,wr,pr]]){for(const z of xx.filter(z=>!eq(z,Z)&&!eq(z,O)))ck(eq(evalp([p.v,p.u,O],z),Z),"exact root");ck(equalM(w,weightExact(m,xx)),"exact weights from moments");}
 let kernels=[];
 for(const l of [1,3,5,7]){
  const hi=sum(wl.map((w,i)=>di(w,pow(tl[i],l)))),lo=sum(wr.map((w,i)=>di(w,pow(tr[i],l))));ck(cmp(lo,hi)<0,"strict response");
  const LC=hermite(xl,tl,l,span,0),RC=hermite(xr,tr,l,span,1);
  ck(eq(sum(LC.map((c,i)=>mu(c,m[i]))),hi)&&eq(sum(RC.map((c,i)=>mu(c,m[i]))),lo),"expectation exact");
  let probes=[];for(let j=0;j<=2*(ts[5]-ts[0]);j++){const zt=Q(2*ts[0]+j,2),z=di(su(pow(zt,2),sq[0]),span),val=di(O,pow(zt,l));
   const L=evalp(LC,z),R=evalp(RC,z);ck(cmp(L,val)>=0&&cmp(R,val)<=0,"exact Hermite enclosure");if(!xl.some(x=>eq(x,z)))ck(cmp(L,val)>0,"left strict");if(!xr.some(x=>eq(x,z)))ck(cmp(R,val)<0,"right strict");hermiteChecks++;
   probes.push({t:zt,v:val,left:L,right:R});
  }
  const old=oldNumeric(m,num(sq[0])+1,num(sq[5])+1,1,l/2);nk(old.lo<num(lo)&&num(hi)<old.hi,"strict narrowing");
  kernels.push({l,hi,lo,LC,RC,old,probes});
 }
 const mid=di(ad(kernels[1].lo,kernels[1].hi),T),C=di(mu(mid,t[0]),T),fmin=su(di(mu(T,C),t[0]),kernels[1].hi),fmax=su(di(mu(T,C),t[0]),kernels[1].lo);ck(cmp(fmin,Z)<0&&cmp(fmax,Z)>0&&eq(fmin,neg(fmax)),"force witness");
 const J=m.slice(1).map((v,i)=>mu(v,pow(span,i+1)));
 if(ts.join(",")==="1,2,3,4,5,6")example={S:ts.map(t=>t*t+1),wl:wl.map(str),wr:wr.map(str),moments:m.map(str),J:J.map(str),EGhi:str(kernels[1].hi),EGlo:str(kernels[1].lo),C:str(C),force:[str(fmin),str(fmax)],sBounds:[str(bounds.L),str(bounds.U)]};
 exactPairs++;groups.push({kind:"exact-radau",ts,xl,xr,wl,wr,m,J,bounds,pl,pr,kernels,C,fmin,fmax});
}
function roots(poly){let u=num(poly.u),v=num(poly.v),D=Math.sqrt(u*u-4*v);return [(-u-D)/2,(-u+D)/2];}
function wnum(m,x){let p=num(m[1]),q=num(m[2]);return x.map((v,i)=>{let [a,b]=x.filter((_,j)=>j!==i);return (q-(a+b)*p+a*b)/((v-a)*(v-b));});}
function near(a,b){return Math.abs(a-b)<=2e-8*Math.max(1,Math.abs(a),Math.abs(b));}
function genericFixture(x,w,label){const m=moments(x,w),bounds=verifyInterior(m),pl=radauPoly(m,0),pr=radauPoly(m,1),rl=roots(pl),rr=roots(pr),xl=[0,...rl],xr=[...rr,1],wl=wnum(m,xl),wr=wnum(m,xr);
 nk(rl[0]>0&&rl[1]<1&&rr[0]>0&&rr[1]<1&&rl[0]<rl[1]&&rr[0]<rr[1],"strict roots");nk([...wl,...wr].every(w=>w>0),"numeric positive");
 for(let k=0;k<=4;k++)for(const [z,v] of [[xl,wl],[xr,wr]])nk(near(z.reduce((s,y,i)=>s+v[i]*y**k,0),num(m[k])),"numeric moments");
 squareCertificate(x,w,m);let kernels=[];for(const h of [0,1,1.8])for(const l of [.5,1.5,3.5]){const K=y=>(2+35*y-h)**(-l),hi=xl.reduce((s,y,i)=>s+wl[i]*K(y),0),lo=xr.reduce((s,y,i)=>s+wr[i]*K(y),0),actual=x.reduce((s,y,i)=>s+num(w[i])*K(num(y)),0),old=oldNumeric(m,2,37,h,l);
 nk(lo<=actual+1e-8&&actual<=hi+1e-8&&lo<hi,"numeric witness bounds");nk(old.lo<=lo+1e-8&&hi<=old.hi+1e-8,"numeric narrower");kernels.push({h,l,lo,hi,actual,old});}
 generic++;groups.push({kind:"generic",label,x,w,m,bounds,pl,pr,xl,xr,wl,wr,kernels});
}
function boundaryFixture(x,w,label,known){const m=moments(x,w);let b=null;const [,p,q,r,s]=m;
 if(known==="point"){ck(eq(q,pow(p,2))&&eq(r,pow(p,3))&&eq(s,pow(p,4)),"point");}
 else if(known==="endpoints"){ck(eq(p,q)&&eq(p,r)&&eq(p,s),"endpoints");}
 else {const t=third(m);if(known==="third-lower"){ck(eq(r,t.L)&&eq(s,di(pow(q,3),pow(p,2))),"third lower unique fourth");}
 else if(known==="third-upper"){const y=di(su(p,q),su(O,p)),w0=di(su(O,p),su(O,y));ck(eq(r,t.U)&&eq(s,ad(mu(w0,pow(y,4)),su(O,w0))),"third upper unique fourth");}
 else {b=fourth(m);ck(cmp(r,t.L)>0&&cmp(r,t.U)<0,"third strict");ck(eq(s,known==="fourth-lower"?b.L:b.U),"fourth boundary");}}
 boundary++;groups.push({kind:"boundary",label,x,w,m,b});
}
function bumpFixture(m,den){const e=Q(1,den),v=di(pow(e,2),Q(3)),m4=di(pow(e,4),Q(5)),[,p,q,r,s]=m,qc=su(q,v),rc=su(r,mu(Q(3),mu(p,v))),sc=su(s,ad(mu(Q(6),mu(qc,v)),m4)),center=[O,p,qc,rc,sc],a=mu(T,e),b=su(O,mu(Q(4),e));
 function choose(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return Q(v);}
 const u=center.map((_,k)=>di(sum(Array.from({length:k+1},(_,j)=>mu(mu(choose(k,j),pow(neg(a),k-j)),center[j]))),pow(b,k)));
 verifyInterior(u);let back=u.map((_,k)=>sum(Array.from({length:k+1},(_,j)=>mu(mu(mu(choose(k,j),pow(a,k-j)),pow(b,j)),u[j]))));ck(equalM(back,center),"center transformation");
 const round=[O,p,ad(qc,v),ad(rc,mu(Q(3),mu(p,v))),ad(sc,ad(mu(Q(6),mu(qc,v)),m4))];ck(equalM(m,round),"exact convolution moments");bumpChecks++;groups.push({kind:"uniform-bump",e,v,m4,target:m,center,u,round});
}
function comb(n,k,start=1,p=[]){if(!k){exactFixture(p);return;}for(let i=start;i<=n-k+1;i++)comb(n,k-1,i+1,[...p,i]);}
comb(10,6);
let seed=594;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;}
for(let i=0;i<360;i++){let xi=[0,1+(rng()>>>16)%3,5+(rng()>>>16)%3,9+(rng()>>>16)%3,13+(rng()>>>16)%3,16];let x=xi.map(j=>Q(j,16)),weights=x.map(()=>Q(1+(rng()>>>16)%13)),W=sum(weights);genericFixture(x,weights.map(w=>di(w,W)),"seed-"+i);}
for(let i=0;i<=8;i++)boundaryFixture([Q(i,8)],[O],"point-"+i,"point");
for(let i=1;i<8;i++){const p=Q(i,8);boundaryFixture([Z,O],[su(O,p),p],"endpoints-"+i,"endpoints");const x=Q(i,8),w=[Q(2,5),Q(3,5)];
 boundaryFixture([Z,x],w,"third-low-"+i,"third-lower");boundaryFixture([x,O],w,"third-high-"+i,"third-upper");boundaryFixture([Z,x,O],[Q(1,4),Q(1,2),Q(1,4)],"fourth-upper-"+i,"fourth-upper");}
for(let i=1;i<7;i++)boundaryFixture([Q(i,8),Q(i+1,8)],[Q(2,5),Q(3,5)],"fourth-lower-"+i,"fourth-lower");
const first=groups[0].m;for(const den of [100,200,500,1000,2000,5000])bumpFixture(first,den);
const summary={run:594,checks:exact+numerical,exact,numerical,exactPairs,generic,boundary,hermiteChecks,bumpChecks,example,fullGroups:groups.length};
console.log(JSON.stringify(full?{summary,groups}:summary,(k,v)=>typeof v==="bigint"?v.toString():v));
```

## Original compact output
```json
{"run":594,"checks":66596,"exact":54956,"numerical":11640,"exactPairs":210,"generic":360,"boundary":43,"hermiteChecks":14040,"bumpChecks":6,"example":{"S":[2,5,10,17,26,37],"wl":["33/128","165/256","25/256"],"wr":["165/256","11/32","3/256"],"moments":["1/1","3/14","39/490","48/1225","7008/300125"],"J":["15/2","195/2","1680/1","35040/1"],"EGhi":"1627/5760","EGlo":"1585/18432","C":"3773/40960","force":["-18107/184320","18107/184320"],"sBounds":["12531/600250","663/24500"]},"fullGroups":619}
```
