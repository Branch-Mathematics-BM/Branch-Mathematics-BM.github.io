// Run 381: exact parity-likelihood posterior receiver over GF(2).
function basis(rows,n){const b=Array(n).fill(0);let r=0;for(let v of rows){for(let i=n-1;i>=0&&v;i--)if((v>>>i)&1){if(b[i])v^=b[i];else{b[i]=v;r++;break}}}return {b,r}}
function contains(B,v){for(let i=B.b.length-1;i>=0&&v;i--)if((v>>>i)&1){if(!B.b[i])return false;v^=B.b[i]}return v===0}
function span(rows){let s=[0];for(let r of rows)s.push(...s.map(v=>v^r));return [...new Set(s)]}
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1}
function add(m,k,v){if(!v)return;const w=(m.get(k)||0n)+v;if(w)m.set(k,w);else m.delete(k)}
function get(m,k){return m.get(k)||0n}
function eq(a,b){if(a!==b)throw Error(String(a)+" != "+String(b))}
let counts={fixtures:0,zeroEvidence:0,targetFourier:0,distribution:0,cutRank:0,cutSupport:0,monomialWitness:0,splitReplay:0,normProducts:0,prunedProducts:0,maxPruned:0,maxFull:0,strictWorkSavings:0};
function dp(rows,n,T,prune,verifyCuts=false){const R=rows.map(r=>r.mask),Tb=basis(T,n),suf=[];for(let i=0;i<=rows.length;i++)suf.push(basis([...R.slice(i),...T],n));const joint=suf[0].r;let m=new Map([[0,1n]]),work=0,peak=1,structPeak=1,trace=[];
for(let i=0;i<rows.length;i++){
const {mask,d,a}=rows[i],next=new Map;for(let [x,v] of m){for(let [y,w] of [[x,d],[x^mask,a]])if(w&&(!prune||contains(suf[i+1],y))){add(next,y,v*BigInt(w));work++}}
m=next;peak=Math.max(peak,m.size);
let PB=basis(R.slice(0,i+1),n),dim=PB.r+suf[i+1].r-joint,struct=2**dim;structPeak=Math.max(structPeak,struct);trace.push([i+1,m.size,dim]);
if(prune&&m.size>struct)throw Error("support exceeds interface");
if(verifyCuts&&prune){let P=span(PB.b.filter(Boolean)),S=span(basis(R.slice(i+1),n).b.filter(Boolean)),TS=span(T),keep=P.filter(x=>contains(suf[i+1],x));eq(keep.length,struct);counts.cutRank++;
for(let x of m.keys()){if(!keep.includes(x))throw Error("bad support");counts.cutSupport++}
for(let x of keep){let found=false;for(let t of TS)if(S.includes(x^t)){found=true;break}if(!found)throw Error("monomial witness missing");counts.monomialWitness++}
}
}
return {m,work,peak,structPeak,trace}}
function direct(rows,n,T){let targets=span(T),coeff=new Map(targets.map(s=>[s,0n])),joint=Array(2**T.length).fill(0n);for(let x=0;x<2**n;x++){let w=1n;for(let r of rows)w*=BigInt(r.d+(parity(r.mask&x)?-r.a:r.a));let y=0;for(let i=0;i<T.length;i++)y|=parity(x&T[i])<<i;joint[y]+=w;for(let t of targets)coeff.set(t,coeff.get(t)+(parity(x&t)?-w:w))}
return {coeff,joint}}
function walsh(m,T){let out=[];for(let y=0;y<2**T.length;y++){let w=0n;for(let q=0;q<2**T.length;q++){let t=0;for(let i=0;i<T.length;i++)if((q>>>i)&1)t^=T[i];w+=parity(y&q)?-get(m,t):get(m,t)}out.push(w)}return out}
function check(rows,n,T,split){const f=dp(rows,n,T,false),p=dp(rows,n,T,true,n<=10),r=direct(rows,n,T),targets=span(T),dist=walsh(p.m,T);for(let t of targets){eq(get(p.m,t),get(f.m,t));eq(get(p.m,t)*(1n<<BigInt(n)),r.coeff.get(t));counts.targetFourier++}
for(let i=0;i<dist.length;i++){eq(dist[i]*(1n<<BigInt(n-T.length)),r.joint[i]);if(dist[i]<0n)throw Error("negative posterior");counts.distribution++}
eq(dist.reduce((a,b)=>a+b,0n),get(p.m,0)*(1n<<BigInt(T.length)));
if(get(p.m,0)===0n){counts.zeroEvidence++;if(dist.some(x=>x))throw Error("impossible evidence not zero")}
if(split!==undefined){const L=rows.slice(0,split),R=rows.slice(split),suffix=dp(R,n,T,false).m,left=dp(L,n,T,false).m,keep=basis([...R.map(r=>r.mask),...T],n);for(let t of targets){let z=0n;for(let [x,v] of left)if(contains(keep,x))z+=v*get(suffix,x^t);eq(z,get(p.m,t));counts.splitReplay++}}
counts.normProducts+=f.work;counts.prunedProducts+=p.work;if(p.work<f.work)counts.strictWorkSavings++;counts.maxPruned=Math.max(counts.maxPruned,p.peak);counts.maxFull=Math.max(counts.maxFull,f.peak);return {full:[f.work,f.peak],pruned:[p.work,p.peak,p.structPeak],trace:p.trace,evidence:String(get(p.m,0)),target:targets.map(t=>[t,String(get(p.m,t))]),distributionNumerators:dist.map(String)}
}
let seed=381;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let ledger=[];
for(let k=0;k<420;k++){const n=2+rand(8),m=1+rand(15),rows=[];for(let i=0;i<m;i++){let d=1+rand(5),a=rand(2*d+1)-d;rows.push({mask:rand(2**n),d,a})}let T=[],rank=1+rand(Math.min(3,n));while(T.length<rank){let x=1+rand(2**n-1);if(!contains(basis(T,n),x))T.push(x)}const split=rand(m+1);counts.fixtures++;ledger.push({n,rows,T,split,result:check(rows,n,T,split)})}
// Shared syndrome: each marginal is uninformative for target x1 XOR x2 until both observed.
const pair=check([{mask:1,d:5,a:3},{mask:2,d:5,a:3}],2,[3],1);
eq(pair.evidence,"25");eq(pair.target[1][1],"9"); // posterior parity zero = (25+9)/(2*25)=17/25
// Contradictory deterministic observations produce zero evidence.
const contradiction=check([{mask:1,d:1,a:1},{mask:1,d:1,a:-1}],2,[1],1);eq(contradiction.evidence,"0");
// Same likelihoods, different order; compare locality vs separated repeated unary factors.
const n=14,T=[1<<(n-1)],local=[],separated=[];for(let i=0;i<n;i++){let a={mask:1<<i,d:7,a:i%2?3:2},b={mask:1<<i,d:5,a:i%3?2:-1};local.push(a,b);separated.push(a);if(i+1<n)local.push({mask:(1<<i)^(1<<(i+1)),d:9,a:4})}
for(let r of local)if(!separated.includes(r))separated.push(r);
let loc=check(local,n,T,7),sep=check(separated,n,T,7);eq(loc.evidence,sep.evidence);eq(JSON.stringify(loc.target),JSON.stringify(sep.target));
console.log(JSON.stringify({counts,pair,contradiction,large:{n,T,localRows:local,separatedRows:separated,local:loc,separated:sep},...(typeof process!=="undefined"&&process.argv.includes("--full")?{ledger}:{})},null,2));
