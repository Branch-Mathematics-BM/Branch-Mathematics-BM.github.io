// Run 393: exact shared-calibration rank count receiver.
let seed=39320261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(x,m){if(!x)throw Error(m);}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b>0n,'denominator');let g=gcd(a,b);return [a/g,b/g];}
const Z=rat(0),O=rat(1);
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function neg(a){return [-a[0],a[1]];}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1]);}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
function str(a){return a[1]===1n?String(a[0]):a.join('/');}
function sum(a){return a.reduce(add,Z);}
function rise(n,r){let a=1n;for(let j=0;j<r;j++)a*=BigInt(n+j);return a;}
function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
function moments(a,b,m){let r=[O];for(let i=0;i<m;i++)r.push(mul(r[i],rat(a+i,b+i)));return r;}
function receiver(n,K){K=K.slice().sort((a,b)=>a-b);let P=[[O]],last=0,updates=0,momentScalings=0;
for(let k of K){let j=P.length-1,M=last?moments(last,k,j):[O],Q=Array.from({length:j+2},()=>Array(j+2).fill(Z));
for(let a=0;a<=j;a++)for(let b=0;b<=j;b++)if(P[a][b][0]){let c=mul(P[a][b],M[a]);momentScalings++;
Q[a][b+1]=add(Q[a][b+1],c);Q[a+1][b]=add(Q[a+1][b],c);Q[a+1][b+1]=add(Q[a+1][b+1],neg(c));updates+=3;}
P=Q;last=k;}
let m=K.length,M=last?moments(last,n+1,m):[O],p=Array(m+1).fill(Z);for(let a=0;a<=m;a++)for(let b=0;b<=m;b++)if(P[a][b][0]){p[b]=add(p[b],mul(P[a][b],M[a]));momentScalings++;}
assert(eq(sum(p),O)&&p.every(x=>x[0]>=0n),'law');return {p,updates,momentScalings};}
function independent(n,K){let p=[O];for(let k of K){let Q=Array(p.length+1).fill(Z);for(let j=0;j<p.length;j++){Q[j]=add(Q[j],mul(p[j],rat(k,n+1)));Q[j+1]=add(Q[j+1],mul(p[j],rat(n+1-k,n+1)));}p=Q;}return p;}
function brute(n,K){let counts=Array(K.length+1).fill(0n),m=K.length,full=(1<<m)-1;
function rec(c,S,z){if(c===n&&S===full){counts[z]++;return;}if(c<n)rec(c+1,S,z);for(let i=0;i<m;i++)if(!(S&(1<<i)))rec(c,S|(1<<i),z+(c>=K[i]?1:0));}
rec(0,0,0);let total=counts.reduce((s,v)=>s+v,0n),expected=1n;for(let j=1;j<=m;j++)expected*=BigInt(n+j);assert(total===expected,'order count');return {p:counts.map(x=>rat(x,total)),total};}
function expectedMoments(n,K){let N=n+1,mean=sum(K.map(k=>rat(N-k,N))),pair=Z;
for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){let k=Math.min(K[i],K[j]),l=Math.max(K[i],K[j]);let marg=rat(BigInt(N-k)*BigInt(N-l),BigInt(N)*BigInt(N)),cov=rat(BigInt(k)*BigInt(N-l),BigInt(N)*BigInt(N)*BigInt(N+1));pair=add(pair,add(marg,cov));}return [mean,mul(rat(2),pair)];}
function check(n,K,id,doBrute=true){let R=receiver(n,K),p=R.p,m=K.length,I=independent(n,K),B=doBrute?brute(n,K):null;
if(B)for(let j=0;j<=m;j++)assert(eq(p[j],B.p[j]),'oracle');
let [e1,e2]=expectedMoments(n,K);assert(eq(sum(p.map((v,i)=>mul(v,rat(i)))),e1),'mean');assert(eq(sum(p.map((v,i)=>mul(v,rat(i*(i-1))))),e2),'factorial second');
let equal=K.every(k=>k===K[0]),equalChecks=0;if(equal){let k=K[0];for(let j=0;j<=m;j++){let x=rat(choose(m,j)*rise(n+1-k,j)*rise(k,m-j),rise(n+1,m));assert(eq(x,p[j]),'beta-binomial');equalChecks++;}}
return {id,n,K,p:p.map(str),independent:I.map(str),different:p.some((v,j)=>!eq(v,I[j])),orders:B?String(B.total):null,comparisons:B?m+1:0,updates:R.updates,momentScalings:R.momentScalings,mean:str(e1),factorialSecond:str(e2),equalChecks};}
let rows=[];
for(let n=1;n<=4;n++)for(let m=1;m<=4;m++){function rec(K,k){if(K.length===m){rows.push(check(n,K,'grid'));return;}for(let j=k;j<=n;j++)rec(K.concat(j),j);}rec([],1);}
for(let z=0;z<180;z++){let n=1+rnd(5),m=1+rnd(5),K=Array.from({length:m},()=>1+rnd(n));rows.push(check(n,K,z));}
rows.push(check(1,[1,1],'shared_median'));rows.push(check(3,[1,2,3],'heterogeneous'));
let large=[];for(let z=0;z<30;z++){let n=10+rnd(91),m=2+rnd(11),k=1+rnd(n);large.push(check(n,Array(m).fill(k),'beta_'+z,false));}
large.push(check(1000,Array.from({length:36},(_,j)=>20+27*j),'large_mixed',false));
let all=rows.concat(large),summary={};for(let k of ['comparisons','updates','momentScalings','equalChecks'])summary[k]=all.reduce((s,r)=>s+r[k],0);
let totalOrders=rows.reduce((s,r)=>s+BigInt(r.orders),0n),different=all.filter(r=>r.different).length,last=large.at(-1);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:393,exhaustiveFixtures:rows.length,analyticOnlyFixtures:large.length,summary,totalOrders:String(totalOrders),differentIndependence:different,differencesAtLeastTwo:all.filter(r=>r.K.length>=2&&r.different).length,examples:rows.slice(-2),largeMixed:{n:last.n,m:last.K.length,updates:last.updates,momentScalings:last.momentScalings,mean:last.mean,factorialSecond:last.factorialSecond,extremes:[last.p[0],last.p.at(-1)]},...(full?{rows,large}: {})},null,2));
