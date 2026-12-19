"use strict";
function possible(x,k,theta){
 const out=new Set(),m=x.filter(v=>v===-1).length;
 for(let b=0;b<2**m;b++){
  let run=0,count=0,j=0;
  for(const v of x){const y=v===-1?((b>>j++)&1):Number(v<=theta);run=y?run+1:0;count+=Number(run===k);}
  out.add(count);
 }
 return [...out].sort((a,b)=>a-b);
}
function maxHole(xs){return xs.reduce((g,v,i)=>i?Math.max(g,v-xs[i-1]-1):g,0);}
let series=0,steps=0,queries=0,withGaps=0,maxGap=0,completions=0;
for(let n=1;n<=7;n++)for(let v=0;v<4**n;v++){
 let z=v;const x=Array.from({length:n},()=>{const a=(z&3)-1;z>>=2;return a;});
 const ties=[0,1,2].map(a=>x.filter(y=>y===a).length);
 for(let k=1;k<=n+1;k++){
  const rows=[-1,0,1,2].map(t=>possible(x,k,t));
  const endpoints=rows.map(y=>{if(maxHole(y))throw Error("fixed cutoff gap");return [y[0],y.at(-1)];});
  steps+=rows.length;completions+=rows.length*2**x.filter(v=>v===-1).length;
  for(let a=0;a<=3;a++)for(let b=a;b<=3;b++){
   const brute=[...new Set(rows.slice(a,b+1).flat())].sort((x,y)=>x-y);
   const reconstructed=[...new Set(endpoints.slice(a,b+1).flatMap(([l,h])=>Array.from({length:h-l+1},(_,i)=>l+i)))].sort((x,y)=>x-y);
   const limit=Math.max(0,...ties.slice(a,b).map(y=>y-1)),g=maxHole(brute);
   if(JSON.stringify(brute)!==JSON.stringify(reconstructed)||g>limit)throw Error("union");
   withGaps+=Number(g>0);maxGap=Math.max(maxGap,g);queries++;
  }
 }
 series++;
}
const tight=Array.from({length:12},(_,j)=>{
 const m=j+1,x=Array.from({length:2*m-1},(_,i)=>i%2?1:0);
 const attained=[...new Set([...possible(x,1,-1),...possible(x,1,0)])];
 if(maxHole(attained)!==m-1)throw Error("sharpness");
 return {batch:m,attained,hole:maxHole(attained)};
});
console.log(JSON.stringify({series,steps,queries,completions,withGaps,maxGap,tight},null,2));
