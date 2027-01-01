"use strict";
// Run 738. All fixtures synthetic; historical reduced scalar action, not observed gravity.
// Exact rational arithmetic. G is retained explicitly; no numerical pi is used.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero divisor");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const plus=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,eq=(a,b)=>!sg(sub(a,b)),min=(a,b)=>sg(sub(a,b))<=0?a:b,abs=a=>sg(a)<0?neg(a):a,sq=a=>mul(a,a),cube=a=>mul(sq(a),a),sum=a=>a.reduce(plus,F(0)),P=(...a)=>a.reduce(mul,F(1)),str=a=>a[0]+"/"+a[1],fmt=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():Array.isArray(v)&&v.length===2&&v.every(z=>typeof z==="bigint")?str(v):v));
let S={assertions:0,exteriors:0,directRadii:0,directC1:0,directC2:0,nonnegativeS:0,negativeS:0,positiveCircularForceAtJoin:0,negativeBranchZeroForce:0,distributionChecks:0,variableMass:0,variableC2:0,wallContracts:0,wallC2:0,wallMonotone:0,wallNegativeIntegrated:0,wallNegativeSlope:0,wallPositiveIntegralButNonmonotone:0,variableWitnesses:0,wallSegments:0,wallDensitySamples:0,reverseMonotone:0};
function ck(t,m){S.assertions++;if(!t)throw Error(m)}
// Independent forward-mode dual derivative using product and inverse rules.
const D=(v,p=F(0))=>[v,p],da=(a,b)=>D(plus(a[0],b[0]),plus(a[1],b[1])),dm=(a,b)=>D(mul(a[0],b[0]),plus(mul(a[1],b[0]),mul(a[0],b[1]))),di=a=>D(div(F(1),a[0]),neg(div(a[1],sq(a[0])))),dd=(a,b)=>dm(a,di(b));
function evalLaw(d,G,M,Q,a0,J0,r,Mp=F(0)){
  let B=mul(G,M),Bprime=mul(G,Mp),U=plus(mul(d,B),Q); // J0 signed square root
  ck(eq(mul(J0,abs(J0)),mul(a0,U)),"signed flux");
  let ga=plus(div(mul(d,B),sq(r)),div(mul(d,J0),r)),gi=div(B,sq(r));
  let Hp=sg(J0)?div(P(a0,d,Bprime),mul(F(2),abs(J0))):F(0);
  if(!sg(J0))ck(!sg(Mp),"constant zero branch only in derivative test");
  let gap= sub(ga,gi),ap=plus(mul(d,sub(div(Bprime,sq(r)),div(mul(F(2),B),cube(r)))),mul(d,sub(div(Hp,r),div(J0,sq(r))))),ip=sub(div(Bprime,sq(r)),div(mul(F(2),B),cube(r)));
  let R=D(r,F(1)),BT=D(B,Bprime),HT=D(J0,Hp),i=dd(BT,dm(R,R)),a=dm(D(d),da(i,dd(HT,R)));
  ck(eq(a[0],ga)&&eq(i[0],gi)&&eq(a[1],ap)&&eq(i[1],ip),"dual derivative");
  let Ea=div(P(sq(r),ga),G),Ei=div(P(sq(r),gi),G),Eap=div(plus(P(F(2),r,ga),P(sq(r),ap)),G),Eip=div(plus(P(F(2),r,gi),P(sq(r),ip)),G);
  ck(eq(Ea,plus(mul(d,M),div(P(d,J0,r),G)))&&eq(Ei,M),"effective mass");
  ck(eq(Eap,plus(mul(d,Mp),div(P(d,plus(J0,mul(r,Hp))),G)))&&eq(Eip,Mp),"effective slope");
  return {ga,gi,ap,ip,gap,Ea,Ei,Eap,Eip};
}
let exteriors=[],walls=[],variables=[],controls=[];
function wall(d,G,M,Q,a0,J0,Ra,Rb,ai){
  let l=evalLaw(d,G,M,Q,a0,J0,Ra),u=evalLaw(d,G,M,Q,a0,J0,Rb),y0=ai?l.Ea:l.Ei,y1=ai?u.Ei:u.Ea,s0=ai?l.Eap:l.Eip,s1=ai?u.Eip:u.Eap,W=sub(Rb,Ra),delta=sub(y1,y0);
  S.wallContracts++;
  let can=sg(s0)>=0&&sg(s1)>=0&&(sg(delta)>0||(!sg(delta)&&!sg(s0)&&!sg(s1)));
  let expected=!ai&&sg(J0)>=0; // d>1, M>0, J0>=0 gives active outer greater; J0<0 gives negative slope at an active endpoint.
  ck(can===expected,"monotone wall criterion");
  if(can){S.wallMonotone++;if(!ai)S.reverseMonotone++}
  if(sg(delta)<0)S.wallNegativeIntegrated++;
  if(sg(s0)<0||sg(s1)<0)S.wallNegativeSlope++;
  if(sg(delta)>0&&!can)S.wallPositiveIntegralButNonmonotone++;
  if(ai&&sg(J0)>=0)ck(sg(delta)<0,"positive halo return deficit");
  // Explicit C1 effective mass: continuous piecewise-linear slope, exact signed integral.
  // When monotonic is possible, choose short end ramps so the plateau remains nonnegative.
  let e=div(W,F(4));
  if(can&&sg(delta)>0)e=min(e,div(delta,plus(plus(s0,s1),F(1))));
  let h=div(sub(delta,div(P(e,plus(s0,s1)),F(2))),sub(W,e));
  if(can)ck(sg(h)>=0,"constructive nonnegative middle");
  let lengths=[e,sub(W,mul(F(2),e)),e],endSlopes=[s0,h,h,s1],r=Ra,y=y0,samples=[],increments=[];
  for(let k=0;k<3;k++){
    let len=lengths[k],a=endSlopes[k],b=endSlopes[k+1],slope=div(sub(b,a),len);
    ck(sg(len)>0,"segment length");
    let increment=div(P(len,plus(a,b)),F(2));increments.push(increment);
    for(let j=0;j<=4;j++){
      let t=P(len,F(j,4)),rad=plus(r,t),E=plus(y,plus(mul(a,t),div(P(slope,sq(t)),F(2)))),Ep=plus(a,mul(slope,t)),g=div(mul(G,E),sq(rad)),gp=mul(G,sub(div(Ep,sq(rad)),div(mul(F(2),E),cube(rad))));
      let dE=da(D(y),da(dm(D(a),D(t,F(1))),dm(D(div(slope,F(2))),dm(D(t,F(1)),D(t,F(1)))))),gD=dd(dm(D(G),dE),dm(D(rad,F(1)),D(rad,F(1))));
      ck(eq(dE[0],E)&&eq(dE[1],Ep)&&eq(gD[0],g)&&eq(gD[1],gp),"wall independent derivative");
      ck(eq(div(plus(P(sq(rad),gp),P(F(2),rad,g)),G),Ep),"Poisson derivative");
      if(can)ck(sg(Ep)>=0,"nonnegative wall slope");
      samples.push({k,j,rad,E,Ep,g,gp});S.wallDensitySamples++;
    }
    y=plus(y,increment);r=plus(r,len);S.wallSegments++;
  }
  ck(eq(y,y1)&&eq(r,Rb)&&eq(sum(increments),delta),"exact integrated shell equivalent mass");
  let first=samples[0],last=samples.at(-1);
  ck(eq(first.g,ai?l.ga:l.gi)&&eq(first.gp,ai?l.ap:l.ip)&&eq(last.g,ai?u.gi:u.ga)&&eq(last.gp,ai?u.ip:u.ap),"C2 potential joins");
  for(let k=1;k<3;k++)ck(eq(samples[5*k-1].g,samples[5*k].g)&&eq(samples[5*k-1].gp,samples[5*k].gp),"interior C2 join");
  let negative=samples.some(x=>sg(x.Ep)<0);
  if(sg(delta)<0||sg(s0)<0||sg(s1)<0)ck(negative,"negative slope witness in piecewise-linear profile");
  ck(can===!negative,"endpoint/plateau signs exact for this construction");S.wallC2++;
  // Average of 4 pi times equivalent density over a spherical shell = 3 DeltaM/(Rb^3-Ra^3).
  let avg=div(mul(F(3),delta),sub(cube(Rb),cube(Ra)));
  return {Ra,Rb,ai,y0,y1,s0,s1,delta,avg,can,e,h,increments,samples};
}
for(let d of [F(3,2),F(2),F(3),F(7,2)])for(let G of [F(1),F(2,3)])for(let M of [F(1),F(3),F(8,5)])for(let a0 of [F(1,2),F(2),F(5)])for(let J0 of [F(-3,2),F(-1,3),F(0),F(1,2),F(2)]){
  S.exteriors++;let B=mul(G,M),U=div(mul(J0,abs(J0)),a0),Q=sub(U,mul(d,B)),K=mul(sub(d,F(1)),B),negative=sg(J0)<0;
  if(negative)S.negativeS++;else S.nonnegativeS++;
  let Rstar=negative?div(K,neg(mul(d,J0))):null;
  let rs=[F(1,5),F(1),F(4)];if(negative)rs.push(div(Rstar,F(2)),Rstar,mul(F(2),Rstar));
  let cases=[];
  for(let r of rs){
    let v=evalLaw(d,G,M,Q,a0,J0,r),closed=div(plus(K,P(d,J0,r)),sq(r));ck(eq(v.gap,closed),"direct difference");
    let C1=!sg(v.gap),C2=C1&&eq(v.ap,v.ip);ck(C1===(negative&&eq(r,Rstar)),"C1 gate");ck(!C2,"no direct C2");
    S.directRadii++;if(C1){S.directC1++;ck(eq(sub(v.ap,v.ip),neg(div(K,cube(r)))),"derivative jump at equal force");ck(sg(v.ga)>0,"positive circular force at join");S.positiveCircularForceAtJoin++}if(C2)S.directC2++;
    // Distribution integrates 4 pi r^2 rho: shell mass R^2 [g]/G.
    let a=div(r,F(2)),b=mul(F(3,2),r),vl=evalLaw(d,G,M,Q,a0,J0,a),vu=evalLaw(d,G,M,Q,a0,J0,b);
    for(let ai of [true,false]){
      let inner=ai?v.Ea:v.Ei,outer=ai?v.Ei:v.Ea,jump=ai?neg(v.gap):v.gap,shell=div(P(sq(r),jump),G);
      let left=ai?sub(inner,vl.Ea):sub(inner,vl.Ei),right=ai?sub(vu.Ei,outer):sub(vu.Ea,outer);
      let total=ai?sub(vu.Ei,vl.Ea):sub(vu.Ea,vl.Ei);
      ck(eq(shell,sub(outer,inner))&&eq(sum([left,shell,right]),total),"distribution flux identity");
      if(!negative&&ai)ck(sg(shell)<0,"positive active inner shell");
      S.distributionChecks++;
    }
    cases.push({r,...v,C1,C2});
  }
  if(negative){
    let forcezero=div(B,neg(J0));ck(eq(evalLaw(d,G,M,Q,a0,J0,forcezero).ga,F(0))&&sg(evalLaw(d,G,M,Q,a0,J0,mul(F(2),forcezero)).ga)<0,"negative branch finite circular force limit");S.negativeBranchZeroForce++;
    // Hypothetical differentiable common mass at boundary; no interior applicability asserted.
    let eta0=div(mul(F(2),abs(U)),plus(mul(F(2),abs(U)),mul(d,B)));
    ck(sg(eta0)>0&&sg(sub(F(1),eta0))>0,"required elasticity range");
    for(let eta of [F(0),eta0,F(1),F(1,2),mul(F(2),eta0)]){
      let Mp=div(mul(eta,M),Rstar),v=evalLaw(d,G,M,Q,a0,J0,Rstar,Mp),f=mul(div(K,cube(Rstar)),sub(mul(eta,plus(F(1),div(mul(d,B),mul(F(2),abs(U))))),F(1)));
      ck(!sg(v.gap)&&eq(sub(v.ap,v.ip),f),"variable mass derivative");
      ck(eq(v.ap,v.ip)===eq(eta,eta0),"variable C2 iff elasticity");S.variableMass++;if(eq(v.ap,v.ip)){
        S.variableC2++;
        let Jp=div(P(a0,d,G,Mp),mul(F(2),abs(J0)));
        let step=min(div(Rstar,F(4)),min(div(abs(J0),mul(F(4),Jp)),div(M, mul(F(4),Mp))));
        for(let sign of [-1,1]){
          let rr=plus(Rstar,mul(F(sign),step)),JJ=plus(J0,P(F(sign),Jp,step)),MM=div(sub(neg(div(sq(JJ),a0)),Q),mul(d,G)),MMp=neg(div(P(F(2),JJ,Jp),P(a0,d,G)));
          ck(sg(rr)>0&&sg(JJ)<0&&sg(MM)>0&&sg(MMp)>0,"local smooth positive mass witness");
          let w=evalLaw(d,G,MM,Q,a0,JJ,rr,MMp);
          ck(eq(w.Eap,plus(mul(d,MMp),div(P(d,plus(JJ,mul(rr,Jp))),G))),"local polynomial continuation slope");
          S.variableWitnesses++;
        }
      }variables.push({d,G,M,a0,J0,Q,Rstar,eta,eta0,Mp,g:v.ga,gapDerivative:f});
    }
  }
  let Ra=negative?div(Rstar,F(2)):F(1),Rb=mul(F(3,2),Ra);
  for(let ai of [true,false])walls.push({...wall(d,G,M,Q,a0,J0,Ra,Rb,ai),d,G,M,Q,a0,J0});
  if(negative)for(let endpoints of [[Rstar,mul(F(3,2),Rstar)],[mul(F(2),Rstar),mul(F(3),Rstar)]])for(let ai of [true,false])walls.push({...wall(d,G,M,Q,a0,J0,endpoints[0],endpoints[1],ai),d,G,M,Q,a0,J0});
  exteriors.push({d,G,M,a0,J0,Q,U,Rstar,cases});
}
// Compact exact worked controls.
for(let J0 of [F(1),F(0),F(-1)]){
 let d=F(2),G=F(1),M=F(4),a0=F(1),Q=sub(mul(J0,abs(J0)),F(8)),R=F(2),v=evalLaw(d,G,M,Q,a0,J0,R);
 controls.push({J0,Q,R,...v,wallOut:wall(d,G,M,Q,a0,J0,F(2),F(3),true),wallIn:wall(d,G,M,Q,a0,J0,F(2),F(3),false)});
}
ck(eq(controls[2].gap,F(0))&&eq(sub(controls[2].ap,controls[2].ip),F(-1,2)),"negative direct example");
ck(eq(controls[0].wallOut.delta,F(-8))&&eq(controls[0].wallOut.avg,F(-24,19)),"positive wall deficit example");
let selected=controls.map(({J0,Q,R,ga,gi,ap,ip,wallOut,wallIn})=>({J0,Q,R,ga,gi,ap,ip,out:{delta:wallOut.delta,avg:wallOut.avg,monotone:wallOut.can},in:{delta:wallIn.delta,avg:wallIn.avg,monotone:wallIn.can}}));
let result={run:738,source:{runs:[720,726,732],historicalReduced:true,observed:false},summary:S,selected};
if(process.argv.includes("--full"))Object.assign(result,{exteriors,walls,variables,controls});
console.log(JSON.stringify(fmt(result)));
