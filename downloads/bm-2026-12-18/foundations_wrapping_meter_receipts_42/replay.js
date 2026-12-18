"use strict";
let seed=0xa91e740c;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function close(D){
 const n=D.length;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return !D.some((r,i)=>r[i]<0);
}
function project(n,C){
 const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [i,j,l,u] of C){D[i][j]=Math.min(D[i][j],u);D[j][i]=Math.min(D[j][i],-l);}
 return close(D)?D:null;
}
function make(D,r,M,a,b){
 if(!D)return [];
 const open=[a,b].filter((e,i,A)=>r[e]===null&&A.indexOf(e)===i),out=new Set();
 function walk(k,R){
   if(k<open.length){
      for(let z=0;z<M;z++){R[open[k]]=z;walk(k+1,R);}R[open[k]]=null;
      return;
   }
   const I=R.map((x,i)=>x===null?-1:i).filter(i=>i>=0);
   const Q=I.map(i=>I.map(j=>Math.floor((D[i][j]-R[j]+R[i])/M)));
   if(!close(Q))return;
   const aa=I.indexOf(a),bb=I.indexOf(b);
   for(let z=-Q[bb][aa];z<=Q[aa][bb];z++)out.add(R[b]-R[a]+M*z);
 }
 walk(0,r.slice());return [...out].sort((x,y)=>x-y);
}
function brute(caps,C,R,M){
 const histories=[],n=caps.length;
 function go(P){
   const i=P.length-1;
   if(R[i]!==null&&P[i]%M!==R[i])return;
   if(i===n){if(C.every(([a,b,l,u])=>P[b]-P[a]>=l&&P[b]-P[a]<=u))histories.push(P);return;}
   for(let e=0;e<=caps[i];e++)go([...P,P.at(-1)+e]);
 }
 go([0]);return histories;
}
const stats={fixtures:1700,comparisons:0,unobserved_endpoint_comparisons:0,impossible_due_to_residues:0,noninterval_totals:0};
for(let f=0;f<stats.fixtures;f++){
 const n=2+rng(4),M=2+rng(5),caps=Array.from({length:n},()=>1+rng(6));
 const R=Array.from({length:n+1},(_,i)=>i?(rng(3)?rng(M):null):0);
 const C=caps.map((u,i)=>[i,i+1,0,u]);
 for(let t=0,k=rng(4);t<k;t++){
   const i=rng(n),j=i+1+rng(n-i),u=rng(caps.slice(i,j).reduce((a,b)=>a+b,1));C.push([i,j,rng(u+1),u]);
 }
 const A=project(n+1,C),S=brute(caps,C,R,M);
 if(A&&!S.length)stats.impossible_due_to_residues++;
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){
   const x=make(A,R,M,i,j),y=[...new Set(S.map(P=>P[j]-P[i]))].sort((a,b)=>a-b);
   if(x.join(",")!==y.join(","))throw Error("residue gap");
   stats.comparisons++;stats.unobserved_endpoint_comparisons+=R[i]===null||R[j]===null;
   stats.noninterval_totals+=x.length>0&&x.at(-1)-x[0]+1!==x.length;
 }
}
const edges=[[0,1,0,7],[1,2,0,7]],r=[0,1,2],M=5;
const witness={
 unwrapped_choices:make(project(3,edges),r,M,0,2),
 overlapping_receipt_6_to_8:make(project(3,[...edges,[0,2,6,8]]),r,M,0,2),
 individually_possible_receipt_3_to_6:make(project(3,[...edges,[0,2,3,6]]),r,M,0,2),
 naive_minimum_gap_total:2
};
if(JSON.stringify(witness.unwrapped_choices)!=="[2,7,12]"||witness.overlapping_receipt_6_to_8.join()!=="7"||witness.individually_possible_receipt_3_to_6.length)throw Error("explicit");
console.log(JSON.stringify({stats,witness},null,2));
