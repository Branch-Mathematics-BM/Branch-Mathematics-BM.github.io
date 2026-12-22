let seed=216;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function solve(n,cs,a,b){
 const edges=[];
 for(const [l,r,lo,hi] of cs)edges.push([l,r,hi],[r,l,-lo]);
 for(let j=0;j<n;j++)edges.push([j,j+1,1],[j+1,j,0]);
 function dist(s){
  let d=Array(n+1).fill(Infinity);d[s]=0;
  for(let i=0;i<=n;i++){
   let any=false;
   for(const [u,v,w] of edges)if(d[u]+w<d[v]){d[v]=d[u]+w;any=true;}
   if(!any)return d;
  }
  return null;
 }
 const x=dist(a);if(!x)return null;
 const y=dist(b);if(!y)throw Error("inconsistent cycle check");
 const bits=d=>d.slice(1).map((v,j)=>v-d[j]);
 return {lo:-y[a]||0,hi:x[b],lower:bits(y),upper:bits(x)};
}
function valid(cs,b){return b.every(x=>x===0||x===1)&&cs.every(([l,r,lo,hi])=>{let q=b.slice(l,r).reduce((a,c)=>a+c,0);return q>=lo&&q<=hi;});}
let cases=0,queries=0,witnesses=0,rejected=0,allCounts=0;
for(let z=0;z<6000;z++){
 const n=2+r(8),k=1+r(n),cs=[];
 for(let i=0;i+k<=n;i++)cs.push([i,i+k,1,k]); // no run of k ones, select zero positions
 for(let j=0,m=r(8);j<m;j++){
  let l=r(n),h=l+1+r(n-l),x=r(h-l+1),y=r(h-l+1);
  cs.push([l,h,Math.min(x,y),Math.max(x,y)]);
 }
 const Bs=[];
 for(let m=0;m<1<<n;m++){
  const v=Array.from({length:n},(_,j)=>m>>j&1);if(valid(cs,v))Bs.push(v);
 }
 cases++;
 if(!Bs.length)rejected++;
 for(let a=0;a<n;a++)for(let b=a+1;b<=n;b++){
  queries++;
  const f=solve(n,cs,a,b),q=v=>v.slice(a,b).reduce((x,y)=>x+y,0);
  if(!Bs.length){if(f)throw Error("spurious feasible");continue;}
  const S=new Set(Bs.map(q)),lo=Math.min(...S),hi=Math.max(...S);
  if(!f||f.lo!==lo||f.hi!==hi||S.size!==hi-lo+1)throw Error("range");
  for(const [v,t] of [[f.lower,lo],[f.upper,hi]]){if(!valid(cs,v)||q(v)!==t)throw Error("witness");witnesses++;}
  allCounts+=S.size;
 }
}
const c=[[0,2,1,1]],a=solve(2,c,0,1),b=solve(2,c,1,2);
if(a.hi!==1||b.hi!==1||solve(2,[...c,[0,1,1,1],[1,2,1,1]],0,2)!==null)throw Error("joint control");
console.log(JSON.stringify({cases,queries,witnesses,rejected,allCounts,jointControl:{separateRanges:[[a.lo,a.hi],[b.lo,b.hi]],jointMaximaFeasible:false}},null,2));
