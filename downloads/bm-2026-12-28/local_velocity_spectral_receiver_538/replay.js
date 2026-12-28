// Run 538: exact rational local Doppler receiver and completion geometry
const full=process.argv.includes("--full"), stats={contracts:0,rank:[0,0,0,0,0],valid:0,rejected:0,linearInconsistent:0,nonpositive:0,unitRejected:0,unique:0,two:0,continuum:0,gramChecks:0,independentProjection:0,rankTwoFormula:0,truthChecks:0,calibrationChecks:0,supportChecks:0,rankOneChecks:0,extraRowChecks:0,numericChecks:0,maxNumericError:0};
const assert=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],sign=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sign(sub(a,b)),sq=a=>mul(a,a),num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
const sum=a=>a.reduce(add,Z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),M=(a,b)=>sub(mul(a[0],b[0]),dot(a.slice(1),b.slice(1))),scale=(a,s)=>a.map(x=>mul(x,s)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>plus(a,scale(b,Q(-1))),same=(a,b)=>a.every((v,i)=>eq(v,b[i])),vec=a=>a.map(v=>Q(v)),unit=i=>Array.from({length:4},(_,j)=>i===j?O:Z);
function rref(A,b,n=4){let R=A.map((a,i)=>[...a,b[i]]),p=[],r=0;for(let j=0;j<n;j++){let k=R.findIndex((a,i)=>i>=r&&sign(a[j]));if(k<0)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=0;i<R.length;i++)if(i!==r&&sign(R[i][j])){let c=R[i][j];R[i]=R[i].map((x,k)=>sub(x,mul(c,R[r][k])))}p.push(j);r++}let bad=R.slice(r).some(a=>sign(a[n]));let x=Array(n).fill(Z);p.forEach((j,i)=>x[j]=R[i][n]);let K=Array.from({length:n},(_,j)=>j).filter(j=>!p.includes(j)).map(j=>{let v=Array(n).fill(Z);v[j]=O;p.forEach((k,i)=>v[k]=neg(R[i][j]));return v});return {r,bad,x,K,p}}
function lincomb(V,c){return V.reduce((a,v,i)=>plus(a,scale(v,c[i])),vec([0,0,0,0]))}
function gramProject(V,x){let G=V.map(v=>V.map(w=>M(v,w))),c=rref(G,V.map(v=>M(v,x)),V.length);assert(c.r===V.length&&!c.bad,"projection rank");return lincomb(V,c.x)}
function emitted(D,U){return D.map(n=>M([O,...n],U))}
function fmt(x){return JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v))}
function run(D,z,tag,truth=null){
 let V=D.map(n=>[O,...n]),A=V.map(v=>[v[0],...v.slice(1).map(neg)]);D.forEach(n=>assert(eq(dot(n,n),O),"not unit direction"));let R=rref(A,z),rank=R.r;stats.contracts++;stats.rank[rank]++;let row={tag,D:D.map(v=>v.map(str)),z:z.map(str),rank,truth:truth?.map(str)??null};let result=null;
 if(R.bad){stats.linearInconsistent++;result="linear-inconsistent"}
 else if(z.some(v=>sign(v)<=0)){stats.nonpositive++;result="nonpositive"}
 else if(rank===1){result="continuum";let n=D[0],xi=z[0];for(let t of [vec([0,0,0]),vec([1,2,-1]),[Q(1,3),Q(-2,5),Q(7,4)]]){let p=minus(t,scale(n,dot(n,t))),h=div(add(O,dot(p,p)),xi),u0=div(add(h,xi),Q(2)),par=div(sub(h,xi),Q(2)),U=[u0,...plus(p,scale(n,par))];assert(eq(M(U,U),O)&&sign(u0)>0&&same(emitted(D,U),z),"rank1 param");stats.rankOneChecks++}if(truth)stats.truthChecks++}
 else{
 let I=[],B=[];for(let i=0;i<V.length;i++){let next=[...B,A[i]];if(rref(next,next.map(()=>Z)).r>B.length){B=next;I.push(i)}}let W=I.map(i=>V[i]),y=I.map(i=>z[i]),G=W.map(v=>W.map(w=>M(v,w))),g=rref(G,y,rank);assert(g.r===rank&&!g.bad,"gram inverse");let P=lincomb(W,g.x),q=M(P,P);assert(same(emitted(D,P),z),"gram residual");stats.gramChecks+=D.length;
 // Independent route: project ordinary affine particular solution away from its RREF nullspace using negative metric.
 let K=R.K,P2=R.x;if(K.length){let H=K.map(v=>K.map(w=>neg(M(v,w)))),h=rref(H,K.map(v=>neg(M(v,R.x))),K.length);assert(h.r===K.length&&!h.bad,"kernel positive definite");P2=minus(R.x,lincomb(K,h.x));for(let v of K){assert(sign(M(v,v))<0&&eq(M(v,P),Z),"orthogonal kernel")}}
 assert(same(P,P2)&&eq(q,dot(y,g.x)),"independent projection");stats.independentProjection++;
 if(rank===2){assert(eq(q,div(mul(Q(2),mul(y[0],y[1])),M(W[0],W[1]))),"two ray formula");stats.rankTwoFormula++}
 let d=sub(q,O),dim=4-rank;result=sign(d)<0||(!dim&&sign(d)!==0)?"unit-rejected":!sign(d)||!dim?"unique":dim===1?"two":"continuum";
 row.center=P.map(str);row.q=str(q);row.dim=dim;row.radius2=str(d);row.basis=I;row.kernel=K.map(v=>v.map(str));
 if(result!=="unit-rejected"){
  assert(sign(P[0])>0,"future center");if(truth){let U=truth,delta=minus(U,P);assert(eq(M(U,U),O)&&same(emitted(D,U),z)&&eq(M(delta,delta),neg(d))&&eq(M(P,delta),Z),"true completion");stats.truthChecks++;if(result==="unique")assert(same(U,P),"unique truth");if(result==="two"){let mirror=minus(scale(P,Q(2)),U);assert(eq(M(mirror,mirror),O)&&sign(mirror[0])>0&&same(emitted(D,mirror),z),"mirror");row.mirror=mirror.map(str)}}
  // Sharp affine outputs: for a=<a,U>, project a into K, amplitude^2=(q−1)(−<a_K,a_K>).
  row.support=[];for(let a of [unit(0),unit(1),unit(2),unit(3),vec([2,1,-1,1])]){let ak=minus(a,gramProject(W,a)),amp=mul(d,neg(M(ak,ak))),mean=M(a,P);assert(sign(amp)>=0,"support nonnegative");if(truth){let delta=sub(M(a,truth),mean);assert(cmp(sq(delta),amp)<=0,"support bound");if(dim===1&&sign(d)>0)assert(eq(sq(delta),amp),"two point endpoint")}
   if(sign(amp)>0){let f=Math.sqrt(num(div(d,neg(M(ak,ak))))),p=P.map(num),v=ak.map(num),aa=a.map(num);for(let e of [-1,1]){let U=p.map((x,i)=>x+e*f*v[i]),mn=(x,y)=>x[0]*y[0]-x.slice(1).reduce((s,t,i)=>s+t*y[i+1],0),err=Math.max(Math.abs(mn(U,U)-1),Math.abs(Math.abs(mn(aa,U)-num(mean))-Math.sqrt(num(amp))),...V.map((w,i)=>Math.abs(mn(w.map(num),U)-num(z[i]))));assert(err<1e-7&&U[0]>0,"support numeric endpoint");stats.maxNumericError=Math.max(stats.maxNumericError,err);stats.numericChecks++}}
   stats.supportChecks++;row.support.push([a.map(str),str(mean),str(amp)])
  }
 }
 // Shared positive scale z_obs=k*z_true: q_obs=k^2 q; rank four pins k, deficient permits any 0<k<=sqrt(q).
 for(let k of [Q(1,2),Q(3,2),Q(4)]){let yy=y.map(x=>mul(x,k)),gg=rref(G,yy,rank),PP=lincomb(W,gg.x),qq=M(PP,PP);assert(same(PP,scale(P,k))&&eq(qq,mul(sq(k),q)),"common scale");if(rank===4&&truth&&result==="unique"){assert(eq(qq,sq(k))&&same(PP.map(v=>div(v,PP[0])),truth.map(v=>div(v,truth[0]))),"scale normalized velocity")}stats.calibrationChecks++}
 }
 if(result==="unit-rejected")stats.unitRejected++;if(["unique","two","continuum"].includes(result)){stats.valid++;stats[result]++}else stats.rejected++;
 row.result=result;if(full)console.log(JSON.stringify(row));return row;
}
const dirs=[vec([1,0,0]),vec([-1,0,0]),vec([0,1,0]),vec([0,-1,0]),vec([0,0,1]),vec([0,0,-1]),[Q(3,5),Q(4,5),Z],[Q(3,5),Z,Q(4,5)],[Z,Q(3,5),Q(4,5)],[Q(-2,3),Q(2,3),Q(1,3)]];
function truth(t){let x=dot(t,t);assert(cmp(x,O)<0,"truth ball");return [div(add(O,x),sub(O,x)),...scale(t,div(Q(2),sub(O,x)))]}
let U0=vec([1,0,0,0]),U1=truth([Q(1,3),Q(1,4),Q(1,5)]),U2=[Q(5,3),Z,Z,Q(4,3)];
assert(run(dirs.slice(0,3),emitted(dirs.slice(0,3),U2),"explicit-two",U2).result==="two","explicit");
assert(run(dirs.slice(0,3),emitted(dirs.slice(0,3),U0),"explicit-tangent",U0).result==="unique","tangent");
assert(run(dirs.slice(0,2),[Q(1,2),Q(1,2)],"explicit-impossible").result==="unit-rejected","impossible");
const four=[dirs[0],dirs[1],dirs[2],dirs[4]];assert(run(four,vec([2,2,2,2]),"rank-four-not-unit").result==="unit-rejected","not unit");for(let i=0;i<4;i++){let r=run(four.filter((_,j)=>i!==j),vec([2,2,2]),"all-triples-pass");assert(r.result==="two","triple feasibility")}

