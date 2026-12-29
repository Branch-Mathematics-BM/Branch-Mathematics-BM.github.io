# Run 554 — Anisotropic static radial phase classification and exact Lyapunov receiver
Dec 28, 2026, 21:30 UTC. Conditional standard Einstein gravity. Mathematics only, not a material stability or observational claim.

## Motivation and domain
Run 552 derived that for fixed independent radial/tangential stress coefficients, the same circular-speed curve can conceal distinct metrics and pressures. Determine what the declared static radial equations themselves force: local classification, global log-radius continuation, and whether circular admission persists. Use dimensionless t=ln(r/r0) (NOT coordinate or proper time), y=1−w=2m/r, Z=8πr²ρ, k=p_r/ρ, l=p_t/ρ constants in (0,1). Work in open phase domain D={y<1,Z>0}; this implies w>0 and local positive material density. Negative mass y<0 is included only for mathematical flow, not necessary physically; y≥0 is forward invariant. Timelike circular speed requires separately 0<s<1. Source conventional anisotropic TOV: Bowers–Liang DOI 10.1086/152760, Kim–Lee arXiv:1905.10050 for constant pressure ratios and Einstein conservation (no wormhole inference). Use ordinary Lyapunov and Dulac criterion; MIT author lecture https://math.mit.edu/classes/18.353J/Lectures/Matt_s_Notes/Limit_cycle_theorems.pdf. Frozen BM V1 §§2–6,9,22 unchanged. BM role is explicit response/continuation admission and limitations, not authorship of gravity/dynamical-systems laws.

## Phase and fixed point
Run 552:
y'=Z−y, Z'=Z[2l−(1+k)s]/k, s=(y+kZ)/(2(1−y)).
Nonvacuum fixed point must have y=Z and s=S=2l/(1+k). Hence T=y*=Z*=2S/(1+2S+k), w*=1−T=(1+k)/(1+2S+k). Unique interior equilibrium, 0<T<1, and timelike circular iff S<1. Full static scale-free density ρ=T/(8πr²), lapse proportional to r^S, not a regular center or finite total mass claim. In the original circular variables s and actual circular local speed, the validity s<1 must be kept separate from phase evolution.

Partial derivatives s_y=(1+kZ)/(2w²)=(1+2s)/(2w), s_Z=k/(2w). At equilibrium Jacobian
J=[[-1,1],[-T(1+k)s_y/k,−T(1+k)s_Z/k]].
Using T/w*=2S/(1+k), obtain trace=−1−S, det=S(1+2S+k)/k, discriminant Δ=(1−S)²−4S(1+2S)/k. Negative trace and positive determinant always; thus an outward radial local sink (time stability not implied). Within 0<S<1, Δ>0 distinct real negative eigenvalues (node), Δ<0 complex pair with negative real part (focus), Δ=0 repeated negative eigenvalue with defective matrix because J12=1 (improper node of linearization). Nonlinear local convergence follows below. In timelike interval, Δ sign switches exactly once because k(1−S)² strictly decreasing and 4S(1+2S) strictly increasing. Exact repeated example S=1/10,k=16/27,l=43/540; with same k and half l, Δ=17/32; double l, Δ=−5/4. l=k yields Run 548 isotropic trace −(1+3k)/(1+k), det 2(1+6k+k²)/(1+k)² and focus where allowed.

