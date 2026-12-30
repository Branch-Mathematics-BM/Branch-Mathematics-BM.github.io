# Run 606 — Complete joint inverse-power aperture receiver with one known exterior moment

Date 2026-12-29 UTC. Exact conditional theorem and rational replay, staged and unpublished. Conventional spherical isotropic comparison only.

## Why
Run 600 derived individual inverse-power moment bounds, and Run 603 proved sharp limiting slopes at the common principal vertices and necessary joint wedges. A wedge can admit impossible paired pressure and force values. Rather than treating these two responses independently, derive the entire jointly admissible region in the simplest nontrivial strict moment case, N=1. This is positive-measure moment geometry and generalized interpolation, applied to the BM receiver interface; no invention of ordinary convexity/interpolation claimed. Conventional and mathematics baselines pinned in Run 603: NIST DLMF §3.5 https://dlmf.nist.gov/3.5 and Cappellari 2015 https://arxiv.org/abs/1504.05533.

## 1. Exact contract
Same finite exterior drop law as Runs 584,588,600,603. A nonnegative probability law μ supported on S∈[a,b], h<a<b, normalized mass 1 and mean m=E S known exactly. Strict case a<m<b; at either endpoint the law is uniquely the point mass there. In the spherical isotropic Abel/Jeans comparison S is squared projected radius, h=r². Let
K_s(S)=(S−h)^−s, K_t(S)=(S−h)^−t, t>s>0,
x=E K_s, y=E K_t.
For the conditional aperture problem s=1/2,t=3/2, p_tail=P_A x/π and p′_tail=P_A r y/π, with inward force g=−p′_rad/ν when tracer ν>0. The remaining known aperture contributions must be added separately. Here only probability laws with fixed mean and common exterior support are studied. No actual measured mean, observed force, nonnegative equilibrium distribution function, native H/writer, compact-to-galactic transfer, or holdout data.

## 2. Admissible first response and forced two-node curves
K_s strictly convex and decreasing on [a,b], so
x_min=K_s(m), x_max=((b−m)K_s(a)+(m−a)K_s(b))/(b−a).
Jensen gives lower inequality, endpoint chord upper. Strict convexity implies equality only at μ=δ_m or μ=(b−m)/(b−a)δ_a+(m−a)/(b−a)δ_b, respectively; corresponding y fixed uniquely. Every x between is obtainable (mix those two measures).

For an interior x define a left-anchored two-node family for z∈[m,b]:
μ_L(z)=(z−m)/(z−a)δ_a+(m−a)/(z−a)δ_z.
Its x response
X_L(z)=K_s(a)+(m−a)[K_s(z)−K_s(a)]/(z−a)
strictly increases in z, because the secant slope of a strictly convex differentiable function increases strictly with its right endpoint. Direct derivative sign: numerator derivative times interval minus the function difference is ∫_a^z(K_s′(z)−K_s′(u))du>0. Values at m,b are x_min,x_max. Thus exactly one z_L∈(m,b) solves X_L(z_L)=x; both weights strictly positive.

For the right-anchored family z∈[a,m]:
μ_R(z)=(b−m)/(b−z)δ_z+(m−z)/(b−z)δ_b.
X_R(z)=K_s(b)+(m−b)[K_s(b)−K_s(z)]/(b−z).
The secant slope to fixed right endpoint strictly increases with z (derivative numerator ∫_z^b(K_s′(u)−K_s′(z))du>0); m−b<0, so X_R strictly decreases. At a,m the values are x_max,x_min. Thus exactly one z_R∈(a,m) solves X_R(z_R)=x. Both rules preserve mean and first response exactly. These scalar solves are ordinary bracketed monotone equations, not empirical fits. At endpoints use unique degenerate/endpoint laws instead of dividing by an interval with coincident nodes.

## 3. Sharp second-response certificates
For either endpoint E∈{a,b} and corresponding interior z, interpolate K_t by
I(S)=A+B S+C K_s(S)
matching K_t(E), K_t(z), K_t′(z). Coefficient C determined explicitly by removing tangent terms:
C=[K_t(E)−K_t(z)−K_t′(z)(E−z)]/[K_s(E)−K_s(z)−K_s′(z)(E−z)].
Denominator strictly positive by strict convexity and E≠z. Then B=K_t′(z)−C K_s′(z), A=K_t(z)−Bz−C K_s(z). These identities solve all three constraints uniquely.

