// Run 481: exact two-radius scale-free native interpolant frontier.
// Synthetic rational fixtures, no astronomical velocities or data.
const full=process.argv.includes('--full'), records=[];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
class Q {
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');const k=gcd(n,d);this.n=n/k;this.d=d/k}
 a(o){return new Q(this.n*o.d+o.n*this.d,this.d*o.d)}
 s(o){return new Q(this.n*o.d-o.n*this.d,this.d*o.d)}
 m(o){return new Q(this.n*o.n,this.d*o.d)}
 v(o){return new Q(this.n*o.d,this.d*o.n)}
 sq(){return this.m(this)}
 c(o){const d=this.n*o.d-o.n*this.d;return d<0n?-1:d>0n?1:0}
 str(){return this.n+'/'+this.d}
 num(){return Number(this.n)/Number(this.d)}
}
const q=(a,b=1)=>new Q(a,b), Z=q(0), O=q(1), T=q(2), F=q(4);
function assert(v,msg){if(!v)throw Error(msg)}
function pow(a,n){let r=O;while(n>0n){if(n%2n)r=r.m(a);a=a.sq();n/=2n}return r}
function minRatio(h,t){return h.a(t).v(O.a(h.m(t))).sq()}
function frontier(h,t,r){if(h.c(O)===0)return r.c(O)===0;
 if(r.c(O)>=0)return false;
 const lo=minRatio(h,t);return h.c(Z)===0?r.c(lo)>0:r.c(lo)>=0}
