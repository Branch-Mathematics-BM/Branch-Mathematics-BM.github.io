# Run 544 | Optical and timelike circular response bridge
Date: 2026-12-28, 16:30 UTC. Prior runs 542 (optical curve inversion), 534 (stationary axisymmetric orbit/clock) and 543 (finite derivative receipts). Frozen BM V1 §§2–6, 9, 22 preserve typed receiver and dependency roles; this is an application of ordinary geometry, not a new gravity law. 
## Research reason and scope
Light paths alone reveal a conformal geometry rather than the full metric. Determine exactly what an independently calibrated circular speed, epicycle and static clock add, and when the combined receiver still cannot identify the metric. No observations or held-out velocities were opened. The metric is static, spherical, smooth, Lorentzian on a positive-lapse interval. Areal radius r>0, A>0, coordinate time convention fixed, c=G=1. All circular speeds are local physical speeds of free neutral massive test particles, not a plasma or locked material surface. Optical coordinates belong to the same monotone branch and time normalization; actual ray paths and the inverse conditions of Run 542 are required. Do not equate arbitrary projected velocities with these inputs.
## 1. Circular orbit from the metric
Write ds²=−α(r)²dt²+A(r)²dr²+r²dΩ² and take an equatorial orbit. Let β=α²; E=β tdot and L=r² φdot are conserved specific energy and angular momentum. Normalization yields β A² rdot²=E²−V(r;L), V=β(1+L²/r²). Circularity at fixed L requires E²=V, V′=0. The radial geodesic equation gives Ω²=β′/(2r), Ω=dφ/dt. The speed squared measured by a static local observer is s=r²Ω²/β=rα′/α=rβ′/(2β). Solving V′=0 yields L²=r²s/(1−s), E²=β/(1−s). For positive nonzero subluminal circular speed, 0<s<1. Negative s precludes this orbit; s=0 is a separate static equilibrium case; s=1 is the limiting null circular condition, not a massive orbit.
## 2. Optical radius and exact inverse
Let u=r/α, F=A(dr/du)/α; the optical spatial metric is F²du²+u²dΩ². Differentiation gives du/dr=(1−s)/α. Hence along actual timelike circular-orbit family u increases strictly. Chain rule gives H=d ln α/d ln u=s/(1−s). Given entire s(u), continuous on a connected interval with 0<s<1,
α(u)=α(u₀) exp[∫_{u₀}^u s(w)/(1−s(w)) dw/w],
r(u)=uα(u), dr/du=α/(1−s), A(u)=F(u)(1−s(u)).
Conversely any positive smooth F, smooth 0<s<1, and positive normalization produce such a local metric; circular orbit equations hold automatically. One independent static calibrated lapse α(u₀) or areal radius r(u₀) fixes the constant. Asymptotic normalization can also fix it when the full interval/tail and limit are known; it is not automatic on a finite interval. Without that anchor, ds²=α²[−dt²+F²du²+u²dΩ²] is determined only up to a constant multiplicative metric factor C². On scaling α→Cα, r→Cr, A at fixed u unchanged; Ω²=s/u² unchanged. This is a physical scale ambiguity when time/optical units are held fixed, not evidence that the radial metric is a function of speed alone.
## 3. Epicycle and stability
At fixed L, V′=2β/r [s(1+L²/r²)−L²/r²]. Its derivative at a circular orbit is V″=2β/r [s_r/(1−s)+2s/r]. For radial perturbations of the geodesic, proper-time linear equation δrddot=−V″δr/(2β A²). The coordinate-time rate divides by (dt/dτ)²=1/[β(1−s)]; hence κ²=(1−s)V″/(2A²)=(r s_r+2s(1−s))β/(A²r²). Substitution r s_r=(1−s)u s_u, r=αu, A=F(1−s) yields
N=u s_u+2s, κ²=N/[F²(1−s)u²], κ²/Ω²=(2+u s_u/s)/[F²(1−s)].
L² evaluated along circular family has derivative dL²/du=r²(s_u+2s/u)/(1−s)², same sign as N. N>0 linear stable, N<0 exponential radial instability (signed κ², not a measured real oscillation), N=0 linear marginal; higher-order stability requires further derivatives. This is a local fixed-E,L perturbed-geodesic result, not fluid mode, pressure or observed precession of arbitrary bodies.
## 4. A second route to F, with exact marginal rule
With u>0, 0<s<1, measured signed κ² and independently known derivative s_u, nonzero N and κ² of same sign imply unique positive F²=N/[κ²(1−s)u²]. Opposite signs, exactly one zero, or nonpositive F² reject the common geometry. Both zero leaves F unconstrained by epicycle; any F>0 passes. If optical F independently recovered already, compare κ²F²(1−s)u²=N, not a second independent fit to the same rays. One can recover F on the nonmarginal subset and extend continuously to isolated marginal points if limits exist; on an open marginal interval it remains free by this route. If only real frequencies on stable orbits are known, do not supply negative κ² as observational data. This rule is a typed response receiver: speed resolves lapse gradient; epicycle resolves spatial response only off the marginal set; optical data provide independent check; clock fixes scale.
## 5. Finite sample failure even if epicycles agree
Let u_i be finitely many positive sample locations on a compact positive interval, P(u)=∏(u−u_i). Take H₀=c>0 and H₁=c+εuP(u)², ε>0. Then H₁≥c>0, s=H/(1+H) in (0,1). H₁(u_i)=H₀, H₁′(u_i)=H₀′=0; therefore s, s_u, Ω² and (with same F) κ² are exactly identical at every sample. Pin α at a shared u₀. ln[α₁(u)/α₀(u)]=ε∫_{u₀}^u P(w)²dw, nonzero for u≠u₀. Both metrics are smooth and admissible on the interval but areal radii and lapse differ away from the anchor. For u₀=1,u₁=1,c=1/4,ε=1/1000,F²=3, u=2 gives log ratio 1/3000; at u=1 both s=1/5, s_u=0, κ²=1/6. If additional finite clock/areal anchors are required, choose a smooth nonzero bump in log α supported strictly in a gap between all finite sampling locations; sufficiently small amplitude preserves H>0 and preserves α and all derivatives at those locations. So no finite number of samples alone recovers an arbitrary smooth full metric; parametric restrictions or full curves matter.
## 6. Independent standard cases and conditional mass
Schwarzschild exterior β=1−2M/r, A²=1/β. Actual timelike circular family r>3M gives s=M/(r−2M), Ω²=M/r³, κ²=Ω²(1−6M/r). Stable r>6M, marginal 6M, unstable 3M<r<6M. At M=1,r=6: u²=54,s=1/4,F²=8/3,L²=12,E²=8/9,Ω²=1/216,N=κ²=0. Constant s∈(0,1) power-law β=β₀(r/r₀)^(2s) gives κ²/Ω²=2(1−s)/A², independent of lapse scale. Pure geometry defines Misner–Sharp m=r(1−g^{ab}∂_a r∂_b r)/2=r(1−A⁻²)/2. In GR with Einstein equation (no separate cosmological term, or include it in effective stress), G^t_t=−2m_r/r²=−8πρ and m_r=4πr²ρ. This is conditional on GR, not forced by optical/geodesic kinematics. The geometric mass scales with the unknown C. Standard Schwarzschild m=M; no new halo, matter identity, SHGD, GURF or field equation follows from these fixtures.
## 7. Implementation and verification
Use exact BigInt-rational local jets (β,β′,β″,r,A²); avoid irrational optical radius by carrying u². Independently differentiate V at fixed L in areal radius and compare with optical formula and standard Schwarzschild control; check orbit normalization, sign/stability, epicycle inverse, constant scaling, power law, mass. Synthetic finite-anchor polynomial coefficients and integrals exactly rational. Local jet cases guarantee local positivity by open conditions, not a global solution. All full rows retain original inputs and derived quantities. Finite replay supports implementation, not universal proof or external predictive advantage. Primary standard comparator: Abramowicz and Kluźniak, "Epicyclic frequencies derived from the effective potential: simple and practical formulae", https://arxiv.org/abs/astro-ph/0411709, DOI 10.1007/s10509-005-1173-z; original optical geometry comparator Abramowicz and Kluźniak, https://arxiv.org/abs/gr-qc/0206063; spherical mass definition and Schwarzschild control https://arxiv.org/pdf/gr-qc/9303030v1 (Hayward). No novelty claim. Withdrawn arXiv:1410.6265 excluded as authority.
Command: node replay.js (compact); node replay.js --full (case-level JSON, ASCII).
Exact replay: 2,318 local metric jets (1,088 positive,405 marginal,825 negative); 210 Schwarzschild controls, 108 power-law controls; 1,913 nonmarginal inverse and wrong-sign checks; 2,318 scale checks; 360 finite-anchor witnesses, 1,080 matching sample values, slopes and epicycles each. Total 29,308 exact assertions; 2,678 raw rows, 799,913 bytes, deterministic twice.
## Runnable program
```js
// Run 544: exact rational local jets, independent fixed-L potential and optical inverse.
// Node.js, no dependencies. --full emits case-level ledger.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(y){y=q(y);return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){y=q(y);return this.add(new Q(-y.a,y.b))}mul(y){y=q(y);return new Q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return new Q(this.a*y.b,this.b*y.a)}sq(){return this.mul(this)}pow(n){let z=q(1);for(let i=0;i<n;i++)z=z.mul(this);return z}eq(y){return this.sub(y).a===0n}sign(){return Number(this.a>0n)-Number(this.a<0n)}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b=1)=>a instanceof Q?a:new Q(a,b);
const one=q(1),two=q(2);const rows=[],count={jet:0,schwarzschild:0,positive:0,marginal:0,negative:0,admission:0,inverse:0,sign_reject:0,scale:0,anchor:0,anchor_values:0,anchor_slopes:0,anchor_epicycles:0,integral:0,power:0,mass:0};let checks=0;
function ck(c,label){checks++;if(!c)throw Error(label)}
function jet(r,b,br,brr,A2,kind,meta={}){
 const r2=r.sq(),s=r.mul(br).div(b.mul(2)),u2=r2.div(b),j=one.sub(s);
 ck(s.sign()>0&&j.sign()>0&&b.sign()>0&&A2.sign()>0,"domain");
 const L2=r2.mul(s).div(j),E2=b.div(j),omega2=s.div(u2);
 const vprime=br.mul(one.add(L2.div(r2))).sub(b.mul(2).mul(L2).div(r.pow(3)));
 ck(vprime.eq(0),"stationary V");ck(E2.eq(b.mul(one.add(L2.div(r2)))),"energy");
 const Vrr=brr.mul(one.add(L2.div(r2))).sub(br.mul(4).mul(L2).div(r.pow(3))).add(b.mul(6).mul(L2).div(r.pow(4)));
 const directK=j.mul(Vrr).div(A2.mul(2));
 const rsr=s.add(r2.mul(brr).div(b.mul(2))).sub(s.sq().mul(2));
 const H=s.div(j),F2=A2.div(j.sq()),usprime=rsr.div(j),N=usprime.add(s.mul(2));
 const k=N.div(F2.mul(j).mul(u2));
 ck(k.eq(directK),"fixed L comparison");
 const dLdr=r.mul(2).mul(s).div(j).add(r.mul(rsr).div(j.sq()));
 ck(dLdr.sign()===N.sign(),"L stability");
 ck(omega2.eq(br.div(r.mul(2))),"orbital frequency");
 ck(H.eq(s.div(j))&&F2.mul(j.sq()).eq(A2),"metric inverse");
 count.jet++;count[k.sign()>0?"positive":k.sign()<0?"negative":"marginal"]++;
 if(k.sign()){ck(N.div(k.mul(j).mul(u2)).eq(F2),"epicycle inverse");count.inverse++;ck(N.div(k.mul(-1).mul(j).mul(u2)).sign()<0,"wrong sign");count.sign_reject++}
 else {ck(N.eq(0),"marginal");ck(N.div(F2.mul(4).mul(j).mul(u2)).eq(0),"marginal freedom")}
 count.admission++;
 // Global constant lapse and areal length scaling: beta x c^2, r x c,
 // beta' x c, beta'' unchanged, A^2 fixed. Optical u and all frequencies fixed.
 const c=q(3,2),rr=r.mul(c),bb=b.mul(c.sq()),bbr=br.mul(c);
 const ss=rr.mul(bbr).div(bb.mul(2)),uu=rr.sq().div(bb);
 const rrs=ss.add(rr.sq().mul(brr).div(bb.mul(2))).sub(ss.sq().mul(2));
 ck(ss.eq(s)&&uu.eq(u2)&&rrs.eq(rsr),"scale invariance");
 count.scale++;
 const row={kind,...meta,r,b,br,brr,A2,s,H,u2,F2,L2,E2,omega2,rsr,usprime,N,Vrr,k,directK,dLdr,m:r.mul(one.sub(one.div(A2))).div(2)};
 rows.push(row);return row
}
for(let r0 of [1,2,3,5,7])for(let b0 of [q(1,4),q(2,3),q(1),q(3,2)])for(let s0 of [q(1,10),q(1,4),q(1,2),q(3,4),q(9,10)])for(let N0 of [-3,-1,0,1,3])for(let A0 of [q(1,2),q(1),q(3,2),q(4)]){
 let r=q(r0),b=b0,s=s0,N=q(N0,3),rsr=one.sub(s).mul(N.sub(s.mul(2)));
 let br=b.mul(2).mul(s).div(r),brr=b.mul(2).mul(rsr.sub(s).add(s.sq().mul(2))).div(r.sq());
 let row=jet(r,b,br,brr,A0,"local-rational",{N0:N});
 ck(row.N.eq(N),"requested stability");
}
for(let M0 of [1,2,3,5,8])for(let n=7;n<=48;n++){
 let M=q(M0),r=M.mul(q(n,2)),b=one.sub(M.mul(2).div(r)),br=M.mul(2).div(r.sq()),brr=M.mul(-4).div(r.pow(3));
 let t=jet(r,b,br,brr,one.div(b),"Schwarzschild",{M});
 let om=M.div(r.pow(3)),k=om.mul(one.sub(M.mul(6).div(r)));
 ck(t.omega2.eq(om)&&t.k.eq(k)&&t.s.eq(M.div(r.sub(M.mul(2)))),"Schwarzschild");
 ck(t.m.eq(M),"mass");count.mass++;count.schwarzschild++;
}
for(let r0 of [1,2,4,7])for(let b of [q(1,3),q(1),q(5,2)])for(let s of [q(1,5),q(1,2),q(4,5)])for(let A2 of [q(1),q(2),q(5)]){
 let r=q(r0),p=s.mul(2),t=jet(r,b,b.mul(p).div(r),b.mul(p).mul(p.sub(1)).div(r.sq()),A2,"power-law",{p});
 ck(t.k.div(t.omega2).eq(one.sub(s).mul(2).div(A2)),"power-law ratio");count.power++;
}
// H=c+eps*u*P(u)^2. Both s and ds/du equal baseline at nodes;
// exact integral of log lapse difference = eps * integral P^2.
function pmul(a,b){let z=Array.from({length:a.length+b.length-1},()=>q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=z[i+j].add(a[i].mul(b[j]));return z}
function ev(a,x){x=q(x);return a.reduceRight((z,y)=>z.mul(x).add(y),q(0))}
function der(a){return a.slice(1).map((y,i)=>y.mul(i+1))}
for(let n=1;n<=5;n++)for(let lo=1;lo<=4;lo++)for(let stride=1;stride<=3;stride++)for(let c of [q(1,4),q(1),q(3)])for(let ep of [q(1,1000),q(1,1000000)]){
 const nodes=Array.from({length:n},(_,i)=>q(lo+i*stride)),base=q(lo),end=q(lo+n*stride);
 let P=[q(1)];for(let x of nodes)P=pmul(P,[x.mul(-1),one]);const P2=pmul(P,P),H=[c,...P2.map(y=>y.mul(ep))],Hp=der(H);
 let sample=[];for(let x of nodes){let h=ev(H,x),s=h.div(one.add(h)),usprime=x.mul(ev(Hp,x)).div(one.add(h).sq());
 ck(h.eq(c)&&s.eq(c.div(one.add(c))),"same s");count.anchor_values++;
 ck(usprime.eq(0),"same slope");count.anchor_slopes++;
 const F2=q(3),k=usprime.add(s.mul(2)).div(F2.mul(one.sub(s)).mul(x.sq()));
 ck(k.eq(c.mul(2).div(F2.mul(x.sq()))),"same epicycle");count.anchor_epicycles++;sample.push({x,s,usprime,k})}
 let integral=P2.reduce((z,y,i)=>z.add(y.mul(end.pow(i+1).sub(base.pow(i+1))).div(i+1)),q(0)).mul(ep);
 ck(integral.sign()>0&&ev(H,end).sub(c).sign()>0,"finite-anchor nonuniqueness");count.integral++;count.anchor++;
 rows.push({kind:"finite-anchor",nodes,c,ep,P,P2,H,base,end,sample,log_lapse_ratio_at_end:integral});
}
const out={run:544,scope:"static spherical, actual timelike circular geodesics, monotone optical radius; synthetic only",counts:count,checks,full_rows:rows.length,example:rows.find(r=>r.kind==="Schwarzschild"&&r.r.eq(6)&&r.M.eq(1)),anchor_example:rows.find(r=>r.kind==="finite-anchor")};
if(process.argv.includes("--full"))console.log(JSON.stringify({...out,rows}));else console.log(JSON.stringify(out,null,2));
```
## Original compact result
```json
{
  "run": 544,
  "scope": "static spherical, actual timelike circular geodesics, monotone optical radius; synthetic only",
  "counts": {
    "jet": 2318,
    "schwarzschild": 210,
    "positive": 1088,
    "marginal": 405,
    "negative": 825,
    "admission": 2318,
    "inverse": 1913,
    "sign_reject": 1913,
    "scale": 2318,
    "anchor": 360,
    "anchor_values": 1080,
    "anchor_slopes": 1080,
    "anchor_epicycles": 1080,
    "integral": 360,
    "power": 108,
    "mass": 210
  },
  "checks": 29308,
  "full_rows": 2678,
  "example": {
    "kind": "Schwarzschild",
    "M": "1",
    "r": "6",
    "b": "2/3",
    "br": "1/18",
    "brr": "-1/54",
    "A2": "3/2",
    "s": "1/4",
    "H": "1/3",
    "u2": "54",
    "F2": "8/3",
    "L2": "12",
    "E2": "8/9",
    "omega2": "1/216",
    "rsr": "-3/8",
    "usprime": "-1/2",
    "N": "0",
    "Vrr": "0",
    "k": "0",
    "directK": "0",
    "dLdr": "0",
    "m": "1"
  },
  "anchor_example": {
    "kind": "finite-anchor",
    "nodes": [
      "1"
    ],
    "c": "1/4",
    "ep": "1/1000",
    "P": [
      "-1",
      "1"
    ],
    "P2": [
      "1",
      "-2",
      "1"
    ],
    "H": [
      "1/4",
      "1/1000",
      "-1/500",
      "1/1000"
    ],
    "base": "1",
    "end": "2",
    "sample": [
      {
        "x": "1",
        "s": "1/5",
        "usprime": "0",
        "k": "1/6"
      }
    ],
    "log_lapse_ratio_at_end": "1/3000"
  }
}
```
