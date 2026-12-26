"use strict";
const ck=(v,m)=>{if(!v)throw Error(m)},sum=a=>a.reduce((s,v)=>s+v,0),rr=x=>Number(x.toPrecision(12)),rel=(a,b)=>Math.abs(a-b)/Math.max(1e-25,Math.abs(a),Math.abs(b));
let checks={syntheticCases:0,dualPointChecks:0,primalMomentChecks:0,gridTriples:0,gridFeasibleVertices:0,gridBounds:0,gridPlusExact:0,feasibilityChecks:0,compactCases:0,compactTailChecks:0,physicalFieldChecks:0,strictThird:0,unboundedMassWitnesses:0},max={negativeMinorant:0,momentResidual:0,gridExactResidual:0,fieldRelative:0,tailExcess:0};
function model(delta,a,l){let c=delta**1.5;const h=u=>u/(a-(a-1)*u**(2/3))**1.5,dh=u=>a/(a-(a-1)*u**(2/3))**2.5,f=u=>c*u/(1-u**(2/3))**1.5,df=u=>c/(1-u**(2/3))**2.5;return {delta,a,l,h,dh,f,df};}
function solve(M,m,H){let {l,h,f,dh,df}=M,lower=h(m),upper=h(l)+(m-l)*(1-h(l))/(1-l);
 if(m<l||m>=1||H<lower-2e-13||H>=upper+2e-13)return null;
 if(Math.abs(H-lower)<1e-14)return {v:m,w:1,mass:f(m),lower,upper,minorant:u=>f(m)+df(m)*(u-m)};
 if(!(H<upper))return null;
 let chord=v=>h(l)+(m-l)*(h(v)-h(l))/(v-l),lo=m,hi=1;
 for(let j=0;j<80;j++){let v=(lo+hi)/2;if(chord(v)<H)lo=v;else hi=v;}let v=(lo+hi)/2,w=(m-l)/(v-l),mass=(1-w)*f(l)+w*f(v);
 ck(w>0&&w<1+1e-12&&v<1,"node");
 let C=(f(l)-f(v)-df(v)*(l-v))/(h(l)-h(v)-dh(v)*(l-v)),minorant=u=>f(v)+df(v)*(u-v)+C*(h(u)-h(v)-dh(v)*(u-v));
 let err=Math.max(Math.abs((1-w)*l+w*v-m),Math.abs((1-w)*h(l)+w*h(v)-H));
 max.momentResidual=Math.max(max.momentResidual,err);ck(err<2e-12,"moment");checks.primalMomentChecks+=2;
 for(let j=0;j<=100;j++){let u=l+(1-l)*j/101,e=(minorant(u)-f(u))/Math.max(1,Math.abs(f(u)),Math.abs(minorant(u)));max.negativeMinorant=Math.max(max.negativeMinorant,e);ck(e<2e-8,"minorant");checks.dualPointChecks++;}
 return {v,w,mass,lower,upper,minorant};
}
// Exact structure of independent discrete LP: a vertex has at most three
// nonzero weights for the three equality rows. Enumerate all triples.
function gridMin(M,m,H,G){let best=Infinity,uv=G.map(u=>[u,M.h(u),M.f(u)]);
 for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)for(let k=j+1;k<G.length;k++){
 let [x,hx,fx]=uv[i],[y,hy,fy]=uv[j],[z,hz,fz]=uv[k],det=(y-x)*(hz-hx)-(z-x)*(hy-hx);checks.gridTriples++;if(Math.abs(det)<1e-16)continue;
 let b=((m-x)*(hz-hx)-(z-x)*(H-hx))/det,c=((y-x)*(H-hx)-(m-x)*(hy-hx))/det,a=1-b-c;
 if(Math.min(a,b,c)<-1e-9)continue;checks.gridFeasibleVertices++;best=Math.min(best,a*fx+b*fy+c*fz);
 }
 return best;}
