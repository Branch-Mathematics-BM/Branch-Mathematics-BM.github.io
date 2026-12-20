"use strict";
// 0 high, 1 low, g+2 means missing in class g.
function frontier(w,b,k){
 const U=b.map(()=>0), t=b.map(()=>0),p=b.map(()=>1);
 for(const v of w)if(v>=2)U[v-2]++;
 for(let g=1;g<b.length;g++)p[g]=p[g-1]*(b[g-1]+1);
 if(!Number.isSafeInteger(p.at(-1)*(b.at(-1)+1)))throw Error("key range");
 let M=new Map([[0,[0,0]]]), peak=1,cuts=0;
 const step=(r,v)=>r===k?k:v?r+1:0;
 for(const v of w){
   const next=new Map();
   function push(i,l,h){
     const old=next.get(i);
     if(!old)next.set(i,[l,h]);else{old[0]=Math.min(old[0],l);old[1]=Math.max(old[1],h);}
   }
   if(v<2){
     for(const [i,[l,h]] of M)push(i,step(l,v),step(h,v));
   }else{
     const g=v-2,base=b[g]+1,after=++t[g],remaining=U[g]-after;
     for(const [i,[l,h]] of M){
       const old=Math.floor(i/p[g])%base;
       for(let bit=0;bit<=1;bit++){
         const now=old+bit;
         if(now>b[g]||now+remaining<b[g])continue;
         const key=remaining===0?i-old*p[g]:i+bit*p[g];
         push(key,step(l,bit),step(h,bit));
       }
     }
   }
   let prediction=1;
   for(let g=0;g<b.length;g++)prediction*=Math.min(t[g],U[g]-t[g],b[g],U[g]-b[g])+1;
   if(next.size!==prediction)throw Error("frontier size");
   M=next;peak=Math.max(peak,M.size);cuts++;
 }
 return {bounds:M.get(0),peak,cuts};
}
let samples=0,completions=0,cuts=0,interleaved=0;
for(let n=1;n<=6;n++)for(let c=0;c<4**n;c++){
 const w=Array.from({length:n},(_,j)=>(c>>>(2*j))&3);
 const U=[w.filter(x=>x===2).length,w.filter(x=>x===3).length];
 const m=U[0]+U[1],data=[];
 for(let i=0;i<(1<<m);i++){
   let j=0,r=0,max=0;const b=[0,0];
   for(const v of w){
     let t=v;
     if(v>=2){t=(i>>>j++)&1;b[v-2]+=t;}
     r=t?r+1:0;max=Math.max(max,r);
   }
   data.push([b,r,max]);completions++;
 }
 const missing=w.filter(v=>v>=2);
 let changes=0;for(let j=1;j<missing.length;j++)if(missing[j]!==missing[j-1])changes++;
 for(let k=1;k<=n+1;k++){
   const direct=new Map();
   for(const [b,r,max] of data){
     const i=b.join(","),v=max>=k?k:r,old=direct.get(i);
     if(!old)direct.set(i,[v,v]);else{old[0]=Math.min(old[0],v);old[1]=Math.max(old[1],v);}
   }
   for(let a=0;a<=U[0];a++)for(let b=0;b<=U[1];b++){
     const result=frontier(w,[a,b],k), q=direct.get([a,b].join(","));
     if(result.bounds[0]!==q[0]||result.bounds[1]!==q[1])throw Error("direct mismatch");
     samples++;cuts+=result.cuts;if(changes>=2)interleaved++;
   }
 }
}
const ids=Array.from({length:12},(_,j)=>2+j), quotas=ids.map(()=>1);
const spread=frontier(ids.concat(ids),quotas,3), adjacent=frontier(ids.flatMap(x=>[x,x]),quotas,3);
if(spread.peak!==4096||adjacent.peak!==2)throw Error("stress comparison");
console.log(JSON.stringify({stateEndpointQueries:samples,completions,frontierSizeChecks:cuts,interleavedQueries:interleaved,stress:{groups:12,spreadPeak:spread.peak,adjacentPeak:adjacent.peak,spreadBounds:spread.bounds,adjacentBounds:adjacent.bounds}},null,2));
