"use strict";
function cut(H,M){
 const N=H.length;let flow=0;
 for(;;){
  const p=Array(N).fill(-1),q=[0];p[0]=0;
  for(let i=0;i<q.length&&p[1]<0;i++)for(let j=0;j<N;j++)
   if(p[j]<0&&H[q[i]][j]>0){p[j]=q[i];q.push(j);}
  if(p[1]<0){
   const live=p.map(x=>x>=0),dead=Array(N).fill(false),rev=[1];dead[1]=true;
   for(let j=0;j<rev.length;j++)for(let i=0;i<N;i++)if(!dead[i]&&H[i][rev[j]]>0){dead[i]=true;rev.push(i);}
   return {flow,live,dead};
  }
  let z=Infinity;
  for(let j=1;j;j=p[j])z=Math.min(z,H[p[j]][j]);
  for(let j=1;j;j=p[j]){H[p[j]][j]-=z;H[j][p[j]]+=z;}
  flow+=z;if(flow>=M)throw Error("base guaranteed a finite cut");
 }
}
// F[i] = [lower,upper,base, [[rank, signed step], ...]]
function optimize(F,E,sign){
 const n=F.length,D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [u,v,c] of E)D[u][v]=Math.min(D[u][v],c);
 for(let h=0;h<n;h++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][h]+D[h][j]);
 if(D.some((r,i)=>r[i]<0))return null;
 const base=F.map((_,i)=>Math.max(...F.map(([l],j)=>l-D[i][j])));
 if(F.some(([,u],i)=>base[i]>u))return null;
 const nodes=F.flatMap(([,u,b,P],i)=>P.filter((p)=>p[0]>base[i]).map(([t,w])=>({i,t,w:sign*w})));
 const M=1+nodes.reduce((s,x)=>s+Math.abs(x.w),0);
 const H=Array.from({length:nodes.length+2},()=>Array(nodes.length+2).fill(0));
 let positive=0;
 for(let i=0;i<nodes.length;i++){
  const a=nodes[i];
  if(a.w>0){H[0][i+2]+=a.w;positive+=a.w;}else H[i+2][1]-=a.w;
  if(F.some(([,u],j)=>a.t-D[j][a.i]>u)){H[i+2][1]+=M;continue;}
  for(let j=0;j<nodes.length;j++)if(i!==j&&a.t-D[nodes[j].i][a.i]>=nodes[j].t)H[i+2][j+2]+=M;
 }
 const {flow,live,dead}=cut(H,M);
 const x=base.map((v,j)=>Math.max(v,...nodes.flatMap((a,i)=>live[i+2]?[a.t-D[j][a.i]]:[])));
 const val=(i,t)=>F[i][2]+F[i][3].reduce((s,[r,w])=>s+(r<=t?w:0),0);
 const value=x.reduce((s,z,i)=>s+val(i,z),0);
 if(value!==base.reduce((s,z,i)=>s+val(i,z),0)+sign*(positive-flow)||
   F.some(([l,u],i)=>x[i]<l||x[i]>u)||E.some(([i,j,c])=>x[j]>x[i]+c)) throw Error("witness");
 const upper=F.map(([,u],i)=>Math.min(u,...nodes.flatMap((a,j)=>dead[j+2]&&a.i===i?[a.t-1]:[])));
 const y=F.map((_,j)=>Math.min(...upper.map((u,i)=>u+D[i][j])));
 if(y.some((t,i)=>t<x[i]||t>F[i][1])||E.some(([u,v,c])=>y[v]>y[u]+c)||
    y.reduce((s,t,i)=>s+val(i,t),0)!==value)throw Error("greatest witness");
 return {value,least:x,greatest:y,nodes:nodes.length};
}
let seed=775;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
let fixtures=0,assignments=0,legal=0,feasible=0,optimalNonunique=0;
for(let z=0;z<7200;z++){
 const n=1+take(5),F=Array.from({length:n},()=>{
  const l=take(5)-2,u=l+take(5),P=[];
  for(let t=l+1;t<=u;t++){const v=take(5)-2;if(v)P.push([t,v]);}
  return [l,u,take(5)-2,P];
 });
 const E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(4)===0)E.push([i,j,take(9)-4]);
 const exhaust=[];
 function visit(x,score){
  if(x.length===n){assignments++;if(E.every(([u,v,c])=>x[v]<=x[u]+c)){exhaust.push([score,x]);legal++;}return;}
  const [l,u,b,p]=F[x.length];
  for(let t=l;t<=u;t++)visit([...x,t],score+b+p.reduce((s,[r,w])=>s+(r<=t?w:0),0));
 }
 visit([],0);fixtures++;
 if(exhaust.length)feasible++;
 for(const sign of [-1,1]){
  const got=optimize(F,E,sign);
  if(!exhaust.length){if(got)throw Error("feasibility");continue;}
  const v=Math.max(...exhaust.map(([x])=>sign*x))*sign, a=exhaust.filter(([x])=>x===v).map(([,y])=>y);
  if(a.length>1)optimalNonunique++;
  const lo=F.map((_,i)=>Math.min(...a.map(x=>x[i]))),hi=F.map((_,i)=>Math.max(...a.map(x=>x[i])));
  if(!got||got.value!==v||JSON.stringify(got.least)!==JSON.stringify(lo)||JSON.stringify(got.greatest)!==JSON.stringify(hi))
   throw Error("optimal rank constraints");
 }
}
const example=optimize([[0,1000000000,0,[[10,5],[20,-5]]]],[],1);
if(example.value!==5||example.least[0]!==10||example.greatest[0]!==19)throw Error("quiet plateau");
console.log(JSON.stringify({fixtures,assignments,legal,feasible,optimalNonunique,example},null,2));