## Stronger derived global radial convergence
A negative linearized trace does not alone prove global convergence; here one can derive an exact coercive Lyapunov function on D. Center x=y−T,z=Z−T and define A=(1+k)(1+2S)/(2k)>0. Directly,
s−S=[(1+2S)x+kz]/[2(1−y)].
Thus x'=z−x and Z'=−(1+k)Z[(1+2S)x+kz]/[2k(1−y)].
Let φ(v)=v−1−ln v on v>0. It is nonnegative (convex minimum at 1), and diverges as v→0 or v→∞. Choose
V(y,Z)=A(1−T)φ((1−y)/(1−T))+Tφ(Z/T).
Equivalent first term is A∫_T^y (ξ−T)/(1−ξ)dξ. Gradients V_y=A x/(1−y), V_Z=z/Z. Hence exact cancellation of cross terms:
V' = [A x(z−x)−(1+k)/(2k) z((1+2S)x+kz)]/(1−y)
= −[A x²+(1+k)z²/2]/(1−y).
Strictly negative unless y=Z=T. Sublevels of V are compact in D because each φ positive and coercive in its positive argument: y stays bounded below and away from 1; Z stays bounded above and away from 0. The autonomous vector field is smooth on D. Consequently any initial point in D has a solution for all increasing t, trapped in its compact sublevel. For any such compact, V'≤−C(x²+z²) for some C>0. Integrating shows ∫(x²+z²)dt finite; bounded vector field and state make squared distance uniformly continuous. If distance did not approach zero, infinitely many disjoint intervals with uniformly positive distance would contradict integrability. Therefore y,Z→T as t→∞. This is a rigorous global outward log-radius convergence theorem for exactly this declared static model, not a claim of perturbation stability in physical time, actual halo formation, finite radius support, regular center, or validation of the material law. Since nonzero T gives mass ∼Tr/2 and density ∼T/(8πr²), this branch has unbounded mass if continued to infinite r under unchanged coefficients; cannot treat it as isolated finite-mass asymptotically flat object. If S<1, eventually circular admission holds, but not necessarily along the entire radial interval. Positive y is preserved: y'=Z−y ⇒ y(t)=e^{−(t−t₀)}y(t₀)+∫e^{−(t−ξ)}Z(ξ)dξ≥0.

## Dulac and circular-boundary crossing
Independently multiply vector field F by 1/Z. Divergence is −1/Z−(1+k)/(2(1−y))<0, no closed orbit in simply connected D by Green's theorem (normal flux of F around its own closed orbit vanishes; integral of strictly negative divergence cannot). This also follows from strict V but illustrates a standard independent method.
Circular admission not invariant. At s=1, Z=(2−3y)/k>0 (y<2/3). Let H=2+2l. Chain rule yields s'=[2(H−k)−3Hy]/[2k(1−y)]. Threshold y_b=2(H−k)/(3H) lies strictly between 0 and 2/3. For y<y_b boundary flow crosses toward s>1; y>y_b toward s<1. At equality first derivative vanishes, not enough to infer crossing. Both directions occur even with positive density, enclosed mass and fixed coefficients. Hence global phase convergence is NOT global circular-branch validity. No time-domain interpretation.

## Replay
Exact rational phase and partial derivatives; independently form J, compare trace/det/discriminant, exact repeated thresholds with both sides. Check centered speed identity, chain-rule Lyapunov derivative using native vector field versus squared formula, Dulac derivative, y=0 positive derivative, s=1 boundary signs. 144 fixed-point evaluations including 24 threshold/side calculations: 116 circular,38 node,70 focus,8 repeated,28 outside;10 isotropic. 6,600 phase jets incl 2,160 negative y (mathematical only), 6,480 strictly negative Lyapunov derivative,120 equilibrium;720 mass boundary;120 outward,120 inward,120 tangent speed-boundary states. 28,458 exact assertions. Full 7,088 rows / 1,662,742 ASCII bytes. Replay finite checks don't replace coercivity and convergence proof. No observed gravity data.

## Reproduction
Save as replay.js; node replay.js or node replay.js --full. Rationals encoded as strings; all fixtures generated, no external input.

