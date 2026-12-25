// Run 382: quotient for shared latent parity noise.
function basis(vs,n){let b=Array(n).fill(0),r=0;for(let v of vs)for(let i=n-1;i>=0&&v;i--)if(v>>>i&1){if(b[i])v^=b[i];else{b[i]=v;r++;break}}return {b,r}}
function reduce(B,v){for(let i=B.b.length-1;i>=0;i--)if((v>>>i&1)&&B.b[i])v^=B.b[i];return v}
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1}
function apply(rows,x){let y=0;for(let i=0;i<rows.length;i++)y|=parity(rows[i]&x)<<i;return y}
function columns(rows,n){return Array.from({length:n},(_,i)=>apply(rows,1<<i))}
const sum=a=>a.reduce((x,y)=>x+y,0n),eq=(a,b)=>{if(a!==b)throw Error(String(a)+" != "+String(b))};
let counts={fixtures:0,jointClasses:0,evidenceClasses:0,rawGroupStates:0,pairChecks:0,deterministicBinChecks:0,conditionalChecks:0,mixedBinChecks:0,rankChecks:0,isolationChecks:0,independencePosteriorFailures:0,independenceEvidenceFailures:0,evidenceOnlyBinFailures:0,evidenceOnlyEvidenceFailures:0,zeroEvidence:0,nuisanceCompressionFixtures:0,extraTargetClassFixtures:0};
function setup({n,h,A,B,T}){let m=A.length,k=T.length,J=basis(columns([...A,...T],n),m+k),E=basis(columns(A,n),m),bc=columns([...B,...Array(k).fill(0)],h),jr=basis([...columns([...A,...T],n),...bc],m+k).r-J.r,er=basis([...columns(A,n),...columns(B,h)],m).r-E.r;
let joint=new Map,evidence=new Map;for(let u=0;u<2**h;u++){let b=apply(B,u),j=reduce(J,b),e=reduce(E,b);if(!joint.has(j))joint.set(j,[]);joint.get(j).push(u);if(!evidence.has(e))evidence.set(e,[]);evidence.get(e).push(u)}
eq(joint.size,2**jr);eq(evidence.size,2**er);for(let us of joint.values())eq(us.length,2**(h-jr));for(let us of evidence.values())eq(us.length,2**(h-er));counts.rankChecks+=2+joint.size+evidence.size;return {J,E,joint,evidence,jr,er}}
function conditional(f,u){let {n,A,B,T,d,a,y}=f,b=apply(B,u),bins=Array(2**T.length).fill(0n);for(let x=0;x<2**n;x++){let r=apply(A,x)^b^y,w=1n;for(let i=0;i<A.length;i++)w*=BigInt(d[i]+((r>>>i&1)?-a[i]:a[i]));bins[apply(T,x)]+=w}return bins}
function mix(f,classes,cond){let out=Array(2**f.T.length).fill(0n);for(let us of classes){let w=sum(us.map(u=>BigInt(f.mass[u]))),v=cond[us[0]];for(let y=0;y<out.length;y++)out[y]+=w*v[y]}return out}
function samePosterior(a,b){let x=sum(a),y=sum(b);if(!x||!y)return x===y;return a.every((v,i)=>v*y===b[i]*x)}
function test(f){let {n,h,A,B,T,mass}=f,m=A.length,k=T.length,{J,E,joint,evidence,jr,er}=setup(f),raw=Array.from({length:2**h},(_,u)=>[u]),cond=raw.map(([u])=>conditional(f,u));counts.fixtures++;counts.rawGroupStates+=raw.length;counts.jointClasses+=joint.size;counts.evidenceClasses+=evidence.size;if(joint.size<raw.length)counts.nuisanceCompressionFixtures++;if(joint.size>evidence.size)counts.extraTargetClassFixtures++;
// Independent deterministic support oracle: each u has a uniform combined report/target coset.
let supports=[],es=[];for(let u=0;u<2**h;u++){let b=apply(B,u),v=new Map;for(let x=0;x<2**n;x++){let z=(apply(A,x)^b)|(apply(T,x)<<m);v.set(z,(v.get(z)||0)+1)}eq(v.size,2**J.r);for(let [z,w] of v){eq(w,2**(n-J.r));counts.deterministicBinChecks++}supports.push(v);es.push(new Set([...v.keys()].map(z=>z&((1<<m)-1))))}
for(let u=0;u<2**h;u++)for(let v=0;v<=u;v++){let bu=apply(B,u),bv=apply(B,v),j=reduce(J,bu)===reduce(J,bv),e=reduce(E,bu)===reduce(E,bv),over=[...supports[u].keys()].filter(z=>supports[v].has(z)).length,oe=[...es[u]].filter(z=>es[v].has(z)).length;eq(over,j?supports[u].size:0);eq(oe,e?es[u].size:0);counts.pairChecks+=2;if(j)for(let t=0;t<cond[u].length;t++){eq(cond[u][t],cond[v][t]);counts.conditionalChecks++}if(e){eq(sum(cond[u]),sum(cond[v]));counts.conditionalChecks++}}
// Every deterministic representative report with target zero isolates its class.
for(let us of joint.values()){let z=apply(B,us[0]),set=new Set(us),v=0n;for(let u=0;u<2**h;u++){let w=supports[u].get(z)||0;eq(w,set.has(u)?2**(n-J.r):0);counts.isolationChecks++;v+=BigInt(w)*BigInt(mass[u])}eq(v,sum(us.map(u=>BigInt(mass[u])))*(1n<<BigInt(n-J.r)))}
let full=mix(f,raw,cond),compressed=mix(f,[...joint.values()],cond),only=mix(f,[...evidence.values()],cond);for(let i=0;i<full.length;i++){eq(full[i],compressed[i]);counts.mixedBinChecks++}
if(sum(full)!==sum(only))counts.evidenceOnlyEvidenceFailures++;if(!samePosterior(full,only))counts.evidenceOnlyBinFailures++;if(!sum(full))counts.zeroEvidence++;
// Same single-bit marginals, artificial independent nuisance law.
let W=sum(mass.map(BigInt)),marg=Array.from({length:h},(_,i)=>sum(mass.map((w,u)=>u>>>i&1?BigInt(w):0n))),ind=Array(2**h).fill(0n).map((_,u)=>marg.reduce((p,q,i)=>p*((u>>>i&1)?q:W-q),1n));
let independent=Array(2**k).fill(0n);for(let u=0;u<ind.length;u++)for(let i=0;i<independent.length;i++)independent[i]+=ind[u]*cond[u][i];if(sum(independent)*W!==sum(full)*W**BigInt(h))counts.independenceEvidenceFailures++;if(!samePosterior(full,independent))counts.independencePosteriorFailures++;
return {jointRank:jr,evidenceRank:er,classes:[...joint.values()],evidenceClasses:[...evidence.values()],full:full.map(String),evidenceOnly:only.map(String),independent:independent.map(String),massTotal:String(W),independentMassTotal:String(W**BigInt(h))}
}
const hidden={n:1,h:1,A:[1],B:[1],T:[1],d:[5],a:[3],y:0,mass:[1,1]},corr={n:1,h:2,A:[1],B:[3],T:[1],d:[5],a:[3],y:0,mass:[1,0,0,1]},detect={n:1,h:1,A:[1,1],B:[0,1],T:[1],d:[1,1],a:[1,1],y:0,mass:[1,1]};
let examples=[hidden,corr,detect].map(f=>({f,out:test(f)}));eq(examples[0].out.full.join(),"10,10");eq(examples[0].out.evidenceOnly.join(),"16,4");eq(examples[1].out.full.join(),"16,4");eq(examples[1].out.independent.join(),"20,20");eq(examples[2].out.full.join(),"4,0");
let seed=382;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let ledger=[];
for(let i=0;i<420;i++){let n=1+rand(5),h=1+rand(4),m=1+rand(6),k=1+rand(Math.min(n,3)),A=Array.from({length:m},()=>rand(2**n)),B=Array.from({length:m},()=>rand(2**h)),T=[];while(T.length<k){let t=1+rand(2**n-1);if(reduce(basis(T,n),t))T.push(t)}
let d=Array.from({length:m},()=>1+rand(5)),a=d.map(x=>rand(2*x+1)-x),y=rand(2**m),mass=Array.from({length:2**h},()=>rand(5));if(!mass.some(x=>x))mass[0]=1;let f={n,h,A,B,T,d,a,y,mass};ledger.push({f,out:test(f)})}
console.log(JSON.stringify({counts,examples,...(typeof process!=="undefined"&&process.argv.includes("--full")?{ledger}:{})},null,2));
