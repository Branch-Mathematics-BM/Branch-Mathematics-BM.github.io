# Run 548 — Conditional radial material closure and isotropic isothermal fixed-point receiver
December 28, 2026, 18:30 UTC. Why: distinguish what the GR stress receiver forces from what a separately declared material law adds; determine when constant circular speed actually forces an equilibrium branch and what the word stability means here. Follows Runs 544 and 546. Frozen BM V1 §§2–6,9,22 (canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636) supplies typed receiver and graft contracts; the Einstein equation and equation of state are explicit external models, not consequences of BM. This is standard relativistic fluid mathematics with exact receiver derivations and synthetic controls, no discovery of new gravity, no SHGD validation, no observed source or holdout.

## 1. Declared field and material laws
Geometrized G=c=1, static spherical areal-radius metric ds²=−α(r)²dt_coord²+A(r)²dr²+r²dΩ², α,A>0, r>0. For the local physical speed of an actual circular timelike geodesic s=r α_r/α in (0,1); outside that range we may still evaluate the static equations algebraically but not call it an admitted circular timelike reading. Use t=ln(r/r₀) as radial independent variable (NOT physical time), w=A⁻², a=ds/dt, b=dw/dt. Einstein G=8πT, no separate Λ (or T explicitly total effective). As derived in Run 546, R=8πr²ρ=1−w−b, P=8πr²p_r=(1+2s)w−1, Q=8πr²p_t=w(s²+a)+(1+s)b/2. Spherical conservation becomes dP/dt=−s(R+P)+2Q.
Now declare only a radial linear equation of state p_r=kρ, constant 0<k<1. It does not imply p_t=p_r or dynamic stability. Therefore P=kR, and algebra gives
b=(1+k−(1+2s+k)w)/k,
R=((1+2s)w−1)/k,
Q=A_q w+B_q, A_q=s²+a−(1+s)(1+2s+k)/(2k), B_q=(1+s)(1+k)/(2k).
Given s,a,k and w, these are exact local output equations; upstream s is not forced by them. For w>0 and 0<s<1, density nonnegative iff w≥1/(1+2s). WEC iff this and Q≥−R, since R+P=(1+k)R; DEC iff this and |Q|≤R, since |P|=kR. Thus the DEC admissible w set is intersection of explicit linear inequalities (and positive w), not an assumed physical fit. SEC iff R≥0, R+Q≥0 and (1+k)R+2Q≥0. These local tests are not a sufficient material model, a sound propagation test, or a global solution.

## 2. Exact radial flow and anchor ambiguity
Let λ(t)=(1+2s(t)+k)/k and g=(1+k)/k. Then w′+λw=g is a linear first-order ODE. For continuous s, define I(t)=exp(∫_{t₀}^t λ(v)dv), I(t₀)=1. Exact solution
w(t)=[w(t₀)+g∫_{t₀}^t I(v)dv]/I(t).
For any other origin t₁, use the equivalent ratio I(t)/I(t₁), so the flow composes exactly. Two anchors give difference Δw(t)=Δw(t₀)/I(t), never zero at finite t if originally distinct. If s>0 and k>0 on an outward interval, λ>0, suppressing but not eliminating the difference; this is radial flow, not a dynamical attractor of physical time. Positivity and the circular and matter gates must still be checked on the solution interval. This is an exact scalar Root for a fixed s curve and specified k: one w anchor is sufficient and necessary for unique w unless a further condition fixes it. If optical F is measured, w=1/[F²(1−s)²] and its derivative must pass this ODE; missing w anchor cannot be supplied from speed alone.

For constant s=s₀, λ constant and w(t)=w_*+C exp(−λ(t−t₀)), w_*=(1+k)/(1+2s₀+k). In r variables the deviation is C(r/r₀)^(-λ). Constant particular branch C=0 gives R=2s/(1+2s+k)>0, P=kR, Q/R=s(1+k)/2. Hence all four local energy conditions pass for 0<s,k<1; isotropy is extra, occurring iff s=2k/(1+k). Example s=1/2,k=1/3: w_*=4/7, R=3/7, P=Q=1/7; other nearby w anchors satisfy the same radial equation of state and same entire circular-speed curve but give different w and generally anisotropic stress. Choosing w(r₀)=3/5 instead yields R=3/5, P=1/5, b=−1/5, Q=0. (Check: b=[4/3−(7/3)(3/5)]/(1/3)=−1/5; Q=(3/5)(1/4)+(3/2)(−1/5)/2=0.) Both pass local DEC; neither is a global source claim. The constant speed also implies α∝r^s and can be independently calibrated, but α does not settle w.

