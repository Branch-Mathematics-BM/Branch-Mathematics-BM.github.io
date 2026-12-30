# Run 612 — Complete three-known-moment joint inverse-power aperture receiver

Date 2026-12-30 UTC. Conditional exact mathematical theorem and rational replay, staged unpublished. Conventional spherical isotropic comparison only.

## Why

Runs 600, 603, 606 and 609 successively derived all-order individual moment bounds, joint necessary wedges, and complete two-response sets with one and two known moments. Are three known moments enough to derive both extremal node laws without inducing a pattern from those cases? A marginal force interval is not the joint pressure/force receiver. Here use actual existence of extremizers in compact moment geometry, a derivative zero count, and sign constraints. Standard moment theory and Hermite interpolation are comparators, not asserted BM inventions. Prior pinned comparisons: NIST DLMF §3.5 https://dlmf.nist.gov/3.5; Cappellari 2015 https://arxiv.org/abs/1504.05533. No newly opened observational or holdout data.

## 1. Domain, known moments, first aperture

Let μ be a probability measure on S∈[a,b], h<a<b, let m_j=E S^j for j=1,2,3, with m₀=1. Known vector m=(m₁,m₂,m₃) lies in the moment body C₃=conv{(S,S²,S³):S∈[a,b]}. This convex hull is compact (finite-dimensional Carathéodory; compact parametrized simplex of at most four nodes). Every law gives a point in it, by approximation of continuous functions on a compact interval; every point is a finite positive law. If m is infeasible, no receiver exists. If m is on its boundary, a supporting affine functional is a nonzero degree≤3 polynomial nonnegative on [a,b], with E polynomial=0. Every compatible law is supported on its finite zero set (at most three distinct nodes), and weights are forced by Vandermonde moment rows. Hence at feasible boundary m the law is unique and so is (x,y). The main theorem assumes m in the ordinary interior; C₃ has full dimension by polynomial independence. This agrees with the strict moment case of Run 600.

Define K_s=(S−h)^−s and K_t=(S−h)^−t, with t>s>0; x=E K_s, y=E K_t. For m interior, the marginal range x is the Run 600 N=3 principal interval: the lower rule is the two-interior-node Gaussian law, matching m₀..m₃, the upper is the Lobatto law on both endpoints and an interior node. The fourth derivative K_s^{(4)}>0; Hermite remainder sign is positive for the two double nodes and negative for endpoints plus a double interior node. Thus sharp min/max, each unique by strict off-node residual and fixed moment weights. Mixtures realize intermediate x. Interior m implies these rules have their stated distinct nodes and positive weights by Run 600. At x equal to either extreme the principal law is forced, so y is uniquely prescribed. We now assume x strictly between its two extrema.

## 2. Attainment, interiority and supporting residual

Let C₄=conv{(S,S²,S³,K_s(S))}, C₅=conv{(S,S²,S³,K_s(S),K_t(S))}, both compact by the argument above. They have full respective dimensions: a nontrivial affine relation among these coordinates would be a polynomial through degree 3 plus coefficients of the kernels identically zero. Four differentiations and division by K_s^{(4)}>0 gives const + const·D(S), D=(t)_4/(s)_4·(S−h)^−(t−s), strictly decreasing. Both constants must vanish; remaining polynomial must vanish. Here (s)_4=s(s+1)(s+2)(s+3).

The augmented moment z=(m,x) is interior to C₄. If it lay on the boundary, a nonzero supporting linear functional would either have zero coefficient on x and support C₃ at interior m, impossible, or have nonzero coefficient on x and force it to an endpoint of the m-fixed x interval, also impossible.

The possible y for z is a closed interval with attained extrema. It has positive length: choose an interior ball in C₅ above some projection z₀. Since z is interior to C₄, extend the segment from z₀ through z to another z₁ in C₄ (if z=z₀ use the ball directly). Mix the interior ball's center with any lift of z₁ in a strictly positive convex combination that projects to z; it is an interior point of C₅ because mixing includes a positive-radius ball. Its vertical neighborhood gives distinct y values.

