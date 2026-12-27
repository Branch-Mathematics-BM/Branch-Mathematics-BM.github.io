// Run 479: conditional boundary-score norms on circle, exact piecewise witnesses.
const full=process.argv.includes("--full"),rows=[];let seed=479,counts={piecewise:0,dual:0,poisson:0,scoreBounds:0,medianStrict:0,poissonStrict:0,cutChecks:0,smooth:0,quadrature:0,mixedScore:0,scoreEqualFrequency:0,finitePairs:0,poissonTest:0},maxerr=0,examples={};function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function assert(x,s){if(!x)throw Error(s)}function near(a,b,t=1e-8){maxerr=Math.max(maxerr,Math.abs(a-b));assert(Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b)),a+" vs "+b)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d!==0n,"zero");let g=gcd(n,d);this.n=n/g;this.d=d/g}add(x){return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){return new Q(this.n*x.n,this.d*x.d)}div(x){return new Q(this.n*x.d,this.d*x.n)}sgn(){return this.n<0n?-1:this.n>0n?1:0}abs(){return this.sgn()<0?new Q(-this.n,this.d):this}num(){return Number(this.n)/Number(this.d)}toJSON(){return this.n+"/"+this.d}}
let Z=new Q(0),O=new Q(1),T=new Q(2),TH=new Q(3);const q=x=>new Q(x),sum=a=>a.reduce((s,x)=>s.add(x),Z),cmp=(a,b)=>a.sub(b).sgn();
function median(F){let n=F.length-1,breaks=[...new Set(F)].sort((a,b)=>a-b),half=q(n).div(T);
let lengths=(c,includeFlat)=>sum(F.slice(0,-1).map((a,i)=>{let b=F[i+1],l=Math.min(a,b),h=Math.max(a,b);if(l===h)return cmp(c,q(l))>0||includeFlat&&cmp(c,q(l))===0?O:Z;if(cmp(c,q(l))<=0)return Z;if(cmp(c,q(h))>=0)return O;return c.sub(q(l)).div(q(h-l))}));
for(let i=0;i<breaks.length;i++){let a=q(breaks[i]),lt=lengths(a,false),le=lengths(a,true);if(cmp(lt,half)<=0&&cmp(le,half)>=0)return a;
if(i+1<breaks.length){let b=q(breaks[i+1]),hi=lengths(b,false);if(cmp(le,half)<0&&cmp(hi,half)>0)return a.add(b.sub(a).mul(half.sub(le)).div(hi.sub(le)))}}
throw Error("median")}
function segAbs(a,b){if(a.sgn()*b.sgn()>=0)return a.abs().add(b.abs()).div(T);return a.mul(a).add(b.mul(b)).div(T.mul(a.abs().add(b.abs())))}
function cost(F,c){return sum(F.slice(0,-1).map((a,i)=>segAbs(q(a).sub(c),q(F[i+1]).sub(c))))}
function witness(F,c){// split affine flux where F-c=0; slope = -sign(F-c), adjustable on flat zero.
let pieces=[];for(let i=0;i<F.length-1;i++){let a=q(F[i]).sub(c),b=q(F[i+1]).sub(c);if(a.sgn()*b.sgn()<0){let t=a.abs().div(a.abs().add(b.abs()));pieces.push({i,from:Z,to:t,sgn:-a.sgn()},{i,from:t,to:O,sgn:-b.sgn()})}else pieces.push({i,from:Z,to:O,sgn:-(a.sgn()||b.sgn())})}
let signed=sum(pieces.map(p=>q(p.sgn).mul(p.to.sub(p.from)))),flat=sum(pieces.filter(p=>p.sgn===0).map(p=>p.to.sub(p.from))),fix=flat.sgn()===0?Z:Z.sub(signed).div(flat);
assert(cmp(fix.abs(),O)<=0,"dual Lipschitz");if(!flat.sgn())assert(!signed.sgn(),"dual periodic");
let f=Z,integral=Z,gradient=[];for(let p of pieces){let a=p.sgn?q(p.sgn):fix,d=p.to.sub(p.from),next=f.add(a.mul(d));let deriv=q(F[p.i+1]-F[p.i]);integral=integral.add(deriv.mul(d).mul(f.add(next)).div(T));gradient.push({...p,slope:a,startValue:f,endValue:next});f=next}
assert(!f.sgn(),"periodic dual");assert(cmp(integral,cost(F,c))===0,"dual integral != flux");return {integral,gradient}}
function check(p,h,label){let n=p.length,total=p.reduce((s,x)=>s+x,0),F=[0];for(let v of h)F.push(F.at(-1)+v);assert(F.at(-1)===0,"zero mass");let rho=p.map(x=>q(x).div(q(total))),c=median(F),C=cost(F,c),dual=witness(F,c);counts.dual++;
let inv=rho.map(x=>O.div(x)),W=sum(inv),mean=sum(inv.map((v,i)=>v.mul(q(F[i]+F[i+1]).div(T)))).div(W);
let H2=sum(inv.map((v,i)=>{let a=q(F[i]).sub(mean),b=q(F[i+1]).sub(mean);return v.mul(a.mul(a).add(a.mul(b)).add(b.mul(b))).div(TH)}));
let closure=sum(inv.map((v,i)=>v.mul(q(F[i]+F[i+1]).div(T).sub(mean))));assert(!closure.sgn(),"Poisson closure");counts.poisson++;
// Piecewise quadratic Poisson solution derivative = -(F-mean)/rho. Integrate
// directly against h, and check weak energy identity, independent of squared-flux expression.
let phi=Z,poissonResponse=Z;for(let i=0;i<n;i++){let a=mean.sub(q(F[i])).mul(inv[i]),b=q(F[i+1]-F[i]).mul(inv[i]);poissonResponse=poissonResponse.add(q(h[i]).mul(phi.add(a.div(T)).sub(b.div(q(6)))));phi=phi.add(a).sub(b.div(T))}assert(!phi.sgn()&&cmp(poissonResponse,H2)===0,"Poisson weak energy");counts.poissonTest++;
// Two valid conditional densities separated by a rational parameter step.
let eps=O.div(q(2*total*(1+Math.max(...h.map(Math.abs)))));let pp=rho.map((v,i)=>v.add(q(h[i]).mul(eps))),pm=rho.map((v,i)=>v.sub(q(h[i]).mul(eps)));assert(pp.every(v=>v.sgn()>0)&&pm.every(v=>v.sgn()>0)&&cmp(sum(pp),O)===0&&cmp(sum(pm),O)===0,"finite density");let direct=Z;for(let g of dual.gradient){let i=g.i,d=g.to.sub(g.from);direct=direct.add(pp[i].sub(pm[i]).mul(d).mul(g.startValue.add(g.endValue)).div(T))}assert(cmp(direct,T.mul(eps).mul(C))===0,"finite response");counts.finitePairs++;
let S2=sum(inv.map((v,i)=>v.mul(q(h[i]).mul(q(h[i]))))),lambda=(2*Math.PI/n)**2*Math.min(...p)/Math.max(...p);
assert(cmp(C.mul(C),H2)<=0,"Cauchy");assert(H2.num()<=S2.num()/lambda+1e-8,"Poincare");counts.scoreBounds++;
if(cmp(C.mul(C),H2)<0)counts.poissonStrict++;
let zeroCost=cost(F,Z);if(cmp(C,zeroCost)<0)counts.medianStrict++;
// Independently rotate the cut and recompute the exact C; also check feasible
// dual function is periodic and 1-Lipschitz, objective equals integral q*f.
for(let j=0;j<n;j++){let hh=[...h.slice(j),...h.slice(0,j)],G=[0];for(let v of hh)G.push(G.at(-1)+v);assert(cmp(C,cost(G,median(G)))===0,"cut");counts.cutChecks++}
let rec={label,p,h,F,median:c,response:C,dual,poissonConstant:mean,poissonEnergy:H2,finitePairStep:eps,finitePairResponse:direct,scoreVariance:S2,lambdaLower:lambda,cutAtZero:zeroCost};if(full)rows.push(rec);counts.piecewise++;if(!examples.median&&cmp(C,zeroCost)<0)examples.median={p,h,F,C,zeroCost,c,H2,S2};}
check([1,1,1,1],[1,1,-1,-1],"simple");
check([1,2,8,3],[3,0,-3,0],"flat median");
check([1,1,1,1],[0,0,0,0],"zero");
for(let t=0;t<480;t++){let n=3+rnd(10),p=Array.from({length:n},()=>1+rnd(13)),h=Array.from({length:n-1},()=>rnd(11)-5);h.push(-h.reduce((s,x)=>s+x,0));check(p,h,"random-"+t)}
// Full smooth conditional example: rho=(1+a cos x)/(2pi), h=cos(kx)/(2pi).
// Use analytic Fourier integrals and independent periodic high-resolution quadrature.
for(let a of [-.8,-.5,-.2,0,.2,.5,.8])for(let k=1;k<=24;k++){let r=Math.sqrt(1-a*a),R=-a/(1+r),S2=(1+R**(2*k))/(2*r),H2=(1-R**(2*k))/(2*r*k*k),C=2/(Math.PI*k),lambda=(1-Math.abs(a))/(1+Math.abs(a)),N=8192,s=0,h=0,c=0,K=0,mean=0;
for(let i=0;i<N;i++){let x=2*Math.PI*(i+.5)/N,z=1+a*Math.cos(x),co=Math.cos(k*x),si=Math.sin(k*x),ds=-k*si/z+a*Math.sin(x)*co/(z*z);s+=co*co/z;h+=si*si/(z*k*k);c+=Math.abs(si)/k;K+=ds*ds*z;mean+=si/z}
s/=N;h/=N;c/=N;K/=N;mean/=N;near(s,S2);near(h,H2);near(c,C,2e-5);near(mean,0);counts.quadrature+=4;assert(C*C<=H2+1e-12&&H2<=S2/lambda+1e-12&&S2<=K/lambda+1e-12,"smooth score hierarchy");counts.mixedScore++;counts.smooth++;if(full)rows.push({label:"smooth",a,k,S2,H2,C,lambda,K2:K,quadrature:{s,h,c,mean}})
if(a===0){near(S2,.5);counts.scoreEqualFrequency++;if(k===1||k===24){examples["uniform"+k]={S2,H2,C,scoreBound:Math.sqrt(S2),poissonBound:Math.sqrt(H2)}}}}
console.log(JSON.stringify({counts,examples,maxerr,...(full?{rows}: {})}));
