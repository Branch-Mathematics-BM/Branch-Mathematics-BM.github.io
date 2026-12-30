const full=process.argv.includes("--full");let seed=6472026,checks=0,systems=0,feasible=0,clipCalls=0;const records=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>24)%n}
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


let eventsCount=0,maskChecks=0,vertices=0,productPoints=0,thresholdChecks=0,strictLower=0,strictUpper=0,strictBoth=0;
const min=(a,b)=>cmp(a,b)<=0?a:b,abs=a=>a[0]<0n?q(-a[0],a[1]):a;
function fixture(name,base,regimes,centers,costs){
 let m=regimes.length,all=(1<<m)-1,ids=mask=>Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1),cost=mask=>ids(mask).reduce((s,i)=>s+costs[i],0),W=cost(all),prims=mask=>ids(mask).flatMap(i=>regimes[i]),U=Math.max(0,...prims(all).map(([a,b,c])=>Math.max(a,0)+Math.max(b,0)+c)),baseRows=[[-1,0,0],[0,-1,0],[1,0,-1],[0,1,-1]];
 if(base===triangle)baseRows.push([1,1,-1]);
 let fixed=baseRows.map(([a,b,c])=>[a,b,0,-c]).concat([[0,0,-1,0],[0,0,1,U]]);
 let ts=[zero],hs=[zero],js=[zero],small=[],pairs=[];
 for(let mask=1;mask<=all;mask++){let s=lp(fixed.concat(prims(mask).map(([a,b,c])=>[a,b,-1,-c]))).scale,z=ids(mask).map(i=>centers[i]),h=q(Math.max(...z)-Math.min(...z),8);ts.push(s);hs.push(h);js.push(max(s,h));if(pop(mask)<=3)small.push(mask);if(pop(mask)===2)pairs.push(mask)}
 for(let mask=1;mask<=all;mask++){let t=small.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,ts[k]),zero),h=pairs.filter(k=>(k&mask)===k).reduce((v,k)=>max(v,hs[k]),zero);ok(cmp(t,ts[mask])===0&&cmp(h,hs[mask])===0,"small conflict threshold")}
 let ev=[...new Map([zero,...small.map(k=>ts[k]),...pairs.map(k=>hs[k])].map(v=>[v.join("/"),v])).values()].sort(cmp);
 let points=[],old=[W,W,W],first=Array.from({length:3},()=>Array(W+1).fill(null));
 for(let lambda of ev){
  let eT=small.filter(k=>cmp(ts[k],lambda)>0),eH=pairs.filter(k=>cmp(hs[k],lambda)>0),eJ=[...new Set(eT.concat(eH))],edges=[eT,eH,eJ],minHit=[W+1,W+1,W+1],minNative=[W+1,W+1,W+1],rep=[-1,-1,-1],repNative=[-1,-1,-1];
  for(let d=0;d<=all;d++){
   let s=all^d,t=clipped(base,prims(s),lambda).length>0,lo=zero,hi=one;
   for(let i of ids(s)){lo=max(lo,sub(q(centers[i],4),lambda));hi=min(hi,add(q(centers[i],4),lambda))}
   let h=cmp(lo,hi)<=0,valid=[t,h,t&&h];maskChecks++;
   for(let k=0;k<3;k++){let hit=edges[k].every(e=>e&d);ok(hit===valid[k],"conflict vs native");ok(valid[k]===(cmp([ts,hs,js][k][s],lambda)<=0),"native vs threshold");if(hit&&cost(d)<minHit[k]){minHit[k]=cost(d);rep[k]=d}if(valid[k]&&cost(d)<minNative[k]){minNative[k]=cost(d);repNative[k]=d}}
  }
  let lines=baseRows.map(([a,b,c])=>[BigInt(a),BigInt(b),q(-c)]).concat(prims(all).map(([a,b,c])=>[BigInt(a),BigInt(b),sub(lambda,q(c))]));
  const lin=(a,b,p)=>add(mul(q(a),p[0]),mul(q(b),p[1]));
  let tp=[];
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
   let [a,b,c]=lines[i],[d,e,f]=lines[j],D=a*e-b*d;if(!D)continue;
   let p=[div(sub(mul(c,q(e)),mul(f,q(b))),q(D)),div(sub(mul(f,q(a)),mul(c,q(d))),q(D))];vertices++;
   if(baseRows.some(([a,b,c])=>cmp(lin(a,b,p),q(-c))>0))continue;
   let k=0;for(let z=0;z<m;z++)if(regimes[z].every(([a,b,c])=>cmp(add(lin(a,b,p),q(c)),lambda)<=0))k|=1<<z;
   tp.push({p,k});
  }
  let ze=[zero,one];for(let c of centers){ze.push(max(zero,sub(q(c,4),lambda)),min(one,add(q(c,4),lambda)))}
  let zp=[...new Map(ze.map(v=>[v.join("/"),v])).values()].map(z=>({z,k:centers.reduce((k,c,i)=>cmp(abs(sub(z,q(c,4))),lambda)<=0?k|1<<i:k,0)}));
  let a=[...new Map(tp.map(v=>[key(v.p),v])).values()],best=[-1,-1,-1],witness=[null,null,null];
  for(let t of a){if(cost(t.k)>best[0]){best[0]=cost(t.k);witness[0]=t}for(let z of zp){productPoints++;if(cost(z.k)>best[1]){best[1]=cost(z.k);witness[1]=z}let k=t.k&z.k;if(cost(k)>best[2]){best[2]=cost(k);witness[2]={p:t.p,z:z.z,k}}}}
  for(let k=0;k<3;k++){ok(minHit[k]===minNative[k]&&minHit[k]===W-best[k],"three exact repair methods");ok(edges[k].every(e=>e&(all^witness[k].k)),"arrangement witness");ok(minHit[k]<=old[k],"monotone");old[k]=minHit[k];for(let b=minHit[k];b<=W;b++)if(first[k][b]===null)first[k][b]=lambda}
  let [t,h,j]=minHit,lo=Math.max(t,h),hi=t+h;ok(lo<=j&&j<=hi,"cost sandwich");ok(eJ.every(e=>e&(rep[0]|rep[1])),"union repair witness");if(j>lo)strictLower++;if(j<hi)strictUpper++;if(j>lo&&j<hi)strictBoth++;
  points.push({lambda,eT,eH,minHit,minNative,rep,repNative,best,witness,lo,hi});eventsCount++;
 }
 for(let k=0;k<3;k++)for(let b=0;b<=W;b++){let best=null;for(let d=0;d<=all;d++)if(cost(d)<=b){let s=[ts,hs,js][k][all^d];if(best===null||cmp(s,best)<0)best=s}ok(cmp(best,first[k][b])===0,"budget event vs native subset thresholds");thresholdChecks++}
 if(name==="disjoint conflicts"){let v=points.find(p=>cmp(p.lambda,q(1,4))===0);ok(v&&v.minHit.join(",")==="1,1,2","strict lower equality upper control")}
 if(name==="shared conflict"){ok(points[0].minHit.join(",")==="1,1,1","strict upper equality lower control")}
 records.push({name,base,regimes,centers,costs,W,m,U,atZero:points[0],thresholdsByBudget:first,...(full?{points,ts,hs,js}:{})});
}
fixture("disjoint conflicts",square,[[[4,0,0]],[[-4,0,4]],[[0,0,0]],[[0,0,0]]],[2,2,0,4],[1,1,1,1]);
fixture("shared conflict",square,[[[1,0,0]],[[-1,0,1]]],[0,4],[1,1]);
fixture("weights free impossible singleton",square,[[[0,0,2]],[[0,0,1]],[[0,0,0]]],[0,4,2],[0,4,2]);
fixture("simplex target triple and hidden pair",triangle,[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],[0,2,4],[2,7,5]);
fixture("all zero weights",square,[[[0,0,3]],[[0,0,2]]],[0,4],[0,0]);
for(let t=0;t<35;t++){let m=3+rnd(4);fixture("rational "+t,t%3===0?triangle:square,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(7)-3,rnd(7)-3,rnd(7)-3])),Array.from({length:m},()=>rnd(5)),Array.from({length:m},()=>rnd(8)))}
let summary={run:647,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,clipCalls,eventsCount,maskChecks,vertices,productPoints,strictLower,strictUpper,strictBoth,thresholdChecks};
console.log(JSON.stringify({summary,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
