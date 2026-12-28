"use strict";
const full=process.argv.includes("--full");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class F{constructor(n,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}add(b){b=f(b);return new F(this.n*b.d+b.n*this.d,this.d*b.d)}sub(b){b=f(b);return this.add(new F(-b.n,b.d))}mul(b){b=f(b);return new F(this.n*b.n,this.d*b.d)}div(b){b=f(b);return new F(this.n*b.d,this.d*b.n)}eq(b){return this.sub(b).n===0n}lt(b){return this.sub(b).n<0n}num(){return Number(this.n)/Number(this.d)}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const f=(n,d)=>n instanceof F?n:new F(n,d), one=f(1),zero=f(0);
function ck(v,msg){if(!v)throw Error(msg)}
const stats={models:0,pairReconstruction:0,singularLP:0,forceIdentities:0,rangeChecks:0,monotonicChecks:0,endpointApproach:0,positiveTriples:0,validTriples:0,incompatibleTriples:0,positivityFailures:0,positivePairs:0,invalidPairs:0,ratioChecks:0,quadratures:0,velocityMomentChecks:0};
const raw={models:[],triples:[],pairs:[],quadrature:[],moments:[],endpoints:[]};
const rows=g=>[g.sub(1).div(g),one.div(g),one]; // channel = s - k*b
function project(g,s,b){return rows(g).map(k=>s.sub(k.mul(b)))}
function admissible(g,s,b){return zero.lt(s)&&b.lt(s)&&zero.lt(g.mul(s).sub(b.mul(2)))}
function invert(g,i,j,u,v){let k=rows(g);if(k[i].eq(k[j]))return u.eq(v)?{status:"family"}:{status:"inconsistent"};let b=u.sub(v).div(k[j].sub(k[i])),s=u.add(k[i].mul(b));return {s,b,C:g.mul(s).sub(b.mul(2)),status:admissible(g,s,b)?"unique":"invalid"}}
function analytic(g,L,Q){return {s:g.mul(L).sub(g.sub(1).mul(Q)),b:g.mul(L.sub(Q)),C:g.mul(g.sub(2).mul(L).add(f(3).sub(g).mul(Q)))}}
function ratio(g,beta){return g.sub(beta.mul(2)).div(one.sub(g.sub(1).div(g).mul(beta)))}
const gammas=[];for(let i=5;i<=32;i++)gammas.push(f(i,4));
for(const g of gammas){
 let upper=g.lt(2)?g.div(2):one, a=g.mul(2).div(g.sub(1)),z=g.lt(2)?zero:g.mul(g.sub(2)),lo=a.lt(z)?a:z,hi=a.lt(z)?z:a,prev=null;
 const bs=[];for(let j=-32;j<8;j++){let b=f(j,8);if(b.lt(upper))bs.push(b)}
 for(const beta of bs){
  let r=ratio(g,beta);
  ck(g.eq(3)?r.eq(3):lo.lt(r)&&r.lt(hi),"open ratio");stats.rangeChecks++;
  if(prev){ck(g.lt(3)?r.lt(prev):g.eq(3)?r.eq(prev):prev.lt(r),"ratio monotonic");stats.monotonicChecks++}prev=r;
  for(const s of [f(1,3),f(1),f(5,2),f(8),f(100)]){
   let b=s.mul(beta),[L,P,Q]=project(g,s,b),C=g.mul(s).sub(b.mul(2));
   ck(admissible(g,s,b)&&[L,P,Q].every(x=>zero.lt(x)),"positive model");
   let h=analytic(g,L,Q);ck(h.s.eq(s)&&h.b.eq(b)&&h.C.eq(C),"LQ inverse");
   ck(P.eq(g.sub(1).mul(L).sub(g.sub(2).mul(Q))),"closure");
   ck(L.add(P).add(Q).add(g.sub(3).mul(s)).eq(C),"trace force");
   if(g.eq(3))ck(C.eq(L.mul(3)),"gamma3");
   if(g.eq(2))ck(C.eq(Q.mul(2)),"gamma2");
   stats.forceIdentities+=5;let inv=[];
   for(const [i,j] of [[0,1],[0,2],[1,2]]){let o=invert(g,i,j,[L,P,Q][i],[L,P,Q][j]);if(i===0&&j===1&&g.eq(2)){ck(o.status==="family","LP rank");stats.singularLP++}else{ck(o.status==="unique"&&o.s.eq(s)&&o.b.eq(b)&&o.C.eq(C),"pair inverse");stats.pairReconstruction++}inv.push(o)}
   stats.models++;if(full)raw.models.push({g,beta,s,b,L,P,Q,C,inv});
  }
 }
 // Independent approaching endpoint witnesses, no floating comparisons.
 let leftGap=null,rightGap=null;
 for(const n of [10,100,1000,10000,100000]){
  let l=ratio(g,f(-n)),r=ratio(g,upper.sub(f(1,n))),gapL=l.sub(a),gapR=r.sub(z);
  if(g.lt(3)){gapL=a.sub(l);gapR=r.sub(z)}else if(!g.eq(3)){gapL=l.sub(a);gapR=z.sub(r)}
  ck(g.eq(3)?gapL.eq(0)&&gapR.eq(0):zero.lt(gapL)&&zero.lt(gapR),"endpoint sign");
  if(leftGap!==null)ck(g.eq(3)?gapL.eq(0)&&gapR.eq(0):gapL.lt(leftGap)&&gapR.lt(rightGap),"endpoint convergence");leftGap=gapL;rightGap=gapR;stats.endpointApproach+=2;if(full)raw.endpoints.push({g,n,l,r,a,z,gapL,gapR});
 }
 // Independent observed-grid pairs and triples, including invalid positives.
 const qgrid=[];for(let i=1;i<=12;i++)qgrid.push(f(i,4));
 for(const L of qgrid)for(const Q of qgrid){
   const h=analytic(g,L,Q),o=invert(g,0,2,L,Q);
   const q=Q.div(L),lower=g.lt(2)?f(2).sub(g).div(f(3).sub(g)):zero,upperQ=g.div(g.sub(1));
   let expected=lower.lt(q)&&q.lt(upperQ);
   ck(expected===(o.status==="unique"),"sharp Q/L admissibility");stats.ratioChecks++;
   ck(h.s.eq(o.s)&&h.b.eq(o.b)&&h.C.eq(o.C),"independent inverse");
   if(expected)stats.positivePairs++;else stats.invalidPairs++;
   if(full)raw.pairs.push({g,L,Q,q,lower,upperQ,expected,h});
   for(const P of qgrid){
    const compatible=P.eq(g.sub(1).mul(L).sub(g.sub(2).mul(Q)));
    // Simultaneously check all viable distinct channel inversions and forward values.
    const x=invert(g,1,2,P,Q),vals=project(g,x.s,x.b);
    let oracle=x.status==="unique"&&vals[0].eq(L);
    ck(oracle===(expected&&compatible),"triple gate");
    stats.positiveTriples++;if(oracle)stats.validTriples++;else if(!compatible)stats.incompatibleTriples++;else stats.positivityFailures++;
    if(full)raw.triples.push({g,L,P,Q,compatible,expected,oracle})
   }
 }
}
// Independently integrate along z/R=exp(u): weight du = exp(u)*(1+exp(2u))^(-g/2).
function simpson(fn,a,b,n=8192){let h=(b-a)/n,total=fn(a)+fn(b);for(let i=1;i<n;i++)total+=(i%2?4:2)*fn(a+i*h);return total*h/3}
function near(a,b,t=1e-8){ck(Math.abs(a-b)<t*Math.max(1,Math.abs(b)),"quadrature "+a+" != "+b)}
let maxProjectionError=0,maxMomentError=0;
for(const gf of gammas){let g=gf.num(),a=-40,z=40/(g-1),w=u=>{let q=2*u;let log1=q>30?q:Math.log1p(Math.exp(q));return Math.exp(u-g*log1/2)};
 let den=simpson(w,a,z),q2=simpson(u=>w(u)/(1+Math.exp(2*u)),a,z)/den;
 near(q2,(g-1)/g);stats.quadratures++;
 for(const beta of [-3,-1,0,0.25,0.5,0.75,0.875])if(beta<Math.min(1,g/2)){
  const C=7,s=C/(g-2*beta),t=s*(1-beta);
  const L=simpson(u=>{let q=1/(1+Math.exp(2*u));return w(u)*(s*(1-q)+t*q)},a,z)/den;
  const P=simpson(u=>{let q=1/(1+Math.exp(2*u));return w(u)*(s*q+t*(1-q))},a,z)/den;
  const Q=simpson(u=>w(u)*t,a,z)/den;
  const expected=[s*(1-beta*(g-1)/g),s*(1-beta/g),t];
  [L,P,Q].forEach((x,i)=>{near(x,expected[i]);maxProjectionError=Math.max(maxProjectionError,Math.abs(x-expected[i]))});stats.quadratures+=3;if(full)raw.quadrature.push({g,beta,C,s,t,den,q2,L,P,Q,expected});
 }
}
// Tangential distribution: y=v_t^2/(2s) follows shape 1-beta. Integrate density in log y, independently Gaussian radial.
for(const beta of [-8,-3,-1,0,0.25,0.5,0.75,0.875,0.9375]){
 let shape=1-beta,a=-40/shape,z=6,h=u=>Math.exp(shape*u-Math.exp(u)),den=simpson(h,a,z,32768);
 let y=simpson(u=>h(u)*Math.exp(u),a,z,32768)/den;
 let normal=x=>Math.exp(-x*x/2),rad=simpson(x=>x*x*normal(x),-12,12)/simpson(normal,-12,12);
 near(y,shape);near(rad,1);stats.velocityMomentChecks+=2;maxMomentError=Math.max(maxMomentError,Math.abs(y-shape),Math.abs(rad-1));
 if(full)raw.moments.push({beta,shape,den,y,rad});
}
const summary={run:525,scope:"steady spherical scale-free collisionless tracer; synthetic only; no data fit",stats,maxProjectionError,maxMomentError,example:{g:4,L:100,models:[{beta:0,s:100,Q:100,C:400},{beta:0.5,s:160,Q:80,C:480}],positiveButInvalidQ:150},full};
console.log(JSON.stringify(full?{...summary,raw}:summary));