For E<z the tangent residual of K_i equals ∫_E^z (u−E)K_i″(u)du; for E>z it equals ∫_z^E (E−u)K_i″(u)du. Therefore C is a positive weighted average of
D(u)=K_t″(u)/K_s″(u)=t(t+1)/[s(s+1)]·(u−h)^−(t−s).
D strictly decreases. Left endpoint E=a: C>D(z); right endpoint E=b: C<D(z), both strict. For residual R=K_t−I,
R″(S)=K_s″(S)(D(S)−C).
It has at most one zero on [a,b], since D strictly decreases and K_s″>0; it vanishes exactly once between E and z by the weighted average. Hence R cannot have more than three zeros counting multiplicities: four zeros (including repeated zeros) would force at least two distinct zeros of R″ by Rolle, or a multiple zero of R″; the only zero of R″ is simple since D′<0 and K_s″>0. More directly, if R had another distinct zero in addition to E and z (where R′(z)=0), R′ would have at least three distinct zeros by Rolle and R″ at least two distinct zeros. Prescribed zeros E,z and R′(z)=0 already use the three allowed conditions. Left residual curvature R″(z)<0, so R<0 near z off z, and absence of any other zero plus continuity gives strictly R<0 throughout [a,b] except E,z. Right R″(z)>0 gives strictly R>0 off E,z. Endpoint fixed, no assumption of a shared unspecified mean-value point.

Thus pointwise left I_L≥K_t and right I_R≤K_t, strict outside their nodes. Integrate over any admissible μ: E I=A+B m+C x depends only on known constraints. Since its two-node law is supported at interpolation zeros, its y equals E I exactly. Therefore
Y_lo(x)=E_{μ_R(z_R)}K_t=A_R+B_R m+C_R x,
Y_hi(x)=E_{μ_L(z_L)}K_t=A_L+B_L m+C_L x,
and Y_lo(x)≤y≤Y_hi(x). The weights force unique extremal law on each rule's support; equality cannot occur at any other law, by strict residual sign. For interior x the two laws have disjoint supports (a<z_R<m<z_L<b), so y_lo<y_hi.

## 4. Entire region, not just bounds
Any admissible law must satisfy the x interval and vertical y interval just derived. Conversely, for any x in the strict interior and y in [Y_lo(x),Y_hi(x)], set θ=(y−Y_lo)/(Y_hi−Y_lo)∈[0,1], then μ=θ μ_L+(1−θ)μ_R has exact mass, mean, x and y. Endpoints use the unique laws from section 2. Thus the complete joint image under this contract is
{(x,y): x_min≤x≤x_max, Y_lo(x)≤y≤Y_hi(x)},
with endpoints defined by continuity or directly. A four-node mixture constructs every interior pair; no assertion of minimum node count. Convexity of the image follows directly from mixing any two admitted laws, hence Y_lo is convex and Y_hi concave. In fact both bounds are strict between distinct interior x values: mixing distinct unique lower laws cannot be the unique two-node lower law at intermediate x, because one endpoint is common but their interior nodes differ by strict monotonicity; similarly upper. This is strict convexity/concavity on the interior. The two bounding curves are not straight lines. Different x values on the same curve correspond to different mean-preserving rules. A necessary wedge or independent scalar box is therefore not the full joint map. This exact sufficiency result is proved only for N=1; general N previously has joint wedge restrictions and remains to be addressed.

## 5. Explicit half-power construction
For s=1/2 put U=√(S−h)>0. Let E=e²+h endpoint and z=u²+h interior, M=m−h. The mean-forced two-node response is
x=(u²+eu+e²−M)/(e u(e+u)).
Indeed the weight at e is (u²−M)/(u²−e²), with complement (M−e²)/(u²−e²); substitute 1/e,1/u and cancel factor u−e (nodes distinct). Rearrange:
(1−x e)u(u+e)=M−e².
For the left endpoint x<1/e (strict m>E and finite law); right endpoint x>1/e. Numerator M−e² has the same sign as 1−xe. Thus Q=(M−e²)/(1−xe)>0 and
u=(−e+√(e²+4Q))/2.
Choose e=√(a−h) or √(b−h). Positive root unique, proven interior by section 2. For t=3/2, second response uses 1/e³ and 1/u³ with same weights. This is an explicit algebraic receiver construction for standard aperture kernels, not an observational fit. If units are physical, quantities retain their dimensions (x inverse length, y inverse length cubed); avoid treating them as comparable unitless observables.

## 6. Worked exact witnesses
Let h=1, a=2,b=26, z_L=17,z_R=5 (square-offset roots e_L=1,e_R=5,u_L=4,u_R=2). The common mean is m=74/5, x=9/25, y_lo=44/625, y_hi=4/25. These values from positive two-node rules match both constraints. For y=(44/625+4/25)/2=72/625, mix the two laws equally. The endpoints and any intermediate y are all admitted with exactly the same x and m. Values outside the interval are impossible even if the separate marginal of y includes them.

