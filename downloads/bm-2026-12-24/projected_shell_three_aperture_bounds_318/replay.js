"use strict";
const F=(q,x)=>{const z=q*x*(2-x);return z/(1+Math.sqrt(1-z));};
const D=(q,x)=>q*(1-x)/Math.sqrt(1-q*x*(2-x));
const cap=(R,r)=>F(R*R,1/(r*r*(1+Math.sqrt(1-1/(r*r)))));
const mix=(q,l,r,m)=>l===r?F(q,l):((r-m)*F(q,l)+(m-l)*F(q,r))/(r-l);
function principal(a,b,m,n,q,p){
  if(m===a||m===b||n<=F(q,m)+1e-15) return [[m,m,F(p,m)],[m,m,F(p,m)]];
  if(n>=mix(q,a,b,m)-1e-15) return [[a,b,mix(p,a,b,m)],[a,b,mix(p,a,b,m)]];
  let l=m,r=b;
  for(let i=0;i<64;i++){let t=(l+r)/2;if(mix(q,a,t,m)<n)l=t;else r=t;}
  const t=(l+r)/2;
  l=a;r=m;
  for(let i=0;i<64;i++){let u=(l+r)/2;if(mix(q,u,b,m)>n)l=u;else r=u;}
  const u=(l+r)/2;
  return [[a,t,mix(p,a,t,m)],[u,b,mix(p,u,b,m)]];
}
function cert(e,t,q,p){
  const c=(F(p,e)-F(p,t)-D(p,t)*(e-t))/(F(q,e)-F(q,t)-D(q,t)*(e-t));
  const b=D(p,t)-c*D(q,t), a=F(p,t)-b*t-c*F(q,t);
  return x=>F(p,x)-a-b*x-c*F(q,x);
}
let seed=318,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
let mixtures=0,witness=0,signChecks=0,gridCases=0,gridFeasibleTriples=0,boundary=0,maxWitnessResidual=0,maxViolation=0,maxSignViolation=0,maxGridViolation=0,example=null;
function check(a,b,m,n,q,p,observed){
  const [lo,hi]=principal(a,b,m,n,q,p);
  if(lo[2]>hi[2]+1e-11)throw Error("order");
  maxViolation=Math.max(maxViolation,lo[2]-observed,observed-hi[2]);
  for(const w of [lo,hi]){
    maxWitnessResidual=Math.max(maxWitnessResidual,Math.abs(mix(q,w[0],w[1],m)-n));
    if(w[0]>m+1e-12||w[1]<m-1e-12||w[0]<a-1e-12||w[1]>b+1e-12)throw Error("support");
    witness++;
  }
  if(lo[0]===a&&hi[1]===b&&lo[1]<b-1e-12&&hi[0]>a+1e-12&&lo[1]-a>1e-5&&b-hi[0]>1e-5){
    let h=cert(a,lo[1],q,p), k=cert(b,hi[0],q,p);
    for(let j=0;j<=32;j++){let x=a+(b-a)*j/32;maxSignViolation=Math.max(maxSignViolation,-h(x),k(x));signChecks+=2;}
  }
  return [lo,hi];
}
for(let z=0;z<120;z++){
  const R2=1.2+rand()*.8,R3=R2+.2+rand()*.7,q=R2*R2,p=R3*R3,
  rmin=R3+.3+rand(),rmax=rmin+2+rand()*7,a=cap(1,rmax),b=cap(1,rmin);
  for(let j=0;j<80;j++){
    let weights=[],xs=[],s=0;
    for(let k=0;k<5;k++){let w=rand();weights.push(w);s+=w;xs.push(a+(b-a)*rand());}
    let m=0,n=0,y=0;
    for(let k=0;k<5;k++){let w=weights[k]/s;m+=w*xs[k];n+=w*F(q,xs[k]);y+=w*F(p,xs[k]);}
    check(a,b,m,n,q,p,y);mixtures++;
  }
  for(const m of [a,(a+b)/2,b]){
    check(a,b,m,F(q,m),q,p,F(p,m));boundary++;
    check(a,b,m,mix(q,a,b,m),q,p,mix(p,a,b,m));boundary++;
  }
  // Independent finite-grid LP: enumerate all triples, solve the 3 linear equations.
  // The grid optimum must be inside the continuum optimum.
  const xs=Array.from({length:13},(_,i)=>a+(b-a)*i/12),ys=xs.map(x=>F(q,x)),zs=xs.map(x=>F(p,x));
  for(let j=0;j<20;j++){
    let i0=Math.floor(rand()*13),i1=Math.floor(rand()*13),i2=Math.floor(rand()*13);
    let m=(xs[i0]+2*xs[i1]+3*xs[i2])/6,n=(ys[i0]+2*ys[i1]+3*ys[i2])/6;
    let min=Infinity,max=-Infinity;
    for(let i=0;i<11;i++)for(let k=i+1;k<12;k++)for(let l=k+1;l<13;l++){
      const A=xs[k]-xs[i],B=xs[l]-xs[i],C=ys[k]-ys[i],E=ys[l]-ys[i],det=A*E-B*C;
      const v=((m-xs[i])*E-B*(n-ys[i]))/det,w=(A*(n-ys[i])-C*(m-xs[i]))/det,u=1-v-w;
      if(Math.min(u,v,w)>=-1e-10){
        const value=u*zs[i]+v*zs[k]+w*zs[l];min=Math.min(min,value);max=Math.max(max,value);gridFeasibleTriples++;
      }
    }
    if(!Number.isFinite(min))throw Error("no grid feasible");
    const [lo,hi]=principal(a,b,m,n,q,p);
    maxGridViolation=Math.max(maxGridViolation,lo[2]-min,max-hi[2]);gridCases++;
  }
}
{
 const a=cap(1,10),b=cap(1,4),q=4,p=9,m=(a+b)/2,n=(F(q,m)+mix(q,a,b,m))/2;
 const [lo,hi]=principal(a,b,m,n,q,p);
 const describe=w=>({radii:w.slice(0,2).map(x=>1/Math.sqrt(x*(2-x))),weightFirst:(w[1]-m)/(w[1]-w[0]),fraction:w[2]});
 example={apertures:[1,2,3],support:[4,10],first:m,second:n,lower:describe(lo),upper:describe(hi),gap:hi[2]-lo[2]};
}
if(Math.max(maxWitnessResidual,maxViolation,maxSignViolation,maxGridViolation)>1e-9)throw Error("numerical failure");
console.log(JSON.stringify({mixtures,boundary,witness,signChecks,gridCases,gridFeasibleTriples,maxWitnessResidual,maxViolation,maxSignViolation,maxGridViolation,example}));
