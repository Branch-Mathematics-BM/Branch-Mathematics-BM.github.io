"use strict";
function low(x,k){
 let a=x;for(let i=1;i<k;i++)a&=x>>i;
 return a!==0;
}
function degree(n,k){
 const p=Int32Array.from({length:2**n},(_,x)=>Number(low(x,k)));
 for(let j=1;j<p.length;j*=2)for(let i=0;i<p.length;i+=2*j)
  for(let b=0;b<j;b++)p[i+b+j]-=p[i+b];
 let d=0;
 for(let i=0;i<p.length;i++)if(p[i]){
   let x=i,b=0;while(x){x&=x-1;b++;}d=Math.max(d,b);
 }
 return {d,top:p.at(-1)};
}
const expected=(n,k)=>{const r=n%(k+1);return r===k?n:n-r;};
function readEven(x,k){
 let used=0;
 const read=i=>{used++;return x>>i&1;};
 const a=read(k-1),b=read(k);
 if(!a&&!b)return {alarm:false,used};
 if(a!==b){
   const first=b?k:0;
   for(let i=0;i<k;i++){
    const at=first+i;if(at===k-1||at===k)continue;
    if(!read(at))return {alarm:false,used};
   }
   return {alarm:true,used};
 }
 if(k===1)return {alarm:true,used};
 let remain=k-2;
 for(let i=k-2;i>=0&&remain>0;i--){if(!read(i))break;remain--;}
 for(let i=k+1;i<2*k&&remain>0;i++){if(!read(i))return {alarm:false,used};remain--;}
 return {alarm:remain===0,used};
}
let degrees=0,evasive=0,coefficients=0,policies=0;const even=[];
for(let n=1;n<=16;n++)for(let k=1;k<=n;k++){
 const z=degree(n,k);
 if(z.d!==expected(n,k)||Boolean(z.top)!==([0,k].includes(n%(k+1))))throw Error("polynomial");
 degrees++;if(z.d===n)evasive++;
}
for(let k=1;k<=18;k++){
 let dp=Array(k).fill(0n);dp[0]=1n;
 for(let n=0;n<=100;n++){
  const total=dp.reduce((a,b)=>a+b,0n),p=n%(k+1),signed=BigInt(n%2?-1:1);
  if(total!==(p===0?signed:p===k?-signed:0n))throw Error("signed recurrence");
  dp=[total,...dp.slice(0,k-1).map(x=>-x)];coefficients++;
 }
}
for(let k=1;k<=7;k++){
 let worst=0;
 for(let x=0;x<2**(2*k);x++){
  const z=readEven(x,k);policies++;
  if(z.alarm!==low(x,k))throw Error("even policy");
  worst=Math.max(worst,z.used);
 }
 if(worst!==k+1)throw Error("worst");
 even.push({n:2*k,k,reads:worst});
}
console.log(JSON.stringify({degrees,evasive,coefficients,policies,even}));
