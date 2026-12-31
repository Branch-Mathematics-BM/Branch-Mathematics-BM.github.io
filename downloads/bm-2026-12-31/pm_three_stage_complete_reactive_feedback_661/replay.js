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


const baseline=[{"name":"rational law pair 16","P":["669","1696"],"pre":["63","160"]},{"name":"rational law pair 17","P":["11","32"],"pre":["11","32"]},{"name":"rational law pair 19","P":["29","64"],"pre":["7","16"]},{"name":"rational law pair 20","P":["11","26"],"pre":["5","12"]},{"name":"rational law pair 22","P":["7","16"],"pre":["7","16"]},{"name":"rational law pair 23","P":["60047","97408"],"pre":["103439","168192"]},{"name":"rational law pair 25","P":["1","2"],"pre":["1","2"]},{"name":"rational law pair 26","P":["1","2"],"pre":["1","2"]},{"name":"rational law pair 28","P":["1","2"],"pre":["1","2"]},{"name":"rational law pair 29","P":["1033","1632"],"pre":["46931","75712"]},{"name":"rational law pair 31","P":["17","32"],"pre":["1","2"]},{"name":"rational law pair 32","P":["201573","328832"],"pre":["8739","14336"]},{"name":"rational law pair 34","P":["5","16"],"pre":["5","16"]},{"name":"rational law pair 35","P":["53","128"],"pre":["3929","9600"]},{"name":"rational law pair 37","P":["53","128"],"pre":["53","128"]},{"name":"rational law pair 38","P":["43","128"],"pre":["789","2368"]},{"name":"rational law pair 40","P":["2101","5248"],"pre":["239","608"]}];
const prior=[{"name":"rational law pair 1","adaptive":{"P":["2","3"],"R":["2","3"],"O":["2","3"],"A":["2","3"]},"pre":{"P":["2","3"],"R":["2","3"],"O":["2","3"],"A":["2","3"]}},{"name":"rational law pair 2","adaptive":{"P":["1","2"],"R":["1","2"],"O":["1","2"],"A":["1","2"]},"pre":{"P":["1","2"],"R":["1","2"],"O":["1","2"],"A":["1","2"]}},{"name":"rational law pair 4","adaptive":{"P":["141","256"],"R":["141","256"],"O":["418057","789120"],"A":["5405","10752"]},"pre":{"P":["2217","4096"],"R":["2217","4096"],"O":["27179","52544"],"A":["1","2"]}},{"name":"rational law pair 5","adaptive":{"P":["1","2"],"R":["1","2"],"O":["1","2"],"A":["1","2"]},"pre":{"P":["1","2"],"R":["1","2"],"O":["1","2"],"A":["1","2"]}},{"name":"rational law pair 7","adaptive":{"P":["271","512"],"R":["309","592"],"O":["197","384"],"A":["1","2"]},"pre":{"P":["73","144"],"R":["73","144"],"O":["73","144"],"A":["1","2"]}},{"name":"rational law pair 8","adaptive":{"P":["107163","287296"],"R":["1963","5312"],"O":["4727","13248"],"A":["1","4"]},"pre":{"P":["135","368"],"R":["111","304"],"O":["17","48"],"A":["1","4"]}},{"name":"rational law pair 10","adaptive":{"P":["3","8"],"R":["3","8"],"O":["3","8"],"A":["3","8"]},"pre":{"P":["95","256"],"R":["95","256"],"O":["95","256"],"A":["95","256"]}},{"name":"rational law pair 11","adaptive":{"P":["7","10"],"R":["67","96"],"O":["1972015","3012224"],"A":["40483","63600"]},"pre":{"P":["67","96"],"R":["67","96"],"O":["95789","150976"],"A":["2241","3712"]}},{"name":"rational law pair 13","adaptive":{"P":["53","96"],"R":["53","96"],"O":["205","392"],"A":["205","392"]},"pre":{"P":["87","160"],"R":["87","160"],"O":["25","48"],"A":["25","48"]}},{"name":"rational law pair 14","adaptive":{"P":["459279","726784"],"R":["11389","18048"],"O":["56547","93184"],"A":["145","256"]},"pre":{"P":["303","512"],"R":["303","512"],"O":["47841","84128"],"A":["69","128"]}},{"name":"rational law pair 41","adaptive":{"P":["63","160"],"R":["25","64"],"O":["25","64"],"A":["25","64"]},"pre":{"P":["63","160"],"R":["25","64"],"O":["25","64"],"A":["25","64"]}},{"name":"rational law pair 43","adaptive":{"P":["47","128"],"R":["47","128"],"O":["47","128"],"A":["47","128"]},"pre":{"P":["47","128"],"R":["47","128"],"O":["47","128"],"A":["47","128"]}}];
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


