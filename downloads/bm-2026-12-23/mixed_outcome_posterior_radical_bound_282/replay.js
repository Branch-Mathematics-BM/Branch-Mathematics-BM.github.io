// Run 282: mixed-event conditional bounds and exact k=2,l=1 radical optimum.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],str=a=>a[0]+"/"+a[1],num=a=>Number(a[0])/Number(a[1]);
const ONE=Q(1n),TWO=Q(2n);
let laws=0,mixedLaws=0,mixedChecks=0,oneFailureChecks=0,oneSuccessChecks=0,radicalChecks=0,principalBandViolations=0,k2BeyondB=0,firstOutside=null,moments=new Map();
function check(counts){
 laws++;
 let M=Array.from({length:8},(_,r)=>Q(counts.reduce((s,w,i)=>s+BigInt(w)*BigInt(i)**BigInt(r),0n),8n**BigInt(r+1)));
 let mu=M[1],nu=M[2];if(cmp(mu,nu)===0n)return;mixedLaws++;
 let a=div(sub(mu,nu),sub(ONE,mu)),b=div(nu,mu);
 let V=sub(nu,mul(mu,mu));if(V[0]>0n)moments.set(str(mu)+","+str(nu),[mu,nu]);
 for(let k=1;k<=6;k++)for(let l=1;l<=6;l++){
  let den=counts.reduce((s,w,i)=>s+BigInt(w)*BigInt(i)**BigInt(k)*BigInt(8-i)**BigInt(l),0n);
  let numerator=counts.reduce((s,w,i)=>s+BigInt(w)*BigInt(i)**BigInt(k+1)*BigInt(8-i)**BigInt(l),0n);
  let r=Q(numerator,8n*den);mixedChecks++;
  if(cmp(r,a)<0n||cmp(r,b)>0n){principalBandViolations++;if(firstOutside===null)firstOutside={counts:counts.slice(),mu:str(mu),nu:str(nu),a:str(a),b:str(b),k,l,r:str(r)}}
  if(l===1){assert(cmp(r,a)>=0n,"one-failure lower");oneFailureChecks++}
  if(k===1){assert(cmp(r,b)<=0n,"one-success upper");oneSuccessChecks++}
  if(k===2&&l===1){
   if(cmp(r,b)>0n)k2BeyondB++;
   // r <= 2sqrt(nu)(1+sqrt(nu))/(sqrt(nu)+mu)-1:
   // (1-r)sqrt(nu) >= (1+r)mu-2nu. Square only if RHS positive.
   let rhs=sub(mul(add(ONE,r),mu),mul(TWO,nu)),lhs2=mul(pow(sub(ONE,r),2),nu);
   assert(rhs[0]<=0n||cmp(lhs2,pow(rhs,2))>=0n,"radical bound");radicalChecks++
  }
 }
}
function rec(a,remain){if(a.length===8){check([...a,remain]);return}for(let n=0;n<=remain;n++)rec([...a,n],remain-n)}
rec([],8);
function witness(mu,nu){
 let q=Math.sqrt(nu),S=q*(1+q)/(q+mu),r=2*S-1,T=S*mu-nu,disc=S*S-4*T,t=(S-Math.sqrt(disc))/2,u=(S+Math.sqrt(disc))/2,w=(u-mu)/(u-t);
 let p=(w*t**3*(1-t)+(1-w)*u**3*(1-u))/(w*t*t*(1-t)+(1-w)*u*u*(1-u));return {t,u,w,r,p,S,T}
}
let witnessChecks=0,maxWitnessResidual=0,quarticChecks=0;
for(let [M,V] of moments.values()){
 let mu=num(M),nu=num(V),z=witness(mu,nu);
 assert(z.t>0&&z.u<1&&z.w>0&&z.w<1&&z.t<mu&&z.u>mu,"interior witness");
 let res=Math.max(Math.abs(z.w*z.t+(1-z.w)*z.u-mu),Math.abs(z.w*z.t*z.t+(1-z.w)*z.u*z.u-nu),Math.abs(z.p-z.r));assert(res<1e-12,"witness residual");maxWitnessResidual=Math.max(maxWitnessResidual,res);witnessChecks++;
 // Q=f+(x-t)^2(x-u)^2 is quadratic once x^4,x^3 cancel.
 let B=z.r+z.S*z.S+2*z.T; // x^2 coefficient from Q: f coefficient -r + S^2+2T
 B=z.S*z.S+2*z.T-z.r;
 for(let i=0;i<=16;i++){let x=i/16,f=x*x*(1-x)*(x-z.r),Qv=B*x*x-2*z.S*z.T*x+z.T*z.T;
  assert(Math.abs(Qv-f-(x-z.t)**2*(x-z.u)**2)<1e-12&&Qv>=f-1e-12,"quartic certificate");quarticChecks++}
}
let example={mu:.5,nu:.3,a:.4,b:.6,sharp:witness(.5,.3)};
let approach=[];
for(let u of [.9,.99,.999]){
 let mu=.5,nu=.3,t=(u*mu-nu)/(u-mu),w=(u-mu)/(u-t);
 for(let k of [1,2,5,20,100]){let r=(w*t**(k+1)*(1-t)+(1-w)*u**(k+1)*(1-u))/(w*t**k*(1-t)+(1-w)*u**k*(1-u));approach.push({u,t,k,r})}
}
console.log(JSON.stringify({laws,mixedLaws,mixedChecks,oneFailureChecks,oneSuccessChecks,radicalChecks,principalBandViolations,k2BeyondB,firstOutside,witnessChecks,maxWitnessResidual,quarticChecks,example,approach},null,2));
