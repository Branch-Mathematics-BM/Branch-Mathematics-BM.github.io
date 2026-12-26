// Exact integrated vs separated binary receipt coding.
// Standalone Node or ECMAScript; --full includes per-subset and per-channel rows.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
const range=n=>Array.from({length:n},(_,i)=>i);
function assert(b,msg){if(!b)throw Error(msg)}
function gens(m){let u=(1<<m)-1;return [u,...range(m).map(i=>u^(1<<i))]}
function critical(m){return ((1<<(m+1))-1)^(m%2?1:0)}
// independent solve scalar linear functional t·g=1: eliminate augmented rows.
function functional(m,G){let pivot=new Map();for(let g of G){let row=g|(1<<m);while(row&((1<<m)-1)){let k=31-Math.clz32(row&((1<<m)-1));if(pivot.has(k))row^=pivot.get(k);else{pivot.set(k,row);break}}if(row===(1<<m))return null}
 let t=0;for(let k=0;k<m;k++)if(pivot.has(k)){let r=pivot.get(k);if(((r>>m)&1)!==(pc(r&t)%2))t|=1<<k}return t}
function graphBipartite(m,G){const c=new Int8Array(1<<m);c.fill(-1);let count=0;for(let x=0;x<c.length;x++)if(c[x]<0){c[x]=0;const q=[x];for(let j=0;j<q.length;j++){let a=q[j];for(let v of G){count++;let b=a^v;if(c[b]<0){c[b]=1-c[a];q.push(b)}else if(c[b]===c[a])return [false,count]}}}return [true,count]}
function oddCycle(m,G){let set=new Set([0]),x=0;for(let i=0;i<G.length;i++){x^=G[i];if(i+1<G.length){assert(!set.has(x),"cycle repeated");set.add(x)}}assert(x===0&&G.length%2===1,"not odd cycle");return [...set,0]}
let counts={receiverCatalogues:0,nonemptyCatalogues:0,criticalCatalogues:0,functionalChecks:0,graphBipartiteChecks:0,graphEdgeVisits:0,relationChecks:0,cycleEdges:0,cleanProjectionChecks:0,jointDistanceChecks:0,separateCodePairs:0,threeCodewordPairs:0,errorBallPairChecks:0,decoderMessages:0,actualPayloads:0};
let catalogue=[],subsetRows=[],channels=[],cycleRows=[],coding=[];
for(let m=2;m<=14;m++){
 let d=m-1,G=gens(m),C=critical(m),N=1<<(m+1),non=0;for(let subset=0;subset<N;subset++){
  let H=G.filter((_,i)=>subset&(1<<i));let inconsistent=(subset&C)===C;let f=functional(m,H);assert((f===null)===inconsistent,"functional vs relation");
  if(f!==null)for(let g of H){assert(pc(f&g)%2===1,"functional value");counts.functionalChecks++}
  let xor=H.reduce((a,b)=>a^b,0);assert((xor===0)===(subset===0||subset===C),"unique relation");counts.relationChecks++;
  if(m<=8){let [ok,visits]=graphBipartite(m,H);assert(ok===!inconsistent,"BFS");counts.graphBipartiteChecks++;counts.graphEdgeVisits+=visits}
  for(let v of H){assert((v&3)!==0,"clean projection");assert(pc(v)>=d,"joint distance");counts.cleanProjectionChecks++;counts.jointDistanceChecks++}
  let joint=H.length?(inconsistent?d+1:d):0,separate=H.length?(inconsistent?Math.ceil(3*d/2):d):0;
  counts.receiverCatalogues++;if(H.length)counts.nonemptyCatalogues++;if(inconsistent){counts.criticalCatalogues++;non++}
  if(full)subsetRows.push([m,subset,f,joint,separate])
 }
 assert(non===(m%2?2:1),"critical family size");let cycle=oddCycle(m,G.filter((_,i)=>C&(1<<i)));counts.cycleEdges+=cycle.length-1;cycleRows.push({m,generatorMask:C,cycle});
 catalogue.push({m,d,catalogues:N,nonbipartite:non,largestGain:Math.ceil(3*d/2)-m});
}
for(let d=1;d<=64;d++){let k=Math.floor(d/2),codes=range(4).map(x=>{let a=x&1,b=(x>>1)&1;return [...range(k).flatMap(()=>[a,b,a^b]),...(d%2?[a,b]:[])]});
 let L=codes[0].length;assert(L===Math.ceil(3*d/2),"separate length");let min=Infinity;
 for(let x=0;x<4;x++)for(let y=0;y<x;y++){let dist=codes[x].reduce((a,v,i)=>a+(v!==codes[y][i]?1:0),0);assert(dist>=d,"separate distance");min=Math.min(min,dist);counts.separateCodePairs++}
 assert(min===d,"tight code");
 // Independent brute force: translate one codeword to 0, find the other two.
 let witness=null,shorter=0;if(d<=8){for(let l=Math.max(0,d);l<=L;l++){let words=range(1<<l).filter(x=>pc(x)>=d),found=null;for(let a=0;a<words.length&&!found;a++)for(let b=0;b<a;b++){counts.threeCodewordPairs++;if(pc(words[a]^words[b])>=d){found=[0,words[a],words[b]];break}}if(l<L){assert(found===null,"short separate code");shorter++}else{assert(found!==null,"no separate witness");witness=found}}}coding.push({d,L,min,shorter,witness});
}
// A received word is (known erasure mask, surviving bits). Directly enumerate
// all error masks and compare translated balls against the claimed distance boundary.
for(let m=2;m<=8;m++){
 let size=1<<m,u=size-1,G=gens(m);
 for(let t=0;t<=Math.floor(m/2);t++)for(let e=0;e<=m-2*t;e++){
  let direct=new Uint8Array(size),received=0;
  for(let E=0;E<size;E++)if(pc(E)<=e){let keep=u^E,errors=range(size).filter(f=>(f&E)===0&&pc(f)<=t);
   // Direct intersection from two possible errors after puncturing.
   let observed=new Set(errors);
   let possible=range(size).filter(v=>(v&E)===0&&errors.some(f=>observed.has(f^v)));
   for(let v of possible)for(let a=E;;a=(a-1)&E){direct[v|a]=1;if(a===0)break}
   // Independent explicit decoder in the exact-budget regime for full catalogue.
   if(2*t+e===m-2){for(let g of G)for(let f of errors){
    let actual=f,dist0=pc(actual),dist1=pc(actual^(g&keep));assert(dist0<=t&&dist1>t,"decoder candidate");counts.decoderMessages++;
    if(m<=5)for(let x=0;x<size;x++){let z=(x&keep)^f;assert(pc(z^(x&keep))<=t&&pc(z^((x^g)&keep))>t,"actual decode");counts.actualPayloads++}
   }}
   received+=errors.length;
  }
  for(let v=0;v<size;v++){assert(!!direct[v]===(pc(v)<=2*t+e),"direct ball intersection");counts.errorBallPairChecks++}
  channels.push({m,t,e,receivedPerPayload:received,overlapDisplacements:direct.reduce((a,x)=>a+x,0)});
 }
}
console.log(JSON.stringify({counts,catalogue,cycleRows,coding:coding.filter(x=>x.d<=12||[16,32,64].includes(x.d)),channels:channels.filter(x=>2*x.t+x.e===x.m-2),...(full?{subsetRows,coding,channels}: {})},null,2));