let replays=[],games=0,rounds=0,expanded=0,fullColumns=0,fullRows=0,scoreCells=0,nativePathChecks=0,sourceScores=0,subsetChecks=0,globalRows=0,globalColumns=0,fullGames=0,maxRounds=0;
function bit(x,j){return (x>>j)&1}
function scoreCache(stage,p,mask){let cache=[];for(let z0=0;z0<2;z0++)for(let z1=0;z1<2;z1++){let row=[];for(let o0=0;o0<2;o0++)for(let o1=0;o1<2;o1++){let a0=mask&1,a1=bit(mask,1+o0),a2=bit(mask,3+2*o0+o1),A=stage[0][z0][a0][o0],B=stage[1][z1][a1][o1],u=mv(B,mv(A,p)),vals=[];
 for(let z2=0;z2<2;z2++){let C=stage[2][z2][a2],v=0n,direct=0n;for(let o2=0;o2<2;o2++){v+=mv(C[o2],u)[0];for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)direct+=C[o2][0][k]*B[k][j]*A[j][i]*p[i]}
 ck(v===direct,"native independent hidden-state path sum");nativePathChecks++;vals.push(v)}row.push({a2,vals})}cache[z0+2*z1]=row}return cache}
function score(cache,spec,mode){let row=cache[spec&3],v=0n;for(let j=0;j<4;j++){let i=mode==="P"||mode==="R"?2:mode==="O"?2+j:2+2*j+row[j].a2;v+=row[j].vals[bit(spec,i)]}return v}
function payoff(G,ps,qs,den){return sum(ps.map(([i,p])=>mul(p,sum(qs.map(([j,t])=>mul(t,q(G[i][j],den)))))))}
const support=p=>p.map((v,i)=>[i,v]).filter(([,v])=>v[0]);
function sparse(G,den){games++;let selected=[0],trace=[],out;let n=G[0].length;
 while(true){rounds++;let a=solve(G.map(row=>selected.map(j=>row[j])),den),ps=support(a.P),qs=support(a.Q).map(([j,v])=>[selected[j],v]),pv=Array.from({length:n},(_,j)=>sum(ps.map(([i,v])=>mul(v,q(G[i][j],den))))),qv=G.map(row=>sum(qs.map(([j,v])=>mul(v,q(row[j],den)))));let j=0;for(let k=1;k<n;k++)if(cmp(pv[k],pv[j])<0)j=k;
 ck(qv.every((v,i)=>cmp(v,a.R)<=0&&(!a.P[i][0]||eq(v,a.R))),"restricted dual global row upper bound");ck(eq(pv[selected[a.Q.findIndex(v=>v[0])]],a.R),"support tight");
 trace.push({selected:selected.slice(),R:a.R,worst:j,worstScore:pv[j],P:ps,Q:qs,pivots:a.log});if(cmp(pv[j],a.R)>=0){ck(qs.every(([j])=>eq(pv[j],a.R)),"global dual support tight");ck(eq(sum(ps.map(x=>x[1])),one)&&eq(sum(qs.map(x=>x[1])),one),"global normalized");ck(eq(payoff(G,ps,qs,den),a.R),"global saddle value");out={R:a.R,P:ps,Q:qs,pv,qv,trace};fullRows+=G.length;fullColumns+=n;maxRounds=Math.max(maxRounds,trace.length);break}
 ck(!selected.includes(j),"strict violating column new");selected.push(j);expanded++;ck(selected.length<=n,"finite column addition");
 }return out
}
function factor(caches,masks,mode,den,explicit){let n=mode==="R"?8:mode==="O"?64:1024,roots=[0,1].map(a=>{let ms=masks.filter(m=>(m&1)===a),G=ms.map(m=>Array.from({length:n},(_,j)=>score(caches[m],j,mode)));scoreCells+=ms.length*n;ck(G.every(row=>row.every(x=>x>=0n&&x<=den)),"score bounds");return {a,ms,G,w:sparse(G,den)}});
 let best=cmp(roots[0].w.R,roots[1].w.R)>=0?0:1,R=roots[best].w.R;
 // Product local dual distribution is a valid independent pair of tables; evaluate by marginal.
 for(let root of roots)for(let i=0;i<root.ms.length;i++){let v=sum(root.w.Q.map(([j,p])=>mul(p,q(root.G[i][j],den))));ck(cmp(v,R)<=0,"assembled full-row upper bound");globalRows++}
 // Every pair of enemy root tables selects one column on best root, hence all n² pairs covered by n inequalities.
 let root=roots[best];for(let j=0;j<n;j++){let v=sum(root.w.P.map(([i,p])=>mul(p,q(root.G[i][j],den))));ck(cmp(v,R)>=0,"assembled full-column lower bound");globalColumns++}
 let independent=null;if(explicit&&mode==="R"){let G=masks.map(m=>{let r=roots[m&1],row=r.G[r.ms.indexOf(m)];return Array.from({length:n*n},(_,j)=>row[m&1?j%n:Math.floor(j/n)])});independent=solve(G,den);ck(eq(independent.R,R),"explicit R full game comparator");fullGames++}
 return {R,best,rootValues:roots.map(r=>r.w.R),...(showFull?{roots,independent}:{})}
}
function pre(m){return [1,2].every(j=>bit(m,j)===bit(m,1))&&[3,4,5,6].every(j=>bit(m,j)===bit(m,3))}
function run(name,stage,p,original,explicit){
 let den=256n,all=Array.from({length:128},(_,i)=>i),caches=all.map(m=>scoreCache(stage,p,m)),P=all.map(m=>Array.from({length:8},(_,j)=>score(caches[m],j,"P")));scoreCells+=128*8;
 for(let m of all)for(let z=0;z<8;z++){if(original){ck(P[m][z]===original.rows[m].ars[z],"Run646 prechosen native score");sourceScores++}let prefix=z&3,tail=bit(z,2);let o=prefix+(tail?60:0),a=prefix+(tail?1020:0);ck(P[m][z]===score(caches[m],o,"O")&&P[m][z]===score(caches[m],a,"A"),"prechosen schedules embed");subsetChecks++}
 // O tables embed in A by duplicating each outcome entry for both final actions.
 for(let m of all)for(let s=0;s<64;s++){let a=s&3;for(let j=0;j<4;j++)if(bit(s,2+j))a|=3<<(2+2*j);ck(score(caches[m],s,"O")===score(caches[m],a,"A"),"outcome law embeds in action law");subsetChecks++}
 let out=[];for(let ms of [all,all.filter(pre)]){let G=ms.map(m=>P[m]),pw=sparse(G,den),R=factor(caches,ms,"R",den,explicit),O=factor(caches,ms,"O",den,false),A=factor(caches,ms,"A",den,false);ck(cmp(A.R,O.R)<=0&&cmp(O.R,R.R)<=0&&cmp(R.R,pw.R)<=0,"ordered information contracts");
 out.push({P:pw.R,R:R.R,O:O.R,A:A.R,...(showFull?{masks:ms,prechosen:G,Pw:pw,Rw:R,Ow:O,Aw:A}:{rootR:R.rootValues,rootO:O.rootValues,rootA:A.rootValues})})}
 for(let k of ["P","R","O","A"])ck(cmp(out[0][k],out[1][k])>=0,"feedback dominates precommit");
 if(original){let b=baseline.find(x=>x.name===name);ck(b&&eq(out[0].P,q(...b.P))&&eq(out[1].P,q(...b.pre)),"Run652 exact value")}
 replays.push({name,original:Boolean(original),adaptive:out[0],pre:out[1],...(showFull?{stage,p,den}:{})});
}
for(let [i,b] of baseline.entries()){let r=records.find(r=>r.name===b.name);run(r.name,r.stage,r.p,r,i<2)}
let originals=replays.filter(r=>r.original),gap=(key,a,b)=>originals.filter(r=>cmp(r[key][a],r[key][b])>0).length;

