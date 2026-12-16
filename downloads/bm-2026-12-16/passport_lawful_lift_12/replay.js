"use strict";
const W=[0,1,2,3],F=[3,12],q=x=>x>>1,cap=5;
function lift(rows,labels){
 const all=(s,b)=>W.reduce((a,w)=>a|((s>>w&1)?rows[w]&F[b]:0),0);
 const L=[[all(F[0],0),all(F[0],1)],[all(F[1],0),all(F[1],1)]];
 const seen=new Set(F),todo=[[F[0],[0]],[F[1],[1]]];
 for(let k=0;k<todo.length;k++){
  const [s,p]=todo[k],last=p.at(-1);
  for(let b=0;b<2;b++)if(L[last][b]){
   const x=all(s,b);if(!x)return [...p,b];
   if(!seen.has(x)){seen.add(x);todo.push([x,[...p,b]]);}
  }
 }
 return null;
}
function oracle(rows){
 const e=(i,j)=>!!(rows[i]>>j&1);
 const E=[0,1].map(a=>[0,1].map(b=>W.some(i=>q(i)===a&&W.some(j=>q(j)===b&&e(i,j)))));
 function native(w){
  function walk(i,k){
   if(k===w.length)return true;
   return W.some(j=>q(j)===w[k]&&e(i,j)&&walk(j,k+1));
  }
  return W.some(i=>q(i)===w[0]&&walk(i,1));
 }
 for(let l=2;l<=cap+1;l++)for(let m=0;m<2**l;m++){
  const w=Array.from({length:l},(_,i)=>m>>i&1);
  if(w.slice(1).every((b,i)=>E[w[i]][b])&&!native(w))return l-1;
 }return 0;
}
const z={graphs:0,comparisons:0,spurious:0,safeWithoutStrongCondition:0,shortestLengths:{},longest:null};
for(let m=0;m<65536;m++){
 const rows=W.map(i=>m>>(4*i)&15),p=lift(rows),len=p?p.length-1:0;
 if(len!==oracle(rows))throw Error("oracle");
 z.graphs++;z.comparisons++;
 z.shortestLengths[len]=(z.shortestLengths[len]||0)+1;
 if(len){
  z.spurious++;
  if(!z.longest||len>z.longest.len)z.longest={rows,p,len};
 }else{
  const strong=W.every(i=>F.every(f=>!(rows[i^1]&f)||!!(rows[i]&f)));
  z.safeWithoutStrongCondition+=+!strong;
 }
}
console.log(JSON.stringify(z,null,2));
