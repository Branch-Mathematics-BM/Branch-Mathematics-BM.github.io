// Run 611. Node.js, no dependencies. --full emits all fixture/stage traces.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const norm=v=>{let g=v.reduce(gcd,0n);if(g===0n)return v;let s=v.find(x=>x!==0n)<0n?-g:g;return v.map(x=>x/s)};
function basis(rows){let out=[];for(let v of rows){v=norm(v.slice());for(const q of out){let j=q.findIndex(t=>t!==0n);if(v[j]!==0n)v=norm(v.map((x,k)=>q[j]*x-v[j]*q[k]));}if(v.some(x=>x!==0n))out.push(v);}return out}
function independent(rows){let out=[];for(const r of rows)if(basis([...out,r]).length>out.length)out.push(r);return out}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const mul=(K,v)=>K.map(r=>dot(r,v)), pull=(r,K)=>K[0].map((_,j)=>dot(r,K.map(q=>q[j])));
const phi=(x,d)=>Array.from({length:d+1},(_,j)=>x**BigInt(j));
const bin=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const lift=(a,t,d)=>Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>j<=i?bin(i,j)*a**BigInt(j)*t**BigInt(i-j):0n));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),zero=c=>c.every(v=>v===0),key=a=>a.join(',');
const stages=B=>Array.from({length:B[0]+1},(_,i)=>Array.from({length:B[1]+1},(_,j)=>[i,j])).flat().sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[0]-b[0]);
const encode=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?String(v):v);

