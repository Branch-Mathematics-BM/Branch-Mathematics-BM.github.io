const full=process.argv.includes("--full");
let seed=6392026,checks=0;const rows=[],floats=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,msg){checks++;if(!v)throw Error(msg)}
function bin(n,k){let c=1n;for(let j=1;j<=k;j++)c=c*BigInt(n-j+1)/BigInt(j);return c}
function bits(x){return x===0n?0:x.toString(2).length}
function fixture(D0,raw,T,workload){const D=BigInt(D0),g=new Map();for(let [r,w] of raw){if(w)g.set(r,(g.get(r)||0n)+BigInt(w))}
const rates=[...g].sort((a,b)=>a[0]-b[0]).map(([r,w])=>[BigInt(r),w]),m=rates.length,W=rates.reduce((s,[,w])=>s+w,0n);
const all=[];for(let b=0;b<=T;b++)for(let a=0;a+b<=T;a++)all.push([a,b]);
const k=(a,b)=>a+","+b, d=new Map();let mm=0,ma=0,ms=0,tableMax=0;
let moments=Array(T+1).fill(0n);for(let [r,w] of rates){let p=w;for(let a=0;a<=T;a++){moments[a]+=p;ma++;if(a<T){p*=r;mm++}}}
for(let a=0;a<=T;a++)d.set(k(a,0),moments[a]);
for(let b=1;b<=T;b++)for(let a=0;a+b<=T;a++){let v=D*d.get(k(a,b-1))-d.get(k(a+1,b-1));mm++;ms++;d.set(k(a,b),v)}

let native=(a,b)=>rates.reduce((s,[r,w])=>s+w*r**BigInt(a)*(D-r)**BigInt(b),0n);
for(let [a,b] of all){let v=d.get(k(a,b));ok(v===native(a,b),"native power");ok(v>=0n,"positive");tableMax=Math.max(tableMax,bits(v));if(a+b<T){ok(d.get(k(a+1,b))+d.get(k(a,b+1))===D*v,"posterior total");if(!v)ok(!d.get(k(a+1,b))&&!d.get(k(a,b+1)),"zero evidence")}}
for(let t=0;t<=T;t++){let s=0n;for(let a=0;a<=t;a++)s+=bin(t,a)*d.get(k(a,t-a));ok(s===W*D**BigInt(t),"normalization")}
if(T<=8)for(let word=0;word<2**T;word++){let p=rates.map(([,w])=>w),a=0,b=0;for(let i=0;i<T;i++){let y=(word>>i)&1;if(y)a++;else b++;p=p.map((v,j)=>v*(y?rates[j][0]:D-rates[j][0]))}ok(p.reduce((s,v)=>s+v,0n)===d.get(k(a,b)),"native word")}
let queries=workload==="dense"?all:workload==="repeat"?Array(4*all.length).fill(all[rnd(all.length)]):workload==="sparse"?[all[rnd(all.length)],all[rnd(all.length)]]:Array(2*all.length).fill(0).map(()=>all[rnd(all.length)]);
let A=Math.max(...queries.map(x=>x[0])),B=Math.max(...queries.map(x=>x[1]));
let directPow=rates.map(([r,w])=>{let p=[w],q=[1n];for(let j=1;j<=A;j++)p.push(p[j-1]*r);for(let j=1;j<=B;j++)q.push(q[j-1]*(D-r));return [p,q]});
let cache=new Map(),cm=0,ca=0,lookups=0,misses=0,em=0,ea=0;
function power(r,n){let x=1n;while(n){if(n%2){x*=r;em++}n=Math.floor(n/2);if(n){r*=r;em++}}return x}

for(let [a,b] of queries){let key=k(a,b);lookups++;if(!cache.has(key)){misses++;let s=0n;for(let [p,q] of directPow){s+=p[a]*q[b];cm++;ca++}cache.set(key,s);let e=0n;for(let [r,w] of rates){e+=w*power(r,a)*power(D-r,b);em+=2;ea++}ok(e===s,"squared power cache")}ok(cache.get(key)===d.get(key),"cache equals table")}
const Q=queries.length,K=cache.size,P=all.length,pre=m*(A+B);
ok(cm===m*K&&ca===m*K&&mm===m*T+T*(T+1)/2&&ma===m*(T+1)&&ms===T*(T+1)/2,"counter formulas");
let maxPower=Math.max(...directPow.flat(2).map(bits));
rows.push({D:D0,raw,T,workload,m,W:String(W),Q,K,P,A,B,table:{mul:mm,add:ma,sub:ms,total:mm+ma+ms,lookup:Q,stored:P,maxBits:tableMax,peakUpper:P+T+2},cache:{mul:pre+cm,add:ca,total:pre+cm+ca,lookup:lookups,misses,stored:m*(A+B+2)+K,maxBits:Math.max(maxPower,...[...cache.values()].map(bits))},powerCache:{mul:em,add:ea,total:em+ea,stored:K},uncached:{mul:pre+m*Q,add:m*Q,total:pre+2*m*Q,stored:m*(A+B+2)},...(full?{queries,values:all.map(([a,b])=>[a,b,String(d.get(k(a,b)))])}:{})});
}
for(let T of [0,1,2,4,8,12,24,40])for(let m of [1,2,4,8,16,32])for(let work of ["sparse","repeat","mixed","dense"]){let D=67;let raw=Array.from({length:m},(_,i)=>[Math.floor(i*D/Math.max(1,m-1)),1+rnd(19)]);if(m>1)raw.push([...raw[0]]);fixture(D,raw,T,work)}
for(let j=0;j<100;j++){let D=2+rnd(31),raw=Array.from({length:1+rnd(12)},()=>[rnd(D+1),rnd(17)]);raw.push([rnd(D+1),1]);fixture(D,raw,rnd(13),["sparse","repeat","mixed","dense"][rnd(4)])}
for(let b=1;b<=30;b++){let t=1023/1024,p=Array.from({length:b+1},(_,a)=>t**a);for(let j=1;j<=b;j++)for(let a=0;a+j<=b;a++)p[a]=p[a]-p[a+1];let exact=2**(-10*b);floats.push({b,computed:p[0],exact,relativeError:Math.abs(p[0]-exact)/exact});}
let summary={bestCacheWins:rows.filter(r=>Math.min(r.cache.total,r.powerCache.total)<r.table.total).length,tableVsBestWins:rows.filter(r=>Math.min(r.cache.total,r.powerCache.total)>r.table.total).length,bestTies:rows.filter(r=>Math.min(r.cache.total,r.powerCache.total)===r.table.total).length,run:639,checks,fixtures:rows.length,queries:rows.reduce((s,r)=>s+r.Q,0),distinct:rows.reduce((s,r)=>s+r.K,0),tableWins:rows.filter(r=>r.table.total<r.cache.total).length,cacheWins:rows.filter(r=>r.table.total>r.cache.total).length,ties:rows.filter(r=>r.table.total===r.cache.total).length,byWorkload:Object.fromEntries(["sparse","repeat","mixed","dense"].map(w=>{let a=rows.filter(r=>r.workload===w);return [w,{fixtures:a.length,tableWins:a.filter(r=>r.table.total<r.cache.total).length,cacheWins:a.filter(r=>r.table.total>r.cache.total).length,ties:a.filter(r=>r.table.total===r.cache.total).length}]})),floatWrong:floats.filter(r=>r.computed!==r.exact).length,floatNegative:floats.filter(r=>r.computed<0).length,firstFloatWrong:floats.find(r=>r.computed!==r.exact)};
console.log(JSON.stringify({summary,floats,rows:full?rows:rows.filter(r=>(r.m===32&&r.T===24)||(r.m===1&&r.T===0))}));
