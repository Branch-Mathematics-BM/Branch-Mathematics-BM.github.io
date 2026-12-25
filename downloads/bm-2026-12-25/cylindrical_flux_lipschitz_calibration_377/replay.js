// Run 377: exact rational flux-envelope receiver.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let k=a[0]*b[1]-b[0]*a[1];return k<0n?-1:k>0n?1:0},max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b,abs=a=>max(a,neg(a)),S=a=>a[0]+"/"+a[1],sum=A=>A.reduce(add,Z),scale=(a,k)=>mul(a,Q(k)),avg=(a,b)=>div(add(a,b),Q(2));
function check(x,msg){if(!x)throw Error(msg)}
let counts={physicalModels:0,traceContracts:0,feasibilityChecks:0,pairChecks:0,fastPieces:0,baselinePieces:0,integralComparisons:0,biasVertexChecks:0,physicalContainment:0,strictSharedImprovement:0,nominalTrapMiss:0,arbitraryFixtures:0,infeasible:0,finerEnvelopeChecks:0};
function knots(obs){let a=[Z,O,...obs.map(r=>r.x)].sort(cmp);return a.filter((v,i)=>!i||cmp(v,a[i-1]));}
function feasible(obs,L){let ok=true;for(let a of obs)for(let b of obs){counts.pairChecks++;if(cmp(a.lo,add(b.hi,mul(L,abs(sub(a.x,b.x)))))>0)ok=false}return ok;}
function envelope(obs,L,x,lower){let vals=obs.map(r=>lower?sub(r.lo,mul(L,abs(sub(x,r.x)))):add(r.hi,mul(L,abs(sub(x,r.x)))));return vals.reduce(lower?max:min)}
function evalLine(p,x){return add(p.b,mul(p.m,x))}
function cross(p,q){return !cmp(p.m,q.m)?null:div(sub(q.b,p.b),sub(p.m,q.m))}
function pieceIntegral(lines,x,y,lower,baseline){let pts=[x,y];for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){let z=cross(lines[i],lines[j]);if(z&&cmp(z,x)>0&&cmp(z,y)<0)pts.push(z)}pts.sort(cmp);pts=pts.filter((p,i)=>!i||cmp(p,pts[i-1]));let v=Z;for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i],f=t=>lines.map(p=>evalLine(p,t)).reduce(lower?max:min);v=add(v,mul(sub(b,a),avg(f(a),f(b))));if(baseline)counts.baselinePieces++;else counts.fastPieces++}return v;}
function fast(obs,L,lower){let X=knots(obs),map=new Map();for(let r of obs){let k=S(r.x),v=lower?r.lo:r.hi;map.set(k,map.has(k)?(lower?max:min)(map.get(k),v):v)}let choose=lower?max:min,ls=lower?neg(L):L,rs=neg(ls),left=[],right=[];let cur=null;for(let i=0;i<X.length;i++){let v=map.get(S(X[i]));if(v!==undefined){let b=sub(v,mul(ls,X[i]));cur=cur===null?b:choose(cur,b)}left[i]=cur}cur=null;for(let i=X.length-1;i>=0;i--){let v=map.get(S(X[i]));if(v!==undefined){let b=sub(v,mul(rs,X[i]));cur=cur===null?b:choose(cur,b)}right[i]=cur}let out=Z;for(let i=1;i<X.length;i++){let lines=[];if(left[i-1])lines.push({b:left[i-1],m:ls});if(right[i])lines.push({b:right[i],m:rs});out=add(out,pieceIntegral(lines,X[i-1],X[i],lower,false))}return out;}
function direct(obs,L,lower){let X=knots(obs),out=Z;for(let i=1;i<X.length;i++){let x=X[i-1],y=X[i],lines=obs.map(r=>{let m=cmp(r.x,x)<=0?(lower?neg(L):L):(lower?L:neg(L));return{m,b:sub(lower?r.lo:r.hi,mul(m,r.x))}});out=add(out,pieceIntegral(lines,x,y,lower,true))}return out;}
function receiver(obs,L){counts.traceContracts++;let ok=feasible(obs,L),knotOk=knots(obs).every(x=>cmp(envelope(obs,L,x,true),envelope(obs,L,x,false))<=0);counts.feasibilityChecks++;check(ok===knotOk,"feasibility");if(!ok)return null;let lo=fast(obs,L,true),hi=fast(obs,L,false);check(!cmp(lo,direct(obs,L,true))&&!cmp(hi,direct(obs,L,false))&&cmp(lo,hi)<=0,"integrals");counts.integralComparisons+=2;
// Independent fine point checks: all exact envelopes are mutually L-Lipschitz.
let prev=null;for(let i=0;i<=16;i++){let x=Q(i,16),a=envelope(obs,L,x,true),b=envelope(obs,L,x,false);check(cmp(a,b)<=0,"order");if(prev){check(cmp(abs(sub(a,prev[0])),div(L,Q(16)))<=0&&cmp(abs(sub(b,prev[1])),div(L,Q(16)))<=0,"Lipschitz");counts.finerEnvelopeChecks+=2}prev=[a,b]}
return[lo,hi];}
function linearRange(weights,ranges,alpha,bounds,independent=false){let lo=Z,hi=Z,w=weights;for(let i=0;i<w.length;i++){let [a,b]=ranges[i].map(q=>mul(w[i],q));lo=add(lo,min(a,b));hi=add(hi,max(a,b));}
let coeff=alpha[0].map((_,j)=>sum(alpha.map((a,i)=>mul(w[i],a[j])))),cutLo=Z,cutHi=Z;
if(independent){for(let i=0;i<w.length;i++)for(let j=0;j<bounds.length;j++){let a=mul(neg(mul(w[i],alpha[i][j])),bounds[j][0]),b=mul(neg(mul(w[i],alpha[i][j])),bounds[j][1]);cutLo=add(cutLo,min(a,b));cutHi=add(cutHi,max(a,b))}}
else{for(let j=0;j<bounds.length;j++){let a=mul(neg(coeff[j]),bounds[j][0]),b=mul(neg(coeff[j]),bounds[j][1]);cutLo=add(cutLo,min(a,b));cutHi=add(cutHi,max(a,b))}
let vals=[];for(let k=0;k<1<<bounds.length;k++){let a=sum(coeff.map((c,j)=>mul(neg(c),bounds[j][(k>>j)&1])));vals.push(a);counts.biasVertexChecks++}check(!cmp(cutLo,vals.reduce(min))&&!cmp(cutHi,vals.reduce(max)),"bias LP")}
return[add(lo,cutLo),add(hi,cutHi)];}
let seed=377;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
const ledger=[],arbitraryLedger=[],calibrationLedger=[],examples={};function trap(X,f){let z=Z;for(let i=1;i<X.length;i++)z=add(z,mul(sub(X[i],X[i-1]),avg(f(X[i]),f(X[i-1]))));return z}
for(let k=0;k<600;k++){let R=1+rand(3),H=1+rand(3),[a,b,c,d,e,f]=[1+rand(5),1+rand(5),rand(4),rand(5),rand(4),rand(9)-4],
funcs=[x=>add(Q(2*a*R+4*c*R**3),mul(Q(2*d*R*H**2),mul(sub(scale(x,2),O),sub(scale(x,2),O)))),x=>add(Q(2*b*H+4*e*H**3+f),scale(x,2*d*R**2*H)),x=>sub(Q(f-2*b*H-4*e*H**3),scale(x,2*d*R**2*H))],
Ls=[Q(8*d*R*H**2),Q(2*d*R**2*H),Q(2*d*R**2*H)],weights=[Q(2*R*H),Q(R**2,2),Q(-(R**2),2)],alpha=[[O,Z],[Z,O],[Z,O]],
bias=[Q(rand(9)-4,2),Q(rand(9)-4,2)],bounds=[[Q(-2),Q(2)],[Q(-2),Q(2)]];
let allObs=[],ranges=[];for(let i=0;i<3;i++){let X=[0,8,...Array.from({length:rand(6)},()=>rand(9))].map(x=>Q(x,8)),obs=X.map(x=>{let eps=Q(rand(4),4),err=Q((rand(3)-1)*Number(eps[0]),eps[1]);let y=add(add(funcs[i](x),bias[i?1:0]),err);return{x,lo:sub(y,eps),hi:add(y,eps)}});allObs.push(obs);let q=receiver(obs,Ls[i]);check(q,"physical infeasible");ranges.push(q);}
let sharp=linearRange(weights,ranges,alpha,bounds),pool=linearRange(weights,ranges,alpha,bounds,true);
// Integrate the local polynomial Laplacian over the cylinder independently of the surface traces.
let trueM=add(Q((4*a+2*b)*R**2*H+(8*c+d)*R**4*H+4*e*R**2*H**3),Q(4*d*R**2*H**3,3));
check(cmp(sharp[0],trueM)<=0&&cmp(trueM,sharp[1])<=0,"physical mass");counts.physicalContainment++;counts.physicalModels++;
check(cmp(pool[0],sharp[0])<=0&&cmp(sharp[1],pool[1])<=0,"independent outer");
if(cmp(pool[0],sharp[0])<0||cmp(sharp[1],pool[1])<0)counts.strictSharedImprovement++;
let T=sum(weights.map((w,i)=>mul(w,trap(knots(allObs[i]),funcs[i]))));if(cmp(T,trueM))counts.nominalTrapMiss++;
let row={k,R,H,coefficients:[a,b,c,d,e,f],bias:bias.map(S),L:Ls.map(S),observations:allObs.map(A=>A.map(r=>[S(r.x),S(r.lo),S(r.hi)])),integralRanges:ranges.map(A=>A.map(S)),trueScaledMass:S(trueM),shared:sharp.map(S),independent:pool.map(S),exactReadingTrapezoid:S(T)};ledger.push(row);if(cmp(T,trueM))examples.trapezoid??=row;
}
for(let k=0;k<900;k++){let n=1+rand(8),L=Q(rand(7),2),obs=Array.from({length:n},()=>{let x=Q(rand(9),8),l=Q(rand(17)-8,4);return{x,lo:l,hi:add(l,Q(rand(5),4))}});counts.arbitraryFixtures++;let r=receiver(obs,L);if(!r)counts.infeasible++;arbitraryLedger.push({k,L:S(L),observations:obs.map(r=>[S(r.x),S(r.lo),S(r.hi)]),interval:r?r.map(S):null})}
// General signed calibration box support verified independently by vertices.
for(let k=0;k<500;k++){let ranges=Array.from({length:3},()=>{let a=Q(rand(13)-6,3);return[a,add(a,Q(rand(9),3))]}),weights=[Q(2),Q(1,2),Q(-1,2)],alpha=Array.from({length:3},()=>Array.from({length:3},()=>Q(rand(5)-2))),bounds=Array.from({length:3},()=>[Q(-rand(4)),Q(rand(4))]);let q=linearRange(weights,ranges,alpha,bounds);calibrationLedger.push({k,ranges:ranges.map(v=>v.map(S)),weights:weights.map(S),alpha:alpha.map(v=>v.map(S)),bounds:bounds.map(v=>v.map(S)),interval:q.map(S)})}
let fixed={sharedOffsetKnownMass:linearRange([Q(2),Q(1,2),Q(-1,2)],[[Q(2),Q(2)],[Q(3),Q(3)],[Q(-3),Q(-3)]],[[Z],[O],[O]],[[Q(-2),Q(2)]]).map(S),independentOffsets:linearRange([Q(2),Q(1,2),Q(-1,2)],[[Q(2),Q(2)],[Q(3),Q(3)],[Q(-3),Q(-3)]],[[Z],[O],[O]],[[Q(-2),Q(2)]],true).map(S),endpointZeroLipschitzIntegral:receiver([{x:Z,lo:Z,hi:Z},{x:O,lo:Z,hi:Z}],O).map(S)};
let out={counts,fixed,examples};if(typeof process!=="undefined"&&process.argv.includes("--full")){out.ledger=ledger;out.arbitraryLedger=arbitraryLedger;out.calibrationLedger=calibrationLedger}console.log(JSON.stringify(out,null,2));
