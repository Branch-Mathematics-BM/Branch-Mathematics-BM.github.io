# Run 597 — Fifth exterior moment: exact Gaussian/Lobatto aperture receiver

Date 2026-12-29 UTC. Mathematical proof and exact rational replay. Conventional spherical isotropic Abel/Jeans completion, not a native SHGD law or physical observation.

## Why and source
Run 594 derived sharp response intervals matching independent exterior moments through order four. The fifth additional moment supplies a different constraint: its exact admission interval is forced by fourth-order Radau laws, while its response extrema are governed by three-node Gaussian and four-node Lobatto rules. We derive the fifth constraint and test whether opposite force signs remain possible. Comparators already pinned: ordinary quadrature/interpolation NIST DLMF §3.5 https://dlmf.nist.gov/3.5 and spherical Jeans projection Cappellari 2015 https://arxiv.org/abs/1504.05533 . The result is a specialization of established mathematics to this receiver; no novelty or physical validation asserted.

## 1. Matched finite aperture contract
Stationary nonrotating spherical isotropic tracer, known ν>0 at inner r, radial stress p_rad=ν σ_r² and projected stress P(R)=2∫_R^∞ p_rad(u)u/√(u²−R²) du. Known nonincreasing aperture P through A, P_A>0, outer nonincreasing stress drop represented by probability μ at S∈[a,b], a=A², b=B² known and finite. For R>A, P(R)=P_A Pr(S>R²), allowing jumps in the relaxed model. Evaluate h=r²<a; the Abel tail has
p_tail=P_A/π E(S−h)^−1/2, p'_tail=P_A r/π E(S−h)^−3/2.
After substitution z=R² and Tonelli, for any k≥1,
J_k=∫_A^B 2k R(R²−a)^{k−1}P(R)dR=P_A E(S−a)^k.
Normalize X=(S−a)/(b−a)∈[0,1], m_k=E X^k=J_k/[P_A(b−a)^k], m₀=1. Fifth measurement J₅ has length^10 times P units. Write p=m₁,q=m₂,r₃=m₃,s=m₄,t=m₅. These normalized coordinates and radius are distinct.

## 2. Exact fifth admission interval
First check the prior moment feasibility from Runs 588/591/594, including p∈[0,1], p²≤q≤p, q²/p≤r₃≤q−(p−q)²/(1−p) when strict first two, and L₄≤s≤U₄ when strict first three, where
L₄=(q,r₃)[[1,p],[p,q]]⁻¹(q,r₃)^T, U₄=r₃−(q−r₃)²/(p−q).
If any previous moment lies on its feasible boundary, the unique previous law (point, endpoint mixture, two-node Gaussian or boundary, or three-node Lobatto) fixes t by evaluating its fifth moment. For strict first four, Run 594 constructs unique left and right Radau laws Q_L (0 plus two interior nodes) and Q_R (two interior nodes plus 1), with positive weights. Let P_L=X²+u_L X+v_L and P_R=X²+u_R X+v_R solve
m₃+u_L m₂+v_L m₁=0, m₄+u_L m₃+v_L m₂=0;
(m₂−m₃)+u_R(m₁−m₂)+v_R(1−m₁)=0,
(m₃−m₄)+u_R(m₂−m₃)+v_R(m₁−m₂)=0.
For any law with these moments, nonnegative squares give E[X P_L²]≥0 and E[(1−X)P_R²]≥0. Expanding using monic degree 2 yields exact fifth interval:
L₅=−2u_L m₄−(u_L²+2v_L)m₃−2u_L v_L m₂−v_L² m₁,
U₅=m₄+2u_R(m₃−m₄)+(u_R²+2v_R)(m₂−m₃)+2u_R v_R(m₁−m₂)+v_R²(1−m₁).
Indeed E[X P_L²]=t−L₅ and E[(1−X)P_R²]=U₅−t. The left Radau law gives t=L₅ and the right t=U₅ because their support annihilates the respective nonnegative factors. L₅<U₅: right law has strictly positive weight at 1, and P_L roots interior, so E_R[X P_L²]>0. At equality the corresponding integrand vanishes almost surely, forcing support on exactly the permitted node set; the moment system fixes weights, uniquely. Every intermediate t is attainable by the mixture (1−θ)Q_L+θQ_R with θ=(t−L₅)/(U₅−L₅). Thus the interval is necessary and sufficient, not only a necessary matrix inequality.

