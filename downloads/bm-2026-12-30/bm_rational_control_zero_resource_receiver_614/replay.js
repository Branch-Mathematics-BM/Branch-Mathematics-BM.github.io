const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const norm=v=>{let g=v.reduce(gcd,0n);if(g===0n)return v;let s=v.find(x=>x!==0n)<0n?-g:g;return v.map(x=>x/s)};
function basis(rows){let out=[];for(let v of rows){v=norm(v.slice());for(const q of out){let j=q.findIndex(t=>t!==0n);if(v[j]!==0n)v=norm(v.map((x,k)=>q[j]*x-v[j]*q[k]));}if(v.some(x=>x!==0n))out.push(v);}return out}
function independent(rows){let out=[];for(const r of rows)if(basis([...out,r]).length>out.length)out.push(r);return out}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const mul=(K,v)=>K.map(r=>dot(r,v)), pull=(r,K)=>K[0].map((_,j)=>dot(r,K.map(q=>q[j])));
const phi=(x,z,d)=>Array.from({length:d+1},(_,j)=>x**BigInt(j)*z**BigInt(d-j));
const bin=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const lift=(a,t,z,d)=>Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>j<=i?bin(i,j)*a**BigInt(j)*t**BigInt(i-j)*z**BigInt(d-i):0n));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),zero=c=>c.every(v=>v===0),key=a=>a.join(',');
const stages=B=>Array.from({length:B[0]+1},(_,i)=>Array.from({length:B[1]+1},(_,j)=>[i,j])).flat().sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]);
const encode=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?String(v):v);


