// Run 637: finite threshold-layer carrier under hidden Markov mode.
let seed=637;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let C={assertions:0,fixtures:0,horizons:0,cuts:0,binStates:0,nativeStates:0,transitionChecks:0,wordRows:0,nativeWordComparisons:0,rankChecks:0,labelPairs:0,posteriorChecks:0,zeroEvidence:0,topTailChecks:0,strictRankReduction:0,strictLabelReduction:0};function ck(x,m){C.assertions++;if(!x)throw Error(m)}
const sum=x=>x.reduce((a,b)=>a+b,0),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),truth=(l,k)=>l===-1||l>=k?1:0,dec=l=>l===-1?-1:Math.max(0,l-1);
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
function rank(rows){let B=[];for(let row of rows){let v=row.map(BigInt);for(let [j,u] of B){let x=v[j];if(x){v=v.map((z,k)=>z*u[j]-u[k]*x);let g=v.reduce(gcd,0n);if(g>1n)v=v.map(z=>z/g)}}let j=v.findIndex(x=>x!==0n);if(j>=0)B.push([j,v])}return B.length}
function cuts(ks,T){return [...new Set(ks.flatMap(k=>Array.from({length:T},(_,b)=>k+b)))].sort((a,b)=>a-b)}
function bin(l,D){return D.filter(k=>truth(l,k)).length}
function nativeLayers(K,ks,W,Tmax,Z){let idx=new Map(W.map((w,i)=>[w.join(","),i])), out=[[{w:[],v:W.map(()=>1)}]];
for(let t=1;t<=Tmax;t++){let old=out[t-1],rows=[{w:[],v:W.map(()=>1)}];for(let a=0;a<ks.length;a++)for(let y=0;y<2;y++)for(let suffix of old){let v=W.map(([l,z])=>{let h=truth(l,ks[a]),next=a===0?dec(l):l;return sum(Array.from({length:Z},(_,zz)=>K[a][h][z][y][zz]*suffix.v[idx.get([next,zz].join(","))]))});rows.push({w:[2*a+y,...suffix.w],v})}out.push(rows)}return out}
function compressed(K,ks,Tmax,Z){let layers=[];for(let t=0;t<=Tmax;t++){let D=cuts(ks,t),rep=[0,...D],states=rep.flatMap(l=>Array.from({length:Z},(_,z)=>[l,z]));let rows=[{w:[],v:states.map(()=>1)}],edges=[];if(t){let prev=layers[t-1];for(let a=0;a<ks.length;a++)for(let y=0;y<2;y++){let e=states.map(([l,z])=>{let h=truth(l,ks[a]),b=bin(a===0?dec(l):l,prev.D);return Array.from({length:Z},(_,zz)=>[b*Z+zz,K[a][h][z][y][zz]])});edges.push(e);for(let s of prev.rows)rows.push({w:[2*a+y,...s.w],v:e.map(es=>sum(es.map(([i,k])=>k*s.v[i])))})}}layers.push({D,states,rows,edges})}return layers}
let raw=[],summaries=[];
function run(id,K,ks,Z,Tmax,priors){C.fixtures++;let Lmax=Math.max(...ks)+Tmax+2,W=[...Array.from({length:Lmax+1},(_,i)=>i),-1].flatMap(l=>Array.from({length:Z},(_,z)=>[l,z]));let ix=new Map(W.map((w,i)=>[w.join(","),i]));for(let a=0;a<ks.length;a++)for(let h=0;h<2;h++)for(let z=0;z<Z;z++)ck(sum(K[a][h][z].flat())===2,"row kernel");
let N=nativeLayers(K,ks,W,Tmax,Z),B=compressed(K,ks,Tmax,Z),weights=W.map(()=>rnd(4));if(!sum(weights))weights[0]=1;let results=[];
for(let t=0;t<=Tmax;t++){C.horizons++;let b=B[t],D=b.D,ind=W.map(([l,z])=>bin(l,D)*Z+z),nn=N[t];C.cuts+=D.length;C.binStates+=b.states.length;C.nativeStates+=W.length;C.wordRows+=nn.length;ck(nn.length===b.rows.length,"row count");
for(let i=0;i<nn.length;i++){ck(eq(nn[i].w,b.rows[i].w),"word order");let x=ind.map(j=>b.rows[i].v[j]);ck(eq(x,nn[i].v),"native trace row");C.nativeWordComparisons+=W.length}
let r=rank(nn.map(s=>s.v)),rb=rank(b.rows.map(s=>s.v));ck(r===rb,"rank");C.rankChecks++;if(r<b.states.length)C.strictRankReduction++;
let sl=W.map((_,i)=>nn.map(z=>z.v[i]).join(",")),sb=b.states.map((_,i)=>b.rows.map(z=>z.v[i]).join(","));for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){ck((sl[i]===sl[j])===(sb[ind[i]]===sb[ind[j]]),"labels");C.labelPairs++}let labels=new Set(sb).size;if(labels<b.states.length)C.strictLabelReduction++;
if(t){let prev=B[t-1],agg=Array(b.states.length).fill(0);W.forEach((_,i)=>agg[ind[i]]+=weights[i]);
for(let a=0;a<ks.length;a++)for(let y=0;y<2;y++){let letter=2*a+y,next=Array(prev.states.length).fill(0),target=Array(prev.states.length).fill(0),nativeNext=Array(W.length).fill(0);
for(let i=0;i<W.length;i++){let [l,z]=W[i],h=truth(l,ks[a]),nxt=a===0?dec(l):l,bi=bin(nxt,prev.D),e=b.edges[letter][ind[i]];for(let zz=0;zz<Z;zz++){ck(e[zz][0]===bi*Z+zz&&e[zz][1]===K[a][h][z][y][zz],"well defined transition");C.transitionChecks++;target[bi*Z+zz]+=weights[i]*K[a][h][z][y][zz];nativeNext[ix.get([nxt,zz].join(","))]+=weights[i]*K[a][h][z][y][zz]}}
for(let j=0;j<b.states.length;j++)for(let [k,w] of b.edges[letter][j])next[k]+=agg[j]*w;ck(eq(next,target),"posterior joint mass");if(!sum(next))C.zeroEvidence++;
for(let i=0;i<prev.rows.length;i++){let x=dot(next,prev.rows[i].v),y2=dot(nativeNext,N[t-1][i].v);ck(x===y2,"posterior prediction");C.posteriorChecks++}}
for(let z=0;z<Z;z++){let top=ix.get([-1,z].join(","));for(let l of [D.at(-1),D.at(-1)+1,Lmax]){let j=ix.get([l,z].join(","));ck(sl[top]===sl[j],"top tail");C.topTailChecks++}}}
let extra=null;if(priors){let p=W.map(w=>priors[0].filter(x=>x.join(",")===w.join(",")).length),q=W.map(w=>priors[1].filter(x=>x.join(",")===w.join(",")).length);let a=nn.map(s=>dot(s.v,p)),d=nn.map(s=>dot(s.v,q));extra={equal:eq(a,d),differences:nn.map((s,i)=>a[i]!==d[i]?{word:s.w,p:a[i],q:d[i]}:null).filter(Boolean).slice(0,8)}}
results.push({T:t,cuts:D,nativeStates:W.length,states:b.states.length,rank:r,labels,words:nn.length,extra})}
let result={id,ks,Z,Tmax,results};summaries.push(result);raw.push({id,K,ks,Z,Tmax,W,weights,results,compressed:B.map(b=>({D:b.D,states:b.states,edges:b.edges,words:b.rows}))});return result}
function deterministic(Z,ks,func){return ks.map((_,a)=>[0,1].map(h=>Array.from({length:Z},(_,z)=>{let [y,zz]=func(a,h,z),r=Array.from({length:2},()=>Array(Z).fill(0));r[y][zz]=2;return r})))}
let ks=[1,2,4],K=deterministic(2,ks,(a,h,z)=>a===0?[0,h]:[z,z]),a=run("silent-status-transition",K,ks,2,3,[[[0,0]],[[1,0]]]);ck(a.results[1].extra.equal&&!a.results[2].extra.equal,"silent delayed");ck(a.results[2].extra.differences.some(x=>eq(x.word,[0,3])),"silent witness");
let k2=[1,1,4],K2=deterministic(2,k2,(a,h,z)=>a===0?[0,z]:[h^z,z]),b=run("joint-xor-marginals",K2,k2,2,2,[[[0,0],[1,1]],[[0,1],[1,0]]]);ck(!b.results[1].extra.equal,"correlation");
let K3=deterministic(2,ks,(a,h,z)=>[0,z]),c=run("all-silent",K3,ks,2,3,[[[0,0]],[[-1,0]]]);ck(c.results.every(x=>x.rank===1&&x.labels===1&&x.extra.equal),"all silent");
for(let i=0;i<54;i++){let Z=2+rnd(2),ks=[1,2+rnd(2),4],K=ks.map(()=>[0,1].map(()=>Array.from({length:Z},()=>{let r=Array.from({length:2},()=>Array(Z).fill(0));for(let k=0;k<2;k++)r[rnd(2)][rnd(Z)]++;return r})));run(i,K,ks,Z,i%9===0?4:3)}
let result={run:637,denominator:2,count:C,fixtures:summaries};if(process.argv.includes("--full"))result.raw=raw;console.log(JSON.stringify(result));
