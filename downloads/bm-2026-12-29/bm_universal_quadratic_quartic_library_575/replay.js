// Run 575: shared quadratic Branch library, quartic pairwise receiver.
// Node.js; --full emits original library and rank diagnostics.
"use strict";
let checks=0,seed=575;const groups=[],P=1000003;
const chk=(p,m)=>{checks++;if(!p)throw Error(m)};
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function mons(n,d){if(n===1)return [[d]];return Array.from({length:d+1},(_,i)=>mons(n-1,d-i).map(v=>[i,...v])).flat()}
function algebra(n){let v=mons(n,2),w=mons(n,4),vi=new Map(v.map((a,i)=>[a.join(),i])),wi=new Map(w.map((a,i)=>[a.join(),i]));
 let map=v.map(a=>v.map(b=>wi.get(a.map((x,i)=>x+b[i]).join())));
 function mul(q,r){let a=Array(w.length).fill(0);for(let i=0;i<q.length;i++)if(q[i])for(let j=0;j<r.length;j++)if(r[j])a[map[i][j]]+=q[i]*r[j];return a}
 function unit(i,j){let e=Array(n).fill(0);e[i]++;e[j]++;let a=Array(v.length).fill(0);a[vi.get(e.join())]=1;return a}
 function diagonal(d){let a=Array(v.length).fill(0);for(let i=0;i<n;i++)if(d[i])a=a.map((x,j)=>x+d[i]*unit(i,i)[j]);return a}
 function base(){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push(unit(i,j));return a}
 function matrix(Q){let col=[];for(let i=0;i<Q.length;i++)for(let j=i;j<Q.length;j++)col.push(mul(Q[i],Q[j]));return w.map((_,i)=>col.map(c=>c[i]))}
 function shear(q,i,j,t){let out=Array(v.length).fill(0);for(let k=0;k<q.length;k++)if(q[k]){let a=v[k],m=a[i];for(let z=0;z<=m;z++){let b=a.slice();b[i]-=z;b[j]+=z;let bin=m===2&&z===1?2:1;out[vi.get(b.join())]+=q[k]*bin*t**z}}return out}
 return {n,v,w,unit,diagonal,base,matrix,shear};
}
const mod=x=>((x%P)+P)%P;
function inv(x){let a=mod(x),b=P,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}chk(a===1,"inverse");return mod(u)}
function rankMod(M){let A=M.map(r=>r.map(mod)),m=A.length,n=A[0].length,r=0,piv=[];
 for(let c=0;c<n&&r<m;c++){let j=r;while(j<m&&!A[j][c])j++;if(j===m)continue;[A[r],A[j]]=[A[j],A[r]];let iv=inv(A[r][c]);for(let k=c;k<n;k++)A[r][k]=mod(A[r][k]*iv);
 for(let i=r+1;i<m;i++){let t=A[i][c];if(t)for(let k=c;k<n;k++)A[i][k]=mod(A[i][k]-t*A[r][k]);}
 piv.push(c);r++;}return {rank:r,piv};}
function exactRank(M){let A=M.map(r=>r.map(BigInt)),m=A.length,n=A[0].length,r=0,prev=1n;
 for(let c=0;c<n&&r<m;c++){let j=r;while(j<m&&A[j][c]===0n)j++;if(j===m)continue;[A[r],A[j]]=[A[j],A[r]];let p=A[r][c];
 for(let i=r+1;i<m;i++){for(let k=c+1;k<n;k++){let s=p*A[i][k]-A[i][c]*A[r][k];if(s%prev!==0n)throw Error("Bareiss fraction");A[i][k]=s/prev;}A[i][c]=0n;}prev=p;r++;}
 return r;}
