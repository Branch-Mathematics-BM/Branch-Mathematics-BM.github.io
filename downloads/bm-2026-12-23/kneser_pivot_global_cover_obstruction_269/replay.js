// Run 269: global covering obstruction to nonlinear pivot-erasure coding.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function kg(r){
  let pairs=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pairs.push((1<<i)|(1<<j));
  let adj=pairs.map(a=>pairs.map((b,i)=>(a&b)===0?i:-1).filter(i=>i>=0));return {pairs,adj}
}
const g=kg(6);let hist=Array(16).fill(0),maxMasks=[],independentChecks=0;
for(let mask=0;mask<(1<<g.pairs.length);mask++){
  let a=[];for(let i=0;i<g.pairs.length;i++)if(mask&(1<<i))a.push(i);
  independentChecks++;
  if(a.every((i,t)=>a.slice(t+1).every(j=>(g.pairs[i]&g.pairs[j])!==0))){hist[a.length]++;if(a.length===5)maxMasks.push(mask);assert(a.length<=5,"oversized independent set")}
}
let stars=Array.from({length:6},(_,i)=>g.pairs.reduce((s,p,j)=>s|(p&(1<<i)?1<<j:0),0));
assert(maxMasks.length===6&&maxMasks.every(x=>stars.includes(x)),"maximal cardinality stars");
let pullbackAssignments=0,consistentAssignments=0,distinctPermutations=0;
for(let code=0;code<6**6;code++){
  let k=code,chosen=[];for(let t=0;t<6;t++){chosen.push(k%6);k=Math.floor(k/6)}
  pullbackAssignments++;let counts=Array(6).fill(0);chosen.forEach(i=>counts[i]++);
  let valid=g.pairs.every(pair=>counts.reduce((s,c,j)=>s+((pair&(1<<j))?c:0),0)===2);
  if(!valid)continue;consistentAssignments++;
  assert(counts.every(x=>x===1),"repeated star pullback");
  let seen=new Set();
  for(let pair of g.pairs){
    let image=chosen.reduce((s,c,j)=>(pair&(1<<c))?s|(1<<j):s,0);seen.add(image);
  }
  assert(seen.size===15&&[...seen].every(x=>g.pairs.includes(x)),"nonbijective image");distinctPermutations++;
}
let target=kg(8);assert(target.adj.every(a=>a.length===15),"degree");
let reached=new Set([0]),todo=[0];while(todo.length){let x=todo.pop();for(let y of target.adj[x])if(!reached.has(y)){reached.add(y);todo.push(y)}}
assert(reached.size===28,"target connectivity");
// Four-bit linear upper construction: color leaves by first three ground elements or remaining triangle.
let colors=g.pairs.map(p=>{for(let i=0;i<3;i++)if(p&(1<<i))return i+1;return 4});
assert(g.adj.every((a,i)=>a.every(j=>colors[i]!==colors[j])),"four-color witness");
let cols=[8,...colors],N=1<<cols.length,msg=new Uint8Array(N);
for(let x=1;x<N;x++){let b=x&-x;msg[x]=msg[x^b]^cols[31-Math.clz32(b)]}
let masks=[0,1];
for(let i=0;i<g.pairs.length;i++)masks.push(1<<(i+1),1|(1<<(i+1)));
for(let i=0;i<g.pairs.length;i++)for(let j of g.adj[i])if(i<j){let E=(1<<(i+1))|(1<<(j+1));masks.push(E,E|1)}
let queries=0;
for(let x=0;x<N;x++)for(let E of masks){
  let known=x&~E,r=msg[x]^msg[known],count=0,found=-1;
  for(let e=E;;e=(e-1)&E){if(msg[e]===r){found=known|e;count++}if(e===0)break}
  assert(count===1&&found===x,"recovery");queries++;
}
function modPow2(exp,m){let r=1n,b=2n;while(exp){if(exp&1n)r=(r*b)%m;b=(b*b)%m;exp>>=1n}return r}
let family=[];
for(let b=3;b<=10;b++){
  let r=2**b,q=r-2,m=q*(q-1)/2,targetSize=r*(r-1)/2;
  let residue=modPow2(BigInt(m),BigInt(targetSize));
  assert(residue!==0n,"divisibility obstruction");
  // Elementary lower bound on number of independent star-or-triangle color classes.
  for(let v=3;v<=q;v++)assert(v*(v-1)/2>3*(v-3),"cover bound");
  family.push({rejectedBits:b,groundSize:q,leaves:m,totalCoordinates:m+1,targetVertices:targetSize,domainSizeModTarget:residue.toString(),exactBits:b+1})
}
console.log(JSON.stringify({independentChecks,independentSizeHistogram:hist,maximumIndependentSets:maxMasks,pullbackAssignments,consistentAssignments,distinctPermutations,targetVertices:target.pairs.length,targetDegree:target.adj[0].length,targetConnected:reached.size===28,sourceStates:N,allowedMasks:masks.length,upperDecoderQueries:queries,family},null,2));
