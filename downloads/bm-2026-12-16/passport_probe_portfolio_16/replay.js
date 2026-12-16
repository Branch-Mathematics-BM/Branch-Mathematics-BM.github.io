"use strict";
const W=[0,1,2,3],P=[0,1,2,3,4],cost=[2,1,2,3,4],rho=2,eps=1,U=15;
const val=(e,p,T)=>p===0?-3:((T[p-1]>>e)&1)?3:0;
function distinct(e,mask,T){
 let lo=-2*rho,hi=2*rho;
 for(const p of P)if(mask>>p&1){
  const d=val(e,p,T);lo=Math.max(lo,d-2*eps);hi=Math.min(hi,d+2*eps);
 }
 return lo>hi;
}
const c=P=>P.reduce((s,p)=>s+cost[p],0);
const out={instances:0,portfolioChecks:0,feasible:0,infeasible:0,zeroSingletonCases:0,witness:null};
for(let i=0;i<16**4;i++){
 const T=W.map(j=>i>>(j*4)&15);
 let cover=Infinity,robust=Infinity;
 for(let m=0;m<16;m++){
  const cols=W.filter(p=>m>>p&1),u=cols.reduce((z,p)=>z|T[p],0);
  if(u===U)cover=Math.min(cover,c(cols.map(p=>p+1)));
 }
 for(let m=0;m<32;m++){
  const result=W.every(e=>distinct(e,m,T));
  const expected=!!(m&1)&&W.every(e=>W.some(p=>(m>>(p+1)&1)&&(T[p]>>e&1)));
  if(result!==expected)throw Error("portfolio");
  if(result)robust=Math.min(robust,c(P.filter(p=>m>>p&1)));
  out.portfolioChecks++;
 }
 if(robust!==cover+cost[0])throw Error("minimum");
 if(robust<Infinity){out.feasible++;out.zeroSingletonCases++;}
 else out.infeasible++;
 out.instances++;
}
const T=[1,2,4,8];
out.witness={T,coverageNone:W.filter(e=>distinct(e,0,T)).length,referenceAlone:W.filter(e=>distinct(e,1,T)).length,
 setAlone:W.filter(e=>distinct(e,2,T)).length,pair:W.filter(e=>distinct(e,3,T)).length};
console.log(JSON.stringify(out,null,2));
