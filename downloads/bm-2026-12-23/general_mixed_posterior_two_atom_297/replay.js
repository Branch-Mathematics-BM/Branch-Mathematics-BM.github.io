// Run 297: general finite mixed-evidence two-moment posterior, numeric witness replay.
const assert=(x,m)=>{if(!x)throw Error(m)};
const cases=[];for(let k=2;k<=4;k++)for(let l=1;l<=4;l++)cases.push([k,l]);
function atoms(mu,nu,d,k,l){
 const u=1-d,t=(mu-nu-mu*d)/(1-mu-d),w=(u-mu)/(u-t);
 const A=w*t**k*(1-t)**l,B=(1-w)*u**k*d**l;
 return {d,t,u,w,r:(A*t+B*u)/(A+B)};
}
function solve(mu,nu,k,l){
 const a=(mu-nu)/(1-mu),b=nu/mu,D=1-b;
 function deriv(d){
  let {t,u,w,r}=atoms(mu,nu,d,k,l),dt=-(nu-mu*mu)/(u-mu)**2,du=-1;
  let dw=(du*(u-t)-(u-mu)*(du-dt))/(u-t)**2;
  let gt=t**k*(1-t)**l,gu=u**k*d**l;
  let dgt=t**(k-1)*(1-t)**(l-1)*(k*(1-t)-l*t)*dt,dgu=u**(k-1)*d**(l-1)*(l*u-k*d);
  let A=w*gt,B=(1-w)*gu,dA=dw*gt+w*dgt,dB=-dw*gu+(1-w)*dgu;
  return (dA*(t-r)+dB*(u-r)+A*dt+B*du)/(A+B);
 }
 let grid=[];for(let i=1;i<96;i++)grid.push(D*i/96);
 for(let j=1;j<=14;j++){grid.push(D*10**(-j),D*(1-10**(-j)))}
 grid.sort((a,b)=>a-b);let best=-1,at=-1;
 for(let j=0;j<grid.length;j++){let r=atoms(mu,nu,grid[j],k,l).r;if(r>best){best=r;at=j}}
 let lo=at>0?grid[at-1]:D*1e-25,hi=at+1<grid.length?grid[at+1]:D*(1-1e-15);
 for(let i=0;i<150;i++){let d=(lo+hi)/2;if(deriv(d)>0)lo=d;else hi=d;}
 let z=atoms(mu,nu,(lo+hi)/2,k,l),{t,u,r}=z;
 let f=x=>x**k*(1-x)**l*(x-r),df=x=>x**(k-1)*(1-x)**(l-1)*((k*(1-x)-l*x)*(x-r)+x*(1-x));
 let q2=(df(u)-df(t))/(2*(u-t)),q1=df(t)-2*q2*t,q0=f(t)-q1*t-q2*t*t;
 return {...z,q:[q0,q1,q2],a,b,stationarity:deriv(z.d)};
}
function bin(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
function variations(a){let last=0,v=0,max=Math.max(...a.map(Math.abs));for(let x of a){if(Math.abs(x)<=1e-14*max)continue;let s=Math.sign(x);if(last&&s!==last)v++;last=s}return v}
let stats={laws:0,uniqueMoments:0,directUpperChecks:0,directLowerChecks:0,certificateChecks:0,upperWitnessChecks:0,coefficientChecks:0,maxBaseVariations:0,maxModifiedVariations:0,maxContactRelative:0,maxMomentRelative:0,maxGridViolationRelative:0,strictBeyondPrincipal:0,minEndpointRelative:1,examples:[]};
let map=new Map();
function get(mu,nu,m,n,k,l){
 let key=m+","+n,sub=map.get(key);if(!sub){sub=new Map();map.set(key,sub)}
 let name=k+","+l;if(!sub.has(name))sub.set(name,solve(mu,nu,k,l));return sub.get(name);
}
function examine(counts){
 stats.laws++;let m=counts.reduce((s,c,i)=>s+c*i,0),n=counts.reduce((s,c,i)=>s+c*i*i,0),mu=m/64,nu=n/512;
 if(!(nu>mu*mu&&nu<mu))return;
 for(let [k,l] of cases){
  let z=get(mu,nu,m,n,k,l),D=0,N=0;
  for(let i=0;i<=8;i++){let x=i/8,v=counts[i]*x**k*(1-x)**l;D+=v;N+=v*x}
  let r=N/D;assert(D>0&&r<=z.r+1e-9,"upper law");stats.directUpperChecks++;
  let lower=l===1?(mu-nu)/(1-mu):1-get(1-mu,1-2*mu+nu,64-m,512-16*m+n,l,k).r;
  assert(r>=lower-1e-9,"lower law");stats.directLowerChecks++;
 }
}
function rec(a,n){if(a.length===8){examine([...a,n]);return}for(let i=0;i<=n;i++)rec([...a,i],n-i)}
rec([],8);stats.uniqueMoments=map.size;
for(let [key,sub] of map){
 let [m,n]=key.split(",").map(Number),mu=m/64,nu=n/512;
 for(let [name,z] of sub){
  let [k,l]=name.split(",").map(Number),{t,u,w,r,q,a,b}=z,[q0,q1,q2]=q;
  const f=x=>x**k*(1-x)**l*(x-r),Q=x=>q0+x*(q1+x*q2),scale=Math.max(...q.map(Math.abs));
  assert(t>0&&u<1&&w>0&&w<1&&r>b&&r<1,"interior");stats.strictBeyondPrincipal++;
  assert(Q(0)>0&&Q(1)>0,"endpoint");
  stats.minEndpointRelative=Math.min(stats.minEndpointRelative,Q(0)/scale,Q(1)/scale);
  let contact=Math.max(Math.abs(Q(t)-f(t)),Math.abs(Q(u)-f(u)))/scale,mean=Math.abs(q0+q1*mu+q2*nu)/scale;
  assert(contact<1e-7&&mean<1e-7,"dual certificate");
  stats.maxContactRelative=Math.max(stats.maxContactRelative,contact);stats.maxMomentRelative=Math.max(stats.maxMomentRelative,mean);
  stats.upperWitnessChecks++;
  let N=k+l+1,c0=q0,c1=2*q0+q1,c2=q0+q1+q2,base=Array.from({length:N+1},(_,j)=>c0*bin(N-2,j)+c1*bin(N-2,j-1)+c2*bin(N-2,j-2));
  let mod=base.slice();mod[k]+=r;mod[k+1]-=1-r;
  let v=variations(base),h=variations(mod);assert(v<=2&&h<=4,"sign variations");stats.coefficientChecks++;stats.maxBaseVariations=Math.max(stats.maxBaseVariations,v);stats.maxModifiedVariations=Math.max(stats.maxModifiedVariations,h);
  for(let i=0;i<=32;i++){let x=i/32,d=(f(x)-Q(x))/scale;assert(d<1e-7,"grid majorant");stats.maxGridViolationRelative=Math.max(stats.maxGridViolationRelative,d);stats.certificateChecks++}
 }
}
for(let [k,l] of cases){let z=solve(.5,.3,k,l),low=l===1?.4:1-solve(.5,.3,l,k).r;stats.examples.push({k,l,lower:low,upper:z.r,t:z.t,u:z.u,w:z.w})}
console.log(JSON.stringify(stats,null,2));
