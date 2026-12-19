"use strict";
function answer(n,q,h,c){return [q+Math.max(0,c-(n-h)),q+Math.min(c,h)];}
function tag(n,q,h,b){return [q,Math.min(h,b),Math.min(n-h,b)].join(",");}
function classes(n,b){
  const d=Math.max(0,n-2*b);
  return (n+1)*(n+2)/2-(b+1)*d-d*(d-1)/2;
}
let matrices=0, queries=0, contracts=0, states=0;
for(let n=1;n<=10;n++){
  const records=[];
  for(let q=0;q<=n;q++)for(let h=0;h<=n-q;h++){
    const sets=Array.from({length:n+1},()=>new Set());
    for(let mask=0;mask<2**n;mask++){
      let c=0,reached=q;
      for(let i=0;i<n;i++)if((mask>>>i)&1){c++;if(i>=q&&i<q+h)reached++;}
      sets[c].add(reached);matrices++;
    }
    records.push({q,h,sets});states++;
  }
  for(let b=0;b<=n;b++){
    const f=new Map(),r=new Map();
    for(const {q,h,sets} of records){
      const full=[];
      for(let c=0;c<=b;c++){
        const [lo,hi]=answer(n,q,h,c);
        if(sets[c].size!==hi-lo+1)throw Error("length");
        for(let y=lo;y<=hi;y++)if(!sets[c].has(y))throw Error("unattainable");
        full.push([...sets[c]].sort((x,y)=>x-y));queries++;
      }
      const key=tag(n,q,h,b), v=JSON.stringify(full);
      if((f.has(key)&&f.get(key)!==v)||(r.has(v)&&r.get(v)!==key))throw Error("partition");
      f.set(key,v);r.set(v,key);
    }
    if(f.size!==classes(n,b))throw Error("alphabet");
    contracts++;
  }
}
const n=20,b=2;
console.log(JSON.stringify({matrices,queries,contracts,states,example:{
 n,b,fullClasses:classes(n,n),boundedClasses:classes(n,b),boundedBits:Math.ceil(Math.log2(classes(n,b))),
 examples:[{q:0,h:2,answers:[0,1,2].map(c=>answer(n,0,2,c))},{q:0,h:18,answers:[0,1,2].map(c=>answer(n,0,18,c))}]
}},null,2));
