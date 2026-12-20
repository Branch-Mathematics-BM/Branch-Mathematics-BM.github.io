"use strict";
const seen=(s,k)=>s.includes("1".repeat(k));
const state=(s,k)=>seen(s,k)?k:s.match(/1*$/)[0].length;
function strings(base,n){
 return Array.from({length:base.length**n},(_,v)=>{
  let w="";for(let j=0;j<n;j++){w+=base[v%base.length];v=Math.floor(v/base.length);}return w;
 });
}
const repl=(p,b)=>p.replaceAll("?",String(b));
let contracts=0,probes=0,prefixes=0,reductions=0;
const examples=[];
for(let k=1;k<=7;k++){
 const pairs=new Map();
 for(const p of strings("01?",k)){
   const l=state(repl(p,0),k),u=state(repl(p,1),k);pairs.set(l+"/"+u,p);prefixes++;
 }
 if(pairs.size!==(k+1)*(k+2)/2)throw Error("unrealized pair");
 for(let H=0;H<=k+1;H++){
   const suffix=strings("01?",H); // exact H is enough even though shorter suffixes are allowed.
   const classes=new Map(),reverse=new Map();
   for(const [key,p] of pairs){
     const [l,u]=key.split("/").map(Number);
     const clip=r=>Math.min(k-r,H+1);
     const label=[clip(l),clip(u)].join("/");
     const lo=repl(p,0),hi=repl(p,1);
     const signature=suffix.map(s=>{
       const a=seen(lo+repl(s,0),k),b=seen(hi+repl(s,1),k);probes++;
       return a?"Y":b?"?":"N";
     }).join("");
     if(classes.has(label)&&classes.get(label)!==signature)throw Error("unsafe merge");
     if(reverse.has(signature)&&reverse.get(signature)!==label)throw Error("unneeded split");
     classes.set(label,signature);reverse.set(signature,label);
   }
   const s=Math.min(k+1,H+2),pred=s*(s+1)/2;
   if(classes.size!==pred)throw Error("count");
   contracts++;if(pred<pairs.size)reductions++;
   if(k===7&&[0,1,2,6,7].includes(H))examples.push({k,H,raw:pairs.size,minimum:pred,bits:Math.ceil(Math.log2(pred))});
 }
}
console.log(JSON.stringify({contracts,prefixes,probes,reductions,examples}));
