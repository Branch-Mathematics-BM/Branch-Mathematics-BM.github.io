# Run 618 — All-order multiple inverse-power aperture moment receiver
Date 2026-12-30 UTC. Conditional exact theorem, staged unpublished.

## Why and scope
Run 615 gave the exact joint slice for two ordered inverse-power kernels with arbitrarily many ordinary moments. Does the same principle extend when more than two inverse-power readings are constrained? Derive it from root counts rather than inducing a support pattern. In particular test whether strict curvature survives when several previous readings vary. Standard convex moment geometry, Chebyshev function systems, Rolle counting, Hermite interpolation and weighted orthogonal polynomials are mathematical comparators; not claimed inventions of BM. Prior pinned quadrature comparison NIST DLMF §3.5 https://dlmf.nist.gov/3.5. No observed or holdout data opened.

## 1. Domain and root count
Let μ be a probability law on [a,b], h<a<b, n≥1 known ordinary moments m_j=E S^j, m₀=1, q≥2 distinct increasing positive exponents 0<s₁<...<s_q. K_i(S)=(S−h)^−s_i and x_i=E K_i. Write J=n+q. The known vector u=(m₁,...,m_n,x₁,...,x_{q−1}) has dimension J−1. Introduce F_r=P_n+Σ_{i=1}^r λ_i K_i, r≥0. We first prove any nonzero such function has ≤n+r zeros counted with multiplicity on the open domain S>h.

For r=0 or all λ vanish use the degree bound. Otherwise differentiate n+1 times:
F_r^(n+1)= (−1)^(n+1) Σ λ_i (s_i)_{n+1} (S−h)^−(s_i+n+1).
With z=log(S−h), this is a nonzero exponential polynomial with at most r distinct real exponents. Any exponential polynomial with k nonzero terms has at most k−1 zeros with multiplicity: for k=1 no zeros; for k≥2 divide by one nonzero exponential, differentiate in z to erase the constant and leave k−1 nonzero terms with distinct exponents, then apply Rolle with multiplicity and induction. Exponential division and this monotone variable change preserve multiplicity. The derivative is not identically zero by the same independence argument (or dominance of largest exponent as z→−∞). Thus ≤r−1 zeros after differentiating n+1 times in S; Rolle bounds original zeros by n+r, globally. This also proves independence of 1,S,...,S^n,K₁,...,K_r.

Consequently the known J functions (including 1) and the full J+1 functions have full evaluation column rank at any number d of distinct nodes not exceeding their dimension: use the first d functions (ordinary polynomial prefix if d≤n+1, otherwise all ordinary powers and initial ordered kernels); a singular square evaluation matrix would give a nonzero linear combination vanishing at d distinct nodes although its root bound is d−1. This covers weights even when more than n+1 nodes occur.

## 2. Convex bodies and conditional feasibility
Both known and full convex moment bodies are compact (Carathéodory plus compact node/simplex representation, as Run 615), full-dimensional by function independence. All probability laws produce points in these bodies, every body point has a finite positive law. If u infeasible reject. If u on the boundary, choose a nonzero nonnegative supporting affine functional F_{q−1} on [a,b] whose mean vanishes. Every law representing u is supported on its finite zero set (≤J−1 distinct nodes by root bound); the known evaluation matrix has independent columns, so weights on this entire zero set are uniquely determined, possibly some zero. Thus the law and x_q are forced on this boundary.

Assume u interior. The x_q slice is a compact interval of positive length. As in Run 615, take interior ball in the full body, extend projection segment from its center through u slightly beyond u inside known body, mix center with any lift of extended point; positive ball weight yields an interior lift of u, hence vertical interval of positive length. At each attained extremum a supporting plane has nonzero x_q coefficient (otherwise supports the known body at interior u). Normalize it to give residual
R=K_q−P_n−Σ_{i<q}λ_i K_i,
nonnegative on [a,b] for lower, nonpositive for upper. Integrating at optimum gives zero, so support is on zeros. Recursive admission: start with ordinary moments, use Run 600 for x₁, then apply this theorem successively. A feasible previous boundary forces the law and all remaining readings; an interior previous point plus a strictly interior new scalar slice gives an interior full point by the supporting-normal argument. Endpoint scalar readings give a boundary full point. This is not a separate-box test.

