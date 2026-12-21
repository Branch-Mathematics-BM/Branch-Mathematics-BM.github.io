"use strict";
const bit=(w,i)=>(w>>>i)&1, P=[[0,1],[1,2],[2,3],[0,2],[0,3],[1,3]];
function bounds(p,q){
 const [a,b,c]=q;
 return [b+Math.max(0,a-b)+Math.max(0,c-b),b+Math.min(a,p[1]-b)+Math.min(c,p[2]-b)];
}
let couplings=0,adjacentContracts=0,inconsistent=0,improvedLow=0,improvedHigh=0,allPairUnidentified=0,witness;
for(let d=1;d<=6;d++){
 const adjacent=new Map(),all=new Map();
 function rec(start,left,p,q,s,L){
   if(!left){
     const a=[...p,...q.slice(0,3)].join(","),b=[...p,...q].join(",");
     let u=adjacent.get(a)??[Infinity,-Infinity];u=[Math.min(u[0],s),Math.max(u[1],s)];adjacent.set(a,u);
     const v=all.get(b)??[Infinity,-Infinity,null,null];
     if(s<v[0]){v[0]=s;v[2]=L;}if(s>v[1]){v[1]=s;v[3]=L;}all.set(b,v);
     couplings++;return;
   }
   for(let w=start;w<16;w++)rec(w,left-1,p.map((v,j)=>v+bit(w,j)),q.map((v,j)=>v+bit(w,P[j][0])*bit(w,P[j][1])),s+ +P.slice(0,3).some(([a,b])=>bit(w,a)&&bit(w,b)),L.concat(w));
 }
 rec(0,d,[0,0,0,0],[0,0,0,0,0,0],0,[]);
 for(let p0=0;p0<=d;p0++)for(let p1=0;p1<=d;p1++)for(let p2=0;p2<=d;p2++)for(let p3=0;p3<=d;p3++){
   const p=[p0,p1,p2,p3];
   for(let a=0;a<=Math.min(p0,p1);a++)for(let b=0;b<=Math.min(p1,p2);b++)for(let c=0;c<=Math.min(p2,p3);c++){
     const q=[a,b,c],o=adjacent.get(p.concat(q).join(","));
     const local=q.every((x,j)=>x>=p[j]+p[j+1]-d);
     if(!!o!==local)throw Error("consistency");
     if(!local){inconsistent++;continue;}
     const [l,h]=bounds(p,q);
     if(l!==o[0]||h!==o[1])throw Error("bound");
     if(l>Math.max(a,b,c))improvedLow++;
     if(h<Math.min(d,a+b+c))improvedHigh++;
     adjacentContracts++;
   }
 }
 for(const [key,v] of all){
   if(v[0]===v[1])continue;
   allPairUnidentified++;
   witness??={denominator:d,key,low:v[0],high:v[1],lowerWords:v[2],upperWords:v[3]};
 }
}
console.log(JSON.stringify({couplings,adjacentContracts,inconsistent,improvedLow,improvedHigh,allPairUnidentified,firstAllPairWitness:witness},null,2));
