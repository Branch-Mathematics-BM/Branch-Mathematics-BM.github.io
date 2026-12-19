"use strict";
function cut(H,M){
 const N=H.length;let flow=0;
 for(;;){
  const p=Array(N).fill(-1),q=[0];p[0]=0;
  for(let i=0;i<q.length&&p[1]<0;i++)for(let j=0;j<N;j++)
   if(p[j]<0&&H[q[i]][j]>0){p[j]=q[i];q.push(j);}
  if(p[1]<0)return {flow,live:p.map(x=>x>=0)};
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
 const {flow,live}=cut(H,M);
 const x=base.map((v,j)=>Math.max(v,...nodes.flatMap((a,i)=>live[i+2]?[a.t-D[j][a.i]]:[])));
 const val=(i,t)=>F[i][2]+F[i][3].reduce((s,[r,w])=>s+(r<=t?w:0),0);
 const value=x.reduce((s,z,i)=>s+val(i,z),0);
 if(value!==base.reduce((s,z,i)=>s+val(i,z),0)+sign*(positive-flow)||
   F.some(([l,u],i)=>x[i]<l||x[i]>u)||E.some(([i,j,c])=>x[j]>x[i]+c)) throw Error("witness");
 return {value,x,nodes:nodes.length};
}
let seed=371;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
let trials=0,legal=0,assignments=0,feasible=0;
for(let w=0;w<5400;w++){
 const n=1+take(5),F=Array.from({length:n},()=>{
  const l=take(4)-2,u=l+take(5),b=take(9)-4,P=[];
  for(let t=l+1;t<=u;t++){const v=take(7)-3;if(v)P.push([t,v]);}
  return [l,u,b,P];
 });
 const E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(3)===0)E.push([i,j,take(9)-4]);
 let lo=Infinity,hi=-Infinity;
 function walk(x,y){
  if(x.length===n){
   assignments++;if(E.some(([i,j,c])=>x[j]>x[i]+c))return;
   legal++;lo=Math.min(lo,y);hi=Math.max(hi,y);return;
  }
  const [l,u,b,P]=F[x.length];
  for(let t=l;t<=u;t++)walk([...x,t],y+b+P.reduce((s,[r,w])=>s+(r<=t?w:0),0));
 }
 walk([],0);trials++;
 const a=optimize(F,E,-1),b=optimize(F,E,1);
 if(lo===Infinity){if(a||b)throw Error("infeasible");continue;}
 if(!a||!b||a.value!==lo||b.value!==hi)throw Error("extremum");
 feasible++;
}
const F=[[0,1e9,0,[[10,5],[999999990,-7]]],[0,1e9,0,[[17,-1],[999999997,11]]]],E=[[0,1,7],[1,0,-7]];
const example={rankSpan:1e9,steps:4,min:optimize(F,E,-1),max:optimize(F,E,1)};
if(example.min.value!==0||example.max.value!==8)throw Error("sparse example");
console.log(JSON.stringify({trials,legal,assignments,feasible,example},null,2));
