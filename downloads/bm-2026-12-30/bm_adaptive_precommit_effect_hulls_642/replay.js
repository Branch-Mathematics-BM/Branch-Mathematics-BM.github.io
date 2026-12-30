const full=process.argv.includes("--full");let seed=6422026,checks=0;const rows=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
const key=v=>v.join(","),plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),eq=(a,b)=>key(a)===key(b),gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1};
function hull(p){let v=[...new Map(p.map(x=>[key(x),x])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(v.length<2)return v;function half(a){let r=[];for(let x of a){while(r.length>1&&ori(r.at(-2),r.at(-1),x)<=0)r.pop();r.push(x)}return r}return half(v).slice(0,-1).concat(half([...v].reverse()).slice(0,-1))}
function inside(x,h){if(!h.length)return false;if(h.length===1)return eq(x,h[0]);if(h.length===2){let [a,b]=h;return ori(a,b,x)===0&&x.every((v,j)=>v>=Math.min(a[j],b[j])&&v<=Math.max(a[j],b[j]))}return h.every((a,j)=>ori(a,h[(j+1)%h.length],x)>=0)}
const support=(P,u)=>Math.max(...P.map(p=>dot(p,u)));
function fixture(name,D,A,B){let Y=A.length,K=B.length,scale=D*D;
for(let j=0;j<2;j++)ok(A.reduce((s,M)=>s+M[0][j]+M[1][j],0)===D&&A.every(M=>M.every(r=>r.every(v=>v>=0))),"instrument normalized");
ok(B.every(b=>b.every(v=>v>=0&&v<=D)),"terminal success bounded");
let V=A.map(M=>B.map(b=>[0,1].map(j=>b[0]*M[0][j]+b[1]*M[1][j]))),policies=[];
function generate(prev){if(prev.length===Y){let v=[0,0];for(let i=0;i<Y;i++)v=plus(v,V[i][prev[i]]);policies.push({policy:prev,v});return}for(let b=0;b<K;b++)generate(prev.concat(b))}
generate([]);let P=policies.map(x=>x.v),C=B.map((_,b)=>V.map(y=>y[b]).reduce(plus,[0,0])),AH=hull(P),CH=hull(C),MH=[[0,0]],minkCandidates=0;
for(let y of V){let next=MH.flatMap(a=>hull(y).map(b=>plus(a,b)));minkCandidates+=next.length;MH=hull(next)}
ok(AH.every(p=>inside(p,MH))&&MH.every(p=>inside(p,AH)),"Minkowski equality");
ok(CH.every(p=>inside(p,AH)),"precommit subset");
for(let p of policies){let native=[0,1].map(j=>A.reduce((s,M,y)=>s+M.reduce((ss,row,k)=>ss+row[j]*B[p.policy[y]][k],0),0));ok(eq(p.v,native)&&native.every(v=>v>=0&&v<=scale),"native policy success");ok(inside(p.v,AH),"policy in hull")}
let same=AH.every(p=>inside(p,CH)),positiveGaps=0,signedGaps=0,dirTests=0,maxGap=0,dirRows=[];
function check(u){let local=V.map(y=>support(y,u)),ad=local.reduce((s,v)=>s+v,0),pre=support(C,u),gap=ad-pre;
ok(ad===support(AH,u)&&ad===support(P,u)&&pre===support(CH,u)&&gap>=0,"support formula");
let winners=Array.from({length:K},(_,b)=>b).filter(b=>V.every((row,y)=>dot(row[b],u)===local[y]));ok((gap===0)===(winners.length>0),"argmax intersection");if(same)ok(gap===0,"equal hull support");dirTests++;if(gap>0){if(u.every(v=>v>=0))positiveGaps++;else signedGaps++;}if(full)dirRows.push({u,ad,pre,gap,winners});return gap}
for(let x=-7;x<=7;x++)for(let y=-7;y<=7;y++)if(x||y)check([x,y]);
// Exact partition of the nonnegative prior direction t in [0,1], u=(t,1-t).
let bp=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
for(let L of [...V,C])for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let n=L[j][1]-L[i][1],d=(L[i][0]-L[i][1])-(L[j][0]-L[j][1]);if(!d)continue;if(d<0){n=-n;d=-d}if(n<0||n>d)continue;let g=gcd(n,d);bp.set((n/g)+"/"+(d/g),[n/g,d/g])}
let breaks=[...bp.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),best=[0,1],worstPrior=null;
for(let [n,d] of breaks){let g=check([n,d-n]);if(g*best[1]>best[0]*d){best=[g,d];worstPrior=[n,d]}}
for(let i=0;i+1<breaks.length;i++){let [a,b]=breaks[i],[c,d]=breaks[i+1],n=a*d+c*b,den=2*b*d,g=check([n,den-n]),ga=support(P,[a,b-a])-support(C,[a,b-a]),gc=support(P,[c,d-c])-support(C,[c,d-c]);ok(g===ga*d+gc*b,"piecewise linear midpoint");}
let separation=null;if(!same){let p=AH.find(v=>!inside(v,CH)),u=null;if(CH.length===1)u=[p[0]-CH[0][0],p[1]-CH[0][1]];else if(CH.length===2){let [a,b]=CH,t=[b[0]-a[0],b[1]-a[1]],s=ori(a,b,p);if(s)u=s>0?[-t[1],t[0]]:[t[1],-t[0]];else u=dot(p,t)>support(CH,t)?t:t.map(v=>-v)}else{let i=CH.findIndex((a,i)=>ori(a,CH[(i+1)%CH.length],p)<0),a=CH[i],b=CH[(i+1)%CH.length];u=[b[1]-a[1],a[0]-b[0]]}ok(dot(p,u)>support(CH,u),"strict separating direction");let gap=check(u);ok(gap>0,"strict hull witness");separation={p,u,gap};}
let positiveEqual=best[0]===0;
if(same)ok(positiveEqual,"same hull implies same positive support");
let mixtureTests=0,samples=[];
for(let z=0;z<16;z++){let W=V.map(y=>y.map(()=>1+rnd(7))),sums=W.map(w=>w.reduce((a,b)=>a+b,0)),den=sums.reduce((a,b)=>a*BigInt(b),1n),lp=[0n,0n],rp=[0n,0n],mass=0n;
for(let y=0;y<Y;y++)for(let b=0;b<K;b++)for(let j=0;j<2;j++)lp[j]+=BigInt(W[y][b])*BigInt(V[y][b][j])*(den/BigInt(sums[y]));
for(let p of policies){let w=p.policy.reduce((s,b,y)=>s*BigInt(W[y][b]),1n);mass+=w;for(let j=0;j<2;j++)rp[j]+=w*BigInt(p.v[j])}
ok(mass===den&&lp.every((v,j)=>v===rp[j]),"product policy mixture exact");mixtureTests++;if(z<2&&full)samples.push({W,den,lp,rp})}
let gg=gcd(best[0],best[1]*scale),maxPriorGap=[best[0]/gg,best[1]*scale/gg];
rows.push({name,D,A,B,Y,K,policyCount:P.length,preCount:C.length,adaptiveHull:AH,preHull:CH,same,positiveEqual,separation,maxPriorGap,worstPrior,breaks:breaks.length,minkCandidates,dirTests,positiveGaps,signedGaps,mixtureTests,...(full?{V,policies,C,MH,breakpoints:breaks,dirRows,samples}:{})});
}
fixture("revealed bit guess",4,[[[4,0],[0,0]],[[0,0],[0,4]]],[[4,0],[0,4]]);
fixture("positive support equal but hull differs",4,[[[4,0],[0,0]],[[0,0],[0,4]]],[[4,4],[0,0]]);
fixture("uninformative observation",4,[[[1,0],[0,1]],[[3,0],[0,3]]],[[4,0],[0,4]]);
fixture("zero observation",4,[[[4,0],[0,4]],[[0,0],[0,0]]],[[4,0],[0,4]]);
fixture("single second action",4,[[[2,1],[1,0]],[[1,1],[0,2]]],[[3,1]]);
for(let trial=0;trial<100;trial++){let D=2+rnd(7),Y=2+rnd(4),K=2+rnd(4),A=Array.from({length:Y},()=>[[0,0],[0,0]]);for(let j=0;j<2;j++){for(let n=0;n<D;n++){let y=rnd(Y),i=rnd(2);A[y][i][j]++}}
let B=Array.from({length:K},()=>[rnd(D+1),rnd(D+1)]);if(trial%5===0)B[0]=[D,D];fixture("seeded "+trial,D,A,B)}
let tot=k=>rows.reduce((s,r)=>s+r[k],0),summary={run:642,checks,fixtures:rows.length,policies:tot("policyCount"),precommitChoices:tot("preCount"),minkCandidates:tot("minkCandidates"),directionTests:tot("dirTests"),priorBreakpoints:tot("breaks"),randomizedMixtures:tot("mixtureTests"),equalHulls:rows.filter(r=>r.same).length,strictHulls:rows.filter(r=>!r.same).length,separatingWitnesses:rows.filter(r=>r.separation).length,equalPriorMax:rows.filter(r=>r.positiveEqual).length,strictPriorMax:rows.filter(r=>!r.positiveEqual).length,positiveEqualStrictHull:rows.filter(r=>r.positiveEqual&&!r.same).length,positiveGapDirectionTests:tot("positiveGaps"),signedGapDirectionTests:tot("signedGaps")};
console.log(JSON.stringify({summary,rows:full?rows:rows.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
