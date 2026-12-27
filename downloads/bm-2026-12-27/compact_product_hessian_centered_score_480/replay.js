// Run 480: independent manufactured compact-product Hessian/score audit.
const full=process.argv.includes("--full"),rows=[];let seed=480,counts={models:0,ground:0,mixed:0,centerSource:0,bootstrap:0,quadModels:0,quadPoints:0,conditionalSlices:0,conditionalCoercivity:0,integrated:0,exteriorEssential:0,sphere:0,ricciEssential:0},maxErr=0,examples={};
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function assert(ok,s){if(!ok)throw Error(s)}function near(a,b,t=1e-8){maxErr=Math.max(maxErr,Math.abs(a-b));assert(Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b)),a+" != "+b)}
const key=k=>k.join(","),unkey=k=>k.split(",").map(Number),zero=()=>new Map();
function put(A,k,r,i){let a=A.get(k)||[0n,0n],v=[a[0]+r,a[1]+i];if(v[0]||v[1])A.set(k,v);else A.delete(k)}
function add(...As){let B=zero();for(let A of As)for(let [k,[r,i]] of A)put(B,k,r,i);return B}
function mul(A,B){let C=zero();for(let [ak,[ar,ai]] of A)for(let [bk,[br,bi]] of B){let a=unkey(ak),b=unkey(bk);put(C,key(a.map((x,j)=>x+b[j])),ar*br-ai*bi,ar*bi+ai*br)}return C}
function sc(A,s){let B=zero();s=BigInt(s);for(let [k,[r,i]] of A)put(B,k,r*s,i*s);return B}
function der(A,j){let B=zero();for(let [k,[r,i]] of A){let v=BigInt(unkey(k)[j]);put(B,k,-v*i,v*r)}return B}
function lap(A,d){return add(...Array.from({length:d},(_,j)=>der(der(A,j),j)))}
function dr(A,js){for(let j of js)A=der(A,j);return A}
function sum(a){return a.reduce((s,x)=>s+x,0)}
function mk(modes){let A=zero();for(let {k,r,i} of modes){put(A,key(k),BigInt(r),BigInt(i));put(A,key(k.map(x=>-x)),BigInt(r),-BigInt(i))}return A}
function testZero(A,msg){assert(A.size===0,msg+":"+JSON.stringify([...A].map(([k,v])=>[k,v.map(String)])))}
const D=32;
function symbolic(m,d){let P=mk(m),g=mk([{k:Array.from({length:d},(_,j)=>j%2?2:1),r:1,i:2}]),J=Array.from({length:d},(_,i)=>der(P,i)),lapP=lap(P,d),quad=add(...J.map(a=>mul(a,a))),V=add(sc(lapP,-2*D),quad);
let direct=add(sc(lap(g,d),-4*D*D),sc(add(...J.map((a,j)=>mul(a,der(g,j)))),4*D),mul(add(sc(lapP,2*D),sc(quad,-1),V),g));
let transformed=add(sc(lap(g,d),-4*D*D),sc(add(...J.map((a,j)=>mul(a,der(g,j)))),4*D));testZero(add(direct,sc(transformed,-1)),"ground");counts.ground++;
for(let B=0;B<d;B++)for(let C=0;C<d;C++)if(B!==C){let F=dr(P,[B,C]),L=add(sc(lap(F,d),D),sc(add(...J.map((a,j)=>mul(a,der(F,j)))),-1));
let hprod=add(...J.map((a,j)=>mul(der(a,B),der(a,C))));testZero(add(sc(L,2),sc(hprod,-2),dr(V,[B,C])),"mixed");counts.mixed++;
let extprod=add(...J.map((a,j)=>j===B||j===C?zero():mul(der(a,B),der(a,C))));let lhs=add(sc(L,-2),sc(mul(der(J[B],B),F),2),sc(mul(der(J[C],C),F),2));
testZero(add(lhs,sc(dr(V,[B,C]),-1),sc(extprod,2)),"bootstrap");counts.bootstrap++;
let u=J[C],LB=add(sc(dr(u,[B,B]),D),sc(mul(J[B],der(u,B)),-1)),ext=add(...J.map((a,j)=>j===B?zero():add(sc(dr(u,[j,j]),D),sc(mul(a,der(u,j)),-1))));
testZero(add(sc(LB,2),der(V,C),sc(ext,2)),"score source");counts.centerSource++}
return {modes:m,dimension:d,potentialTerms:V.size,sourceTerms:P.size}}
function trigEval(m,x){let cm=m.map(({k,r,i})=>{let a=sum(k.map((v,j)=>v*x[j]));return {k,A:2*(r*Math.cos(a)-i*Math.sin(a))/D,B:2*(-r*Math.sin(a)-i*Math.cos(a))/D}});
return function diff(js){let v=0;for(let {k,A,B} of cm){let a=[A,B,-A,-B][js.length%4];for(let j of js)a*=k[j];v+=a}return v}}
function quad(m,d,N,B=0,C=1){let global={mass:0,F2:0,form:0,bochner:0,source:0,bootstrapRHS2:0,sourceV2:0,extProduct2:0},maxResidual=0,maxOmit=0,maxMean=0,maxScoreViolation=0,minCondMargin=Infinity,lambda=Math.exp(-4*sum(m.map(({r,i})=>Math.hypot(r,i)))/D);let outer=N**(d-1);
for(let z=0;z<outer;z++){let xx=Array(d).fill(0),k=z;for(let j=0;j<d;j++)if(j!==B){xx[j]=2*Math.PI*(k%N+.5)/N;k=Math.floor(k/N)}
let slice=[],mass=0,meanU=0,meanG=0,meanV=0,meanLB=0;
for(let i=0;i<N;i++){xx[B]=2*Math.PI*(i+.5)/N;let ev=trigEval(m,xx),W=ev([]),w=Math.exp(-W),grad=Array.from({length:d},(_,j)=>ev([j])),HB=ev([B,B]),HC=ev([C,C]),F=ev([B,C]),u=grad[C],b2=ev([B,B,C]),c2=ev([C,C,B]),df=Array.from({length:d},(_,j)=>ev([B,C,j]));let LB=b2-grad[B]*F,LC=c2-grad[C]*F,ext=0,vsrc=0,vbc=0,otherProd=0,otherEnergy=0;
for(let j=0;j<d;j++){let jc=ev([j,C]),jb=ev([j,B]),jjc=ev([j,j,C]);vsrc+=-jjc+grad[j]*jc;vbc+=-ev([j,j,B,C])+jb*jc+grad[j]*df[j];if(j!==B)ext+=jjc-grad[j]*jc;if(j!==B&&j!==C){otherProd+=jb*jc;otherEnergy+=df[j]**2}}
let gsrc=vsrc+ext,sform=sum(df.map(x=>x*x))+(HB+HC)*F*F,boch=LB*LB+LC*LC+otherEnergy,RHS=vbc-otherProd;
global.mass+=w;global.F2+=w*F*F;global.form+=w*sform;global.bochner+=w*boch;global.source+=w*F*RHS;global.bootstrapRHS2+=w*RHS*RHS;global.sourceV2+=w*vbc*vbc;global.extProduct2+=w*otherProd*otherProd;
mass+=w;meanU+=w*u;meanG+=w*gsrc;meanV+=w*vsrc;meanLB+=w*LB;slice.push({w,u,LB,gsrc,vsrc,F});counts.quadPoints++}
meanU/=mass;meanG/=mass;meanV/=mass;meanLB/=mass;maxMean=Math.max(maxMean,Math.abs(meanLB));let s2=0,e2=0,f2=0,lb2=0,om2=0;
for(let a of slice){let s=a.u-meanU,G=a.gsrc-meanG,omit=a.vsrc-meanV;maxResidual=Math.max(maxResidual,Math.abs(-a.LB-G));om2+=a.w*(-a.LB-omit)**2;s2+=a.w*s*s;e2+=a.w*G*G;f2+=a.w*a.F*a.F;lb2+=a.w*a.LB*a.LB}
maxOmit=Math.max(maxOmit,Math.sqrt(om2/mass));maxScoreViolation=Math.max(maxScoreViolation,lambda*lambda*s2/mass-e2/mass);minCondMargin=Math.min(minCondMargin,(lb2-lambda*f2)/mass);
assert(lambda*f2<=lb2+1e-7*mass,"conditional gradient coercivity");assert(lambda*lambda*s2<=e2+1e-7*mass,"score inverse");counts.conditionalSlices++;counts.conditionalCoercivity++}
let norm={};for(let k of Object.keys(global))if(k!=="mass")norm[k]=global[k]/global.mass;
near(norm.form,norm.bochner,2e-6);near(norm.form,norm.source,2e-6);assert(norm.form+1e-7>=2*lambda*norm.F2,"global conditional coercivity");assert(2*lambda*Math.sqrt(norm.F2)<=Math.sqrt(norm.sourceV2)+Math.sqrt(norm.extProduct2)+1e-7,"conditional Hessian bound");assert(maxResidual<2e-5&&maxMean<2e-5,"center conditional source quadrature");counts.integrated++;if(maxOmit>1e-5)counts.exteriorEssential++;counts.quadModels++;
if(!examples.exterior&&maxOmit>0.01)examples.exterior={m,d,N,maxOmit,maxResidual,lambda};
return {N,B,C,lambda,norm,maxResidual,maxMean,maxOmit,maxScoreViolation,minCondMargin}}
for(let t=0;t<160;t++){let d=t%4===0?3:2,m=[],nm=2+rnd(5);for(let j=0;j<nm;j++){let k=Array.from({length:d},()=>rnd(5)-2);if(k.every(x=>x===0))k[0]=1;let r=rnd(5)-2,i=rnd(5)-2;if(!r&&!i)r=1;m.push({k,r,i})}
let rec=symbolic(m,d);counts.models++;if(t<64){rec.quadrature=quad(m,d,d===2?32:24);if(t===0||t===1){let q=quad(m,d,d===2?48:36);near(q.norm.form,rec.quadrature.norm.form,2e-6);rec.refined=q}}
if(full)rows.push(rec)}
// Curved product S^d x S^d. Stereographic samples avoid coordinate singularities;
// independent embedded differential formulas for linear coordinate Hessians.
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),addv=(a,b)=>a.map((x,i)=>x+b[i]),sv=(a,c)=>a.map(x=>x*c),subv=(a,b)=>addv(a,sv(b,-1)),proj=(x,v)=>subv(v,sv(x,dot(x,v)));
function spherePoint(d){let v=Array.from({length:d},()=> (rnd(11)-5)/4),s=dot(v,v);return [...sv(v,2/(1+s)),(1-s)/(1+s)]}
for(let t=0;t<520;t++){let d=2+rnd(4),x=spherePoint(d),y=spherePoint(d),a=(1+rnd(6))/7,u=proj(x,Array.from({length:d+1},()=>rnd(7)-3)),v=proj(y,Array.from({length:d+1},()=>rnd(7)-3));let z=dot(x,y),F=a*dot(u,v),cross=a*a*dot(u,y)*dot(v,x),rough=-2*F,drift=-2*cross,L=rough-drift,ric=2*(d-1)*F,Hprod=-2*a*z*F,Vbc=(d*a-a*a*z)*dot(u,v)-cross,RHS=ric+Hprod-2*Vbc;near(L,RHS);if(Math.abs(ric)>1e-8){assert(Math.abs(L-(RHS-ric))>1e-8,"curvature essential");counts.ricciEssential++;if(!examples.curvature)examples.curvature={d,x,y,a,u,v,L,RHS,omitted:RHS-ric}}
counts.sphere++;if(full)rows.push({type:"sphere",d,x,y,a,u,v,L,RHS,ric,Hprod,Vbc})}
console.log(JSON.stringify({counts,examples,maxErr,...(full?{rows}: {})}));
