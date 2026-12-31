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

const baseline=[{"name":"secret law matching action","vals":[["1","2"],["1","2"],["1","2"],["1","2"]]},{"name":"reveal mode before matching action","vals":[["1","2"],["1","2"],["1","1"],["1","2"]]},{"name":"persistent write then matching law","vals":[["0","1"],["0","1"],["1","1"],["1","1"]]},{"name":"same law","vals":[["1","1"],["1","1"],["1","1"],["1","1"]]},{"name":"rational law pair 0","vals":[["279","832"],["6055","18096"],["107","256"],["49","120"]]},{"name":"rational law pair 3","vals":[["1","2"],["1","2"],["1","2"],["1","2"]]},{"name":"rational law pair 6","vals":[["41","64"],["41","64"],["43","64"],["43","64"]]},{"name":"rational law pair 9","vals":[["5","8"],["5","8"],["5","8"],["5","8"]]},{"name":"rational law pair 12","vals":[["19","48"],["19","48"],["13","32"],["13","32"]]},{"name":"rational law pair 15","vals":[["5","8"],["5","8"],["5","8"],["5","8"]]},{"name":"rational law pair 18","vals":[["23","64"],["23","64"],["23","64"],["23","64"]]},{"name":"rational law pair 21","vals":[["13","32"],["13","32"],["13","32"],["13","32"]]},{"name":"rational law pair 24","vals":[["1","2"],["1","2"],["9","16"],["1","2"]]},{"name":"rational law pair 27","vals":[["19","32"],["9","16"],["2","3"],["9","14"]]},{"name":"rational law pair 30","vals":[["3","4"],["3","4"],["3","4"],["3","4"]]},{"name":"rational law pair 33","vals":[["31","64"],["31","64"],["33","64"],["33","64"]]},{"name":"rational law pair 36","vals":[["1","2"],["1","2"],["1","2"],["1","2"]]},{"name":"rational law pair 39","vals":[["1","4"],["1","4"],["1","4"],["1","4"]]},{"name":"rational law pair 42","vals":[["11","24"],["7","16"],["1","2"],["1","2"]]}];
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),neg=a=>q(-a[0],a[1]),eq=(a,b)=>cmp(a,b)===0,sum=a=>a.reduce(add,zero);
let assertions=0,pivots=0,certs=0,gameRecords=[];
function ck(v,msg){assertions++;if(!v)throw Error(msg)}
function solve(G,den){
 let m=G.length,n=G[0].length,H=G.map(r=>r.map(v=>v+den));
 let N=Array.from({length:n},(_,j)=>j),B=Array.from({length:m},(_,i)=>n+i),D=H.map(r=>r.map(v=>q(-v))),b=Array(m).fill(one),c=Array(n).fill(one),z=zero,log=[];
 for(let iter=0;;iter++){
  ck(iter<10000,"iteration cap");
  let e=-1;for(let j=0;j<n;j++)if(cmp(c[j],zero)>0&&(e<0||N[j]<N[e]))e=j;
  if(e<0)break;
  let l=-1,theta=null;for(let i=0;i<m;i++)if(cmp(D[i][e],zero)<0){let r=div(b[i],neg(D[i][e]));if(l<0||cmp(r,theta)<0||eq(r,theta)&&B[i]<B[l]){l=i;theta=r}}
  ck(l>=0,"bounded by positive H");let a=D[l][e],r=D[l].map((v,j)=>j===e?div(one,a):div(neg(v),a)),t=div(neg(b[l]),a);
  let enter=N[e],leave=B[l];log.push({enter,leave,theta,z});
  for(let i=0;i<m;i++)if(i!==l){let f=D[i][e];b[i]=add(b[i],mul(f,t));D[i]=D[i].map((v,j)=>j===e?mul(f,r[j]):add(v,mul(f,r[j])))}
  let f=c[e];z=add(z,mul(f,t));c=c.map((v,j)=>j===e?mul(f,r[j]):add(v,mul(f,r[j])));
  b[l]=t;D[l]=r;N[e]=leave;B[l]=enter;pivots++;ck(b.every(v=>cmp(v,zero)>=0),"feasible dictionary");
 }
 let y=Array(n).fill(zero),x=Array(m).fill(zero);B.forEach((v,i)=>{if(v<n)y[v]=b[i]});N.forEach((v,j)=>{if(v>=n)x[v-n]=neg(c[j])});
 let sy=sum(y),sx=sum(x);ck(cmp(sy,zero)>0&&eq(sy,sx)&&eq(sy,z),"positive equal objective");
 ck(x.every(v=>cmp(v,zero)>=0)&&y.every(v=>cmp(v,zero)>=0),"nonnegative");
 let Q=y.map(v=>div(v,sy)),P=x.map(v=>div(v,sx)),R=sub(div(one,mul(sy,q(den))),one);
 let pv=Array.from({length:n},(_,j)=>sum(P.map((v,i)=>mul(v,q(G[i][j],den))))),qv=G.map(row=>sum(row.map((v,j)=>mul(Q[j],q(v,den)))));
 ck(eq(sum(P),one)&&eq(sum(Q),one),"normalized");
 for(let i=0;i<m;i++){ck(cmp(sum(y.map((v,j)=>mul(v,q(H[i][j])))),one)<=0,"adversary LP feasible");ck(cmp(qv[i],R)<=0&&(!P[i][0]||eq(qv[i],R)),"all rows saddle");certs++}
 for(let j=0;j<n;j++){ck(cmp(sum(x.map((v,i)=>mul(v,q(H[i][j])))),one)>=0,"controller LP feasible");ck(cmp(pv[j],R)>=0&&(!Q[j][0]||eq(pv[j],R)),"all columns saddle");certs++}
 ck(eq(sum(P.map((v,i)=>mul(v,qv[i]))),R),"saddle objective");
 return {R,P,Q,x,y,log,pv,qv,basis:B,nonbasic:N};
}

