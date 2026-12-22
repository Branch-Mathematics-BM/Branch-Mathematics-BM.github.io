let seed=233;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function randomBalanced(n){
 let ids=Array.from({length:n},(_,i)=>i);
 for(let i=n-1;i>=1;i--){let j=r(i+1);[ids[i],ids[j]]=[ids[j],ids[i]];}
 const E=[];
 while(ids.length){
  let c=[2,...Array.from({length:Math.floor((ids.length-1)/2)},(_,i)=>3+2*i)].filter(k=>k<=ids.length&&ids.length-k!==1);
  let d=c[r(c.length)],A=ids.splice(0,d);
  if(d===2)E.push([A[0],A[1],2]);
  else for(let i=0;i<d;i++)E.push([A[i],A[(i+1)%d],1]);
 }
 return E;
}
function mostConcentrated(n){return n%2?[...Array((n-3)/2).fill(2),1,1,1]:Array(n/2).fill(2);}
const H=p=>p.reduce((v,x)=>x?v-x*Math.log2(x):v,0);
let mixtures=0,prefixChecks=0,entropyChecks=0,strict=0;
for(let z=0;z<30000;z++){
 const n=4+r(35),cnt=1+r(8),a=Array(n*n).fill(0),degrees=Array(n).fill(0);
 let denom=0;
 for(let i=0;i<cnt;i++){
  let w=1+r(15);denom+=n*w;
  for(const [x,y,s] of randomBalanced(n)){let v=Math.min(x,y)*n+Math.max(x,y);a[v]+=s*w;degrees[x]+=s*w;degrees[y]+=s*w;}
 }
 if(degrees.some(x=>x*n!==2*denom))throw Error("unbalanced");
 const aSort=a.filter(x=>x).sort((u,v)=>v-u),b=mostConcentrated(n).map(x=>x*denom/n);
 let x=0,y=0;
 for(let i=0;i<Math.max(aSort.length,b.length);i++){
  x+=aSort[i]??0;y+=b[i]??0;prefixChecks++;
  if(x>y)throw Error("majorization");
 }
 if(x!==denom||y!==denom)throw Error("normalization");
 const ha=H(aSort.map(v=>v/denom)),hb=H(b.map(v=>v/denom)),formula=Math.log2(n)-1+(n%2?3/n:0);
 if(ha<hb-1e-10||Math.abs(hb-formula)>1e-10)throw Error("entropy");
 if(ha>hb+1e-10)strict++;
 mixtures++;entropyChecks++;
}
const examples=[4,5,7,8,9,25].map(n=>({n,minimumSupport:mostConcentrated(n).length,minimumEntropy:Math.log2(n)-1+(n%2?3/n:0),uniformPairEntropy:Math.log2(n*(n-1)/2)}));
console.log(JSON.stringify({mixtures,prefixChecks,entropyChecks,strict,examples},null,2));