At upper or lower extremum of this vertical slice, the supporting hyperplane theorem gives a nonzero normal. Its coefficient on y cannot be zero because then it would support C₄ at interior z. Since the interval has positive length, upper extremum forces the upper supporting graph and lower the lower one. Normalizing gives I(S)=P₃(S)+λK_s(S), where P₃ has degree≤3, and residual R=K_t−I is nonpositive for upper bound or nonnegative for lower. At the optimal law E R=0 because the hyperplane passes through its moment vector. Continuity and fixed sign force support on zeros of R. This argument proves existence of certificates; it does not assume the form of the optimal law.

## 3. Zero counting forces the two node classes

R^{(4)}=K_s^{(4)}(D−λ), D strictly decreasing. By repeated Rolle counting zeros with multiplicity (endpoint roots counted once unless higher derivatives also vanish), R has at most five zeros counting multiplicity: four differentiations would otherwise force at least two zeros of R^{(4)} counting multiplicity, whereas it has at most one, simple. Simplicity follows from derivative K_s^{(4)}D′<0 at its zero. R is analytic and not identically zero. A sign-definite residual has interior roots of even multiplicity, endpoint roots of at least one. Define weight of support J as 2·number of interior nodes + number of endpoint nodes. Optimal support weight ≤5.

Weight ≤4 is impossible at an interior augmented moment. Suppose such a support. Augment its prescribed roots to weight exactly 4: an odd weight has precisely one endpoint, so first add the other endpoint; an even weight can be filled by distinct interior double nodes; all missing nodes exist on the interval. Enforce zero value at each endpoint used and zero value plus first derivative at each interior node used. These are four homogeneous linear conditions on the five-dimensional space of F=P₃+λK_s. A nonzero solution exists. It has at most four zeros counting multiplicity: λ≠0 makes its fourth derivative nowhere zero, λ=0 gives a polynomial degree≤3. Thus the prescribed roots have exactly their multiplicities, no extras. Interior roots are double and sign cannot change through them; after multiplying by −1 if needed, F≥0 on [a,b], F not identically zero. It vanishes on the alleged support, so E F=0 would support C₄ at z, contradicting interiority. Hence weight is exactly 5. The only possibility is one endpoint and two distinct interior nodes, each strictly positive in the optimal measure (otherwise the actual support has lower weight).

For each such node set, the unique I=P₃+λK_s matching K_t at the endpoint, and value and first derivative at each interior node, exists because the homogeneous system with five vanishing conditions has no nonzero solution by the four-zero bound on F. Thus R has exactly those zeros with multiplicity 1,2,2, no others. In particular R'' is nonzero at each interior node.

## 4. Orientation and uniqueness, not guessed

We prove which endpoint belongs to each extremum. Since K_s^{(4)}>0 and D strictly decreases, R^{(4)} cannot be negative at one point and positive later.

