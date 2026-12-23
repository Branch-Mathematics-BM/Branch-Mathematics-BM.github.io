// Run 305: budget-anchored toy radial lineage feasibility.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={fixtures:0,shiftContracts:0,rationalQueries:0,assignedGridChecks:0,groupSumComparisons:0,individualVsTotalConflict:0,sourceBudgetRemovesQueries:0,positiveIntervalChecks:0,zeroContinuityChecks:0,examples:[]};
function groups(A,s){
 let T=A.length,n=A[0].length,G=Array.from({length:T},()=>[]);
 for(let t=0;t<T;t++)for(let j=0;j<n;j++)if(t===0||j<s){
  let a=[];for(let p=t,q=j;p<T&&q<n;p++,q+=s)a.push(A[p][q]);G[t].push(a)
 }return G;
}
function scaleOf(G,p){return p===0?1:p**(G.length-1)}
function bounds(a,p,q,sc){
 if(!p){if(a.slice(1).some(([l])=>l>0))return null;return [a[0][0],a[0][1]]}
 let l=0,u=Infinity;
 for(let i=0;i<a.length;i++){
  let factor=sc*q**i/p**i;assert(Number.isInteger(factor),"scale");
  l=Math.max(l,a[i][0]*factor);u=Math.min(u,a[i][1]*factor)
 }return l<=u?[l,u]:null;
}
function fast(G,p,q,caps,total){
 let sc=scaleOf(G,p),B=[],pre=true,local=true,sl=0,su=0;
 for(let t=0;t<G.length;t++){
  let l=0,u=0;
  for(let a of G[t]){
   let z=bounds(a,p,q,sc);if(!z){pre=false;return {ok:false,pre,local:false,B:null}}
   l+=z[0];u+=z[1]
  }
  B.push([l,u]);let lo=Math.max(l,caps[t][0]*sc),hi=Math.min(u,caps[t][1]*sc);
  if(lo>hi)local=false;
  if(t){sl+=lo;su+=hi}
 }
 return {ok:local&&Math.max(sl,total[0]*sc)<=Math.min(su,total[1]*sc),pre,local,B};
}
function reference(G,p,q,caps,total){
 let sc=scaleOf(G,p),per=[];
 for(let t=0;t<G.length;t++){
  let accum=new Set([0]);
  for(let a of G[t]){
   let next=new Set();
   for(let z=0;z<=a[0][1]*sc;z++){
    let valid=true;
    for(let i=0;i<a.length;i++){
     let v=z*p**i,den=sc*q**i;
     if(v<a[i][0]*den||v>a[i][1]*den){valid=false;break}
    }
    S.assignedGridChecks++;
    if(valid)for(let x of accum)next.add(x+z);
   }accum=next;
  }
  let all=[...accum],range=all.length?[Math.min(...all),Math.max(...all)]:null;
  let allowed=all.filter(x=>x>=caps[t][0]*sc&&x<=caps[t][1]*sc);
  per.push({range,allowed});
 }
 if(per.some(x=>!x.allowed.length))return {ok:false,per};
 let acc=new Set([0]);
 for(let t=1;t<per.length;t++){
  let z=new Set();for(let a of acc)for(let b of per[t].allowed)z.add(a+b);acc=z;
 }
 return {ok:[...acc].some(x=>x>=total[0]*sc&&x<=total[1]*sc),per};
}
const grid=[];for(let q=1;q<=3;q++)for(let p=0;p<=q;p++)if(!grid.some(([a,b])=>a*q===b*p))grid.push([p,q]);grid.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
const allgrid=[];for(let q=1;q<=6;q++)for(let p=0;p<=q;p++)if(!allgrid.some(([a,b])=>a*q===b*p))allgrid.push([p,q]);allgrid.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
function run(A,caps,total){
 S.fixtures++;
 for(let s=0;s<A[0].length;s++){
  S.shiftContracts++;let G=groups(A,s);
  for(let [p,q] of grid){
   let a=fast(G,p,q,caps,total),b=reference(G,p,q,caps,total);
   assert(a.ok===b.ok,"budget feasibility");S.rationalQueries++;
   if(a.pre&&a.B)for(let i=0;i<G.length;i++){
    let r=b.per[i].range;assert(r&&a.B[i][0]===r[0]&&a.B[i][1]===r[1],"group range");S.groupSumComparisons++;
   }
   if(a.local&&!a.ok)S.individualVsTotalConflict++;
   if(a.pre&&!a.ok)S.sourceBudgetRemovesQueries++;
  }
  let f=allgrid.map(([p,q])=>fast(G,p,q,caps,total).ok),first=f.indexOf(true),last=f.lastIndexOf(true);
  if(first>=0)for(let i=first;i<=last;i++)assert(f[i],"nonconvex alpha");
  S.positiveIntervalChecks++;if(f[0]){assert(first===0,"zero");S.zeroContinuityChecks++}
 }
}
let seed=305;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const types=[[0,1],[1,2],[2,3]];
function gen(a,n){
 if(!n){let A=[a.slice(0,2),a.slice(2,4),a.slice(4,6)],caps=[[0,6],[rnd(3),4],[rnd(3),4]],v=rnd(6);run(A,caps,[v,v+rnd(4)]);return}
 for(let b of types)gen([...a,b],n-1)
}gen([],6);
for(let i=0;i<2000;i++){
 let T=2+rnd(3),n=2+rnd(3),A=[],caps=[];
 for(let t=0;t<T;t++){
  let a=[];for(let j=0;j<n;j++){let l=rnd(4);a.push([l,l+rnd(3)])}A.push(a);
  let l=rnd(6);caps.push([l,l+rnd(8)])
 }let l=rnd(9);run(A,caps,[l,l+rnd(12)]);
}
let E=[[64,32,16,8],[32,16,8,4],[16,8,4,2]].map(a=>a.map(v=>[v,v]));
let caps=E.map(()=>[0,1000]);
for(let s=0;s<4;s++){
 let G=groups(E,s),q=2**(s+1),a=fast(G,1,q,caps,[0,1000]),b=fast(G,1,q,caps,[72,72]),c=fast(G,1,q,caps,[40,80]);
 S.examples.push({shift:s,alpha:[1,q],injection:a.B.slice(1).map(x=>x[0]),totalInjection:a.B.slice(1).reduce((s,x)=>s+x[0],0),exact72:b.ok,interval40to80:c.ok});
}
let A=[[[0,3],[0,3]],[[0,3],[0,3]],[[0,3],[0,3]]],G=groups(A,1);
let a=fast(G,1,1,[[0,6],[2,3],[2,3]],[0,3]);assert(a.local&&!a.ok,"witness");
S.examples.push({kind:"individually feasible local allowances but impossible cumulative cap",groupIntervals:a.B,caps:[[0,6],[2,3],[2,3]],total:[0,3],local:a.local,global:a.ok});
console.log(JSON.stringify(S,null,2));
