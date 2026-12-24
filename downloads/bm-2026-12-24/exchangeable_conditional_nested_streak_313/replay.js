// Run 313: exact conditional nested streak probabilities under finite exchangeability.
const assert=(v,m)=>{if(!v)throw Error(m)};
let S={lengths:0,wordChecks:0,momentQueries:0,ratioQueries:0,undefinedConditioning:0,positiveVertexChecks:0,dualCertificates:0,dualGridChecks:0,separateLowerTooLoose:0,separateUpperTooLoose:0,example:null,independentMomentsExamples:[]};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function r(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(x,y)=>r(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>r(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>r(x[0]*y[0],x[1]*y[1]),div=(x,y)=>r(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let a=x[0]*y[1]-y[0]*x[1];return a<0n?-1:a>0n?1:0},Z=r(0),O=r(1),fmt=x=>x.map(String);
function hist(n){
 let H=Array.from({length:n+1},()=>Array(n+1).fill(0)),C=Array(n+1).fill(0);
 for(let m=0;m<(1<<n);m++){
  let z=0,R=0,L=0;
  for(let i=0;i<n;i++)if(m>>i&1){z++;R++;L=Math.max(L,R)}else R=0;
  C[z]++;H[L][z]++;S.wordChecks++;
 }
 let f=Array.from({length:n+1},()=>Array(n+1).fill(Z));
 for(let k=n;k>=1;k--)for(let t=0;t<=n;t++)f[k][t]=add(k===n?Z:f[k+1][t],r(H[k][t],C[t]));
 return f;
}
function triples(n){let a=[];for(let i=0;i<n-1;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<=n;k++)a.push([i,j,k]);return a}
function weights(a,mu,nu){return a.map((z,i)=>{let u=a[(i+1)%3],v=a[(i+2)%3];return mul(add(sub(nu,mul(r(u+v),mu)),r(u*v)),r(1,(z-u)*(z-v)))})}
function dot(a,p,f){let x=Z;for(let i=0;i<3;i++)x=add(x,mul(p[i],f[a[i]]));return x}
function cert(T,h,mu,nu,upper){
 for(let a of T){
  let p=weights(a,mu,nu);if(cmp(dot(a,p,h),Z)!==0)continue;
  let ok=true;
  for(let z=0;z<h.length;z++){
   let q=dot(a,weights(a,r(z),r(z*z)),h);S.dualGridChecks++;
   if(upper?cmp(q,h[z])<0:cmp(q,h[z])>0){ok=false;break}
  }
  if(ok){S.dualCertificates++;return a}
 }throw Error("dual no certificate")
}
function solve(T,V,N,D,mu,nu){
 S.ratioQueries++;
 let l=null,h=null,wL=null,wH=null,minN=null,maxN=null,minD=null,maxD=null;
 for(let a of V){
  let x=dot(a.a,a.p,N),y=dot(a.a,a.p,D);
  assert(cmp(x,Z)>=0&&cmp(x,y)<=0,"nested");
  if(!minN||cmp(x,minN)<0)minN=x;if(!maxN||cmp(x,maxN)>0)maxN=x;
  if(!minD||cmp(y,minD)<0)minD=y;if(!maxD||cmp(y,maxD)>0)maxD=y;
  if(cmp(y,Z)===0)continue;S.positiveVertexChecks++;let z=div(x,y);
  if(!l||cmp(z,l)<0){l=z;wL=a}if(!h||cmp(z,h)>0){h=z;wH=a}
 }
 if(!l){S.undefinedConditioning++;return null}
 let sl=div(minN,maxD),sh=cmp(minD,Z)===0?(cmp(maxN,Z)===0?Z:O):div(maxN,minD);
 if(cmp(sh,O)>0)sh=O;
 assert(cmp(sl,l)<=0&&cmp(h,sh)<=0,"marginals");
 if(cmp(sl,l)<0)S.separateLowerTooLoose++;if(cmp(h,sh)<0)S.separateUpperTooLoose++;
 let lo=cert(T,N.map((x,i)=>sub(x,mul(l,D[i]))),mu,nu,false);
 let hi=cert(T,N.map((x,i)=>sub(x,mul(h,D[i]))),mu,nu,true);
 let witness=w=>({support:w.a,masses:w.p.map(fmt),numerator:fmt(dot(w.a,w.p,N)),denominator:fmt(dot(w.a,w.p,D))});
 return {low:fmt(l),high:fmt(h),separateLow:fmt(sl),separateHigh:fmt(sh),lowerWitness:witness(wL),upperWitness:witness(wH),dualLowerSupport:lo,dualUpperSupport:hi};
}
let seed=313;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let n=3;n<=9;n++){
 S.lengths++;let f=hist(n),T=triples(n),mom=new Map;
 function put(mu,nu){mom.set(fmt(mu).join("/")+":"+fmt(nu).join("/"),[mu,nu])}
 for(let z=0;z<=n;z++)put(r(z),r(z*z));
 let im=r(n,2),iv=r(n*(n+1),4);put(im,iv);
 for(let i=0;i<16;i++){let a=Array.from({length:3},()=>rnd(n+1)),w=Array.from({length:3},()=>1+rnd(4)),d=w.reduce((s,x)=>s+x,0);put(r(a.reduce((s,x,j)=>s+x*w[j],0),d),r(a.reduce((s,x,j)=>s+x*x*w[j],0),d))}
 for(let [mu,nu] of mom.values()){
  S.momentQueries++;let V=T.map(a=>({a,p:weights(a,mu,nu)})).filter(a=>a.p.every(x=>cmp(x,Z)>=0));assert(V.length,"moments");
  for(let j=1;j<n;j++)for(let k=j+1;k<=n;k++){
   let first=solve(T,V,f[k],f[j],mu,nu),second=solve(T,V,f[j].map((x,i)=>sub(x,f[k][i])),f[k].map(x=>sub(O,x)),mu,nu);
   if(first&&n===4&&j===2&&k===3&&cmp(mu,im)===0&&cmp(nu,iv)===0)S.example={n,j,k,mu:fmt(mu),nu:fmt(nu),givenShort:first,givenNoLong:second};
   if(first&&[6,8].includes(n)&&j===2&&k===3&&cmp(mu,im)===0&&cmp(nu,iv)===0)S.independentMomentsExamples.push({n,j,k,givenShort:first});
  }
 }
}
console.log(JSON.stringify(S,null,2));
