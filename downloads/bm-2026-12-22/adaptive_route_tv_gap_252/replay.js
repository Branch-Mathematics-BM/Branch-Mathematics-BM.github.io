const W=12;
function paths(m,T,visit){function rec(a){if(a.length===T){visit(a);return;}for(let i=0;i<m;i++)rec([...a,i]);}rec([]);}
function fixedTV(m,q,T,K,word){
 let s=0;
 function rec(t,h,p0,p1){
  if(t===T){s+=Math.abs(p0-p1);return;}
  const a=word[t],P=K(0,h,a),Q=K(1,h,a);
  for(let y=0;y<q;y++)rec(t+1,[...h,a,y],p0*P[y],p1*Q[y]);
 }
 rec(0,[],1,1);return s;
}
function adaptiveTV(m,q,T,K){
 function rec(t,h,p0,p1){
  if(t===T)return Math.abs(p0-p1);
  let best=0;
  for(let a=0;a<m;a++){
   const P=K(0,h,a),Q=K(1,h,a);let s=0;
   for(let y=0;y<q;y++)s+=rec(t+1,[...h,a,y],p0*P[y],p1*Q[y]);
   best=Math.max(best,s);
  }
  return best;
 }
 return rec(0,[],1,1);
}
function compare(m,q,T,K){
 let fixed=0,word=null,numWords=0;
 paths(m,T,w=>{const v=fixedTV(m,q,T,K,w);numWords++;if(v>=fixed){fixed=v;word=w;}});
 const adaptive=adaptiveTV(m,q,T,K),D=Math.min(m,q)**(T-1),den=2*W**T;
 if(adaptive<fixed||adaptive>D*fixed)throw Error("bound");
 return {fixed,adaptive,den,numWords,D,word};
}
function randomKernel(q,seed){
 return (model,h,a)=>{
  let z=(seed+Math.imul(model+1,0x9e3779b9)+Math.imul(a+1,0x85ebca6b))>>>0;
  for(const v of h)z=Math.imul(z^(v+1),16777619)>>>0;
  const A=Array(q).fill(0);
  for(let i=0;i<W;i++){z=(Math.imul(1664525,z)+1013904223)>>>0;A[(z>>>8)%q]++;}
  return A;
 };
}
function sharpKernel(m,q,T){
 const d=Math.min(m,q);
 return (model,h,a)=>{
  const turn=h.length/2,A=Array(q).fill(0);
  if(turn<T-1){for(let j=0;j<d;j++)A[j]=W/d;return A;}
  let match=true;for(let j=1;j<turn;j++)if(h[2*j]!==h[2*j-1])match=false;
  if(a!==h[h.length-1])match=false;
  A[match&&model===1?1:0]=W;return A;
 };
}
let cases=0,wordChecks=0,strict=0,maxObserved=1,sharpCases=0,examples=[];
for(const [m,q,T] of [[2,2,2],[2,2,3],[2,2,4],[2,3,3],[3,2,3],[3,3,3],[4,2,3],[2,4,3],[4,4,2]])for(let j=0;j<90;j++){
 const r=compare(m,q,T,randomKernel(q,252+j*37+m*109+q*17+T));
 cases++;wordChecks+=r.numWords;if(r.adaptive>r.fixed)strict++;if(r.fixed)maxObserved=Math.max(maxObserved,r.adaptive/r.fixed);
}
for(const m of [1,2,3,4])for(const q of [2,3,4])for(const T of [2,3,4]){
 const r=compare(m,q,T,sharpKernel(m,q,T));sharpCases++;wordChecks+=r.numWords;
 if(r.adaptive!==r.den||r.fixed*r.D!==r.den)throw Error("sharp");
 if(T===4&&[2,3,4].includes(m)&&q===m)examples.push({m,q,T,fixedTV:r.fixed/r.den,adaptiveTV:r.adaptive/r.den,ratio:r.D});
}
console.log(JSON.stringify({cases,wordChecks,strict,maxObserved,sharpCases,examples},null,2));
