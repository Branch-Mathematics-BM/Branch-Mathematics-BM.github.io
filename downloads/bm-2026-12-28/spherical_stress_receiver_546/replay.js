"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>Math.sign(Number(sub(a,b)[0])),str=a=>a[1]===1n?String(a[0]):a.join("/");
const z=q(0),o=q(1),t=q(2),three=q(3),four=q(4);
const sum=(...a)=>a.reduce(add,z),prod=(...a)=>a.reduce(mul,o),le=(a,b)=>cmp(a,b)<=0,ge=(a,b)=>cmp(a,b)>=0,eq=(a,b)=>cmp(a,b)===0;
let checks=0;function ck(a,label){checks++;if(!a)throw Error(label)}
const min=(...a)=>a.reduce((a,b)=>le(a,b)?a:b);
function stress(s,w,a,b){return [sub(sub(o,w),b),sub(mul(add(o,mul(t,s)),w),o),add(mul(w,add(sq(s),a)),div(mul(add(o,s),b),t))]}
function gates([R,P,Q]){let n=ge(add(R,P),z)&&ge(add(R,Q),z);return [n,n&&ge(R,z),n&&ge(sub(R,P),z)&&ge(sub(R,Q),z),n&&ge(sum(R,P,mul(t,Q)),z)]}
function bounds(s,w,a){const N1=prod(t,s,w),N2=div(mul(t,add(o,mul(w,sub(add(sq(s),a),o)))),sub(o,s)),W=sub(o,w),D1=sub(t,prod(t,add(o,s),w)),D2=div(mul(t,sub(o,mul(w,sum(o,sq(s),a)))),add(three,s)),S=neg(div(prod(t,w,sum(s,sq(s),a)),s));return [min(N1,N2),min(N1,N2,W),min(N1,N2,D1,D2),S]}
let count={jets:0,nec:0,wec:0,dec:0,sec:0,isotropic:0,vacuum:0,constant:0,isotropy_sol:0,ambiguity:0,point_vacuum_false:0,epicycle:0,scale:0};let rows=[];
function test(s,w,a,b,r,B,kind){
 const [R,P,Q]=stress(s,w,a,b),g=gates([R,P,Q]),[N,W,D,S]=bounds(s,w,a);
 ck(g[0]===le(b,N),"NEC");ck(g[1]===le(b,W),"WEC");ck(g[2]===le(b,D),"DEC");ck(g[3]===(le(b,N)&&ge(b,S)),"SEC");
 const B1=div(prod(t,s,B),r),B2=div(prod(t,B,sum(a,neg(s),mul(t,sq(s)))),sq(r)),w1=div(b,r);
 const R2=sub(sub(o,w),mul(r,w1)),P2=sum(w,neg(o),div(prod(r,w,B1),B));
 const Q2=mul(sq(r),sum(prod(w,sum(div(B2,mul(t,B)),neg(div(sq(B1),mul(four,sq(B)))),div(B1,prod(t,r,B)))),prod(w1,sum(div(B1,mul(four,B)),div(o,mul(t,r))))));
 ck(eq(R,R2)&&eq(P,P2)&&eq(Q,Q2),"Einstein components");
 const rPprime=sum(prod(t,a,w),mul(add(o,mul(t,s)),b));
 ck(eq(sub(rPprime,mul(t,P)),sum(neg(mul(add(R,P),s)),mul(t,sub(Q,P)))),"TOV");
 const iso=div(mul(t,sub(mul(w,sub(sum(o,mul(t,s)),add(sq(s),a))),o)),add(o,s));
 ck(eq(P,Q)===eq(b,iso),"isotropy");
 // Independent optical and epicyclic transformation at point: u^2=r^2/B, F^2=1/[w(1-s)^2].
 const u2=div(sq(r),B),F2=div(o,mul(w,sq(sub(o,s)))),Ncirc=add(div(a,sub(o,s)),mul(t,s)),kap=div(Ncirc,prod(F2,sub(o,s),u2));
 if(!eq(Ncirc,z)){ck(eq(w,div(mul(kap,u2),mul(Ncirc,sub(o,s)))),"epicycle inversion");count.epicycle++}else ck(eq(kap,z),"marginal");
 const C=q(3,2),rC=mul(C,r);ck(eq(div(R,sq(rC)),div(div(R,sq(r)),sq(C)))&&eq(div(P,sq(rC)),div(div(P,sq(r)),sq(C)))&&eq(div(Q,sq(rC)),div(div(Q,sq(r)),sq(C))),"scale");count.scale++;
 count.jets++;["nec","wec","dec","sec"].forEach((k,i)=>{if(g[i])count[k]++});if(eq(P,Q))count.isotropic++;
 if(full)rows.push({kind,s:str(s),w:str(w),a:str(a),b:str(b),r:str(r),beta:str(B),stress:[R,P,Q].map(str),components:[R2,P2,Q2].map(str),gates:g,bounds:[N,W,D,S].map(str),isotropy_b:str(iso),u2:str(u2),F2:str(F2),kappa2:str(kap)});
 return [R,P,Q];
}
const ss=[q(1,10),q(1,4),q(1,2),q(3,4),q(9,10)],ww=[q(1,8),q(1,3),q(1,2),q(3,4),q(1),q(5,4),q(2)],aa=[q(-2),q(-1,2),z,q(1,2),q(2)],bb=[q(-3),q(-1),q(-1,4),z,q(1,4),q(1),q(3)];
for(const s of ss)for(const w of ww)for(const a of aa){let [N,W,D,S]=bounds(s,w,a);const iso=div(mul(t,sub(mul(w,sub(sum(o,mul(t,s)),add(sq(s),a))),o)),add(o,s));for(const b of [...bb,N,W,D,S,iso])test(s,w,a,b,q(2),q(3,5),"grid");}
for(const s of ss)for(const w of [...ww,div(o,add(o,s)),div(o,sub(o,sq(s))),div(o,sub(sum(o,mul(t,s)),sq(s)))]){let x=test(s,w,z,z,q(3),q(2),"constant"),g=gates(x);ck(g[0]===le(w,div(o,sub(o,sq(s)))),"constant NEC");ck(g[1]===le(w,o),"constant WEC");ck(g[2]===le(w,div(o,add(o,s))),"constant DEC");ck(g[3]===g[0],"constant SEC");count.constant++}
for(const s of ss){let k=sub(sum(o,mul(t,s)),sq(s)),W=div(o,k),ex=div(mul(t,k),add(o,s));
 for(const c of [q(-1,10),z,q(1,10),q(1,2)]){const w=add(W,c),b=mul(ex,c);if(!ge(w,z)||eq(w,z))continue;let [R,P,Q]=test(s,w,z,b,o,o,"isotropy solution at reference");ck(eq(P,Q),"isotropy ODE");count.isotropy_sol++}
}
for(let M=1;M<=8;M++)for(let r=3*M+1;r<=3*M+20;r++){const rr=q(r),m=q(M),w=sub(o,div(mul(t,m),rr)),s=div(m,sub(rr,mul(t,m))),b=div(mul(t,m),rr),a=neg(div(mul(rr,m),sq(sub(rr,mul(t,m)))));let x=test(s,w,a,b,rr,w,"Schwarzschild");ck(x.every(y=>eq(y,z)),"vacuum");count.vacuum++;
 let bad=test(s,w,add(a,o),b,rr,w,"pointwise vacuum counterexample");ck(eq(bad[0],z)&&eq(bad[1],z)&&!eq(bad[2],z),"pointwise not vacuum");count.point_vacuum_false++;
}
for(const s of ss)for(const w of ww)for(const a of aa){const x=test(s,w,a,z,o,o,"same point optical/circular A"),y=test(s,w,a,q(1,4),o,o,"same point optical/circular B");ck(!eq(x[0],y[0])&&eq(x[1],y[1])&&!eq(x[2],y[2]),"point ambiguity");count.ambiguity++}
console.log(JSON.stringify(full?{schema:"bm-run546-full",counts:count,assertions:checks,rows}:{schema:"bm-run546",counts:count,assertions:checks,full_rows:count.jets}));
