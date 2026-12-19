"use strict";
function solve(cs){
 let p=0,q=1;
 for(const [c,r] of cs){
   if(c>=0)continue;
   if(!r)return null;
   if(-c*q>p*r){p=-c;q=r;}
 }
 return [p,q];
}
function cycles(n,links,rows){
 const adj=Array.from({length:n+1},()=>[]);
 for(const [u,v,c,r] of links)adj[u].push([v,0,c,r]);
 for(const {g,x,y,r} of rows){adj[n].push([g,x,y,r]);adj[g].push([n,-x,-y,r]);}
 const all=[];
 function visit(start,v,mark,a,c,r){
   for(const [w,b,d,k] of adj[v]){
     if(w===start){all.push([a+b,c+d,r+k]);continue;}
     if(w<start||mark.has(w))continue;
     mark.add(w);visit(start,w,mark,a+b,c+d,r+k);mark.delete(w);
   }
 }
 for(let i=0;i<=n;i++)visit(i,i,new Set([i]),0,0,0);
 const cs=all.filter(x=>!x[0]).map(x=>x.slice(1));
 for(const [a,c,r] of all)if(a>0)
   for(const [b,d,k] of all)if(b<0)cs.push([-b*c+a*d,-b*r+a*k]);
 return solve(cs);
}
function eliminate(n,links,rows){
 // Expanded inequalities in individual offsets and slope;
 // no cycle calculation or pair reduction.
 const vec=()=>Array(n+3).fill(0);let bs=[];
 for(const [u,v,c,r] of links){
   const z=vec();z[u]--;z[v]++;z[n+1]=c;z[n+2]=r;bs.push(z);
 }
 for(const {g,x,y,r} of rows)for(const d of [-1,1]){
   const z=vec();z[g]=d;z[n]=d*x;z[n+1]=d*y;z[n+2]=r;bs.push(z);
 }
 for(let j=0;j<=n;j++){
   const next=bs.filter(x=>x[j]===0);
   for(const a of bs)if(a[j]>0)for(const b of bs)if(b[j]<0)
     next.push(a.map((v,k)=>-b[j]*v+a[j]*b[k]));
   bs=[...new Map(next.map(z=>[z.join(","),z])).values()];
 }
 return solve(bs.map(z=>z.slice(-2)));
}
const opts=[null,[-1,0],[-1,1],[0,0],[0,1],[1,1]];
let fixtures=0,positive=0,zero=0,impossible=0;
const same=(a,b)=>!a||!b?a===b:a[0]*b[1]===b[0]*a[1];
for(const f of opts)for(const g of opts){
 const links=[];if(f)links.push([0,1,...f]);if(g)links.push([1,0,...g]);
 for(const loc of [[0,1,0,1],[0,0,0,2],[0,2,1,3]])for(let mask=0;mask<5**4;mask++){
   let v=mask;
   const rows=loc.map((x,i)=>{
     const choices=[[-1,0],[-1,1],[0,0],[1,0],[1,1]];
     const [y,r]=choices[v%5];v=Math.floor(v/5);return {g:i>>1,x,y,r};
   });
   const a=cycles(2,links,rows),b=eliminate(2,links,rows);
   if(!same(a,b))throw Error("baseline mismatch");
   fixtures++;if(!a)impossible++;else if(a[0])positive++;else zero++;
 }
}
const chains=[];
for(let k=1;k<=20;k++){
  const links=Array.from({length:k},(_,i)=>[i,i+1,0,1]);
  const rows=[{g:0,x:0,y:0,r:0},{g:k,x:0,y:1,r:0}];
  const a=cycles(k+1,links,rows), b=eliminate(k+1,links,rows);
  if(!same(a,[1,k])||!same(a,b))throw Error("chain scaling");
  chains.push({links:k,scale:a});
}
console.log(JSON.stringify({fixtures,zero,positive,impossible,chains}));
