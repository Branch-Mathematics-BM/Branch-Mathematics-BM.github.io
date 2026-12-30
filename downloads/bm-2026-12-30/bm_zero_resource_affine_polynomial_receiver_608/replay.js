// Run 608. Node.js, no dependencies. --full emits all fixture/stage traces.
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
let counts={assertions:0,systems:0,stages:0,empty:0,updates:0,rankChecks:0,plateaus:0,zeroGains:0,noZeroReduction:0,distinctMaps:0},groups=[];
const check=(p,label)=>{counts.assertions++;if(!p)throw Error(label)};
function closure(seed,ops,reduce,dimension){let v=reduce(seed),r=[v.length];while(true){let w=reduce([...v,...ops.flatMap(op=>v.map(op))]);counts.plateaus++;check(w.length>=v.length,'monotone');if(w.length===v.length){check(r.length-1<=dimension-r[0],'closure bound');return [v,r]}v=w;r.push(v.length)}}
function direct(B,A,d){ // Independent bounded-block enumeration, on original affine maps, not feature matrices.
 let seen=new Set(),maps=new Map(),stack=[[0,0,0,1n,0n]];
 while(stack.length){let [i,j,z,a,t]=stack.pop(),id=[i,j,z,a,t].join(',');if(seen.has(id))continue;seen.add(id);
 let k=key([i,j]);if(!maps.has(k))maps.set(k,new Map());maps.get(k).set(key([a,t]),[a,t]);
 for(const q of A){let b=add([i,j],q.c),zz=zero(q.c)?z+1:0;if(zz<=d&&le(b,B))stack.push([b[0],b[1],zz,q.a*a,q.a*t+q.t]);}}
 return maps
}
function run(spec){let {B,d,x0,H,A}=spec;x0=BigInt(x0);H=H.map(r=>r.map(BigInt));A=A.map(q=>({a:BigInt(q[0]),t:BigInt(q[1]),c:q.slice(2)}));for(const a of A)a.K=lift(a.a,a.t,d);
 let D=d+1,C=phi(0n,d),S=stages(B),U=new Map(),V=new Map(),tr=new Map(),Z=A.filter(a=>zero(a.c)),P=A.filter(a=>!zero(a.c));
 let maps=direct(B,A,d);counts.distinctMaps+=[...maps.values()].reduce((s,m)=>s+m.size,0);
 for(let b of S){let id=key(b),seed=[...(zero(b)?[phi(x0,d)]:[]),...P.filter(a=>le(a.c,b)).flatMap(a=>U.get(key(sub(b,a.c))).map(v=>mul(a.K,v)))];
 let [u,r]=closure(seed,Z.map(a=>v=>mul(a.K,v)),basis,D);U.set(id,u);tr.set(id,{b,forward:r});
 const points=[...(maps.get(id)?.values()||[])].map(([a,t])=>phi(a*x0+t,d));
 check(basis(points).length===u.length&&basis([...points,...u]).length===u.length,'forward direct span');counts.rankChecks++;
 if(!u.length)counts.empty++;
 if(r.length>1)counts.zeroGains++;
 if(!Z.length){check(u.length===basis(seed).length,'positive-only forward');counts.noZeroReduction++}
 }
 for(let b of S.slice().reverse()){let id=key(b),u=U.get(id);counts.stages++;if(!u.length){V.set(id,[]);continue}
 let restrict=r=>u.map(v=>dot(r,v));let reduce=rows=>{let out=[];for(let r of rows)if(basis([...out,r].map(restrict)).length>out.length)out.push(r);return out};
 let seed=[C,...H,...P.filter(a=>le(add(b,a.c),B)).flatMap(a=>V.get(key(add(b,a.c))).map(r=>pull(r,a.K)))];
 let [v,rr]=closure(seed,Z.map(a=>r=>pull(r,a.K)),reduce,u.length);V.set(id,v);
 let points=[...new Set([...(maps.get(id)?.values()||[])].map(([a,t])=>String(a*x0+t)))].map(BigInt);
 let suffix=[...direct(sub(B,b),A,d).values()].flatMap(m=>[...m.values()]);
 let hankel=[points.map(()=>1n),...suffix.flatMap(([a,t])=>H.map(h=>points.map(x=>dot(h,phi(a*x+t,d)))))];
 let hv=basis(hankel),vr=v.map(r=>points.map(x=>dot(r,phi(x,d))));
 check(hv.length===v.length&&basis([...hv,...vr]).length===v.length,'direct Hankel');counts.rankChecks++;
 check(v[0].every((x,i)=>x===C[i]),'constant first');check(v.length<=u.length,'dimension cap');
 for(let a of A.filter(a=>le(add(b,a.c),B))){let nb=key(add(b,a.c)),uu=U.get(nb),vv=zero(a.c)?v:V.get(nb);
 check(basis([...uu,...u.map(x=>mul(a.K,x))]).length===uu.length,'forward invariant');
 for(let r of vv){check(basis([...v,pull(r,a.K)].map(restrict)).length===v.length,'update membership');counts.updates++}
 }
 if(!Z.length){check(v.length===reduce(seed).length,'positive-only reverse');counts.noZeroReduction++}
 Object.assign(tr.get(id),{backward:rr,coordinates:v.length-1,prefixPoints:points.length,suffixMaps:suffix.length,directStates:points,directSuffixMaps:suffix,hankelRank:hv.length,forwardBasis:u,receiverRows:v});
 }
 groups.push({spec,stages:[...tr.values()]});counts.systems++;
}
const fixtures=[
 {B:[0,0],d:2,x0:0,H:[[0,0,1]],A:[[1,1,0,0]]},
 {B:[0,0],d:2,x0:1,H:[[0,0,1]],A:[[-1,0,0,0]]},
 {B:[1,0],d:2,x0:1,H:[[0,0,1]],A:[[-1,0,0,0],[1,1,1,0]]},
 {B:[0,0],d:2,x0:0,H:[[0,0,1]],A:[]},
 {B:[1,1],d:3,x0:0,H:[[0,0,0,1]],A:[[1,1,0,0],[0,2,1,0],[1,-1,0,1]]},
 {B:[1,1],d:3,x0:1,H:[[1,2,0,1]],A:[[-1,0,0,0],[1,2,0,0],[2,0,1,0],[0,-1,0,1]]}
];for(let f of fixtures)run(f);
let seed=6082026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<180;i++){let d=1+(i%3),B=[rnd(3),rnd(2)],A=[];let n=1+rnd(4);
 for(let j=0;j<n;j++){let c=(i%5===0)?[1+rnd(2),rnd(2)]:[rnd(2),rnd(2)];if(i%5!==0&&j===0)c=[0,0];A.push([rnd(3)-1,rnd(5)-2,...c])}
 let H=[Array.from({length:d+1},()=>rnd(5)-2)];if(i%7===0)H.push(Array.from({length:d+1},()=>rnd(5)-2));
 run({B,d,x0:rnd(5)-2,H,A});
}
check(groups[0].stages[0].coordinates===2,'translation square');
check(groups[1].stages[0].coordinates===0,'reflection even');
check(groups[2].stages[0].coordinates===1,'reflection revealed later');
check(groups[3].stages[0].coordinates===0,'no action');
const result={run:608,counts,fixtures:groups.slice(0,5),status:'pass'};
console.log(encode(process.argv.includes('--full')?{...result,groups}:result));
