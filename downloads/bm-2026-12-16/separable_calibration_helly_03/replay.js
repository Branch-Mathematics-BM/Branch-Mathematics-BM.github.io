"use strict";
const box=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1]];
const D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];
const M=D.flatMap(([x,y])=>[-1,0,1].map(c=>[x,y,c]));
function vertex(R){
 const A=box.concat(R);
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const [a,b,c]=A[i],[d,e,f]=A[j];
  let z=a*e-b*d;if(!z)continue;
  let x=c*e-b*f,y=a*f-c*d;if(z<0){z=-z;x=-x;y=-y;}
  if(A.every(([i,j,k])=>i*x+j*y<=k*z))return true;
 }return false;
}
function elim(R){
 const A=box.concat(R),pos=A.filter(r=>r[0]>0),neg=A.filter(r=>r[0]<0);
 const rows=A.filter(r=>!r[0]).map(r=>r.slice(1));
 for(const [a,b,c] of pos)for(const [d,e,f] of neg)rows.push([b*(-d)+e*a,c*(-d)+f*a]);
 let L=[-1,1],U=[1,1];
 for(const [a,b] of rows){
  if(!a){if(b<0)return false;continue;}
  const [k,d]=a>0?[b,a]:[-b,-a];
  if(a<0&&k*L[1]>L[0]*d)L=[k,d];
  if(a>0&&k*U[1]<U[0]*d)U=[k,d];
 }
 return L[0]*U[1]<=U[0]*L[1];
}
const z={records:0,comparisons:0,conflicts:0,minCertificate:{1:0,2:0,3:0},witness:null};
const masks=Array.from({length:15},(_,i)=>i+1).sort((a,b)=>pop(a)-pop(b));
function pop(a){let s=0;for(;a;a&=a-1)s++;return s;}
for(let a=0;a<M.length;a++)for(let b=a+1;b<M.length;b++)
for(let c=b+1;c<M.length;c++)for(let d=c+1;d<M.length;d++){
 const R=[M[a],M[b],M[c],M[d]],v=vertex(R),w=elim(R);
 z.records++;z.comparisons++;
 if(v!==w)throw Error("oracle");
 if(v)continue;
 z.conflicts++;
 const m=masks.find(m=>!vertex(R.filter((_,i)=>m>>i&1))),n=pop(m);
 if(n>3)throw Error("Helly");
 z.minCertificate[n]++;
 if(n===3&&!z.witness)z.witness=R.filter((_,i)=>m>>i&1);
}
const T=[[-1,0,0],[0,-1,0],[1,1,-1]];
if(vertex(T)||T.some((_,i)=>!vertex(T.filter((_,j)=>j!==i))))throw Error("exact triangle");
z.namedWitness=T;
console.log(JSON.stringify(z,null,2));
