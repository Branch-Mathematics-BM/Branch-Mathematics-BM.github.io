'use strict';
const replay=()=>{
 const M=(n,k)=>Array.from({length:k**n},(_,i)=>Array.from({length:n},(_,j)=>Math.floor(i/k**j)%k));
 const norm=a=>{let u=[...new Set(a)];return a.map(x=>u.indexOf(x))};
 const uniq=a=>[...new Map(a.map(x=>[x.join(),x])).values()];
 const parts=n=>uniq(M(n,n).map(norm));
 const same=(a,b)=>a.join()===b.join();
 const dim=a=>new Set(a).size;
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const fibre=(R,v)=>R.every((a,i)=>R.every((b,j)=>a!==b||v[i]===v[j]));
 const factors=(R,v,k)=>M(dim(R),k).some(D=>same(R.map(a=>D[a]),v));
 let counts={factor:0,total:0,partial:0,indexed:0,exactify:0,simultaneous:0,metric_update:0,trace_prefix:0};
 for(let n=0;n<=4;n++){
  let maps=M(n,n), P=parts(n);
  for(let R of maps.map(norm)){
   let m=dim(R);
   for(let v of M(n,2)){assert(fibre(R,v)===factors(R,v,2),"factor");counts.factor++}
   for(let f of maps){let v=f.map(i=>R[i]);assert(fibre(R,v)===factors(R,v,m),"total");counts.total++}
   for(let f of M(n,n+1)){let v=f.map(i=>i===n?m:R[i]);assert(fibre(R,v)===factors(R,v,m+1),"partial");counts.partial++}
  }
  for(let A of P)for(let B of P)for(let f of maps){let v=f.map(i=>B[i]);assert(fibre(A,v)===factors(A,v,dim(B)),"indexed");counts.indexed++}
  if(n>3)continue;
  let id=Array.from({length:n},(_,i)=>i);
  for(let g of maps)for(let h of maps){
   let reach=[id],seen=new Set([id.join()]);
   for(let i=0;i<reach.length;i++)for(let z of [g,h]){let a=reach[i].map(x=>z[x]);if(!seen.has(a.join())){reach.push(a);seen.add(a.join())}}
   for(let L of P)for(let T of P){
    let ans=norm(id.map(i=>reach.flatMap(f=>[L[f[i]],T[f[i]]]).join()));
    let legal=P.filter(A=>fibre(A,L)&&fibre(A,T)&&fibre(A,g.map(i=>A[i]))&&fibre(A,h.map(i=>A[i])));
    assert(legal.some(A=>same(A,ans))&&legal.every(A=>fibre(A,ans)),"exactification");counts.exactify++;
   }
  }
 }
 let two=[0,1];
 const signature=(s,R,i)=>two.filter(j=>s[2*i+j]).map(j=>R[j]).filter((v,j,a)=>a.indexOf(v)===j).sort().join();
 const round=(R,S,u,v,I)=>{
  let app=(a,b)=>I[2*a+b]===2?"U":R[I[2*a+b]];
  return [
   norm(two.map(i=>JSON.stringify([R[i],signature(u,R,i),...two.map(b=>app(i,b))]))),
   norm(two.map(j=>JSON.stringify([S[j],signature(v,S,j),...two.map(a=>app(a,j))])))
  ];
 };
 for(let R0 of parts(2))for(let S0 of parts(2))for(let u of M(4,2))for(let v of M(4,2))for(let I of M(4,3)){
  let R=R0,S=S0;
  for(let steps=0;;steps++){
   assert(steps<=2,"strict round count");
   let [A,B]=round(R,S,u,v,I);if(same(A,R)&&same(B,S))break;
   [R,S]=[A,B];
  }
  let good=[];
  for(let A of parts(2))for(let B of parts(2)){
   if(!fibre(A,R0)||!fibre(B,S0))continue;
   // Independent quotient check: scan entire rectangles, not one-coordinate signatures.
   let cells=new Map(), ok=true;
   for(let a of two)for(let b of two){
    let key=A[a]+","+B[b], w=I[2*a+b], tag=w===2?-1:A[w];
    if(cells.has(key)&&cells.get(key)!==tag)ok=false;
    cells.set(key,tag);
   }
   for(let [p,P] of [[u,A],[v,B]])if(dim(P)===1&&Boolean(p[0]||p[1])!==Boolean(p[2]||p[3]))ok=false;
   if(ok)good.push([A,B]);
  }
  assert(good.some(([A,B])=>same(A,R)&&same(B,S))&&good.every(([A,B])=>fibre(A,R)&&fibre(B,S)),"simultaneous");
  counts.simultaneous++;
 }
 const max=a=>Math.max(...a);
 const dist=(a,b)=>Math.abs(a-b);
 const diam=a=>max(a.flatMap(x=>a.map(y=>dist(x,y))));
 const Haus=(a,b)=>Math.max(max(a.map(x=>Math.min(...b.map(y=>dist(x,y))))),max(b.map(x=>Math.min(...a.map(y=>dist(x,y))))));
 for(let n=1;n<=4;n++)for(let R of parts(n))for(let f of M(n,n)){
  let q=[...new Set(R)], native=Array.from({length:n},(_,i)=>i);
  const sets=p=>q.map(x=>native.filter(i=>R[i]===x).map(i=>R[p[i]]));
  let S=sets(f), alpha=max(S.map(diam));
  let r=max(S.map(a=>Math.min(...q.map(z=>max(a.map(x=>dist(z,x)))))));
  let direct=Math.min(...M(q.length,q.length).map(F=>max(native.map(i=>dist(F[R[i]],R[f[i]])))));
  assert(r===direct&&alpha<=2*r&&r<=alpha,"radius");
  let pow=native, seen=new Set;
  while(!seen.has(pow.join())){
   seen.add(pow.join());let a=max(sets(pow).map(diam));pow=pow.map(i=>f[i]);
   let h=max(q.flatMap(i=>q.filter(j=>dist(i,j)<=a).map(j=>Haus(S[i],S[j]))));
   assert(max(sets(pow).map(diam))<=alpha+h,"Hausdorff");
   counts.metric_update++;
  }
  let paths=new Map();
  for(let root of q)paths.set(String(root),native.filter(i=>R[i]===root));
  for(let depth=1;depth<=4;depth++){
   let next=new Map;
   for(let [path,B] of paths)for(let z of q){
    let witness=uniq(B.map(i=>f[i]).filter(i=>R[i]===z).map(i=>[i])).flat().sort();
    let seq=path.split(",").map(Number).concat(z), truth=[];
    for(let i of native){let t=i,d=0;while(d<seq.length&&R[t]===seq[d]){d++;if(d<seq.length)t=f[t]}if(d===seq.length)truth.push(t)}
    let end=[...new Set(truth)].sort();assert(same(end,witness),"completion update");
    if(witness.length)next.set(seq.join(),witness);
    counts.trace_prefix++;
   }
   paths=next;
  }
 }
 assert([counts.factor,counts.total,counts.partial,counts.indexed,counts.exactify].reduce((a,b)=>a+b)===308965,"replay drift");
 assert(counts.simultaneous===82944,"matrix coverage");
 return counts;
};
console.log(JSON.stringify(replay(),null,2));
