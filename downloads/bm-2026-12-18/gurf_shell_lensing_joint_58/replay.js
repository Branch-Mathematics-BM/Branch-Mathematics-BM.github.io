'use strict';
const cap=(b,x)=>{const y=(b*x)**2;return y/(1+Math.sqrt(1-y));};
function integral(R,b){
  const lo=Math.sqrt(R*R-b*b), hi=100*R, n=40000,h=(hi-lo)/n;
  let s=0;
  for(let i=0;i<=n;i++){const z=lo+i*h;s+=(i===0||i===n?1:i%2?4:2)*b/Math.hypot(b,z)**3;}
  const u=Math.hypot(b,hi);
  return 2*h*s/3+2*b/(u*(u+hi));
}
let maxIntegralError=0, integralChecks=0;
for(const R of [2,3,5,6,10])for(const b of [.125,.25,.5,.75,1]){
  maxIntegralError=Math.max(maxIntegralError,Math.abs(integral(R,b)-2*cap(b,1/R)/b));integralChecks++;
}
if(maxIntegralError>5e-11)throw Error('quadrature');
const f2=(b,x)=>b*b/(1-(b*x)**2)**1.5;
let tested=0, maxSlabViolation=0, maxScalarViolation=0;
for(const a of [.1,.2,.3])for(const d of [.5,.65,.8])
for(const b of [.13,.25,.4])for(const B of [.5,.72,1])
for(let i=0;i<=6;i++)for(let j=0;j<=6;j++)for(let k=0;k<=6;k++)
for(const w of [[1,1,1],[1,2,4],[5,1,2]]) {
  const x=[i,j,k].map(i=>a+(d-a)*i/6), W=w.reduce((p,q)=>p+q);
  const avg=F=>x.reduce((s,v,l)=>s+w[l]*F(v),0)/W, m=avg(v=>v);
  const J=c=>{
    const low=cap(c,m),high=(cap(c,a)*(d-m)+cap(c,d)*(m-a))/(d-a),y=avg(v=>cap(c,v));
    maxScalarViolation=Math.max(maxScalarViolation,low-y,y-high);return y-low;
  };
  const j1=J(b),j2=J(B);
  maxSlabViolation=Math.max(maxSlabViolation,j1*f2(B,a)/f2(b,a)-j2,j2-j1*f2(B,d)/f2(b,d));tested++;
}
if(Math.max(maxScalarViolation,maxSlabViolation)>1e-13)throw Error('bounds');
// Approach each universal slope bound via symmetric local two-shell laws.
const a=.2,d=.8,b=.4,B=1, near=[];
for(const h of [.01,.001,.0001]){
  const gap=(c,m)=>(cap(c,m-h)+cap(c,m+h))/2-cap(c,m);
  near.push({h,nearA:gap(B,a+h)/gap(b,a+h),nearD:gap(B,d-h)/gap(b,d-h)});
}
const one=cap(1,1/3),split=(cap(1,1/2)+cap(1,1/6))/2;
console.log(JSON.stringify({integralChecks,integrandEvaluations:integralChecks*40001,maxIntegralError,tested,maxScalarViolation,maxSlabViolation,shellFixture:{one,split,ratio:split/one,meanInverseRadius:1/3},curvatureSlab:{lower:f2(B,a)/f2(b,a),upper:f2(B,d)/f2(b,d),near}},null,2));
