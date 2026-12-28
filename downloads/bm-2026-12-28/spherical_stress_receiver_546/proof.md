# Run 546 — Conditional spherical stress receiver from optical and circular kinematics
December 28, 2026, 17:30 UTC. Research reason: derive which matter-sector outputs are forced by a complete kinematic receiver and separately declared Einstein field law, rather than infer physical gravity from a curve fit. Continuation of Runs 542 and 544. Frozen Branch Mathematics V1 §§2–6,9,22 (canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636) governs typed Branches, Roots and receiver admission. The GR equations are standard mathematics in the Branch, not derived from BM axioms. No observational data opened; no SHGD claim, no new gravity law, no claim of global physical matter viability.

## 1. Contract and derivation
Use geometrized G=c=1, signature −+++, static spherical local metric ds²=−α²dt²+A²dr²+r²dΩ² with r>0 areal radius, α,A>0, α C² and A C¹. Einstein G=8πT, no independent cosmological constant (or T is explicitly total effective stress). Define ν=ln α, λ=ln A; rest-frame mixed T=diag(−ρ,p_r,p_t,p_t). Source comparator: *Anisotropic generalization of well-known solutions describing relativistic self-gravitating fluid systems: an algorithm*, EPJC 2018, §2 equations 3–5, DOI 10.1140/epjc/s10052-018-5526-5, https://link.springer.com/article/10.1140/epjc/s10052-018-5526-5. Their 8πG=1 convention is converted here.

On a monotone optical-radius branch u=r/α of Run 544 let F=A(dr/du)/α. Actual circular timelike geodesics give s=rν_r=v²∈(0,1). Define w=A⁻², a=r s_r, b=r w_r (b here denotes a logarithmic derivative, not ray impact). Since du/dr=(1−s)/α, the chain rule gives
w=1/[F²(1−s)²], a=(1−s)u s_u, b=(1−s)u w_u.
One independent α or r anchor fixes the overall scale through α=α₀ exp ∫[s/(1−s)]du/u; then r=uα. No derivative inference from isolated sampled values.

Define dimensionless R=8πr²ρ, P=8πr²p_r, Q=8πr²p_t. The standard spherical Einstein components are
R=1−w−rw_r;
P=w−1+2rwν_r;
Q=r²w(ν_rr+ν_r²+ν_r/r−ν_rλ_r−λ_r/r).
Substitute ν_r=s/r, ν_rr=(a−s)/r², λ_r=−w_r/(2w). This forces
R=1−w−b, P=(1+2s)w−1, Q=w(s²+a)+(1+s)b/2.
Independent expression in β=α²:
R=1−w−rw_r,
P=w−1+rwβ_r/β,
Q=r²w(β_rr/(2β)−β_r²/(4β²)+β_r/(2rβ))+r²w_r(β_r/(4β)+1/(2r)).
Here β_r=2sβ/r, β_rr=2β(a−s+2s²)/r². These are equivalent exact expressions and independent arithmetic forms for replay, not independent experiments. The local geometric mass m=r(1−w)/2 has derivative R/2, so m_r=4πr²ρ under GR. Pressure anisotropy is not inferred from orbits alone without the field law.

Stress conservation (anisotropic TOV) is p_r,r=−(ρ+p_r)s/r+2(p_t−p_r)/r. Multiplying by 8πr³ yields rP_r−2P=−s(R+P)+2(Q−P), which reduces to rP_r=2wa+(1+2s)b, exactly the derivative of P. This also checks transverse stress without differentiating w twice. Sufficient smoothness for classical conservation is understood; the displayed algebra requires only the listed jets.

## 2. Exact energy gates and boundaries
In the orthonormal diagonal frame, NEC iff R+P,R+Q≥0; WEC adds R≥0; DEC iff R≥|P| and R≥|Q|; SEC iff NEC and R+P+2Q≥0. Expand:
R+P=2sw−b;
R+Q=1+w(s²+a−1)−(1−s)b/2;
R−P=2−2(1+s)w−b;
R−Q=1−w(1+s²+a)−(3+s)b/2;
R+P+2Q=2w(s+s²+a)+sb.
Let n₁=2sw, n₂=2[1+w(s²+a−1)]/(1−s), d₁=2−2(1+s)w, d₂=2[1−w(1+s²+a)]/(3+s), ℓ=−2w(s+s²+a)/s. Then N=min(n₁,n₂), W=min(N,1−w), D=min(N,d₁,d₂). NEC iff b≤N, WEC iff b≤W, DEC iff b≤D, SEC iff ℓ≤b≤N. SEC intersection may be empty. DEC four inequalities already imply R≥0 by addition; no extra condition missing. Denominators positive for 0<s<1. These are local effective stress checks, not an equation of state or sufficient for stability, causality, regular center, or global solution. For s=1/2,w=1/2,a=0: N=1/2,W=1/2,D=min(1/2,1/2,2(1−(1/2)(5/4))/(7/2))=3/14, ℓ=−3/2; b=1/4 gives R=1/4,P=0,Q=5/16. Thus b=1/4 passes NEC,WEC,SEC and fails DEC. This exact example exposes why the tangential stress bound must not be omitted.

