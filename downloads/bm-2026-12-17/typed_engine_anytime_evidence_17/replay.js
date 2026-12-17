'use strict';
const N=240, main=[20,40,80,120,240];
const choose=Array.from({length:N+1},()=>Array(N+1).fill(0n));
for(let t=0;t<=N;t++)for(let k=0;k<=t;k++)choose[t][k]=(k===0||k===t)?1n:choose[t-1][k-1]+choose[t-1][k];
function powers(b){let x=[1n];for(let i=0;i<N;i++)x.push(x.at(-1)*BigInt(b));return x;}
const P4=powers(4),P5=powers(5),P16=powers(16),P19=powers(19);
const masks=[[],[]];
for(let t=0;t<=N;t++){
 let sum=0n, fixed=[],seq=[];
 for(let k=0;k<=t;k++){
  sum+=choose[t][k]*P4[t-k];fixed.push(20n*sum<=P5[t]);
  seq.push(P19[t-k]>=20n*P16[t-k]*P4[k]);
 }
 masks[0].push(fixed);masks[1].push(seq);
}
function dp([u,v],m){
 u=BigInt(u);v=BigInt(v);let w=[1n], hit=0n,base=1n, snapshots=[];
 for(let t=1;t<=N;t++){
  const x=Array(t+1).fill(0n);for(let k=0;k<t;k++){x[k]+=w[k]*v;x[k+1]+=w[k]*u;}
  hit*=u+v;base*=u+v;
  for(let k=0;k<=t;k++)if(masks[m][t][k]){hit+=x[k];x[k]=0n;}
  if(hit+x.reduce((a,b)=>a+b,0n)!==base)throw Error('mass');
  if(main.includes(t)){
   const fixed=choose[t].reduce((a,C,k)=>k<=t&&masks[0][t][k]?a+C*u**BigInt(k)*v**BigInt(t-k):a,0n);
   const toD=n=>Number(n*1000000000n/base)/1e9;
   snapshots.push({t,crossedBy:toD(hit),fixedAt:toD(fixed),crossingNumerator:hit.toString(),fixedNumerator:fixed.toString(),denominator:base.toString()});
  }
  w=x;
 }
 return snapshots;
}
const exactCheck=[];
for(let m=0;m<2;m++)for(let n=1;n<=19;n++){
 let sum=0n;for(let x=0;x<1<<n;x++){
   let k=0, hit=false;
   for(let t=1;t<=n;t++){k+=x>>(t-1)&1;if(masks[m][t][k])hit=true;}
   if(hit)sum+=P4[n-k];
 }
 let w=[1n], h=0n;
 for(let t=1;t<=n;t++){
  let v=Array(t+1).fill(0n);for(let k=0;k<t;k++){v[k]+=4n*w[k];v[k+1]+=w[k];}
  h*=5n;for(let k=0;k<=t;k++)if(masks[m][t][k]){h+=v[k];v[k]=0n;}w=v;
 }
 if(sum!==h)throw Error('exhaustive');
 exactCheck.push(n);
}
const O={horizon:N,shortOracleCases:exactCheck.length,A:dp([1,4],0),B:dp([1,4],1),
 higherRisk:[dp([1,3],0),dp([1,3],1)],safe:[dp([1,19],0),dp([1,19],1)],
 dependenceWitness:{firstAllZeroCrossing:masks[1].findIndex(row=>row[0]),marginalFailure:0.2,everCertificate:0.8}};
console.log(JSON.stringify(O,null,2));
