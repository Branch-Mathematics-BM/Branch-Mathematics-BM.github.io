// Run 555: exact common diagonal dissipation gates, no dependencies.
// node program.js [--full]
const full=process.argv.includes('--full'), rows=[];let checks=0;
function ck(t,msg){checks++;if(!t)throw Error(msg)}
const sign=x=>x<0n?-1:x>0n?1:0, min=(a,b)=>a<b?a:b;
function s1(A,B,D){if(B===0n||D===0n)return sign(A);if(A===0n)return sign(B);if(sign(A)===sign(B))return sign(A);return sign(A)*sign(A*A-B*B*D)}
function surd(a,b,d,c=1n){return {a,b,d,c}}
const zero=surd(0n,0n,0n), inf={inf:true};
function cmp(x,y){if(x.inf||y.inf)return x.inf?(y.inf?0:1):-1;let A=x.a*y.c-y.a*x.c,B=x.b*y.c,C=-y.b*x.c,D=x.d,E=y.d;let v=s1(A,B,D),w=E===0n?0:sign(C);
 if(!v)return w;if(!w||v===w)return v;return v*s1(A*A+B*B*D-C*C*E,2n*A*B,D)}
const n=(x)=>BigInt(x);
function interval(m){let [a,d,p,b]=m.map(n),ad=a*d;
 if(!p)return [surd(b*b,0n,0n,4n*ad),inf];
 if(ad+p*b<=0n)return null;
 const C=p*b+2n*ad,D=ad*(ad+p*b),den=p*p;
 return [surd(C,-2n,D,den),surd(C,2n,D,den)]}
function q(m,r,s=1n){let [a,d,p,b]=m.map(n);return (r*p-s*b)**2n-4n*r*s*a*d}
function contains(I,r,s){if(!I)return false;let v=surd(r,0n,0n,s);return cmp(I[0],v)<0&&cmp(v,I[1])<0}
function common(ms){let lo=zero,hi=inf;for(const m of ms){const I=interval(m);if(!I)return null;if(cmp(lo,I[0])<0)lo=I[0];if(cmp(hi,I[1])>0)hi=I[1]}return cmp(lo,hi)<0?[lo,hi]:null}
function frac(r,s){return s<0n?[-r,-s]:[r,s]}
function pairOther(m,nm){
 let [a,d,p,b]=m.map(n),[e,f,h,j]=nm.map(n),A=a*d,B=e*f;
 // independent minimization of max of two normalized monic quadratics
 if(!p&&!h)return true;
 if(!p){return pairOther(nm,m)}
 if(!h){let c=p*b+2n*A,den=p*p,L=j*j,T=4n*B;
  return c*T>den*L?q(m,c,den)<0n:q(m,L,T)<0n}
 let c=p*b+2n*A,ev=h*j+2n*B,pp=p*p,hh=h*h;
 let points=[[c,pp],[ev,hh]];
 // q1/pp=q2/hh gives 2(c*hh-ev*pp)r=(b*b*hh-j*j*pp).
 let den=2n*(c*hh-ev*pp);if(den)points.push(frac(b*b*hh-j*j*pp,den));
 return points.some(([r,s])=>r>0n&&q(m,r,s)<0n&&q(nm,r,s)<0n)
}
function margin(m,r,s){let [a,d,p,b]=m.map(n);let U=r*a,V=s*d,W=r*p-s*b;
 return {U,V,W,det4:4n*U*V-W*W,trace:U+V}}
