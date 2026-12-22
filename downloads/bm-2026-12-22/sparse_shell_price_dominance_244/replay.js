function avgEnv(a,b,p,q,L,H,upper){
 const lines=upper?[[H,0],[p-L*a,L],[q+L*b,-L]]:[[0,0],[p+L*a,-L],[q-L*b,L]];
 const K=[a,b];
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const [c,m]=lines[i],[d,n]=lines[j];if(m!==n){const t=(d-c)/(m-n);if(t>a&&t<b)K.push(t);}
 }
 K.sort((x,y)=>x-y);let sum=0;
 for(let i=1;i<K.length;i++){
  const l=K[i-1],r=K[i],t=(l+r)/2;
  const f=lines.reduce((best,z)=>((upper?z[0]+z[1]*t<best[0]+best[1]*t:z[0]+z[1]*t>best[0]+best[1]*t)?z:best),lines[0]);
  const V=(r-l)*(r*r+r*l+l*l)/3,W=(r-l)*(r+l)*(r*r+l*l)/4;
  sum+=f[0]*V+f[1]*W;
 }
 return sum/((b-a)*(b*b+b*a+a*a)/3);
}
const tol=1e-9;
function invert(lo,hi,lower,upper,m,n){
 if(hi<lo-tol||upper(hi)<m-tol||lower(lo)>n+tol)return null;
 let a=lo,b=hi;
 if(upper(lo)<m-tol)for(let j=0;j<42;j++){const z=(a+b)/2;if(upper(z)<m)a=z;else b=z;}
 else b=lo;
 const first=b;a=lo;b=hi;
 if(lower(hi)>n+tol)for(let j=0;j<42;j++){const z=(a+b)/2;if(lower(z)>n)b=z;else a=z;}
 else a=hi;
 return first<=a+tol?[first,a]:null;
}
function forward(a,b,L,H,P,m,n){
 if(!P)return null;
 if(n===0)return P[0]<=tol?[0,0]:null;
 if(m===H)return P[1]>=H-tol?[H,H]:null;
 const w=L*(b-a),lo=Math.max(0,P[0]-w),hi=Math.min(H,P[1]+w);
 return invert(lo,hi,y=>avgEnv(a,b,Math.max(P[0],y-w),y,L,H,false),y=>avgEnv(a,b,Math.min(P[1],y+w),y,L,H,true),m,n);
}
function backward(a,b,L,H,P,y,m,n){
 const w=L*(b-a),lo=Math.max(P[0],y-w),hi=Math.min(P[1],y+w);
 return invert(lo,hi,z=>avgEnv(a,b,z,y,L,H,false),z=>avgEnv(a,b,z,y,L,H,true),m,n);
}
function merge(A){
 const r=A.filter(Boolean).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),out=[];
 for(const I of r){if(out.length&&I[0]<=out[out.length-1][1]+tol)out[out.length-1][1]=Math.max(out[out.length-1][1],I[1]);else out.push(I.slice());}
 return out;
}
function contains(A,I){return A.some(J=>J[0]<=I[0]+tol&&J[1]>=I[1]-tol)}
function add(M,k,I){if(!I)return;if(!M.has(k))M.set(k,[]);M.get(k).push(I)}
function drop(a,b,L,H,I){return [Math.max(0,I[0]-L*(b-a)),Math.min(H,I[1]+L*(b-a))]}
function prune(M){
 let cover=[],N=new Map();
 for(const k of [...M.keys()].sort((a,b)=>a-b)){
  const keep=[];for(const I of merge(M.get(k))){if(contains(cover,I))pruned++;else keep.push(I);}
  if(keep.length){N.set(k,keep);cover=merge(cover.concat(keep));}
 }
 return N;
}
function sparse(X,means,cost,L,H,start,usePrune){
 let M=new Map([[0,[start]]]);
 for(let i=0;i<means.length;i++){
  let N=new Map();
  for(const [k,A] of M)for(const I of A){
   add(N,k,forward(X[i],X[i+1],L,H,I,...means[i]));
   add(N,k+cost[i],drop(X[i],X[i+1],L,H,I));
   if(usePrune)prunedTransitions+=2;else plainTransitions+=2;
  }
  M=usePrune?prune(N):new Map([...N.entries()].map(([k,A])=>[k,merge(A)]));
  if(usePrune)peakPruned=Math.max(peakPruned,[...M.values()].reduce((s,A)=>s+A.length,0));
  else peakPlain=Math.max(peakPlain,[...M.values()].reduce((s,A)=>s+A.length,0));
 }
 return M;
}
function intersects(a,b){return Math.max(a[0],b[0])<=Math.min(a[1],b[1])+tol;}
function optimum(M,end){
 let opt=null;for(const [k,A] of M)if((opt===null||k<opt)&&A.some(I=>intersects(I,end)))opt=k;return opt;
}
function brute(X,means,cost,L,H,start){
 const M=new Map(),n=means.length;
 for(let mask=0;mask<1<<n;mask++){
  let I=start,k=0;for(let i=0;i<n;i++){
   if((mask>>i)&1){I=drop(X[i],X[i+1],L,H,I);k+=cost[i];}
   else I=forward(X[i],X[i+1],L,H,I,...means[i]);
   if(!I)break;
  }
  add(M,k,I);masks++;
 }
 return M;
}
let cases=0,pruned=0,peakPlain=0,peakPruned=0,plainTransitions=0,prunedTransitions=0,masks=0,queryChecks=0,giantCases=0,largestPriceSum=0,giantExample=null;
function run(X,means,cost,L,H,start){
 const B=brute(X,means,cost,L,H,start),P=sparse(X,means,cost,L,H,start,true),U=sparse(X,means,cost,L,H,start,false);cases++;
 const total=cost.reduce((a,b)=>a+b,0);largestPriceSum=Math.max(largestPriceSum,total);if(total>1e9)giantCases++;
 const queries=[[0,1],[0,0],[1,1],[.1,.2],[.4,.6],[.8,.9]];
 for(let i=0;i<=20;i++)queries.push([i/20,i/20]);
 for(const [k,A] of B)for(const I of A){queries.push([I[0],I[0]],[I[1],I[1]]);}
 for(const J of queries){
  const target=optimum(B,J),p=optimum(P,J),u=optimum(U,J);
  if(target!==p||target!==u)throw Error(JSON.stringify({X,means,cost,L,start,J,target,p,u}));
  queryChecks++;
 }
 if(total>1e9&&!giantExample)giantExample={X,means,cost,L,start,total,unprunedComponents:[...U.values()].reduce((s,A)=>s+A.length,0),prunedComponents:[...P.values()].reduce((s,A)=>s+A.length,0),minPrice:optimum(P,[0,1]),boundaryPointPrice:optimum(P,[.5,.5])};
}
const bins=[[0,0],[.1,.2],[.4,.6],[.8,.9],[1,1],[0,1]];
for(const L of [0,.25,1])for(const A of bins)for(const B of bins)for(const C of bins)run([.2,.4,.6,.8],[A,B,C],[1,1,1],L,1,[0,1]);
let seed=244;function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<250;j++){
 const n=3+Math.floor(random()*5),X=Array.from({length:n+1},(_,i)=>.05+.9*i/n),means=Array.from({length:n},()=>bins[Math.floor(random()*bins.length)]);
 const cost=Array.from({length:n},()=>j%2===0?1+Math.floor(random()*5):1e12+Math.floor(random()*1000000));
 run(X,means,cost,[0,.25,1,3][Math.floor(random()*4)],1,bins[Math.floor(random()*bins.length)]);
}
console.log(JSON.stringify({cases,masks,queryChecks,plainTransitions,prunedTransitions,pruned,peakPlain,peakPruned,giantCases,largestPriceSum,giantExample},null,2));
