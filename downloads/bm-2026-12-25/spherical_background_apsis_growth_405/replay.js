"use strict";
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){b=q(b);return new Q(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d)}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n)}
 cmp(b){b=q(b);let v=this.n*b.d-b.n*this.d;return v>0n?1:v<0n?-1:0}
 str(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=x=>x instanceof Q?x:new Q(x), min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
const assert=(x,m)=>{if(!x)throw Error(m)};
let s=405;const rnd=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n};
let counts={linearContracts:0,linearRootChecks:0,sharpEqualities:0,nonlinearContracts:0,bracketChecks:0,monotoneChecks:0,refinedBoundChecks:0,strictImprovement:0,stepChecks:0,sequenceChecks:0};
const full=typeof process!=="undefined"&&process.argv.includes("--full"), ledger=[];
function potential(H,M,profile,u){
 let I=q(0), last=q(0);
 for(const [end,A,B] of profile){
  let t=min(u,end);
  if(t.cmp(last)>0)I=I.add(A.mul(t.sub(last))).sub(B.mul(t.mul(t).sub(last.mul(last))).div(2));
  if(u.cmp(end)<=0)break;
  last=end;
 }
 return H.mul(u.mul(u)).div(2).sub(M.mul(u)).sub(I);
}
function enclosed(profile,u){for(const [end,A,B] of profile)if(u.cmp(end)<=0)return A.sub(B.mul(u));throw Error("outside profile")}
function bracket(fn,L,R,left){
 assert(left?fn(L).cmp(0)>=0&&fn(R).cmp(0)<=0:fn(L).cmp(0)<=0&&fn(R).cmp(0)>=0,"bracket");
 for(let i=0;i<56;i++){let mid=L.add(R).div(2), y=fn(mid).cmp(0);counts.bracketChecks++;
 if(y===0)return [mid,mid];
 if(left?y>0:y<0)L=mid;else R=mid;
 }return [L,R];
}
for(let t=0;t<1000;t++){
 let H=q(1+rnd(12)), B=q(rnd(9)), K=H.add(B), a=q(2+rnd(6)),b=a.add(1+rnd(7)),d=q(1+rnd(4));
 // rational new roots with prescribed sum increment; choose left shift between zero and min(shift, width).
 let inc=d.mul(2).div(K), da= min(inc,b.sub(a)).mul(new Q(rnd(9),8)),db=inc.sub(da),c=a.add(da),e=b.add(db);
 if(c.cmp(e)>0){const tmp=c;c=e;e=tmp;}
 // old quadratic U-E=K(u-a)(u-b)/2; compare constant coefficients to recover jump location.
 let at=K.mul(c.mul(e).sub(a.mul(b))).div(d.mul(2));
 if(at.cmp(a)<0||at.cmp(b)>0)continue;
 let end=e.add(1), A=B.mul(end), M=K.mul(a.add(b)).div(2).sub(A);
 // physical central mass >0; scale a,b when necessary is unnecessary: filter infeasible parameter choices.
 if(M.cmp(0)<=0)continue;
 let profile=[[end,A,B]], E=potential(H,M,profile,a), F=u=>potential(H,M.add(d),profile,u).sub(E.sub(d.mul(at)));
 assert(potential(H,M,profile,b).cmp(E)===0,"old root");
 assert(F(c).cmp(0)===0&&F(e).cmp(0)===0,"new roots"); counts.linearRootChecks+=3;
 assert(c.cmp(a)>=0&&e.cmp(b)>=0,"monotone roots");
 assert(c.add(e).sub(a.add(b)).cmp(inc)===0,"sharp slope");
 counts.linearContracts++;counts.sharpEqualities++;
 if(full)ledger.push({kind:"linear",H:H.str(),B:B.str(),M:M.str(),a:a.str(),b:b.str(),delta:d.str(),q:at.str(),newA:c.str(),newB:e.str(),sumShift:inc.str()});
}
// A variable-slope profile using two affine pieces on [0,4],[4,8], then a constant tail.
// old exact apses a,b; solve M so their energies match, only retain positive M.
// Choose parameter ranges with nonnegative enclosed mass across all pieces and new roots inside [0,8].
for(let t=0;t<320;t++){
 let H=q(12+rnd(12)), B1=q(1+rnd(4)),B2=q(1+rnd(4)),A2=B2.mul(8),A1=A2.sub(B2.mul(4)).add(B1.mul(4)),
 profile=[[q(4),A1,B1],[q(8),A2,B2],[q(100),q(0),q(0)]],
 a=q(1+rnd(3)),b=q(5+rnd(2)),delta=new Q(1+rnd(8),4);
 let M=potential(H,q(0),profile,b).sub(potential(H,q(0),profile,a)).div(b.sub(a));
 if(M.cmp(0)<=0)continue;
 let E=potential(H,M,profile,a), at=a.add(b.sub(a).mul(new Q(1+rnd(7),8)));
 let fn=u=>potential(H,M.add(delta),profile,u).sub(E.sub(delta.mul(at)));
 assert(fn(a).cmp(0)>0&&fn(b).cmp(0)<0&&fn(at).cmp(0)<0,"sign orientation");
 if(fn(q(8)).cmp(0)<0)continue;
 let [cl,ch]=bracket(fn,a,at,true),[el,eh]=bracket(fn,b,q(8),false);
 assert(cl.cmp(a)>=0&&el.cmp(b)>=0,"monotone"); counts.monotoneChecks++;
 let dlo=cl.add(el).sub(a.add(b)),dhi=ch.add(eh).sub(a.add(b)), beta=min(B1,B2), gamma=max(B1,B2);
 let boundLow=delta.mul(2).div(H.add(gamma)),boundHigh=delta.mul(2).div(H.add(beta));
 // If extrema equal, exact equality lies in bracket. Otherwise bracket overlap must hold,
 // and the interval is individually narrow enough to distinguish the sharper Kepler limit.
 assert(dhi.cmp(boundLow)>=0&&dlo.cmp(boundHigh)<=0,"two-sided bound");
 counts.refinedBoundChecks++;
 if(dhi.cmp(delta.mul(2).div(H))<0)counts.strictImprovement++;
 counts.nonlinearContracts++;
 if(full)ledger.push({kind:"piecewise",H:H.str(),B1:B1.str(),B2:B2.str(),M:M.str(),a:a.str(),b:b.str(),q:at.str(),delta:delta.str(),shiftBracket:[dlo.str(),dhi.str()],bounds:[boundLow.str(),boundHigh.str()]});
}
// Exact multi-step histories for quadratic U: choose jump at current left apsis.
// New left apsis remains fixed, right shifts by 2 delta/K.
for(let t=0;t<600;t++){
 let H=q(5+rnd(12)),B=q(1+rnd(6)),K=H.add(B),a=q(5+rnd(6)),b=a.add(rnd(5)),start=b,total=q(0);
 let arr=Array.from({length:1+rnd(8)},()=>new Q(1+rnd(6),8)), A=B.mul(b.add(arr.reduce((x,y)=>x.add(y),q(0)).mul(2).div(K)).add(1)),M=K.mul(a.add(b)).div(2).sub(A);
 if(M.cmp(0)<=0)continue;
 let profile=[[A.div(B),A,B],[q(100),q(0),q(0)]]; // clamp enclosed mass to zero beyond this inverse radius
 let E=potential(H,M,profile,a);
 for(const d of arr){
  let at=a; M=M.add(d); E=E.sub(d.mul(at));b=b.add(d.mul(2).div(K));total=total.add(d);
  assert(potential(H,M,profile,a).cmp(E)===0&&potential(H,M,profile,b).cmp(E)===0,"sequence");
  assert(enclosed(profile,b).cmp(0)>=0,"physical profile");counts.stepChecks++;
 }
 assert(b.sub(start).cmp(total.mul(2).div(K))===0,"telescoped bound");counts.sequenceChecks++;
 if(full)ledger.push({kind:"sequence",H:H.str(),B:B.str(),a:a.str(),oldB:start.str(),deltas:arr.map(x=>x.str()),finalB:b.str()});
}
assert(counts.linearContracts>100&&counts.nonlinearContracts>200&&counts.sequenceChecks>100,"coverage");
const out={run:405,seed:405,scope:"Newtonian fixed spherical background; positive instantaneous central mass gains at unchanged position and velocity; G=1 in rational replay",counts,worked:{H:4,beta:2,delta:3,keplerSumBound:"3/2",refinedSumBound:"1",initialInverseRadius:2,finalInversePericenter:3,inwardRadiusShift:"1/6"},claim:"Equal apsidal energies yield two-sided bounds when background inverse-radius slope lies between beta and gamma. No galaxy or SHGD mechanism is inferred."};
if(full)out.ledger=ledger;
console.log(JSON.stringify(out,null,2));
