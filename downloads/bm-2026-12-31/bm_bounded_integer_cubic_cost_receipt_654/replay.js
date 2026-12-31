"use strict";
const full=process.argv.includes("--full");
let seed=6542026,checks=0,ops=0,minors=0,zeroMinors=0,systems=0,evals=0,coeffChecks=0,strict=0,noRational=0,accepted=0;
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

let directN=0,halfN=0,dpSteps=0,joinN=0,queries=0,fullImage=0,halfImages=0,capRejected=0,latticeRejected=0,acceptedBound=0,strictBudget=0,strictPure=0,zeroCaps=0,zeroCosts=0;
function key(v){return v.join(",")}
function addv(a,b){return a.map((x,i)=>x+b[i])}
function subv(a,b){return a.map((x,i)=>x-b[i])}
function cost(a,c){return a.reduce((s,x,i)=>s+Number(abs(x))*c[i],0)}
function better(M,v,c,a){let k=key(v),old=M.get(k);if(!old||c<old.c)M.set(k,{v,c,a});}
function each(caps,fn,i=0,a=[]){if(i===caps.length){fn(a);return}for(let j=-caps[i];j<=caps[i];j++)each(caps,fn,i+1,[...a,BigInt(j)])}
function cols(A,i,j){return A.map(r=>r.slice(i,j))}
function direct(A,caps,c,half=false){let M=new Map();each(caps,a=>{if(half)halfN++;else directN++;better(M,mv(A,a),cost(a,c),a)});return M}
function dynamic(A,caps,c){let initial=Array(A.length).fill(Z),M=new Map();better(M,initial,0,[]);for(let j=0;j<caps.length;j++){let N=new Map();for(let s of M.values())for(let k=-caps[j];k<=caps[j];k++){dpSteps++;let x=BigInt(k),v=s.v.map((a,i)=>a+A[i][j]*x);better(N,v,s.c+c[j]*Math.abs(k),[...s.a,x])}M=N}return M}
function combine(L,R){let M=new Map();for(let l of L.values())for(let r of R.values()){joinN++;better(M,addv(l.v,r.v),l.c+r.c,[...l.a,...r.a])}return M}
function query(L,R,b){let res=null;for(let l of L.values()){let r=R.get(key(subv(b,l.v)));queries++;if(r&&(!res||l.c+r.c<res.c))res={v:b,c:l.c+r.c,a:[...l.a,...r.a]}}return res}
function checkMap(A,M,N,caps,c){ck(M.size===N.size,"map size");for(let [k,v] of M){let s=N.get(k);ck(s&&s.c===v.c,"map cost");ck(s.a.every((x,i)=>abs(x)<=BigInt(caps[i]))&&cost(s.a,c)===s.c&&key(mv(A,s.a))===k,"map witness")}}
function fixture(name,d,B,caps,c){
 const {pairs,C}=coeffMaps(B,d),p=pairs.length,hdim=C[3].length;
 ck(caps.length===p&&c.length===p&&caps.every(x=>Number.isInteger(x)&&x>=0)&&c.every(x=>Number.isInteger(x)&&x>=0),"declared capacity/cost");
 zeroCaps+=caps.filter(x=>!x).length;zeroCosts+=c.filter(x=>!x).length;
 let modes=[],leadCosts=null;
 for(let mode of ["leading","pure"]){
  let constr=mode==="leading"?C[4]:[...C[4],...C[2],...C[1],...C[0]],A=[...constr,...C[3]],mid=Math.floor(p/2),L=direct(cols(A,0,mid),caps.slice(0,mid),c.slice(0,mid),true),R=direct(cols(A,mid,p),caps.slice(mid),c.slice(mid),true),D=direct(A,caps,c),P=dynamic(A,caps,c),J=combine(L,R);
  fullImage+=D.size;halfImages+=L.size+R.size;checkMap(A,D,P,caps,c);checkMap(A,D,J,caps,c);
  for(let [k,s] of J)ck(D.get(k).c===s.c,"join reverse");
  let diagA=diag(A),targets=new Map();function target(h){targets.set(key(h),h)}
  target(Array(hdim).fill(Z));for(let i=0;i<hdim;i++)for(let val of [1n,-1n,2n,5n,9n])target(Array.from({length:hdim},(_,j)=>i===j?val:Z));
  for(let s of D.values())if(s.v.slice(0,constr.length).every(v=>v===Z))target(s.v.slice(constr.length));
  for(let k=0;k<3;k++)target(Array.from({length:hdim},()=>BigInt(rnd(13)-6)));
  let ts=[];
  for(let h of targets.values()){let b=[...constr.map(()=>Z),...h],ex=D.get(key(b))||null,q=query(L,R,b),s=solve(A,b,diagA);ck((ex?.c??null)===(q?.c??null),"query optimal cost");
   if(ex){
    acceptedBound++;ck(s.int,"bounded implies lattice");ck(q.a.every((x,i)=>abs(x)<=BigInt(caps[i]))&&cost(q.a,c)===q.c&&key(mv(A,q.a))===key(b),"native receipt");
    for(let j=0;j<3;j++){let x=Array.from({length:d},()=>BigInt(rnd(5)-2)),v=B.map(b=>evalpoly(b,x)),T=pairs.reduce((z,[i,j],l)=>z+q.a[l]*v[i]*v[j],Z),tar=evalpoly(exps(d,3).map((e,i)=>[e,h[i]]),x);if(mode==="leading")for(let k=0;k<3;k++)tar+=evalpoly(exps(d,k).map((e,i)=>[e,mv(C[k],q.a)[i]]),x);ck(T===tar,"native polynomial");evals++}
    if(q.c>0)strictBudget++;
   }else if(s.int)capRejected++;else latticeRejected++;
   if(mode==="pure"&&ex){let lc=leadCosts.get(key(h));ck(lc!=null&&lc<=ex.c,"pure cost no lower");if(lc<ex.c)strictPure++;}
   ts.push({h,cost:ex?.c??null,receipt:q?.a??null,unbounded:s.int,rational:s.rat,unboundedWitness:s.w});
  }
  if(mode==="leading")leadCosts=new Map(ts.filter(t=>t.cost!==null).map(t=>[key(t.h),t.cost]));
  // Every pure feasible target must already occur among all leading feasible targets.
  modes.push({mode,size:D.size,left:L.size,right:R.size,targets:ts,...(full?{image:[...D.values()],leftImage:[...L.values()],rightImage:[...R.values()]}:{})});
 }
 records.push({name,d,B,pairs,caps,c,modes})
}
function uni(a,b,c){return [[[2],BigInt(a)],[[1],BigInt(b)],[[0],BigInt(c)]]}
function bi(q,l,c){return [...exps(2,2).map((e,i)=>[e,BigInt(q[i])]),...exps(2,1).map((e,i)=>[e,BigInt(l[i])]),[[0,0],BigInt(c)]]}
fixture("primitive cap1",1,[uni(1,1,0),uni(1,0,0)],[1,1,1],[3,2,1]);
let a=records[0].modes[0].targets;ck(a.find(t=>t.h[0]===5n).unbounded&&a.find(t=>t.h[0]===5n).cost===null,"primitive finite capacity");ck(a.find(t=>t.h[0]===2n).cost===4,"2x cubed cost");
fixture("even cubic and finite cap",1,[uni(1,2,0),uni(1,0,0)],[1,1,1],[1,2,3]);
ck(!records[1].modes[0].targets.find(t=>t.h[0]===1n).unbounded,"odd lattice rejection");
fixture("all zero caps",1,[uni(1,1,0),uni(1,0,0)],[0,0,0],[0,1,2]);
fixture("all zero costs",1,[uni(1,1,0),uni(1,0,0)],[1,1,1],[0,0,0]);
fixture("leading not pure",1,[uni(1,1,1),uni(1,0,0)],[2,2,2],[1,1,1]);
fixture("pure cost gap",1,[uni(1,1,0),uni(1,0,0)],[2,2,2],[1,3,1]);
ck(records[5].modes[0].targets.find(t=>t.h[0]===2n).cost===2&&records[5].modes[1].targets.find(t=>t.h[0]===2n).cost===8,"pure cost gap");
for(let t=0;t<20;t++){let n=t%3===0?3:2,v=1+rnd(3),B=Array.from({length:n},()=>uni(t%2?v:1+rnd(3),rnd(7)-3,rnd(5)-2)),p=n*(n+1)/2;fixture("univariate "+t,1,B,Array.from({length:p},()=>rnd(3)),Array.from({length:p},()=>rnd(5)))}
for(let t=0;t<6;t++){let q=[1+rnd(2),rnd(3)-1,rnd(3)-1];fixture("bivariate "+t,2,Array.from({length:2},()=>bi(q,[rnd(7)-3,rnd(7)-3],rnd(5)-2)),Array.from({length:3},()=>rnd(3)),Array.from({length:3},()=>rnd(5)))}
console.log(JSON.stringify({summary:{run:654,checks,fixtures:records.length,contracts:2*records.length,directN,halfN,dpSteps,joinN,queries,fullImage,halfImages,acceptedBound,capRejected,latticeRejected,strictBudget,strictPure,zeroCaps,zeroCosts,ops,coeffChecks,evals},records:full?records:records.slice(0,6)},(_,v)=>typeof v==="bigint"?String(v):v));
