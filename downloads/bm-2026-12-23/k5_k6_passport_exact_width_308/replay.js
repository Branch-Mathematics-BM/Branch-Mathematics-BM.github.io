// Run 308: six-clique construction and restricted seven-clique obstruction.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S={lengths:[],localTripleChecks:0,pairUniquenessChecks:0,confusableSyndromeChecks:0,decoderChecks:0,canonicalSevenCandidates:0,subspaceChecks:0,sevenAffineSidonCases:0,sevenSpareSubspaces:0,smallFullDistanceWitness:null};
const C=[0,1,2,4,8,16].map(x=>x^10),D=[0,7,25,30],V=[2,5,27,28],Z=[27,28];
function pairSet(A){let F=new Set;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)F.add(A[i]^A[j]);return F}
let F=pairSet(C);assert(F.size===15&&D.slice(1).every(x=>!F.has(x))&&C.every(x=>!D.includes(x))&&Z.every(x=>V.includes(x)&&!F.has(x))&&!V.includes(0),"local construction");
for(let x of V)for(let y of V)for(let z of V){assert(V.includes(x^y^z)&&(x^y^z)!==0,"ordinary coset");S.localTripleChecks++}
function code(n){
 let m=Math.log2(n),Q=n/4;assert(Number.isInteger(m)&&n>=8,"length");
 let A=C.map(x=>32+x);A.push(...Z);
 for(let q=2;q<Q;q++)for(let x of V)A.push(32*q+x);
 assert(A.length===n&&new Set(A).size===n&&A.every(x=>x>0&&x<2**(m+3)),"columns");
 return {A,bits:m+3};
}
function masks(n,q){let M=[0];for(let i=0;i<n;i++)M.push(1<<i);for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)M.push((1<<i)|(1<<j));return M}
function verify(n){
 let {A,bits}=code(n),freq=new Map();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let z=A[i]^A[j];freq.set(z,(freq.get(z)||0)+1)}
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){assert(freq.get(A[i]^A[j])===1,"pair");S.pairUniquenessChecks++}
 function rec(support,start,synd){
  if(support.length&&(support.length<=3||support.length===4&&support.filter(i=>i<6).length>=2)){
   assert(synd!==0,"confusable");S.confusableSyndromeChecks++;
  }
  if(support.length===4)return;
  for(let i=start;i<n;i++)rec([...support,i],i+1,synd^A[i]);
 }rec([],0,0);
 S.lengths.push({n,bits,clique6:A.slice(0,6),ordinaryExample:A.slice(6,Math.min(n,12))});
 if(n===8){
  let syndrome=w=>{let z=0;for(let i=0;i<n;i++)if(w>>i&1)z^=A[i];return z};
  decode(n,5,syndrome);decode(n,6,syndrome);
 }
}
function decode(n,q,receipt){
 for(let mask of masks(n,q)){
  let errors=[0,...Array.from({length:n},(_,i)=>1<<i).filter(e=>!(mask&e))],M=new Map();
  for(let w=0;w<(1<<n);w++)for(let e of errors){
   let key=((w&~mask)^e)+":"+receipt(w);assert(!M.has(key)||M.get(key)===w,"collision");M.set(key,w);S.decoderChecks++;
  }
 }
}
for(let n of [8,16,32,64])verify(n);
const base=[0,1,2,4,8,16],DS=new Map();
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++){let z=[a,b,a^b].sort((x,y)=>x-y);DS.set(z.join(","),z)}
assert(DS.size===155,"subspaces");
for(let x=0;x<32;x++)if(!base.includes(x)){
 S.canonicalSevenCandidates++;let F=pairSet([...base,x]);
 if(F.size!==21)continue;
 S.sevenAffineSidonCases++;assert(pop(x)>=4,"normalization");
 for(let G of DS.values()){S.subspaceChecks++;if(G.every(v=>!F.has(v)))S.sevenSpareSubspaces++}
}
assert(S.sevenAffineSidonCases===6&&S.sevenSpareSubspaces===0,"restricted obstruction");
let K=[0,31,231,31^231];assert(K.slice(1).every(w=>pop(w)>=5),"distance5");
let labels=Array.from({length:256},(_,i)=>Math.min(...K.map(k=>i^k))),distinct=[...new Set(labels)];assert(distinct.length===64,"quotient width");
decode(8,7,w=>labels[w]);decode(8,8,w=>labels[w]);
S.smallFullDistanceWitness={n:8,clique:8,bits:6,kernel:K,minimumDistance:Math.min(...K.slice(1).map(pop)),cosets:distinct.length};
console.log(JSON.stringify(S,null,2));
