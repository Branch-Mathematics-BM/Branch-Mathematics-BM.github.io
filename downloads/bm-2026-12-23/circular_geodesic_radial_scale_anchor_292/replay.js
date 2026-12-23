// Run 292: radial-profile inverse anchored by ideal circular geodesic frequency.
const assert=(x,m)=>{if(!x)throw Error(m)};
function state(s,x,f){
 let A=(f===1?1.5:1.875)*s,X=x*x,J=f===1?A*(1-X/3):A*(1-2*X/3+X*X/5);
 let C=X*J,Cp=f===1?A*(2*x-4*x**3/3):A*(2*x-8*x**3/3+6*x**5/5);
 let n=(1-s)**2/(1-C),np=(1-s)**2*Cp/(1-C)**2;
 return {C,Cp,n,np}
}
function signals(s,x,f,E1,E2,lambda){
 let st=state(s,x,f),{C,Cp,n,np}=st;
 let A=n*(1-C)/lambda**2,B=A*n,Ap=(np*(1-C)-n*Cp)/lambda**2,Bp=Ap*n+A*np;
 let z1=A-B/E1**2,z2=A-B/E2**2,zp1=Ap-Bp/E1**2,zp2=Ap-Bp/E2**2;
 assert(z1>0&&z2>0,"radial energies");
 return {...st,z1,z2,zp1,zp2};
}
function radial(s,signal,surface){
 let ns=1-s,ds=surface.z1-surface.z2,R=(signal.z1-signal.z2)/ds,Rp=(signal.zp1-signal.zp2)/ds;
 let a=ns*(signal.z1/R-surface.z1),ap=ns*(signal.zp1/R-signal.z1*Rp/R**2);
 return {R,a,ap};
}
function getomega(x,signal,gamma){assert(signal.np>0&&x*signal.np<2*signal.n,"timelike circle");return Math.sqrt(signal.np/(2*x))/gamma}
function inverseShared(ns,x,r,w){return (Math.sqrt(-r.ap/(2*x*ns**2*w*w))-1)/r.a}
function u(x,r,w){return Math.sqrt(-r.ap/x)/w}
function inverseSeparate(x1,x2,r1,r2,w1,w2,ns){
 let U=u(x1,r1,w1),V=u(x2,r2,w2),q=(V-U)/(r2.a*U-r1.a*V),k=U/(1+r1.a*q);
 return {q,gamma2:k*k*ns*q/2};
}
let summary={families:0,sharedChecks:0,separateChecks:0,recoveredMetricChecks:0,surfaceChecks:0,noiseBoxes:0,noiseUnbounded:0,noiseMayIncludeZero:0,nearRadiusNoiseUnbounded:0,maxSharedRel:0,maxSeparateRel:0,maxGammaRel:0,maxMetricError:0,maxSurfaceError:0,examples:[],byEnergy:{}};
for(let s of [.005,.02,.06,.24,1/3])for(let f of [1,2])for(let [E1,E2] of [[2,1],[1.1,1],[2,1.999]])for(let lambda of [.5,1,3]){
 let ns=1-s,q=lambda**2/ns**3,surf=signals(s,1,f,E1,E2,lambda),rs=radial(s,surf,surf);
 let ws=getomega(1,surf,lambda),predict=Math.sqrt(-rs.ap/(2*ns**2)),err=Math.abs(ws-predict);
 assert(Math.abs(rs.a)<1e-13&&err<1e-8,"surface invariance");summary.surfaceChecks++;summary.maxSurfaceError=Math.max(summary.maxSurfaceError,err);summary.families++;
 let A={},label=E1+"/"+E2,group=summary.byEnergy[label]||(summary.byEnergy[label]={shared:0,separate:0,maxSharedRel:0,maxSeparateRel:0});
 for(let x of [.2,.4,.6,.7,.7001,.8]){
  let v=signals(s,x,f,E1,E2,lambda),r=radial(s,v,surf),w=getomega(x,v,lambda),qh=inverseShared(ns,x,r,w),rel=Math.abs(qh/q-1);
  assert(rel<1e-6&&qh>0,"shared recovery");summary.sharedChecks++;summary.maxSharedRel=Math.max(summary.maxSharedRel,rel);group.shared++;group.maxSharedRel=Math.max(group.maxSharedRel,rel);
  let n=ns/(1+r.a*qh),c=1-ns*r.R*(1+r.a*qh)**2;
  let e=Math.max(Math.abs(n-v.n),Math.abs(c-v.C));assert(e<1e-7,"metric");summary.maxMetricError=Math.max(summary.maxMetricError,e);summary.recoveredMetricChecks++;
  A[x]={v,r,w};
 }
 for(let gamma of [.25,1,4])for(let [x,y] of [[.2,.8],[.4,.6],[.7,1],[.7,.7001]]){
  let v=A[x],w=y===1?{v:surf,r:rs}:A[y],w1=getomega(x,v.v,gamma),w2=getomega(y,w.v,gamma);
  let k=inverseSeparate(x,y,v.r,w.r,w1,w2,ns),rel=Math.abs(k.q/q-1),ge=Math.abs(k.gamma2/gamma**2-1);
  assert(k.q>0&&rel<2e-4&&ge<2e-4,"separate recovery");summary.separateChecks++;summary.maxSeparateRel=Math.max(summary.maxSeparateRel,rel);summary.maxGammaRel=Math.max(summary.maxGammaRel,ge);group.separate++;group.maxSeparateRel=Math.max(group.maxSeparateRel,rel);
  let a=v.r.a,b=w.r.a,rho=u(y,w.r,w2)/u(x,v.r,w1);
  assert(a>b&&a>0,"contrast");
  for(let eta of [1e-6,1e-4,1e-3]){
   let lo=rho*(1-eta)/(1+eta),hi=rho*(1+eta)/(1-eta);
   let denlo=a*lo-b,unbounded=denlo<=0,includeZero=hi>=1;
   summary.noiseBoxes++;if(unbounded){summary.noiseUnbounded++;if(y===.7001)summary.nearRadiusNoiseUnbounded++}
   if(includeZero)summary.noiseMayIncludeZero++;
   // Angular-frequency boxes only, exact measured a and derivatives assumed.
   let qlo=includeZero?0:(1-hi)/(a*hi-b),qhi=unbounded?Infinity:(1-lo)/(a*lo-b);
   assert(k.q>=qlo-1e-8&&k.q<=qhi+1e-8,"ratio range");
  }
  if(s===.24&&f===1&&E1===2&&E2===1&&lambda===1&&gamma===4){summary.examples.push({x,y,trueQ:q,recoveredQ:k.q,trueAngularClockSquared:gamma**2,recoveredAngularClockSquared:k.gamma2,a:v.r.a,b:w.r.a,rho})}
 }
}
console.log(JSON.stringify(summary,null,2));
