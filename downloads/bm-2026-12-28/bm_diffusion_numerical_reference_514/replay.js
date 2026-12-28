// Run 514: exact weighted diffusion and numerical receivers; node replay.js --full.
const full=process.argv.includes("--full"), rows=[], counts={networks:0,steps:0,psdMinors:0,positivity:0,conservation:0,implicit:0,edge:0,partitions:0,partitionPairs:0,closure:0,uniformization:0,uniformPower:0,stepClosure:0};
let positive=0,stable=0,stableNonpositive=0,unstable=0,closed=0,nonclosed=0,strictCapacity=0;
function ok(a,b){if(!a)throw Error(b)}
function emit(x){if(full)rows.push(x)}
const range=n=>Array.from({length:n},(_,i)=>i);
const mat=(n,m,f)=>range(n).map(i=>range(m).map(j=>f(i,j)));
const sum=a=>a.reduce((x,y)=>x+y,0n);
const mul=(A,B)=>mat(A.length,B[0].length,(i,j)=>sum(A[i].map((x,k)=>x*B[k][j])));
const tr=A=>mat(A[0].length,A.length,(i,j)=>A[j][i]);
const eye=n=>mat(n,n,(i,j)=>BigInt(i===j));
const eq=(a,b)=>JSON.stringify(a,(_,x)=>typeof x==="bigint"?String(x):x)===JSON.stringify(b,(_,x)=>typeof x==="bigint"?String(x):x);
const jmat=A=>A.map(x=>x.map(String));
function det(A){let n=A.length;if(n===0)return 1n;if(n===1)return A[0][0];return sum(A[0].map((v,j)=>v*BigInt(j%2?-1:1)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
function psd(A){let n=A.length,mins=[];for(let mask=1;mask<(1<<n);mask++){let I=range(n).filter(i=>(mask>>i)&1);mins.push(det(I.map(i=>I.map(j=>A[i][j]))));counts.psdMinors++}return mins.every(x=>x>=0n)}
function adj(A){let n=A.length;return mat(n,n,(i,j)=>BigInt((i+j)%2?-1:1)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i))))}
function* words(a,n){if(!n){yield [];return}for(let w of words(a,n-1))for(let x of a)yield [...w,x]}
function* partitions(n){function* go(a){if(a.length===n){yield a;return}for(let i=0;i<=Math.max(...a)+1;i++)yield*go([...a,i])}yield*go([0])}
function fixtures(n){let m=n*(n-1)/2;return n<4?[...words([0,1,2],m)]:[...words([0,1],m),...[...words([0,1,2],m)].filter((w,i)=>i%17===0&&w.includes(2))]}
let steps=[[0,1],[1,8],[1,4],[1,2],[3,5],[1,1],[2,1],[4,1]];
for(let n=2;n<=4;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let w of fixtures(n))for(let c0 of words([1,2],n)){
  let c=c0.map(BigInt),D=c.reduce((a,b)=>a*b,1n),W=mat(n,n,()=>0n);
  edges.forEach(([i,j],k)=>W[i][j]=W[j][i]=BigInt(w[k]));
  let deg=W.map(sum),L=mat(n,n,(i,j)=>i===j?deg[i]:-W[i][j]),C=mat(n,n,(i,j)=>i===j?c[i]:0n);
  // B = D C^-1 L (integer). Native edge flow gives independent reference.
  let B=mat(n,n,(i,j)=>(D/c[i])*L[i][j]);
  ok(B.every(r=>sum(r)===0n)&&range(n).every(j=>sum(range(n).map(i=>c[i]*B[i][j]))===0n),"generator");
  counts.networks++;
  for(let x0 of words([0,1],n)){
   let x=x0.map(BigInt), flow=range(n).map(()=>0n),energy=0n;
   edges.forEach(([i,j],k)=>{let f=BigInt(w[k])*(x[j]-x[i]);flow[i]+=f;flow[j]-=f;energy+=BigInt(w[k])*(x[j]-x[i])**2n});
   ok(eq(flow,range(n).map(i=>-sum(L[i].map((v,j)=>v*x[j])))),"edge flow");
   ok(sum(flow.map((f,i)=>x[i]*f))===-energy,"energy");counts.edge++;
  }
  let d=deg.reduce((a,b,i)=>{let z=deg[i]*(D/c[i]);return z>a?z:a},0n);
  if(d){let P=mat(n,n,(i,j)=>d*BigInt(i===j)-B[i][j]);ok(P.every(r=>r.every(x=>x>=0n)&&sum(r)===d),"uniform stochastic");ok(range(n).every(j=>sum(range(n).map(i=>c[i]*P[i][j]))===d*c[j]),"uniform conservation");counts.uniformization++;
   let M=eye(n),den=1n;for(let k=1;k<=4;k++){M=mul(M,P);den*=d;ok(M.every(r=>r.every(x=>x>=0n)&&sum(r)===den),"uniform powers");counts.uniformPower++}
  }
  let H0=mat(n,n,(i,j)=>2n*C[i][j]+L[i][j]),U0=mul(adj(H0),mat(n,n,(i,j)=>2n*C[i][j]));
  let E0=mat(n,n,(i,j)=>2n*D*BigInt(i===j)-B[i][j]);
  for(let g of partitions(n)){
   let m=Math.max(...g)+1,cap=range(m).map(k=>sum(c.filter((_,i)=>g[i]===k))),R=mat(m,n,(k,i)=>g[i]===k?c[i]:0n),RB=mul(R,B);
   let closedRate=true, literal=true, witness=null;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j]){
    for(let k=0;k<m;k++)if(k!==g[i]){
     let si=sum(W[i].filter((_,l)=>g[l]===k)),sj=sum(W[j].filter((_,l)=>g[l]===k));
     if(si*c[j]!==sj*c[i])closedRate=false;
    }
    for(let k=0;k<m;k++){if(RB[k][i]*c[j]!==RB[k][j]*c[i]){literal=false;if(!witness)witness=[i,j,k,String(RB[k][i]*c[j]-RB[k][j]*c[i])]}counts.partitionPairs++}
   }
   ok(closedRate===literal,"partition iff");counts.partitions++;
   for(let M of [E0,U0]){let RM=mul(R,M),test=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(g[i]===g[j])for(let k=0;k<m;k++)if(RM[k][i]*c[j]!==RM[k][j]*c[i])test=false;ok(test===literal,"nonzero step closure");counts.stepClosure++}
   if(literal){
    closed++;let coarse=mat(m,m,(k,l)=>sum(W.flatMap((r,i)=>g[i]===k?r.filter((_,j)=>g[j]===l):[])));
    // Coarse L and exact intertwining on average (fraction-free).
    for(let k=0;k<m;k++)for(let j=0;j<n;j++){let l=g[j],q=k===l?sum(coarse[k].filter((_,z)=>z!==k)):-coarse[k][l];
     ok(RB[k][j]*cap[l]===D*q*c[j],"coarse generator");counts.closure++}
   }else nonclosed++;
   emit({kind:"partition",n,w,c:c0,g,closed:literal,witness});
  }
  for(let [p0,q0] of steps){
   let p=BigInt(p0),q=BigInt(q0),s=q*D,E=mat(n,n,(i,j)=>s*BigInt(i===j)-p*B[i][j]);
   let predPos=range(n).every(i=>p*deg[i]<=q*c[i]),actualPos=E.every(r=>r.every(x=>x>=0n));
   ok(predPos===actualPos,"explicit positive");counts.positivity++;if(actualPos)positive++;
   ok(range(n).every(j=>sum(range(n).map(i=>c[i]*E[i][j]))===s*c[j]),"explicit mass");counts.conservation++;
   let K=mat(n,n,(i,j)=>2n*q*C[i][j]-p*L[i][j]),ETE=mul(mul(tr(E),C),E),Q=mat(n,n,(i,j)=>s*s*C[i][j]-ETE[i][j]);
   let predStable=psd(K), actualStable=psd(Q);ok(predStable===actualStable,"spectral gate");
   if(actualStable){stable++;if(!actualPos)stableNonpositive++}else unstable++;
   if(c0.some(x=>x!==c0[0])&&actualPos!==deg.every(x=>p*x<=q))strictCapacity++;
   // Backward Euler: (q C+p L) y=q C x. Verify adjugate independently by matrix product.
   let H=mat(n,n,(i,j)=>q*C[i][j]+p*L[i][j]),den=det(H);ok(den>0n,"implicit SPD");
   let U=mul(adj(H),mat(n,n,(i,j)=>q*C[i][j]));
   let HU=mul(H,U);
   ok(eq(HU,mat(n,n,(i,j)=>den*q*C[i][j])),"implicit equation");
   ok(U.every(r=>r.every(x=>x>=0n)&&sum(r)===den),"implicit positivity");
   ok(range(n).every(j=>sum(range(n).map(i=>c[i]*U[i][j]))===den*c[j]),"implicit conservation");
   let UTCU=mul(mul(tr(U),C),U);ok(psd(mat(n,n,(i,j)=>den*den*C[i][j]-UTCU[i][j])),"implicit contraction");
   counts.implicit++;counts.steps++;
   emit({kind:"step",n,w,c:c0,h:[p0,q0],explicit:{den:String(s),numer:jmat(E),positive:actualPos,stable:actualStable},implicit:{den:String(den),numer:jmat(U)}});
  }
 }
}
console.log(JSON.stringify({run:514,counts,summary:{positive,stable,stableNonpositive,unstable,closed,nonclosed,strictCapacity},...(full?{rows}:{})}));
