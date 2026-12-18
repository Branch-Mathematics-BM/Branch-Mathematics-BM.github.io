'use strict';
const cap=(b,x)=>{const z=(b*x)**2;return z/(1+Math.sqrt(1-z));};
const mix=(l,r,m,fn)=>((r-m)*fn(l)+(m-l)*fn(r))/(r-l);
function root(l,r,target,fun,increasing){
  for(let i=0;i<64;i++){
    const m=(l+r)/2;
    if((fun(m)<target)===increasing)l=m;else r=m;
  }
  return (l+r)/2;
}
function solve(a,d,m,v,f,g){
  const t=root(m,d,v,x=>mix(a,x,m,f),true);
  const u=root(a,m,v,x=>mix(x,d,m,f),false);
  return {t,u,lo:mix(a,t,m,g),hi:mix(u,d,m,g)};
}
const eps=1e-10;
let cases=0,vertices=0,tightened=0,maxViolation=0,maxMomentResidual=0,anchorChecks=0,maxAnchorResidual=0,first;
for(const a of [.15,.3])for(const d of [.6,.85])for(const b of [.25,.42])for(const B of [.7,1]){
  const f=x=>cap(b,x),g=x=>cap(B,x);
  const X=Array.from({length:13},(_,i)=>a+(d-a)*i/12), F=X.map(f),G=X.map(g);
  for(const m of [a+(d-a)*.25,(a+d)/2,a+(d-a)*.7]){
    const bot=f(m), top=mix(a,d,m,f);
    for(const j of [1,3,5,7,9]){
      const v=bot+(top-bot)*j/10,z=solve(a,d,m,v,f,g);
      maxMomentResidual=Math.max(maxMomentResidual,Math.abs(mix(a,z.t,m,f)-v),Math.abs(mix(z.u,d,m,f)-v));
      let gl=Infinity,gh=-Infinity;
      for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)for(let k=j+1;k<13;k++){
        const A=X[i]-X[k], D=F[i]-F[k], C=X[j]-X[k], E=F[j]-F[k];
        const den=A*E-C*D, m0=m-X[k], v0=v-F[k];
        const p=(m0*E-C*v0)/den,q=(A*v0-m0*D)/den,r=1-p-q;
        if(Math.min(p,q,r)<-eps)continue;
        const y=p*G[i]+q*G[j]+r*G[k];
        gl=Math.min(gl,y);gh=Math.max(gh,y);vertices++;
      }
      if(!Number.isFinite(gl))throw Error('grid empty');
      maxViolation=Math.max(maxViolation,z.lo-gl,gh-z.hi);
      if(z.lo>g(m)+eps&&z.hi<mix(a,d,m,g)-eps)tightened++;
      first??={a,d,m,b,B,firstProjectedFraction:v,old:[g(m),mix(a,d,m,g)],conditional:[z.lo,z.hi],grid:[gl,gh],supports:[[a,z.t],[z.u,d]]};
      cases++;
    }
    for(let i=1;i<=7;i++){
      const t=m+(d-m)*(.1*i), u=m-(m-a)*(.1*i);
      for(const [L,R,bound] of [[a,t,'lo'],[u,d,'hi']]){
        const z=solve(a,d,m,mix(L,R,m,f),f,g);
        maxAnchorResidual=Math.max(maxAnchorResidual,Math.abs(z[bound]-mix(L,R,m,g)));anchorChecks++;
      }
    }
  }
}
if(maxViolation>eps||maxAnchorResidual>eps||maxMomentResidual>eps)throw Error('bounds');
console.log(JSON.stringify({cases,vertices,tightened,maxViolation,anchorChecks,maxAnchorResidual,maxMomentResidual,first},null,2));
