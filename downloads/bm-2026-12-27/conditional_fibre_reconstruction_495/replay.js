// Run 495: exact universal conditional-response fibre geometry.
const full=process.argv.includes("--full"),records=[],stat={networks:0,modes:0,crossRanks:0,preimageTests:0,fibres:0,extremeRays:0,subsetRankChecks:0,affineDimensionChecks:0,oraclePairs:0,oracleNodes:0,dynamicUpdates:0,strictBoundaryVertices:0,naiveDimensionFailures:0,unique:0,nonunique:0,payoffBounds:0,unattainedEndpoints:0,graphContracts:0,graphFibres:0,graphDimensionChecks:0,specialChecks:0,canonicalPairChecks:0,mixedOracleChecks:0,payoffSampleChecks:0};
const check=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const prim=v=>{let g=0n;for(let x of v)g=gcd(g,x);if(!g)return v;g=v.find(x=>x!==0n)<0n?-g:g;return v.map(x=>x/g)};
const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0n),sum=u=>u.reduce((a,x)=>a+x,0n),supp=u=>u.reduce((a,x,i)=>x>0n?a|(1<<i):a,0),pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
const str=u=>u.map(String),key=u=>prim(u).map(String).join(",");
function insert(B,v){v=prim(v);for(const [p,w] of B){if(v[p])v=prim(v.map((x,i)=>x*w[p]-v[p]*w[i]))}
 const p=v.findIndex(x=>x!==0n);if(p<0)return null;B.push([p,v]);B.sort((a,b)=>a[0]-b[0]);return v;}
function basis(rows){const b=[];for(const r of rows)insert(b,r);return b}
function rank(rows){return basis(rows).length}
function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];let t=0n;for(let j=0;j<A.length;j++)t+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return t}
function pairs(n){const w=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w.push([i,j]);return w}
const rowmul=(u,M)=>M[0].map((_,j)=>u.reduce((s,x,i)=>s+x*M[i][j],0n));
const matvec=(M,u)=>M.map(r=>dot(r,u));
const wedge=(u,v,ps)=>ps.map(([i,j])=>u[i]*v[j]-u[j]*v[i]);
const tensor=(u,v)=>u.flatMap(x=>v.map(y=>x*y));
function prepare(n,raw,Q){const ps=pairs(n),p=raw.length,es=raw.map(r=>r.map(e=>({...e,M:e.M.map(r=>r.map(BigInt))}))),queries=Q.map(r=>r.map(([f,g])=>[f.map(BigInt),g.map(BigInt)])),inc=Array.from({length:p},()=>[]);
 for(let a=0;a<p;a++)for(const e of es[a]){e.W=ps.map(([i,j])=>ps.map(([k,l])=>e.M[i][k]*e.M[j][l]-e.M[i][l]*e.M[j][k]));e.rs=e.M.map(supp);inc[e.b].push([a,e])}
 const B=Array.from({length:p},()=>[]),T=Array.from({length:p},()=>new Set),bq=[],tq=[];
 const addB=(a,v)=>{const w=insert(B[a],v);if(w)bq.push([a,w])},addT=(a,t)=>{if(t&&!T[a].has(t)){T[a].add(t);tq.push([a,t])}};
 for(let a=0;a<p;a++)for(const [f,g] of queries[a]){addB(a,wedge(f,g,ps));addT(a,supp(g))}
 for(let h=0;h<bq.length;h++){const [a,v]=bq[h];for(const [b,e] of inc[a])addB(b,matvec(e.W,v))}
 for(let h=0;h<tq.length;h++){const [a,t]=tq[h];for(const [b,e] of inc[a])addT(b,e.rs.reduce((s,v,i)=>v&t?s|(1<<i):s,0))}
 return {n,p,ps,es,queries,B,T};
}
function constraints(P,a,u){const n=P.n,U=supp(u),hits=Array.from(P.T[a]).filter(t=>t&U);let bad=0;for(const t of P.T[a])if(!(t&U))bad|=t;
 const A=P.B[a].map(([_,w])=>{let r=Array(n).fill(0n);for(let k=0;k<w.length;k++){const [i,j]=P.ps[k];r[j]+=u[i]*w[k];r[i]-=u[j]*w[k]}return r});
 return {A:basis(A).map(x=>x[1]),bad,hits};
}
function positiveRays(n,A,bad){const rays=[];for(let S=1;S<(1<<n);S++)if(!(S&bad)){
 const J=Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)),R=A.map(r=>J.map(i=>r[i])),B=basis(R).map(x=>x[1]),m=J.length;
 // Independent cofactor null vector for rank exactly m-1.
 if(B.length!==m-1)continue;
 let c=J.map((_,j)=>(j%2?-1n:1n)*det(B.map(r=>r.filter((_,i)=>i!==j))));
 check(c.some(x=>x!==0n)&&R.every(r=>dot(r,c)===0n),"cofactor null");
 if(c.every(x=>x<0n))c=c.map(x=>-x);if(!c.every(x=>x>0n))continue;
 let v=Array(n).fill(0n);J.forEach((i,j)=>v[i]=c[j]);rays.push(prim(v));
 }return rays;
}
// Independent rational Gaussian elimination of A_J v=0, sum v=1,
// over every candidate support, with exact consistency checks.
const frac=(a,b=1n)=>{check(b!==0n,"fraction");if(b<0n){a=-a;b=-b}let g=gcd(a,b)||1n;return[a/g,b/g]};
const fsub=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),fdiv=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
function solve(R,m){let A=R.map(r=>r.map(x=>frac(x))),p=0;for(let j=0;j<m;j++){let k=A.findIndex((r,i)=>i>=p&&r[j][0]!==0n);if(k<0)continue;[A[p],A[k]]=[A[k],A[p]];let z=A[p][j];A[p]=A[p].map(x=>fdiv(x,z));for(let i=0;i<A.length;i++)if(i!==p&&A[i][j][0]){let z=A[i][j];A[i]=A[i].map((x,l)=>fsub(x,fmul(z,A[p][l])))}p++}
 if(A.some(r=>r.slice(0,m).every(x=>!x[0])&&r[m][0])||p!==m)return null;return A.slice(0,m).map(r=>r[m])}
