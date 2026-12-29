"use strict";
const full=process.argv.includes("--full"), rows=[], totals={exactCases:0,finiteDifferenceCases:0,stable:0,marginal:0,unstable:0,constantCases:0,peakCases:0,controls:0,assertions:0}, err={derivative:0,curvature:0};
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>R(-a[0],a[1]), sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), div=(a,b)=>R(a[0]*b[1],a[1]*b[0]), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], val=a=>Number(a[0])/Number(a[1]), str=a=>a[0]+"/"+a[1], sgn=a=>Math.sign(Number(a[0]));
const one=R(1),two=R(2),three=R(3),zero=R(0);
function ck(c,m){totals.assertions++;if(!c)throw Error(m)}
function root(b,s){let d=Math.sqrt((b-s)**2+4*s);return s>=b?(s-b+d)/2:2*s/(d+b-s)}
const round=x=>Number(x.toPrecision(11));
for(let k of [1,2,3,4])for(let [yn,yd] of [[1,16],[1,8],[1,4],[1,2],[3,4],[1,1],[2,1],[4,1],[8,1]])for(let qn of [0,1,2,3,4]){
  let B=R(k*k,16),t=R(k,4), Y=R(yn,yd),Q=R(qn),S=div(mul(Y,add(B,Y)),add(one,Y)),D=add(add(B,mul(two,Y)),mul(Y,Y)),E=div(mul(add(B,Y),add(one,Y)),D), crit=div(add(mul(three,D),mul(sub(Q,two),mul(add(B,Y),add(one,Y)))),add(one,Y));
  let lo=div(add(one,t),two);
  ck(sgn(sub(E,lo))>=0&&sgn(sub(one,E))>=0,"elasticity range");
  ck(eq(E,lo)===(k===4||eq(Y,t)),"peak exact");
  let K0=add(three,mul(sub(Q,two),E));ck(sgn(sub(K0,one))>=0,"constant stability");
  totals.constantCases++;
  if(qn===0){ck(sgn(sub(sub(two,t),K0))>=0,"point upper");ck(eq(K0,sub(two,t))===(k===4||eq(Y,t)),"point peak");if(eq(Y,t)){ck(eq(S,B),"s=b at transition");totals.peakCases++}}
  for(let [label,V] of k===4?[["constant",zero]]:[["constant",zero],["negative",R(-2)],["below",sub(crit,R(1,8))],["marginal",crit],["above",add(crit,R(1,8))]]){
    let K=sub(K0,div(mul(V,add(one,Y)),D)),Yprime=div(sub(mul(mul(S,sub(Q,two)),add(one,Y)),mul(V,Y)),sub(add(mul(two,Y),B),S)), independent=add(three,div(Yprime,Y));
    ck(eq(K,independent),"implicit derivative");ck(sgn(K)===sgn(sub(crit,V)),"sign gate");
    let reconstructed=sub(div(mul(S,add(one,Y)),Y),Y), betaRecovered=div(mul(sub(K0,K),D),add(one,Y));
    ck(eq(reconstructed,B)&&eq(betaRecovered,V),"inverse receiver");
    totals.exactCases++;totals[sgn(K)>0?"stable":sgn(K)<0?"unstable":"marginal"]++;
    let b=val(B),y=val(Y),s=val(S),q=val(Q),beta=val(V),d=Math.min(b,1-b)/2;
    let h=beta===0?1e-4:Math.min(1e-4,d/(1+Math.abs(beta))*2e-4);
    const bb=r=>beta===0?b:b+d*Math.tanh(beta*(r-1)/d);
    const g=r=>root(bb(r),s*r**(q-2));
    let gm=g(1-h),gp=g(1+h),g0=g(1);
    let slope=(gp-gm)/(2*h),forceDerivative=((gp-y/(1+h)**3)-(gm-y/(1-h)**3))/(2*h);
    // Independent effective potential difference: Simpson integration of g(r) on each side.
    let potPlus=h*(g0+4*g(1+h/2)+gp)/6+y/2*((1+h)**-2-1);
    let potMinus=-h*(g0+4*g(1-h/2)+gm)/6+y/2*((1-h)**-2-1);
    let curvature=(potPlus+potMinus)/(h*h);
    let ed=Math.abs(slope-val(Yprime))/(1+Math.abs(val(Yprime))),ec=Math.abs(forceDerivative-y*val(K))/(1+Math.abs(y*val(K)));
    // Potential second difference becomes ill-conditioned at tiny h: independently use fixed larger h only for modest ramp gradients.
    ck(Math.abs(g0-y)<1e-11*(1+y),"force root");
    ck(ed<3e-6&&ec<3e-6,"finite difference");
    err.derivative=Math.max(err.derivative,ed);err.curvature=Math.max(err.curvature,ec);
    if(h>=2e-5){ck(Math.abs(curvature-y*val(K))/(1+Math.abs(y*val(K)))<1e-4,"effective potential second difference");totals.controls++}
    totals.finiteDifferenceCases++;
    rows.push({kind:"trial",b:str(B),y:str(Y),s:str(S),q:qn,beta:str(V),label,E:str(E),K:str(K),threshold:str(crit),yp:str(Yprime),h:round(h),slope:round(slope),radialCurvature:round(forceDerivative),potentialCurvature:h>=2e-5?round(curvature):null,sign:sgn(K)});
  }
}
for(let p of [-2,-1,0,1,2])for(let a of [.25,1,4]){let h=1e-4,g=r=>a*r**p,F=r=>g(r)-a/r**3,finite=(F(1+h)-F(1-h))/(2*h)/a;ck(Math.abs(finite-(p+3))<1e-6,"standard power force");totals.controls++;rows.push({kind:"standard",p,a,K:p+3,finite:round(finite)})}
console.log(JSON.stringify({run:566,totals,maxScaledErrors:{derivative:round(err.derivative),curvature:round(err.curvature)},rawRows:rows.length,...(full?{rows}:{})}));
