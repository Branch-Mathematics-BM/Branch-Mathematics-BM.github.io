// Run 312: finite exchangeable low-run alert, exact two-moment probability bounds.
const assert=(x,m)=>{if(!x)throw Error(m)};
const S={lengths:0,contracts:0,wordChecks:0,compositionChecks:0,dualPointChecks:0,momentFixtures:0,primalVertexChecks:0,dualEnvelopeChecks:0,nontrivialBands:0,examples:[]};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function r(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(x,y)=>r(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>r(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>r(x[0]*y[0],x[1]*y[1]),cmp=(x,y)=>{let a=x[0]*y[1]-y[0]*x[1];return a<0n?-1:a>0n?1:0},Z=r(0),O=r(1),fmt=x=>x.map(String);
function binom(n,k){if(k<0||n<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function counts(n,k){
 let H=Array(n+1).fill(0n),B=Array(n+1).fill(0n);
 for(let m=0;m<(1<<n);m++){let z=0,L=0,R=0;for(let j=0;j<n;j++)if(m>>j&1){z++;R++;L=Math.max(L,R)}else R=0;
  H[z]++;if(L<k)B[z]++;S.wordChecks++;
 }
 let f=[];
 for(let t=0;t<=n;t++){
  let g=n-t+1,dp=Array(t+1).fill(0n);dp[0]=1n;
  for(let j=0;j<g;j++){let newd=Array(t+1).fill(0n);for(let s=0;s<=t;s++)for(let a=0;a<k&&a<=s;a++)newd[s]+=dp[s-a];dp=newd}
  let ie=0n;for(let j=0;j<=g&&j*k<=t;j++)ie+=(j%2?-1n:1n)*binom(g,j)*binom(t-j*k+g-1,g-1);
  assert(dp[t]===ie&&ie===B[t]&&H[t]===binom(n,t),"count");S.compositionChecks++;
  f.push(r(H[t]-B[t],H[t]));
 }return f;
}
function triples(f){
 let n=f.length-1,T=[];
 for(let i=0;i<n-1;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<=n;k++){
  let a=[i,j,k],lo=true,hi=true;
  for(let x=0;x<=n;x++){
   let v=Z;for(let t=0;t<3;t++){
    let u=a[(t+1)%3],w=a[(t+2)%3],z=a[t];
    v=add(v,mul(f[z],r((x-u)*(x-w),(z-u)*(z-w))));
   }if(cmp(v,f[x])<0)hi=false;if(cmp(v,f[x])>0)lo=false;S.dualPointChecks++;
  }T.push({a,lo,hi});
 }return T;
}
function solve(f,T,mu,nu){
 let low=null,high=null,dl=null,du=null,lowW=null,highW=null;
 for(let {a,lo,hi} of T){
  let p=[],v=Z;
  for(let t=0;t<3;t++){
   let z=a[t],u=a[(t+1)%3],w=a[(t+2)%3];
   let num=add(sub(nu,mul(r(u+w),mu)),r(u*w));
   let mass=mul(num,r(1,(z-u)*(z-w)));p.push(mass);v=add(v,mul(mass,f[z]));
  }
  if(p.every(x=>cmp(x,Z)>=0)){
   S.primalVertexChecks++;
   if(!low||cmp(v,low)<0){low=v;lowW={support:a,mass:p.map(fmt)}}
   if(!high||cmp(v,high)>0){high=v;highW={support:a,mass:p.map(fmt)}}
  }
  if(lo&&(!dl||cmp(v,dl)>0))dl=v;
  if(hi&&(!du||cmp(v,du)<0))du=v;
 }
 assert(low&&high&&dl&&du&&cmp(low,dl)===0&&cmp(high,du)===0,"primal dual");
 S.dualEnvelopeChecks+=2;S.momentFixtures++;if(cmp(low,high)<0)S.nontrivialBands++;
 return {low:fmt(low),high:fmt(high),lowW,highW};
}
let seed=312;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let n=3;n<=12;n++){
 S.lengths++;
 let moments=new Map;
 function insert(mu,nu){moments.set(fmt(mu).join("/")+";"+fmt(nu).join("/"),[mu,nu])}
 for(let z=0;z<=n;z++)insert(r(z),r(z*z));
 for(let t=0;t<40;t++){
  let a=Array.from({length:3},()=>rnd(n+1)),w=Array.from({length:3},()=>1+rnd(5)),D=w.reduce((s,x)=>s+x,0);
  insert(r(a.reduce((s,x,i)=>s+x*w[i],0),D),r(a.reduce((s,x,i)=>s+x*x*w[i],0),D));
 }
 let mu=r(n,2),nu=r(n*(n+1),4);insert(mu,nu);
 for(let k=1;k<=n;k++){
  let f=counts(n,k),T=triples(f);S.contracts++;
  for(let [M,N] of moments.values()){
   let a=solve(f,T,M,N);
   if([4,6,10].includes(n)&&k===2&&cmp(M,mu)===0&&cmp(N,nu)===0){
    let prob=Z;for(let j=0;j<=n;j++)prob=add(prob,mul(r(binom(n,j),2n**BigInt(n)),f[j]));
    S.examples.push({n,k,mean:fmt(mu),secondMoment:fmt(nu),independent:fmt(prob),...a});
   }
  }
 }
}
console.log(JSON.stringify(S,null,2));
