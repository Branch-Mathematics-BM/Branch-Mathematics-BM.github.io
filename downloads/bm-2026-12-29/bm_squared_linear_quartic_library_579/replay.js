"use strict";
let seed=579, checks=0; const chk=(x,m)=>{checks++;if(!x)throw Error(m)}, rows=[];
function rng(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
function mons(n,d){let out=[];function f(v,r){if(v.length===n-1){out.push([...v,r]);return}for(let j=0;j<=r;j++)f([...v,j],r-j)}f([],d);return out}
function square(v,M){return M.map(a=>{let b=1,np=0;for(let j=0;j<a.length;j++)if(a[j]){b*=v[j]**a[j];np++}return np===2?2*b:b})}
function build(v){const n=v[0].length,M2=mons(n,2),M4=mons(n,4),index=new Map(M4.map((a,i)=>[a.join(","),i])),S=M2.map(a=>M2.map(b=>index.get(a.map((x,j)=>x+b[j]).join(",")))),Q=v.map(w=>square(w,M2)), cols=[],pairs=[];
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){const c=Array(M4.length).fill(0);for(let k=0;k<M2.length;k++)if(Q[i][k])for(let l=0;l<M2.length;l++)if(Q[j][l])c[S[k][l]]+=Q[i][k]*Q[j][l];cols.push(c);pairs.push([i,j])}
 return {A:M4.map((_,i)=>cols.map(c=>c[i])),Q:M2.map((_,i)=>Q.map(q=>q[i])),M4,pairs};
}
const norm=(x,p)=>{const r=x%p;return r<0?r+p:r};
function inverse(a,p){let n=p-2,b=1;while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b}
function elim(A,p){let B=A.map(r=>r.map(x=>norm(x,p))),R=B.length,C=B[0].length,k=0,det=1,ids=Array.from({length:R},(_,i)=>i),pivotRows=[],pivotCols=[];
 for(let c=0;c<C&&k<R;c++){let t=k;while(t<R&&!B[t][c])t++;if(t===R)continue;
  if(t!==k){[B[t],B[k]]=[B[k],B[t]];[ids[t],ids[k]]=[ids[k],ids[t]];}
  const a=B[k][c],v=inverse(a,p);chk(a*v%p===1,"inverse");det=det*a%p;for(let l=k+1;l<R;l++){const factor=B[l][c]*v%p;if(factor){B[l][c]=0;for(let j=c+1;j<C;j++)B[l][j]=norm(B[l][j]-factor*B[k][j],p)}}pivotRows.push(ids[k]);pivotCols.push(c);k++;
 }return {rank:k,pivotRows,pivotCols,det};
}
function count(n){return n*(n+1)*(n+2)*(n+3)/24}
const lower=n=>Math.ceil((Math.sqrt(1+8*count(n))-1)/2);
function cone(n){const V=[];for(let i=0;i<n-1;i++)for(const s of [-1,1]){let v=Array(n).fill(0);v[i]=1;v[n-1]=s;V.push(v)}
 for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){let v=Array(n).fill(0);v[i]=3;v[j]=4;v[n-1]=5;V.push(v)}
 return V;
}
const P=1000003,P2=1000033;
for(const p of [P,P2]){for(let a=2;a*a<=p;a++)chk(p%a!==0,"prime trial division");}
function fixedDet(e,p,n){chk(e.rank===n,"nonsingular minor");let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(e.pivotRows[i]>e.pivotRows[j])inv++;return inv%2?norm(-e.det,p):e.det;}
function exactDet(M){let A=M.map(r=>r.map(BigInt)),n=A.length,prev=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}let p=A[k][k];for(i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let w=p*A[i][j]-A[i][k]*A[k][j];chk(w%prev===0n,"Bareiss division");A[i][j]=w/prev}A[i][k]=0n}prev=p}return sign*A[n-1][n-1]}

function run(n,v,kind){const {A,Q,M4,pairs}=build(v), e=elim(A,P), e2=elim(A,P2), q=elim(Q,P);let minor=null;
 if(e.rank===A.length){const sub=e.pivotRows.map(i=>e.pivotCols.map(j=>A[i][j]));const d=elim(sub,P);chk(d.rank===A.length,"minor full");chk(d.det===e.det,"minor determinant"); // in pivot order no extra swaps for selected rows
 const detP=fixedDet(d,P,A.length),detP2=fixedDet(elim(sub,P2),P2,A.length);let exact=null;if(n<=4){const ex=exactDet(sub);chk(norm(Number(ex%BigInt(P)),P)===detP,"exact det P");chk(norm(Number(ex%BigInt(P2)),P2)===detP2,"exact det P2");exact=ex.toString()}minor={rows:e.pivotRows,cols:e.pivotCols,detP,detP2,exact};}
 // Independent ordered four-index coefficient expansion, aggregated by sorted monomial exponents.
 const idx=new Map(M4.map((a,i)=>[a.join(","),i])),lookup=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){const a=Array(n).fill(0);a[i]++;a[j]++;a[k]++;a[l]++;lookup.push(idx.get(a.join(",")))}
 for(let j=0;j<pairs.length;j++){let [a,b]=pairs[j],u=v[a],w=v[b],c=Array(M4.length).fill(0),z=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++)c[lookup[z++]]+=u[i]*u[j]*w[k]*w[l];for(let i=0;i<c.length;i++)chk(c[i]===A[i][j],"independent coefficient")}
 // independent value expansion at integer points
 for(let sample=0;sample<4;sample++){const x=Array.from({length:n},()=>rng(7)-3);const values=v.map(y=>y.reduce((a,b,j)=>a+b*x[j],0)**2);
 const mv=M4.map(a=>a.reduce((w,b,j)=>w*x[j]**b,1));for(let j=0;j<pairs.length;j++){const [l,r]=pairs[j];chk(A.reduce((z,row,i)=>z+row[j]*mv[i],0)===values[l]*values[r],"evaluation")}}
 rows.push({n,m:v.length,D:A.length,kind,v,rank:e.rank,rank2:e2.rank,qrank:q.rank,pivotCols:e.pivotCols,pivotRows:e.pivotRows,minor});return e.rank;
}
for(let n=2;n<=4;n++){const v=n===2?[[1,0],[0,1],[1,1]]:cone(n);chk(run(n,v,"explicit cone/full")===count(n),"explicit universal");}
for(let n=5;n<=9;n++){let m=lower(n);const v=Array.from({length:m},()=>Array.from({length:n},()=>rng(11)-5));chk(run(n,v,"seeded integer witness")===count(n),"full witness");}
chk(run(4,cone(4).slice(0,8),"eight-branch failure control")<count(4),"eight branch obstruction");
console.log(JSON.stringify({run:579,checks,summary:rows.map(({n,m,D,kind,rank,rank2,qrank})=>({n,m,D,kind,rank,rank2,qrank})),...(process.argv.includes("--full")?{rows}:{})}));
