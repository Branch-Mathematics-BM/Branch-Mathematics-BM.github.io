# Run 506 — Sharp exterior annular force upper envelope from two vertical moments
Date: 2026-12-27 22:00 UTC. Conditional Newtonian geometry, exact finite replay. Additive, frozen mathematics unchanged.

## Why
Run 500 established sharp lower bounds and the upper interval when the known mean squared height is at or below the inward-force peak. Beyond the peak, the mean-only bound is open; its finite second-moment cap was strict but not sharp. Close that mathematical boundary with an exact optimal distribution and an explicit quadratic upper certificate on the whole unbounded half-line, before making any observational or physical prediction. Distinguish a statistical scale height from a hard thickness, and a mathematical force interval from the physical SHGD hypothesis.

## Model and derivative facts
Uniform projected axisymmetric ring radius A with mass M, evaluation radius r, x=r/A in (0,1), vertical w=z²/A²>=0 under a mass-weighted probability law. Let C=cos(phi) at uniform angle and D0=1+x²+w-2xC. Dimensionless inward acceleration
F(w)=A² g/(GM)=E_phi[(x-C) D0^(-3/2)].
This is conventional Newtonian geometry, not a new force. Reflection-symmetric vertical pairs produce the same radial force. As proved in Runs 494, 497 and 500, F(0)<0, unique sign root a, unique force maximum b, inflection c and unique third-derivative root d, ordered a<b<c<d. The derivative formula is F^(k)=(-1)^k(3/2)_k A_(3/2+k)(x-M_(3/2+k)), with A_p=E D0^-p and M_p=E[C D0^-p]/A_p strictly decreasing in w and strictly increasing in p. Thus F increases until b then decreases to zero from above, F''<0 until c then positive, and F'''>0 until d then negative. F' and F'' tend to zero, F=O(w^-3/2), F'=O(w^-5/2), F''=O(w^-7/2). In particular F'' strictly increases on [0,d] then strictly decreases. These statements were established analytically from the angular covariance identity and thin exterior ring sign; this proof uses those facts, not a guessed analytic shape.

Fix mean m=E[w]>b, cap E[w²]<=s, variance budget V=s-m²>0. The case s=m² forces point mass at m. For m<=b the previous strict concave majorant gives upper F(m), including m=0. This run closes the remaining m>b,V>0.

## Candidate two-point family and exact stationary equation
For u in [0,m), set v=m+V/(m-u)>m, p=V/(V+(m-u)²), so a law with weight p at u and 1-p at v has exactly mean m and variance V. Its force is G(u)=pF(u)+(1-p)F(v). Direct differentiation (v'=V/(m-u)² and p'/p=2/(v-u)) gives
G'(u)=p [ F'(u)+F'(v) - 2(F(v)-F(u))/(v-u) ] = p J(u,v)/(v-u),
where J(u,v)=(v-u)(F'(u)+F'(v))-2(F(v)-F(u)).
By integration by parts twice,
J(u,v)=integral_u^v (t-u)(v-t) F'''(t) dt.
This single third-derivative sign change yields a unique maximizing pair, proved next.

## Existence and uniqueness of the stationary pair
Hold u fixed. J(u,u)=0 and J_v(u,u)=0, with
J_v=F'(u)-F'(v)+(v-u)F''(v), J_vv=(v-u)F'''(v).
If u<=b, J_v strictly increases until d and then strictly decreases to the nonnegative limit F'(u). Consequently J_v>0 and J>0 for every v>u (if v approaches u, take strict positivity from F'''>0). If u>=d then the integral gives J<0 for any v>u.

For b<u<d, J_v strictly increases from zero up to d, then strictly decreases toward F'(u)<0. Hence it crosses zero once beyond d; J first increases then decreases to -infinity (since J/(v-u)->F'(u)<0 as v->infinity). There is exactly one zero v_*(u)>d of J besides the diagonal limit. At this root J_v<0. Also J_u<0: differentiate the integral with respect to u, obtaining -integral(v-t)F'''(t)dt. At a root the weighted positive and negative pieces of (t-u)(v-t)F''' cancel exactly. Reweight by the strictly decreasing positive function 1/(t-u): relative to the value at d, it weights the positive part more and negative part less; the resulting integral without the factor t-u is strictly positive. Therefore J_u<0. By the implicit function theorem v_*'(u)=-J_u/J_v<0, so this zero curve is strictly decreasing on (b,d).

