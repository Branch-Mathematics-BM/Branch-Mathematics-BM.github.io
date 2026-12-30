const full=process.argv.includes("--full");let seed=6442026,checks=0,systems=0,feasible=0,clipCalls=0;const records=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},zero=q(0),one=q(1),max=(a,b)=>cmp(a,b)>=0?a:b,key=p=>p.map(v=>v.join("/")).join(","),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function lp(rows){let R=rows.map(row=>row.map(BigInt)),best=null,witness=null;
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){systems++;let v=[R[i],R[j],R[k]],d=det(...v);if(!d)continue;let n=[0,1,2].map(l=>det(...v.map(row=>row.slice(0,3).map((val,c)=>c===l?row[3]:val))));if(d<0n){d=-d;n=n.map(x=>-x)}if(R.some(r=>r[0]*n[0]+r[1]*n[1]+r[2]*n[2]>r[3]*d))continue;feasible++;if(best===null||n[2]*best[1]<best[0]*d){best=q(n[2],d);witness=n.map(x=>q(x,d))}}
if(best===null)throw Error("bounded LP empty");return {scale:best,witness}}
const square=[[0,0],[1,0],[1,1],[0,1]],triangle=[[0,0],[1,0],[0,1]];
function clipped(base,prims,lambda){clipCalls++;let p=base.map(v=>v.map(x=>q(x)));for(let [a,b,c] of prims){if(!p.length)break;let out=[],val=v=>sub(add(add(mul(q(a),v[0]),mul(q(b),v[1])),q(c)),lambda);for(let i=0;i<p.length;i++){let x=p[i],y=p[(i+1)%p.length],u=val(x),v=val(y),xi=cmp(u,zero)<=0,yi=cmp(v,zero)<=0;if(xi)out.push(x);if(xi!==yi){let t=div(u,sub(u,v));out.push(x.map((z,j)=>add(z,mul(t,sub(y[j],z)))))}}
p=[...new Map(out.map(v=>[key(v),v])).values()]}return p}
function pop(n){let k=0;while(n){k+=n&1;n>>=1}return k}

