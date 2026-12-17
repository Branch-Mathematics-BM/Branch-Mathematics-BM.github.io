'use strict';
const boxes=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
const grid=(n,alphabet)=>{let a=[[]];for(let i=0;i<n;i++)a=a.flatMap(x=>alphabet.map(y=>x.concat([y])));return a;};
function envelopes(I,up,down){
 const lo=I.map(x=>x[0]),hi=I.map(x=>x[1]),n=I.length;
 for(let i=0;i<n-1;i++){hi[i+1]=Math.min(hi[i+1],hi[i]+up[i]);lo[i+1]=Math.max(lo[i+1],lo[i]-down[i]);}
 for(let i=n-2;i>=0;i--){hi[i]=Math.min(hi[i],hi[i+1]+down[i]);lo[i]=Math.max(lo[i],lo[i+1]-up[i]);}
 return {lo,hi};
}
function run(v,t){let s=0,b=0;for(const z of v){s=z<t?s+1:0;b=Math.max(b,s);}return b;}
const O={families:0,feasible:0,infeasible:0,objectiveChecks:0,independentBoxFalseUnresolved:0,witness:null,totalCoupling:null};
const candidates=grid(4,[0,1,2]);
for(const rates of grid(6,[0,1])){
 const up=rates.slice(0,3),down=rates.slice(3), good=candidates.filter(x=>up.every((u,i)=>x[i+1]-x[i]<=u&&x[i]-x[i+1]<=down[i]));
 for(const I of grid(4,boxes)){
  const {lo,hi}=envelopes(I,up,down);
  const F=good.filter(x=>x.every((v,i)=>I[i][0]<=v&&v<=I[i][1]));
  O.families++;
  const feasible=lo.every((v,i)=>v<=hi[i]);
  if(feasible!==!!F.length)throw Error('feasible');
  if(!feasible){O.infeasible++;continue;}O.feasible++;
  if(lo.some((v,i)=>v!==Math.min(...F.map(x=>x[i])))||hi.some((v,i)=>v!==Math.max(...F.map(x=>x[i]))))throw Error('envelope');
  const cases=[x=>x.reduce((a,b,i)=>a+b*(i+1),0)];
  for(let t=1;t<=2;t++)for(let l=0;l<4;l++)for(let r=l+1;r<=4;r++)
   cases.push(x=>-run(x.slice(l,r),t));
  for(const f of cases){
   const T=F.map(f), a=f(lo),b=f(hi);
   if(a!==Math.min(...T)||b!==Math.max(...T))throw Error('monotone');
   O.objectiveChecks++;
   if(a===b&&f(I.map(x=>x[0]))!==f(I.map(x=>x[1]))){
    O.independentBoxFalseUnresolved++;
    if(!O.witness)O.witness={I,up,down,lo,hi,answer:a};
   }
  }
 }
}
const X=[[0,1],[1,0]];
O.totalCoupling={profiles:X,trueLongestLow:1,boxMinRun:run([1,1],1),boxMaxRun:run([0,0],1)};
console.log(JSON.stringify(O,null,2));
