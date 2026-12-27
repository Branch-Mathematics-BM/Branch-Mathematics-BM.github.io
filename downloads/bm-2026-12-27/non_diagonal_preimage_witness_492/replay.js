// Run 492: finite permission-typed support queries; integer replay.
const assert=(x,m)=>{if(!x)throw Error(m)};
const full=process.argv.includes("--full"), records=[];
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
let seed=492;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n};
const stat={systems:0,contracts:0,tests:0,edges:0,pairs:0,finite:0,guardPairs:0,closureChecks:0,updateChecks:0,strictDynamic:0,diagonalBoundFailures:0,permutationChecks:0,counterCases:0,counterBFS:0,counterSteps:0,maxCounter:0};
function tables(n,es){const N=1<<n;return es.map(row=>row.map(e=>{
 const im=new Int32Array(N),pre=new Int32Array(N);
 for(let s=1;s<N;s++){const bit=s&-s;im[s]=im[s^bit]|e.r[31-Math.clz32(bit)]}
 for(let t=1;t<N;t++)for(let i=0;i<n;i++)if(e.r[i]&t)pre[t]|=1<<i;
 return {...e,im,pre};
}))}
function backwards(n,k,es){const N=1<<n,p=es.length,dist=new Int32Array(p*N).fill(-1),q=[],incoming=Array.from({length:p},()=>[]);
 for(let a=0;a<p;a++)for(const e of es[a])incoming[e.b].push([a,e]);
 for(let a=0;a<p;a++)for(let t=1;t<N;t++)if(pop(t)===n-k){dist[a*N+t]=0;q.push(a*N+t)}
 for(let h=0;h<q.length;h++){const x=q[h],b=x>>n,t=x&(N-1);
  for(const [a,e] of incoming[b]){const u=e.pre[t],y=a*N+u;if(u&&dist[y]<0){dist[y]=dist[x]+1;q.push(y)}}}
 return dist;
}
function oracle(n,k,es){const N=1<<n,p=es.length,M=N*N,rev=Array.from({length:p*M},()=>[]),d=new Int32Array(p*M).fill(-1),q=[];
 const tests=Array.from({length:N},(_,i)=>i).filter(t=>pop(t)===n-k);
 for(let a=0;a<p;a++)for(let s=0;s<N;s++)for(let u=0;u<N;u++){const x=a*M+s*N+u;
  if(tests.some(t=>Boolean(t&s)!==Boolean(t&u))){d[x]=0;q.push(x)}
  for(const e of es[a])rev[e.b*M+e.im[s]*N+e.im[u]].push(x)}
 for(let h=0;h<q.length;h++){const x=q[h];for(const y of rev[x])if(d[y]<0){d[y]=d[x]+1;q.push(y)}}
 return d;
}
function guarded(n,k,es,a,s,u){const N=1<<n;let best=Infinity;
 for(const [S,U] of [[s,u],[u,s]])for(let i=0;i<n;i++)if((S&(1<<i))&&!(U&(1<<i))){
  const q=[[a,i,U,0]],seen=new Set([((a*n+i)*N+U)]);
  for(let h=0;h<q.length;h++){const [b,j,V,d]=q[h];if(d>=best)continue;
   if(pop(V)<=k){best=d;break}
   for(const e of es[b]){const bit=e.r[j];if(!bit)continue;const W=e.im[V];if(W&bit)continue;const l=31-Math.clz32(bit),x=(e.b*n+l)*N+W;if(!seen.has(x)){seen.add(x);q.push([e.b,l,W,d+1])}}
  }
 }
 return best===Infinity?-1:best;
}
function choose(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z)}
function run(n,kind,raw,id){const N=1<<n,p=raw.length,es=tables(n,raw);stat.systems++;stat.edges+=raw.reduce((a,b)=>a+b.length,0);
 for(let k=0;k<n;k++){stat.contracts++;const B=backwards(n,k,es),O=oracle(n,k,es),C=new Int32Array(p*N),classCounts=[];
  for(let a=0;a<p;a++){let cset=new Set;for(let s=0;s<N;s++){let c=s;for(let i=0;i<n;i++){let yes=true;for(let t=1;t<N;t++)if(B[a*N+t]>=0&&(t&(1<<i))&&!(s&t)){yes=false;break}if(yes)c|=1<<i}C[a*N+s]=c;cset.add(c)}classCounts.push(cset.size)}
  let max=0,finite=0;for(let a=0;a<p;a++)for(let s=0;s<N;s++){const c=C[a*N+s];assert(C[a*N+c]===c,"idempotence");stat.closureChecks++;
   for(const e of es[a]){assert(C[e.b*N+e.im[c]]===C[e.b*N+e.im[s]],"update");stat.updateChecks++}
   for(let u=0;u<N;u++){let d=Infinity;for(let t=1;t<N;t++){const b=B[a*N+t];if(b>=0&&Boolean(t&s)!==Boolean(t&u))d=Math.min(d,b)}d=d===Infinity?-1:d;
    assert(d===O[(a*N+s)*N+u],"oracle");assert((d<0)===(c===C[a*N+u]),"closure class");stat.pairs++;
    if(d>=0){finite++;stat.finite++;max=Math.max(max,d);assert(d<=p*(N-1-choose(n,k)),"backward bound");if(d>p*(n-1-k))stat.diagonalBoundFailures++;if(d>0)stat.strictDynamic++}
    if(kind!=="relation"&&(n<=4||((a*N+s)*N+u)%19===0)){const g=guarded(n,k,es,a,s,u);assert(g===d,"guard");if(g>0){let cap=0;for(let j=k+1;j<=Math.min(n-1,Math.max(pop(s),pop(u)));j++)cap+=choose(n-1,j);assert(g<=p*n*cap,"guard bound")}stat.guardPairs++}
    if(kind==="permutation"){assert(d<=0,"permutation");stat.permutationChecks++}
   }
  }
  stat.tests+=B.filter(x=>x>=0).length;
  if(full)records.push({type:"contract",id,n,k,kind,edges:raw,preimageDepths:Array.from(B),closures:Array.from(C),classCounts,pairDistances:Array.from(O),max,finite});
 }
}
for(let j=0;j<80;j++){const n=2+j%5,p=1+Math.floor(j/5)%4,kind=["partial","total","relation","permutation"][Math.floor(j/20)];
 const raw=Array.from({length:p},(_,a)=>Array.from({length:1+rnd(3)},()=>{let r;
  if(kind==="permutation"){let v=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=rnd(i+1);[v[i],v[j]]=[v[j],v[i]]}r=v.map(i=>1<<i)}
  else if(kind==="relation")r=Array.from({length:n},()=>rnd(1<<n));
  else r=Array.from({length:n},()=>{const i=rnd(n+(kind==="partial"?1:0));return i===n?0:1<<i});
  return {b:rnd(p),r};
 }));run(n,kind,raw,j)}
