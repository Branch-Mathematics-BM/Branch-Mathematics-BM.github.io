# Run 609 — Complete joint inverse-power aperture receiver with two known exterior moments

Date 2026-12-30 UTC. Exact conditional theorem and rational replay. Staged and unpublished. Conventional spherical isotropic comparison only.

## Why
Run 588 derived second-moment marginal bounds, 600 all-order marginal bounds, 603 joint principal-vertex slope wedges, and 606 the complete joint region for one known mean. A marginal interval or a wedge can still admit impossible paired pressure and force values. Add an exact second moment and derive the entire joint image without assuming a particular density or interpreting an empirical pattern as a law. This is positive-measure moment geometry and generalized interpolation applied to the BM receiver contract, not an asserted invention of ordinary moment methods. Prior pinned comparators: NIST DLMF §3.5 https://dlmf.nist.gov/3.5 and Cappellari 2015 https://arxiv.org/abs/1504.05533 (conventional spherical comparison). No new observational source used.

## 1. Domain and native contract
Let μ be a nonnegative probability law on S∈[a,b], with h<a<b; known mean m=ES, variance v=E(S−m)² and second raw moment m₂=m²+v. Strict case a<m<b and 0<v<(m−a)(b−m). Outside the closed mean/variance feasibility bounds no such law exists. At v=0 the only law is δ_m, and at maximal variance the only law is the mean-forced endpoints mixture (follows from E[(S−a)(b−S)]≥0 with equality only on endpoints). Endpoints m=a or b similarly force a point mass. Those degenerate cases admit a unique (x,y), not a nontrivial slice.

K_s(S)=(S−h)^−s, K_t(S)=(S−h)^−t, t>s>0. x=E K_s, y=E K_t. In the conventional spherical isotropic aperture comparison of Runs 584,588,600,606, S is squared projected radius, h=r². For s=1/2,t=3/2, p_tail=P_A x/π, p′_tail=P_A r y/π, and g=−p′_rad/ν with tracer value ν>0; known non-tail contributions must be added separately. This is a conditional finite exterior drop model and does not certify actual exterior moments, existence of a nonnegative equilibrium distribution function, or a physical SHGD prediction. No holdout data accessed.

## 2. Admissible first response
Define l*=m−v/(b−m), u*=m+v/(m−a). Strict conditions give a<l*<m<u*<b. The left Radau rule on {a,u*} and right Radau rule on {l*,b}, with mean weights, both have variance v. For K_s, K_s'''<0. Interpolate K_s by a quadratic at the anchored endpoint (one condition) and the other node (value and first derivative). The Hermite remainder has the sign of K_s''' times (S−endpoint)(S−interior)² by repeated Rolle/generalized polynomial interpolation. It is negative at all nonnodes for the left rule, positive for the right rule. Integrating the quadratic certificate against any admissible μ uses only the known moments and gives the sharp interval
x_min=E_right K_s, x_max=E_left K_s.
Equality is uniquely supported on the corresponding two nodes and the weights are forced by m. Mixing rules realizes every x between. No other independent marginal condition gives the joint y interval.

## 3. Two families forced by moments and x
### 3.1 Two interior nodes (lower rule)
Parameter l∈[a,l*], u(l)=m+v/(m−l). Define
μ₂(l)=w_l δ_l+w_u δ_u, w_l=(u−m)/(u−l), w_u=(m−l)/(u−l).
These weights preserve mass and mean; variance=(m−l)(u−m)=v. At l=a, u=u*, the left Radau rule; at l=l*,u=b, the right Radau rule. For interior l both nodes are strictly interior and both weights positive.

