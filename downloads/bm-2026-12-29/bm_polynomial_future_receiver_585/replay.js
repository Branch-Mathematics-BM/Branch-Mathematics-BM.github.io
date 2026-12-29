// Run 585. Exact integer finite-difference certificates and independent word enumeration.
// Node.js: node run585.js [--full]. No dependencies.
let assertions=0; const groups=[];
function check(x){assertions++;if(!x)throw Error('assertion '+assertions)}
const trim=p=>{while(p.length>1&&p.at(-1)===0n)p.pop();return p};
const add=(p,q)=>trim(Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0n)+(q[i]||0n)));
const scale=(p,s)=>trim(p.map(v=>v*s));
function mul(p,q){let out=Array(p.length+q.length-1).fill(0n);p.forEach((a,i)=>q.forEach((b,j)=>out[i+j]+=a*b));return trim(out)}
function val(p,x){return p.reduceRight((a,b)=>a*x+b,0n)}
function shift(p){return p.reduceRight((a,b)=>add(mul(a,[1n,1n]),[b]),[0n])}
const diff=p=>add(shift(p),scale(p,-1n)), same=(p,q)=>p.length===q.length&&p.every((a,i)=>a===q[i]), str=p=>p.map(String);
let fac=1n,fall=[1n];
for(let N=1;N<=20;N++){fac*=BigInt(N);fall=mul(fall,[-BigInt(N-1),1n]);for(let trial=0;trial<18;trial++){let p=trial===0?fall:Array.from({length:N+1},(_,k)=>BigInt((k*17+trial*13+k*k*7)%19-9));if(!p[N])p[N]=1n;
let ds=[p];for(let j=0;j<N-1;j++)ds.push(diff(ds.at(-1)));
check(ds.at(-1).length===2);check(ds.at(-1)[1]===fac*p[N]);for(let x=-7;x<=7;x++){let v=0n,c=1n;for(let j=0;j<N;j++){v+=c*val(p,BigInt(x+j));c=-c*BigInt(N-1-j)/BigInt(j+1)}// sign is (-1)^j
check(v===((N-1)%2?-1n:1n)*val(ds.at(-1),BigInt(x)))}
if(trial===0){for(let j=0;j<N-1;j++)check(val(p,BigInt(j))===val(p,BigInt(j+1)));check(val(p,BigInt(N-1))!==val(p,BigInt(N)));}
// Exact values from direct repeated shifts, not symbolic differencing.
let witness=[];for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){let t=-1;for(let k=0;k<N;k++)if(val(p,BigInt(x+k))!==val(p,BigInt(y+k))){t=k;break}check((t<0)===(x===y));witness.push([x,y,t])}
groups.push({type:'translation',N,trial,p:str(p),differences:ds.map(str),witness})}}
function wordObs(x,fs,H,k){let out=[H(x)];if(k>0)for(const f of fs)out.push(...wordObs(f(x),fs,H,k-1));return out}
const sq=x=>x*x, inc=x=>x+1n, cube=x=>x*x*x;
for(const [label,fs,H,rule] of [
['square-only',[sq],sq,(x,y)=>x*x===y*y],
['both-square-and-increment',[sq,inc],sq,(x,y)=>x===y],
['cube-increment',[inc],cube,(x,y)=>x===y],
['sign-flip',[x=>-x],sq,(x,y)=>x*x===y*y]]){
let pairs=[];for(let x=-8n;x<=8n;x++)for(let y=-8n;y<=8n;y++){let a=wordObs(x,fs,H,1),b=wordObs(y,fs,H,1),c=wordObs(x,fs,H,3),d=wordObs(y,fs,H,3);check(a.every((h,i)=>h===b[i])===rule(x,y));check(c.every((h,i)=>h===d[i])===rule(x,y));pairs.push([String(x),String(y),a.map(String),b.map(String),rule(x,y)])}groups.push({type:'alphabet',label,pairs})}
// Exact coefficient comparisons of difference identities in bivariate form via separability.
check(same(add(mul([0n,0n,1n],[0n,0n,1n]),[0n]),[0n,0n,0n,0n,1n]));
check(same(add(shift([0n,0n,1n]),[0n,0n,-1n]),[1n,2n]));
check(same(diff(diff([0n,0n,0n,1n])),[6n,6n]));
// Two-shift algebraic witness: current cube output injective over reals, but x^3-y^3
// cannot generate a nonzero polynomial of degree 2, e.g. increment difference.
// Independent finite shift-register words, quadratic shift register signs survive only until observation.
for(let n=2;n<=10;n++){let groupset=[];const shiftF=x=>x.slice(1).concat(0n), quadF=x=>x.slice(1).concat(x[0]*x[0]);const H=x=>x[0];for(let trial=0;trial<40;trial++){let x=Array.from({length:n},(_,j)=>BigInt((trial*11+j*7)%5-2));let y=x.slice();let k=trial%n;y[k]+=1n;for(const [tag,f] of [['shift',shiftF],['quadratic',quadF]]){let a=wordObs(x,[f],H,n+1),b=wordObs(y,[f],H,n+1);check(a.findIndex((v,i)=>v!==b[i])===k);check(a.slice(0,n).every((v,i)=>v===x[i]));groupset.push({tag,x:x.map(String),y:y.map(String),first:k,a:a.map(String),b:b.map(String)})}}groups.push({type:'register',n,groupset})}
const compact={run:585,assertions,groups:groups.length,translation:{degrees:[1,20],polynomials:360,sharp:'N-1'},alphabet:{pairs:1156,depth:3},register:{dimensions:[2,10],pairs:720,sharp:'n-1'},scope:'fixed total polynomial transitions and exact observation equality; no finite-bit or complexity claim'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
