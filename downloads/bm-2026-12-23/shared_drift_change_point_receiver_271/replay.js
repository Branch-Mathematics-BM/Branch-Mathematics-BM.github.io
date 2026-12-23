// Run 271: exact segmentation with globally shared affine drift.
const assert=(v,msg)=>{if(!v)throw Error(msg)};
function gcd(a,b){a=Math.abs(a);while(b){let t=a%b;a=b;b=t}return a||1}
function Q(a,b=1){let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const midpoint=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]);
const low=Q(-2),high=Q(2);
function interval(y,t,e,l,r){
  let lo=low,hi=high;
  for(let i=l;i<=r;i++)for(let j=i+1;j<=r;j++){
    lo=max(lo,Q(y[j]-y[i]-2*e,t[j]-t[i]));hi=min(hi,Q(y[j]-y[i]+2*e,t[j]-t[i]));
  }
  return cmp(lo,hi)<=0?[lo,hi]:null
}
function union(a){
  a=a.slice().sort((x,y)=>cmp(x[0],y[0])||cmp(x[1],y[1]));
  let u=[];
  for(let x of a){let z=u[u.length-1];if(!z||cmp(z[1],x[0])<0)u.push(x.slice());else z[1]=max(z[1],x[1])}
  return u
}
function greedy(y,t,e,b){
  let n=1,lo=y[0]*b[1]-t[0]*b[0],hi=lo;
  for(let i=1;i<y.length;i++){
    let v=y[i]*b[1]-t[i]*b[0],l=Math.min(lo,v),h=Math.max(hi,v);
    if(h-l>2*e*b[1]){n++;lo=hi=v}else{lo=l;hi=h}
  }return n
}
function fixedDP(y,t,e,b){
  let n=y.length,dp=Array(n+1).fill(Infinity);dp[0]=0;
  for(let j=1;j<=n;j++)for(let i=0;i<j;i++){
    let z=y.slice(i,j).map((v,k)=>v*b[1]-t[i+k]*b[0]);
    if(Math.max(...z)-Math.min(...z)<=2*e*b[1])dp[j]=Math.min(dp[j],dp[i]+1)
  }return dp[n]
}
let stat={fixtures:0,partitions:0,pointChecks:0,cellChecks:0,strictSharedPenalty:0,disconnectedOptimalSlope:0,strictZeroDriftPenalty:0,endpointOnlyMinimumMatched:0,endpointOnlyMissedSlopeContinuum:0,firstStrict:null,firstDisconnected:null};
function test(y,t,e){
  let n=y.length,ends=new Map([[low.toString(),low],[high.toString(),high]]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let s of [-1,1]){
    let b=Q(y[j]-y[i]+s*2*e,t[j]-t[i]);if(cmp(low,b)<=0&&cmp(b,high)<=0)ends.set(b.toString(),b)
  }
  let pts=[...ends.values()].sort(cmp),k=Infinity,records=[],pointMin=Infinity;
  for(let i=0;i<pts.length;i++){
    let z=greedy(y,t,e,pts[i]);assert(z===fixedDP(y,t,e,pts[i]),"point DP");stat.pointChecks++;
    records.push({z,I:[pts[i],pts[i]]});k=Math.min(k,z);pointMin=Math.min(pointMin,z);
    if(i+1<pts.length){
      let b=midpoint(pts[i],pts[i+1]),v=greedy(y,t,e,b);assert(v===fixedDP(y,t,e,b),"cell DP");stat.cellChecks++;
      records.push({z:v,I:[pts[i],pts[i+1]]});k=Math.min(k,v)
    }
  }
  // Any feasible open cell interval remains feasible at its closure.
  let u=union(records.filter(x=>x.z===k).map(x=>x.I));
  let baseK=Infinity,indK=Infinity,baseU=[];
  for(let mask=0;mask<(1<<(n-1));mask++){
    stat.partitions++;
    let start=0,lo=low,hi=high,valid=true,segs=0;
    for(let j=0;j<n;j++)if(j===n-1||(mask&(1<<j))){
      segs++;let I=interval(y,t,e,start,j);start=j+1;
      if(!I){valid=false;break}lo=max(lo,I[0]);hi=min(hi,I[1])
    }
    if(!valid)continue;
    indK=Math.min(indK,segs);
    if(cmp(lo,hi)>0)continue;
    if(segs<baseK){baseK=segs;baseU=[[lo,hi]]}else if(segs===baseK)baseU.push([lo,hi])
  }
  assert(baseK===k&&JSON.stringify(union(baseU))===JSON.stringify(u),"global partition projection mismatch");
  assert(pointMin===k,"endpoint min mismatch");
  stat.fixtures++;stat.endpointOnlyMinimumMatched++;
  if(u.some(x=>cmp(x[0],x[1])!==0))stat.endpointOnlyMissedSlopeContinuum++;
  if(k>indK){stat.strictSharedPenalty++;if(!stat.firstStrict)stat.firstStrict={y,t,e,indK,k,optimalSlopes:u}}
  if(u.length>1){stat.disconnectedOptimalSlope++;if(!stat.firstDisconnected)stat.firstDisconnected={y,t,e,k,optimalSlopes:u}}
  if(greedy(y,t,e,Q(0))>k)stat.strictZeroDriftPenalty++;
  return {indK,k,optimalSlopes:u}
}
for(let n=3;n<=6;n++)for(let c=0;c<4**n;c++){
  let y=Array.from({length:n},(_,i)=>(c>>(2*i))&3),t=Array.from({length:n},(_,i)=>i);
  for(let e of [0,1])test(y,t,e)
}
let seed=271;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let j=0;j<900;j++){
  let n=4+rng(5),t=[0];for(let i=1;i<n;i++)t.push(t[i-1]+1+rng(3));
  let y=Array.from({length:n},()=>rng(17)-8);test(y,t,rng(3))
}
let gap=test([0,1,3],[0,1,2],0),strict=test([0,1,2,2,1,0],[0,1,2,3,4,5],0);
assert(gap.optimalSlopes.length===2&&strict.k>strict.indK,"named examples");
console.log(JSON.stringify({...stat,namedDisconnected:gap,namedStrict:strict},null,2));
