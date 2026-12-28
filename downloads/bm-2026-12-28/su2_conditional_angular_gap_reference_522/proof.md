# Run 522 — Full single-link conditional SU(2) spectral gap: angular sectors and certified ordering
2026-12-28 05:30 UTC. Priorities 01A, 03, 05, 06. Actual regulated one-square ground-state conditional measure, not a physical continuum theory. Purpose: establish whether projecting to conjugation-invariant class functions silently omits the first conditional excitation. Derive the full carrier before evaluating a gap.

## Source and native setup
Frozen BM V1 SHA-1 595ef7739f513d3dc944f733aca4e80327222636. The October 9 single-square regulated Hamiltonian source §§3,5–8 and multi-plaquette continuation, and October 11 fixed-spacing uniform-gap source §§2,5–7 were reread in their relevant windows. The sources distinguish full original-link functions, physical gauge-invariant functions, and conditional scalar/vector-field tasks. The one-square physical branch already has exact radial class reduction and finite-regulator gap; Run 487 sharpened its rigorous tail certificate; Run 491 verified central-holonomy curvature in the actual vacuum and the original-link factor four. The present result is a separate one-link conditional scalar gap, not a replacement for the full physical gap.

Four distinct link factors SU(2) with unit S³ metric, dimensionless h=−Σ_e Δ_e−β cosθ, holonomy U=U1 U2^−1 U3 U4^−1, θ∈[0,π]. Work β≥0; β sign reversal is isometric by U↦−U. Physical states are conjugation-invariant functions f(θ), hence h on this sector is H_0=4(−Δ_rad)−β cosθ. The unique strictly positive ground f exists by compact ellipticity and positivity improvement. It obeys
−4(f″+2cotθ f′)−βcosθ f=E0 f.
Normalization of f does not matter for the following. With three other links fixed, the mapping from the remaining link to U is an isometry (composition of translations and inversion), hence the conditional vacuum law is exactly proportional to f² dU on full SU(2). Its scalar diffusion generator, in nonnegative convention, is L_W=−Δ+∇W·∇, W=−2log f. Multiplication by f, up to normalization, is a unitary from conditional L²(f²dU) to ordinary Haar L². Direct differentiation gives
f L_W f^−1 = −Δ+(Δ f)/f = (H−E0)/4,
H=4(−Δ)−β cosθ
on the entire L²(SU(2)). On full conditional functions there is no gauge-invariant one-link constraint when exterior links are held fixed, since a vertex gauge transformation also transforms those fixed links. If a separate restricted conditional task is imposed, declare it and use its own spectral carrier. Here ordinary one-link conditional Poincaré gap is the first positive eigenvalue of L_W. Do not confuse this with physical one-plaquette gap E_(0,1)−E0 of h, or divide that physical gap by four without checking sectors.

## Angular separation, exact native Jacobi coefficients
Unit sphere coordinates U=(cosθ, sinθ ω), ω∈S²; metric dθ²+sin²θ dΩ², volume sin²θ dθ dΩ. The Laplacian is
Δ=∂_θ²+2cotθ ∂_θ+sin^−2θ Δ_S².
Spherical harmonics Y_lm satisfy −Δ_S² Y_lm=l(l+1)Y_lm, m=−l,…,l. Central potential leaves each l,m invariant. For ψ(θ,ω)=g(θ)Y_lm, put u=sinθ g, unitary to L²(0,π). Then
H_l=−4 d²/dθ²+4l(l+1)csc²θ−4−β cosθ
with the Friedrichs form (Dirichlet endpoints for u; the singular potential included for l≥1). This follows by differentiating (sinθ g)″=sinθ(g″+2cotθ g′−g). Regular spherical eigenfunctions obey u∝sin^(l+1)θ times smooth polynomial modes in cosθ. The ordinary full S³ form decomposes into these orthogonal S² harmonic sectors; the finite angular and radial harmonics span a dense form core. The singular transformation is not a license to allow arbitrary endpoint extensions.

