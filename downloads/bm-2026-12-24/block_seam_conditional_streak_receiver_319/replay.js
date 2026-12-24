"use strict";
const C=(n,k)=>{if(k<0||k>n||n<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;};
const pos=(n,r)=>r===0?(n===0?1n:0n):C(n-1,r-1);
function capped(sum,caps){
 let v=Array(sum+1).fill(0n);v[0]=1n;
 for(const cap of caps){let w=Array(sum+1).fill(0n),window=0n;
  for(let i=1;i<=sum;i++){window+=v[i-1];if(i-cap-1>=0)window-=v[i-cap-1];w[i]=window;}v=w;
 }return v[sum];
}
// Endpoint-specific count, with local count K and transitions T.
function local(n,K,T,s,e,incoming,k,outgoing){
 if(T<0||T>=n||K<0||K>n||(T%2)!==(s^e))return 0n;
 const R=(T+s+e)/2,H=T+1-R;
 if(!R||!H){
  if(K===0&&s===0&&e===0&&T===0)return outgoing===0?1n:0n;
  if(K===n&&s===1&&e===1&&T===0)return incoming+n<k&&outgoing===incoming+n?1n:0n;
  return 0n;
 }
 if(!e&&outgoing!==0||e&&!(outgoing>0&&outgoing<k))return 0n;
 const high=pos(n-K,H);if(!high)return 0n;
 const caps=Array(R).fill(k-1);let sum=K;
 if(s)caps[0]=k-1-incoming;
 if(e){let cap=caps.pop();if(outgoing>cap)return 0n;sum-=outgoing;}
 if(sum<0||caps.some(c=>c<1))return 0n;
 return high*capped(sum,caps);
}
function all(n,K,T,s,e){
 if(T<0||T>=n||K<0||K>n||(T%2)!==(s^e))return 0n;
 const R=(T+s+e)/2,H=T+1-R;return pos(K,R)*pos(n-K,H);
}
function calc(blocks,k,seam=null){
 // all states: last endpoint and seam transitions; safe states: trailing ones and seam transitions.
 let A=new Map([["-1,0",1n]]),B=new Map([["-1,0",1n]]);
 const add=(M,key,value)=>{if(value)M.set(key,(M.get(key)||0n)+value);};
 for(const [n,K,T] of blocks){
  let U=new Map(),V=new Map();
  for(const [key,count] of A){let [prev,z]=key.split(",").map(Number);
   for(let s=0;s<2;s++)for(let e=0;e<2;e++){
    let zz=z+(prev>=0&&prev!==s?1:0);if(seam!==null&&zz>seam)continue;
    add(U,e+","+zz,count*all(n,K,T,s,e));
   }
  }
  for(const [key,count] of B){let [j,z]=key.split(",").map(Number);
   for(let s=0;s<2;s++)for(let e=0;e<2;e++){
    let zz=z+(j>=0&&Number(j>0)!==s?1:0);if(seam!==null&&zz>seam)continue;
    for(let out=0;out<k;out++)add(V,out+","+zz,count*local(n,K,T,s,e,Math.max(0,j),k,out));
   }
  }A=U;B=V;
 }
 function sum(M){let z=0n;for(let [key,c] of M)if(seam===null||Number(key.split(",")[1])===seam)z+=c;return z;}
 const total=sum(A),safe=sum(B);return [total,total-safe];
}
const bits=(x,n)=>Array.from({length:n},(_,i)=>(x>>i)&1);
const info=w=>{let K=0,T=0,L=0,j=0;for(let i=0;i<w.length;i++){K+=w[i];if(i&&w[i]!==w[i-1])T++;j=w[i]?j+1:0;L=Math.max(L,j);}return [K,T,L,j];};
let localChecks=0,wordChecks=0,receipts=0,conditional=0,seamImpossible=0,independentWrong=0,seamChanges=0,example=null,impossibleExample=null;
for(let n=1;n<=8;n++)for(let k=2;k<=5;k++)for(let incoming=0;incoming<k;incoming++){
 let M=new Map();
 for(let x=0;x<2**n;x++){
  let w=bits(x,n),[K,T,L,j]=info(w),s=w[0],e=w[n-1],first=w.indexOf(0);
  if(first<0)first=n;
  if(Math.max(L,incoming+first)<k){
   let out=first===n?incoming+n:j,key=[K,T,s,e,out].join(",");
   M.set(key,(M.get(key)||0n)+1n);
  }
 }
 for(let K=0;K<=n;K++)for(let T=0;T<n;T++)for(let s=0;s<2;s++)for(let e=0;e<2;e++)for(let out=0;out<k;out++){
  const key=[K,T,s,e,out].join(",");
  if(local(n,K,T,s,e,incoming,k,out)!==(M.get(key)||0n))throw Error("local "+[n,k,incoming,key]);localChecks++;
 }
}
for(let n=3;n<=10;n++){
 for(let cut=1;cut<n;cut++){
  const lens=[cut,n-cut];
  let M=new Map();
  for(let x=0;x<2**n;x++){
   let w=bits(x,n),[K1,T1]=info(w.slice(0,cut)),[K2,T2]=info(w.slice(cut)),s=Number(w[cut-1]!==w[cut]),[, ,L]=info(w);
   const key=[K1,T1,K2,T2].join(",");if(!M.has(key))M.set(key,[[0,0,0,0,0,0],[0,0,0,0,0,0]]);
   let rec=M.get(key)[s];rec[0]++;for(let k=2;k<=5;k++)if(L>=k)rec[k]++;
   wordChecks++;
  }
  for(const [key,arr] of M){
   const [K1,T1,K2,T2]=key.split(",").map(Number),blocks=[[lens[0],K1,T1],[lens[1],K2,T2]];
   for(let k=2;k<=5;k++){
    const [N,Y]=calc(blocks,k),n0=BigInt(arr[0][0]+arr[1][0]),y0=BigInt(arr[0][k]+arr[1][k]);receipts++;
    if(N!==n0||Y!==y0)throw Error("pooled");
    const [A,B]=calc([blocks[0]],k),[D,E]=calc([blocks[1]],k);
    if(Y*A*D!==N*(A*D-(A-B)*(D-E))){
      independentWrong++;
      if(!example&&Y>0n&&B===0n&&E===0n)example={blocks,k,total:String(N),joint:String(Y),individual:[String(B),String(E)],bySeam:arr};
    }
    for(let s=0;s<2;s++){
     const [P,Q]=calc(blocks,k,s);conditional++;
     if(P!==BigInt(arr[s][0])||Q!==BigInt(arr[s][k]))throw Error("seam");
     if(P===0n){seamImpossible++;if(!impossibleExample)impossibleExample={blocks,seam:s};}
     else if(Q*N!==Y*P)seamChanges++;
    }
   }
  }
 }
}
// Three-block independent brute grouping, selected uneven lengths.
let tripleChecks=0;
for(const lens of [[2,3,3],[3,3,4],[4,4,4]]){
 let n=lens.reduce((a,b)=>a+b),M=new Map();
 for(let x=0;x<2**n;x++){
  let w=bits(x,n),offset=0,p=[],seam=0;
  for(const len of lens){if(offset)seam+=Number(w[offset-1]!==w[offset]);let [K,T]=info(w.slice(offset,offset+len));p.push(K,T);offset+=len;}
  const key=p.concat(seam).join(","),L=info(w)[2];if(!M.has(key))M.set(key,[0,0,0,0,0,0]);let v=M.get(key);v[0]++;for(let k=2;k<=5;k++)if(L>=k)v[k]++;
 }
 for(const [key,v] of M){let p=key.split(",").map(Number),s=p.pop(),b=lens.map((len,i)=>[len,p[2*i],p[2*i+1]]);
  for(let k=2;k<=5;k++){let [N,Y]=calc(b,k,s);if(N!==BigInt(v[0])||Y!==BigInt(v[k]))throw Error("triple");tripleChecks++;}
 }
}
let big=calc(Array.from({length:12},()=>[12,6,5]),5,5);
console.log(JSON.stringify({localChecks,wordChecks,receipts,conditional,tripleChecks,seamImpossible,independentWrong,seamChanges,example,impossibleExample,largeExact:{blocks:12,length:12,k:5,seam:5,total:String(big[0]),alert:String(big[1])}}));
