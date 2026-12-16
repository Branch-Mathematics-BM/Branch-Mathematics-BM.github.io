"use strict";
const W=[0,1,2,3],N=4;
const base="function run(s,f,p,mode,u,k){\n const fail=s&f,safe=s&(15^f);\n const exact=!s?\"scope-conflict\":!fail?\"safe\":!safe?\"failure\":\"unresolved\";\n const wrong=p.some((x,i)=>x&&!(s>>i&1));\n const estimate=wrong?null:p.reduce((a,x,i)=>a+((f>>i&1)?x:0),0);\n let risk=\"unresolved\";\n if(!s||(mode===2&&!safe&&u<N))risk=\"evidence-conflict\";\n else if(!fail||k===N)risk=\"exact-pass\";\n else if(!safe)risk=\"exact-fail\";\n else if(mode===2&&u<=k)risk=\"confidence-pass\";\n return [exact,estimate,risk];\n}\n";
const make=s=>new Function("N",s+";return run;")(N);
const changes={
 trivialCapOmitted:['!fail||k===N','!fail'],
 staleAllowed:['else if(mode===2&&u<=k)','else if(mode>=1&&u<=k)'],
 missingAllowed:['else if(mode===2&&u<=k)','else if(u<=k)'],
 equalityRejected:['mode===2&&u<=k','mode===2&&u<k'],
 upperTreatedAsLower:['return [exact,estimate,risk];','return [exact,estimate,mode===2&&risk==="unresolved"?"exact-fail":risk];'],
 pointLawUpgradesExact:['return [exact,estimate,risk];','return [estimate===0?"safe":exact,estimate,risk];'],
 suppressConflict:['!s||(mode===2&&!safe&&u<N)','!s'],
 emptyPasses:['if(!s||(mode===2&&!safe&&u<N))','if(s&&(mode===2&&!safe&&u<N))'],
 acceptOutsideModel:['wrong?null:p.reduce','p.reduce'],
 misplacedBit:['s&(15^f)','s&(15^(f>>1))'],
 algebraicEquivalent:['s&(15^f)','s&~f']
};
function check(fn){
 let checked=0;
 for(let s=0;s<16;s++)for(let f=0;f<16;f++)for(const i of W)
 for(let mode=0;mode<3;mode++)for(let u=0;u<=N;u++)for(let k=0;k<=N;k++){
  const p=W.map(j=>j===i?N:0),a=fn(s,f,p,mode,u,k);
  const [x,m,r]=a;
  const possible=W.filter(j=>s>>j&1), yes=possible.some(j=>f>>j&1),no=possible.some(j=>!(f>>j&1));
  const fail=(property)=>({checked,property,input:{s,f,i,mode,u,k},actual:a});
  checked++;
  if(m!==(possible.includes(i)?N*((f>>i)&1):null))return fail("point estimate applies only within support");
  if(!possible.length&&(r!=="evidence-conflict"||x!=="scope-conflict"))return fail("empty support never passes");
  if(possible.length&&mode===2&&!no&&u<N&&r!=="evidence-conflict")return fail("upper bound cannot undercut structural lower");
  if(possible.length&&!(mode===2&&!no&&u<N)&&k===N&&r!=="exact-pass")return fail("everything is within the probability-one threshold");
  if(yes&&no&&x!=="unresolved")return fail("model cannot shrink exact support");
  if(yes&&no&&k<N){
   if(mode!==2&&r!=="unresolved")return fail("unscoped cap has zero effect");
   if(mode===2&&u<=k&&r!=="confidence-pass")return fail("matching inclusive cap yields confidence only");
   if(mode===2&&u>k&&r!=="unresolved")return fail("a wide upper bound cannot prove excess risk");
  }
 }
 return {checked};
}
const out={base:check(make(base)),mutants:{},detected:0};
if(out.base.property)throw Error("reference violates invariant");
for(const [name,[old,replacement]] of Object.entries(changes)){
 if(!base.includes(old))throw Error("mutation did not apply");
 const x=check(make(base.replace(old,replacement)));
 out.mutants[name]=x;out.detected+=+!!x.property;
}
if(out.detected!==10||out.mutants.algebraicEquivalent.property)throw Error("unexpected mutation survival");
console.log(JSON.stringify(out,null,2));