## 3. Constant circular speed, constant radial metric and isotropy
For constant s,w, a=b=0: (R,P,Q)=(1−w,(1+2s)w−1,s²w). NEC iff w≤1/(1−s²); WEC iff w≤1; DEC iff w≤1/(1+s) (since 0<s<1 means 1+s>1+s²); SEC equals NEC since net sum 2w(s+s²)>0. Always w>0. Transverse pressure can be nonzero even for a constant observed speed and constant A. At s=1/2,w=1/2, R=1/2,P=0,Q=1/8; all conditions pass but anisotropy remains.
Isotropy P=Q requires b=2{(1+2s−s²−a)w−1}/(1+s). For s constant k=1+2s−s²>0, the first-order ODE is dw/d ln r=2(kw−1)/(1+s); solution w=1/k+C(r/r₀)^[2k/(1+s)]. Merely imposing constant speed and isotropy does not force constant w; the special solution C=0 yields pressure ratio p/ρ=s/(2−s), if s∈(0,1). Derive by substituting w=1/k: R=(2s−s²)/k,P=Q=s²/k. Local positivity w>0 limits the interval, and r⁻² stress can diverge at the center. No global halo or matter model follows.

## 4. Vacuum and point-versus-interval distinction
If R=P=0 identically on a connected interval, w=1/(1+2s), b=1−w. Thus d[r(1−w)]/dr=0, w=1−2M/r. Also s=M/(r−2M) gives ν_r=M/[r(r−2M)] and α²=C_t w. Conservation or direct differentiation gives Q=0. In this circular-speed contract, M>0 and r>3M; normalization C_t depends on clock. In contrast, at only one point R=P=0, a is not forced by those two point equations: changing a by δ changes Q by wδ. Example M=1,r=4,w=1/2,s=1/2,b=1/2; vacuum a=−1, giving Q=0, but a=0 gives Q=1/2 at the point. Both are realizable local smooth metric jets. Do not label the second geometry vacuum just because density and radial pressure vanish at a point.

## 5. Minimal data and gauge
From Run 544, signed coordinate epicycle κ²=N_c/[F²(1−s)u²], N_c=u s_u+2s. Hence for N_c≠0, w=κ²u²/[N_c(1−s)] and κ²/N_c must be positive. At N_c=κ²=0 no inversion; one zero alone incompatible. Even nonmarginal values s,s_u,κ² and F at a point leave b free. At r=u=1, α=1,s=1/2,a=0,w=1/2 choose local w(r)=1/2 or w(r)=1/2+(r−1)/4, both positive nearby. Same s, a, w, F²=8 and κ²=1/4; R,P,Q=(1/2,0,1/8) or (1/4,0,5/16). Holding the complete curves would forbid the derivative difference. A Root containing only local speed and epicycle values cannot return unique stress; it must carry derivatives or adequate functional information and the Einstein-law contract. Full curves provide w_u and s_u where differentiable. A constant common α,r rescaling by C>0 with u,s,F fixed leaves R,P,Q unchanged, but physical ρ,p_r,p_t scale by C⁻²; a calibrated areal radius or lapse anchor is necessary for absolute stress. Neither sign conditions nor normalized stresses identify the source of mass.

## 6. Verification
Exact rational arithmetic via BigInt. Grid includes signed derivatives, exact gate boundaries, isotropic boundary and constant controls; 160 Schwarzschild cases and corresponding point-vacuum counterexamples. Independently compute stress through β derivatives, conservation, inequalities, optical/epicycle point inversion and scale transformation. For equal local observables vary b, and show R and Q change while P stays fixed. All 2,840 local stress rows and 26,275 assertions passed; 175 equal-reading derivative ambiguities, 2,736 nonmarginal inverse tests, 160 Schwarzschild and 160 nonvacuum point counterexamples. 2,041 NEC, 1,759 WEC, 1,200 DEC, 1,680 SEC, 378 isotropy admissions across mixed synthetic fixtures (not population frequencies). Full output 2,840 rows / 804,530 ASCII bytes. Command node replay.js [--full]. No new physical result or observed galaxy fit. Existing standard GR is the comparator, and no performance or novelty claim is made.

