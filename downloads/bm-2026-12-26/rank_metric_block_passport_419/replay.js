"use strict";
const pow=(p,n)=>p**n,mod=(x,p)=>((x%p)+p)%p;
const digits=(x,p,n)=>Array.from({length:n},(_,i)=>Math.floor(x/p**i)%p);
const encode=(v,p)=>v.reduce((s,x,i)=>s+x*p**i,0);
function ok(v,m){if(!v)throw Error(m)}
function inv(x,p){for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("noninvertible")}
function divrem(a,b,p){
 const x=a.slice(),deg=b.length-1;
 for(let i=x.length-1;i>=deg;i--){let q=mod(x[i]*inv(b[deg],p),p);for(let j=0;j<=deg;j++)x[i-deg+j]=mod(x[i-deg+j]-q*b[j],p);}
 return x.slice(0,deg);
}
function field(p,m){
 let irr=null;
 for(let a=0;a<p**m&&!irr;a++){
  const f=[...digits(a,p,m),1];if(!f[0]&&m>1)continue;
  let good=true;for(let d=1;d<=Math.floor(m/2)&&good;d++)for(let b=0;b<p**d;b++){
   const g=[...digits(b,p,d),1];if(divrem(f,g,p).every(v=>!v)){good=false;break;}
  }if(good)irr=f;
 }ok(irr,"irreducible");
 const size=p**m,D=Array.from({length:size},(_,i)=>digits(i,p,m));
 const mult=(a,b)=>{
  let v=Array(2*m-1).fill(0);for(let i=0;i<m;i++)for(let j=0;j<m;j++)v[i+j]=mod(v[i+j]+D[a][i]*D[b][j],p);
  return encode(divrem(v,irr,p),p);
 };
 function epow(x,e){let y=1;while(e){if(e%2)y=mult(y,x);x=mult(x,x);e=Math.floor(e/2);}return y;}
 return {irr,size,D,mult,epow};
}
function basis(rows,p){
 const B=[];
 for(let row of rows){let v=row.slice();
  for(const [j,u] of B){let q=v[j];if(q)v=v.map((x,i)=>mod(x-q*u[i],p));}
  let j=v.findIndex(x=>x!==0);if(j<0)continue;
  let q=inv(v[j],p);v=v.map(x=>x*q%p);B.push([j,v]);
 }return B;
}
function rem(v,B,p){let x=v.slice();for(const [j,u] of B){const q=x[j];if(q)x=x.map((z,i)=>mod(z-q*u[i],p));}return x;}
const tr=(v,r,m)=>Array.from({length:m*r},(_,i)=>v[(i%r)*m+Math.floor(i/r)]);
const matrixRank=(v,r,m,p)=>basis(Array.from({length:r},(_,i)=>v.slice(i*m,(i+1)*m)),p).length;
function code(p,r,m,t,F){
 const M=Math.max(r,m),N=Math.min(r,m),k=N-t,rows=[];
 for(let j=0;j<k;j++)for(let z=0;z<M;z++){
  const vals=Array.from({length:N},(_,i)=>F.D[F.mult(p**z,F.epow(p**i,p**j))]);
  const v=Array.from({length:M*N},(_,h)=>vals[h%N][Math.floor(h/N)]);
  rows.push(r>=m?v:tr(v,M,N));
 }
 const B=basis(rows,p);ok(B.length===M*k,"code dimension");
 const piv=new Set(B.map(x=>x[0])),free=Array.from({length:r*m},(_,i)=>i).filter(i=>!piv.has(i));
 const receipt=v=>rem(v,B,p).filter((_,i)=>!piv.has(i));
 return {B,free,receipt};
}
let seed=4192026;function random(p){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%p;}
function decode(columns,target,p){
 // Maintain pivots of the receipt vectors with their input-coordinate tags.
 const b=[],len=columns.length;
 for(let j=0;j<len;j++){
  let v=columns[j].slice(),tag=Array.from({length:len},(_,i)=>+(i===j));
  for(const [k,u,w] of b){let c=v[k];if(c){v=v.map((x,i)=>mod(x-c*u[i],p));tag=tag.map((x,i)=>mod(x-c*w[i],p));}}
  const k=v.findIndex(x=>x!==0);ok(k>=0,"erasure decoder not injective");
  const q=inv(v[k],p);b.push([k,v.map(x=>x*q%p),tag.map(x=>x*q%p)]);
 }
 let v=target.slice(),out=Array(len).fill(0);
 for(const [k,u,w] of b){const c=v[k];v=v.map((x,i)=>mod(x-c*u[i],p));out=out.map((x,i)=>mod(x+c*w[i],p));}
 ok(v.every(x=>!x),"inconsistent syndrome");return out;
}
let count={fields:0,inverseFieldChecks:0,contracts:0,matrixRankChecks:0,conflictChecks:0,kernelChecks:0,receiptClassesChecked:0,decoders:0,decoderCoordinates:0,cliqueMatrices:0,partitionContracts:0,partitionMatrixChecks:0,hiddenPartitionMatrixChecks:0};
const results=[],fieldCache=new Map();function getF(p,M){let key=p+"/"+M;if(!fieldCache.has(key)){
 const F=field(p,M);for(let i=1;i<F.size;i++){ok(F.epow(i,F.size-1)===1,"field inverse");count.inverseFieldChecks++;}
 count.fields++;fieldCache.set(key,F);
 }return fieldCache.get(key);}
