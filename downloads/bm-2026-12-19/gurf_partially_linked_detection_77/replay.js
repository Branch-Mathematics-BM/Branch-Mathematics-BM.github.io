"use strict";
function fits(d, caps) {
  let load=0,j=0;
  for(const v of [...d].sort((a,b)=>b-a)){
    load+=v;j++;
    if(load>caps.reduce((z,c)=>z+Math.min(c,j),0))return false;
  }
  return true;
}
function bounds(base,c,k) {
  const a=[...base].sort((x,y)=>x-y),n=a.length;
  let lo,hi;
  for(let t=0;t<=n;t++){
    const small=a.slice(0,n-t),large=a.slice(n-t);
    if(lo===undefined&&small.every(x=>x<k)&&fits(c.map(x=>Math.max(0,x-t)),small.map(x=>k-1-x)))lo=t;
    if(fits(large.map(x=>Math.max(0,k-x)),c))hi=t;
  }
  return [lo,hi];
}
let matrices=0, fixtures=0,queries=0;
for(let n=1;n<=5;n++)for(let m=1;m<=4;m++)if(n*m<=12){
  for(let b=0;b<3**n;b++){
    let v=b;const a=Array.from({length:n},()=>{const z=v%3;v=Math.floor(v/3);return z;});
    const hist=new Map();
    for(let mask=0;mask<2**(n*m);mask++){
      const c=Array(m).fill(0),d=[...a];
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){const bit=(mask>>>(i*m+j))&1;c[j]+=bit;d[i]+=bit;}
      const key=c.join(",");
      if(!hist.has(key))hist.set(key,Array.from({length:m+2},()=>new Set()));
      hist.get(key).forEach((set,j)=>set.add(d.filter(x=>x>=j+1).length));
      matrices++;
    }
    for(const [key,sets] of hist){
      const c=key.split(",").map(Number);
      sets.forEach((set,j)=>{
        const [lo,hi]=bounds(a,c,j+1);
        if(set.size!==hi-lo+1)throw Error("length");
        for(let x=lo;x<=hi;x++)if(!set.has(x))throw Error("unattainable");
        queries++;
      });
      fixtures++;
    }
  }
}
const example={c:[1],k:2,compressedWithoutLinkage:bounds([0,0,0,0],[2,2,1],2),
  sameIndividuals:bounds([2,2,0,0],[1],2),disjointIndividuals:bounds([1,1,1,1],[1],2)};
if(JSON.stringify(example)!==JSON.stringify({c:[1],k:2,compressedWithoutLinkage:[1,2],sameIndividuals:[2,2],disjointIndividuals:[1,1]}))throw Error("example");
console.log(JSON.stringify({matrices,fixtures,queries,example},null,2));