let modes=[];for(let a of [1,2,4])for(let d of [1,3])for(let p=-4;p<=4;p++)for(let b=-4;b<=4;b++)modes.push([a,d,p,b]);
const str=(v)=>JSON.parse(JSON.stringify(v,(_,w)=>typeof w==='bigint'?w.toString():w));
let single=0,ratio=0,psd=0,reject=0,indef=0,exactEndpoints=0,nonlinear=0;let ratios=[[1,16],[1,8],[1,4],[1,2],[1,1],[2,1],[4,1],[8,1],[16,1],[3,2],[2,3],[5,7]];
for(const m of modes){let I=interval(m),[a,d,p,b]=m.map(n);ck(!!I===(a*d+p*b>0n),'existence');single++;
 if(I&&p){for(const o of I){const {a:C,b:H,d:D,c:T}=o; // evaluate polynomial at exact surd
 let P=p*p*(C*C+H*H*D)-2n*(p*b+2n*a*d)*C*T+b*b*T*T;
 let Q=2n*p*p*C*H-2n*(p*b+2n*a*d)*H*T;
 ck(s1(P,Q,D)===0,'endpoint');exactEndpoints++}}
 for(const [r0,s0] of ratios){let r=n(r0),s=n(s0),M=margin(m,r,s),qv=q(m,r,s);
  ck(contains(I,r,s)===(qv<0n),'ratio');ck(M.det4===-qv,'positive definite determinant');ratio++;
  if(qv===0n)psd++;if(qv>0n)indef++;if(qv>=0n)reject++;
  // nonlinear example f=x+x^3, g=z+2 z^3, h=1+x^2, k=1+2z^2
  let x=BigInt((r0+s0)%7-3),z=BigInt((r0+2*s0)%7-3),F=x+x**3n,G=z+2n*z**3n;
  let dx=-a*F+p*G,dz=-b*F-d*G,der=r*F*dx+s*G*dz,formula=-M.U*F*F-M.V*G*G+M.W*F*G;
  ck(der===formula,'chain rule');if(qv<0n&&(x||z))ck(der<0n,'strict');nonlinear++;
  // det/trace lower bound in exact integral scaling when strict
  if(qv<0n)ck(-4n*M.trace*der >= M.det4*(F*F+G*G),'eigenvalue bound');
  if(full)rows.push({type:'ratio',mode:m,r:[r0,s0],gate:qv.toString(),chain:der.toString(),state:[Number(x),Number(z)]})
 }
}
let pair=0,pairFails=0,pairPass=0,triples=0,tripFails=0,tripPass=0,vertex=0,box=0;
const selected=modes.filter((_,i)=>i%4===0).concat([[1,1,100,1],[1,1,1,100],[1,1,3,1],[1,1,1,3],[1,1,1,-1],[1,1,0,0]]);
for(let i=0;i<selected.length;i++)for(let j=i;j<selected.length;j++){let m=selected[i],k=selected[j],c=common([m,k]),base=pairOther(m,k);
 ck(!!c===base,'pair minimax');pair++;if(c)pairPass++;else pairFails++;
 if(full)rows.push({type:'pair',m,k,common:c?str(c):null,independent:base})}
let seed=555;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let i=0;i<1800;i++){let ms=Array.from({length:3},()=>selected[rand(selected.length)]);let c=common(ms),pairs=pairOther(ms[0],ms[1])&&pairOther(ms[0],ms[2])&&pairOther(ms[1],ms[2]);ck(!!c===pairs,'Helly');triples++;if(c)tripPass++;else tripFails++;if(full)rows.push({type:'triple',ms,common:c?str(c):null,pairs})}
for(let i=0;i<1800;i++){let ms=Array.from({length:3},()=>modes[rand(modes.length)]),[r,s]=ratios[rand(ratios.length)].map(n);
 let weights=[1+rand(5),1+rand(5),1+rand(5)],M=[0,0,0,0];ms.forEach((m,j)=>m.forEach((x,k)=>M[k]+=weights[j]*x));
 let v=ms.every(m=>q(m,r,s)<0n);if(v)ck(q(M,r,s)<0n,'convex vertices');
 let [a,d,p,b]=M.map(n);ck(a>0n&&d>0n,'positive');
 vertex++;if(full)rows.push({type:'vertex',ms,weights,r:[Number(r),Number(s)],pass:v,mixtureGate:q(M,r,s).toString()})}
for(let i=0;i<1200;i++){let a=1+rand(4),d=1+rand(5),p=-4+rand(9),b=-4+rand(9),P=p+rand(5),B=b+rand(5),[r,s]=ratios[rand(ratios.length)].map(n);
 let left=r*n(p)-s*n(B),right=r*n(P)-s*n(b),w=left*left>right*right?left*left:right*right,cert=w<4n*r*s*n(a*d);
 let exact=true;for(let aa of [a,a+2])for(let dd of [d,d+3])for(let pp of [p,P])for(let bb of [b,B])if(q([aa,dd,pp,bb],r,s)>=0n)exact=false;
 ck(cert===exact,'box extrema');box++;if(full)rows.push({type:'box',bounds:[[a,a+2],[d,d+3],[p,P],[b,B]],r:[Number(r),Number(s)],cert})}
const examples={disjoint:!common([[1,1,100,1],[1,1,1,100]]),touching:!common([[1,1,3,1],[1,1,1,3]]),marginal:q([1,1,1,-1],1n)===0n,strictExample:q([2,3,4,2],1n,2n)<0n,box:q([2,3,3,1],1n)<0n};ck(Object.values(examples).every(Boolean),'examples');
const result={run:555,single,ratio,exactEndpoints,psd,indef,reject,nonlinear,pair,pairPass,pairFails,triples,tripPass,tripFails,vertex,box,checks,examples,scope:'conditional separable nonlinear flow, exact diagonal certificate, not a new stability theorem nor physical law'};
console.log(JSON.stringify(full?{summary:result,rows}:result));
