// Run 309: projected-neighborhood bound for nonclique erasure graphs.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const E=[];for(let i=0;i<5;i++){E.push([i,(i+1)%5]);E.push([i,5])}
const F=new Set([...Array.from({length:6},(_,i)=>1<<i),...E.map(([i,j])=>(1<<i)|(1<<j))]);
const S={localSearchCalls:0,layer0Cases:0,layer1SearchCalls:0,localMaximum:0,layerMaximum:0,localBoundChecks:0,wheelCliqueChecks:0,threeColorSearches:0,edgeDeletionColorings:0,smallClassSearchCalls:0,n8Maximum:0,decoderChecks:0,lengths:[],examples:[]};
function search(n,ok,statsKey){
 let best=[0],P=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(ok);
 function rec(R,A){
  S[statsKey]++;if(R.length>best.length)best=R.slice();if(R.length+A.length<=best.length)return;
  for(let i=0;i<A.length;i++){
   if(R.length+A.length-i<=best.length)break;
   let v=A[i];rec([...R,v],A.slice(i+1).filter(w=>ok(v^w)))
  }
 }rec([0],P);return best;
}
let C=search(6,d=>!F.has(d),"localSearchCalls");S.localMaximum=C.length;
// Independent two-layer decomposition over the five rim bits.
let rimF=new Set([...Array.from({length:5},(_,i)=>1<<i),...Array.from({length:5},(_,i)=>(1<<i)|(1<<((i+1)%5)))]);
let rimOK=d=>!rimF.has(d),layerBest=0;
function layer1(A){
 let allowed=Array.from({length:32},(_,i)=>i).filter(x=>A.every(y=>pop(x^y)>=2));
 function go(B,P){
  S.layer1SearchCalls++;layerBest=Math.max(layerBest,A.length+B.length);
  if(A.length+B.length+P.length<=layerBest)return;
  for(let i=0;i<P.length;i++){
   if(A.length+B.length+P.length-i<=layerBest)break;
   let v=P[i];go([...B,v],P.slice(i+1).filter(w=>rimOK(v^w)))
  }
 }go([],allowed);
}
function layer0(A,P){
 S.layer0Cases++;layer1(A);
 for(let i=0;i<P.length;i++){let v=P[i];layer0([...A,v],P.slice(i+1).filter(w=>rimOK(v^w)))}
}layer0([0],Array.from({length:31},(_,i)=>i+1).filter(rimOK));
S.layerMaximum=layerBest;assert(C.length===10&&layerBest===10,"local max");
for(let mask=0;mask<64;mask++)if(pop(mask)===4){
 let vs=Array.from({length:6},(_,i)=>i).filter(i=>mask>>i&1);
 assert(vs.some((a,i)=>vs.slice(i+1).some(b=>!E.some(([x,y])=>x===a&&y===b||x===b&&y===a))),"K4 free");
 S.wheelCliqueChecks++;
}
function color(edges){
 let witness=null;
 function rec(a){if(witness)return;if(a.length===6){S.threeColorSearches++;if(edges.every(([i,j])=>a[i]!==a[j]))witness=a;return}for(let c=0;c<3;c++)rec([...a,c])}
 rec([]);return witness;
}
assert(!color(E),"4-chromatic wheel");
for(let i=0;i<E.length;i++){
 let edges=E.filter((_,j)=>j!==i),c=color(edges);assert(c,"edge critical");
 let cols=c.map(x=>x+1),K=[];
 for(let w=0;w<64;w++){let z=0;for(let j=0;j<6;j++)if(w>>j&1)z^=cols[j];if(!z)K.push(w)}
 assert(K.length===16,"local code");S.edgeDeletionColorings++;
}
function comp(n,d){return pop(d)>=5||pop(d)===4&&!E.some(([a,b])=>(d&(1<<a))&&(d&(1<<b)))}
for(let n=6;n<=10;n++)for(let d=1;d<(1<<n);d++)if(comp(n,d)&&pop(d>>6)<=2){
 assert(!F.has(d&63)&&(d&63)!==0,"label restriction");S.localBoundChecks++;
}
let A=search(8,d=>comp(8,d),"smallClassSearchCalls");S.n8Maximum=A.length;assert(A.length===4,"n8 max");
for(let n of [8,16,32,64]){
 let m=Math.log2(n),need=2n**BigInt(n-m-2),bound=n===8?4n:10n*2n**BigInt(n-6)/BigInt(n-5);
 assert(bound<need,"width");S.lengths.push({n,exactReceiptBits:m+3,classUpper:String(bound),classNeededIfOneBitLess:String(need)});
}
let cols=[42,43,40,46,34,58,27,28],maskList=[0,...Array.from({length:8},(_,i)=>1<<i),...E.map(([i,j])=>(1<<i)|(1<<j))];
for(let mask of maskList){
 let errs=[0,...Array.from({length:8},(_,i)=>1<<i).filter(x=>!(x&mask))],seen=new Map();
 for(let w=0;w<256;w++){
  let z=0;for(let i=0;i<8;i++)if(w>>i&1)z^=cols[i];
  for(let e of errs){let key=((w&~mask)^e)*64+z;assert(!seen.has(key)||seen.get(key)===w,"decode");seen.set(key,w);S.decoderChecks++}
 }
}
S.examples.push({wheelEdges:E,localClass:C,n8Class:A});
console.log(JSON.stringify(S,null,2));
