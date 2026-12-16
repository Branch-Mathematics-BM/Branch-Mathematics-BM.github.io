"use strict";
function offsets(r,e){
 const O=new Set();
 for(let t=-r;t<=r;t++)for(let x=-e;x<=e;x++)for(let y=-e;y<=e;y++)for(let z=-e;z<=e;z++)
  O.add([t+x,t+y,t+z].join(","));
 return O;
}
const o={fixtures:0,oracleChecks:0,overlap:0,independentFalseAmbiguity:0,
 touchedClosedBalls:0,oneProbeSuffices:0,twoProbesNecessary:0,example:null};
for(let r=0;r<=3;r++)for(let e=0;e<=3;e++){
 const O=offsets(r,e),points=[...O].map(s=>s.split(",").map(Number));
 for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
  const d=[a,b,c],mn=Math.min(...d),mx=Math.max(...d);
  const lo=Math.max(-2*r,mx-2*e),hi=Math.min(2*r,mn+2*e);
  const shared=lo<=hi;
  const direct=points.some(([x,y,z])=>O.has([x-a,y-b,z-c].join(",")));
  if(shared!==direct)throw Error("sets");
  const fourEmin=Math.max(mx-mn,2*(Math.max(mx,-mn)-2*r),0);
  if(shared!==(4*e>=fourEmin))throw Error("threshold");
  o.fixtures++;o.oracleChecks++;
  o.overlap+=+shared;o.touchedClosedBalls+=+(shared&&lo===hi);
  if(!shared){
   const independent=Math.max(mx,-mn)<=2*(r+e);
   if(independent){o.independentFalseAmbiguity++;o.twoProbesNecessary++;
    if(e&&r&&!o.example)o.example={r,e,d,lo,hi};
   }else o.oneProbeSuffices++;
  }
 }
}
console.log(JSON.stringify(o,null,2));