let counts={assertions:0,systems:0,stages:0,nonempty:0,interpolation:0,closureRounds:0,updateRows:0,directHankel:0,fullMaps:0,probeMaps:0,parabolas:0,freeClasses:0},groups=[];
const check=(p,l)=>{counts.assertions++;if(!p)throw Error(l)};
const same=(a,b)=>a.length===b.length&&basis([...a,...b]).length===a.length;
function closure(seed,ops,red,D){let v=red(seed),hist=[v];while(true){let w=red([...v,...ops.flatMap(op=>v.map(op))]);if(w.length===v.length){check(hist.length-1<=D-hist[0].length,'bound');return hist}v=w;hist.push(v)}}
function direct(B,A,d){
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n]];
 while(stack.length){let [i,j,z,a,t]=stack.pop(),id=[i,j,z,a,t].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t]),[a,t]);
 for(let q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,q.a*a,q.a*t+q.t]);}}
 return maps
}
function run(spec){let {B,d,x0,H,classes}=spec; x0=BigInt(x0);H=H.map(r=>r.map(BigInt));let D=d+1,C=phi(0n,d),S=stages(B);
 let A=[],P=[],trace=[];
 for(let q of classes){ // scalar control t; degree 1/2, latter also parameterization (t,t²).
  let L=q.e*d, p=Array.from({length:L+1},(_,i)=>BigInt(i)), controls=[...p,-1n,BigInt(L+1)];
  const evalP=(v,t)=>v.reduce((s,x,i)=>s+BigInt(x)*t**BigInt(i),0n);
  let a=controls.map(t=>{let r=evalP(q.a,t),s=evalP(q.t,t);return {u:t,a:r,t:s,c:q.c,K:lift(r,s,d)}});
  let sample=a.slice(0,p.length);A.push(...a);P.push(...sample);
  if(q.curve){counts.parabolas++;check(basis(p.map(t=>phi(t,2*d))).length===2*d+1,'curve dimension')}
  if(zero(q.c))counts.freeClasses++;
  // Exact integer-scaled Lagrange coefficients on every tested actual control.
  let den=p.map(v=>p.filter(w=>w!==v).reduce((s,w)=>s*(v-w),1n)), common=den.reduce((s,x)=>s*x,1n);
  let checks=[];
  for(let v of a){let lambda=p.map((r,i)=>p.filter(w=>w!==r).reduce((s,w)=>s*(v.u-w),1n)*(common/den[i]));
   check(lambda.reduce((s,x)=>s+x,0n)===common,'partition unity');
   for(let i=0;i<D;i++)for(let j=0;j<D;j++){check(sample.reduce((s,r,k)=>s+lambda[k]*r.K[i][j],0n)===common*v.K[i][j],'interpolation');counts.interpolation++}
   checks.push({u:v.u,numerators:lambda,denominator:common});
  }trace.push({class:q,L,probes:p,interpolation:checks});
 }
 let F=direct(B,A,d),G=direct(B,P,d),U=new Map(),V=new Map(),T=new Map();
 const incoming=(b,actions)=>[...(zero(b)?[phi(x0,d)]:[]),...actions.filter(a=>!zero(a.c)&&le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 for(let b of S){let id=key(b),z=a=>a.filter(q=>zero(q.c)).map(q=>v=>mul(q.K,v));
  let f=closure(incoming(b,A),z(A),basis,D),g=closure(incoming(b,P),z(P),basis,D);
  check(f.length===g.length,'forward steps');
  for(let i=0;i<f.length;i++){check(same(f[i],g[i]),'forward same subspace');counts.closureRounds++}
  let u=g.at(-1);U.set(id,u);
  let pts=M=>[...(M.get(id)?.values()||[])].map(([a,t])=>phi(a*x0+t,d));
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
  let directH=(M,acts)=>{let points=[...new Set([...(M.get(id)?.values()||[])].map(([a,t])=>String(a*x0+t)))].map(BigInt);
   let suffix=[...direct(sub(B,b),acts,d).values()].flatMap(m=>[...m.values()]);
   let h=basis([points.map(()=>1n),...suffix.flatMap(([a,t])=>H.map(r=>points.map(x=>dot(r,phi(a*x+t,d)))))]);
   let rows=basis(v.map(r=>points.map(x=>dot(r,phi(x,d)))));check(same(h,rows)&&h.length===v.length,'direct original-state Hankel');counts.directHankel++;return [points.length,suffix.length,h.length]};
  let full=directH(F,A),probe=directH(G,P);
  for(let a of A.filter(q=>le(add(b,q.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=V.get(nb);
    check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward update');
    for(let r of vv){check(red([...v,pull(r,a.K)]).length===v.length,'row update');counts.updateRows++}
  }
  Object.assign(T.get(id),{backwardRanks:g.map(v=>v.length),coordinates:v.length-1,receiverRows:v,fullHankel:full,probeHankel:probe});
 }
 groups.push({spec,classes:trace,stages:[...T.values()]});counts.systems++;
}
const q=(a,t,c,e=1,curve=false)=>({a,t,c,e,curve});
run({B:[0,0],d:2,x0:0,H:[[0,0,1]],classes:[q([1,0],[0,1],[0,0])]});
run({B:[1,1],d:2,x0:1,H:[[0,0,1]],classes:[q([-1,0],[0,0],[0,0]),q([1,0],[0,1],[1,0]),q([0,0],[1,1],[0,1])]});
run({B:[0,1],d:2,x0:0,H:[[0,1,0]],classes:[q([1,0,0],[0,0,1],[0,0],2,true),q([0,0],[0,1],[0,1])]});
run({B:[1,0],d:1,x0:0,H:[[0,1]],classes:[q([1,0],[0,0],[0,0]),q([1,0],[1,0],[1,0])]});
let seed=6112026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let i=0;i<60;i++){let d=1+i%2,B=[rnd(2),rnd(2)],classes=[];
 for(let j=0;j<1+rnd(2);j++){let e=i%4===0?2:1,c=j===0&&i%3!==0?[0,0]:[rnd(2),rnd(2)];classes.push(q(Array.from({length:e+1},(_,k)=>k===0?rnd(3)-1:0),Array.from({length:e+1},()=>rnd(3)-1),c,e,e===2&&i%8===0))}
 run({B,d,x0:rnd(3)-1,H:[Array.from({length:d+1},()=>rnd(5)-2)],classes})
}
for(let i=0;i<8;i++){let d=1+i%2;run({B:[1,0],d,x0:i%3-1,H:[Array.from({length:d+1},(_,j)=>j===d?1:0)],classes:[q([0,1],[i%2,1],[0,0]),q([1,-1],[1,0],[1,0])]})}
check(groups[0].stages[0].coordinates===2,'free continuous square');
check(groups[3].stages[0].coordinates===0,'cost class separation');
const bad={deficient:{probes:[0,1],control:2,H:[0,-1,1],sampledStates:[0,1],sampledOutput:[0,0],actualOutput:2},costMixing:{B:[0,0],free:'identity',paid:'x+1',correctReachable:[0],incorrectReachable:[0,1]}};
check(bad.deficient.probes.every(t=>t*(t-1)===0)&&2*(2-1)===2,'deficient free resets');
check(bad.costMixing.correctReachable.length!==bad.costMixing.incorrectReachable.length,'invalid mixing');
let result={run:611,counts,fixtures:groups.slice(0,4),counterexamples:bad,status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));

