"use strict";
function depth(n,k,b){
 const S=3**n,p3=Array.from({length:n},(_,j)=>3**j);
 const f=new Int8Array(S).fill(-1);
 const m=[new Int8Array(S).fill(-1),new Int8Array(S).fill(-1)];
 let states=0;
 function forced(c){
   if(f[c]>=0)return f[c];
   let v=c,l=0,u=0,yes=false,maybe=false;
   for(let i=0;i<n;i++){
    const a=v%3;v=(v-a)/3;
    l=a===2?l+1:0;u=a===1?0:u+1;yes||=l>=k;maybe||=u>=k;
   }
   return f[c]=yes||!maybe?1:0;
 }
 function rec(c,stage){
   if(m[stage][c]>=0)return m[stage][c];states++;
   if(forced(c))return m[stage][c]=0;
   let best=stage?n+1:rec(c,1);
   const from=stage?b:0,to=stage?n:b;
   for(let i=from;i<to;i++)if(Math.floor(c/p3[i])%3===0)
     best=Math.min(best,1+Math.max(rec(c+p3[i],stage),rec(c+2*p3[i],stage)));
   return m[stage][c]=Math.min(best,n+1);
 }
 return {value:rec(0,0),states};
}
function strategy(k,b,x){
 let reads=0,stage=0;const cache=new Map();
 const read=i=>{
  if(cache.has(i))return cache.get(i);
  const s=Number(i>=b);if(s<stage)throw Error("closed block");
  stage=s;reads++;const v=Number((x>>i)&1);cache.set(i,v);return v;
 };
 let yes=false;
 if(b>=k){
  let l=0;for(let i=k-1;i>=0&&read(i);i--)l++;
  if(l===k)yes=true;
  else{
   let r=0;for(let i=k;i<2*k&&r<k-l&&read(i);i++)r++;
   yes=l+r>=k;
  }
 }else{
  for(let i=0;i<b;i++)read(i);
  const a=read(k-1),z=read(k);
  if(a!==z){
   const f=z?k:0;yes=true;
   for(let i=f;i<f+k;i++)if(!read(i)){yes=false;break;}
  }else if(a){
   let need=k-2;
   for(let i=k-2;i>=0&&need>0&&read(i);i--)need--;
   for(let i=k+1;i<2*k&&need>0&&read(i);i++)need--;
   yes=need===0;
  }
 }
 return {yes,reads};
}
let policyInputs=0;
for(let k=2;k<=7;k++)for(let b=1;b<2*k;b++){
 let worst=0;
 for(let x=0;x<2**(2*k);x++){
  let r=0,yes=false;for(let i=0;i<2*k;i++){r=(x>>i&1)?r+1:0;yes||=r>=k;}
  const z=strategy(k,b,x);if(z.yes!==yes)throw Error("policy");
  policyInputs++;worst=Math.max(worst,z.reads);
 }
 if(worst!==k+1+(b<k?b:0))throw Error("policy worst");
}
const table=[];
for(let k=2;k<=6;k++)for(let b=1;b<2*k;b++){
 const z=depth(2*k,k,b);
 if(z.value!==k+1+(b<k?b:0))throw Error("boundary");
 table.push({n:2*k,k,first:b,cost:z.value,states:z.states});
}
console.log(JSON.stringify({policyInputs,contracts:table.length,table}));
