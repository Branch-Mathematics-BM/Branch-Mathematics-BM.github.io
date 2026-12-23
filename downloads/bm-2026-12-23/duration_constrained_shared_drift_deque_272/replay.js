// Run 272: exact min/max segment length shared-drift receiver.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=Math.abs(a);while(b){let t=a%b;a=b;b=t}return a||1}
const Q=(a,b=1)=>{let g=gcd(a,b);return [a/g,b/g]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const LOW=Q(-2),HIGH=Q(2);
function union(a){let u=[];for(let x of a.slice().sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]))){let z=u[u.length-1];if(!z||cmp(z[1],x[0])<0)u.push(x.slice());else z[1]=max(z[1],x[1])}return u}
function segmentRange(z,i,j){let a=z.slice(i,j);return Math.max(...a)-Math.min(...a)}
function fast(z,tol,L,U){
  let n=z.length,dp=Array(n+1).fill(Infinity),prev=Array(n+1).fill(-1);dp[0]=0;
  let small=[],sh=0,large=[],lh=0,best=[],bh=0,left=0,updates=0;
  for(let r=0;r<n;r++){
    while(small.length>sh&&z[small[small.length-1]]>=z[r]){small.pop();updates++}
    while(large.length>lh&&z[large[large.length-1]]<=z[r]){large.pop();updates++}
    small.push(r);large.push(r);updates+=2;
    while(z[large[lh]]-z[small[sh]]>tol){
      if(small[sh]===left){sh++;updates++}
      if(large[lh]===left){lh++;updates++}
      left++;
    }
    let j=r+1,lo=Math.max(left,j-U,0),hi=j-L;
    if(hi>=0&&Number.isFinite(dp[hi])){
      while(best.length>bh&&dp[best[best.length-1]]>=dp[hi]){best.pop();updates++}
      best.push(hi);updates++
    }
    while(best.length>bh&&best[bh]<lo){bh++;updates++}
    if(best.length>bh){let p=best[bh];assert(p<=hi&&p>=lo,"deque");dp[j]=dp[p]+1;prev[j]=p}
  }
  let path=[];
  if(Number.isFinite(dp[n])){
    for(let p=n;p>0;){let s=prev[p];assert(s>=0&&p-s>=L&&p-s<=U&&segmentRange(z,s,p)<=tol,"witness");path.unshift([s,p]);p=s}
    assert(path.length===dp[n],"witness count")
  }
  assert(updates<=6*n,"amortized queue update bound");
  return {k:dp[n],path,updates}
}
function direct(z,tol,L,U){
  let n=z.length,dp=Array(n+1).fill(Infinity),checks=0;dp[0]=0;
  for(let j=1;j<=n;j++)for(let i=Math.max(0,j-U);i<=j-L;i++){checks++;if(segmentRange(z,i,j)<=tol)dp[j]=Math.min(dp[j],dp[i]+1)}
  return {k:dp[n],checks}
}
function greedy(z,tol,L,U){
  let n=z.length,i=0,k=0;
  while(i<n){let j=i;while(j<n&&j-i<U&&segmentRange(z,i,j+1)<=tol)j++;
    if(j-i<L)return Infinity;k++;i=j;
  }return k
}
function project(y,t,e,l,r){let lo=LOW,hi=HIGH;for(let i=l;i<r;i++)for(let j=i+1;j<r;j++){lo=max(lo,Q(y[j]-y[i]-2*e,t[j]-t[i]));hi=min(hi,Q(y[j]-y[i]+2*e,t[j]-t[i]))}return cmp(lo,hi)<=0?[lo,hi]:null}
let stats={cases:0,infeasible:0,partitions:0,pointCellChecks:0,fixedFeasible:0,greedyFalseReject:0,greedyHigherCount:0,queueUpdates:0,directCandidateChecks:0,firstGreedyFailure:null,firstGreedyHigher:null,disconnectedOptimalSlope:0};
function run(y,t,e,L,U){
  let n=y.length,map=new Map([[LOW.toString(),LOW],[HIGH.toString(),HIGH]]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let s of [-1,1]){let b=Q(y[j]-y[i]+s*2*e,t[j]-t[i]);if(cmp(LOW,b)<=0&&cmp(HIGH,b)>=0)map.set(b.toString(),b)}
  let pts=[...map.values()].sort(cmp),records=[],k=Infinity;
  function at(b,I){
    let z=y.map((v,i)=>v*b[1]-t[i]*b[0]),tol=2*e*b[1];
    let a=fast(z,tol,L,U),d=direct(z,tol,L,U),g=greedy(z,tol,L,U);
    assert(a.k===d.k,"fixed DP mismatch");
    stats.pointCellChecks++;stats.queueUpdates+=a.updates;stats.directCandidateChecks+=d.checks;
    if(Number.isFinite(a.k)){
      stats.fixedFeasible++;
      if(!Number.isFinite(g)){stats.greedyFalseReject++;if(!stats.firstGreedyFailure)stats.firstGreedyFailure={y,t,e,L,U,b,k:a.k,path:a.path}}
      else if(g>a.k){stats.greedyHigherCount++;if(!stats.firstGreedyHigher)stats.firstGreedyHigher={y,t,e,L,U,b,k:a.k,greedy:g,path:a.path}}
      assert(g>=a.k,"greedy beat optimum");
    }
    records.push({k:a.k,I});k=Math.min(k,a.k)
  }
  for(let i=0;i<pts.length;i++){at(pts[i],[pts[i],pts[i]]);if(i+1<pts.length){let a=pts[i],b=pts[i+1];at(Q(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]),[a,b])}}
  let u=Number.isFinite(k)?union(records.filter(x=>x.k===k).map(x=>x.I)):[];
  let bk=Infinity,bu=[];
  for(let mask=0;mask<(1<<(n-1));mask++){
    stats.partitions++;let s=0,ok=true,lo=LOW,hi=HIGH,c=0;
    for(let j=1;j<=n;j++)if(j===n||(mask&(1<<(j-1)))){
      if(j-s<L||j-s>U){ok=false;break}let I=project(y,t,e,s,j);if(!I){ok=false;break}lo=max(lo,I[0]);hi=min(hi,I[1]);if(cmp(lo,hi)>0){ok=false;break}s=j;c++
    }
    if(!ok)continue;if(c<bk){bk=c;bu=[[lo,hi]]}else if(c===bk)bu.push([lo,hi])
  }
  assert(k===bk&&JSON.stringify(u)===JSON.stringify(union(bu)),"global projection");
  stats.cases++;if(!Number.isFinite(k))stats.infeasible++;if(u.length>1)stats.disconnectedOptimalSlope++;
  return {k:Number.isFinite(k)?k:null,slopes:u}
}
for(let n=4;n<=6;n++)for(let c=0;c<3**n;c++){
  let y=Array.from({length:n},(_,i)=>Math.floor(c/3**i)%3),t=Array.from({length:n},(_,i)=>i);
  for(let e of [0,1])for(let U of [2,3,n])run(y,t,e,2,U)
}
let seed=272;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let c=0;c<900;c++){let n=4+rng(7),t=[0];for(let j=1;j<n;j++)t.push(t[j-1]+1+rng(3));let L=1+rng(4),U=L+rng(n-L+1);run(Array.from({length:n},()=>rng(15)-7),t,rng(3),L,U)}
let named=run([0,0,0,0,0],[0,1,2,3,4],0,2,4);
assert(named.k===2&&greedy([0,0,0,0,0],0,2,4)===Infinity,"named greedy failure");
console.log(JSON.stringify({...stats,named},null,2));
