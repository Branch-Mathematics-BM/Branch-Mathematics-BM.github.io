// Run 284: general one-failure posterior optimization, numerical certificates.
const assert=(v,m)=>{if(!v)throw Error(m)};
function atoms(mu,nu,delta,k){
 const u=1-delta, t=(mu-nu-mu*delta)/(1-mu-delta), w=(u-mu)/(u-t);
 const lo=w*t**k*(1-t),hi=(1-w)*u**k*delta;
 return {delta,t,u,w,r:(lo*t+hi*u)/(lo+hi)};
}
function solve(mu,nu,k){
 const a=(mu-nu)/(1-mu),b=nu/mu,D=1-b;
 // Logarithmic delta grid retains resolution close to upper endpoint.
 function deriv(delta){
  let {t,u,w,r}=atoms(mu,nu,delta,k),dt=-(nu-mu*mu)/(u-mu)**2,du=-1;
  let dw=(du*(u-t)-(u-mu)*(du-dt))/(u-t)**2;
  let gt=t**k*(1-t),gu=u**k*delta,dgt=t**(k-1)*(k-(k+1)*t)*dt,dgu=u**(k-1)*(u-k*delta);
  let A=w*gt,B=(1-w)*gu,dA=dw*gt+w*dgt,dB=-dw*gu+(1-w)*dgu;
  return (dA*(t-r)+dB*(u-r)+A*dt+B*du)/(A+B);
 }
 let lo=D*1e-30,hi=D*(1-1e-12);
 // Derivative bisection; certificate independently checks the candidate.
 for(let i=0;i<160;i++){let m=Math.sqrt(lo*hi);if(deriv(m)>0)lo=m;else hi=m;}
 let z=atoms(mu,nu,Math.sqrt(lo*hi),k),{t,u,r}=z;
 let f=x=>x**k*(1-x)*(x-r),df=x=>x**(k-1)*(k*(1-x)*(x-r)+x*(1+r-2*x));
 let q2=(df(u)-df(t))/(2*(u-t)),q1=df(t)-2*q2*t,q0=f(t)-q1*t-q2*t*t;
 return {...z,q:[q0,q1,q2],a,b,stationarity:deriv(z.delta)};
}
let ks=[2,3,4,5,6],momentMap=new Map(),laws=0,checks=0,cert=0,maxContact=0,maxMoment=0,maxStationarity=0,minEndpoint=1,maxViolation=0;
function examine(counts){
 laws++;let m=counts.reduce((s,w,i)=>s+w*i,0),n=counts.reduce((s,w,i)=>s+w*i*i,0),mu=m/64,nu=n/512;
 if(!(nu>mu*mu&&nu<mu))return;
 let key=m+","+n, zs=momentMap.get(key);
 if(!zs){zs=ks.map(k=>solve(mu,nu,k));momentMap.set(key,zs);}
 for(let j=0;j<ks.length;j++){
  let k=ks[j],z=zs[j],D=0,N=0;
  for(let i=0;i<=8;i++){let x=i/8,v=counts[i]*x**k*(1-x);D+=v;N+=v*x;}
  assert(D>0,"likelihood");assert(N/D<=z.r+1e-9,"law bound");checks++;
 }
}
function rec(a,n){if(a.length===8){examine([...a,n]);return}for(let i=0;i<=n;i++)rec([...a,i],n-i)}
rec([],8);
for(let [key,zs] of momentMap){
 let [m,n]=key.split(",").map(Number),mu=m/64,nu=n/512;
 for(let j=0;j<ks.length;j++){
  let k=ks[j],{t,u,w,r,q,a,b,stationarity}=zs[j], [q0,q1,q2]=q;
  const f=x=>x**k*(1-x)*(x-r),Q=x=>q0+x*(q1+x*q2);
  assert(t>0&&u<1&&w>0&&w<1&&r>b&&r<1,"interior");
  assert(j===0||r>=zs[j-1].r-1e-12,"monotonic");
  let scale=Math.max(...q.map(Math.abs)),contact=Math.max(Math.abs(Q(t)-f(t)),Math.abs(Q(u)-f(u)))/scale;
  let moment=Math.abs(q0+q1*mu+q2*nu)/scale;
  maxContact=Math.max(maxContact,contact);maxMoment=Math.max(maxMoment,moment);
  maxStationarity=Math.max(maxStationarity,Math.abs(stationarity));
  assert(contact<1e-7&&moment<1e-7,"contact/moment");
  assert(Q(0)>0&&Q(1)>0,JSON.stringify({key,k,t,u,w,r,q}));
  minEndpoint=Math.min(minEndpoint,Q(0)/scale,Q(1)/scale);
  for(let i=0;i<=64;i++){let x=i/64,err=(f(x)-Q(x))/scale;maxViolation=Math.max(maxViolation,err);assert(err<1e-7,"certificate");cert++;}
 }
}
let example=ks.map(k=>({k,...solve(.5,.3,k)}));
console.log(JSON.stringify({ks,laws,uniqueMoments:momentMap.size,directLawChecks:checks,certificateGridChecks:cert,maxContactRelative:maxContact,maxMomentRelative:maxMoment,maxStationarity,minEndpointRelative:minEndpoint,maxViolationRelative:maxViolation,example},null,2));