function independentRays(n,A,bad){const rays=[];for(let S=1;S<(1<<n);S++)if(!(S&bad)){let J=Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)),R=A.map(r=>[...J.map(i=>r[i]),0n]);R.push([...J.map(()=>1n),1n]);let z=solve(R,J.length);stat.subsetRankChecks++;if(!z||!z.every(x=>x[0]>0n))continue;let B=z.reduce((a,x)=>a*x[1],1n),v=Array(n).fill(0n);J.forEach((i,j)=>v[i]=z[j][0]*(B/z[j][1]));rays.push(prim(v))}return rays;}
function fibre(P,a,u,verify=false){const n=P.n,C=constraints(P,a,u),{A,bad,hits}=C,rays=positiveRays(n,A,bad);
 if(!sum(u)){check(hits.length===0,"zero hits");return {...C,rays,canon:Array(n).fill(0n),dim:null}}
 check(rays.length>0,"nonempty cone");let v=Array(n).fill(0n);for(const r of rays)v=v.map((x,i)=>x+r[i]);const S=supp(v),J=Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i)),d=J.length-rank(A.map(r=>J.map(i=>r[i])))-1;
 check(d>=0&&rank(rays)-1===d,"dimension via vertices");const canon=hits.length?prim(v):Array(n).fill(0n);
 if(verify){let rr=independentRays(n,A,bad);check(rr.map(key).sort().join(";")===rays.map(key).sort().join(";"),"independent vertices");stat.affineDimensionChecks++;
  stat.fibres++;stat.extremeRays+=rays.length;if(d===0)stat.unique++;else stat.nonunique++;if(n-pop(bad)-rank(A.map(r=>r.filter((_,i)=>!(bad&(1<<i)))))-1!==d)stat.naiveDimensionFailures++;
  for(const r of rays)if(!hits.every(t=>t&supp(r)))stat.strictBoundaryVertices++;
 }return {...C,rays,canon,dim:d,S};
}
function accepts(C,v){return !(supp(v)&C.bad)&&C.hits.every(t=>t&supp(v))&&C.A.every(r=>dot(r,v)===0n)}
// Independent pair comparator: forward full tensor-row space and independent Boolean paired support graph.
// Inspect actual terminal f,g, never use wedge or backward test sets.
function direct(P,a,u,v){stat.oraclePairs++;const p=P.p,n=P.n,B=Array.from({length:p},()=>[]),q=[];
 function add(a,z){let w=insert(B[a],z);if(w)q.push([a,w])}add(a,tensor(u,v));let cross=true;
 for(let h=0;h<q.length;h++){const [a,z]=q[h];stat.oracleNodes++;for(const [f,g] of P.queries[a]){let checkrow=tensor(f,g).map((x,i)=>x-tensor(g,f)[i]);if(dot(z,checkrow))cross=false}
 if(!cross)break;for(const e of P.es[a]){let M=e.M,z1=Array(n*n).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++)z1[k*n+l]+=z[i*n+j]*M[i][k]*M[j][l];add(e.b,z1)}}
 if(!cross)return false;
 const ss=[[a,supp(u),supp(v)]],seen=new Set([ss[0].join(",")]);for(let h=0;h<ss.length;h++){const [a,s,t]=ss[h];stat.oracleNodes++;for(const [f,g] of P.queries[a])if(Boolean(s&supp(g))!==Boolean(t&supp(g)))return false;
 for(const e of P.es[a]){let S=0,T=0;for(let j=0;j<n;j++){if(s&(1<<j))S|=e.rs[j];if(t&(1<<j))T|=e.rs[j]}let id=[e.b,S,T].join(",");if(!seen.has(id)){seen.add(id);ss.push([e.b,S,T])}}}
 return true;
}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function pay(C,u,f){const vs=C.rays.map(r=>[dot(r,f),sum(r)]),L=vs.reduce((a,b)=>cmp(a,b)<=0n?a:b),H=vs.reduce((a,b)=>cmp(a,b)>=0n?a:b);
 let ans=[];for(const z of [L,H]){let S=0,v=Array(u.length).fill(0n);C.rays.forEach((r,i)=>{if(cmp(vs[i],z)===0n){S|=supp(r);v=v.map((x,j)=>x+r[j])}});let attained=C.hits.every(t=>t&S);check(accepts(C,v)===attained,"endpoint status");if(attained)check(cmp([dot(v,f),sum(v)],z)===0n,"payoff endpoint");else stat.unattainedEndpoints++;const zz=frac(z[0],z[1]);ans.push({value:str(zz),attained,faceSupport:S});}
 stat.payoffBounds++;return ans;
}
let seed=495;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n}
function test(n,raw,Q,id){const P=prepare(n,raw,Q);stat.networks++;stat.modes+=P.p;stat.crossRanks+=P.B.reduce((a,r)=>a+r.length,0);stat.preimageTests+=P.T.reduce((a,r)=>a+r.size,0);
 for(let a=0;a<P.p;a++)for(let j=0;j<12;j++){let u=Array.from({length:n},(_,i)=>BigInt(j===0?1:j<=n?Number(i===j-1):rnd(4)));if(!sum(u))u[0]=1n;let C=fibre(P,a,u,true);check(accepts(C,u),"u in class");check(accepts(C,C.canon)||C.hits.length===0,"canon in fibre");
  check(direct(P,a,u,C.canon),"canonical equivalence");
  for(const r of C.rays){let v=u.map((x,i)=>x+r[i]);check(accepts(C,v),"mixed ray");check(direct(P,a,u,v),"mixed ray direct");stat.mixedOracleChecks++;check(direct(P,a,u,r)===accepts(C,r),"ray guard");}
  for(let k=0;k<5;k++){let v=Array.from({length:n},()=>BigInt(rnd(4)));let ok=accepts(C,v);check(ok===direct(P,a,u,v),"pair oracle");if(ok){check(key(fibre(P,a,v).canon)===key(C.canon),"canonical pair");stat.canonicalPairChecks++}}
  for(const e of P.es[a]){let x=rowmul(u,e.M),y=rowmul(C.canon,e.M),b=fibre(P,e.b,x),c=fibre(P,e.b,y);check(key(b.canon)===key(c.canon),"stable representative");stat.dynamicUpdates++}
  const f=Array.from({length:n},()=>BigInt(rnd(9)-4)),bounds=pay(C,u,f);for(const r of C.rays){let v=u.map((x,i)=>2n*x+3n*r[i]),z=[dot(v,f),sum(v)],l=bounds[0].value.map(BigInt),h=bounds[1].value.map(BigInt);check(cmp(l,z)<=0n&&cmp(z,h)<=0n,"payoff mixed bound");stat.payoffSampleChecks++}if(full)records.push({type:"fibre",id,a,u:str(u),A:C.A.map(str),bad:C.bad,hits:C.hits,rays:C.rays.map(str),canonical:str(C.canon),dim:C.dim,objective:str(f),bounds});
 }
 if(full)records.push({type:"network",id,n,edges:raw,queries:Q,backwards:P.B.map(r=>r.map(x=>str(x[1]))),tests:P.T.map(t=>Array.from(t))});
}
for(let id=0;id<60;id++){const n=2+id%4,p=1+Math.floor(id/4)%3,raw=Array.from({length:p},(_,a)=>Array.from({length:rnd(3)},()=>({b:rnd(p),M:Array.from({length:n},()=>Array.from({length:n},()=>rnd(3)?rnd(3):0))}))),Q=Array.from({length:p},()=>Array.from({length:1+rnd(3)},()=>{let g=Array.from({length:n},()=>rnd(3));return [g.map(x=>rnd(x+1)),g]}));test(n,raw,Q,id)}
// Pairwise-odds graph: positive induced components and isolated vertices.
for(let n=2;n<=6;n++)for(let j=0;j<25;j++){let Q=[],adj=Array(n).fill(0);
 for(const [i,k] of pairs(n))if(rnd(3)===0){adj[i]|=1<<k;adj[k]|=1<<i;let f=Array(n).fill(0),g=Array(n).fill(0);f[i]=1;g[i]=g[k]=1;Q.push([f,g])}
 const P=prepare(n,[[]],[Q]);stat.graphContracts++;
 for(let S=1;S<(1<<n);S++){let u=Array.from({length:n},(_,i)=>S&(1<<i)?BigInt(i+1):0n),C=fibre(P,0,u),iso=0,alive=S,components=0;
 for(let i=0;i<n;i++)if(!adj[i]){iso|=1<<i;alive&=~(1<<i)}
 let seen=0;for(let i=0;i<n;i++)if((alive&(1<<i))&&!(seen&(1<<i))){components++;let q=[i];seen|=1<<i;for(let h=0;h<q.length;h++){let m=adj[q[h]]&alive&~seen;for(let k=0;k<n;k++)if(m&(1<<k)){q.push(k);seen|=1<<k}}}
 check(C.dim===components+pop(iso)-1&&C.S===(alive|iso),"graph dimension and maximum support");stat.graphFibres++;stat.graphDimensionChecks++;if(full)records.push({type:"graph",n,adj,S,components,iso,dim:C.dim,maxSupport:C.S,vertices:C.rays.map(str)});
 }}
