// Run 571. Node.js, no dependencies. --full emits all grouped inputs/results.
const full=process.argv.includes("--full"), rows=[], counts={};
function ck(b,k){if(!b)throw Error(k);counts[k]=(counts[k]||0)+1}
function C(n,r){let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return z}
function pop(a){let k=0;while(a){k+=a&1;a>>=1}return k}
function central(k){return C(k,Math.floor(k/2))}
function minK(n){let k=1;while(central(k)<n)k++;return k}
const sum=r=>r.reduce((a,b)=>a+b,0);
for(let k=0;k<=5;k++){let N=1<<k,anti=0,hist=Array(N+1).fill(0);
 function visit(start,S){anti++;hist[S.length]++;ck(S.reduce((a,s)=>a+1/C(k,pop(s)),0)<=1+1e-12,"LYM");for(let j=start;j<N;j++)if(S.every(i=>(i&j)!==i&&(i&j)!==j))visit(j+1,[...S,j])}
 visit(0,[]);let max=hist.findLastIndex(x=>x>0);ck(max===central(k),"Sperner sharp");ck(anti===[2,3,6,20,168,7581][k],"antichain count");
 if(k<=4){let ex=0;for(let f=0;f<2**N;f++){let a=[];for(let j=0;j<N;j++)if(f&(1<<j))a.push(j);if(a.every((v,i)=>a.slice(i+1).every(w=>(v&w)!==v&&(v&w)!==w)))ex++}ck(ex===anti,"all families crosscheck")}
 rows.push({kind:"antichains",k,anti,max,hist});}
function verify(A,B){let d=B.map(sum),D=A.map(r=>sum(r.map((x,z)=>x*d[z]))),N=A.map(r=>B[0].map((_,j)=>sum(r.map((x,z)=>x*B[z][j]))));ck(D.every(x=>x>0),"positive rows");
 for(let i=0;i<A.length;i++){ck(sum(N[i])===D[i],"normalized P");let a=A[i].map((x,z)=>x*d[z]);ck(sum(a)===D[i],"normalized encoder");
 for(let j=0;j<B[0].length;j++){let v=0;for(let z=0;z<d.length;z++){if(d[z]){ck(a[z]*B[z][j]%d[z]===0,"exact cancellation");v+=a[z]*B[z][j]/d[z]}}ck(v===N[i][j],"exact factor replay")}}
 ck(B.every((r,z)=>sum(r)===d[z]&&r.every(x=>x>=0)),"normalized decoder");return {N,D,d};}
for(let n=2;n<=100;n++){let k=minK(n),S=Array.from({length:1<<k},(_,i)=>i).filter(i=>pop(i)===Math.floor(k/2)).slice(0,n);
 let A=S.map(s=>Array.from({length:k},(_,i)=>+(!!(s&(1<<i))))),B=Array.from({length:k},(_,i)=>S.map(s=>+(!(s&(1<<i)))));
 let R=verify(A,B);ck(R.N.every((r,i)=>r.every((x,j)=>(x===0)===(i===j))),"support");rows.push({kind:"support",n,k,masks:S,...R})}
let seed=571;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let a=0;a<80;a++){let n=2+rand()%8,k=2+rand()%6,m=2+rand()%7;let A=Array.from({length:n},()=>Array.from({length:k},()=>rand()%8)),B=Array.from({length:k},()=>Array.from({length:m},()=>rand()%8));B[k-1].fill(0);for(let r of A)r[0]++;for(let i=0;i<k-1;i++)B[i][0]++;let R=verify(A,B);rows.push({kind:"normalization",A,B,...R})}
const mod=1009;function mp(x){return ((x%mod)+mod)%mod}function pow(x,n){let a=1;for(;n;n>>=1,x=mp(x*x))if(n&1)a=mp(a*x);return a}
function rank(M){M=M.map(r=>r.map(mp));let rk=0;for(let j=0;j<M[0].length&&rk<M.length;j++){let p=M.findIndex((r,i)=>i>=rk&&r[j]!==0);if(p<0)continue;[M[rk],M[p]]=[M[p],M[rk]];let inv=pow(M[rk][j],mod-2);for(let i=rk+1;i<M.length;i++){let c=mp(M[i][j]*inv);if(c)for(let t=j;t<M[i].length;t++)M[i][t]=mp(M[i][t]-c*M[rk][t])}rk++}return rk}
for(let n of [3,4,5,6,7,8,9,10,16,32,71,80])for(let rep=0;rep<3;rep++){let u=[];while(u.length<n){let v=(rand()%401)-200;if(!u.includes(v))u.push(v)}
 let D=u.map(x=>u.map(y=>(x-y)**2));let minor=2n*BigInt(D[0][1])*BigInt(D[1][2])*BigInt(D[2][0]);ck(minor>0n,"rank three minor");ck(D.every((r,i)=>r.every((d,j)=>d===u[i]**2-2*u[i]*u[j]+u[j]**2)),"rank three expansion");ck(rank(D)===3,"mod rank");
 let threshold=Math.ceil((n-1)/2),trials=[],ts=n<=16?Array.from({length:threshold},(_,i)=>i+1):[1,2,5,threshold];
 for(let t of ts){let exps=[];for(let a=0;a<=t;a++)for(let b=0;b<=t-a;b++)exps.push([a,b,t-a-b]);
 // Use full columns for small t; for the larger test use explicit polynomial-basis products from the same span.
 let H=t<=8?D.map(r=>exps.map(([a,b,c])=>mp(pow(mp(r[0]),a)*pow(mp(r[1]),b)*pow(mp(r[2]),c)))):u.map(x=>Array.from({length:2*t+1},(_,j)=>pow(mp(x),j)));
 let rk=rank(H);ck(rk===Math.min(n,2*t+1),"repeat rank");trials.push({t,rank:rk,columns:H[0].length,method:t<=8?"distance products":"equivalent monomial basis"})}
 let lower=minK(n),widthLo=Math.ceil(Math.log2(lower)),widthHi=Math.ceil(Math.log2(n));rows.push({kind:"distance",n,u,minor:String(minor),rank:3,lower,upper:n,widthLo,widthHi,repeat:trials,threshold});}
for(let n=2;n<=20;n++){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i!==j)));ck(rank(M)===n,"same support full rank");rows.push({kind:"sameSupportNumerical",n,rank:n,supportK:minK(n),width:Math.ceil(Math.log2(n))})}
let summary={run:571,groups:rows.length,assertions:counts,total:Object.values(counts).reduce((a,b)=>a+b,0),byKind:Object.fromEntries([...new Set(rows.map(r=>r.kind))].map(k=>[k,rows.filter(r=>r.kind===k).length])),witnesses:rows.filter(r=>r.kind==="distance"&&[4,7,8,71].includes(r.n)).filter((r,i,a)=>i===a.findIndex(q=>q.n===r.n)).map(({n,u,rank,lower,upper,widthLo,widthHi,threshold})=>({n,u,rank,lower,upper,widthLo,widthHi,threshold}))};
console.log(JSON.stringify(full?{...summary,rows}:summary));