In each l use g_j(θ)=sin^lθ C_j^(l+1)(cosθ), normalized with respect to sin²θ dθ. Write x=cosθ, λ=l+1. The Gegenbauer equation (1−x²)y″−(2λ+1)x y′+j(j+2λ)y=0 gives free eigenvalue (l+j)(l+j+2). To verify substitution, the differentiated sin^l factor produces l(l+2) plus the polynomial operator with coefficient 2l+3; add j(j+2l+2). Orthogonality weight in x is (1−x²)^(λ−1/2); squared norm h_j proportional to Γ(j+2λ)/(j!(j+λ)Γ(λ)²). Constants common to one l cancel. From standard recurrence
2(j+λ)x C_j^λ=(j+1) C_(j+1)^λ+(j+2λ−1) C_(j−1)^λ,
and ratio h_(j+1)/h_j=(j+2λ)(j+λ)/[(j+1)(j+λ+1)], the squared normalized upper coefficient is
c_(l,j)²=(j+1)(j+2l+2)/[4(j+l+1)(j+l+2)].
At l=0 this is 1/4, reproducing character coupling. The sector Jacobi matrix has diagonal d_(l,j)=4(l+j)(l+j+2), off-diagonal −β c_(l,j), with representation multiplicity 2l+1. No irrational arithmetic is needed to compute the eigenvalue inertia, which uses the off-diagonal squares exactly. The standard polynomial recurrence/orthogonality tables are checked at https://dlmf.nist.gov/18.9 and https://dlmf.nist.gov/18.3. Hamiltonian context: Bauer et al. https://arxiv.org/abs/2307.11829 (maximal-tree gauge description; conventions may differ). These are standard spectral methods, no novelty claim. The new scoped comparison is selection of the first conditional sector with rigorous continuous coupling coverage.

## Which sector can be first?
Let E_(l,j) denote ascending eigenvalues in one fixed l,m radial sector of H_l, counted in that sector. Positive unique full ground is rotationally invariant, hence E0=E_(0,0). The full first excited energy is min(E_(0,1), inf_(l≥1) E_(l,0)); for l≥1 the form domains are the same and the centrifugal difference is 4[l(l+1)−2]csc²θ≥4[l(l+1)−2] for l≥1. Therefore E_(l,0)≥E_(1,0)+4[l(l+1)−2]. The lowest nonradial sector is l=1. The exact conditional scalar gap is
λ_cond=[min(E_(0,1),E_(1,0))−E0]/4.
At β=0 free eigenvalues give E_(0,1)=E_(1,0)=12, E0=0, λ_cond=3, four-dimensional first excited eigenspace (1 radial plus 3 angular). For β>0, the ordering cannot be asserted from the free equality alone.

### Analytic strict sector ordering for 0<β≤8
In the l=0 Jacobi matrix, test at E=12 with index j=1 retained and j=0 and j≥2 eliminated. Site j=0 is −12 under H_0−12. The j≥2 tail C has diagonal at least32 and perturbation norm ≤β, hence C−12≥(20−β)I>0 for β≤8. The exact scalar Schur complement for j=1 is
s=β²/48−(β²/4)⟨e2,(C−12)^−1 e2⟩
≥β²/48−β²/[4(20−β)]≥0.
Thus the negative inertia of H_0−12 is exactly one (the eliminated j=0 contributes one, the positive tail none, center nonnegative). E_(0,1)≥12. For l=1, the compression to j=0,1 has diagonals 12 and32 and off-diagonal −β/√6, a strictly negative shift from 12 for the smaller eigenvalue when β>0; min–max yields E_(1,0)<12. Therefore angular sector lower strictly on this entire interval, without perturbative assumption. At β=0 they tie.

As a local sanity comparison, nondegenerate perturbation in each sector (bounded analytic perturbation at isolated eigenvalue) gives E0=−β²/48+O(β⁴), E_(0,1)=12+β²/120+O(β⁴), E_(1,0)=12−β²/120+O(β⁴). The evenness comes from parity transformation. For radial j=1 the two couplings give (1/4)(1/12−1/20)=1/120; angular j=0 couples j=1 with c²=1/6 and denominator −20. Hence λ_cond=3+β²/320+O(β⁴), radial physical gap divided by four gives 3+7β²/960+O(β⁴). These expansions are not the proof of the finite interval.

