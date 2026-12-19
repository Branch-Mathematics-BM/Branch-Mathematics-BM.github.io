'use strict';
function invMean(l,r,m){return (l+r-m)/(l*r);}
function bound(a,m,s){
 if(s-m*m<1e-14)return [1/m,1/m];
 const t=(s-a*m)/(m-a),u=(m-s)/(1-m);
 return [invMean(u,1,m),invMean(a,t,m)];
}
let cases=0,tightening=0,maxViolation=0,maxAnchor=0,anchors=0;
for(const a of [.125,.25,.4,.5])
 for(let i=0;i<=10;i++)for(let j=i;j<=10;j++)for(let k=j;k<=10;k++)
 for(const w of [[1,1,1],[1,2,5],[6,2,1],[1,6,2]]){
  const x=[i,j,k].map(s=>a+(1-a)*s/10),W=w.reduce((u,v)=>u+v);
  const avg=f=>x.reduce((z,v,l)=>z+w[l]*f(v),0)/W;
  const m=avg(x=>x),s=avg(x=>x*x),z=avg(x=>1/x);
  const [lo,hi]=bound(a,m,s);maxViolation=Math.max(maxViolation,lo-z,z-hi);cases++;
  // Independent original-scale first moment low enough for every candidate.
  const m1=a/2,m2=m1*m,oldLo=m1*m1/m2,oldHi=Math.min(1,((1+a)*m1-m2)/a);
  if(m1*lo>oldLo+1e-12||m1*hi<oldHi-1e-12)tightening++;
 }
for(const a of [.125,.25,.5])for(let i=1;i<12;i++)for(let j=1;j<8;j++)for(const flip of [0,1]){
 const z=a+(1-a)*i/12,w=j/8,l=flip?z:a,r=flip?1:z;
 const m=w*l+(1-w)*r, s=w*l*l+(1-w)*r*r, v=w/l+(1-w)/r;
 const q=bound(a,m,s);maxAnchor=Math.max(maxAnchor,Math.abs(q[flip?0:1]-v));anchors++;
}
if(Math.max(maxViolation,maxAnchor)>1e-11)throw Error('bounds');
const a=.25,m=.6,s=.4,m1=.3,m2=m*m1,m3=s*m1,q=bound(a,m,s);
console.log(JSON.stringify({cases,tightening,anchors,maxViolation,maxAnchor,fixture:{a,m1,m2,m3,twoVisits:[m1*m1/m2,((1+a)*m1-m2)/a],threeVisits:q.map(x=>x*m1),threeVisitsExact:['27/50','153/250'],supports:[[.5,1],[.25,5/7]]}},null,2));
