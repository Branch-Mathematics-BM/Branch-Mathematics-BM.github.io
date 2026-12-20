"use strict";
function minCut(n,E,provider){
 let res=Infinity;
 for(let mask=1;mask<1<<(n-1);mask++){
   const ids=E.flatMap(([a,b,g],i)=>(((mask>>>a)^(mask>>>b))&1)?[provider?g:i]:[]);
   res=Math.min(res,new Set(ids).size);
 }
 return res;
}
const choices=Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1])).flat();
let designs=0,valid=0,first;
function search(available,E){
 if(E.length===6){
   designs++;if(minCut(5,E,true)<2)return;valid++;first??=E;return;
 }
 const g=Math.floor(E.length/2);
 for(const i of available){
   if(E.length%2&&i<=E.at(-1)[3])continue;
   search(available.filter(j=>j!==i),E.concat([[...choices[i],g,i]]));
 }
}
search(choices.map((_,i)=>i),[]);
if(!first)throw Error("no sharp design");
const reps=[0,1,2,4,5], G=new Map();
for(let w=0;w<64;w++){
 const p=[0];for(let i=0;i<6;i++)p.push(p[i]+((w>>>i)&1));
 const key=[p[3],p[6]].join(",");
 if(!G.has(key))G.set(key,[]);G.get(key).push(p);
}
let pairs=0,minimum=Infinity,rollouts=0;
for(const W of G.values()){
 const signatures=W.map(P=>first.map(([a,b])=>P[reps[b]]-P[reps[a]]));
 for(let a=0;a<W.length;a++){
   for(let b=a+1;b<W.length;b++){
     const providers=new Set(first.flatMap(([, ,g],i)=>signatures[a][i]===signatures[b][i]?[]:[g]));
     minimum=Math.min(minimum,providers.size);pairs++;
   }
   for(let lost=0;lost<3;lost++){
     const consistent=signatures.filter(S=>S.every((v,i)=>first[i][2]===lost||v===signatures[a][i]));
     if(consistent.length!==1||consistent[0]!==signatures[a])throw Error("rollout");
     rollouts++;
   }
 }
}
const E=[[0,1,0],[0,1,1],[1,2,0],[1,2,1],[2,3,2],[3,4,0],[3,4,1]];
if(minimum!==2||minCut(5,E,true)!==1)throw Error("provider cut");
const degree=Array.from({length:5},(_,i)=>new Set(E.filter(([a,b])=>a===i||b===i).map(e=>e[2])).size);
if(Math.min(...degree)<2)throw Error("counterexample degree");
console.log(JSON.stringify({fixedProviderLabelDesigns:designs,valid,providerPairDistance:minimum,pairs,rollouts,sharpDesign:first.map(([a,b,g])=>[reps[a],reps[b],g]),counterexample:{minProviderDegree:Math.min(...degree),minProviderCut:minCut(5,E,true)}},null,2));
