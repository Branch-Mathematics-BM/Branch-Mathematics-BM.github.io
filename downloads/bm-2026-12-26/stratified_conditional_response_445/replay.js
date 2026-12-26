// Exact finite-population stratified conditional response receiver.
// Each row [n,a,b] gives total, writer-positive count, response-positive count.
// Pooled overlap K is independently declared; threshold is rational p/q >= 0.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4452026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((s,x)=>s+x,0);
function assert(x,s){if(!x)throw Error(s)}
function bounds([n,a,b],p,q){
 let L=Math.max(0,a+b-n),U=Math.min(a,b),d=a*(n-a);
 let l=Math.max(L,Math.ceil((a*b*q-p*d)/(n*q))),u=Math.min(U,Math.floor((a*b*q+p*d)/(n*q)));
 return {L,U,l,u,forced:l>u};
}
function directGood([n,a,b],k,p,q){
 // Independently compare group response fractions k/a and (b-k)/(n-a).
 return Math.abs(k*(n-a)-(b-k)*a)*q<=p*a*(n-a)
}
function directValues([n,a,b]){
 let out=[];for(let k=0;k<=n;k++)if(k>=0&&a-k>=0&&b-k>=0&&n-a-b+k>=0)out.push(k);return out
}
function greedy(R,K){
 let L=sum(R.map(r=>r.L)),U=sum(R.map(r=>r.U));if(K<L||K>U)return null;
 let low=R.map(r=>r.forced?r.L:r.l),high=R.map(r=>r.forced?r.U:r.u),forced=R.filter(r=>r.forced).length;
 let a=sum(low),b=sum(high),w,extra=0;
 if(K>=a&&K<=b){
  w=low.slice();let z=K-a;for(let i=0;i<R.length;i++){let d=Math.min(z,high[i]-low[i]);w[i]+=d;z-=d}
 }else{
  let up=K>b;w=(up?high:low).slice();let z=up?K-b:a-K;
  let caps=R.map((r,i)=>({i,c:r.forced?0:up?r.U-r.u:r.l-r.L})).sort((a,b)=>b.c-a.c||a.i-b.i);
  for(let {i,c} of caps){if(z===0)break;if(!c)continue;let t=Math.min(c,z);w[i]+=up?t:-t;z-=t;extra++}assert(!z,"capacity");
 }
 return {minimum:forced+extra,w};
}
function oracle(rows,p,q){
 let dp=new Map([[0,[0,0]]]);
 for(let row of rows){let next=new Map();for(let [s,[l,u]] of dp)for(let k of directValues(row)){
  let bad=+!directGood(row,k,p,q),r=s+k,old=next.get(r);
  next.set(r,old?[Math.min(old[0],l+bad),Math.max(old[1],u+bad)]:[l+bad,u+bad])
 }dp=next}
 return dp
}
let counts={systems:0,pooledContracts:0,feasible:0,impossible:0,minComparisons:0,witnessChecks:0,bruteSystems:0,bruteAssignments:0,brutePooled:0,ambiguous:0,forced:0,allWithin:0,lohiChecks:0};
let fixtures=[];
function run(rows,p,q,brute){
 let R=rows.map(r=>bounds(r,p,q)),O=oracle(rows,p,q),data=[];
 for(let i=0;i<rows.length;i++){
  let good=directValues(rows[i]).filter(k=>directGood(rows[i],k,p,q)),r=R[i];assert(JSON.stringify(good)===JSON.stringify(r.forced?[]:A(r.u-r.l+1,j=>r.l+j)),"good interval");counts.lohiChecks++;
 }
 if(brute){
  let D=new Map(),go=(i,s,b)=>{if(i===rows.length){counts.bruteAssignments++;let a=D.get(s);D.set(s,a?[Math.min(a[0],b),Math.max(a[1],b)]:[b,b]);return}for(let k of directValues(rows[i]))go(i+1,s+k,b+ +!directGood(rows[i],k,p,q))};go(0,0,0);counts.bruteSystems++;
  for(let [k,v] of O){assert(JSON.stringify(v)===JSON.stringify(D.get(k)),"raw table enumeration");counts.brutePooled++}
 }
 let Kmax=sum(rows.map(r=>r[0]));
 for(let K=0;K<=Kmax;K++){
  let g=greedy(R,K),o=O.get(K);counts.pooledContracts++;
  assert(!!g===!!o,"feasibility");
  if(!o){counts.impossible++;continue}counts.feasible++;assert(g.minimum===o[0],"min bound");counts.minComparisons++;
  let bad=sum(g.w.map((k,i)=>+!directGood(rows[i],k,p,q)));
  assert(sum(g.w)===K&&g.w.every((k,i)=>directValues(rows[i]).includes(k))&&bad===g.minimum,"min witness");counts.witnessChecks++;
  if(o[0]>0)counts.forced++;else if(o[1]>0)counts.ambiguous++;else counts.allWithin++;
  if(full)data.push({K,min:o[0],max:o[1],minWitness:g.w})
 }
 counts.systems++;if(full)fixtures.push({rows,threshold:[p,q],data})
}
for(let n=2;n<=15;n++)for(let a=1;a<n;a++)for(let b=0;b<=n;b++)for(let [p,q] of [[0,1],[1,5],[1,2]])run([[n,a,b]],p,q,true);
for(let i=0;i<1200;i++){
 let rows=A(2+rnd(6),()=>{let n=2+rnd(13);return[n,1+rnd(n-1),rnd(n+1)]}),q=1+rnd(12),p=rnd(q+1);
 let product=rows.reduce((s,r)=>s*directValues(r).length,1);
 run(rows,p,q,i<300&&product<=35000)
}
const demo=[[4,2,2],[4,2,2]],R=demo.map(r=>bounds(r,0,1)),D=oracle(demo,0,1),K=2;
assert(JSON.stringify(D.get(K))==="[0,2]","pooled cancellation");
const opposite=[0,2],nullWorld=[1,1];
assert(sum(opposite)===sum(nullWorld)&&opposite.every((k,i)=>!directGood(demo[i],k,0,1))&&nullWorld.every((k,i)=>directGood(demo[i],k,0,1)),"null/non-null same pooled receipt");
const cells=A(15,i=>i+1).map(x=>({mask:x,frameworks:["GURF","SHGD","BM","PM"].filter((_,i)=>x&(1<<i))})).sort((a,b)=>a.frameworks.length-b.frameworks.length||a.mask-b.mask);
assert(cells.length===15&&sum(cells.map(c=>c.frameworks.length))===32,"subset matrix");
const edges=cells.flatMap(c=>c.frameworks.length===1?[]:A(4,i=>i).filter(i=>c.mask&(1<<i)).map(i=>[c.mask^(1<<i),c.mask]));
assert(edges.length===28,"immediate containment comparisons");
console.log(JSON.stringify({counts,demo:{rows:demo,K,threshold:[0,1],range:D.get(K),nullWorld,opposite,minimum:greedy(R,K)},matrix:cells,immediateComparisons:edges,...(full?{fixtures}:{})},null,full?0:2));

