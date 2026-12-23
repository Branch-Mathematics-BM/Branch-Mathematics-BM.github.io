// Run 294: exact receipt width for star-shaped two-erasure contracts plus one error.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const clog=n=>Math.ceil(Math.log2(n));
function masks(n,edges){return [0,...Array.from({length:n},(_,i)=>1<<i),...edges.map(([a,b])=>(1<<a)|(1<<b))]}
function labels(n,cover){
 let leaves=Array.from({length:n},(_,i)=>i).filter(i=>!cover.includes(i)),l=leaves.length,m=l?clog(l):0,base=l?m+1:0,L=Array(n).fill(0);
 leaves.forEach((i,j)=>L[i]=(1<<m)|j);
 cover.forEach((i,j)=>L[i]=1<<(base+j));
 return {L,bits:base+cover.length,leaves};
}
function syn(x,L){let s=0;for(let i=0;i<L.length;i++)if(x>>i&1)s^=L[i];return s}
function star(n,nb=n-1){return Array.from({length:nb},(_,i)=>[0,i+1])}
let stats={fullStarCases:0,partialStarCases:0,coverCases:0,differenceChecks:0,maskConfusableChecks:0,fullStarProjectionChecks:0,actualDecoderChecks:0,decoderCollisionChecks:0,baselineEdgeViolations:0,perfectCodeEdgeChecks:0,examples:[]};
function verify(n,edges,cover,isFull=false){
 let M=masks(n,edges),{L,bits}=labels(n,cover),all=(1<<n)-1,leafMask=all;
 for(let i of cover)leafMask^=1<<i;
 assert(bits<=n,"raw ceiling");
 for(let d=1;d<=all;d++){
  // For two observations with same erasure mask, their unmasked
  // one-error balls overlap iff visible Hamming distance <=2.
  let conf=false;for(let m of M){stats.maskConfusableChecks++;if(pop(d&~m)<=2){conf=true;break}}
  if(conf)assert(syn(d,L)!==0,"receipt collision");
  if(isFull){assert(conf===(pop(d&leafMask)<=3),"projection equivalence");stats.fullStarProjectionChecks++}
  stats.differenceChecks++;
 }
 if(n<=9){
  for(let m of M){
   let map=new Map(),errors=[0,...Array.from({length:n},(_,i)=>1<<i).filter(x=>!(m&x))];
   for(let x=0;x<=all;x++){
    let r=syn(x,L);for(let e of errors){let seen=(x&~m)^e,key=seen*(1<<bits)+r;
     if(map.has(key)){assert(map.get(key)===x,"decoder ambiguity");stats.decoderCollisionChecks++}
     else map.set(key,x);assert(map.get(key)===x,"decode");stats.actualDecoderChecks++;
    }
   }
  }
 }
 return bits
}
for(let n=2;n<=18;n++){
 let b=verify(n,star(n),[0],true);assert(b===clog(n-1)+2,"full-star width");stats.fullStarCases++;
 if([3,4,5,8,9,16,17,18].includes(n))stats.examples.push({n,fullStarBits:b,noPairBits:clog(n)+1});
}
for(let n of [4,8,16]){
 for(let nb of [1,Math.min(3,n-1)]){let b=verify(n,star(n,nb),[0]);assert(b===clog(n)+2,"partial star upper");stats.partialStarCases++}
 // Verify standard extended Hamming control has a forbidden distance-four
 // codeword through EVERY coordinate pair, not just one named erasure.
 let p=labels(n,[]).L;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let found=false;
  for(let k=0;k<n&&!found;k++)if(k!==i&&k!==j)for(let l=k+1;l<n;l++)if(l!==i&&l!==j){
   if((p[i]^p[j]^p[k]^p[l])===0){found=true;break}
  }
  assert(found,"edge in distance four");stats.perfectCodeEdgeChecks++;
  if(found)stats.baselineEdgeViolations++;
 }
}
for(let n of [5,7,9,12]){
 let e=[];for(let u of [0,1])for(let v=2;v<n;v++)e.push([u,v]);e.push([0,1]);
 verify(n,e,[0,1]);stats.coverCases++;
}
console.log(JSON.stringify(stats,null,2));