## 3. Interior fifth moment: two quadrature laws derived from moments
When L₅<t<U₅, the above mixture supplies a witness law with both endpoints and at least three distinct interior nodes. Indeed if the two Radau laws shared both interior roots, their union would have only four nodes; matching moments through degree 3 would force identical weights by invertible Vandermonde matrix, contradicting distinct positive endpoint weights. Hence the union has at least five nodes.

Gaussian polynomial G₃ monic degree3, orthogonal to degrees 0,1,2:
G₃=X³+c₂X²+c₁X+c₀,
[[m₀,m₁,m₂],[m₁,m₂,m₃],[m₂,m₃,m₄]] (c₀,c₁,c₂)^T=−(m₃,m₄,m₅)^T.
The Gram matrix positive definite because no nonzero quadratic vanishes at every point of the witness support. Lobatto polynomial L₂=X²+d₁X+d₀ weighted by X(1−X), orthogonal to degree 0 and1:
define w_j=m_{j+1}−m_{j+2}, j=0,..,3;
[[w₀,w₁],[w₁,w₂]] (d₀,d₁)^T=−(w₂,w₃)^T.
This Gram positive definite because weighted witness has at least three distinct interior nodes. For either polynomial of degree n with ≥n+1 positive support points, fewer than n sign-changing roots in (0,1) would imply multiplication by their linear factors (degree≤n−1) gives constant sign on support and nonzero somewhere, violating orthogonality. Thus Gaussian roots x₁,x₂,x₃ are simple and interior; Lobatto interior roots z₁,z₂ also simple and interior.

Use node sets N_G={x₁,x₂,x₃}, N_B={0,z₁,z₂,1}. For each node z_i, construct Lagrange cardinal polynomial ℓ_i(X)=Π_{j≠i}(X−z_j)/(z_i−z_j), weight Eℓ_i from measured moments. They match degrees≤2 or3 respectively. For any polynomial degree≤5, divide by G₃ (Gaussian), quotient degree≤2, or by X(X−1)L₂ (Lobatto), quotient degree≤1. Orthogonality gives integral of divisible term zero and it vanishes at all nodes; remainder exactly evaluated. Therefore both rules match through degree5.
Gaussian positive weights: ℓ_i² degree4, exactness implies w_i=Eℓ_i²>0 (witness support >2 roots). Lobatto positive weights: for root z_i choose X(1−X)(X−z_j)², j≠i, a nonnegative degree4 polynomial, zero at all other nodes, positive at z_i; expectation >0 since ≥3 positive interior witness nodes, so exact quadrature forces w_i>0. At 0 use (1−X)L₂², at 1 use X L₂², degree5 nonnegative, positive at corresponding endpoint and zero at others; witness has both endpoints so positive expectation. Weights sum one. This is an existence proof and explicit construction, not a fitted moment table.

