"use strict";
const full=process.argv.includes("--full"),rows=[]; const put=x=>{if(full)rows.push(x)},assert=(x,m)=>{if(!x)throw Error(m)};
let seed=930512;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),str=a=>a[0]+"/"+a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];const zero=Q(0);
const sum=a=>a.reduce(add,zero),qdot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),rm=(r,M)=>M[0].map((_,j)=>r.reduce((v,x,i)=>v+x*M[i][j],0)),mv=(M,p)=>M.map(r=>dot(r,p));
function rank(A){if(!A.length)return 0;const a=A.map(r=>r.map(BigInt));let p=0;for(let j=0;j<a[0].length&&p<a.length;j++){let i=p;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[p],a[i]]=[a[i],a[p]];for(let k=p+1;k<a.length;k++)if(a[k][j]){let x=a[p][j],y=a[k][j];for(let l=j;l<a[0].length;l++)a[k][l]=x*a[k][l]-y*a[p][l];let g=0n;for(let l=j;l<a[0].length;l++)g=gcd(g,a[k][l]);if(g>1n)for(let l=j;l<a[0].length;l++)a[k][l]/=g;}p++;}return p}
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*BigInt(A[0][j])*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function rankByMinors(A,n){let basis=[];for(const r of A){let next=[...basis,r],d=next.length,G=next.map(a=>next.map(b=>a.reduce((s,v,i)=>s+BigInt(v)*BigInt(b[i]),0n)));const determinant=(B)=>{if(!B.length)return 1n;let s=0n;for(let j=0;j<B.length;j++)s+=(j%2?-1n:1n)*B[0][j]*determinant(B.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s};if(d<=n&&determinant(G)>0n)basis.push(r);if(basis.length===n)return n;}return basis.length}
function close(C,M){let R=[];const ins=r=>{if(rank([...R,r])>R.length){R.push(r);return true}return false};C.forEach(ins);const history=[R.length];for(;;){let K=[...R];for(const r of K)for(const a of M)ins(rm(r,a));history.push(R.length);if(R.length===K.length)break}return {R,history}}
function coordinates(R,r){let I=[];for(let j=0;j<r.length;j++){let K=[...I,j],A=R.map(v=>K.map(i=>v[i]));if(rank(A)>I.length)I.push(j)}const A=I.map(i=>R.map(v=>v[i])),den=det(A),co=R.map((_,j)=>Q(det(A.map((row,i)=>row.map((v,k)=>k===j?r[I[i]]:v))),den));assert(R[0].every((_,k)=>eq(sum(co.map((c,i)=>mul(c,Q(R[i][k])))),Q(r[k]))),"factor");return co}
function classes(sig){const map=new Map();return sig.map(x=>{const k=JSON.stringify(x);if(!map.has(k))map.set(k,map.size);return map.get(k)})}
function refinement(C,M,n){let P=classes(Array.from({length:n},(_,i)=>C.map(r=>r[i])));for(;;){let k=Math.max(...P)+1,N=classes(P.map((v,i)=>[v,...M.flatMap(A=>Array.from({length:k},(_,j)=>A.reduce((s,r,l)=>s+(P[l]===j?r[i]:0),0)))]));if(N.every((v,i)=>v===P[i]))return P;P=N}}
function stable(P,M){const k=Math.max(...P)+1;for(const A of M)for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(P[i]===P[j])for(let c=0;c<k;c++){let a=0,b=0;for(let l=0;l<P.length;l++)if(P[l]===c){a+=A[l][i];b+=A[l][j]}if(a!==b)return false}return true}
let st={models:0,rankSum:0,reducedRank:0,affineFreeDimensions:0,wordRows:0,factorRows:0,probabilityChecks:0,zeroLikelihood:0,nonzeroLikelihood:0,partitionChecks:0,predictiveNotLumpable:0,beliefMassChecks:0,normalizationChecks:0,ratioContracts:0,nonconstantRatio:0,constantOrUndefined:0,ratioPass:0,ratioFail:0,ratioGridPairs:0,ratioGuardOnly:0,basicProbability:0,covarianceChecks:0,nativePathChecks:0,branchNormalizationChecks:0,ratioStatusMixedPass:0,ratioStatusMixedFail:0,minRatioZero:0,minRatioOne:0,minRatioTwo:0};
function analyse(name,n,D,M,C){
 let {R,history}=close(C,M);
 let L=[...C],front=[...C];for(let k=1;k<=n-1;k++){front=front.flatMap(r=>M.map(A=>rm(r,A)));L.push(...front)}
 assert(rankByMinors(L,n)===R.length,"native literal word rank");st.wordRows+=L.length;st.models++;st.rankSum+=R.length;st.affineFreeDimensions+=R.length-1;if(R.length<n)st.reducedRank++;
 let F=M.map(A=>R.map(r=>coordinates(R,rm(r,A)))),E=C.map(r=>coordinates(R,r));st.factorRows+=M.length*R.length+C.length;
 const pred=classes(Array.from({length:n},(_,i)=>R.map(r=>r[i]))),part=refinement(C,M,n),lump=stable(pred,M);assert(stable(part,M),"stable partition");for(let i=0;i<n;i++)for(let j=0;j<i;j++){assert(pred[i]===pred[j]===L.every(r=>r[i]===r[j]),"predictive equivalence");if(part[i]===part[j])assert(pred[i]===pred[j],"partition refinement");st.partitionChecks++}if(!lump)st.predictiveNotLumpable++;
 let checks=[];
 for(let c=0;c<4;c++){
 let p=Array.from({length:n},()=>rnd(4));if(!p.some(Boolean))p[0]=1;let x=p,receipt=R.map(r=>Q(dot(r,p))),word=[];let denom=p.reduce((a,b)=>a+b,0);
 for(let t=0;t<7;t++){
 if(t<=3){
 let paths=Array(n).fill(0);
 function walk(i,k,weight){if(k===word.length){paths[i]+=weight;return}for(let j=0;j<n;j++){let v=M[word[k]][j][i];if(v)walk(j,k+1,weight*v);}}
 for(let i=0;i<n;i++)if(p[i])walk(i,0,p[i]);
 assert(paths.every((v,i)=>v===x[i]),"literal hidden paths");st.nativePathChecks++;
 }
 for(let act=0;act<M.length/2;act++){let z=mv(M[2*act],x).reduce((a,b)=>a+b,0)+mv(M[2*act+1],x).reduce((a,b)=>a+b,0);assert(z===D*x.reduce((a,b)=>a+b,0),"branch weights");st.branchNormalizationChecks++}
 const masses=C.map(r=>dot(r,x)),recovered=E.map(row=>qdot(row,receipt));assert(recovered.every((v,i)=>eq(v,Q(masses[i]))),"receiver output");st.beliefMassChecks+=masses.length;
 const l=masses[0], conditional=l?masses.slice(1).map(v=>str(Q(v,l))):null;
 assert(l>=0&&l<=denom,"word probability");st.probabilityChecks++;if(l===0)st.zeroLikelihood++;else {st.nonzeroLikelihood++;let norm=receipt.map(v=>div(v,Q(l)));assert(eq(qdot(E[0],norm),Q(1)),"normalized likelihood");for(let i=1;i<C.length;i++)assert(eq(qdot(E[i],norm),Q(masses[i],l)),"normalized output");st.normalizationChecks++}
 checks.push({priorNumerators:p,word:[...word],denom,likelihoodNumerator:l,masses,conditional});
 let a=rnd(M.length);word.push(a);x=mv(M[a],x);receipt=F[a].map(row=>qdot(row,receipt));denom*=D;
 }
 }
 put({lane:"stochastic",name,n,D,M,C,R,history,rank:R.length,literalRowCount:L.length,predictiveClasses:pred,lumpable: lump,stablePartition:part,F:F.map(A=>A.map(r=>r.map(str))),E:E.map(r=>r.map(str)),checks});
 return {R,pred,part,lump};
}
for(let k=0;k<420;k++){
 let n=2+rnd(4),a=1+rnd(2),D=4,M=Array.from({length:2*a},()=>Array.from({length:n},()=>Array(n).fill(0)));
 for(let j=0;j<n;j++)for(let act=0;act<a;act++)for(let q=0;q<D;q++){
 let o=k%5===0?0:k%5===1?(j%2):rnd(2),i=k%5===2?j:rnd(n);M[2*act+o][i][j]++;
 }
 let C=[Array(n).fill(1)];if(k%3===0)C.push(Array.from({length:n},()=>rnd(2)));
 for(let act=0;act<a;act++)for(let j=0;j<n;j++)assert(M[2*act].reduce((s,r)=>s+r[j],0)+M[2*act+1].reduce((s,r)=>s+r[j],0)===D,"probability columns");
 analyse("fixture-"+k,n,D,M,C);
}
// s,t,u,v,w: s emits0 to w, t emits0 to u/v equiprobable; w emits0 to u or 1 to v; u,v absorbing emit0/1.
let N=5,D=2,M=[0,1].map(()=>Array.from({length:N},()=>Array(N).fill(0)));
M[0][4][0]=2;M[0][2][1]=1;M[0][3][1]=1;M[0][2][2]=2;M[1][3][3]=2;M[0][2][4]=1;M[1][3][4]=1;
const ex=analyse("predictive-not-lumpable",N,D,M,[Array(N).fill(1)]);assert(ex.pred[0]===ex.pred[1]&&!ex.lump&&ex.part[0]!==ex.part[1],"strict counterexample");
// finite probability moments on 4 joint outcomes of two binary measurements.
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++){
 const n=a+b+c+d;if(!n)continue;const px=Q(c+d,n),py=Q(b+d,n),pBoth=Q(d,n),pUnion=Q(b+c+d,n),ex2=px;
 assert(eq(add(sub(add(px,py),pBoth),zero),pUnion),"inclusion-exclusion");const variance=sub(ex2,mul(px,px)),cov=sub(pBoth,mul(px,py));
 const directVar=sum([a,b,c,d].map((v,i)=>mul(Q(v,n),mul(sub(Q(i>=2?1:0),px),sub(Q(i>=2?1:0),px)))));
 const directCov=sum([a,b,c,d].map((v,i)=>mul(Q(v,n),mul(sub(Q(i>=2?1:0),px),sub(Q(i%2),py)))));
 assert(eq(variance,directVar)&&eq(cov,directCov),"moments");if(b+d){let pXgivenY=Q(d,b+d);assert(eq(mul(pXgivenY,py),pBoth),"Bayes joint");}if(c+d){let pYgivenX=Q(d,c+d);assert(eq(mul(pYgivenX,px),pBoth),"Bayes reverse")}let total=add(b+d?mul(Q(d,b+d),py):zero,a+c?mul(Q(c,a+c),sub(Q(1),py)):zero);assert(eq(total,px),"total probability");st.basicProbability++;st.covarianceChecks++;put({lane:"native-probability",counts:[a,b,c,d],px:str(px),py:str(py),both:str(pBoth),union:str(pUnion),variance:str(variance),covariance:str(cov),xGivenY:b+d?str(Q(d,b+d)):null});
}
// single affine coordinate on the 3-state simplex. Denominator l≥0, 0≤c≤l.
const vs=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)vs.push([i,j,k]);
const beliefs=[];for(let i=0;i<=12;i++)for(let j=0;j<=12-i;j++)beliefs.push([i,j,12-i-j]);
for(let a=0;a<=2;a++)for(let b=0;b<=2;b++)for(let d=0;d<=2;d++){const l=[a,b,d];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=d;k++){const c=[i,j,k],nonconstant=rank([l,c])===2;let min=nonconstant?rank([[1,1,1],l,c])-1:l.some(Boolean)&&l.some(v=>v===0)?1:0;if(min===0)st.minRatioZero++;else if(min===1)st.minRatioOne++;else st.minRatioTwo++;
 for(const A of vs){
 const constantA=A.every(v=>v===A[0]),H=constantA?[[1,-1,0],[1,0,-1]]:[[A[1]-A[2],A[2]-A[0],A[0]-A[1]]];let pass;
 if(nonconstant){pass=H.every(h=>dot(c,h)===0&&dot(l,h)===0);st.nonconstantRatio++;}
 else {st.constantOrUndefined++;let S=l.map((v,i)=>v?i:-1).filter(i=>i>=0);if(S.length===0||S.length===3)pass=true;else {st.ratioGuardOnly++;pass=!constantA&&!H.some(h=>{let x=S.map(i=>h[i]);return (x.every(v=>v>=0)&&x.some(v=>v>0))||(x.every(v=>v<=0)&&x.some(v=>v<0))});}}
 const seen=new Map();let witness=null,comp=0;for(const p of beliefs){let key=dot(A,p),L=dot(l,p),C=dot(c,p);if(seen.has(key)){let z=seen.get(key);comp++;if((L===0)!==(z.L===0)||(L&&z.L&&C*z.L!==z.C*L)){if(!witness)witness={p,q:z.p,L,C,Lq:z.L,Cq:z.C};}}else seen.set(key,{p,L,C})}
 assert(pass===!witness,"ratio grid gate "+JSON.stringify({l,c,A,pass,witness,H}));if(!nonconstant&&l.some(Boolean)&&l.some(v=>v===0)){if(pass)st.ratioStatusMixedPass++;else st.ratioStatusMixedFail++}st.ratioContracts++;st.ratioGridPairs+=comp;if(pass)st.ratioPass++;else st.ratioFail++;
 put({lane:"conditional-receipt",l,c,A,H,nonconstant,pass,witness});
 }}
}
const report={research:"BM exact finite stochastic receiver and conditional ratio",checks:st};console.log(JSON.stringify(full?{report,rows}:report,null,full?0:2));

