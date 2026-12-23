// Run 267: exact fixed-width Passport for binary pair-erasure side information.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function graph(n,mask){
  const edges=[],adj=Array.from({length:n},()=>[]);let j=0;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++,j++)if((mask>>>j)&1){edges.push([a,b]);adj[a].push(b);adj[b].push(a)}
  return {n,edges,adj}
}
function color(g){
  let order=Array.from({length:g.n},(_,i)=>i).sort((a,b)=>g.adj[b].length-g.adj[a].length||a-b),nodes=0;
  for(let k=1;k<=g.n;k++){
    let a=Array(g.n).fill(-1);
    // Straight independent exhaustive search, no symmetry shortcuts.
    function exact(t){
      nodes++;if(t===g.n)return true;let i=order[t];
      for(let c=0;c<k;c++){if(g.adj[i].some(j=>a[j]===c))continue;a[i]=c;if(exact(t+1))return true;a[i]=-1}return false
    }
    if(exact(0))return {k,labels:a.map(c=>c+1),nodes}
  }
  throw Error("no coloring")
}
function encode(x,labels){let z=0;for(let i=0;i<labels.length;i++)if(x&(1<<i))z^=labels[i];return z}
function decode(known,mask,msg,labels){
  let residual=msg^encode(known,labels),match=-1,accepts=0;
  for(let s=mask;;s=(s-1)&mask){
    if(encode(s,labels)===residual){match=known|s;accepts++}
    if(s===0)break
  }
  return {match,accepts}
}
function linearExists(g,k){
  let a=Array(g.n).fill(0),limit=(1<<k)-1;
  function rec(i){
    if(i===g.n)return true;
    for(let v=1;v<=limit;v++){
      if(g.adj[i].some(j=>j<i&&a[j]===v))continue;
      a[i]=v;if(rec(i+1))return true;
    }
    a[i]=0;return false
  }
  return rec(0)
}
let results={graphs:0,decodeQueries:0,coloringNodes:0,linearExistenceChecks:0,strictOverKnownMask:0,fixedBitHistogram:{},byN:{}};
function test(g,exhaustiveLinear){
  let {k,labels,nodes}=color(g),bits=Math.ceil(Math.log2(k+1));
  assert(Math.max(...labels)<(1<<bits),"width");
  results.graphs++;results.coloringNodes+=nodes;results.fixedBitHistogram[bits]=(results.fixedBitHistogram[bits]||0)+1;
  let d=results.byN[g.n]||(results.byN[g.n]={graphs:0,queries:0,bits:{}});d.graphs++;d.bits[bits]=(d.bits[bits]||0)+1;
  let erasures=[0,...Array.from({length:g.n},(_,i)=>1<<i),...g.edges.map(([a,b])=>(1<<a)|(1<<b))];
  if(bits>(g.edges.length?2:1))results.strictOverKnownMask++;
  for(let x=0;x<(1<<g.n);x++){
    let msg=encode(x,labels);
    for(let mask of erasures){
      let z=decode(x&~mask,mask,msg,labels);assert(z.match===x&&z.accepts===1,"decode");
      results.decodeQueries++;d.queries++
    }
  }
  if(exhaustiveLinear){
    assert(linearExists(g,bits)&&!linearExists(g,bits-1),"width baseline");results.linearExistenceChecks+=2;
  }
}
for(let n=1;n<=5;n++)for(let mask=0;mask<(1<<(n*(n-1)/2));mask++)test(graph(n,mask),n<=4);
let seed=267;
for(let t=0;t<512;t++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;test(graph(6,(seed>>>8)&32767),false)}
// Complete pair-erasure graphs: every pair may disappear, yet encoder sees no mask.
let complete=[];
for(let n of [1,2,3,4,5,7,8,15,16,31,32,63,64,127,128,255,256,511,512,1023,1024]){
  let bits=Math.ceil(Math.log2(n+1)),labels=Array.from({length:n},(_,i)=>i+1);
  assert(new Set(labels).size===n&&labels[n-1]<(2**bits),"label fixture");
  complete.push({n,bits,knownMaskBits:n===1?1:2,distinctNonzeroLabels:labels.length})
}
console.log(JSON.stringify({...results,complete},null,2));
