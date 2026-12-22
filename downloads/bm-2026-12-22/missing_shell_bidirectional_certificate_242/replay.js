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
 const w=L*(b-a),lo=Math.max(0,P[0]-w),hi=Math.min(H,P[1]+w);
 return invert(lo,hi,y=>avgEnv(a,b,Math.max(P[0],y-w),y,L,H,false),y=>avgEnv(a,b,Math.min(P[1],y+w),y,L,H,true),m,n);
}
function backward(a,b,L,H,P,y,m,n){
 const w=L*(b-a),lo=Math.max(P[0],y-w),hi=Math.min(P[1],y+w);
 return invert(lo,hi,z=>avgEnv(a,b,z,y,L,H,false),z=>avgEnv(a,b,z,y,L,H,true),m,n);
}
function reverse(a,b,L,H,Q,m,n){
 if(!Q)return null;
 const w=L*(b-a),lo=Math.max(0,Q[0]-w),hi=Math.min(H,Q[1]+w);
 return invert(lo,hi,p=>avgEnv(a,b,p,Math.max(Q[0],p-w),L,H,false),p=>avgEnv(a,b,p,Math.min(Q[1],p+w),L,H,true),m,n);
}
function sweep(X,means,L,H,start,end){
 const P=[start],Q=Array(X.length);Q[X.length-1]=end;
 for(let i=0;i<means.length;i++)P.push(forward(X[i],X[i+1],L,H,P[i],...means[i]));
 for(let i=means.length-1;i>=0;i--)Q[i]=reverse(X[i],X[i+1],L,H,Q[i+1],...means[i]);
 return {P,Q};
}
function missing(a,b,L,H,P,Q){
 if(!P||!Q)return null;
 const w=L*(b-a);
 if(P[0]>Q[1]+w+tol||Q[0]>P[1]+w+tol)return null;
 const p0=Math.max(P[0],Q[0]-w),q0=Math.max(Q[0],P[0]-w);
 const p1=Math.min(P[1],Q[1]+w),q1=Math.min(Q[1],P[1]+w);
 return [avgEnv(a,b,p0,q0,L,H,false),avgEnv(a,b,p1,q1,L,H,true)];
}
function intersection(A,B){if(!A||!B)return null;const lo=Math.max(A[0],B[0]),hi=Math.min(A[1],B[1]);return lo<=hi+tol?[lo,hi]:null}
function baseline(X,means,L,H,start,end){
 let R=start;for(let i=0;i<means.length;i++){baselineSteps++;R=forward(X[i],X[i+1],L,H,R,...means[i]);if(!R)return false;}
 return !!intersection(R,end);
}
function run(X,means,L,H,start,end){
 const {P,Q}=sweep(X,means,L,H,start,end);sweepSteps+=2*means.length;cases++;
 const feasible=!!intersection(P[P.length-1],end);
 if(feasible!==!!intersection(start,Q[0]))throw Error("direction");
 let repair=[];
 for(let i=0;i<means.length;i++){
  const r=missing(X[i],X[i+1],L,H,P[i],Q[i+1]);positions++;
  if(!!intersection(r,means[i])!==feasible)throw Error("existing");
  if(r)repair.push(i);
  for(const query of [[0,1],[0,0],[.1,.2],[.4,.6],[.8,.9],[1,1],means[i],...(r?[[r[0],r[0]],[r[1],r[1]],[(r[0]+r[1])/2,(r[0]+r[1])/2]]:[])]){
   const replacement=means.slice();replacement[i]=query;
   if(!!intersection(r,query)!==baseline(X,replacement,L,H,start,end))throw Error("replacement");
   comparisons++;
  }
 }
 if(!feasible){
  if(repair.length===0)none++;else if(repair.length===1)one++;else many++;
  if(repair.length===1&&!uniqueExample)uniqueExample={X,means,L,start,end,repairIndex:repair[0],replacementRange:missing(X[repair[0]],X[repair[0]+1],L,H,P[repair[0]],Q[repair[0]+1])};
 }
}
let cases=0,positions=0,comparisons=0,sweepSteps=0,baselineSteps=0,none=0,one=0,many=0,uniqueExample=null;
const bins=[[0,0],[.1,.2],[.4,.6],[.8,.9],[1,1],[0,1]];
for(const X of [[.2,.4,.6,.8],[.1,.2,.5,.9]])for(const L of [.5,1,3])for(const A of bins)for(const B of bins)for(const C of bins)run(X,[A,B,C],L,1,[0,1],[0,1]);
let seed=242;function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<500;j++){
 const n=3+Math.floor(random()*5),X=Array.from({length:n+1},(_,i)=>.05+.9*i/n);
 const means=Array.from({length:n},()=>bins[Math.floor(random()*bins.length)]);
 const start=bins[Math.floor(random()*bins.length)],end=bins[Math.floor(random()*bins.length)];
 run(X,means,[.5,1,2,5][Math.floor(random()*4)],1,start,end);
}
const X=[.2,.4,.6,.8],means=[[0,0],[.07,.07],[0,0]],L=1,H=1,{P,Q}=sweep(X,means,L,H,[0,H],[0,H]);
const counterexample={X,means,L,replacementRanges:means.map((m,i)=>missing(X[i],X[i+1],L,H,P[i],Q[i+1]))};
console.log(JSON.stringify({cases,positions,comparisons,sweepSteps,baselineSteps,none,one,many,uniqueExample,counterexample},null,2));
