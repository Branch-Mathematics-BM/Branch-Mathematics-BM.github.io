"use strict";
const axes=[],cube=[];
for(let i=0;i<3;i++)for(const s of [-1,1])axes.push({v:[0,1,2].map(j=>i===j?s:0),D:1});
for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])cube.push({v:[a,b,c],D:3});
const gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(a,b){let g=gcd(a,b);return [(a/g).toString(),(b/g).toString()];}
function compare(w){
 const members=[...axes.map(o=>({...o,W:4*w})),...cube.map(o=>({...o,W:3*(100-w)}))];
 // The fourth moment entries below share denominator 45*100.
 let squared=0n,delta=0n,nonzero=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)for(let l=0;l<3;l++){
   const I=[i,j,k,l];
   const ax=I.every(x=>x===i)?15:0;
   const cb=[0,1,2].every(x=>I.filter(y=>x===y).length%2===0)?5:0;
   const m=BigInt(w*ax+(100-w)*cb);
   const u=BigInt(300*(Number(i===j&&k===l)+Number(i===k&&j===l)+Number(i===l&&j===k)));
   squared+=m*m;delta+=(m-u)*(m-u);if(m!==u)nonzero++;
 }
 const s=4500n**2n;
 let pair=0n;
 for(const a of members)for(const b of members){
   const d=a.v.reduce((z,x,i)=>z+x*b.v[i],0);
   pair+=BigInt(a.W*b.W*d**4*(81/(a.D*a.D*b.D*b.D)));
 }
 const t=2400n**2n*81n;
 if(pair*s!==squared*t || delta*5n!==5n*squared-s)throw Error("invariant mismatch");
 return {axisPercent:w,invariant:frac(delta,s),differentFourthEntries:nonzero};
}
const samples=[];
for(let w=0;w<=100;w++){const a=compare(w);if([0,40,100].includes(w))samples.push(a);}
if(samples[0].invariant.join()!=="8,135"||samples[1].invariant.join()!=="0,1"||samples[2].invariant.join()!=="2,15")throw Error("endpoints");
const sixthNum=[...axes.map(o=>({...o,W:160})),...cube.map(o=>({...o,W:180}))].reduce((s,o)=>s+BigInt(o.W*o.v[2]**6*(27/o.D**3)),0n);
const mixedSixth=frac(sixthNum,2400n*27n),sphericalSixth=frac(1n,7n);
if(mixedSixth.join()!=="7,45")throw Error("sixth");
console.log(JSON.stringify({mixtures:101,components:8181,pairContractions:19796,samples,mixedSixth,sphericalSixth}));
