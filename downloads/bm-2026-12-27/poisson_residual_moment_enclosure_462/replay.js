"use strict";
const full=process.argv.includes("--full"),raw=[];
let sd=462;function R(n){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return(sd>>>0)%n}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function F(n,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const Z=F(0),ONE=F(1),sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),square=a=>mul(a,a),norm=a=>dot(a,a),eq=(a,b)=>cmp(a,b)===0n,assert=(b,m)=>{if(!b)throw Error(m)};
const tr=M=>M[0].map((_,i)=>M.map(r=>r[i])),mv=(M,v)=>M.map(r=>dot(r,v)),mm=(A,B)=>A.map(r=>tr(B).map(c=>dot(r,c))),diag=a=>a.map((x,i)=>a.map((_,j)=>i===j?x:Z)),vsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vadd=(a,b)=>a.map((x,i)=>add(x,b[i]));
function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,"singular");[M[j],M[k]]=[M[k],M[j]];let d=M[j][j];M[j]=M[j].map(x=>div(x,d));for(let i=0;i<n;i++)if(i!==j){let c=M[i][j];M[i]=M[i].map((x,k)=>sub(x,mul(c,M[j][k])))}}
 return M.map(r=>r[n])}
const H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]].map(r=>r.map(x=>F(x,2)));
const Q2=[[F(3,5),F(-4,5)],[F(4,5),F(3,5)]];
function band(m0,m1,a,b){if(eq(m0,Z)){assert(eq(m1,Z),"zero moment");return [Z,Z]}assert(cmp(m1,mul(a,m0))>=0n&&cmp(m1,mul(b,m0))<=0n,"moment band");return [div(square(m0),m1),div(sub(mul(add(a,b),m0),m1),mul(a,b))]}
const reduce=x=>[Number(x[0]),Number(x[1])];function encode(o){return JSON.parse(JSON.stringify(o,(_,v)=>typeof v==="bigint"?v.toString():v))}
let stat={systems:0,directPoisson:0,directResidual:0,momentChecks:0,splitChecks:0,strictUpper:0,strictLower:0,strictSplitUpper:0,strictSplitLower:0,zeroResiduals:0,sourceModeChecks:0,sourceSplitChecks:0,negativeCurvature:0,equalBands:0,gaussianDirectionChecks:0};
function audit(f,idx){let eig=f.eig.map(x=>F(x)),n=eig.length,Q=n===2?Q2:H,A=mm(mm(Q,diag(eig)),tr(Q)),S=f.S.map(x=>F(x)),u=f.u.map(x=>F(x)),lambda=F(f.lambda),cap=F(f.cap),cut=F(f.cut),ridge=F(f.ridge),G=f.G.map(x=>F(x));
 let x=solve(A,S),q2=dot(S,x),sh=mv(tr(Q),S),q2spectral=sum(sh.map((x,i)=>div(square(x),eig[i])));assert(eq(q2,q2spectral),"Poisson direct");stat.directPoisson++;
 let r=vsub(S,mv(A,u)),v=solve(A,r),C=dot(r,v),J=sub(mul(F(2),dot(S,u)),dot(u,mv(A,u)));assert(eq(q2,add(J,C)),"residual identity");stat.directResidual++;
 let m0=norm(r),m1=dot(r,mv(A,r)),plain=[Z,div(m0,lambda)],global=band(m0,m1,lambda,cap),rh=mv(tr(Q),r);
 assert(cmp(C,global[0])>=0n&&cmp(C,global[1])<=0n&&cmp(global[1],plain[1])<=0n,"global band");stat.momentChecks++;if(cmp(global[1],plain[1])<0n)stat.strictUpper++;if(cmp(global[0],plain[0])>0n)stat.strictLower++;if(eq(m0,Z))stat.zeroResiduals++;if(eq(lambda,cap))stat.equalBands++;
 let low=eig.map((x,i)=>cmp(x,cut)<0n?i:-1).filter(i=>i>=0),high=eig.map((x,i)=>cmp(x,cut)>=0n?i:-1).filter(i=>i>=0),groups=[low,high],momentBands=groups.map((is,j)=>{let L=j?cut:lambda,U=j?cap:cut;let p0=sum(is.map(i=>square(rh[i]))),p1=sum(is.map(i=>mul(eig[i],square(rh[i]))));return band(p0,p1,L,U)}),split=[sum(momentBands.map(x=>x[0])),sum(momentBands.map(x=>x[1]))];
 assert(cmp(split[0],global[0])>=0n&&cmp(split[1],global[1])<=0n&&cmp(C,split[0])>=0n&&cmp(C,split[1])<=0n,"split dominance");stat.splitChecks++;if(cmp(split[0],global[0])>0n)stat.strictSplitLower++;if(cmp(split[1],global[1])<0n)stat.strictSplitUpper++;
 // Scalar curvature shift source identity and slow/fast bound.
 let shifted=A.map((r,i)=>r.map((x,j)=>i===j?add(x,ridge):x)),score=solve(shifted,G),sourceQ=dot(score,solve(A,score)),Gh=mv(tr(Q),G);
 const denom=mu=>mul(mu,square(add(mu,ridge)));
 let sourceSpec=sum(Gh.map((x,i)=>div(square(x),denom(eig[i]))));assert(eq(sourceQ,sourceSpec),"mode identity");stat.sourceModeChecks++;
 let bound=add(div(sum(low.map(i=>square(Gh[i]))),denom(lambda)),div(sum(high.map(i=>square(Gh[i]))),denom(cut)));assert(cmp(sourceQ,bound)<=0n,"source split");stat.sourceSplitChecks++;if(f.ridge<0)stat.negativeCurvature++;
 stat.systems++;if(full)raw.push(encode({idx,...f,A,q2,J,C,m0,m1,plain,global,split,momentBands,sourceQ,sourceSpec,sourceBound:bound,r,solution:x}));return encode({q2,J,C,plain,global,split,sourceQ,sourceBound:bound});
}
// Gaussian block translation/Poisson coefficient in a general Euclidean block.
let gaussian=[];
function gauss(idx){let n=idx%2?2:4,Q=n===2?Q2:H,eig=Array.from({length:n},()=>F(1+R(12))),P=mm(mm(Q,diag(eig)),tr(Q)),C=Array.from({length:n},()=>[F(R(9)-4),F(R(9)-4)]),B=tr(tr(C).map(x=>solve(P,x))),cov=tr(Array.from({length:n},(_,j)=>solve(P,Array.from({length:n},(_,i)=>i===j?ONE:Z)))),D=mm(tr(C),B).map((r,i)=>r.map((x,j)=>i===j?add(x,ONE):x));
 let dirs=[[ONE,Z],[Z,ONE],[F(3,5),F(4,5)],[F(-4,5),F(3,5)]],out=[];
 for(let v of dirs){let coeff=mv(C,v),b=mv(B,v),p=mv(P,b);assert(p.every((x,i)=>eq(x,coeff[i])),"Gaussian linear solve");let q2=norm(b),meanshift=mv(cov,coeff);assert(eq(q2,norm(meanshift)),"Gaussian translation");let varscore=dot(coeff,mv(cov,coeff));out.push({v,b,q2,varscore});stat.gaussianDirectionChecks++}
 if(full)gaussian.push(encode({idx,P,C,cov,D,out}));
}
for(let i=0;i<176;i++)gauss(i);
let samples=[];
samples.push(audit({eig:[1,4],S:[3,4],u:[0,0],G:[0,1],lambda:1,cap:4,cut:3,ridge:0},0));
samples.push(audit({eig:[3,3],S:[0,0],u:[0,0],G:[2,3],lambda:3,cap:3,cut:3,ridge:-1},1));
for(let i=0;i<880;i++){let n=i%2?2:4,eig=Array.from({length:n},()=>1+R(24)).sort((a,b)=>a-b),min=eig[0],max=eig.at(-1),lambda=1+R(min),cap=max+R(8),cut=lambda+R(cap-lambda+1),ridge=R(9)-Math.min(lambda-1,4),S=Array.from({length:n},()=>R(23)-11),u=Array.from({length:n},()=>R(11)-5),G=Array.from({length:n},()=>R(17)-8);audit({eig,S,u,G,lambda,cap,cut,ridge},i+2)}
// Explicit sharp moment-bound distributions: norm 25, first moment 73.
let m0=F(25),m1=F(73),sharp=band(m0,m1,F(1),F(4)),lower=div(F(25),F(73,25)),upper=add(F(9),F(4));assert(eq(sharp[0],lower)&&eq(sharp[1],upper),"sharp");
// Noncommuting PSD curvature counterexample on an abstract same-factor matrix.
let A=[[F(1),Z],[Z,F(10)]],K=[[ONE,ONE],[ONE,ONE]],B=A.map((r,i)=>vadd(r,K[i])),G=[Z,ONE],s=solve(B,G),q=dot(s,solve(A,s)),bad=F(1,1000);assert(cmp(q,bad)>0n,"noncommuting witness");let gu=[[F(2),ONE],[ONE,F(2)]],gc=[ONE,Z],gb=solve(gu,gc),gaussianWitness=encode({P:gu,C:gc,b:gb,norm2:norm(gb),naiveSquared:F(1,4)});assert(cmp(norm(gb),F(1,4))>0n,"Gaussian scalar misuse");let noncommuting=encode({A,K,G,s,q,invalidNaive:bad,globalSafe:F(1)});
console.log(JSON.stringify({run:462,stat,samples,sharp:encode({m0,m1,range:sharp,lower,upper}),noncommuting,gaussianWitness,...(full?{raw,gaussian}:{})}));
