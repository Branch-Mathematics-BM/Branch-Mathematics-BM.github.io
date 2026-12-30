"use strict";
const full=process.argv.includes("--full");
let seed=6512026,checks=0,ops=0,minors=0,zeroMinors=0,systems=0,evals=0,coeffChecks=0,strict=0,noRational=0,accepted=0;
const records=[];
const Z=0n,O=1n,abs=x=>x<Z?-x:x;
function ck(t,s){checks++;if(!t)throw Error(s)}
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function mat(m,n,f){return Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)))}
function id(n){return mat(n,n,(i,j)=>i===j?O:Z)}
function mv(A,v){return A.map(r=>r.reduce((s,x,j)=>s+x*v[j],Z))}
function mm(A,B){return mat(A.length,B[0].length,(i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],Z))}
function same(A,B){return A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((x,j)=>x===B[i][j]))}
function diag(A){
 let m=A.length,n=A[0].length,M=A.map(r=>r.slice()),U=id(m),V=id(n),k=0,log=[];
 function rs(i,j){[M[i],M[j]]=[M[j],M[i]];[U[i],U[j]]=[U[j],U[i]];ops++;log.push(["rs",i,j])}
 function cs(i,j){for(let a of [M,V])for(let r of a)[r[i],r[j]]=[r[j],r[i]];ops++;log.push(["cs",i,j])}
 function ra(i,j,q){for(let a of [M,U])a[i]=a[i].map((x,l)=>x-q*a[j][l]);ops++;log.push(["ra",i,j,q])}
 function ca(i,j,q){for(let a of [M,V])for(let r of a)r[i]-=q*r[j];ops++;log.push(["ca",i,j,q])}
 while(k<m&&k<n){
  let pos=null;for(let i=k;i<m&&!pos;i++)for(let j=k;j<n;j++)if(M[i][j]){pos=[i,j];break}if(!pos)break;
  if(pos[0]!==k)rs(k,pos[0]);if(pos[1]!==k)cs(k,pos[1]);
  while(true){
   let i=M.findIndex((r,i)=>i>k&&r[k]!==Z);
   if(i>=0){let a=abs(M[k][k]);ra(i,k,M[i][k]/M[k][k]);if(M[i][k]){ck(abs(M[i][k])<a,"row Euclidean decrease");rs(i,k)}continue}
   let j=M[k].findIndex((v,j)=>j>k&&v!==Z);
   if(j>=0){let a=abs(M[k][k]);ca(j,k,M[k][j]/M[k][k]);if(M[k][j]){ck(abs(M[k][j])<a,"column Euclidean decrease");cs(j,k)}continue}
   break
  }
  k++;
 }
 ck(same(mm(mm(U,A),V),M),"unimodular transform");ck(M.every((r,i)=>r.every((v,j)=>i===j||v===Z)),"diagonal");
 return {D:M,U,V,r:k,log}
}
function solve(A,b,d){
 let t=mv(d.U,b),r=d.r,n=A[0].length,rat=t.slice(r).every(x=>x===Z),int=rat&&t.slice(0,r).every((x,i)=>x%d.D[i][i]===Z),w=null;
 if(int){let y=Array(n).fill(Z);for(let i=0;i<r;i++)y[i]=t[i]/d.D[i][i];w=mv(d.V,y);ck(mv(A,w).every((x,i)=>x===b[i]),"integer reconstruction")}
 return {rat,int,w,t}
}
function combinations(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combinations(n,k,fn,[...a,j],j+1)}
function determinant(A){if(A.length===0)return O;if(A.length===1)return A[0][0];let s=Z;for(let i=0;i<A.length;i++)if(A[0][i])s+=(i%2?-O:O)*A[0][i]*determinant(A.slice(1).map(r=>r.filter((_,j)=>j!==i)));return s}
function divisor(A,k){if(k===0)return O;let g=Z;combinations(A.length,k,ix=>combinations(A[0].length,k,jx=>{let det=determinant(ix.map(i=>jx.map(j=>A[i][j])));minors++;if(!det)zeroMinors++;g=gcd(g,det)}));return g}
function rankDiv(A){for(let k=Math.min(A.length,A[0].length);k>0;k--){let g=divisor(A,k);if(g)return [k,g]}return [0,O]}
function exps(d,k){return d===1?[[k]]:Array.from({length:k+1},(_,i)=>[k-i,i])}
function keys(d,k){return exps(d,k).map(e=>e.join(","))}
function evalpoly(P,v){return P.reduce((s,[e,c])=>s+c*e.reduce((t,k,i)=>t*v[i]**BigInt(k),O),Z)}
function product(P,Q){let M=new Map();for(let [e,c] of P)for(let [f,d] of Q){let k=e.map((x,i)=>x+f[i]).join(",");M.set(k,(M.get(k)||Z)+c*d)}return M}
function coeffMaps(B,d){let pairs=[];for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++)pairs.push([i,j]);let products=pairs.map(([i,j])=>product(B[i],B[j])),C=Array.from({length:5},(_,k)=>keys(d,k).map(key=>products.map(p=>p.get(key)||Z)));
 for(let i=0;i<pairs.length;i++){let [j,k]=pairs[i];for(let t=0;t<4;t++){let x=Array.from({length:d},()=>BigInt(rnd(5)-2)),rhs=products[i];let val=[...rhs].reduce((s,[e,c])=>s+c*e.split(",").reduce((v,q,l)=>v*x[l]**BigInt(q),O),Z);ck(val===evalpoly(B[j],x)*evalpoly(B[k],x),"native product");coeffChecks++}}
 return {pairs,C}
}
function fixture(name,d,B){
 const {pairs,C}=coeffMaps(B,d),p=pairs.length,targets=[];let hdim=C[3].length;
 for(let mode of ["leading","pure"]){
  let constraints=mode==="leading"?C[4]:[...C[4],...C[2],...C[1],...C[0]],A=[...constraints,...C[3]],D=diag(A),K=diag(constraints),[r,g]=rankDiv(A);
  ck(D.r===r,"rank via minors");ck(g===D.D.slice(0,r).reduce((s,row,i)=>s*abs(row[i]),O),"determinantal divisor");
  let hs=[Array(hdim).fill(Z),...Array.from({length:hdim},(_,i)=>Array.from({length:hdim},(_,j)=>i===j?O:Z))];
  for(let t=0;t<3;t++){let y=Array.from({length:p},(_,j)=>j<K.r?Z:BigInt(rnd(7)-3)),a=mv(K.V,y),h=mv(C[3],a);ck(mv(constraints,a).every(x=>x===Z),"integer kernel");hs.push(h);if(h.some(x=>x!==Z)&&h.every(x=>x%2n===Z))hs.push(h.map(x=>x/2n));}
  for(let t=0;t<2;t++)hs.push(Array.from({length:hdim},()=>BigInt(rnd(9)-4)));
  let trials=[];for(let h of hs){let b=[...constraints.map(()=>Z),...h],s=solve(A,b,D);systems++;let AB=A.map((v,i)=>[...v,b[i]]),[r2,g2]=rankDiv(AB);
   ck(s.rat===(r===r2),"rational consistency");ck(s.int===(r===r2&&g===g2),"integral lattice membership");
   if(s.int){accepted++;let w=s.w;for(let t=0;t<4;t++){let x=Array.from({length:d},()=>BigInt(rnd(7)-3)),v=B.map(b=>evalpoly(b,x)),T=pairs.reduce((z,[i,j],l)=>z+w[l]*v[i]*v[j],Z),target=evalpoly(exps(d,3).map((e,i)=>[e,h[i]]),x);if(mode==="leading"){for(let k=0;k<3;k++)target+=evalpoly(exps(d,k).map((e,i)=>[e,mv(C[k],w)[i]]),x)}ck(T===target,"native target evaluation");evals++}}
   else if(s.rat)strict++;else noRational++;
   trials.push({h,rank:r2,divisor:g2,...s});
  }
  targets.push({mode,r,g,diagonal:D.D.map((v,i)=>v[i]??Z).slice(0,r),...(full?{A,U:D.U,V:D.V,operations:D.log}:{}),trials})
 }
 records.push({name,d,B,pairs,targets});
}
function uni(a,b,c){return [[[2],BigInt(a)],[[1],BigInt(b)],[[0],BigInt(c)]]}
function bi(q,l,c){return [...exps(2,2).map((e,i)=>[e,BigInt(q[i])]),...exps(2,1).map((e,i)=>[e,BigInt(l[i])]),[[0,0],BigInt(c)]]}
fixture("even cubic lattice",1,[uni(1,2,0),uni(1,0,0)]);
for(let v of records[0].targets){let r=v.trials.find(t=>t.h[0]===1n);ck(r.rat&&!r.int,"even target excluded");}
fixture("primitive cubic",1,[uni(1,1,0),uni(1,0,0)]);
for(let v of records[1].targets)ck(v.trials.find(t=>t.h[0]===1n).int,"primitive target");
fixture("homogeneous only",1,[uni(1,0,0),uni(2,0,0)]);
fixture("leading not pure",1,[uni(1,1,1),uni(1,0,0)]);
ck(records[3].targets[0].trials.find(t=>t.h[0]===O).int&&!records[3].targets[1].trials.find(t=>t.h[0]===O).rat,"pure restriction");
fixture("two-variable even cubic",2,[bi([1,0,0],[0,2],0),bi([1,0,0],[0,0],0)]);
for(let t=0;t<22;t++){let n=t%3===0?3:2,a=1+rnd(3);fixture("univariate "+t,1,Array.from({length:n},()=>uni(t%2?a:1+rnd(3),rnd(7)-3,rnd(5)-2)))}
for(let t=0;t<10;t++){let q=[1+rnd(2),rnd(3)-1,rnd(3)-1];fixture("bivariate "+t,2,Array.from({length:2},()=>bi(q,[rnd(7)-3,rnd(7)-3],rnd(5)-2)))}
let controls=[];for(let [A,b] of [[[[Z,Z],[Z,Z]],[Z,Z]],[[[Z,Z],[Z,Z]],[O,Z]],[[[2n,Z],[Z,3n]],[O,3n]],[[[2n,3n],[4n,6n]],[O,2n]]]){let D=diag(A),s=solve(A,b,D),[r,g]=rankDiv(A),[r2,g2]=rankDiv(A.map((row,i)=>[...row,b[i]]));ck(s.rat===(r===r2)&&s.int===(r===r2&&g===g2),"general integer matrix control");controls.push({A,b,r,g,r2,g2,...s})}
console.log(JSON.stringify({summary:{run:651,checks,fixtures:records.length,systems,ops,minors,zeroMinors,coeffChecks,evals,accepted,strict,noRational,controls:controls.length},controls,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
