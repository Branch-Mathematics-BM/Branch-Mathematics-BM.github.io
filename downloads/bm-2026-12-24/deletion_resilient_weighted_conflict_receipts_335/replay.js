// Run 335: weighted deletion-resilient conflict receipts.
const P=257,mod=x=>(x%P+P)%P,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const inv=Array(P).fill(0);for(let a=1;a<P;a++)for(let b=1;b<P;b++)if(a*b%P===1){inv[a]=b;break;}
const comb=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pc(i)===k);
const bits=m=>{const a=[];for(let i=0;m;m>>>=1,i++)if(m&1)a.push(i);return a;};
const compare=(a,b)=>a.w-b.w||a.mask-b.mask;
const best=(F,D)=>{let b=null;for(const e of F)if(!(e.mask&D)&&(!b||compare(e,b)<0))b=e;return b?b.mask:0;};
function factory(n,h,d){
 const K=h+d,coords=comb(K,h),cache=new Map();
 function vector(mask){
  if(cache.has(mask))return cache.get(mask).slice();
  const ids=bits(mask);while(ids.length<h)ids.push(n+ids.length-pc(mask));
  let w=new Array(1<<K).fill(0);w[0]=1;
  for(const id of ids){
   const col=[1];for(let j=1;j<K;j++)col.push(col[j-1]*(id+1)%P);
   const next=new Array(1<<K).fill(0);
   for(let m=0;m<w.length;m++)if(w[m])for(let j=0;j<K;j++)if(!(m&(1<<j))){
    const q=m|1<<j;
    next[q]=mod(next[q]+w[m]*col[j]*(pc(m>>>(j+1))%2?-1:1));
   }
   w=next;
  }
  const v=coords.map(m=>w[m]);cache.set(mask,v);return v.slice();
 }
 function reduce(F){
  const B=[],keep=[];
  for(const e of F.slice().sort(compare)){
   const v=vector(e.mask);
   for(const [j,b] of B){const f=v[j];if(f)for(let i=0;i<v.length;i++)v[i]=mod(v[i]-f*b[i]);}
   const j=v.findIndex(x=>x!==0);
   if(j>=0){const f=inv[v[j]];for(let i=0;i<v.length;i++)v[i]=v[i]*f%P;B.push([j,v]);keep.push(e);}
   if(B.length===coords.length)break;
  }
  return keep;
 }
 return {reduce,dimension:coords.length};
}
let state=335;function rand(){return (state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32;}
let families=0,queries=0,mergeQueries=0,naiveErrors=0,firstOneErrors=0,largestRaw=0,largestReceipt=0,strictCompression=0,largestSavings=0,example=null;
function verify(n,h,d,F,engine){
 const G=engine.reduce(F),parts=[[],[],[]];F.forEach((e,i)=>parts[i%3].push(e));
 const reps=parts.map(p=>engine.reduce(p)),M=engine.reduce(reps.flat()),N=engine.reduce([...engine.reduce([...reps[0],...reps[1]]),...reps[2]]);
 const cheap=F.slice().sort(compare).slice(0,engine.dimension);
 if(G.length>engine.dimension||M.length>engine.dimension||N.length>engine.dimension)throw Error("width");
 families++;largestRaw=Math.max(largestRaw,F.length);largestReceipt=Math.max(largestReceipt,G.length);
 if(G.length<F.length)strictCompression++;largestSavings=Math.max(largestSavings,F.length-G.length);
 for(let D=0;D<1<<n;D++)if(pc(D)<=d){
  const exact=best(F,D),got=best(G,D);
  if(exact!==got)throw Error("weighted mismatch");
  queries++;
  if(best(M,D)!==exact||best(N,D)!==exact)throw Error("merge mismatch");mergeQueries+=2;
  if(best(cheap,D)!==exact){naiveErrors++;if(!example)example={n,h,d,dimension:engine.dimension,F,receipt:G,first:cheap,D,expected:exact};}
  if(best(cheap.slice(0,1),D)!==exact)firstOneErrors++;
 }
}
for(let d=0;d<=3;d++){
 const n=5,h=2,E=comb(n,h),engine=factory(n,h,d);
 for(let f=0;f<1<<E.length;f++){
  const F=E.filter((_,i)=>f>>i&1).map((mask,i)=>({mask,w:(mask*17+i*11)%13}));
  verify(n,h,d,F,engine);
 }
}
for(let h=1;h<=4;h++)for(let d=0;d<=3;d++){
 const n=10,engine=factory(n,h,d),universe=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(m=>pc(m)<=h);
 for(let t=0;t<100;t++){
  const p=(t+1)/101,F=universe.filter(m=>rand()<p).map(mask=>({mask,w:Math.floor(rand()*30)}));
  verify(n,h,d,F,engine);
 }
}
// Sharp cardinality: all h-subsets of h+d elements have unique deletion complements.
let sharp=0,sharpQueries=0,sharpExamples=[];
for(let h=1;h<=4;h++)for(let d=0;d<=3;d++){
 const n=h+d,F=comb(n,h).map(mask=>({mask,w:1})),engine=factory(n,h,d),G=engine.reduce(F);
 if(G.length!==F.length||G.length!==engine.dimension)throw Error("sharp");
 for(const e of F){const D=((1<<n)-1)^e.mask;if(best(F,D)!==e.mask||best(G.filter(x=>x.mask!==e.mask),D)!==0)throw Error("unique complement");sharpQueries++;}
 sharp++;sharpExamples.push({h,d,required:G.length});
}
console.log(JSON.stringify({families,queries,mergeQueries,naiveErrors,firstOneErrors,largestRaw,largestReceipt,strictCompression,largestSavings,example,sharp,sharpQueries,sharpExamples},null,2));