Exact verification for variable s: x=r/r₀, k=1/n, s(x)=j/(2n)+m x/[2n(1+x)] with positive integers n,j,m and j+m<2n. Let A=1+n+j; I=x^A(1+x)^m/2^m, H=(1/2^m)Σ_{ℓ=0}^m binom(m,ℓ)x^(A+ℓ)/(A+ℓ). Then dH/dt=I, d ln I/dt=λ, so w(x)=[I(x₀)w₀+(n+1)(H(x)−H(x₀))]/I(x). Replay tests this exact family with rational x, compares stress with radial EOS and conservation, composes flows, and checks positive-anchor distinctness. General integral identity proven independently, no numerical fit.

## 3. The singular k=0 boundary
Cannot divide by k at zero. If P≡0, w=1/(1+2s), b=−2a w²; conservation of identically zero radial pressure gives Q=sR/2. This does NOT imply dust, since transverse pressure may be nonzero. In the circular range s>0, demanding isotropy as well gives Q=0⇒R=0, hence vacuum on a connected interval under Run 546 (Schwarzschild), not a nonvacuum static circular pressureless fluid. Example s=1/2,a=0: w=1/2,b=0,R=1/2,P=0,Q=1/8. It satisfies positive transverse pressure and zero radial pressure, not isotropic dust. At a single point P=0 its derivative need not vanish; this conclusion is an interval law.

## 4. Isotropic closure and autonomous phase equations
Now additionally require P=Q=kR throughout the interval. Write y=1−w=2m(r)/r, Z=R=8πr²ρ. Then y′=−b=Z−y from the density equation, and s=(y+kZ)/(2(1−y)) from the radial Einstein component. Standard TOV d p_r/dr=−(ρ+p_r)s/r gives k(Z′−2Z)=−(1+k)Zs, hence
y′=Z−y, Z′=Z[2−(1+k)s/k], s=(y+kZ)/[2(1−y)].
For k>0,w>0,Z>0 the vector field is smooth. Conversely a smooth solution of these two ODEs plus α′/α=s (derivative in t) returns the isotropic Einstein solution: R=Z, P=kZ, and using conservation determines Q=P (equivalently insert a=ds/dt,b=−y′ into Einstein Q). Thus this is an exact alternative receiver, not an independently measured field law. Positive Z and 0<k<1 give all four stress conditions for isotropic matter; actual circular timelike availability requires 0<y+kZ<2(1−y), i.e. y+kZ>0 and 3y+kZ<2. Positive mass y≥0 is an optional stronger condition, not assumed merely from local density. y<1 denotes positive w. z=0 invariant in the smooth domain, and at y=0,Z>0 the vector field points to positive y. The circular admissibility domain need not be invariant: at boundary h=3y+kZ=2, s=1, h′=(2+k)Z−3y. At y=0,Z=2/k, h′>0; at y sufficiently close to 2/3 from below, Z=(2−3y)/k is positive and h′<0. Hence crossing in either direction at the timelike endpoint is possible. These are static-ODE boundaries, not physical orbit predictions beyond s=1.

## 5. Forced nonzero fixed point, ordinary singular isothermal solution
For nonzero Z at a fixed point y′=Z′=0: y=Z and s=2k/(1+k), therefore y=Z=4k/(1+6k+k²), w=(1+k)²/(1+6k+k²). Unique nonzero-density fixed point for that law and positive w. It sits inside the circular domain for 0<k<1; k=1 would give s=1 and no timelike circular branch there. m(r)=yr/2, ρ=Z/(8πr²), p=kρ, α∝r^(2k/(1+k)). The density diverges as r→0 and total mass grows linearly if extended indefinitely; it is not a globally regular finite star and needs additional boundary conditions to model a finite object.

