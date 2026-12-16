"use strict";
const V=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return abs(a);}
function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const times=([a,b],[c,d])=>Q(a*c,b*d);
const minus=(u,[c,d])=>plus(u,[-c,d]);
const divide=(u,[c,d])=>times(u,[d,c]);
function coords(B,target){
 const k=B.length,n=target.length, M=V(n,i=>[...B.map(x=>Q(x[i])),Q(target[i])]);
 for(let c=0;c<k;c++){
  const p=M.findIndex((r,i)=>i>=c&&r[c][0]);
  if(p<0)throw Error("dependent stored basis");
  [M[c],M[p]]=[M[p],M[c]];
  const pivot=M[c][c];M[c]=M[c].map(x=>divide(x,pivot));
  for(let i=0;i<n;i++)if(i!==c&&M[i][c][0]){
   const factor=M[i][c];M[i]=M[i].map((x,j)=>minus(x,times(factor,M[c][j])));
  }
 }
 return M.slice(k).some(r=>r[k][0])?null:M.slice(0,k).map(r=>r[k]);
}
function run(K,g){
 K=K.map(row=>row.map(BigInt));const n=K.length;
 const H=(b,x)=>K.map(row=>row.reduce((s,w,i)=>s+(g[i]===b?w*x[i]:0n),0n));
 const B=[V(n,()=>1n)];let probes=0;
 for(let i=0;i<B.length;i++)for(let b=0;b<2;b++){
  const x=H(b,B[i]);probes++;if(!coords(B,x))B.push(x);
 }
 const C=[0,1].map(b=>B.map(x=>coords(B,H(b,x))));
 if(C.some(m=>m.some(x=>!x)))throw Error("nonclosed");
 const nzNative=[0,1].map(b=>K.flatMap(r=>r.filter((w,i)=>w&&g[i]===b)).length);
 const nzCompact=C.map(m=>m.flat().filter(x=>x[0]).length);
 let checks=0,impossible=0,native=0,compact=0;
 function verify(x,y,depth){
  if(!depth)return;
  for(let b=0;b<2;b++){
   const s=V(n,i=>g[i]===b?K.reduce((a,row,j)=>a+x[j]*row[i],0n):0n);
   const t=C[b].map(row=>row.reduce((a,c,j)=>c[0]?plus(a,times(c,y[j])):a,Q(0n)));
   const m=s.reduce((a,w)=>a+w,0n);
   if(t[0][0]!==m*t[0][1])throw Error("mass");
   if(t.some(([a,b],j)=>a!==b*s.reduce((sum,w,i)=>sum+w*B[j][i],0n)))throw Error("basis");
   checks++;native+=nzNative[b];compact+=nzCompact[b];
   if(!m){impossible++;continue;}
   verify(s,t,depth-1);
  }
 }
 for(let i=0;i<=n;i++){
  const x=V(n,j=>+(i===n||i===j)).map(BigInt);
  verify(x,B.map(v=>Q(v.reduce((s,w,j)=>s+w*x[j],0n))),5);
 }
 return {n,rank:B.length,probes,checks,impossible,nonzeroTableEntries:{native:nzNative,compact:nzCompact},
  chargedNonzeroMultiplications:{native,compact}};
}
const opts={};
for(const n of [4,8]){
 const g=V(n,j=>+(j===0));
 for(const [name,K] of [
  ["uniform",V(n,()=>V(n,()=>1))],
  ["denseShift",V(n,i=>V(n,j=>1+ +(j===(i+1)%n)))],
  ["sparseCycle",V(n,i=>V(n,j=>+(j===(i+1)%n)))]
 ])opts[name+n]=run(K,g);
}
console.log(JSON.stringify(opts,null,2));
