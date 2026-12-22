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
function chain(X,means,L,H){
 const R=[[0,H]];for(let i=0;i<means.length;i++){R.push(forward(X[i],X[i+1],L,H,R[i],...means[i]));if(!R[i+1])return {R,ok:false};}
 const y=[(R[R.length-1][0]+R[R.length-1][1])/2];
 for(let i=means.length-1;i>=0;i--){const I=backward(X[i],X[i+1],L,H,R[i],y[0],...means[i]);if(!I)throw Error("backtrack");y.unshift((I[0]+I[1])/2);}
 return {R,y,ok:true};
}
function witness(X,means,L,H,y){
 for(let i=0;i<means.length;i++){
  const a=X[i],b=X[i+1],p=y[i],q=y[i+1], mn=avgEnv(a,b,p,q,L,H,false),mx=avgEnv(a,b,p,q,L,H,true);
  const target=Math.max(mn,means[i][0]);if(target>Math.min(mx,means[i][1])+2e-8)throw Error("witness mean");
  const f=mx-mn>1e-12?Math.min(1,Math.max(0,(target-mn)/(mx-mn))):0;
  const D=t=>(1-f)*Math.max(0,p-L*(t-a),q-L*(b-t))+f*Math.min(H,p+L*(t-a),q+L*(b-t));
  let last=D(a),total=0,V=0;
  if(Math.abs(last-p)>2e-8||Math.abs(D(b)-q)>2e-8)throw Error("endpoint");
  for(let j=1;j<=32;j++){
   const l=a+(b-a)*(j-1)/32,r=a+(b-a)*j/32,v=D(r);
   if(v< -tol||v>H+tol||Math.abs(v-last)>L*(r-l)+2e-8)throw Error("witness prior");
   const w=(r-l)*(r*r+r*l+l*l)/3;total+=w*D((l+r)/2);V+=w;last=v;witnessChecks++;
  }
  if(Math.abs(total/V-target)>L*(b-a)/64+2e-8)throw Error("quadrature");
 }
}
function grid(X,means,L,H,R){
 let states=Array.from({length:11},(_,i)=>i*H/10);
 for(let i=0;i<means.length;i++){
  const a=X[i],b=X[i+1],next=[];
  for(let j=0;j<=10;j++){
   const q=j*H/10;
   if(states.some(p=>{gridEdges++;return Math.abs(p-q)<=L*(b-a)+tol&&avgEnv(a,b,p,q,L,H,false)<=means[i][1]+tol&&avgEnv(a,b,p,q,L,H,true)>=means[i][0]-tol;}))next.push(q);
  }
  for(const q of next)if(!R[i+1]||q<R[i+1][0]-2e-8||q>R[i+1][1]+2e-8)throw Error("missing grid state");
  states=next;if(!states.length)return false;
 }
 return states.length>0;
}
let cases=0,feasible=0,pairwiseFalseAccept=0,witnessChecks=0,gridEdges=0,gridFeasible=0,firstConflict=null;
const bins=[[0,0],[.1,.1],[.2,.2],[.3,.4],[.4,.5],[.6,.7],[.8,.9],[1,1],[0,1]];
for(const X of [[.2,.4,.6,.8],[.1,.2,.5,.9]])for(const L of [.5,1,2,5])for(const A of bins)for(const B of bins)for(const C of bins){
 const means=[A,B,C],H=1,r=chain(X,means,L,H);cases++;
 if(r.ok){feasible++;witness(X,means,L,H,r.y);}
 else if(chain(X.slice(0,3),means.slice(0,2),L,H).ok&&chain(X.slice(1),means.slice(1),L,H).ok){
  pairwiseFalseAccept++;if(!firstConflict)firstConflict={X,L,means,full:r,leftPair:chain(X.slice(0,3),means.slice(0,2),L,H),rightPair:chain(X.slice(1),means.slice(1),L,H)};
 }
 const g=grid(X,means,L,H,r.R);if(g)gridFeasible++;if(g&&!r.ok)throw Error("grid false reject");
}
const X=[.2,.4,.6,.8],means=[[0,0],[.07,.07],[0,0]],L=1,H=1;
const counterexample={X,means,L,full:chain(X,means,L,H),left:chain(X.slice(0,3),means.slice(0,2),L,H),right:chain(X.slice(1),means.slice(1),L,H),centerBothZeroMaximum:avgEnv(.4,.6,0,0,L,H,true)};
console.log(JSON.stringify({cases,feasible,pairwiseFalseAccept,witnessChecks,gridEdges,gridFeasible,firstConflict,counterexample},null,2));
