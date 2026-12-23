// Run 281: sharp exchangeable future-success bounds with exact rational arithmetic.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],str=a=>a[0]+"/"+a[1];
const ONE=Q(1n),ZERO=Q(0n);
function extremes(mu,nu){
 if(mu[0]===0n||cmp(mu,ONE)===0n)return {a:mu,b:mu,w:ONE,v:ONE,lo:k=>pow(mu,k),hi:k=>pow(mu,k)};
 let b=div(nu,mu),a=div(sub(mu,nu),sub(ONE,mu)),w=div(mu,b),v=div(sub(ONE,mu),sub(ONE,a));
 return {a,b,w,v,lo:k=>k===0?ONE:mul(w,pow(b,k)),hi:k=>add(mul(v,pow(a,k)),sub(ONE,v))}
}
let laws=0,positiveLaws=0,momentChecks=0,conditionalChecks=0,strictMoment=0,strictConditional=0,independentRatioLoose=0;
function check(counts){
 let M=Array.from({length:10},(_,r)=>Q(counts.reduce((s,w,i)=>s+BigInt(w)*BigInt(i)**BigInt(r),0n),8n**BigInt(r+1)));
 let ex=extremes(M[1],M[2]);laws++;
 for(let i of [1,2])assert(cmp(ex.lo(i),M[i])===0n&&cmp(ex.hi(i),M[i])===0n,"moments");
 for(let r=3;r<=9;r++){
  let lo=ex.lo(r),hi=ex.hi(r);assert(cmp(lo,M[r])<=0n&&cmp(M[r],hi)<=0n,"moment");
  momentChecks++;if(cmp(lo,hi)<0n)strictMoment++
 }
 if(M[1][0]===0n)return;positiveLaws++;
 for(let k=1;k<=5;k++)for(let m=1;m<=4;m++){
  let r=div(M[k+m],M[k]),lo=div(ex.lo(k+m),ex.lo(k)),hi=div(ex.hi(k+m),ex.hi(k));
  assert(cmp(lo,r)<=0n&&cmp(r,hi)<=0n,"conditional");
  conditionalChecks++;if(cmp(lo,hi)<0n)strictConditional++;
  let indlo=div(ex.lo(k+m),ex.hi(k)),indhi=div(ex.hi(k+m),ex.lo(k));
  if(cmp(indhi,ONE)>0n)indhi=ONE;
  assert(cmp(indlo,lo)<=0n&&cmp(hi,indhi)<=0n,"ratio baseline");
  if(cmp(indlo,lo)<0n||cmp(hi,indhi)<0n)independentRatioLoose++;
 }
}
function rec(a,remain){
 if(a.length===8){check([...a,remain]);return}
 for(let n=0;n<=remain;n++)rec([...a,n],remain-n)
}
rec([],8);
let ex=extremes(Q(1n,2n),Q(3n,10n)),sample=[];
for(let k=1;k<=5;k++)for(let m of [1,3]){
 let lo=div(ex.lo(k+m),ex.lo(k)),hi=div(ex.hi(k+m),ex.hi(k));
 sample.push({k,m,lo:str(lo),hi:str(hi)})
}
console.log(JSON.stringify({laws,positiveLaws,momentChecks,conditionalChecks,strictMoment,strictConditional,independentRatioLoose,example:{mu:"1/2",nu:"3/10",lower:{b:str(ex.b),weight:str(ex.w)},upper:{a:str(ex.a),weight:str(ex.v)},thirdMoment:[str(ex.lo(3)),str(ex.hi(3))],conditional:sample}},null,2));
