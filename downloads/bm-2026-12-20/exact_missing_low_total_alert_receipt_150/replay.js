"use strict";
// 0=known high, 1=known low, 2=missing.
function receipt(w,k){
 const n=w.length,H=[0],U=[0],right=[-1];
 for(let j=0;j<n;j++){
   H.push(H[j]+(w[j]===0));U.push(U[j]+(w[j]===2));
   right.push(w[j]===2?j:right[j]);
 }
 let make=Infinity,breakCost=0,last=-1;
 for(let l=0;l+k<=n;l++){
   const r=l+k;
   if(H[r]>H[l])continue;
   const count=U[r]-U[l];
   make=Math.min(make,count);
   if(count===0){breakCost=Infinity;continue;}
   if(last<l){last=right[r];breakCost++;}
 }
 return [U[n],make,breakCost];
}
let contracts=0, completions=0,budgetChecks=0,ambiguous=0,aggregateResolved=0;
for(let n=1;n<=9;n++){
 const w=new Array(n);
 for(let code=0;code<3**n;code++){
   let c=code,u=0;
   for(let j=0;j<n;j++){w[j]=c%3;c=Math.floor(c/3);if(w[j]===2)u++;}
   // longest run for each completion, bucketed only by count of filled lows
   const low=new Array(u+1).fill(Infinity),high=new Array(u+1).fill(-Infinity);
   for(let bits=0;bits<(1<<u);bits++){
     let j=0,b=0,r=0,m=0;
     for(const v of w){
       let t=v;if(t===2){t=(bits>>>j++)&1;b+=t;}
       r=t?r+1:0;m=Math.max(m,r);
     }
     low[b]=Math.min(low[b],m);high[b]=Math.max(high[b],m);completions++;
   }
   for(let k=1;k<=n+1;k++){
     const [U,A,B]=receipt(w,k);
     if(U!==u)throw Error("missing count");
     const aggregatedUncertain=A<Infinity&&B<Infinity;
     for(let b=0;b<=u;b++){
       const yes=b>=A,no=(u-b)>=B;
       if(yes!==(high[b]>=k)||no!==(low[b]<k)||(!yes&&!no))throw Error("comparison");
       if(yes&&no)ambiguous++;
       if(aggregatedUncertain&&yes!==no)aggregateResolved++;
       budgetChecks++;
     }
     contracts++;
   }
 }
}
const [U,A,B]=receipt(new Array(8).fill(2),2);
console.log(JSON.stringify({contracts,completions,budgetChecks,ambiguous,aggregateResolved,example:{missing:U,targetRun:2,firstPossibleBudget:A,lastNoAlertBudget:U-B}},null,2));
