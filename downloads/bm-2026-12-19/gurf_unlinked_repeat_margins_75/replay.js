"use strict";
// Node.js: node replay.js
function bounds(n, counts) {
  const c = [...counts].sort((a,b) => b-a);
  let lo=0, total=0;
  for (let j=0;j<c.length;j++) {
    total+=c[j];
    if(j>0) lo=Math.max(lo,Math.ceil((total-n)/j));
  }
  return [lo,Math.min(n,Math.floor(total/2),total-(c[0]??0))];
}
let matrices=0, marginVectors=0, feasibleCounts=0, ambiguousVectors=0;
for(let n=1;n<=6;n++) for(let m=1;m<=6;m++) if(n*m<=18) {
  const oracle=new Map();
  for(let bits=0;bits<2**(n*m);bits++) {
    const col=Array(m).fill(0);
    let twice=0;
    for(let i=0;i<n;i++) {
      let d=0;
      for(let j=0;j<m;j++) {
        const x=(bits>>>(i*m+j))&1;
        col[j]+=x; d+=x;
      }
      twice+=Number(d>=2);
    }
    const key=col.join(",");
    let set=oracle.get(key);
    if(!set) oracle.set(key,set=new Set());
    set.add(twice); matrices++;
  }
  if(oracle.size!==(n+1)**m) throw Error("Missing margin vectors");
  for(const [key, set] of oracle) {
    const c=key.split(",").map(Number), [lo,hi]=bounds(n,c);
    if(set.size!==hi-lo+1) throw Error("Range length mismatch");
    for(let t=lo;t<=hi;t++) if(!set.has(t)) throw Error("Unattainable count");
    marginVectors++; feasibleCounts+=set.size; ambiguousVectors+=Number(lo!==hi);
  }
}
const examples=[
 {n:4, counts:[2,2,2], witnesses:[
  [[1,1,1],[1,0,0],[0,1,0],[0,0,1]],
  [[1,1,0],[1,0,1],[0,1,1],[0,0,0]]
 ]},
 {n:6, counts:[5,1,1,1], witnesses:[
  [[1,1,1,1],[1,0,0,0],[1,0,0,0],[1,0,0,0],[1,0,0,0],[0,0,0,0]],
  [[1,1,0,0],[1,0,1,0],[1,0,0,1],[1,0,0,0],[1,0,0,0],[0,0,0,0]]
 ]}
];
for(const e of examples) {
  e.range=bounds(e.n,e.counts);
  e.witnesses.forEach((rows,k)=>{
    if(e.counts.some((v,j)=>rows.reduce((z,r)=>z+r[j],0)!==v)) throw Error("Witness margins");
    if(rows.filter(r=>r.reduce((a,b)=>a+b,0)>=2).length!==e.range[k]) throw Error("Witness count");
  });
}
console.log(JSON.stringify({matrices,marginVectors,feasibleCounts,ambiguousVectors,examples},null,2));
