// Run 299: first-order sharp endpoint expansion for fixed evidence proportion.
const assert=(v,m)=>{if(!v)throw Error(m)};
function model(mu,nu,p){
 let a=(mu-nu)/(1-mu),V=nu-mu*mu;
 const U=t=>mu+V/(mu-t),Up=t=>V/(mu-t)**2,ell=x=>p*Math.log(x)+(1-p)*Math.log1p(-x),ellp=x=>(p-x)/(x*(1-x));
 const gap=t=>t<=0?Infinity:t>=a?-Infinity:ell(U(t))-ell(t);
 function level(target){let lo=0,hi=a;for(let i=0;i<90;i++){let t=(lo+hi)/2;if(gap(t)>target)lo=t;else hi=t;}return (lo+hi)/2}
 let t0=level(0),u0=U(t0),uprime=Up(t0),gp=ellp(u0)*uprime-ellp(t0),c=-gp,D=u0-t0;
 assert(c>0&&t0<p&&p<u0,"crossover");
 function posterior(t,N){
  let u=U(t),up=Up(t),g=gap(t),h=2*Math.log(mu-t)-Math.log(V),z=h+N*g;
  let lo,hi;if(z>=0){let e=Math.exp(-z);lo=e/(1+e);hi=1/(1+e)}else{let e=Math.exp(z);hi=e/(1+e);lo=1/(1+e);}
  let deriv=lo+up*hi+(u-t)*lo*hi*(-2/(mu-t)+N*(ellp(u)*up-ellp(t)));
  return {t,u,lo,hi,r:t*lo+u*hi,deriv};
 }
 function station(N,upper){
  let l=upper?level(4*Math.log(N)/N):t0,h=upper?t0:level(-4*Math.log(N)/N);
  // Bisection finds the near-crossover stationary point for this fixture.
  let L=posterior(l,N).deriv,H=posterior(h,N).deriv;
  if(upper)assert(L>0&&H<0,"upper bracket");else assert(L<0&&H>0,"lower bracket");
  for(let i=0;i<90;i++){
   let t=(l+h)/2,v=posterior(t,N).deriv;
   if(upper?v>0:v<0)l=t;else h=t;
  }return posterior((l+h)/2,N)
 }
 return {t0,u0,uprime,c,D,posterior,station,level,V}
}
let NS=[256,1024,4096,16384,65536,262144],summary={models:0,stationaryWitnesses:0,witnessComparisons:0,byN:{},example:[]};
for(let N of NS)summary.byN[N]={cases:0,maxUpperCentered:0,maxLowerCentered:0,meanUpperCentered:0,meanLowerCentered:0,maxUpperOddsError:0,maxLowerOddsError:0,maxRelativeUpperGapError:0,maxRelativeLowerGapError:0,maxStationarity:0};
for(let mu of [.25,.5,.75])for(let f of [.1,.4,.8])for(let p of [.25,.5,.75]){
 let nu=mu*mu+f*mu*(1-mu),z=model(mu,nu,p);summary.models++;
 let {t0,u0,c,D,uprime,V}=z,KU=uprime/(D*c),KL=1/(D*c);
 for(let N of NS){
  let U=z.station(N,true),L=z.station(N,false),r=summary.byN[N];
  // Stable endpoint gaps, avoiding subtraction of nearly equal posterior means.
  let gu=V*(t0-U.t)/((mu-t0)*(mu-U.t))+(U.u-U.t)*U.lo,gl=L.t-t0+(L.u-L.t)*L.hi;
  let uconst=Math.log(D*c),lconst=Math.log(D*c/uprime);
  let pu=(uprime/c)*(Math.log(N)+1+uconst)/N,pl=(1/c)*(Math.log(N)+1+lconst)/N;
  assert(gu>0&&gl>0&&pu>0&&pl>0&&U.t<t0&&L.t>t0,"gap");
  let uc=N*c*gu/uprime-Math.log(N)-1-uconst,lc=N*c*gl-Math.log(N)-1-lconst;
  r.cases++;r.maxUpperCentered=Math.max(r.maxUpperCentered,Math.abs(uc));r.maxLowerCentered=Math.max(r.maxLowerCentered,Math.abs(lc));r.meanUpperCentered+=Math.abs(uc);r.meanLowerCentered+=Math.abs(lc);
  r.maxUpperOddsError=Math.max(r.maxUpperOddsError,Math.abs(N*U.lo/KU-1));r.maxLowerOddsError=Math.max(r.maxLowerOddsError,Math.abs(N*L.hi/KL-1));
  r.maxRelativeUpperGapError=Math.max(r.maxRelativeUpperGapError,Math.abs(gu/pu-1));r.maxRelativeLowerGapError=Math.max(r.maxRelativeLowerGapError,Math.abs(gl/pl-1));
  r.maxStationarity=Math.max(r.maxStationarity,Math.abs(U.deriv),Math.abs(L.deriv));
  let u=z.posterior(z.level(Math.log(N)/N),N),l=z.posterior(z.level(-Math.log(N)/N),N);
  assert(U.r>=u.r-1e-10&&L.r<=l.r+1e-10,"compare constructive witnesses");summary.witnessComparisons+=2;summary.stationaryWitnesses+=2;
  if(mu===.5&&f===.4&&p===.5)summary.example.push({N,t0,u0,upper:U.r,lower:L.r,upperGap:gu,lowerGap:gl,predictedUpperGap:pu,predictedLowerGap:pl,upperCentered:uc,lowerCentered:lc})
 }
}
for(let N of NS){let r=summary.byN[N];r.meanUpperCentered/=r.cases;r.meanLowerCentered/=r.cases;}
console.log(JSON.stringify(summary,null,2));