for(const [p,limit] of [[2,4],[3,3],[5,2]])for(let r=1;r<=limit;r++)for(let m=1;m<=limit;m++)for(let t=1;t<=Math.min(r,m);t++){
 const M=Math.max(r,m),N=Math.min(r,m),F=getF(p,M),C=code(p,r,m,t,F),S=p**(r*m),classes=new Uint32Array(p**(t*M));
 count.contracts++;let minKernel=null,conflicts=0,kernel=0;
 for(let i=0;i<S;i++){
  const x=digits(i,p,r*m),rank=matrixRank(x,r,m,p),s=encode(C.receipt(x),p);classes[s]++;count.matrixRankChecks++;
  if(rank>0&&rank<=t){ok(s!==0,"confusable kernel collision");count.conflictChecks++;conflicts++;}
  if(!s){kernel++;count.kernelChecks++;if(rank){minKernel=minKernel===null?rank:Math.min(minKernel,rank);ok(rank>t,"rank distance");}}
 }
 for(const n of classes){ok(n===p**(M*(N-t)),"uniform coset size");count.receiptClassesChecked++;}
 ok(kernel===p**(M*(N-t)),"kernel size");if(t<N)ok(minKernel===t+1,"minimum distance");
 // Clique: supported on first t columns when r>=m, else first t rows; every pair differs in rank <=t.
 const seen=new Set();for(let i=0;i<p**(t*M);i++){
  const a=digits(i,p,t*M),x=Array(r*m).fill(0);
  if(r>=m){for(let j=0;j<r;j++)for(let k=0;k<t;k++)x[j*m+k]=a[j*t+k];}
  else for(let j=0;j<t*m;j++)x[j]=a[j];
  seen.add(encode(C.receipt(x),p));count.cliqueMatrices++;
 }ok(seen.size===p**(t*M),"clique collisions");
 // Sample receiver subspaces with a random known representative X0 and erased coordinates.
 for(let trial=0;trial<30;trial++){
  let U=[];while(U.length<t){const v=Array.from({length:r},()=>random(p));if(basis([...U,v],p).length>U.length)U.push(v);}
  const x0=Array.from({length:r*m},()=>random(p)),cols=[];
  for(let j=0;j<t;j++)for(let h=0;h<m;h++){
   const v=Array.from({length:r*m},(_,i)=>i%m===h?U[j][Math.floor(i/m)]:0);cols.push(v);
  }
  const coeff=Array.from({length:t*m},()=>random(p)),x=x0.map((a,i)=>mod(a+cols.reduce((s,v,j)=>s+v[i]*coeff[j],0),p));
  const target=C.receipt(x).map((v,i)=>mod(v-C.receipt(x0)[i],p)),got=decode(cols.map(C.receipt),target,p);
  ok(got.join(",")===coeff.join(","),"decoder error");count.decoders++;count.decoderCoordinates+=got.length;
 }
 results.push({p,r,m,t,fieldPolynomial:F.irr,receiptSymbols:classes.length,classSize:kernel,minKernelRank:minKernel,conflicts});
}
// Partitioned and uncertain-cut tests, exhaustive on small binary matrices.
// In a fixed partition, use independent optimal coset labels; lower clique is product.
function parts(n,k){if(k===1)return [[n]];const out=[];for(let i=1;i<=n-k+1;i++)for(const q of parts(n-i,k-1))out.push([i,...q]);return out;}
function block(x,r,m,start,len){return Array.from({length:r*len},(_,i)=>x[Math.floor(i/len)*m+start+i%len]);}
const partitionRows=[];
for(let r=2;r<=4;r++)for(let m=2;m<=4;m++)for(let s=1;s<=m;s++)for(let t=1;t<=Math.min(r,m);t++){
 if(r*m>16)continue;
 const P=parts(m,s),modules=P.map(lens=>lens.map(l=>code(2,r,l,Math.min(t,r,l),getF(2,Math.max(r,l)))));
 const T=Math.min(s*t,r,m),hidden=(r>=m)?code(2,r,m,T,getF(2,r)):null;
 const R=P.map(lens=>({lens,bits:lens.reduce((a,l)=>a+Math.min(t,r,l)*Math.max(r,l),0),conflicts:0}));
 for(let i=0;i<2**(r*m);i++){
  const x=digits(i,2,r*m);let any=false;
  for(let v=0;v<P.length;v++){
   let start=0,confusable=true,zeroLabel=true;
   for(let j=0;j<P[v].length;j++){
    const l=P[v][j],X=block(x,r,m,start,l);start+=l;
    if(matrixRank(X,r,l,2)>t)confusable=false;
    if(modules[v][j].receipt(X).some(z=>z))zeroLabel=false;
   }
   if(i&&confusable){ok(!zeroLabel,"partition collision");R[v].conflicts++;any=true;}
   count.partitionMatrixChecks++;
  }
  if(hidden&&any){ok(hidden.receipt(x).some(z=>z),"hidden cut collision");count.hiddenPartitionMatrixChecks++;}
 }
 count.partitionContracts+=P.length;
 if(hidden)ok(Math.max(...R.map(v=>v.bits))===r*T,"hidden-cut lower bound");
 partitionRows.push({r,m,s,t,maxFixedBits:Math.max(...R.map(v=>v.bits)),hiddenCutExactBits:hidden?r*T:null});
}

