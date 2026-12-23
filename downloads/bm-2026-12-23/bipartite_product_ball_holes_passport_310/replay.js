// Run 310: product balls and forced holes for complete-bipartite erasures.
const assert=(v,m)=>{if(!v)throw Error(m)};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S={differenceChecks:0,localHoleChecks:0,compatibilitySearchCalls:0,exactSmallClasses:[],countingChecks:0,syndromeChecks:0,decoderChecks:0,lengths:[]};
function allowed(a,b,d){
 let x=pop(d&((1<<a)-1)),y=pop(d>>a);
 return x+y>=5||(x+y===4&&(x===0||y===0));
}
function masks(a,b){let n=a+b,M=[0];for(let i=0;i<n;i++)M.push(1<<i);for(let i=0;i<a;i++)for(let j=0;j<b;j++)M.push((1<<i)|(1<<(a+j)));return M}
function search(a,b){
 let n=a+b,P=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(d=>allowed(a,b,d)),best=[0];
 function rec(R,A){
  S.compatibilitySearchCalls++;if(R.length>best.length)best=R.slice();if(R.length+A.length<=best.length)return;
  for(let i=0;i<A.length;i++){
   if(R.length+A.length-i<=best.length)break;
   let v=A[i];rec([...R,v],A.slice(i+1).filter(w=>allowed(a,b,w^v)))
  }
 }rec([0],P);return best;
}
function packing(a,b,C){
 let N=1<<(a+b),ball=Array(N).fill(0),ha=Array(N).fill(0),hb=Array(N).fill(0),mask=(1<<a)-1;
 for(let c of C)for(let y=0;y<N;y++){
  let x=pop((c^y)&mask),z=pop((c^y)>>a);
  if(x<=1&&z<=1)ball[y]++;
  if(x===2&&z===0)ha[y]++;
  if(x===0&&z===2)hb[y]++;
 }
 for(let y=0;y<N;y++){
  assert(ball[y]<=1&&!(ball[y]&&(ha[y]||hb[y]))&&!(ha[y]&&hb[y]),"disjoint");
  assert(ha[y]<=Math.floor(a/2)&&hb[y]<=Math.floor(b/2),"hole multiplicity");S.localHoleChecks++;
 }
 let bound=(a+1)*(b+1)+(a>1?a-(a%2===0?1:0):0)+(b>1?b-(b%2===0?1:0):0);
 assert(C.length*bound<=N,"packing");S.countingChecks++;
 return {a,b,max:C.length,words:C,packingBound:Math.floor(N/bound),ballVolume:(a+1)*(b+1),forcedHoleCoefficient:bound-(a+1)*(b+1)};
}
for(let a=2;a<=5;a++)for(let b=2;b<=5;b++){
 let n=a+b,M=masks(a,b);
 for(let d=1;d<(1<<n);d++){assert(allowed(a,b,d)===M.every(m=>pop(d&~m)>2),"mask equivalence");S.differenceChecks++}
}
for(let [a,b] of [[2,2],[2,3],[3,3],[3,4],[3,5],[4,4],[3,6]]){
 let C=search(a,b);S.exactSmallClasses.push(packing(a,b,C));
}
function code(p,q){
 let a=2**p-1,b=2**q-1,A=[];
 for(let i=1;i<=a;i++)A.push(1+(i<<1));
 for(let j=1;j<=b;j++)A.push(1+(j<<(p+1)));
 return {a,b,A,bits:p+q+1};
}
function verify(p,q){
 let {a,b,A,bits}=code(p,q),n=a+b;
 function rec(support,start,synd){
  if(support.length){
   let x=support.filter(i=>i<a).length,y=support.length-x;
   if(support.length<=3||(support.length===4&&x&&y)){assert(synd!==0,"syndrome");S.syndromeChecks++}
  }
  if(support.length===4)return;
  for(let i=start;i<n;i++)rec([...support,i],i+1,synd^A[i]);
 }rec([],0,0);
 let product=(a+1)*(b+1),coef=product+a+b;assert(coef>2**(bits-1)&&coef<=2**bits,"strict bit lower");
 S.lengths.push({p,q,a,b,bits,ballVolume:product,packingCoefficient:coef});
 if(n<=10){
  for(let mask of masks(a,b)){
   let E=[0,...Array.from({length:n},(_,i)=>1<<i).filter(e=>!(mask&e))],M=new Map();
   for(let w=0;w<(1<<n);w++){
    let z=0;for(let i=0;i<n;i++)if(w>>i&1)z^=A[i];
    for(let e of E){let k=((w&~mask)^e)*2**bits+z;assert(!M.has(k)||M.get(k)===w,"decode");M.set(k,w);S.decoderChecks++}
   }
  }
 }
}
for(let [p,q] of [[2,2],[2,3],[3,3],[2,4],[3,4],[4,4],[2,5]])verify(p,q);
console.log(JSON.stringify(S,null,2));
