"use strict";
let seed=3622412;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const bit=i=>1<<i;
function span(rows,m,d,mask,initial=[0]){
  const pow=Array.from({length:d},(_,i)=>m**i), N=m**d;
  function add(a,b){let c=0;for(let i=0;i<d;i++)c+=((Math.floor(a/pow[i])+Math.floor(b/pow[i]))%m)*pow[i];return c}
  function enc(v){return v.reduce((s,x,i)=>s+((x%m+m)%m)*pow[i],0)}
  let arr=initial.slice(),seen=new Uint8Array(N);for(const x of arr)seen[x]=1;
  for(let j=0;j<rows.length;j++)if(mask&bit(j)){
    const a=enc(rows[j]);if(seen[a])continue;
    for(let k=0;k<arr.length;k++){const b=add(arr[k],a);if(!seen[b]){seen[b]=1;arr.push(b)}}
  }
  return arr;
}
function mi(n,A,B){
  let I=0,steps=0,swaps=0,queries=0;
  const a=s=>{queries++;return A(s)},b=s=>{queries++;return B(s)};
  while(true){
    let pred=Array(n).fill(-2),Q=[],end=-1;
    for(let y=0;y<n;y++)if(!(I&bit(y))&&a(I|bit(y))){pred[y]=-1;Q.push(y)}
    for(let h=0;h<Q.length;h++){
      let v=Q[h];
      if(!(I&bit(v))&&b(I|bit(v))){end=v;break}
      for(let w=0;w<n;w++)if(pred[w]===-2&&!!(I&bit(v))!==!!(I&bit(w))){
        const J=I^bit(v)^bit(w);
        if((I&bit(v)?a(J):b(J))){pred[w]=v;Q.push(w)}
      }
    }
    if(end<0)return {I,steps,swaps,queries,reachable:pred.reduce((s,x,i)=>x!==-2?s|bit(i):s,0)};
    let J=I,len=0;
    for(let v=end;v>=0;v=pred[v]){J^=bit(v);len++}
    if(!A(J)||!B(J)||pop(J)!==pop(I)+1)throw Error("bad augment");
    I=J;steps++;if(len>1)swaps++;
  }
}
function extend(n,I,A){for(let i=0;i<n;i++)if(!(I&bit(i))&&A(I|bit(i)))I|=bit(i);return I}
let trace=[];
let counts={rankCertificates:0,systems:0,subsets:0,primeSpans:0,quotientIndependenceChecks:0,augmentations:0,nontrivialAugmentations:0,oracleCalls:0,greedyFailures:0,separateBasisStrict:0,naiveAmbientFailures:0,rows:0,optimalRows:0,separateRows:0},examples={};
function check(rows,p,a,q,b){
  let n=rows.length,d=rows[0].length,F=(1<<n)-1,m=p**a,k=q**b;
  let full=[span(rows,m,d,F),span(rows,k,d,F)];
  let H=[span(rows.map(v=>v.map(x=>p*x)),m,d,F),span(rows.map(v=>v.map(x=>q*x)),k,d,F)];
  let prime=[p,q],mod=[m,k],ind=[new Uint8Array(F+1),new Uint8Array(F+1)],size=[[],[]],ambient=[[],[]],best=n,maskbest=F,common=0;
  for(let s=0;s<=F;s++){
    for(let j=0;j<2;j++){
      size[j][s]=span(rows,mod[j],d,s).length;
      let z=span(rows,mod[j],d,s,H[j]).length;
      const independent=z===H[j].length*prime[j]**pop(s);
      ind[j][s]=+independent;
      if((z===full[j].length)!==(size[j][s]===full[j].length))throw Error("Nakayama");
      ambient[j][s]=span(rows,prime[j],d,s).length;
      counts.primeSpans++;counts.quotientIndependenceChecks++;
    }
    if(ind[0][s]&&ind[1][s])common=Math.max(common,pop(s));
    if(size[0][s]===full[0].length&&size[1][s]===full[1].length&&pop(s)<best){best=pop(s);maskbest=s}
    counts.subsets++;
  }
  const A=s=>!!ind[0][s],B=s=>!!ind[1][s];
  let ans=mi(n,A,B),I=ans.I,P=extend(n,I,A),Q=extend(n,I,B),R=P|Q;
  if(pop(I)!==common||pop(R)!==best||size[0][R]!==full[0].length||size[1][R]!==full[1].length||pop(P&Q)!==common)throw Error("minimum");
  const restrictedRank=(s,test)=>{let T=0;for(let i=0;i<n;i++)if((s&bit(i))&&test(T|bit(i)))T|=bit(i);return pop(T)};
  const rank1=restrictedRank(F^ans.reachable,A),rank2=restrictedRank(ans.reachable,B);
  if(rank1+rank2!==common)throw Error("dual rank certificate");
  counts.rankCertificates++;
  let sep=extend(n,0,A)|extend(n,0,B);
  let G=0;for(let i=0;i<n;i++)if(A(G|bit(i))&&B(G|bit(i)))G|=bit(i);
  if(pop(G)<common){counts.greedyFailures++;if(!examples.greedy)examples.greedy={rows,p,a,q,b,greedyCommon:G,maxCommon:I,optimal:R,best};}
  if(pop(sep)>best){counts.separateBasisStrict++;if(!examples.separate)examples.separate={rows,p,a,q,b,separate:sep,optimal:R,best};}
  let amb=F;
  for(let i=0;i<n;i++){let t=amb^bit(i);if(ambient[0][t]===ambient[0][F]&&ambient[1][t]===ambient[1][F])amb=t}
  if(size[0][amb]!==full[0].length||size[1][amb]!==full[1].length){counts.naiveAmbientFailures++;if(!examples.ambient)examples.ambient={rows,p,a,q,b,ambient:amb,optimal:R,best};}
  trace.push({rows,p,a,q,b,fullSizes:full.map(x=>x.length),pMultipleSizes:H.map(x=>x.length),common:I,primeBases:[P,Q],optimal:R,brute:maskbest,independentSeparate:sep,greedyCommon:G,ambient:amb,certificate:{reachable:ans.reachable,rank1,rank2}});
  counts.systems++;counts.rows+=n;counts.optimalRows+=best;counts.separateRows+=pop(sep);counts.augmentations+=ans.steps;counts.nontrivialAugmentations+=ans.swaps;counts.oracleCalls+=ans.queries;
}
check([[2],[3]],2,2,3,2);
check([[3,2],[3,4],[6,2]],2,1,3,1);
for(let t=0;t<500;t++){
 let p=2,q=t%4===0?5:3,a=1+(t%3!==0),b=1+(t%5===0),d=1+(t%6!==0),n=3+rnd(6),m=p**a,k=q**b;
 let rows=Array.from({length:n},()=>Array.from({length:d},()=>rnd(2*m*k+1)-m*k));
 if(t%4===1)rows=rows.map(v=>v.map(x=>p*x));
 if(t%4===2)rows=rows.map(v=>v.map(x=>q*x));
 if(t%7===0)rows[n-1]=rows[0].slice();
 if(t%11===0)rows[0]=Array(d).fill(0);
 check(rows,p,a,q,b);
}
// Three-prime obstruction: each row uses one unit vector in each projection.
const triples=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]],pr=[2,3,5];
let rows=triples.map(t=>[0,1].map(j=>{for(let z=0;z<30;z++)if(pr.every((p,i)=>z%p===+(t[i]===j)))return z;throw Error("CRT")}));
let three=[];for(let mask=1;mask<8;mask++){
 let best=4,witness=15;for(let s=0;s<16;s++)if(pr.every((p,j)=>!(mask&bit(j))||span(rows,p,2,s).length===p*p)&&pop(s)<best){best=pop(s);witness=s}
 three.push({primeMask:mask,best,witness});
}
if(three.some(x=>x.best!==(x.primeMask===7?3:2)))throw Error("three prime witness");
const result={counts,examples,threePrime:{triples,rows,results:three}};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.trace=trace;
console.log(JSON.stringify(result,null,2));
