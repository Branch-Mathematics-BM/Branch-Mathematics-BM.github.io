# Run 555 — Exact common diagonal dissipation Root for coupled nonlinear Trees
Dec 28, 2026, 22:00 UTC. Conditional structural derivation and exact replay; no physical observations.

## Why and domain
Run 554 obtained a separable nonlinear Lyapunov function for one static radial equation. Here isolate its algebraic mechanism without importing the physical model. BM Tree contains two coupled state-update Branches, Root is a certificate for a declared receiver that requires uniform strict dissipation, and Passport records permitted gain modes, the common domain and assumptions. Frozen BM V1 §§2–6,9,22 unchanged. This is a standard diagonal-stability/Lyapunov construction specialized into an explicit BM contract, not a claim of priority for Lyapunov theory or a new physical prediction.

Let x,z range over open intervals containing zero. Continuous f(x),g(z) vanish at zero and are strictly sign-preserving elsewhere. Let h(x),q(z)>0 be continuous. Assume local existence/uniqueness and local uniform boundedness of the vector fields, e.g. f,g,h,q locally Lipschitz. Every mode m=(a,d,p,b) with a,d>0 and p,b real acts by
x'=(-a f(x)+p g(z))/h(x), z'=(-b f(x)-d g(z))/q(z).
The responses and metrics are common across modes; the gains can change. Time is ordinary evolution here, not radial log-radius. A positive state-independent weight ratio r=A/B is the design variable, not a free fitted physical parameter.

## Chain rule and exact admission
Set V=A∫_0^x h(t)f(t)dt+B∫_0^z q(t)g(t)dt. Both integrals positive away from their origin by the oriented integral and sign-preserving response. Direct differentiation gives
V'=-Aa f²-Bd g²+(Ap-Bb)fg.
Normalize B=1 and r=A/B>0. The dissipation matrix in (f,g) is Q_m(r)=[[ra,-(rp-b)/2],[-(rp-b)/2,d]]. Its strict positive definiteness is equivalent by the leading principal minors to
(rp-b)²<4rad.
Equality gives positive semidefinite Q of rank one. A negative determinant gives an indefinite Q. This is not merely sufficient for strict negativity of V' throughout the domain: continuous strictly sign-preserving responses each take a real interval around zero, so sufficiently small response vectors along a zero or negative direction are realized by states. Equality therefore fails the strict receiver but need not mean instability.

## Exact feasible ratios
For p≠0 expand p²r²−2(pb+2ad)r+b²<0. Discriminant is 16ad(ad+pb). If ad+pb>0 the roots
r_±=(pb+2ad ± 2√(ad(ad+pb)))/p²
have nonnegative lower endpoint, positive upper endpoint; r_- r_+=b²/p⁴, r_-+r_+=2(pb+2ad)/p²>0. Strict admissible interval (r_-,r_+), intersect r>0. At ad+pb=0 there is one positive semidefinite ratio (a d/p²), none strict. Below zero there is no positive semidefinite ratio. If p=0 the condition is r>b²/(4ad); if b=0 and p≠0 it is 0<r<4ad/p². Both zero allow all positive ratios. Thus one fixed mode has a strict ratio iff ad+pb>0, the usual positive determinant with negative trace for the gain matrix. If p,b have equal nonzero sign, cancellation r=b/p yields Q diagonal and strict. Opposing signs can still admit ratios provided ad+pb>0; cancellation is not needed.
For example a=2,d=3,p=4,b=2: r=1/2 cancels coupling, V'=-f²-3g². With f=x+x³,g=z+2z³,h=1+x²,q=1+2z², V=(1/2)(x²/2+x⁴/2+x⁶/6)+(z²/2+z⁴+2z⁶/3); compact sublevels and exact derivative yield global convergence. Here no numerical fit is involved.

