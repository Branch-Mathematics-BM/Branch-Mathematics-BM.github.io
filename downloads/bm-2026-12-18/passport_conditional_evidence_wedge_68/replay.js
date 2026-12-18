'use strict';
const dot=(x,y)=>x.reduce((s,u,i)=>s+u*y[i],0);
const mul=(x,A)=>x.map((_,j)=>x.reduce((s,v,i)=>s+v*A[i][j],0));
const pair=(x,y,P)=>P.map(([i,j])=>x[i]*y[j]-x[j]*y[i]);
function lift(A,P){
 return P.map(([i,j])=>P.map(([k,l])=>A[i][k]*A[j][l]-A[i][l]*A[j][k]));
}
function avail(u,v,A){
 const n=u.length,start=x=>x.reduce((s,z,i)=>z?s|1<<i:s,0);
 const step=(s,M)=>M.reduce((t,r,i)=>((s>>i)&1)?r.reduce((m,z,j)=>z?m|1<<j:m,t):t,0);
 const q=[[start(u),start(v),'']],seen=new Set();
 for(let i=0;i<q.length;i++){
  const [l,r,w]=q[i],k=(l<<n)|r;if(seen.has(k))continue;seen.add(k);
  if(!l!==!r)return {w,nodes:seen.size};
  A.forEach((M,j)=>q.push([step(l,M),step(r,M),w+j]));
 }
 return {w:null,nodes:seen.size};
}
let checks=0,longChecks=0,states=0,fixtures=0,ratioAliases=0,availabilityOnly=0;
function test(u,v,A,f){
 const n=u.length,P=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);
 const W=A.map(M=>lift(M,P)),g=P.map(([i,j])=>f[i]-f[j]);
 let mismatch=null,longMismatch=null;
 function go(x,y,p,w){
  const xm=x.reduce((s,z)=>s+z,0),ym=y.reduce((s,z)=>s+z,0);
  const a=dot(x,f)*ym-dot(y,f)*xm,b=dot(p,g);
  if(a!==b||!Number.isSafeInteger(a))throw Error('wedge');
  if(a&&(!xm||!ym))throw Error('joint domain');
  if(w.length<P.length){checks++;if(a&&(mismatch===null||w.length<mismatch.length))mismatch=w;}
  else {longChecks++;if(a)longMismatch=w;}
  if(w.length<P.length+1)A.forEach((M,j)=>go(mul(x,M),mul(y,M),mul(p,W[j]),w+j));
 }
 go(u,v,pair(u,v,P),'');
 if(mismatch===null&&longMismatch!==null)throw Error('horizon');
 const k=avail(u,v,A);states+=k.nodes;
 if(k.w!==null){
  let x=u,y=v;for(const j of k.w){x=mul(x,A[+j]);y=mul(y,A[+j]);}
  if(x.some(Boolean)===y.some(Boolean))throw Error('availability');
 }
 const su=u.map(Boolean).join(),sv=v.map(Boolean).join();
 if(su===sv&&k.w!==null)throw Error('same support');
 if(mismatch===null)ratioAliases++;
 if(mismatch===null&&k.w!==null)availabilityOnly++;
 fixtures++;return {ratioWitness:mismatch,availabilityWitness:k.w};
}
let seed=68213;
const rg=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%4;
for(let t=0;t<1350;t++){
 const n=2+t%3,u=Array.from({length:n},rg),v=Array.from({length:n},rg),f=Array.from({length:n},()=>rg()%2);
 const A=Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},()=>+(rg()===0))));
 if(!u.some(Boolean))u[0]=1;if(!v.some(Boolean))v[0]=1;
 test(u,v,A,f);
}
const unavailable=test([1,0],[0,1],[[[1,0],[0,0]]],[1,1]);
const delayed=test([1,0,0],[0,1,0],[[[0,0,1],[0,1,0],[0,0,1]]],[0,0,1]);
if(unavailable.ratioWitness!==null||unavailable.availabilityWitness!=='0'||delayed.ratioWitness!=='0'||delayed.availabilityWitness!==null)throw Error('fixtures');
console.log(JSON.stringify({fixtures,checks,longChecks,states,ratioAliases,availabilityOnly,unavailable,delayed},null,2));