let seed=438;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let strict=0;
for(let i=0;i<360;i++){let delta=.2+rnd(40)/5,a=1.2+rnd(40)/5,l=(1+delta*(.2+rnd(7)/10))**-1.5,M=model(delta,a,l),G=Array.from({length:19},(_,j)=>l+(1-l)*j/20),p=1+rnd(7),q=10+rnd(8),w=(1+rnd(8))/10,m=(1-w)*G[p]+w*G[q],H=(1-w)*M.h(G[p])+w*M.h(G[q]),actual=(1-w)*M.f(G[p])+w*M.f(G[q]),S=solve(M,m,H);ck(S!==null,"fixture");
 let min=gridMin(M,m,H,G),ext=gridMin(M,m,H,[...G,S.v].sort((a,b)=>a-b).filter((u,j,A)=>!j||u-A[j-1]>1e-12));
 ck(S.mass<=min*(1+2e-8)&&min<=actual*(1+2e-8),"grid bounds");checks.gridBounds+=2;let e=rel(ext,S.mass);max.gridExactResidual=Math.max(max.gridExactResidual,e);ck(e<2e-8,"grid equality with extremizer");checks.gridPlusExact++;
 ck(S.mass>=M.f(m)*(1-2e-10),"Jensen");if(S.mass>M.f(m)*(1+1e-6))strict++;checks.syntheticCases++;
 ck(solve(M,m,S.lower-.001)===null&&solve(M,m,S.upper+.001)===null,"infeasible bounds");checks.feasibilityChecks+=2;
}
// Direct tail interval for residual dimensionless force F_add(s)/GM (L=1).
function residual(r,N){let s=0,c=0;for(let j=1;j<=N;j++){let x=2/(r*r+j*j)**1.5-c,y=s+x;c=(y-s)-x;s=y;}let lo=s+(1+r*r/(N+1)**2)**-1.5/(N+1)**2,hi=s+1/N**2;return {x:(lo+hi)/2,lo,hi};}
let panels=[],unboundedExample=null;
for(let r1 of [.25,.5,1,2,4,8])for(let [f2,f3] of [[1.25,2],[1.5,3],[2,4]]){
 let r2=r1*f2,r3=r1*f3,delta=f2*f2-1,a=(f3*f3-1)/delta,tmax=r1*r1/(r1*r1+1),l=(1+delta*tmax)**-1.5,M=model(delta,a,l);
 let Fs=[r1,r2,r3].map(r=>{let b=residual(r,32768),c=residual(r,65536),e=Math.max(0,b.lo-c.x,c.x-b.hi)/c.x;ck(e<1e-12,"tail");checks.compactTailChecks++;max.tailExcess=Math.max(max.tailExcess,e);return c.x;});
 let m0=r1**3*Fs[0],m=Fs[1]/Fs[0],H=Fs[2]/Fs[0],S=solve(M,m,H);ck(S!==null,"compact feasible");
 let z=u=>r1*Math.sqrt(delta/(u**(-2/3)-1)-1),z0=z(l),z1=z(S.v),mass0=m0*(1-S.w)*M.f(l),mass1=m0*S.w*M.f(S.v),two=1+m0*M.f(m),three=1+mass0+mass1;
 ck(three>two,"third tightens");checks.strictThird++;
 for(let i=0;i<3;i++){let r=[r1,r2,r3][i],got=mass0/(r*r+z0*z0)**1.5+mass1/(r*r+z1*z1)**1.5,e=rel(got,Fs[i]);ck(e<2e-8,"field");checks.physicalFieldChecks++;max.fieldRelative=Math.max(max.fieldRelative,e);}
 let ratios=[];for(let f of [.5,1,1.25,1.5,2,3,4,10,100]){let r=r1*f,tar=1/r**3+residual(r,65536).x,got=1/r**3+mass0/(r*r+z0*z0)**1.5+mass1/(r*r+z1*z1)**1.5;ratios.push([f,rr(got/tar)]);}
 if(r1===1&&f2===1.5){let eps=.05;const valid=u=>{let mm=(m-eps*u)/(1-eps),hh=(H-eps*M.h(u))/(1-eps);return mm>l&&mm<1&&hh>M.h(mm)&&hh<M.h(l)+(mm-l)*(1-M.h(l))/(1-l)};while(!valid(1))eps/=2;let rows=[];for(let u of [1-1e-2,1-1e-4,1-1e-6]){let mm=(m-eps*u)/(1-eps),hh=(H-eps*M.h(u))/(1-eps),V=solve(M,mm,hh);ck(V!==null,'residual moments');let total=1+m0*((1-eps)*V.mass+eps*M.f(u));ck(total>=three*(1-1e-10),'mass floor');rows.push({u,totalMass:rr(total),correctedMean:rr(mm),correctedThird:rr(hh)});checks.unboundedMassWitnesses++;}ck(rows[2].totalMass>rows[1].totalMass&&rows[1].totalMass>rows[0].totalMass,'unbounded witnesses');unboundedExample={radii:[r1,r2,r3],eps,minimumMass:rr(three),rows};}panels.push({radii:[r1,r2,r3],residualForces:Fs.map(rr),uLower:rr(l),mean:rr(m),thirdMean:rr(H),thirdFeasibleRange:[rr(S.lower),rr(S.upper)],twoRadiusMinimumMass:rr(two),threeRadiusMinimumMass:rr(three),pairDistances:[rr(z0),rr(z1)],pairMasses:[rr(mass0),rr(mass1)],forceRatioAtR1Multiples:ratios});checks.compactCases++;
}
console.log(JSON.stringify({checks,max,syntheticThirdStrict:strict,unboundedExample,panels},null,2));
