'use strict';
function all(n){const r=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)r.push([a,b,n-a-b]);return r;}
const O={profiles:0,queries:0,infeasible:0,feasible:0,cohortMassHigher:0,gridExtremaChecks:0,maxOnlyFloorWitness:null};
for(const n of [4,8,12,20]){
 const P=all(n);O.profiles+=P.length;
 for(const [a,b,c] of P)for(let d=0;d<=n;d++){
  const p=a+b;
  const V=P.filter(([x,y,z])=>(Math.abs(x-a)+Math.abs(y-b)+Math.abs(z-c))/2<=d);
  for(let eta=1;eta<=n;eta++){
   let lo=null,hi=null;
   for(const [x,y] of V){
    const q=x+y;if(q<eta)continue;
    if(!lo||x*lo[1]<lo[0]*q)lo=[x,q];
    if(!hi||x*hi[1]>hi[0]*q)hi=[x,q];
   }
   O.queries++;
   const q=Math.max(eta,p), feasible=q-p<=d;
   if(feasible!==!!lo)throw Error('feasible');
   if(!feasible){O.infeasible++;continue;}O.feasible++;
   const l=Math.max(0,q-b-d),h=Math.min(q,a+d);
   if(l*lo[1]!==lo[0]*q||h*hi[1]!==hi[0]*q)
    throw Error(JSON.stringify({n,a,b,c,d,eta,lo,hi,l,h,q}));
   const tv=x=>(Math.abs(x-a)+Math.abs(q-x-b)+Math.abs(n-q-c))/2;
   if(tv(l)>d||tv(h)>d)throw Error('construct');
   if(eta>p)O.cohortMassHigher++;
   else if(eta<p && eta>Math.max(0,p-d) && !O.maxOnlyFloorWitness){
    const floor=V.filter(([x,y])=>x+y===eta).reduce((s,[x])=>Math.max(s,x),-1);
    if(floor>=0&&floor*q<h*eta) O.maxOnlyFloorWitness={n,a,b,c,d,eta,onlySmallestMass:[floor,eta],exactUpper:[h,q]};
   }
   O.gridExtremaChecks+=2;
  }
 }
}
console.log(JSON.stringify(O,null,2));
