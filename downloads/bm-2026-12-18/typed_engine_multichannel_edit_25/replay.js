'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const seq=n=>Array.from({length:n},(_,i)=>i);
const first=x=>x.findIndex(Boolean);
function audit(A,U,V,x,c,mode){
 const n=A.length,r=V.length,H=2*n-1,red=t=>mode==='GF2'?t%2:t;
 const dot=(u,v)=>red(u.reduce((z,a,k)=>z+a*v[k],0));
 const mv=(M,v)=>M.map(row=>dot(row,v));
 const col=j=>U.map(row=>row[j]);
 const evolve=x=>{let s=[x];for(let t=1;t<H;t++)s.push(mv(A,s[t-1]));return s};
 const P=evolve(x),E=seq(r).map(j=>evolve(col(j)));
 const f=P.map(v=>mv(V,v)),g=E.map(z=>z.map(v=>dot(c,v)));
 const K=E.map(z=>z.map(v=>mv(V,v)));
 const B=A.map((row,i)=>row.map((a,j)=>red(a+dot(U[i],V.map(z=>z[j])))));
 const R=[x];for(let h=1;h<=H;h++)R.push(mv(B,R[h-1]));
 const T=[x];for(let h=1;h<=H;h++)T.push(mv(A,T[h-1]));
 let coeff=[],compressed=[];
 for(let h=0;h<H;h++){
  coeff[h]=seq(r).map(i=>{let z=f[h][i];for(let t=0;t<h;t++)for(let j=0;j<r;j++)z=red(z+K[j][t][i]*coeff[h-1-t][j]);return z});
  let z=0;for(let t=0;t<=h;t++)for(let j=0;j<r;j++)z=red(z+g[j][t]*coeff[h-t][j]);compressed.push(z);
 }
 const direct=seq(H).map(i=>red(dot(c,R[i+1])-dot(c,T[i+1])+(mode==='GF2'?2:0)));
 ok(compressed.join()===direct.join());
 const origin=seq(r).map(j=>first(f.slice(0,n).map(v=>v[j]))),exit=seq(r).map(j=>first(g[j].slice(0,n)));
 const d=origin.map(q=>q<0?Infinity:q);
 for(let z=0;z<r;z++)for(let j=0;j<r;j++)for(let i=0;i<r;i++){
  const h=first(K[j].slice(0,n).map(v=>v[i]));if(h>=0)d[i]=Math.min(d[i],d[j]+1+h)
 }
 const bound=Math.min(...d.map((v,j)=>exit[j]<0?Infinity:v+exit[j]+1));
 const noFeedback=Math.min(...origin.map((v,j)=>v<0||exit[j]<0?Infinity:v+exit[j]+1));
 const h=first(direct),actual=h<0?Infinity:h+1;
 ok(actual>=bound);
 if(mode!=='GF2')ok(actual===bound||bound>H&&actual===Infinity);
 return {actual:Number.isFinite(actual)?actual:null,bound:Number.isFinite(bound)?bound:null,noFeedback:Number.isFinite(noFeedback)?noFeedback:null,coeff:direct};
}
let s=80741;const random=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return(s>>>11)%n};
const M=(n,m,f)=>seq(n).map(()=>seq(m).map(f));
const out={cases:{GF2:0,positive:0},coefficients:0,nonnegativeRouteExact:0,canceledEarliest:0,feedbackEarlier:0,witnesses:{}};
for(const mode of ['GF2','positive'])for(let n=2;n<=5;n++)for(let t=0;t<1600;t++){
 const r=2+random(3),take=()=>mode==='GF2'?random(2):+(random(4)===0);
 const A=M(n,n,take),U=M(n,r,take),V=M(r,n,take),[x,c]=M(2,n,take);
 const z=audit(A,U,V,x,c,mode);
 out.cases[mode]++;out.coefficients+=z.coeff.length;out.nonnegativeRouteExact+=+(mode==='positive'&&z.actual===z.bound);
 out.canceledEarliest+=+(z.bound!==null&&z.bound<=2*n-1&&(z.actual===null||z.actual>z.bound));
 out.feedbackEarlier+=+(z.actual!==null&&(z.noFeedback===null||z.actual<z.noFeedback));
}
out.witnesses.feedback=audit([[0,0,0],[0,0,0],[0,0,0]],[[0,0],[1,0],[0,1]],[[1,0,0],[0,1,0]],[1,0,0],[0,0,1],'GF2');
out.witnesses.cancellation=audit([[0]],[[1,1]],[[1],[1]],[1],[1],'GF2');
console.log(JSON.stringify(out,null,2));