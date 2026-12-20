"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const rat=(n,d=1n)=>{const g=gcd(n,d);return[n/g,d/g];};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const p=[[rat(1n)],[rat(0n),rat(1n)]];
for(let l=1;l<12;l++){
 const z=Array.from({length:l+2},()=>rat(0n));
 p[l].forEach((a,i)=>z[i+1]=add(z[i+1],mul(a,rat(BigInt(2*l+1),BigInt(l+1)))));
 p[l-1].forEach((a,i)=>z[i]=add(z[i],mul(a,rat(BigInt(-l),BigInt(l+1)))));
 p.push(z);
}
function innerSquare(L){
 let q=rat(0n);
 p[6].forEach((a,i)=>p[6].forEach((b,j)=>p[L].forEach((c,k)=>{
   if((i+j+k)%2===0)q=add(q,mul(mul(a,b),mul(c,rat(BigInt(2*L+1),BigInt(i+j+k+1)))));
 })));
 return q;
}
const coeff=Array.from({length:13},(_,i)=>innerSquare(i));
if(coeff.some(([n],i)=>i%2?n!==0n:n<=0n))throw Error("coefficients");
function leg(n,x){
 let a=1,b=x;if(!n)return a;
 for(let i=1;i<n;i++)[a,b]=[b,((2*i+1)*x*b-i*a)/(i+1)];
 return b;
}
const g=[];
for(let j=1;j<=7;j++){
 let x=Math.cos(Math.PI*(j-0.25)/7.5),d;
 for(let i=0;i<15;i++){d=7*(leg(6,x)-x*leg(7,x))/(1-x*x);x-=leg(7,x)/d;}
 if(Math.abs(x)<1e-14)x=0;
 d=7*(leg(6,x)-x*leg(7,x))/(1-x*x);
 if(x>=0)g.push([x,1/((1-x*x)*d*d)]);
}
function row(z,phi){
 const terms=[[6,231],[4,-315],[2,105],[0,-5]],out=[];
 for(let m=0;m<=6;m++){
  let f=1;for(let i=7-m;i<=6+m;i++)f*=i;
  let der=0;for(const [e,c] of terms)if(e>=m){
    let a=c;for(let i=0;i<m;i++)a*=e-i;der+=a*z**(e-m);
  }
  const h=der/16*(1-z*z)**(m/2)*Math.sqrt(13*(m?2:1)/f);
  out.push(h*Math.cos(m*phi));if(m)out.push(h*Math.sin(m*phi));
 }
 return out;
}
let gram=Array.from({length:13},()=>Array(13).fill(0)),directions=0;
for(const [z,w] of g)for(let j=0;j<13;j++){
 const a=row(z,(z?2:1)*Math.PI*j/13),weight=(z?2:1)*w/13;directions++;
 for(let u=0;u<13;u++)for(let v=0;v<13;v++)gram[u][v]+=a[u]*a[v]*weight;
}
const error=Math.max(...gram.flatMap((r,u)=>r.map((v,j)=>Math.abs(v-Number(j===u)))));
if(directions!==52||error>1e-12)throw Error("quadrature");
console.log(JSON.stringify({positiveLegendreTerms:coeff.map((a,l)=>({l,coefficient:a.map(String)})).filter(x=>x.l%2===0),vanishingOddTerms:6,lowerBoundDirections:28,constructiveDirections:directions,quadratureGramChecks:169,quadratureErrorBelow1e12:error<1e-12}));
