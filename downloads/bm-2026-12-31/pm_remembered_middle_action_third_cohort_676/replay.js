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
 ck(v===direct,"native independent hidden-state path sum");nativePathChecks++;vals.push(v)}row.push({a1,a2,vals})}cache[z0+2*z1]=row}return cache}

const prior=[{"name":"rational law pair 1","original":true,"adaptive":{"M":["213","320"],"MO":["213","320"],"MA":["21","32"],"MAO":["21","32"]},"pre":{"M":["213","320"],"MO":["213","320"],"MA":["21","32"],"MAO":["21","32"]}},{"name":"rational law pair 2","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 4","original":true,"adaptive":{"M":["10319","18848"],"MO":["23455","44352"],"MA":["10319","18848"],"MAO":["93707","177408"]},"pre":{"M":["2217","4096"],"MO":["1157","2240"],"MA":["2217","4096"],"MAO":["1157","2240"]}},{"name":"rational law pair 5","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 7","original":true,"adaptive":{"M":["697","1344"],"MO":["1427","2784"],"MA":["4237","8224"],"MAO":["1369","2688"]},"pre":{"M":["73","144"],"MO":["73","144"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 8","original":true,"adaptive":{"M":["5923","16032"],"MO":["787","2208"],"MA":["953","2592"],"MAO":["17509","49344"]},"pre":{"M":["111","304"],"MO":["17","48"],"MA":["17","48"],"MAO":["17","48"]}},{"name":"rational law pair 10","original":true,"adaptive":{"M":["3","8"],"MO":["3","8"],"MA":["3","8"],"MAO":["3","8"]},"pre":{"M":["95","256"],"MO":["95","256"],"MA":["95","256"],"MAO":["95","256"]}},{"name":"rational law pair 11","original":true,"adaptive":{"M":["67","96"],"MO":["1810015","2764976"],"MA":["1023","1552"],"MAO":["148639","236016"]},"pre":{"M":["67","96"],"MO":["201","320"],"MA":["31","48"],"MAO":["1489","2432"]}},{"name":"rational law pair 13","original":true,"adaptive":{"M":["135","256"],"MO":["383","736"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["135","256"],"MO":["729","1408"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 14","original":true,"adaptive":{"M":["25197","40448"],"MO":["564687","931840"],"MA":["25197","40448"],"MAO":["2097","3584"]},"pre":{"M":["303","512"],"MO":["174229","306432"],"MA":["303","512"],"MAO":["258911","457472"]}},{"name":"rational law pair 16","original":true,"adaptive":{"M":["17627","44928"],"MO":["17627","44928"],"MA":["11","32"],"MAO":["11","32"]},"pre":{"M":["213","544"],"MO":["213","544"],"MA":["11","32"],"MAO":["11","32"]}},{"name":"rational law pair 17","original":true,"adaptive":{"M":["11","32"],"MO":["11","32"],"MA":["11","32"],"MAO":["11","32"]},"pre":{"M":["11","32"],"MO":["11","32"],"MA":["11","32"],"MAO":["11","32"]}},{"name":"rational law pair 19","original":true,"adaptive":{"M":["29","64"],"MO":["29","64"],"MA":["29","64"],"MAO":["29","64"]},"pre":{"M":["7","16"],"MO":["7","16"],"MA":["7","16"],"MAO":["7","16"]}},{"name":"rational law pair 20","original":true,"adaptive":{"M":["11","26"],"MO":["2169931","5205984"],"MA":["11","26"],"MAO":["559","1344"]},"pre":{"M":["5","12"],"MO":["841","2048"],"MA":["5","12"],"MAO":["841","2048"]}},{"name":"rational law pair 22","original":true,"adaptive":{"M":["13","32"],"MO":["141","352"],"MA":["13","32"],"MAO":["19","48"]},"pre":{"M":["13","32"],"MO":["2","5"],"MA":["13","32"],"MAO":["19","48"]}},{"name":"rational law pair 23","original":true,"adaptive":{"M":["1279","2112"],"MO":["73171","128384"],"MA":["4","7"],"MAO":["125161","226688"]},"pre":{"M":["3437","5696"],"MO":["1073","1888"],"MA":["4","7"],"MAO":["3389","6144"]}},{"name":"rational law pair 25","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 26","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 28","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["1","2"],"MAO":["1","2"]}},{"name":"rational law pair 29","original":true,"adaptive":{"M":["73153","116192"],"MO":["10859","17360"],"MA":["283","512"],"MAO":["2683","4928"]},"pre":{"M":["303","496"],"MO":["1127","1856"],"MA":["1187","2240"],"MAO":["135","256"]}},{"name":"rational law pair 31","original":true,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["11","24"],"MAO":["43","96"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["7","16"],"MAO":["7","16"]}},{"name":"rational law pair 32","original":true,"adaptive":{"M":["32245","52992"],"MO":["32245","52992"],"MA":["9","16"],"MAO":["9","16"]},"pre":{"M":["6041","9984"],"MO":["6041","9984"],"MA":["9","16"],"MAO":["9","16"]}},{"name":"rational law pair 34","original":true,"adaptive":{"M":["5","16"],"MO":["5","16"],"MA":["5","16"],"MAO":["5","16"]},"pre":{"M":["5","16"],"MO":["5","16"],"MA":["5","16"],"MAO":["5","16"]}},{"name":"rational law pair 35","original":true,"adaptive":{"M":["53","128"],"MO":["71759","174720"],"MA":["53","128"],"MAO":["71759","174720"]},"pre":{"M":["3929","9600"],"MO":["313","768"],"MA":["3929","9600"],"MAO":["313","768"]}},{"name":"rational law pair 37","original":true,"adaptive":{"M":["13","32"],"MO":["13","32"],"MA":["13","32"],"MAO":["13","32"]},"pre":{"M":["13","32"],"MO":["13","32"],"MA":["13","32"],"MAO":["13","32"]}},{"name":"rational law pair 38","original":true,"adaptive":{"M":["43","128"],"MO":["235","704"],"MA":["43","128"],"MAO":["235","704"]},"pre":{"M":["789","2368"],"MO":["61","184"],"MA":["789","2368"],"MAO":["61","184"]}},{"name":"rational law pair 40","original":true,"adaptive":{"M":["347","896"],"MO":["347","896"],"MA":["641","1664"],"MAO":["641","1664"]},"pre":{"M":["49","128"],"MO":["49","128"],"MA":["49","128"],"MAO":["49","128"]}},{"name":"rational law pair 41","original":true,"adaptive":{"M":["123","320"],"MO":["123","320"],"MA":["3","8"],"MAO":["3","8"]},"pre":{"M":["121","320"],"MO":["121","320"],"MA":["3","8"],"MAO":["3","8"]}},{"name":"rational law pair 43","original":true,"adaptive":{"M":["47","128"],"MO":["47","128"],"MA":["47","128"],"MAO":["47","128"]},"pre":{"M":["47","128"],"MO":["47","128"],"MA":["47","128"],"MAO":["47","128"]}},{"name":"middle action only","original":false,"adaptive":{"M":["1","2"],"MO":["1","2"],"MA":["0","1"],"MAO":["0","1"]},"pre":{"M":["1","2"],"MO":["1","2"],"MA":["0","1"],"MAO":["0","1"]}},{"name":"final only","original":false,"adaptive":{"M":["1","2"],"MO":["0","1"],"MA":["1","2"],"MAO":["0","1"]},"pre":{"M":["1","2"],"MO":["0","1"],"MA":["1","2"],"MAO":["0","1"]}}];
const modes=["MO","MAO","MH","MAH"],shape=mode=>({mid:mode==="MAO"||mode==="MAH",memory:mode==="MH"||mode==="MAH"});
function dimensions(mode){let {mid,memory}=shape(mode),p=mid?5:3,f=memory?8:4;return {mid,memory,p,f,n:1<<(p+f)}}
function decodePrefix(prefix,j,a1,mid){return [bit(prefix,0),bit(prefix,mid?1+2*(j>>1)+a1:1+(j>>1))]}
function score(cache,spec,mode){let {mid,memory,p}=dimensions(mode),v=0n;for(let j=0;j<4;j++){let a1=cache[0][j].a1,[z0,z1]=decodePrefix(spec,j,a1,mid),k=p+(memory?2*j+a1:j);v+=cache[z0+2*z1][j].vals[bit(spec,k)]}return v}
function oldScore(cache,spec,mode){let v=0n;for(let j=0;j<4;j++){let z0=bit(spec,0),a1=cache[0][j].a1,mid=mode==="MAO",z1=bit(spec,mid?1+2*(j>>1)+a1:1+(j>>1)),k=mid?5+j:3+j;v+=cache[z0+2*z1][j].vals[bit(spec,k)]}return v}
function pre(m){return [1,2].every(j=>bit(m,j)===bit(m,1))&&[3,4,5,6].every(j=>bit(m,j)===bit(m,3))}
function splitMid(s){return bit(s,0)+6*bit(s,1)+24*bit(s,2)}
function doubleFinal(s,p){let v=s&((1<<p)-1);for(let j=0;j<4;j++)v+=3*bit(s,p+j)*(1<<(p+2*j));return v}
const support=p=>p.map((v,i)=>[i,v]).filter(([,v])=>v[0]);
let oracleCalls=0,oraclePrefixes=0,oracleTerms=0,oracleAllChecks=0,priorValues=0,baselineScoreChecks=0,scoreEval=0;
function gcd(a,b){while(b){let k=a%b;a=b;b=k}return a<0n?-a:a}
function integerize(ps){let d=ps.reduce((s,[,v])=>s/gcd(s,v[1])*v[1],1n);return {d,weights:ps.map(([i,v])=>[i,v[0]*(d/v[1])])}}
function oracle(cs,ps,mode,den){oracleCalls++;let {mid,memory,p,f}=dimensions(mode),{d,weights}=integerize(ps),best=null,cols=[],costs=[];
 for(let prefix=0;prefix<1<<p;prefix++){oraclePrefixes++;let tab=Array.from({length:f},()=>[0n,0n]);
  for(let [i,w] of weights)for(let j=0;j<4;j++){let ca=cs[i],a1=ca[0][j].a1,[z0,z1]=decodePrefix(prefix,j,a1,mid),k=memory?2*j+a1:j,vals=ca[z0+2*z1][j].vals;tab[k][0]+=w*vals[0];tab[k][1]+=w*vals[1];oracleTerms+=2}
  let v=0n,s=prefix;for(let k=0;k<f;k++){let z=tab[k][0]<=tab[k][1]?0:1;v+=tab[k][z];s+=z*(1<<(p+k))}
  cols.push({prefix,s,v});costs.push(tab);if(!best||v<best.v||v===best.v&&s<best.s)best={s,v};}
 return {...best,R:q(best.v,d*den),d,weights,cols,costs}}
function sparseOracle(cs,mode,den){games++;let {n}=dimensions(mode),selected=[0],trace=[],out;
 const evalScore=(i,j)=>{scoreEval++;return score(cs[i],j,mode)};
 while(true){rounds++;let G=cs.map((_,i)=>selected.map(j=>evalScore(i,j))),a=solve(G,den),ps=support(a.P),qs=support(a.Q).map(([j,v])=>[selected[j],v]),o=oracle(cs,ps,mode,den),j=o.s;
 let qv=cs.map((_,i)=>sum(qs.map(([j,v])=>mul(v,q(evalScore(i,j),den)))));
 ck(qv.every((v,i)=>cmp(v,a.R)<=0&&(!a.P[i][0]||eq(v,a.R))),"restricted dual global row upper bound");ck(cmp(o.R,a.R)<=0,"oracle lower or equal to restricted value");
 let witness=sum(ps.map(([i,v])=>mul(v,q(evalScore(i,j),den))));ck(eq(witness,o.R),"oracle winning column direct");
 trace.push({selected:selected.slice(),R:a.R,worst:j,worstScore:o.R,P:ps,Q:qs,pivots:a.log,prefixMinima:o.cols,weightDen:o.d});
 if(cmp(o.R,a.R)>=0){
 let numerators=[];for(let k=0;k<n;k++){let v=o.weights.reduce((s,[i,w])=>s+w*evalScore(i,k),0n);numerators.push(v);ck(cmp(q(v,o.d*den),a.R)>=0,"all columns direct lower bound");oracleAllChecks++}
 let actual=numerators.reduce((a,b)=>a<b?a:b);ck(actual===o.v&&numerators[j]===actual,"oracle equals full scan");
 ck(qs.every(([j])=>eq(q(numerators[j],o.d*den),a.R)),"global dual support tight");ck(eq(sum(ps.map(x=>x[1])),one)&&eq(sum(qs.map(x=>x[1])),one),"global normalized");ck(eq(sum(ps.map(([i,v])=>mul(v,qv[i]))),a.R),"global saddle value");
 out={R:a.R,P:ps,Q:qs,columnNumerators:numerators,columnDen:o.d*den,qv,trace,finalPrefixCosts:o.costs};fullRows+=cs.length;fullColumns+=n;maxRounds=Math.max(maxRounds,trace.length);break}
 ck(!selected.includes(j),"strict violating column new");selected.push(j);expanded++;ck(selected.length<=n,"finite column addition")}
 return out}
function factor(caches,masks,mode,den){let {n}=dimensions(mode),roots=[0,1].map(a=>{let ms=masks.filter(m=>(m&1)===a),cs=ms.map(m=>caches[m]);scoreCells+=ms.length*n;return {a,ms,w:sparseOracle(cs,mode,den)}});
 let best=cmp(roots[0].w.R,roots[1].w.R)>=0?0:1,R=roots[best].w.R;
 for(let root of roots)for(let v of root.w.qv){ck(cmp(v,R)<=0,"assembled row upper bound");globalRows++}
 let root=roots[best];for(let v of root.w.columnNumerators){ck(cmp(q(v,root.w.columnDen),R)>=0,"assembled column lower bound");globalColumns++}
 return {R,best,rootValues:roots.map(r=>r.w.R),...(showFull?{roots}:{})}}
function run(name,stage,p,original){let den=256n,all=Array.from({length:128},(_,i)=>i),caches=all.map(m=>scoreCache(stage,p,m));
 for(let m of all){let ca=caches[m];for(let z=0;z<8;z++){let z0=bit(z,0),z1=bit(z,1),z2=bit(z,2),v=score(ca,z0+6*z1+120*z2,"MO");if(original){ck(v===original.rows[m].ars[z],"source score");sourceScores++}}
 for(let z=0;z<128;z++){let v=score(ca,z,"MO");ck(v===oldScore(ca,z,"MO"),"old MO direct");baselineScoreChecks++;ck(v===score(ca,doubleFinal(z,3),"MH"),"MO -> MH");ck(v===score(ca,splitMid(z)+((z>>3)<<5),"MAO"),"MO -> MAO");subsetChecks+=2}
 for(let z=0;z<512;z++){let v=score(ca,z,"MAO");ck(v===oldScore(ca,z,"MAO"),"old MAO direct");baselineScoreChecks++;ck(v===score(ca,doubleFinal(z,5),"MAH"),"MAO -> MAH");subsetChecks++}
 for(let z=0;z<2048;z++){ck(score(ca,z,"MH")===score(ca,splitMid(z)+((z>>3)<<5),"MAH"),"MH -> MAH");subsetChecks++}}
 let out=[];for(let ms of [all,all.filter(pre)]){let sol=modes.map(k=>factor(caches,ms,k,den)),[MO,MAO,MH,MAH]=sol.map(x=>x.R);ck(cmp(MAO,MO)<=0&&cmp(MH,MO)<=0&&cmp(MAH,MAO)<=0&&cmp(MAH,MH)<=0,"diamond order");out.push({...Object.fromEntries(modes.map((k,i)=>[k,sol[i].R])),...(showFull?{masks:ms,solutions:sol}:{})})}
 for(let k of modes)ck(cmp(out[0][k],out[1][k])>=0,"feedback order");
 let b=prior.find(x=>x.name===name);if(b){for(let [i,t] of ["adaptive","pre"].entries())for(let k of ["MO","MAO"]){ck(eq(out[i][k],q(...b[t][k])),"Run667 prior exact value");priorValues++}}
 if(!original){for(let x of out){let expected=name==="middle action only"?[q(1,2),zero,q(1,2),zero]:name==="remembered middle action only"?[q(1,2),q(1,2),zero,zero]:[zero,zero,zero,zero];ck(modes.every((k,i)=>eq(x[k],expected[i])),"sharp control")}}
 replays.push({name,original:Boolean(original),adaptive:out[0],pre:out[1],...(showFull?{stage,p,den}:{})})}
const selected=new Set([25,26,28,29,31,32,34,35]);
for(let r of records.filter(r=>r.T===3&&selected.has(Number(r.name.split(" ").at(-1)))))run(r.name,r.stage,r.p,r);
const emit=[[[2n,2n],[0n,0n]],[[0n,0n],[2n,2n]]];
run("middle action only",[[N,N],[[succ,fail],[fail,succ]],[N,N]],[4n,0n],null);
run("remembered middle action only",[[N,N],[[succ,fail],[succ,fail]],[[no,no],[swap,swap]]],[4n,0n],null);
run("final only",[[N,N],[[emit,emit],[emit,emit]],[[no,no],[swap,swap]]],[4n,0n],null);
let orig=replays.filter(r=>r.original),stats={};for(let k of ["adaptive","pre"]){let d=(a,b)=>orig.filter(r=>cmp(r[k][a],r[k][b])>0).length;stats[k]={MO_MH:d("MO","MH"),MO_MAO:d("MO","MAO"),MAO_MAH:d("MAO","MAH"),MH_MAH:d("MH","MAH"),MAO_MH:d("MAO","MH"),MH_MAO:d("MH","MAO"),jointStrict:orig.filter(r=>cmp(r[k].MAH,r[k].MAO)<0&&cmp(r[k].MAH,r[k].MH)<0).length}}
console.log(JSON.stringify({summary:{run:676,sourceAssertions:checks,assertions,fixtures:replays.length,originals:orig.length,games,rounds,expanded,pivots,certs,fullRows,fullColumns,maxRounds,scoreCells,nativePathChecks,sourceScores,subsetChecks,globalRows,globalColumns,oracleCalls,oraclePrefixes,oracleTerms,oracleAllChecks,priorValues,baselineScoreChecks,scoreEval,stats},records:replays},(_,v)=>typeof v==="bigint"?String(v):v));

