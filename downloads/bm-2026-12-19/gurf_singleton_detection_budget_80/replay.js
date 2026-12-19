"use strict";
function bounds(def,t){
  const q=def.filter(x=>x===0).length,d=def.filter(x=>x>0).sort((a,b)=>a-b);
  let high=q,used=0;
  for(const x of d){if(used+x>t)break;used+=x;high++;}
  let low=q,safe=q*t+d.reduce((a,x)=>a+Math.min(t,x-1),0);
  for(const x of d){
    if(safe>=t)break;
    safe+=Math.max(0,t-x+1);low++;
  }
  return [low,high];
}
let states=0,answers=0,allocations=0;
for(let n=1;n<=5;n++)for(let k=1;k<=5;k++){
  function gen(d,min){
    if(d.length<n){for(let j=min;j<=k;j++)gen([...d,j],j);return;}
    states++;
    for(let t=0;t<=6;t++){
      let cells=Array(n).fill(0), vals=new Set();
      function enumerate(j){
        if(j===t){vals.add(d.filter((z,i)=>cells[i]>=z).length);allocations++;return;}
        for(let i=0;i<n;i++){cells[i]++;enumerate(j+1);cells[i]--;}
      }
      enumerate(0);
      const [lo,hi]=bounds(d,t);
      if(vals.size!==hi-lo+1)throw Error("length");
      for(let z=lo;z<=hi;z++)if(!vals.has(z))throw Error("gap");
      answers++;
    }
  }
  gen([],0);
}
const examples=[[2,2,2],[3,3,3],[1,1,2],[0,1,1]].map(def=>({def,t:2,range:bounds(def,2)}));
console.log(JSON.stringify({states,answers,allocations,examples},null,2));
