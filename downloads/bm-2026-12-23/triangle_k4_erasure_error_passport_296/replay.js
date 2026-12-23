// Run 296: triangle receipt without parity row; exact K4 linear obstruction.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function triangle(n){
 let m=Math.ceil(Math.log2(n)),N=1<<m,cols=[5,6,7];
 for(let q=2;cols.length<n&&q<N;q++)cols.push((q<<2)|1);
 assert(cols.length===n,"capacity");return {cols,bits:m+2};
}
function k4(n){
 let {cols,bits}=triangle(n-1);return {cols:[...cols.slice(0,3),1<<bits,...cols.slice(3)],bits:bits+1}
}
function clique(k){let E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);return E}
function syndrome(w,cols){let z=0;for(let i=0;i<cols.length;i++)if(w>>i&1)z^=cols[i];return z}
let stats={triangleLengths:0,k4Lengths:0,confusableDifferences:0,allDifferences:0,maskChecks:0,decoderChecks:0,pairUniquenessChecks:0,canonicalCandidateSets:0,canonicalValidSets:0,canonicalMaxSize:0,k4StructuralChecks:0,examples:[]};
function verify(n,k){
 let {cols,bits}=k===3?triangle(n):k4(n),E=clique(k),M=[0,...Array.from({length:n},(_,i)=>1<<i),...E.map(([i,j])=>(1<<i)|(1<<j))];
 let all=(1<<n)-1;
 for(let d=1;d<=all;d++){
  let conf=false;for(let m of M){stats.maskChecks++;if(pop(d&~m)<=2){conf=true;break}}
  if(conf){assert(syndrome(d,cols)!==0,"syndrome fail");stats.confusableDifferences++;}
  stats.allDifferences++;
 }
 let freq=new Map();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let z=cols[i]^cols[j];freq.set(z,(freq.get(z)||0)+1);}
 for(let [a,b] of E){assert(freq.get(cols[a]^cols[b])===1,"unique pair");stats.pairUniquenessChecks++}
 if(n<=9)for(let m of M){
  let map=new Map(),errors=[0,...Array.from({length:n},(_,i)=>1<<i).filter(x=>!(m&x))];
  for(let x=0;x<=all;x++)for(let e of errors){
   let k2=((x&~m)^e)*(1<<bits)+syndrome(x,cols);
   assert(!map.has(k2)||map.get(k2)===x,"decoder ambiguity");map.set(k2,x);stats.decoderChecks++;
  }
 }
 if(k===3)stats.triangleLengths++;else stats.k4Lengths++;
 if([8,16].includes(n))stats.examples.push({n,clique:k,bits,columns:cols});
}
for(let n=4;n<=18;n++)verify(n,3);
for(let n=8;n<=18;n++)verify(n,4);
// At n=8, a hypothetical 5-bit linear K4 code can normalize
// the four linearly independent clique columns to 1,2,4,8.
const C=[1,2,4,8],F=new Set();
for(let [i,j] of clique(4))F.add(C[i]^C[j]);
function check(Cand){
 stats.canonicalCandidateSets++;
 let all=[...C,...Cand],set=new Set(all);if(set.size!==all.length||set.has(0))return;
 let freq=new Map();
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
  let z=all[i]^all[j];if(set.has(z))return;freq.set(z,(freq.get(z)||0)+1);
 }
 if([...F].some(x=>freq.get(x)!==1))return;
 stats.canonicalValidSets++;stats.canonicalMaxSize=Math.max(stats.canonicalMaxSize,all.length);
}
let avail=Array.from({length:31},(_,i)=>i+1).filter(x=>!C.includes(x));
function rec(a,j){check(a);if(a.length===4)return;for(let k=j;k<avail.length;k++)rec([...a,avail[k]],k+1)}
rec([],0);assert(stats.canonicalMaxSize===7,"canonical max");
// Verify the local combinatorial ingredient for a K4 in its affine 3-space:
// the clique picks exactly one from each d-pair, where d is its column XOR.
let W=[0];
for(let v of [1^2,1^4,1^8])W.push(...W.map(x=>x^v));
let d=C.reduce((s,v)=>s^v,0),Q=W.map(x=>x^1);
assert(W.length===8&&!W.includes(1)&&C.every(x=>Q.includes(x)),"span");
for(let v of Q){
 assert(C.includes(v)!==C.includes(v^d),"transversal");stats.k4StructuralChecks++;
}
for(let [i,j] of clique(4))assert((C[i]^C[j])!==d,"missing direction");
console.log(JSON.stringify(stats,null,2));
