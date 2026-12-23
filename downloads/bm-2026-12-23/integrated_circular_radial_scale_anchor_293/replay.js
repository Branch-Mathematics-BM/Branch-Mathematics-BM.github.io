// Run 293: integrated circular-frequency anchoring, no radial derivatives supplied.
const assert=(v,m)=>{if(!v)throw Error(m)};
function state(s,x,f){
 let A=(f===1?1.5:1.875)*s,X=x*x,J=f===1?A*(1-X/3):A*(1-2*X/3+X*X/5);
 let C=X*J,Cp=f===1?A*(2*x-4*x**3/3):A*(2*x-8*x**3/3+6*x**5/5),n=(1-s)**2/(1-C),np=(1-s)**2*Cp/(1-C)**2;
 return {C,n,np}
}
function measurement(s,x,f,E1,E2,lambda){
 let v=state(s,x,f),A=v.n*(1-v.C)/lambda**2,B=A*v.n;
 return {z1:A-B/E1**2,z2:A-B/E2**2,...v};
}
function radialA(s,p,surf){
 let R=(p.z1-p.z2)/(surf.z1-surf.z2),a=(1-s)*(p.z1/R-surf.z1);
 return {R,a}
}
function integral(s,f,x,y,gamma){
 let a=state(s,x,f),b=state(s,y,f);return (b.n-a.n)/(2*gamma**2);
}
function simpson(s,f,x,y,gamma,N){
 let v=0,step=(y-x)/N;
 for(let i=0;i<=N;i++){
  let z=x+i*step,p=state(s,z,f);assert(z*p.np<2*p.n&&p.np>0,"timelike");
  // independently calculate frequency from circular geodesic, integrate x*w².
  let omega=Math.sqrt(p.np/(2*z))/gamma;
  v+=(i===0||i===N?1:i%2?4:2)*z*omega**2;
 }return v*step/3
}
function same(ns,a,b,I){
 let c=a+b,d=a*b,t=(a-b)/(2*ns*ns*I)-1;
 // Positive root of d*q²+c*q=t, stable when quadratic coefficient vanishes.
 return 2*t/(c+Math.sqrt(c*c+4*d*t));
}
function separate(ns,a,b,c,I,J){
 let r=(I/(a-b))/(J/(b-c)),q=(1-r)/(a*r-c);
 return {r,q,gamma2:ns*q*(a-b)/(2*I*(1+a*q)*(1+b*q))}
}
let stats={families:0,sameChecks:0,separateChecks:0,metricChecks:0,noiseBoxes:0,angularOnlyUnbounded:0,zeroInfimum:0,maxSameRelative:0,maxSeparateRelative:0,maxGammaRelative:0,worstSeparate:null,maxMetricAbsolute:0,quadrature:{},examples:[]};
for(let N of [8,32,128])stats.quadrature[N]={same:0,separate:0,maxSameRelative:0,maxSeparateRelative:0,maxIntegralRelative:0,invalidAnchor:0};
for(let s of [.005,.02,.06,.24,1/3])for(let f of [1,2])for(let [E1,E2] of [[2,1],[1.1,1],[2,1.999]])for(let lambda of [.5,1,3]){
 let ns=1-s,trueQ=lambda**2/ns**3,surf=measurement(s,1,f,E1,E2,lambda);stats.families++;
 const R=x=>radialA(s,measurement(s,x,f,E1,E2,lambda),surf);
 for(let [x,y] of [[.2,.8],[.7,1],[.7,.701]]){
  let a=R(x),b=R(y),I=integral(s,f,x,y,lambda),q=same(ns,a.a,b.a,I),rel=Math.abs(q/trueQ-1);
  assert(q>0&&rel<.001,"same");stats.sameChecks++;stats.maxSameRelative=Math.max(stats.maxSameRelative,rel);
  let n=ns/(1+a.a*q),C=1-ns*a.R*(1+a.a*q)**2,v=state(s,x,f),err=Math.max(Math.abs(n-v.n),Math.abs(C-v.C));
  assert(err<1e-6,"metric");stats.metricChecks++;stats.maxMetricAbsolute=Math.max(stats.maxMetricAbsolute,err);
  for(let N of [8,32,128]){
   let Q=stats.quadrature[N],I2=simpson(s,f,x,y,lambda,N),q2=same(ns,a.a,b.a,I2);Q.same++;Q.maxIntegralRelative=Math.max(Q.maxIntegralRelative,Math.abs(I2/I-1));
   if(!(q2>0&&Number.isFinite(q2)))Q.invalidAnchor++;else Q.maxSameRelative=Math.max(Q.maxSameRelative,Math.abs(q2/trueQ-1));
  }
 }
 for(let gamma of [.25,1,4])for(let [x,y,z] of [[.2,.5,.8],[.2,.6,1],[.7,.701,.702]]){
  let a=R(x).a,b=R(y).a,c=R(z).a,I=integral(s,f,x,y,gamma),J=integral(s,f,y,z,gamma),r=separate(ns,a,b,c,I,J);
  let rel=Math.abs(r.q/trueQ-1),ge=Math.abs(r.gamma2/gamma**2-1);assert(r.q>0&&rel<.01&&ge<.01,"separate");stats.separateChecks++;if(rel>stats.maxSeparateRelative){stats.maxSeparateRelative=rel;stats.worstSeparate={s,f,E1,E2,lambda,gamma,x,y,z,trueQ,recoveredQ:r.q,rel};}stats.maxGammaRelative=Math.max(stats.maxGammaRelative,ge);
  for(let eta of [1e-6,1e-4,1e-3,1e-2]){
   let lo=(I*(1-eta)/(a-b))/(J*(1+eta)/(b-c)),hi=(I*(1+eta)/(a-b))/(J*(1-eta)/(b-c));
   let inf=lo<=c/a,zero=hi>=1,qlo=zero?0:(1-hi)/(a*hi-c),qhi=inf?Infinity:(1-lo)/(a*lo-c);
   assert(r.q>=qlo-1e-8&&r.q<=qhi+1e-8,"noise ratio");stats.noiseBoxes++;if(inf)stats.angularOnlyUnbounded++;if(zero)stats.zeroInfimum++;
  }
  for(let N of [8,32,128]){
   let Q=stats.quadrature[N],I2=simpson(s,f,x,y,gamma,N),J2=simpson(s,f,y,z,gamma,N),rr=separate(ns,a,b,c,I2,J2);Q.separate++;
   Q.maxIntegralRelative=Math.max(Q.maxIntegralRelative,Math.abs(I2/I-1),Math.abs(J2/J-1));
   if(!(rr.q>0&&rr.gamma2>0&&Number.isFinite(rr.q)))Q.invalidAnchor++;else Q.maxSeparateRelative=Math.max(Q.maxSeparateRelative,Math.abs(rr.q/trueQ-1));
  }
  if(s===.24&&f===1&&E1===2&&E2===1&&lambda===1&&gamma===4)stats.examples.push({x,y,z,a,b,c,I,J,trueQ,recoveredQ:r.q,recoveredAngularClockSquared:r.gamma2,rho:r.r});
 }
}
console.log(JSON.stringify(stats,null,2));
