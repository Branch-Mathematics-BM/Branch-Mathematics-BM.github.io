"use strict";
const full=process.argv.includes("--full");
const ck=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),z=R(0),num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
const trim=a=>{a=a.slice();while(a.length>1&&!a[a.length-1][0])a.pop();return a};
const P=a=>a.map(x=>R(x)),at=(a,i)=>a[i]||z,plus=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(at(a,i),at(b,i)))),minus=(a,b)=>plus(a,b.map(neg)),scale=(a,r)=>trim(a.map(v=>mul(v,r))),shift=a=>trim([z,...a]),der=a=>trim(a.length===1?[z]:a.slice(1).map((v,i)=>mul(v,R(i+1)))),same=(a,b)=>JSON.stringify(trim(a).map(str))===JSON.stringify(trim(b).map(str)),show=a=>a.map(str);
function times(a,b){let c=Array(a.length+b.length-1).fill(z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return trim(c)}
function ev(a,s){let v=z;for(let i=a.length-1;i>=0;i--)v=add(mul(v,s),a[i]);return v}
function evN(a,s){let v=0;for(let i=a.length-1;i>=0;i--)v=v*s+num(a[i]);return v}
function choose(n,k){let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
// Normalized Gaussian Abel operator, diagonal one in the polynomial basis.
function T(a,l){let mu=[R(1)];for(let i=1;i<a.length;i++)mu.push(div(mul(mu[i-1],R(2*i-1)),mul(R(2),l)));let b=Array(a.length).fill(z);for(let j=0;j<a.length;j++)for(let i=0;i<=j;i++)b[i]=add(b[i],mul(a[j],mul(R(choose(j,i)),mu[j-i])));return trim(b)}
function Ti(a,l){let b=Array(a.length).fill(z),rem=a.slice();for(let j=a.length-1;j>=0;j--){b[j]=at(rem,j);let mon=Array(j+1).fill(z);mon[j]=b[j];rem=minus(rem,T(mon,l))}ck(same(rem,[z]),"triangular Abel inverse");return trim(b)}
const diff=(a,l)=>minus(der(a),scale(a,l));
// D=F+2s(F'-lambda F). Its top coefficient determines F's top coefficient.
function LPsolve(D,l){if(same(D,[z]))return [z];let n=D.length-2;ck(n>=0,"D not compatible");let b=Array(n+1).fill(z),rem=D.slice();for(let i=n;i>=0;i--){b[i]=div(at(rem,i+1),mul(R(-2),l));let mon=Array(i+1).fill(z);mon[i]=b[i];rem=minus(rem,plus(mon,scale(shift(diff(mon,l)),R(2))))}ck(same(rem,[z]),"LP boundary compatibility");return trim(b)}
function unshift(a){ck(!a[0][0],"not divisible by s");return a.length<2?[z]:trim(a.slice(1))}
function simpson(f,b,n=1024){let h=b/n,s=f(0)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(i*h);return s*h/3}
const stats={models:0,projectionIdentities:0,pairReconstructions:0,forceReconstructions:0,abelRoundtrips:0,quadratureChecks:0,quadratureInverseChecks:0,LPBoundaryWitnesses:0,singleChannelWitnesses:0,singleChannelQuadratures:0,finiteSampleContracts:0,finiteSampleEqualities:0,finiteSampleForceDifferences:0,positivityCertificates:0,finiteSampleNumericChecks:0};
const raw={models:[],quad:[],boundary:[],single:[],finite:[]};let maxQuad=0,maxInv=0,maxSingle=0,maxFinite=0;
function near(a,b,tol,label){let e=Math.abs(a-b)/(1+Math.max(Math.abs(a),Math.abs(b)));ck(e<tol,label+" "+e);return e}
for(let l0 of [1,2,3])for(let a of [1,2,4])for(let b of [0,1,3])for(let c of [0,1,2])for(let d of [-2,-1,0,1,2])for(let e of [-1,0,1]){
 const l=R(l0),v=P([a,b,c]),h=P([d,e]),u=plus(v,shift(h)),nu=P([a+1,1]),Q=T(v,l),J=shift(T(h,l)),U=T(u,l),L=minus(U,J),PP=plus(Q,J),F=minus(L,Q),D=minus(L,PP),force=scale(plus(shift(diff(u,l)),shift(h)),R(-2));
 ck(same(J,scale(shift(diff(F,l)),R(-2))),"projection derivative");ck(same(minus(plus(L,PP),Q),U),"radial projection");ck(same(plus(L,PP),T(plus(u,v),l)),"sum");stats.projectionIdentities+=3;
 // Three independent two-channel reconstructions. LQ inversion uses derivative, PQ direct; LP solves ODE.
 const RQ=Ti(Q,l),pairs=[];
 for(const j of [scale(shift(diff(F,l)),R(-2)),minus(PP,Q)]){
  let hh=Ti(unshift(j),l);pairs.push([plus(RQ,shift(hh)),RQ])
 }
 let ff=LPsolve(D,l),qq=minus(L,ff),vv=Ti(qq,l),uu=minus(Ti(plus(L,PP),l),vv);pairs.push([uu,vv]);
 for(const [ur,vr] of pairs){ck(same(ur,u)&&same(vr,v),"pair inverse");stats.pairReconstructions++;let fr=scale(plus(shift(diff(ur,l)),minus(ur,vr)),R(-2));ck(same(fr,force),"Jeans numerator");stats.forceReconstructions++}
 ck(same(Ti(T(nu,l),l),nu)&&same(Ti(U,l),u)&&same(Ti(Q,l),v),"Abel inverse");stats.abelRoundtrips+=3;stats.models++;
 if(full)raw.models.push({l:l0,u:show(u),v:show(v),nu:show(nu),L:show(L),P:show(PP),Q:show(Q),forceNumerator:show(force),pairReconstructions:pairs.map(([ur,vr])=>[show(ur),show(vr)])});
 // Independent direct line-of-sight projection with actual radial/tangential geometric weights.
 if((stats.models-1)%53===0)for(const R0 of [.125,.5,1,2]){
  const s=R0*R0,bound=Math.sqrt(45/l0),norm=Math.sqrt(Math.PI/l0)*Math.exp(-l0*s);
  const real=(p,t)=>Math.exp(-l0*t)*evN(p,t);
  const f=(z,i)=>{let t=s+z*z,up=real(u,t),vp=real(v,t);return 2*(i===0?(up*z*z+vp*s)/t:i===1?(up*s+vp*z*z)/t:vp)};
  let approx=[0,1,2].map(i=>simpson(z=>f(z,i),bound,2048)),exact=[L,PP,Q].map(p=>norm*evN(p,s));
  for(let i=0;i<3;i++){maxQuad=Math.max(maxQuad,near(approx[i],exact[i],2e-9,"projection quad"));stats.quadratureChecks++}
  // Abel inverse from projected derivative in transformed radial coordinate.
  let invs=[U,Q,T(nu,l)].map(f=>simpson(z0=>-2*Math.sqrt(Math.PI/l0)/Math.PI*Math.exp(-l0*(s+z0*z0))*evN(diff(f,l),s+z0*z0),bound,2048));
  let targets=[u,v,nu].map(p=>real(p,s));for(let i=0;i<3;i++){maxInv=Math.max(maxInv,near(invs[i],targets[i],2e-9,"inverse quad"));stats.quadratureInverseChecks++}
  if(full)raw.quad.push({model:stats.models,R:R0,approx,exact,invs,targets});
 }
}
// R^-1 boundary modes: normalized by pi/R, u=(s+eps)r^-2,v=(s-eps)r^-2.
for(let s=1;s<=12;s++)for(let e=-s+1;e<s;e++)if(e){
 const u=R(s+e),v=R(s-e),L=div(add(u,v),R(2)),PP=L,Q=v,C=mul(R(2),v);ck(same([L,PP],P([s,s]))&&C[0]!==2n*BigInt(s),"boundary null");stats.LPBoundaryWitnesses++;if(full)raw.boundary.push({s,e,u:str(u),v:str(v),L:str(L),P:str(PP),Q:str(Q),C:str(C)});
}
// A single-channel null direction h=r² exp(-lambda r²) H(r²);
// W=integral_r^inf h(t)/t dt = exp(-lambda s) polynomial.
function Wpoly(H,l){let out=Array(H.length).fill(z);for(let j=H.length-1;j>=0;j--)out[j]=div(add(at(H,j),mul(R(2*(j+1)),at(out,j+1))),mul(R(2),l));return trim(out)}
for(let l0 of [1,2,3])for(let a of [-2,-1,0,1,2])for(let b of [-1,0,1])if(a||b){
 let l=R(l0),H=P([a,b]),h=shift(H),W=Wpoly(H,l),J=shift(T(H,l)),F=minus(T(h,l),J);ck(same(T(W,l),F),"W projection");
 const dirs=[[minus(h,W),scale(W,R(-1))],[W,minus(W,h)],[h,[z]]];
 for(let i=0;i<3;i++){
  let [u,v]=dirs[i],q=T(v,l),j=shift(T(H,l)),los=minus(T(u,l),j),pr=plus(q,j),all=[los,pr,q],force=scale(plus(shift(diff(u,l)),h),R(-2));
  ck(same(all[i],[z])&&!same(force,[z]),"single channel null and force signal");stats.singleChannelWitnesses++;
  for(let R0 of [.3,1.2]){let s=R0*R0,bound=Math.sqrt(45/l0),fn=z0=>{let t=s+z0*z0,x=Math.exp(-l0*t)*evN(u,t),y=Math.exp(-l0*t)*evN(v,t);return 2*(i===0?(x*z0*z0+y*s)/t:i===1?(x*s+y*z0*z0)/t:y)};let val=simpson(fn,bound);maxSingle=Math.max(maxSingle,near(val,0,2e-9,"single null quad"));stats.singleChannelQuadratures++}
  if(full)raw.single.push({l:l0,H:show(H),channel:i,u:show(u),v:show(v),force:show(force)});
 }
}
// Finite samples: perturb both pressures by a fast Gaussian polynomial, with exact zeros of its Abel transform.
// Base nu=u=v=exp(-s/2). Force C=s(1+epsilon f), f=exp(-s/2) K(s), K=-2(H'-H).
// Bound |exp(-s/2)P(s)| by sum |coef|(2j)^j, using max at s=2j, omitting exp(-j).
function bound(P0){let b=z;for(let j=0;j<P0.length;j++){let a=at(P0,j);b=add(b,mul(a[0]<0n?neg(a):a,R(j===0?1n:BigInt(2*j)**BigInt(j))))}return b}
const grid=[R(1,4),R(1,2),R(1),R(2),R(4),R(9)];
for(let mask=1;mask<(1<<grid.length);mask++){
 let rs=grid.filter((_,i)=>mask>>i&1),G=[R(1)];for(let s of rs)G=times(G,[neg(s),R(1)]);
 let H=Ti(G,R(1)),K=scale(diff(H,R(1)),R(-2)),Kp=diff(K,R(1,2)),mass=plus(scale(K,R(3)),scale(shift(Kp),R(2))),df=plus(K,scale(Kp,R(2)));
 // epsilon strictly bounds all four positivity requirements, including confining-potential density convexity.
 let B=[H,K,mass,df].map(bound).reduce(add,z),eps=div(R(1),mul(R(4),add(R(1),B)));
 ck([H,K,mass,df].every(p=>num(mul(eps,bound(p)))<.25),"positivity bound");stats.positivityCertificates+=4;
 ck(same(T(H,R(1)),G),"finite profile construction");for(let s of rs){ck(!ev(G,s)[0],"sample exact zero");stats.finiteSampleEqualities+=3;let so=num(s),R0=Math.sqrt(so),val=simpson(z0=>2*Math.exp(-(so+z0*z0))*evN(H,so+z0*z0),Math.sqrt(49),2048);maxFinite=Math.max(maxFinite,near(val,0,1e-7,"sample quad"));stats.finiteSampleNumericChecks++}
 let probe=[R(1,3),R(2,3),R(3),R(5),R(7),R(10),R(11),R(12)].find(s=>ev(K,s)[0]);ck(probe,"force not identically zero");stats.finiteSampleForceDifferences++;stats.finiteSampleContracts++;
 if(full)raw.finite.push({samples:rs.map(str),projected:show(G),intrinsic:show(H),forcePerturb:show(K),epsilon:str(eps),bound:str(B),forceProbe:str(probe),forceCoefficient:str(ev(K,probe))});
}
const out={run:528,scope:"General spherical Jeans projected-pressure receiver; exact Gaussian polynomial fixtures, boundary and finite-sampling obstructions",stats,errors:{maxQuad,maxInv,maxSingle,maxFinite},full};
console.log(JSON.stringify(full?{...out,raw}:out));
