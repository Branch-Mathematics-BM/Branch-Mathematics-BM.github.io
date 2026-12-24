"use strict";
const w=t=>Math.pow(t,-1/3),J=(l,h)=>1.5*(Math.pow(h,2/3)-Math.pow(l,2/3));
const tol=1e-8;
function moments(a,c,b,T,q){let z=T-q;return [J(c-q,c)+J(b-z,b),J(a,a+q)+J(c,c+z)]}
function bounds(a,c,b,T,Plo,Phi,mom=(q)=>moments(a,c,b,T,q)){
 const l=Math.max(0,T-(b-c)),h=Math.min(T,c-a);
 if(l>h+tol||Plo>Phi+tol||Plo>mom(h)[1]+tol||Phi<mom(l)[0]-tol)return null;
 function root(idx,p,lower){
  if(p<=mom(l)[idx])return l;if(p>=mom(h)[idx])return h;let L=l,H=h;
  for(let k=0;k<70;k++){let x=(L+H)/2;if(mom(x)[idx]<p)L=x;else H=x}return (L+H)/2;
 }
 let q0=root(1,Plo,true),q1=root(0,Phi,false);if(q0>q1+tol)return null;return [q0,q1];
}
function witness(a,c,b,T,q,Plo,Phi){
 let z=T-q,L=[[c-q,c],[b-z,b]],H=[[a,a+q],[c,c+z]],lo=L.reduce((s,[x,y])=>s+J(x,y),0),hi=H.reduce((s,[x,y])=>s+J(x,y),0);
 let P=Math.max(Plo,Math.min(Phi,(lo+hi)/2));if(P<lo-tol||P>hi+tol)throw Error("witness target");
 let lambda=hi-lo>tol?Math.max(0,Math.min(1,(P-lo)/(hi-lo))):0;
 let breaks=[...new Set([a,c,b,...L.flat(),...H.flat()])].sort((x,y)=>x-y),T0=0,Q0=0,P0=0;
 for(let i=1;i<breaks.length;i++){let x=breaks[i-1],y=breaks[i],t=(x+y)/2,rho=(1-lambda)*Number(L.some(([l,h])=>l<t&&t<h))+lambda*Number(H.some(([l,h])=>l<t&&t<h));
 if(rho<0||rho>1+tol)throw Error("cap");T0+=rho*(y-x);P0+=rho*J(x,y);if(y<=c+tol)Q0+=rho*(y-x)}
 if(Math.abs(T0-T)>tol||Math.abs(Q0-q)>tol||P0<Plo-tol||P0>Phi+tol)throw Error("witness");
 return {q,lambda,P:P0,lowPackets:L,highPackets:H}
}
function cells(a,c,b,n){let E=[];for(let [l,h,inside] of [[a,c,1],[c,b,0]])for(let j=0;j<n;j++){let x=l+(h-l)*j/n,y=l+(h-l)*(j+1)/n;E.push({l:x,h:y,k:(J(x,y)/(y-x)),cap:y-x,inside})}return E}
function pack(E,t,desc){let p=0;for(let e of E.slice().sort((x,y)=>desc?y.k-x.k:x.k-y.k)){let z=Math.min(e.cap,Math.max(0,t));p+=z*e.k;t-=z}if(Math.abs(t)>tol)throw Error("pack");return p}
function discreteMom(E,T,q){let A=E.filter(e=>e.inside),B=E.filter(e=>!e.inside);return [pack(A,q,false)+pack(B,T-q,false),pack(A,q,true)+pack(B,T-q,true)]}
function discreteLP(E,T,P){
 let n=E.length,lo=Infinity,hi=-Infinity,count=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let mask=0;mask<1<<n;mask++)if(!(mask>>i&1)&&!(mask>>j&1)){
 let t=T,p=P,q=0;
 for(let k=0;k<n;k++)if(mask>>k&1){t-=E[k].cap;p-=E[k].cap*E[k].k;q+=E[k].inside*E[k].cap}
 let x=(p-E[j].k*t)/(E[i].k-E[j].k),y=t-x;
 if(x>=-tol&&x<=E[i].cap+tol&&y>=-tol&&y<=E[j].cap+tol){let z=q+x*E[i].inside+y*E[j].inside;lo=Math.min(lo,z);hi=Math.max(hi,z);count++}
 }
 return count?[lo,hi,count]:null
}
let seed=350,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
let S={families:0,pointContracts:0,intervalContracts:0,validWitnesses:0,discreteLPContracts:0,discreteLPVertices:0,containment:0,strictTightening:0,intervalExpansion:0,infeasible:0,example:null,maxGridGap:0};
for(let t=0;t<2800;t++){
 let a=1+rand(8),c=a+1+rand(12),b=c+1+rand(12),E=cells(a,c,b,3),D=E.map(()=>rand(101)/100);
 let T=E.reduce((s,e,i)=>s+e.cap*D[i],0),P=E.reduce((s,e,i)=>s+e.cap*e.k*D[i],0),Q=E.reduce((s,e,i)=>s+e.cap*e.inside*D[i],0);
 let q=bounds(a,c,b,T,P,P);if(!q||Q<q[0]-tol||Q>q[1]+tol)throw Error("contains");
 let raw=[Math.max(0,T-(b-c)),Math.min(T,c-a)];S.families++;S.pointContracts++;
 S.strictTightening+=+(q[0]>raw[0]+tol||q[1]<raw[1]-tol);
 let W=q.map(x=>witness(a,c,b,T,x,P,P));S.validWitnesses+=2;
 let delta=(1+rand(10))/100,interval=bounds(a,c,b,T,P-delta,P+delta);
 if(!interval||interval[0]>q[0]+tol||interval[1]<q[1]-tol)throw Error("interval");
 S.intervalContracts++;S.intervalExpansion+=+(interval[0]<q[0]-tol||interval[1]>q[1]+tol);
 for(let x of interval)witness(a,c,b,T,x,P-delta,P+delta);S.validWitnesses+=2;
 let D0=bounds(a,c,b,T,P,P,q=>discreteMom(E,T,q)),V=discreteLP(E,T,P);
 if(!V||!D0||Math.abs(V[0]-D0[0])>tol||Math.abs(V[1]-D0[1])>tol)throw Error("independent LP");
 S.discreteLPContracts++;S.discreteLPVertices+=V[2];
 if(V[0]<q[0]-tol||V[1]>q[1]+tol)throw Error("discrete embedding");S.containment++;
 S.maxGridGap=Math.max(S.maxGridGap,V[0]-q[0],q[1]-V[1]);
 let bad=moments(a,c,b,T,raw[1])[1]+0.001;if(bounds(a,c,b,T,bad,bad)!==null)throw Error("infeasible");S.infeasible++;
 if(!S.example&&q[1]-q[0]>.4&&q[1]-q[0]<.8*(raw[1]-raw[0]))S.example={volumeCoordinates:[a,c,b],radii:[Math.cbrt(a),Math.cbrt(c),Math.cbrt(b)],totalNormalizedMass:T,potentialMoment:P,actualInnerMass:Q,forceOnlyBounds:raw,exactPotentialBounds:q,intervalPotentialBounds:interval,witnesses:W};
}
console.log(JSON.stringify(S,null,2));
