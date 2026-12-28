// Run 513. Node.js; --full emits every fixture record.
const full=process.argv.includes("--full"), rows=[], count={binary:0,likelihood:0,markov:0,markovMerge:0,gaussian:0,gaussianCoeff:0,varianceMerge:0,dp:0,posterior:0};
function ok(b,msg){if(!b)throw Error(msg)}
function emit(x){if(full)rows.push(x)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function pow(a,b){return BigInt(a)**BigInt(b)}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);return [n/g,d/g]}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function eq(a,b){return a[0]*b[1]===a[1]*b[0]}
function str(a){return a.map(String).join("/")}
const grid=[[1,2],[1,3],[2,3]], P=(i,p)=>rat(i?p[0]:p[1]-p[0],p[1]);
function signature(v){return v.map(x=>str(rat(x[0]*v[0][1],x[1]*v[0][0]))).join(",")}
function register(a,b,k,s){if(a.has(k))ok(a.get(k)===s,"class -> signature");else a.set(k,s);if(b.has(s))ok(b.get(s)===k,"signature -> class");else b.set(s,k)}
function* words(alphabet,n){if(n===0){yield [];return}for(const w of words(alphabet,n-1))for(const x of alphabet)yield [...w,x]}
function chain(w){if(!w.length)return null;let c=[0,0,0,0];for(let i=1;i<w.length;i++)c[2*w[i-1]+w[i]]++;return [w[0],w.at(-1),...c]}
function join(a,b){if(!a)return b;if(!b)return a;let c=a.slice(2).map((x,i)=>x+b[i+2]);c[2*a[1]+b[0]]++;return [a[0],b[1],...c]}
function literalMark(w,p,q,h){let l=P(w[0],h);for(let i=1;i<w.length;i++)l=mul(l,P(w[i],w[i-1]?q:p));return l}
function countMark(k,p,q,h){let l=P(k[0],h);for(let i=0;i<4;i++){let a=P(i%2,i>=2?q:p);l=mul(l,rat(a[0]**BigInt(k[i+2]),a[1]**BigInt(k[i+2])))}return l}
let bernF=new Map(),bernB=new Map(),markF=new Map(),markB=new Map(),classes=[],histConflicts=0;
for(let n=0;n<=10;n++){
 let fixed=[new Set(),new Set()], marks=new Map(), hist=new Map();
 for(const w of words([0,1],n)){
  let s=w.reduce((a,b)=>a+b,0), v=grid.map(p=>w.reduce((a,x)=>mul(a,P(x,p)),rat(1)));
  for(let i=0;i<grid.length;i++){let [a,b]=grid[i];ok(eq(v[i],rat(pow(a,s)*pow(b-a,n-s),pow(b,n))),"iid");count.likelihood++}
  register(bernF,bernB,[n,s].join(),signature(v));count.binary++;
  if(!n){emit({type:"binary",w,bern:[n,s],likelihood:v.map(str)});continue}
  let k=chain(w);ok(k[3]-k[4]===k[1]-k[0],"endpoint");
  let ml=[];for(const p of grid)for(const q of grid)for(const h of grid){let a=literalMark(w,p,q,h),b=countMark(k,p,q,h);ok(eq(a,b),"mark likelihood");ml.push(a);count.markov++}
  let sig=signature(ml), key=[k[0],...k.slice(2)].join();
  register(markF,markB,key,sig); fixed[k[0]].add(k.slice(2).join());marks.set(key,sig);
  let hk=[w[0],s].join();if(!hist.has(hk))hist.set(hk,key);else if(hist.get(hk)!==key)histConflicts++;
  for(let i=0;i<=n;i++){ok(JSON.stringify(join(chain(w.slice(0,i)),chain(w.slice(i))))===JSON.stringify(k),"merge chain");count.markovMerge++}
  emit({type:"binary",w,bern:[n,s],likelihood:v.map(str),mark:k,markLikelihood:ml.map(str)});
 }
 if(n){let want=1+(n-1)*n/2;ok(fixed.every(x=>x.size===want)&&marks.size===2*want,"sharp mark class count");classes.push([n,n+1,want,2*want])}
}
ok(bernF.size===66,"variable iid width");
function stats(w){return [w.length,w.reduce((s,x)=>s+x,0),w.reduce((s,x)=>s+x*x,0)]}
function m2(k){let [n,s,q]=k;return n?rat(n*q-s*s,n):rat(0)}
function mergedM2(a,b){let [n,s]=a,[m,t]=b;if(!n)return m2(b);if(!m)return m2(a);return add(add(m2(a),m2(b)),rat((m*s-n*t)**2,n*m*(n+m)))}
function residual(w,mu){return w.reduce((s,x)=>s+(x-mu)**2,0)}
let gF=new Map(),gB=new Map(),gKnownF=new Map(),gKnownB=new Map(),gMeanF=new Map(),gMeanB=new Map(),discrete=[];
let dp=new Set(["0,0"]);
for(let n=0;n<=6;n++){
 let states=new Set();
 for(const w of words([-2,-1,0,1,2],n)){
  let k=stats(w), [N,S,Q]=k;states.add([S,Q].join());count.gaussian++;
  let rr=[-2,-1,0,1,2].map(mu=>residual(w,mu));
  for(let i=0;i<5;i++){let mu=i-2;ok(rr[i]===Q-2*mu*S+N*mu*mu,"gaussian curve");count.gaussianCoeff++}
  // Known variance: remove parameter-independent Q; unknown variance: retain polynomial + n.
  register(gF,gB,k.join(),[N,...rr].join());
  register(gKnownF,gKnownB,[N,S].join(),rr.map(x=>x-rr[2]).join());
  register(gMeanF,gMeanB,[N,residual(w,1)].join(),[N,rr[3]].join());
  for(let i=0;i<=n;i++){let a=stats(w.slice(0,i)),b=stats(w.slice(i));let sum=a.map((x,j)=>x+b[j]);ok(sum.join()===k.join()&&eq(mergedM2(a,b),m2(k)),"variance merge");count.varianceMerge++}
  emit({type:"gaussian",w,receipt:k,residuals:rr,M2:str(m2(k)),populationVariance:n?str(mul(m2(k),rat(1,n))):null,unbiasedVariance:n>1?str(mul(m2(k),rat(1,n-1))):null});
 }
 ok(dp.size===states.size&&[...states].every(x=>dp.has(x)),"dp count");count.dp+=states.size;discrete.push([n,states.size,Math.ceil(Math.log2(states.size))]);
 let next=new Set();for(const k of dp){let [s,q]=k.split(",").map(Number);for(let x=-2;x<=2;x++)next.add([s+x,q+x*x].join())}dp=next;
}
let proportional=0,non=0;
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++)for(let e=1;e<=4;e++)for(let f=1;f<=4;f++){
 let x=[a,b,c],y=[d,e,f], same=a*e===b*d&&a*f===c*d, all=true;
 for(let prior of [[1,1,1],[1,2,3],[3,1,2]]){let u=x.map((v,i)=>v*prior[i]),v=y.map((v,i)=>v*prior[i]),U=u.reduce((p,q)=>p+q),V=v.reduce((p,q)=>p+q);let equal=u.every((z,i)=>z*V===v[i]*U);ok(equal===same,"posterior");all&&=equal;count.posterior++}
 if(all)proportional++;else non++;emit({type:"posterior",x,y,proportional:same});
}
console.log(JSON.stringify({run:513,count,classes,variableBernoulliClasses:bernF.size,markovClassesAllLengths:markF.size,histConflicts,gaussianClasses:gF.size,knownVarianceClasses:gKnownF.size,knownMeanClasses:gMeanF.size,discrete,proportional,non,...(full?{rows}:{})}));
