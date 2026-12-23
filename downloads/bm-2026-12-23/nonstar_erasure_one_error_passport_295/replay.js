// Run 295: two-hole/two-outside extended check and restriction of one-row refinements.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let S={constructedLengths:0,pairSumChecks:0,uniqueProtectedChecks:0,differenceChecks:0,visibleMaskChecks:0,decoderChecks:0,refinementFunctions:0,refinementDirections:0,refinementPairChecks:0,nonemptyRefinementGraphs:0,maximumProtectedEdges:0,fullStarRefinements:0,examples:[]};
function construction(n){
 let m=Math.ceil(Math.log2(n)),N=1<<m;
 // Work in F2^(m+1) with lower m bits H. Remove 0 and 2;
 // choose outside N and N+1, and designated leaves 1 and 3.
 let X=[N,N+1,1,3,...Array.from({length:N},(_,i)=>i).filter(i=>![0,1,2,3].includes(i))].slice(0,n);
 let p=2*N,L=X.map(x=>p|x);return {X,L,bits:m+2,N};
}
function syn(x,L){let v=0;for(let i=0;i<L.length;i++)if(x>>i&1)v^=L[i];return v}
function verify(n){
 let {X,L,bits,N}=construction(n),edges=[[0,2],[0,3],[1,2],[1,3]],M=[0,...Array.from({length:n},(_,i)=>1<<i),...edges.map(([i,j])=>(1<<i)|(1<<j))],all=(1<<n)-1;
 let counts=new Map();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let z=X[i]^X[j];counts.set(z,(counts.get(z)||0)+1);S.pairSumChecks++;
 }
 for(let [i,j] of edges){assert(counts.get(X[i]^X[j])===1,"edge sum not unique");S.uniqueProtectedChecks++}
 for(let d=1;d<=all;d++){
  let conf=false;for(let m of M){S.visibleMaskChecks++;if(pop(d&~m)<=2){conf=true;break}}
  if(conf)assert(syn(d,L)!==0,"confusable collision");S.differenceChecks++;
 }
 if(n<=9){
  for(let m of M){
   let D=new Map(),errors=[0,...Array.from({length:n},(_,i)=>1<<i).filter(x=>!(m&x))];
   for(let x=0;x<=all;x++)for(let e of errors){
    let key=((x&~m)^e)*(1<<bits)+syn(x,L);
    if(D.has(key))assert(D.get(key)===x,"ambiguous decode");D.set(key,x);S.decoderChecks++;
   }
  }
 }
 S.constructedLengths++;
 if([4,8,16].includes(n))S.examples.push({n,bits,labels:X,protectedEdges:edges});
}
for(let n=4;n<=18;n++)verify(n);
function refinement(n,F){
 let edges=[];
 for(let d=1;d<n;d++){
  let pairs=[[],[]];for(let x=0;x<n;x++){let y=x^d;if(x<y)pairs[((F>>x)^(F>>y))&1].push([x,y]);}
  for(let p of pairs)if(p.length===1)edges.push(p[0]);S.refinementDirections++;
 }
 return edges
}
for(let n of [8,16]){
 let count=1<<n;
 for(let f=0;f<count;f++){
  let edges=refinement(n,f);S.refinementFunctions++;
  if(edges.length){S.nonemptyRefinementGraphs++;S.maximumProtectedEdges=Math.max(S.maximumProtectedEdges,edges.length);if(edges.length===n-1)S.fullStarRefinements++;}
  let common=(1<<n)-1;
  for(let [x,y] of edges)common&=(1<<x)|(1<<y);
  assert(common!==0,"protected graph not star");
  for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
   assert(edges[i].some(x=>edges[j].includes(x)),"disjoint edges");S.refinementPairChecks++;
  }
 }
}
console.log(JSON.stringify(S,null,2));
