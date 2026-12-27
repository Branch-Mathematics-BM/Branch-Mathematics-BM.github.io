// Run 490: exact conventional quiet-snapshot and acceleration error controls.
const full=process.argv.includes('--full'),rows=[],out={turning_points:0,equal_snapshot_pairs:0,quartic_controls:0,positive_false_excess:0,negative_false_excess:0,orbit_numerical_checks:0,acceleration_contracts:0,endpoint_witnesses:0,force_contracts:0,force_corners:0,naive_positive_not_certified:0,positive_conditional_lower:0,quartic_bias_boxes:0,quartic_bias_corners:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}ck(b>0n,'denominator');let g=gcd(a,b);return[a/g,b/g]}
const Z=q(0),O=q(1),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),pow4=a=>sq(sq(a)),cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]),enc=a=>a.map(F);
for(let m of [q(1,2),q(1),q(3),q(10)])for(let R of [q(1,2),q(1),q(2),q(5)])for(let e of [q(0),q(1,100),q(3,100),q(3,50),q(1,5),q(1,2),q(9,10)])for(let s of [-1,1]){
 let x=add(O,mul(q(s),e)),v2=div(mul(m,x),R),L2=mul(sq(R),v2),g=div(m,sq(R)),a=sub(div(v2,R),g),m2=mul(m,x),g2=div(m2,sq(R)),a2=sub(div(v2,R),g2),semia=div(R,sub(O,mul(q(s),e))),energy=sub(div(v2,q(2)),div(m,R)),p=mul(semia,sub(O,sq(e)));
 ck(cmp(L2,mul(m,p))===0n&&cmp(energy,neg(div(m,mul(q(2),semia))))===0n,'Kepler independent invariants');ck(cmp(a2,Z)===0n&&cmp(sub(g2,g),a)===0n,'snapshot');let quartic=sq(div(v2,div(m,R)));ck(cmp(quartic,sq(x))===0n,'quartic');out.turning_points++;out.equal_snapshot_pairs++;out.quartic_controls++;if(cmp(quartic,O)>0n)out.positive_false_excess++;if(cmp(quartic,O)<0n)out.negative_false_excess++;
 if(full)rows.push({type:'turning',mu:F(m),R:F(R),e:F(e),sign:s,v2:F(v2),L2:F(L2),KeplerA:F(semia),energy:F(energy),radialAcceleration:F(a),circularMu:F(m2),quarticRatio:F(quartic)});
// independent integration of radial effective-potential flow with exact initial u=0
 if(e[0]===3n&&e[1]===50n){let r=num(R),mu=num(m),l2=num(L2),h=.001*Math.sqrt(r*r*r/mu),u=0,rr=r,dt=h/20;
 let f=x=>l2/x**3-mu/x**2;for(let i=0;i<20;i++){let k1=u,l1=f(rr),k2=u+dt*l1/2,l2a=f(rr+dt*k1/2),k3=u+dt*l2a/2,l3=f(rr+dt*k2/2),k4=u+dt*l3,l4=f(rr+dt*k3);rr+=dt*(k1+2*k2+2*k3+k4)/6;u+=dt*(l1+2*l2a+2*l3+l4)/6}
 ck(Math.abs(u/h-num(a))<1e-5*Math.max(1,num(g)),'numerical radial acceleration');out.orbit_numerical_checks++;if(full)rows.push({type:'integration',mu:F(m),R:F(R),sign:s,h,rAfter:rr,uAfter:u,meanAcceleration:u/h,exact:num(a)})}
}
// Two endpoint velocities measured with bounded independent errors. Sharp centered
// acceleration enclosures for either Lipschitz a or bounded second derivative of a.
function acc(h,em,ep,um,up,B,model){let avg=div(sub(up,um),mul(q(2),h)),noise=div(add(em,ep),mul(q(2),h)),rem=model===1?div(mul(B,h),q(2)):div(mul(B,sq(h)),q(6));return [sub(sub(avg,noise),rem),add(add(avg,noise),rem),avg,rem,noise]}
for(let h of [q(1,10),q(1,2),q(1),q(2)])for(let em of [q(0),q(1,100),q(1,10)])for(let ep of [q(0),q(1,20)])for(let um of [q(-1),q(0),q(1,4)])for(let up of [q(-1,4),q(0),q(1)])for(let B of [q(0),q(1,5),q(2)])for(let model of [1,2]){
 let A=acc(h,em,ep,um,up,B,model);out.acceleration_contracts++;
 // at each endpoint, exact integrated acceleration for a(t)=a0 +/- B |t|
 // or a(t)=a0 +/- B t^2/2; construct actual endpoints within measurement errors.
 for(let side of [-1,1]){let a0=A[side===-1?0:1],uMinus=add(um,mul(q(-side),em)),uPlus=add(up,mul(q(side),ep)),offset=mul(q(-side),A[3]),integral=mul(mul(q(2),h),add(a0,offset));ck(cmp(add(uMinus,integral),uPlus)===0n,'attained enclosure endpoint');out.endpoint_witnesses++;if(full)rows.push({type:'acceleration',model,h:F(h),em:F(em),ep:F(ep),um:F(um),up:F(up),B:F(B),a0:F(a0),actualMinus:F(uMinus),actualPlus:F(uPlus),offset:F(offset),bounds:enc(A.slice(0,2))})}
}
function bounds(v,r,P,A,G){return[sub(sub(sub(div(sq(v[0]),r[1]),P[1]),A[1]),G[1]),sub(sub(sub(div(sq(v[1]),r[0]),P[0]),A[0]),G[0])]}
for(let v of [[q(1),q(1)],[q(1),q(11,10)],[q(9,10),q(11,10)],[q(2),q(5,2)]])for(let r of [[q(1),q(1)],[q(1),q(6,5)]])for(let P of [[q(0),q(0)],[q(-1,5),q(1,10)]])for(let G of [[q(1),q(1)],[q(3,4),q(1)],[q(2),q(5,2)]])for(let B of [q(0),q(1,5),q(1)])for(let model of [1,2]){
 let A=acc(q(1),q(1,20),q(1,20),q(0),q(0),B,model).slice(0,2),C=bounds(v,r,P,A,G),lo=null,hi=null;
 for(let bits=0;bits<32;bits++){let i=j=>(bits>>j)&1,X=sub(sub(sub(div(sq(v[i(0)]),r[i(1)]),P[i(2)]),A[i(3)]),G[i(4)]);if(lo===null||cmp(X,lo)<0n)lo=X;if(hi===null||cmp(X,hi)>0n)hi=X;out.force_corners++}
 ck(cmp(C[0],lo)===0n&&cmp(C[1],hi)===0n,'force interval');out.force_contracts++;
 let midpoint=a=>div(add(a[0],a[1]),q(2)),naive=sub(sub(div(sq(midpoint(v)),midpoint(r)),midpoint(P)),midpoint(G));if(cmp(naive,Z)>0n&&cmp(C[0],Z)<=0n)out.naive_positive_not_certified++;if(cmp(C[0],Z)>0n)out.positive_conditional_lower++;if(full)rows.push({type:'force',v:enc(v),r:enc(r),P:enc(P),A:enc(A),G:enc(G),naive:F(naive),extra:enc(C),model})}
