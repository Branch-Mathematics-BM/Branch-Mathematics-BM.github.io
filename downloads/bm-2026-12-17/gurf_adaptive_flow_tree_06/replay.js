'use strict';
const output=[];
for(const [k,m] of [[1,2],[1,4],[2,2],[2,3],[2,4],[2,5],[4,2],[4,3],[8,2]]){
 const q=[],N=k*m;
 const maskOf=f=>{let z=0;for(let x=0;x<N;x++)if(f(Math.floor(x/m),x%m))z|=1<<x;return z;};
 for(let stride=k/2;stride>=1;stride/=2)
  for(let i=0;i<k;i+=stride)q.push(maskOf(g=>g>=i&&g<i+stride));
 for(let g=0;g<k;g++)for(let j=0;j<m;j++)q.push(maskOf((a,b)=>a===g&&b===j));
 const ans=Array.from({length:N},(_,x)=>x%m===0?0:x+1), zero=maskOf((_,j)=>j===0);
 const solo=x=>!(x&(x-1)), memo=new Map();
 function optimal(x){
  if(!(x&~zero)||solo(x))return 0;
  if(memo.has(x))return memo.get(x);
  let v=N;
  for(const a of q){const t=x&a;if(t&&t!==x)v=Math.min(v,1+Math.max(optimal(t),optimal(x^t)));}
  memo.set(x,v);return v;
 }
 const adaptive=optimal((1<<N)-1);
 let fixed=null,enumerated=0;
 if(q.length<=20){
  const diffs=new Set();
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(ans[i]!==ans[j]){
   let d=0;q.forEach((t,b)=>{if(((t>>i)^(t>>j))&1)d|=1<<b;});diffs.add(d);
  }
  const d=[...diffs];
  fixed=q.length;
  for(let t=0;t<1<<q.length;t++){
   enumerated++;
   if(!d.every(x=>x&t))continue;
   let p=t,c=0;while(p){p&=p-1;c++;}
   fixed=Math.min(fixed,c);
  }
 }
 if(adaptive!==Math.log2(k)+m-1||(fixed!==null&&fixed!==k*(m-1)))throw Error('mismatch');
 output.push({k,m,worlds:N,edges:q.length,adaptive,adaptiveStates:memo.size,fixed,enumeratedFixedSubsets:enumerated});
}
console.log(JSON.stringify(output,null,2));
