"use strict";
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let S={families:0,matchingChecks:0,coefficientChecks:0,strictLocalGains:0,strictWidthGains:0,pairRelaxationOverestimates:0,maxGain:0,examples:[]};
function family(r,t){
 const n=r+t,d=Math.floor((t-1)/2),f=Math.floor(t/2),base=1+n+r*(r-1)/2,H=t*(t-1)/2;
 const opt=r*t,old=(r*t+H)/Math.floor((t+1)/2),relax=Math.max(r*t,(r*t+H)/2);
 if(H-r*t*d>0)throw Error("slope");
 S.families++;if(opt>old)S.strictLocalGains++;if(relax>opt)S.pairRelaxationOverestimates++;
 const width=(num,den=1)=>Math.ceil(Math.log2(Math.ceil(2**n/Math.floor((2**n)*den/num))));
 const den=Math.floor((t+1)/2),oldNum=base*den+r*t+H;
 if(width(base+opt)>width(oldNum,den))S.strictWidthGains++;
 S.maxGain=Math.max(S.maxGain,opt-old);
 // Independently enumerate all matchings on one maximal independent set:
 // t isolated vertices + one clique vertex (index t).
 // Graph automorphism maps the remaining maximal independent sets here.
 let counts=new Set();
 function rec(rem,x,y){
  if(x>1||y>f||x===1&&y>d)throw Error("matching counts");
  counts.add(x+","+y);S.matchingChecks++;
  if(!rem)return;
  let b=rem&-rem;rec(rem^b,x,y);
  for(let p=rem^b;p;p&=p-1){let c=p&-p, cross=Boolean((b|c)&(1<<t));rec(rem^b^c,x+Number(cross),y+Number(!cross));}
 }
 rec((1<<(t+1))-1,0,0);
 if(!counts.has("0,"+f)||!counts.has("1,"+d))throw Error("sharp");
 // On a rational grid, compare reduced two-variable constraints
 // to every enumerated matching count, and to the analytic optimum.
 if(r<=6&&t<=8)for(let x=0;x<=24;x++)for(let y=0;y<=24;y++){
  const feasible=y*f<=24&&x+d*y<=24;
  const actual=[...counts].every(k=>{let [a,b]=k.split(",").map(Number);return a*x+b*y<=24;});
  if(actual!==feasible||feasible&&r*t*x+H*y>24*opt)throw Error("weight grid");
  S.coefficientChecks++;
 }
 return {r,t,n,base,localCoefficient:base+old,optimalCoefficient:base+opt,pairOnlyCoefficient:base+relax,localWidth:width(oldNum,den),optimalLowerWidth:width(base+opt)};
}
const cases=new Map();for(let r=2;r<=9;r++)for(let t=3;t<=10;t++)cases.set(r+','+t,family(r,t));
for(const [r,t] of [[3,3],[2,5],[2,10],[5,9],[9,10]])S.examples.push(cases.get(r+','+t));
// Empty graph n=7: pair-only relaxation suggests five bits, actually four suffice.
const n=7,N=1<<n,H=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H.push((1<<i)|(1<<j));
let pairChecks=0,triples=0;
for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)if(!(H[i]&H[j])){
 pairChecks++;
 for(let k=j+1;k<H.length;k++)if(!(H[k]&(H[i]|H[j])))triples++;
}
const simplex=[];
for(let a=0;a<8;a++){let w=0;for(let j=1;j<=7;j++)if(pop(a&j)%2)w|=1<<(j-1);simplex.push(w);}
if(new Set(simplex).size!==8||simplex.slice(1).some(x=>pop(x)!==4))throw Error("simplex");
let owner=Array(N).fill(-1),groups=0;
for(let x=0;x<N;x++)if(owner[x]<0){
 for(const v of simplex){let y=x^v;if(owner[y]>=0)throw Error("coset");owner[y]=groups;}groups++;
}
if(groups!==16)throw Error("groups");
let seen=new Map(),decodes=0;
const unit=Array.from({length:n},(_,i)=>1<<i);
for(let x=0;x<N;x++)for(const mask of [0,...unit])for(const f of [0,...unit]){
 if(f&mask)continue;
 const y=(x^f)&(N-1-mask),key=[owner[x],mask,y].join(",");
 if(seen.has(key)&&seen.get(key)!==x)throw Error("decode");seen.set(key,x);decodes++;
}
S.emptySeven={pairChecks,illegalTripleConstraints:triples,unrestrictedPairOnlyCoefficient:8+21/2,trueOptimalWeightCoefficient:8+21/3,incorrectPairOnlyWidth:5,actualWidth:4,cosets:groups,decodeChecks:decodes};
console.log(JSON.stringify(S));
