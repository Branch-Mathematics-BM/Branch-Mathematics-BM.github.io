// Run 515: exact dimensional quotient, typed polynomial and scaling replay.
const full=process.argv.includes("--full"),rows=[],count={matrices:0,rank:0,kernel:0,orbit:0,primePairs:0,rescales:0,output:0,outputScale:0,poly:0,polyEval:0};
let feasible=0,infeasible=0,polyPass=0,polyFail=0,zero=0,rankCounts={};
const ok=(b,m)=>{if(!b)throw Error(m)},emit=x=>{if(full)rows.push(x)};
const rg=n=>Array.from({length:n},(_,i)=>i),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),tr=A=>rg(A[0].length).map(j=>A.map(r=>r[j]));
function* words(a,n){if(!n){yield [];return}for(let w of words(a,n-1))for(let x of a)yield [...w,x]}
function* comb(n,k,i=0,a=[]){if(!k){yield a;return}for(let j=i;j<=n-k;j++)yield*comb(n,k-1,j+1,[...a,j])}
function det(M){if(!M.length)return 1;return M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0)}
function rank(A){for(let k=Math.min(A.length,A[0].length);k>0;k--)for(let I of comb(A.length,k))for(let J of comb(A[0].length,k))if(det(I.map(i=>J.map(j=>A[i][j])))!==0)return k;return 0}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function rat(a,b=1){if(b<0){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function sub(a,b){return rat(a[0]*b[1]-a[1]*b[0],a[1]*b[1])}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0])}
function rref(A,col=A[0].length){let M=A.map(r=>r.map(x=>rat(x))),p=[],i=0;for(let j=0;j<col&&i<M.length;j++){let k=M.findIndex((r,k)=>k>=i&&r[j][0]);if(k<0)continue;[M[i],M[k]]=[M[k],M[i]];let x=M[i][j];M[i]=M[i].map(z=>div(z,x));for(let l=0;l<M.length;l++)if(l!==i){let v=M[l][j];M[l]=M[l].map((z,m)=>sub(z,mul(v,M[i][m])))}p.push(j);i++}return [M,p]}
function integral(v){let den=v.reduce((a,b)=>a*b[1]/gcd(a,b[1]),1);return [v.map(x=>x[0]*(den/x[1])),den]}
function kernel(D){let [M,p]=rref(D),n=D[0].length;return [p,rg(n).filter(j=>!p.includes(j)).map(j=>{let v=rg(n).map(i=>rat(+(i===j)));p.forEach((i,k)=>v[i]=rat(-M[k][j][0],M[k][j][1]));return integral(v)[0]})]}
function solve(D,y){let n=D[0].length,[M,p]=rref(D.map((r,i)=>[...r,y[i]]),n);if(M.some(r=>r.slice(0,n).every(x=>!x[0])&&r[n][0]))return null;let v=rg(n).map(()=>rat(0));p.forEach((j,i)=>v[j]=M[i][n]);return integral(v)}
let seed=515;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let Ds=[...words([-1,0,1],6)].map(w=>[w.slice(0,3),w.slice(3)]);
for(let i=0;i<256;i++){let D=rg(3).map(()=>rg(4).map(()=>rnd()%5-2));if(i%4===0)D[2]=D[0].map((x,j)=>x-D[1][j]);Ds.push(D)}
for(let D of Ds){
 let k=D.length,n=D[0].length,[p,V]=kernel(D),r=rank(D);ok(r===p.length&&V.length===n-r,"rank/nullity");count.matrices++;count.rank++;rankCounts[r]=(rankCounts[r]??0)+1;
 if(V.length)ok(rank(V)===V.length,"kernel independent");
 for(let v of V){ok(D.every(a=>dot(a,v)===0),"kernel");count.kernel++}
 let T=[...words([-2,-1,0,1,2],n)].filter((_,i)=>n===3||i%7===0),accepted=0;
 for(let d of T){let a=V.every(v=>dot(v,d)===0),b=rank([...D,d])===r;ok(a===b,"orbit");if(a)accepted++;count.orbit++}
 // Two-prime log coordinates. Since rational powers of distinct primes are independent, test each exponent using row rank.
 for(let j=0;j<24;j++){
  let a=rg(n).map(()=>rnd()%5-2),b=rg(n).map(()=>rnd()%5-2),u=rg(k).map(()=>rnd()%5-2),v=rg(k).map(()=>rnd()%5-2);
  let A=a.map((z,i)=>z+dot(tr(D)[i],u)),B=b.map((z,i)=>z+dot(tr(D)[i],v));
  let sa=V.map(x=>[dot(x,a),dot(x,b)]),sb=V.map(x=>[dot(x,A),dot(x,B)]);ok(JSON.stringify(sa)===JSON.stringify(sb),"actual rescale");count.rescales++;
  let c=rg(n).map(()=>rnd()%5-2),d=rg(n).map(()=>rnd()%5-2);
  if(j%3===0){c=A;d=B}
  let dc=c.map((z,i)=>z-a[i]),dd=d.map((z,i)=>z-b[i]),same=V.every(x=>dot(x,dc)===0&&dot(x,dd)===0);
  ok(same===(rank([...D,dc])===r&&rank([...D,dd])===r),"prime orbit");count.primePairs++;
  emit({kind:"prime",D,a,b,c,d,receipt:sa,same});
 }
 for(let y of words([-2,-1,0,1,2],k)){
  let s=solve(D,y),f=rank(D.map((a,i)=>[...a,y[i]]))===r;ok(!!s===f,"output feasibility");count.output++;
  if(s){feasible++;let [a,q]=s;ok(D.every((v,i)=>dot(v,a)===q*y[i]),"output exponents");
   for(let u of words([-1,1],k)){let x=tr(D).map(v=>dot(v,u));ok(dot(a,x)===q*dot(y,u),"powered equivariance");count.outputScale++}
  }else infeasible++;
  emit({kind:"output",D,y,exponents:s});
 }
 emit({kind:"matrix",D,rank:r,kernel:V,orbitFixtures:T.length,accepted});
}
// Polynomial over 2 positive variables, degree <=2, dimensionless coefficients.
// Scale each base by 2. Compare direct polynomial evaluations after rescale, cleared by 2^8.
let mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],coeffs=[...words([-1,0,1],6)];
function pow2(z){ok(z>=0,"nonnegative shift");return 2**z}
for(let w of words([-1,0,1],4)){
 let D=[w.slice(0,2),w.slice(2)],weights=mons.map(a=>D.map(r=>dot(r,a)));
 for(let i=0;i<coeffs.length;i++){
  let c=coeffs[i],y=i%3===0?weights[i%6]:[i%5-2,Math.floor(i/5)%5-2],isZero=c.every(x=>!x),gate=c.every((x,j)=>!x||weights[j].every((z,k)=>z===y[k])),literal=true;
  for(let l=0;l<2;l++)for(let x of [1,2,3])for(let z of [1,2,3]){
   let vals=mons.map(([a,b])=>x**a*z**b),lhs=c.reduce((s,v,j)=>s+v*vals[j]*pow2(8+weights[j][l]),0),rhs=c.reduce((s,v,j)=>s+v*vals[j],0)*pow2(8+y[l]);if(lhs!==rhs)literal=false;count.polyEval++;
  }
  ok(gate===literal,"polynomial grading");count.poly++;if(gate)polyPass++;else polyFail++;if(isZero)zero++;
  emit({kind:"poly",D,c,y,gate});
 }
}
console.log(JSON.stringify({run:515,count,rankCounts,feasible,infeasible,polyPass,polyFail,zero,...(full?{rows}:{})}));