// New exact binary two-row, unknown-at-most-two-block construction for every m>=3.
// Each pair group represents a in GF(4) by suffix (omega*a,a), with a in the head.
// In the even case the last triple uses the explicitly certified 3-bit length-4 code.
const omega=a=>[0,2,3,1][a],column=(x,j)=>(x>>>(2*j))&3;
function nonzeroDirectionRuns(x,m){let last=0,r=0;for(let j=0;j<m;j++){let c=column(x,j);if(c&&c!==last){last=c;r++;}}return r;}
function twoCutBasis(m){
 const b=[],pairEnd=m%2?m:m-3;
 for(let j=1;j<pairEnd;j+=2)for(const a of [1,2])b.push((a|(omega(a)<<(2*j))|(a<<(2*(j+1))))>>>0);
 if(m%2===0){
  const j=m-3;
  for(const [h,a,c,d] of [[1,2,1,0],[1,0,2,1],[2,3,0,2]])b.push((h|(a<<(2*j))|(c<<(2*(j+1)))|(d<<(2*(j+2))))>>>0);
 }
 return b;
}
function mono(x,l,h){let prior=0;for(let i=l;i<h;i++){let c=column(x,i);if(c){if(prior&&prior!==c)return false;prior=c;}}return true;}
const twoCutRows=[];let twoCutCodewords=0,twoCutDirectCutChecks=0;
for(let m=3;m<=16;m++){
 const B=twoCutBasis(m);ok(B.length===m-1,"two-cut dimension");
 let S=[0];for(const v of B)S=S.concat(S.map(x=>(x^v)>>>0));
 ok(new Set(S).size===2**(m-1),"two-cut independence");
 let min=Infinity;
 for(const x of S.slice(1)){
  const k=nonzeroDirectionRuns(x,m);min=Math.min(min,k);ok(k>=3,"two-cut runs");twoCutCodewords++;
  for(let j=1;j<m;j++){ok(!(mono(x,0,j)&&mono(x,j,m)),"two-cut direct");twoCutDirectCutChecks++;}
 }
 twoCutRows.push({m,bits:m+1,dimension:B.length,minRuns:min,basis:B});
}

console.log(JSON.stringify({seed:4192026,count,examples:results.filter(x=>[[2,2,2,1],[2,4,3,1],[2,3,4,2],[3,3,3,1]].some(v=>v.join(",")===[x.p,x.r,x.m,x.t].join(","))),twoCutCodewords,twoCutDirectCutChecks,twoCutExamples:twoCutRows.filter(x=>[3,4,5,6,16].includes(x.m)),partitionExamples:partitionRows.filter(x=>x.r===4&&x.m===4&&x.t===1),scope:"Known common erased subspace, full vector recovery; classical rank-metric code baseline.",...(typeof process!=="undefined"&&process.argv.includes("--full")?{results,partitionRows,twoCutRows}:{})},null,2));