## Common mode and robust interval
For a nonempty finite mode family, a common strict r is precisely max_m r_m^- < min_m r_m^+, treating p=0 upper as infinity and excluding any mode with empty interval. Both endpoints open; a single touching boundary is not sufficient. As these are one-dimensional intervals, pairwise strict overlap is equivalent to a common intersection: take a largest lower endpoint and smallest upper endpoint, which must belong to an intersecting pair (or the same nonempty interval). Thus at most two modes witness a failure of this certificate (one if an individual mode fails).
Example mode a=d=1,p=100,b=1 and its reversal p=1,b=100 each have a strict cancellation weight; first r upper=(102+2√101)/10000≈0.01221; second r lower=102−2√101≈81.90, disjoint. More subtle: p=3,b=1 gives interval (1/9,1), while p=1,b=3 gives (1,9); they touch at 1 but neither strict at the common boundary. Individually stable does not supply this common diagonal certificate; its failure alone does not establish unstable switching.
If coefficients lie in the convex hull of finitely many declared modes, Q_m(r) is affine in the coefficients. Strict positive definiteness at all vertices is necessary and sufficient for strict positive definiteness on the entire hull. Positive uniform margin follows by the minimum vertex eigenvalue. For independent rectangular uncertainty a∈[a_min,a_max],d∈[d_min,d_max],p∈[p_min,p_max],b∈[b_min,b_max], the exact worst gate is
max{(r p_min-b_max)²,(r p_max-b_min)²}<4r a_min d_min.
Derivation: rp-b ranges over the stated interval, maximum squared magnitude at an endpoint; the independent least ad is attained at the two positive minima. This box gate cannot be treated as necessary for correlated modes that do not attain all combinations.

## Stability scope and quantitative margin
For any common strict r, det Q_m/tr Q_m ≤ λ_min(Q_m), since λ_max≤tr Q_m. A finite mode family or its convex hull therefore has uniform ε>0 with V'≤−ε(f²+g²) almost everywhere (choose minimum vertex det/tr). Assume each initial sublevel is compact inside the common domain and the switched flow satisfies local uniform Carathéodory well-posedness for the admitted measurable gains. Then V never grows, solution continues for all forward time, and ∫(f²+g²)dt≤V(0)/ε. Bounded vector field on its compact sublevel gives uniformly continuous state, and continuity of f,g there makes f²+g² uniformly continuous. Every nonnegative uniformly continuous integrable function tends to zero (if not, disjoint positive-area neighborhoods of peaks contradict integrability). Hence x,z→0 by compactness and unique zeros. Positive V and its decreasing sublevels give Lyapunov stability. Without compact interior sublevels, regular evolution, common shape/metric, or uniform gain margin, do not infer this convergence. Equality may be stable: a=d=1,p=3,b=1,r=1, f=x,g=z,h=q=1 has V'=−(x−z)², but linear eigenvalues −1±i√3. Equality may also be nonconvergent: a=d=1,p=1,b=−1,r=1 gives V'=−(x−z)² and every x=z is equilibrium. No temporal stability of actual gravity follows.

## Independent verification and implementation
The runnable pure JavaScript uses exact BigInt arithmetic for rational gates, interval endpoints represented by (A+B√D)/C, and an exact comparison of two quadratic surds by sign determination before squaring. Independent pair comparator does not use surd intervals: when p,h≠0 normalize each quadratic to monic; the minimum of max(q1,q2) over r≥0, if negative, occurs at a positive vertex of one quadratic or their crossing (the difference is linear). Test candidates by integer signs. If one p=0, its lower threshold is tested against the other quadratic minimum with the constraint r>threshold; both zero always overlap. Verify triples using pairwise independent comparator. Check exact determinants, endpoint identities, nonlinear chain rule, det/trace bound, convex mixtures, and all 16 corners of independent boxes. Finite tests replay the universal derivation, not replace it. Positive and negative results retained.

Sources/comparison: Barker, Berman and Plemmons, Positive Diagonal Solutions to the Lyapunov Equations (1978), https://doi.org/10.1080/03081087808817203 (classical diagonal Lyapunov feasibility). Liberzon and Trenn, Switched nonlinear differential algebraic equations: Solution theory, Lyapunov functions, and stability (2012), https://liberzon.csl.illinois.edu/research/LibeTren10revised.pdf (common Lyapunov context). The specialized positive-weight interval and receiver/Passport construction above are derived, not attributed as a new general theorem. No real world input, benchmark speed claim, or observational verification.

