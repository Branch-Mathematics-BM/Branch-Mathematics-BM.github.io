"use strict";
const pow=(x,n)=>x**BigInt(n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const cmp=(a,b)=>a>b?1:a<b?-1:0;
function add(M,w,v){
 const g=gcd(w,v), key=(v/g)+"/"+(w/g), r=M.get(key);
 if(r){r[0]+=w;r[1]+=v;}else M.set(key,[w,v]);
}
const C=[[1n]];
for(let n=1;n<=10;n++)C.push(Array.from({length:n+1},(_,k)=>(C[n-1][k-1]??0n)+(C[n-1][k]??0n)));
function block(n,p,q){
 const M=new Map();
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   let a=0n;
   for(let k=Math.max(0,i+j-n);k<=Math.min(i,j);k++){
     const h=i+j-2*k;
     a+=C[i][k]*C[n-i][j-k]*pow(q-p,h)*pow(q+p,n-h);
   }
   add(M,C[n][i]*C[n][j],C[n][i]*a);
 }
 return [...M.values()];
}
function* parts(n,b,m=1){
 if(!b){if(!n)yield [];return;}
 for(let i=m;i*b<=n;i++)for(const t of parts(n-i,b-1,i))yield [i,...t];
}
function merge(A,B){
 const M=new Map();for(const [w,v] of A)for(const [x,y] of B)add(M,w*x,v*y);
 return [...M.values()];
}
function roc(S,alpha,N,q){
 const D=pow(4n,N),E=D*pow(q,N);
 let budget=BigInt(alpha)*D,a=0n,z=0n; // alpha / 100
 const ordered=S.slice().sort(([x,a],[y,b])=>cmp(b*x,a*y));
 for(const [x,y] of ordered){
   if(100n*x>budget){
     a=z*x+budget*y;const d=100n*E*x,g=gcd(a,d);
     return [a/g,d/g];
   }
   budget-=100n*x;z+=100n*y;
 }
 throw Error("ROC");
}
const fmt=([n,d])=>({fraction:n+"/"+d,decimal:Number(n*10n**15n/d)/1e15});
function brute(n,p,q){
 const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(r=>[x,...r])):[[]];
 const P=perm(Array.from({length:n},(_,i)=>i)),F=BigInt(P.length);
 const M=new Map();
 for(let a=0;a<1<<n;a++)for(let b=0;b<1<<n;b++){
   let s=0n;for(const v of P){let w=1n;for(let i=0;i<n;i++)w*=((a>>i&1)===(b>>v[i]&1))?q+p:q-p;s+=w;}
   add(M,F,s);
 }
 return [[...M.values()],F];
}
let bruteBackstop=0;
for(const [p,q] of [[1n,5n],[1n,2n],[4n,5n]])for(let n=1;n<=5;n++){
 const [oracle,F]=brute(n,p,q);
 const key=S=>S.map(r=>r.join(":")).sort().join(",");
 if(key(block(n,p,q).map(r=>r.map(v=>v*F)))!==key(oracle))throw Error("histogram oracle");
 bruteBackstop+=4**n;
}
const summary={brute_sign_transcripts:bruteBackstop,partitions:0,roc_checks:0,strict_losses_of_balanced:0};
let first=null, first5=null;
for(const [p,q] of [[1n,5n],[1n,2n],[4n,5n]]) {
 const B=Array.from({length:11},(_,n)=>n?block(n,p,q):null);
 for(let n=2;n<=10;n++)for(let b=1;b<=n;b++){
   const records=[];
   for(const P of parts(n,b)){
     let G=1n;
     for(const u of P){let g=0n;for(let k=0;k<=u;k++)g+=pow(p,2*k)*pow(q,2*(u-k));G*=g;}
     const S=P.reduce((s,u)=>merge(s,B[u]),[[1n,1n]]);
     if(S.reduce((z,r)=>z+r[0],0n)!==pow(4n,n)||S.reduce((z,r)=>z+r[1],0n)!==pow(4n*q,n))throw Error("normalization");
     records.push({P,G,S});summary.partitions++;
   }
   const bal=records.find(r=>r.P.at(-1)-r.P[0]<=1);
   if(records.some(r=>r.G>bal.G))throw Error("concavity");
   if(records.some(r=>r.G<records[0].G))throw Error("unbalanced minimum");
   for(const alpha of [1,5,10,20,50]){
     const A=roc(bal.S,alpha,n,q);
     for(const r of records){
       const R=roc(r.S,alpha,n,q);summary.roc_checks++;
       if(R[0]*A[1]>A[0]*R[1]){
         summary.strict_losses_of_balanced++;
         const w={n,b,theta:p+"/"+q,alpha,balanced:bal.P,other:r.P,balancedPower:fmt(A),otherPower:fmt(R),balancedSecondMoment:fmt([bal.G,pow(q,2*n)]),otherSecondMoment:fmt([r.G,pow(q,2*n)])};
         if(!first||n<first.n)first=w;
         if(alpha===5&&(!first5||n<first5.n))first5=w;
       }
     }
   }
 }
}
if(!first5)throw Error("missing 5 percent counterexample");
console.log(JSON.stringify({summary,first,first5},null,2));