let counts={assertions:0,systems:0,classes:0,freeClasses:0,stages:0,nonempty:0,interpolation:0,featureEquations:0,closureRounds:0,updateRows:0,directHankel:0,fullMaps:0,probeMaps:0,negativeDenominators:0,excludedPoles:0,rankSavings:0,parabolas:0,planeClasses:0},groups=[];
const check=(p,l)=>{counts.assertions++;if(!p)throw Error(l)};
const same=(a,b)=>a.length===b.length&&basis([...a,...b]).length===a.length;
function closure(seed,ops,red,D){let v=red(seed),hist=[v];while(true){let w=red([...v,...ops.flatMap(op=>v.map(op))]);if(w.length===v.length){check(hist.length-1<=D-hist[0].length,'closure bound');return hist}v=w;hist.push(v)}}
function mon(p,d){if(p===0)return [[]];return Array.from({length:d+1},(_,i)=>mon(p-1,d-i).map(a=>[i,...a])).flat();}
function ev(u,a){return a.reduce((s,e,i)=>s*u[i]**BigInt(e),1n)}
function poly(terms,u){return terms.reduce((s,[c,a])=>s+BigInt(c)*ev(u,a),0n)}
function degree(terms){return Math.max(0,...terms.filter(t=>t[0]!==0).map(t=>t[1].reduce((s,x)=>s+x,0)))}
function hom(a,t,z){let g=gcd(gcd(a,t),z);if(z<0n)g=-g;return [a/g,t/g,z/g]}
function direct(B,A,d){
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n,1n]];
 while(stack.length){let [i,j,z,a,t,h]=stack.pop(),id=[i,j,z,a,t,h].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t,h]),[a,t,h]);
 for(let q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,...hom(q.a*a,q.a*t+q.t*h,q.z*h)]);}}
 return maps
}
// Solve independent columns P with target v using integer cross-multiplication.
function coordinates(P,v){let n=P.length,eq=v.map((x,i)=>[...P.map(r=>r[i]),x]),row=0;
 for(let k=0;k<n;k++){let ix=eq.findIndex((r,i)=>i>=row&&r[k]!==0n);check(ix>=row,'independent pivot');[eq[row],eq[ix]]=[eq[ix],eq[row]];let p=eq[row];for(let i=0;i<eq.length;i++)if(i!==row&&eq[i][k]!==0n){let a=eq[i][k];eq[i]=norm(eq[i].map((x,j)=>p[k]*x-a*p[j]));}row++;}
 check(eq.slice(n).every(r=>r.every(x=>x===0n)),'consistent target');
 let den=eq.slice(0,n).reduce((s,r,i)=>s*r[i],1n),num=eq.slice(0,n).map((r,i)=>r[n]*(den/r[i]));
 let g=[den,...num].reduce(gcd,0n);if(den<0n)g=-g;return {den:den/g,num:num.map(x=>x/g)}
}
function feature(q,u,d,z){let a=[];for(let k=0;k<=d;k++)for(let m of mon(u.length,k*q.e))a.push(z**BigInt(d-k)*ev(u,m));return a}
function controlValues(q){if(q.domain==="parabola")return q.grid.map(t=>[BigInt(t),BigInt(t)**2n]);if(q.domain==="plane")return q.grid.flatMap(x=>q.grid.map(y=>[BigInt(x),BigInt(y)]));return q.grid.map(t=>[BigInt(t)]);}
function run(spec){let {B,d,x0,H,classes}=spec; x0=x0.map(BigInt);H=H.map(r=>r.map(BigInt));let D=d+1,C=phi(0n,1n,d),S=stages(B),A=[],P=[],trace=[];
 for(let q of classes){
  check(degree(q.a)<=q.e&&degree(q.t)<=q.e,'numerator degree');
  let all=controlValues(q),actual=[];
  for(let u of all){let z=poly(q.delta,u);if(z===0n){counts.excludedPoles++;continue}if(z<0n)counts.negativeDenominators++;let a=poly(q.a,u),t=poly(q.t,u);actual.push({u,a,t,z,c:q.c,K:lift(a,t,z,d),psi:feature(q,u,d,z)});}
  check(actual.length>0,'nonempty domain');let sample=[];
  for(let v of actual)if(basis([...sample.map(r=>r.psi),v.psi]).length>sample.length)sample.push(v);
  A.push(...actual);P.push(...sample);let sf=sample.map(r=>r.psi);
  let crude=mon(actual[0].u.length,d*Math.max(q.e,degree(q.delta)));
  let crudeRank=basis(actual.map(r=>crude.map(a=>ev(r.u,a)))).length;
  check(crudeRank>=sample.length,'feature rank bound');if(crudeRank>sample.length)counts.rankSavings++;
  if(q.domain==='parabola')counts.parabolas++;if(q.domain==='plane')counts.planeClasses++;
  if(zero(q.c))counts.freeClasses++;counts.classes++;
  let checks=[];
  for(let v of actual){let beta=coordinates(sf,v.psi);let lambda=beta.num.map((n,i)=>n*sample[i].z**BigInt(d)),den=beta.den*v.z**BigInt(d);
   check(lambda.reduce((s,x)=>s+x,0n)===den,'partition unity');
   for(let j=0;j<v.psi.length;j++){check(sample.reduce((s,r,i)=>s+beta.num[i]*r.psi[j],0n)===beta.den*v.psi[j],'feature reconstruction');counts.featureEquations++}
   // Exact K(u)=sum lambda_i K(v_i), with each K represented by K_num/z^d.
   for(let i=0;i<D;i++)for(let j=0;j<D;j++){check(sample.reduce((s,r,k)=>s+beta.num[k]*r.K[i][j],0n)===beta.den*v.K[i][j],'matrix interpolation');counts.interpolation++}
   checks.push({u:v.u,z:v.z,beta,lambda,den});
  }
  trace.push({class:q,rawFeatureCount:actual[0].psi.length,featureRank:sample.length,crudeRank,probes:sample.map(r=>r.u),interpolation:checks});
 }
 let F=direct(B,A,d),G=direct(B,P,d),U=new Map(),V=new Map(),T=new Map();
 const incoming=(b,actions)=>[...(zero(b)?[phi(x0[0],x0[1],d)]:[]),...actions.filter(a=>!zero(a.c)&&le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 const points=(M,id)=>{let p=new Map();for(let [a,t,z] of (M.get(id)?.values()||[])){let [_,N,D0]=hom(0n,a*x0[0]+t*x0[1],z*x0[1]);p.set(key([N,D0]),[N,D0]);}return [...p.values()]};
 for(let b of S){let id=key(b),z=a=>a.filter(q=>zero(q.c)).map(q=>v=>mul(q.K,v));
  let f=closure(incoming(b,A),z(A),basis,D),g=closure(incoming(b,P),z(P),basis,D);
  check(f.length===g.length,'forward steps');
  for(let i=0;i<f.length;i++){check(same(f[i],g[i]),'forward same subspace');counts.closureRounds++}
  let u=g.at(-1);U.set(id,u);
  let pts=M=>points(M,id).map(([n,z])=>phi(n,z,d));
  check(same(basis(pts(F)),u)&&same(basis(pts(G)),u),'direct forward');
  counts.fullMaps+=F.get(id)?.size||0;counts.probeMaps+=G.get(id)?.size||0;
  T.set(id,{b,forwardRanks:g.map(v=>v.length),fullPrefixMaps:F.get(id)?.size||0,probePrefixMaps:G.get(id)?.size||0,forwardBasis:u});counts.stages++;
 }
 for(let b of S.slice().reverse()){let id=key(b),u=U.get(id);if(!u.length){V.set(id,[]);continue}counts.nonempty++;
  let restrict=r=>u.map(v=>dot(r,v)),red=rows=>{let out=[];for(let r of rows)if(basis([...out,r].map(restrict)).length>out.length)out.push(r);return out};
  let seed=actions=>[C,...H,...actions.filter(a=>!zero(a.c)&&le(add(b,a.c),B)).flatMap(a=>V.get(key(add(b,a.c))).map(r=>pull(r,a.K)))];
  let z=a=>a.filter(q=>zero(q.c)).map(q=>r=>pull(r,q.K));
  let f=closure(seed(A),z(A),red,u.length),g=closure(seed(P),z(P),red,u.length);
  check(f.length===g.length,'backward steps');
  for(let i=0;i<f.length;i++){check(same(basis(f[i].map(restrict)),basis(g[i].map(restrict))),'backward same subspace');counts.closureRounds++}
  let v=g.at(-1);V.set(id,v);
  let directH=(M,acts)=>{let pts=points(M,id),suffix=[...direct(sub(B,b),acts,d).values()].flatMap(m=>[...m.values()]);
   // Columns scaled by each input denominator^d; rows by each suffix denominator^d.
   let h=basis([pts.map(([n,z])=>z**BigInt(d)),...suffix.flatMap(([a,t,z])=>H.map(r=>pts.map(([n,q])=>dot(r,phi(a*n+t*q,z*q,d)))))]);
   let rows=basis(v.map(r=>pts.map(([n,q])=>dot(r,phi(n,q,d)))));check(same(h,rows)&&h.length===v.length,'direct original-state Hankel');counts.directHankel++;return [pts.length,suffix.length,h.length]};
  let full=directH(F,A),probe=directH(G,P);
  for(let a of A.filter(q=>le(add(b,q.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=V.get(nb);
    check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward update');
    for(let r of vv){check(red([...v,pull(r,a.K)]).length===v.length,'row update');let co=coordinates(v.map(restrict),restrict(pull(r,a.K)));for(let x of u)check(co.num.reduce((s,n,j)=>s+n*dot(v[j],x),0n)===co.den*dot(r,mul(a.K,x)),'update coordinate identity');counts.updateRows++}
  }
  Object.assign(T.get(id),{backwardRanks:g.map(v=>v.length),coordinates:v.length-1,receiverRows:v,fullHankel:full,probeHankel:probe});
 }
 groups.push({spec,classes:trace,stages:[...T.values()]});counts.systems++;
}
const line=Array.from({length:13},(_,i)=>i-6),short=[-3,-2,-1,0,1,2,3];
const terms=a=>a.map((x,i)=>[x,[i]]);
function q(a,t,delta,c,e=1,grid=short){return {a:terms(a),t:terms(t),delta:terms(delta),c,e,grid,domain:'line'}}
run({B:[0,0],d:2,x0:[1,2],H:[[0,0,1]],classes:[q([1],[0,1],[0,0,0,0,1],[0,0],1,line)]});
run({B:[1,0],d:2,x0:[1,1],H:[[0,0,1]],classes:[q([1],[0,1],[0,1],[0,0]),q([1],[1],[2,0,1],[1,0])]});
run({B:[0,0],d:2,x0:[0,1],H:[[0,1,0]],classes:[{a:[[1,[0,0]]],t:[[1,[0,1]]],delta:[[1,[5,0]]],c:[0,0],e:1,grid:line,domain:'parabola'}]});
run({B:[0,1],d:1,x0:[1,3],H:[[0,1]],classes:[{a:[[1,[0,0]],[1,[1,0]]],t:[[1,[0,1]]],delta:[[1,[0,0]],[1,[2,0]],[1,[0,2]]],c:[0,1],e:1,grid:[-1,0,1],domain:'plane'}]});
run({B:[0,0],d:2,x0:[0,1],H:[[0,0,1]],classes:[q([0],[0,1],[1],[0,0])]});
let seed=6142026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let i=0;i<42;i++){let d=1+i%2,B=[rnd(2),rnd(2)],classes=[];
 for(let j=0;j<1+rnd(2);j++){let e=i%5===0?2:1,c=j===0&&i%3!==0?[0,0]:[rnd(2),rnd(2)],delta=[[1],[0,1],[1,0,1],[0,0,0,1],[1,-1]][(i+j)%5];classes.push(q(Array.from({length:e+1},(_,k)=>k===0?rnd(3)-1:0),Array.from({length:e+1},()=>rnd(3)-1),delta,c,e,[-2,-1,0,1,2]));}
 run({B,d,x0:[rnd(3)-1,1+rnd(2)],H:[Array.from({length:d+1},()=>rnd(5)-2)],classes})
}
for(let i=0;i<6;i++){let d=1+i%2;run({B:[1,0],d,x0:[i%3-1,2],H:[Array.from({length:d+1},(_,j)=>j===d?1:0)],classes:[q([0,1],[i%2,1],[1,0,1],[0,0]),q([1,-1],[1,0],[1,-1],[1,0])]})}
check(groups[0].classes[0].featureRank===6&&groups[0].classes[0].crudeRank===9,'sharper high denominator rank');
check(groups[2].classes[0].featureRank===9&&groups[2].classes[0].crudeRank===12,'parabola high denominator rank');
check(groups[4].classes[0].featureRank===3&&groups[4].stages[0].coordinates===1,'ordinary polynomial reduction');
let bad={deficient:{probes:[1,2],actual:3,denominator:'u^4',reset:'(1/u^4,u/u^4)',H:'x1^2-3*x0*x1+2*x0^2',sampledNumerators:[0,0],actualNumerator:2,actualDenominator:6561},costMixing:{B:[0,0],free:'identity',paid:'x+1',correctReachable:[0],incorrectReachable:[0,1]}};
check(bad.deficient.probes.every(t=>t*t-3*t+2===0)&&3*3-3*3+2===2&&3**8===6561,'deficient rational reset');
let result={run:614,counts,fixtures:groups.slice(0,4),counterexamples:bad,status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));
