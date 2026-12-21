"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
function F(n,d=1){if(d<0)return F(-n,-d);let a=Math.abs(n),b=d;while(b){const c=a%b;a=b;b=c;}return [n/a,d/a];}
const plus=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>plus(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,abs=a=>[Math.abs(a[0]),a[1]],sum=L=>L.reduce(plus,F(0));
const half=F(1,2),quarter=F(1,4),zero=F(0),one=F(1),P=[[half,zero,half,zero],[zero,half,half,zero],[half,zero,zero,half],[zero,half,zero,half]];
const tv=(a,b)=>mul(half,sum(a.map((v,i)=>abs(sub(v,b[i])))));
const mix=(a,b,t)=>a.map((p,i)=>plus(mul(sub(one,t),p),mul(t,b[i])));
function fix(s){
 const out=[];
 for(let i=0;i<=2;i+=2){
  const den=plus(s[i],s[i+1]);
  for(let j=i;j<=i+1;j++)out.push(den[0]?mul(half,div(s[j],den)):quarter);
 }
 return out;
}
function evaluate(u){
 const v=min(u,div(plus(one,mul(F(2),u)),mul(F(4),plus(one,mul(F(4),u)))));
 const H=[sub(quarter,mul(half,u)),sub(quarter,mul(half,u)),zero,plus(half,u)];
 const A=[plus(half,v),zero,sub(half,v),zero],B=[zero,plus(half,v),sub(half,v),zero];
 const t=div(one,plus(one,mul(F(2),u)));
 const Q=[A,B,mix(A,H,t),mix(B,H,t)];
 const drift=[A,B,H].map(s=>abs(sub(plus(s[2],s[3]),half)));
 assert(drift.every(d=>cmp(d,u)<=0));
 for(const s of [A,B,H])assert(cmp(tv(s,fix(s)),abs(sub(plus(s[2],s[3]),half)))===0);
 const errs=Q.map((q,i)=>tv(q,P[i])),expected=sub(quarter,div(mul(F(2),mul(u,v)),plus(one,mul(F(2),u))));
 assert(cmp(errs[0],v)===0&&cmp(errs[1],v)===0&&cmp(errs[2],expected)===0&&cmp(errs[3],expected)===0);
 const upper=errs.reduce(max),lower=max(zero,sub(quarter,u));
 assert(cmp(upper,lower)>=0&&(u[0]===0?cmp(upper,quarter)===0:cmp(upper,quarter)<0));
 return {u,v,lower,upper,errs};
}
const rows=[];
for(let D=2;D<=55;D++)for(let m=0;2*m<=D;m++)rows.push(evaluate(F(m,D)));
const examples=[zero,F(1,10),F(1,6),F(1,4),half].map(evaluate);
console.log(JSON.stringify({cases:rows.length,examples},null,2));
