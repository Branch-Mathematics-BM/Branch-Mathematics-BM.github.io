"use strict";
function transfer(w,ends,quota,k){
 let lo=0,hi=0,start=0;
 const step=(r,v)=>r===k?k:v?r+1:0;
 for(let j=0;j<ends.length;j++){
   const q=quota[j];let L=[lo],H=[hi];
   for(let pos=start;pos<ends[j];pos++){
     const A=[],B=[];
     for(let t=0;t<L.length;t++)if(L[t]!==undefined){
       for(const v of w[pos]===2?[0,1]:[w[pos]]){
         const b=t+(w[pos]===2?v:0); if(b>q)continue;
         const l=step(L[t],v),h=step(H[t],v);
         A[b]=Math.min(A[b]??Infinity,l);B[b]=Math.max(B[b]??-Infinity,h);
       }
     }
     L=A;H=B;
   }
   lo=L[q];hi=H[q];start=ends[j];
 }
 return [lo,hi];
}
function greedy(w,cut,capacity,k){
 const rem=capacity.slice(), hit=new Set();
 for(let l=0;l+k<=w.length;l++){
   let live=true;
   for(let j=l;j<l+k;j++)if(w[j]===0||hit.has(j)){live=false;break;}
   if(!live)continue;
   let r=l+k-1;
   for(;r>=l;r--)if(w[r]===2&&rem[+(r>=cut)]>0)break;
   if(r<l)return false;
   hit.add(r);rem[+(r>=cut)]--;
 }
 return true;
}
let budgets=0,completions=0,globalDiff=0,greedyFails=0,exGlobal,exGreedy;
for(let n=2;n<=8;n++){
 for(let c=0;c<3**n;c++){
   let v=c;const w=Array.from({length:n},()=>{const a=v%3;v=Math.floor(v/3);return a;});
   const u=w.filter(x=>x===2).length;
   for(let cut=1;cut<n;cut++){
     const U=w.slice(0,cut).filter(x=>x===2).length,V=u-U;
     const records=[];
     for(let bits=0;bits<(1<<u);bits++){
       let p=0,a=0,b=0,r=0,m=0;
       for(let j=0;j<n;j++){
         let t=w[j];
         if(t===2){t=(bits>>>p++)&1;if(j<cut)a+=t;else b+=t;}
         r=t?r+1:0;m=Math.max(m,r);
       }
       records.push({a,b,r,m});completions++;
     }
     for(let k=1;k<=n+1;k++){
       const grouped=new Map(),global=new Map();
       for(const {a,b,r,m} of records){
         const q=m>=k?k:r, key=a*(V+1)+b;
         for(const [bucket,index] of [[grouped,key],[global,a+b]]){
           const [lo,hi]=bucket.get(index)??[Infinity,-Infinity];
           bucket.set(index,[Math.min(lo,q),Math.max(hi,q)]);
         }
       }
       for(let a=0;a<=U;a++)for(let b=0;b<=V;b++){
         const [l,h]=transfer(w,[cut,n],[a,b],k),[L,H]=grouped.get(a*(V+1)+b);
         if(l!==L||h!==H)throw Error("state mismatch");
         const [g,G]=global.get(a+b), no=l<k, yes=h===k;
         if(no!==(g<k)||yes!==(G===k)){
           globalDiff++;exGlobal??={w,cut,quota:[a,b],k,local:[no,yes],global:[g<k,G===k]};
         }
         const rightmost=greedy(w,cut,[U-a,V-b],k);
         if(rightmost&&!no)throw Error("greedy false acceptance");
         if(!rightmost&&no){greedyFails++;exGreedy??={w,cut,quota:[a,b],k,highCapacity:[U-a,V-b]};}
         budgets++;
       }
     }
   }
 }
}
console.log(JSON.stringify({budgetAndTargetChecks:budgets,completedBuffers:completions,globalDisagreements:globalDiff,rightmostFalseRejections:greedyFails,exGlobal,exGreedy},null,2));
