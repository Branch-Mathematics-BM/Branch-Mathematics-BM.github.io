"use strict";
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>add(x,[-y[0],y[1]]),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),le=(x,y)=>x[0]*y[1]<=y[0]*x[1],eq=(x,y)=>x[0]*y[1]===y[0]*x[1],one=F(1),zero=F(0);
const lcm=(a,b)=>a/gcd(a,b)*b;
function bin(n,k){let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;}
const bprob=(p,a)=>mul(F(p[0],p[1]-p[0]),sub(one,a));
function matrices(p,lo,hi){
 const a=[lo,hi],b=a.map(x=>bprob(p,x));
 if([...a,...b].some(x=>!le(zero,x)||!le(x,one)))throw Error("admissibility");
 let den=[...a,...b].reduce((v,x)=>lcm(v,x[1]),1n);
 return {den,A:a.map(x=>x[0]*(den/x[1])),B:b.map(x=>x[0]*(den/x[1]))};
}
function build(n,k,p,lo,hi){
 const {den,A,B}=matrices(p,lo,hi),d=n-1;
 let v=Array.from({length:d+1},()=>Array(k+1).fill(0n));v[0][0]=p[1]-p[0];v[0][1]=p[0];
 for(let i=0;i<d;i++){
  let w=Array.from({length:d+1},()=>Array(k+1).fill(0n));
  for(let j=0;j<=i;j++)for(let s=0;s<2;s++){
   w[j+s][k]+=v[j][k]*den;
   for(let r=0;r<k;r++){let q=r?A[s]:B[s];w[j+s][0]+=v[j][r]*(den-q);w[j+s][r+1]+=v[j][r]*q;}
  }v=w;
 }
 let base=p[1]*den**BigInt(d),C=Array.from({length:d+1},(_,i)=>bin(d,i)),L=C.reduce(lcm,1n);
 for(let j=0;j<=d;j++)if(v[j].reduce((a,b)=>a+b,0n)!==base*C[j])throw Error("mass");
 return {num:v.map((a,j)=>a[k]*(L/C[j])),den:base*L};
}
function exactSchedule(n,k,p,lo,hi,mask){
 const {den,A,B}=matrices(p,lo,hi);let v=Array(k+1).fill(0n);v[0]=p[1]-p[0];v[1]=p[0];
 for(let i=0;i<n-1;i++){let t=(mask>>i)&1,w=Array(k+1).fill(0n);w[k]+=v[k]*den;
  for(let r=0;r<k;r++){let q=r?A[t]:B[t];w[0]+=v[r]*(den-q);w[r+1]+=v[r]*q;}v=w;
 }return F(v[k],p[1]*den**BigInt(n-1));
}
function split(v){
 let d=v.length-1,row=v.slice(),L=Array(d+1),R=Array(d+1);
 for(let i=0;i<=d;i++){let scale=1n<<BigInt(d-i);L[i]=row[0]*scale;R[d-i]=row[row.length-1]*scale;row=row.slice(0,-1).map((x,j)=>x+row[j+1]);}
 return [L,R];
}
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function box(leaves,den){
 let lower=den,upper=0n,innerMin=den,innerMax=0n;
 for(const v of leaves){for(const x of v){lower=min(lower,x);upper=max(upper,x);}for(const x of [v[0],v[v.length-1]]){innerMin=min(innerMin,x);innerMax=max(innerMax,x);}}
 return [lower,innerMin,innerMax,upper].map(x=>F(x,den));
}
const show=x=>x.map(String),approx=x=>Number(x[0])/Number(x[1]);
let S={contracts:0,scheduleChecks:0,coefficientChecks:0,subdivisionChecks:0,localCoefficientChecks:0,rateChecks:0,endpointMisses:0,exactAtDepthSix:0,examples:[],worstMaxGap:0};
function test(n,k,p,lo,hi,example=false){
 const base=build(n,k,p,lo,hi),d=n-1;
 let scheduleMax=zero;
 if(n<=9){
  let sums=Array(d+1).fill(zero);
  for(let mask=0;mask<2**d;mask++){
   let j=0;for(let x=mask;x;x&=x-1)j++;
   let q=exactSchedule(n,k,p,lo,hi,mask);sums[j]=add(sums[j],q);if(le(scheduleMax,q))scheduleMax=q;S.scheduleChecks++;
  }
  for(let j=0;j<=d;j++){if(!eq(F(base.num[j],base.den),mul(sums[j],F(1,bin(d,j)))))throw Error("schedule mean");S.coefficientChecks++;}
 }
 let leaves=[base.num],den=base.den,old=box(leaves,den),root=old;
 for(let h=1;h<=6;h++){
  leaves=leaves.flatMap(split);den*=1n<<BigInt(d);const next=box(leaves,den);
  if(!le(old[0],next[0])||!le(next[1],old[1])||!le(old[2],next[2])||!le(next[3],old[3])||!le(next[0],next[1])||!le(next[1],next[2])||!le(next[2],next[3]))throw Error("nested");
  S.subdivisionChecks++;
  const factor=le(p,F(1,2))?one:F(p[0],p[1]-p[0]),rate=mul(mul(F(d),factor),mul(sub(hi,lo),F(1,2**h)));
  if(!le(sub(next[1],next[0]),rate)||!le(sub(next[3],next[2]),rate))throw Error("rate");S.rateChecks+=2;
  // Check a deterministic subinterval at every level independently rebuilding its endpoints.
  const j=(n+k+h)%(2**h),a=add(lo,mul(sub(hi,lo),F(j,2**h))),b=add(lo,mul(sub(hi,lo),F(j+1,2**h))),local=build(n,k,p,a,b);
  for(let i=0;i<=d;i++){if(!eq(F(leaves[j][i],den),F(local.num[i],local.den)))throw Error("local coefficient");S.localCoefficientChecks++;}
  old=next;
 }
 const e0=F(base.num[0],base.den),e1=F(base.num[d],base.den),emax=le(e0,e1)?e1:e0;
 if(!le(old[2],emax))S.endpointMisses++;
 if(eq(old[2],old[3])&&eq(old[0],old[1]))S.exactAtDepthSix++;
 S.worstMaxGap=Math.max(S.worstMaxGap,approx(sub(old[3],old[2])));
 S.contracts++;
 if(example)S.examples.push({n,k,p:show(p),lo:show(lo),hi:show(hi),root:root.map(show),depth6:old.map(show),endpointScheduleMax:n<=9?show(scheduleMax):null});
}
for(let n=3;n<=16;n++)for(let k=2;k<=Math.min(n,5);k++)for(let pp of [F(1,4),F(1,2),F(3,4)]){
 let lower=le(pp,F(1,2))?zero:F(2n*pp[0]-pp[1],pp[0]);
 let lo=add(lower,mul(sub(one,lower),F(1,4))),hi=add(lower,mul(sub(one,lower),F(3,4)));
 test(n,k,pp,lo,hi);
}
test(4,2,F(1,2),F(1,2),one,true);
test(8,3,F(1,2),zero,one,true);
test(16,4,F(1,4),zero,one,true);
console.log(JSON.stringify(S));
