const full=process.argv.includes("--full");let seed=6412026,checks=0,systems=0,feasible=0,clipCalls=0;const records=[],simplices=[];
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
function fixture(name,base,regimes,centers){let m=regimes.length,maskAll=(1<<m)-1,U=Math.max(0,...regimes.flat().map(([a,b,c])=>Math.max(a,0)+Math.max(b,0)+c)),fixed=[[-1,0,0,0],[0,-1,0,0],[1,0,0,1],[0,1,0,1],[0,0,-1,0],[0,0,1,U]];if(base===triangle)fixed.push([1,1,0,1]);let vals=[],smallMax=zero,pairMax=zero,fullScale=null,grid=0,gaps=0;let masks=Array.from({length:maskAll},(_,j)=>j+1).filter(v=>pop(v)<=3||v===maskAll);
for(let mask of masks){let ids=Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1),p=ids.flatMap(i=>regimes[i]),sol=lp(fixed.concat(p.map(([a,b,c])=>[a,b,-1,-c]))),s=sol.scale;
ok(cmp(s,zero)>=0&&cmp(s,q(U))<=0,"valid bounds");
let at=clipped(base,p,s);ok(at.length>0,"native clipping at optimum");if(cmp(s,zero)>0)ok(clipped(base,p,div(s,q(2))).length===0,"lower scale infeasible");
for(let l=0;l<=4;l++){let test=q(U*l,4);ok((clipped(base,p,test).length>0)===(cmp(test,s)>=0),"scale membership");grid++}
for(let w of at){ok(p.every(([a,b,c])=>cmp(add(add(mul(q(a),w[0]),mul(q(b),w[1])),q(c)),s)<=0),"polygon witness");}
if(ids.length<=3)smallMax=max(smallMax,s);if(ids.length<=2)pairMax=max(pairMax,s);if(mask===maskAll)fullScale=s;
vals.push({mask,ids,scale:s,witness:sol.witness,at});
}
ok(cmp(smallMax,fullScale)===0,"Helly max triples");
let dict=new Map(vals.map(v=>[v.mask,v.scale]));for(let v of vals)for(let u of vals)if((u.mask&v.mask)===u.mask)ok(cmp(u.scale,v.scale)<=0,"monotonic subset");
let pairGap=cmp(pairMax,fullScale)<0;
let zGap=q(Math.max(...centers)-Math.min(...centers),8),joint=max(fullScale,zGap);
ok(cmp(joint,fullScale)>=0,"common law bound");
let zmid=q(Math.max(...centers)+Math.min(...centers),8),abs=x=>x[0]<0n?q(-x[0],x[1]):x,ztest=centers.every(c=>cmp(abs(sub(zmid,q(c,4))),joint)<=0);ok(ztest,"shared hidden coordinate witness");
let zlo=centers.reduce((s,c)=>max(s,sub(q(c,4),joint)),zero),zhi=centers.reduce((s,c)=>cmp(s,add(q(c,4),joint))<0?s:add(q(c,4),joint),one);ok(cmp(zlo,zhi)<=0,"native common hidden interval");
if(cmp(joint,zero)>0){let mid=div(joint,q(2)),lo=centers.reduce((s,c)=>max(s,sub(q(c,4),mid)),zero),hi=centers.reduce((s,c)=>cmp(s,add(q(c,4),mid))<0?s:add(q(c,4),mid),one);ok(cmp(lo,hi)>0||!clipped(base,regimes.flat(),mid).length,"joint midpoint rejected");}
if(cmp(zGap,fullScale)>0){ok(cmp(zGap,joint)===0,"strict hidden gap");}
let birth=Array.from({length:m},(_,i)=>dict.get(1<<i)),events=vals.filter(v=>v.ids.length<=2).map(v=>v.scale).sort(cmp);
function conn(s,independent=false){if(birth.some(v=>cmp(v,s)>0))return false;let reach=new Set([0]);for(let old=-1;old!==reach.size;){old=reach.size;for(let i of [...reach])for(let j=0;j<m;j++)if(i!==j){let edge=independent?clipped(base,regimes[i].concat(regimes[j]),s).length>0:cmp(dict.get((1<<i)|(1<<j)),s)<=0;if(edge)reach.add(j)}}return reach.size===m}
let connectedScale=events.find(s=>conn(s)),nativeConnected=events.find(s=>conn(s,true));ok(connectedScale&&nativeConnected&&cmp(connectedScale,nativeConnected)===0&&cmp(connectedScale,pairMax)<=0,"connection threshold");for(let e of events)ok(conn(e)===conn(e,true),"native connectivity");
let minimal=vals.filter(v=>cmp(v.scale,fullScale)===0).reduce((s,v)=>Math.min(s,v.ids.length),m);
records.push({name,base,regimes,centers,U,m,subsets:vals.length,grid,fullScale,pairMax,tripleMax:smallMax,joint,hiddenThreshold:zGap,pairGap,connectedScale,minimal,...(full?{vals}:{})})
}
fixture("sharp planar simplex",triangle,[[[1,0,0]],[[0,1,0]],[[-1,-1,1]]],[0,0,0]);
fixture("hidden law disagreement",square,[[[0,0,0]],[[0,0,0]]],[0,4]);
fixture("pair chain but no common target",square,[[[4,0,0]],[[-4,0,2],[4,0,-2]],[[-4,0,4]]],[0,2,4]);
fixture("flat ties",square,[[[0,0,1]],[[0,0,1]],[[0,0,0]]],[1,1,1]);
for(let t=0;t<45;t++){let m=3+rnd(4);let p=Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(9)-4,rnd(9)-4,rnd(7)-3]));fixture("rational "+t,t%3===0?triangle:square,p,Array.from({length:m},()=>rnd(5)))}
for(let r=0;r<=7;r++){let n=r+1,all=(1<<n)-1,proper=0,threshold=q(1,n);for(let s=1;s<all;s++){let excluded=Array.from({length:n},(_,i)=>i).find(i=>!(s>>i&1)),x=Array.from({length:n},(_,i)=>+(i===excluded));ok(x.reduce((a,b)=>a+b,0)===1&&x.every((v,i)=>!(s>>i&1)||v===0),"proper simplex face");proper++}let u=Array(n).fill(threshold);ok(u.reduce(add,zero)[0]===1n&&cmp(u.reduce(add,zero),one)===0,"uniform simplex");ok(cmp(mul(q(n),div(threshold,q(2))),one)<0,"lower impossible via sum");simplices.push({r,n,proper,threshold,uniform:u,properThreshold:zero})}
let tot=k=>records.reduce((s,r)=>s+r[k],0),summary={run:641,checks,fixtures:records.length,regimes:tot("m"),subsets:tot("subsets"),systems,feasible,clipCalls,scaleGrid:tot("grid"),connGaps:records.filter(r=>cmp(r.connectedScale,r.fullScale)<0).length,pairGaps:records.filter(r=>r.pairGap).length,hiddenGaps:records.filter(r=>cmp(r.joint,r.fullScale)>0).length,minimalTriple:records.filter(r=>r.minimal===3).length,minimalPair:records.filter(r=>r.minimal===2).length,minimalSingle:records.filter(r=>r.minimal===1).length,simplexDimensions:simplices.length,simplexProper:simplices.reduce((s,x)=>s+x.proper,0)};
console.log(JSON.stringify({summary,simplices,records:full?records:records.slice(0,4)},(_,v)=>typeof v==="bigint"?String(v):v));