Second exact fixture demonstrates even Run 603's safe derivative wedge is insufficient: h=1,a=2,b=82,z_L=26,z_R=10, mean m=1138/49, so √(m−h)=33/7. At x=43/147 the exact joint slice is [121/3969,451/3675]. The Run603 safe slope limits for N=1 are [5/81,5]. The lower principal vertex is (7/33,343/35937) and upper (337/441,3751/5103). Intersecting both safe wedges at this x gives [229913/15848217,724657/1760913], strictly wider (lower endpoint below exact y_lo and upper above y_hi). This is a counterexample to treating that inexpensive derivative wedge as sufficient, not to the Run603 theorem which gave a necessary condition only. We do not compare against optimized residual-quotient slope constants here.

For the physical interface scale x,y by P_A/π,P_A r/π, then negate the radial stress derivative and divide by positive ν for inward acceleration (adding separately known aperture terms). This translates the paired interval with correct units and sign. A negative inferred force in a conditional inversion need not correspond to a physically admissible equilibrium; no observed moment, DF or new gravity law established.

## 7. Independent exact replay
Standalone Node.js BigInt rational arithmetic. For each fixture specify square-offset roots A<B and A<R<L<B, powers s=k/2,t=l/2. Derive common mean from intersection of two secant lines of K_s (left at A,L and right at R,B), verify m strictly between S(R),S(L), common moments and x. Compare exact direct second-response evaluations and separate generalized interpolation linear solve, strict residual signs on rational grid, curvature at interior nodes, monotone first-response families. Exhaust all 3-node subsets of the grid using independent linear constraint solution; retain only nonnegative weights and check exact bounds. Rejected triples are negative-weight solutions to the fixed mass/mean/x constraints, not experimental failures or physical exclusions. Nine mixtures per pair verify every tested interior y and constraints; proof covers the continuum. Check exact half-power inverse root equation when k=1. Find a rational mean-square fixture for exact comparison to Run603 safe wedge. Rational finite tests supplement the analytical proof. Original initial fractional fixture i=12 was rejected because its interior node collided with right endpoint (violates strict fixture premise); the loop was restricted to i≤11, no valid case omitted. No numerical tolerances, physical data or performance claim.

