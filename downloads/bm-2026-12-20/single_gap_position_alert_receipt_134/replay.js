"use strict";
const M=(k,H,d)=>{
 const h=Math.max(0,k-H-1),m=k-h+1;
 let count=m;
 if(d){const u=Math.max(0,Math.min(d,k)-1-h);for(let a=0;a<=u;a++)count+=m-1-a;}
 return count;
};
function prefixes(n,d){
 const words=new Set();
 for(let v=0;v<2**n;v++){
  const p=v.toString(2).padStart(n,"0");words.add(p);
  for(let j=n-d;j<n;j++)words.add(p.slice(0,j)+"?"+p.slice(j+1));
 }
 return words;
}
let contracts=0,historyProbes=0,answers=0,cutCount=0;const examples=[];
for(let k=1;k<=8;k++)for(const n of [k,k+1])for(let d=0;d<=n;d++){
 const pp=prefixes(n,d),target="1".repeat(k);
 for(let H=0;H<=k+1;H++){
  const signature=new Set(),mapping=new Map(),reverse=new Map(),h=Math.max(0,k-H-1);
  for(const p of pp){
   const lo=p.replace("?","0"),hi=p.replace("?","1");
   const s=w=>w.includes(target)?k:w.match(/1*$/)[0].length;
   const key=[Math.max(0,s(lo)-h),Math.max(0,s(hi)-h)].join("/");
   let result="";
   for(let j=0;j<=H;j++){
    const suffix="1".repeat(j)+"0".repeat(H-j);
    result+= (lo+suffix).includes(target)?"Y":(hi+suffix).includes(target)?"?":"N";
    answers++;
   }
   if(mapping.has(key)&&mapping.get(key)!==result||reverse.has(result)&&reverse.get(result)!==key)throw Error("class");
   mapping.set(key,result);reverse.set(result,key);signature.add(result);historyProbes++;
  }
  const expected=M(k,H,d);
  if(signature.size!==expected)throw Error("count "+[k,n,d,H,signature.size,expected]);
  contracts++;if(expected<M(k,H,k))cutCount++;
  if(n===k&&k===7&&[0,1,3,7].includes(d)&&[2,7].includes(H))examples.push({k,d,H,count:expected,bits:Math.ceil(Math.log2(expected))});
 }
}
console.log(JSON.stringify({contracts,historyProbes,answers,cutCount,examples}));