## 4. Sharp simultaneous responses
Let K(X) be C⁶ with K^(6)>0 throughout [0,1]. For Gaussian, use degree≤5 Hermite interpolation H_G with values and first derivatives at all three roots; for Lobatto use H_B with value at each endpoint, values and first derivatives at two interior roots. Each six-condition system nonsingular by zero multiplicity. Repeated Rolle gives, for non-nodal X,
K−H_G=K^(6)(ξ)/6! Π_{i=1}³(X−x_i)²>0,
K−H_B=K^(6)(η)/6! X(X−1)Π_{i=1}²(X−z_i)²<0
for X∈(0,1) outside roots; equality at matched nodes. Thus
E_G K ≤ E_μ K ≤ E_B K.
Exactness of degree-five rules converts each interpolant expectation into corresponding kernel expectation. Equality forces support on associated node set and unique weights, and strict interval follows because Gaussian has no endpoint masses whereas Lobatto has positive endpoint masses. Mixtures attain every scalar between. If derivative sixth negative reverse inequalities; if not strictly signed, uniqueness or direction may fail.

With λ>0,h<a and K=(a+(b−a)X−h)^−λ, K^(6)=(λ)_6 (b−a)^6 (a+(b−a)X−h)^−λ−6>0. Same two laws simultaneously extremize every positive inverse power and h derivative at every h<a; the endpoints describe joint response laws, not arbitrary independent scalar choices at different radii. Positive inward force by Jeans g=−p'_rad/ν therefore
g_min=−p'_in/ν−P_A r/(πν) E_B(S−h)^−3/2,
g_max=−p'_in/ν−P_A r/(πν) E_G(S−h)^−3/2.
The force interval reverses kernel order. At zero radius outer derivative term vanishes. Strict fifth excludes both unique fourth-moment Radau extrema (t=L₅,U₅), so new lower strictly greater and new upper strictly smaller than prior kernel bounds for every λ>0 and h<a; still nonzero width. Boundary fifth fixes entire law.

## 5. Exact seven-node counterexample, all five measurements matched
Choose h=1,a=2,b=50,P_A=1, S_i=2,5,10,17,26,37,50, so S−1 are squares 1,4,9,16,25,36,49. Let b_i=1/Π_{j≠i}(S_i−S_j). Interpolation of S^k (k≤5) at 7 nodes has zero degree-six coefficient, so Σ b_i S_i^k=0. Signs +,−,+,−,+,−,+. Normalize positive and negative weights separately, yielding Gaussian G at S=5,17,37 with weights (143/256,13/32,9/256); Lobatto B at S=2,10,26,50 with weights (429/2048,1287/2048,325/2048,7/2048). These are exact matched moments through degree5. Both have positive weights and reproduce derived orthogonal polynomials and Lagrange weights. Shared normalized (p,q,r₃,s,t)=(3/16,31/512,643/24576,1019/73728,7483/884736), fifth strict between 453887/56623104 and 511087/56623104. Independent aperture moments:
(J₁,J₂,J₃,J₄,J₅)=(9,279/2,5787/2,73368,2155104).
Exact force kernel bounds:
E_G(S−1)^−3/2=469/6144,
E_B(S−1)^−3/2=88069/376320.
Let measured aperture P(R)=1+C(2−R²), R≤√2. Its inner Abel stress is (2C/π)√(2−r²), derivative −2Cr/(π√(2−r²)); at r=1, πνg/r=2C−E K. Choose C=155727/2007040 (one quarter sum of kernel bounds), yielding exact scaled signed force interval [−237371/3010560,+237371/3010560]. Both relaxed stress completions match all five and have opposite signs. This is not a pair of physically admissible mass or distribution-function equilibria, evidence for negative gravity, or an observed galaxy. The counterexample identifies an information boundary under this inverse completion contract.