## Exact spectral count and infinite tail
We certify the ordering for every real β between 8 and10000, not just a set of sampled values. For rational β at a test center, use a head of N sites where d_(l,N)−β>33, N≥2, and test E<33. The upper bound 33 exceeds target eigenvalues: radial E_(0,1)≤32 by min–max on span of character indices0,2 (no direct potential coupling); angular E_(1,0)≤12 by its j0 Rayleigh quotient. Global lower bound >−β−1. On each tail C_n, C_n−E positive by kinetic floor and bounded cos potential. Scalar resolvent m_n=⟨e_n,(C_n−E)^−1 e_n⟩ obeys
m_n=[d_(l,n)−E−β² c_(l,n)² m_(n+1)]^−1.
At remote index M=N+L the elementary bounds
1/(d_(l,M)−E) ≤ m_M ≤ 1/(d_(l,M)−E−β)
follow from positive inverse Cauchy–Schwarz and norm bound. Propagate those two endpoints backwards with monotone reciprocal recurrence (positivity of denominators checked using exact arithmetic; all actual m lie between). At head, omitted tail effect is a scalar correction c=β² c_(l,N−1)² m_N in last diagonal of H_head−E. Infinite H_l−E negative inertia equals exact finite head Schur negative inertia since tail positive. The correction interval yields two matrix inequalities; larger correction gives larger negative count upper bound, smaller gives lower. Hence if larger count≤j then E≤E_(l,j), and if smaller count>j then E>E_(l,j). Bisection with separate count bounds gives rigorous outward rational intervals. Count monotonicity comes from increasing tail resolvents and decreasing E; elementary endpoint bounds themselves increase in E, and each monotone tail step does too. The method includes actual infinite tail, not just convergence of a finite truncation.

For irreducible real Jacobi head, sign variations of leading principal determinant sequence with zeros skipped count strictly negative eigenvalues. Determinant recurrence p_(k+1)=a_k p_k−β² c_(l,k−1)² p_(k−1) with p_0=1, p_−1=0. All squares rational, so scale by common positive denominator S for head diagonal and S² for squared couplings, final Schur correction denominator separately. Compare independently with exact LDL including 2×2 pivots when a diagonal zero. At β=0 count diagonal negatives directly. Exact larger finite tails must have counts within certified bounds; those consistency checks do not replace the infinite operator proof.

## Continuous interval certificate
Eigenvalues of a bounded perturbation are 1-Lipschitz in β by min–max and ||cosθ||∞=1. Therefore the difference Δ_s(β)=E_(0,1)(β)−E_(1,0)(β) is 2-Lipschitz. At rational left endpoint b, obtain certified lower difference L=radial lower−angular upper from the coarse energy grid 1/1000 and tail depth4. If L>0 then at all β∈[b,b+s], Δ_s(β)≥L−2s. Choose next endpoint on the 10^(-6) grid, s=floor(0.4 L ×10^6)/10^6, clipped at10000. This gives strictly positive remaining margin, at least L/5 before clipping. Starting exactly8, 203 contiguous closed intervals cover [8,10000], with minimum certified margin 489/2500=0.1956 (dimensionless H units). All endpoint arithmetic exact rational. First interval [8,10489/1250] has lower point difference489/500; last [12485993/1250,10000] has lower point difference276617/1000. This independently proves strict l=1 ordering at every real 0<β≤10000; by parity also negative β of that magnitude. β beyond this range has not been certified by the interval cover; exact min formula still holds. No general all-coupling sector-order theorem is asserted.