assert(run([dirs[0],dirs[0]],vec([1,2]),"duplicate-conflict").result==="linear-inconsistent","duplicate");
for(let mask=1;mask<1<<6;mask++){let D=dirs.slice(0,6).filter((_,i)=>mask&(1<<i));for(let U of [U0,U1,U2,truth([Q(-1,3),Z,Q(1,3)])])run(D,emitted(D,U),"axis-exhaustive",U)}
let seed=538;const rng=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let i=0;i<2200;i++){let k=1+rng(7),D=Array.from({length:k},()=>dirs[rng(dirs.length)]),U=truth(Array.from({length:3},()=>Q(rng(7)-3,7)));let z=emitted(D,U);if(i%3===0){let j=rng(k);z[j]=add(z[j],Q(1,5));stats.extraRowChecks++;run(D,z,"one-reading-altered")}else if(i%3===1)run(D,z,"exact-generated",U);else run(D,Array.from({length:k},()=>Q(rng(17)-2,4)),"arbitrary-readings")}
for(let i=0;i<300;i++){let a=Q(rng(9)-4,5),b=Q(rng(9)-4,5),d=add(O,add(sq(a),sq(b))),n=[div(mul(Q(2),a),d),div(mul(Q(2),b),d),div(sub(O,add(sq(a),sq(b))),d)],D=[n,dirs[0],dirs[2],dirs[4]],U=truth(Array.from({length:3},()=>Q(rng(5)-2,6)));run(D,emitted(D,U),"rational-stereographic",U)}
console.log(JSON.stringify({run:538,stats}));

