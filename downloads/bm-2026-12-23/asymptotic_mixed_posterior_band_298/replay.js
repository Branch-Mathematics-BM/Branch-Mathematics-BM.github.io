// Run 298: asymptotic conditional posterior bands with two fixed prior moments.
const assert=(v,m)=>{if(!v)throw Error(m)};
const TH=[.25,.5,.75],NS=[8,32,128,512,2048,8192];
function setup(mu,nu,p){
 let a=(mu-nu)/(1-mu),b=nu/mu,V=nu-mu*mu;
 const u=t=>mu+V/(mu-t);
 const logL=x=>p*Math.log(x)+(1-p)*Math.log1p(-x);
 function gap(t){if(t<=0)return Infinity;if(t>=a)return -Infinity;return logL(u(t))-logL(t)}
 function level(target){
  let lo=0,hi=a;
  for(let j=0;j<80;j++){let t=(lo+hi)/2;if(gap(t)>target)lo=t;else hi=t;}
  return (lo+hi)/2
 }
 let t=level(0),v=u(t),w=(v-mu)/(v-t);
 function pred(t,N){
  let U=u(t),w=(U-mu)/(U-t),g=gap(t),logOdds=Math.log((1-w)/w)+N*g;
  let high=logOdds>=0?1/(1+Math.exp(-logOdds)):Math.exp(logOdds)/(1+Math.exp(logOdds));
  return t+(U-t)*high;
 }
 return {a,b,t,u:v,w,gap,level,pred}
}
let stats={laws:0,strictLaws:0,momentPairs:0,rootChecks:0,balancedClosedFormChecks:0,maxRootResidual:0,maxBalancedResidual:0,directLawChecks:0,witnessChecks:0,rangeViolation:0,byN:{},example:[]},cache=new Map();
for(let N of NS)stats.byN[N]={cases:0,maxUpperGap:0,maxLowerGap:0,sumUpperGap:0,sumLowerGap:0};
function moments(mu,nu,m,n){
 let key=m+","+n;if(cache.has(key))return cache.get(key);
 let z=TH.map(p=>setup(mu,nu,p));cache.set(key,z);
 for(let j=0;j<TH.length;j++){
  let p=TH[j],v=z[j],err=Math.abs(v.gap(v.t));stats.maxRootResidual=Math.max(stats.maxRootResidual,err);
  assert(v.t>0&&v.t<v.a&&v.u>v.b&&v.u<1&&v.t<p&&p<v.u&&err<1e-10,"root");stats.rootChecks++;
  if(p===.5){
   let a=(1-Math.sqrt(1-4*(mu-nu)))/2,b=1-a,err=Math.max(Math.abs(a-v.t),Math.abs(b-v.u));
   assert(err<1e-10,"balanced");stats.maxBalancedResidual=Math.max(stats.maxBalancedResidual,err);stats.balancedClosedFormChecks++;
  }
  for(let N of NS){
   let delta=Math.log(N)/N,L=v.level(-delta),H=v.level(delta),low=v.pred(L,N),high=v.pred(H,N);
   assert(H<v.t&&L>v.t&&low>v.t-1e-11&&high<v.u+1e-11,"witness outer");
   assert(low<mu+1e-12&&high>mu-1e-12,"witness side");
   let r=stats.byN[N],ug=v.u-high,lg=low-v.t;r.cases++;r.maxUpperGap=Math.max(r.maxUpperGap,ug);r.maxLowerGap=Math.max(r.maxLowerGap,lg);r.sumUpperGap+=ug;r.sumLowerGap+=lg;stats.witnessChecks+=2;
  }
 }
 return z
}
function examine(c){
 stats.laws++;
 let m=c.reduce((s,w,i)=>s+w*i,0),n=c.reduce((s,w,i)=>s+w*i*i,0),mu=m/64,nu=n/512;
 if(!(nu>mu*mu&&nu<mu))return;stats.strictLaws++;
 let Z=moments(mu,nu,m,n);
 for(let j=0;j<TH.length;j++){
  let p=TH[j],z=Z[j];
  for(let N of NS){
   let logs=c.map((w,i)=>w===0||i===0||i===8?-Infinity:Math.log(w)+N*(p*Math.log(i/8)+(1-p)*Math.log1p(-i/8)));
   let mx=Math.max(...logs),A=logs.map(x=>Math.exp(x-mx)),den=A.reduce((a,b)=>a+b,0),r=A.reduce((s,v,i)=>s+v*i/8,0)/den;
   assert(r>=z.t-1e-10&&r<=z.u+1e-10,"direct law outer");
   stats.rangeViolation=Math.max(stats.rangeViolation,z.t-r,r-z.u);stats.directLawChecks++;
  }
 }
}
function rec(a,n){if(a.length===8){examine([...a,n]);return}for(let i=0;i<=n;i++)rec([...a,i],n-i)}
rec([],8);stats.momentPairs=cache.size;
for(let N of NS){let r=stats.byN[N];r.meanUpperGap=r.sumUpperGap/r.cases;r.meanLowerGap=r.sumLowerGap/r.cases;delete r.sumUpperGap;delete r.sumLowerGap;}
for(let p of TH){
 let z=setup(.5,.3,p);
 stats.example.push({p,limit:[z.t,z.u],witnesses:NS.map(N=>({N,low:z.pred(z.level(-Math.log(N)/N),N),high:z.pred(z.level(Math.log(N)/N),N)}))})
}
console.log(JSON.stringify(stats,null,2));
