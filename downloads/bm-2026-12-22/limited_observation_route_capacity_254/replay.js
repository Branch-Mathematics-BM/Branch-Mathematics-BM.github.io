function allWords(m,h){if(h===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of allWords(m,h-1))a.push([i,...w]);return a;}
function trie(words,weights){
 const root={children:new Map(),weight:0};
 for(let i=0;i<words.length;i++){let v=root;for(const a of words[i]){if(!v.children.has(a))v.children.set(a,{children:new Map(),weight:0});v=v.children.get(a);}v.weight=weights[i];}
 return root;
}
let concavityChecks=0,allocationChecks=0;
function values(v,q){
 if(v.children.size===0)return [0,v.weight];
 const child=[...v.children.values()].map(c=>values(c,q)),increments=[];
 for(const A of child)for(let h=1;h<A.length;h++){
  const d=A[h]-A[h-1];if(d<0||(h>1&&d>A[h-1]-A[h-2]))throw Error("concavity");concavityChecks++;increments.push(d);
 }
 increments.sort((a,b)=>b-a);const n=increments.length,P=[0];for(const d of increments)P.push(P[P.length-1]+d);
 const V=Array.from({length:n+1},(_,h)=>P[Math.min(n,q*h)]);
 // Independent exact allocation using ordinary max convolution over child slot counts.
 let D=[0];for(const A of child){const N=Array(D.length+A.length-1).fill(-Infinity);for(let i=0;i<D.length;i++)for(let j=0;j<A.length;j++){N[i+j]=Math.max(N[i+j],D[i]+A[j]);allocationChecks++;}D=N;}
 for(let h=0;h<V.length;h++)if(V[h]!==D[Math.min(n,q*h)])throw Error("allocation");
 return V;
}
let policyChecks=0;
function brute(m,q,depth,W,weights){
 const map=new Map(W.map((w,i)=>[w.join(","),weights[i]])),sizes=Array.from({length:depth},(_,i)=>q**(i+1)),offset=[0];for(const s of sizes)offset.push(offset[offset.length-1]+s);
 let best=-1,act=Array(offset[depth]).fill(0);
 function score(){
  const selected=new Set();
  for(let leaf=0;leaf<q**depth;leaf++){
   let word=[],prefix=0;for(let t=0;t<depth;t++){
    const digit=Math.floor(leaf/q**(depth-t-1))%q;prefix=prefix*q+digit;word.push(act[offset[t]+prefix]);
   }
   const key=word.join(",");if(!map.has(key))return -1;selected.add(key);
  }
  return [...selected].reduce((s,w)=>s+map.get(w),0);
 }
 function rec(i){if(i===act.length){policyChecks++;best=Math.max(best,score());return;}for(let a=0;a<m;a++){act[i]=a;rec(i+1);}}
 rec(0);return best;
}
let cases=0,strictTopBound=0,duplicateUseful=null,bottleneck=null;
function run(m,q,depth,W,weights,check=true){
 const V=values(trie(W,weights),q),best=V[1],upper=weights.slice().sort((a,b)=>b-a).slice(0,q**depth).reduce((s,v)=>s+v,0);
 if(best>upper)throw Error("upper");
 if(check&&best!==brute(m,q,depth,W,weights))throw Error("policy enumeration");cases++;
 if(best<upper)strictTopBound++;
 return {m,q,depth,W,weights,best,upper,values:V};
}
let seed=254;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(const [m,q,depth] of [[3,2,2],[4,2,2],[2,3,2],[2,2,3]])for(let j=0;j<80;j++){
 const A=allWords(m,depth),W=A.filter(()=>random()<.5);if(!W.length)W.push(A[0]);const weights=W.map(()=>Math.floor(random()*10));run(m,q,depth,W,weights);
}
for(let j=0;j<300;j++){
 const m=3+Math.floor(random()*3),q=2+Math.floor(random()*2),depth=3+Math.floor(random()*2),A=allWords(m,depth),W=A.filter(()=>random()<.12);if(!W.length)W.push(A[0]);
 run(m,q,depth,W,W.map(()=>Math.floor(random()*100)),false);
}
bottleneck=run(3,2,2,[[0,0],[1,0],[2,0]],[1,1,1]);
duplicateUseful=run(4,2,2,[[0,0],[0,1],[0,2],[0,3]],[1,1,1,1]);
console.log(JSON.stringify({cases,policyChecks,allocationChecks,concavityChecks,strictTopBound,bottleneck,duplicateUseful},null,2));