X₂(l)=E_{μ₂(l)}K_s is continuous and strictly decreasing. Proof: for l₁<l₂ one has l₁<l₂<m<u₁<u₂; the signed difference μ₂(l₂)−μ₂(l₁) annihilates polynomials of degree≤2. On four ordered distinct nodes α₀<α₁<α₂<α₃, the space of signed weights annihilating these three moment rows has dimension one (Vandermonde rank 3), spanned by coefficients d_i=1/∏_{j≠i}(α_i−α_j) of the third divided difference. The coefficient on α₃=u₂ is positive, as is d_3, so scalar multiple is positive. The third divided difference of K_s is strictly negative, by the mean-value theorem for divided differences and K_s'''<0. Therefore X₂(l₂)<X₂(l₁). The endpoint values are x_max,x_min, hence for each interior x exactly one l(x) exists (bracketed monotone scalar solve), yielding unique two-interior-node rule.

### 3.2 Two endpoints and one interior node (upper rule)
Parameter z∈[l*,u*], nodes a,z,b. Define for e in that set, with f,g the other two,
w_e=[m₂−(f+g)m+fg]/[(e−f)(e−g)].
These are the exact expectations of degree-2 Lagrange interpolation polynomials, so mass, mean and second moment match. Interior weight has numerator m₂−(a+b)m+ab=v−(m−a)(b−m)<0 and denominator (z−a)(z−b)<0; hence w_z>0. Endpoint weight w_a≥0 precisely z≥l*, and w_b≥0 precisely z≤u*, by their linear numerators and positive denominators. At z=l*, w_a=0, right Radau; at z=u*, w_b=0, left Radau. Interior parameters give three positive weights.

X₃(z)=E_{μ₃(z)}K_s is continuous and strictly increasing. For z₁<z₂, difference μ₃(z₂)−μ₃(z₁) annihilates polynomials through degree 2 on ordered a,z₁,z₂,b. Coefficient at z₂ is positive whereas corresponding divided-difference coefficient d_2 is negative; the scalar multiple is negative. Third divided difference of K_s is negative, so X₃ increases strictly. The endpoint range is x_min to x_max. Exactly one z(x) exists for every interior x. No optimization or empirical fit supplied either representation.

## 4. Sharp y bounds, including strict uniqueness
For an interior x, interpolate K_t by
I=A₀+A₁ S+A₂ S²+λK_s
at the two nodes of μ₂ with value and derivative at each (four conditions), or at a,z,b with values at all and derivative at z (four conditions). Each 4×4 linear system is nonsingular: a nonzero homogeneous combination with four zeros counting multiplicity would force a zero of its third derivative by Rolle; if λ≠0 this is impossible because K_s''' is nowhere zero; if λ=0 a degree≤2 polynomial cannot have four zeros unless zero. Thus unique interpolants I₂,I₃ exist.

For R=K_t−I, write
R'''(S)=K_s'''(S)[D(S)−λ],
D(S)=K_t'''(S)/K_s'''(S)=t(t+1)(t+2)/[s(s+1)(s+2)]·(S−h)^−(t−s).
D is positive and strictly decreasing; K_s'''<0. The four imposed zeros counting multiplicity force at least one zero of R''' in the interval by Rolle. There is exactly one, simple, as R''''=K_s'''D'>0 at that zero. R''' is strictly negative before it and positive afterward. Five zeros of R counting multiplicity would force at least two zeros counting multiplicity of R''' by repeated Rolle; that is impossible. Thus the four prescribed zero multiplicities are exact, with no additional zeros. This establishes zero counts rigorously, including the simple crossing of R'''.

For the two-node rule R has exactly two double interior roots. Its sign away from roots is the same on all three intervals (even multiplicities). Suppose that sign were negative. Both roots would be strict local maxima with R''<0. Between them the function is negative and returns to zero, so R''>0 somewhere (by the mean value theorem applied to first derivatives, or interior negative minimum with change from decreasing to increasing). R'' must therefore rise from negative to positive and fall to negative. The mean value theorem yields a positive value of R''' followed by a negative value, contradicting its only permitted negative-to-positive sign crossing. Hence R₂>0 outside its two nodes.

For the three-node rule R has simple endpoint zeros and one double interior zero. Its sign on the two open gaps is the same. Suppose positive. The interior node is a strict local minimum with R''>0. On each gap the positive function starts and ends at zero; some point on each gap has R''<0 (take a positive then a negative first derivative by the mean value theorem). Thus R'' rises from negative to positive and falls again, yielding positive then negative R''', contradiction. Hence R₃<0 off its three nodes inside [a,b].

