function hasFractionalCover(n,E){
 const adj=Array.from({length:n},()=>[]);
 for(const [i,j] of E){adj[i].push(j);adj[j].push(i);}
 if(adj.some(a=>!a.length))return false;
 const right=Array(n).fill(-1);
 function aug(i,seen){
  for(const j of adj[i]){
   if(seen[j])continue;seen[j]=true;
   if(right[j]===-1||aug(right[j],seen)){right[j]=i;return true;}
  }
  return false;
 }
 for(let i=0;i<n;i++)if(!aug(i,Array(n).fill(false)))return false;
 return true;
}
let tested=0;const cases=[];
for(let n=4;n<=9;n++){
 const need=n%2?(n+3)/2:n/2,all=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);
 function visit(E,start){
  tested++;
  if(hasFractionalCover(n,E))throw Error("smaller support exists");
  if(E.length===need-1)return;
  for(let i=start;i<all.length;i++)visit([...E,all[i]],i+1);
 }
 visit([],0);
 let E=[],w=[],start=n%2?3:0;
 if(start){E.push([0,1],[1,2],[0,2]);w.push(1,1,1);}
 for(let i=start;i<n;i+=2){E.push([i,i+1]);w.push(2);}
 const totals=Array(n).fill(0);
 E.forEach(([i,j],k)=>{totals[i]+=w[k];totals[j]+=w[k];});
 if(totals.some(x=>x!==2)||w.reduce((a,b)=>a+b,0)!==n||E.length!==need||!hasFractionalCover(n,E))throw Error("construction");
 cases.push({n,need,E,wDenominator:n,weights:w});
}
let seed=232;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function loss(p,E,T){return E.reduce((s,[i,j])=>{let q=p.filter((_,k)=>k!==i&&k!==j),a=q.reduce((u,v)=>u+v,0);return s+a-q.reduce((u,v)=>u+v**T,0)/a**(T-1);},0)/E.length;}
let imbalanced=0,perturbChecks=0;
for(let z=0;z<16000;z++){
 const n=4+r(9),k=1+r(8),T=2+r(5),E=Array.from({length:k},()=>{const i=r(n);return [i,(i+1+r(n-1))%n];});
 let f=Array(n).fill(0);E.forEach(([i,j])=>{f[i]++;f[j]++;});
 const a=f.indexOf(Math.min(...f)),b=f.indexOf(Math.max(...f)),p=Array(n).fill(1/n),base=loss(p,E,T);
 if(f[a]===f[b])continue;
 imbalanced++;p[a]+=1e-5/n;p[b]-=1e-5/n;
 if(loss(p,E,T)<=base+1e-12)throw Error("gradient");
 perturbChecks++;
}
console.log(JSON.stringify({tested,cases,imbalanced,perturbChecks},null,2));
