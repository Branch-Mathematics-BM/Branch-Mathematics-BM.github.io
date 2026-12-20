"use strict";
const H=[1,2,3,7,8,9], hm=H.reduce((a,i)=>a|(1<<i),0);
const sum=(w,i,j)=>{let s=0;for(let p=i;p<j;p++)s+=(w>>>H[p])&1;return s;};
const vertices=[0,1,2,4,5];
const cycle=[[0,1],[1,2],[2,4],[4,5],[0,5]], D=[cycle.slice(0,4),cycle,cycle.concat([[0,2],[1,4],[2,5]])];
function cut(edges){
 let min=Infinity;
 for(let mask=1;mask<31;mask++){
   const sides=v=>(mask>>>vertices.indexOf(v))&1;
   min=Math.min(min,edges.filter(([i,j])=>sides(i)!==sides(j)).length);
 }
 return min;
}
const fibers=new Map();
for(let w=0;w<4096;w++){
 const key=[w&~hm,sum(w,0,3),sum(w,3,6)].join(",");
 if(!fibers.has(key))fibers.set(key,[]);
 fibers.get(key).push(w);
}
let erased=0,flipped=0,pairChecks=0;
const minima=[Infinity,Infinity,Infinity];
for(const W of fibers.values()){
 const sig=D.map(E=>W.map(w=>E.map(([i,j])=>sum(w,i,j))));
 for(let a=0;a<W.length;a++)for(let b=a+1;b<W.length;b++){
   sig.forEach((S,t)=>{minima[t]=Math.min(minima[t],S[a].filter((v,j)=>v!==S[b][j]).length);pairChecks++;});
 }
 for(let a=0;a<W.length;a++){
   const A=sig[1][a],B=sig[2][a];
   for(let j=0;j<A.length;j++){
     const c=sig[1].filter(x=>x.every((v,l)=>l===j||v===A[l]));
     if(c.length!==1||c[0]!==A)throw Error("erasure");erased++;
   }
   for(let j=0;j<B.length;j++){
     const [i,l]=D[2][j];
     for(let x=0;x<=l-i;x++)if(x!==B[j]){
       const Y=B.slice();Y[j]=x;
       const c=sig[2].filter(s=>s.filter((v,l)=>v!==Y[l]).length<=1);
       if(c.length!==1||c[0]!==B)throw Error("one wrong reply");flipped++;
     }
   }
 }
}
const cuts=D.map(cut);
if(String(cuts)!=="1,2,3"||String(minima)!==String(cuts))throw Error("cut characterization");
console.log(JSON.stringify({checkedPairs:pairChecks,erased,flipped,designs:D.map((E,i)=>({reports:E.length,minCut:cuts[i],minPairDistance:minima[i],intervals:E.map(([a,b])=>[H[a],H[b-1]+1])}))},null,2));
