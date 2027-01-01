"use strict";
const sourcePins=[{"id":"GR-REF-113","name":"Conditional critical active exterior response","formula":"H=∇Φ/d−∇Ψ; ∇·H=4πGρ_b; Ψ′=√(dGM_ba₀)/r; g_A=dGM_b/r²+d^(3/2)√(GM_ba₀)/r","domain":"Historical reduced critical static candidate, d=1+δ>1, saturated phase outside same compact spherical baryon source, normal baryon flux, zero additional scalar monopole flux.","meaning":"Variation of the supplied reduced gradient square and cubic gradient energy forces this exterior response under the stated boundary. The inactive reduced phase instead has g_I=GM_b/r².","example":"At fixed d, the active squared circular speed in this band is a constant plus a Kepler correction. This is a conditional identity, not a fit.","failure":"A nonzero scalar monopole changes the 1/r coefficient; wall or extended mass, unknown phase and writer, unverified full metric action prevent generalization.","source":"Run 720; source-locked historical critical static branch, not later registry flux 003."},{"id":"GR-REF-115","name":"Scoped critical causal-window slope gate","formula":"α=δ/(1+δ); α(α−β_L)/(1−α)≥1, β_L≥0 ⇒ d²−3d+1≥0; d≥(3+√5)/2","domain":"Only the historical simplest active two-derivative unit-vector principal model, d=1+δ>1, metric-cone containment condition supplied by that reduced branch.","meaning":"Maximizing allowable left side over nonnegative β_L yields a necessary lower slope-ratio bound. Positive β_L requires strict inequality at the minimum.","example":"d=2 is a positive-δ static fit but violates this scoped cone bound; d=3 clears the necessary bound.","failure":"Passing is not a proof of stability or covariant completion. This is not a universal bound on SHGD, and no independently classified physical bands are established.","source":"Run 720 scoped algebraic necessary consequence; no target response opened."},{"id":"GR-REF-123","name":"Direct active/inactive exterior regularity","formula":"K=(d−1)GM; J₀=sgn(S)√(a₀|S|), S=dGM+Q; Δg=(K+dJ₀r)/r²; C¹ join iff J₀<0, R=K/(−dJ₀); Δg′(R)=−K/R³≠0","domain":"Historical July 25 reduced static spherical exterior, same constant positive ordinary mass M, d>1, a₀>0, same calibration. Ordinary potential only.","meaning":"Potential integration constants can match values, but equal gradients are impossible for nonnegative S. Negative S admits exactly one equal-force radius; its derivative mismatch rules out a direct C² join. For negative S circular force is positive only for r<GM/|J₀|.","example":"G=1,M=4,d=2,a₀=1,Q=−9 gives R=2, both gradients1, derivatives −3/2 and −1.","failure":"Does not establish coupled field junction conditions, scalar regularity, physical stability, actual wall, or applicability where mass changes.","source":"Run 738, derived from the historical reduced laws GR-REF-113 and GR-REF-116."},{"id":"GR-REF-125","name":"Finite wall integrated equivalent density","formula":"E=r²g/G; E′=4πr²ρ_eff; ∫4πr²ρ_eff dr=E(R_b)−E(R_a); active inner to inactive, S≥0 ⇒ ΔE=−(d−1)M−dJ₀R_a/G<0","domain":"Constant ordinary baryon mass exterior, finite wall with continuous g and derivative, same conditional branch endpoint laws.","meaning":"A smooth wall cannot return a positive active response to Newtonian exterior with everywhere nonnegative equivalent density. For S<0 a negative active endpoint slope is another independent obstruction.","example":"G=1,M=4,d=2,J₀=1,R_a=2,R_b=3: equivalent masses12 and4, integral−8, volume average times4π is −24/19.","failure":"The constraint is on Newtonian-equivalent response, not actual negative mass, NEC, or a covariant wall solution; does not hold with arbitrary varying mass or endpoint law.","source":"Run 738; conventional Poisson flux and exact wall endpoint verification."},{"id":"BM-REF-1201","name":"Signed spin-transfer budget receiver","formula":"J*=GM*²/c; j=χ(M_BH/M*)²; ℓ=(m/M*)(r/r*)(v/c); E=(ℓ_f−ℓ_i)−(j_i−j_f); admit iff 0∈E (closed) or E∩B≠∅ (open)","domain":"Fixed common signed axis and reference M*>0, conventional Kerr endpoints, slow weak-field ring gas, consistent endpoint budget, independent compact boxes unless shared variables explicitly retained. B=(F_ext−ΔL_other)/J*.","meaning":"Conservation forces gas gain to equal BH angular momentum loss plus other net supply. Interval endpoints are exact under the box model; if E lower bound is positive, at least that much additional angular momentum is required. For one unchanged ring and common positive inclination s, calculate D=(m/M*)(r/r*)(u_f−u_i)/s before interval projection.","example":"A ring of 0.01 reference mass at 10⁶ reference gravitational radii changing from rest to v/c=0.001 gains 10 J*. Equal-mass Kerr spin 1→0 supplies 1 J*, leaving 9 J*. Initial v/c=0.0009 instead needs 1 J*. These are synthetic numbers.","failure":"Endpoint feasibility is not dynamical sufficiency; actual mass transfer, other reservoirs, energy, axis, calibration and signed gas distributions matter. Spin reversal is a generous bound, not an asserted possible process. An absent hole has zero J, not a free angular momentum source.","source":"Run 740; conventional signed conservation and Kerr mass-spin bound (Herdeiro and Radu, arXiv:1505.04189); exact box receiver and shared-variable verification."},{"id":"GR-REF-127","name":"Axial symmetry and angular momentum transfer","formula":"ℓ_K=ξ·u; dℓ_K/dτ=u^αu^β∇_(α ξ_β)+ξ·a=ξ·a; ∇_μ(T^{μν}ξ_ν)=0 if ∇_μT^{μν}=0 and T symmetric","domain":"Axial Killing field ξ, test-body proper time and covariant acceleration a; symmetric conserved matter stress for current identity. No stationarity required for the test-body axial identity.","meaning":"Geodesics preserve axial angular momentum even in a time-dependent axisymmetric metric. Pure radial Newtonian force similarly has zero torque. A radial acceleration law alone cannot choose a signed gas rotation or write angular momentum into a sector; flux or torque coupling must be specified.","example":"An initially zero-angular-momentum geodesic remains zero-angular-momentum while its coordinate azimuthal speed can change with the metric. An inward radial force does not by itself impart angular momentum.","failure":"Nonaxisymmetry, matter interactions, pressure/stress, accretion, and boundary flux can transfer or redistribute angular momentum. No global partition claimed for arbitrary nonstationary GR.","source":"Standard Killing-vector contraction and current identity; Run 740 comparison to audited static SHGD laws. Hayward, arXiv:gr-qc/0609008, for dynamical horizon flux context."}];

