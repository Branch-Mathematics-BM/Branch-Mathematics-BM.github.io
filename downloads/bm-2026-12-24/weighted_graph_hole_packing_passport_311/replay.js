// Run 311: weighted graph-general forced holes.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S={graphs:0,independentSets:0,matchingChecks:0,classChecks:0,wordOccupancyChecks:0,strictWeightImprovements:0,multipartiteChecks:0,examples:[]};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function build(n,E){
 let edges=new Set(E),all=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push((1<<i)|(1<<j));
 let holes=all.filter(e=>!edges.has(e)),alpha=0,ae=new Map(holes.map(e=>[e,0])),ind=[];
 for(let mask=0;mask<(1<<n);mask++)if(E.every(e=>(mask&e)!==e)){
  let z=pop(mask);alpha=Math.max(alpha,z);ind.push(mask);S.independentSets++;
  for(let e of holes)if((mask&e)===e)ae.set(e,Math.max(ae.get(e),z))
 }
 let scale=1;for(let e of holes){let d=Math.floor(ae.get(e)/2);scale=scale*d/gcd(scale,d)}
 let w=new Map(holes.map(e=>[e,scale/Math.floor(ae.get(e)/2)]));
 let V=1+n+E.length,coef=V*scale+[...w.values()].reduce((a,b)=>a+b,0);
 return {n,E,holes,alpha,ae,ind,scale,w,V,coef};
}
function verify(G){
 S.graphs++;
 for(let mask of G.ind){
  function rec(rem,sum){
   assert(sum<=G.scale,"matching weight");S.matchingChecks++;
   if(!rem)return;
   let bit=rem&-rem;rec(rem^bit,sum);
   for(let p=rem^bit;p;p&=p-1){let b=p&-p,e=bit|b;rec(rem^e,sum+G.w.get(e))}
  }rec(mask,0);
 }
 if(G.holes.length&&G.coef/G.scale>G.V+G.holes.length/Math.floor(G.alpha/2)+1e-12)S.strictWeightImprovements++;
 let N=1<<G.n,compat=d=>pop(d)>=5||pop(d)===4&&G.E.every(e=>(d&e)!==e);
 for(let start of [0,N-1]){
  let C=[start];for(let x=0;x<N;x++)if(x!==start&&C.every(y=>compat(x^y)))C.push(x);
  let b=Array(N).fill(0),h=Array(N).fill(0),B=[0,...Array.from({length:G.n},(_,i)=>1<<i),...G.E];
  for(let c of C){
   for(let e of B)b[c^e]++;
   for(let e of G.holes)h[c^e]+=G.w.get(e);
  }
  for(let y=0;y<N;y++){assert(b[y]<=1&&(!b[y]||!h[y])&&h[y]<=G.scale,"packing");S.wordOccupancyChecks++}
  assert(C.length*G.coef<=N*G.scale,"weighted count");S.classChecks++;
 }
}
for(let n=3;n<=5;n++){
 let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push((1<<i)|(1<<j));
 for(let mask=0;mask<(1<<P.length);mask++)verify(build(n,P.filter((_,i)=>mask>>i&1)));
}
let seed=311;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let t=0;t<180;t++){
 let n=6+rnd(3),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(13)<6)E.push((1<<i)|(1<<j));verify(build(n,E))
}
function multipart(parts){
 let labels=parts.flatMap((a,j)=>Array(a).fill(j)),E=[];
 for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++)if(labels[i]!==labels[j])E.push((1<<i)|(1<<j));
 return build(labels.length,E);
}
for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let c=1;c<=3;c++){
 let parts=[a,b,c],G=multipart(parts),expected=G.V+parts.reduce((s,x)=>s+(x<2?0:x-(x%2===0?1:0)),0);
 assert(G.coef===expected*G.scale,"multipartite");S.multipartiteChecks++;
}
for(let parts of [[3,3],[3,3,3],[2,3,4],[2,2,2,2],[1,1,1,1,1,1]]){
 let G=multipart(parts);
 S.examples.push({parts,n:G.n,edgeCount:G.E.length,basicVolume:G.V,weightedCoefficient:G.coef/G.scale,uniformCoefficient:G.holes.length?G.V+G.holes.length/Math.floor(G.alpha/2):G.V,receiptLower:Math.ceil(Math.log2(G.coef/G.scale))});
}
console.log(JSON.stringify(S,null,2));
