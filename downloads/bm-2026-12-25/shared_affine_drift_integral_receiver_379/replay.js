// Run 379: exact rational shared affine-calibration integral receiver.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const A=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),D=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),C=(a,b)=>{const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},F=a=>a[1]===1n?String(a[0]):a.join("/"),Z=Q(0),one=Q(1),two=Q(2),four=Q(4),mid=(a,b)=>D(A(a,b),two),mx=(a,b)=>C(a,b)>=0?a:b,mn=(a,b)=>C(a,b)<=0?a:b;
const uniq=a=>[...new Map(a.map(v=>[F(v),v])).values()].sort(C);
function feasible(chs,box){let [a,b]=box;for(const {L,rows} of chs)for(const i of rows)for(const j of rows){const d=j.c-i.c,r=j.h-i.l+L*Math.abs(j.x-i.x);if(!d){if(r<0)return null}else if(d>0)b=mn(b,Q(r,d));else a=mx(a,Q(r,d))}return C(a,b)<=0?[a,b]:null}
function normalize(chs,sign){return chs.map(({L,w,rows})=>{let s=Math.sign(w)*sign;return {L,w:Math.abs(w),rows:rows.map(r=>s===1?({...r}):{x:r.x,c:-r.c,l:-r.h,h:-r.l})}})}
function groups(ch){const g=[];for(let k=1;k<ch.rows.length;k++){let x=ch.rows[k-1].x,y=ch.rows[k].x;const left=[],right=[];for(const r of ch.rows){let m=r.x<=x?-ch.L:ch.L;const line={m,a:r.l-m*r.x,b:-r.c};(m<0?left:right).push(line)}g.push({x,y,left,right,w:ch.w})}return g}
const intercept=(l,b)=>A(Q(l.a),M(Q(l.b),b)), val=(l,t,b)=>A(intercept(l,b),M(Q(l.m),t));
function root(a,b,x){const den=a.b-b.b;if(!den)return null;return Q(b.a-a.a+(b.m-a.m)*x,den)}
function breakpoints(gs,box){let [a,b]=box,out=[a,b];function add(r){if(r&&C(a,r)<0&&C(r,b)<0)out.push(r)}
for(const g of gs){for(const side of [g.left,g.right])for(let i=0;i<side.length;i++)for(let j=0;j<i;j++)add(root(side[i],side[j],0));for(const l of g.left)for(const r of g.right){add(root(l,r,g.x));add(root(l,r,g.y))}}return uniq(out)}
function trap(l,x,y,b){return D(M(S(y,x),A(val(l,x,b),val(l,y,b))),two)}
function choose(ls,b){return ls.reduce((a,l)=>C(intercept(a,b),intercept(l,b))>=0?a:l)}
function integral(gs,b){let sum=Z;for(const g of gs){const x=Q(g.x),y=Q(g.y),l=choose(g.left,b),r=choose(g.right,b);const t=mx(x,mn(y,D(S(intercept(l,b),intercept(r,b)),Q(r.m-l.m))));sum=A(sum,M(Q(g.w),A(trap(l,x,t,b),trap(r,t,y,b))))}return sum}
// Independent oracle: enumerate every spatial line intersection, choose max at each endpoint.
function oracle(gs,b){let sum=Z;for(const g of gs){const ls=[...g.left,...g.right],x=Q(g.x),y=Q(g.y),ts=[x,y];for(let i=0;i<ls.length;i++)for(let j=0;j<i;j++){let l=ls[i],r=ls[j];if(l.m===r.m)continue;let t=D(S(intercept(r,b),intercept(l,b)),Q(l.m-r.m));if(C(x,t)<0&&C(t,y)<0)ts.push(t)}const knots=uniq(ts),vv=t=>ls.map(l=>val(l,t,b)).reduce(mx);for(let k=1;k<knots.length;k++)sum=A(sum,M(Q(g.w),D(M(S(knots[k],knots[k-1]),A(vv(knots[k]),vv(knots[k-1]))),two)))}return sum}
let comparisons=0,polyChecks=0,gridChecks=0,stationary=0,cells=0;
function equal(a,b){if(C(a,b))throw Error(F(a)+" != "+F(b));comparisons++}
function solve(chs,box){const gs=chs.flatMap(groups),knots=breakpoints(gs,box);let best=null,at=null;
function consider(b,v){if(best===null||C(v,best)<0){best=v;at=b}}
for(const b of knots){const v=integral(gs,b);equal(v,oracle(gs,b));consider(b,v)}
for(let k=1;k<knots.length;k++){cells++;let a=knots[k-1],b=knots[k],m=mid(a,b),u=integral(gs,a),v=integral(gs,m),w=integral(gs,b);equal(v,oracle(gs,m));
// Polynomial in normalized coordinate t=(beta-a)/(b-a): p=P*t^2+B*t+u.
let P=M(two,A(S(u,M(two,v)),w)),B=S(S(w,u),P);if(C(P,Z)<0)throw Error("not convex");
const evalp=t=>A(u,M(t,A(B,M(P,t))));
for(const t of [Q(1,4),Q(3,4)]){let beta=A(a,M(S(b,a),t));equal(evalp(t),oracle(gs,beta));polyChecks++}
if(C(P,Z)>0){const t=D(N(B),M(two,P));if(C(Z,t)<0&&C(t,one)<0){const beta=A(a,M(S(b,a),t)),val=evalp(t);equal(val,oracle(gs,beta));consider(beta,val);stationary++}}}
for(let k=0;k<=24;k++){let b=A(box[0],M(S(box[1],box[0]),Q(k,24)));if(C(oracle(gs,b),best)<0)throw Error("grid beats exact");gridChecks++}
equal(best,oracle(gs,at));return {best,at,endpoint:mn(oracle(gs,box[0]),oracle(gs,box[1])),knots:knots.length}}
let seed=379;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function compute(chs,box){const f=feasible(chs,box);if(!f)return null;const lo=solve(normalize(chs,1),f),hi=solve(normalize(chs,-1),f);if(C(lo.best,N(hi.best))>0)throw Error("inverted");return {f:f.map(F),lo:F(lo.best),hi:F(N(hi.best)),loAt:F(lo.at),hiAt:F(hi.at),endpointLo:F(lo.endpoint),endpointHi:F(N(hi.endpoint)),knots:[lo.knots,hi.knots],missLo:C(lo.best,lo.endpoint)<0,missHi:C(hi.best,hi.endpoint)<0}}
const example=d=>({L:2,w:1,rows:[{x:-1,c:-1,l:-d,h:-d},{x:1,c:1,l:d,h:d}]});
let single=compute([example(0)],[Q(-2),Q(2)]),joint=compute([example(-1),example(1)],[Q(-1),Q(1)]);if(single.lo!=="-2"||single.hi!=="2"||joint.lo!=="-3"||joint.hi!=="3")throw Error("examples");
let totals={fixtures:0,infeasible:0,endpointLowerMiss:0,endpointUpperMiss:0,independentStrict:0,degenerate:0},ledger=[];
for(let k=0;k<420;k++){const chs=[];for(let j=0;j<1+rand(3);j++){const L=1+rand(4),w=(1+rand(3))*(rand(2)?1:-1),rows=[];let x=-3,base=rand(7)-3,drift=rand(5)-2;
const count=2+rand(5);for(let i=0;i<count;i++){if(i){let step=1+rand(2);x+=step;base+=rand(2*L*step+1)-L*step}let c=k%3===0?rand(9)-4:x,y=base+drift*c+(k%4===0?rand(9)-4:0);rows.push({x,c,l:y-rand(3),h:y+rand(3)})}chs.push({L,w,rows})}
let box=k%17===0?[Z,Z]:[Q(-3),Q(3)],out=compute(chs,box);totals.fixtures++;if(!out){totals.infeasible++;ledger.push({chs,box:box.map(F),out});continue}
if(out.f[0]===out.f[1])totals.degenerate++;if(out.missLo)totals.endpointLowerMiss++;if(out.missHi)totals.endpointUpperMiss++;
const f=feasible(chs,box);let independentLo=Z,independentHi=Z;for(const ch of chs){independentLo=A(independentLo,solve(normalize([ch],1),f).best);independentHi=S(independentHi,solve(normalize([ch],-1),f).best)}const directLo=solve(normalize(chs,1),f).best,directHi=N(solve(normalize(chs,-1),f).best);
if(C(independentLo,directLo)>0||C(independentHi,directHi)<0)throw Error("independent invalid");if(C(independentLo,directLo)<0||C(independentHi,directHi)>0)totals.independentStrict++;
ledger.push({chs,box:box.map(F),out,independent:[F(independentLo),F(independentHi)]})}
console.log(JSON.stringify({single,joint,totals,comparisons,polyChecks,gridChecks,stationary,cells,...(typeof process!=="undefined"&&process.argv.includes("--full")?{ledger}:{})},null,2));
