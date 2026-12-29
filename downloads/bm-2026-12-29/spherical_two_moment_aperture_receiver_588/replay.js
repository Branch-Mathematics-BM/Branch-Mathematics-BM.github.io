// Run 588: exact two-moment finite-aperture kernel envelopes and uniform approximations.
// node run588.js [--full], no dependencies.
let assertions=0;const groups=[];function ck(v){assertions++;if(!v)throw Error('assertion '+assertions)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>le(a,b)&&!le(b,a),eq=(a,b)=>le(a,b)&&le(b,a),sum=a=>a.reduce(plus,Q(0)),str=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]);const zero=Q(0),one=Q(1),two=Q(2);
const expectation=(law,k)=>sum(law.map(([x,w])=>mul(w,k(x))));
const moments=law=>[expectation(law,x=>one),expectation(law,x=>x),expectation(law,sq)];
function mix2(l,r,m){return [[l,div(sub(r,m),sub(r,l))],[r,div(sub(m,l),sub(r,l))]]}
function trio(xs,m,M2){return xs.map((x,i)=>{let [y,z]=xs.filter((_,j)=>j!==i);let w=div(plus(sub(M2,mul(plus(y,z),m)),mul(y,z)),mul(sub(x,y),sub(x,z)));return [x,w]})}
function* comb(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield* comb(a,k-1,j+1,p.concat([a[j]]))}
const lawstr=l=>l.map(([s,w])=>[str(s),str(w)]);
const h=Q(1),roots=Array.from({length:9},(_,i)=>i+1),S=r=>Q(1+r*r);
const rootmap=new Map(roots.map(r=>[str(S(r)),r]));
const K=(s,k)=>Q(1,BigInt(rootmap.get(str(s)))**BigInt(k));
const Kp=(s,k)=>mul(Q(-k,2),K(s,k+2));
function hermite(s,a,t,k){let z=sub(s,t),l=sub(a,t),v=K(t,k),d=Kp(t,k);let c=div(sub(sub(K(a,k),v),mul(d,l)),sq(l));return plus(plus(v,mul(d,z)),mul(c,sq(z)))}
function pointLayer(law,a,b){let nodes=[a,...law.map(x=>x[0]),b].sort((x,y)=>num(x)-num(y)).filter((x,i,z)=>i===0||!eq(x,z[i-1]));let I=zero,J=zero;for(let j=0;j+1<nodes.length;j++){let l=nodes[j],r=nodes[j+1],p=expectation(law,s=>lt(l,s)?one:zero);I=plus(I,mul(p,sub(r,l)));J=plus(J,mul(p,sub(sq(sub(r,a)),sq(sub(l,a)))))}return [I,J]}
let contracts=0,triples=0,mixes=0,hermiteChecks=0,layerChecks=0;
for(const [A,L,T,B] of comb(roots,4)){let a=S(A),s=S(L),t=S(T),b=S(B),m=div(sub(mul(b,s),mul(a,t)),sub(plus(b,s),plus(a,t))),v=mul(sub(m,a),sub(t,m)),M2=plus(sq(m),v);
ck(lt(s,m)&&lt(m,t)&&lt(zero,v)&&lt(v,mul(sub(m,a),sub(b,m))));ck(eq(v,mul(sub(m,s),sub(b,m))));
let U=mix2(a,t,m),D=mix2(s,b,m);
for(let law of [U,D]){let z=moments(law);ck(eq(z[0],one)&&eq(z[1],m)&&eq(z[2],M2));let J=pointLayer(law,a,b);ck(eq(J[0],sub(m,a)));ck(eq(J[1],plus(v,sq(sub(m,a)))));layerChecks++}
let bounds=[1,3,5].map(k=>[expectation(D,x=>K(x,k)),expectation(U,x=>K(x,k))]);
for(let [i,k] of [1,3,5].entries()){ck(lt(bounds[i][0],bounds[i][1]));for(let r=A;r<=B;r++){let x=S(r),lo=hermite(x,b,s,k),hi=hermite(x,a,t,k),val=K(x,k);ck(le(lo,val)&&le(val,hi));ck(eq(lo,val)===(r===L||r===B));ck(eq(hi,val)===(r===A||r===T));hermiteChecks++}}
const laws=[],records=[];
function evaluate(law,tag){let z=moments(law);ck(eq(z[0],one)&&eq(z[1],m)&&eq(z[2],M2));let values=[1,3,5].map((k,i)=>{let val=expectation(law,x=>K(x,k));let lo=expectation(law,x=>hermite(x,b,s,k)),hi=expectation(law,x=>hermite(x,a,t,k));ck(eq(lo,bounds[i][0])&&eq(hi,bounds[i][1]));ck(le(lo,val)&&le(val,hi));let lowerOnly=law.every(([x,w])=>eq(w,zero)||eq(x,s)||eq(x,b)),upperOnly=law.every(([x,w])=>eq(w,zero)||eq(x,a)||eq(x,t));ck(eq(lo,val)===lowerOnly);ck(eq(hi,val)===upperOnly);return str(val)});let J=pointLayer(law,a,b);ck(eq(J[0],sub(m,a))&&eq(J[1],plus(v,sq(sub(m,a)))));layerChecks++;records.push({tag,law:lawstr(law),values,J:J.map(str)})}
for(const rr of comb(roots.filter(r=>A<=r&&r<=B),3)){let law=trio(rr.map(S),m,M2);if(law.every(([,w])=>le(zero,w))){laws.push(law);evaluate(law,'three-atom');triples++}}
for(let j=0;j<laws.length;j++){let p=laws[j],q=laws[(j*7+3)%laws.length];let law=[...p.map(([x,w])=>[x,mul(w,Q(2,5))]),...q.map(([x,w])=>[x,mul(w,Q(3,5))])];evaluate(law,'mixture');mixes++}
let witness=[...U.map(([x,w])=>[x,mul(w,Q(2,5))]),...D.map(([x,w])=>[x,mul(w,Q(3,5))])];evaluate(witness,'four-atom');mixes++;
groups.push({type:'exact',A,L,T,B,m:str(m),v:str(v),lower:lawstr(D),upper:lawstr(U),bounds:bounds.map(p=>p.map(str)),records});contracts++;
}
// Uniform bumps: replace two atoms by symmetric uniform drops of half-width eps,
// with variance v-eps^2/3 in the atom centers; enforce mean/variance exactly.
let bumps=0,maxMomentError=0,bumpRows=[];
function integrateUniformLayer(law,a,b){let nodes=[a,b,...law.flatMap(([c,w,e])=>[sub(c,e),plus(c,e)])].sort((x,y)=>num(x)-num(y)).filter((x,i,z)=>i===0||!eq(x,z[i-1]));
function surv(x){return sum(law.map(([c,w,e])=>{let l=sub(c,e),r=plus(c,e);return mul(w,le(x,l)?one:le(r,x)?zero:div(sub(r,x),mul(two,e)))}))}
let I=zero,J=zero;for(let j=0;j+1<nodes.length;j++){let l=nodes[j],r=nodes[j+1],d=sub(r,l),p=surv(l),q=surv(r);I=plus(I,mul(d,div(plus(p,q),two)));let term=mul(d,mul(sub(l,a),plus(p,q)));let t=div(mul(sq(d),plus(p,mul(two,q))),Q(3));J=plus(J,plus(term,t))}return [I,J]}
function approxK(c,e,k){let l=num(sub(c,e))-1,r=num(plus(c,e))-1,u=Math.sqrt(l),v=Math.sqrt(r);if(k===1)return 2/(u+v);if(k===3)return 2/(u*v*(u+v));return 2*(u*u+u*v+v*v)/(3*u**3*v**3*(u+v))}
for(const [A,L,T,B] of comb(roots,4)){let a=S(A),s=S(L),t=S(T),b=S(B),m=div(sub(mul(b,s),mul(a,t)),sub(plus(b,s),plus(a,t))),v=mul(sub(m,a),sub(t,m)),M2=plus(sq(m),v);
for(let side of ['upper','lower'])for(let den of [100,1000]){let e=Q(1,den),sig=div(sq(e),Q(3)),vc=sub(v,sig),left=side==='upper'?plus(a,mul(two,e)):sub(m,div(vc,sub(sub(b,mul(two,e)),m))),right=side==='lower'?sub(b,mul(two,e)):plus(m,div(vc,sub(m,left)));if(!lt(left,m)||!lt(m,right)||!le(a,sub(left,e))||!le(plus(right,e),b))continue;
let law=mix2(left,right,m).map(([c,w])=>[c,w,e]);let center=law.map(([c,w])=>[c,w]);let z=moments(center);ck(eq(z[0],one)&&eq(z[1],m)&&eq(plus(z[2],sig),M2));let J=integrateUniformLayer(law,a,b);ck(eq(J[0],sub(m,a))&&eq(J[1],plus(v,sq(sub(m,a)))));
let vals=[1,3,5].map(k=>law.reduce((acc,[c,w,e])=>acc+num(w)*approxK(c,e,k),0));let lows=[1,3,5].map(k=>num(expectation(mix2(s,b,m),x=>K(x,k)))),highs=[1,3,5].map(k=>num(expectation(mix2(a,t,m),x=>K(x,k))));vals.forEach((z,i)=>ck(z>=lows[i]-1e-12&&z<=highs[i]+1e-12));bumps++;bumpRows.push({A,L,T,B,side,den,law:law.map(x=>x.map(str)),J:J.map(str),vals,lows,highs});
}}groups.push({type:'uniform-bumps',bumpRows});
const a=Q(2),b=Q(26),m=Q(8),v=Q(54),U=mix2(a,Q(17),m),D=mix2(Q(5),b,m);
const Uval=expectation(U,x=>K(x,3)),Dval=expectation(D,x=>K(x,3));ck(eq(Uval,Q(97,160)));ck(eq(Dval,plus(Q(3,28),Q(1,875))));const forces=[Q(1,10),Q(1,2)].map(C=>({C:str(C),lower:str(sub(mul(two,C),Uval)),upper:str(sub(mul(two,C),Dval))}));ck(lt(sub(Q(1,5),Uval),zero)&&lt(zero,sub(Q(1,5),Dval)));ck(lt(zero,sub(one,Uval))&&lt(sub(one,Uval),sub(one,Dval)));groups.push({type:'force-witness',a:str(a),b:str(b),m:str(m),v:str(v),J1:str(sub(m,a)),J2:str(plus(v,sq(sub(m,a)))),upper:lawstr(U),lower:lawstr(D),Gupper:str(Uval),Glower:str(Dval),forces});
const compact={run:588,assertions,groups:groups.length,contracts,triples,mixes,hermiteChecks,layerChecks,bumps,forces,scope:'conventional isotropic Abel/Jeans, fixed finite support and two outer moments; not physical equilibrium or native halo validation'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