The imposed hyperbola v=m+V/(m-u) is strictly increasing in u. At u=b it has J>0; as u approaches min(m,d), it has J<0 (if m<=d, v tends to infinity and the limiting F'(m)<0; if d<m evaluate the integral at u=d). Thus it intersects the strictly decreasing zero curve exactly once at u_* in (b,min(m,d)), v_*>max(m,d). The derivative G' is positive before and negative after this root. This proves uniqueness in the two-point family. The following certificate establishes global optimality among *all* probability laws, not just two-point candidates.

## Exact global quadratic majorant
Let u,v be that stationary pair and q2=(F'(v)-F'(u))/(2(v-u)). The quadratic
Q(w)=F(u)+F'(u)(w-u)+q2(w-u)²
matches F and F' at u and v, because J(u,v)=0 is the equality of the endpoint-average derivative and the chord slope. At the nontrivial zero J_v<0 and J_u<0 give
2q2>F''(v)>0 and 2q2>F''(u).
Hence q2>0. Also u<d<v.

Set H=Q-F. Its second derivative is 2q2-F'', strictly positive at u and v, and by the unimodality of F'' it can have at most two changes of sign on the whole half-line, from positive to negative to positive. It must actually be negative somewhere between u and v; otherwise H' could not vanish at both while H'' is strictly positive near them. Therefore there are exactly two curvature zeros in (u,v). Between them H' decreases strictly, crossing zero once, and outside them in [u,v] it increases. Since H'(u)=H'(v)=0, H' is positive just after u and negative just before v; it has just one intervening zero. Thus H rises from 0 then falls to 0 on [u,v] and is strictly positive inside. For w<u, F''(w)<=F''(u) since u<d, so H''>0, H'<0 and H(w)>0. For w>v, F''(w)<F''(v), so H''>0, H'>0 and H(w)>0. This proves Q(w)>=F(w) everywhere, with equality exactly at u and v.

For any law with mean m and E[w²]<=s, E[F]<=E[Q]<=q0+q1 m+q2 s (expand Q; q2>0). The constructed two-point law has cap equality and lives entirely on the two contacts, so both inequalities are equalities. This proves the exact attained upper and the unique maximizing probability law, even on unbounded heights, with no appeal to a finite-grid or dual-attainment theorem. The number of physical height signs ±z is not identified by this w-law. Combining the lower certificate from Run 500 gives the complete fixed-mean/capped-second-moment closed attainable interval for exterior geometry: sharp lower (1-m²/s)F(0)+(m²/s)F(s/m) for m>0, upper F(m) for m<=b, otherwise the above two-contact law. At m=0 all laws are delta_0. All intermediate values are attained by mixing laws with the same mean and cap.

## Budget behavior and implementation
For fixed m>b, as V increases the hyperbola shifts upward; its unique intersection with the decreasing zero curve moves to smaller u and larger v. Thus u decreases strictly toward b and v increases toward infinity. To see the limit u->b, if u stayed above b by any fixed positive amount, v would diverge and J/(v-u) would tend to a strictly negative derivative, contradicting the stationary condition. The weight p->1 and the force tends to F(b) from below, agreeing with the unattained mean-only supremum. At V->0 every feasible law concentrates at m by Chebyshev and continuity/boundedness of F, so the upper tends to F(m). The optimal value increases strictly in V>0: the smaller-budget maximizer is feasible for a larger cap but cannot be its unique maximizer, which saturates the larger cap. The quadratic certificate also gives a supergradient q2 for the concave upper value as a function of s, via the same dual inequality at a different cap. All are exact conditional mathematical statements.

Implementation: find b,c,d with sign-certified angular series. Bisection u on the interval between b (positive J) and m (negative limiting sign), recompute v exactly as rational, and retain both certified J signs. The stationary point bracket lies above b and below d, with v bracket above d. A direct two-point law at either endpoint gives attained lower numerical bound on the maximum. For upper numerical bound take the largest p from right endpoint, F(u) and F(v) from their left endpoints (F strictly decreasing above b, F(u)>F(v)); this gives an outward upper interval for the true optimizer. Independently enclose q2 and positive H'' at both contacts using F'' monotonicity and interval arithmetic, and probe the rigorous quadratic at other heights. This is not a merely approximate optimizer.

## Verification
Eight synthetic exterior radius ratios from .05 to .99, five mean values from 1.5 to 8 (above peak for each ratio), five variance caps .01,.25,1,4,16: 200 contracts. Exact rational binomial/even-cosine expansion inherited from Run 500, generalized to all derivatives k=0,1,2,3. With prefactor (1+x²+w)^(-(3+2k)/2) and rising derivative factor, interval scale 10^34 and exact integer square-root intervals; geometric tail bound 6 times next term/(1-r), absolute pre-factor accuracy 10^-22. 3,479,894 series terms, 814 sign certificates, 766 derivative-root bisections, 23,988 derivative certificates. 6,141 stationary-root bisections on 10^-9 grid; 200 strictly positive quadratic/contact curvature tests, 2,600 quadratic probes (1,796 strict interval separations; 804 interval overlaps permitted near contacts or when bracket widths preclude strict numerical certification; no contradiction). All 200 improve strictly over delta_m while remaining below force peak; 160 strict variance monotonicity checks. Independent finite LP enumerated 14,543 feasible vertices (200 one-point, 2,043 two-point, 12,300 three-point) with exact weights and moment checks, all inside the analytic certified upper; both bracket witnesses included. This finite grid supplements rather than replaces the whole-domain proof. 44 angular midpoint quadratures, 360,448 nodes, checking 176 derivative components. First numerical test used absolute tolerance 1e-10 and failed on a high derivative at x=.99: 5790.33786956208 vs certified 5790.337869561968 (difference about 1.12e-10); retained the exact interval and used absolute plus relative tolerance 1e-10+1e-12|q| for the independent floating controls. No exact result was changed to match a numerical control.

Illustration x=.5,m=2: V=.01 upper approximately .04979864629, V=1 upper .05087838224, V=16 upper .05542112957; peak .05741100397 and pure mean force .04978602845. At x=.9,m=2, corresponding upper approximately .09088865030, .10226872049, .15088823194; peak .17381256813. All are synthetic dimensionless forces. Complete 48,330 record ledger, 200 contracts, full ASCII output 13,058,283 bytes matched across two independent executions. Numerical last digits may differ across engines; exact certificates and original compact output retained.

## Limits
The sharp upper assumes actual known mass-weighted E[z²]/A² and capped E[z^4]/A^4, uniform projected annular geometry and Newtonian radial force. No per-source observations, actual target velocities, survey searches, new physical mechanism, calibrated SHGD writer, compact-to-galactic transfer or empirical validation. Scale height alone does not supply either moment. The physical hypothesis remains separate. Exact optimal law on nonnegative w does not prescribe the three-dimensional matter distribution or real dynamical equilibrium.

## Replay
```js
// Run 506: exact upper bound for two vertical moments of a projected annulus.
const full=process.argv.includes('--full'),rows=[],stats={seriesTerms:0,signChecks:0,rootBisections:0,derivativeCertificates:0,contracts:0,stationaryBisections:0,dualityChecks:0,quadraticTests:0,quadraticStrict:0,quadraticIntervalTouches:0,vertices:0,pureVertices:0,pairVertices:0,tripleVertices:0,gridUpperChecks:0,meanImproved:0,peakStrict:0,monotonicChecks:0,quadCalls:0,quadNodes:0,quadChecks:0};
const X=1000n,W=1000000000n,D=10n**34n,check=(v,m)=>{if(!v)throw Error(m)},floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,num=a=>Number(a)/Number(D);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a}
function rat(n,d=1n){check(d!==0n,'denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),rn=a=>Number(a[0])/Number(a[1]),str=a=>a.map(String),neg=a=>[-a[0],a[1]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function sqrtFloor(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)>>1n;if(b>=a)return a;a=b}}
function series(x,w,p,signOnly){
 let [wn,wd]=w,yn=2n*x*X*wd,yd=(X*X+x*x)*wd+wn*X*X,u=yn*yn,v=yd*yd;check(u<v&&wn>=0n,'convergence');
 let tl=D,th=D,lo=0n,hi=0n;
 for(let j=0;j<2000000;j++){let J=BigInt(j),P=BigInt(p),cn=x*yd*(4n*J+4n)-X*yn*(4n*J+P),cd=X*yd*(4n*J+4n);
 if(cn>=0n){lo+=floor(cn*tl,cd);hi+=ceil(cn*th,cd)}else{lo+=floor(cn*th,cd);hi+=ceil(cn*tl,cd)}
 const pn=u*(4n*J+P)*(4n*J+P+2n),pd=v*16n*(J+1n)**2n;tl=floor(tl*pn,pd);th=ceil(th*pn,pd);
 // p=3 ratio below u; for p>=5 extra factor strictly decreases to one.
 const rn=p===3?u:u*(4n*J+P+4n)*(4n*J+P+6n),rd=p===3?v:v*16n*(J+2n)**2n;
 stats.seriesTerms++;if(rn>=rd)continue;
 const tail=ceil(6n*th*rd,rd-rn),L=lo-tail,H=hi+tail;
 if(signOnly?(L>0n||H<0n):(H-L<=D/10n**22n)){
 if(full)rows.push({type:signOnly?'sign_series':'force_series',x:String(x),xDen:String(X),w:str(w),p,terms:j+1,lower:String(L),upper:String(H),scale:String(D)});return[L,H]}
 }throw Error('unresolved series '+x+' '+w+' '+p)
}
function sign(x,w,p){stats.signChecks++;return series(x,w,p,true)[0]>0n?1:-1}

const Z=rat(0n),O=rat(1n),T=rat(2n),Q=rat(4n);
const S=(r)=>String(r[0])+'/'+String(r[1]),Istr=v=>v.map(String),Iadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],Ineg=a=>[-a[1],-a[0]],Isub=(a,b)=>Iadd(a,Ineg(b)),hull=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];
function Imul(a,b){let p=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[floor(p.reduce(min),D),ceil(p.reduce(max),D)]}
function Idiv(a,b){check(b[0]>0n,'positive interval divisor');let v=[floor(a[0]*D,b[0]),floor(a[0]*D,b[1]),floor(a[1]*D,b[0]),floor(a[1]*D,b[1])],w=[ceil(a[0]*D,b[0]),ceil(a[0]*D,b[1]),ceil(a[1]*D,b[0]),ceil(a[1]*D,b[1])];return[v.reduce(min),w.reduce(max)]}
const fromRat=a=>[floor(a[0]*D,a[1]),ceil(a[0]*D,a[1])],times=(a,b)=>Imul(a,fromRat(b)),between=(a,b)=>[fromRat(a)[0],fromRat(b)[1]];
const sqI=a=>a[0]>=0n?Imul(a,a):a[1]<=0n?Imul(Ineg(a),Ineg(a)):[0n,ceil(max(a[0]*a[0],a[1]*a[1]),D)];
const cache=new Map();
function der(x,w,k){
 let key=x+':'+w+':'+k;if(cache.has(key))return cache.get(key);stats.derivativeCertificates++;
 let p=3+2*k,[L,H]=series(x,w,p,false),a=(X*X+x*x)*w[1]+w[0]*X*X,b=X*X*w[1],sl=sqrtFloor(floor(a**BigInt(p)*D*D,b**BigInt(p))),sh=sl+1n;
 check(sl>0n,'power denominator');
 let out=[[floor(L*D,sl),floor(L*D,sh),floor(H*D,sl),floor(H*D,sh)].reduce(min),[ceil(L*D,sl),ceil(L*D,sh),ceil(H*D,sl),ceil(H*D,sh)].reduce(max)];
 let factors=[O,rat(-3n,2n),rat(15n,4n),rat(-105n,8n)];out=times(out,factors[k]);cache.set(key,out);return out
}
const F=(x,w)=>der(x,w,0),F1=(x,w)=>der(x,w,1),F2=(x,w)=>der(x,w,2);
function root(x,p){let L=0n,R=4n*W;check(sign(x,rat(L,W),p)<0&&sign(x,rat(R,W),p)>0,'root ends');while(R-L>1n){let M=(L+R)>>1n;if(sign(x,rat(M,W),p)<0)L=M;else R=M;stats.rootBisections++}return[rat(L,W),rat(R,W)]}
function quad(x,w,N=8192){let a=[0,0,0,0];for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N),d=1+x*x+w-2*x*c,z=x-c;a[0]+=z*d**(-1.5);a[1]-=1.5*z*d**(-2.5);a[2]+=3.75*z*d**(-3.5);a[3]-=13.125*z*d**(-4.5)}stats.quadCalls++;stats.quadNodes+=N;return a.map(x=>x/N)}
function quadCheck(x,w){
 let q=quad(Number(x)/1000,rn(w));for(let k=0;k<4;k++){let a=der(x,w,k);check(q[k]>=num(a[0])-(1e-10+1e-12*Math.abs(q[k]))&&q[k]<=num(a[1])+(1e-10+1e-12*Math.abs(q[k])),'independent quadrature '+x+' '+S(w)+' '+k+' '+q[k]+' '+a.map(num));stats.quadChecks++}
 if(full)rows.push({type:'quadrature',x:String(x),w:str(w),q});
}
function vAt(m,V,u){return add(m,div(V,sub(m,u)))}
function pAt(m,V,u){let d=sub(m,u);return div(V,add(V,mul(d,d)))}
function mix(x,m,V,u){let v=vAt(m,V,u),p=pAt(m,V,u);return Iadd(times(F(x,u),p),times(F(x,v),sub(O,p)))}
function J(x,u,v){
 let d=sub(v,u),z=Isub(times(Iadd(F1(x,u),F1(x,v)),d),times(Isub(F(x,v),F(x,u)),T));return z
}
function rootU(x,m,V,b){
 let L=b[0][0]*W/b[0][1],R=m[0]*W/m[1];check(cmp(rat(L,W),m)<0n,'b below mean');
 let q0=J(x,rat(L,W),vAt(m,V,rat(L,W)));check(q0[0]>0n,'positive at lower peak bracket');
 while(R-L>1n){let k=(L+R)>>1n,u=rat(k,W),v=vAt(m,V,u),q=J(x,u,v);check(q[0]>0n||q[1]<0n,'unresolved stationarity '+x+' '+S(m)+' '+S(V)+' '+S(u)+' '+q);if(q[0]>0n)L=k;else R=k;stats.stationaryBisections++;
  if(full)rows.push({type:'stationary_sign',x:String(x),m:str(m),variance:str(V),u:str(u),v:str(v),J:Istr(q)});
 }
 let lo=rat(L,W),hi=rat(R,W);check(cmp(hi,m)<0n,'upper root finite');return[lo,hi]
}
let examples=[],summaries=[],roots=[];
for(let xi of [50,100,250,500,750,900,950,990]){
 const x=BigInt(xi),b=root(x,5),c=root(x,7),d=root(x,9);
 check(cmp(b[1],c[0])<0n&&cmp(c[1],d[0])<0n,'ordered roots');
 roots.push({x:xi/1000,peak:b.map(str),inflection:c.map(str),thirdRoot:d.map(str)});
 const peakLo=F(x,b[0])[0];
 // More rigorous small bracket upper bound: F'(lo)>0; concavity below c => tangent upper.
 const peak=Iadd(F(x,b[0]),[0n,times(F1(x,b[0]),sub(b[1],b[0]))[1]]);
 quadCheck(x,b[0]);quadCheck(x,c[0]);quadCheck(x,d[0]);
 for(let m of [rat(3n,2n),rat(2n),rat(3n),rat(5n),rat(8n)]){
  check(cmp(m,b[1])>0n,'mean above peak');
  let previous=null;
  for(let V of [rat(1n,100n),rat(1n,4n),rat(1n),rat(4n),rat(16n)]){
   const s=add(mul(m,m),V),[ul,ur]=rootU(x,m,V,b),vl=vAt(m,V,ul),vr=vAt(m,V,ur),pl=pAt(m,V,ul),pr=pAt(m,V,ur);
   check(cmp(ul,b[1])>0n&&cmp(ur,d[0])<0n&&cmp(vl,d[1])>0n,'proper tangency branches');
   let JL=J(x,ul,vl),JR=J(x,ur,vr);check(JL[0]>0n&&JR[1]<0n,'strict root bracket');
   if(previous){check(cmp(ur,previous.ul)<0n&&cmp(vl,previous.vr)>0n,'variance monotonicity');stats.monotonicChecks++}previous={ul,vr};
   let lower=mix(x,m,V,ul),right=mix(x,m,V,ur),optLo=max(lower[0],right[0]),upper=Iadd(times(F(x,ul),pr),times(F(x,vl),sub(O,pr)))[1],opt=[optLo,upper];
   check(opt[0]<=opt[1]&&opt[0]>F(x,m)[1],'strict improvement over pure');stats.meanImproved++;
   check(opt[1]<peakLo,'strict finite cap peak');stats.peakStrict++;
   // Values of F at the true contacts bracketed by monotonicity.
   const Fu=[F(x,ur)[0],F(x,ul)[1]],Fv=[F(x,vr)[0],F(x,vl)[1]],
   f2u=[F2(x,ul)[0],F2(x,ur)[1]],f2v=[F2(x,vr)[0],F2(x,vl)[1]];
   // At u F'' is increasing; integrate F'' over the small root bracket.
   const f1u=Iadd(F1(x,ul),Imul([0n,fromRat(sub(ur,ul))[1]],f2u)),f1v=[F1(x,vl)[0],F1(x,vr)[1]];
   const distance=between(sub(vl,ur),sub(vr,ul)),q2=Idiv(Isub(f1v,f1u),times(distance,T));
   check(q2[0]>0n&&2n*q2[0]>f2u[1]&&2n*q2[0]>f2v[1],'strict contact curvature certificate');stats.dualityChecks++;
   const dm=between(ul,ur);
   const qAt=w=>{let dw=Isub(fromRat(w),dm);return Iadd(Iadd(Fu,Imul(f1u,dw)),Imul(q2,sqI(dw)))};
   let tests=[Z,rat(1n,4n),b[0],c[0],d[0],m,ul,ur,vl,vr,rat(16n),rat(64n),rat(256n)].sort((a,b)=>Number(cmp(a,b))).filter((a,i,A)=>!i||cmp(a,A[i-1])!==0n);
   for(let w of tests){let gap=Isub(qAt(w),F(x,w));check(gap[1]>=0n,'interval contradicts global quadratic');stats.quadraticTests++;if(gap[0]>0n)stats.quadraticStrict++;else stats.quadraticIntervalTouches++;if(full)rows.push({type:'quadratic_probe',x:String(x),m:str(m),variance:str(V),w:str(w),gap:Istr(gap)})}
   // Independent finite moment LP, including exact candidate pair.
   let grid=[Z,rat(1n,2n),b[0],c[0],d[0],m,ul,ur,vl,vr,rat(8n),rat(32n),rat(128n)].sort((a,b)=>Number(cmp(a,b))).filter((a,i,A)=>!i||cmp(a,A[i-1])!==0n);
   const fs=grid.map(w=>F(x,w));let local=0,bestGrid=null;
   function vertex(ids,ps){
    if(ps.some(v=>v[0]<=0n))return;
    let t=Z,m1=Z,m2=Z,f=[0n,0n];for(let j=0;j<ids.length;j++){let w=grid[ids[j]],p=ps[j];t=add(t,p);m1=add(m1,mul(w,p));m2=add(m2,mul(p,mul(w,w)));f=Iadd(f,times(fs[ids[j]],p))}
    check(cmp(t,O)===0n&&cmp(m1,m)===0n&&cmp(m2,s)<=0n,'LP moment vertex');check(f[1]<=opt[1],'LP upper certificate '+xi+' '+S(m)+' '+S(V)+' '+ids);
    if(bestGrid===null||f[0]>bestGrid)bestGrid=f[0];local++;stats.vertices++;stats[['','pureVertices','pairVertices','tripleVertices'][ids.length]]++;stats.gridUpperChecks++;
    if(full)rows.push({type:'LP_vertex',x:String(x),m:str(m),V:str(V),support:ids.map(j=>str(grid[j])),weights:ps.map(str),moment2:str(m2),force:Istr(f)});
   }
   for(let i=0;i<grid.length;i++)if(cmp(grid[i],m)===0n)vertex([i],[O]);
   for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++){let a=grid[i],b=grid[j];if(cmp(a,m)>=0n||cmp(b,m)<=0n)continue;let q=div(sub(m,a),sub(b,a)),p=sub(O,q),m2=add(mul(p,mul(a,a)),mul(q,mul(b,b)));if(cmp(m2,s)<=0n)vertex([i,j],[p,q])}
   for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++)for(let k=j+1;k<grid.length;k++){let ws=[grid[i],grid[j],grid[k]],ps=ws.map((w,j)=>{let a=ws[(j+1)%3],b=ws[(j+2)%3];return div(add(sub(s,mul(m,add(a,b))),mul(a,b)),mul(sub(w,a),sub(w,b)))});if(ps.every(p=>p[0]>0n))vertex([i,j,k],ps)}
   check(bestGrid!==null&&bestGrid>=optLo,'grid contains both feasible bracket witnesses');
   stats.contracts++;if((xi===500||xi===900)&&[rat(2n),rat(5n)].some(t=>cmp(m,t)===0n))quadCheck(x,ul);
   let rec={type:'contract',x:xi/1000,m:str(m),V:str(V),u:[str(ul),str(ur)],v:[str(vl),str(vr)],p:[str(pl),str(pr)],J:[Istr(JL),Istr(JR)],q2:Istr(q2),value:opt.map(String),valueApprox:opt.map(num),peak:peak.map(String),pure:F(x,m).map(String),gridVertices:local,gridBestLower:String(bestGrid),scale:String(D)};
   summaries.push(rec);if(full)rows.push(rec);if([500,900].includes(xi)&&cmp(m,rat(2n))===0n&&[rat(1n,100n),rat(1n),rat(16n)].some(v=>cmp(V,v)===0n))examples.push(rec);
  }
 }
}
console.log(JSON.stringify(full?{...stats,roots,examples,contracts:summaries,rows}:{...stats,roots,examples}));

```

## Compact result
```json
{"seriesTerms":3479894,"signChecks":814,"rootBisections":766,"derivativeCertificates":23988,"contracts":200,"stationaryBisections":6141,"dualityChecks":200,"quadraticTests":2600,"quadraticStrict":1796,"quadraticIntervalTouches":804,"vertices":14543,"pureVertices":200,"pairVertices":2043,"tripleVertices":12300,"gridUpperChecks":14543,"meanImproved":200,"peakStrict":200,"monotonicChecks":160,"quadCalls":44,"quadNodes":360448,"quadChecks":176,"roots":[{"x":0.05,"peak":[["748312281","500000000"],["1496624563","1000000000"]],"inflection":[["2495087849","1000000000"],["49901757","20000000"]],"thirdRoot":[["873419519","250000000"],["3493678077","1000000000"]]},{"x":0.1,"peak":[["148649297","100000000"],["1486492971","1000000000"]],"inflection":[["99213363","40000000"],["620083519","250000000"]],"thirdRoot":[["1737341207","500000000"],["694936483","200000000"]]},{"x":0.25,"peak":[["56613769","40000000"],["707672113","500000000"]],"inflection":[["2376308151","1000000000"],["297038519","125000000"]],"thirdRoot":[["3340416551","1000000000"],["417552069","125000000"]]},{"x":0.5,"peak":[["144700001","125000000"],["1157600009","1000000000"]],"inflection":[["996308387","500000000"],["79704671","40000000"]],"thirdRoot":[["2839652727","1000000000"],["354956591","125000000"]]},{"x":0.75,"peak":[["142183677","200000000"],["355459193","500000000"]],"inflection":[["1293549561","1000000000"],["646774781","500000000"]],"thirdRoot":[["949102457","500000000"],["379640983","200000000"]]},{"x":0.9,"peak":[["165532269","500000000"],["331064539","1000000000"]],"inflection":[["160685077","250000000"],["642740309","1000000000"]],"thirdRoot":[["97044387","100000000"],["970443871","1000000000"]]},{"x":0.95,"peak":[["22192701","125000000"],["177541609","1000000000"]],"inflection":[["70963049","200000000"],["177407623","500000000"]],"thirdRoot":[["67361593","125000000"],["107778549","200000000"]]},{"x":0.99,"peak":[["19282083","500000000"],["38564167","1000000000"]],"inflection":[["15609081","200000000"],["39022703","500000000"]],"thirdRoot":[["14700663","125000000"],["23521061","200000000"]]}],"examples":[{"type":"contract","x":0.5,"m":["2","1"],"V":["1","100"],"u":[["199600459","100000000"],["1996004591","1000000000"]],"v":[["1799082","399541"],["17990818","3995409"]],"p":[["100000000000000","100159633010681"],["10000000000000000","10015963293077281"]],"J":[["4578984693181812480541424","4578984693181967280673363"],["-5487018273161778638140371","-5487018273161623838040507"]],"q2":["12598171034117300756487216168674","12598176539567469875409715380078"],"value":["497986462915443525755934303313775","497986463093155124838465236813777"],"valueApprox":[0.04979864629154435,0.04979864630931551],"peak":["574110039692333444769910544029568","574110039692333444971773565128690"],"pure":["497860284490810857288553547328703","497860284490810857288611552522257"],"gridVertices":65,"gridBestLower":"497986462915443525755934303313775","scale":"10000000000000000000000000000000000"},{"type":"contract","x":0.5,"m":["2","1"],"V":["1","1"],"u":[["1743298481","1000000000"],["871649241","500000000"]],"v":[["1513403038","256701519"],["756701518","128350759"]],"p":[["1000000000000000000","1065895669856907361"],["250000000000000000","266473917335876081"]],"J":[["728627934455720499463091","728627934456115676893345"],["-45027520396967836762136","-45027520396572659338736"]],"q2":["9435060726289869075336798311243","9435060788066139427420663444954"],"value":["508783822449628060864499837417669","508783822593292795924278197306232"],"valueApprox":[0.050878382244962814,0.05087838225932928],"peak":["574110039692333444769910544029568","574110039692333444971773565128690"],"pure":["497860284490810857288553547328703","497860284490810857288611552522257"],"gridVertices":85,"gridBestLower":"508783822449628060864499837417669","scale":"10000000000000000000000000000000000"},{"type":"contract","x":0.5,"m":["2","1"],"V":["16","1"],"u":[["1270758989","1000000000"],["127075899","100000000"]],"v":[["17458482022","729241011"],["1745848202","72924101"]],"p":[["16000000000000000000","16531792452124302121"],["160000000000000000","165317924506658201"]],"J":[["672312192061340135710801","672312192064019969040172"],["-7838695619464894834298938","-7838695619462215001034907"]],"q2":["945459555016488017848378801961","945459563565717306232790406335"],"value":["554211295662236299525316065563923","554211295707844418804174530720123"],"valueApprox":[0.05542112956622363,0.05542112957078445],"peak":["574110039692333444769910544029568","574110039692333444971773565128690"],"pure":["497860284490810857288553547328703","497860284490810857288611552522257"],"gridVertices":93,"gridBestLower":"554211295662236299525316065563923","scale":"10000000000000000000000000000000000"},{"type":"contract","x":0.9,"m":["2","1"],"V":["1","100"],"u":[["579656531","1000000000"],["144914133","250000000"]],"v":[["2850686938","1420343469"],["712671734","355085867"]],"p":[["10000000000000000","2027375569930953961"],["625000000000000","126710972943141689"]],"J":[["850299782602426581226344","850299782603097878700559"],["-16757982901525649215462","-16757982900854351786896"]],"q2":["133223202776667329793458381108056","133223202990072981263557059413548"],"value":["908886503029541014290070069300217","908886503034449256066855228558482"],"valueApprox":[0.09088865030295411,0.09088865030344494],"peak":["1738125681290564291279178329573751","1738125681290564296104539611543958"],"pure":["907552121569324407845005634442018","907552121569324407845072568270902"],"gridVertices":68,"gridBestLower":"908886503029541014290070069300217","scale":"10000000000000000000000000000000000"},{"type":"contract","x":0.9,"m":["2","1"],"V":["1","1"],"u":[["63884677","125000000"],["511077417","1000000000"]],"v":[["497230646","186115323"],["3977845166","1488922583"]],"p":[["15625000000000000","50263913455394329"],["1000000000000000000","3216890458167391889"]],"J":[["2697110774000192096800565","2697110774000865132568162"],["-34487844402651067575191","-34487844401978031867520"]],"q2":["99223642718511712343543147390732","99223643033541662046856788695923"],"value":["1022687204879173823756175703479843","1022687205145908559020730339096418"],"valueApprox":[0.1022687204879174,0.10226872051459086],"peak":["1738125681290564291279178329573751","1738125681290564296104539611543958"],"pure":["907552121569324407845005634442018","907552121569324407845072568270902"],"gridVertices":68,"gridBestLower":"1022687204879173823756175703479843","scale":"10000000000000000000000000000000000"},{"type":"contract","x":0.9,"m":["2","1"],"V":["16","1"],"u":[["73712923","200000000"],["46070577","125000000"]],"v":[["3852574154","326287077"],["2407858846","203929423"]],"p":[["640000000000000000","746463256617203929"],["250000000000000000","291587209565112929"]],"J":[["33355314128327110886318804","33355314128330149073686679"],["-30953519181859722373641510","-30953519181856684186707365"]],"q2":["10541614689115095062746110096556","10541614936382504750804255147853"],"value":["1508882319427556700310157640393547","1508882319663055520593954610743485"],"valueApprox":[0.15088823194275566,0.15088823196630557],"peak":["1738125681290564291279178329573751","1738125681290564296104539611543958"],"pure":["907552121569324407845005634442018","907552121569324407845072568270902"],"gridVertices":86,"gridBestLower":"1508882319427556700310157640393547","scale":"10000000000000000000000000000000000"}]}
```