let combined=[...prior,...originals].map(r=>({name:r.name,adaptive:Object.fromEntries(["P","R","O","A"].map(k=>[k,q(...r.adaptive[k])])),pre:Object.fromEntries(["P","R","O","A"].map(k=>[k,q(...r.pre[k])]))})).sort((a,b)=>Number(a.name.split(" ").at(-1))-Number(b.name.split(" ").at(-1)));
ck(combined.length===29&&new Set(combined.map(r=>r.name)).size===29,"complete disjoint coverage");
ck(records.filter(r=>r.T===3).every(r=>combined.some(x=>x.name===r.name)),"same source three-stage fixtures");
for(let r of combined){for(let k of ["adaptive","pre"]){ck(cmp(r[k].A,r[k].O)<=0&&cmp(r[k].O,r[k].R)<=0&&cmp(r[k].R,r[k].P)<=0,"combined value ordering")}for(let k of ["P","R","O","A"])ck(cmp(r.adaptive[k],r.pre[k])>=0,"combined feedback inequality")}
let totalGap=(key,a,b)=>combined.filter(r=>cmp(r[key][a],r[key][b])>0).length, feedback=k=>combined.filter(r=>cmp(r.adaptive[k],r.pre[k])>0).length;

const levels=["P","R","O","A"],transitionLedger=[];
for(let r of combined){let benefits=levels.map(k=>sub(r.adaptive[k],r.pre[k])),lossA=[],lossP=[],changes=[];
for(let j=0;j<3;j++){let la=sub(r.adaptive[levels[j]],r.adaptive[levels[j+1]]),lp=sub(r.pre[levels[j]],r.pre[levels[j+1]]),change=sub(benefits[j+1],benefits[j]);ck(eq(change,sub(lp,la)),"feedback advantage difference identity");lossA.push(la);lossP.push(lp);changes.push(change)}
ck(eq(sum(lossA),sub(r.adaptive.P,r.adaptive.A))&&eq(sum(lossP),sub(r.pre.P,r.pre.A)),"telescoping total loss");
ck(eq(sum(changes),sub(benefits[3],benefits[0])),"telescoping feedback advantage");transitionLedger.push({name:r.name,benefits,lossA,lossP,changes})}
let advantageChanges=levels.slice(0,3).map((k,j)=>({from:k,to:levels[j+1],increase:transitionLedger.filter(r=>cmp(r.changes[j],zero)>0).length,decrease:transitionLedger.filter(r=>cmp(r.changes[j],zero)<0).length,equal:transitionLedger.filter(r=>eq(r.changes[j],zero)).length}));
console.log(JSON.stringify({summary:{run:661,sourceAssertions:checks,assertions,fixtures:replays.length,originalThreeStage:originals.length,games,rounds,expanded,pivots,certs,fullRows,fullColumns,maxRounds,scoreCells,nativePathChecks,sourceScores,subsetChecks,globalRows,globalColumns,fullGames,strictRoot:gap("adaptive","P","R"),strictOutcome:gap("adaptive","R","O"),strictAction:gap("adaptive","O","A"),strictPreRoot:gap("pre","P","R"),strictPreOutcome:gap("pre","R","O"),strictPreAction:gap("pre","O","A"),feedbackR:originals.filter(r=>cmp(r.adaptive.R,r.pre.R)>0).length,feedbackO:originals.filter(r=>cmp(r.adaptive.O,r.pre.O)>0).length,feedbackA:originals.filter(r=>cmp(r.adaptive.A,r.pre.A)>0).length},combinedSummary:{originalThreeStage:combined.length,strictRoot:totalGap('adaptive','P','R'),strictOutcome:totalGap('adaptive','R','O'),strictAction:totalGap('adaptive','O','A'),strictPreRoot:totalGap('pre','P','R'),strictPreOutcome:totalGap('pre','R','O'),strictPreAction:totalGap('pre','O','A'),feedbackP:feedback('P'),feedbackR:feedback('R'),feedbackO:feedback('O'),feedbackA:feedback('A')},combined,advantageChanges,transitionLedger,records:replays},(_,v)=>typeof v==="bigint"?String(v):v));