function oracle(b,x,r){
 if(b.c(O)===0)return r.c(O)===0;
 if(r.c(O)>=0)return false;
 const A=x.m(O.s(r)), B=b.a(x).s(r.m(O.a(b.m(x)))), C=b.m(O.s(r));
 // A*y^2+B*y+C=0 has positive root iff B<0 and discriminant>=0 for C>0.
 // For C=0 exclude the zero root.
 return B.c(Z)<0 && (C.c(Z)===0 || B.sq().c(F.m(A).m(C))>=0)
}
function mu(b,y){return b.a(y).v(O.a(y))}
function ratio(b,x,y){return mu(b,x.m(y)).v(mu(b,y))}
let n=0,pass=0,fail=0,attain=0,strict=0,monotone=0,boundary=0,upperLimit=0,lowerLimit=0,capChecks=0,capRejected=0,localOnly=0,mbChecks=0,massWitness=0;
const hs=Array.from({length:13},(_,i)=>q(i,12)), ts=Array.from({length:23},(_,i)=>q(i+1,24));
for(const h of hs)for(const t of ts){
 const b=h.sq(),x=t.sq(),lo=minRatio(h,t);
 const vals=Array.from({length:81},(_,i)=>q(i,80)); vals.push(lo,lo.a(O).v(T),x);
 if(h.c(Z)>0&&h.c(O)<0){assert(ratio(b,x,h.v(t)).c(lo)===0,'attainment');attain++}
 if(h.c(Z)===0){assert(lo.c(x)===0&&!frontier(h,t,x),'open lower');lowerLimit++}
 if(h.c(O)<0){assert(!frontier(h,t,O),'open upper');upperLimit++}
 for(const r of vals){
  const ok=frontier(h,t,r),check=oracle(b,x,r);assert(ok===check,'quadratic mismatch');n++;ok?pass++:fail++;
  if(r.c(lo)===0){assert(ok===(h.c(Z)>0),'boundary');boundary++}
  // Inverse parameter gate: for r=u^2 the closed b upper bound root is rational.
  if(full)records.push({kind:'ratio',h:h.str(),t:t.str(),x:x.str(),q:x.m(r).str(),r:r.str(),lo:lo.str(),feasible:ok});
 }
 for(const y of [q(1,100),q(1,13),q(1,3),q(1),q(3),q(13),q(100)]){
  const r=ratio(b,x,y);assert(frontier(h,t,r),'constructed');strict++;
  if(h.c(O)<0)assert(r.c(O)<0,'strict upper');
 }
}
for(const t of ts){
 let prev=Z;
 for(const h of hs){const z=minRatio(h,t);assert(z.c(prev)>0,'monotone h');prev=z;monotone++}
 for(let i=1;i<=24;i++){
  const u=q(i,24),r=u.sq(),x=t.sq();
  if(u.c(t)<=0||u.c(O)>=0)continue;
  const cap=u.s(t).v(O.s(u.m(t)));
  assert(cap.c(Z)>0&&cap.c(O)<0,'cap range');
  assert(minRatio(cap,t).c(r)===0,'cap equation');
  for(const h of hs){const ok=oracle(h.sq(),x,r);assert(ok===(h.c(cap)<=0),'cap');capChecks++;if(!ok)capRejected++;
   if(full)records.push({kind:'inverse',t:t.str(),u:u.str(),h:h.str(),hCap:cap.str(),bCap:cap.sq().str(),feasible:ok});
  }
 }
}
// Independent continuous mass-ratio interval gate for b in [b_min,1] shared.
// With q = M2/M1 / R^2, q must intersect [x*lo, x] (strict lower if b_min=0).
for(const h of hs)for(const t of ts){
 const x=t.sq(),L=x.m(minRatio(h,t));
 for(const R of [q(2),q(3),q(4),q(6)])for(const mlo of [q(1),q(5,4),q(3,2),q(2),q(3)])for(const mhi of [mlo,mlo.a(q(1,5)),mlo.a(O)]){
  const a=mlo.v(R.sq()),d=mhi.v(R.sq()),lower=a.c(L)>0?a:L,upper=d.c(x)<0?d:x;
  const ok=lower.c(upper)<0 || lower.c(upper)===0&&(h.c(Z)>0 || lower.c(L)>0);
  // independent construction: choose a point in the intersection then select b_min or b=1.
  const w=lower.c(upper)<0?lower.a(upper).v(T):lower;
  const witness=w.c(a)>=0&&w.c(d)<=0&&(w.c(x)===0 || oracle(h.sq(),x,w.v(x)));
  assert(ok===witness,'mass gate');mbChecks++;if(ok)massWitness++;
  if(full)records.push({kind:'mass',hMin:h.str(),x:x.str(),R:R.str(),massInterval:[mlo.str(),mhi.str()],qInterval:[a.str(),d.str()],sharp:[L.str(),x.str()],feasible:ok,witness:ok?w.str():null});
 }
}
// Compare exact finite chord with weaker local slope envelope for point-mass R.
for(const h of hs.filter(v=>v.c(Z)>0&&v.c(O)<0))for(const R of [2,3,4,6,10,20,50,100]){
 const source=q(1,R*R);
 for(let i=1;i<100;i++){
  const t=q(i,100),x=t.sq();if(x.c(source)<=0)continue;
  const actual=frontier(h,t,source.v(x));const local=pow(x,h.d).m(pow(q(R),h.d+h.n)).c(O)<=0;
  if(actual)assert(local,'local consequence');
  if(local&&!actual)localOnly++;
  if(full)records.push({kind:'chord_vs_local',h:h.str(),R,t:t.str(),x:x.str(),q:source.str(),exact:actual,local});
 }
}
const exampleH=q(1,5),exampleT=q(217,500),exampleX=exampleT.sq(),exampleR=4,exampleSource=q(1,16);
const example={b:exampleH.sq().str(),radiusRatio:exampleR,accelerationRatio:exampleX.str(),sourceRatio:exampleSource.str(),minimumSourceRatio:exampleX.m(minRatio(exampleH,exampleT)).str(),localAllows:pow(exampleX,exampleH.d).m(pow(q(exampleR),exampleH.d+exampleH.n)).c(O)<=0,exactAllows:frontier(exampleH,exampleT,exampleSource.v(exampleX))};
assert(example.localAllows&&!example.exactAllows,'example');
const out={run:481,scope:'synthetic exact rational two-radius conditional static frontier; no observed data',sourceRatioChecks:n,feasible:pass,infeasible:fail,attainingMinima:attain,constructedPositiveAnchors:strict,boundaryChecks:boundary,openUpperChecks:upperLimit,openLowerChecks:lowerLimit,monotoneChecks:monotone,inverseCapChecks:capChecks,inverseCapRejected:capRejected,massIntervalChecks:mbChecks,massIntervalFeasible:massWitness,weakLocalFalseAcceptances:localOnly,example};
if(full)out.records=records;
console.log(JSON.stringify(out));