## 3. Support, orientation, uniqueness
The residual has ≤J zeros counted with multiplicity. Positive support weights and fixed-sign residual imply index W=2I+E≤J, I internal node count and E endpoint count. If W≤J−1, augment homogeneous constraints to exactly J−1 for F_{q−1} in dimension J. Add distinct internal doubled nodes for even increments; for odd increment add a missing endpoint or an endpoint derivative root if both endpoints already present. All internal roots remain double. A nonzero homogeneous solution exists and has at most J−1 roots, so exact multiplicities, no extras; after sign adjustment F≥0 on interval, zero on original support, contradicts interiority. Hence W=J. Conversely a positive law at index J gives interior u, because any supporting F would require ≥J zeros. For any support at index J the J Hermite constraints (value at all nodes, derivative at internal nodes) uniquely determine interpolant P_n+Σ λ_i K_i by the J−1 root bound for its homogeneous system.

For orientation, R has exactly J roots globally with multiplicity. After n+1 derivatives the exponential polynomial has at most q−1 roots, and by Rolle at least J−n−1=q−1, hence saturated; all intermediate derivative counts are saturated as well. Before the first root of R^(n+1), its sign is (−1)^(n+1), because the highest exponent s_q term of its formula dominates as S→h+ with positive original coefficient. Before each earliest root of R^(j), the sign of R^(j) is opposite to that of R^(j+1) before its earliest root, by Taylor expansion near the root on its left and the absence of any earlier derivative root. Iterate n+1 times: R is positive before its first root. A simple left endpoint flips sign; internal roots all double and preserve sign. Thus upper includes left endpoint, lower excludes it. For J even, lower has J/2 internal nodes, upper both endpoints+(J−2)/2 internal nodes. For J odd, lower right endpoint+(J−1)/2 internal nodes, upper left endpoint plus same number. All actual support weights positive and nodes distinct. Any positive law of the specified shape matching u is automatically optimal by the unique sign-definite residual. Existence came from compactness, not assumed node law.

Uniqueness: two optima with different support yield a mixture on their union, violating index J; if same support, known evaluation full rank forces weights. Denote them μ_lo, μ_hi. Exact joint conditional reading:
Y_lo(u)=E_{μ_lo}K_q ≤ x_q ≤ Y_hi(u)=E_{μ_hi}K_q.
Every intermediate value occurs by mixing at fixed u. Slice has strictly positive length at interior. Uniqueness refers to these extreme laws, not general admitted y.

## 4. Curvature: exact failure of an overly strong extension
On the whole known convex body, Y_lo is convex and Y_hi concave (mix optimizing laws). It is not always strict when several previous inverse readings vary, even with ordinary m fixed. Example n=1,q=3, interval [1,3], h=0, powers1,2,3. Upper support endpoints1,3 and interior2, with weights (a,1−2a,a), a∈(0,1/2), preserves mean2. Its support index4 implies strictly interior known u=(2,x₁,x₂). Each such law is upper optimal by the sign certificate on the same nodes. At a=1/4:
(x₁,x₂,x₃)=(7/12,29/72,139/432).
At a=1/3:
(x₁,x₂,x₃)=(11/18,49/108,251/648).
Every convex combination remains on upper graph, since interpolation/residual is unchanged. Distinct interior u do not force strict concavity jointly across prior readings. This corrects an invalid possible extrapolation from 615, whose two-kernel result remains valid.

Restricted strictness: hold m and x₁,...,x_{q−2} fixed, vary only x_{q−1} within its strict interior (so complete prior u interior). If equality on a nontrivial chord, mixture of distinct optima would be optimal and force same support. Each support has ≤J−1 distinct nodes for J≥3, so the earlier J−1 known functions incl constant already fix its weights by full evaluation rank. This would fix x_{q−1}, contradiction. Thus Y_lo strictly convex and Y_hi strictly concave along this scalar conditional slice. Do not extend this to arbitrary jointly varied directions.

