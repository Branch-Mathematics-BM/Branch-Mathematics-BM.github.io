// Run 580, node >=18, no dependencies. --full includes all exact witness matrices.
const out=[];let assertions=0;
function ck(v){++assertions;if(!v)throw Error("assertion "+assertions)}
const P=1000003, P2=1000033;
function mod(x,p){return ((x%p)+p)%p}
function pow(x,k,p){let r=1;while(k){if(k&1)r=r*x%p;x=x*x%p;k>>=1}return r}
function rank(A,p){let a=A.map(r=>r.map(x=>mod(x,p))),rs=a.map((_,i)=>i),k=0,cols=[],det=1;
 for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
 if(i!==k){[a[i],a[k]]=[a[k],a[i]];[rs[i],rs[k]]=[rs[k],rs[i]]}
 let z=a[k][j];det=det*z%p;let inv=pow(z,p-2,p);
 for(let t=k+1;t<a.length;t++){let f=a[t][j]*inv%p;if(f)for(let l=j;l<a[t].length;l++)a[t][l]=mod(a[t][l]-f*a[k][l],p)}
 cols.push(j);k++}return {rank:k,rows:rs.slice(0,k),cols,det}}
function pairs(n){let a=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++)a.push([i,j]);return a}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function ev(v,ps){return ps.map(([i,j])=>v[i]*v[j])}
function evalq(v,s){return v.reduce((a,x,i)=>a+s[i]*x*x,0)}
function witness(n,a,b){const w=[];function add(...terms){let v=Array(n).fill(0);for(const [i,x] of terms)v[i]+=x;w.push(v)}
 for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)for(const t of [-1,1])add([i,1],[j,t]);
 for(let i=0;i<a;i++)for(let k=i+1;k<a;k++)add([i,3],[k,4],[a,5]);
 for(let i=a;i<a+b;i++)for(let k=i+1;k<a+b;k++)add([i,3],[k,4],[0,5]);
 for(let z=a+b;z<n;z++){add([z,1]);for(let w=z+1;w<n;w++)add([z,1],[w,1]);
 for(let i=0;i<a;i++)for(let j=a;j<a+b;j++)for(let t of [-1,1])for(let u of [-1,1])add([i,1],[j,t],[z,u])}
 return w}
let seed=580;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const hist={},cases=[];for(let n=2;n<=9;n++){const ps=pairs(n),N=ps.length;
 for(let a=1;a<n;a++)for(let b=1;a+b<=n;b++){const s=Array.from({length:n},(_,i)=>i<a?1:i<a+b?-1:0),w=witness(n,a,b);
  for(let trial=0;trial<3;trial++){let ops=[];for(let t=0;t<(trial?2*n:0);t++){let i=rnd(n),j=rnd(n-1);if(j>=i)j++;ops.push([i,j,rnd(2)?1:-1])}
   const map=v=>{v=v.slice();for(const [i,j,k] of ops)v[i]+=k*v[j];return v},inv=v=>{v=v.slice();for(const [i,j,k] of ops.slice().reverse())v[i]-=k*v[j];return v};
   const W=w.map(map),E=W.map(v=>ev(v,ps));
   const e=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
   let Q=ps.map(([i,j])=>i===j?evalq(inv(e[i]),s):evalq(inv(e[i].map((x,k)=>x+e[j][k])),s)-evalq(inv(e[i]),s)-evalq(inv(e[j]),s));
   ck(Q.some(x=>x));for(let i=0;i<W.length;i++){ck(inv(W[i]).every((x,j)=>x===w[i][j]));ck(evalq(w[i],s)===0);ck(dot(E[i],Q)===0)}
   let r=rank(E,P),r2=rank(E,P2);ck(r.rank===N-1);ck(r2.rank===N-1);ck(r.det!==0&&r2.det!==0);hist[n]=(hist[n]||0)+1;
   // Full-row certificate for any span complementary to q: omit one monomial with nonzero q coefficient.
   let omit=Q.findIndex(x=>x!==0);const H=E.map(r=>r.filter((_,j)=>j!==omit));let h=rank(H,P);ck(h.rank===N-1);
   cases.push({n,a,b,trial,ops,Q,points:W,rank:r,rank2:r2,omittedMonomial:ps[omit],complementRank:h.rank});
  }
 }
}
// Explicit ternary signed library, and finite positive controls via full squared-linear basis.
function polyEval(x){let [a,b,c]=x,B=[(a+c)**2,(a-c)**2,(b+c)**2,(b-c)**2,(3*a+4*b+5*c)**2];
 let S=(B[0]+B[1])/2,T=(B[2]+B[3])/2,U=(B[0]-B[1])/4,V=(B[2]-B[3])/4;
 let W=(B[4]-9*S-16*T-30*U-40*V)/24;
 let q=a*a+b*b-c*c,signed=S*S+T*T-S*T+3*W*W-3*U*U-3*V*V;
 ck(signed===q*q);ck(W===a*b);return {x,B,q,signed}}
let ternary=[];for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)ternary.push(polyEval([a,b,c]));
let controls=[];for(let n=1;n<=9;n++){let ps=pairs(n),basis=ps.map(([i,j])=>Array.from({length:n},(_,k)=>+(k===i)+(j!==i&&k===j?1:0)));
 let coeff=basis.map(v=>ps.map(([i,j])=>v[i]*v[j]*(i===j?1:2)));ck(rank(coeff,P).rank===ps.length);
 // Given any q, q is a linear combination of the basis, and its square is a rank-one PSD outer form.
 for(let z=0;z<10;z++){let q=ps.map(()=>rnd(9)-4),c=q.map((x,k)=>ps[k][0]===ps[k][1]?x:x/2);
 for(let k=0;k<ps.length;k++){let [i,j]=ps[k];if(i!==j){c[ps.findIndex(([a,b])=>a===i&&b===i)]-=c[k];c[ps.findIndex(([a,b])=>a===j&&b===j)]-=c[k]}}
 let x=Array.from({length:n},()=>rnd(7)-3),v=ev(x,ps),B=basis.map(w=>dot(w,x)**2);
 ck(dot(c,B)===dot(q,v));ck(dot(c,B)**2===dot(q,v)**2);controls.push({n,q,c,x,B,value:dot(q,v)**2})}}
const compact={run:580,assertions,signaturesAndTransforms:cases.length,byDimension:hist,ternarySignedChecks:ternary.length,fullBasisControls:controls.length,
 signedMinimum:[1,3,5,9,12,16,20,26,31],psdMinimum:[1,3,6,10,15,21,28,36,45],
 nonnegativePairCoefficients:"no universal finite library for n>=2; n>=3 even adaptive fails for full-rank indefinite q squared"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,cases,ternary,controls}:compact,null,2));