let eventsCount=0,maskChecks=0,vertices=0,packingGaps=0,zeroCost=0,thresholdChecks=0;
function fixture(name,base,regimes,costs){
 let m=regimes.length,all=(1<<m)-1,ids=mask=>Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1),cost=mask=>ids(mask).reduce((s,i)=>s+costs[i],0),W=cost(all),prims=mask=>ids(mask).flatMap(i=>regimes[i]),U=Math.max(0,...prims(all).map(([a,b,c])=>Math.max(a,0)+Math.max(b,0)+c)),baseRows=[[-1,0,0],[0,-1,0],[1,0,-1],[0,1,-1]];
 if(base===triangle)baseRows.push([1,1,-1]);
 let fixed=baseRows.map(([a,b,c])=>[a,b,0,-c]).concat([[0,0,-1,0],[0,0,1,U]]);
 let thresholds=[zero],small=[];
 for(let mask=1;mask<=all;mask++){let s=lp(fixed.concat(prims(mask).map(([a,b,c])=>[a,b,-1,-c]))).scale;thresholds.push(s);if(pop(mask)<=3)small.push(mask)}
 for(let mask=1;mask<=all;mask++){let h=small.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,thresholds[k]),zero);ok(cmp(h,thresholds[mask])===0,"Helly threshold")}
 let ev=[...new Map([zero,...small.map(k=>thresholds[k])].map(v=>[v.join("/"),v])).values()].sort(cmp);
 let points=[],old=W,first=Array(W+1).fill(null);
 for(let lambda of ev){
  let conflicts=small.filter(k=>cmp(thresholds[k],lambda)>0);
  let minH=W+1,minC=W+1,repair=-1,native=-1;
  for(let d=0;d<=all;d++){
   let hit=conflicts.every(k=>k&d),p=clipped(base,prims(all^d),lambda),valid=p.length>0;maskChecks++;
   ok(hit===valid,"native clipping vs conflict deletion");ok(valid===(cmp(thresholds[all^d],lambda)<=0),"native vs direct LP");
   if(hit&&cost(d)<minH){minH=cost(d);repair=d;}
   if(valid&&cost(d)<minC){minC=cost(d);native=d;}
  }
  // Exact intersection of two independent lines, including base facets.
  let lines=baseRows.map(([a,b,c])=>[BigInt(a),BigInt(b),q(-c)]).concat(prims(all).map(([a,b,c])=>[BigInt(a),BigInt(b),sub(lambda,q(c))]));
  let best=-1,target=null,kept=null;
  const lin=(a,b,p)=>add(mul(q(a),p[0]),mul(q(b),p[1]));
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
   let [a,b,c]=lines[i],[d,e,f]=lines[j],D=a*e-b*d;if(!D)continue;
   let p=[div(sub(mul(c,q(e)),mul(f,q(b))),q(D)),div(sub(mul(f,q(a)),mul(c,q(d))),q(D))];vertices++;
   if(baseRows.some(([a,b,c])=>cmp(lin(a,b,p),q(-c))>0))continue;
   let k=0;for(let z=0;z<m;z++)if(regimes[z].every(([a,b,c])=>cmp(add(lin(a,b,p),q(c)),lambda)<=0))k|=1<<z;
   if(cost(k)>best){best=cost(k);target=p;kept=k;}
  }
  ok(best>=0&&minH===minC&&minH===W-best,"three methods");
  ok(conflicts.every(k=>k&(all^kept)),"arrangement target hits every conflict");
  ok(minH<=old,"monotone");old=minH;
  // maximum weight pairwise disjoint packing, exact DP over used vertices.
  let dp=Array(all+1).fill(-Infinity);dp[0]=0;
  for(let k of conflicts){let v=Math.min(...ids(k).map(i=>costs[i]));for(let u=0;u<=all;u++)if(!(u&k)&&Number.isFinite(dp[u]))dp[u|k]=Math.max(dp[u|k],dp[u]+v)}
  let packing=Math.max(...dp);ok(packing<=minH,"packing lower bound");if(packing<minH)packingGaps++;
  if(minH===0&&conflicts.length)zeroCost++;
  for(let b=minH;b<=W;b++)if(first[b]===null)first[b]=lambda;
  points.push({lambda,conflicts,minH,minC,repair,native,best,target,kept,packing});eventsCount++;
 }
 for(let b=0;b<=W;b++){let direct=null;for(let d=0;d<=all;d++)if(cost(d)<=b){let s=thresholds[all^d];if(direct===null||cmp(s,direct)<0)direct=s}ok(cmp(direct,first[b])===0,"event threshold vs independent subset LP");thresholdChecks++}
 records.push({name,base,regimes,costs,W,m,U,atZero:points[0],thresholdsByBudget:first,...(full?{points,thresholds}: {})});
}
fixture("weighted simplex faces",triangle,[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],[2,7,5]);
fixture("three distinct point targets",square,[[[1,0,0],[0,1,0]],[[-1,0,1],[0,1,0]],[[1,0,0],[0,-1,1]]],[1,1,1]);
fixture("impossible singleton and free deletion",square,[[[0,0,2]],[[0,0,1]],[[0,0,0]]],[0,4,2]);
fixture("all removed required at zero",square,[[[0,0,1]],[[0,0,3]]],[4,2]);
fixture("boundary equality",square,[[[1,0,0]],[[-1,0,1]]],[2,2]);
for(let t=0;t<35;t++){let m=3+rnd(4);fixture("rational "+t,t%3===0?triangle:square,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(7)-3,rnd(7)-3,rnd(7)-3])),Array.from({length:m},()=>rnd(8)))}
ok(records[0].atZero.minH===2,"weighted simplex");ok(records[1].atZero.minH===2&&records[1].atZero.packing===1,"packing gap");ok(records[2].atZero.minH===4,"free deletion");ok(records[3].atZero.repair===3,"empty retention");ok(cmp(records[4].thresholdsByBudget[0],q(1,2))===0,"boundary");
let summary={run:644,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,clipCalls,eventsCount,maskChecks,vertices,packingGaps,zeroCost,thresholdChecks};
console.log(JSON.stringify({summary,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
