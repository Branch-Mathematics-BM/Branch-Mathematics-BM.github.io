"use strict";
function counts(x,k,t,b){
 let a=0,c=0,j=0;
 for(const v of x){const y=v<0?(b>>j++)&1:Number(v<=t);a=y?a+1:0;c+=Number(a===k);}
 return c;
}
function holes(xs){const a=[...new Set(xs)].sort((x,y)=>x-y);return a.reduce((z,x,i)=>i?Math.max(z,x-a[i-1]-1):z,0);}
let series=0,rangeChecks=0,pairedChecks=0,tighter=0,tightPositive=0;
for(let n=1;n<=7;n++)for(let v=0;v<4**n;v++){
 let z=v;const x=Array.from({length:n},()=>{const a=(z&3)-1;z>>=2;return a;});
 const slot=[0,1,2].map(a=>x.filter(v=>v===a).length);
 const blocks=[0,1,2].map(a=>x.filter((v,i)=>v===a&&x[i-1]!==a).length);
 for(let k=1;k<=n+1;k++){
  const all=Array.from({length:4},()=>new Set());
  for(let b=0;b<2**x.filter(v=>v<0).length;b++){
   const a=[-1,0,1,2].map(t=>counts(x,k,t,b));
   a.forEach((c,i)=>{all[i].add(c);
    if(i){if(Math.abs(c-a[i-1])>blocks[i-1])throw Error("paired");pairedChecks++;}
   });
  }
  for(let l=0;l<4;l++)for(let r=l;r<4;r++){
   const g=holes(all.slice(l,r+1).flatMap(a=>[...a]));
   const fine=Math.max(0,...blocks.slice(l,r).map(x=>x-1));
   const crude=Math.max(0,...slot.slice(l,r).map(x=>x-1));
   if(g>fine||fine>crude)throw Error("gap");
   rangeChecks++;tighter+=Number(fine<crude);tightPositive+=Number(fine>0&&g===fine);
  }
 }
 series++;
}
const example={x:[0,0,0,1,0,0,0],cutoff:[-1,0],k:2,tiedSlots:6,tiedBlocks:2,answers:[0,2],oldHoleBound:5,newHoleBound:1};
if(counts(example.x,2,-1,0)!==0||counts(example.x,2,0,0)!==2)throw Error("example");
console.log(JSON.stringify({series,pairedChecks,rangeChecks,tighter,tightPositive,example},null,2));
