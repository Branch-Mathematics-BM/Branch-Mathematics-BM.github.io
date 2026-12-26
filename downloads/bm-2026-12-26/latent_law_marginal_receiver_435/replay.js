"use strict";
const ck=(v,m)=>{if(!v)throw Error(m)}, Z=n=>Array(n).fill(0n), dot=(x,y)=>x.reduce((v,a,i)=>v+a*y[i],0n), mv=(M,x)=>M.map(r=>dot(r,x)), tensor=(x,y)=>x.flatMap(a=>y.map(b=>a*b)), anti=(x,y)=>tensor(x,y).map((v,i)=>v-tensor(y,x)[i]), add=(a,b)=>a.map((x,i)=>x+b[i]);
const kron=(A,B)=>A.flatMap(r=>B.map(s=>tensor(r,s))), gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
let checks={systems:0,pairs:0,tensorSamplePairs:0,tensorBasisVectors:0,directWords:0,bivariateCoefficients:0,scalarCoefficients:0,supportRepresentatives:0,priorChecks:0,dichotomyChecks:0,dichotomyConstantAnswer:0,dichotomyProportionalLikelihood:0,dichotomyNeither:0,pointwiseEquivalent:0,priorEquivalent:0,strictGap:0};
let seed=43501;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
function basis(Ms,start){let B=[],E=[];function insert(v,w){let x=v.slice();for(let [p,e] of E)if(x[p]){let z=x[p],k=e[p];x=x.map((u,i)=>k*u-z*e[i]);let g=x.reduce(gcd,0n);if(g)x=x.map(u=>u/g)}let p=x.findIndex(u=>u!==0n);if(p<0)return;let g=x.reduce(gcd,0n);E.push([p,x.map(v=>v/g)]);B.push({v,w});}
 insert(start,[]);for(let k=0;k<B.length;k++)for(let j=0;j<Ms.length;j++)insert(mv(Ms[j],B[k].v),[j,...B[k].w]);return B;}