For a left rule on {a,l,u}, a<l<u<b, suppose R positive outside nodes. The two double roots are strict minima with R''(l),R''(u)>0. Each positive gap (a,l) and (l,u) has positive values between zero endpoints; R''<0 at some point in each gap (apply the mean value theorem first to the function and then its derivative, which is positive somewhere and negative later). Thus R'' has ordered signs −,+,−,+. By the mean value theorem R''' has +,−,+ in that order and R^{(4)} has −,+ in order. Contradiction. Interior double roots preserve sign, so the left residual is strictly negative off nodes. It supplies the upper bound.

For a right rule {l,u,b}, suppose R negative outside nodes. The double roots are strict maxima with R''(l),R''(u)<0. Negative gaps (l,u) and (u,b) yield a positive R'' in each, so again there are signs −,+,−,+, implying forbidden negative and later positive R^{(4)}. Thus the right residual is strictly positive off nodes and supplies the lower bound.

Existence from section 2 and weight from section 3 therefore guarantee a left rule μ_L and right rule μ_R for every strictly interior (m,x). They are unique: if two optimizers at the same extremum differed in nodes, their mixture is also an optimizer but its support union has weight>5, a contradiction. If their nodes agree the weights are fixed by moments m₀,m₁,m₂. Equivalently any law supported on either pattern, matching m₀..m₃,x, gives the corresponding sign certificate and is the unique extremizer. This is an implicit system with unknown two internal nodes and three positive weights, five independent constraints. Do not assume all arbitrary real trial roots solve it.

The exact joint receiver is
x_min≤x≤x_max;   Y_min(x)=E_{μ_R}K_t ≤ y ≤ Y_max(x)=E_{μ_L}K_t,
with the endpoint values given by the uniquely forced Gaussian/Lobatto laws. Necessity from residual certificates; sufficiency from positive mixtures of μ_R and μ_L with common m,x. For x in the interior, lower is strictly below upper. The lower graph is strictly convex and the upper graph strictly concave on the open interval: equality in a nontrivial chord would make a mixture of extremizers at distinct x optimal at the intermediate x. Two such left (or right) rules cannot share nodes because weights would be fixed by m₀,m₁,m₂ and then x identical; their mixture contradicts the weight-five bound. Neither the marginal box nor an earlier necessary wedge is an exact joint receiver.

## 5. Explicit reciprocal construction without solving roots

Specialize s=1,t=2, shift z=S−h∈[A,B], A>0. Let M_j=E z^j (known j=1,2,3 from binomial shift); x=E 1/z>0. Introduce ν(dz)=μ(dz)/(xz). This is a probability measure, with known first four moments N₀=1,N₁=1/x,N₂=M₁/x,N₃=M₂/x,N₄=M₃/x. Conversely μ=xzν with unit mass because xN₁=1. Therefore y=x E_ν 1/z. The endpoint rules for μ and ν have the same nodes and positive weights.

For e∈{A,B}, define A_j=N_{j+1}−eN_j (j=0..3), and Δ=A₀A₂−A₁². The signed weighted positive measure |z−e|ν has at least two distinct positive interior support nodes in the extremal rule just established, so its variance numerator Δ>0. Both signs of (z−e) give the same determinant. Thus the polynomial P_e(z)=z²−Q_e z+P_e⁰ vanishing at the two internal nodes is forced by
A₂−Q_e A₁+P_e⁰ A₀=0, A₃−Q_e A₂+P_e⁰ A₁=0,
since (z−e)P_e and z(z−e)P_e vanish on the support and all involved moments are known. Solve:
Q_e=(A₀A₃−A₁A₂)/Δ,
P_e⁰=(A₁A₃−A₂²)/Δ.
Because of the proven support, the roots are strictly interior, distinct and positive, with P_e⁰>0. On it the cubic (z−e)P_e vanishes. Divide by z and take ν expectation, obtaining
Y_e=[M₁−(e+Q_e)+x(P_e⁰+eQ_e)]/(eP_e⁰),
Y_min=Y_B, Y_max=Y_A. This uses only known moments and x, rational expressions even if nodes are irrational. If desired, two interior roots and endpoint weights solve the moment Vandermonde equations. At exterior boundary m or x, use the previously forced law instead of assuming this strict formula's denominators remain nonzero.

Independent algebraic certificate: for this reciprocal pair, multiply residual by z². Interpolant is degree≤3 polynomial in z plus λ/z, so numerator R z² is degree≤5 with constant 1 and zeros e, internal roots doubled. Hence
R_e(z)=−(z−e)(z²−Q_e z+P_e⁰)²/(e(P_e⁰)² z²).
Its sign is explicitly negative for e=A, positive for e=B. Polynomial coefficient expansion proves the residual directly, without numerical root construction. Its integral equals y−Y_e, using moments, giving an alternative finite formula check.

## 6. Physical interface and boundaries

For the same conventional spherical isotropic aperture toy as Runs 584,600,606,609, S is squared projected radius, h=r²; s=1/2,t=3/2, tail pressure p_tail=P_A x/π and derivative p′_tail=P_A r y/π. Local g=−p′_rad/ν_tracer for nonzero positive tracer; combine known non-tail terms before interpreting signs. This theorem is conditional on the positive exterior measure, fixed moments and aperture; not a fitted exterior law. The exact joint bound restricts feasible pairs but does not establish equilibrium DF existence, measured exterior moments, a native SHGD physical writer, a compact-to-galactic transfer, or new gravity. No holdout observed. The mathematical result is independent of those hypotheses; no forcing of distributions into the model.

## 7. Exact verification

Node.js BigInt rational replays. Six ordered rational sqrt-radius points generate the unique signed kernel of the five moment rows by exact linear solve; signs alternate. Positive and negative parts normalized give the two disjoint, valid three-node rules with common m,x. This independently constructs opposite endpoint examples, not approximated numerical roots. Verify exact moments, positive weights, Hermite coefficients, integrated certificates, pointwise residual signs, direct five-node grid feasibility and bounds, and mixtures. Five exponent pairs include half-power physical comparison and reciprocal case; exact reciprocal formula checked against both extremal node polynomials and y. Additional arbitrary strictly positive laws with four or more distinct support points check exact bounds and integrated factored residual identity. Finite replay checks do not replace analytic proof that every feasible interior augmented point has both rules, or justify physical measurements.

Example squared-shift interval [4,256]; sqrt nodes 2,5,7,10,13,16, half-power s=1/2,t=3/2. Shifted moments M₁=515597/7241, M₂=54556277/7241, M₃=7632085037/7241, x=338307/2353325. Exact y∈[15519879/3765320000,281996511/38975768650]. These are synthetic positive moment data, not an observed galaxy.

26,751 exact assertions, 45 paired extremizer groups, 4,410 pointwise residual checks, 1,890 admitted and 3,780 rejected direct five-node support systems, 405 mixtures, nine exact two-endpoint reciprocal comparisons, 240 arbitrary law checks with 10,080 pointwise factorized residual checks, 90 strictly positive support fixtures. Full output contains 45 extremizer groups plus 240 arbitrary measures, 1,650,305 ASCII bytes including newline. Compact contains first half-power and reciprocal fixtures without full grids and one arbitrary example. Exact saved program reproduced output. No physical model confirmation.

## Program

```js
// Run 612. Node.js; exact rational arithmetic; --full emits every fixture and result.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){d=-d;n=-n}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(b){return this.add(q(b).neg())}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d)}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n)}
 pow(n){return n<0?new Q(this.d**BigInt(-n),this.n**BigInt(-n)):new Q(this.n**BigInt(n),this.d**BigInt(n))}
 cmp(b){b=q(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=x=>x instanceof Q?x:new Q(x),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>q(x).mul(b[i]))),eq=(a,b)=>q(a).cmp(b)===0;

let count={assertions:0,groups:0,residual:0,feasible:0,rejected:0,mixtures:0,reciprocal:0,arbitrary:0,arbitraryResidual:0,strictSupport:0},groups=[],random=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}
const choose=(arr,k)=>{if(k===0)return [[]];if(arr.length<k)return [];return choose(arr.slice(1),k-1).map(x=>[arr[0],...x]).concat(choose(arr.slice(1),k))};

const E=u=>u.pow(2), K=(u,p)=>u.pow(-p), Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,p)=>[q(1),E(u),E(u).pow(2),E(u).pow(3),K(u,p)];
const der=(u,p)=>[q(0),q(1),E(u).mul(2),E(u).pow(2).mul(3),Kd(u,p)];
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mom=(nodes,w,p)=>feat(nodes[0],p).map((_,i)=>dot(nodes.map(u=>feat(u,p)[i]),w));
function interp(nodes,duplicate,p,t){let A=[],b=[];for(let i=0;i<nodes.length;i++){A.push(feat(nodes[i],p));b.push(K(nodes[i],t));if(duplicate.includes(i)){A.push(der(nodes[i],p));b.push(Kd(nodes[i],t))}}return solve(A,b)}
function reciprocal(e,mm){let [_,M1,M2,M3,x]=mm,N=[q(1),q(1).div(x),M1.div(x),M2.div(x),M3.div(x)],A=N.slice(0,4).map((n,j)=>N[j+1].sub(e.mul(n)));
 let det=A[0].mul(A[2]).sub(A[1].pow(2));ck(det.cmp(0)>0,'weighted variance');
 let Qsum=A[0].mul(A[3]).sub(A[1].mul(A[2])).div(det),P=A[1].mul(A[3]).sub(A[2].pow(2)).div(det);
 let y=M1.sub(e.add(Qsum)).add(x.mul(P.add(e.mul(Qsum)))).div(e.mul(P));return {e,Qsum,P,y,det,N,A}}
function residualFormula(z,r){return z.sub(r.e).mul(z.pow(2).sub(r.Qsum.mul(z)).add(r.P).pow(2)).neg().div(r.e.mul(r.P.pow(2)).mul(z.pow(2)))}
function run(roots,p,t,idx){let us=roots.map(q),A=E(us[0]),B=E(us[5]),f=us.map(u=>feat(u,p));
 let w=solve(f[0].map((_,i)=>f.slice(0,5).map(r=>r[i])),f[5].map(x=>x.neg())).concat(q(1));
 ck(w.every((x,i)=>x.cmp(0)===(i%2===0?-1:1)),'alternating weights');
 let hiN=[us[0],us[2],us[4]],loN=[us[1],us[3],us[5]],mass=sum([w[1],w[3],w[5]]),hiW=[w[0],w[2],w[4]].map(x=>x.neg().div(mass)),loW=[w[1],w[3],w[5]].map(x=>x.div(mass)),mm=mom(hiN,hiW,p);
 ck(mm.every((x,i)=>eq(x,mom(loN,loW,p)[i])),'shared moments');ck(eq(mm[0],1),'mass');
 // Strict interior base: even the two interior nodes alone force positivity of any nonzero nonnegative cubic on [A,B].
 ck(hiW.every(v=>v.cmp(0)>0)&&loW.every(v=>v.cmp(0)>0),'strict support');count.strictSupport+=2;
 let lo=avg(loN,loW,t),hi=avg(hiN,hiW,t);ck(lo.cmp(hi)<0,'strict bounds');
 let il=interp(loN,[0,1],p,t),ih=interp(hiN,[1,2],p,t);ck(il&&ih,'interpolants invertible');ck(eq(dot(il,mm),lo)&&eq(dot(ih,mm),hi),'integrated certificates');
 let rb=null;if(p===2&&t===4){let low=reciprocal(B,mm),high=reciprocal(A,mm);
 ck(eq(low.Qsum,E(loN[0]).add(E(loN[1])))&&eq(low.P,E(loN[0]).mul(E(loN[1]))),'right quadratic nodes');
 ck(eq(high.Qsum,E(hiN[1]).add(E(hiN[2])))&&eq(high.P,E(hiN[1]).mul(E(hiN[2]))),'left quadratic nodes');
 ck(eq(low.y,lo)&&eq(high.y,hi),'reciprocal exact y');rb={low,high};count.reciprocal++}
 let residuals=[];for(let j=0;j<=48;j++){let u=us[0].add(us[5].sub(us[0]).mul(q(j).div(48))),r1=K(u,t).sub(dot(il,feat(u,p))),r2=K(u,t).sub(dot(ih,feat(u,p)));
 ck(r1.cmp(0)===(loN.some(n=>eq(n,u))?0:1),'lower pointwise');ck(r2.cmp(0)===(hiN.some(n=>eq(n,u))?0:-1),'upper pointwise');count.residual+=2;
 if(rb){ck(eq(r1,residualFormula(E(u),rb.low))&&eq(r2,residualFormula(E(u),rb.high)),'factorized residual')}
 residuals.push({u,r1,r2})}
 let mixtures=[];for(let j=0;j<=8;j++){let theta=q(j).div(8),n=[...loN,...hiN],ww=[...loW.map(w=>w.mul(q(1).sub(theta))),...hiW.map(w=>w.mul(theta))];ck(mom(n,ww,p).every((x,i)=>eq(x,mm[i])),'mixture constraints');let yy=avg(n,ww,t);ck(eq(yy,lo.add(theta.mul(hi.sub(lo)))),'mixture y');count.mixtures++;mixtures.push({theta,y:yy})}
 let grid=us.concat([us[0].add(us[1]).div(2),us[2].add(us[3]).div(2),us[4].add(us[5]).div(2)]).sort((a,b)=>a.cmp(b)),polytopes=[];
 for(let nn of choose(grid,5)){let ff=nn.map(n=>feat(n,p)),ww=solve(ff[0].map((_,i)=>ff.map(f=>f[i])),mm);ck(ww!==null,'T system distinct nonsingular');if(ww.some(r=>r.cmp(0)<0)){count.rejected++;polytopes.push({nodes:nn,w:ww,admitted:false});continue}
 ck(mom(nn,ww,p).every((r,i)=>eq(r,mm[i])),'direct moments');let yy=avg(nn,ww,t);ck(yy.cmp(lo)>=0&&yy.cmp(hi)<=0,'direct bounds');count.feasible++;polytopes.push({nodes:nn,w:ww,y:yy,admitted:true});}
 groups.push({idx,roots:us,p,t,mm,loN,loW,hiN,hiW,lo,hi,il,ih,residuals,mixtures,polytopes,rb});count.groups++;
}
let seed=6122026;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<45;i++){let r=[1+rng(3)];for(let j=1;j<6;j++)r.push(r[j-1]+1+rng(4));let [p,t]=[[1,3],[2,4],[2,6],[1,5],[4,6]][i%5];run(r,p,t,i)}
for(let i=0;i<240;i++){let n=4+rng(5),nodes=[q(1+rng(3))];for(let j=1;j<n;j++)nodes.push(nodes[j-1].add(1+rng(3)));
 let ww=nodes.map(()=>q(1+rng(12))),total=sum(ww);ww=ww.map(w=>w.div(total));let mm=mom(nodes,ww,2),y=avg(nodes,ww,4),aa=E(nodes[0]),bb=E(nodes.at(-1)),lo=reciprocal(bb,mm),hi=reciprocal(aa,mm);
 ck(lo.y.cmp(y)<0&&y.cmp(hi.y)<0,'arbitrary strict interior bounds');
 for(let r of [lo,hi]){let vals=nodes.map(u=>residualFormula(E(u),r));ck(eq(dot(vals,ww),y.sub(r.y)),'integrated exact residual identity');for(let j=0;j<=20;j++){let z=aa.add(bb.sub(aa).mul(q(j).div(20))),v=residualFormula(z,r);ck(r===lo?v.cmp(0)>=0:v.cmp(0)<=0,'arbitrary pointwise factor');count.arbitraryResidual++}}
 random.push({nodes,ww,mm,y,lo,hi});count.arbitrary++;
}
const result={run:612,count,fixture:groups[0],reciprocalFixture:{...groups[1],polytopes:[],residuals:[]},arbitraryFixture:random[0],status:"pass"};
console.log(JSON.stringify(process.argv.includes('--full')?{...result,groups,random}: {...result,fixture:{...result.fixture,polytopes:[],residuals:[]}}));

```

## Original compact result

```json
{"run":612,"count":{"assertions":26751,"groups":45,"residual":4410,"feasible":1890,"rejected":3780,"mixtures":405,"reciprocal":9,"arbitrary":240,"arbitraryResidual":10080,"strictSupport":90},"fixture":{"idx":0,"roots":["2","5","7","10","13","16"],"p":1,"t":3,"mm":["1","515597/7241","54556277/7241","7632085037/7241","338307/2353325"],"loN":["5","10","16"],"loW":["178963/398255","244356/470665","32576/1035463"],"hiN":["2","7","13"],"hiW":["78476/1991275","137718/181025","397901/1991275"],"lo":"15519879/3765320000","hi":"281996511/38975768650","il":["-651033079/19069056000","64493581/211878400000","-12759421/7945440000000","143821/47672640000000","3759529/21187840"],"ih":["-3141039304001/31551264199000","4318432624/3943908024875","-207683013/31551264199000","225747/15775632099500","152748385/346717189"],"residuals":[],"mixtures":[{"theta":"0","y":"15519879/3765320000"},{"theta":"1/8","y":"1125238034793/249444919360000"},{"theta":"1/4","y":"611157562797/124722459680000"},{"theta":"3/8","y":"263878443279/49888983872000"},{"theta":"1/2","y":"354117326799/62361229840000"},{"theta":"5/8","y":"1513546397997/249444919360000"},{"theta":"3/4","y":"805311744399/124722459680000"},{"theta":"7/8","y":"243957225657/35634988480000"},{"theta":"1","y":"281996511/38975768650"}],"polytopes":[],"rb":null},"reciprocalFixture":{"idx":1,"roots":["3","7","11","12","13","16"],"p":2,"t":4,"mm":["1","1015926199/7124071","8776341143/419063","22495020958039/7124071","52759/7124071"],"loN":["7","12","16"],"loW":["277095/7124071","46904832/49868497","1024000/49868497"],"hiN":["3","11","13"],"hiW":["810405/398947976","108340375/199473988","25922403/56992568"],"lo":"172787/2792635832","hi":"875203/11206163683","il":["-496001/398297088","50059/4248502272","-107/2124251136","1/12745506816","6617/112896"],"ih":["-12985402/3763454409","3946/114044073","-589/3763454409","1/3763454409","25669/184041"],"residuals":[],"mixtures":[{"theta":"0","y":"172787/2792635832"},{"theta":"1/8","y":"320805319/5020361329984"},{"theta":"1/4","y":"1158461429/17571264654944"},{"theta":"3/8","y":"2388208483/35142529309888"},{"theta":"1/2","y":"36169031/516801901616"},{"theta":"5/8","y":"2530779733/35142529309888"},{"theta":"3/4","y":"1301032679/17571264654944"},{"theta":"7/8","y":"2673350983/35142529309888"},{"theta":"1","y":"875203/11206163683"}],"polytopes":[],"rb":{"low":{"e":"256","Qsum":"193","P":"7056","y":"172787/2792635832","det":"55058609691072000/2783512081","N":["1","7124071/52759","1015926199/52759","149197799431/52759","3213574422577/7537"],"A":["-6382233/52759","-807835977/52759","-110879307513/52759","-15699615696297/52759"]},"high":{"e":"9","Qsum":"290","P":"20449","y":"875203/11206163683","det":"25314303306240000/2783512081","N":["1","7124071/52759","1015926199/52759","149197799431/52759","3213574422577/7537"],"A":["6649240/52759","951809560/52759","20007780520/7537","21152240763160/52759"]}}},"arbitraryFixture":{"nodes":["3","6","8","11","14","16","17"],"ww":["1/17","5/34","11/34","3/34","3/34","3/17","2/17"],"mm":["1","4545/34","938169/34","228235185/34","1204815785/67113623808"],"y":"246699566010284987/264955205920102612992","lo":{"e":"289","Qsum":"26093831540715/161629770971","P":"541704090178944/161629770971","y":"233413999011075558227129/389140903233281348163108864","det":"19916119508441959323214848/290316215157033245","N":["1","67113623808/1204815785","1794302471808/240963157","1851880039244928/1204815785","90104060857878144/240963157"],"A":["-281078138057/1204815785","-10424324921472/1204815785","-740887032517632/1204815785","-84673027052393472/1204815785"]},"hi":{"e":"9","Qsum":"16666294717741/51507232681","P":"857090324280960/51507232681","y":"3894852546110795043067/3834829172884605169139712","det":"1185898447232658376132608/58063243031406649","N":["1","67113623808/1204815785","1794302471808/240963157","1851880039244928/1204815785","90104060857878144/240963157"],"A":["56270281743/1204815785","8367489744768/1204815785","1771136428013568/1204815785","433853383936186368/1204815785"]}},"status":"pass"}
```
