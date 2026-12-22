let seed=220;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function closure(n,P){
 const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [u,v,a,b] of P){D[u][v]=Math.min(D[u][v],a);D[v][u]=Math.min(D[v][u],b);}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D;
}
const same=(a,b)=>a.every((v,i)=>v.every((y,j)=>y===b[i][j]));
function solve(n,R,D){
 const C=[],id=[];
 for(let i=0;i<n;i++){let j=C.findIndex(v=>D[v[0]][i]+D[i][v[0]]===0);if(j<0){j=C.length;C.push([]);}C[j].push(i);id[i]=j;}
 const reps=C.map(x=>x[0]);const picked=[];
 const root=Array.from({length:n},(_,i)=>i);
 function find(i){while(root[i]!==i)i=root[i];return i;}
 const singles=R.filter(([u,v,a,b])=>id[u]===id[v]&&a===D[u][v]&&b===D[v][u]).sort((x,y)=>x[4]-y[4]);
 for(const x of singles){const a=find(x[0]),b=find(x[1]);if(a!==b){root[a]=b;picked.push(x);}}
 function required(a,b){return !reps.some(k=>k!==a&&k!==b&&D[a][b]===D[a][k]+D[k][b]);}
 let saving=0;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){
  const f=required(reps[i],reps[j]),b=required(reps[j],reps[i]);if(!f&&!b)continue;
  const covering=R.filter(([u,v])=>Math.min(id[u],id[v])===i&&Math.max(id[u],id[v])===j);
  const by=(f,b)=>covering.filter(([u,v,a,d])=>{
   const uv=a===D[u][v],vu=d===D[v][u],forward=id[u]===i?uv:vu,backward=id[u]===i?vu:uv;
   return (!f||forward)&&(!b||backward);
  }).sort((x,y)=>x[4]-y[4])[0];
  const one=f?by(true,false):null,two=b?by(false,true):null,both=f&&b?by(true,true):null;
  const split=(one?.[4]??0)+(two?.[4]??0);
  if(both&&both[4]<=split){picked.push(both);saving+=split-both[4];}
  else{if(one)picked.push(one);if(two&&two!==one)picked.push(two);}
 }
 if(!same(D,closure(n,picked)))throw Error("wrong closure");
 return {cost:picked.reduce((a,e)=>a+e[4],0),saving};
}
let comparisons=0,improvements=0,maxSavings=0;
for(let z=0;z<2500;z++){
 const n=3+r(4),p=Array.from({length:n},()=>r(9)-4),g=Array.from({length:n},()=>r(3)),R=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(v===u+1||r(5)<2){
  let q=p[v]-p[u],a=1+r(9),b=1+r(9);
  if(g[u]===g[v]&&r(3)!==0){a=0;b=0;}
  R.push([u,v,q+a,-q+b,r(15)]);
 }
 // Ensure planted same-class vertices are actually linked by exact reports.
 for(let i=0;i<n;i++){const j=g.lastIndexOf(g[i],i-1);if(i>0&&j>=0){let q=p[i]-p[j];if(!R.some(e=>e[0]===j&&e[1]===i&&e[2]===q&&e[3]===-q))R.push([j,i,q,-q,1+r(14)]);}}
 const D=closure(n,R),x=solve(n,R,D);
 let optimum=R.reduce((a,e)=>a+e[4],0);
 for(let m=0;m<1<<R.length;m++){
  const S=R.filter((_,i)=>m>>i&1),c=S.reduce((a,e)=>a+e[4],0);comparisons++;
  if(c<optimum&&same(D,closure(n,S)))optimum=c;
 }
 if(x.cost!==optimum)throw Error(JSON.stringify({R,x,optimum}));
 if(x.saving)improvements++;maxSavings=Math.max(maxSavings,x.saving);
}
console.log(JSON.stringify({contracts:2500,comparisons,improvements,maxSavings},null,2));