let replays=[],nativeChecks=0,gameCount=0,fullChecks=0,certificatePairs=0;
function game(G,den){gameCount++;return solve(G,den)}
function native(stage,p,mask,spec,mode){
 let a0=mask&1,z0=spec&1,total=0n,ind=0n;
 for(let o=0;o<2;o++){let a1=(mask>>(1+o))&1,z1=mode==="P"?((spec>>1)&1):mode==="O"?((spec>>(1+o))&1):((spec>>(1+2*o+a1))&1);
 let u=mv(stage[0][z0][a0][o],p);
 for(let y=0;y<2;y++){total+=mv(stage[1][z1][a1][y],u)[0];for(let i=0;i<2;i++)for(let j=0;j<2;j++)ind+=stage[1][z1][a1][y][0][j]*stage[0][z0][a0][o][j][i]*p[i]}
 }
 ck(total===ind,"native direct sum");nativeChecks++;return total
}
function factor(stage,p,masks,mode,den,explicit){
 let n=mode==="O"?8:32,roots=[0,1].map(a=>{let ms=masks.filter(m=>(m&1)===a),G=ms.map(m=>Array.from({length:n},(_,j)=>native(stage,p,m,j,mode))),w=game(G,den);ck(G.every(row=>row.every(v=>v>=0n&&v<=den)),"native scores");return {a,ms,G,w}});
 let R=cmp(roots[0].w.R,roots[1].w.R)>=0?roots[0].w.R:roots[1].w.R,best=eq(R,roots[0].w.R)?0:1;
 // Assembled dual product distribution on all independent root tables; controller supported only on best root.
 let Q=roots.flatMap(()=>[]),P=masks.map(m=>(m&1)===best?roots[best].w.P[roots[best].ms.indexOf(m)]:zero),fullG=[];
 for(let m of masks){let a=m&1,root=roots[a],row=root.G[root.ms.indexOf(m)],v=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)v.push(row[a===0?i:j]);fullG.push(v)}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)Q.push(mul(roots[0].w.Q[i],roots[1].w.Q[j]));
 ck(eq(sum(P),one)&&eq(sum(Q),one),"assembled distributions");
 for(let i=0;i<masks.length;i++){let val=sum(fullG[i].map((v,j)=>mul(Q[j],q(v,den))));ck(cmp(val,R)<=0&&(!P[i][0]||eq(val,R)),"assembled dual all controllers");certificatePairs++}
 for(let j=0;j<Q.length;j++){let val=sum(P.map((v,i)=>mul(v,q(fullG[i][j],den))));ck(cmp(val,R)>=0&&(!Q[j][0]||eq(val,R)),"assembled primal all reactive tables");certificatePairs++}
 let independent=null;if(explicit){independent=game(fullG,den);ck(eq(independent.R,R),"full cross-product game");fullChecks++}
 return {R,best,rootValues:roots.map(r=>r.w.R),...(showFull?{P,Q,roots,fullG,independent}:{})}
}
function run(name,stage,p,original,explicit){
 let den=64n,all=Array.from({length:8},(_,i)=>i),pre=all.filter(m=>((m>>1)&1)===((m>>2)&1)),out=[];
 for(let ms of [all,pre]){
  let P=ms.map(m=>Array.from({length:4},(_,j)=>native(stage,p,m,j,"P")));
  if(original)for(let [i,m] of ms.entries())ck(key(P[i])===key(original.rows[m].ars),"source prechosen score");
  let w=game(P,den),O=factor(stage,p,ms,"O",den,explicit),A=factor(stage,p,ms,"A",den,explicit);
  ck(cmp(A.R,O.R)<=0&&cmp(O.R,w.R)<=0,"adversary inclusion");
  out.push({P:w.R,O:O.R,A:A.R,...(showFull?{masks:ms,prechosen:P,Pw:w,Ow:O,Aw:A}:{rootO:O.rootValues,rootA:A.rootValues})})
 }
 for(let k of ["P","O","A"])ck(cmp(out[0][k],out[1][k])>=0,"adaptive >= precommit");
 if(original){let b=baseline.find(x=>x.name===name);ck(b&&eq(out[0].P,q(...b.vals[0]))&&eq(out[1].P,q(...b.vals[1])),"Run652 prechosen exact");}
 replays.push({name,original:Boolean(original),adaptive:out[0],pre:out[1],...(showFull?{stage,p,den}:{})});
}
for(let [i,r] of records.filter(r=>r.T===2).entries())run(r.name,r.stage,r.p,r,i<4||i===4||i===18);
let emit=[[ [2n,2n],[0n,0n] ],[[0n,0n],[2n,2n]]];
run("outcome changes law selection",[[[emit,emit],[emit,emit]],[[no,no],[swap,swap]]],[2n,2n],null,true);
let v=replays.at(-1).adaptive;ck(eq(v.P,q(1,2))&&eq(v.O,zero)&&eq(v.A,zero),"outcome sharp");
run("root action observed",[[[succ,fail],[fail,succ]],[[no,no],[no,no]]],[2n,2n],null,true);
v=replays.at(-1).adaptive;ck(eq(v.P,q(1,2))&&eq(v.O,zero)&&eq(v.A,zero),"root observation sharp");
v=replays[0].adaptive;ck(eq(v.P,q(1,2))&&eq(v.O,q(1,2))&&eq(v.A,zero),"second action sharp");
let originals=replays.filter(r=>r.original);
console.log(JSON.stringify({summary:{run:655,sourceAssertions:checks,assertions,fixtures:replays.length,originalTwoStage:originals.length,games:gameCount,pivots,certs,nativeChecks,fullChecks,certificatePairs,strictOutcome:originals.filter(r=>cmp(r.adaptive.O,r.adaptive.P)<0).length,strictAction:originals.filter(r=>cmp(r.adaptive.A,r.adaptive.O)<0).length,strictPreOutcome:originals.filter(r=>cmp(r.pre.O,r.pre.P)<0).length,strictPreAction:originals.filter(r=>cmp(r.pre.A,r.pre.O)<0).length,feedbackO:originals.filter(r=>cmp(r.adaptive.O,r.pre.O)>0).length,feedbackA:originals.filter(r=>cmp(r.adaptive.A,r.pre.A)>0).length},records:replays},(_,v)=>typeof v==="bigint"?String(v):v));
