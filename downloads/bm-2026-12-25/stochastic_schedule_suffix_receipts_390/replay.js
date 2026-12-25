// Run 390: suffix-indexed exact affine schedule receipts over GF(2).
let seed=39020261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(b,m){if(!b)throw Error(m);}
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
function apply(f,x,d){return f.reduce((v,r,j)=>v|(parity(r&(x|(1<<d)))<<j),0);}
function pull(f,t,d){let a=0;for(let j=0;j<d;j++)if(t&(1<<j))a^=f[j];return a;}
function insert(b,v){while(v){let j=31-Math.clz32(v);if(b[j])v^=b[j];else{b[j]=v;return;}}}
function key(B,x){return B.reduce((v,r,j)=>v|(parity(r&x)<<j),0);}
function coeff(B,r){for(let k=0;k<(1<<B.length);k++){let t=0;for(let j=0;j<B.length;j++)if(k&(1<<j))t^=B[j];if(t===r)return k;}throw Error('not in parent span');}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function compile(F,P,T,d){let n=F.length,M=1<<n,mask=(1<<d)-1,legal=Array.from({length:M},()=>[]),valid=Array(M).fill(false);valid[0]=true;
for(let s=0;s<M;s++)if(valid[s])for(let i=0;i<n;i++)if(!(s&(1<<i))&&(s&P[i])===P[i]){legal[s].push(i);valid[s|(1<<i)]=true;}
let B=Array(M),C=Array(M).fill(0n),tr=Array.from({length:M},()=>[]),b=[];for(let t of T)insert(b,t);B[M-1]=b.filter(Boolean);C[M-1]=1n;let output=T.map(t=>coeff(B[M-1],t));
for(let s=M-2;s>=0;s--)if(valid[s]){let b=[];for(let i of legal[s]){let u=s|(1<<i);C[s]+=C[u];for(let t of B[u])insert(b,pull(F[i],t,d)&mask);}B[s]=b.filter(Boolean);
for(let i of legal[s]){let u=s|(1<<i);tr[s].push(B[u].map(t=>{let a=pull(F[i],t,d);return [coeff(B[s],a&mask),(a>>d)&1];}));}}
return {B,C,legal,valid,tr,output};}
function step(tr,k){return tr.reduce((v,[a,b],j)=>v|((parity(a&k)^b)<<j),0);}
function obs(T,x){return key(T,x);}
function add(m,k,v){m.set(k,(m.get(k)||0n)+v);}
function read(m,N){return Array.from({length:N},(_,i)=>(m.get(i)||0n).toString());}
function lcmTo(n){let a=1n;for(let i=1n;i<=BigInt(n);i++)a=a*i/gcd(a,i);return a;}
function distribution(F,P,T,d,initial,Q,kind,compressed){let n=F.length,M=1<<n,L=lcmTo(n),D=Array.from({length:M},()=>new Map()),updates=0;for(let [x,w] of initial)add(D[0],compressed?key(Q.B[0],x):x,w);
for(let s=0;s<M-1;s++)if(Q.valid[s]){let a=Q.legal[s],factor=kind==='uniform'?1n:L/BigInt(a.length);
for(let j=0;j<a.length;j++){let i=a[j],u=s|(1<<i);for(let [x,w] of D[s]){let y=compressed?step(Q.tr[s][j],x):apply(F[i],x,d);add(D[u],y,w*factor);updates++;}}}
let out=new Map;for(let [x,w] of D[M-1]){let y=compressed?key(Q.output,x):obs(T,x);add(out,y,w);}
let total=kind==='uniform'?Q.C[0]:L**BigInt(n);return {out,total,updates,entries:D.reduce((s,m)=>s+m.size,0)};}
function enumerate(F,P,T,d,initial,Q){let n=F.length,M=1<<n,L=lcmTo(n),outU=new Map,outG=new Map,leaves=0;
function rec(s,x,w,g){if(s===M-1){let y=obs(T,x);add(outU,y,w);add(outG,y,g);leaves++;return;}let a=Q.legal[s];for(let i of a)rec(s|(1<<i),apply(F[i],x,d),w,g*L/BigInt(a.length));}
for(let [x,w] of initial)rec(0,x,w,w);return {outU,outG,leaves};}
function result(F,P,T,d,initial,id){let Q=compile(F,P,T,d),M=1<<F.length,N=1<<d,Z=1<<T.length,oracle=Array(M),ideals=0,classes=0,explicit=0,signatureChecks=0,transitions=0,strict=0;for(let s=M-1;s>=0;s--)if(Q.valid[s]){
ideals++;let K=new Map,S=new Map,ids=[],U=new Map,rank=Q.B[s].length;
for(let x=0;x<N;x++){let sig=s===M-1?String(obs(T,x)):Q.legal[s].map(i=>oracle[s|(1<<i)][apply(F[i],x,d)]).join(',');
if(!U.has(sig))U.set(sig,U.size);ids[x]=U.get(sig);let k=key(Q.B[s],x);assert(!K.has(k)||K.get(k)===sig,'bad merge');assert(!S.has(sig)||S.get(sig)===k,'not minimal');K.set(k,sig);S.set(sig,k);signatureChecks++;
if(s!==M-1)for(let j=0;j<Q.legal[s].length;j++){let i=Q.legal[s][j],u=s|(1<<i);assert(step(Q.tr[s][j],k)===key(Q.B[u],apply(F[i],x,d)),'update');transitions++;}
else assert(key(Q.output,k)===obs(T,x),'terminal');}
oracle[s]=ids;assert(K.size===(1<<rank),'rank');classes+=K.size;explicit+=N;if(K.size<N)strict++;}
let a=distribution(F,P,T,d,initial,Q,'uniform',true),b=distribution(F,P,T,d,initial,Q,'uniform',false),c=distribution(F,P,T,d,initial,Q,'greedy',true),e=distribution(F,P,T,d,initial,Q,'greedy',false),f=enumerate(F,P,T,d,initial,Q);
let U=read(a.out,Z),G=read(c.out,Z);assert(JSON.stringify(U)===JSON.stringify(read(b.out,Z))&&JSON.stringify(U)===JSON.stringify(read(f.outU,Z)),'uniform');
assert(JSON.stringify(G)===JSON.stringify(read(e.out,Z))&&JSON.stringify(G)===JSON.stringify(read(f.outG,Z)),'greedy');let W=initial.reduce((s,p)=>s+p[1],0n),ut=a.total*W,gt=c.total*W;assert(U.reduce((s,v)=>s+BigInt(v),0n)===ut&&G.reduce((s,v)=>s+BigInt(v),0n)===gt,'mass');let diff=U.some((v,j)=>BigInt(v)*gt!==BigInt(G[j])*ut);
return {id,d,F,P,T,initial:initial.map(([x,w])=>[x,String(w)]),ideals,classes,explicit,strict,signatureChecks,transitions,leaves:f.leaves,uniformOrders:String(Q.C[0]),initialRank:Q.B[0].length,uniform:{counts:U,total:String(ut)},greedy:{counts:G,total:String(gt)},differentLaws:diff,compressedUpdates:a.updates+c.updates,explicitUpdates:b.updates+e.updates,compressedEntries:a.entries+c.entries,explicitEntries:b.entries+e.entries};}
let rows=[];
for(let z=0;z<260;z++){let d=2+rnd(4),n=3+rnd(4),F=Array.from({length:n},()=>Array.from({length:d},()=>rnd(1<<(d+1)))),P=Array.from({length:n},(_,i)=>{let m=0;for(let j=0;j<i;j++)if(rnd(5)<(z%3))m|=1<<j;return m;}),T=Array.from({length:1+rnd(Math.min(d,3))},()=>1+rnd((1<<d)-1)),initial=Array.from({length:1+rnd(5)},()=>[rnd(1<<d),BigInt(1+rnd(5))]);rows.push(result(F,P,T,d,initial,z));}
// A resets zero, B resets one, C identity requires A. Orders ABC, ACB, BAC.
rows.push(result([[0],[2],[1]],[0,0,1],[1],1,[[0,1n]],'greedy_bias'));
// A swaps bits, B flips x0: under uniform schedules x0 is fair for either x1.
for(let x of [0,2])rows.push(result([[2,1],[5,2]],[0,0],[1],2,[[x,1n]],'law_only_'+x));
// Two reset tasks, both schedules erase the input; a state-dependent scheduler could still expose it.
rows.push(result([[0],[2]],[0,0],[1],1,[[0,1n],[1,1n]],'state_dependent_warning'));
let sum={};for(let k of ['ideals','classes','explicit','strict','signatureChecks','transitions','leaves','compressedUpdates','explicitUpdates','compressedEntries','explicitEntries'])sum[k]=rows.reduce((s,r)=>s+r[k],0);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:390,fixtures:rows.length,summary:sum,differentLaws:rows.filter(r=>r.differentLaws).length,strictActualUpdates:rows.filter(r=>r.compressedUpdates<r.explicitUpdates).length,examples:rows.slice(-4),...(full?{rows}:{})},null,2));