function hyper(A,l){let Q=A.base(),i=l.findIndex(v=>v!==0);for(let j=0;j<l.length;j++)if(j!==i){let d=Array(l.length).fill(0);d[i]=-l[j];d[j]=l[i];Q.push(A.diagonal(d));}return Q}
function pencil(A,l,t){let Q=A.base(),i=0,j=1;let d0=l[i]*l[j]*(t[j]-t[i]);chk(d0!==0,"pencil determinant");for(let k=2;k<l.length;k++){let d=Array(l.length).fill(0);d[k]=d0;d[i]=l[j]*l[k]*(t[k]-t[j]);d[j]=l[i]*l[k]*(t[i]-t[k]);chk(d.reduce((s,x,k)=>s+x*l[k],0)===0,"first normal");chk(d.reduce((s,x,k)=>s+x*l[k]*t[k],0)===0,"second normal");Q.push(A.diagonal(d));}return Q}
function transform(A,Q){let ops=[];for(let k=0;k<4;k++){let i=rand(A.n),j=(i+1+rand(A.n-1))%A.n,t=rand(2)?1:-1;Q=Q.map(q=>A.shear(q,i,j,t));ops.push([i,j,t]);}return {Q,ops}}
function audit(A,Q,expected,kind,params,exact=false){let M=A.matrix(Q),v=rankMod(M),e=exact?exactRank(M):null;chk(v.rank===expected,"rank "+kind+" "+JSON.stringify(params)+" actual "+v.rank+" exp "+expected);if(exact)chk(e===expected,"exact rank");let r={kind,n:A.n,params,Q,rank:v.rank,exactRank:e,expected,pivots:v.piv};groups.push(r);return r}
for(let n=2;n<=6;n++){let A=algebra(n);for(let r=1;r<=n;r++)for(let neg=0;neg<=r;neg++){
 let l=Array.from({length:n},(_,i)=>i<r?(i<neg?-1:1)*(i+1):0),expected=A.w.length-(r===1?n:r===2?2:0),Q=hyper(A,l);
 audit(A,Q,expected,"hyperplane",{l},n<=4);let tr=transform(A,Q);audit(A,tr.Q,expected,"hyperplane-shear",{l,ops:tr.ops},n<=3);
 }}
for(let n=3;n<=6;n++){let A=algebra(n);for(let it=0;it<12;it++){let l=Array.from({length:n},()=>1+rand(5)),t=Array.from({length:n},(_,i)=>3*i+rand(3));let Q=pencil(A,l,t),expected=n===3?9:n===4?34:A.w.length;
 // n=3 pencil: one diagonal direction yields one pure rank versus 3; all three odd sectors rank 2 instead of 3, so image 10? exact count 3 mixed+1 pure+3*2=10.
 if(n===3)expected=10;
 audit(A,Q,expected,"simple-pencil",{l,t},n<=4);let tr=transform(A,Q);audit(A,tr.Q,expected,"pencil-shear",{l,t,ops:tr.ops},n<=4);
 }}
// Arbitrary 8-dimensional libraries in 4 variables, not all diagonal-pencil examples.
let A=algebra(4);
for(let i=0;i<80;i++){let Q;do{Q=Array.from({length:8},()=>A.v.map(()=>rand(7)-3));}while(rankMod(Q).rank!==8);
 let M=A.matrix(Q),r=rankMod(M),e=i<12?exactRank(M):null;chk(r.rank<=34,"quaternary ceiling");if(e!==null)chk(e<=34&&e===r.rank,"exact quaternary ceiling");groups.push({kind:"arbitrary-8-library",Q,rank:r.rank,exactRank:e,pivots:r.piv});}
for(let n of [3,4]){let a=algebra(n),l=Array(n).fill(1),Q=hyper(a,l),r=audit(a,Q,a.w.length,"minimal-universal",{l},true);r.monomials=a.v;r.target=a.w;r.multiplication=a.matrix(Q);}
// Explicit pure-coefficient annihilator on an 8-library in R^4.
{let l=[1,1,1,1],t=[0,1,2,3],Q=pencil(A,l,t),M=A.matrix(Q),c=[-3,1,-1,3],dual=A.w.map(e=>{let i=e.indexOf(4);return i<0?0:c[i]});
 for(let j=0;j<M[0].length;j++)chk(M.reduce((s,row,i)=>s+row[j]*dual[i],0)===0,"dual witness");chk(dual.some(x=>x!==0),"nonzero");groups.push({kind:"explicit-dual",n:4,Q,dual,monomials:A.w,rank:34,exactRank:exactRank(M)});}
const summary={run:575,groups:groups.length,checks,counts:groups.reduce((a,b)=>(a[b.kind]=(a[b.kind]||0)+1,a),{}),arbitraryRanks:groups.filter(x=>x.kind==="arbitrary-8-library").reduce((a,b)=>(a[b.rank]=(a[b.rank]||0)+1,a),{}),exactChecks:groups.filter(x=>x.exactRank!==null).length};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,groups}:summary));
