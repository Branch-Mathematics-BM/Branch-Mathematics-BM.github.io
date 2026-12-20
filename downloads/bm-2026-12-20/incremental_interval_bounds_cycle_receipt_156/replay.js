"use strict";
let seed=156;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
function full(n,E){
 const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [a,b,w] of E)D[a][b]=Math.min(D[a][b],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D.some((r,i)=>r[i]<0)?null:D;
}
function cycle(E,D,newEdge){
 const [u,v,w]=newEdge,row=D[v],queue=[v],prev=new Map([[v,-1]]);
 for(let i=0;i<queue.length&&!prev.has(u);i++){
   const x=queue[i];
   for(let j=0;j<E.length;j++){
     const [a,b,c]=E[j];
     if(a===x&&row[b]===row[a]+c&&!prev.has(b)){prev.set(b,j);queue.push(b);}
   }
 }
 if(!prev.has(u))throw Error("no shortest witness");
 const reverse=[];
 for(let x=u;x!==v;){const e=prev.get(x);reverse.push(e);x=E[e][0];}
 const ids=[E.length,...reverse.reverse()], all=E.concat([newEdge]);
 let where=u, sum=0;
 for(const i of ids){const [a,b,c]=all[i];if(a!==where)throw Error("disconnected certificate");where=b;sum+=c;}
 if(where!==u||sum>=0||sum!==w+D[v][u])throw Error("negative cycle witness");
 return ids.length;
}
function update(D,u,v,w){
 if(w+D[v][u]<0)return null;
 if(w>=D[u][v])return D;
 return D.map((row,i)=>row.map((d,j)=>Math.min(d,D[i][u]+w+D[v][j])));
}
let attempts=0,rejects=0,redundant=0,tightens=0,maxWitness=0,distances=0,positivePotentials=0;
for(let test=0;test<2000;test++){
 const length=3+rnd(12),n=length+1,E=[];
 for(let j=0;j<length;j++)E.push([j,j+1,1],[j+1,j,0]);
 let D=full(n,E);
 for(let t=0;t<16;t++){
   const a=rnd(length),b=a+1+rnd(length-a),v=t%2===0?[a,b,rnd(b-a+2)-1]:[b,a,1-rnd(b-a+2)];
   const H=update(D,...v), check=full(n,E.concat([v]));attempts++;
   if(!!H!==!!check)throw Error("status");
   if(!H){rejects++;maxWitness=Math.max(maxWitness,cycle(E,D,v));continue;}
   if(H===D)redundant++;else tightens++;
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(H[i][j]!==check[i][j])throw Error("closure");distances++;}
   E.push(v);
   if(E.some(([a,b,w])=>H[0][b]-H[0][a]>w))throw Error("integer potential");
   positivePotentials++;
   D=H;
 }
}
console.log(JSON.stringify({attempts,rejects,redundant,tightens,maxWitness,distances,positivePotentials},null,2));