// Singular interior rank, nonnegative face, undefined boundary, and continuation distinction.
const examples=[];
function special(name,P,u,expected){let C=fibre(P,0,u,true);check(C.dim===expected,"special dim "+name);examples.push({name,u:str(u),dim:C.dim,rays:C.rays.map(str)});stat.specialChecks++}
const ratio=[[[2,0,1],[2,2,2]],[[1,0,0],[1,1,0]]];
special("interior exceptional",prepare(3,[[]],[ratio]),[1n,1n,2n],1);
special("interior generic",prepare(3,[[]],[ratio]),[2n,1n,2n],0);
special("continuation resolves exceptional",prepare(3,[[{b:0,M:[[1,0,0],[0,0,1],[0,1,0]]}]],[ratio]),[1n,1n,2n],0);
special("nonnegative face",prepare(3,[[]],[[[[0,1,1],[1,1,1]]]]),[1n,0n,0n],0);
special("strict undefined boundary",prepare(3,[[]],[[[[1,0,0],[1,1,0]]]]),[1n,1n,0n],1);
const eP=prepare(4,[[]],[[[[1,0,0,0],[1,1,0,0]],[[0,0,1,0],[0,0,1,1]]]]);
const eU=[1n,1n,1n,1n],eC=fibre(eP,0,eU,true),constant=pay(eC,eU,[1n,1n,1n,1n]),one=pay(eC,eU,[1n,1n,0n,0n]);
check(eC.rays.every(r=>!accepts(eC,r))&&constant.every(b=>b.attained)&&one.every(b=>!b.attained),"optimal face union");stat.specialChecks++;
examples.push({name:"optimal face union",dim:eC.dim,rays:eC.rays.map(str),constant,componentMass:one});
if(full)records.push({type:"specialPayoff",rays:eC.rays.map(str),constant,componentMass:one});
console.log(JSON.stringify(full?{...stat,examples,records}:{...stat,examples}));
