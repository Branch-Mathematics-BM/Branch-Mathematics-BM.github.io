"use strict";
let checks=0;function ck(b,m){checks++;if(!b)throw Error(m);}
const close=(a,b,e=2e-8)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b));
function E(b,y){return (b+y)*(1+y)/(b+2*y+y*y);}
function h(b,y){return (b+2*y+y*y)/(b+2*b*y+y*y);}
function s(b,y){return y*(b+y)/(1+y);}
function root(b,s){if(s===0)return 0;let d=Math.hypot(b-s,2*Math.sqrt(s));return s<=b?2*s/(d+b-s):(s-b+d)/2;}
function rootRatio(b,s){return s===0?1/b:root(b,s)/s;}
function simpson(f,tol=2e-11){let calls=0;const ff=x=>{calls++;return f(x);};const S=(a,b,fa,fm,fb)=>(b-a)*(fa+4*fm+fb)/6;
 function go(a,b,fa,fm,fb,S0,eps,depth){let c=(a+b)/2,fl=ff((a+c)/2),fr=ff((c+b)/2),L=S(a,c,fa,fl,fm),R=S(c,b,fm,fr,fb),diff=L+R-S0;
 if(Math.abs(diff)<=15*eps)return L+R+diff/15;
 if(depth===0)throw Error("quadrature unresolved");
 return go(a,c,fa,fl,fm,L,eps/2,depth-1)+go(c,b,fm,fr,fb,R,eps/2,depth-1);}
 let fa=ff(0),fm=ff(.5),fb=ff(1);let value=go(0,1,fa,fm,fb,S(0,1,fa,fm,fb),tol,40);return {value,calls};}
function rz(b,y){let z=simpson(w=>Math.sqrt((1+y*w*w)*(b+y)/((b+y*w*w)*(1+y))));return {value:2*z.value-1,calls:z.calls};}
function rw(b,y){let S=s(b,y),z=simpson(w=>S/y*rootRatio(b,S*w*w));return z;}
function vary(bfunc,S,y){return simpson(w=>S/y*rootRatio(bfunc(w),S*w*w));}
const scale=1000000000000n;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let nx=(x+n/x)>>1n;if(nx>=x)return x;x=nx;}}
function bracket(B,D,Y,W,N){let n=BigInt(N),nn=n*n,L=0n,U=0n;
 for(let a=0;a<=N;a++){let ii=BigInt(a)**2n, num=(W*nn+Y*ii)*(B*W+Y*D),den=(B*W*nn+Y*D*ii)*(W+Y);
 let q=isqrt(num*scale*scale/den);
 if(a>0)L+=q;if(a<N)U+=q+1n;}
 let den=n*scale;return {lo:2n*L-den,hi:2n*U-den,den};}
function signBracket(B,D,Y,W,N){let z=bracket(B,D,Y,W,N),hn=B*W*W+2n*Y*D*W+Y*Y*D,hd=B*W*W+2n*B*Y*W+Y*Y*D;
 let sign=z.hi*hd<hn*z.den?-1:z.lo*hd>hn*z.den?1:0;return {...z,hn,hd,sign};}
