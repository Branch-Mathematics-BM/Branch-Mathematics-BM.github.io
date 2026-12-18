"use strict";
let seed=0x0a635b18;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function closure(m,C){
 const D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?0:Infinity));
 for(const [i,j,l,u] of C){D[i][j]=Math.min(D[i][j],u);D[j][i]=Math.min(D[j][i],-l);}
 for(let k=0;k<m;k++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D.some((r,i)=>r[i]<0)?null:D;
}
function brute(cap,C){
 const states=[],n=cap.length;
 function walk(P){
   if(P.length===n+1){if(C.every(([i,j,l,u])=>l<=P[j]-P[i]&&P[j]-P[i]<=u))states.push(P);return;}
   const s=P.at(-1);
   for(let i=0;i<=cap[P.length-1];i++)walk([...P,s+i]);
 }
 walk([0]);return states;
}
const stats={fixtures:1600,infeasible:0,bounds_checks:0,projection_checks:0,compatible_tapes:0};
for(let f=0;f<stats.fixtures;f++){
 const n=3+rand(3),caps=Array.from({length:n},()=>1+rand(4));
 const C=caps.map((u,i)=>[i,i+1,0,u]);
 for(let k=0;k<2+rand(5);k++){
  const i=rand(n),j=i+1+rand(n-i),u=rand(1+4*(j-i)),l=rand(u+1);
  C.push([i,j,l,u]);
 }
 const S=brute(caps,C),D=closure(n+1,C);
 if(Boolean(D)!==Boolean(S.length))throw Error("consistency");
 if(!D){stats.infeasible++;continue;}
 stats.compatible_tapes+=S.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){
   const v=[...new Set(S.map(P=>P[j]-P[i]))].sort((a,b)=>a-b);
   if(v[0]!==-D[j][i]||v.at(-1)!==D[i][j]||v.length!==v.at(-1)-v[0]+1)throw Error("bounds");
   stats.bounds_checks++;
 }
 const a=1+rand(n-1),total=caps.reduce((x,y)=>x+y,0),self=new Set(S.map(P=>P[a]+","+P[n]));
 for(let x=0;x<=total;x++)for(let y=0;y<=total;y++){
   const idx=[0,a,n],v=[0,x,y];let predicted=true;
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(v[j]-v[i]>D[idx[i]][idx[j]])predicted=false;
   if(predicted!==self.has(x+","+y))throw Error("projection");
   stats.projection_checks++;
 }
}
const caps=[3,3,3],R=caps.map((u,i)=>[i,i+1,0,u]);
const witnesses={
 aggregate_information:{constraints:[...R,[0,2,4,4],[1,3,4,4]],query:[0,3]},
 individually_possible_but_not_joint:{constraints:[...R,[0,2,0,0],[1,3,6,6]]}
};
const A=closure(4,witnesses.aggregate_information.constraints);
witnesses.aggregate_information.exact_total=[-A[3][0],A[0][3]];
if(A[0][3]!==7||-A[3][0]!==5||closure(4,witnesses.individually_possible_but_not_joint.constraints))throw Error("fixture");
console.log(JSON.stringify({stats,witnesses},null,2));
