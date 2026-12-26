// Run 449: append-only signed affine component receipt, Node.js.
class Receipt{
 constructor(box){
  if(!Array.isArray(box)||!box.length||box.length>16384||box.some(r=>!Array.isArray(r)||r.length!==2||r.some(v=>!Number.isInteger(v)||Math.abs(v)>1000000)||r[0]>r[1]))throw Error('outside box domain');
  this.n=box.length;this.parent=box.map((_,i)=>i);this.sign=box.map(()=>1);this.shift=box.map(()=>0);
  this.size=box.map(()=>1);this.lo=box.map(r=>r[0]);this.hi=box.map(r=>r[1]);
  this.c=box.map(()=>1);this.d=box.map(()=>0);this.count=box.reduce((p,[l,u])=>p*BigInt(u-l+1),1n);this.dead=false;
 }
 find(i){let s=1,d=0,h=0;while(this.parent[i]!==i){d+=s*this.shift[i];s*=this.sign[i];i=this.parent[i];h++}return [i,s,d,h]}
 width(r){return BigInt(this.hi[r]-this.lo[r]+1)}
 reject(){this.dead=true;this.count=0n;return false}
 clamp(r,l,u){
  let w=this.width(r);l=Math.max(l,this.lo[r]);u=Math.min(u,this.hi[r]);
  if(l>u)return this.reject();
  this.lo[r]=l;this.hi[r]=u;this.count=this.count/w*this.width(r);return true
 }
 step(op){
  // malformed action is outside this receipt's declared input domain, not a contradiction.
  if(!Array.isArray(op)||op.length!==4)return "outside";
  let [tag,i,j,p]=op,validIndex=i=>Number.isInteger(i)&&i>=0&&i<this.n;
  if(!validIndex(i)||!Number.isSafeInteger(j)||!Number.isSafeInteger(p)||Math.abs(j)>1000000||Math.abs(p)>1000000||!["edge","band"].includes(tag)||tag==="edge"&&(!validIndex(j)||i===j)||tag==="band"&&j>p)return "outside";
  if(this.dead)return "inconsistent";
  let [a,s,d]=this.find(i);
  if(tag==="band"){let l=s===1?j-d:d-p,u=s===1?p-d:d-j;return this.clamp(a,l,u)?"ok":"inconsistent"}
  let [b,t,e]=this.find(j),q=p-d-e;
  if(a===b){let z=s+t;if(!z)return q===0?"ok":(this.reject(),"inconsistent");let u=q/z;if(!Number.isInteger(u))return this.reject(),"inconsistent";return this.clamp(a,u,u)?"ok":"inconsistent"}
  // t_B = alpha t_A + beta; reverse if size prefers B as parent.
  let alpha=-s*t,beta=t*q;
  if(this.size[a]<this.size[b]){[a,b]=[b,a];beta=-alpha*beta}
  let l=alpha===1?this.lo[b]-beta:beta-this.hi[b],u=alpha===1?this.hi[b]-beta:beta-this.lo[b];
  l=Math.max(this.lo[a],l);u=Math.min(this.hi[a],u);
  if(l>u)return this.reject(),"inconsistent";
  this.count=this.count/this.width(a)/this.width(b);
  this.parent[b]=a;this.sign[b]=alpha;this.shift[b]=beta;this.size[a]+=this.size[b];
  this.lo[a]=l;this.hi[a]=u;this.c[a]+=alpha*this.c[b];this.d[a]+=this.c[b]*beta+this.d[b];this.count*=this.width(a);
  return "ok"
 }
 summary(){
  if(this.dead)return {count:"0",support:[],total:[],canonical:null};
  let support=[],groups=new Map,constant=[];
  for(let i=0;i<this.n;i++){let [r,s,d]=this.find(i),l=s===1?this.lo[r]+d:d-this.hi[r],u=s===1?this.hi[r]+d:d-this.lo[r];support.push([l,u]);if(l===u)constant.push([i,l]);else{if(!groups.has(r))groups.set(r,[]);groups.get(r).push([i,s,d,l,u])}}
  let variable=[...groups.values()].map(v=>{let [r,a,b,l,u]=v[0];return [r,l,u,v.map(([i,s,d])=>[i,s*a,d-s*a*b])]}).sort((a,b)=>a[0]-b[0]);
  let m=new Map([[0,1n]]);
  for(let r=0;r<this.n;r++)if(this.parent[r]===r){let q=new Map;for(let [k,v] of m)for(let t=this.lo[r];t<=this.hi[r];t++){let z=k+this.c[r]*t+this.d[r];q.set(z,(q.get(z)||0n)+v)}m=q}
  return {count:String(this.count),support,total:[...m].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)]),canonical:{constant,variable}}
 }
}
function worlds(box){let out=[],v=[];function go(i){if(i===box.length){out.push([...v]);return}for(let t=box[i][0];t<=box[i][1];t++){v.push(t);go(i+1);v.pop()}}go(0);return out}
const sat=(w,[tag,i,j,p])=>tag==="edge"?w[i]+w[j]===p:j<=w[i]&&w[i]<=p;
function brute(w,n){
 if(!w.length)return {count:"0",support:[],total:[],canonical:null};
 let support=Array.from({length:n},(_,i)=>{let a=w.map(v=>v[i]);return [Math.min(...a),Math.max(...a)]}),constant=[],variable=[],used=new Set,total=new Map;
 for(let i=0;i<n;i++){let [l,u]=support[i];if(l===u){constant.push([i,l]);used.add(i);continue}if(used.has(i))continue;
  let group=[];for(let j=i;j<n;j++){if(used.has(j)||support[j][0]===support[j][1])continue;for(let s of [1,-1]){let d=w[0][j]-s*w[0][i];if(w.every(v=>v[j]===s*v[i]+d)){group.push([j,s,d]);used.add(j);break}}}
  variable.push([i,l,u,group])
 }
 for(let v of w){let t=v.reduce((a,b)=>a+b,0);total.set(t,(total.get(t)||0)+1)}
 return {count:String(w.length),support,total:[...total].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)]),canonical:{constant,variable}}
}
let seed=449;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
let stats={systems:0,prefixes:0,bruteProfiles:0,bruteFilterChecks:0,feasible:0,infeasible:0,canonicalComparisons:0,coordinateComparisons:0,totalCells:0,reversedOrderComparisons:0,malformedChecks:0,maxDepth:0,largeMergeSteps:0},records=[];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function check(box,ops){
 let r=new Receipt(box),w=worlds(box),results=[];
 stats.systems++;stats.bruteProfiles+=w.length;
 function tick(){let a=r.summary(),b=brute(w,box.length);stats.prefixes++;if(!eq(a,b))throw Error("prefix mismatch "+JSON.stringify({box,ops,a,b}));stats.canonicalComparisons++;if(w.length){stats.feasible++;stats.coordinateComparisons+=a.support.length;stats.totalCells+=a.total.length}else stats.infeasible++;results.push(a)}
 tick();
 for(let op of ops){let before=r.count,s=r.step(op);stats.bruteFilterChecks+=w.length;w=w.filter(v=>sat(v,op));if((s==="ok")!==Boolean(w.length)||r.count>before)throw Error("status");tick();for(let i=0;i<box.length;i++)stats.maxDepth=Math.max(stats.maxDepth,r.find(i)[3])}
 let reversed=new Receipt(box);for(let op of [...ops].reverse())reversed.step(op);if(!eq(reversed.summary(),r.summary()))throw Error("order");stats.reversedOrderComparisons++;
 let snapshot=r.summary();for(let op of [["edge",0,0,2],["edge",-1,0,0],["band",0,2,1],["bad",0,1,2],null,["edge",0,1,1000001]]){if(r.step(op)!=="outside"||!eq(r.summary(),snapshot))throw Error("domain");stats.malformedChecks++}
 records.push({box,ops,results});return results
}
for(let k=0;k<1600;k++){
 let n=2+rnd(6),box=Array.from({length:n},()=>{let l=rnd(3);return [l,l+rnd(4)]}),v=box.map(([l,u])=>l+rnd(u-l+1)),ops=[];
 for(let j=0;j<10+rnd(7);j++){
  let i=rnd(n);if(rnd(4)===0){let l=v[i]-rnd(3),u=v[i]+rnd(3);if(k%4===0&&rnd(3)===0){l++;u++}ops.push(["band",i,l,u])}
  else{let h=(i+1+rnd(n-1))%n,p=v[i]+v[h];if(k%4===0&&rnd(4)===0)p+=rnd(2)?1:-1;ops.push(["edge",i,h,p])}
 }
 check(box,ops)
}
// Static count, individual supports and global total histogram coincide; continuation differs.
const box=Array.from({length:4},()=>[0,1]),a=new Receipt(box),b=new Receipt(box);
for(let op of [["edge",0,1,1],["edge",2,3,1]])a.step(op);
for(let op of [["edge",0,2,1],["edge",1,3,1]])b.step(op);
const aa=a.summary(),bb=b.summary(),strip=({canonical,...v})=>v;
if(!eq(strip(aa),strip(bb))||eq(aa.canonical,bb.canonical))throw Error("static");
let probe=["edge",0,1,0];a.step(probe);b.step(probe);let witness={beforeA:aa,beforeB:bb,probe,afterA:a.summary(),afterB:b.summary()};if(a.count!==0n||b.count!==1n)throw Error("continuation");
// Large balanced merges: no full prefix recomputation, exact root count/total invariant and height.
let N=16384,large=new Receipt(Array.from({length:N},()=>[0,1]));
for(let stride=1;stride<N;stride*=2)for(let i=0;i<N;i+=2*stride){if(large.step(["edge",i,i+stride,1])!=="ok")throw Error("large");stats.largeMergeSteps++}
let S=large.summary();if(S.count!=="2"||!eq(S.total,[[N/2,"2"]])||S.support.some(v=>!eq(v,[0,1])))throw Error("large summary");
let depth=Math.max(...Array.from({length:N},(_,i)=>large.find(i)[3]));
if(depth>Math.log2(N))throw Error("height");
let result={scope:"append-only integer band/pair constraints; no retraction, authorization or physical claim",stats,large:{vertices:N,depth,count:S.count,total:S.total},witness};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.fixtures=records;
console.log(JSON.stringify(result));
