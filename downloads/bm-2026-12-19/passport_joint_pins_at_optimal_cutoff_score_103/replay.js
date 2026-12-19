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
 function request(B){
  const L=F.map(([l],i)=>Math.max(l,B[i][0])),U=F.map(([,u],i)=>Math.min(u,B[i][1]));
  const low=F.map((_,i)=>Math.max(...L.map((l,j)=>l-D[i][j])));
  if(low.some((l,i)=>l>U[i]))return null;
  const seen=new Set([0]),Q=[0];
  for(let j=0;j<nodes.length;j++)if(low[nodes[j].i]>=nodes[j].t){seen.add(j+2);Q.push(j+2);}
  for(let j=0;j<Q.length;j++)for(let h=0;h<H.length;h++)if(!seen.has(h)&&H[Q[j]][h]>0){seen.add(h);Q.push(h);}
  if(seen.has(1))return null;
  const y=low.map((l,i)=>Math.max(l,...nodes.flatMap((a,j)=>seen.has(j+2)?[a.t-D[i][a.i]]:[])));
  if(y.some((t,i)=>t>U[i]))return null;
  if(y.some((t,i)=>t<L[i])||E.some(([u,v,c])=>y[v]>y[u]+c)||
   y.reduce((s,t,i)=>s+val(i,t),0)!==value)throw Error("pinned witness");
  return y;
 }
 return {value,x,nodes:nodes.length,request};
}
let seed=1073;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
let fixtures=0,assignments=0,legal=0,queries=0,satisfied=0;
for(let z=0;z<3000;z++){
 const n=1+take(5),F=Array.from({length:n},()=>{
  const l=take(4)-2,u=l+take(5),P=[];
  for(let t=l+1;t<=u;t++){const v=take(5)-2;if(v)P.push([t,v]);}
  return [l,u,take(5)-2,P];
 });
 const E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(4)===0)E.push([i,j,take(7)-3]);
 const T=[];
 function visit(x,score){
  if(x.length===n){assignments++;if(E.every(([i,j,c])=>x[j]<=x[i]+c)){T.push([score,x]);legal++;}return;}
  const [l,u,b,p]=F[x.length];
  for(let t=l;t<=u;t++)visit([...x,t],score+b+p.reduce((s,[r,z])=>s+(r<=t?z:0),0));
 }
 visit([],0);fixtures++;
 for(const sign of [-1,1]){
  const a=optimize(F,E,sign);
  if(Boolean(a)!==Boolean(T.length))throw Error("base feasibility");
  if(!a)continue;
  const best=Math.max(...T.map(([s])=>sign*s))*sign;
  if(a.value!==best)throw Error("base score");
  for(let j=0;j<14;j++){
   const bands=F.map(([l,u])=>{const a=l-1+take(u-l+3),b=l-1+take(u-l+3);return [Math.min(a,b),Math.max(a,b)];});
   const expected=T.filter(([s,x])=>s===best&&x.every((v,i)=>v>=bands[i][0]&&v<=bands[i][1]));
   const actual=a.request(bands);
   if(Boolean(actual)!==Boolean(expected.length))throw Error("pin");
   if(actual&&!expected.some(([,x])=>JSON.stringify(x)===JSON.stringify(actual)))throw Error("witness");
   queries++;satisfied+=Number(Boolean(actual));
  }
 }
}
const w=optimize([[0,1,0,[[1,1]]],[0,1,0,[[1,-1]]]],[[1,0,0]],1);
const witness={optimum:w.value,xZero:w.request([[0,0],[0,1]]),yOne:w.request([[0,1],[1,1]]),both:w.request([[0,0],[1,1]])};
if(!witness.xZero||!witness.yOne||witness.both!==null)throw Error("joint pin witness");
console.log(JSON.stringify({fixtures,assignments,legal,queries,satisfied,witness},null,2));
