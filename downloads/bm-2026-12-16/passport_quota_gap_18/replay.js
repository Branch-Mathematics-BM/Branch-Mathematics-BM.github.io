"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a;
function exact(w){
 const s=new Set();
 for(let m=0;m<2**w.length;m++)s.add(w.reduce((t,x,i)=>t+(m>>i&1?x:0),0));
 return [...s].sort((a,b)=>a-b);
}
function bitDP(w){
 let a=1n;for(const d of w)a|=a<<BigInt(d);
 return a;
}
const r={fixtures:0,comparisons:0,gcdNotEnough:0,fullOrdinary:0,fullLattice:0,
 maxObservedGap:0,nearestChecks:0,witness:null};
function check(w){
 const q=exact(w),top=q.at(-1),g=w.reduce(gcd);
 let prefix=0,G=0;
 for(const d of w){G=Math.max(G,d-prefix);prefix+=d;}
 const direct=Math.max(...q.slice(1).map((x,i)=>x-q[i]));
 if(G!==direct)throw Error("gap");
 if((q.length===top/g+1)!==(G===g))throw Error("lattice");
 const dp=bitDP(w);let nearest=0;
 for(let i=0;i<=top;i++){
  if(Boolean(dp>>BigInt(i)&1n)!==q.includes(i))throw Error("bitset");
  nearest=Math.max(nearest,Math.min(...q.map(x=>Math.abs(i-x))));
  r.nearestChecks++;
 }
 if(nearest!==Math.floor(G/2))throw Error("nearest");
 r.fixtures++;r.comparisons+=3;
 r.fullOrdinary+=+(G===1);r.fullLattice+=+(G===g);
 r.gcdNotEnough+=+(G>g);
 r.maxObservedGap=Math.max(r.maxObservedGap,G);
 if(g===1&&G>1)r.witness??={w,q,G,g};
}
function visit(w,last){if(w.length)check(w);if(w.length===6)return;
 for(let x=last;x<=8;x++)visit([...w,x],x);
}
visit([],1);
console.log(JSON.stringify(r,null,2));
