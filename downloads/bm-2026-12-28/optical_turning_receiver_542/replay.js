"use strict";
const full=process.argv.includes("--full"),rows=[],counts={polynomial:0,abel:0,forward:0,identity:0,finiteFamilies:0,hermiteRecoveries:0,pairedReadings:0,offSample:0,positivity:0,clockGauge:0,numeric:0};let maxErr=0;
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],fmt=a=>a[1]===1n?String(a[0]):a.join("/"),num=a=>Number(a[0])/Number(a[1]),qa=a=>Q(abs(a[0]),a[1]);
function ck(x,msg){if(!x)throw Error(msg)}
const val=(a,z)=>a.reduceRight((t,e)=>add(e,mul(t,z)),Z), der=a=>a.slice(1).map((x,i)=>mul(x,Q(i+1)));
function polyMul(a,b){let c=Array(a.length+b.length-1).fill(Z);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=add(c[i+j],mul(x,y))));return c;}
const C=[O],D=[Q(1,3)];for(let i=1;i<=30;i++){C.push(mul(C[i-1],Q(2*i,2*i+1)));D.push(div(C[i],Q(2*i+3)))}
function scalePoly(a,c){return a.map((x,i)=>mul(x,c[i]))}
function inv(a,c){return a.map((x,i)=>div(x,c[i]))}
// Independent expansion in t^2/z: (1-s^2)^j; exact binomial integration.
function binom(n,k){let p=1n;for(let i=1;i<=k;i++)p=p*BigInt(n-i+1)/BigInt(i);return p}
function integralBasis(j,power){let a=Z;for(let i=0;i<=j;i++)a=add(a,Q((i%2?-1n:1n)*binom(j,i),2*i+power+1));return a}
for(let j=0;j<=20;j++){ck(eq(C[j],integralBasis(j,0))&&eq(D[j],integralBasis(j,2)),"basis");counts.forward+=2}
function readings(p,B,y){let z=Q(B-y),A=val(scalePoly(p,C),z),H=val(scalePoly(p,D),z),T=add(mul(Q(y),A),mul(z,H));return {A,H,T};}
function check(p,B,y){let z=Q(B-y),R=readings(p,B,y),A=Z,H=Z,u=O;for(let j=0;j<p.length;j++){A=add(A,mul(mul(p[j],u),integralBasis(j,0)));H=add(H,mul(mul(p[j],u),integralBasis(j,2)));u=mul(u,z)}
 ck(eq(A,R.A)&&eq(H,R.H),"independent forward");counts.forward+=2;
 // T/sqrt(z) = Abel transform of f(x)=x P(x); coefficients in z.
 const f=polyMul(p,[Q(B),Q(-1)]),t=scalePoly(f,C);
 ck(eq(val(t,z),R.T),"time transform");counts.forward++;
 ck(inv(t,C).every((v,i)=>eq(v,f[i]))&&inv(scalePoly(p,C),C).every((v,i)=>eq(v,p[i])),"inverse");counts.abel+=2;
 const h=scalePoly(p,D),hp=val(der(h),z);
 ck(eq(R.A,add(mul(Q(3),R.H),mul(mul(Q(2),z),hp))),"angle derivative");
 // T'(b)=b Theta'(b) equivalently derivative of T(y). With normalized t,A: 2 T_y = A + 2y A_y (including sqrt z).
 const aa=scalePoly(p,C),ap=val(der(aa),z),tp=val(der(t),z);
 ck(eq(sub(neg(R.T),mul(mul(Q(2),z),tp)),sub(mul(Q(B-2*y),R.A),mul(Q(2*y),mul(z,ap)))),"time-angle derivative");counts.identity+=2;
 // numerical Simpson in s ∈ [0,1] after exact substitution; this avoids singular endpoint.
 const N=100, pn=p.map(num);let an=0,tn=0,hnum=0;for(let k=0;k<=N;k++){let s=k/N,x=y+(B-y)*s*s,pp=pn.reduceRight((a,c)=>a*(B-x)+c,0),w=k===0||k===N?1:k%2?4:2;an+=w*pp;tn+=w*x*pp;hnum+=w*s*s*pp}for(const [a,b] of [[an/(3*N),num(R.A)],[tn/(3*N),num(R.T)],[hnum/(3*N),num(R.H)]]){let err=Math.abs(a-b)/(1+Math.abs(b));maxErr=Math.max(maxErr,err);ck(err<0.00002,"numeric");counts.numeric++}
 return {y,A:fmt(R.A),H:fmt(R.H),T:fmt(R.T)};
}
for(let B=4;B<=10;B++)for(let deg=0;deg<=6;deg++)for(let seed=0;seed<10;seed++){const p=Array.from({length:deg+1},(_,j)=>Q(1+(j*5+seed*3)%7,1+(j+seed)%4));const result=[];for(let y=1;y<B;y++)result.push(check(p,B,y));counts.polynomial++;rows.push({kind:"positive-polynomial",B,p:p.map(fmt),result});}
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=M.findIndex((r,i)=>i>=j&&r[j][0]!==0n);ck(k>=0,"Hermite rank");[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>div(x,v));for(let i=0;i<n;i++)if(i!==j){let v=M[i][j];M[i]=M[i].map((x,h)=>sub(x,mul(v,M[j][h])));}}return M.map(r=>r[n])}
function comb(a,k,start=0,p=[]){if(!k)return [p];let out=[];for(let i=start;i<=a.length-k;i++)out.push(...comb(a,k-1,i+1,[...p,a[i]]));return out;}
for(let B=5;B<=10;B++)for(let k=1;k<=Math.min(4,B-2);k++)for(const ys of comb(Array.from({length:B-1},(_,i)=>i+1),k)){let h=[O];for(const y of ys){const z=B-y;h=polyMul(h,[Q(z*z),Q(-2*z),O])}const p=inv(h,D),M=p.reduce((a,v,j)=>add(a,mul(qa(v),Q(BigInt(B-1)**BigInt(j)))),Z),eps=div(O,mul(Q(2),add(O,M)));
 const plus=p.map((v,j)=>add(j===0?O:Z,mul(eps,v))),minus=p.map((v,j)=>sub(j===0?O:Z,mul(eps,v)));ck(num(mul(eps,M))<0.5,"positivity bound");counts.positivity++;
 // Independent exact Hermite solve for degree <=2k-1, from paired readings only.
 const truth=Array.from({length:2*k},(_,i)=>Q(1+(i*7+B)%11,1+i%3)), Mx=[],rhs=[];
 for(const y of ys){const z=Q(B-y),R=readings(truth,B,y),qq=div(sub(R.T,mul(Q(y),R.A)),z),qp=div(sub(R.A,mul(Q(3),qq)),mul(Q(2),z));let powers=[O];for(let j=1;j<2*k;j++)powers.push(mul(powers[j-1],z));Mx.push(powers,powers.map((_,j)=>j?mul(Q(j),powers[j-1]):Z));rhs.push(qq,qp)}
 const restored=inv(solve(Mx,rhs),D);ck(restored.every((v,j)=>eq(v,truth[j])),"Hermite recovery");counts.hermiteRecoveries++;
 const equal=[];for(const y of ys){const a=readings(plus,B,y),b=readings(minus,B,y);ck(eq(a.A,b.A)&&eq(a.T,b.T),"paired equality");counts.pairedReadings+=2;equal.push({y,A:fmt(a.A),T:fmt(a.T)})}
 const off=[];for(let y=1;y<B;y++)if(!ys.includes(y)){let a=readings(plus,B,y),b=readings(minus,B,y);ck(!(eq(a.A,b.A)&&eq(a.T,b.T)),"off sample");counts.offSample++;off.push({y,plus:[fmt(a.A),fmt(a.T)],minus:[fmt(b.A),fmt(b.T)]})}
 ck(p.length===2*k+1,"degree");counts.finiteFamilies++;rows.push({kind:"finite-paired-null",B,ys,h:h.map(fmt),p:p.map(fmt),eps:fmt(eps),hermiteTruth:truth.map(fmt),hermiteRecovered:restored.map(fmt),plus:plus.map(fmt),minus:minus.map(fmt),equal,off});
}
// Finite anchor lapse gauge: alpha(u)=1+eps times squared roots at clock anchors, r=alpha*u increasing for u∈[1,U].
// Bound alpha' by coefficient sum with |u|<=U, choose conservative epsilon.
for(let U=3;U<=8;U++)for(let k=1;k<=Math.min(3,U-1);k++)for(const anchors of comb(Array.from({length:U},(_,i)=>i+1),k)){let p=[O];for(const a of anchors)p=polyMul(p,[Q(a*a),Q(-2*a),O]);const bound=p.reduce((v,c,j)=>add(v,mul(qa(c),Q(BigInt(j+1)*BigInt(U)**BigInt(j)))),Z),eps=div(O,mul(Q(2),add(O,bound)));let details=[];for(let u=1;u<=U;u++){let a=add(O,mul(eps,val(p,Q(u)))),dr=add(a,mul(mul(Q(u),eps),val(der(p),Q(u))));ck(a[0]>0n&&dr[0]>0n,"clock gauge");if(anchors.includes(u))ck(eq(a,O),"clock anchor");else ck(!eq(a,O),"different clock");let A=div(a,dr);ck(eq(div(mul(A,dr),a),O),"same F");counts.clockGauge++;details.push({u,alpha:fmt(a),r:fmt(mul(a,Q(u))),A:fmt(A)});}rows.push({kind:"clock-gauge",U,anchors,p:p.map(fmt),eps:fmt(eps),details});}
const fixture=rows.find(r=>r.kind==="finite-paired-null"&&r.B===5&&r.ys.length===1&&r.ys[0]===2);
let out={run:542,counts,maxNormalizedSimpsonError:maxErr,fixture,scope:"static spherical monotone optical branch; analytic polynomial and finite receiver, not physical observation"};if(full)out.rows=rows;console.log(JSON.stringify(out));