Why does constant speed plus isotropy plus a fixed k force this? Under constant s, a=0. Run 546 isotropy requires b=2[(1+2s−s²)w−1]/(1+s), an affine increasing function of w, since 1+2s−s²>0. Radial EOS gives b as an affine decreasing function of w. Equating the two fixes one unique w for fixed s,k; any connected interval satisfying both therefore has constant w, b=0. Equal constant particular branches imply s=2k/(1+k) and the above nonzero fixed point. Merely constant s plus radial EOS admits other w; merely isotropy plus constant s also admits other w (Run 546). This implication is not invertible without assumptions.

## 6. Linearized outward radial flow and meaning of stability
At positive fixed point put D=1+6k+k². Let F(y,Z)=Z−y and G(y,Z)=Z[2−(1+k)s/k]. Partial derivatives s_y=(1+kZ)/[2(1−y)²], s_Z=k/[2(1−y)]. At equilibrium square Jacobian
J=[[-1,1],[-Z(1+k)s_y/k, -Z(1+k)s_Z/k]].
Substitution gives J_21=−2(1+5k)/(1+k)² and J_22=−2k/(1+k).
Trace=−(1+3k)/(1+k), determinant=2D/(1+k)², discriminant=trace²−4det=(k²−42k−7)/(1+k)².
For 0<k<1, trace<0, det>0, discriminant<0. Thus eigenvalues form a complex conjugate pair with negative real part. Smooth autonomous system has a hyperbolic locally asymptotically stable focus for increasing t=ln r; this is a local statement about static profile perturbations in outward radial integration, NOT temporal stellar stability or stability of an actual circular orbit. At k=1/3, trace=−3/2, det=7/2, disc=−47/4; eigenvalues (−3±i√47)/4. This is ordinary relativistic isothermal analysis; physical dynamical instability is a distinct problem. Source comparators: P. H. Chavanis, *Relativistic stars with a linear equation of state: analogy with classical isothermal spheres and black holes*, arXiv:0707.2292 (https://arxiv.org/abs/0707.2292), and U. S. Nilsson, C. Uggla, *General Relativistic Stars: Linear Equations of State*, arXiv:gr-qc/0002021 (https://arxiv.org/abs/gr-qc/0002021), DOI 10.1006/aphy.2000.6089. Standard stress equations source Run 546, DOI 10.1140/epjc/s10052-018-5526-5. No claim this fixed point or spiral is novel.

## 7. Verification
Exact rational BigInt replay (no floating point fitting). 2,230 radial jets (1,270 DEC,1,409 WEC), including 54 constant particular controls (10 isotropic),407 constant-flow anchor controls,419 variable integrating-factor controls and exact restart composition,228 distinct anchor differences (194 with both w positive at the tested point),25 zero-radial non-dust controls. 928 isotropic phase jets including 496 rational fixed-point and Jacobian controls,693 pointwise circular admissions and235 outside circular range. Compute a and b from autonomous system then independently compare original Einstein R,P,Q, dual-number exact Jacobian, derivatives of geometric s, analytic trace/det/discriminant. 54 s=1 boundary fixtures (31 outward across the domain,23 inward). 19,309 assertions. Full 3,733 rows / 732,065 ASCII bytes. These are synthetic deterministic counts, not observations or empirical rates. Positive anchor at a point does not guarantee positivity throughout an entire integration interval. No time evolution, physical observation, global equation of state verification, optimized performance claim, new gravity or SHGD validation.

## Runnable replay

```js
"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>a[1]===1n?String(a[0]):a.join("/");
const z=q(0),o=q(1),t=q(2),three=q(3),four=q(4);
const sum=(...a)=>a.reduce(add,z),prod=(...a)=>a.reduce(mul,o),cmp=(a,b)=>{let d=sub(a,b)[0];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,le=(a,b)=>cmp(a,b)<=0,ge=(a,b)=>cmp(a,b)>=0,gt=(a,b)=>cmp(a,b)>0,abs=a=>ge(a,z)?a:neg(a);
function pow(x,n){if(n<0)return div(o,pow(x,-n));let v=o;while(n){if(n%2)v=mul(v,x);x=sq(x);n=Math.floor(n/2)}return v}
function binom(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
let checks=0;function ck(x,l){checks++;if(!x)throw Error(l)}
const C={radialJets:0,radialDEC:0,radialWEC:0,constantControls:0,constantIso:0,constantAnchors:0,variableControls:0,variableComposition:0,variableAmbiguity:0,variablePositiveAmbiguity:0,zeroRadial:0,zeroRadialNonDust:0,isotropicJets:0,isotropicAdmitted:0,isotropicOutside:0,fixed:0,jacobian:0,domainBoundaryOut:0,domainBoundaryIn:0};
let rows=[];
function stress(s,w,a,b){return [sub(sub(o,w),b),sub(mul(add(o,mul(t,s)),w),o),add(mul(w,add(sq(s),a)),div(mul(add(o,s),b),t))]}
function gates([R,P,Q]){const N=ge(add(R,P),z)&&ge(add(R,Q),z);return [N,N&&ge(R,z),ge(R,abs(P))&&ge(R,abs(Q)),N&&ge(sum(R,P,mul(t,Q)),z)]}
function radial(k,s,w,a,b,kind,extra={}){let v=stress(s,w,a,b),[R,P,Q]=v,g=gates(v);
 ck(eq(P,mul(k,R)),"radial EOS");ck(eq(R,div(sub(mul(add(o,mul(t,s)),w),o),k)),"density formula");
 // Compute independent tangential stress from conservation and derivative of P.
 let Pt=sum(prod(t,a,w),mul(add(o,mul(t,s)),b)),qT=div(add(Pt,mul(s,add(R,P))),t);ck(eq(Q,qT),"TOV radial");
 const coeff=sub(add(sq(s),a),div(prod(add(o,s),sum(o,mul(t,s),k)),mul(t,k))),offset=div(prod(add(o,s),add(o,k)),mul(t,k)),Q2=add(mul(coeff,w),offset);
 ck(eq(Q,Q2),"affine transverse stress");
 const R2=div(sub(mul(add(o,mul(t,s)),w),o),k);
 ck(g[2]===(ge(w,div(o,add(o,mul(t,s))))&&le(abs(Q2),R2)),"DEC reduced");C.radialJets++;if(g[2])C.radialDEC++;if(g[1])C.radialWEC++;
 if(full)rows.push({kind,k:str(k),s:str(s),w:str(w),a:str(a),b:str(b),R_P_Q:v.map(str),gates:g,Q_affine:[coeff,offset].map(str),...extra});
 return v;
}
const ks=[q(1,20),q(1,10),q(1,5),q(1,3),q(1,2),q(2,3),q(3,4),q(9,10),q(19,20)],ss=[q(1,20),q(1,4),q(1,2),q(3,4),q(19,20)],ww=[q(1,8),q(1,3),q(1,2),q(3,4),o,q(5,4)];
for(const k of ks)for(const s of ss)for(const w of ww)for(const a of [q(-2),q(-1,2),z,q(1,2),q(2)]){let b=div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k);radial(k,s,w,a,b,"radial-grid")}
for(const k of ks)for(const s of [...ss,div(mul(t,k),add(o,k))]){let w=div(add(o,k),sum(o,mul(t,s),k)),v=radial(k,s,w,z,z,"constant particular");ck(gt(v[0],z)&&gates(v).every(Boolean),"constant conditions");ck(eq(div(v[2],v[0]),div(mul(s,add(o,k)),t)),"pressure ratio");ck(eq(v[1],v[2])===eq(s,div(mul(t,k),add(o,k))),"constant isotropy");C.constantControls++;if(eq(v[1],v[2]))C.constantIso++}
for(let n=2;n<=8;n++)for(let j=1;j<2*n;j+=2){let k=q(1,n),s=q(j,2*n),A=1+n+j,ws=div(add(o,k),sum(o,mul(t,s),k));
 for(const x of [q(3,4),o,q(5,4),q(3,2)])for(const c of [q(-1,100),z,q(1,10)]){let w=add(ws,mul(c,pow(x,-A)));if(!gt(w,z))continue;let b=neg(prod(q(A),c,pow(x,-A)));ck(eq(b,div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k)),"constant solution");radial(k,s,w,z,b,"constant family",{x:str(x),anchorC:str(c),exponent:-A});C.constantAnchors++}
}
// Variable speed integrating-factor family: s=j/(2n)+m x/[2n(1+x)], x=r/r0.
for(let n=2;n<=7;n++)for(let j=1;j<2*n-1;j+=2)for(let m=1;m<=Math.min(3,2*n-j-1);m++){
 const k=q(1,n),A=1+n+j,lambda=x=>add(q(A),div(mul(q(m),x),add(o,x)));
 const I=x=>prod(pow(x,A),pow(add(o,x),m),q(1,2**m));
 const H=x=>mul(q(1,2**m),sum(...Array.from({length:m+1},(_,l)=>prod(q(binom(m,l),A+l),pow(x,A+l)))));
 const Hdot=x=>mul(q(1,2**m),sum(...Array.from({length:m+1},(_,l)=>prod(q(binom(m,l)),pow(x,A+l)))));
 const flow=(x0,w0,x)=>div(add(mul(I(x0),w0),mul(q(n+1),sub(H(x),H(x0)))),I(x));
 for(const x of [q(3,4),o,q(5,4),q(2)]){let s=add(q(j,2*n),prod(q(m,2*n),div(x,add(o,x)))),a=div(prod(q(m,2*n),x),sq(add(o,x)));ck(eq(Hdot(x),I(x)),"integral derivative");
 let ww0=flow(o,q(1,2),x),ww1=flow(o,q(3,4),x);ck(eq(sub(ww1,ww0),div(q(1,4),I(x))),"anchor fibre");C.variableAmbiguity++;if(gt(ww0,z)&&gt(ww1,z))C.variablePositiveAmbiguity++;
 for(const w0 of [q(1,2),q(3,4)]){let w=flow(o,w0,x);if(!gt(w,z))continue;
 let b=sub(div(prod(q(n+1),Hdot(x)),I(x)),mul(lambda(x),w)),actual=div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k);
 ck(eq(b,actual),"variable derivative");let mid=q(5,4);ck(eq(flow(mid,flow(o,w0,mid),x),w),"flow composition");C.variableComposition++;
 radial(k,s,w,a,b,"variable integrator",{n,j,m,x:str(x),w0:str(w0),I:str(I(x))});C.variableControls++}
 }
}
for(const s of ss)for(const a of [q(-2),q(-1,2),z,q(1,2),q(2)]){let w=div(o,add(o,mul(t,s))),b=neg(prod(t,a,sq(w))),v=stress(s,w,a,b);ck(eq(v[1],z)&&eq(v[2],div(mul(s,v[0]),t)),"zero radial pressure");ck(eq(v[2],z)===eq(v[0],z),"isotropic zero radial");C.zeroRadial++;if(!eq(v[2],z))C.zeroRadialNonDust++;if(full)rows.push({kind:"zero radial",s:str(s),a:str(a),w:str(w),b:str(b),R_P_Q:v.map(str)})}
// Dual numbers in two independent directions for exact Jacobian.
const D=(v,dy=z,dz=z)=>[v,dy,dz],da=(u,v)=>[add(u[0],v[0]),add(u[1],v[1]),add(u[2],v[2])],dn=u=>u.map(neg),ds=(u,v)=>da(u,dn(v)),dm=(u,v)=>[mul(u[0],v[0]),add(mul(u[0],v[1]),mul(u[1],v[0])),add(mul(u[0],v[2]),mul(u[2],v[0]))],dd=(u,v)=>[div(u[0],v[0]),div(sub(mul(u[1],v[0]),mul(u[0],v[1])),sq(v[0])),div(sub(mul(u[2],v[0]),mul(u[0],v[2])),sq(v[0]))];
function iso(k,y,Z,kind){let w=sub(o,y),s=div(add(y,mul(k,Z)),mul(t,w)),Y=sub(Z,y),Z1=mul(Z,sub(t,div(mul(add(o,k),s),k)));
 let yd=D(y,o,z),zd=D(Z,z,o),kd=D(k),sd=dd(da(yd,dm(kd,zd)),dm(D(t),ds(D(o),yd))),Fd=ds(zd,yd),Gd=dm(zd,ds(D(t),dd(dm(D(add(o,k)),sd),kd)));
 ck(eq(s,sd[0])&&eq(Y,Fd[0])&&eq(Z1,Gd[0]),"dual");
 let sy=div(add(o,mul(k,Z)),mul(t,sq(w))),sz=div(k,mul(t,w)),a=sum(mul(sy,Y),mul(sz,Z1)),b=neg(Y);ck(eq(sy,sd[1])&&eq(sz,sd[2]),"dual slope");let v=stress(s,w,a,b);ck(eq(v[0],Z)&&eq(v[1],mul(k,Z))&&eq(v[2],v[1]),"isotropic field components");
 let g=gates(v);ck(g.every(Boolean),"positive isotropic energy conditions");C.isotropicJets++;
 const allowed=gt(s,z)&&lt(s,o);if(allowed)C.isotropicAdmitted++;else C.isotropicOutside++;
 function lt(a,b){return cmp(a,b)<0}
 if(full)rows.push({kind,k:str(k),y:str(y),z:str(Z),s:str(s),dy:str(Y),dz:str(Z1),a:str(a),b:str(b),R_P_Q:v.map(str),circular_admitted:allowed,J:[Fd.slice(1),Gd.slice(1)].map(r=>r.map(str))});
 return {s,Y,Z1,J:[Fd.slice(1),Gd.slice(1)],v};
}
for(const k of ks)for(const y of [q(-1,4),z,q(1,10),q(1,3),q(1,2),q(2,3),q(9,10)])for(const Z of [q(1,10),q(1,4),q(1,2),o,q(2),q(4)])iso(k,y,Z,"phase grid");
for(let n=2;n<=32;n++)for(let j=1;j<n;j++){let k=q(j,n),D0=sum(o,mul(q(6),k),sq(k)),y=div(mul(four,k),D0),w=sub(o,y),v=iso(k,y,y,"fixed point"),J=v.J;
 ck(eq(v.Y,z)&&eq(v.Z1,z)&&eq(v.s,div(mul(t,k),add(o,k)))&&eq(w,div(sq(add(o,k)),D0)),"fixed");
 let tr=add(J[0][0],J[1][1]),det=sub(mul(J[0][0],J[1][1]),mul(J[0][1],J[1][0])),disc=sub(sq(tr),mul(four,det));
 ck(eq(tr,neg(div(add(o,mul(three,k)),add(o,k)))),"trace");ck(eq(det,div(mul(t,D0),sq(add(o,k)))),"det");ck(eq(disc,div(sum(sq(k),neg(mul(q(42),k)),q(-7)),sq(add(o,k)))),"disc");
 ck(cmp(tr,z)<0&&gt(det,z)&&cmp(disc,z)<0,"outward focus");C.fixed++;C.jacobian++;
 if(full)rows.push({kind:"fixed Jacobian",k:str(k),y:str(y),w:str(w),s:str(v.s),trace:str(tr),det:str(det),discriminant:str(disc)});
}
for(const k of ks)for(const y of [z,q(1,5),q(1,2),q(3,5),q(13,20),q(199,300)]){let Z=div(sub(t,mul(three,y)),k),v=iso(k,y,Z,"s=1 boundary"),h1=sum(mul(three,v.Y),mul(k,v.Z1));
 ck(eq(v.s,o)&&eq(h1,sub(mul(add(t,k),Z),mul(three,y))),"speed boundary");if(gt(h1,z))C.domainBoundaryOut++;if(cmp(h1,z)<0)C.domainBoundaryIn++;if(full)rows.push({kind:"speed-boundary sign",k:str(k),y:str(y),z:str(Z),hprime:str(h1)});
}
console.log(JSON.stringify(full?{schema:"bm-run548-full",counts:C,assertions:checks,rows}:{schema:"bm-run548",counts:C,assertions:checks,full_rows:C.radialJets+C.zeroRadial+C.isotropicJets+C.fixed+C.domainBoundaryOut+C.domainBoundaryIn}));
```

## Compact result
```json
{"schema":"bm-run548","counts":{"radialJets":2230,"radialDEC":1270,"radialWEC":1409,"constantControls":54,"constantIso":10,"constantAnchors":407,"variableControls":419,"variableComposition":419,"variableAmbiguity":228,"variablePositiveAmbiguity":194,"zeroRadial":25,"zeroRadialNonDust":25,"isotropicJets":928,"isotropicAdmitted":693,"isotropicOutside":235,"fixed":496,"jacobian":496,"domainBoundaryOut":31,"domainBoundaryIn":23},"assertions":19309,"full_rows":3733}
```
