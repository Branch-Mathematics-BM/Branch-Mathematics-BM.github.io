"use strict";
const full=process.argv.includes("--full");
let seed=6572026,checks=0,ops=0,minors=0,zeroMinors=0,systems=0,evals=0,coeffChecks=0,strict=0,noRational=0,accepted=0;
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

let modTrials=0,modAdmit=0,modOnly=0,rationalOnly=0,residueTuples=0,images=0,boundedTuples=0,boundedImages=0,differencePairs=0,collisionTests=0,crtChecks=0,minModMax=0,strictBit=0,nativeChecks=0,exactMiss=0,zeroRank=0;
const mod=(x,m)=>((x%m)+m)%m,key=v=>v.join(","),meq=(a,b,m)=>a.every((x,i)=>mod(x-b[i],m)===Z);
function egcd(a,b){let u=O,v=Z,x=Z,y=O;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,x]=[x,u-q*x];[v,y]=[y,v-q*y]}return a<Z?[-a,-u,-v]:[a,u,v]}
function congr(A,b,D,m){
 let t=mv(D.U,b),n=A[0].length,r=D.r,y=Array(n).fill(Z),count=m**BigInt(n-r),gates=[];
 for(let i=0;i<r;i++){let di=D.D[i][i],g=gcd(di,m);gates.push(g);if(t[i]%g)return {count:Z,w:null,t,gates};let q=m/g;count*=g;let [d,u,v]=egcd(di/g,q);ck(d===O&&u*(di/g)+v*q===O,"Bezout");y[i]=mod(u*(t[i]/g),q)}
 if(t.slice(r).some(x=>mod(x,m)))return {count:Z,w:null,t,gates};let w=mv(D.V,y).map(x=>mod(x,m));ck(meq(mv(A,w),b,m),"reconstructed congruence");return {count,w,t,gates}
}
function tuples(lo,hi,fn,a=[]){if(a.length===lo.length){fn(a);return}let i=a.length;for(let x=lo[i];x<=hi[i];x++)tuples(lo,hi,fn,[...a,x])}
function unique(values){return [...new Map(values.map(v=>[key(v),v])).values()]}
function verifyNative(B,d,pairs,C,a,b,mode,m=null){for(let t=0;t<3;t++){let x=Array.from({length:d},()=>BigInt(rnd(7)-3)),v=B.map(q=>evalpoly(q,x)),T=pairs.reduce((z,[i,j],l)=>z+a[l]*v[i]*v[j],Z),h=b.slice(-C[3].length),target=evalpoly(exps(d,3).map((e,i)=>[e,h[i]]),x);if(mode==="leading"){for(let k=0;k<3;k++)target+=evalpoly(exps(d,k).map((e,i)=>[e,mv(C[k],a)[i]]),x)}ck(m===null?T===target:mod(T-target,m)===Z,"native target evaluation");nativeChecks++}}
function bitCount(n){let b=0,v=1n;while(v<n){b++;v*=2n}return b}
function bounded(A,M,B,d,pairs,C,mode){let map=new Map(),n=A[0].length;tuples(M.map(x=>-x),M,a=>{boundedTuples++;let v=mv(A,a),k=key(v);if(!map.has(k))map.set(k,{v,a});});let vals=[...map.values()];boundedImages+=vals.length;
 let span=Array(A.length).fill(Z);for(let i=0;i<A.length;i++){let xs=vals.map(q=>q.v[i]),lo=xs.reduce((a,b)=>a<b?a:b),hi=xs.reduce((a,b)=>a>b?a:b);span[i]=hi-lo}
 let maxSpan=span.reduce((a,b)=>a>b?a:b,Z),gcds=new Set(),diffCount=0;for(let i=0;i<vals.length;i++)for(let j=0;j<i;j++){let g=vals[i].v.reduce((z,x,k)=>gcd(z,x-vals[j].v[k]),Z);ck(g>0n,"distinct image difference");gcds.add(g.toString());differencePairs++;diffCount++}
 let chosen=null,tests=[];for(let m=2n;m<=maxSpan+2n;m++){let seen=new Map(),first=null;for(let {v} of vals){let k=key(v.map(x=>mod(x,m)));if(seen.has(k)&&!first)first=[seen.get(k),v];seen.set(k,v)}let criterion=[...gcds].every(g=>BigInt(g)%m!==Z);ck(criterion===!first,"difference gcd vs collision table");collisionTests++;tests.push({m,distinct:seen.size,first});if(criterion&&chosen===null)chosen=m;if(m>maxSpan){ck(criterion,"span sufficient");break}}
 ck(chosen!==null,"finite separating modulus");minModMax=Math.max(minModMax,Number(chosen));let abstractBits=bitCount(BigInt(vals.length)),residueBits=A.length*bitCount(chosen);ck(residueBits>=abstractBits,"capacity bound");if(residueBits>abstractBits)strictBit++;
 let hdim=C[3].length;for(let {v,a} of vals){if(v.slice(0,-hdim).every(x=>x===Z)){verifyNative(B,d,pairs,C,a,v,mode);}}
 return {M,span,maxSpan,chosen,abstractBits,residueBits,differenceCount:diffCount,gcds:[...gcds].sort((a,b)=>Number(BigInt(a)-BigInt(b))),tests,values:vals}
}
function testContract(A,targets,meta){
 let D=diag(A),n=A[0].length;if(!D.r)zeroRank++;let out=[],mods=n>3?[2n,3n,4n]:[2n,3n,4n,5n,6n,8n,9n],compiled=new Map();
 for(let m of mods){let countMap=new Map();tuples(Array(n).fill(Z),Array(n).fill(m-O),a=>{residueTuples++;let v=mv(A,a).map(x=>mod(x,m)),k=key(v);countMap.set(k,(countMap.get(k)||Z)+O)});images+=countMap.size;let expected=m**BigInt(D.r)/D.D.slice(0,D.r).reduce((z,r,i)=>z*gcd(r[i],m),O);ck(BigInt(countMap.size)===expected,"image cardinality");ck([...countMap.values()].reduce((z,x)=>z+x,Z)===m**BigInt(n),"total residue domain");compiled.set(m,countMap)}
 for(let b of unique(targets)){let ex=solve(A,b,D),trials=[];
  for(let m of mods){let s=congr(A,b,D,m),expected=compiled.get(m).get(key(b.map(x=>mod(x,m))))||Z;modTrials++;ck(s.count===expected,"brute residue count");ck(Boolean(s.w)===Boolean(expected),"brute admission");if(s.w){modAdmit++;if(!ex.int){modOnly++;if(ex.rat)rationalOnly++;else exactMiss++}if(meta)verifyNative(meta.B,meta.d,meta.pairs,meta.C,s.w,b,meta.mode,m)}
   trials.push({m,...s,expected});
  }
  if(mods.includes(6n)){let a=trials.find(t=>t.m===2n),b3=trials.find(t=>t.m===3n),c=trials.find(t=>t.m===6n);ck(a.count*b3.count===c.count,"CRT count");crtChecks++;if(a.w&&b3.w){let w=a.w.map((v,i)=>mod(3n*v+4n*b3.w[i],6n));ck(meq(mv(A,w),b,6n),"CRT reconstructed witness");crtChecks++}}
  out.push({b,integer:ex.int,rational:ex.rat,trials});
 }
 return {A,U:D.U,V:D.V,D:D.D,rank:D.r,operations:D.log,moduli:mods,imagesByMod:[...compiled].map(([m,v])=>({m,count:v.size,counts:[...v]})),targets:out}
}
function fixture(name,d,B){let {pairs,C}=coeffMaps(B,d),n=pairs.length,contracts=[];for(let mode of ["leading","pure"]){let constraints=mode==="leading"?C[4]:[...C[4],...C[2],...C[1],...C[0]],A=[...constraints,...C[3]],hdim=C[3].length,hs=[Array(hdim).fill(Z),...Array.from({length:hdim},(_,i)=>Array.from({length:hdim},(_,j)=>i===j?O:Z))];
 let K=diag(constraints);for(let i=0;i<4;i++){let a=mv(K.V,Array.from({length:n},(_,j)=>j<K.r?Z:BigInt(rnd(7)-3)));ck(mv(constraints,a).every(x=>x===Z),"kernel sample");let h=mv(C[3],a);hs.push(h);if(h.every(x=>x%2n===Z))hs.push(h.map(x=>x/2n))}for(let i=0;i<3;i++)hs.push(Array.from({length:hdim},()=>BigInt(rnd(9)-4)));
 let targets=hs.map(h=>[...constraints.map(()=>Z),...h]),meta={B,d,pairs,C,mode},r=testContract(A,targets,meta),M=Array.from({length:n},()=>BigInt(n>3?rnd(2):rnd(3)));let bound=bounded(A,M,B,d,pairs,C,mode);contracts.push({mode,...r,bound})}
 records.push({name,d,B,pairs,contracts})
}
function uni(a,b,c){return [[[2],BigInt(a)],[[1],BigInt(b)],[[0],BigInt(c)]]}
function bi(q,l,c){return [...exps(2,2).map((e,i)=>[e,BigInt(q[i])]),...exps(2,1).map((e,i)=>[e,BigInt(l[i])]),[[0,0],BigInt(c)]]}
fixture("even cubic lattice",1,[uni(1,2,0),uni(1,0,0)]);
for(let c of records[0].contracts){let t=c.targets.find(t=>t.b.at(-1)===O);ck(!t.integer&&t.rational,"exact even gap");for(let r of t.trials)ck(Boolean(r.w)===(r.m%2n===O),"parity modulus");}
fixture("primitive cubic",1,[uni(1,1,0),uni(1,0,0)]);
fixture("homogeneous only",1,[uni(1,0,0),uni(2,0,0)]);
fixture("leading not pure",1,[uni(1,1,1),uni(1,0,0)]);
fixture("bivariate parity",2,[bi([1,0,0],[0,2],0),bi([1,0,0],[0,0],0)]);
for(let t=0;t<13;t++){let n=t%5===0?3:2,a=1+rnd(3);fixture("univariate "+t,1,Array.from({length:n},()=>uni(t%2?a:1+rnd(3),rnd(7)-3,rnd(5)-2)))}
for(let t=0;t<8;t++){let q=[1+rnd(2),rnd(3)-1,rnd(3)-1];fixture("bivariate "+t,2,Array.from({length:2},()=>bi(q,[rnd(7)-3,rnd(7)-3],rnd(5)-2)))}
let general=[{A:[[Z,Z],[Z,Z]],targets:[[Z,Z],[O,Z],[6n,Z]]},{A:[[2n,Z],[Z,3n]],targets:[[O,3n],[2n,O],[2n,3n]]},{A:[[2n,3n],[4n,6n]],targets:[[O,2n],[O,O],[2n,4n]]},{A:[[2n,0n,4n]],targets:[[O],[2n],[6n]]}].map(({A,targets})=>testContract(A,targets,null));
let summary={run:657,checks,fixtures:records.length,contracts:records.length*2,general:general.length,ops,coeffChecks,nativeChecks,modTrials,modAdmit,modOnly,rationalOnly,exactMiss,residueTuples,images,boundedTuples,boundedImages,differencePairs,collisionTests,minModMax,strictBit,crtChecks,zeroRank,controls:records[0].contracts.map(c=>({mode:c.mode,parity:c.targets.find(t=>t.b.at(-1)===O).trials.map(t=>[t.m,t.count]),minimumModulus:c.bound.chosen}))};
console.log(JSON.stringify(full?{summary,records,general}:summary,(_,v)=>typeof v==="bigint"?String(v):v));

