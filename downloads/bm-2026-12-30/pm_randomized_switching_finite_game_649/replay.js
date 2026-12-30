const showFull=process.argv.includes("--full"),full=true;let seed=6462026,checks=0,nativeNodes=0,policies=0,preCount=0,lawSchedules=0,primalCandidates=0,dualCandidates=0,blockChecks=0,mixtureChecks=0;const records=[],D=4n;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>24)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let u=a<0n?-a:a,v=b;while(v){let r=u%v;u=v;v=r}let g=u||1n;return[a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0},zero=q(0),one=q(1),min=(a,b)=>cmp(a,b)<=0?a:b,key=x=>x.join(","),vadd=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),mv=(M,u)=>M.map(r=>dot(r,u)),mtv=(M,u)=>M[0].map((_,i)=>dot(M.map(r=>r[i]),u)),cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
function hull(rows){let a=[...new Map(rows.map(r=>[key(r.v),r])).values()].sort((a,b)=>a.v[0]<b.v[0]?-1:a.v[0]>b.v[0]?1:a.v[1]<b.v[1]?-1:a.v[1]>b.v[1]?1:0);if(a.length===1)return a;let lo=[],hi=[];for(let r of a){while(lo.length>=2&&cross(lo.at(-2).v,lo.at(-1).v,r.v)<=0n)lo.pop();lo.push(r)}for(let r of [...a].reverse()){while(hi.length>=2&&cross(hi.at(-2).v,hi.at(-1).v,r.v)<=0n)hi.pop();hi.push(r)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
function robust(rows,den){let H=hull(rows),uniq=[...new Map(rows.map(r=>[key(r.v),r])).values()],best=null;
 function candidate(p,r,w){let val=p.v.map((x,i)=>add(mul(w,q(x,den)),mul(sub(one,w),q(r.v[i],den)))),R=min(...val);primalCandidates++;if(!best||cmp(R,best.R)>0)best={R,val,p:p.mask,r:r.mask,w}}
 for(let p of H)candidate(p,p,one);
 for(let i=0;i<H.length;i++){let p=H[i],r=H[(i+1)%H.length],a=p.v[0]-p.v[1],b=r.v[0]-r.v[1];if(a!==b){let w=q(-b,a-b);if(cmp(w,zero)>=0&&cmp(w,one)<=0)candidate(p,r,w)}}
 // Independent all pure line envelope, no polygon pruning.
 let ts=[zero,one];for(let i=0;i<uniq.length;i++)for(let j=i+1;j<uniq.length;j++){let a=uniq[i].v,b=uniq[j].v,d=a[0]-a[1]-b[0]+b[1];if(d){let t=q(b[1]-a[1],d);if(cmp(t,zero)>=0&&cmp(t,one)<=0)ts.push(t)}}
 let dual=null;for(let t of [...new Map(ts.map(t=>[key(t),t])).values()]){let u=[t[0],t[1]-t[0]],v=uniq.reduce((s,r)=>s===null||dot(r.v,u)>s?dot(r.v,u):s,null),R=q(v,t[1]*den);dualCandidates++;if(!dual||cmp(R,dual.R)<0)dual={R,t}}
 ok(cmp(best.R,dual.R)===0,"primal dual robust exact");let t=dual.t;
 for(let r of rows){let score=q(dot(r.v,[t[0],t[1]-t[0]]),t[1]*den);ok(cmp(score,best.R)<=0,"dual upper bound all pure")}
 ok(best.val.every(v=>cmp(v,best.R)>=0),"primal lower bound both laws");ok(cmp(add(mul(t,best.val[0]),mul(sub(one,t),best.val[1])),best.R)===0,"saddle");
 let det=rows.reduce((a,r)=>{let v=q(r.v[0]<r.v[1]?r.v[0]:r.v[1],den);return cmp(v,a)>0?v:a},zero),oracle=min(...[0,1].map(i=>q(rows.reduce((a,r)=>r.v[i]>a?r.v[i]:a,0n),den)));ok(cmp(det,best.R)<=0&&cmp(best.R,oracle)<=0,"random and oracle bounds");
 return {H,best,dual,det,oracle};
}
const I=[[4n,0n],[0n,4n]],Z=[[0n,0n],[0n,0n]],SW=[[0n,4n],[4n,0n]],S=[[4n,4n],[0n,0n]],F=[[0n,0n],[4n,4n]],no=[I,Z],succ=[S,Z],fail=[F,Z],swap=[SW,Z],N=[no,no];
function action(){let M=Array.from({length:2},()=>Array.from({length:2},()=>[0n,0n]));for(let i=0;i<2;i++)for(let k=0;k<4;k++)M[rnd(2)][rnd(2)][i]++;return M}
function fixture(name,stage,p,control){let T=stage.length,n=(1<<T)-1,den=D**BigInt(T+1),c=[1n,0n];for(let s of stage)for(let z of s)for(let a of z)for(let i=0;i<2;i++)ok(a.reduce((v,M)=>v+M[0][i]+M[1][i],0n)===D&&a.every(M=>M.every(r=>r.every(x=>x>=0n))),"lawful");
 let all=1<<T,rows=[],common=[0,all-1],switchDet=zero,preDet=zero;
 const forward=(mask,seq)=>{function go(s,node,u){nativeNodes++;if(s===T)return dot(c,u);let z=(seq>>s)&1,a=(mask>>node)&1;return go(s+1,2*node+1,mv(stage[s][z][a][0],u))+go(s+1,2*node+2,mv(stage[s][z][a][1],u))}return go(0,0,p)};
 const block=(s,a,y)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i>>1===j>>1?stage[s][i>>1][a][y][i%2][j%2]:0n));
 const backward=(mask,s,node)=>{if(s===T)return c.concat(c);let a=(mask>>node)&1;return vadd(mtv(block(s,a,0),backward(mask,s+1,2*node+1)),mtv(block(s,a,1),backward(mask,s+1,2*node+2)))};
 let preMasks=new Set();for(let k=0;k<all;k++){let mask=0;for(let s=0;s<T;s++)if(k>>s&1)for(let j=(1<<s)-1;j<(1<<(s+1))-1;j++)mask|=1<<j;preMasks.add(mask)}
 for(let mask=0;mask<(1<<n);mask++){let ars=Array.from({length:all},(_,seq)=>forward(mask,seq)),v=common.map(j=>ars[j]),b=backward(mask,0,0),v2=[dot(b.slice(0,2),p),dot(b.slice(2,4),p)];ok(key(v)===key(v2),"native vs block backward");blockChecks++;ok(ars.every(x=>x>=0n&&x<=den),"score bounds");let sw=q(ars.reduce((a,b)=>a<b?a:b),den),fixed=q(v[0]<v[1]?v[0]:v[1],den);ok(cmp(sw,fixed)<=0,"schedule relaxation per policy");if(cmp(sw,switchDet)>0)switchDet=sw;if(preMasks.has(mask)&&cmp(sw,preDet)>0)preDet=sw;rows.push({mask,v,ars});policies++;lawSchedules+=all}
 let pre=rows.filter(r=>preMasks.has(r.mask)),A=robust(rows,den),B=robust(pre,den);preCount+=pre.length;
 ok(cmp(A.best.R,B.best.R)>=0&&cmp(A.det,B.det)>=0,"feedback bounds");ok(cmp(switchDet,A.det)<=0&&cmp(preDet,B.det)<=0&&cmp(preDet,switchDet)<=0,"same-family switching bound");
 // Feasible randomized switching lower bound from fixed-law optimal mixture, and upper from fixed-law optimum.
 function switchingBounds(R,subset,det){let w=R.best.w,a=subset.find(r=>r.mask===R.best.p),b=subset.find(r=>r.mask===R.best.r),mix=a.ars.map((v,i)=>add(mul(w,q(v,den)),mul(sub(one,w),q(b.ars[i],den)))),worst=mix.reduce(min);ok(cmp(worst,R.best.R)<=0,"persistent includes switching paths");for(let i=0;i<2;i++)ok(cmp(mix[common[i]],R.best.val[i])===0,"mixture reconstruct");mixtureChecks+=mix.length;return {mix,lower:cmp(worst,det)>0?worst:det,upper:R.best.R}}
 let sa=switchingBounds(A,rows,switchDet),sb=switchingBounds(B,pre,preDet);
 ok(cmp(sa.lower,sa.upper)<=0&&cmp(sb.lower,sb.upper)<=0,"valid switching interval");if(control==="secret"){ok(cmp(A.det,zero)===0&&cmp(A.best.R,q(1,2))===0&&cmp(A.oracle,one)===0,"hidden law guess")}if(control==="reveal"){ok(cmp(A.best.R,one)===0&&cmp(B.best.R,q(1,2))===0,"revealed law feedback")}if(control==="switch"){ok(cmp(A.best.R,one)===0&&cmp(switchDet,zero)===0&&rows.every(r=>r.ars.some(x=>x===0n)),"switch control");ok(rows.every(r=>r.ars[1]===0n),"common switching zero under every policy");sa.upper=zero;sb.upper=zero;ok(cmp(sa.lower,zero)===0&&cmp(sb.lower,zero)===0,"exact switching zero")}if(control==="same")ok(cmp(A.best.R,A.oracle)===0&&cmp(A.det,A.best.R)===0&&cmp(switchDet,A.det)===0,"identical laws");
 records.push({name,T,stage,p,c,den,A,B,switchDet,preDet,sa,sb,policies:rows.length,...(full?{rows}:{})});
}
fixture("secret law matching action",[[N,N],[[succ,fail],[fail,succ]]],[2n,2n],"secret");
fixture("reveal mode before matching action",[[[no,no],[[Z,I],[Z,I]]],[[succ,fail],[fail,succ]]],[2n,2n],"reveal");
fixture("persistent write then matching law",[[[succ,succ],[fail,fail]],[[no,no],[swap,swap]]],[4n,0n],"switch");
fixture("same law",[[[no,swap],[no,swap]],[[succ,fail],[succ,fail]]],[2n,2n],"same");
for(let t=0;t<44;t++){let T=t%3===0?2:3,p0=BigInt(rnd(5)),p=[p0,D-p0];fixture("rational law pair "+t,Array.from({length:T},()=>Array.from({length:2},()=>[action(),action()])),p,"")}
let summary={run:646,checks,fixtures:records.length,policies,preCount,lawSchedules,nativeNodes,blockChecks,primalCandidates,dualCandidates,mixtureChecks,strictRandom:records.filter(r=>cmp(r.A.best.R,r.A.det)>0).length,strictFeedback:records.filter(r=>cmp(r.A.best.R,r.B.best.R)>0).length,strictOracle:records.filter(r=>cmp(r.A.oracle,r.A.best.R)>0).length,strictDetSwitch:records.filter(r=>cmp(r.switchDet,r.A.det)<0).length,exactSwitchBounds:records.filter(r=>cmp(r.sa.lower,r.sa.upper)===0).length};

