'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const seq=n=>Array.from({length:n},(_,i)=>i);
function check(A,U,V,x,c,p){
 const n=A.length,r=V.length,H=2*n-1;
 const dot=(a,b)=>a.reduce((z,x,j)=>(z+x*b[j])%p,0),mv=(A,x)=>A.map(row=>dot(row,x));
 const old=(x)=>{const a=[x];for(let i=1;i<=H;i++)a.push(mv(A,a[i-1]));return a};
 const F=old(x),C=seq(r).map(j=>old(U.map(v=>v[j])));
 const first=(Q,f)=>Q.slice(0,n).findIndex(v=>f(v)!==0);
 const q=V.map(v=>first(F,z=>dot(v,z))),g=C.map(P=>first(P,z=>dot(c,z)));
 const K=C.map(P=>V.map(v=>first(P,z=>dot(v,z))));
 const best=q.map((x,j)=>x<0?null:{time:x,path:[j]});
 const before=(x,y)=>!y||x.time<y.time||x.time===y.time&&x.path.length<y.path.length;
 const visited=new Set();
 for(let k=0;k<r;k++){
  let i=-1;for(let j=0;j<r;j++)if(!visited.has(j)&&best[j]&&(i<0||before(best[j],best[i])))i=j;
  if(i<0)break;visited.add(i);
  for(let j=0;j<r;j++)if(K[i][j]>=0){
   const x={time:best[i].time+1+K[i][j],path:[...best[i].path,j]};
   if(before(x,best[j]))best[j]=x;
  }
 }
 let prediction=null;
 for(let j=0;j<r;j++)if(best[j]&&g[j]>=0){const a={time:best[j].time+g[j]+1,path:best[j].path};if(before(a,prediction))prediction=a}
 const fromMask=m=>{
  let y=x, B=A.map((row,i)=>row.map((a,j)=>seq(r).reduce((z,k)=>(z+((m>>k)&1)*U[i][k]*V[k][j])%p,a)));
  for(let h=1;h<=H;h++){y=mv(B,y);if(dot(c,y)!==dot(c,F[h]))return h}return null;
 };
 let actual=null;
 const masks=1<<r;
 for(let m=1;m<masks;m++){
  const t=fromMask(m);if(t===null)continue;
  const path=seq(r).filter(k=>m>>k&1),z={time:t,path};
  if(before(z,actual))actual=z;
 }
 ok((actual===null)===(prediction===null));
 if(actual){
  ok(prediction.time===actual.time&&prediction.path.length===actual.path.length);
  const mask=prediction.path.reduce((m,k)=>m|(1<<k),0);
  ok(fromMask(mask)===prediction.time);
 }
 return {prediction,actual,allOn:fromMask(masks-1),masks:masks-1};
}
let s=41079;const r=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return(s>>>12)%n};
const M=(n,m,p)=>seq(n).map(()=>seq(m).map(()=>r(p)));
const out={cases:0,maskChecks:0,restoredEarliest:0,allOnInvisible:0,noToggleWitness:0,needsMultiple:0,example:null};
for(const p of [2,3])for(let n=2;n<=4;n++)for(let t=0;t<750;t++){
 const k=2+r(4),A=M(n,n,p),U=M(n,k,p),V=M(k,n,p),[x,c]=M(2,n,p);
 const q=check(A,U,V,x,c,p);
 out.cases++;out.maskChecks+=q.masks;
 if(!q.prediction)out.noToggleWitness++;
 else{
  out.needsMultiple+=+(q.prediction.path.length>1);
  if(q.allOn===null||q.allOn>q.prediction.time){
   out.restoredEarliest++;out.allOnInvisible+=+(q.allOn===null);
   out.example??={p,A,U,V,x,c,...q};
  }
 }
}
console.log(JSON.stringify(out,null,2));