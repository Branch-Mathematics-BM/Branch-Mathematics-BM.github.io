let seed=219;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function closure(n,edges){
 const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [u,v,w] of edges)d[u][v]=Math.min(d[u][v],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
 return d;
}
const same=(A,B)=>A.every((x,i)=>x.every((y,j)=>y===B[i][j]));
let subsetChecks=0;
function brute(n,edges,target){
 let best=Infinity;
 for(let k=0;k<1<<edges.length;k++){
  const S=edges.filter((_,i)=>k>>i&1),cost=S.reduce((a,e)=>a+e[3],0);
  subsetChecks++;
  if(cost<best&&same(closure(n,S),target))best=cost;
 }
 return best;
}
function factor(n,E,D){
 const classes=[],id=[];
 for(let i=0;i<n;i++){
  let c=classes.findIndex(v=>D[v[0]][i]+D[i][v[0]]===0);
  if(c<0){c=classes.length;classes.push([]);}classes[c].push(i);id[i]=c;
 }
 const tight=E.filter(([u,v,w])=>D[u][v]===w);
 let internal=0,external=0;
 for(const C of classes){
  const T=tight.filter(([u,v])=>C.includes(u)&&C.includes(v)).map(([u,v,_,w])=>[C.indexOf(u),C.indexOf(v),0,w]);
  internal+=brute(C.length,T,Array.from({length:C.length},()=>Array(C.length).fill(0)));
 }
 const rep=classes.map(c=>c[0]);
 for(const [i,a] of rep.entries())for(const [j,b] of rep.entries())if(i!==j&&!rep.some(k=>k!==a&&k!==b&&D[a][k]+D[k][b]===D[a][b])){
  external+=Math.min(...tight.filter(([u,v])=>id[u]===i&&id[v]===j).map(x=>x[3]));
 }
 return [internal,external];
}
let examples=0,nonzeroBoth=0;
for(let z=0;z<1750;z++){
 const n=2+r(4),p=Array.from({length:n},()=>r(9)-4),E=[];
 for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&(v===(u+1)%n||r(4)===0)){
  const q=z%3===0?r(2):z%3===1?r(5):0;
  E.push([u,v,p[v]-p[u]+q,r(12)]);
 }
 const D=closure(n,E),x=factor(n,E,D),b=brute(n,E,D);
 if(x[0]+x[1]!==b)throw Error(JSON.stringify({D,E,x,b}));
 if(x[0]&&x[1])nonzeroBoth++;
 examples++;
}
const tree=[[0,1,0,1],[1,0,0,1],[1,2,0,1],[2,1,0,1],[1,3,0,1],[3,1,0,1]];
const restricted=factor(4,tree,closure(4,tree))[0];
if(restricted!==6)throw Error("tree");
console.log(JSON.stringify({examples,subsetChecks,nonzeroBoth,treeControl:{vertices:4,restricted,unrestricted:4}},null,2));
