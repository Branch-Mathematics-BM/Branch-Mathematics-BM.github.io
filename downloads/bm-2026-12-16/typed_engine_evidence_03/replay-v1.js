"use strict";
const W=[0,1,2,3],N=4;
const laws=[];
for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++)laws.push([a,b,c,N-a-b-c]);
function run(s,f,p,mode,u,k){
 const fail=s&f,safe=s&(15^f);
 const exact=!s?"scope-conflict":!fail?"safe":!safe?"failure":"unresolved";
 const wrong=p.some((x,i)=>x&&!(s>>i&1));
 const estimate=wrong?null:p.reduce((a,x,i)=>a+((f>>i&1)?x:0),0);
 let risk="unresolved";
 if(!s||(mode===2&&!safe&&u<N))risk="evidence-conflict";
 else if(!fail)risk="exact-pass";
 else if(!safe)risk=k===N?"exact-pass":"exact-fail";
 else if(mode===2&&u<=k)risk="confidence-pass";
 return [exact,estimate,risk];
}
function oracle(s,f,p,mode,u,k){
 const worlds=W.filter(i=>s>>i&1),events=worlds.map(i=>f>>i&1);
 const modelOK=W.every(i=>!p[i]||worlds.includes(i));
 const expect=modelOK?W.map(i=>(f>>i&1)*p[i]).reduce((a,b)=>a+b,0):null;
 if(!events.length)return ["scope-conflict",expect,"evidence-conflict"];
 const lo=Math.min(...events)*N,hi=Math.max(...events)*N;
 if(mode===2&&u<lo)return ["failure",expect,"evidence-conflict"];
 const x=lo===hi?(lo?"failure":"safe"):"unresolved";
 const r=lo===hi?(lo<=k?"exact-pass":"exact-fail"):
  mode===2&&Math.min(hi,u)<=k?"confidence-pass":"unresolved";
 return [x,expect,r];
}
const out={fixtures:0,risk:{},structuralUnresolvedModelZero:0,structuralUnresolvedModelCertain:0,
 modelHigherThanScopedCap:0,staleCouldFakePass:0};
for(let s=0;s<16;s++)for(let f=0;f<16;f++)for(const p of laws)
for(let mode=0;mode<3;mode++)for(let u=0;u<=N;u++)for(let k=0;k<=N;k++){
 const a=run(s,f,p,mode,u,k),b=oracle(s,f,p,mode,u,k);
 if(a.some((x,i)=>x!==b[i]))throw Error("classification");
 out.fixtures++;out.risk[a[2]]=(out.risk[a[2]]||0)+1;
 if(mode===0&&u===0&&k===0&&a[0]==="unresolved"){
  out.structuralUnresolvedModelZero+=+(a[1]===0);
  out.structuralUnresolvedModelCertain+=+(a[1]===N);
 }
 if(mode===2&&k===0&&a[1]!==null&&a[1]>u)out.modelHigherThanScopedCap++;
 if(mode===1&&a[2]==="unresolved"&&run(s,f,p,2,u,k)[2]==="confidence-pass")out.staleCouldFakePass++;
}
console.log(JSON.stringify(out,null,2));
