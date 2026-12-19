"use strict";
function projection(n,links,rows){
 const adj=Array.from({length:n+1},()=>[]);
 for(const [u,v,c,r] of links)adj[u].push([v,0,c,0,r]);
 for(const {g,x,y,r} of rows){adj[n].push([g,x,y,r,0]);adj[g].push([n,-x,-y,r,0]);}
 const seq=[];
 function walk(start,v,seen,a,c,r,k){
   for(const [w,b,d,l,m] of adj[v]){
     if(w===start){seq.push([a+b,c+d,r+l,k+m]);continue;}
     if(w<start||seen.has(w))continue;
     seen.add(w);walk(start,w,seen,a+b,c+d,r+l,k+m);seen.delete(w);
   }
 }
 for(let i=0;i<=n;i++)walk(i,i,new Set([i]),0,0,0,0);
 const out=seq.filter(z=>!z[0]).map(z=>z.slice(1));
 for(const [a,c,r,k] of seq)if(a>0)for(const [b,d,l,m] of seq)if(b<0)
   out.push([-b*c+a*d,-b*r+a*l,-b*k+a*m]);
 return out.filter(z=>z[0]<0);
}
function direct(n,links,rows){
 const vec=()=>Array(n+4).fill(0);let all=[];
 for(const [u,v,c,r] of links){const z=vec();z[u]--;z[v]++;z[n+1]=c;z[n+3]=r;all.push(z);}
 for(const {g,x,y,r} of rows)for(const e of [-1,1]){
   const z=vec();z[g]=e;z[n]=e*x;z[n+1]=e*y;z[n+2]=r;all.push(z);
 }
 for(let j=n;j>=0;j--){
   const next=all.filter(z=>z[j]===0);
   for(const a of all)if(a[j]>0)for(const b of all)if(b[j]<0)
     next.push(a.map((z,i)=>-b[j]*z+a[j]*b[i]));
   all=[...new Map(next.map(z=>[z.join(","),z])).values()];
 }
 return all.map(z=>z.slice(-3)).filter(z=>z[0]<0);
}
const fit=(cuts,p,q,d)=>cuts.every(([c,a,b])=>c*d+a*p+b*q>=0);
const linkOpts=[null,[-1,0],[-1,1],[0,0],[0,1],[1,1]];
const readOpts=[[-1,0],[0,1],[1,0],[1,1]];
const grid=[0,1,2,3,4,5,8,12];let models=0,probes=0,yes=0,mixed=0;
for(const a of linkOpts)for(const b of linkOpts){
 const links=[];if(a)links.push([0,1,...a]);if(b)links.push([1,0,...b]);
 for(const xs of [[0,1,0,1],[0,1,1,3]])for(let c=0;c<4**4;c++){
   let v=c;const rows=xs.map((x,i)=>{const [y,r]=readOpts[v%4];v=Math.floor(v/4);return {x,y,r,g:i>>1};});
   const l=projection(2,links,rows),r=direct(2,links,rows);
   models++;if(l.some(([c,a,b])=>a>0&&b>0))mixed++;
   for(const p of grid)for(const q of grid){
     probes++;const x=fit(l,p,q,4),y=fit(r,p,q,4);
     if(x!==y)throw Error("budget disagreement");
     if(x)yes++;
   }
 }
}
const links=[[0,1,0,1],[2,3,-1,1],[3,2,0,1]];
const rows=[[0,0],[1,3],[4,0],[4,1]].map(([g,y])=>({g,x:0,y,r:1}));
const fixture=projection(5,links,rows);
const frontier=[{a:[1,2],b:[2,1]},{a:[5,4],b:[1,2]}];
for(let p=0;p<=16;p++)for(let q=0;q<=16;q++)
 if(fit(fixture,p,q,4)!==(p>=2&&q>=2&&2*p+q>=12))throw Error("frontier mismatch");
console.log(JSON.stringify({models,probes,yes,no:probes-yes,modelsWithMixedConstraint:mixed,fixture,frontier}));