## 6. Smooth interior drop laws with exactly the same moments
Let independent symmetric C∞ compact bump Z_ε supported [−ε,ε], mean and odd moments zero, variance v_b and fourth m4_b. Prescribe center moments c₀=1,c₁=p,c₂=q−v_b,c₃=r₃−3p v_b,c₄=s−6c₂v_b−m4_b,c₅=t−10c₃v_b−5p m4_b. These come from binomial expansion of E(Y+Z)^k and are exact. Choose Y in [2ε,1−2ε]; normalized center moments by affine binomial inversion converge to originals as ε→0. Strict admission inequalities have positive denominators and are open; at small ε they remain strict. Construct two center laws by derived Gaussian/Lobatto, then convolve with bump to get smooth nonnegative density supported strictly inside [0,1], exact first five moments. In strict interior, coefficients depend continuously on moments, roots simple and weights continuous, so weak convergence to point-law endpoints as ε→0. Bounded inner kernels continuous, hence endpoints remain sharp infimum/supremum for smooth interior densities and strictly opposite force signs persist. Exact equality generally forces atoms and prior degenerate cases have unique law; smooth matching of arbitrary aperture derivatives or equilibrium DF is not implied.

## 7. Reproducibility and physical gate
Standalone JS exact rational arithmetic using BigInt. Independent explicit 7-node barycentric matched laws, derived Gaussian/Lobatto polynomials and weights via exact elimination, fifth admission squares, Hermite quintic coefficients and pointwise exact signs for three inverse-integer-power kernels, separate 6-node fourth matched boundary laws, arbitrary positive laws, prior fourth boundary fixture checks and symmetric uniform bump algebra (uniform not C∞). Analytic smooth proof above. 47,224 exact assertions; 193 seven-node fixture groups (one worked square example, 72 systematic square/rational selections, 120 seeded irregular), 126 six-node boundary groups, 180 arbitrary positive laws, 32 prior-boundary fixtures, 9 bump fixtures, 15,054 exact Hermite evaluation points. Full 540 groups / 2,025,959 ASCII bytes incl newline. All synthetic; do not infer performance/physical relevance from counts. No unused observations opened. Native SHGD writer, compact-to-galactic transfer, independent calibrated exterior moments, selection, and DF remain open; conventional receiver is not a physical derivation of halo gravity.

