"use strict";
function expected(n,k){const r=n%(k+1);return r===k?n:n-r;}
function policy(n,k,x){
 let seen=0,reads=0;
 const bit=i=>{
   const m=1<<i;if(seen&m)throw Error("re-read");
   seen|=m;reads++;return (x&m)!==0;
 };
 function scan(first,last,ones=0){
   for(let i=first;i<last;i++){ones=bit(i)?ones+1:0;if(ones>=k)return true;}
   return false;
 }
 function solve(first,n){
   if(n<k)return false;
   const r=n%(k+1);
   if(!r||r===k)return scan(first,first+n);
   if(!bit(first+k))return scan(first,first+k)||solve(first+k+1,n-k-1);
   let ones=1,j=k;
   while(ones<k&&bit(first+j-1)){ones++;j--;}
   if(ones>=k)return true;
   if(j>r)return scan(first+k+1,first+n,ones);
   for(let i=1;i<j;i++){
     if(!bit(first+k+i))return solve(first+k+i+1,n-k-i-1);
   }
   return true;
 }
 return {alarm:solve(0,n),reads};
}
function truth(n,k,x){
 let r=0;
 for(let i=0;i<n;i++){r=(x>>i&1)?r+1:0;if(r===k)return true;}
 return false;
}
let fixtures=0,cases=0,withSavings=0,largestSaving=0;
const selected=[];
for(let n=1;n<=17;n++)for(let k=1;k<=n+1;k++){
 let max=0;
 for(let x=0;x<2**n;x++){
   const a=policy(n,k,x);fixtures++;
   if(a.alarm!==truth(n,k,x))throw Error("wrong answer "+[n,k,x]);
   max=Math.max(max,a.reads);
 }
 const target=expected(n,k);
 if(max!==target)throw Error("wrong depth "+[n,k,max,target]);
 cases++;if(n>=k&&max<n){withSavings++;largestSaving=Math.max(largestSaving,n-max);}
 if(n===17&&k<=n)selected.push({n,k,max});
}
console.log(JSON.stringify({fixtures,cases,withSavings,largestSaving,selected}));