It follows that I₂≤K_t≤I₃ pointwise. Integrating over any admissible μ with fixed x uses E I=A₀+A₁m+A₂m₂+λx. At the respective node-supported extremizers R=0, giving
Y_lo(x)=E_{μ₂(l(x))}K_t ≤ y ≤ E_{μ₃(z(x))}K_t=Y_hi(x).
Equality can hold only on the corresponding rule's nodes by strict residual sign and positivity of μ. Two distinct nodes have forced mean weights; three distinct nodes have forced degree-2 Lagrange weights. Hence both laws are unique. If they coincided, their supports would coincide, impossible because the upper rule has strictly positive masses at a,b and the lower rule has neither. Consequently Y_lo(x)<Y_hi(x) for interior x.

## 5. Complete region and curvature
The joint image is exactly {(x,y): x_min≤x≤x_max, Y_lo(x)≤y≤Y_hi(x)}. At x endpoints the unique Radau law defines both bounds, and the curves extend continuously by parameter monotonicity. Necessity proven above. For interior x and any y in the vertical interval put θ=(y−Y_lo)/(Y_hi−Y_lo); μ=(1−θ)μ₂+θμ₃ meets all moments and both responses. At most five nodes suffice; not a claim that five are always necessary. The feasible image is convex by mixing measures, so Y_lo is convex and Y_hi concave. For two different interior x values, the lower laws have distinct pairs of interior nodes by strict monotonicity (both l and u change) and the upper laws have distinct middle nodes, so a nontrivial mixture cannot equal the unique lower or upper rule at its intermediate x. Therefore strict convexity and strict concavity hold on the interior. This is the full two-moment result, not asserted for arbitrary N, signed measures, distinct supports, changing laws, or non-isotropic inversion.

## 6. Explicit algebraic y interval for s=1,t=2
Although the aperture pair itself uses half powers, an ordinary reciprocal-pair receiver admits closed bounds without parameter root searches. Shift e=S−h, A=a−h>0, B=b−h, M=m−h, M₂=M²+v. Define x=E e⁻¹, y=E e⁻². In the two-node rule, shifted roots L,U satisfy e²−Qe+P=0 at both, with Q=L+U, P=LU. Integrating gives M₂−QM+P=0 and dividing by e gives M−Q+Px=0. Thus
Q=(x M₂−M)/(x M−1), P=QM−M₂.
Strict Jensen for reciprocal and v>0 gives xM>1; the existence result proves P>0 and roots real and in the required interval. Dividing the node polynomial by e² and integrating yields
Y_lo=(Qx−1)/P.
For three shifted nodes {A,Z,B}, the monic cubic is e³−e₁e²+e₂e−e₃, e₁=A+B+Z, e₂=AB+(A+B)Z, e₃=ABZ. Divide by e and integrate:
M₂−e₁M+e₂−e₃x=0.
Therefore
Z=[(A+B)M−AB−M₂]/[A+B−M−ABx].
The numerator is (M−A)(B−M)−v>0; existence of Z>0 shows denominator positive. Dividing the cubic by e² yields
Y_hi=(M−e₁+e₂x)/e₃.
These rational formulas hold also at Radau endpoints where both values agree.

Independent signs for the reciprocal pair: (e²−Qe+P)²/e²≥0 for all e>0; (e−A)(e−Z)²(e−B)/e²≤0 on [A,B]. Their expectations expand to (known terms in 1,M,M₂,x) + P²y or ABZ²y respectively; equality on the corresponding support forces exactly the same lower and upper values, positive coefficients ensure direction. This independently certifies the signs and avoids ill-conditioned quadratic root recovery for y, though no numerical conditioning threshold or speed comparison is established.

