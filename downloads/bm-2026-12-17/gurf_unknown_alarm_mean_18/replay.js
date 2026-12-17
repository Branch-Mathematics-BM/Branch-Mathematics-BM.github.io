'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=x=>x.reduce((a,b)=>a+b,0);
function water(L,U,m){
 const clip=t=>L.map((l,i)=>Math.max(l,Math.min(U[i],t)));
 const points=[...new Set([...L,...U])].sort((a,b)=>a-b);
 for(let i=0;i<points.length;i++){
  const t=points[i],v=clip(t),z=sum(v);if(z===m)return [v,1];
  if(i+1<points.length&&z<m&&sum(clip(points[i+1]))>=m){
   const K=L.map((l,j)=>l<=t&&t<U[j]),d=K.filter(Boolean).length;
   return [v.map((x,j)=>d*x+(K[j]?m-z:0)),d];
  }
 }throw Error('water');
}
function interval(P,T){
 const n=P.length,L=P.map(x=>x[0]),U=P.map(x=>x[1]),B=T.map(x=>x[0]),A=T.map(x=>x[1]);
 for(let i=n-2;i>=0;i--)B[i]=Math.max(B[i],B[i+1]);
 for(let i=1;i<n;i++)A[i]=Math.min(A[i],A[i-1]);
 const lo=Math.max(sum(L),sum(B)),hi=Math.min(sum(U),sum(A));
 if(lo>hi||B.some((l,i)=>l>A[i]))return null;
 const prefix=A.map((a,i)=>sum(A.slice(0,i+1))),suffix=B.map((a,i)=>sum(B.slice(i+1)));
 const K=[lo,hi,...prefix.map((x,i)=>x+suffix[i]),...[...L,...U].map(t=>sum(L.map((l,j)=>Math.max(l,Math.min(U[j],t)))))];
 const points=[...new Set(K.filter(x=>lo<=x&&x<=hi))].sort((a,b)=>a-b);
 function gaps(m){const [x,d]=water(L,U,m);x.sort((a,b)=>b-a);return prefix.map((v,i)=>(Math.min(v,m-suffix[i])*d-sum(x.slice(0,i+1)))*(6/d))}
 let low=Infinity,high=-Infinity;
 if(points.length===1)return gaps(lo).every(x=>x>=0)?[6*lo,6*lo]:null;
 for(let i=0;i+1<points.length;i++){
  const a=points[i],b=points[i+1],u=gaps(a),v=gaps(b);let x=6*a,y=6*b;
  for(let k=0;k<n;k++){
   if(u[k]<0&&v[k]<0){x=1;y=0;break}
   if(u[k]<0||v[k]<0){
    const root=6*a-6*(b-a)*u[k]/(v[k]-u[k]);ok(Number.isInteger(root));
    if(u[k]<0)x=Math.max(x,root);else y=Math.min(y,root);
   }
  }
  if(x<=y){low=Math.min(low,x);high=Math.max(high,y)}
 }
 return Number.isFinite(low)?[low,high]:null;
}
function* comps(n,M,p=[]){if(n===1){yield [...p,M];return}for(let i=0;i<=M;i++)yield* comps(n-1,M-i,[...p,i])}
const G=new Map();
for(const t of comps(8,12)){
 const p=[0,0,0],q=[0,0,0];t.forEach((x,j)=>{let k=0;for(let i=0;i<3;i++)if(j>>i&1){p[i]+=x;k++}for(let i=0;i<k;i++)q[i]+=x});
 G.set([...p,...q].join(),{p,q,m:sum(p)});
}
const F=[...G.values()],B=[];for(let i=0;i<=2;i++)for(let j=i;j<=2;j++)B.push([i,j]);
let s=782143;const rand=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return(s>>>9)%n};
const out={distinctTapes:F.length,queries:0,feasible:0,fractionalEndpoints:0,witness:null};
for(let i=0;i<3500;i++){
 const P=Array.from({length:3},()=>B[rand(B.length)]),T=Array.from({length:3},()=>B[rand(B.length)]),I=interval(P,T);
 const inBox=(x,B)=>x.every((v,j)=>6*B[j][0]<=v&&v<=6*B[j][1]);
 const r=F.filter(x=>inBox(x.p,P)&&inBox(x.q,T)).map(x=>x.m),J=r.length?[Math.min(...r),Math.max(...r)]:null;
 ok(JSON.stringify(I)===JSON.stringify(J));if(I)for(let m=I[0];m<=I[1];m++)ok(r.includes(m));
 out.queries++;out.feasible+=+(I!==null);
 if(I&&I.some(x=>x%6)){out.fractionalEndpoints++;out.witness??={P,T,I,scale:6}}
}
console.log(JSON.stringify(out,null,2));