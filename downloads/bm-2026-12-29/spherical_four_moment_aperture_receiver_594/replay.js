"use strict";
const full=process.argv.includes("--full"), groups=[];
let exact=0,numerical=0,hermiteChecks=0,exactPairs=0,generic=0,boundary=0,bumpChecks=0,example;
function ck(v,msg){exact++;if(!v)throw Error(msg);}
function nk(v,msg){numerical++;if(!v)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const Z=Q(0),O=Q(1),T=Q(2);
const ad=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),su=(a,b)=>ad(a,neg(b)),mu=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k)),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;},eq=(a,b)=>cmp(a,b)===0,num=x=>Number(x[0])/Number(x[1]),sum=x=>x.reduce(ad,Z),str=x=>x[0]+"/"+x[1];
function moments(x,w){return Array.from({length:5},(_,k)=>sum(x.map((v,i)=>mu(w[i],pow(v,k)))));}
function equalM(a,b){return a.length===b.length&&a.every((x,i)=>eq(x,b[i]));}
function evalp(c,x){return c.reduceRight((t,a)=>ad(mu(t,x),a),Z);}
function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&eq(M[j][i],Z))j++;if(j===n)throw Error("singular");[M[i],M[j]]=[M[j],M[i]];let pivot=M[i][i];M[i]=M[i].map(x=>di(x,pivot));for(let j=0;j<n;j++)if(j!==i){let c=M[j][i];M[j]=M[j].map((x,k)=>su(x,mu(c,M[i][k])));}}return M.map(r=>r[n]);}
function third(m){const [,p,q,r]=m,V=su(q,pow(p,2));let L=di(pow(q,2),p),U=su(q,di(pow(su(p,q),2),su(O,p)));return {V,L,U};}
function fourth(m){const [,p,q,r,s]=m,{V,L:l3,U:u3}=third(m);const u=di(su(mu(p,q),r),V),v=di(su(mu(p,r),pow(q,2)),V);
 const L=neg(ad(mu(u,r),mu(v,q))), t=di(su(q,r),su(p,q)), U=su(r,di(pow(su(q,r),2),su(p,q)));
 return {L,U,u,v,t,l3,u3};
}
function radauPoly(m,side){const [,p,q,r,s]=m;
 const z=side===0?[p,q,r,s]:[su(O,p),su(p,q),su(q,r),su(r,s)];
 const [a,b,c,d]=z,det=su(mu(a,c),pow(b,2));
 ck(cmp(det,Z)>0,"weighted gram positive");
 // v*a+u*b=-c; v*b+u*c=-d
 const u=di(su(mu(b,c),mu(a,d)),det),v=di(su(mu(b,d),pow(c,2)),det);
 ck(eq(ad(c,ad(mu(u,b),mu(v,a))),Z)&&eq(ad(d,ad(mu(u,c),mu(v,b))),Z),"orthogonality");
 return {u,v};
}
function weightExact(m,x){return x.map((v,i)=>{let [a,b]=x.filter((_,j)=>j!==i);return di(ad(su(m[2],mu(ad(a,b),m[1])),mu(a,b)),mu(su(v,a),su(v,b)));});}
function verifyInterior(m){const [,p,q,r,s]=m,{L,U,u,v,t,l3,u3}=fourth(m);
 ck(cmp(p,Z)>0&&cmp(p,O)<0&&cmp(q,pow(p,2))>0&&cmp(q,p)<0,"first two strict");
 ck(cmp(r,l3)>0&&cmp(r,u3)<0,"third strict");
 ck(cmp(L,U)<0&&cmp(s,L)>0&&cmp(s,U)<0,"fourth strict");
 return {L,U,u,v,t,l3,u3};
}
function squareCertificate(x,w,m){const b=fourth(m);const a=sum(w.map((v,i)=>mu(v,pow(evalp([b.v,b.u,O],x[i]),2))));const c=sum(w.map((v,i)=>mu(mu(mu(v,x[i]),su(O,x[i])),pow(su(x[i],b.t),2))));ck(eq(a,su(m[4],b.L))&&eq(c,su(b.U,m[4])),"weighted square certificates");return [a,c];}
function signWeights(x){const v=x.map((z,i)=>di(O,x.filter((_,j)=>j!==i).map(y=>su(z,y)).reduce(mu,O)));
 for(let k=0;k<5;k++)ck(eq(sum(v.map((w,i)=>mu(w,pow(x[i],k)))),Z),"barycentric matching");
 const l=[0,2,4],r=[1,3,5],s=sum(r.map(i=>v[i]));
 return [l.map(i=>di(neg(v[i]),s)),r.map(i=>di(v[i],s))];
}
function hermite(xs,ts,lambda2,span,side){
 const A=[],b=[];for(let i=0;i<xs.length;i++){const x=xs[i],t=ts[i],val=di(O,pow(t,lambda2));A.push(Array.from({length:5},(_,k)=>pow(x,k)));b.push(val);
 if(!eq(x,Z)&&!eq(x,O)){A.push(Array.from({length:5},(_,k)=>k?mu(Q(k),pow(x,k-1)):Z));b.push(neg(mu(di(mu(Q(lambda2,2),span),pow(t,2)),val)));}}
 const C=solve(A,b);for(let i=0;i<A.length;i++)ck(eq(sum(A[i].map((v,j)=>mu(v,C[j]))),b[i]),"interpolation identity");
 return C;
}
function oldNumeric(m,a,b,h,lambda){const [,p,q,r]=m.map(num),V=q-p*p,u=(p*q-r)/V,v=(p*r-q*q)/V,D=Math.sqrt(u*u-4*v),x=(-u-D)/2,y=(-u+D)/2,wt=(q-r)/(p-q),w=(p-q)/(wt*(1-wt)),w1=p-wt*w,w0=1-w-w1;
 const K=z=>(a+(b-a)*z-h)**(-lambda);
 return {lo:((y-p)*K(x)+(p-x)*K(y))/(y-x),hi:w0*K(0)+w*K(wt)+w1*K(1)};
}
function exactFixture(ts){
 const t=ts.map(a=>Q(a)),sq=t.map(x=>pow(x,2)),span=su(sq[5],sq[0]),x=sq.map(z=>di(su(z,sq[0]),span));
 const [wl,wr]=signWeights(x),xl=[x[0],x[2],x[4]],xr=[x[1],x[3],x[5]],tl=[t[0],t[2],t[4]],tr=[t[1],t[3],t[5]];
 const m=moments(xl,wl);ck(equalM(m,moments(xr,wr)),"four matched moments");ck([...wl,...wr].every(w=>cmp(w,Z)>0),"positive weights");
 const bounds=verifyInterior(m),pl=radauPoly(m,0),pr=radauPoly(m,1);squareCertificate(xl,wl,m);squareCertificate(xr,wr,m);
 for(const [xx,w,p] of [[xl,wl,pl],[xr,wr,pr]]){for(const z of xx.filter(z=>!eq(z,Z)&&!eq(z,O)))ck(eq(evalp([p.v,p.u,O],z),Z),"exact root");ck(equalM(w,weightExact(m,xx)),"exact weights from moments");}
 let kernels=[];
 for(const l of [1,3,5,7]){
  const hi=sum(wl.map((w,i)=>di(w,pow(tl[i],l)))),lo=sum(wr.map((w,i)=>di(w,pow(tr[i],l))));ck(cmp(lo,hi)<0,"strict response");
  const LC=hermite(xl,tl,l,span,0),RC=hermite(xr,tr,l,span,1);
  ck(eq(sum(LC.map((c,i)=>mu(c,m[i]))),hi)&&eq(sum(RC.map((c,i)=>mu(c,m[i]))),lo),"expectation exact");
  let probes=[];for(let j=0;j<=2*(ts[5]-ts[0]);j++){const zt=Q(2*ts[0]+j,2),z=di(su(pow(zt,2),sq[0]),span),val=di(O,pow(zt,l));
   const L=evalp(LC,z),R=evalp(RC,z);ck(cmp(L,val)>=0&&cmp(R,val)<=0,"exact Hermite enclosure");if(!xl.some(x=>eq(x,z)))ck(cmp(L,val)>0,"left strict");if(!xr.some(x=>eq(x,z)))ck(cmp(R,val)<0,"right strict");hermiteChecks++;
   probes.push({t:zt,v:val,left:L,right:R});
  }
  const old=oldNumeric(m,num(sq[0])+1,num(sq[5])+1,1,l/2);nk(old.lo<num(lo)&&num(hi)<old.hi,"strict narrowing");
  kernels.push({l,hi,lo,LC,RC,old,probes});
 }
 const mid=di(ad(kernels[1].lo,kernels[1].hi),T),C=di(mu(mid,t[0]),T),fmin=su(di(mu(T,C),t[0]),kernels[1].hi),fmax=su(di(mu(T,C),t[0]),kernels[1].lo);ck(cmp(fmin,Z)<0&&cmp(fmax,Z)>0&&eq(fmin,neg(fmax)),"force witness");
 const J=m.slice(1).map((v,i)=>mu(v,pow(span,i+1)));
 if(ts.join(",")==="1,2,3,4,5,6")example={S:ts.map(t=>t*t+1),wl:wl.map(str),wr:wr.map(str),moments:m.map(str),J:J.map(str),EGhi:str(kernels[1].hi),EGlo:str(kernels[1].lo),C:str(C),force:[str(fmin),str(fmax)],sBounds:[str(bounds.L),str(bounds.U)]};
 exactPairs++;groups.push({kind:"exact-radau",ts,xl,xr,wl,wr,m,J,bounds,pl,pr,kernels,C,fmin,fmax});
}
function roots(poly){let u=num(poly.u),v=num(poly.v),D=Math.sqrt(u*u-4*v);return [(-u-D)/2,(-u+D)/2];}
function wnum(m,x){let p=num(m[1]),q=num(m[2]);return x.map((v,i)=>{let [a,b]=x.filter((_,j)=>j!==i);return (q-(a+b)*p+a*b)/((v-a)*(v-b));});}
function near(a,b){return Math.abs(a-b)<=2e-8*Math.max(1,Math.abs(a),Math.abs(b));}
function genericFixture(x,w,label){const m=moments(x,w),bounds=verifyInterior(m),pl=radauPoly(m,0),pr=radauPoly(m,1),rl=roots(pl),rr=roots(pr),xl=[0,...rl],xr=[...rr,1],wl=wnum(m,xl),wr=wnum(m,xr);
 nk(rl[0]>0&&rl[1]<1&&rr[0]>0&&rr[1]<1&&rl[0]<rl[1]&&rr[0]<rr[1],"strict roots");nk([...wl,...wr].every(w=>w>0),"numeric positive");
 for(let k=0;k<=4;k++)for(const [z,v] of [[xl,wl],[xr,wr]])nk(near(z.reduce((s,y,i)=>s+v[i]*y**k,0),num(m[k])),"numeric moments");
 squareCertificate(x,w,m);let kernels=[];for(const h of [0,1,1.8])for(const l of [.5,1.5,3.5]){const K=y=>(2+35*y-h)**(-l),hi=xl.reduce((s,y,i)=>s+wl[i]*K(y),0),lo=xr.reduce((s,y,i)=>s+wr[i]*K(y),0),actual=x.reduce((s,y,i)=>s+num(w[i])*K(num(y)),0),old=oldNumeric(m,2,37,h,l);
 nk(lo<=actual+1e-8&&actual<=hi+1e-8&&lo<hi,"numeric witness bounds");nk(old.lo<=lo+1e-8&&hi<=old.hi+1e-8,"numeric narrower");kernels.push({h,l,lo,hi,actual,old});}
 generic++;groups.push({kind:"generic",label,x,w,m,bounds,pl,pr,xl,xr,wl,wr,kernels});
}
function boundaryFixture(x,w,label,known){const m=moments(x,w);let b=null;const [,p,q,r,s]=m;
 if(known==="point"){ck(eq(q,pow(p,2))&&eq(r,pow(p,3))&&eq(s,pow(p,4)),"point");}
 else if(known==="endpoints"){ck(eq(p,q)&&eq(p,r)&&eq(p,s),"endpoints");}
 else {const t=third(m);if(known==="third-lower"){ck(eq(r,t.L)&&eq(s,di(pow(q,3),pow(p,2))),"third lower unique fourth");}
 else if(known==="third-upper"){const y=di(su(p,q),su(O,p)),w0=di(su(O,p),su(O,y));ck(eq(r,t.U)&&eq(s,ad(mu(w0,pow(y,4)),su(O,w0))),"third upper unique fourth");}
 else {b=fourth(m);ck(cmp(r,t.L)>0&&cmp(r,t.U)<0,"third strict");ck(eq(s,known==="fourth-lower"?b.L:b.U),"fourth boundary");}}
 boundary++;groups.push({kind:"boundary",label,x,w,m,b});
}
function bumpFixture(m,den){const e=Q(1,den),v=di(pow(e,2),Q(3)),m4=di(pow(e,4),Q(5)),[,p,q,r,s]=m,qc=su(q,v),rc=su(r,mu(Q(3),mu(p,v))),sc=su(s,ad(mu(Q(6),mu(qc,v)),m4)),center=[O,p,qc,rc,sc],a=mu(T,e),b=su(O,mu(Q(4),e));
 function choose(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return Q(v);}
 const u=center.map((_,k)=>di(sum(Array.from({length:k+1},(_,j)=>mu(mu(choose(k,j),pow(neg(a),k-j)),center[j]))),pow(b,k)));
 verifyInterior(u);let back=u.map((_,k)=>sum(Array.from({length:k+1},(_,j)=>mu(mu(mu(choose(k,j),pow(a,k-j)),pow(b,j)),u[j]))));ck(equalM(back,center),"center transformation");
 const round=[O,p,ad(qc,v),ad(rc,mu(Q(3),mu(p,v))),ad(sc,ad(mu(Q(6),mu(qc,v)),m4))];ck(equalM(m,round),"exact convolution moments");bumpChecks++;groups.push({kind:"uniform-bump",e,v,m4,target:m,center,u,round});
}
function comb(n,k,start=1,p=[]){if(!k){exactFixture(p);return;}for(let i=start;i<=n-k+1;i++)comb(n,k-1,i+1,[...p,i]);}
comb(10,6);
let seed=594;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;}
for(let i=0;i<360;i++){let xi=[0,1+(rng()>>>16)%3,5+(rng()>>>16)%3,9+(rng()>>>16)%3,13+(rng()>>>16)%3,16];let x=xi.map(j=>Q(j,16)),weights=x.map(()=>Q(1+(rng()>>>16)%13)),W=sum(weights);genericFixture(x,weights.map(w=>di(w,W)),"seed-"+i);}
for(let i=0;i<=8;i++)boundaryFixture([Q(i,8)],[O],"point-"+i,"point");
for(let i=1;i<8;i++){const p=Q(i,8);boundaryFixture([Z,O],[su(O,p),p],"endpoints-"+i,"endpoints");const x=Q(i,8),w=[Q(2,5),Q(3,5)];
 boundaryFixture([Z,x],w,"third-low-"+i,"third-lower");boundaryFixture([x,O],w,"third-high-"+i,"third-upper");boundaryFixture([Z,x,O],[Q(1,4),Q(1,2),Q(1,4)],"fourth-upper-"+i,"fourth-upper");}
for(let i=1;i<7;i++)boundaryFixture([Q(i,8),Q(i+1,8)],[Q(2,5),Q(3,5)],"fourth-lower-"+i,"fourth-lower");
const first=groups[0].m;for(const den of [100,200,500,1000,2000,5000])bumpFixture(first,den);
const summary={run:594,checks:exact+numerical,exact,numerical,exactPairs,generic,boundary,hermiteChecks,bumpChecks,example,fullGroups:groups.length};
console.log(JSON.stringify(full?{summary,groups}:summary,(k,v)=>typeof v==="bigint"?v.toString():v));
