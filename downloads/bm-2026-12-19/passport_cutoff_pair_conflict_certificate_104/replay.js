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
  const tags=F.map(([l],i)=>L[i]>l?i:-1), cap=F.map(([,u],i)=>U[i]<u?i:-1);
  const fail=(...w)=>{const conflict=[...new Set(w.filter(x=>x>=0))].sort((a,b)=>a-b);
    if(!conflict.length)throw Error("an optimal original model is known feasible");return {conflict};};
  const low=[],reason=[];
  for(let i=0;i<n;i++){
   let a=-Infinity,z=-1;
   for(let j=0;j<n;j++)if(L[j]-D[i][j]>a){a=L[j]-D[i][j];z=tags[j];}
   if(a>U[i])return fail(z,cap[i]);
   low.push(a);reason.push(z);
  }
  const from=new Map([[0,-1]]),Q=[0];
  for(let j=0;j<nodes.length;j++)if(low[nodes[j].i]>=nodes[j].t){
   from.set(j+2,reason[nodes[j].i]);Q.push(j+2);
  }
  for(let j=0;j<Q.length;j++)for(let h=0;h<H.length;h++)if(!from.has(h)&&H[Q[j]][h]>0){
   from.set(h,from.get(Q[j]));Q.push(h);
  }
  if(from.has(1))return fail(from.get(1));
  const y=[];
  for(let i=0;i<n;i++){
   let a=low[i],z=reason[i];
   for(let j=0;j<nodes.length;j++)if(from.has(j+2)&&nodes[j].t-D[i][nodes[j].i]>a){
    a=nodes[j].t-D[i][nodes[j].i];z=from.get(j+2);
   }
   if(a>U[i])return fail(z,cap[i]);y.push(a);
  }
  if(y.some((t,i)=>t<L[i])||E.some(([u,v,c])=>y[v]>y[u]+c)||
   y.reduce((s,t,i)=>s+val(i,t),0)!==value)throw Error("pinned witness");
  return {y};
 }
 return {value,x,nodes:nodes.length,request};
}
let seed=2407;
function take(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n;}
let fixtures=0,assignments=0,queries=0,unary=0,pairs=0,satisfied=0,needsPair=0;
for(let z=0;z<5200;z++){
 const n=2+take(4),F=Array.from({length:n},()=>{
  const l=take(4)-2,u=l+take(5),P=[];
  for(let t=l+1;t<=u;t++){const v=take(5)-2;if(v)P.push([t,v]);}
  return [l,u,0,P];
 });
 const E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&take(5)===0)E.push([i,j,take(7)-3]);
 const T=[];
 function visit(x,score){
  if(x.length===n){assignments++;if(E.every(([i,j,c])=>x[j]<=x[i]+c))T.push([score,x]);return;}
  const [l,u,b,p]=F[x.length];
  for(let t=l;t<=u;t++)visit([...x,t],score+b+p.reduce((s,[r,w])=>s+(r<=t?w:0),0));
 }
 visit([],0);fixtures++;
 const a=optimize(F,E,1);if(!a)continue;
 const P=T.filter(([s])=>s===a.value).map(([,x])=>x);
 for(let h=0;h<18;h++){
  const B=F.map(([l,u])=>{const a=l+take(u-l+1),b=l+take(u-l+1);return [Math.min(a,b),Math.max(a,b)];});
  const contains=(x,i)=>x[i]>=B[i][0]&&x[i]<=B[i][1];
  const expected=P.filter(x=>B.every((_,i)=>contains(x,i)));
  const got=a.request(B);
  if(got.y){
   if(!expected.some(x=>JSON.stringify(x)===JSON.stringify(got.y)))throw Error("witness");satisfied++;
  }else{
   const c=got.conflict;
   if(expected.length||c.length>2||P.some(x=>c.every(i=>contains(x,i))))throw Error("conflict");
   if(c.length===1)unary++;else {pairs++;if(c.every(i=>P.some(x=>contains(x,i))))needsPair++;}
  }
  queries++;
 }
}
const W=optimize([[0,1,0,[[1,1]]],[0,1,0,[[1,-1]]]],[[1,0,0]],1);
const example=W.request([[0,0],[1,1]]);
if(JSON.stringify(example.conflict)!=="[0,1]")throw Error("paired case");
console.log(JSON.stringify({fixtures,assignments,queries,satisfied,unary,pairs,needsPair,example},null,2));