const sourceSummary=summary;
if(JSON.stringify(sourceSummary)!=='{"run":646,"checks":17586,"fixtures":48,"policies":3864,"preCount":308,"lawSchedules":30304,"nativeNodes":449696,"blockChecks":3864,"primalCandidates":637,"dualCandidates":12502,"mixtureChecks":616,"strictRandom":10,"strictFeedback":15,"strictOracle":10,"strictDetSwitch":28,"exactSwitchBounds":21}')throw Error("prior replay changed");
let assertions=0,systems=0,singular=0,nonnegative=0,feasible=0,primalSystems=0,dualSystems=0,saddleChecks=0,gameRecords=[];
function check(v,m){assertions++;if(!v)throw Error(m)}
const EQ=(a,b)=>cmp(a,b)===0,divide=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
function combos(n,k){let out=[];function rec(s,v){if(v.length===k){out.push(v);return}for(let i=s;i<=n-(k-v.length);i++)rec(i+1,v.concat(i))}rec(0,[]);return out}
function solveSquare(M,b){let n=M.length,R=M.map((r,i)=>r.map(x=>q(x)).concat([q(b[i])]));systems++;
 for(let k=0;k<n;k++){let i=R.findIndex((r,t)=>t>=k&&r[k][0]!==0n);if(i<0){singular++;return null}[R[i],R[k]]=[R[k],R[i]];let d=R[k][k];R[k]=R[k].map(v=>divide(v,d));for(let j=0;j<n;j++)if(j!==k&&R[j][k][0]!==0n){let a=R[j][k];R[j]=R[j].map((v,i)=>sub(v,mul(a,R[k][i])))}}
 return R.map(r=>r[n])
}
function bestResponse(G,maximize){ // rows represent simplex weights; cols constrained scores.
 let n=G.length,m=G[0].length,best=null;
 for(let k=1;k<=Math.min(n,m);k++)for(let I of combos(n,k))for(let J of combos(m,k)){
  if(maximize)primalSystems++;else dualSystems++;
  let M=[I.map(()=>1n).concat([0n]),...J.map(j=>I.map(i=>G[i][j]).concat([-1n]))],b=[1n,...J.map(()=>0n)],x=solveSquare(M,b);if(!x)continue;let t=x[k],w=x.slice(0,k);if(w.some(x=>cmp(x,zero)<0))continue;nonnegative++;
  let vals=Array.from({length:m},(_,j)=>w.reduce((a,x,l)=>add(a,mul(x,q(G[I[l]][j]))),zero));if(vals.some(x=>maximize?cmp(x,t)<0:cmp(x,t)>0))continue;feasible++;
  check(EQ(w.reduce(add,zero),one)&&J.every(j=>EQ(vals[j],t)),"active systems witness");
  let pos=w.filter(x=>cmp(x,zero)>0).length,better=best===null||(maximize?cmp(t,best.t)>0:cmp(t,best.t)<0)||EQ(t,best.t)&&pos<best.pos;
  if(better){let weights=Array(n).fill(zero);I.forEach((i,j)=>weights[i]=w[j]);best={t,weights,active:J,support:I.filter((_,j)=>cmp(w[j],zero)>0),pos,vals}}
 }
 if(!best)throw Error("no extreme witness");return best
}
function game(G,den){let n=G.length,m=G[0].length,H=Array.from({length:m},(_,j)=>G.map(r=>r[j])),P=bestResponse(G,true),Q=bestResponse(H,false);check(EQ(P.t,Q.t),"exact primal dual");
 for(let j=0;j<m;j++){check(cmp(P.vals[j],P.t)>=0,"all adversary schedules");if(Q.weights[j][0]>0n)check(EQ(P.vals[j],P.t),"adversary complementary support");saddleChecks++}
 for(let i=0;i<n;i++){check(cmp(Q.vals[i],Q.t)<=0,"all controller policies");if(P.weights[i][0]>0n)check(EQ(Q.vals[i],Q.t),"controller complementary support");saddleChecks++}
 let s=P.weights.reduce((v,p,i)=>add(v,mul(p,Q.vals[i])),zero);check(EQ(s,P.t),"joint mixture payoff");let det=G.reduce((a,r)=>{let v=r.reduce((x,y)=>x<y?x:y);return v>a?v:a},0n);check(cmp(q(det),P.t)<=0,"pure lower");
 return {value:divide(P.t,q(den)),pure:q(det,den),P,Q,n,m,den}
}
for(let r of records.filter(r=>r.T===2)){
 let all=r.rows,pre=all.filter(x=>{let mask=x.mask;return ((mask>>1)&1)===((mask>>2)&1)}),G=all.map(x=>x.ars),Gp=pre.map(x=>x.ars),A=game(G,r.den),B=game(Gp,r.den),C=game(all.map(x=>x.v),r.den),Cp=game(pre.map(x=>x.v),r.den);
 check(EQ(A.pure,r.switchDet)&&EQ(B.pure,r.preDet),"prior deterministic switch exact");check(EQ(C.value,r.A.best.R)&&EQ(Cp.value,r.B.best.R),"prior persistent exact");check(cmp(A.value,r.sa.lower)>=0&&cmp(A.value,r.sa.upper)<=0&&cmp(B.value,r.sb.lower)>=0&&cmp(B.value,r.sb.upper)<=0,"prior certified bounds");check(cmp(A.value,B.value)>=0&&cmp(A.value,C.value)<=0&&cmp(B.value,Cp.value)<=0,"family and schedule bounds");
 let priorGap=cmp(r.sa.lower,r.sa.upper)<0,priorPreGap=cmp(r.sb.lower,r.sb.upper)<0;
 gameRecords.push({name:r.name,stage:r.stage,p:r.p,rows:all.map(x=>x.mask),preRows:pre.map(x=>x.mask),A,B,C,Cp,prior:[r.sa.lower,r.sa.upper],priorPre:[r.sb.lower,r.sb.upper],priorGap,priorPreGap,...(showFull?{G,Gp,native:all}: {})})
}
let controls=[];
for(let m of [2,3,4]){let G=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>BigInt(i===j))),R=game(G,1n);check(EQ(R.value,q(1,m))&&R.P.pos===m&&R.Q.pos===m,"identity full support");controls.push({name:"identity "+m,G,R})}
let r=game([[1n,0n,1n],[1n,0n,1n],[1n,0n,1n]],1n);check(EQ(r.value,zero),"constant failing schedule");controls.push({name:"constant fail",R:r});
let result={run:649,assertions,sourceFixtures:records.length,replayedTwoStage:gameRecords.length,remainingThreeStage:records.length-gameRecords.length,controls:controls.length,gameCount:gameRecords.length*4+controls.length,systems,singular,nonnegative,feasible,primalSystems,dualSystems,saddleChecks,resolvedPreviouslyOpen:gameRecords.filter(x=>x.priorGap).length,resolvedPreviouslyOpenPre:gameRecords.filter(x=>x.priorPreGap).length,remainingPriorOpen:sourceSummary.fixtures-sourceSummary.exactSwitchBounds-gameRecords.filter(x=>x.priorGap).length,strictRandomSwitch:gameRecords.filter(x=>cmp(x.A.value,x.A.pure)>0).length,strictFeedbackSwitch:gameRecords.filter(x=>cmp(x.A.value,x.B.value)>0).length,strictSwitchLoss:gameRecords.filter(x=>cmp(x.A.value,x.C.value)<0).length,maxControllerSupport:Math.max(...gameRecords.map(x=>x.A.P.pos)),maxAdversarySupport:Math.max(...gameRecords.map(x=>x.A.Q.pos))};
console.log(JSON.stringify({summary:result,sourceSummary,controls,records:showFull?gameRecords:gameRecords.slice(0,4)},(_,v)=>typeof v==="bigint"?String(v):v));