## 7. Exact physical-kernel fixture and interpretation
Take h=1, A=4, B=169 (a=5,b=170), use e=S−h to express moments. Let K_s=e^−1/2, K_t=e^−3/2. The lower rule has shifted nodes {25,81}, weights {9275/12281,3006/12281}. The upper rule has shifted nodes {4,36,169}, weights {528/12281,11376/12281,377/12281}. Both yield
M=475361/12281, M₂=25519241/12281, x=2189/12281.
The known mean/second moment in S are m=M+h and m₂=M₂+2hM+h². Exact joint slice:
31721/4973805 ≤ y ≤ 60251/6226467.
Both laws preserve the identical pressure-tail response yet permit different pressure-gradient responses. This is a synthetic positive-measure model, not observed physical data nor proof of any physical source or gravity law. Nonnegative equilibrium DF, actual exterior profile and native SHGD writer/compact-to-galactic transfer remain unsolved; no held-out velocities or new observations opened.

## 8. Reproducible verification
Standalone Node.js exact reduced BigInt rational arithmetic. Generate 60 groups using 5 distinct positive rational square-root nodes, alternating signed null vector of four exact moments (normalization, e, e², x) on those nodes, independently solving 4×4 systems. Split alternating coefficients into positive rules, compare common moments, derived two-/three-node weights, strict variance and response order. Independently solve Hermite coefficients directly and test strict signed residuals on 37 rational root-coordinate probes per rule. Enumerate all 126 four-node supports from 9 root-coordinate grid points; solve moment rows independently for weights, reject negative ones, check exact y against two extremizers. Test all 9 mixture fractions, both rational reciprocal monotonic parameter paths on 13 points, Radau endpoints, closed reciprocal formulas and 400 arbitrary positive discrete distributions. Kernel exponents represented as p=2s and t_code=2t, with p/t values including physical 1/3. Shift h implicit in exact computation; e=u². Full data include nodes, weights, raw solutions including negative weights, both interpolants, probes, mixtures, monotonic paths, random distributions, and counters. Exact test scope does not replace proof or establish actual observations, nonlinear physics or external performance. No fitted field parameter.

## Program

