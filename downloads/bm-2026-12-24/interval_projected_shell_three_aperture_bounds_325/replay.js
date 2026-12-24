"use strict";
const F=(q,x)=>{const z=q*x*(2-x);return z/(1+Math.sqrt(1-z));};
const inv=(q,y)=>{let z=y*(2-y)/q;return z/(1+Math.sqrt(1-z));};
const D=(q,x)=>q*(1-x)/Math.sqrt(1-q*x*(2-x));
const mix=(q,l,r,m)=>l===r?F(q,l):((r-m)*F(q,l)+(m-l)*F(q,r))/(r-l);
const clamp=(x,l,r)=>Math.max(l,Math.min(x,r));
function principal(a,b,m,n,q,p){
 if(m===a||m===b||n<=F(q,m)+1e-15)return [[m,m,F(p,m)],[m,m,F(p,m)]];
 if(n>=mix(q,a,b,m)-1e-15)return [[a,b,mix(p,a,b,m)],[a,b,mix(p,a,b,m)]];
 let l=m,r=b;
 for(let i=0;i<64;i++){let t=(l+r)/2;if(mix(q,a,t,m)<n)l=t;else r=t;}
 const t=(l+r)/2;l=a;r=m;
 for(let i=0;i<64;i++){let u=(l+r)/2;if(mix(q,u,b,m)>n)l=u;else r=u;}
 const u=(l+r)/2;
 return [[a,t,mix(p,a,t,m)],[u,b,mix(p,u,b,m)]];
}
function solve(a,b,q,p,ml,mh,nl,nh){
 const fa=F(q,a),fb=F(q,b),slope=(fb-fa)/(b-a),invLine=n=>a+(n-fa)/slope;
 if(ml>mh||nl>nh||nh<fa||nl>fb)return null;
 nl=Math.max(nl,fa);nh=Math.min(nh,fb);
 const L=Math.max(a,ml,invLine(nl)),U=Math.min(b,mh,inv(q,nh));
 if(L>U+1e-14)return null;
 const u=Math.max(L,U),m0=clamp(inv(q,nl),L,u),m1=clamp(invLine(nh),L,u);
 const n0=Math.max(nl,F(q,m0)),n1=Math.min(nh,mix(q,a,b,m1));
 const [lo]=principal(a,b,m0,n0,q,p),[,hi]=principal(a,b,m1,n1,q,p);
 return {L,U:u,lo:{m:m0,n:n0,w:lo},hi:{m:m1,n:n1,w:hi}};
}
let seed=325;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let S={rectangles:0,feasible:0,empty:0,witnessChecks:0,gridMomentChecks:0,lpCandidates:0,lpFeasible:0,lpCases:0,dualSlopeChecks:0,cornerMisses:0,maxViolation:0,maxWitnessError:0,maxLPRounding:0,example:null};
function test(a,b,q,p,ml,mh,nl,nh){
 S.rectangles++;let r=solve(a,b,q,p,ml,mh,nl,nh),tol=1e-10;
 if(r){
  S.feasible++;
  for(let e of [r.lo,r.hi]){
   let [l,h,y]=e.w;S.witnessChecks++;
   let error=Math.max(Math.abs(mix(q,l,h,e.m)-e.n),ml-e.m,e.m-mh,nl-e.n,e.n-nh,l-e.m,e.m-h,a-l,h-b);S.maxWitnessError=Math.max(S.maxWitnessError,error);
   if(error>tol)throw Error("witness");
  }
  if(r.lo.w[2]>r.hi.w[2]+tol)throw Error("order");
  const corners=[ml,mh].some(m=>m>=a&&m<=b&&[nl,nh].some(n=>n>=F(q,m)&&n<=mix(q,a,b,m)));
  if(!corners)S.cornerMisses++;
 }else S.empty++;
 // Dense sampled moment region, independent lower/upper principal eval at each admitted point.
 for(let i=0;i<=24;i++){
  let m=a+(b-a)*i/24;
  for(let j=0;j<=16;j++){
   let n=F(q,m)+(mix(q,a,b,m)-F(q,m))*j/16;
   if(m<ml-tol||m>mh+tol||n<nl-tol||n>nh+tol)continue;
   if(!r)throw Error("false empty");
   let [lo,hi]=principal(a,b,m,n,q,p);
   let v=Math.max(r.lo.w[2]-lo[2],hi[2]-r.hi.w[2]);S.maxViolation=Math.max(S.maxViolation,v);if(v>tol)throw Error("sample");
   S.gridMomentChecks++;
  }
 }
 // Finite-grid independent LP extremes: candidate vertices have <=3 support points.
 // One active moment boundary for two points; both for three points.
 const xs=Array.from({length:9},(_,i)=>a+(b-a)*i/8),ys=xs.map(x=>F(q,x)),zs=xs.map(x=>F(p,x));
 let low=Infinity,high=-Infinity;
 function candidate(ids,w){
  S.lpCandidates++;
  if(w.some(v=>v< -1e-12))return;
  let x=0,y=0,z=0;for(let i=0;i<w.length;i++){x+=w[i]*xs[ids[i]];y+=w[i]*ys[ids[i]];z+=w[i]*zs[ids[i]];}
  if(x<ml-1e-12||x>mh+1e-12||y<nl-1e-12||y>nh+1e-12)return;
  S.lpFeasible++;low=Math.min(low,z);high=Math.max(high,z);
 }
 for(let i=0;i<9;i++){
  candidate([i],[1]);
  for(let j=i+1;j<9;j++){
   for(let [v1,v2,t] of [[xs[i],xs[j],ml],[xs[i],xs[j],mh],[ys[i],ys[j],nl],[ys[i],ys[j],nh]]){
    let v=(t-v1)/(v2-v1);candidate([i,j],[1-v,v]);
   }
   for(let l=j+1;l<9;l++)for(let m of [ml,mh])for(let n of [nl,nh]){
    const A=xs[j]-xs[i],B=xs[l]-xs[i],C=ys[j]-ys[i],E=ys[l]-ys[i],det=A*E-B*C;
    let v=((m-xs[i])*E-B*(n-ys[i]))/det,w=(A*(n-ys[i])-C*(m-xs[i]))/det;
    candidate([i,j,l],[1-v-w,v,w]);
   }
  }
 }
 if(Number.isFinite(low)){
  if(!r)throw Error("grid feasible but continuous empty");
  let v=Math.max(r.lo.w[2]-low,high-r.hi.w[2]);S.maxLPRounding=Math.max(S.maxLPRounding,v);if(v>tol)throw Error("LP bound");S.lpCases++;
 }
}
for(let z=0;z<72;z++){
 const R2=1.2+.8*rnd(),R3=R2+.2+.7*rnd(),q=R2*R2,p=R3*R3,rmin=R3+.3+rnd(),rmax=rmin+2+7*rnd();
 const a=F(1,1/(rmax*rmax*(1+Math.sqrt(1-1/(rmax*rmax))))),b=F(1,1/(rmin*rmin*(1+Math.sqrt(1-1/(rmin*rmin)))));
 for(let j=0;j<12;j++){
  let m0=a+(b-a)*(1.4*rnd()-.2),m1=a+(b-a)*(1.4*rnd()-.2),fa=F(q,a),fb=F(q,b),n0=fa+(fb-fa)*(1.4*rnd()-.2),n1=fa+(fb-fa)*(1.4*rnd()-.2);
  test(a,b,q,p,Math.min(m0,m1),Math.max(m0,m1),Math.min(n0,n1),Math.max(n0,n1));
 }
 for(let i=1;i<=12;i++){
  const t=a+(b-a)*i/13;
  for(let e of [a,b]){
   let C=(F(p,e)-F(p,t)-D(p,t)*(e-t))/(F(q,e)-F(q,t)-D(q,t)*(e-t)),B=D(p,t)-C*D(q,t);
   if(!(C>0&&B<0))throw Error("dual signs");S.dualSlopeChecks++;
  }
 }
}
{
 const a=1-Math.sqrt(.99),b=1-Math.sqrt(15/16),q=4,p=9,ml=a,mh=b,nl=.065,nh=.085;
 test(a,b,q,p,ml,mh,nl,nh);
 const r=solve(a,b,q,p,ml,mh,nl,nh);
 S.example={radii:[4,10],apertures:[1,2,3],rectangle:[ml,mh,nl,nh],lo:r.lo,hi:r.hi};
}
console.log(JSON.stringify(S));
