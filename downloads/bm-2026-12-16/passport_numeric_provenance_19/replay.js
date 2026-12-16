"use strict";
const T=[0,1,2].flatMap(i=>[-2,-1,1,2].map(a=>[i,a]));
const o={fixtures:0,exactChecks:0,clonedErrorFalseAmbiguity:0,aliasFalseCertificate:0,witness:null,float:[]};
const verdict=(l,u)=>l>=0?"accept":u<0?"reject":"unresolved";
for(const x of T)for(const y of T)for(const z of T)
for(let r0=0;r0<=2;r0++)for(let r1=0;r1<=2;r1++)for(let r2=0;r2<=2;r2++){
 const ts=[x,y,z],r=[r0,r1,r2],a=[0,0,0];
 for(const [i,k] of ts)a[i]+=k;
 const exact=a.reduce((s,k,i)=>s+Math.abs(k)*r[i],0);
 const clone=ts.reduce((s,[i,k])=>s+Math.abs(k)*r[i],0);
 // An invalid alias policy equates the first two keys merely because their display name is the same;
 // compare only cases with equal bounds on both, so no bound-renaming issue obscures the error.
 const alias=Math.abs(a[0]+a[1])*r0+Math.abs(a[2])*r2;
 for(let b=-5;b<=5;b++){
  const pts=[];
  for(const d0 of [-r0,r0])for(const d1 of [-r1,r1])for(const d2 of [-r2,r2]){
   const d=[d0,d1,d2];pts.push(ts.reduce((m,[i,k])=>m+k*d[i],b));
  }
  const expected=verdict(Math.min(...pts),Math.max(...pts)),got=verdict(b-exact,b+exact);
  if(got!==expected)throw Error("corners");
  o.fixtures++;o.exactChecks++;
  if(got!=="unresolved"&&verdict(b-clone,b+clone)==="unresolved")o.clonedErrorFalseAmbiguity++;
  if(r0===r1&&got==="unresolved"&&verdict(b-alias,b+alias)!=="unresolved"){
   o.aliasFalseCertificate++;o.witness??={ts,r,b,exact,alias,expected};
  }
 }
}
for(let k=49;k<=58;k++){
 const a=2n**BigInt(k),f=Number(a);
 const early=(f+1)-f,late=(f-f)+1,rounded=Number(a+1n)-f;
 o.float.push({k,early,late,rounded,exact:Number((a+1n)-a)});
}
console.log(JSON.stringify(o,null,2));
