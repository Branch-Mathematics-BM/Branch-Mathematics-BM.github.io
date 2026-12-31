"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6532026;
const records=[];
function ck(t,msg){checks++;if(!t)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function safe(x){if(!Number.isSafeInteger(x))throw Error("unsafe integer");return x}const times=(a,b)=>safe(a*b);
const add=(a,b)=>rat(safe(times(a[0],b[1])+times(b[0],a[1])),times(a[1],b[1])),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(times(a[0],b[0]),times(a[1],b[1])),div=(a,b)=>rat(times(a[0],b[1]),times(a[1],b[0])),cmp=(a,b)=>Math.sign(safe(times(a[0],b[1])-times(b[0],a[1]))),Z=[0,1],O=[1,1];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function combos(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combos(n,k,fn,[...a,j],j+1)}
function det(a){let n=a.length;if(n===1)return a[0][0];if(n===2)return a[0][0]*a[1][1]-a[0][1]*a[1][0];let s=0;for(let i=0;i<n;i++)s+=(i%2?-1:1)*a[0][i]*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i)));if(!Number.isSafeInteger(s))throw Error("unsafe determinant");return s}
function normalize(rows){let m=new Map();for(let r of rows){let g=r.reduce((a,b)=>a?gcd(a,b):Math.abs(b),0)||1;let q=r.map(x=>x/g);m.set(q.join(","),q)}return [...m.values()]}
function vertex(rows, ix, n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]);let d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}for(let r of rows){let v=p.reduce((s,x,i)=>s+x*r[i],0),u=d*r[n];if(!Number.isSafeInteger(v)||!Number.isSafeInteger(u))throw Error("unsafe comparison");if(v>u)return null}return {p,d}}
function lp(rows,n,stop=false){rows=normalize(rows);let best=null;combos(rows.length,n,ix=>{if(stop&&best)return;systems++;if(stop)nativeSystems++;let v=vertex(rows,ix,n);if(!v)return;feasible++;if(!best||v.p[n-1]*best.d<best.p[n-1]*v.d)best=v});return best}
function carrier(t){return [[-1,0,0,0,0],[1,0,0,0,1],[0,-1,0,0,0],[0,1,0,0,1],[0,0,-1,0,0],[0,0,1,0,1],...(t?[[1,1,1,0,1]]:[])]}
function rowsFor(t,g){return [...carrier(t),...g.map(([a,b,c,d])=>[a,b,c,-1,-d])]}
function project(rows){let pos=rows.filter(r=>r[2]>0),neg=rows.filter(r=>r[2]<0),zero=rows.filter(r=>!r[2]);let out=zero.map(r=>[r[0],r[1],r[3],r[4]]);for(let p of pos)for(let n of neg)out.push([0,1,3,4].map(k=>-n[2]*p[k]+p[2]*n[k]));return normalize(out)}
function fix(rows,l,n){return rows.map(r=>[...r.slice(0,n).map(x=>x*l[1]),r[n+1]*l[1]-r[n]*l[0]])}
function interval(rows,x,y,l){intervals++;let lo=Z,hi=O;for(let [a,b,c,d,e] of rows){let rhs=sub(sub(sub(rat(e),mul(rat(a),x)),mul(rat(b),y)),mul(rat(d),l));if(!c){if(cmp(rhs,Z)<0)return null}else{let q=div(rhs,rat(c));if(c>0&&cmp(q,hi)<0)hi=q;if(c<0&&cmp(q,lo)>0)lo=q}}return cmp(lo,hi)<=0?[lo,hi]:null}
function clip(poly,row){clips++;if(!poly.length)return poly;let [a,b,e]=row;function f(p){return sub(add(mul(rat(a),p[0]),mul(rat(b),p[1])),rat(e))}let out=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],fp=f(p),fq=f(q),ip=cmp(fp,Z)<=0,iq=cmp(fq,Z)<=0;if(ip)out.push(p);if(ip!==iq){let u=div(fp,sub(fp,fq));out.push(p.map((v,j)=>add(v,mul(u,sub(q[j],v)))))}}return out.filter((p,i)=>!i||p.some((v,j)=>cmp(v,out[i-1][j])))}
function targetAt(pr,l){let p=[[Z,Z],[O,Z],[O,O],[Z,O]];for(let r of fix(pr,l,2))p=clip(p,r);return p}
function count(k){let n=0;while(k){n+=k&1;k>>=1}return n}

