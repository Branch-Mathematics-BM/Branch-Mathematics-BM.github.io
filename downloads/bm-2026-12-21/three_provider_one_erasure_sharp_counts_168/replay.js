"use strict";
function design(n){
 const E=[];
 for(let a=1;a+1<n;a+=2)E.push([0,a,0],[a,a+1,1],[a+1,0,2]);
 if(n%2===0){const v=n-1;E.push([0,v,0],[n===2?0:1,v,1]);}
 return E;
}
function kept(n,E,drop){
 let A=1,again=true;
 while(again){
   again=false;
   for(const [a,b,g] of E)if(g!==drop&&(((A>>>a)^(A>>>b))&1)){A|=(1<<a)|(1<<b);again=true;}
 }
 return A===(1<<n)-1;
}
let graphCases=0,failuresChecked=0,cuts=0;
for(let n=2;n<=19;n++){
 const E=design(n),q=[0,0,0];E.forEach(e=>q[e[2]]++);
 if(E.length!==Math.ceil(3*(n-1)/2)||Math.max(...q)-Math.min(...q)>1)throw Error("count");
 for(let g=0;g<3;g++){if(!kept(n,E,g))throw Error("disconnected");failuresChecked++;}
 for(let m=1;m<1<<(n-1);m++){
   const k=new Set(E.filter(([a,b])=>((m>>>a)^(m>>>b))&1).map(e=>e[2])).size;
   if(k<2)throw Error("provider cut");cuts++;
 }
 const distinct=new Set(E.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join(",")));
 if(distinct.size!==E.length-(n===2?1:0))throw Error("effective repeats");
 graphCases++;
}
let decoded=0;
for(let n=2;n<=9;n++){
 const E=design(n);
 for(let lost=0;lost<3;lost++){
   const base=new Map();
   for(let w=0;w<1<<n;w++){
     const P=[0];for(let j=0;j<n;j++)P.push(P[j]+((w>>>j)&1));
     const key=[P[n],...E.filter(e=>e[2]!==lost).map(([a,b])=>P[b]-P[a])].join(",");
     if(base.has(key))throw Error("full reconstruction");
     base.set(key,w);decoded++;
   }
 }
}
console.log(JSON.stringify({graphCases,failuresChecked,cuts,decoded,examples:[3,5,6,9,10].map(n=>[n,design(n).length])},null,2));