const mask=v=>v.reduce((m,x,i)=>m+(x>0n?1<<i:0),0);
function support(Ms,b){let S=[{m:mask(b),w:[]}],seen=new Set([mask(b)]);for(let k=0;k<S.length;k++)for(let j=0;j<Ms.length;j++){let m=Ms[j].reduce((a,r,i)=>a+(r.some((v,h)=>v>0n&&(S[k].m>>h&1))?1<<i:0),0);if(!seen.has(m)){seen.add(m);S.push({m,w:[j,...S[k].w]})}}return S;}
function products(Ms,w,v){for(let k=w.length-1;k>=0;k--)v=mv(Ms[w[k]],v);return v;}
function pword(AB,w,v){let P=[v];for(let k=w.length-1;k>=0;k--){let [A,B]=AB[w[k]],R=Array.from({length:P.length+1},()=>Z(v.length));for(let i=0;i<P.length;i++){R[i]=add(R[i],mv(A,P[i]));R[i+1]=add(R[i+1],mv(B,P[i]));}P=R;}return P;}
const matrices=(AB,t)=>AB.map(([A,B])=>A.map((r,i)=>r.map((v,j)=>t===null?B[i][j]:v+t*B[i][j])));
function words(k,L){let W=[[]],T=[[]];for(let i=1;i<=L;i++){T=T.flatMap(w=>Array.from({length:k},(_,j)=>[j,...w]));W.push(...T)}return W;}
function run(AB,a,b,X,tag){
 let n=a.length,L=n*n-1,grid=Array.from({length:L+1},(_,i)=>matrices(AB,BigInt(i+1))),Bs=[],start=anti(a,b);
 for(let i=0;i<grid.length;i++)for(let j=i;j<grid.length;j++){let B=basis(grid[i].map((M,k)=>kron(M,grid[j][k])),start);ck(B.every(x=>x.w.length<=L),"basis word length");checks.tensorSamplePairs++;checks.tensorBasisVectors+=B.length;Bs.push({i,j,B});}
 let modes=[matrices(AB,0n),matrices(AB,null),matrices(AB,1n)],S=modes.flatMap(M=>support(M,b).map(s=>{ck(mask(products(M,s.w,b))===s.m,"support direct");checks.supportRepresentatives++;return s}));
 let W=words(AB.length,L),P=W.map(w=>[pword(AB,w,a),pword(AB,w,b)]);
 let result={tag,n,L,samplePairs:Bs.length,maxBasisRank:Math.max(...Bs.map(z=>z.B.length)),pointwise:0,prior:0,gap:0};
 checks.systems++;
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){
 let x=X[i],y=X[j],r=anti(x,y);
 let via=Bs.every(({B})=>B.every(z=>dot(r,z.v)===0n)),pointvia=Bs.filter(z=>z.i===z.j).every(({B})=>B.every(z=>dot(r,z.v)===0n));
 let alldirect=true,pointdirect=true;
 for(let [A,B] of P){
  let ax=A.map(p=>dot(x,p)),ay=A.map(p=>dot(y,p)),bx=B.map(q=>dot(x,q)),by=B.map(q=>dot(y,q)),C=Z(A.length+B.length-1),wordAll=true;
  for(let u=0;u<A.length;u++)for(let v=0;v<B.length;v++){
   let k=ax[u]*by[v]-ay[u]*bx[v]-bx[u]*ay[v]+by[u]*ax[v];if(k!==0n){alldirect=false;wordAll=false;}
   C[u+v]+=k;checks.bivariateCoefficients++;
  }
  if(C.some(k=>k!==0n))pointdirect=false;
  else if(bx.some(v=>v!==0n)&&by.some(v=>v!==0n)){
   let proportional=(p,q)=>p.every((v,i)=>q.every((z,j)=>v*z===p[j]*q[i]));
   let constant=proportional(ax,bx),likelihood=proportional(bx,by);
   ck(wordAll===(constant||likelihood),"word dichotomy");
   checks.dichotomyChecks++;if(constant)checks.dichotomyConstantAnswer++;if(likelihood)checks.dichotomyProportionalLikelihood++;if(!constant&&!likelihood)checks.dichotomyNeither++;
  }
  checks.scalarCoefficients+=C.length;checks.directWords++;
 }
 ck(via===alldirect,"bivariate oracle");ck(pointvia===pointdirect,"pointwise oracle");
 let su=S.every(s=>!!(mask(x)&s.m)===!!(mask(y)&s.m)),point=pointvia&&su,all=via&&su;
 ck(!all||point,"subset");if(point){result.pointwise++;checks.pointwiseEquivalent++}if(all){result.prior++;checks.priorEquivalent++}if(point&&!all){result.gap++;checks.strictGap++}
 // Independent mixture oracle: rational theta k/d, same common scaling d^length.
 for(let k=0;k<10;k++){let d=8n,w=Array.from({length:1+rnd(L+4)},()=>rnd(AB.length)),fs=[0n,BigInt(rnd(9)),8n],weights=[1n,BigInt(1+rnd(5)),2n],av=Z(n),bv=Z(n);
  for(let h=0;h<fs.length;h++){let t=fs[h],M=AB.map(([A,B])=>A.map((row,i)=>row.map((v,j)=>(d-t)*v+t*B[i][j]))),u=products(M,w,a),v=products(M,w,b);av=add(av,u.map(z=>z*weights[h]));bv=add(bv,v.map(z=>z*weights[h]));}
  if(all)ck(dot(x,av)*dot(y,bv)===dot(y,av)*dot(x,bv)&&(dot(x,bv)>0n)===(dot(y,bv)>0n),"prior test");checks.priorChecks++;
 }
 if(tag==="latent"){ck(point&&!all,"latent boundary");let aa=add(products(modes[0],[0,0],a),products(modes[1],[0,0],a)),bb=add(products(modes[0],[0,0],b),products(modes[1],[0,0],b));result.halfPriorRatios=[x,y].map(z=>{let p=dot(z,aa),q=dot(z,bb),g=gcd(p,q);return [String(p/g),String(q/g)]});ck(JSON.stringify(result.halfPriorRatios)==='[["1","2"],["2","3"]]',"explicit ratios");}
 checks.pairs++;
 }
 return result;
}
const vec=(n,i)=>Array.from({length:n},(_,j)=>j===i?1n:0n);
// States x,y,selected,yes,no,sink. Common scaling 2 per transition.
const A=[[0,0,2,0,0,0],[0,0,1,0,0,1],[0,0,0,0,2,0],[0,0,0,2,0,0],[0,0,0,0,2,0],[0,0,0,0,0,2]].map(r=>r.map(BigInt));
const B=[[0,0,2,0,0,0],[0,0,2,0,0,0],[0,0,0,2,0,0],[0,0,0,2,0,0],[0,0,0,0,2,0],[0,0,0,0,0,2]].map(r=>r.map(BigInt));
let examples=[run([[A,B]],vec(6,3),[0n,0n,0n,1n,1n,0n],[vec(6,0),vec(6,1)],"latent")],aggregate={};
for(let k=0;k<144;k++){let n=2+k%2,syms=1+(k%3===0?1:0),AB=Array.from({length:syms},()=>Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},()=>BigInt(rnd(3)===0?1+rnd(3):0))))),b=Array.from({length:n},()=>BigInt(rnd(3))),a=b.map(v=>BigInt(rnd(Number(v)+1))),X=Array.from({length:n},(_,j)=>vec(n,j)).concat([Z(n),Array(n).fill(1n),Array(n).fill(2n)]),r=run(AB,a,b,X,"seeded"),v=aggregate[n]??={systems:0,pointwise:0,prior:0,gap:0};v.systems++;v.pointwise+=r.pointwise;v.prior+=r.prior;v.gap+=r.gap;}
console.log(JSON.stringify({checks,examples,aggregate},null,2));
