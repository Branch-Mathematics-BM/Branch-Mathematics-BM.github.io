"use strict";
const n=6, O=1,G=2,F=4;
function splits(w,m){
 const a=[];
 for(let o=0;o<=w;o++)for(let g=0;g<=w-o;g++){
  const f=w-o-g;
  if((!o||m&O)&&(!g||m&G)&&(!f||m&F))a.push([g,f]);
 }
 return a;
}
const out={fixtures:0,endpoints:0,infeasible:0,strictVsUnconditionalFloor:0,
 pointIdentified:0,fullRange:0,nontrivialWitness:null};
for(let w0=1;w0<n;w0++)for(let w1=1;w1<n-w0;w1++)
for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)for(let c=1;c<=7;c++){
 const w=[w0,w1,n-w0-w1],m=[a,b,c];
 const mass=pred=>w.reduce((s,x,i)=>s+(pred(m[i])?x:0),0);
 const cap=mass(q=>q&(G|F)),f=mass(q=>q&F),g=mass(q=>q&G);
 const lists=w.map((x,i)=>splits(x,m[i])),possible=[];
 for(const [g0,f0] of lists[0])for(const [g1,f1] of lists[1])
 for(const [g2,f2] of lists[2])possible.push([g0+g1+g2,f0+f1+f2]);
 for(let k=1;k<=n;k++){
  out.fixtures++;
  const feasible=possible.filter(([g,f])=>g+f>=k);
  if(!feasible.length){if(cap>=k)throw Error("feasibility");out.infeasible++;continue;}
  if(cap<k)throw Error("feasibility");
  const u=Math.max(k,f+mass(q=>q===G));
  const d=Math.max(k,g+mass(q=>q===F));
  let lo=[1,1],hi=[0,1];
  for(const [g,f] of feasible){
   const s=g+f;
   if(f*lo[1]<lo[0]*s)lo=[f,s];
   if(f*hi[1]>hi[0]*s)hi=[f,s];
  }
  if(f*hi[1]!==hi[0]*u||(d-g)*lo[1]!==lo[0]*d)throw Error("endpoint");
  out.endpoints+=2;
  if(f*k<Math.min(k,f)*u)out.strictVsUnconditionalFloor++;
  if(f*d===(d-g)*u)out.pointIdentified++;
  if(f===u&&d===g)out.fullRange++;
  if(d>g&&f<u&&f*d>(d-g)*u&&!out.nontrivialWitness)
   out.nontrivialWitness={w,m,k,lo:[d-g,d],hi:[f,u]};
 }
}
console.log(JSON.stringify(out,null,2));
