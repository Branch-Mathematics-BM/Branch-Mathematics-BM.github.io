"use strict";
const H=[1,2,3,7,8,9], hidden=H.reduce((s,i)=>s|(1<<i),0);
const Q=H.flatMap((_,i)=>H.slice(i).map((_,j)=>H.slice(i,i+j+1)));
const bit=(w,j)=>(w>>>j)&1, sum=(w,J)=>J.reduce((s,j)=>s+bit(w,j),0);
const F=new Map(),R=[],answers=[];
for(let w=0;w<4096;w++){
 const k=[w&~hidden,sum(w,H.slice(0,3)),sum(w,H.slice(3))].join(",");
 if(!F.has(k))F.set(k,[]);F.get(k).push(w);
 let r=0,m=0;for(let j=0;j<12;j++){r=bit(w,j)?r+1:0;m=Math.max(r,m);}R[w]=m;
 answers[w]=Q.map(q=>sum(w,q));
}
function simplex(A){
 const m=A.length,n=A[0].length,N=m+n;
 const T=A.map((r,i)=>Float64Array.from([...r,...Array.from({length:m},(_,j)=>+(j===i)),1]));
 const bottom=new Float64Array(N+1);bottom.fill(-1,0,n);T.push(bottom);
 const basis=Array.from({length:m},(_,j)=>n+j),eps=1e-8;
 let pivots=0;
 for(;;){
   let c=0;while(c<N&&T[m][c]>=-eps)c++;
   if(c===N)break;
   let v=-1,best=Infinity;
   for(let i=0;i<m;i++)if(T[i][c]>eps){
      const ratio=T[i][N]/T[i][c];
      if(v<0||ratio<best-eps||(Math.abs(ratio-best)<=eps&&basis[i]<basis[v])){v=i;best=ratio;}
   }
   if(v<0||pivots++>20000)throw Error("solver");
   const f=T[v][c];for(let j=0;j<=N;j++)T[v][j]/=f;
   for(let i=0;i<=m;i++)if(i!==v){const a=T[i][c];if(a)for(let j=0;j<=N;j++)T[i][j]-=a*T[v][j];}
   basis[v]=c;
 }
 const x=Array(n).fill(0);
 for(let i=0;i<m;i++)if(basis[i]<n)x[basis[i]]=T[i][N];
 const y=Array.from(T[m].slice(n,N));
 return {x,y,pivots};
}
function rational(x){
 const s=x.reduce((a,b)=>a+b,0),p=x.map(v=>v/s);
 for(let d=1;d<=20000;d++){
   const q=p.map(v=>Math.round(v*d));
   if(q.reduce((a,b)=>a+b,0)===d&&q.every((v,i)=>Math.abs(v-p[i]*d)<1e-6))return [q,d];
 }
 throw Error("no rational recovery");
}
function game(k,label){
 const Ds=[];
 function gen(i,A){if(A.length===k){Ds.push(A);return;}for(let j=i;j<=Q.length-k+A.length;j++)gen(j+1,A.concat(j));}
 gen(0,[]);
 const DM=Ds.map(D=>D.reduce((s,i)=>s|(1<<i),0)), same=new Map();
 for(const W of F.values())for(const a of W){
   const conflicts=W.flatMap(b=>label(R[a])===label(R[b])?[]:[Q.reduce((s,_,i)=>s|((answers[a][i]!==answers[b][i])<<i),0)]);
   if(!conflicts.length)continue;
   const row=DM.map(m=>+conflicts.some(c=>!(c&m))), key=row.join("");
   if(!same.has(key))same.set(key,{word:a,row});
 }
 const fibers=[...same.values()];
 const A=Ds.map((_,d)=>fibers.map(f=>f.row[d]+1));
 const {x,y,pivots}=simplex(fibers.map(f=>f.row.map(v=>v+1))),[X,xd]=rational(y),[Y,yd]=rational(x);
 const lower=Math.min(...A.map(row=>row.reduce((s,v,i)=>s+(v-1)*X[i],0)));
 let upper=0;
 // Independent score verification on all 4,096 words, without the pair masks.
 for(const W of F.values()){
   const scores=new Map(W.map(w=>[w,0]));
   for(let d=0;d<Ds.length;d++)if(Y[d]){
     const G=new Map();
     for(const w of W){
       const key=Ds[d].map(j=>answers[w][j]).join(","),a=G.get(key)??[];a.push(w);G.set(key,a);
     }
     for(const a of G.values())if(a.some(w=>label(R[w])!==label(R[a[0]])))for(const w of a)scores.set(w,scores.get(w)+Y[d]);
   }
   upper=Math.max(upper,...scores.values());
 }
 if(lower*yd!==upper*xd)throw Error("certificate");
 const bestPure=Math.min(...A.map(row=>Math.max(...row)-1));
 return {k,effectiveWords:fibers.length,pivots,bestPure,optimal:{numerator:upper,denominator:yd},
 planner:Ds.flatMap((D,i)=>Y[i]?[{reports:D.map(j=>[Q[j][0],Q[j].at(-1)+1]),weight:Y[i]}]:[]),plannerDenominator:yd,
 adversary:fibers.flatMap((f,i)=>X[i]?[{word:f.word,weight:X[i]}]:[]),adversaryDenominator:xd};
}
const targets={run3:x=>+(x>=3),run4:x=>+(x>=4),joint:x=>Math.min(4,Math.max(2,x))};
console.log(JSON.stringify(Object.fromEntries(Object.entries(targets).map(([k,f])=>[k,[game(1,f),game(2,f),game(3,f)]])),null,2));