## Selected output and consequences
Fine sample energy grid 10^(-8), depth8; subtract outward extremes and divide by4 for the scalar conditional gap. Example dimensionless values:
β=1: λ_cond∈[3.003119775,3.003119780], physical radial gap in [12.02912123,12.02912125].
β=100: λ_cond∈[7.419263115,7.419263120]; physical radial gap about51.12246662, so substituting radial gap divided by4≈12.7806 would overstate actual conditional gap.
β=10000: λ_cond∈[70.967948355,70.967948360], radial gap≈560.64853788 (dividing by4≈140.1621 would again overstate it).
Conditional all-function first eigenvalue has angular multiplicity3 on certified nonzero range; radial l=0 alone would miss it. This does not invalidate prior gauge-invariant radial spectral results because those concern a different domain. Conditional local gap does not imply global tensorization or a multi-link influence bound; validity of the full regulated original-link strong-coupling theorem has separate hypotheses. No continuum mass gap or physical inference. The physical normalization c_K is not applied to conditional Dirichlet generator, whose unit is the unit-S³ metric. A spatial conditioning with gauge constraints on an entire star is another operator contract, not this conditional.

## Reproduction and verification
Exact rational BigInt arithmetic. 451 level brackets including 406 coarse cover levels and45 fine sample levels,42,292 determinant count evaluations,550 independent finite LDL comparisons,902 larger finite-tail comparisons,225 Gegenbauer coefficient checks,128 analytic small-coupling check points,203 continuous interval certificates. Fine sample15 coupling cases and separate finite-difference coordinate operator at 512,1024,2048 nodes, 161,280 node instances. Those coordinate checks are numerical sanity comparisons, not certified error estimates. Six prior radial gaps overlap earlier intervals, regression only. 941 raw records and106,803 bytes including newline; two full runs byte-identical. Source-specific conditional proof independent of all empirical data. Program node replay.js, raw node replay.js --full.

BM/GURF: selecting the mathematical receiver's actual function space can change the spectral response; a certified projection must include or bound omitted sectors. Passport: preserve native metric, gauge constraint, sector, conditioning, normalization and spectral order before exporting a gap; no false universal transfer of a radial receiver. SHGD has no new role in this classical/regulated spectral calculation. No claim of universal smoothing force or Steadman physical law, hamiltonian continuum or Yang–Mills prize problem. Keep verified conditional sector result, only within proved range for ordering.