## 5. Consecutive reciprocal explicit value
For s_i=i, z=S−h∈[A,B] with A>0, known shifted ordinary M_j and x_i=E z^−i, x₀=1. Let X=x_{q−1}>0 and tilt ν(dz)=μ(dz)/(X z^{q−1}). Known moments N_j=E_ν z^j for j=0..J−1 are
N_j = x_{q−1−j}/X for j<q−1, and M_{j−q+1}/X otherwise.
N₀=1; conversely μ=X z^{q−1}ν is probability by X N_{q−1}=1. All support nodes and positive weights survive tilt. For each extremal side endpoint set E, define W_raw=∏_{e∈E}(z−e), W=σ W_raw≥0 on [A,B]. k=(J−|E|)/2. With H_j=∫W z^j dν computed from N, the monic internal node polynomial P_k satisfies Gp=−(H_k,...,H_{2k−1}), G_ij=H_{i+j}, 0≤i,j<k. This follows by ∫W z^j P_k=0, j<k. Maximum moment index |E|+2k−1=J−1 known. G positive definite from k distinct positive internal nodes and W>0 there. Existence and uniqueness already proved; no rational-root assumption.

Set L=W_raw P_k=Σ l_j z^j, l₀≠0. L vanishes on extremal support, divide by z and integrate ν:
Y_side=−X Σ_{j≥1} l_j N_{j−1}/l₀.
No solving roots required to evaluate the endpoint. F=W_raw P_k² degree J; F(0)≠0. Exact residual R=F(z)/(F(0)z^q) has constant 1 after multiplying by z^q, zeros at prescribed nodes, and coefficient decomposition R=z^−q−P_n−Σ_{i<q}λ_i z^−i. Thus independently check signs from factors and integral from known moments. At feasible boundary use forced law, not a potentially singular Gram formula. Prior q=2 result is a special case.

## 6. Physical interface and limitations
Conditional conventional spherical isotropic exterior aperture uses h=r², S projected squared radius, fixed positive exterior measure. For half-integer ordered powers s_i=i−1/2, x_i(h)=E(S−h)^−(i−1/2); if the measure itself is fixed as h varies below a, differentiation under the integral is justified on compact h subintervals by bounded kernels, so d^k x₁/dh^k=(1/2)_k x_{k+1}. In particular p_tail=P_A x₁/π, p′_tail=P_A r x₂/π as previous runs for fixed P_A; higher derivatives are jointly constrained by these measures. The receiver restricts jointly possible aperture readings and derivatives, not actual field histories, nor proof that observed moments come from equilibrium. No actual exterior moments, DF, native writer, compact-to-galactic transfer, physical gravity validation or observational holdout. No forced physical claim.

## 7. Exact replay
BigInt rational. For n=1..6,q=2..6,J=n+q, generate J+1 ordered square-radius rational points; exact null vector of J known evaluation rows, alternating signs, normalize disjoint positive supports. Three ordered power lists (integer, half-integer, mixed) and two grids. Verify equal known moments, unique Hermite interpolation, pointwise residual signs, mixtures, positive interval. For integer sequence independently solve both tilted Gram systems and compare coefficient residuals, node polynomials and bounds. 180 more arbitrary positive laws test both factored certificates without solving roots, n1..6,q2..6. Nine points along common-support non-strict chord verify fixed mean, exact upper and common supporting graph. Finite replay supports implementation; proofs establish general conditions. All groups, outputs and samples in full replay; compact includes small illustrations. 31,019 exact assertions; 180 paired groups, 60 reciprocal pairs, 11,880 pointwise residual tests, 1,260 mixtures, 180 arbitrary laws, 11,520 factored residual comparisons, 1,569 weighted orthogonality checks (including chord), nine non-strict chord points. Full output 4,437,185 ASCII bytes incl newline; no physical confirmation.

## Program

