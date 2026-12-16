"use strict";
const N=12,d=4;
const opts=[0,1,2,3,4].flatMap(u=>[0,1,3,6,12].map(p=>({u,p})));
function greedy(seq){let r=N;const first=[];
 for(const {u,p} of seq){const x=Math.min(p,Math.floor(u*r/d));first.push(x);r-=x;}
 return {failed:N-r,first};
}
function exhaustive(seq){
 let best=0,witnesses=0;
 for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++){
  const v=[a,b,c];let r=N,ok=true;
  for(let i=0;i<3;i++){const {u,p}=seq[i];if(v[i]>p||v[i]*d>u*r){ok=false;break;}r-=v[i];}
  if(ok){best=Math.max(best,N-r);witnesses++;}
 }
 return {best,witnesses};
}
const r={fixtures:0,allocations:0,strictVsBothIndividualBounds:0,
 naiveMarginalProductTooSmall:0,witness:null,productWitness:null};
for(const x of opts)for(const y of opts)for(const z of opts){
 const seq=[x,y,z],p=greedy(seq),q=exhaustive(seq);
 if(p.failed!==q.best)throw Error("mismatch");
 r.fixtures++;r.allocations+=q.witnesses;
 const hazard=greedy(seq.map(o=>({...o,p:N}))).failed;
 const absolute=greedy(seq.map(o=>({...o,u:d}))).failed;
 if(p.failed<Math.min(hazard,absolute)){
  r.strictVsBothIndividualBounds++;
  r.witness??={seq,p,hazard,absolute};
 }
 const productNumerator=N**3-seq.reduce((a,v)=>a*(N-v.p),1);
 if(p.failed*N*N>productNumerator){
  r.naiveMarginalProductTooSmall++;
  r.productWitness??={seq,p,independentMarginalFormula:[productNumerator,N**3]};
 }
}
console.log(JSON.stringify(r,null,2));
