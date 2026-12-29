"use strict";
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero div");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(x){x=q(x);return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){x=q(x);return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){x=q(x);return new Q(this.n*x.n,this.d*x.d)}div(x){x=q(x);return new Q(this.n*x.d,this.d*x.n)}sgn(){return this.n<0n?-1:this.n>0n?1:0}eq(x){return !this.sub(x).sgn()}gt(x){return this.sub(x).sgn()>0}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x),f=(n,d)=>new Q(n,d),sq=x=>x.mul(x),one=q(1);
const stats={assertions:0,fixed:0,circular:0,outsideCircular:0,node:0,focus:0,repeated:0,isotropic:0,phase:0,negativeY:0,lyapunovStrict:0,fixedDerivative:0,positiveYBoundary:0,speedCrossOut:0,speedCrossIn:0,speedTangent:0},rows=[];
function ck(b,m){stats.assertions++;if(!b)throw Error(m)}
function phase(y,Z,k,l){let w=one.sub(y),s=y.add(k.mul(Z)).div(w.mul(2)),F=Z.sub(y),G=Z.mul(l.mul(2).sub(k.add(1).mul(s))).div(k),sy=one.add(k.mul(Z)).div(w.mul(w).mul(2)),sz=k.div(w.mul(2)),G_y=Z.mul(k.add(1)).mul(sy).div(k).mul(-1),G_Z=l.mul(2).sub(k.add(1).mul(s)).div(k).sub(Z.mul(k.add(1)).mul(sz).div(k));return {w,s,F,G,sy,sz,G_y,G_Z}}
function fixed(k,l){let S=l.mul(2).div(k.add(1)),T=S.mul(2).div(S.mul(2).add(k).add(1)),w=one.sub(T),p=phase(T,T,k,l),tr=p.G_Z.sub(1),det=p.G_Z.add(p.G_y).mul(-1),delta=sq(tr).sub(det.mul(4));
ck(p.F.eq(0)&&p.G.eq(0)&&p.s.eq(S)&&T.gt(0)&&w.gt(0),"fixed");ck(tr.eq(S.add(1).mul(-1))&&det.eq(S.mul(S.mul(2).add(k).add(1)).div(k))&&delta.eq(sq(one.sub(S)).sub(S.mul(S.mul(2).add(1)).mul(4).div(k))),"trace determinant discriminant");
ck(tr.sgn()<0&&det.gt(0),"sink");ck(p.sy.eq(S.mul(2).add(1).div(w.mul(2))),"s derivative");stats.fixed++;
let circ=one.gt(S);if(circ){stats.circular++;let label=delta.sgn()>0?"node":delta.sgn()<0?"focus":"repeated";stats[label]++;if(delta.eq(0)){let lam=tr.div(2),a=q(-1).sub(lam),d=p.G_Z.sub(lam);ck(a.mul(d).sub(p.G_y).eq(0),"Jordan det");ck(!one.eq(0),"offdiagonal nonzero")}}
else stats.outsideCircular++;
if(k.eq(l)){ck(tr.eq(k.mul(3).add(1).mul(-1).div(k.add(1)))&&det.eq(sq(k).add(k.mul(6)).add(1).mul(2).div(sq(k.add(1)))),"isotropic");stats.isotropic++}
return {S,T,w,p,tr,det,delta,circ}}
function test(y,Z,k,l){let p=phase(y,Z,k,l),S=l.mul(2).div(k.add(1)),T=S.mul(2).div(S.mul(2).add(k).add(1)),x=y.sub(T),z=Z.sub(T),A=k.add(1).mul(S.mul(2).add(1)).div(k.mul(2));
let dV=A.mul(x).div(p.w).mul(p.F).add(z.div(Z).mul(p.G)),expected=A.mul(sq(x)).add(k.add(1).mul(sq(z)).div(2)).mul(-1).div(p.w);
ck(dV.eq(expected)&&dV.sgn()<=0,"Lyapunov derivative");ck(dV.eq(0)===(x.eq(0)&&z.eq(0)),"strict");
let divideDivergence=q(-1).div(Z).add(k.add(1).mul(p.sz).div(k).mul(-1)),formula=q(-1).div(Z).sub(k.add(1).div(p.w.mul(2)));ck(divideDivergence.eq(formula)&&formula.sgn()<0,"Dulac");
let speedDiff=p.s.sub(S),linear=S.mul(2).add(1).mul(x).add(k.mul(z)).div(p.w.mul(2));ck(speedDiff.eq(linear),"centred speed");
stats.phase++;if(y.sgn()<0)stats.negativeY++;if(dV.sgn()<0)stats.lyapunovStrict++;else stats.fixedDerivative++;
if(y.eq(0)){ck(p.F.gt(0),"mass boundary");stats.positiveYBoundary++}return {y,Z,k,l,S,T,A,p,dV,divergence:formula}}
let K=[f(1,32),f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8),f(15,16)],L=[f(1,128),f(1,64),f(1,32),f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8),f(15,16)];
for(let k of K)for(let l of L){let a=fixed(k,l);rows.push({type:"fixed",k,l,...a});rows.push({type:"equilibrium",...test(a.T,a.T,k,l)})}
// Construct the exact repeated threshold and both sides without floating roots.
let thresholds=[];
for(let S of [f(1,100),f(1,50),f(1,32),f(1,20),f(1,16),f(1,12),f(1,10),f(1,8)]){let k=S.mul(S.mul(2).add(1)).mul(4).div(sq(one.sub(S)));if(!one.gt(k))continue;
let l=S.mul(k.add(1)).div(2),a=fixed(k,l);ck(a.delta.eq(0),"threshold");let lo=fixed(k,l.div(2)),hi=fixed(k,l.mul(2));ck(lo.delta.gt(0)&&hi.delta.sgn()<0,"both sides");thresholds.push({S,k,l,lo:lo.delta,at:a.delta,hi:hi.delta});rows.push({type:"threshold",k,l,...a})}
for(let k of K)for(let l of L){for(let y of [q(-2),q(-1),f(-1,2),q(0),f(1,16),f(1,4),f(1,2),f(3,4),f(15,16)])for(let Z of [f(1,32),f(1,8),f(1,3),f(1,2),q(1),q(2)])rows.push({type:"phase",...test(y,Z,k,l)});
let H=l.mul(2).add(2),yt=H.sub(k).mul(2).div(H.mul(3));for(let y of [yt.div(2),yt,yt.add(f(2,3)).div(2)]){let Z=q(2).sub(y.mul(3)).div(k),p=phase(y,Z,k,l),a=p.sy.mul(p.F).add(p.sz.mul(p.G)),expected=H.sub(k).mul(2).sub(H.mul(y).mul(3)).div(k.mul(p.w).mul(2));ck(p.s.eq(1)&&a.eq(expected),"circular boundary");let sign=a.sgn();ck(sign===yt.sub(y).sgn(),"boundary sign");stats[sign>0?"speedCrossOut":sign<0?"speedCrossIn":"speedTangent"]++;rows.push({type:"speedBoundary",k,l,y,Z,yt,a})}}
let result={run:554,scope:"Static spherical Einstein gravity with constant radial and tangential coefficients 0<k,l<1; outward log-radius flow, not time stability",stats,thresholds,example:f(1,10).toJSON()};
if(process.argv.includes("--full"))result.rows=rows;
console.log(JSON.stringify(result));