```js
// Run 609. Node.js; exact rational arithmetic; --full emits every fixture and result.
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
let count={assertions:0,groups:0,monotonic:0,residual:0,feasible:0,rejected:0,singular:0,mixtures:0,rationalBounds:0,randomMeasures:0},groups=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}
const choose=(arr,k)=>{if(k===0)return [[]];if(arr.length<k)return [];return choose(arr.slice(1),k-1).map(x=>[arr[0],...x]).concat(choose(arr.slice(1),k))};
const E=u=>u.pow(2); // u=sqrt(S-h), rational; h shifts all squared radii and is immaterial here.
const K=(u,p)=>u.pow(-p); // p=2s or 2t
const Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,p)=>[q(1),E(u),E(u).pow(2),K(u,p)];
const der=(u,p)=>[q(0),q(1),E(u).mul(2),Kd(u,p)];
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mom=(nodes,w,p)=>feat(nodes[0],p).map((_,i)=>dot(nodes.map(u=>feat(u,p)[i]),w));
function two(l,u,M){return [u.sub(M).div(u.sub(l)),M.sub(l).div(u.sub(l))]}
function three(A,z,B,M,M2){let nodes=[A,z,B];return nodes.map((e,i)=>{let [j,k]=[0,1,2].filter(x=>x!==i),f=nodes[j],g=nodes[k];return M2.sub(f.add(g).mul(M)).add(f.mul(g)).div(e.sub(f).mul(e.sub(g)))});}
function reciprocal(A,B,M,M2,x){let v=M2.sub(M.pow(2)),Qsum=x.mul(M2).sub(M).div(x.mul(M).sub(1)),p=Qsum.mul(M).sub(M2),z=A.add(B).mul(M).sub(A.mul(B)).sub(M2).div(A.add(B).sub(M).sub(A.mul(B).mul(x))),e1=A.add(B).add(z),e2=A.mul(B).add(A.add(B).mul(z)),e3=A.mul(B).mul(z);
return {Qsum,p,z,lo:Qsum.mul(x).sub(1).div(p),hi:M.sub(e1).add(e2.mul(x)).div(e3),v}}
function interpolate(nodes,duplicates,p,t){let A=[],b=[];for(let i=0;i<nodes.length;i++){A.push(feat(nodes[i],p));b.push(K(nodes[i],t));if(duplicates.includes(i)){A.push(der(nodes[i],p));b.push(Kd(nodes[i],t))}}return solve(A,b)}
function checkMono(A,B,M,M2){let v=M2.sub(M.pow(2)),lmax=M.sub(v.div(B.sub(M))),zmax=M.add(v.div(M.sub(A))),prevL=null,prevZ=null,trace=[];for(let i=0;i<=12;i++){let f=q(i).div(12),l=A.add(lmax.sub(A).mul(f)),u=M.add(v.div(M.sub(l))),wl=two(l,u,M),z=lmax.add(zmax.sub(lmax).mul(f)),wz=three(A,z,B,M,M2);
 for(let [n,w] of [[[l,u],wl],[[A,z,B],wz]]){ck(w.every(x=>x.cmp(0)>=0),'positive monotone weights');ck(eq(sum(w),1)&&eq(dot(n,w),M)&&eq(dot(n.map(x=>x.pow(2)),w),M2),'mono moments')}
 let xL=dot([l.pow(-1),u.pow(-1)],wl),xZ=dot([A.pow(-1),z.pow(-1),B.pow(-1)],wz);
 if(i){ck(xL.cmp(prevL)<0&&xZ.cmp(prevZ)>0,'strict monotonic');count.monotonic+=2}
 prevL=xL;prevZ=xZ;trace.push({l,u,z,xL,xZ});
 }
 ck(eq(trace[0].xL,trace[12].xZ)&&eq(trace[12].xL,trace[0].xZ),'common Radau endpoints');
 return trace
}
function run(roots,p,t,idx){let us=roots.map(q),A=E(us[0]),B=E(us[4]);
 // Alternating unique signed kernel of moments: high rule on endpoints+middle; low on two interior nodes.
 let f=us.map(u=>feat(u,p)),w=solve(f[0].map((_,i)=>f.slice(0,4).map(r=>r[i])),f[4].map(x=>x.neg())).concat(q(1));
 ck(w.every((x,i)=>x.cmp(0)===(i%2===0?1:-1)),'alternating weights');
 let hiN=[us[0],us[2],us[4]],loN=[us[1],us[3]],mass=sum([w[0],w[2],w[4]]),hiW=[w[0],w[2],w[4]].map(x=>x.div(mass)),loW=[w[1],w[3]].map(x=>x.neg().div(mass)),mm=mom(loN,loW,p),mh=mom(hiN,hiW,p);
 ck(mm.every((x,i)=>eq(x,mh[i])),'shared moments');ck(eq(mm[0],1),'normalized');
 let [_,M,M2,x]=mm,v=M2.sub(M.pow(2)),l=E(loN[0]),u=E(loN[1]),z=E(hiN[1]);ck(v.cmp(0)>0&&v.cmp(M.sub(A).mul(B.sub(M)))<0,'strict variance');
 ck(eq(u,M.add(v.div(M.sub(l)))),'two node');ck(two(l,u,M).every((r,i)=>eq(r,loW[i])),'two weights');ck(three(A,z,B,M,M2).every((r,i)=>eq(r,hiW[i])),'three weights');
 let lo=avg(loN,loW,t),hi=avg(hiN,hiW,t);ck(lo.cmp(hi)<0,'strict bounds');
 let il=interpolate(loN,[0,1],p,t),ih=interpolate(hiN,[1],p,t);ck(il!==null&&ih!==null,'interpolants invertible');ck(eq(dot(il,mm),lo)&&eq(dot(ih,mm),hi),'integrated certificates');
 let residuals=[];for(let j=0;j<=36;j++){let u0=us[0].add(us[4].sub(us[0]).mul(q(j).div(36))),r1=K(u0,t).sub(dot(il,feat(u0,p))),r2=K(u0,t).sub(dot(ih,feat(u0,p)));
 ck(r1.cmp(0)===(loN.some(n=>eq(n,u0))?0:1),'lower pointwise');ck(r2.cmp(0)===(hiN.some(n=>eq(n,u0))?0:-1),'upper pointwise');count.residual+=2;residuals.push({u:u0,r1,r2})}
 let mixtures=[];for(let j=0;j<=8;j++){let theta=q(j).div(8),n=[...loN,...hiN],ww=[...loW.map(w=>w.mul(q(1).sub(theta))),...hiW.map(w=>w.mul(theta))];ck(mom(n,ww,p).every((x,i)=>eq(x,mm[i])),'mixture equal constraints');let yy=avg(n,ww,t);ck(eq(yy,lo.add(theta.mul(hi.sub(lo)))),'mixture y');count.mixtures++;mixtures.push({theta,y:yy})}
 let grid=us.concat([us[0].add(us[1]).div(2),us[1].add(us[2]).div(2),us[2].add(us[3]).div(2),us[3].add(us[4]).div(2)]).sort((a,b)=>a.cmp(b));
 let polytopes=[];for(let nn of choose(grid,4)){let ff=nn.map(n=>feat(n,p)),ww=solve(ff[0].map((_,i)=>ff.map(f=>f[i])),mm);if(!ww){count.singular++;continue}if(ww.some(r=>r.cmp(0)<0)){count.rejected++;polytopes.push({nodes:nn,w:ww,admitted:false});continue}
 ck(mom(nn,ww,p).every((r,i)=>eq(r,mm[i])),'direct moments');let yy=avg(nn,ww,t);ck(yy.cmp(lo)>=0&&yy.cmp(hi)<=0,'direct bounds');count.feasible++;polytopes.push({nodes:nn,w:ww,y:yy,admitted:true});}
 let rb=null;if(p===2&&t===4){rb=reciprocal(A,B,M,M2,x);ck(eq(rb.Qsum,l.add(u))&&eq(rb.p,l.mul(u))&&eq(rb.z,z),'closed nodes');ck(eq(rb.lo,lo)&&eq(rb.hi,hi),'closed y');count.rationalBounds++;}
 let mono=checkMono(A,B,M,M2);
 groups.push({idx,roots:us,p,t,mm,loN,loW,hiN,hiW,lo,hi,il,ih,residuals,mixtures,polytopes,rb,mono});count.groups++;
}
let seed=6092026;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<60;i++){let r=[1+rng(3)];for(let j=1;j<5;j++)r.push(r[j-1]+1+rng(4));let [p,t]=[[1,3],[2,4],[2,6],[1,5],[4,6]][i%5];run(r,p,t,i)}
// Arbitrary positive distributions: closed formulas for reciprocal pair, independent of constructed extremizers.
let random=[];
for(let i=0;i<400;i++){let n=3+rng(5),nodes=Array.from({length:n},(_,j)=>q(1+j+rng(2)).add(q(rng(3)).div(3))),A=q(0),B=q(n+3);A=q(1).div(2);let weights=Array.from({length:n},()=>q(1+rng(9))),mass=sum(weights);weights=weights.map(w=>w.div(mass));let M=dot(nodes,weights),M2=dot(nodes.map(x=>x.pow(2)),weights),x=dot(nodes.map(x=>x.pow(-1)),weights),y=dot(nodes.map(x=>x.pow(-2)),weights),z=reciprocal(A,B,M,M2,x);
 ck(z.p.cmp(0)>0&&z.z.cmp(A)>0&&z.z.cmp(B)<0,'positive root parameters');ck(y.cmp(z.lo)>=0&&y.cmp(z.hi)<=0,'arbitrary measure bounds');count.randomMeasures++;random.push({A,B,nodes,weights,M,M2,x,y,bounds:z})
}
let out={run:609,counts:count,physicalFixture:groups[0],reciprocalFixture:groups[1],randomExample:random[0],status:"pass"};
console.log(JSON.stringify(process.argv.includes('--full')?{...out,groups,random}: {...out,physicalFixture:{...groups[0],polytopes:undefined,residuals:undefined,mono:undefined},reciprocalFixture:{...groups[1],polytopes:undefined,residuals:undefined,mono:undefined}}));
```

