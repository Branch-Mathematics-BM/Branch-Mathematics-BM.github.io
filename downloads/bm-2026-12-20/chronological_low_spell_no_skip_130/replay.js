"use strict";
const has=(s,k)=>(s.match(/1+/g)??[]).some(z=>z.length>=k);
const tail=s=>(s.match(/1*$/)??[""])[0].length;
function formula(prefix,n,k){
 if(has(prefix,k))return {forced:true,value:true};
 if(tail(prefix)+n-prefix.length<k)return {forced:true,value:false};
 return {forced:false,r:tail(prefix)};
}
let prefixes=0,pivots=0,completionCases=0;
for(let n=1;n<=13;n++)for(let k=1;k<=n+1;k++){
 for(let length=0;length<=n;length++)for(let i=0;i<2**length;i++){
  const p=length?i.toString(2).padStart(length,"0"):"",m=n-length;
  const d=formula(p,n,k);prefixes++;
  if(!d.forced){
   const middle="1".repeat(k-d.r-1)+"0".repeat(m-(k-d.r));
   if(!has(p+"1"+middle,k)||has(p+"0"+middle,k))throw Error("not pivotal");
   pivots++;
  }else if(has(p+"0".repeat(m),k)!==d.value||has(p+"1".repeat(m),k)!==d.value)throw Error("forced");
  if(n<=8){
   const seen=new Set();
   for(let j=0;j<2**m;j++)seen.add(has(p+(m?j.toString(2).padStart(m,"0"):""),k));
   if(d.forced!==(seen.size===1)||(d.forced&&!seen.has(d.value)))throw Error("completion");
   completionCases++;
  }
 }
}
function scan(n,k,x){
 let r=0;
 for(let i=0;i<=n;i++){
  if(r>=k)return {yes:true,reads:i};
  if(n-i+r<k)return {yes:false,reads:i};
  r=(x>>i&1)?r+1:0;
 }
 throw Error("stop");
}
let fullInputs=0,contracts=0;
const examples=[];
for(let n=1;n<=16;n++)for(let k=1;k<=n+1;k++){
 let max=0,sum=0;
 for(let x=0;x<2**n;x++){
   const z=scan(n,k,x);let run=x;
   for(let i=1;i<k;i++)run&=x>>i;
   if(z.yes!==(run!==0))throw Error("answer");
   fullInputs++;max=Math.max(max,z.reads);sum+=z.reads;
 }
 if(max!==(n>=k?n:0))throw Error("worst");
 contracts++;
 if(n===16&&[1,5,8,12,16].includes(k)){
   const r=n%(k+1),rand=r===k?n:n-r;
   examples.push({n,k,chronologicalWorst:max,randomAccessWorst:rand,meanFairBitReads:{numerator:sum,denominator:2**n}});
 }
}
console.log(JSON.stringify({prefixes,pivots,completionCases,fullInputs,contracts,examples}));
