"use strict";
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function intersect(cs){
  let lo=null,hi=null;
  for(const [a,b] of cs){ // a*s <= b
    if(!a){if(b<0)return {ok:false};continue;}
    const v=a>0?[b,a]:[-b,-a];
    if(a>0&&(!hi||cmp(v,hi)<0))hi=v;
    if(a<0&&(!lo||cmp(v,lo)>0))lo=v;
  }
  return lo&&hi&&cmp(lo,hi)>0?{ok:false}:{ok:true,lo,hi};
}
function closure(n,edges,rows){
  const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
  for(const [i,j,w] of edges)d[i][j]=Math.min(d[i][j],w);
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
  if(d.some((r,i)=>r[i]<0))return {ok:false};
  const cs=[];
  for(const i of rows)for(const j of rows)if(Number.isFinite(d[i.g][j.g]))
    cs.push([i.x-j.x,i.u-j.l+d[i.g][j.g]]);
  return intersect(cs);
}
function cycles(n,edges,rows){
  // Adjacent row and original link inequalities only, with no closure.
  const adj=Array.from({length:n+1},()=>[]);
  for(const [i,j,w] of edges)adj[i].push([j,w,0]);
  for(const r of rows){adj[n].push([r.g,r.u,-r.x]);adj[r.g].push([n,-r.l,r.x]);}
  const cs=[];
  function walk(start,v,seen,b,c){
    for(const [w,d,e] of adj[v]){
      if(w===start){cs.push([-c-e,b+d]);continue;}
      if(w<start||seen.has(w))continue;
      seen.add(w);walk(start,w,seen,b+d,c+e);seen.delete(w);
    }
  }
  for(let i=0;i<=n;i++)walk(i,i,new Set([i]),0,0);
  return intersect(cs);
}
const same=(a,b)=>a.ok===b.ok&&(!a.ok||["lo","hi"].every(k=>a[k]&&b[k]?cmp(a[k],b[k])===0:a[k]===b[k]));
const arc=[[0,1],[1,2],[0,2],[2,0],[1,0],[2,1]], weights=[null,-1,0,1];
const opts=[[-1,-1],[0,0],[0,1],[1,1]], xs=[[0,1,2],[0,0,1],[2,0,1]];
let cases=0, feasible=0,graphFailures=0, bounded=0;
for(let c=0;c<weights.length**arc.length;c++){
 let v=c;const es=[];
 for(const [a,b] of arc){const w=weights[v%weights.length];v=Math.floor(v/weights.length);if(w!==null)es.push([a,b,w]);}
 if(!closure(3,es,[]).ok)graphFailures++;
 for(const xx of xs)for(let p=0;p<opts.length**3;p++){
   v=p;const rows=xx.map((x,g)=>{const [l,u]=opts[v%opts.length];v=Math.floor(v/opts.length);return {x,g,l,u};});
   const a=closure(3,es,rows), b=cycles(3,es,rows);
   cases++;if(!same(a,b))throw Error("slope receiver mismatch");
   if(a.ok){feasible++;if(a.lo&&a.hi)bounded++;}
 }
}
const chain=[];
for(let k=1;k<=12;k++){
 const es=Array.from({length:k},(_,j)=>[j,j+1,0]);
 const rows=[{x:0,g:0,l:0,u:0},{x:0,g:k,l:1,u:1}];
 if(closure(k+1,es,rows).ok||cycles(k+1,es,rows).ok)throw Error("chain should conflict");
 const omitEdge=es.every((_,i)=>cycles(k+1,es.filter((_,j)=>i!==j),rows).ok);
 const omitReading=rows.every((_,i)=>cycles(k+1,es,rows.filter((_,j)=>i!==j)).ok);
 if(!omitEdge||!omitReading)throw Error("chain witness not minimal");
 chain.push({links:k,readings:2,omitEdge,omitReading});
}
console.log(JSON.stringify({cases,feasible,infeasible:cases-feasible,graphFailures,bounded,chain}));
