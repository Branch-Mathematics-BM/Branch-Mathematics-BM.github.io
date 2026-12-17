'use strict';
const E=[[0,1],[1,2],[0,2],[2,3],[3,1],[0,1]];
const m=E.length;
function grid(cap){
 const a=[];function dfs(x){if(x.length===cap.length){a.push(x);return;}
 for(let j=0;j<=cap[x.length];j++)dfs(x.concat(j));}dfs([]);return a;
}
const dot=(x,y)=>x.reduce((v,a,i)=>v+a*y[i],0);
function cycles(x,cap){
 const g=Array.from({length:4},()=>[]), ds=new Map();
 E.forEach(([u,v],i)=>{
  if(x[i]<cap[i])g[u].push([v,i,1]);
  if(x[i]>0)g[v].push([u,i,-1]);
 });
 for(let r=0;r<4;r++){
  function visit(u,seen,d){
   for(const [v,i,s] of g[u]){
    const next=d.slice();next[i]+=s;
    if(v===r)ds.set(next.join(','),next);
    else if(v>r&&!(seen>>v&1))visit(v,seen|1<<v,next);
   }
  }
  visit(r,1<<r,Array(m).fill(0));
 }
 return [...ds.values()];
}
const O={profiles:0,fibers:0,objectiveCases:0,auditChecks:0,initiallyAmbiguous:0,
 ambiguousAuditChecks:0,auditsThatResolve:0,someAuditResolves:0,noSingleAuditResolves:0,
 mixedOutcomeAuditChecks:0,witness:null};
for(let p=0;p<16;p++){
 const cap=E.map((_,i)=>i<4?1+(p>>i&1):1), fibers=new Map();
 for(const x of grid(cap)){
   const balance=[0,0,0,0];E.forEach(([u,v],i)=>{balance[u]-=x[i];balance[v]+=x[i];});
   const k=balance.join(',');if(!fibers.has(k))fibers.set(k,[]);fibers.get(k).push(x);
 }
 O.profiles++;
 for(const xs of fibers.values()){
  const ds=cycles(xs[0],cap);O.fibers++;
  const candidates=E.map((_,j)=>ds.findIndex(d=>d[j]));
  for(const w of grid(E.map(()=>2)).map(y=>y.map(t=>t-1))){
   const values=xs.map(x=>dot(w,x)), costs=ds.map(d=>dot(w,d));
   const ambiguous=values.some(v=>v!==values[0]);O.objectiveCases++;
   if(ambiguous)O.initiallyAmbiguous++;
   let some=false;
   for(let j=0;j<m;j++){
    const groups=new Map();
    values.forEach((v,i)=>{const t=xs[i][j];if(!groups.has(t))groups.set(t,new Set());groups.get(t).add(v);});
    const flags=[...groups.values()].map(g=>g.size===1), exact=flags.every(Boolean);
    const k=candidates[j], slope=k<0?0:costs[k]/ds[k][j];
    const predicted=ds.every((d,i)=>costs[i]===slope*d[j]);
    if(predicted!==exact)throw Error(JSON.stringify({xs,w,j,exact,predicted}));
    O.auditChecks++;
    if(ambiguous){
      O.ambiguousAuditChecks++;if(exact){O.auditsThatResolve++;some=true;}
      if(flags.some(Boolean)&&!exact){
       O.mixedOutcomeAuditChecks++;
       if(!O.witness)O.witness={cap,w,edge:j,flows:xs,byReading:[...groups].map(([t,v])=>[t,[...v]])};
      }
    }
   }
   if(ambiguous){if(some)O.someAuditResolves++;else O.noSingleAuditResolves++;}
  }
 }
}
console.log(JSON.stringify(O,null,2));
