// Run 273: exact joint two-parameter drift segmentation by rational vertices.
const assert=(v,msg)=>{if(!v)throw Error(msg)};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a}
function norm(x,y,d){if(d<0){x=-x;y=-y;d=-d}let g=gcd(gcd(x,y),d);return [x/g,y/g,d/g]}
const BOX=[[1,0,2],[-1,0,2],[0,1,2],[0,-1,2]];
function linesFor(y,t,u,e,l,r){let a=[];for(let i=l;i<r;i++)for(let j=i+1;j<r;j++){let x=t[j]-t[i],z=u[j]-u[i],v=y[j]-y[i];a.push([x,z,v+2*e],[-x,-z,-v+2*e])}return a}
function intersect(a,b){let [x,y,c]=a,[p,q,r]=b,d=x*q-y*p;if(!d)return null;let v=norm(c*q-y*r,x*r-c*p,d);return Math.abs(v[0])<=2*v[2]&&Math.abs(v[1])<=2*v[2]?v:null}
function solveFixed(y,t,u,e,L,U,[x,g,d]){
  let z=y.map((v,i)=>v*d-x*t[i]-g*u[i]),tol=2*e*d,n=z.length,dp=Array(n+1).fill(Infinity),prev=Array(n+1).fill(-1);dp[0]=0;
  for(let j=1;j<=n;j++)for(let i=Math.max(0,j-U);i<=j-L;i++){
    let f=z.slice(i,j),k=dp[i]+1;if(Math.max(...f)-Math.min(...f)<=tol&&k<dp[j]){dp[j]=k;prev[j]=i}
  }
  let path=[];if(Number.isFinite(dp[n]))for(let j=n;j>0;){let i=prev[j];path.unshift([i,j]);j=i}
  return {k:dp[n],path}
}
// Independent feasibility by Fourier-Motzkin eliminating gamma and one-dimensional inequalities.
function feasible(input){
  let a=[...BOX,...input],pos=a.filter(x=>x[1]>0),neg=a.filter(x=>x[1]<0),one=a.filter(x=>x[1]===0).map(x=>[x[0],x[2]]);
  for(let p of pos)for(let n of neg)one.push([p[0]*(-n[1])+n[0]*p[1],p[2]*(-n[1])+n[2]*p[1]]);
  let low=[-2,1],high=[2,1];
  const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
  for(let [coef,rhs] of one){
    if(!coef){if(rhs<0)return false;continue}
    if(coef>0){let h=[rhs,coef];if(cmp(h,high)<0)high=h}
    else{let l=[-rhs,-coef];if(cmp(l,low)>0)low=l}
    if(cmp(low,high)>0)return false
  }return true
}
let stats={cases:0,partitions:0,candidateQueries:0,restrictedQueries:0,independentChecks:0,globalInfeasible:0,boundaryMiss:0,axisMiss:0,eitherRestrictedMiss:0,independentUndercount:0,firstBoundaryMiss:null};
function run(y,t,u,e,L,U){
  let n=y.length,all=[...BOX,...linesFor(y,t,u,e,0,n)],P=new Map(),A=new Map();
  const put=(M,v)=>{if(v)M.set(v.toString(),v)};
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)put(P,intersect(all[i],all[j]));
  let k=Infinity,choice=null,boundaryK=Infinity,axisK=Infinity;
  for(let v of P.values()){
    let z=solveFixed(y,t,u,e,L,U,v);stats.candidateQueries++;
    if(z.k<k){k=z.k;choice={v,path:z.path}}
    if(Math.abs(v[0])===2*v[2]||Math.abs(v[1])===2*v[2])boundaryK=Math.min(boundaryK,z.k)
  }
  for(let l of all){put(A,intersect(l,[1,0,0]));put(A,intersect(l,[0,1,0]))}
  put(A,[0,0,1]);
  for(let v of A.values()){stats.restrictedQueries++;axisK=Math.min(axisK,solveFixed(y,t,u,e,L,U,v).k)}
  let bk=Infinity,ik=Infinity;
  for(let mask=0;mask<(1<<(n-1));mask++){
    stats.partitions++;let s=0,count=0,ok=true,ineq=[];
    for(let j=1;j<=n;j++)if(j===n||(mask&(1<<(j-1)))){
      if(j-s<L||j-s>U){ok=false;break}
      let a=linesFor(y,t,u,e,s,j);stats.independentChecks++;
      if(!feasible(a)){ok=false;break}ineq.push(...a);s=j;count++
    }
    if(!ok)continue;ik=Math.min(ik,count);if(feasible(ineq))bk=Math.min(bk,count)
  }
  assert(bk===k,"global mismatch");
  assert(ik<=k&&k<=boundaryK&&k<=axisK,"restriction invalid");
  stats.cases++;if(!Number.isFinite(k))stats.globalInfeasible++;
  if(boundaryK>k){stats.boundaryMiss++;if(!stats.firstBoundaryMiss)stats.firstBoundaryMiss={y,t,u,e,L,U,k,choice,boundary:Number.isFinite(boundaryK)?boundaryK:null}}
  if(axisK>k)stats.axisMiss++;if(Math.min(boundaryK,axisK)>k)stats.eitherRestrictedMiss++;
  if(ik<k)stats.independentUndercount++;
  return {k:Number.isFinite(k)?k:null,choice,boundary:Number.isFinite(boundaryK)?boundaryK:null,axis:Number.isFinite(axisK)?axisK:null,independent:Number.isFinite(ik)?ik:null}
}
for(let n=3;n<=5;n++)for(let code=0;code<3**n;code++){
  let y=Array.from({length:n},(_,i)=>Math.floor(code/3**i)%3),t=Array.from({length:n},(_,i)=>i),u=t.map(x=>x*x);
  for(let e of [0,1])run(y,t,u,e,1,n)
}
let seed=273;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
for(let c=0;c<900;c++){
  let n=3+rng(5),t=[0];for(let i=1;i<n;i++)t.push(t[i-1]+1+rng(2));
  let u=c%2?t.map(x=>x*x):Array.from({length:n},()=>rng(5)-2);
  let y=Array.from({length:n},()=>rng(17)-8),L=1+rng(2),U=L+rng(n-L+1);run(y,t,u,rng(3),L,U)
}
let named=run([0,2,6,12],[0,1,2,3],[0,1,4,9],0,1,4);
assert(named.k===1&&named.boundary>1&&named.axis>1,"named interior sole");
console.log(JSON.stringify({...stats,named},null,2));
