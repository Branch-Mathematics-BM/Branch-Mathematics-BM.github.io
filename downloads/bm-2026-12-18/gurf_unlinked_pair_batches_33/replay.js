"use strict";
function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[v,...b])):[[]];}
let transcripts=0, permutations=0, blockChecks=0;
const q=4n;
for(let n=1;n<=6;n++){
 const M=1<<n, ps=perms(Array.from({length:n},(_,i)=>i));
 const permuted=ps.map(p=>Array.from({length:M},(_,b)=>p.reduce((z,k,i)=>z|((b>>k&1)<<i),0)));
 const freq=Array.from({length:M},(_,a)=>Uint32Array.from({length:M},(_,b)=>{
  let k=0;for(let x=a^b;x;x&=x-1)k++;return k;
 }));
 const s=Array.from({length:M},(_,a)=>BigInt(n-2*freq[0][a]));
 for(let p=0n;p<=q;p++){
  const w=Array.from({length:n+1},(_,k)=>(q-p)**BigInt(k)*(q+p)**BigInt(n-k));
  const D=BigInt(ps.length)*q**BigInt(n), K=BigInt(M*M), N=BigInt(n);
  let norm=0n, second=0n, firstT=0n, secondT=0n;
  for(let a=0;a<M;a++)for(let b=0;b<M;b++){
    let num=0n;for(const v of permuted)num+=w[freq[a][v[b]]];
    const t=s[a]*s[b];norm+=num;second+=num*num;firstT+=num*t;secondT+=num*t*t;
    transcripts++;permutations+=ps.length;
  }
  let geometric=0n;
  for(let k=0;k<=n;k++)geometric+=p**BigInt(2*k)*q**BigInt(2*(n-k));
  if(norm!==K*D || second*q**BigInt(2*n)!==K*D*D*geometric ||
     firstT*q!==K*D*N*p ||
     secondT*q*q!==K*D*(N*N*q*q+2n*N*(N-1n)*p*p))throw Error("mismatch");
  blockChecks++;
 }
}
const directSummary={transcripts,permutations,blockChecks};

function ratio(a,b){const scale=10n**17n;return Number(a*scale/b)/Number(scale);}
function counts(n,p,q){
  const C=[[1n]];for(let i=1;i<=n;i++)C.push(Array.from({length:i+1},(_,j)=>(C[i-1][j-1]??0n)+(C[i-1][j]??0n)));
  const W=Array.from({length:n+1},(_,m)=>(q-p)**BigInt(m)*(q+p)**BigInt(n-m));
  const den=q**BigInt(n),N=BigInt(n),D=4n**N;
  const rows=[];let C0=0n,C1=0n,M1=0n,M2=0n, tv=0n,terms=0;
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
    let alt=0n,hy=0n;
    for(let k=Math.max(0,i+j-n);k<=Math.min(i,j);k++){
      const v=C[i][k]*C[n-i][j-k];hy+=v;alt+=v*W[i+j-2*k];terms++;
    }
    if(hy!==C[n][j])throw Error("hypergeometric");
    const w0=C[n][i]*C[n][j],w1=C[n][i]*alt, t=BigInt((2*i-n)*(2*j-n));
    C0+=w0;C1+=w1;M1+=w1*t;M2+=w1*t*t;
    tv+=w1>w0*den?w1-w0*den:w0*den-w1;
    rows.push([w0,w1]);
  }
  if(C0!==D||C1!==D*den||M1*q!==D*den*N*p||M2*q*q!==D*den*(N*N*q*q+2n*N*(N-1n)*p*p))throw Error("count moments");
  rows.sort(([x,a],[y,b])=>a*y>b*x?-1:a*y<b*x?1:0);
  let budget=D,power=0n;
  for(const [w0,w1] of rows){
    if(20n*w0>budget){const z=power*w0+budget*w1;
       return {n,terms,tv:ratio(tv,2n*D*den),powerAt5Percent:ratio(z,20n*D*den*w0)};
    }
    budget-=20n*w0;power+=20n*w1;
  }
  throw Error("size");
}
const examples=[1,4,16,64,128].map(n=>counts(n,1n,25n));
const th=1/25,cap=0.05+th/(2*Math.sqrt(1-th*th));
if(examples.some(x=>!Number.isFinite(x.powerAt5Percent)||x.powerAt5Percent>cap))throw Error("power bound");
console.log(JSON.stringify({directSummary,examples,uniformPowerUpperBound:cap},null,2));
