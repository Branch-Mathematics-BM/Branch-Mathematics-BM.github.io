let seed=218;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function closure(n,edges){
 const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [a,b,w] of edges)d[a][b]=Math.min(d[a][b],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
 return d;
}
const same=(a,b)=>a.every((x,i)=>x.every((z,j)=>z===b[i][j]));
function reduce(D){
 const n=D.length,cl=[];
 for(let i=0;i<n;i++){const c=cl.find(x=>D[x[0]][i]+D[i][x[0]]===0);if(c)c.push(i);else cl.push([i]);}
 const rep=cl.map(c=>c[0]),edges=[];
 for(const c of cl)if(c.length>1)for(let i=0;i<c.length;i++){
   const a=c[i],b=c[(i+1)%c.length];edges.push([a,b,D[a][b]]);
 }
 for(const a of rep)for(const b of rep)if(a!==b&&!rep.some(c=>c!==a&&c!==b&&D[a][b]===D[a][c]+D[c][b]))edges.push([a,b,D[a][b]]);
 return {edges,cl};
}
let instances=0,removed=0,checks=0,brute=0,withEqualities=0;
for(let z=0;z<3600;z++){
 const n=z<180?2+r(3):3+r(8),p=Array.from({length:n},()=>r(23)-11);
 const input=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)input.push([i,j,p[j]-p[i]+r(8)]);
 const D=closure(n,input),all=input.map(([i,j])=>[i,j,D[i][j]]);
 const {edges,cl}=reduce(D);
 instances++;removed+=all.length-edges.length;if(cl.length<n)withEqualities++;
 if(!same(D,closure(n,edges)))throw Error("loss");
 for(let i=0;i<edges.length;i++){
  if(same(D,closure(n,edges.filter((_,j)=>i!==j))))throw Error("not irredundant");
  checks++;
 }
 if(z<180)for(let m=0;m<1<<all.length;m++){
  const sub=all.filter((_,i)=>m>>i&1);
  if(sub.length>=edges.length)continue;
  brute++;
  if(same(D,closure(n,sub)))throw Error("not minimum");
 }
}
const z=reduce(closure(3,[[0,1,0],[1,0,0],[1,2,0],[2,1,0]]));
console.log(JSON.stringify({instances,removed,checks,brute,withEqualities,allEqualControl:z},null,2));
