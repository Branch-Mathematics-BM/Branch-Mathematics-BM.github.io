"use strict";
let seed=0x372a912e;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const bitcount=m=>m?1+bitcount(m&(m-1)):0;
function check(p,A,U,V,G,x,c){
 const d=x.length,k=U.length,g=1+Math.max(...G),N=1<<g,H=2*d-1;
 const dot=(a,b)=>a.reduce((s,z,i)=>(s+z*b[i])%p,0);
 const apply=(B,y)=>B.map(r=>dot(r,y));
 const D=Array.from({length:g},(_,j)=>x.map((_,a)=>x.map((_,b)=>U.reduce((s,u,i)=>(s+(G[i]===j?u[a]*V[i][b]:0))%p,0))));
 const oracle=[], independent=[];
 for(let m=0;m<N+k;m++){
   let B;
   if(m<N) B=A.map((r,a)=>r.map((z,b)=>D.reduce((s,T,j)=>(s+((m>>j&1)?T[a][b]:0))%p,z)));
   else {const i=m-N;B=A.map((r,a)=>r.map((z,b)=>(z+U[i][a]*V[i][b])%p));}
   let y=x,z=x,L=[];
   for(let t=1;t<=H;t++){y=apply(B,y);z=apply(A,z);L.push((dot(c,y)-dot(c,z)+p)%p);}
   (m<N?oracle:independent).push(L);
 }
 const first=L=>{const h=L.findIndex(x=>x!==0);return h<0?H+1:h+1;};
 let law=A.map(r=>r.slice()); // only A is used for the constant term
 let Y=Array.from({length:N},(_,j)=>j===0?x:x.map(()=>0)), tests=0, coeffs=0, target=H+1, selected=-1, terms;
 for(let t=1;t<=H;t++){
   const Z=Y.map(y=>apply(law,y));
   for(let mask=0;mask<N;mask++)for(let j=0;j<g;j++){
      const q=mask|(1<<j), w=apply(D[j],Y[mask]);
      for(let a=0;a<d;a++)Z[q][a]=(Z[q][a]+w[a])%p;
   }
   Y=Z;
   const f=Y.map(y=>dot(c,y));f[0]=0;
   let best=-1;
   for(let m=0;m<N;m++){
     if(bitcount(m)>t&&f[m])throw Error("degree");
     if(f[m]&&(best<0||bitcount(m)<bitcount(best)))best=m;
     let sum=f[m];
     if(m)for(let s=(m-1)&m;;s=(s-1)&m){sum=(sum+f[s])%p;if(s===0)break;}
     if(sum!==oracle[m][t-1])throw Error("coefficient");
     tests++;coeffs+=Boolean(f[m]);
   }
   if(best>=0&&target>H){target=t;selected=best;terms=f;}
 }
 const exact=Math.min(...oracle.map(first)), single=Math.min(...independent.map(first));
 if(target!==exact)throw Error("time");
 if(selected>=0&&(first(oracle[selected])!==exact||Math.min(...oracle.map((L,m)=>first(L)===exact?bitcount(m):Infinity))!==bitcount(selected)))throw Error("minimal test");
 return {tests,coeffs,exact,single,H,selected,full:first(oracle[N-1]),oracle,independent,terms};
}
const summary={fixtures:0,coefficient_checks:0,nonzero_coefficients:0,visible:0,minimal_needs_multiple_switches:0,all_on_later_than_best:0,all_on_silent_but_some_probe_visible:0,grouping_delays_vs_best_individual_channel:0,grouping_hides_best_individual_channel:0};
for(let f=0;f<4800;f++){
 const p=f%2?3:2,d=2+(f%3),k=3+(f%4),g=1+(f%(k-1)),vec=()=>Array.from({length:d},()=>rng(p));
 const A=xmat(),U=Array.from({length:k},vec),V=Array.from({length:k},vec),G=Array.from({length:k},(_,i)=>i<g?i:rng(g));
 function xmat(){return Array.from({length:d},vec)}
 const r=check(p,A,U,V,G,vec(),vec());
 summary.fixtures++;summary.coefficient_checks+=r.tests;summary.nonzero_coefficients+=r.coeffs;
 summary.visible+=r.exact<=r.H;
 summary.minimal_needs_multiple_switches+=r.selected>=0&&bitcount(r.selected)>1;
 summary.all_on_later_than_best+=r.full>r.exact;
 summary.all_on_silent_but_some_probe_visible+=r.full>r.H&&r.exact<=r.H;
 summary.grouping_delays_vs_best_individual_channel+=r.exact>r.single&&r.exact<=r.H;
 summary.grouping_hides_best_individual_channel+=r.exact>r.H&&r.single<=r.H;
}
const delayed=check(2,[[0,0],[0,0]],[[1,0],[0,1]],[[1,0],[1,1]],[0,0],[1,0],[1,1]);
const silent=check(2,[[0,0],[0,0]],[[1,1],[0,1]],[[1,0],[1,1]],[0,0],[1,0],[0,1]);
if(delayed.exact!==2||delayed.single!==1||silent.exact<=silent.H||silent.single!==1)throw Error("fixtures");
console.log(JSON.stringify({summary,witnesses:{delayed:{grouped:delayed.oracle,individual:delayed.independent},silent:{grouped:silent.oracle,individual:silent.independent}}},null,2));
