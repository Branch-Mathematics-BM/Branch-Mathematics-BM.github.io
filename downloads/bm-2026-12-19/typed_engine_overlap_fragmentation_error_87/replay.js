"use strict";
function bounds(ds,t){
 const q=ds.filter(x=>x===0).length, d=ds.filter(x=>x>0).sort((a,b)=>a-b);
 let hi=q,s=0;
 for(const x of d){s+=x;if(s>t)break;hi++;}
 return [q+Number(q===0&&t>d.reduce((z,x)=>z+x-1,0)),hi];
}
function direct(ds,t){
 let lo=Infinity,hi=-Infinity;const c=ds.map(()=>0);
 function f(i){if(i===t){const v=ds.filter((d,j)=>c[j]>=d).length;lo=Math.min(lo,v);hi=Math.max(hi,v);return;}
  for(let j=0;j<ds.length;j++){c[j]++;f(i+1);c[j]--;}}
 f(0);return [lo,hi];
}
let states=0,queries=0,attainableHiGap=0,lowerMovesBothWays=[false,false];
const path=[[0,1],[1,2],[2,3]];
for(let n=1;n<=3;n++){
 for(let v=0;v<60**n;v++){
  let z=v;const real=[],pseudo=[];let M=0,E=0;
  for(let i=0;i<n;i++){
   const x=z%60,b=(x%15)+1,d=Math.floor(x/15);z=Math.floor(z/60);
   const members=[0,1,2,3].filter(j=>(b>>j)&1).length;
   const edges=path.filter(([u,w])=>((b>>u)&1)&&((b>>w)&1)).length;
   M+=members;E+=edges;real.push(d);
   for(let h=edges;h<members;h++)pseudo.push(d);
  }
  const g=M-E-n;if(g!==pseudo.length-real.length)throw Error("count");
  for(let t=0;t<=4;t++){
   const [l,h]=bounds(real,t),[L,H]=bounds(pseudo,t),live=real.includes(0);
   if(h>H||h<H-g||live&&(l>L||l<L-g)||!live&&(l<L||l>L+Math.min(1,g)))throw Error("interval bound");
   if(g&&H-h===g)attainableHiGap++;
   if(L>l)lowerMovesBothWays[0]=true;if(L<l)lowerMovesBothWays[1]=true;
   if(v%521===0&&JSON.stringify(direct(real,t))!==JSON.stringify([l,h]))throw Error("direct");
   queries++;
  }
  states++;
 }
}
const examples=[{real:[1],pseudo:[1,1,1],t:3},{real:[2],pseudo:[2,2],t:2},{real:[0],pseudo:[0,0],t:0}].map(x=>({...x,trueRange:bounds(x.real,x.t),treeRange:bounds(x.pseudo,x.t)}));
console.log(JSON.stringify({states,queries,attainableHiGap,lowerMovesBothWays,examples},null,2));
