"use strict";
let seed=157;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
function floyd(n,E){
 let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [a,b,w] of E)D[a][b]=Math.min(D[a][b],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D;
}
function survive(d,e,s){
 const adj=Array.from({length:d.length},()=>[]);
 for(const [a,b,w] of e)if(d[b]===d[a]+w)adj[a].push(b);
 const todo=[s],keep=new Set(todo);
 for(let i=0;i<todo.length;i++)for(const t of adj[todo[i]])if(!keep.has(t)){keep.add(t);todo.push(t);}
 return keep;
}
function repair(d,E,s){
 const keep=survive(d,E,s);
 if(keep.size===d.length)return {keep,newRow:d};
 const R=d.map((v,i)=>keep.has(i)?v:Infinity);
 for(let k=0;k<d.length-1;k++){
   let change=false;
   for(const [a,b,w] of E)if(!keep.has(b)&&R[a]+w<R[b]){R[b]=R[a]+w;change=true;}
   if(!change)break;
 }
 return {keep,newRow:R};
}
let tests=0,checks=0,changed=0,wholeRowsRetained=0,wholeClosuresRetained=0;
for(let k=0;k<3000;k++){
 const size=3+rnd(9), E=[],p=[0];
 for(let j=0;j<size;j++){p.push(p[j]+rnd(2));E.push([j,j+1,1],[j+1,j,0]);}
 for(let m=0;m<14;m++){
   const a=rnd(size),b=a+1+rnd(size-a),q=p[b]-p[a];
   E.push([a,b,q+rnd(2)],[b,a,-q+rnd(2)]);
 }
 const D=floyd(size+1,E),gone=new Set();
 for(let j=0,J=1+rnd(12);j<J;j++)gone.add(2*size+rnd(28));
 const remain=E.filter((_,i)=>!gone.has(i)),ref=floyd(size+1,remain);
 let any=false;
 for(let i=0;i<=size;i++){
   const {keep,newRow}=repair(D[i],remain,i);
   if(keep.size===size+1)wholeRowsRetained++;
   for(let j=0;j<=size;j++){
     if(keep.has(j)!==(D[i][j]===ref[i][j])||newRow[j]!==ref[i][j])throw Error("removal");
     if(!keep.has(j)){changed++;any=true;}
     checks++;
   }
 }
 if(!any)wholeClosuresRetained++;
 tests++;
}
const base=[[0,1,1],[1,0,0]], A=[0,1,0],B=[0,1,0];
const graph1=base.concat([A]),graph2=base.concat([A,B]);
const key=(E)=>JSON.stringify(floyd(2,E));
if(key(graph1)!==key(graph2)||key(base)===key(base.concat([B]))||
   key(graph2)!==key(base.concat([A]))||key(base)===key(graph2))throw Error("provenance");
console.log(JSON.stringify({tests,checks,changed,wholeRowsRetained,wholeClosuresRetained,duplicateWitnessExample:{oldUpper:0,afterDeletingOneFromSingle:1,afterDeletingOneFromDouble:0,afterDeletingBoth:1}},null,2));