## Original runnable program (Node.js)
```js
"use strict";let assertions=0,groups=[],residualChecks=0,feasibleTriples=0,rejectedTriples=0,mixChecks=0,monotoneChecks=0,rootChecks=0,wedgeFailures=0;function ck(v,m){assertions++;if(!v)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");let g=gcd(a,b);if(b<0n)g=-g;this.a=a/g;this.b=b/g;}add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}neg(){return new Q(-this.a,this.b)}sub(y){return this.add(y.neg())}mul(y){return new Q(this.a*y.a,this.b*y.b)}div(y){return new Q(this.a*y.b,this.b*y.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}pow(k){return new Q(this.a**BigInt(k),this.b**BigInt(k))}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b)=>new Q(a,b),Z=q(0),O=q(1),a=q(2),b=q(50),h=q(1),S=r=>O.add(r.pow(2)),sum=a=>a.reduce((s,x)=>s.add(x),Z),val=(p,x)=>p.reduceRight((s,c)=>s.mul(x).add(c),Z),der=(p,x)=>val(p.slice(1).map((c,i)=>c.mul(q(i+1))),x),kernel=(r,k)=>O.div(r.pow(k));
function solve(A,b){let n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let i=M.findIndex((r,k)=>k>=j&&r[j].a);if(i<0)throw Error("singular");[M[j],M[i]]=[M[i],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let k=0;k<n;k++)if(k!==j){let t=M[k][j];M[k]=M[k].map((x,l)=>x.sub(t.mul(M[j][l])));}}return M.map(r=>r[n]);}
function powers(x,N){return Array.from({length:N+1},(_,i)=>x.pow(i));}
function drow(x,N){return Array.from({length:N+1},(_,i)=>i?x.pow(i-1).mul(q(i)):Z);}
const moment=(rs,w,N)=>Array.from({length:N+1},(_,j)=>sum(rs.map((r,i)=>w[i].mul(S(r).pow(j))))),meanK=(rs,w,k)=>sum(rs.map((r,i)=>w[i].mul(kernel(r,k)))),equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x.cmp(b[i])===0);

function weight2(r,z,m){let u=S(r),v=S(z),w=m.sub(v).div(u.sub(v));return [w,O.sub(w)];}
function line(r,z,k){let f=kernel(r,k),g=kernel(z,k),s=g.sub(f).div(S(z).sub(S(r)));return [f.sub(s.mul(S(r))),s];}
function at(l,x){return l[0].add(l[1].mul(x));}
function dK(r,k){return q(-k,2).mul(kernel(r,k+2));}
function ddK(r,k){return q(k*(k+2),4).mul(kernel(r,k+4));}
function herm(E,Zr,k,l){let a=[O,S(E),kernel(E,k)],b=[O,S(Zr),kernel(Zr,k)],c=[Z,O,dK(Zr,k)],v=[kernel(E,l),kernel(Zr,l),dK(Zr,l)],p=solve([a,b,c],v);for(let i=0;i<3;i++)ck(sum([a,b,c][i].map((x,j)=>x.mul(p[j]))).cmp(v[i])===0,"generalized Hermite");return p;}
function res(p,r,k,l){return kernel(r,l).sub(p[0].add(p[1].mul(S(r))).add(p[2].mul(kernel(r,k))));}
function fixture(A,B,L,R,k,l,tag){let left=[A,L],right=[R,B],ll=line(A,L,k),rr=line(R,B,k);
let m=rr[0].sub(ll[0]).div(ll[1].sub(rr[1]));ck(m.cmp(S(R))>0&&m.cmp(S(L))<0,"mean between nodes");
let wL=weight2(A,L,m),wR=weight2(R,B,m),x=meanK(left,wL,k),ylo=meanK(right,wR,l),yhi=meanK(left,wL,l);
ck(equal(moment(left,wL,1),moment(right,wR,1)),"common moment");ck(meanK(right,wR,k).cmp(x)===0,"same x");ck(ylo.cmp(yhi)<0,"strict slice");
let pL=herm(A,L,k,l),pR=herm(B,R,k,l);ck(ddK(L,l).sub(pL[2].mul(ddK(L,k))).cmp(Z)<0,"left curvature");ck(ddK(R,l).sub(pR[2].mul(ddK(R,k))).cmp(Z)>0,"right curvature");
ck(pL[0].add(pL[1].mul(m)).add(pL[2].mul(x)).cmp(yhi)===0,"upper certificate");ck(pR[0].add(pR[1].mul(m)).add(pR[2].mul(x)).cmp(ylo)===0,"lower certificate");
let points=Array.from({length:13},(_,i)=>A.add(B.sub(A).mul(q(i,12))));for(let v of [L,R])if(!points.some(p=>p.cmp(v)===0))points.push(v);points.sort((a,b)=>a.cmp(b));
let samples=[];for(let r of points){let f=res(pL,r,k,l),g=res(pR,r,k,l),leftNode=r.cmp(A)===0||r.cmp(L)===0,rightNode=r.cmp(B)===0||r.cmp(R)===0;ck(f.cmp(Z)===(leftNode?0:-1)&&g.cmp(Z)===(rightNode?0:1),"strict residual sign");residualChecks++;samples.push({r,f,g});}
let leftCandidates=points.filter(r=>S(r).cmp(m)>0),rightCandidates=points.filter(r=>S(r).cmp(m)<0),lc=[],rc=[];for(let r of leftCandidates)lc.push([r,meanK([A,r],weight2(A,r,m),k)]);for(let r of rightCandidates)rc.push([r,meanK([r,B],weight2(r,B,m),k)]);
for(let i=1;i<lc.length;i++){ck(lc[i][1].cmp(lc[i-1][1])>0,"left monotone");monotoneChecks++;}
for(let i=1;i<rc.length;i++){ck(rc[i][1].cmp(rc[i-1][1])<0,"right monotone");monotoneChecks++;}
let triples=[];for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++)for(let v=j+1;v<points.length;v++){let rs=[points[i],points[j],points[v]],M=[rs.map(()=>O),rs.map(S),rs.map(r=>kernel(r,k))],w=solve(M,[O,m,x]);if(w.some(z=>z.cmp(Z)<0)){rejectedTriples++;continue;}let y=meanK(rs,w,l);ck(equal(moment(rs,w,1),[O,m])&&meanK(rs,w,k).cmp(x)===0,"triple constraints");ck(y.cmp(ylo)>=0&&y.cmp(yhi)<=0,"triple bounds");feasibleTriples++;triples.push({rs,w,y});}
let mixes=[];for(let i=0;i<=8;i++){let e=q(i,8),w=[...wL.map(v=>v.mul(e)),...wR.map(v=>v.mul(O.sub(e)))],rs=[...left,...right],y=meanK(rs,w,l);ck(equal(moment(rs,w,1),[O,m])&&meanK(rs,w,k).cmp(x)===0&&y.cmp(yhi.mul(e).add(ylo.mul(O.sub(e))))===0,"slice convex mixture");mixChecks++;mixes.push({e,y,w});}
if(k===1){let M=m.sub(h);for(let [E,Zr] of [[A,L],[B,R]]){let value=O.sub(x.mul(E)).mul(Zr).mul(Zr.add(E));ck(value.cmp(M.sub(E.pow(2)))===0,"exact inverse-square root equation");rootChecks++;}}
let wedge=null;if(k===1&&l===3){let M=m.sub(h);for(let denom=1;denom<=12;denom++)for(let num=1;num<=84;num++){let z=q(num,denom);if(z.pow(2).cmp(M)!==0)continue;let x0=kernel(z,k),y0=kernel(z,l),wU=weight2(A,B,m),x1=meanK([A,B],wU,k),y1=meanK([A,B],wU,l),dmin=q(5).div(B.pow(2)),dmax=q(5).div(A.pow(2));
let low1=y0.add(dmin.mul(x.sub(x0))),low2=y1.sub(dmax.mul(x1.sub(x))),high1=y0.add(dmax.mul(x.sub(x0))),high2=y1.sub(dmin.mul(x1.sub(x))),low=low1.cmp(low2)>0?low1:low2,high=high1.cmp(high2)<0?high1:high2;
ck(low.cmp(ylo)<=0&&high.cmp(yhi)>=0,"safe 603 wedge");if(low.cmp(ylo)<0||high.cmp(yhi)>0)wedgeFailures++;wedge={z,x0,y0,x1,y1,low,high};break;} }
groups.push({tag,A,B,L,R,k,l,m,x,ylo,yhi,wL,wR,pL,pR,samples,lc,rc,triples,mixes,wedge});}
for(let [A,B] of [[1,5],[1,7],[2,8],[1,9]])for(let R=A+1;R<B-1;R++)for(let L=R+1;L<B;L++)if((A+R+L+B)%3===0)for(let [k,l] of [[1,3],[1,5],[2,4],[3,5]])fixture(q(A),q(B),q(L),q(R),k,l,"integer-squares");
for(let i=1;i<=11;i++){let A=q(2,3),B=q(13,2),R=q(9+i,6),L=q(27+i,6);fixture(A,B,L,R,1,3,"fractional-square");}
// Search a nontrivial rational mean-square fixture for a fully exact safe-wedge comparison.
let found=false;outer:for(let A=1;A<=4;A++)for(let B=A+3;B<=20;B++)for(let R=A+1;R<B-1;R++)for(let L=R+1;L<B;L++){let ll=line(q(A),q(L),1),rr=line(q(R),q(B),1),m=rr[0].sub(ll[0]).div(ll[1].sub(rr[1])).sub(h);for(let den=1;den<=12;den++)for(let num=den*A+1;num<den*B&&num<=84;num++)if(q(num,den).pow(2).cmp(m)===0){fixture(q(A),q(B),q(L),q(R),1,3,"exact-mean-square-wedge");found=true;break outer;}}
ck(found,"mean square witness");
let W=groups.find(g=>g.tag==="exact-mean-square-wedge");ck(W.wedge&&wedgeFailures>0,"wedge is not sufficient");
let summary={run:606,assertions,groups:groups.length,residualChecks,feasibleTriples,rejectedTriples,mixChecks,monotoneChecks,rootChecks,wedgeFailures,example:{A:W.A,B:W.B,L:W.L,R:W.R,mean:W.m,x:W.x,lo:W.ylo,hi:W.yhi,wedge:W.wedge},scope:"conventional spherical isotropic moment contract; exact N=1 joint inverse-power region, no physical inference"};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,raw:groups}:summary));
```

## Original compact result
```json
{"run":606,"assertions":14966,"groups":68,"residualChecks":938,"feasibleTriples":5789,"rejectedTriples":18118,"mixChecks":612,"monotoneChecks":802,"rootChecks":80,"wedgeFailures":2,"example":{"A":"1","B":"9","L":"5","R":"3","mean":"1138/49","x":"43/147","lo":"121/3969","hi":"451/3675","wedge":{"z":"33/7","x0":"7/33","y0":"343/35937","x1":"337/441","y1":"3751/5103","low":"229913/15848217","high":"724657/1760913"}},"scope":"conventional spherical isotropic moment contract; exact N=1 joint inverse-power region, no physical inference"}
```
Full mode emits 68 groups and 718459 ASCII bytes including final newline.
