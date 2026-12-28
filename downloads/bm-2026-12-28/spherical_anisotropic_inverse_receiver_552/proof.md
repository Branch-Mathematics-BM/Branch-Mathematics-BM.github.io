# Run 552 — Static anisotropic inverse material receiver and four-coordinate rank gate
Dec 28, 2026, 20:30 UTC. Conditional GR and structural receiver derivation. No observational data.

## Why
Run 550 showed that a complete exact circular curve in static spherical GR can admit at most one constant isotropic linear EOS parameter on a nonvacuum interval. We test whether that identification survives independently fixed radial and tangential coefficients. It does NOT in general: a constant circular-speed curve has a continuum of compatible anisotropic metrics. We also derive a smaller exact polynomial lift for the fixed-law admission problem, not an induced pattern.

## Domain and standard starting equations
G=c=1; static spherical metric ds²=-α(r)²dt_clock²+dr²/w(r)+r²dΩ²; r>0, w>0, α>0. Use t=ln(r/r0), primes on dimensionless quantities denote d/dt, s=(r/α)dα/dr in (0,1) is local squared circular geodesic speed; a=s', j=s''. Stress variables R=8πr²ρ, P=8πr²p_r, Q=8πr²p_t. From Run 546, standard Einstein equations:
R=1−w−b, P=(1+2s)w−1, Q=w(s²+a)+(1+s)b/2, b=w'.
Declare exact constant k,l in (0,1) such that P=kR,Q=lR. Nonnegative R gives local DEC/WEC; no material microphysics, sound modes, time stability, regular center, global solution, horizon claim or physical confirmation. Bowers and Liang, ApJ 188 (1974) 657–665, DOI 10.1086/152760, https://adsabs.harvard.edu/pdf/1974apj...188..657b (standard anisotropic equilibrium); Kim and Lee, JCAP09(2019)001, https://arxiv.org/abs/1905.10050 (constant independent pressure coefficients in a different setting; we cite only the conventional stress and conservation, not wormhole geometry). Frozen BM V1 §§2–6,9,22 unchanged; the BM-specific role is common fixed law admission and receiver identification, not authorship of Einstein equations.

## Algebraic metric and differential consistency
Set U=1+s,V=1+2s, X=s²+a,L=a+sV. P=kR gives Vw=1+kR. Substitute b=1−w−R into Q=lR and multiply by 2V:
2lRV=2(1+kR)X+U[V−1−(k+V)R].
Hence D R=2L, D=2lV−2kX+U(k+V). As D+2kL=V[U(1+k)+2l], N=U(1+k)+2l, we get
w=N/D, R=2L/D, P=kR, Q=lR.
N>0; D=0 is impossible (would imply D w=N), and D>0 necessary for w>0. Require L≥0, and optionally D≥N for nonnegative enclosed geometric mass. Let E=D−N−2L=−2X(1+k)+4sl, b=E/D. For constant k,l,
w'−b=H/D², H=N'D−ND'−ED,
N'=a(1+k),
D'=4la−2k(2sa+j)+a(k+V)+2Ua.
H is quadratic in k,l, including degenerate cases. For C² s on a connected interval, fixed k,l admissible iff these pointwise gates (D>0,L≥0,H=0, optional mass) all hold. Necessity above, sufficiency reconstruct α=α0 exp∫s dt and w=N/D; H ensures derivative agrees with stress equations. With l=k, N=U+k(3+s), D=VN−2kL, H=2G of Run 550. Independent TOV replay verifies this.

