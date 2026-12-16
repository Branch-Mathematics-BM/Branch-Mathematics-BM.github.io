const M=[null,[-1,-1],[-1,0],[-1,1],[0,0],[0,1],[1,1]];
const counters={fixtures:0,infeasible:0,exactCycles:0,exactInfeasible:0,heldOutIntervals:0};
function solve(I){
  const N=I.length, d=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?0:Infinity));
  for(let i=0;i<N;i++)if(I[i]){
    const j=(i+1)%N,[l,u]=I[i]; d[i][j]=u;d[j][i]=-l;
  }
  for(let k=0;k<N;k++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
  return d.some((row,i)=>row[i]<0)?null:d;
}
function sums(I){
  let S=new Set([0]);
  for(const [l,u] of I){const T=new Set();for(const v of S)for(let a=l;a<=u;a++)T.add(v+a);S=T;}
  return S;
}
for(let m=0;m<7**6;m++){
  const I=Array.from({length:6},(_,i)=>M[Math.floor(m/7**i)%7]);
  const d=solve(I), full=I.every(Boolean);
  const direct=!full||sums(I).has(0); // Missing edge(s) are unconstrained, so their increments can close the loop.
  if(Boolean(d)!==direct)throw Error('feasibility '+m);
  counters.fixtures++;counters.infeasible+=!direct;
  if(I.every(x=>x&&x[0]===x[1])){counters.exactCycles++;counters.exactInfeasible+=!direct;}
  if(full)for(let i=0;i<6;i++){
    const J=I.slice();J[i]=null;const z=solve(J),j=(i+1)%6;
    const vals=[...sums(J.filter(Boolean))].map(x=>-x);
    if(-z[j][i]!==Math.min(...vals)||z[i][j]!==Math.max(...vals))throw Error('bounds '+m);
    counters.heldOutIntervals++;
  }
}
console.log(JSON.stringify(counters));