const rows=[],stats={integralPairs:0,derivativeChecks:0,monotoneY:0,monotoneS:0,exactPeakEndpoints:0,exactPeakBisectionSteps:0,variableProfiles:0,rotationEscapeChecks:0,inversions:0,limitChecks:0};
const bs=[.0001,.001,.01,.025,.1,.25,.5,.75,.95,.999,1];
const ys=[.000001,.00001,.0001,.001,.01,.03,.1,.3,1,3,10,30,100,1000,10000];
for(let b of bs)for(let y of ys){
 let A=rz(b,y),B=rw(b,y),R=A.value,e=E(b,y),K=3-2*e,H=h(b,y),S=s(b,y);
 ck(close(R,B.value),"two integrals");stats.integralPairs++;
 ck(close(root(b,S),y,1e-12),"root");
 ck(R>=1-1e-10&&R<=1/Math.sqrt(b)+1e-10,"bounds");
 if(b===1)ck(close(R,1,1e-11),"Newton");
 else ck(R>1,"strict");
 ck(close(H,1/(2-K),1e-10),"orbital relation");stats.rotationEscapeChecks++;
 let d=1e-4,fd=(rz(b,y*Math.exp(d)).value-rz(b,y*Math.exp(-d)).value)/(2*d),
 expected=(1-1/(2*e))*(H-R);let analytic=simpson(w=>{let t=y*w*w;return Math.sqrt((1+t)*(b+y)/((b+t)*(1+y)))*(t/(1+t)+y/(b+y)-t/(b+t)-y/(1+y));}).value;ck(close(analytic,expected,2e-8),"analytic ODE "+JSON.stringify({b,y,analytic,expected}));ck(close(fd,expected,1e-5),"FD ODE "+JSON.stringify({b,y,fd,expected}));stats.derivativeChecks++;
 rows.push({kind:"constant-force",b,y,s:S,rOverK:1/Math.sqrt(S),E:e,K,Rz:A,Rradius:B,h:H,fd,analytic,expected});
}
for(let y of ys){let prev=Infinity;for(let b of bs){let R=rz(b,y).value;ck(R<prev,"fixed y strict b");prev=R;stats.monotoneY++;rows.push({kind:"fixed-y",b,y,R});}}
for(let S of ys){let prev=Infinity;for(let b of bs){let y=root(b,S),R=rw(b,y).value;ck(R<prev,"fixed s strict b");prev=R;stats.monotoneS++;rows.push({kind:"fixed-s",b,S,y,R});}}
for(let [B,D] of [[1n,10000n],[1n,1000n],[1n,100n],[1n,40n],[1n,10n],[1n,4n],[1n,2n],[3n,4n],[19n,20n],[999n,1000n]]){
 let b=Number(B)/Number(D),l=Math.log(Math.sqrt(b)),u=10;
 for(let i=0;i<55;i++){let m=(l+u)/2,y=Math.exp(m);if(rz(b,y).value<h(b,y))l=m;else u=m;}
 let approx=Math.exp((l+u)/2),W=1000000000n,Ylo=BigInt(Math.floor(approx*.99*Number(W))),Yhi=BigInt(Math.ceil(approx*1.01*Number(W)));
 let N=1024,A,C;for(;;){A=signBracket(B,D,Ylo,W,N);C=signBracket(B,D,Yhi,W,N);if(A.sign===-1&&C.sign===1)break;N*=2;if(N>131072)throw Error("uncertified peak");}
 ck(Ylo*Ylo*D>B*W*W,"peak at higher force");ck(A.sign===-1&&C.sign===1,"peak certified");stats.exactPeakEndpoints+=2;
 // Tighten with exact sign tests alone after the initial bracket.
 let steps=[];for(let i=0;i<5;i++){let Y1=(3n*Ylo+Yhi)/4n,Y2=(Ylo+3n*Yhi)/4n;let Q=signBracket(B,D,Y1,W,N),P=signBracket(B,D,Y2,W,N);if(Q.sign===-1&&P.sign===1){steps.push({Y1,Q,Y2,P,N});stats.exactPeakBisectionSteps++;Ylo=Y1;Yhi=Y2;A=Q;C=P;}else if(Q.sign===1){steps.push({Y1,Q,N});stats.exactPeakBisectionSteps++;Yhi=Y1;C=Q;}else if(P.sign===-1){steps.push({Y2,P,N});stats.exactPeakBisectionSteps++;Ylo=Y2;A=P;}else{N*=2;if(N>65536)break;}}
 ck(A.sign===-1&&C.sign===1&&Ylo<Yhi,"tightened peak");let R=rz(b,approx).value;
 rows.push({kind:"exact-peak",B,D,b,W,Ylo,Yhi,N,lo:A,hi:C,steps,approx,approxR:R,rPeakOverTransition:Math.sqrt(b/s(b,approx)),hAtApprox:h(b,approx)});
}
for(let S of [.01,.1,1,10,100])for(let b0 of [.2,.4,.6,.8]){
 let y=root(b0,S),delta=Math.min(b0,1-b0)*.5;
 const profile=(dir,w)=>{if(w>=.5)return b0;if(w===0)return b0+dir*delta;let t=1/w;return b0+dir*delta*Math.exp(-1/(t-2)**2);};
 let R0=rw(b0,y).value,L=vary(w=>profile(1,w),S,y),U=vary(w=>profile(-1,w),S,y);
 let lo=(root(b0+delta,S)/y)*rw(b0+delta,root(b0+delta,S)).value,hi=(root(b0-delta,S)/y)*rw(b0-delta,root(b0-delta,S)).value;
 ck(lo<L.value&&L.value<R0&&R0<U.value&&U.value<hi,"same local different exterior");
 ck(profile(1,1)===profile(-1,1)&&profile(1,.5)===b0,"same local");stats.variableProfiles++;
 rows.push({kind:"variable-exterior",S,b0,y,delta,R0,lowerProfile:L,upperProfile:U,constantLower:lo,constantUpper:hi});
}
for(let y of [.03,.3,1,3,30]){
 let prev=0;for(let b of [1,.1,.01,.001,.0001,.000001,.00000001]){
 let R=rz(b,y).value;ck(R>prev,"small b monotonic");prev=R;stats.limitChecks++;rows.push({kind:"zero-b-limit",y,b,R});}
 for(let b0 of [.013,.11,.37,.88]){let target=rz(b0,y).value,lo=.0001,hi=1;
 for(let j=0;j<42;j++){let m=(lo+hi)/2;if(rz(m,y).value>target)lo=m;else hi=m;}
 let got=(lo+hi)/2;ck(close(got,b0,1e-10),"unique inverse");stats.inversions++;rows.push({kind:"inverse",y,b0,target,got});}
}
for(let b of [.01,.25,.75,1]){let lo=rz(b,1e-10).value,hi=rz(b,1e10).value;ck(close(lo,1,1e-7)&&close(hi,1,1e-3),"endpoints "+JSON.stringify({b,lo,hi}));stats.limitChecks+=2;rows.push({kind:"endpoint",b,lo,hi});}
let summary={run:570,domain:"conditional static positive point host, prescribed weak-field trial force",stats,checks,rawGroups:rows.length,peakRows:rows.filter(r=>r.kind==="exact-peak").map(({b,approx,approxR,rPeakOverTransition,Ylo,Yhi,W,N})=>({b,approx,approxR,rPeakOverTransition,Ylo,Yhi,W,N})),example:rows.find(r=>r.kind==="variable-exterior"&&r.S===1&&r.b0===.4)};
const json=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v);
console.log(json(process.argv.includes("--full")?{summary,rows}:summary));
