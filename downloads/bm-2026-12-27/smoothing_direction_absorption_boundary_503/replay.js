"use strict";
const full=process.argv.includes("--full"),raw={pairs:[],triples:[],supports:[],threeModes:[],absorption:[],flux:[],physicalNumeric:[]};
const C={pairContracts:0,pairPSDChecks:0,pairDirectionChecks:0,pairExpansion:0,pairDegenerate:0,pairCompression:0,positiveDivergenceCompression:0,pairGlobalChecks:0,timeChecks:0,timePositive:0,supportContracts:0,supportDirectionChecks:0,supportGuaranteed:0,supportFailAtSpecifiedPosterior:0,supportLoose:0,threeModeContracts:0,threeModeDerivativeChecks:0,threeModeDiameterFalseRejection:0,absorptionContracts:0,absorptionPolynomialChecks:0,absorptionMixedVariance:0,absorptionShrinkOutward:0,uniformLossChecks:0,gaugeChecks:0,numericDerivativeChecks:0,maxNumericError:0};
function ck(x,m){if(!x)throw Error(m)}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
function Q(a,b=1){a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),eq=(a,b)=>cmp(a,b)===0,str=a=>a[0]+"/"+a[1],num=a=>Number(a[0])/Number(a[1]);
const zero=Q(0),one=Q(1),two=Q(2),four=Q(4);
const vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vmul=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),zero);
const mv=(A,x)=>A.map(r=>dot(r,x)),outer=(x,y)=>x.map(a=>y.map(b=>mul(a,b))),madd=(A,B)=>A.map((r,i)=>vadd(r,B[i])),msub=(A,B)=>A.map((r,i)=>vsub(r,B[i])),mscale=(A,k)=>A.map(r=>vmul(r,k));
const det=A=>A.length===0?one:A.length===1?A[0][0]:A[0].reduce((s,x,j)=>add(s,mul(j%2?neg(x):x,det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))))),zero);
function inertiaPSD(A){let p=true,strict=true;for(let m=1;m<(1<<A.length);m++){let ids=A.map((_,i)=>i).filter(i=>m>>i&1),d=det(ids.map(i=>ids.map(j=>A[i][j])));if(sg(d)<0)p=false;if(sg(d)<=0)strict=false}return p?(strict?1:0):-1}
function inverse2(S){const d=det(S);return [[div(S[1][1],d),div(neg(S[0][1]),d)],[div(neg(S[1][0]),d),div(S[0][0],d)]]}
const diag=v=>v.map((x,i)=>v.map((_,j)=>i===j?x:zero)),trace=A=>A.reduce((s,r,i)=>add(s,r[i]),zero);
const matStr=A=>A.map(r=>r.map(str));
let seed=503;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const dirs=[[-2,-1],[-1,-2],[-1,0],[-1,1],[0,1],[1,1],[1,2],[2,-1],[2,1]].map(x=>x.map(y=>Q(y)));
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=-2;c<=2;c++)if(a*b>c*c){
 const S0=[[Q(a),Q(c)],[Q(c),Q(b)]];
 for(let ti=0;ti<=4;ti++)for(let dx=0;dx<=5;dx++)for(let dy=-3;dy<=3;dy++)if(dx||dy){
  const S=madd(S0,diag([Q(ti,2),Q(ti,2)])),Sinv=inverse2(S),d=[Q(dx),Q(dy)],w=mv(Sinv,d),m=dot(d,w);
  const GG=msub(mscale(S,four),outer(d,d)),globalClass=cmp(four,m);ck(inertiaPSD(GG)===globalClass,"global condition");C.pairGlobalChecks++;
  if(ti===0&&globalClass<0)C.timePositive++;
  // Global threshold bracket: along increasing time, the minimum eigenvalue test
  // is equivalent to monotone Mahalanobis diameter. At t after a safe upper bound,
  // every direction is strict.
  if(ti===0){let lo=0,hi=4*(dx*dx+dy*dy+1);while(hi-lo>1){let mid=(lo+hi)>>1,sm=madd(S0,diag([Q(mid,2),Q(mid,2)]));let cond=cmp(four,dot(d,mv(inverse2(sm),d)))>=0,oracle=inertiaPSD(msub(mscale(sm,four),outer(d,d)))>=0;ck(cond===oracle,"time bracket");C.timeChecks++;if(cond)hi=mid;else lo=mid}
   if(globalClass>=0)hi=0;else{let sh=madd(S0,diag([Q(hi,2),Q(hi,2)])),sl=madd(S0,diag([Q(lo,2),Q(lo,2)]));ck(inertiaPSD(msub(mscale(sh,four),outer(d,d)))>=0&&inertiaPSD(msub(mscale(sl,four),outer(d,d)))<0,"critical time bound")}
   if(full)raw.triples.push([a,b,c,dx,dy,hi===0?0:lo,hi]);
  }
  for(let pi of [1,2,4,5,8,9]){
   const p=Q(pi,10),pq=mul(p,sub(one,p)),E=msub(Sinv,mscale(outer(w,w),pq)),pred=cmp(one,mul(pq,m)),actual=inertiaPSD(E);
   ck(actual===pred,"rank-one condition");C.pairContracts++;C.pairPSDChecks++;
   if(pred>0)C.pairExpansion++;else if(pred===0)C.pairDegenerate++;else {C.pairCompression++;if(sg(trace(E))>0)C.positiveDivergenceCompression++}
   // Independent quadratic formula using conditional projected means rather
   // than assembled strain; test arbitrary directions and the worst d itself.
   for(let u of [...dirs,d]){let z=mv(Sinv,u),h=dot(u,z),proj=dot(d,z),variance=mul(pq,mul(proj,proj)),direct=sub(h,variance);ck(eq(dot(u,mv(E,u)),direct),"quadratic identity");C.pairDirectionChecks++;}
   if(pred<0)ck(sg(dot(d,mv(E,d)))<0,"explicit compressive d");
   if(full)raw.pairs.push([a,b,c,ti,dx,dy,pi,str(m),matStr(E),pred,sg(trace(E)),globalClass]);
  }
 }
}
// Arbitrary finite center supports and arbitrary positive posterior weights.
// At a fixed point all such posterior weights can be realized by choosing
// positive prior weights proportional to posterior divided by Gaussian density.
for(let i=0;i<1200;i++){
 const a=1+rnd(6),b=1+rnd(6),c=rnd(5)-2;if(a*b<=c*c)continue;
 const S=[[Q(a),Q(c)],[Q(c),Q(b)]],Sinv=inverse2(S),n=3+rnd(4),pts=Array.from({length:n},()=>[Q(rnd(9)-4,2),Q(rnd(9)-4,2)]),weights=pts.map(()=>1+rnd(7)),sum=weights.reduce((s,x)=>s+x,0),p=weights.map(x=>Q(x,sum));
 let mu=[zero,zero];for(let j=0;j<n;j++)mu=vadd(mu,vmul(pts[j],p[j]));
 let cov=diag([zero,zero]),diam=zero;for(let j=0;j<n;j++){let d=vsub(pts[j],mu);cov=madd(cov,mscale(outer(d,d),p[j]));for(let k=0;k<j;k++){let v=vsub(pts[j],pts[k]),dist=dot(v,mv(Sinv,v));if(cmp(dist,diam)>0)diam=dist}}
 const guaranteed=cmp(diam,four)<=0,actual=inertiaPSD(msub(S,cov));
 ck(!guaranteed||actual>=0,"diameter guarantee");C.supportContracts++;if(guaranteed)C.supportGuaranteed++;else if(actual<0)C.supportFailAtSpecifiedPosterior++;else C.supportLoose++;
 for(let u of dirs){let vals=pts.map(z=>dot(z,u)),lo=vals.reduce((a,b)=>cmp(a,b)<0?a:b),hi=vals.reduce((a,b)=>cmp(a,b)>0?a:b),var1=dot(u,mv(cov,u)),var2=zero;
  for(let j=0;j<n;j++)for(let k=0;k<j;k++){let d=sub(vals[j],vals[k]);var2=add(var2,mul(mul(p[j],p[k]),mul(d,d)))}
  let width=sub(hi,lo),directionbound=div(mul(width,width),four);ck(eq(var1,var2)&&cmp(var1,directionbound)<=0,"pair covariance and Popoviciu");if(guaranteed)ck(cmp(directionbound,dot(u,mv(S,u)))<=0,"direction diameter");C.supportDirectionChecks++;
 }
 if(full)raw.supports.push({S:matStr(S),pts:pts.map(v=>v.map(str)),weights,diam:str(diam),cov:matStr(cov),guaranteed,actual});
}
// Exact symmetric three-component all-space boundary. q=b*cosh(z)>=b.
// q can be any real at least b, so derivative numerator decides global max.
for(let bn=1;bn<=12;bn++)for(let bd=2;bd<=12;bd++)for(let an=1;an<=16;an++){
 const b=Q(bn,bd),b2=mul(b,b),z=Q(an,4),candidate=sub(one,mul(two,b2)),qstar=cmp(candidate,b)>0?candidate:b;
 const f=q=>div(add(q,b2),mul(add(one,q),add(one,q)));
 const best=f(qstar),closed=cmp(b,Q(1,2))<=0?div(one,mul(four,sub(one,b2))):div(b,add(one,b));
 ck(eq(best,closed),"three-center optimum");
 const classify=cmp(one,mul(z,best));C.threeModeContracts++;if(cmp(z,one)>0&&classify>=0)C.threeModeDiameterFalseRejection++;
 for(let j=0;j<=16;j++){let q=add(b,Q(j,4)),v=f(q);ck(cmp(v,best)<=0,"global max grid");let derivative=sub(sub(one,q),mul(two,b2));ck(sg(derivative)===cmp(candidate,q),"derivative sign");C.threeModeDerivativeChecks++}
 if(full)raw.threeModes.push([bn,bd,an,str(qstar),str(best),classify]);
}
// Absorption \partial_t rho = kappa Delta rho - (alpha+sum a_i x_i^2) rho.
// A diagonal Gaussian's mass derivative and variance derivatives solve exact
// polynomial coefficient comparison. Independent normalized moment route.
for(let k=1;k<=4;k++)for(let s1=1;s1<=6;s1++)for(let s2=1;s2<=6;s2++)for(let a1=0;a1<=4;a1++)for(let a2=0;a2<=4;a2++){
 const K=Q(k,3),s=[Q(s1,2),Q(s2,2)],a=[Q(a1,5),Q(a2,5)],alpha=Q((a1+a2)%3,7);
 const ds=s.map((x,i)=>sub(mul(two,K),mul(mul(two,a[i]),mul(x,x))));
 let dlogM=neg(add(alpha,dot(a,s))),constant=sub(dlogM,ds.reduce((v,x,i)=>add(v,div(x,mul(two,s[i]))),zero)),targetConstant=neg(add(alpha,s.reduce((v,x)=>add(v,div(K,x)),zero)));
 ck(eq(constant,targetConstant),"Gaussian constant coefficient");C.absorptionPolynomialChecks++;
 for(let i=0;i<2;i++){
  const coeff=div(ds[i],mul(two,mul(s[i],s[i]))),target=sub(div(K,mul(s[i],s[i])),a[i]);
  ck(eq(coeff,target),"Gaussian quadratic coefficient");C.absorptionPolynomialChecks++;
  // Gaussian fourth moment 3s^2, minus s*E[x^2], gives covariance 2s^2.
  let moment=sub(mul(two,K),mul(a[i],sub(mul(Q(3),mul(s[i],s[i])),mul(s[i],s[i]))));
  ck(eq(moment,ds[i]),"independent moment balance");C.absorptionPolynomialChecks++;
 }
 C.absorptionContracts++;if(sg(ds[0])*sg(ds[1])<0)C.absorptionMixedVariance++;if(ds.some(x=>sg(x)<0)){C.absorptionShrinkOutward++;ck(s.every(x=>sg(div(K,x))>0),"outward local diffusion strain")}
 if(a1===0&&a2===0){ck(ds.every(d=>eq(d,mul(two,K)))&&eq(dlogM,neg(alpha)),"uniform loss");C.uniformLossChecks++}
 if(full)raw.absorption.push([k,s1,s2,a1,a2,str(alpha),ds.map(str),str(dlogM),s.map(x=>str(div(K,x)))]);
}
// Identical density and divergence with an independent solenoidal flux.
// Local stream function psi=alpha*rho(0)*x*y near origin with smooth cutoff.
// Division by rho gives the local trace-free diag(alpha,-alpha) change.
for(let k=1;k<=6;k++)for(let s=1;s<=6;s++)for(let a=-12;a<=12;a++){
 const lam=Q(k,s),alpha=Q(a,4),v=[add(lam,alpha),sub(lam,alpha)];ck(eq(add(...v),mul(two,lam)),"gauge divergence");
 C.gaugeChecks++;if(full)raw.flux.push([k,s,a,v.map(str),sg(v[0])*sg(v[1])<0]);
}
// Numerical independent differentiation of log mixture at actual spatial
// points with unequal prior weights; no numerical result used as exact proof.
let emax=0;for(let i=0;i<280;i++){
 const a=1+rnd(4),b=1+rnd(4),c=rnd(3)-1;if(a*b<=c*c)continue;
 const S=[[Q(a),Q(c)],[Q(c),Q(b)]],A=inverse2(S).map(r=>r.map(num)),d=[(rnd(7)-3)/2,(rnd(7)-3)/2],p0=(1+rnd(8))/10,u=[(rnd(9)-4)/2,(rnd(9)-4)/2],w=A.map(r=>r[0]*d[0]+r[1]*d[1]),m=d[0]*w[0]+d[1]*w[1];
 const log=(x,y)=>{let r=[x,y],z=[x-d[0],y-d[1]],q=v=>v[0]*(A[0][0]*v[0]+A[0][1]*v[1])+v[1]*(A[1][0]*v[0]+A[1][1]*v[1]);let l0=Math.log(1-p0)-q(r)/2,l1=Math.log(p0)-q(z)/2,M=Math.max(l0,l1);return M+Math.log(Math.exp(l0-M)+Math.exp(l1-M))};
 let posterior=1/(1+Math.exp(-(Math.log(p0/(1-p0))+u[0]*w[0]+u[1]*w[1]-m/2))),pred=A.map((r,j)=>r.map((v,l)=>-v+posterior*(1-posterior)*w[j]*w[l]));
 const h=0.001,[x,y]=u,center=log(x,y),n00=(log(x+h,y)-2*center+log(x-h,y))/(h*h),n11=(log(x,y+h)-2*center+log(x,y-h))/(h*h),n01=(log(x+h,y+h)-log(x+h,y-h)-log(x-h,y+h)+log(x-h,y-h))/(4*h*h);
 const errors=[Math.abs(n00-pred[0][0]),Math.abs(n11-pred[1][1]),Math.abs(n01-pred[0][1])];let e=Math.max(...errors);ck(e<0.00003,"numerical differentiation");emax=Math.max(emax,e);C.numericDerivativeChecks+=3;if(full)raw.physicalNumeric.push([a,b,c,d,p0,u,posterior,pred,[n00,n11,n01],errors]);
}
C.maxNumericError=Number(emax.toPrecision(8));console.log(JSON.stringify(C));if(full)console.log(JSON.stringify(raw));