```js
// Run 618. Node.js; exact rational arithmetic; --full emits every fixture and result.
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



let count={assertions:0,groups:0,reciprocalPairs:0,residual:0,mixtures:0,arbitrary:0,factor:0,orthogonality:0,nonStrict:0},groups=[],arbitrary=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}


const E=u=>u.pow(2),K=(u,p)=>u.pow(-p),Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,ps,n)=>Array.from({length:n+1},(_,j)=>E(u).pow(j)).concat(ps.map(p=>K(u,p)));
const der=(u,ps,n)=>Array.from({length:n+1},(_,j)=>j?E(u).pow(j-1).mul(j):q(0)).concat(ps.map(p=>Kd(u,p)));
const mom=(nodes,w,ps,n)=>feat(nodes[0],ps,n).map((_,j)=>dot(nodes.map(u=>feat(u,ps,n)[j]),w));
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(q(0));a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]=c[i+j].add(v.mul(w))));return c};
const evalP=(p,z)=>p.reduceRight((v,c)=>v.mul(z).add(c),q(0));
function endpoints(J,upper,A,B){return J%2?upper?[A]:[B]:upper?[A,B]:[]}
function rule(n,r,mm,A,B,upper){
 let J=n+r,X=mm[J-1],N=Array.from({length:J},(_,j)=>{let k=j-r+1;return (k>=0?mm[k]:mm[n-k]).div(X)}),ends=endpoints(J,upper,A,B),k=(J-ends.length)/2;
 ck(eq(N[0],1),"tilt normalized");
 let W=ends.reduce((v,e)=>mul(v,[e.neg(),q(1)]),[q(1)]),sgn=evalP(W,A.add(B).div(2)).cmp(0)<0?-1:1,Wpos=W.map(v=>v.mul(sgn));
 let H=j=>dot(Wpos,N.slice(j,j+Wpos.length)),G=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>H(i+j)));
 let Piv=G.map(row=>row.slice());for(let i=0;i<k;i++){ck(Piv[i][i].cmp(0)>0,"Gram pivot");for(let j=i+1;j<k;j++){let f=Piv[j][i].div(Piv[i][i]);for(let l=i;l<k;l++)Piv[j][l]=Piv[j][l].sub(f.mul(Piv[i][l]))}}
 let P=solve(G,Array.from({length:k},(_,i)=>H(i+k).neg())).concat(q(1));
 for(let j=0;j<k;j++){ck(eq(dot(P,Array.from({length:k+1},(_,i)=>H(i+j))),0),"orthogonality");count.orthogonality++}
 let L=mul(P,W),F=mul(W,mul(P,P));ck(!eq(L[0],0)&&!eq(F[0],0),"nonzero constants");
 let y=X.mul(dot(L.slice(1),N.slice(0,L.length-1))).neg().div(L[0]),C=F.map(v=>v.div(F[0]));
 let I=Array.from({length:n+1},(_,j)=>C[j+r].neg()).concat(Array.from({length:r-1},(_,j)=>C[r-j-1].neg()));
 ck(eq(dot(I,mm),y),"integrated coefficient certificate");
 return {ends,k,N,W,P,L,F,C,I,y};
}
function interp(nodes,A,B,ps,t,n){let rows=[],rhs=[];for(let u of nodes){rows.push(feat(u,ps,n));rhs.push(K(u,t));if(!eq(E(u),A)&&!eq(E(u),B)){rows.push(der(u,ps,n));rhs.push(Kd(u,t))}}ck(rows.length===n+ps.length+1,"weighted support");let r=solve(rows,rhs);ck(!!r,"unique Hermite");return r}
function pair(n,r,powers,rep){
 let J=n+r,ps=powers.slice(0,-1),t=powers[r-1],us=Array.from({length:J+1},(_,j)=>q(2+3*j+rep*j+(j*j+rep*j)%3)),A=E(us[0]),B=E(us[J]),f=us.map(u=>feat(u,ps,n)),v=solve(f[0].map((_,i)=>f.slice(0,J).map(row=>row[i])),f[J].map(x=>x.neg())).concat(q(1));
 ck(v.every((w,i)=>w.cmp(0)===(i%2===J%2?1:-1)),"alternating kernel");
 let upperN=us.filter((_,i)=>i%2===0),lowerN=us.filter((_,i)=>i%2!==0),upperW=v.filter((_,i)=>i%2===0).map(w=>J%2?w.neg():w),lowerW=v.filter((_,i)=>i%2!==0).map(w=>J%2?w:w.neg()),mass=sum(upperW);
 upperW=upperW.map(w=>w.div(mass));lowerW=lowerW.map(w=>w.div(mass));ck([...upperW,...lowerW].every(w=>w.cmp(0)>0),"positive weights");
 let mm=mom(upperN,upperW,ps,n);ck(mm.every((w,i)=>eq(w,mom(lowerN,lowerW,ps,n)[i]))&&eq(mm[0],1),"shared known moments");
 let hi=avg(upperN,upperW,t),lo=avg(lowerN,lowerW,t);ck(lo.cmp(hi)<0,"positive slice");
 let ih=interp(upperN,A,B,ps,t,n),il=interp(lowerN,A,B,ps,t,n);ck(eq(dot(ih,mm),hi)&&eq(dot(il,mm),lo),"integrated Hermite");
 let rb=null;if(powers.every((p,i)=>p===2*(i+1))){let lower=rule(n,r,mm,A,B,false),upper=rule(n,r,mm,A,B,true);for(let [rr,ns,I,y] of [[lower,lowerN,il,lo],[upper,upperN,ih,hi]]){ck(eq(rr.y,y)&&rr.I.every((c,j)=>eq(c,I[j])),"closed value and coefficient identity");for(let u of ns)ck(eq(evalP(rr.L,E(u)),0),"node polynomial")}rb={lower,upper};count.reciprocalPairs++}
 let residuals=[];for(let j=0;j<=32;j++){let u=us[0].add(us[J].sub(us[0]).mul(q(j).div(32))),rl=K(u,t).sub(dot(il,feat(u,ps,n))),rh=K(u,t).sub(dot(ih,feat(u,ps,n)));
 ck(rl.cmp(0)===(lowerN.some(v=>eq(u,v))?0:1),"lower residual");ck(rh.cmp(0)===(upperN.some(v=>eq(u,v))?0:-1),"upper residual");count.residual+=2;
 if(rb){ck(eq(rl,evalP(rb.lower.C,E(u)).div(E(u).pow(r)))&&eq(rh,evalP(rb.upper.C,E(u)).div(E(u).pow(r))),"factored identity");count.factor+=2}residuals.push({u,rl,rh})}
 let mixtures=[];for(let j=0;j<=6;j++){let a=q(j).div(6),nodes=lowerN.concat(upperN),w=lowerW.map(w=>w.mul(q(1).sub(a))).concat(upperW.map(w=>w.mul(a))),y=avg(nodes,w,t);ck(mom(nodes,w,ps,n).every((x,i)=>eq(x,mm[i])),"mixture moments");ck(eq(y,lo.mul(q(1).sub(a)).add(hi.mul(a))),"mixture y");mixtures.push({a,y});count.mixtures++}
 groups.push({n,r,powers,rep,A,B,mm,lowerN,lowerW,upperN,upperW,lo,hi,il,ih,rb,residuals,mixtures});count.groups++;
}
for(let n=1;n<=6;n++)for(let r=2;r<=6;r++)for(let rep=0;rep<2;rep++)for(let powers of [Array.from({length:r},(_,i)=>2*(i+1)),Array.from({length:r},(_,i)=>2*i+1),Array.from({length:r},(_,i)=>1+i*i)])pair(n,r,powers,rep);
const zfeat=(z,n,r)=>Array.from({length:n+1},(_,i)=>z.pow(i)).concat(Array.from({length:r-1},(_,i)=>z.pow(-i-1)));
for(let n=1;n<=6;n++)for(let r=2;r<=6;r++)for(let rep=0;rep<6;rep++){
 let J=n+r,A=q(1),B=q(3*J+15),nodes=Array.from({length:J+3},(_,j)=>q(2+2*j+(rep+j)%2)),w=nodes.map((_,j)=>q(1+(j*j+rep*j+rep)%13)),mass=sum(w);w=w.map(v=>v.div(mass));
 let mm=zfeat(nodes[0],n,r).map((_,i)=>dot(nodes.map(z=>zfeat(z,n,r)[i]),w)),actual=dot(nodes.map(z=>z.pow(-r)),w),lower=rule(n,r,mm,A,B,false),upper=rule(n,r,mm,A,B,true);ck(lower.y.cmp(actual)<0&&actual.cmp(upper.y)<0,"strict arbitrary fixture");
 let residuals=[];for(let j=0;j<=20;j++){let z=A.add(B.sub(A).mul(q(j).div(20))),rl=evalP(lower.C,z).div(z.pow(r)),rh=evalP(upper.C,z).div(z.pow(r));ck(rl.cmp(0)>=0&&rh.cmp(0)<=0,"arbitrary signs");
 ck(eq(rl,z.pow(-r).sub(dot(lower.I,zfeat(z,n,r))))&&eq(rh,z.pow(-r).sub(dot(upper.I,zfeat(z,n,r)))),"independent coefficient evaluation");count.factor+=2;residuals.push({z,rl,rh})}
 arbitrary.push({n,r,rep,A,B,nodes,w,mm,actual,lower,upper,residuals});count.arbitrary++;
}
// Common support gives a non-strict chord on the upper graph when all previous readings vary.
let chord=[],nodes=[q(1),q(2),q(3)],fake=false;
for(let j=0;j<=8;j++){let a=new Q(1,4).add(new Q(j,96)),w=[a,q(1).sub(a.mul(2)),a],mm=zfeat(nodes[0],1,3).map((_,i)=>dot(nodes.map(z=>zfeat(z,1,3)[i]),w)),actual=dot(nodes.map(z=>z.pow(-3)),w),upper=rule(1,3,mm,q(1),q(3),true);
 ck(eq(mm[1],2)&&eq(actual,upper.y),"fixed mean and upper chord");ck(eq(evalP(upper.P,q(2)),0),"same interior node");if(j>0)ck(upper.I.every((v,i)=>eq(v,chord[0].upper.I[i])),"same supporting graph");chord.push({a,w,mm,actual,upper});count.nonStrict++}
for(let j=0;j<=8;j++){let t=new Q(j,8);ck(chord[j].mm.every((v,i)=>eq(v,chord[0].mm[i].mul(q(1).sub(t)).add(chord[8].mm[i].mul(t)))),"chord known inputs");ck(eq(chord[j].actual,chord[0].actual.mul(q(1).sub(t)).add(chord[8].actual.mul(t))),"non-strict upper chord")}
const full=process.argv.includes("--full");console.log(JSON.stringify({run:618,domain:"conditional positive measures; no observed physical data",count,groups:full?groups:[groups[0],groups[1],groups.find(g=>g.n===1&&g.r===3)].map(({residuals,mixtures,...rest})=>rest),arbitrary:full?arbitrary:[(({residuals,...rest})=>rest)(arbitrary[0])],chord:full?chord:[chord[0],chord[4],chord[8]]}));

```