## Exact smaller lift
Define u=k/(1+k), c=2l/(1+k), with 0<u<1/2 and 0<c<2(1−u). Inverse k=u/(1−u), l=c/[2(1−u)]. Then
N/(1+k)=U+c, D/(1+k)=V(U+c)−2uL, E/(1+k)=2(sc−X).
Put L'=j+(1+4s)a. Algebra:
H/[2(1+k)²] = −a(U+c)²+u[(U+c)L'−aL]−(sc−X)[V(U+c)−2uL]
= (s−c)(U+c)L + u[(U+c)L'+(2sc−2s²−3a)L].
Since (s−c)(U+c)=sU−c−c², define
A=U L'−(2s²+3a)L, B=L'+2sL.
Thus H/[2(1+k)²] = (sU L) − L(c+c²) + A u + B u c.
This derives a FOUR-coordinate linear lifted common-law receiver. Row m=(sU L,−L,A,B), unknown v=(1,c+c²,u,uc). Across readings stack M. Full curve admission requires one v of this form in ker M plus pointwise inequalities. No rank-6 generic claim: generic conic monomials have hidden dependencies here. rank M=4 excludes every fixed pair. rank M=3 gives at most one admissible pair: if one-dimensional kernel's first component is zero reject, otherwise normalize to first component 1; for v=(1,h,u,z), require u>0, c=z/u, h=c+c², strict parameter bounds and D,L admissibility. rank≤2 can have no, one, or multiple solutions; cannot conclude from rank alone. Exact necessary and sufficient for finite jets as local compatibility, not for intervals unless all points pass. 49 sets of exact phase jets with one common pair yield rank3; they are independent state samples, not measurements along one orbit. Five prescribed smooth curves s(t)=1/4+(z/32)t+t²/16+t³/32, z=1..5, t=i/16,i=0..7, give rank4 and thus cannot obey ANY fixed pair in this domain over the sampled interval. These are algebraic counterexamples, not astrophysical data. Constant curve rank1.

## Degeneracies and worked examples
Vacuum Schwarzschild: a=−sV, j=sV(1+4s), L=L'=0, D=VN, E appropriate vacuum derivative; R=P=Q=0 and H=0 for every label. No material parameter can be identified.
Constant s>0 with R>0: w from fixed k,l is constant, hence b=0, E=0 => l=s(1+k)/2. Conversely every 0<k<1 with this l in (0,1) gives
w=(1+k)/(V+k), R=2s/(V+k), P=kR, Q=lR.
For 0<s<1 all these l are admitted, all masses positive, all stress densities positive. dw/dk=2s/(V+k)²>0, hence identical full speed curve, continuum of different radial metric/density/stress. At s=1/2: k=1/4,l=5/16 gives w=5/9,R=4/9; k=3/4,l=7/16 gives w=7/11,R=4/11. With l=k one recovers k=s/(2−s). If independently measuring w for this constant curve, k=(Vw−1)/(1−w), l=s(1+k)/2, provided R>0. More generally independently measured w,b give k=P/R,l=Q/R for R>0, then constancy must still be checked. If only w at a point and b not known, this general ratio method does not apply.

## Independent phase replay
Use y=1−w,Z=R, mass derivative y'=Z−y; conservation p_r' with respect to radius is −(ρ+p_r)s/r+2(p_t−p_r)/r. In log-radius and dimensionless variables, k Z'=Z[2l−(1+k)s], so
s=(y+kZ)/[2(1−y)], Z'=Z[2l−(1+k)s]/k.
Differentiate s quotient using y',Z', obtain a; differentiate again using y''=Z'−y' and Z''=FZ'−Z(1+k)a/k (F=[2l−(1+k)s]/k) to obtain j. Feed the phase jets into independent algebraic receiver and reconstruct w,b,R exactly. Test singular D=0, negative-density cases, vacuum and isotropic controls, constant family, reduced row vs full quadratic, rank rejection and common-pair rank. 1,421 admitted phase jets,343 outside circular domain skipped,343 vacuum,49 constant,42 distinct constant pair comparisons,1,000 arbitrary jets,49 explicit zero denominator,382 isotropic reductions,49 common-pair rank checks,6 curve rank checks,25,068 exact rational assertions. Full 2,862 rows plus rank details, 612,551 ASCII bytes. Finite replay verifies implementations; symbolic identities and rank statements above carry the proof. No claim of observational fitting, original gravity law, new classical algebra, speed or general material identification.

## Reproduce
Save as replay.js, run node replay.js or node replay.js --full. Exact rationals serialize as integer or numerator/denominator strings. All inputs are mathematical fixtures.

```js
"use strict";
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("division zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(x){x=q(x);return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){x=q(x);return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){x=q(x);return new Q(this.n*x.n,this.d*x.d)}div(x){x=q(x);return new Q(this.n*x.d,this.d*x.n)}neg(){return new Q(-this.n,this.d)}eq(x){return this.sub(x).n===0n}gt(x){return this.sub(x).n>0n}ge(x){return this.sub(x).n>=0n}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), f=(n,d)=>new Q(n,d), sum=(...a)=>a.reduce((s,x)=>s.add(x),q(0)), sq=x=>x.mul(x), dot=(a,b)=>sum(...a.map((x,i)=>x.mul(b[i])));
function prod(a,b){return [a[0].mul(b[0]),a[0].mul(b[1]).add(a[1].mul(b[0])),a[0].mul(b[2]).add(a[2].mul(b[0])),a[1].mul(b[1]),a[1].mul(b[2]).add(a[2].mul(b[1])),a[2].mul(b[2])]}
function row(s,a,j){let U=s.add(1),V=s.mul(2).add(1),L=a.add(s.mul(V)),X=sq(s).add(a);
let N=[U,U,q(2)],D=[U.mul(V),U.sub(X.mul(2)),V.mul(2)],
Np=[a,a,q(0)],Dp=[a.mul(V.add(U.mul(2))),a.sub(s.mul(a).mul(4)).sub(j.mul(2)),a.mul(4)],E=[X.mul(-2),X.mul(-2),s.mul(4)];
let p1=prod(Np,D),p2=prod(N,Dp),p3=prod(E,D);
return {U,V,L,X,N,D,Np,Dp,E,H:p1.map((x,i)=>x.sub(p2[i]).sub(p3[i]))}}
const vec=(k,l)=>[q(1),k,l,sq(k),k.mul(l),sq(l)];
function inv(s,a,j,k,l){let r=row(s,a,j),v=[q(1),k,l],D=dot(r.D,v),N=dot(r.N,v),E=dot(r.E,v),H=dot(r.H,vec(k,l));if(D.eq(0))return {D,N,H};let w=N.div(D),R=r.L.mul(2).div(D),b=E.div(D),wd=dot(r.Np,v).mul(D).sub(N.mul(dot(r.Dp,v))).div(sq(D));return {D,N,H,w,R,b,wd}}
function stresses(s,a,w,b){return {R:q(1).sub(w).sub(b),P:s.mul(2).add(1).mul(w).sub(1),Q:w.mul(sq(s).add(a)).add(s.add(1).mul(b).div(2))}}
function phase(y,Z,k,l){let w=q(1).sub(y),s=y.add(k.mul(Z)).div(w.mul(2)),F=l.mul(2).sub(k.add(1).mul(s)).div(k),y1=Z.sub(y),Z1=Z.mul(F);
let a=y1.add(k.mul(Z1)).add(s.mul(y1).mul(2)).div(w.mul(2)),y2=Z1.sub(y1),Z2=Z1.mul(F).sub(Z.mul(k.add(1)).mul(a).div(k)),j=y2.add(k.mul(Z2)).add(a.mul(y1).mul(4)).add(s.mul(y2).mul(2)).div(w.mul(2));return {s,a,j,w,b:y1.neg(),Z1,F}}
function rref(A){A=A.map(r=>r.slice());let n=A[0].length,i=0,piv=[];for(let j=0;j<n&&i<A.length;j++){let k=A.findIndex((r,k)=>k>=i&&!r[j].eq(0));if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];let p=A[i][j];A[i]=A[i].map(x=>x.div(p));for(let k=0;k<A.length;k++)if(k!==i&&!A[k][j].eq(0)){let b=A[k][j];A[k]=A[k].map((x,h)=>x.sub(b.mul(A[i][h])))}piv.push(j);i++}return {rank:i,piv,A}}
const stats={assertions:0,phase:0,outsideCircular:0,isotropic:0,vacuum:0,constant:0,constantAmbiguity:0,generic:0,zeroDenominator:0,negativeDensity:0,positiveDensity:0,rankCases:0},rows=[],ranks=[];
function ck(z,m){stats.assertions++;if(!z)throw Error(m)}
function reduced(s,a,j){let U=s.add(1),V=s.mul(2).add(1),L=a.add(s.mul(V)),Lp=j.add(s.mul(4).add(1).mul(a)),A=U.mul(Lp).sub(sq(s).mul(2).add(a.mul(3)).mul(L)),B=Lp.add(s.mul(L).mul(2));return [s.mul(U).mul(L),L.neg(),A,B]}
function features(k,l){let u=k.div(k.add(1)),c=l.mul(2).div(k.add(1));return [q(1),c.add(sq(c)),u,u.mul(c)]}
function check(s,a,j,k,l,tag){let z=inv(s,a,j,k,l),r=row(s,a,j);let dDirect=l.mul(r.V).mul(2).sub(k.mul(sq(s).add(a)).mul(2)).add(r.U.mul(k.add(r.V)));
let hDirect=a.mul(k.add(1)).mul(dDirect).sub(z.N.mul(l.mul(a).mul(4).sub(k.mul(s.mul(a).mul(2).add(j)).mul(2)).add(a.mul(k.add(r.V))).add(r.U.mul(a).mul(2)))).sub(dDirect.sub(z.N).sub(r.L.mul(2)).mul(dDirect));
ck(z.D.eq(dDirect)&&z.H.eq(hDirect),"direct polynomial");ck(z.H.eq(dot(reduced(s,a,j),features(k,l)).mul(sq(k.add(1))).mul(2)),"reduced features");if(z.D.eq(0)){stats.zeroDenominator++;return z}
let S=stresses(s,a,z.w,z.b);ck(S.R.eq(z.R)&&S.P.eq(k.mul(z.R))&&S.Q.eq(l.mul(z.R)),"stress algebra");ck(z.wd.sub(z.b).eq(z.H.div(sq(z.D))),"derivative gate");
ck(z.w.ge(0)===z.D.gt(0),"positive w");if(z.D.gt(0)){ck(z.R.ge(0)===r.L.ge(0),"density");if(z.R.gt(0))stats.positiveDensity++;else if(!z.R.ge(0))stats.negativeDensity++;ck(z.w.gt(1)===z.N.gt(z.D),"mass condition")}
if(k.eq(l)){// Independently evaluate Run 550 formula.
let J=s.add(3),N=r.U.add(k.mul(J)),D=r.V.mul(N).sub(k.mul(r.L).mul(2)),Lp=j.add(a.mul(s.mul(4).add(1))),H0=Lp.add(s.mul(3).sub(2).mul(r.L)),T=a.add(r.L.mul(2)),G=N.mul(s.mul(r.L).add(k.mul(H0))).sub(k.mul(k.add(1)).mul(r.L).mul(T));
ck(N.eq(z.N)&&D.eq(z.D)&&G.mul(2).eq(z.H),"isotropic reduction");stats.isotropic++}
return z}
const K=[f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8)], Y=[f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3)], ZZ=[f(1,32),f(1,8),f(1,4),f(1,2),f(3,4),q(1)];
for(let k of K)for(let l of K)for(let y of Y)for(let Z of ZZ){let p=phase(y,Z,k,l);if(!p.s.gt(0)||!q(1).gt(p.s)){stats.outsideCircular++;continue}
let v=check(p.s,p.a,p.j,k,l,"phase");ck(v.H.eq(0)&&v.w.eq(p.w)&&v.R.eq(Z)&&v.b.eq(p.b)&&v.wd.eq(p.b),"phase reconstruction");
let S=stresses(p.s,p.a,p.w,p.b);ck(S.P.eq(k.mul(Z))&&S.Q.eq(l.mul(Z))&&S.R.eq(Z),"independent phase stress");ck(S.P.div(S.R).eq(k)&&S.Q.div(S.R).eq(l),"independent ratio");
stats.phase++;rows.push({type:"phase",k,l,y,Z,...p,inv:v})}
const SS=[f(1,20),f(1,10),f(1,4),f(1,2),f(3,4),f(9,10),f(19,20)];
for(let s of SS){let V=s.mul(2).add(1), a=s.mul(V).neg(),j=s.mul(V).mul(s.mul(4).add(1));
for(let k of K)for(let l of K){let v=check(s,a,j,k,l,"vacuum");ck(v.H.eq(0)&&v.w.eq(q(1).div(V))&&v.R.eq(0),"vacuum");stats.vacuum++;rows.push({type:"vacuum",s,a,j,k,l,inv:v})}
let prev=null;for(let k of K){let l=s.mul(k.add(1)).div(2),v=check(s,q(0),q(0),k,l,"constant");ck(v.H.eq(0)&&v.b.eq(0)&&v.w.eq(k.add(1).div(V.add(k)))&&v.R.eq(s.mul(2).div(V.add(k))),"constant family");ck(l.gt(0)&&q(1).gt(l),"material inside");if(prev){ck(v.w.gt(prev.w)&&prev.R.gt(v.R),"strict ambiguity");stats.constantAmbiguity++}prev=v;stats.constant++;rows.push({type:"constant",s,k,l,inv:v})}}
let rng=552;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%n}
for(let i=0;i<1000;i++){let s=SS[rnd(SS.length)],a=f(rnd(25)-12,8),j=f(rnd(31)-15,7),k=K[rnd(K.length)],l=K[rnd(K.length)],v=check(s,a,j,k,l,"generic");stats.generic++;rows.push({type:"generic",s,a,j,k,l,inv:v})}
// Explicit D=0 construction for chosen s,k,l: solve D=0 for a.
for(let s of SS)for(let k of K){let l=f(1,2),U=s.add(1),V=s.mul(2).add(1),a=l.mul(V).mul(2).add(U.mul(k.add(V))).div(k.mul(2)).sub(sq(s)),v=check(s,a,q(0),k,l,"singular");ck(v.D.eq(0)&&v.N.gt(0),"singular excluded");rows.push({type:"singular",s,a,k,l,inv:v})}
// Coefficient rank on explicit smooth polynomial curves and constant curve.
// For a rank-6 matrix, no vector with first coordinate 1 can pass. This is a sufficient failure certificate.
for(let z=0;z<6;z++){let pts=[];for(let i=0;i<8;i++){let t=f(i,16),c1=z===0?q(0):f(z,32),c2=z===0?q(0):f(1,16),c3=z===0?q(0):f(1,32),s=sum(f(1,4),c1.mul(t),c2.mul(sq(t)),c3.mul(sq(t).mul(t))),a=sum(c1,c2.mul(t).mul(2),c3.mul(sq(t)).mul(3)),j=c2.mul(2).add(c3.mul(t).mul(6));pts.push({t,s,a,j,H:row(s,a,j).H,reduced:reduced(s,a,j)})}
let r=rref(pts.map(x=>x.H)),R=rref(pts.map(x=>x.reduced));ck(r.rank===R.rank,"rank equivalent");if(z===0)ck(r.rank===1,"constant rank");else ck(R.rank===4,"smooth impossible curve");ranks.push({curve:z,pts,rank:r.rank,reducedRank:R.rank,pivots:r.piv,rref:r.A,reducedRref:R.A});stats.rankCases++}
let common=[];for(let k of K)for(let l of K){let pts=rows.filter(x=>x.type==="phase"&&x.k.eq(k)&&x.l.eq(l)).map(x=>reduced(x.s,x.a,x.j));let R=rref(pts);ck(R.rank===3,"common rank");let v=features(k,l);ck(pts.every(r=>dot(r,v).eq(0)),"common feature");/* rank 3 implies one null line; known vector normalizes first entry */common.push({k,l,n:pts.length,rank:R.rank,features:v,rref:R.A.slice(0,3)})}
let result={run:552,scope:"Conditional static spherical Einstein gravity, exact constant anisotropic coefficients 0<k,l<1; no physical data or time stability",stats,commonRankCases:common.length,rank:ranks.map(x=>({curve:x.curve,rank:x.rank})),constantExample:rows.filter(x=>x.type==="constant"&&x.s.eq(f(1,2))&&[f(1,4),f(3,4)].some(k=>x.k.eq(k)))};
if(process.argv.includes("--full")){result.rows=rows;result.rankDetails=ranks;result.commonRankDetails=common}
console.log(JSON.stringify(result));
```

## Compact result
```json
{"run":552,"scope":"Conditional static spherical Einstein gravity, exact constant anisotropic coefficients 0<k,l<1; no physical data or time stability","stats":{"assertions":25068,"phase":1421,"outsideCircular":343,"isotropic":382,"vacuum":343,"constant":49,"constantAmbiguity":42,"generic":1000,"zeroDenominator":49,"negativeDensity":222,"positiveDensity":2233,"rankCases":6},"commonRankCases":49,"rank":[{"curve":0,"rank":1},{"curve":1,"rank":4},{"curve":2,"rank":4},{"curve":3,"rank":4},{"curve":4,"rank":4},{"curve":5,"rank":4}],"constantExample":[{"type":"constant","s":"1/2","k":"1/4","l":"5/16","inv":{"D":"9/2","N":"5/2","H":"0","w":"5/9","R":"4/9","b":"0","wd":"0"}},{"type":"constant","s":"1/2","k":"3/4","l":"7/16","inv":{"D":"11/2","N":"7/2","H":"0","w":"7/11","R":"4/11","b":"0","wd":"0"}}]}
```
