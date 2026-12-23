// Run 276: realizing arbitrary finite allowed slope sets by exact segmentation.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function make(mask,m){
 let slopes=[];for(let i=0;i<m;i++)if(mask&(1<<i))slopes.push(i);
 if(!slopes.length)slopes.push(m); // no candidate slope is inside domain
 while(slopes.length<m)slopes.push(slopes[0]);
 let y=[0];for(let s of slopes)y.push(y[y.length-1]+s);return y
}
function minSegments(y,b2){
 // Independent DP at beta=b2/2, epsilon=0, any nonempty segment.
 let z=y.map((v,i)=>2*v-b2*i),dp=Array(y.length+1).fill(Infinity);dp[0]=0;
 for(let j=1;j<=y.length;j++)for(let i=0;i<j;i++)if(z.slice(i,j).every(v=>v===z[i]))dp[j]=Math.min(dp[j],dp[i]+1);
 return dp[y.length]
}
function allowable(mask,m){
 let y=make(mask,m);return Array.from({length:2*m-1},(_,b2)=>minSegments(y,b2)<=m)
}
const m=4,p=4,full=(1<<m)-1;
let rows=Array.from({length:1<<m},(_,s)=>allowable(s,m));
let singleChecks=0,families=0,allInfeasible=0,subsets=0,parameterChecks=0,hist=Array(p+1).fill(0),allIndividualButJointInfeasible=0,pairwiseYetJointInfeasible=0;
for(let s=0;s<=full;s++)for(let b2=0;b2<2*m-1;b2++){assert(rows[s][b2]===(!(b2%2)&&!!(s&(1<<(b2/2)))),"allowed set");singleChecks++}
for(let code=0;code<(1<<(m*p));code++){
 let day=Array.from({length:p},(_,i)=>(code>>(m*i))&full);families++;
 let global=day.reduce((a,b)=>a&b,full),opt=Infinity,coverOpt=Infinity;
 if(!global){
  allInfeasible++;
  if(day.every(Boolean))allIndividualButJointInfeasible++;
  if(day.every((x,i)=>day.slice(i+1).every(y=>(x&y)!==0)))pairwiseYetJointInfeasible++;
 }
 for(let select=1;select<(1<<p);select++){
  subsets++;let chosen=day.filter((_,i)=>select&(1<<i));let feasible=false;
  for(let b2=0;b2<2*m-1;b2++){
   parameterChecks++;if(chosen.every(s=>rows[s][b2]))feasible=true;
  }
  let inter=chosen.reduce((a,b)=>a&b,full),covered=chosen.reduce((a,b)=>a|(full^b),0);
  assert(feasible===(inter!==0)&&(!feasible)===(covered===full),"subfamily mismatch");
  if(!feasible)opt=Math.min(opt,pop(select));if(covered===full)coverOpt=Math.min(coverOpt,pop(select));
 }
 assert(opt===coverOpt,"optimum mismatch");if(!global){assert(Number.isFinite(opt),"missing certificate");hist[opt]++}
}
let unbounded=[];
for(let k=2;k<=16;k++){
 let all=(1<<k)-1,day=Array.from({length:k},(_,i)=>all^(1<<i));
 let vals=day.map(s=>allowable(s,k));
 assert(Array.from({length:2*k-1},(_,j)=>vals.every(v=>v[j])).every(x=>!x),"joint must fail");
 for(let i=0;i<k;i++)assert(vals.every((v,j)=>j===i||v[2*i]),"proper-subfamily witness");
 unbounded.push({days:k,readingsPerDay:k+1,segmentBudget:k,minimumConflict:k})
}
let example=[6,5,3].map(s=>({readings:make(s,3),allowedSlopes:Array.from({length:3},(_,i)=>i).filter(i=>s&(1<<i))}));
console.log(JSON.stringify({m,p,singleChecks,families,allInfeasible,allIndividualButJointInfeasible,pairwiseYetJointInfeasible,subsets,parameterChecks,minimumConflictHistogram:hist,example,unbounded},null,2));