```js
"use strict";
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero div");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(x){x=q(x);return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){x=q(x);return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){x=q(x);return new Q(this.n*x.n,this.d*x.d)}div(x){x=q(x);return new Q(this.n*x.d,this.d*x.n)}sgn(){return this.n<0n?-1:this.n>0n?1:0}eq(x){return !this.sub(x).sgn()}gt(x){return this.sub(x).sgn()>0}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x),f=(n,d)=>new Q(n,d),sq=x=>x.mul(x),one=q(1);
const stats={assertions:0,fixed:0,circular:0,outsideCircular:0,node:0,focus:0,repeated:0,isotropic:0,phase:0,negativeY:0,lyapunovStrict:0,fixedDerivative:0,positiveYBoundary:0,speedCrossOut:0,speedCrossIn:0,speedTangent:0},rows=[];
function ck(b,m){stats.assertions++;if(!b)throw Error(m)}
function phase(y,Z,k,l){let w=one.sub(y),s=y.add(k.mul(Z)).div(w.mul(2)),F=Z.sub(y),G=Z.mul(l.mul(2).sub(k.add(1).mul(s))).div(k),sy=one.add(k.mul(Z)).div(w.mul(w).mul(2)),sz=k.div(w.mul(2)),G_y=Z.mul(k.add(1)).mul(sy).div(k).mul(-1),G_Z=l.mul(2).sub(k.add(1).mul(s)).div(k).sub(Z.mul(k.add(1)).mul(sz).div(k));return {w,s,F,G,sy,sz,G_y,G_Z}}
function fixed(k,l){let S=l.mul(2).div(k.add(1)),T=S.mul(2).div(S.mul(2).add(k).add(1)),w=one.sub(T),p=phase(T,T,k,l),tr=p.G_Z.sub(1),det=p.G_Z.add(p.G_y).mul(-1),delta=sq(tr).sub(det.mul(4));
ck(p.F.eq(0)&&p.G.eq(0)&&p.s.eq(S)&&T.gt(0)&&w.gt(0),"fixed");ck(tr.eq(S.add(1).mul(-1))&&det.eq(S.mul(S.mul(2).add(k).add(1)).div(k))&&delta.eq(sq(one.sub(S)).sub(S.mul(S.mul(2).add(1)).mul(4).div(k))),"trace determinant discriminant");
ck(tr.sgn()<0&&det.gt(0),"sink");ck(p.sy.eq(S.mul(2).add(1).div(w.mul(2))),"s derivative");stats.fixed++;
let circ=one.gt(S);if(circ){stats.circular++;let label=delta.sgn()>0?"node":delta.sgn()<0?"focus":"repeated";stats[label]++;if(delta.eq(0)){let lam=tr.div(2),a=q(-1).sub(lam),d=p.G_Z.sub(lam);ck(a.mul(d).sub(p.G_y).eq(0),"Jordan det");ck(!one.eq(0),"offdiagonal nonzero")}}
else stats.outsideCircular++;
if(k.eq(l)){ck(tr.eq(k.mul(3).add(1).mul(-1).div(k.add(1)))&&det.eq(sq(k).add(k.mul(6)).add(1).mul(2).div(sq(k.add(1)))),"isotropic");stats.isotropic++}
return {S,T,w,p,tr,det,delta,circ}}
function test(y,Z,k,l){let p=phase(y,Z,k,l),S=l.mul(2).div(k.add(1)),T=S.mul(2).div(S.mul(2).add(k).add(1)),x=y.sub(T),z=Z.sub(T),A=k.add(1).mul(S.mul(2).add(1)).div(k.mul(2));
let dV=A.mul(x).div(p.w).mul(p.F).add(z.div(Z).mul(p.G)),expected=A.mul(sq(x)).add(k.add(1).mul(sq(z)).div(2)).mul(-1).div(p.w);
ck(dV.eq(expected)&&dV.sgn()<=0,"Lyapunov derivative");ck(dV.eq(0)===(x.eq(0)&&z.eq(0)),"strict");
let divideDivergence=q(-1).div(Z).add(k.add(1).mul(p.sz).div(k).mul(-1)),formula=q(-1).div(Z).sub(k.add(1).div(p.w.mul(2)));ck(divideDivergence.eq(formula)&&formula.sgn()<0,"Dulac");
let speedDiff=p.s.sub(S),linear=S.mul(2).add(1).mul(x).add(k.mul(z)).div(p.w.mul(2));ck(speedDiff.eq(linear),"centred speed");
stats.phase++;if(y.sgn()<0)stats.negativeY++;if(dV.sgn()<0)stats.lyapunovStrict++;else stats.fixedDerivative++;
if(y.eq(0)){ck(p.F.gt(0),"mass boundary");stats.positiveYBoundary++}return {y,Z,k,l,S,T,A,p,dV,divergence:formula}}
let K=[f(1,32),f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8),f(15,16)],L=[f(1,128),f(1,64),f(1,32),f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8),f(15,16)];
for(let k of K)for(let l of L){let a=fixed(k,l);rows.push({type:"fixed",k,l,...a});rows.push({type:"equilibrium",...test(a.T,a.T,k,l)})}
// Construct the exact repeated threshold and both sides without floating roots.
let thresholds=[];
for(let S of [f(1,100),f(1,50),f(1,32),f(1,20),f(1,16),f(1,12),f(1,10),f(1,8)]){let k=S.mul(S.mul(2).add(1)).mul(4).div(sq(one.sub(S)));if(!one.gt(k))continue;
let l=S.mul(k.add(1)).div(2),a=fixed(k,l);ck(a.delta.eq(0),"threshold");let lo=fixed(k,l.div(2)),hi=fixed(k,l.mul(2));ck(lo.delta.gt(0)&&hi.delta.sgn()<0,"both sides");thresholds.push({S,k,l,lo:lo.delta,at:a.delta,hi:hi.delta});rows.push({type:"threshold",k,l,...a})}
for(let k of K)for(let l of L){for(let y of [q(-2),q(-1),f(-1,2),q(0),f(1,16),f(1,4),f(1,2),f(3,4),f(15,16)])for(let Z of [f(1,32),f(1,8),f(1,3),f(1,2),q(1),q(2)])rows.push({type:"phase",...test(y,Z,k,l)});
let H=l.mul(2).add(2),yt=H.sub(k).mul(2).div(H.mul(3));for(let y of [yt.div(2),yt,yt.add(f(2,3)).div(2)]){let Z=q(2).sub(y.mul(3)).div(k),p=phase(y,Z,k,l),a=p.sy.mul(p.F).add(p.sz.mul(p.G)),expected=H.sub(k).mul(2).sub(H.mul(y).mul(3)).div(k.mul(p.w).mul(2));ck(p.s.eq(1)&&a.eq(expected),"circular boundary");let sign=a.sgn();ck(sign===yt.sub(y).sgn(),"boundary sign");stats[sign>0?"speedCrossOut":sign<0?"speedCrossIn":"speedTangent"]++;rows.push({type:"speedBoundary",k,l,y,Z,yt,a})}}
let result={run:554,scope:"Static spherical Einstein gravity with constant radial and tangential coefficients 0<k,l<1; outward log-radius flow, not time stability",stats,thresholds,example:f(1,10).toJSON()};
if(process.argv.includes("--full"))result.rows=rows;
console.log(JSON.stringify(result));
```