let arrSystems=0,arrPoints=0,maskChecks=0,events=0,midpoints=0,budgetChecks=0,strictRepair=0,strictArrival=0,zeroWeights=0;
function intersect(rows,ix,n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]),d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}return {p,d}}
function admissible(rows,v){return rows.every(r=>{let l=v.p.reduce((s,x,i)=>safe(s+times(x,r[i])),0),u=times(v.d,r[v.p.length]);return l<=u})}
function planes(rows,n){let map=new Map();for(let r of normalize(rows)){let f=r.slice(0,n).find(x=>x);if(!f)continue;let q=f<0?r.map(x=>-x):r;map.set(q.join(","),q)}return [...map.values()]}
function depth(t,natives,projs,l,weights,mode){
 let n=mode===0?2:3,base=mode===0?fix(project(carrier(t)),l,2):fix(carrier(t),l,3),rs=mode===0?projs.map(r=>fix(r,l,2)):natives.map(r=>fix(r,l,3));
 let rows=planes([...base,...rs.flat()],n),best=-1,witness=null,seen=new Set();
 combos(rows.length,n,ix=>{arrSystems++;let v=intersect(rows,ix,n);if(!v||!admissible(base,v))return;let p=v.p.map(x=>rat(x,v.d)),key=p.map(r=>r.join("/")).join(",");if(seen.has(key))return;seen.add(key);arrPoints++;
 let mask=0,score=0,zs=[];for(let i=0;i<weights.length;i++){let z=mode===0?interval(natives[i],p[0],p[1],l):null,ok=mode===0?Boolean(z):admissible(rs[i],v);if(mode===0)ck(ok===admissible(rs[i],v),"projected membership from interval");if(ok){mask|=1<<i;score+=weights[i]}if(mode===0)zs.push(z)}
 if(score>best){best=score;witness={p,mask,zs}}
 });ck(best>=0,"carrier candidate");return {best,witness}
}
function fixture(name,t,gs,weights){
 let m=gs.length,all=(1<<m)-1,W=weights.reduce((s,x)=>s+x,0),U=Math.max(0,...gs.flat().map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d));
 zeroWeights+=weights.filter(x=>!x).length;
 let natives=gs.map(g=>rowsFor(t,g)),projs=natives.map(project),subs=[{mask:0,cost:W,lP:Z,lN:Z}];
 for(let mask=1;mask<=all;mask++){
  let ix=gs.map((_,i)=>i).filter(i=>mask>>i&1),nr=normalize(ix.flatMap(i=>natives[i])),pr=normalize(ix.flatMap(i=>projs[i]));
  let N=lp([...nr,[0,0,0,-1,0],[0,0,0,1,U]],4),P=lp([...pr,[0,0,-1,0],[0,0,1,U]],3);
  ck(N&&P,"bounded feasible LP");let lN=rat(N.p[3],N.d),lP=rat(P.p[2],P.d);ck(cmp(lP,lN)<=0,"projection order");
  let cost=weights.reduce((s,w,i)=>s+((mask>>i&1)?0:w),0),xy=P.p.slice(0,2).map(v=>rat(v,P.d)),xyz=N.p.slice(0,3).map(v=>rat(v,N.d)),zs=ix.map(i=>interval(natives[i],...xy,lP));ck(zs.every(Boolean),"native interval witness");
  ck(admissible(fix(nr,lN,3),{p:N.p.slice(0,3),d:N.d}),"native optimum witness");
  subs.push({mask,cost,lP,lN,xy,xyz,zs});
 }
 let es=[Z,rat(U)];for(let s of subs)for(let v of [s.lP,s.lN])es.push(v);
 es=es.sort(cmp).filter((r,i,a)=>!i||cmp(r,a[i-1]));events+=es.length;
 let scales=es.flatMap((v,i)=>i===es.length-1?[{l:v,event:true}]:[{l:v,event:true},{l:div(add(v,es[i+1]),[2,1]),event:false}]);midpoints+=scales.filter(v=>!v.event).length;
 let rows=[];
 for(let {l,event} of scales){
  let costs=[],modes=[];
  for(let mode=0;mode<2;mode++){
   let k=mode===0?"lP":"lN",bound=mode===0?3:4,conf=subs.filter(s=>s.mask&&count(s.mask)<=bound&&cmp(s[k],l)>0).map(s=>s.mask);
   let min=conf.filter(e=>!conf.some(f=>f!==e&&(f&e)===f));
   let bestDirect=W,bestHit=W,maskD=0,maskH=0;
   for(let s of subs){let good=cmp(s[k],l)<=0,hit=min.every(e=>(s.mask&e)!==e);maskChecks++;ck(good===hit,"small conflict hitting equals direct intersection");if(good&&s.cost<bestDirect){bestDirect=s.cost;maskD=s.mask}if(hit&&s.cost<bestHit){bestHit=s.cost;maskH=s.mask}}
   let d=depth(t,natives,projs,l,weights,mode);ck(bestDirect===bestHit&&bestHit===W-d.best,"direct hitting arrangement depth");
   ck(subs[d.witness.mask].cost===bestDirect&&cmp(subs[d.witness.mask][k],l)<=0,"arrangement native witness");
   costs.push(bestDirect);modes.push({minimalConflicts:min,bestDirect,bestHit,maskD,maskH,depth:d});
  }
  ck(costs[0]<=costs[1],"repair order");if(costs[0]<costs[1])strictRepair++;
  rows.push({l,event,costs,modes});
 }
 let budgets=[];
 for(let B=0;B<=W;B++){let out=[];for(let mode=0;mode<2;mode++){
  let k=mode===0?"lP":"lN",direct=subs.filter(s=>s.cost<=B).reduce((v,s)=>cmp(s[k],v)<0?s[k]:v,rat(U)),first=rows.find(r=>r.event&&r.costs[mode]<=B);budgetChecks++;ck(first&&cmp(first.l,direct)===0,"budget event optimal");out.push(direct);
 }ck(cmp(out[0],out[1])<=0,"budget target order");if(cmp(out[0],out[1])<0)strictArrival++;budgets.push({B,scale:out})}
 records.push({name,t,gs,weights,W,m,U,atZero:rows[0],budgets,...(full?{subs,rows}:{})})
}
fixture("sharp tetra weighted",true,[[[1,0,0,0]],[[0,1,0,0]],[[0,0,1,0]],[[-1,-1,-1,1]]],[4,2,3,1]);
ck(records[0].atZero.costs[0]===0&&records[0].atZero.costs[1]===1,"sharp tetra cost");
fixture("coupled carrier x/z",true,[[[-1,0,0,1]],[[0,0,-1,1]]],[5,7]);
ck(records[1].atZero.costs.every(x=>x===5),"coupled carrier forces repair");
fixture("hidden split plus zero-weight",false,[[[0,0,1,0]],[[0,0,-1,1]],[[0,0,0,2]]],[1,3,0]);
ck(records[2].atZero.costs.join(",")==="0,1","hidden split sharp");
fixture("target triangle",false,[[[1,0,0,0]],[[0,1,0,0]],[[-1,-1,0,1]]],[1,2,3]);
ck(records[3].atZero.costs.join(",")==="1,1","target sharp");
fixture("free deletion all zero",true,[[[1,0,0,0]],[[0,0,0,2]]],[0,0]);
for(let i=0;i<20;i++){let m=3+rnd(2);fixture("rational "+i,i%2===0,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>Array.from({length:4},()=>rnd(5)-2))),Array.from({length:m},()=>rnd(6)))}
console.log(JSON.stringify({summary:{run:653,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,arrSystems,arrPoints,intervals,maskChecks,events,midpoints,budgetChecks,strictRepair,strictArrival,zeroWeights},records:full?records:records.slice(0,5)}));