## Runnable replay
```js
// Run 522, exact full single-link SU(2) spectral sector audit.
const full=process.argv.includes('--full'),rows=[],C={levelBrackets:0,counts:0,ldlChecks:0,finiteTailChecks:0,coverage:0,coefficientChecks:0,smallChecks:0,positionChecks:0,positionNodes:0,priorChecks:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]);
const D=100000000n,B=1000000n,diag=(l,j)=>q(4*(l+j)*(l+j+2)),c2=(l,j)=>q((j+1)*(j+2*l+2),4*(j+l+1)*(j+l+2)),t2=(l,j,b)=>mul(sq(b),c2(l,j));
function floorQ(a){return a[0]>=0n?a[0]/a[1]:(a[0]-a[1]+1n)/a[1]}
function tail(l,N,L,E,b){
 let M=N+L,dm=sub(diag(l,M),E);ck(cmp(dm,b)>0n,'tail floor');
 let lo=div(one,dm),hi=div(one,sub(dm,b));
 for(let j=M-1;j>=N;j--){let a=sub(diag(l,j),E),t=t2(l,j,b),x=sub(a,mul(t,lo)),y=sub(a,mul(t,hi));ck(y[0]>0n,'tail pos');lo=div(one,x);hi=div(one,y)}
 ck(cmp(lo,hi)<=0n,'tail order');return[lo,hi]
}
// Integer determinant recurrence after common scaling. The final Schur correction is rational.
let cache=new Map();
function sturm(l,N,E,b,c=zero){
 C.counts++;
 if(!b[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(diag(l,j),E),j===N-1?c:zero)[0]<0n)k++;return k}
 const key=[l,N,F(b),E[1]].join('|');let z=cache.get(key);
 if(!z){let L=1n;for(let j=0;j<N-1;j++){let t=c2(l,j)[1];L=L*t/gcd(L,t)}
 let S=E[1]*b[1]*L,offs=[];
 for(let j=0;j<N-1;j++){let t=t2(l,j,b);ck(S*S*t[0]%t[1]===0n,'scale');offs.push(S*S*t[0]/t[1])}
 z={S,offs};cache.set(key,z)}
 let {S,offs}=z,ee=E[0]*(S/E[1]),p=1n,old=0n,last=1,k=0;
 for(let j=0;j<N;j++){let a=BigInt(4*(l+j)*(l+j+2))*S-ee,next=j===N-1?(a*c[1]-S*c[0])*p-(j?offs[j-1]*c[1]*old:0n):a*p-(j?offs[j-1]*old:0n);
 if(next){let sign=next>0n?1:-1;if(sign!==last)k++;last=sign}old=p;p=next}return k
}
function ldl(l,N,E,b,c=zero){
 let a=Array.from({length:N},(_,j)=>sub(sub(diag(l,j),E),j===N-1?c:zero)),k=0;
 for(let j=0;j<N;j++){if(!a[j][0]){if(j+1<N&&b[0]){k++;j++}continue}
 if(a[j][0]<0n)k++;if(j+1<N)a[j+1]=sub(a[j+1],div(t2(l,j,b),a[j]))}return k
}
let seed=522;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let l=0;l<=4;l++)for(let n=2;n<=12;n++)for(let k=0;k<10;k++){let b=q(rand(100),1+rand(5)),E=k===0?diag(l,0):q(rand(1600)-300,1+rand(7)),c=q(rand(40),1+rand(7)),a=sturm(l,n,E,b,c);ck(a===ldl(l,n,E,b,c),'LDL');C.ldlChecks++;if(full)rows.push({type:'ldl',l,n,beta:F(b),E:F(E),c:F(c),count:a})}
for(let l=0;l<=8;l++)for(let j=0;j<=24;j++){let x=c2(l,j);ck(cmp(x,zero)>0n&&cmp(x,q(1,4))<=0n,'coeff');if(l===0)ck(cmp(x,q(1,4))===0n,'class');let up=q(j+1,2*(j+l+1)),ratio=q((j+2*l+2)*(j+l+1),(j+1)*(j+l+2));ck(cmp(mul(sq(up),ratio),x)===0n,'norm');C.coefficientChecks++}
function bisect(low,high,pred,grid){while(high-low>1n){let m=(low+high)>>1n;if(pred(q(m,grid)))low=m;else high=m}return[low,high]}
function level(l,j,b,grid,depth,detail){
 let N=2;while(cmp(sub(diag(l,N),b),q(33))<=0n)N++;
 let low=floorQ(neg(mul(add(b,one),q(grid)))),high=33n*grid;
 function count(E){let [a,d]=tail(l,N,depth,E,b),t=t2(l,N-1,b);return[sturm(l,N,E,b,mul(t,a)),sturm(l,N,E,b,mul(t,d))]}
 let x=bisect(low,high,E=>count(E)[1]<=j,grid)[0],y=bisect(low,high,E=>count(E)[0]<=j,grid)[1];ck(x<=y,'bracket');
 for(const v of [x,y]){let E=q(v,grid),[a,d]=count(E),ref=sturm(l,N+depth+12,E,b);ck(a<=ref&&ref<=d,'larger finite');C.finiteTailChecks++}
 C.levelBrackets++;if(full&&detail)rows.push({type:'level',l,j,beta:F(b),N,depth,bounds:[F(q(x,grid)),F(q(y,grid))]});return [x,y]
}
const enc=(a,g=D)=>a.map(x=>F(q(x,g))),app=(a,g=D)=>a.map(x=>Number(x)/Number(g));
// Analytical small-coupling proof by eliminating site zero and positive tail at E=12.
for(let k=1;k<=128;k++){let b=q(k,16),mhi=div(one,sub(q(20),b)),lo=sub(div(sq(b),q(48)),mul(t2(0,1,b),mhi));ck(lo[0]>=0n,'small');C.smallChecks++;if(full)rows.push({type:'small',beta:F(b),schurLower:F(lo)})}
// Continuous interval certification. A coarse energy grid is sufficient for the gap SIGN.
const G=1000n;let current=8n*B,end=10000n*B,first=null,last=null,minMargin=null;
while(current<end){let b=q(current,B),r=level(0,1,b,G,4,false),a=level(1,0,b,G,4,false),margin=r[0]-a[1];ck(margin>0n,'positive point margin');
 let step=margin*B*2n/(5n*G);ck(step>0n,'positive step');let next=current+step;if(next>end)next=end;
 let cert=sub(q(margin,G),q(2n*(next-current),B));ck(cert[0]>0n,'covered');
 let row={type:'coverage',left:F(b),right:F(q(next,B)),radial:enc(r,G),angular:enc(a,G),pointDifference:F(q(margin,G)),margin:F(cert)};
 if(!first)first=row;last=row;if(minMargin===null||cmp(cert,minMargin)<0n)minMargin=cert;if(full)rows.push(row);
 C.coverage++;current=next;cache.clear();ck(C.coverage<5000,'cap')
}
ck(current===end,'complete coverage');
function position(l,b,N,j){let h=Math.PI/(N+1),off=-4/(h*h),d=Array.from({length:N},(_,i)=>-2*off-4+4*l*(l+1)/Math.sin(h*(i+1))**2-b*Math.cos(h*(i+1)));
 function count(E){let a=d[0]-E,k=a<0?1:0;for(let i=1;i<N;i++){if(Math.abs(a)<1e-14)a=-1e-14;a=d[i]-E-off*off/a;if(a<0)k++}return k}
 let low=-b-5,high=40;for(let i=0;i<55;i++){let m=(low+high)/2;if(count(m)<=j)low=m;else high=m}C.positionNodes+=N;return(low+high)/2}
const samples=[],betas=[q(0),q(1,1000),q(348,100000),q(3,64),q(3,16),q(1),q(3),q(8),q(10),q(30),q(100),q(300),q(1000),q(3000),q(10000)];
for(const b of betas){let g=level(0,0,b,D,8,true),r=level(0,1,b,D,8,true),a=level(1,0,b,D,8,true),rad=app([r[0]-g[1],r[1]-g[0]]),ang=app([a[0]-g[1],a[1]-g[0]]).map(x=>x/4),diff=app([r[0]-a[1],r[1]-a[0]]),n=num(b),ref=[];
 for(const N of [512,1024,2048]){let x=position(0,n,N,0),y=position(0,n,N,1),z=position(1,n,N,0);ref.push({N,ground:x,radial:y,angular:z,gap:(z-x)/4})}
 let err=Math.abs(ref[2].gap-(ang[0]+ang[1])/2);ck(err<Math.max(.005,.00005*Math.max(1,n)),'coordinate sanity');C.positionChecks++;
 if(b[0]){ck(ang[0]>0,'positive gap');if(n>=.1)ck(diff[0]>0,'sample ordering')}
 let prior={0:12,1:12.02912124395,10:14.54875949165,100:51.12246661615,1000:173.7640051213,10000:560.6485378786};
 if(prior[n]!==undefined){ck(rad[0]<=prior[n]+1e-7&&rad[1]>=prior[n]-1e-7,'radial regression');C.priorChecks++}
 let row={type:'sample',beta:F(b),ground:enc(g),radialFirst:enc(r),angularFirst:enc(a),radialGap:rad,conditionalGap:ang,radialMinusAngular:diff,position:ref,error:err};
 if(full)rows.push(row);samples.push({beta:F(b),radialGap:rad,conditionalGap:ang,radialMinusAngular:diff,error:err});cache.clear()
}
console.log(JSON.stringify(full?{result:{...C,range:['0<beta<=8 analytic','8<=beta<=10000 interval cover'],minCoverageMargin:F(minMargin),first,last,samples},rows}:{...C,range:['0<beta<=8 analytic','8<=beta<=10000 interval cover'],minCoverageMargin:F(minMargin),first,last,samples}));
```
## Original compact result
```json
{"levelBrackets":451,"counts":42292,"ldlChecks":550,"finiteTailChecks":902,"coverage":203,"coefficientChecks":225,"smallChecks":128,"positionChecks":15,"positionNodes":161280,"priorChecks":6,"range":["0<beta<=8 analytic","8<=beta<=10000 interval cover"],"minCoverageMargin":"489/2500","first":{"type":"coverage","left":"8/1","right":"10489/1250","radial":["3113/250","12453/1000"],"angular":["11473/1000","5737/500"],"pointDifference":"489/500","margin":"489/2500"},"last":{"type":"coverage","left":"12485993/1250","right":"10000/1","radial":["-9009691/1000","-900969/100"],"angular":["-9286309/1000","-2321577/250"],"pointDifference":"276617/1000","margin":"1271029/5000"},"samples":[{"beta":"0/1","radialGap":[11.99999999,12.00000001],"conditionalGap":[2.9999999975,3.0000000025],"radialMinusAngular":[-1e-8,1e-8],"error":8.489005267620087e-7},{"beta":"1/1000","radialGap":[12.00000002,12.00000004],"conditionalGap":[3.0000000025,3.0000000075],"radialMinusAngular":[0,2e-8],"error":8.507573134863833e-7},{"beta":"87/25000","radialGap":[12.00000035,12.00000037],"conditionalGap":[3.000000035,3.00000004],"radialMinusAngular":[2e-7,2.2e-7],"error":8.485655471623943e-7},{"beta":"3/64","radialGap":[12.00006408,12.0000641],"conditionalGap":[3.0000068625,3.0000068675],"radialMinusAngular":[0.00003662,0.00003664],"error":8.474920143441977e-7},{"beta":"3/16","radialGap":[12.00102533,12.00102535],"conditionalGap":[3.000109855,3.00010986],"radialMinusAngular":[0.0005859,0.00058592],"error":8.494522703017537e-7},{"beta":"1/1","radialGap":[12.02912123,12.02912125],"conditionalGap":[3.003119775,3.00311978],"radialMinusAngular":[0.01664212,0.01664214],"error":8.453692537102597e-7},{"beta":"3/1","radialGap":[12.25889259,12.25889261],"conditionalGap":[3.0277108225,3.0277108275],"radialMinusAngular":[0.14804929,0.14804931],"error":8.252961976040751e-7},{"beta":"8/1","radialGap":[13.70515426,13.70515428],"conditionalGap":[3.1815989425,3.1815989475],"radialMinusAngular":[0.97875848,0.9787585],"error":7.23582483708185e-7},{"beta":"10/1","radialGap":[14.54875948,14.5487595],"conditionalGap":[3.270769945,3.27076995],"radialMinusAngular":[1.46567969,1.46567971],"error":6.792256925791662e-7},{"beta":"30/1","radialGap":[25.13668893,25.13668895],"conditionalGap":[4.390745865,4.39074587],"radialMinusAngular":[7.57370546,7.57370548],"error":5.550588593195016e-7},{"beta":"100/1","radialGap":[51.12246661,51.12246663],"conditionalGap":[7.419263115,7.41926312],"radialMinusAngular":[21.44541414,21.44541416],"error":0.0000016928141715055744},{"beta":"300/1","radialGap":[92.74591716,92.74591718],"conditionalGap":[12.5460363175,12.5460363225],"radialMinusAngular":[42.56177188,42.5617719],"error":0.000005875557704371204},{"beta":"1000/1","radialGap":[173.76400511,173.76400513],"conditionalGap":[22.6351712575,22.6351712625],"radialMinusAngular":[83.22332007,83.22332009],"error":0.000021679573485755554},{"beta":"3000/1","radialGap":[304.77030117,304.77030119],"conditionalGap":[38.9934242425,38.9934242475],"radialMinusAngular":[148.79660419,148.79660421],"error":0.00006850874714814381},{"beta":"10000/1","radialGap":[560.64853787,560.64853789],"conditionalGap":[70.967948355,70.96794836],"radialMinusAngular":[276.77674444,276.77674446],"error":0.0002357373431891574}]}
```
