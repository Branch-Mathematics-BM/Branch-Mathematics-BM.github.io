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
function merge(ranges,hull=false){
 const a=ranges.filter(Boolean).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let out=[];
 for(const I of a){
  if(out.length&&(hull||I[0]<=out[out.length-1][1]+tol))out[out.length-1][1]=Math.max(out[out.length-1][1],I[1]);
  else out.push(I.slice());
 }
 return out;
}
function drop(a,b,L,H,I){return [Math.max(0,I[0]-L*(b-a)),Math.min(H,I[1]+L*(b-a))]}
function stateDP(X,means,cost,L,H,start,hull=false){
 let R=[[start]];
 for(let i=0;i<means.length;i++){
  const N=Array.from({length:R.length+cost[i]},()=>[]);
  for(let k=0;k<R.length;k++)for(const I of R[k]){
   const K=forward(X[i],X[i+1],L,H,I,...means[i]);
   if(K)N[k].push(K);
   N[k+cost[i]].push(drop(X[i],X[i+1],L,H,I));
   dpTransitions+=2;
  }
  R=N.map(I=>merge(I,hull));if(!hull)for(const I of R){largestComponents=Math.max(largestComponents,I.length);if(I.length>1)fragmentedStates++;}
 }
 return R;
}
function brute(X,means,cost,L,H,start,end){
 const n=means.length,N=Array.from({length:cost.reduce((a,b)=>a+b,0)+1},()=>[]);
 let best=null,witness=null;
 for(let mask=0;mask<(1<<n);mask++){
  let I=start,k=0;for(let i=0;i<n;i++){
   if((mask>>i)&1){I=drop(X[i],X[i+1],L,H,I);k+=cost[i];}
   else I=forward(X[i],X[i+1],L,H,I,...means[i]);
   bruteTransitions++;if(!I)break;
  }
  masks++;
  if(I){N[k].push(I);if(intersects(I,end)&&(best===null||k<best)){best=k;witness=mask;}}
 }
 return {R:N.map(I=>merge(I)),best,witness};
}
function intersects(a,b){return Math.max(a[0],b[0])<=Math.min(a[1],b[1])+tol}
function optimum(R,end){const k=R.findIndex(S=>S.some(I=>intersects(I,end)));return k<0?null:k;}
let cases=0,dpTransitions=0,bruteTransitions=0,masks=0,stateChecks=0,largestComponents=0,fragmentedStates=0,hullWrong=0,hullLargestGap=0,example=null;
function run(X,means,cost,L,H,start,end){
 const R=stateDP(X,means,cost,L,H,start),B=brute(X,means,cost,L,H,start,end),V=stateDP(X,means,cost,L,H,start,true);
 const exact=optimum(R,end),bad=optimum(V,end);cases++;
 if(exact!==B.best)throw Error("optimal cost mismatch");
 for(let k=0;k<R.length;k++){
  if(R[k].length!==B.R[k].length)throw Error("component count");
  for(let j=0;j<R[k].length;j++)for(let t=0;t<2;t++)if(Math.abs(R[k][j][t]-B.R[k][j][t])>2e-8)throw Error("endpoint");
  stateChecks++;
 }
 if(bad!==exact){if(bad===null||(exact!==null&&bad>exact))throw Error("hull not relaxation");hullWrong++;if(exact!==null)hullLargestGap=Math.max(hullLargestGap,exact-bad);if(!example)example={X,means,cost,L,start,end,exact,bad,finalExact:R,finalHull:V,attainingMask:B.witness};}
}
const bins=[[0,0],[.1,.2],[.4,.6],[.8,.9],[1,1],[0,1]];
for(const L of [0,.25,1])for(const A of bins)for(const B of bins)for(const C of bins)run([.2,.4,.6,.8],[A,B,C],[1,1,1],L,1,[0,1],[0,1]);
let seed=243;function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<200;j++){
 const n=3+Math.floor(random()*4),X=Array.from({length:n+1},(_,i)=>.05+.9*i/n),means=Array.from({length:n},()=>bins[Math.floor(random()*bins.length)]),cost=Array.from({length:n},()=>1+Math.floor(random()*3));
 run(X,means,cost,[0,.25,1,3][Math.floor(random()*4)],1,bins[Math.floor(random()*bins.length)],bins[Math.floor(random()*bins.length)]);
}
const X=[.2,.4,.6,.8],means=[[0,0],[1,1],[.5,.5]],L=.25,H=1,cost=[1,1,1],start=[0,1],end=[0,1];
const r=stateDP(X,means,cost,L,H,start),v=stateDP(X,means,cost,L,H,start,true);
const counterexample={X,means,L,cost,exact:optimum(r,end),hull:optimum(v,end),exactStateAfterTwo:stateDP(X.slice(0,3),means.slice(0,2),cost.slice(0,2),L,H,start),hullStateAfterTwo:stateDP(X.slice(0,3),means.slice(0,2),cost.slice(0,2),L,H,start,true)};
console.log(JSON.stringify({cases,masks,dpTransitions,bruteTransitions,stateChecks,largestComponents,fragmentedStates,hullWrong,hullLargestGap,example,counterexample},null,2));
