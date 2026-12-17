'use strict';
function binary(a,b,c,d){return d*(a+b)+Math.min(0,c-a-b)*Math.floor(d/2);}
function exact(a,b,c,g,d){
 let best=Infinity;const ks=[];
 for(const f of new Set([0,1,d-1,d]))if(f>=0&&f<=d){
  const t=f*g+binary(a,b,c,d-f);
  if(t<best){best=t;ks.length=0;}if(t===best)ks.push(f);
 }
 return [best,ks];
}
function boundary(d){
 const entries=[];
 for(let a=0;a<=d;a++)for(let b=0;b<=d;b++)for(let c=0;c<=d;c++)for(let f=0;f<=d;f++){
   const w=[a,b,c,f], valid=([p,q,r,z])=>p+q+z>=d&&p+r+z>=d&&q+r+z>=d;
   if(!valid(w))continue;
   if(w.some((x,i)=>x&&valid(w.map((y,j)=>j===i?y-1:y))))continue;
   entries.push(w);
 }
 return entries;
}
const O={priceChecks:0,patternsByDistance:[],strictMixedCases:0,witness:null};
for(let d=1;d<=8;d++){
 const all=boundary(d);O.patternsByDistance.push(all.length);
 for(let a=1;a<=7;a++)for(let b=a;b<=7;b++)for(let c=b;c<=7;c++)for(let g=1;g<=12;g++){
   const [cost,ks]=exact(a,b,c,g,d), oracle=Math.min(...all.map(([u,v,w,f])=>u*a+v*b+w*c+f*g));
   if(cost!==oracle)throw Error(JSON.stringify({a,b,c,g,d,cost,oracle}));
   O.priceChecks++;
   if(cost<Math.min(binary(a,b,c,d),g*d)){
    O.strictMixedCases++;
    if(!O.witness)O.witness={a,b,c,g,d,cost,ks,pureBinary:binary(a,b,c,d),pureFull:g*d};
   }
 }
}
O.fixedWitness={price:[3,3,3,5],d:3,mixed:exact(3,3,3,5,3)[0],pureBinary:binary(3,3,3,3),pureFull:15};
console.log(JSON.stringify(O,null,2));
