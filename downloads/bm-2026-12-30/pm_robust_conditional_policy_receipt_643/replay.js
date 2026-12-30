const full=process.argv.includes("--full");let seed=6432026,checks=0;const rows=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},zero=q(0),one=q(1),min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,key=x=>x.join(","),ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],score=(v,t)=>add(mul(v[0],t),mul(v[1],sub(one,t))),mix=(a,b,t)=>a.map((x,j)=>add(mul(x,t),mul(b[j],sub(one,t)))),same=(a,b)=>cmp(a,b)===0;
function hull(p){let v=[...new Map(p.map(x=>[key(x),x])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(v.length<2)return v;function half(a){let r=[];for(let x of a){while(r.length>1&&ori(r.at(-2),r.at(-1),x)<=0)r.pop();r.push(x)}return r}return half(v).slice(0,-1).concat(half([...v].reverse()).slice(0,-1))}
function solve(policies,L,U,D){let P=policies.map(p=>p.v),H=hull(P),Q=H.map(v=>v.map(x=>q(x))),candidates=Q.map((v,i)=>({v,edge:[i,i],weight:one})),detBest=null,detPolicy=null,Lset=[L,U];
let g=v=>min(score(v,L),score(v,U));
for(let i=0;i<H.length;i++){let j=(i+1)%H.length,a=H[i],b=H[j],sa=a[0]-a[1],sb=b[0]-b[1];if(sa*sb<0){let t=q(-sb,sa-sb),v=mix(Q[i],Q[j],t);ok(same(v[0],v[1])&&cmp(t,zero)>0&&cmp(t,one)<0,"diagonal edge");candidates.push({v,edge:[i,j],weight:t})}}
let primal=candidates.map(x=>({...x,value:g(x.v)})).reduce((x,y)=>cmp(x.value,y.value)>=0?x:y);
for(let p of policies){let val=g(p.v.map(x=>q(x)));if(detBest===null||cmp(val,detBest)>0){detBest=val;detPolicy=p.policy}}
ok(cmp(primal.value,detBest)>=0,"randomization lower bound");
let ts=new Map([[key(L),L],[key(U),U]]);for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let a=H[i],b=H[j],d=(a[0]-a[1])-(b[0]-b[1]);if(!d)continue;let t=q(b[1]-a[1],d);if(cmp(t,L)>=0&&cmp(t,U)<=0)ts.set(key(t),t)}
let dual=null,dualRows=[];for(let t of ts.values()){let val=P.map(v=>score(v.map(x=>q(x)),t)).reduce(max);let vh=Q.map(v=>score(v,t)).reduce(max);ok(same(val,vh),"direct pure support");if(!dual||cmp(val,dual.value)<0)dual={t,value:val};if(full)dualRows.push({t,val})}
ok(same(dual.value,primal.value),"primal dual exact");
let v=primal.v,t=dual.t;ok(same(score(v,t),primal.value),"saddle value");ok(Lset.every(p=>cmp(score(v,p),primal.value)>=0),"every prior lower");for(let p of P)ok(cmp(score(p.map(x=>q(x)),t),dual.value)<=0,"every policy upper");
let [i,j]=primal.edge,a=policies.find(p=>key(p.v)===key(H[i])),b=policies.find(p=>key(p.v)===key(H[j]));ok(a&&b&&mix(a.v.map(x=>q(x)),b.v.map(x=>q(x)),primal.weight).every((x,k)=>same(x,v[k])),"policy mixture witnesses");
let weight=primal.weight;let saddle={pstar:t,policyA:a.policy,policyB:b.policy,weightA:weight,v:v.map(x=>div(x,q(D*D))),value:div(primal.value,q(D*D))};
return {value:saddle.value,detValue:div(detBest,q(D*D)),detPolicy,saddle,hull:H,pure:policies.length,candidates:candidates.length,dualCandidates:ts.size,...(full?{policies,dualRows,primalCandidates:candidates}:{})}}
function fixture(name,D,A,B,prior,e){let Y=A.length,K=B.length;for(let j=0;j<2;j++)ok(A.reduce((s,M)=>s+M[0][j]+M[1][j],0)===D&&A.every(M=>M.every(r=>r.every(v=>v>=0))),"normalized A");ok(B.every(b=>b.every(v=>v>=0&&v<=D)),"valid success");
let post=prior.map(([a,b])=>{let t=q(a,b),z=add(mul(t,q(e[0])),mul(sub(one,t),q(e[1])));return z[0]?div(mul(t,q(e[0])),z):null}).filter(x=>x!==null);
if(!post.length){ok(prior.every(([a,b])=>e[0]*a+e[1]*(b-a)===0),"empty posterior evidence");rows.push({name,D,A,B,prior,e,empty:true});return}
let L=post.reduce(min),U=post.reduce(max);ok(cmp(L,zero)>=0&&cmp(U,one)<=0&&cmp(L,U)<=0,"posterior interval");
let orig=prior.map(([a,b])=>q(a,b)),L0=orig.reduce(min),U0=orig.reduce(max),cond=t=>{let z=add(mul(t,q(e[0])),mul(sub(one,t),q(e[1])));return z[0]?div(mul(t,q(e[0])),z):null},nativePost=0,nativeZero=0;
for(let k=0;k<=10;k++){let t=add(mul(L0,q(k,10)),mul(U0,q(10-k,10))),p=cond(t);if(p){ok(cmp(p,L)>=0&&cmp(p,U)<=0,"native posterior admitted");nativePost++}else{ok(!add(mul(t,q(e[0])),mul(sub(one,t),q(e[1])))[0],"undefined posterior");nativeZero++}}
function invert(p){let t;if(e[0]&&e[1])t=div(mul(p,q(e[1])),add(mul(p,q(e[1])),mul(sub(one,p),q(e[0]))));else t=orig.find(x=>cond(x)!==null);
ok(t&&cmp(t,L0)>=0&&cmp(t,U0)<=0&&same(cond(t),p),"actual prior witness");return t}

let V=A.map(M=>B.map(b=>[0,1].map(j=>b[0]*M[0][j]+b[1]*M[1][j]))),policies=[];
function gen(prev){if(prev.length===Y){let v=V.map((y,i)=>y[prev[i]]).reduce(plus,[0,0]);policies.push({v,policy:prev});return}for(let b=0;b<K;b++)gen(prev.concat(b))}
gen([]);let pre=B.map((_,b)=>({v:V.map(y=>y[b]).reduce(plus,[0,0]),policy:Array(Y).fill(b)}));
let adSol=solve(policies,L,U,D),preSol=solve(pre,L,U,D);adSol.saddle.originalPrior=invert(adSol.saddle.pstar);preSol.saddle.originalPrior=invert(preSol.saddle.pstar);
ok(cmp(adSol.value,preSol.value)>=0&&cmp(adSol.detValue,preSol.detValue)>=0,"feedback lower bound");
rows.push({name,D,A,B,prior,e,empty:false,L,U,nativePost,nativeZero,ad:adSol,pre:preSol,feedback:sub(adSol.value,preSol.value),adMix:sub(adSol.value,adSol.detValue),preMix:sub(preSol.value,preSol.detValue)});
}
const reveal=[[[4,0],[0,0]],[[0,0],[0,4]]],silent=[[[4,0],[0,4]]],guess=[[4,0],[0,4]],all=[[0,1],[1,1]];
fixture("revealed bit",4,reveal,guess,all,[1,1]);
fixture("unobserved bit robust randomization",4,silent,guess,all,[1,1]);
fixture("conditioned unequal evidence",4,silent,guess,[[1,4],[3,4]],[4,1]);
fixture("zero evidence",4,reveal,guess,all,[0,0]);
fixture("one zero endpoint collapses",4,reveal,guess,all,[1,0]);
fixture("known prior",4,silent,guess,[[1,2],[1,2]],[1,1]);
fixture("dominating action",4,reveal,[[4,4],[0,0]],all,[1,1]);
fixture("all fail",4,reveal,[[0,0],[0,0]],all,[1,1]);
for(let trial=0;trial<105;trial++){let D=2+rnd(7),Y=1+rnd(4),K=1+rnd(4),A=Array.from({length:Y},()=>[[0,0],[0,0]]);for(let j=0;j<2;j++)for(let n=0;n<D;n++)A[rnd(Y)][rnd(2)][j]++;
let B=Array.from({length:K},()=>[rnd(D+1),rnd(D+1)]),a=rnd(9),b=rnd(9),e=[rnd(5),rnd(5)];fixture("seeded "+trial,D,A,B,[[Math.min(a,b),8],[Math.max(a,b),8]],e)}
let active=rows.filter(r=>!r.empty);
let tot=k=>active.reduce((s,r)=>s+r.ad[k]+r.pre[k],0),summary={run:643,checks,fixtures:rows.length,valid:active.length,empty:rows.length-active.length,nativePost:active.reduce((s,r)=>s+r.nativePost,0),nativeZero:active.reduce((s,r)=>s+r.nativeZero,0),inversePriorWitnesses:2*active.length,purePolicies:tot("pure"),primalCandidates:tot("candidates"),dualCandidates:tot("dualCandidates"),feedbackGains:active.filter(r=>cmp(r.feedback,zero)>0).length,adaptiveMixGains:active.filter(r=>cmp(r.adMix,zero)>0).length,precommitMixGains:active.filter(r=>cmp(r.preMix,zero)>0).length,collapsedPosteriors:active.filter(r=>same(r.L,r.U)).length,adInteriorPrior:active.filter(r=>cmp(r.ad.saddle.pstar,r.L)>0&&cmp(r.ad.saddle.pstar,r.U)<0).length,preInteriorPrior:active.filter(r=>cmp(r.pre.saddle.pstar,r.L)>0&&cmp(r.pre.saddle.pstar,r.U)<0).length};
console.log(JSON.stringify({summary,rows:full?rows:rows.slice(0,8)},(_,v)=>typeof v==="bigint"?String(v):v));
