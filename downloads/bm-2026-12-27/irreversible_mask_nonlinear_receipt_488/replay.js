// Run 488. Exact irreversible support receivers, no external inputs.
const full=process.argv.includes('--full'),rows=[],out={networks:0,contracts:0,modes:0,reachable_masks:0,minimal_masks:0,supports:0,closure_checks:0,transition_checks:0,pair_checks:0,distance_checks:0,strict_dynamic_penalties:0,full_support_modes:0,full_support_criterion_checks:0,naive_intersection_errors:0,one_mode_count_checks:0,sharp_cases:0,sharp_distances:0};
function ck(b,m){if(!b)throw Error(m)}
function pc(x){let n=0;while(x){x&=x-1;n++}return n}function range(n){return Array.from({length:n},(_,i)=>i)}function binom(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x)}
let seed=488;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function network(n,p,edges,name){let N=1<<n,A=N-1,E=range(p).map(i=>edges.filter(e=>e[0]===i));return {n,p,N,A,E,edges,name}}
function masks(g,i){let {N,A,E,p}=g,seen=new Uint8Array(p*N),Q=[i*N+A];seen[Q[0]]=1;for(let j=0;j<Q.length;j++){let m=Q[j]%N,a=Math.floor(Q[j]/N);for(let [,b,d]of E[a]){let v=b*N+(m&d);if(!seen[v]){seen[v]=1;Q.push(v)}}}let M=[...new Set(Q.map(x=>x%N))].sort((a,b)=>a-b),mins=range(g.n).map(s=>M.filter(m=>m&(1<<s)).filter(m=>!M.some(q=>q!==m&&(q&(1<<s))&&(q&m)===q)));return {M,mins,visited:Q.length}}
function closure(g,mins,S,k){let C=S;for(let s=0;s<g.n;s++)if(!(S&(1<<s))&&mins[s].every(m=>pc(m&S)>k))C|=1<<s;return C}
function current(g,S,k){return pc(S)>k?g.N:S}
// Independent Moore-style partition refinement, does not enumerate mask products.
function refine(g,k){let {p,N,E}=g;let C=range(p*N).map(x=>current(g,x%N,k));let rounds=0;while(true){let D=new Array(p*N),nchanges=0;for(let i=0;i<p;i++){let map=new Map;for(let s=0;s<N;s++){let key=[C[i*N+s],...E[i].map(([,j,d])=>C[j*N+(s&d)])].join(',');if(!map.has(key))map.set(key,map.size);D[i*N+s]=map.get(key)}let a=new Set(C.slice(i*N,(i+1)*N)).size;if(map.size>a)nchanges++}rounds++;C=D;if(!nchanges)return {C,rounds}}
}
// Independent shortest-witness oracle: backward breadth-first search on pairs.
function distances(g,k){let {p,N,E}=g,L=p*N*N,rev=Array.from({length:L},()=>[]),D=new Int32Array(L);D.fill(-1);let Q=[];for(let i=0;i<p;i++)for(let s=0;s<N;s++)for(let t=0;t<N;t++){let a=(i*N+s)*N+t;if(current(g,s,k)!==current(g,t,k)){D[a]=0;Q.push(a)}for(let [,j,d]of E[i])rev[(j*N+(s&d))*N+(t&d)].push(a)}for(let z=0;z<Q.length;z++)for(let a of rev[Q[z]])if(D[a]<0){D[a]=D[Q[z]]+1;Q.push(a)}return D}
// Closed-set counting using group sizes, no enumeration of individual supports.
function posetCount(g,k){let {n,A,edges}=g,ms=range(n).map(i=>edges.reduce((r,e)=>e[2]&(1<<i)?r&e[2]:r,A));let G=[];for(let i=0;i<n;i++){let v=G.find(x=>x.m===ms[i]);if(v)v.bits|=1<<i;else G.push({m:ms[i],bits:1<<i})}G.sort((a,b)=>pc(a.m)-pc(b.m));let counts=G.map(()=>0),branches=0;function count(i){if(i===G.length){branches++;return 1}let a=G[i],u=0,m=pc(a.bits);for(let j=0;j<i;j++)if((a.m&G[j].bits)===G[j].bits)u+=counts[j];let ans=0;for(let s=0;s<=m;s++)if(s===m||u+s<=k){counts[i]=s;ans+=binom(m,s)*count(i+1)}return ans}return {count:count(0),groups:G,branches}}
function test(g){let {n,p,N,A,E,edges,name}=g,MM=range(p).map(i=>masks(g,i));out.networks++;out.reachable_masks+=MM.reduce((s,m)=>s+m.visited,0);out.minimal_masks+=MM.reduce((s,m)=>s+m.mins.reduce((a,b)=>a+b.length,0),0);
for(let k=0;k<n;k++){out.contracts++;let ref=refine(g,k),dist=distances(g,k),cc=MM.map(m=>range(N).map(s=>closure(g,m.mins,s,k)));let table=[];
for(let i=0;i<p;i++){out.modes++;let {M,mins}=MM[i],C=cc[i],K=new Set(C).size,stat=1+range(k+1).reduce((s,j)=>s+binom(n,j),0);ck(K>=stat,'empty word rank');if(K>stat)out.strict_dynamic_penalties++;if(K===N)out.full_support_modes++;ck((K===N)===mins.every(L=>L.some(m=>pc(m)<=k+1)),'full-support criterion');out.full_support_criterion_checks++;let poset=p===1?posetCount(g,k):null;if(poset){ck(poset.count===K,'poset group count');out.one_mode_count_checks++}
let maxDistance=0,delayed=0,intersectionErrors=0,refToC=new Map,CToRef=new Map;for(let s=0;s<N;s++){out.supports++;let r=ref.C[i*N+s],c=C[s];ck((c&s)===s&&C[c]===c,'closure extent/idempotence');ck(current(g,s,k)===current(g,c,k),'current decode');ck(!refToC.has(r)||refToC.get(r)===c,'partition closure');ck(!CToRef.has(c)||CToRef.get(c)===r,'closure partition');refToC.set(r,c);CToRef.set(c,r);
let sigClosure=s;for(let z=0;z<n;z++)if(!(s&(1<<z))&&M.every(m=>!(m&(1<<z))||pc(m&s)>k))sigClosure|=1<<z;ck(sigClosure===c,'all masks comparator');out.closure_checks++;
let bad=s;for(let z=0;z<n;z++)if(!(s&(1<<z))&&pc(mins[z].reduce((a,b)=>a&b,A)&s)>k)bad|=1<<z;if(bad!==c){intersectionErrors++;out.naive_intersection_errors++}
for(let [,j,d]of E[i]){ck(cc[j][s&d]===cc[j][c&d],'canonical update');out.transition_checks++}
for(let t=0;t<N;t++){let w=dist[(i*N+s)*N+t],equiv=c===C[t];ck(equiv===(w<0),'distance equivalence');out.pair_checks++;if(w>=0){let bound=Math.max(s&~t?p*Math.max(0,pc(t)-k):0,t&~s?p*Math.max(0,pc(s)-k):0);ck(w<=bound,'witness bound');out.distance_checks++;if(w>maxDistance)maxDistance=w;if(w>0)delayed++}}
}
table.push({mode:i,masks:M,mins,states:K,static:stat,closure:C,maxDistance,delayed,intersectionErrors,poset,oracleClasses:full?ref.C.slice(i*N,(i+1)*N):undefined,oracleDistances:full?Array.from(dist.slice(i*N*N,(i+1)*N*N)):undefined});}
if(full)rows.push({type:'contract',name,n,p,k,edges,refinementRounds:ref.rounds,table});
}}
for(let n=2;n<=6;n++)for(let p=1;p<=4;p++)for(let r=0;r<7;r++){let edges=[];for(let i=0;i<p;i++)for(let j=0;j<(r===0?1:1+rand(4));j++)edges.push([i,rand(p),r===0?(1<<n)-1:rand(1<<n)]);test(network(n,p,edges,'random-'+n+'-'+p+'-'+r))}
test(network(3,2,[[0,1,3],[0,1,5]],'incompatible-intersection'));
for(let n=2;n<=7;n++)for(let p=1;p<=5;p++)for(let k=0;k<n-1;k++){let A=(1<<n)-1,edges=[];for(let i=0;i<p-1;i++)edges.push([i,i+1,A]);for(let s=0;s<n-1;s++)edges.push([p-1,0,A^(1<<s)]);let g=network(n,p,edges,'sharp'),S=A,T=A^(1<<(n-1)),D=distances(g,k),w=D[S*g.N+T];ck(w===p*(n-1-k),'sharp length');out.sharp_cases++;out.sharp_distances+=w;if(full)rows.push({type:'sharp',n,p,k,edges,S,T,w})}
let special=network(3,2,[[0,1,3],[0,1,5]],'nonattainable-intersection'),m=masks(special,0);let example={masks:m.M,minMasks:m.mins,closureOf6:closure(special,m.mins,6,0),closureOf7:closure(special,m.mins,7,0),k:0};ck(example.closureOf6===7,'incompatible-path example');
console.log(JSON.stringify(full?{...out,example,rows}:{...out,example}));