for(let elo of [q(-1,10),q(-3,100),q(0)])for(let ehi of [q(0),q(3,100),q(1,10)])for(let mlo of [q(-1,5),q(-1,20),q(0)])for(let mhi of [q(0),q(1,20),q(1,5)]){let f=(e,m)=>div(pow4(add(O,e)),add(O,m)),lo=f(elo,mhi),hi=f(ehi,mlo);for(let e of [elo,ehi])for(let m of [mlo,mhi]){let x=f(e,m);ck(cmp(x,lo)>=0n&&cmp(x,hi)<=0n,'bias corner');out.quartic_bias_corners++}out.quartic_bias_boxes++;if(full)rows.push({type:'bias',speed:enc([elo,ehi]),mass:enc([mlo,mhi]),ratio:enc([lo,hi])})}
let examples={speedPlus3:F(pow4(q(103,100))),speedMinus3:F(pow4(q(97,100))),eccentricity6:enc([sq(q(94,100)),sq(q(106,100))]),centeredLipschitz:enc(acc(q(1),q(1,20),q(1,20),q(0),q(0),q(1),1).slice(0,2)),centeredCurvature:enc(acc(q(1),q(1,20),q(1,20),q(0),q(0),q(1),2).slice(0,2))};
console.log(JSON.stringify(full?{...out,examples,rows}:{...out,examples}));