## Compact result
```json
{"run":554,"scope":"Static spherical Einstein gravity with constant radial and tangential coefficients 0<k,l<1; outward log-radius flow, not time stability","stats":{"assertions":28458,"fixed":144,"circular":116,"outsideCircular":28,"node":38,"focus":70,"repeated":8,"isotropic":10,"phase":6600,"negativeY":2160,"lyapunovStrict":6480,"fixedDerivative":120,"positiveYBoundary":720,"speedCrossOut":120,"speedCrossIn":120,"speedTangent":120},"thresholds":[{"S":"1/100","k":"136/3267","l":"3403/653400","lo":"1373/2720","at":"0","hi":"-353/340"},{"S":"1/50","k":"208/2401","l":"2609/240100","lo":"1059/2080","at":"0","hi":"-279/260"},{"S":"1/32","k":"136/961","l":"1097/61504","lo":"2235/4352","at":"0","hi":"-603/544"},{"S":"1/20","k":"88/361","l":"449/14440","lo":"183/352","at":"0","hi":"-51/44"},{"S":"1/16","k":"8/25","l":"33/800","lo":"67/128","at":"0","hi":"-19/16"},{"S":"1/12","k":"56/121","l":"59/968","lo":"355/672","at":"0","hi":"-103/84"},{"S":"1/10","k":"16/27","l":"43/540","lo":"17/32","at":"0","hi":"-5/4"},{"S":"1/8","k":"40/49","l":"89/784","lo":"171/320","at":"0","hi":"-51/40"}],"example":"1/10"}
```
