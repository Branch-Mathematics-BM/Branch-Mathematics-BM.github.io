"use strict";
function summarize(ds,r){
 const q=ds.filter(x=>x===0).length,p=[];
 let x=0;
 for(const d of ds.filter(x=>x>0).sort((a,b)=>a-b)){x+=d;if(x>r)break;p.push(d);}
 return {live:ds.length>0,q,p,c:q?null:Math.min(r,ds.reduce((z,d)=>z+d-1,0))};
}
function merge(a,b,r){
 const q=a.q+b.q,p=[];let i=0,j=0,z=0;
 while(i<a.p.length||j<b.p.length){
  const d=(a.p[i]??Infinity)<=(b.p[j]??Infinity)?a.p[i++]:b.p[j++];
  z+=d;if(z>r)break;p.push(d);
 }
 return {live:a.live||b.live,q,p,c:q?null:Math.min(r,a.c+b.c)};
}
function answer(a,t){
 if(!a.live&&t>0)return [];
 let h=a.q,x=0;
 for(const d of a.p){x+=d;if(x>t)break;h++;}
 const l=a.q+Number(a.c!==null&&t>a.c);
 return Array.from({length:h-l+1},(_,i)=>l+i);
}
function agree(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error("mismatch");}
let triples=0,endpointQueries=0,assignmentWords=0,onePassComparisons=0;
const blocks=[[]];
for(let x=0;x<=5;x++){blocks.push([x]);for(let y=x;y<=5;y++)blocks.push([x,y]);}
for(let r=0;r<=8;r++)for(const a of blocks)for(const b of blocks)for(const c of blocks){
 const [x,y,z]=[a,b,c].map(d=>summarize(d,r));
 const left=merge(merge(x,y,r),z,r),right=merge(x,merge(y,z,r),r);
 agree(left,right);agree(left,summarize([...a,...b,...c],r));triples++;onePassComparisons++;
}
for(let r=0;r<=4;r++)for(const a of blocks)for(const b of blocks){
 const d=[...a,...b], merged=merge(summarize(a,r),summarize(b,r),r);
 for(let t=0;t<=r;t++){
  const counts=Array(d.length).fill(0),out=new Set();
  function visit(j){
   if(j===t){out.add(d.filter((x,i)=>counts[i]>=x).length);assignmentWords++;return;}
   for(let k=0;k<d.length;k++){counts[k]++;visit(j+1);counts[k]--;}
  }
  visit(0);agree([...out].sort((x,y)=>x-y),answer(merged,t));endpointQueries++;
 }
}
const r=2,examples={capacityAddition:{
 blocks:[[1,2],[2]], mergedRange:answer(merge(summarize([1,2],r),summarize([2],r),r),2)},
 sharedBudget:{blocks:[[1],[1]],mergedRange:answer(merge(summarize([1],1),summarize([1],1),1),1),
 naiveIndependentReuse:"[2,2] is wrong"}
};
console.log(JSON.stringify({triples,endpointQueries,assignmentWords,onePassComparisons,examples},null,2));
