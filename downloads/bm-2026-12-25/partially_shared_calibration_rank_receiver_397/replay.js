"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
const ok=(x,m)=>{if(!x)throw Error(m);};
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;}
function choose(n,k){if(k<0||k>n)return 0n;return fact(n)/(fact(k)*fact(n-k));}
function rise(a,k){let x=1n;for(let i=0;i<k;i++)x*=BigInt(a+i);return x;}
function multi(a){return fact(a.reduce((s,b)=>s+b,0))/a.reduce((s,b)=>s*fact(b),1n);}
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
function fr(a,b){let g=gcd(a,b);return (a/g).toString()+"/"+(b/g).toString();}
let counts={families:0,contracts:0,calibrationStates:0,calibrationTransitions:0,rankPairs:0,spacingTerms:0,oracleWords:0,oracleNodes:0,jointChecks:0,marginalChecks:0,overlapTailChecks:0,strictTailGains:0,independentLawChecks:0};
function rankLaw(f){
 let {nA,nB,kA,kB,s}=f,lim=[nA-s,nB-s,s],N=nA+nB-s;
 let states=new Map([["0,0,0,0,0",1n]]);
 for(let r=1;r<=N;r++){let next=new Map();
 for(const [key,w] of states){counts.calibrationStates++;let a=key.split(",").map(Number);
 for(let j=0;j<3;j++)if(a[j]<lim[j]){let b=a.slice();b[j]++;
 if(!b[3]&&b[0]+b[2]===kA)b[3]=r;
 if(!b[4]&&b[1]+b[2]===kB)b[4]=r;
 let k=b.join(",");next.set(k,(next.get(k)||0n)+w);counts.calibrationTransitions++;}}
 states=next;}
 let ranks=[];let total=0n;
 for(const [key,w] of states){let a=key.split(",").map(Number);ok(a[3]&&a[4],"threshold ranks");ranks.push({i:a[3],j:a[4],w});total+=w;}
 ok(total===multi(lim),"rank normalization");counts.rankPairs+=ranks.length;
 return {ranks,total,N};
}
function comps(m){let z=[];for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++){let c=m-a-b;z.push({v:[a,b,c],w:multi([a,b,c])});}return z;}
function law(f){let {ranks,total,N}=rankLaw(f),{mA,mB}=f,den=total*rise(N+1,mA+mB),h=Array((mA+1)*(mB+1)).fill(0n);
 const av=comps(mA),bv=comps(mB);
 for(const {i,j,w} of ranks){let a=[Math.min(i,j),Math.abs(i-j),N+1-Math.max(i,j)];
 for(const A of av)for(const B of bv){let v=A.v.map((x,k)=>x+B.v[k]),r=w*A.w*B.w;
 for(let k=0;k<3;k++)r*=rise(a[k],v[k]);
 let x=i<=j?A.v[1]+A.v[2]:A.v[2],y=j<=i?B.v[1]+B.v[2]:B.v[2];
 h[x*(mB+1)+y]+=r;counts.spacingTerms++;}}
 ok(h.reduce((a,b)=>a+b,0n)===den,"spacing normalization");return {h,den,ranks,N};
}
function brute(f){let {nA,nB,s,mA,mB,kA,kB}=f,rem=[nA-s,nB-s,s,mA,mB],h=Array((mA+1)*(mB+1)).fill(0n),den=0n;
 function rec(a,b,x,y,left){counts.oracleNodes++;if(!left){counts.oracleWords++;h[x*(mB+1)+y]++;den++;return;}
 for(let j=0;j<5;j++)if(rem[j]){rem[j]--;rec(a+(j===0||j===2),b+(j===1||j===2),x+(j===3&&a>=kA),y+(j===4&&b>=kB),left-1);rem[j]++;}}
 rec(0,0,0,0,rem.reduce((a,b)=>a+b,0));ok(den===multi(rem),"oracle normalization");return {h,den};}
function marginal(n,k,m,h){return [choose(m,h)*rise(n+1-k,h)*rise(k,m-h),rise(n+1,m)];}
function tail(R,f,a,b){let z=0n;for(let x=a;x<=f.mA;x++)for(let y=b;y<=f.mB;y++)z+=R.h[x*(f.mB+1)+y];return z;}
function check(f,oracle){let R=law(f);counts.contracts++;
 if(oracle){let B=brute(f);for(let i=0;i<R.h.length;i++){ok(R.h[i]*B.den===B.h[i]*R.den,"joint law");counts.jointChecks++;}}
 for(let x=0;x<=f.mA;x++){let [a,b]=marginal(f.nA,f.kA,f.mA,x);let z=tail(R,f,x,0)-tail(R,f,x+1,0);ok(z*b===a*R.den,"A marginal");counts.marginalChecks++;}
 for(let y=0;y<=f.mB;y++){let [a,b]=marginal(f.nB,f.kB,f.mB,y);let z=tail(R,f,0,y)-tail(R,f,0,y+1);ok(z*b===a*R.den,"B marginal");counts.marginalChecks++;}
 if(!f.s)for(let x=0;x<=f.mA;x++)for(let y=0;y<=f.mB;y++){let [a,b]=marginal(f.nA,f.kA,f.mA,x),[c,d]=marginal(f.nB,f.kB,f.mB,y);ok(R.h[x*(f.mB+1)+y]*b*d===a*c*R.den,"disjoint independence");counts.independentLawChecks++;}
 return R;}
function compare(R,S,f){for(let a=1;a<=f.mA;a++)for(let b=1;b<=f.mB;b++){let d=tail(S,f,a,b)*R.den-tail(R,f,a,b)*S.den;
 ok(d>0n,"strict overlap increase");counts.overlapTailChecks++;counts.strictTailGains++;}}
function record(f,R){return {f,den:R.den.toString(),hist:R.h.map(String),rankPairs:R.ranks.map(({i,j,w})=>[i,j,w.toString()]),N:R.N};}
let ledger=[];
for(let nA=1;nA<=3;nA++)for(let nB=1;nB<=3;nB++)for(let kA=1;kA<=nA;kA++)for(let kB=1;kB<=nB;kB++)for(let mA=1;mA<=2;mA++)for(let mB=1;mB<=2;mB++){
 counts.families++;let prev;for(let s=0;s<=Math.min(nA,nB);s++){let f={nA,nB,kA,kB,mA,mB,s},R=check(f,true);if(prev)compare(prev,R,f);prev=R;ledger.push(record(f,R));}}
let worked=[];
for(let s=0;s<=2;s++){let f={nA:2,nB:2,kA:1,kB:2,mA:1,mB:1,s},R=check(f,true);worked.push({s,joint11:fr(tail(R,f,1,1),R.den),hist:R.h.map(x=>fr(x,R.den)),marginals:["2/3","1/3"]});}
let large=[],prev;
for(let s=0;s<=10;s++){let f={nA:12,nB:10,kA:4,kB:8,mA:5,mB:4,s},R=check(f,false);if(prev)compare(prev,R,f);prev=R;large.push({s,N:R.N,ranks:R.ranks.length,tail:fr(tail(R,f,3,2),R.den),hist:R.h.map(x=>fr(x,R.den))});}
let result={run:397,counts,worked,large:large.map(({s,N,ranks,tail})=>({s,N,ranks,tail})),scope:"Jointly exchangeable distinct ranks; fixed calibration overlap, fixed thresholds, disjoint future sets; no temporal exchangeability assumption."};
if(full){result.ledger=ledger;result.large=large;}
console.log(JSON.stringify(result,null,2));
