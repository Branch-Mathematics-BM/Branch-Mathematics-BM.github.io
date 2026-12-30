// Run 631: persistent latent-mode probe moments. Node.js [--full].
const D=8n,Q=12n;
let seed=6312026,checks=0,horizons=0,rankChecks=0,wordRows=0,momentRows=0,posteriorChecks=0,zeroEvidence=0,adaptiveNodes=0,adaptiveLeaves=0,pointPairs=0,duplicates=0,rankDeficits=0,invisible=0,delayed=0,sharpChecks=0,interpolationChecks=0,redrawMismatch=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
const sum=a=>a.reduce((s,v)=>s+v,0n),prod=a=>a.reduce((s,v)=>s*v,1n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),degree=a=>a.reduce((s,v)=>s+v,0);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function normalize(a){let g=a.reduce(gcd,0n);return g?a.map(v=>v/g):a}
function basis(rows){let b=[];for(let row of rows){let r=row.slice();for(let {p,v} of b)if(r[p]){let a=v[p],c=r[p];r=normalize(r.map((x,i)=>a*x-c*v[i]))}let p=r.findIndex(x=>x!==0n);if(p>=0)b.push({p,v:normalize(r)})}return b}
function indices(m,T){let r=[];function rec(a,left){if(a.length===m){r.push(a);return}for(let i=0;i<=left;i++)rec([...a,i],left-i)}rec([],T);return r.sort((a,b)=>degree(a)-degree(b)||a.join(',').localeCompare(b.join(',')))}
function mon(x,a){return prod(x.map((t,i)=>t**BigInt(a[i])))}
function plus(a,j){return a.map((v,i)=>i===j?v+1:v)}
function point(f,l,z){return f.ks.map((k,a)=>BigInt(f.channel[z][a][l>=k?1:0]))}
function worlds(f){return f.L.flatMap(l=>f.channel.map((_,z)=>({l,z,theta:point(f,l,z)})))}
function nativeRow(f,W,w){return W.map(({l,z})=>prod(w.map(([a,y])=>{let v=BigInt(f.channel[z][a][l>=f.ks[a]?1:0]);return y?v:D-v})))}
function words(m,T){let all=[[]],level=[[]];for(let t=1;t<=T;t++){level=level.flatMap(w=>Array.from({length:m},(_,a)=>[[...w,[a,0]],[...w,[a,1]]]).flat());all.push(...level)}return all}
function law(n){let a=Array(n).fill(0n);for(let i=0n;i<Q;i++)a[rnd(n)]++;return a}
function unit(n,i){return Array.from({length:n},(_,j)=>i===j?Q:0n)}
const fixtures=[
{name:'persistent vs averaged',L:[0],ks:[1],channel:[[[0,0]],[[4,4]],[[8,8]]],p:[6n,0n,6n],q:[0n,12n,0n]},
{name:'same response different capacity',L:[0,1],ks:[1],channel:[[[0,8]],[[8,0]]],p:[12n,0n,0n,0n],q:[0n,0n,0n,12n]},
{name:'equal separate marginals, changed correlation',L:[0,1],ks:[1],channel:[[[0,8]],[[8,0]]],p:[6n,0n,0n,6n],q:[0n,6n,6n,0n]}
];
for(let i=0;i<102;i++){let m=1+rnd(3),z=1+rnd(3),L=[0,1,2,3,Infinity],ks=Array.from({length:m},()=>1+rnd(5)),channel=Array.from({length:z},()=>Array.from({length:m},()=>[rnd(9),rnd(9)]));let n=L.length*z,p=law(n),q=i%11===0?p.slice():law(n);if(i%9===0){p=unit(n,rnd(n));q=unit(n,rnd(n))}
fixtures.push({name:'generated '+i,L,ks,channel,p,q})}
let full=[];
for(let f of fixtures){let {p,q}=f,W=worlds(f),m=f.ks.length,Theta=W.map(w=>w.theta),N=new Set(Theta.map(t=>t.join(','))).size;duplicates+=W.length-N;
let allT=[];for(let T=0;T<=4;T++){horizons++;let A=indices(m,T),R=A.map(a=>Theta.map(t=>mon(t,a)));let S=words(m,T),B=S.map(w=>nativeRow(f,W,w));momentRows+=R.length;wordRows+=B.length;let e=basis(R),k=basis(B);rankChecks++;ok(e.length===k.length&&basis([...e.map(x=>x.v),...k.map(x=>x.v)]).length===e.length,'native word row space');
let mp=R.map(r=>dot(r,p)),mq=R.map(r=>dot(r,q)),bp=B.map(r=>dot(r,p)),bq=B.map(r=>dot(r,q));
let sameM=mp.every((v,i)=>v===mq[i]),sameW=bp.every((v,i)=>v===bq[i]);ok(sameM===sameW,'law quotient');if(sameM)invisible++;if(e.length<N)rankDeficits++;
for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){let eqM=R.every(r=>r[i]===r[j]),eqW=B.every(r=>r[i]===r[j]);ok(eqM===eqW&&(T===0||eqM===(Theta[i].join(',')===Theta[j].join(','))),'world distinction');pointPairs++}
let stage=[];if(T>0){let sub=indices(m,T-1);for(let prior of [p,q])for(let a=0;a<m;a++)for(let y of [0,1]){let n=Theta.map((t,i)=>prior[i]*(y?t[a]:D-t[a])),Z=sum(n),directZ=dot(nativeRow(f,W,[[a,y]]),prior);ok(Z===directZ,'evidence');if(!Z)zeroEvidence++;
let vals=sub.map(alpha=>{let now=dot(Theta.map(t=>mon(t,alpha)),prior),shift=dot(Theta.map(t=>mon(t,plus(alpha,a))),prior);let expected=y?shift:D*now-shift,actual=dot(Theta.map(t=>mon(t,alpha)),n);ok(expected===actual,'moment numerator update');posteriorChecks++;if(Z)ok(actual*Z===expected*sum(n),'posterior ratio');return expected});stage.push({a,y,Z,vals});}}
allT.push({T,rank:e.length,same:sameM,mp,mq,stage});}
let earliest=allT.find(t=>!t.same)?.T??null;if(earliest&&earliest>1)delayed++;
// Distinct response points recovered by a single formal separating linear form and Lagrange products.
// base D+1 gives exact distinct encodings of integer coordinates.
let keys=Theta.map(t=>sum(t.map((v,j)=>v*(D+1n)**BigInt(j)))),keySet=[...new Set(keys)];ok(keySet.length===N,'linear separator');
for(let k of keySet){let denom=prod(keySet.filter(z=>z!==k).map(z=>k-z));let vals=keys.map(x=>prod(keySet.filter(z=>z!==k).map(z=>x-z)));for(let j=0;j<W.length;j++){ok(vals[j]===(keys[j]===k?denom:0n),'Lagrange indicator');interpolationChecks++}ok(dot(vals,p)===denom*sum(p.filter((_,j)=>keys[j]===k)),'p point mass');ok(dot(vals,q)===denom*sum(q.filter((_,j)=>keys[j]===k)),'q point mass')}
let sameInf=keySet.every(k=>sum(p.filter((_,j)=>keys[j]===k))===sum(q.filter((_,j)=>keys[j]===k)));if(sameInf)ok(earliest===null,'infinite equivalence');
for(let a=0;a<m;a++){let first=dot(Theta.map(t=>t[a]),p),second=dot(Theta.map(t=>t[a]**2n),p);if(second*Q!==first**2n)redrawMismatch++}
// Independent adaptive native path vs descending unnormalized moment receipt, T=4.
let policies=[];for(let prior of [p,q])for(let k=0;k<3;k++){let leaves=[];let n=4;let current=Object.fromEntries(indices(m,n).map(a=>[a.join(','),dot(Theta.map(t=>mon(t,a)),prior)]));
function visit(weights,receipt,t,hist,seq){adaptiveNodes++;let I=indices(m,t);for(let a of I)ok(receipt[a.join(',')]===dot(Theta.map(th=>mon(th,a)),weights),'adaptive receipt');if(!t){adaptiveLeaves++;let mass=sum(weights);ok(mass===dot(nativeRow(f,W,seq),prior),'native leaf likelihood');leaves.push([hist,mass]);return}
let action=(k+hist.split('1').length+t)%m;for(let y of [0,1]){let M={};for(let a of indices(m,t-1)){let v=receipt[a.join(',')],sv=receipt[plus(a,action).join(',')];M[a.join(',')]=y?sv:D*v-sv}let next=weights.map((w,i)=>{let {l,z}=W[i],v=BigInt(f.channel[z][action][l>=f.ks[action]?1:0]);return w*(y?v:D-v)});visit(next,M,t-1,hist+y,[...seq,[action,y]])}}
visit(prior,current,4,'',[]);ok(sum(leaves.map(l=>l[1]))===Q*D**4n,'adaptive total');policies.push({k,leaves})}
full.push({name:f.name,L:f.L.map(l=>Number.isFinite(l)?l:'infinity'),ks:f.ks,channel:f.channel,p,q,N,earliest,sameInf,Theta,allT,policies});
}
ok(full[0].earliest===2&&full[0].allT[1].same&&!full[0].allT[2].same,'mixture delay');
ok(full[1].sameInf&&full[1].N===2,'same response distinct capacity');
ok(full[2].earliest===1,'correlation control');
function choose(n,k){let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
function factorial(n){let a=1n;for(let i=1;i<=n;i++)a*=BigInt(i);return a}
let sharp=[];
for(let N=2;N<=12;N++){let d=N-1,A=Array.from({length:N},(_,i)=>BigInt(i)),v=A.map((_,i)=>(i%2?-1n:1n)*choose(d,i));let p=v.map(x=>x>0n?x:0n),q=v.map(x=>x<0n?-x:0n);ok(sum(p)===sum(q),'balanced masses');let result=[];for(let k=0;k<=d;k++){let a=dot(A.map(i=>i**BigInt(k)),v);ok(a===(k===d?(d%2?-1n:1n)*factorial(d):0n),'sharp finite differences');sharpChecks++;result.push(a)}sharp.push({N,denominator:d,p,q,deltaNumerators:result})}
const compact={run:631,seed:6312026,fixtures:fixtures.length,checks,horizons,rankChecks,wordRows,momentRows,posteriorChecks,zeroEvidence,adaptiveNodes,adaptiveLeaves,pointPairs,duplicates,rankDeficits,invisible,delayed,sharpChecks,interpolationChecks,redrawMismatch,controls:full.slice(0,3).map(f=>({name:f.name,N:f.N,earliest:f.earliest,sameInf:f.sameInf,ranks:f.allT.map(t=>t.rank)})),sharp};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

