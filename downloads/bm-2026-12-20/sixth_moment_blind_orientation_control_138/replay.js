"use strict";
const gens=[];
for(let i=0;i<3;i++)for(const s of [-1,1])gens.push({n:[0,1,2].map(j=>i===j?s:0),D:1,w:8});
for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])gens.push({n:[a,b,c],D:3,w:9});
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(a,b)=>{const g=gcd(a,b);return [(a/g).toString(),(b/g).toString()];};
function poly(x,y,z){
 const s=x+y+z,e2=x*y+x*z+y*z,e3=x*y*z;
 return [7n*s**3n-6n*s*e2+66n*e3,45n*s**3n];
}
let checks=0,below=0,above=0,on=0;
for(let i=0;i<=24;i++)for(let j=0;j<=24;j++)for(let l=0;l<=24;l++){
 if(!(i||j||l))continue;
 const t=[i,j,l].map(BigInt),xy=t.map(a=>a*a),D=xy.reduce((a,b)=>a+b,0n);
 const [n,d]=poly(...xy),ed=120n*27n*D**3n;
 const q=gens.reduce((a,g)=>{
   const product=g.n.reduce((acc,v,k)=>acc+BigInt(v)*t[k],0n);
   return a+BigInt(g.w*(27/g.D**3))*product**6n;
 },0n);
 if(q*d!==n*ed||n*90n<d*11n||n*405n>d*67n)throw Error("probe");
 if(n*7n<d)below++;else if(n*7n>d)above++;else on++;
 checks++;
}
const candidates=[[1n,0n,0n],[1n,1n,0n],[1n,1n,1n],[1n,1n,9n]].map(x=>({squares:x.map(String),response:frac(...poly(...x))}));
if(candidates[1].response.join()!=="11,90"||candidates[2].response.join()!=="67,405")throw Error("extrema");
console.log(JSON.stringify({checks,below,above,on,candidates,blindEdgeProduct:["2","21"]}));
