"use strict";
const zeros=n=>Array(n).fill(0n);
function mul(c,w){for(let j=c.length-1;j>=1;j--)c[j]+=w*c[j-1]}
function div(c,w){for(let j=1;j<c.length;j++)c[j]-=w*c[j-1]}
function receiver(I,v,r,all=false){
 let n=I.length;if(r===0)return {W:1n,G:zeros(n),ops:0,activePeak:0};
 let c=zeros(r);c[0]=1n;let tape=[],W=0n,active=new Set(),peak=0;
 const lower=I.map((_,i)=>i).sort((i,j)=>I[i][0]-I[j][0]||i-j);
 const upper=I.map((_,i)=>i).sort((i,j)=>I[i][1]-I[j][1]||i-j);
 let cursor=0;
 for(let i of lower){
  while(!all&&cursor<n&&I[upper[cursor]][1]<I[i][0]){
   let j=upper[cursor++];if(!active.has(j))throw Error("inactive expiration");
   div(c,v[j]);active.delete(j);tape.push([0,j]);
  }
  W+=v[i]*c[r-1];tape.push([1,i]);
  mul(c,v[i]);active.add(i);tape.push([2,i]);peak=Math.max(peak,active.size);
 }
 let lam=zeros(r),G=zeros(n);
 for(let z=tape.length-1;z>=0;z--){
  let [op,i]=tape[z],w=v[i];
  if(op===1){G[i]+=c[r-1];lam[r-1]+=w;}
  else if(op===2){
   // Invert multiply, then differentiate multiply using its old coefficients.
   div(c,w);
   for(let j=1;j<r;j++)G[i]+=lam[j]*c[j-1];
   for(let j=0;j<r-1;j++)lam[j]+=w*lam[j+1];
  }else{
   // Division's recurrence uses output coefficients; reverse it in descending order.
   for(let j=r-1;j>=1;j--){G[i]-=lam[j]*c[j-1];lam[j-1]-=w*lam[j]}
   mul(c,w);
  }
 }
 if(c[0]!==1n||c.slice(1).some(x=>x!==0n))throw Error("inverse");
 return {W,G,ops:tape.length,activePeak:peak};
}
function direct(I,v,r,all=false){
 let n=I.length,W=0n,G=zeros(n),masks=0;
 for(let m=0;m<1<<n;m++){let a=[],l=-Infinity,u=Infinity;for(let i=0;i<n;i++)if(m>>i&1){a.push(i);l=Math.max(l,I[i][0]);u=Math.min(u,I[i][1])}
 if(a.length!==r)continue;masks++;if(!all&&l>u)continue;
 let w=1n;for(let i of a)w*=v[i];W+=w;for(let i of a)G[i]+=w/v[i];
 }
 return {W,G,masks};
}
function canonical(I,v,r,all=false){
 if(r===0)return 1n;let n=I.length,S=0n;
 for(let i=0;i<n;i++){let c=zeros(r);c[0]=1n;
  for(let j=0;j<n;j++)if(i!==j&&(I[j][0]<I[i][0]||I[j][0]===I[i][0]&&j<i)&&(all||I[j][1]>=I[i][0]))mul(c,v[j]);
  S+=v[i]*c[r-1];
 }return S;
}
let seed=346,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const eq=(x,y)=>x.W===y.W&&x.G.every((v,i)=>v===y.G[i]);
const sum=a=>a.reduce((s,x)=>s+x,0n);
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function ratio(a,b){if(!b)return null;let g=gcd(a,b);return [String(a/g),String(b/g)]}
let S={families:0,cardinalityContracts:0,directMaskChecks:0,gradientChecks:0,conservationChecks:0,finiteDifferenceChecks:0,conditionalMarginalChecks:0,negativeInfluence:0,positiveInfluence:0,zeroInfluence:0,sweepOperations:0,nontrivial:0,example:null,large:[]};
for(let t=0;t<720;t++){
 let n=3+rand(8),I=Array.from({length:n},()=>{let l=rand(13)-6;return [l,l+rand(9)]}),v=Array.from({length:n},()=>BigInt(1+rand(7)));
 S.families++;
 for(let r=0;r<=n;r++){
  let a=receiver(I,v,r),b=receiver(I,v,r,true),x=direct(I,v,r),y=direct(I,v,r,true);
  if(!eq(a,x)||!eq(b,y)||a.W!==canonical(I,v,r)||b.W!==canonical(I,v,r,true))throw Error("exact");
  S.cardinalityContracts++;S.directMaskChecks+=x.masks;S.gradientChecks+=2*n;S.sweepOperations+=a.ops+b.ops;
  if(sum(v.map((w,i)=>w*a.G[i]))!==BigInt(r)*a.W||sum(v.map((w,i)=>w*b.G[i]))!==BigInt(r)*b.W)throw Error("homogeneity");
  S.conservationChecks+=2;
  if(a.W!==0n&&a.W!==b.W)S.nontrivial++;
  for(let i=0;i<n;i++){
   let d=v[i]*a.G[i],p=v[i]*b.G[i];if(d<0n||d>p||d>a.W||p>b.W||p-d>b.W-a.W)throw Error("marginal");
   S.conditionalMarginalChecks++;
   let influence=a.G[i]*b.W-a.W*b.G[i];
   if(influence>0n)S.positiveInfluence++;else if(influence<0n)S.negativeInfluence++;else S.zeroInfluence++;
   if(t%12===0){let w=v.slice();w[i]++;let aa=receiver(I,w,r),bb=receiver(I,w,r,true);
    if(aa.W-a.W!==a.G[i]||bb.W-b.W!==b.G[i])throw Error("difference");S.finiteDifferenceChecks+=2}
   if(!S.example&&r>=2&&r<n&&a.W>0n&&a.W<b.W&&influence<0n){
    let j=v.findIndex((w,j)=>a.G[j]*b.W>a.W*b.G[j]);if(j>=0)S.example={I,v:v.map(String),r,probability:ratio(a.W,b.W),negativeId:i,positiveId:j,negativeGivenFeasible:ratio(d,a.W),negativeUnconditional:ratio(p,b.W),positiveGivenFeasible:ratio(v[j]*a.G[j],a.W),positiveUnconditional:ratio(v[j]*b.G[j],b.W)}
   }
  }
 }
}
for(let n of [64,256,1024,4096]){
 let I=Array.from({length:n},()=>{let l=rand(1000);return[l,l+rand(140)]}),v=Array.from({length:n},()=>BigInt(1+rand(7))),r=8,a=receiver(I,v,r),b=receiver(I,v,r,true);
 if(a.W!==canonical(I,v,r)||sum(v.map((w,i)=>w*a.G[i]))!==BigInt(r)*a.W||sum(v.map((w,i)=>w*b.G[i]))!==BigInt(r)*b.W)throw Error("large");
 let ids=[0,Math.floor(n/3),n-1]; for(let i of ids){let w=v.slice();w[i]++;if(receiver(I,w,r).W-a.W!==a.G[i]||receiver(I,w,r,true).W-b.W!==b.G[i])throw Error("large difference")}
 S.large.push({n,r,probability:ratio(a.W,b.W),sweepOperations:a.ops+b.ops,peakActive:a.activePeak,gradientEntries:2*n,finiteDifferences:6,possibleSubsets:(()=>{let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return String(z)})()})
}
console.log(JSON.stringify(S,null,2));