## Original compact result

```json
{"run":609,"counts":{"assertions":16370,"groups":60,"monotonic":1440,"residual":4440,"feasible":2763,"rejected":4797,"singular":0,"mixtures":540,"rationalBounds":12,"randomMeasures":400},"physicalFixture":{"idx":0,"roots":["2","5","6","9","13"],"p":1,"t":3,"mm":["1","475361/12281","25519241/12281","2189/12281"],"loN":["5","9"],"loW":["9275/12281","3006/12281"],"hiN":["2","6","13"],"hiW":["528/12281","11376/12281","377/12281"],"lo":"31721/4973805","hi":"60251/6226467","il":["-20960059/614911500","89539/307455750","-739/614911500","28921/162675"],"ih":["-3756565/34569288","164057/138277152","-613/138277152","879569/1920516"],"mixtures":[{"theta":"0","y":"31721/4973805"},{"theta":"1/8","y":"11414957/1681146090"},{"theta":"1/4","y":"2018036/280191015"},{"theta":"3/8","y":"2560295/336229218"},{"theta":"1/2","y":"6747367/840573045"},{"theta":"5/8","y":"4729331/560382030"},{"theta":"3/4","y":"7440626/840573045"},{"theta":"7/8","y":"15574511/1681146090"},{"theta":"1","y":"60251/6226467"}],"rb":null},"reciprocalFixture":{"idx":1,"roots":["3","4","8","10","12"],"p":2,"t":4,"mm":["1","86864/1229","8109824/1229","557/19664"],"loN":["4","10"],"loW":["429/1229","800/1229"],"hiN":["3","8","12"],"hiW":["4608/30725","20384/30725","5733/30725"],"lo":"11237/7865600","hi":"1909/943872","il":["-1041/160000","29/320000","-1/2560000","29/200"],"ih":["-1561/331776","281/5308416","-1/5308416","43/288"],"mixtures":[{"theta":"0","y":"11237/7865600"},{"theta":"1/8","y":"141851/94387200"},{"theta":"1/4","y":"74429/47193600"},{"theta":"3/8","y":"10391/6292480"},{"theta":"1/2","y":"20359/11798400"},{"theta":"5/8","y":"169879/94387200"},{"theta":"3/4","y":"29481/15731200"},{"theta":"7/8","y":"183893/94387200"},{"theta":"1","y":"1909/943872"}],"rb":{"Qsum":"116","p":"1600","z":"64","lo":"11237/7865600","hi":"1909/943872","v":"2421619200/1510441"}},"randomExample":{"A":"1/2","B":"8","nodes":["5/3","2","14/3","17/3","20/3"],"weights":["2/5","3/10","3/20","1/20","1/10"],"M":"35/12","M2":"2093/180","x":"5307/11900","y":"2602167/11328800","bounds":{"Qsum":"231431/30675","p":"12733/1227","z":"1962905/813846","lo":"863171817/3788067500","hi":"56780263671/186868556000","v":"749/240"}},"status":"pass"}
```

Full replay: 60 groups and 400 independent positive-distribution cases, 1562188 ASCII bytes including final newline. Invocation: node run609.js --full.
