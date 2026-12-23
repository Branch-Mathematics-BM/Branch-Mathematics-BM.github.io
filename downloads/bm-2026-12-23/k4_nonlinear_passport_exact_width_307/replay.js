// Run 307: nonlinear lower bound for clique erasures and one visible error.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S={localCandidates:0,localMax:0,compatiblePairChecks:0,localRadiusChecks:0,cliqueSearchCalls:0,exactMaxima:[],lengths:[],syndromeChecks:0,decoderChecks:0,ballCounts:0};
function independentMax(n,ok){
 let P=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(ok),best=[0];
 function rec(R,A){
  S.cliqueSearchCalls++;if(R.length>best.length)best=R.slice();
  if(R.length+A.length<=best.length)return;
  for(let i=0;i<A.length;i++){
   if(R.length+A.length-i<=best.length)break;
   let v=A[i];rec([...R,v],A.slice(i+1).filter(w=>ok(v^w)));
  }
 }rec([0],P);return best;
}
let A4=independentMax(4,d=>pop(d)>=3);S.localMax=A4.length;assert(A4.length===2,"A(4,3)");
for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)if(pop(a^b)>=3)for(let c=b+1;c<16;c++){
 S.localCandidates++;assert(pop(a^c)<3||pop(b^c)<3,"no triple");
}
function compatibility(n,q,d){return pop(d)>=5||pop(d)===4&&pop(d&((1<<q)-1))<=1}
function masks(n,q){let M=[0];for(let i=0;i<n;i++)M.push(1<<i);for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)M.push((1<<i)|(1<<j));return M}
for(let n=4;n<=10;n++)for(let q=3;q<=Math.min(n,6);q++){
 let M=masks(n,q);
 for(let d=1;d<(1<<n);d++){
  let ok=M.every(m=>pop(d&~m)>2);
  assert(ok===compatibility(n,q,d),"confusability");S.compatiblePairChecks++;
  if(ok&&pop(d>>q)<=2){assert(pop(d&((1<<q)-1))>=3,"suffix radius label separation");S.localRadiusChecks++}
 }
}
for(let [n,q] of [[6,3],[6,4],[7,3],[7,4],[8,3],[8,4],[9,4]]){
 let best=independentMax(n,d=>compatibility(n,q,d));
 let r=n-q,B=Array(1<<r).fill(0);
 for(let word of best)for(let y=0;y<(1<<r);y++)if(pop((word>>q)^y)<=1){B[y]++;S.ballCounts++}
 if(q===4)assert(Math.max(...B)<=2&&B.reduce((s,x)=>s+x,0)===best.length*(r+1),"ball bound");
 S.exactMaxima.push({n,q,max:best.length,words:best,maxSuffixBall:Math.max(...B)});
}
assert(S.exactMaxima.find(x=>x.n===8&&x.q===4).max===4,"n8 exact");
function triangle(n){
 let m=Math.ceil(Math.log2(n)),N=2**m,cols=[5,6,7];
 for(let q=2;cols.length<n&&q<N;q++)cols.push(q*4+1);
 assert(cols.length===n,"triangle capacity");return {cols,bits:m+2};
}
function k4(n){
 let {cols,bits}=triangle(n-1);return {cols:[...cols.slice(0,3),2**bits,...cols.slice(3)],bits:bits+1}
}
function verify(n){
 let m=Math.log2(n),{cols,bits}=k4(n);
 assert(bits===m+3,"upper bits");
 // Enumerate all confusable differences by support; no n-bit host limit.
 function rec(support,start,synd){
  if(support.length){
   let clique=support.filter(i=>i<4).length;
   if(support.length<=3||support.length===4&&clique>=2){assert(synd!==0,"syndrome");S.syndromeChecks++}
  }
  if(support.length===4)return;
  for(let i=start;i<n;i++)rec([...support,i],i+1,synd^cols[i]);
 }rec([],0,0);
 let bound=2n**BigInt(n-3)/BigInt(n-3),target=2n**BigInt(n-m-2);
 assert(bound<target,"general lower");
 S.lengths.push({n,receiptBits:bits,nonlinearClassUpper:String(bound),classNeededAtOneLessBit:String(target)});
 if(n===8)for(let mask of masks(n,4)){
  let errors=[0,...Array.from({length:n},(_,i)=>1<<i).filter(x=>!(x&mask))],map=new Map();
  for(let w=0;w<(1<<n);w++){
   let syndrome=0;for(let i=0;i<n;i++)if(w>>i&1)syndrome^=cols[i];
   for(let e of errors){let key=((w&~mask)^e)*2**bits+syndrome;
    assert(!map.has(key)||map.get(key)===w,"decoding");map.set(key,w);S.decoderChecks++}
  }
 }
}
for(let n of [8,16,32,64])verify(n);
console.log(JSON.stringify(S,null,2));