## Runnable replay

```js
"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>Math.sign(Number(sub(a,b)[0])),str=a=>a[1]===1n?String(a[0]):a.join("/");
const z=q(0),o=q(1),t=q(2),three=q(3),four=q(4);
const sum=(...a)=>a.reduce(add,z),prod=(...a)=>a.reduce(mul,o),le=(a,b)=>cmp(a,b)<=0,ge=(a,b)=>cmp(a,b)>=0,eq=(a,b)=>cmp(a,b)===0;
let checks=0;function ck(a,label){checks++;if(!a)throw Error(label)}
const min=(...a)=>a.reduce((a,b)=>le(a,b)?a:b);
function stress(s,w,a,b){return [sub(sub(o,w),b),sub(mul(add(o,mul(t,s)),w),o),add(mul(w,add(sq(s),a)),div(mul(add(o,s),b),t))]}
function gates([R,P,Q]){let n=ge(add(R,P),z)&&ge(add(R,Q),z);return [n,n&&ge(R,z),n&&ge(sub(R,P),z)&&ge(sub(R,Q),z),n&&ge(sum(R,P,mul(t,Q)),z)]}
function bounds(s,w,a){const N1=prod(t,s,w),N2=div(mul(t,add(o,mul(w,sub(add(sq(s),a),o)))),sub(o,s)),W=sub(o,w),D1=sub(t,prod(t,add(o,s),w)),D2=div(mul(t,sub(o,mul(w,sum(o,sq(s),a)))),add(three,s)),S=neg(div(prod(t,w,sum(s,sq(s),a)),s));return [min(N1,N2),min(N1,N2,W),min(N1,N2,D1,D2),S]}
let count={jets:0,nec:0,wec:0,dec:0,sec:0,isotropic:0,vacuum:0,constant:0,isotropy_sol:0,ambiguity:0,point_vacuum_false:0,epicycle:0,scale:0};let rows=[];
function test(s,w,a,b,r,B,kind){
 const [R,P,Q]=stress(s,w,a,b),g=gates([R,P,Q]),[N,W,D,S]=bounds(s,w,a);
 ck(g[0]===le(b,N),"NEC");ck(g[1]===le(b,W),"WEC");ck(g[2]===le(b,D),"DEC");ck(g[3]===(le(b,N)&&ge(b,S)),"SEC");
 const B1=div(prod(t,s,B),r),B2=div(prod(t,B,sum(a,neg(s),mul(t,sq(s)))),sq(r)),w1=div(b,r);
 const R2=sub(sub(o,w),mul(r,w1)),P2=sum(w,neg(o),div(prod(r,w,B1),B));
 const Q2=mul(sq(r),sum(prod(w,sum(div(B2,mul(t,B)),neg(div(sq(B1),mul(four,sq(B)))),div(B1,prod(t,r,B)))),prod(w1,sum(div(B1,mul(four,B)),div(o,mul(t,r))))));
 ck(eq(R,R2)&&eq(P,P2)&&eq(Q,Q2),"Einstein components");
 const rPprime=sum(prod(t,a,w),mul(add(o,mul(t,s)),b));
 ck(eq(sub(rPprime,mul(t,P)),sum(neg(mul(add(R,P),s)),mul(t,sub(Q,P)))),"TOV");
 const iso=div(mul(t,sub(mul(w,sub(sum(o,mul(t,s)),add(sq(s),a))),o)),add(o,s));
 ck(eq(P,Q)===eq(b,iso),"isotropy");
 // Independent optical and epicyclic transformation at point: u^2=r^2/B, F^2=1/[w(1-s)^2].
 const u2=div(sq(r),B),F2=div(o,mul(w,sq(sub(o,s)))),Ncirc=add(div(a,sub(o,s)),mul(t,s)),kap=div(Ncirc,prod(F2,sub(o,s),u2));
 if(!eq(Ncirc,z)){ck(eq(w,div(mul(kap,u2),mul(Ncirc,sub(o,s)))),"epicycle inversion");count.epicycle++}else ck(eq(kap,z),"marginal");
 const C=q(3,2),rC=mul(C,r);ck(eq(div(R,sq(rC)),div(div(R,sq(r)),sq(C)))&&eq(div(P,sq(rC)),div(div(P,sq(r)),sq(C)))&&eq(div(Q,sq(rC)),div(div(Q,sq(r)),sq(C))),"scale");count.scale++;
 count.jets++;["nec","wec","dec","sec"].forEach((k,i)=>{if(g[i])count[k]++});if(eq(P,Q))count.isotropic++;
 if(full)rows.push({kind,s:str(s),w:str(w),a:str(a),b:str(b),r:str(r),beta:str(B),stress:[R,P,Q].map(str),components:[R2,P2,Q2].map(str),gates:g,bounds:[N,W,D,S].map(str),isotropy_b:str(iso),u2:str(u2),F2:str(F2),kappa2:str(kap)});
 return [R,P,Q];
}
const ss=[q(1,10),q(1,4),q(1,2),q(3,4),q(9,10)],ww=[q(1,8),q(1,3),q(1,2),q(3,4),q(1),q(5,4),q(2)],aa=[q(-2),q(-1,2),z,q(1,2),q(2)],bb=[q(-3),q(-1),q(-1,4),z,q(1,4),q(1),q(3)];
for(const s of ss)for(const w of ww)for(const a of aa){let [N,W,D,S]=bounds(s,w,a);const iso=div(mul(t,sub(mul(w,sub(sum(o,mul(t,s)),add(sq(s),a))),o)),add(o,s));for(const b of [...bb,N,W,D,S,iso])test(s,w,a,b,q(2),q(3,5),"grid");}
for(const s of ss)for(const w of [...ww,div(o,add(o,s)),div(o,sub(o,sq(s))),div(o,sub(sum(o,mul(t,s)),sq(s)))]){let x=test(s,w,z,z,q(3),q(2),"constant"),g=gates(x);ck(g[0]===le(w,div(o,sub(o,sq(s)))),"constant NEC");ck(g[1]===le(w,o),"constant WEC");ck(g[2]===le(w,div(o,add(o,s))),"constant DEC");ck(g[3]===g[0],"constant SEC");count.constant++}
for(const s of ss){let k=sub(sum(o,mul(t,s)),sq(s)),W=div(o,k),ex=div(mul(t,k),add(o,s));
 for(const c of [q(-1,10),z,q(1,10),q(1,2)]){const w=add(W,c),b=mul(ex,c);if(!ge(w,z)||eq(w,z))continue;let [R,P,Q]=test(s,w,z,b,o,o,"isotropy solution at reference");ck(eq(P,Q),"isotropy ODE");count.isotropy_sol++}
}
for(let M=1;M<=8;M++)for(let r=3*M+1;r<=3*M+20;r++){const rr=q(r),m=q(M),w=sub(o,div(mul(t,m),rr)),s=div(m,sub(rr,mul(t,m))),b=div(mul(t,m),rr),a=neg(div(mul(rr,m),sq(sub(rr,mul(t,m)))));let x=test(s,w,a,b,rr,w,"Schwarzschild");ck(x.every(y=>eq(y,z)),"vacuum");count.vacuum++;
 let bad=test(s,w,add(a,o),b,rr,w,"pointwise vacuum counterexample");ck(eq(bad[0],z)&&eq(bad[1],z)&&!eq(bad[2],z),"pointwise not vacuum");count.point_vacuum_false++;
}
for(const s of ss)for(const w of ww)for(const a of aa){const x=test(s,w,a,z,o,o,"same point optical/circular A"),y=test(s,w,a,q(1,4),o,o,"same point optical/circular B");ck(!eq(x[0],y[0])&&eq(x[1],y[1])&&!eq(x[2],y[2]),"point ambiguity");count.ambiguity++}
console.log(JSON.stringify(full?{schema:"bm-run546-full",counts:count,assertions:checks,rows}:{schema:"bm-run546",counts:count,assertions:checks,full_rows:count.jets}));
```

## Compact result
```json
{"schema":"bm-run546","counts":{"jets":2840,"nec":2041,"wec":1759,"dec":1200,"sec":1680,"isotropic":378,"vacuum":160,"constant":50,"isotropy_sol":20,"ambiguity":175,"point_vacuum_false":160,"epicycle":2736,"scale":2840},"assertions":26275,"full_rows":2840}
```
