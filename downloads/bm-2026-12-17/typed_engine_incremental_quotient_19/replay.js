'use strict';
const groups=(n,key)=>{
 const m=new Map(), p=[];
 for(let i=0;i<n;i++){const k=key(i);if(!m.has(k))m.set(k,m.size);p.push(m.get(k));}
 return p;
};
function full(T,seed){
 let p=seed;
 while(true){
  const q=groups(T.length,i=>[p[i],...T[i].map(j=>p[j])].join(','));
  if(q.every((x,i)=>x===p[i]))return q;p=q;
 }
}
function incremental(A,T,old){
 const n=T.length,m=T[0].length,B=Array.from({length:Math.max(...old)+1},()=>[]), id=old.slice(),
   back=Array.from({length:m},()=>Array.from({length:n},()=>[])), queue=[], seen=new Set();
 for(let x=0;x<n;x++){B[id[x]].push(x);for(let a=0;a<m;a++)back[a][T[x][a]].push(x);}
 function push(a,S){
  const k=a+':'+S.join(',');
  if(!seen.has(k)){seen.add(k);queue.push([a,S]);}
 }
 for(let x=0;x<n;x++)for(let a=0;a<m;a++)if(A[x][a]!==T[x][a]){
  push(a,B[old[A[x][a]]]);push(a,B[old[T[x][a]]]);
 }
 let pulls=0,splits=0;
 for(let h=0;h<queue.length;h++){
   const [a,S]=queue[h], hit=new Map();
   for(const y of S)for(const x of back[a][y]){
    pulls++;const j=id[x];if(!hit.has(j))hit.set(j,[]);hit.get(j).push(x);
   }
   for(const [j,W] of hit)if(W.length<B[j].length){
    const H=new Set(W),U=B[j].filter(x=>!H.has(x)), V=B[j].filter(x=>H.has(x));
    B[j]=U;const z=B.length;B.push(V);for(const x of V)id[x]=z;
    for(let b=0;b<m;b++){push(b,U);push(b,V);}splits++;
   }
 }
 return {id,pulls,splits,queue:queue.length};
}
let rg=271828;function rand(n){rg=(Math.imul(rg,1664525)+1013904223)>>>0;return (rg>>>8)%n;}
const O={fixtures:0,pairs:0,strictRewriteSavings:0,nonlocalSplits:0,witness:null};
function check(A,T,out){
 const n=A.length,old=full(A,groups(n,i=>out[i])), p=incremental(A,T,old), fullKeep=full(T,old),
 fresh=full(T,groups(n,i=>out[i])), oldN=new Set(old).size,newN=new Set(p.id).size;
 O.fixtures++;if(new Set(fresh).size<newN)O.strictRewriteSavings++;
 if(newN>oldN+1)O.nonlocalSplits++;
 for(let u=0;u<n;u++)for(let v=0;v<n;v++){
  let same=true;const q=[[u,v]],seen=new Set();
  for(let j=0;j<q.length;j++){
    const [x,y]=q[j],k=x*n+y;if(seen.has(k))continue;seen.add(k);
    if(old[x]!==old[y]){same=false;break;}
    for(let a=0;a<T[x].length;a++)q.push([T[x][a],T[y][a]]);
  }
  if(same!==(p.id[u]===p.id[v])||same!==(fullKeep[u]===fullKeep[v]))throw Error('pair disagreement');
  O.pairs++;
 }
 return {oldN,newN,freshN:new Set(fresh).size,pulls:p.pulls,splits:p.splits,queue:p.queue};
}
for(let n=3;n<=9;n++)for(let r=0;r<450;r++){
 const A=Array.from({length:n},()=>[rand(n),rand(n)]),T=A.map(x=>x.slice()),out=Array.from({length:n},()=>rand(2));
 for(let e=0;e<1+r%3;e++)T[rand(n)][rand(2)]=rand(n);
 const z=check(A,T,out);
 if(!O.witness&&z.freshN<z.newN)O.witness={A,T,out,z};
}
O.chains=[];
for(const n of [4,8,16,32]){
 const A=Array.from({length:n},(_,i)=>[i<n-2?i+1:i]),T=A.map(a=>a.slice());
 T[n-2][0]=n-1;const out=Array.from({length:n},(_,i)=>+(i===n-1));
 const z=check(A,T,out);if(z.oldN!==2||z.newN!==n)throw Error('chain');
 O.chains.push({n,...z});
}
console.log(JSON.stringify(O,null,2));
