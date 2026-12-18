"use strict";
let seed=0x35d1a4b9;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const mod=(a,m)=>(a%m+m)%m;
const fits=(z,l,u,m)=>z>=l&&z<=u&&mod(z-l,m)===0;
function band(a,l,u,m){
 const x=a+m*Math.ceil((l-a)/m),y=a+m*Math.floor((u-a)/m);
 return x<=y?[x,y]:null;
}
function linear({M,r,caps,total}){
 const N=caps.length, P=[],Q=[];let L=0,U=0,failed=0;
 for(let j=0;j<N;j++){
   const [a,b]=caps[j],x=band(mod(r[j+1]-r[j],M),a,b,M),y=band(r[j+1],a,b,M);
   P.push(x);Q.push(y);
   if(x){L+=x[0];U+=x[1];}else failed++;
 }
 const sites=[];
 if(!failed&&fits(total,L,U,M))sites.push(0);
 for(let j=0;j<N;j++){
   if(!Q[j]||failed>(P[j]?0:1))continue;
   const lo=L-(P[j]?.[0]??0)+Q[j][0],hi=U-(P[j]?.[1]??0)+Q[j][1];
   if(fits(total,lo,hi,M))sites.push(j+1);
 }
 return sites;
}
function network({M,r,caps,total,C}){
 const N=caps.length,m=N+1,raw=caps.map(([l,u],i)=>[i,i+1,l,u]);
 raw.push([0,N,total,total],...C);
 const A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?0:Infinity));
 for(const [a,b,l,u] of raw){A[a][b]=Math.min(A[a][b],u);A[b][a]=Math.min(A[b][a],-l);}
 const sites=[];
 for(let k=0;k<m;k++){
   const R=r.map((z,i)=>mod(z-r[0]+(k&&i>=k?r[k-1]:0),M));
   const D=A.map((row,i)=>row.map((w,j)=>Math.floor((w+R[i]-R[j])/M)));
   for(let q=0;q<m;q++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)D[i][j]=Math.min(D[i][j],D[i][q]+D[q][j]);
   if(!D.some((row,i)=>row[i]<0))sites.push(k);
 }
 return sites;
}
function oracle({M,r,caps,total,C}){
 const sites=new Set(),N=caps.length;
 function walk(P,k){
   const i=P.length-1;
   if(i===N){if(P[i]===total&&C.every(([a,b,l,u])=>P[b]-P[a]>=l&&P[b]-P[a]<=u))sites.add(k);return;}
   const [l,u]=caps[i],prev=r[i];
   for(let d=l;d<=u;d++){
     if(mod(prev+d,M)===r[i+1])walk([...P,P[i]+d],k);
     if(!k&&mod(d,M)===r[i+1])walk([...P,P[i]+d],i+1);
   }
 }
 walk([0],0);
 return [...sites].sort((a,b)=>a-b);
}
const stats={fixtures:2600,total_only_checks:0,overlap_checks:0,uniquely_reset:0,multiple_sites:0,ambiguous_reset_vs_none:0};
for(let i=0;i<stats.fixtures;i++){
 const N=2+rng(4),M=2+rng(6);
 const caps=Array.from({length:N},()=>{const l=rng(3);return [l,l+rng(8)];});
 const r=Array.from({length:N+1},()=>rng(M)),total=rng(1+caps.reduce((a,b)=>a+b[1],0));
 const C=Array.from({length:rng(4)},()=>{const a=rng(N),b=a+1+rng(N-a),l=rng(12);return [a,b,l,l+rng(9)];});
 const common={M,r,caps,total},A=oracle({...common,C:[]}),B=oracle({...common,C});
 if(String(A)!==String(linear(common))||String(A)!==String(network({...common,C:[]})))throw Error("linear");
 if(String(B)!==String(network({...common,C})))throw Error("network");
 stats.total_only_checks++;stats.overlap_checks++;
 stats.uniquely_reset+=A.length===1&&A[0]!==0;
 stats.multiple_sites+=A.filter(x=>x!==0).length>1;
 stats.ambiguous_reset_vs_none+=A.includes(0)&&A.length>1;
}
function fixture(M,r,caps,totals){
 return totals.map(total=>({total,sites:linear({M,r,caps,total})}));
}
const witnesses={
 visible_drop_rollover_or_reset:fixture(5,[4,1],[[0,7]],[1,2,6,7]),
 reset_at_zero_indistinguishable:fixture(5,[0,1],[[0,6]],[1,6]),
 simultaneous_display_values_different_reset_sites:fixture(5,[2,1,2],[[0,9],[0,9]],[5,6,7])
};
console.log(JSON.stringify({stats,code_0:"no reset",witnesses},null,2));