## Original runnable program (Node.js)
```js
// Run 555: exact common diagonal dissipation gates, no dependencies.
// node program.js [--full]
const full=process.argv.includes('--full'), rows=[];let checks=0;
function ck(t,msg){checks++;if(!t)throw Error(msg)}
const sign=x=>x<0n?-1:x>0n?1:0, min=(a,b)=>a<b?a:b;
function s1(A,B,D){if(B===0n||D===0n)return sign(A);if(A===0n)return sign(B);if(sign(A)===sign(B))return sign(A);return sign(A)*sign(A*A-B*B*D)}
function surd(a,b,d,c=1n){return {a,b,d,c}}
const zero=surd(0n,0n,0n), inf={inf:true};
function cmp(x,y){if(x.inf||y.inf)return x.inf?(y.inf?0:1):-1;let A=x.a*y.c-y.a*x.c,B=x.b*y.c,C=-y.b*x.c,D=x.d,E=y.d;let v=s1(A,B,D),w=E===0n?0:sign(C);
 if(!v)return w;if(!w||v===w)return v;return v*s1(A*A+B*B*D-C*C*E,2n*A*B,D)}
const n=(x)=>BigInt(x);
function interval(m){let [a,d,p,b]=m.map(n),ad=a*d;
 if(!p)return [surd(b*b,0n,0n,4n*ad),inf];
 if(ad+p*b<=0n)return null;
 const C=p*b+2n*ad,D=ad*(ad+p*b),den=p*p;
 return [surd(C,-2n,D,den),surd(C,2n,D,den)]}
function q(m,r,s=1n){let [a,d,p,b]=m.map(n);return (r*p-s*b)**2n-4n*r*s*a*d}
function contains(I,r,s){if(!I)return false;let v=surd(r,0n,0n,s);return cmp(I[0],v)<0&&cmp(v,I[1])<0}
function common(ms){let lo=zero,hi=inf;for(const m of ms){const I=interval(m);if(!I)return null;if(cmp(lo,I[0])<0)lo=I[0];if(cmp(hi,I[1])>0)hi=I[1]}return cmp(lo,hi)<0?[lo,hi]:null}
function frac(r,s){return s<0n?[-r,-s]:[r,s]}
function pairOther(m,nm){
 let [a,d,p,b]=m.map(n),[e,f,h,j]=nm.map(n),A=a*d,B=e*f;
 // independent minimization of max of two normalized monic quadratics
 if(!p&&!h)return true;
 if(!p){return pairOther(nm,m)}
 if(!h){let c=p*b+2n*A,den=p*p,L=j*j,T=4n*B;
  return c*T>den*L?q(m,c,den)<0n:q(m,L,T)<0n}
 let c=p*b+2n*A,ev=h*j+2n*B,pp=p*p,hh=h*h;
 let points=[[c,pp],[ev,hh]];
 // q1/pp=q2/hh gives 2(c*hh-ev*pp)r=(b*b*hh-j*j*pp).
 let den=2n*(c*hh-ev*pp);if(den)points.push(frac(b*b*hh-j*j*pp,den));
 return points.some(([r,s])=>r>0n&&q(m,r,s)<0n&&q(nm,r,s)<0n)
}
function margin(m,r,s){let [a,d,p,b]=m.map(n);let U=r*a,V=s*d,W=r*p-s*b;
 return {U,V,W,det4:4n*U*V-W*W,trace:U+V}}
let modes=[];for(let a of [1,2,4])for(let d of [1,3])for(let p=-4;p<=4;p++)for(let b=-4;b<=4;b++)modes.push([a,d,p,b]);
const str=(v)=>JSON.parse(JSON.stringify(v,(_,w)=>typeof w==='bigint'?w.toString():w));
let single=0,ratio=0,psd=0,reject=0,indef=0,exactEndpoints=0,nonlinear=0;let ratios=[[1,16],[1,8],[1,4],[1,2],[1,1],[2,1],[4,1],[8,1],[16,1],[3,2],[2,3],[5,7]];
for(const m of modes){let I=interval(m),[a,d,p,b]=m.map(n);ck(!!I===(a*d+p*b>0n),'existence');single++;
 if(I&&p){for(const o of I){const {a:C,b:H,d:D,c:T}=o; // evaluate polynomial at exact surd
 let P=p*p*(C*C+H*H*D)-2n*(p*b+2n*a*d)*C*T+b*b*T*T;
 let Q=2n*p*p*C*H-2n*(p*b+2n*a*d)*H*T;
 ck(s1(P,Q,D)===0,'endpoint');exactEndpoints++}}
 for(const [r0,s0] of ratios){let r=n(r0),s=n(s0),M=margin(m,r,s),qv=q(m,r,s);
  ck(contains(I,r,s)===(qv<0n),'ratio');ck(M.det4===-qv,'positive definite determinant');ratio++;
  if(qv===0n)psd++;if(qv>0n)indef++;if(qv>=0n)reject++;
  // nonlinear example f=x+x^3, g=z+2 z^3, h=1+x^2, k=1+2z^2
  let x=BigInt((r0+s0)%7-3),z=BigInt((r0+2*s0)%7-3),F=x+x**3n,G=z+2n*z**3n;
  let dx=-a*F+p*G,dz=-b*F-d*G,der=r*F*dx+s*G*dz,formula=-M.U*F*F-M.V*G*G+M.W*F*G;
  ck(der===formula,'chain rule');if(qv<0n&&(x||z))ck(der<0n,'strict');nonlinear++;
  // det/trace lower bound in exact integral scaling when strict
  if(qv<0n)ck(-4n*M.trace*der >= M.det4*(F*F+G*G),'eigenvalue bound');
  if(full)rows.push({type:'ratio',mode:m,r:[r0,s0],gate:qv.toString(),chain:der.toString(),state:[Number(x),Number(z)]})
 }
}
let pair=0,pairFails=0,pairPass=0,triples=0,tripFails=0,tripPass=0,vertex=0,box=0;
const selected=modes.filter((_,i)=>i%4===0).concat([[1,1,100,1],[1,1,1,100],[1,1,3,1],[1,1,1,3],[1,1,1,-1],[1,1,0,0]]);
for(let i=0;i<selected.length;i++)for(let j=i;j<selected.length;j++){let m=selected[i],k=selected[j],c=common([m,k]),base=pairOther(m,k);
 ck(!!c===base,'pair minimax');pair++;if(c)pairPass++;else pairFails++;
 if(full)rows.push({type:'pair',m,k,common:c?str(c):null,independent:base})}
let seed=555;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let i=0;i<1800;i++){let ms=Array.from({length:3},()=>selected[rand(selected.length)]);let c=common(ms),pairs=pairOther(ms[0],ms[1])&&pairOther(ms[0],ms[2])&&pairOther(ms[1],ms[2]);ck(!!c===pairs,'Helly');triples++;if(c)tripPass++;else tripFails++;if(full)rows.push({type:'triple',ms,common:c?str(c):null,pairs})}
for(let i=0;i<1800;i++){let ms=Array.from({length:3},()=>modes[rand(modes.length)]),[r,s]=ratios[rand(ratios.length)].map(n);
 let weights=[1+rand(5),1+rand(5),1+rand(5)],M=[0,0,0,0];ms.forEach((m,j)=>m.forEach((x,k)=>M[k]+=weights[j]*x));
 let v=ms.every(m=>q(m,r,s)<0n);if(v)ck(q(M,r,s)<0n,'convex vertices');
 let [a,d,p,b]=M.map(n);ck(a>0n&&d>0n,'positive');
 vertex++;if(full)rows.push({type:'vertex',ms,weights,r:[Number(r),Number(s)],pass:v,mixtureGate:q(M,r,s).toString()})}
for(let i=0;i<1200;i++){let a=1+rand(4),d=1+rand(5),p=-4+rand(9),b=-4+rand(9),P=p+rand(5),B=b+rand(5),[r,s]=ratios[rand(ratios.length)].map(n);
 let left=r*n(p)-s*n(B),right=r*n(P)-s*n(b),w=left*left>right*right?left*left:right*right,cert=w<4n*r*s*n(a*d);
 let exact=true;for(let aa of [a,a+2])for(let dd of [d,d+3])for(let pp of [p,P])for(let bb of [b,B])if(q([aa,dd,pp,bb],r,s)>=0n)exact=false;
 ck(cert===exact,'box extrema');box++;if(full)rows.push({type:'box',bounds:[[a,a+2],[d,d+3],[p,P],[b,B]],r:[Number(r),Number(s)],cert})}
const examples={disjoint:!common([[1,1,100,1],[1,1,1,100]]),touching:!common([[1,1,3,1],[1,1,1,3]]),marginal:q([1,1,1,-1],1n)===0n,strictExample:q([2,3,4,2],1n,2n)<0n,box:q([2,3,3,1],1n)<0n};ck(Object.values(examples).every(Boolean),'examples');
const result={run:555,single,ratio,exactEndpoints,psd,indef,reject,nonlinear,pair,pairPass,pairFails,triples,tripPass,tripFails,vertex,box,checks,examples,scope:'conditional separable nonlinear flow, exact diagonal certificate, not a new stability theorem nor physical law'};
console.log(JSON.stringify(full?{summary:result,rows}:result));
```

## Original compact result
```json
{"run":555,"single":486,"ratio":5832,"exactEndpoints":600,"psd":84,"indef":3066,"reject":3150,"nonlinear":5832,"pair":8256,"pairPass":4042,"pairFails":4214,"triples":1800,"tripPass":463,"tripFails":1337,"vertex":1800,"box":1200,"checks":37233,"examples":{"disjoint":true,"touching":true,"marginal":true,"strictExample":true,"box":true},"scope":"conditional separable nonlinear flow, exact diagonal certificate, not a new stability theorem nor physical law"}
```

Full replay via node program.js --full: 18,888 rows, 1,934,105 ASCII bytes with terminal newline. Public-safe synthetic input grids declared in program. Scope: structural conditional only. Ready for next daily publisher; not published in this task.