// Exact binary counter family: k immortal guards and one additional marker.
function counter(m,k,p,total){const n=2*m+k+2,marker=2*m,sink=marker+1,guards=Array.from({length:k},(_,i)=>sink+1+i),X=1<<marker,B=1<<sink,G=guards.reduce((a,i)=>a|(1<<i),0);
 let U=G;for(let i=0;i<m;i++)U|=1<<(2*i);
 const maps=[];
 for(let j=0;j<m;j++){const r=Array.from({length:n},(_,i)=>1<<i);
 for(let i=0;i<j;i++){r[2*i]=B;r[2*i+1]=1<<(2*i)}
 r[2*j]=1<<(2*j+1);r[2*j+1]=B;maps.push(r)}
 const fin=Array.from({length:n},(_,i)=>1<<i);
 for(let i=0;i<m;i++){fin[2*i]=B;fin[2*i+1]=total?1<<guards[0]:0}maps.push(fin);
 const raw=Array.from({length:p},(_,a)=>a===p-1?maps.map(r=>({b:0,r})):[{b:a+1,r:Array.from({length:n},(_,i)=>1<<i)}]);
 const image=(s,r)=>{let t=0;while(s){let b=s&-s;s^=b;t|=r[31-Math.clz32(b)]}return t};
 // Explicit proof path, with every invalid increment tested for permanent poison.
 let v=U;const route=[];
 for(let x=0;x<(1<<m)-1;x++){let j=0;while(x&(1<<j))j++;
  for(let l=0;l<=m;l++)if(l!==j)assert(image(v,maps[l])&B,"wrong action must poison");
  v=image(v,maps[j]);assert(!(v&B)&&pop(v)===m+k,"valid counter");
  const next=x+1;for(let i=0;i<m;i++)assert(Boolean(v&(1<<(2*i+1)))===Boolean(next&(1<<i)),"count");
  route.push(j);stat.counterSteps++;
 }
 for(let l=0;l<m;l++)assert(image(v,maps[l])&B,"overflow");
 v=image(v,fin);assert(v===G,"finish");route.push(m);
 const expected=p*(1<<m);stat.counterCases++;stat.maxCounter=Math.max(stat.maxCounter,expected);
 // Independent direct pair BFS, no pruning on poison, for tractable sizes.
 let d=-1,seenCount=0;
 if(m<=8){const q=[[0,U|X,U,0]],seen=new Set(["0:"+ (U|X)+":"+U]);
  for(let h=0;h<q.length;h++){const [a,s,u,depth]=q[h];
   if(s!==u&&(pop(s)<=k||pop(u)<=k)){d=depth;break}
   for(const e of raw[a]){const S=image(s,e.r),V=image(u,e.r),id=e.b+":"+S+":"+V;if(!seen.has(id)){seen.add(id);q.push([e.b,S,V,depth+1])}}
  }
  seenCount=seen.size;assert(d===expected,"counter BFS");stat.counterBFS++;
 }
 if(full)records.push({type:"counter",m,k,p,total,n,edges:raw,initial:[U|X,U],expected,oracle:d<0?null:d,seenCount,route});
}
for(let m=1;m<=12;m++)for(let k=0;k<=2;k++)for(const p of [1,3]){counter(m,k,p,false);if(k)counter(m,k,p,true)}
console.log(JSON.stringify(full?{summary:stat,records}:stat));
