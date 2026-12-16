"use strict";
function law(n){const p=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)p.push([a,b,n-a-b]);return p;}
const n=4,D=24,L=law(n),C=law(D);
const tv=(p,q)=>p.reduce((s,x,i)=>s+Math.abs(x-q[i]),0)/2;
function radius(A){
 const m=[0,1,2].map(i=>Math.min(...A.map(p=>p[i]))),M=[0,1,2].map(i=>Math.max(...A.map(p=>p[i])));
 let u=Math.max(0,...M.map((x,i)=>3*(x-m[i])),2*(n-m.reduce((s,x)=>s+x,0)));
 for(let m=1;m<8;m++){
  const s=M.filter((_,i)=>m>>i&1);
  u=Math.max(u,(6/s.length)*(s.reduce((a,b)=>a+b,0)-n));
 }
 return u;
}
const out={inputDenominator:n,centerDenominator:D,triples:0,checks:0,pairwiseInsufficient:0,witnessPure:null};
for(let a=0;a<L.length;a++)for(let b=a;b<L.length;b++)for(let c=b;c<L.length;c++){
 const A=[L[a],L[b],L[c]],p=A.map(v=>v.map(x=>6*x)),x=radius(A);
 let best=D,center=null;
 for(const q of C){const v=Math.max(...p.map(z=>tv(z,q)));if(center===null||v<best){best=v;center=q;}}
 if(x!==best)throw Error("exact radius");
 const pair=Math.max(tv(p[0],p[1]),tv(p[1],p[2]),tv(p[0],p[2]))/2;
 if(pair>x)throw Error("pair lower");
 out.triples++;out.checks++;
 out.pairwiseInsufficient+=+(pair<x);
 if(a===0&&A.every(z=>z.includes(n))&&new Set(A.map(v=>v.join(","))).size===3)
  out.witnessPure={A,pair,radius:x,center};
}
console.log(JSON.stringify(out,null,2));