const historical={d:"1+delta",alpha:"delta/d",C:"(d-delta W^2)/d",R:"delta(1-W^2)(1+W^2+delta)/(d-delta W^2)",Z:"delta+2y",lambdaPerp:"R+y",lambdaParallel:"R+2y",activeMixed:"(Z q-lambda)(alpha q-beta_L)-q=0"};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(n,d=1){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("division by zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const a=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),n=x=>Q(-x[0],x[1]),s=(x,y)=>a(x,n(y)),m=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),v=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0},eq=(x,y)=>cmp(x,y)===0,sq=x=>m(x,x),pow=(x,k)=>{let y=Q(1);for(let i=0;i<k;i++)y=m(y,x);return y},str=x=>x[1]===1n?String(x[0]):x.join("/"),zero=Q(0),one=Q(1),two=Q(2),half=Q(1,2);
let checks=0,rootTests=0,angularTests=0,radialChecks=0,wallGrid=0,wallWitnesses=0;
function ck(x,msg="assert"){checks++;if(!x)throw Error(msg)}
const nonneg=x=>cmp(x,zero)>=0,pos=x=>cmp(x,zero)>0;
function coefficients(Z,L,A,B,G){return {a:m(Z,A),b:a(a(m(Z,B),m(A,L)),G),c:m(L,B)}}
function discriminant(P){return s(sq(P.b),m(Q(4),m(P.a,P.c)))}
function evalF(P,q){return a(s(m(P.a,sq(q)),m(P.b,q)),P.c)}
// Direct exact radical comparisons, independent of the diagonal/product gate.
function upperOracle(P,U){let x=s(m(two,m(P.a,U)),P.b),D=discriminant(P);ck(nonneg(D),"real roots");return nonneg(x)&&cmp(sq(x),D)>=0}
function lowerOracle(P,L){let x=s(P.b,m(two,m(P.a,L))),D=discriminant(P);ck(nonneg(D),"real roots");return nonneg(x)&&cmp(sq(x),D)>=0}
function cap(Z,L,A,B,G,U){if(eq(U,zero))return eq(L,zero)&&eq(B,zero)&&eq(G,zero);let x=s(m(Z,U),L),y=s(m(A,U),B);return nonneg(x)&&nonneg(y)&&cmp(m(x,y),m(G,U))>=0}
function floor(Z,L,A,B,G,F){if(eq(F,zero))return true;let x=s(L,m(Z,F)),y=s(B,m(A,F));return nonneg(x)&&nonneg(y)&&cmp(m(x,y),m(G,F))>=0}
function compare(Z,L,A,B,G,u){let P=coefficients(Z,L,A,B,G),U=cap(Z,L,A,B,G,u),F=floor(Z,L,A,B,G,u);ck(U===upperOracle(P,u),"upper radical");ck(F===lowerOracle(P,u),"lower radical");ck(eq(evalF(P,u),s(m(s(m(Z,u),L),s(m(A,u),B)),m(G,u))),"polynomial");rootTests++;return [U,F]}
function brackets(P){let U=v(P.b,P.a),lo=zero;let high=U;for(let i=0;i<24;i++){let z=v(a(lo,high),two);if(upperOracle(P,z))high=z;else lo=z}let plus=[lo,high];
 let low=zero;high=U;for(let i=0;i<24;i++){let z=v(a(low,high),two);if(lowerOracle(P,z))low=z;else high=z}let minus=[low,high];ck(lowerOracle(P,minus[0])&&upperOracle(P,plus[1]));ck(cmp(minus[0],plus[1])<=0);return {minus:minus.map(str),plus:plus.map(str)}}
function phase(delta,w2){let d=a(one,delta),den=s(d,m(delta,w2)),R=v(m(delta,m(s(one,w2),a(d,w2))),den),gap=v(m(delta,sq(w2)),den);
 ck(eq(s(delta,R),gap),"phase fourth-power");ck(nonneg(R)&&cmp(R,delta)<=0,"regulator");return {d,den,R,gap,alpha:v(delta,d)}}
let seed=7432027;function rand(k){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%k}
function rr(max=8){return Q(rand(max+1),1+rand(5))}
let general=[], stats={general:0,capPass:0,floorPass:0,both:0,zeroMix:0,zeroLambda:0,zeroBeta:0,active:0,activeWindow:0,activeNoWindow:0,radialPossible:0,radialImpossible:0,wall:0,wallPass:0,wallFail:0,activeFalsePass:0,wallStrictInteriorMax:0,wallLimitMax:0,wallEndpointMax:0,wallVanishingOrderFail:0};
for(let j=0;j<240;j++){
 let Z=a(one,rr()),A=a(half,rr()),L=rr(),B=rr(),G=rr(),thresholds=[zero,Q(1,10),half,one,Q(2),rr()],test=thresholds.map(u=>{let z=compare(Z,L,A,B,G,u);stats.capPass+=z[0];stats.floorPass+=z[1];stats.both+=z[0]&&z[1];return {u:str(u),cap:z[0],floor:z[1]}});
 stats.general++;stats.zeroMix+=eq(G,zero);stats.zeroLambda+=eq(L,zero);stats.zeroBeta+=eq(B,zero);general.push({Z:str(Z),lambda:str(L),A:str(A),beta:str(B),gamma2:str(G),test,roots:brackets(coefficients(Z,L,A,B,G))})
}
let active=[],radial=[];
for(let j=0;j<180;j++){
 let delta=Q(1+rand(18),1+rand(6)),alpha=v(delta,a(one,delta)),y=rr(20),beta=v(m(alpha,Q(rand(6))),Q(5)),G=j%4===0?zero:one,Z=a(delta,m(two,y));
 let Bmax=s(alpha,v(G,delta)),possible=nonneg(Bmax),p=cap(Z,m(two,y),alpha,beta,G,one);
 ck(p===(cmp(beta,Bmax)<=0),"active ceiling");ck(possible===cap(Z,m(two,y),alpha,zero,G,one),"existence beta");
 if(eq(G,one))ck(possible===nonneg(s(sq(delta),a(delta,one))),"golden ratio gate");
 stats.active++;stats.activeWindow+=possible;stats.activeNoWindow+=!possible;
 // Increasing lambda expands both roots; compare threshold predicates over angles.
 let tests=[];for(let q of [Q(1,20),Q(1,5),half,one,Q(2)]){
  let last=null,ot=[];for(let z of [zero,Q(1,4),half,Q(3,4),one]){
   let L=m(y,a(one,z)),x=compare(Z,L,alpha,beta,G,q);
   if(last){ck(!x[0]||last[0],"upper nondecreasing");ck(!last[1]||x[1],"lower nondecreasing");angularTests+=2}last=x;ot.push(x)
  }tests.push({q:str(q),angles:ot})
 }
 active.push({delta:str(delta),alpha:str(alpha),y:str(y),beta:str(beta),gamma2:str(G),betaMax:str(Bmax),exists:possible,cap:p,perp:brackets(coefficients(Z,y,alpha,beta,G)),parallel:brackets(coefficients(Z,m(two,y),alpha,beta,G)),tests});
 // Entire-angle lower speed floor in the active branch, including decoupled edge cases.
 for(let ell of [Q(1,20),Q(1,5),Q(1,3),half,Q(3,4)]){
  let b=s(beta,m(alpha,ell)),den=s(one,m(two,ell)),Y=null;
  if(pos(den)&&nonneg(b)&&(pos(b)||eq(G,zero)))Y=v(a(m(ell,delta),pos(b)?v(m(G,ell),b):zero),den);
  if(Y!==null){stats.radialPossible++;for(let t of [zero,v(Y,two),Y,m(two,Y)]){let Zt=a(delta,m(two,t));let actual=compare(Zt,t,alpha,beta,G,ell)[1];ck(actual===(cmp(t,Y)>=0),"radial threshold");radialChecks++}}
  else{stats.radialImpossible++;for(let t of [zero,one,Q(10),Q(1000)]){ck(!compare(a(delta,m(two,t)),t,alpha,beta,G,ell)[1],"radial impossible");radialChecks++}}
  if(Y!==null&&p&&cmp(beta,Bmax)<=0)ck(cmp(Y,zero)>0,"positive radius threshold");
  radial.push({delta:str(delta),alpha:str(alpha),beta:str(beta),gamma2:str(G),ell:str(ell),Ymin:Y===null?null:str(Y)})
 }
}
// Comparison wall family: A=alpha W^2, beta=eta*A, gamma^2=g0^2*(W^2)^k.
// This is not asserted to be the actual constrained SHGD completion.
function wallAt(delta,eta,G0,k,w2,y){let {R,gap,alpha}=phase(delta,w2),Z=a(delta,m(two,y)),A=m(alpha,w2),B=m(eta,A),G=m(G0,pow(w2,k)),L=a(R,m(two,y)),direct=compare(Z,L,A,B,G,one)[0],shortcut=cmp(G,m(gap,s(A,B)))<=0;ck(direct===shortcut,"wall cap");return direct}
function wallBound(delta,eta,k){let d=a(one,delta),alpha=v(delta,d),C=m(m(delta,alpha),s(one,eta));if(k<3)return {maxD:null,point:zero,bound:zero,kind:"order"};
 let j=k-3,u=j===0?zero:v(m(Q(j),d),m(Q(j+1),delta));if(cmp(u,one)>0)u=one;let D=m(pow(u,j),s(d,m(delta,u))),kind=eq(u,zero)?"limit":eq(u,one)?"endpoint":"interior";
 return {maxD:D,point:u,bound:v(C,D),kind}
}
let wall=[];let deltas=[Q(1,2),one,Q(2),Q(3),Q(5,2),Q(6)],etas=[zero,Q(1,4),half,one],gs=[zero,Q(1,4),one,Q(2)];
for(let delta of deltas)for(let eta of etas)for(let k=1;k<=7;k++)for(let G0 of gs){
 let B=wallBound(delta,eta,k),ok=cmp(G0,B.bound)<=0,act=wallAt(delta,eta,G0,k,one,Q(1));
 stats.wall++;stats.wallPass+=ok;stats.wallFail+=!ok;stats.activeFalsePass+=act&&!ok;stats.wallStrictInteriorMax+=B.kind==="interior";stats.wallLimitMax+=B.kind==="limit";stats.wallEndpointMax+=B.kind==="endpoint";stats.wallVanishingOrderFail+=k<3&&!ok;
 let sample=[];for(let j=1;j<=20;j++){let u=Q(j,20);let pass=wallAt(delta,eta,G0,k,u,Q(j,5));if(ok)ck(pass,"global cap");sample.push(pass);wallGrid++}
 let witness=null;if(!ok){let u=B.point;if(eq(u,zero)){u=half;for(let it=0;it<100&&wallAt(delta,eta,G0,k,u,one);it++)u=v(u,two)}
  ck(!wallAt(delta,eta,G0,k,u,one),"counterexample");witness=str(u);wallWitnesses++
 }else if(B.kind!=="order"&&pos(B.point)){ck(wallAt(delta,eta,G0,k,B.point,one),"worst wall point")}
 // Verify derivative maximum of t^(k-3)(d-delta*t) on rational grid.
 if(k>=3){let d=a(one,delta),j=k-3;for(let h=0;h<=40;h++){let u=Q(h,40),f=m(pow(u,j),s(d,m(delta,u)));ck(cmp(f,B.maxD)<=0,"max analytic")}}
 wall.push({delta:str(delta),eta:str(eta),k,gamma0Squared:str(G0),bound:str(B.bound),worst:str(B.point),kind:B.kind,maxD:B.maxD&&str(B.maxD),ok,activePass:act,witness,grid:sample})
}
let control=[];
for(let k=1;k<=5;k++){let B=wallBound(Q(2),zero,k),d=wallAt(Q(2),zero,one,k,Q(1,100),one),e=wallAt(Q(2),zero,one,k,one,one);control.push({k,bound:str(B.bound),point:str(B.point),nearInactive:d,active:e});}
ck(control[0].active&&!control[0].nearInactive);
ck(control[1].active&&!control[1].nearInactive);
ck(control[2].bound==="4/9"&&control[3].bound==="32/27"&&control[3].point==="3/4"&&control[4].bound==="4/3");
// A correctly tuned active cone can still have an arbitrarily slow branch in the outer response.
let D=Q(2),A=Q(2,3),B=Q(1,6),G=one,ys=[one,Q(1,10),Q(1,1000),zero],outer=ys.map(y=>{let z=a(D,m(two,y)),P=coefficients(z,y,A,B,G);ck(cap(z,m(two,y),A,B,G,one));ck(lowerOracle(P,zero));ck(!lowerOracle(P,a(v(y,z),Q(1,10000))));return {y:str(y),upperOnSlow:str(v(y,z)),roots:brackets(P)}});

let exactEdges=[
 {Z:one,L:one,A:one,B:one,G:zero,u:one,want:[true,true]},
 {Z:one,L:zero,A:one,B:zero,G:one,u:zero,want:[false,true]},
 {Z:one,L:zero,A:one,B:zero,G:zero,u:zero,want:[true,true]},
 {Z:Q(2),L:one,A:one,B:half,G:half,u:one,want:[true,false]},
 {Z:Q(2),L:one,A:one,B:half,G:zero,u:half,want:[true,true]},
 {Z:Q(2),L:one,A:one,B:half,G:one,u:one,want:[false,false]}
].map(e=>{let got=compare(e.Z,e.L,e.A,e.B,e.G,e.u);ck(got[0]===e.want[0]&&got[1]===e.want[1],"exact edge");return {Z:str(e.Z),lambda:str(e.L),A:str(e.A),beta:str(e.B),gamma2:str(e.G),u:str(e.u),got}});
let summary={run:743,sourcePins:sourcePins.map(c=>c.id),checks,...stats,rootTests,angularTests,radialChecks,wallGrid,wallWitnesses,control,outer,exactEdges};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,sourcePins,historical,general,active,radial,wall}:summary));
