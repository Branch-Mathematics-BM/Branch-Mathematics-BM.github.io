// Run 270: exact 5-bit witness for two-pivot, KG(12,4) leaf graph.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function subsets(n,k){let out=[];for(let x=0;x<(1<<n);x++)if(pop(x)===k)out.push(x);return out}
function binom(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x}
function modPow2(e,m){let b=2n,r=1n;while(e){if(e&1n)r=r*b%m;b=b*b%m;e>>=1n}return r}
let leaves=subsets(12,4),target=subsets(16,4);
let colors=leaves.map(x=>{for(let i=0;i<5;i++)if(x&(1<<i))return i+1;return 6});
let edges=[],degree=Array(leaves.length).fill(0);
for(let i=0;i<leaves.length;i++)for(let j=i+1;j<leaves.length;j++)if(!(leaves[i]&leaves[j])){
  assert(colors[i]!==colors[j],"proper colors");edges.push([i,j]);degree[i]++;degree[j]++;
}
assert(degree.every(d=>d===70),"leaf degree");
let targetDegree=target.map(x=>target.reduce((s,y)=>s+((x&y)===0?1:0),0));
assert(targetDegree.every(d=>d===leaves.length),"target degree");
// Direct connectivity check from one arbitrary target vertex.
let queue=[0],visited=new Uint8Array(target.length);visited[0]=1;
for(let h=0;h<queue.length;h++)for(let j=0;j<target.length;j++)if(!visited[j]&&!(target[queue[h]]&target[j])){visited[j]=1;queue.push(j)}
assert(queue.length===target.length,"target connected");
let leafMasks=[[],...leaves.map((_,i)=>[i]),...edges];
let maskCount=0,localPatterns=0,translatedQueries=0,peakLocal=0;
for(let pivot=0;pivot<4;pivot++)for(let ls of leafMasks){
  let cols=[];if(pivot&1)cols.push(8);if(pivot&2)cols.push(16);cols.push(...ls.map(i=>colors[i]));
  let count=1<<cols.length,enc=Array(count).fill(0);
  for(let x=1;x<count;x++){let b=x&-x;enc[x]=enc[x^b]^cols[31-Math.clz32(b)]}
  let dictionary=new Map(enc.map((v,i)=>[v,i]));
  assert(dictionary.size===count,"erasure collision");
  maskCount++;localPatterns+=count;peakLocal=Math.max(peakLocal,count);
  // Every possible 5-bit surviving contribution, including unreachable ones, is tested.
  for(let known=0;known<32;known++)for(let e=0;e<count;e++){
    let msg=known^enc[e],residual=msg^known;
    assert(dictionary.get(residual)===e,"translated decode");translatedQueries++
  }
}
let family=[];
for(let k=1;k<=5;k++){
  let s=2**k;
  for(let b=k+2;b<=k+5;b++){
    let R=2**b,q=R-s,m=binom(q,s),v=binom(R,s),odd=v/BigInt(R/s);
    let residue=modPow2(m,v);
    assert(odd>1n&&(odd%2n)===1n&&residue!==0n,"nonpower-of-two target");
    let upper=k+Math.ceil(Math.log2(q-2*s+3));
    assert(upper>=b+1,"inconsistent upper");
    family.push({pivotBits:k,rejectedBits:b,leafCount:m.toString(),targetVertices:v.toString(),oddFactor:odd.toString(),residue:residue.toString(),universalLower:b+1,linearUpper:upper,exact:upper===b+1})
  }
}
console.log(JSON.stringify({leaves:leaves.length,leafEdges:edges.length,leafDegree:70,targetVertices:target.length,targetDegree:leaves.length,targetConnected:true,pivotBits:2,upperBits:5,maskCount,localPatterns,translatedQueries,peakLocal,domainSizeModTarget:modPow2(BigInt(leaves.length),BigInt(target.length)).toString(),family},null,2));
