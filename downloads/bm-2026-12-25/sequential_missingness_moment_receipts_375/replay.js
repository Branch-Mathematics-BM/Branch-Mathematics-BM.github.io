// Run 375: finite observed moments, sequential informative selection.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},S=a=>a[0]+"/"+a[1],Z=Q(0),O=Q(1),sum=a=>a.reduce(add,Z);
function check(ok,msg){if(!ok)throw Error(msg)}
function* comb(n,k,a=[],lo=0){if(!k){yield a;return}for(let i=lo;i<=n-k;i++) yield* comb(n,k-1,[...a,i],i+1)}
function moments(p,t){return Array.from({length:t+1},(_,j)=>sum(p.map((x,i)=>mul(x,Q(BigInt(i)**BigInt(j))))))}
function solve(A,b){let d=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<d;j++){let k=j;while(k<d&&!M[k][j][0])k++;if(k===d)return null;[M[j],M[k]]=[M[k],M[j]];let x=M[j][j];M[j]=M[j].map(v=>div(v,x));for(let i=0;i<d;i++)if(i!==j){let f=M[i][j];M[i]=M[i].map((v,h)=>sub(v,mul(f,M[j][h])))}}return M.map(r=>r[d])}
let counts={fixtures:0,bases:0,feasibleBases:0,stageContracts:0,wholeLawChecks:0,gridChecks:0,strictCollapseOverwidth:0,orderChanges:0,ignorabilityFailures:0,zeroSupportChecks:0,nontrivialCollapse:0,collapsedLawChecks:0,observedGridLaws:0,observedGridFibers:0};
function observedBounds(p,t){let m=p.length-1,b=moments(p,t),lo=null,hi=null;for(let I of comb(m+1,t+1)){counts.bases++;let x=solve(b.map((_,j)=>I.map(i=>Q(BigInt(i)**BigInt(j)))),b);if(!x||x.some(q=>cmp(q,Z)<0))continue;counts.feasibleBases++;let w=p.map(()=>Z);I.forEach((i,j)=>w[i]=x[j]);check(moments(w,t).every((v,j)=>!cmp(v,b[j])),"moment witness");if(!lo||cmp(w[0],lo[0])<0)lo=w;if(!hi||cmp(w[0],hi[0])>0)hi=w}check(lo&&hi,"empty feasible fiber");return [lo,hi]}
function tilt(q,g,upper){let a=upper?g:div(O,g);return div(mul(a,q),add(sub(O,q),mul(a,q)))}
function F(q,r,g,upper){return add(mul(r,q),mul(sub(O,r),tilt(q,g,upper)))}
function recover(p,r,g,upper){let a=upper?g:div(O,g),raw=p.map((q,i)=>mul(q,i===0?a:O)),u=raw.map(q=>div(q,sum(raw))),w=p.map((q,i)=>add(mul(r,q),mul(sub(O,r),u[i])));check(!cmp(sum(u),O)&&!cmp(sum(w),O),"normalization");for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++){check(cmp(mul(u[i],p[j]),mul(g,mul(u[j],p[i])))<=0,"odds restriction");counts.wholeLawChecks++}check(!cmp(w[0],F(p[0],r,g,upper)),"endpoint lift");return w}
let seed=375;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const rates=[Q(1,4),Q(1,2),Q(3,4),Q(1)],gammas=[Q(1),Q(3,2),Q(2),Q(4)];
const ledger=[],examples={};
for(let c=0;c<360;c++){let m=2+rand(6),t=1+rand(Math.min(3,m)),v=Array.from({length:m+1},()=>rand(7));if(!v.some(Boolean))v[0]=1;let p=v.map(i=>Q(i,v.reduce((a,b)=>a+b,0))),[l,h]=observedBounds(p,t);counts.fixtures++;
check(cmp(l[0],p[0])<=0&&cmp(p[0],h[0])<=0,"observed fixture");
for(let k=0;k<8;k++){let r1=rates[rand(rates.length)],g1=gammas[rand(gammas.length)],r2=rates[rand(rates.length)],g2=gammas[rand(gammas.length)];
let L=recover(recover(l,r2,g2,false),r1,g1,false),H=recover(recover(h,r2,g2,true),r1,g1,true),
cl=F(l[0],mul(r1,r2),mul(g1,g2),false),ch=F(h[0],mul(r1,r2),mul(g1,g2),true),
rl=F(F(l[0],r1,g1,false),r2,g2,false),rh=F(F(h[0],r1,g1,true),r2,g2,true);
counts.stageContracts++;let R=mul(r1,r2),G=mul(g1,g2);if(cmp(R,O)<0)for(let [s,w] of [[l,L],[h,H]]){let missing=w.map((z,i)=>div(sub(z,mul(R,s[i])),sub(O,R)));check(missing.every(z=>cmp(z,Z)>=0)&&!cmp(sum(missing),O),"collapsed missing distribution");for(let i=0;i<s.length;i++)for(let j=0;j<s.length;j++){check(cmp(mul(missing[i],s[j]),mul(G,mul(missing[j],s[i])))<=0,"collapsed ratio");counts.collapsedLawChecks++}}check(cmp(cl,L[0])<=0&&cmp(H[0],ch)<=0,"collapsed envelope invalid");
let row={fixture:c,m,t,v,observed:[S(l[0]),S(h[0])],r:[S(r1),S(r2)],gamma:[S(g1),S(g2)],sequential:[S(L[0]),S(H[0])],collapsed:[S(cl),S(ch)],reversed:[S(rl),S(rh)]};
if(cmp(cl,L[0])<0||cmp(H[0],ch)<0){counts.strictCollapseOverwidth++;if(cmp(r1,O)<0&&cmp(r2,O)<0&&cmp(g1,O)>0&&cmp(g2,O)>0){counts.nontrivialCollapse++;examples.nontrivialCollapse??=row}examples.collapse??=row}
if(cmp(rl,L[0])||cmp(rh,H[0])){counts.orderChanges++;examples.order??=row}
if(cmp(L[0],l[0])<0||cmp(H[0],h[0])>0){counts.ignorabilityFailures++;examples.ignorability??=row}
if(!l[0][0]){check(!L[0][0],"unseen class");counts.zeroSupportChecks++}
if(!cmp(h[0],O)){check(!cmp(H[0],O),"full class");counts.zeroSupportChecks++}
ledger.push({...row,observedWitnesses:[l.map(S),h.map(S)],populationWitnesses:[L.map(S),H.map(S)]})
}}
// Independent binary contingency grid: enforce cross-product directly, not tilt.
for(let N=2;N<=24;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N;b++)for(let g of gammas){
let q=Q(a,N),u=Q(b,N),left=mul(u,sub(O,q)),right=mul(q,sub(O,u)),ok=cmp(left,mul(g,right))<=0&&cmp(right,mul(g,left))<=0;
let inBounds=cmp(u,tilt(q,g,false))>=0&&cmp(u,tilt(q,g,true))<=0;check(ok===inBounds,"independent grid");counts.gridChecks++}
// Enumerate small integer histogram fibers, independent of support enumeration.
function* hist(n,total,a=[]){if(n===1){yield [...a,total];return}for(let i=0;i<=total;i++)yield* hist(n-1,total-i,[...a,i])}
for(let m=2;m<=4;m++)for(let t=1;t<=Math.min(m,2);t++){let groups=new Map();for(let h of hist(m+1,8)){counts.observedGridLaws++;let p=h.map(a=>Q(a,8)),key=moments(p,t).map(S).join(","),old=groups.get(key);if(!old)groups.set(key,{p,min:h[0],max:h[0]});else{old.min=Math.min(old.min,h[0]);old.max=Math.max(old.max,h[0])}}for(let {p,min,max} of groups.values()){counts.observedGridFibers++;let [l,h]=observedBounds(p,t);check(cmp(l[0],Q(min,8))<=0&&cmp(h[0],Q(max,8))>=0,"moment grid outside exact interval")}}
let fixed={q:"1/2",r:["1/2","1/2"],gamma:["2/1","2/1"],sequential:[S(F(F(Q(1,2),Q(1,2),Q(2),false),Q(1,2),Q(2),false)),S(F(F(Q(1,2),Q(1,2),Q(2),true),Q(1,2),Q(2),true))],collapsed:[S(F(Q(1,2),Q(1,4),Q(4),false)),S(F(Q(1,2),Q(1,4),Q(4),true))]};
const out={counts,fixed,examples};if(typeof process!=="undefined"&&process.argv.includes("--full"))out.ledger=ledger;console.log(JSON.stringify(out,null,2));