## Compact result

```json
{"run":618,"domain":"conditional positive measures; no observed physical data","count":{"assertions":31019,"groups":180,"reciprocalPairs":60,"residual":11880,"mixtures":1260,"arbitrary":180,"factor":11520,"orthogonality":1569,"nonStrict":9},"groups":[{"n":1,"r":2,"powers":[2,4],"rep":0,"A":"4","B":"121","mm":["1","1109/14","1/56"],"lowerN":["6","11"],"lowerW":["117/238","121/238"],"upperN":["2","9"],"upperW":["25/1078","1053/1078"],"lo":"101/243936","hi":"29/18144","il":["-193/156816","1/156816","139/2178"],"ih":["-83/13122","1/26244","89/324"],"rb":{"lower":{"ends":["121"],"k":1,"N":["1","56","4436"],"W":["-121","1"],"P":["-36","1"],"L":["4356","-157","1"],"F":["-156816","10008","-193","1"],"C":["1","-139/2178","193/156816","-1/156816"],"I":["-193/156816","1/156816","139/2178"],"y":"101/243936"},"upper":{"ends":["4"],"k":1,"N":["1","56","4436"],"W":["-4","1"],"P":["-81","1"],"L":["324","-85","1"],"F":["-26244","7209","-166","1"],"C":["1","-89/324","83/13122","-1/26244"],"I":["-83/13122","1/26244","89/324"],"y":"29/18144"}}},{"n":1,"r":2,"powers":[1,3],"rep":0,"A":"4","B":"121","mm":["1","541/7","10/77"],"lowerN":["6","11"],"lowerW":["18/35","17/35"],"upperN":["2","9"],"upperW":["26/539","513/539"],"lo":"307/111804","hi":"61/8316","il":["-4295/300564","7/150282","3455/33396"],"ih":["-3319/58320","13/58320","391/1080"],"rb":null},{"n":1,"r":3,"powers":[2,4,6],"rep":0,"A":"4","B":"225","mm":["1","763823/6983","229/20949","31/188541"],"lowerN":["6","11"],"lowerW":["16224/118711","102487/118711"],"upperN":["2","9","15"],"upperW":["800/1305821","123201/153626","46875/237422"],"lo":"1403/410642298","hi":"113/10181214","il":["157/9487368","-1/18974736","-33361/18974736","157/2178"],"ih":["391/5904900","-1/5904900","-4951/656100","2261/8100"],"rb":{"lower":{"ends":[],"k":2,"N":["1","2061/31","188541/31","20623221/31"],"W":["1"],"P":["4356","-157","1"],"L":["4356","-157","1"],"F":["18974736","-1367784","33361","-314","1"],"C":["1","-157/2178","33361/18974736","-157/9487368","1/18974736"],"I":["157/9487368","-1/18974736","-33361/18974736","157/2178"],"y":"1403/410642298"},"upper":{"ends":["4","225"],"k":1,"N":["1","2061/31","188541/31","20623221/31"],"W":["900","-229","1"],"P":["-81","1"],"L":["-72900","19449","-310","1"],"F":["5904900","-1648269","44559","-391","1"],"C":["1","-2261/8100","4951/656100","-391/5904900","1/5904900"],"I":["391/5904900","-1/5904900","-4951/656100","2261/8100"],"y":"113/10181214"}}}],"arbitrary":[{"n":1,"r":2,"rep":0,"A":"1","B":"24","nodes":["2","5","6","9","10","13"],"w":["1/35","2/35","1/7","2/7","4/35","13/35"],"mm":["1","341/35","191/1575"],"actual":"37343/1842750","lower":{"ends":["24"],"k":1,"N":["1","1575/191","15345/191"],"W":["-24","1"],"P":["-7485/1003","1"],"L":["179640/1003","-31557/1003","1"],"F":["-1344605400/1006009","416383065/1006009","-39042/1003","1"],"C":["1","-6181/19960","725169/24900100","-1006009/1344605400"],"I":["-725169/24900100","1006009/1344605400","6181/19960"],"y":"741277/47155500"},"upper":{"ends":["1"],"k":1,"N":["1","1575/191","15345/191"],"W":["-1","1"],"P":["-6885/692","1"],"L":["6885/692","-7577/692","1"],"F":["-47403225/478864","56932065/478864","-7231/346","1"],"C":["1","-8269/6885","10007704/47403225","-478864/47403225"],"I":["-10007704/47403225","478864/47403225","8269/6885"],"y":"357307/10843875"}}],"chord":[{"a":"1/4","w":["1/4","1/2","1/4"],"mm":["1","2","7/12","29/72"],"actual":"139/432","upper":{"ends":["1","3"],"k":1,"N":["1","42/29","72/29","144/29"],"W":["3","-4","1"],"P":["-2","1"],"L":["-6","11","-6","1"],"F":["12","-28","23","-8","1"],"C":["1","-7/3","23/12","-2/3","1/12"],"I":["2/3","-1/12","-23/12","7/3"],"y":"139/432"}},{"a":"7/24","w":["7/24","5/12","7/24"],"mm":["1","2","43/72","185/432"],"actual":"919/2592","upper":{"ends":["1","3"],"k":1,"N":["1","258/185","432/185","864/185"],"W":["3","-4","1"],"P":["-2","1"],"L":["-6","11","-6","1"],"F":["12","-28","23","-8","1"],"C":["1","-7/3","23/12","-2/3","1/12"],"I":["2/3","-1/12","-23/12","7/3"],"y":"919/2592"}},{"a":"1/3","w":["1/3","1/3","1/3"],"mm":["1","2","11/18","49/108"],"actual":"251/648","upper":{"ends":["1","3"],"k":1,"N":["1","66/49","108/49","216/49"],"W":["3","-4","1"],"P":["-2","1"],"L":["-6","11","-6","1"],"F":["12","-28","23","-8","1"],"C":["1","-7/3","23/12","-2/3","1/12"],"I":["2/3","-1/12","-23/12","7/3"],"y":"251/648"}}]}
```