```js
"use strict";
const full=process.argv.includes("--full"),raw=[],summary={run:597,checks:0,pairs:0,boundaries:0,hermite:0,bump:0,generic:0,degenerate:0,example:null};
function A(q,m){summary.checks++;if(!q)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d);}sub(y){return this.add(q(y).neg());}mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d);}div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n);}neg(){return new Q(-this.n,this.d);}pow(k){return k<0?new Q(this.d**BigInt(-k),this.n**BigInt(-k)):new Q(this.n**BigInt(k),this.d**BigInt(k));}cmp(y){y=q(y);let v=this.n*y.d-y.n*this.d;return v>0n?1:v<0n?-1:0;}eq(y){return this.cmp(y)===0;}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d;}}
const q=x=>x instanceof Q?x:new Q(x),S=a=>a.reduce((z,x)=>z.add(x),q(0)),P=a=>a.reduce((z,x)=>z.mul(x),q(1));
function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return q(a);}
function poly(nodes){let p=[q(1)];for(let x of nodes){let b=Array(p.length+1).fill(q(0));p.forEach((v,i)=>{b[i]=b[i].sub(v.mul(x));b[i+1]=b[i+1].add(v);});p=b;}return p;}
function pmul(a,b){let c=Array(a.length+b.length-1).fill(q(0));a.forEach((v,i)=>b.forEach((u,j)=>c[i+j]=c[i+j].add(v.mul(u))));return c;}
function evalp(p,x){return S(p.map((v,i)=>v.mul(x.pow(i))));}
function expect(p,m){return S(p.map((v,i)=>v.mul(m[i])));}
function deriv(p){return p.slice(1).map((v,i)=>v.mul(i+1));}
function solve(M,v){let a=M.map((r,i)=>[...r,v[i]]),n=M.length;for(let i=0;i<n;i++){let j=a.findIndex((r,k)=>k>=i&&r[i].cmp(0)!==0);A(j>=0,"pivot");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(x=>x.div(p));for(let j=0;j<n;j++)if(j!==i){let t=a[j][i];a[j]=a[j].map((x,k)=>x.sub(t.mul(a[i][k])));}}return a.map(r=>r[n]);}
function moments(x,w,n=5){return Array.from({length:n+1},(_,k)=>S(x.map((v,i)=>w[i].mul(v.pow(k)))));}
function weights(x,m){return x.map((v,i)=>{let others=x.filter((_,j)=>j!==i);return expect(poly(others),m).div(P(others.map(u=>v.sub(u))));});}
function matching(nodes){let b=nodes.map((v,i)=>q(1).div(P(nodes.filter((_,j)=>j!==i).map(u=>v.sub(u))))),pos=[],neg=[],wp=[],wn=[];for(let i=0;i<nodes.length;i++){if(b[i].cmp(0)>0){pos.push(nodes[i]);wp.push(b[i]);}else{neg.push(nodes[i]);wn.push(b[i].neg());}}let z=S(wp);A(z.eq(S(wn)),"mass cancellation");return {pos,neg,wp:wp.map(v=>v.div(z)),wn:wn.map(v=>v.div(z))};}
function orth(m,n,weight){let W=i=>weight===0?m[i]:weight===1?m[i+1]:weight===2?m[i].sub(m[i+1]):m[i+1].sub(m[i+2]);let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>W(i+j))),rhs=Array.from({length:n},(_,i)=>W(i+n).neg());return [...solve(M,rhs),q(1)];}
function bounds(m){let L=orth(m,2,1),R=orth(m,2,2),l=pmul([q(0),q(1)],pmul(L,L)),r=pmul([q(1),q(-1)],pmul(R,R));A(l[5].eq(1)&&r[5].eq(-1),"fifth coeff");return {L,R,lo:expect(l.slice(0,5),m).neg(),hi:expect(r.slice(0,5),m)};}
function testHerm(nodes,endpoint,k){let mat=[],rhs=[];function fun(z){return q(2).add(z).pow(-k);}function df(z){return q(-k).mul(q(2).add(z).pow(-k-1));}for(let z of nodes){mat.push(Array.from({length:6},(_,j)=>z.pow(j)));rhs.push(fun(z));if(!endpoint||(!z.eq(0)&&!z.eq(1))){mat.push(Array.from({length:6},(_,j)=>j?q(j).mul(z.pow(j-1)):q(0)));rhs.push(df(z));}}
 let h=solve(mat,rhs),res=[];for(let j=0;j<=12;j++){let t=new Q(j,12),diff=fun(t).sub(evalp(h,t)),sgn=endpoint?-1:1;A(diff.cmp(0)*sgn>=0,"Hermite sign");if(!nodes.some(z=>z.eq(t)))A(diff.cmp(0)*sgn>0,"strict Hermite");else A(diff.eq(0),"node");summary.hermite++;res.push(diff);}return {h,res};
}
function pair(Snodes,label){let a=Snodes[0],b=Snodes[6],x=Snodes.map(v=>v.sub(a).div(b.sub(a))),{pos:L,neg:G,wp:wL,wn:wG}=matching(x),m=moments(G,wG,6),lm=moments(L,wL,6);for(let i=0;i<=5;i++)A(m[i].eq(lm[i]),"moment match");
 let B=bounds(m),t=m[5];A(B.lo.cmp(t)<0&&t.cmp(B.hi)<0,"strict fifth");
 let g=orth(m,3,0),l=orth(m,2,3);A(G.every(v=>evalp(g,v).eq(0)),"Gaussian polynomial");A(L.slice(1,-1).every(v=>evalp(l,v).eq(0)),"Lobatto polynomial");A(weights(G,m).every((v,i)=>v.eq(wG[i])),"G weights");A(weights(L,m).every((v,i)=>v.eq(wL[i])),"L weights");A([...wG,...wL].every(v=>v.cmp(0)>0),"positive");A(m[6].cmp(lm[6])<0,"sixth kernel difference");
 let hg=[],hl=[];for(let k of [1,2,3]){let a=testHerm(G,false,k),b=testHerm(L,true,k);A(expect(a.h,m).eq(S(G.map((v,i)=>wG[i].mul(q(2).add(v).pow(-k))))),"G exact kernel");A(expect(b.h,m).eq(S(L.map((v,i)=>wL[i].mul(q(2).add(v).pow(-k))))),"L exact kernel");A(expect(a.h,m).cmp(expect(b.h,m))<0,"strict interval");hg.push(a);hl.push(b);}
 if(full)raw.push({kind:"pair",label,Snodes,x,G,L,wG,wL,m,lm,B,g,l,hg,hl});
 summary.pairs++;
 if(label==="square-example"){
 let sg=G.map(v=>a.add(b.sub(a).mul(v))),sl=L.map(v=>a.add(b.sub(a).mul(v)));
 // S-1 is a positive integral square in this fixture
 function K(s){let i=1n;while(i*i<s.n-s.d)i++;A(s.d===1n&&i*i===s.n-1n,"square");return new Q(1n,i**3n);}
 let lo=S(sg.map((v,i)=>wG[i].mul(K(v)))),hi=S(sl.map((v,i)=>wL[i].mul(K(v)))),C=lo.add(hi).div(4),force=[C.mul(2).sub(hi),C.mul(2).sub(lo)],J=m.slice(1,6).map((v,i)=>v.mul(b.sub(a).pow(i+1)));
 A(force[0].cmp(0)<0&&force[1].cmp(0)>0,"opposite signs");summary.example={sg,sl,wG,wL,m:m.slice(0,6),J,lo,hi,C,force,admission:[B.lo,B.hi]};
 }
}
function boundary(nodes){let {pos:R,neg:L,wp:wR,wn:wL}=matching(nodes),m=moments(L,wL),r=moments(R,wR);
 for(let i=0;i<=4;i++)A(m[i].eq(r[i]),"fourth match");
 let B=bounds(m);A(B.lo.eq(m[5])&&B.hi.eq(r[5]),"fifth endpoints");A(B.lo.cmp(B.hi)<0,"nonempty");
 A(L.slice(1).every(v=>evalp(B.L,v).eq(0))&&R.slice(0,-1).every(v=>evalp(B.R,v).eq(0)),"Radau roots");
 for(let t of [new Q(1,10),new Q(1,2),new Q(9,10)]){let fifth=B.lo.add(t.mul(B.hi.sub(B.lo)));let mix=[...wL.map(v=>v.mul(q(1).sub(t))),...wR.map(v=>v.mul(t))],mm=moments([...L,...R],mix);A(mm[5].eq(fifth)&&mm.slice(0,5).every((v,i)=>v.eq(m[i])),"mix");}
 let badL=m.slice(),badR=r.slice();badL[5]=B.lo.sub(new Q(1,100));badR[5]=B.hi.add(new Q(1,100));A(expect(pmul([q(0),q(1)],pmul(B.L,B.L)),badL).eq(new Q(-1,100)),"lower reject");A(expect(pmul([q(1),q(-1)],pmul(B.R,B.R)),badR).eq(new Q(-1,100)),"upper reject");summary.boundaries++;
 if(full)raw.push({kind:"boundary",nodes,L,R,wL,wR,m,r,B});
}
function combos(a,k,start=0,p=[],out=[]){if(!k){out.push(p);return out;}for(let i=start;i<=a.length-k;i++)combos(a,k-1,i+1,[...p,a[i]],out);return out;}
pair([2,5,10,17,26,37,50].map(q),"square-example");
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),7))pair(seq.map(v=>q(v*v+1)),"square:"+seq.join(","));
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),7))pair(seq.map(v=>new Q(v,10+v)),"rational:"+seq.join(","));
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),4))boundary([q(0),...seq.map(v=>new Q(v,10)),q(1)]);
// Arbitrary positive finite laws, exact lower/upper square checks.
let seed=597;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}
for(let i=0;i<180;i++){let x=Array.from({length:6},(_,j)=>new Q(j*10+1+rnd()%9,60)),w0=x.map(()=>q(1+rnd()%20)),z=S(w0),w=w0.map(v=>v.div(z)),m=moments(x,w),B=bounds(m),l=pmul([q(0),q(1)],pmul(B.L,B.L)),r=pmul([q(1),q(-1)],pmul(B.R,B.R));A(expect(l,m).eq(m[5].sub(B.lo))&&expect(r,m).eq(B.hi.sub(m[5])),"square identities");A(m[5].cmp(B.lo)>0&&m[5].cmp(B.hi)<0,"generic interior");summary.generic++;if(full)raw.push({kind:"generic",x,w,m,B});}
// Additional close/irregular exact matched pairs and fourth boundary laws.
for(let i=0;i<120;i++){let x=[q(0)];for(let j=0;j<6;j++)x.push(x[x.length-1].add(new Q(1+rnd()%50,1+rnd()%50)));pair(x,"irregular:"+i);}
for(let i=1;i<=16;i++){let a=new Q(i,40),b=new Q(25+i%14,40),G=[a,b],wG=[new Q(i,20),new Q(20-i,20)],L=[q(0),a,q(1)],wL=[new Q(i,40),new Q(20-i,40),new Q(1,2)];
 for(let [x,w,kind] of [[G,wG,"gauss"],[L,wL,"lobatto"]]){let m=moments(x,w),orth2=orth(m,2,0),u=m[2].sub(m[3]).div(m[1].sub(m[2])),lo=expect(pmul(orth2,orth2),m),hi=expect(pmul([q(0),q(1),q(-1)],pmul([u.neg(),q(1)],[u.neg(),q(1)])),m);A(kind==="gauss"?lo.eq(0):hi.eq(0),"fourth boundary");A(weights(x,m).every((v,j)=>v.eq(w[j])),"unique boundary weights");summary.degenerate++;if(full)raw.push({kind:"degenerate-"+kind,x,w,m,lo,hi});}
}
// Exact binomial correction for symmetric uniform bump (algebra fixture, not smoothness proof).
for(let i=1;i<=9;i++){let x=[new Q(1,4),new Q(1,2),new Q(3,4)],w=[new Q(1,5),new Q(2,5),new Q(2,5)],c=moments(x,w),eps=new Q(i,100),b=[q(1),q(0),eps.pow(2).div(3),q(0),eps.pow(4).div(5),q(0)],m=c.map((_,k)=>S(Array.from({length:k+1},(_,j)=>choose(k,j).mul(c[k-j]).mul(b[j])))),cc=[q(1),m[1],m[2].sub(b[2]),m[3].sub(m[1].mul(b[2]).mul(3))];cc.push(m[4].sub(cc[2].mul(b[2]).mul(6)).sub(b[4]));cc.push(m[5].sub(cc[3].mul(b[2]).mul(10)).sub(cc[1].mul(b[4]).mul(5)));A(cc.every((v,j)=>v.eq(c[j])),"bump moments");summary.bump++;if(full)raw.push({kind:"bump",c,b,m,cc});}
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
```

## Compact exact replay output
```json
{"run":597,"checks":47224,"pairs":193,"boundaries":126,"hermite":15054,"bump":9,"generic":180,"degenerate":32,"example":{"sg":["5","17","37"],"sl":["2","10","26","50"],"wG":["143/256","13/32","9/256"],"wL":["429/2048","1287/2048","325/2048","7/2048"],"m":["1","3/16","31/512","643/24576","1019/73728","7483/884736"],"J":["9","279/2","5787/2","73368","2155104"],"lo":"469/6144","hi":"88069/376320","C":"155727/2007040","force":["-237371/3010560","237371/3010560"],"admission":["453887/56623104","511087/56623104"]}}
```
