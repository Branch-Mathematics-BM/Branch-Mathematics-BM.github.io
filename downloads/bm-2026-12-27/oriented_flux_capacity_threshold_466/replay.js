// Run 466: node replay.js [--full]
"use strict";
const full=process.argv.includes("--full");
let seed=466202612;
const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)};
const range=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((x,y)=>x+y,0);
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const Q=(a,b=1)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b!==0,"unsafe rational");if(b<0){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1];assert(Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&Number.isSafeInteger(x-y),"unsafe comparison");return Math.sign(x-y)},min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,zero=Q(0),one=Q(1);
const eq=(a,b)=>cmp(a,b)===0;
function solve(f,idx=range(f.rows.length)){
 const {prior,rows}=f;
 // Rows [mlo,mhi,blo,bhi,sigmaUpper,ylo,yhi].
 let A=prior[1],Arow=-1;
 for(let i of idx){let [ml,mu,bl,bu,s,yl,yu]=rows[i];let v=div(add(yu,bu),ml);
  if(cmp(v,A)<0){A=v;Arow=i}}
 if(cmp(A,prior[0])<0)return {A,Arow,H:null,Hrow:-1,why:"upper calibration impossible"};
 let H=one,Hrow=-1,thresholds=[];
 for(let i of idx){
  let [ml,mu,bl,bu,s,yl,yu]=rows[i],R=sub(yl,mul(A,mu)),h;
  // h*s-1 times b, maximized over both endpoints. Solve existence.
  if(eq(s,zero)||eq(bu,zero)){if(cmp(R,neg(bl))>0)return {A,Arow,H:null,Hrow:i,why:"no positive charge capacity"};h=one}
  else if(eq(bl,zero)&&cmp(R,zero)<=0)h=one;
  else {
   let b=cmp(R,zero)>=0?bu:bl;
   h=max(one,div(add(one,div(R,b)),s));
  }
  thresholds.push([i,h]);
  if(cmp(h,H)>0){H=h;Hrow=i}
 }
 return {A,Arow,H,Hrow,thresholds,why:"ok"}
}
// Independent corner interval calculation; never assumes endpoint sign.
// If signed, give the same local magnitude bound to a hypothetical negative charge;
// this is a relaxation, not the source's fixed future-direction convention.
function direct(f,h,signed=false,idx=range(f.rows.length)){
 let [lo,hi]=f.prior;
 let corners=[];
 for(let i of idx){
  let [ml,mu,bl,bu,s,yl,yu]=f.rows[i],c=mul(h,s),ds=[];
  for(let b of [bl,bu])for(let t of [signed?neg(c):zero,c])ds.push(mul(sub(t,one),b));
  let l=ds.reduce(min),u=ds.reduce(max),a=div(sub(yl,u),mu),b=div(sub(yu,l),ml);
  lo=max(lo,a);hi=min(hi,b);corners.push({i,l,u,a,b});
 }return {ok:cmp(lo,hi)<=0,lo,hi,corners}
}
// Independent exact 2D arrangement: build piecewise affine endpoint boundaries
// and test all intersections, including breakpoints. No use of analytic Amax.
function arrangement(f,signed=false,idx=range(f.rows.length)){
 let breakpoints=[one],lines=[{c:f.prior[0],k:zero},{c:f.prior[1],k:zero}];
 for(let i of idx){
  let [ml,mu,bl,bu,s,yl,yu]=f.rows[i];
  if(cmp(s,zero)>0)breakpoints.push(div(one,s));
  for(let b of [bl,bu])for(let t of [signed?neg(s):zero,s]){
   // endpoint calibration from ylow - delta or yhigh - delta
   lines.push({c:div(add(yl,b),mu),k:neg(div(mul(t,b),mu))});
   lines.push({c:div(add(yu,b),ml),k:neg(div(mul(t,b),ml))});
  }
 }
 let candidates=[...breakpoints];
 for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){
  let a=lines[i],b=lines[j],k=sub(a.k,b.k);
  if(!eq(k,zero)){let h=div(sub(b.c,a.c),k);if(cmp(h,one)>=0)candidates.push(h)}
 }
 let uniq=[...new Map(candidates.filter(h=>cmp(h,one)>=0).map(h=>[h.join("/"),h])).values()].sort(cmp);
 for(let h of uniq)if(direct(f,h,signed,idx).ok)return h;
 return null;
}
function rawNull(f){
 let [lo,hi]=f.prior;
 for(let [ml,mu,bl,bu,s,yl,yu] of f.rows){lo=max(lo,div(yl,mu));hi=min(hi,div(yu,ml))}
 return {lo,hi,ok:cmp(lo,hi)<=0}
}
function run(f){
 let sol=solve(f),ex=arrangement(f),signed=arrangement(f,true);
 assert(sol.H===null?ex===null:ex!==null&&eq(sol.H,ex),"minimum threshold");
 if(sol.H)assert(direct(f,sol.H).ok,"attainment");
 if(signed&&sol.H)assert(cmp(signed,sol.H)<=0,"relaxation");
 if(!signed)assert(!sol.H,"relaxed impossibility");
 // Exact check every threshold and rational grid. Parameter inequality using
 // independently specified rational lambda,K (n_tilde defined in source).
 let grid=[],param=[],count=0,pc=0,strict=0,forbidden=0,cert=null,certChecks=0;
 for(let k=2;k<=36;k++){
  let h=Q(k,2),b=direct(f,h),z=direct(f,h,true);
  assert(b.ok===(sol.H!==null&&cmp(h,sol.H)>=0),"grid");
  assert(z.ok===(signed!==null&&cmp(h,signed)>=0),"signed grid");
  if(z.ok&&!b.ok)strict++;
  if(full)grid.push([h,b.ok,z.ok,b.lo,b.hi]);
  count++;
 }
 // parameter gate H^2*(2+K lambda)<=2*(1+lambda), versus direct
 // comparison n_tilde<=1/H^2 (h>=1 and rational n_tilde).
 if(sol.H)for(let lam of [Q(0),Q(1),Q(2),Q(9),Q(99),Q(9999)])for(let K of [Q(1,1000),Q(1,100),Q(1,4),Q(1),Q(199,100)]){
  let h2=mul(sol.H,sol.H),n=div(add(Q(2),mul(K,lam)),mul(Q(2),add(one,lam)));
  let a=cmp(mul(h2,add(Q(2),mul(K,lam))),mul(Q(2),add(one,lam)))<=0,b=cmp(n,div(one,h2))<=0;
  assert(a===b,"parameter");
  // Avoid sqrt; verify equivalent solved K bound for lambda>0.
  if(cmp(lam,zero)>0){let ceiling=div(sub(div(mul(Q(2),add(one,lam)),h2),Q(2)),lam);assert(a===(cmp(K,ceiling)<=0),"K ceiling")}
  if(!a)forbidden++;
  pc++;if(full)param.push([lam,K,n,a]);
 }
 // At most two rows (the upper-bound source and the threshold/impossible row)
 // with fixed prior suffice to certify the critical minimum or impossibility.
 const chosen=[...new Set([sol.Arow,sol.Hrow].filter(i=>i>=0))];
 let zz=arrangement(f,false,chosen);
 assert(sol.H===null?zz===null:zz!==null&&eq(sol.H,zz),"two-row certificate");certChecks++;
 // Independently find minimum-size witness among up to two original rows.
 const n=f.rows.length;
 outer:for(let k=0;k<=2;k++)for(let i=0;i<(k===0?1:n);i++)for(let j=k===2?i+1:0;j<(k===2?n:1);j++){
  let ix=k===0?[]:k===1?[i]:[i,j],z=arrangement(f,false,ix);certChecks++;
  if(sol.H===null?z===null:z!==null&&eq(sol.H,z)){cert=ix;break outer}
 }
 assert(cert!==null,"certificate found");
 return {id:f.id,sol,signed,rawNull:rawNull(f),count,pc,strict,forbidden,cert,certChecks,...(full?{fixture:f,grid,param}:{})};
}
let fixtures=[];
// Hand-built sign guard: low observed band cannot be accommodated even by
// unlimited positive future-oriented hair with fixed scale and finite BH mass.
fixtures.push({id:0,prior:[Q(1),Q(1)],rows:[[Q(10),Q(10),Q(1),Q(1),Q(1),Q(6),Q(6)]]});
// Exact common-scale 2-row gate: each row alone permits h=1; jointly h>=4.
fixtures.push({id:1,prior:[Q(1),Q(4)],rows:[[Q(10),Q(10),Q(1),Q(1),Q(1),Q(10),Q(10)],[Q(10),Q(10),Q(1),Q(1),Q(1),Q(14),Q(14)]]});
// Shared scale makes an apparently non-zero residual compatible with zero.
fixtures.push({id:2,prior:[Q(1),Q(2)],rows:[[Q(4),Q(4),Q(1),Q(1),Q(1),Q(6),Q(6)],[Q(8),Q(8),Q(2),Q(2),Q(1),Q(12),Q(12)]]});
for(let id=3;id<480;id++){
 let al=Q(1+r(3),2),au=add(al,Q(r(5),2)),n=1+r(5),rows=[];
 for(let i=0;i<n;i++){
  let ml=Q(1+r(14)),mu=add(ml,Q(r(4))),bl=Q(r(4),2),bu=add(bl,Q(r(5),2)),s=Q(r(5),4),yl=Q(r(46),2),yu=add(yl,Q(r(8),2));
  rows.push([ml,mu,bl,bu,s,yl,yu]);
 }fixtures.push({id,prior:[al,au],rows})
}
let out=fixtures.map(run);assert(out[0].sol.H===null&&out[0].signed!==null,"sign guard");
assert(out[1].cert.length===2,"two row sharp");
assert(out[2].rawNull.ok,"null confound");
let M={systems:out.length,rows:sum(fixtures.map(x=>x.rows.length)),finite:out.filter(x=>x.sol.H!==null).length,impossible:out.filter(x=>x.sol.H===null).length,signedOnly:out.filter(x=>x.sol.H===null&&x.signed!==null).length,signedLess:out.filter(x=>x.sol.H&&x.signed&&cmp(x.signed,x.sol.H)<0).length,nullCompatible:out.filter(x=>x.rawNull.ok).length,twoRowNecessary:out.filter(x=>x.cert.length===2).length,gridChecks:sum(out.map(x=>x.count)),signedExtraGrid:sum(out.map(x=>x.strict)),parameterChecks:sum(out.map(x=>x.pc)),parameterRejected:sum(out.map(x=>x.forbidden)),certificateChecks:sum(out.map(x=>x.certChecks))};
console.log(JSON.stringify({M,witnesses:out.slice(0,3).map(x=>({id:x.id,sol:x.sol,signed:x.signed,rawNull:x.rawNull,cert:x.cert,fixture:fixtures[x.id]})),...(full?{out}:{})}));
