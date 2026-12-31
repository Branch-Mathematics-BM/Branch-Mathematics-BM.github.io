// Run 685, exact integer arithmetic in small finite query contracts.
const full=process.argv.includes("--full"),seq=n=>Array.from({length:n},(_,i)=>i),bits=(x,j)=>Math.floor(x/2**j)%2;
let stats={assertions:0,fixtures:0,codebooks:0,codebookScores:0,nativeEncoders:0,nativeTerms:0,complementPairs:0,uniformFormulas:0,nonuniformStrict:0,streamFixtures:0,streamDPStates:0,streamTransitions:0,streamTruthFunctions:0,streamTruthScores:0,streamStrict:0,recurrenceChecks:0},records=[],controls=[],streamRecords=[];
function ck(ok,m){stats.assertions++;if(!ok)throw Error(m)}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let seed=6852026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
function uniform(w){return seq(2**w.length).map(()=>w.slice())}
function combinations(N,k,cb){function go(v,i){if(v.length===k){cb(v);return}for(let j=i;j<=N-(k-v.length);j++)go([...v,j],j+1)}go([],0)}
function native(J,K,limit=100000){let N=J.length,n=J[0].length;if(K**N>limit)return null;let best=-1,ties=[];
 for(let id=0;id<K**N;id++){let h=seq(K).map(()=>seq(n).map(()=>[0,0])),v=id;for(let x=0;x<N;x++){let m=v%K;v=Math.floor(v/K);for(let j=0;j<n;j++){h[m][j][bits(x,j)]+=J[x][j];stats.nativeTerms++}}
 let val=h.reduce((s,m)=>s+m.reduce((v,row)=>v+Math.max(...row),0),0);if(val>best){best=val;ties=[]}if(val===best)ties.push(id);stats.nativeEncoders++}
 return {best,ties};
}
function fixture(name,J,ks,w=null){
 const N=J.length,n=J[0].length,total=J.flat().reduce((a,b)=>a+b,0);
 ck(N===2**n&&total>0&&J.flat().every(x=>x>=0),"law domain");stats.fixtures++;
 const u=J.map((row,x)=>seq(N).map(v=>row.reduce((s,q,j)=>s+q*(bits(x,j)===bits(v,j)),0)));
 let data=[];for(let K of ks){let best=-1,ties=[],bysize=[];
 for(let k=1;k<=K;k++){let local=-1,count=0;combinations(N,k,C=>{let scores=u.map(row=>Math.max(...C.map(v=>row[v]))),val=scores.reduce((a,b)=>a+b,0);stats.codebooks++;stats.codebookScores+=N;
 if(val>local){local=val;count=0}if(val===local)count++;
 if(val>best){best=val;ties=[]}if(val===best)ties.push(C)});bysize.push({k,best:local,count})}
 let direct=native(J,K);if(direct)ck(direct.best===best,"direct encoder + per-cell decoder");
 if(K===1){let expected=seq(n).reduce((s,j)=>s+Math.max(...[0,1].map(b=>J.reduce((a,r,x)=>a+r[j]*(bits(x,j)===b),0))),0);ck(expected===best,"zero-bit score")}
 if(K===N)ck(best===total,"uncompressed exact");
 if(K===2){let comp=0,ct=[];for(let v=0;v<N/2;v++){let z=N-1-v,val=u.reduce((a,r)=>a+Math.max(r[v],r[z]),0);if(val>comp){comp=val;ct=[]}if(val===comp)ct.push([v,z]);stats.complementPairs++}
  ck(comp<=best,"complement subset");
  if(w){let L=seq(N).reduce((a,x)=>a+Math.abs(w.reduce((s,p,j)=>s+p*(bits(x,j)?1:-1),0)),0);ck(2*best===total+L,"weighted absolute sum");ck(comp===best&&ct.length===N/2,"all complementary pairs optimal");stats.uniformFormulas++;
   for(let v=0;v<N;v++)for(let z=v+1;z<N;z++){let S=w.map((p,j)=>bits(v,j)!==bits(z,j)?p:0);let A=seq(N).reduce((a,x)=>a+Math.abs(S.reduce((s,p,j)=>s+p*(bits(x,j)?1:-1),0)),0);let actual=u.reduce((a,r)=>a+Math.max(r[v],r[z]),0);ck(2*actual===total+A,"pair differing-coordinate formula");ck(A<=L,"symmetric extension bound");}}
  else if(comp<best)stats.nonuniformStrict++;
  data.push({K,best,ties,bysize,direct,comp,complementTies:ct});}
 else data.push({K,best,ties,bysize,direct});
 }
 let row={name,J,w,total,data};if(full)records.push(row);return {name,total,best:data.map(x=>[x.K,x.best,x.comp??null,x.ties.length])};
}
for(let n=1;n<=5;n++){let w=seq(n).map(()=>1);controls.push(fixture("uniform "+n,uniform(w),n===1?[1,2]:n<=4?[1,2,4]:[1,2],w))}
for(let n=2;n<=5;n++)for(let r=0;r<7;r++){let w=seq(n).map(()=>rnd(6));if(!w.some(Boolean))w[0]=1;controls.push(fixture("weighted "+n+" "+r,uniform(w),n<=4?[1,2,4]:[2],w))}
controls.push(fixture("biased fixed first bit",[[1,1],[0,0],[1,1],[0,0]],[1,2,4]));
controls.push(fixture("query depends on word",[[4,0],[0,2],[1,0],[0,5]],[1,2,4]));
for(let i=0;i<18;i++){let n=2+rnd(3),J=seq(2**n).map(()=>seq(n).map(()=>rnd(6)));if(!J.flat().some(Boolean))J[0][0]=1;controls.push(fixture("joint mass "+i,J,[1,2,4]))}
// Exact streaming DP. Signed memory s∈{-1,+1}. f(s,x)=a_x+b_x*s.
// Numerators M and L are scaled by 2^t, L=sum_j w_j |E[s*eps_j]|.
function streamDP(w){
 let D=new Map([[1,{L:0,path:[]}]]),levels=[1],trace=[];
 for(let t=0;t<w.length;t++){let N=new Map(),scale=2**t;
  for(let [M,r] of D)for(let table=0;table<16;table++){
   const f=(s,x)=>2*bits(table,2*(s+1)/2+(x+1)/2)-1;
   let ap=(f(1,1)+f(-1,1))/2,bp=(f(1,1)-f(-1,1))/2,am=(f(1,-1)+f(-1,-1))/2,bm=(f(1,-1)-f(-1,-1))/2;
   let MM=(ap+am)*scale+(bp+bm)*M,L=Math.abs(bp+bm)*r.L+w[t]*Math.abs((ap-am)*scale+(bp-bm)*M);
   stats.streamTransitions++;ck(Math.abs(MM)<=2*scale&&L>=0,"DP range");
   if(!N.has(MM)||N.get(MM).L<L)N.set(MM,{L,path:[...r.path,table]});
  }D=N;levels.push(D.size);stats.streamDPStates+=D.size;if(full)trace.push([...D].map(([M,r])=>[M,r.L,r.path]));
 }
 let best=Math.max(...[...D.values()].map(r=>r.L)),opts=[...D].filter(([M,r])=>r.L===best).map(([M,r])=>({M,...r}));
 return {best,opts,levels,...(full?{trace}:{})};
}
// Independent reachable truth tables, no correlation-state pruning.
let truth=[new Map([[1,[]]])];for(let n=1;n<=5;n++){let N=2**n,m=new Map();for(let [g,p] of truth[n-1])for(let tab=0;tab<16;tab++){let h=0;for(let x=0;x<N;x++)h+=bits(tab,2*bits(g,x%(N/2))+bits(x,n-1))*2**x;if(!m.has(h))m.set(h,[...p,tab])}truth.push(m);stats.streamTruthFunctions+=m.size}
function verifyStream(name,w){let n=w.length,N=2**n,W=w.reduce((a,b)=>a+b,0),D=streamDP(w),offline=0;
 for(let x=0;x<N;x++)offline+=Math.abs(w.reduce((s,p,j)=>s+p*(2*bits(x,j)-1),0));
 ck(D.best<=offline,"streaming cannot beat offline");if(D.best<offline)stats.streamStrict++;
 let nativeBest=null,ties=null;if(n<=5){nativeBest=-1;ties=[];
 for(let [g,p] of truth[n]){let Q=w.reduce((s,v,j)=>s+v*Math.abs(seq(N).reduce((a,x)=>a+(2*bits(g,x)-1)*(2*bits(x,j)-1),0)),0);stats.streamTruthScores++;if(Q>nativeBest){nativeBest=Q;ties=[]}if(Q===nativeBest)ties.push(g)}
 ck(nativeBest===D.best,"stream DP vs truth table");
 }
 for(let opt of D.opts){let X=seq(N).map(x=>{let s=1;for(let j=0;j<n;j++)s=bits(opt.path[j],2*s+bits(x,j));return s});let M=X.reduce((s,x)=>s+2*x-1,0),val=w.reduce((s,v,j)=>s+v*Math.abs(X.reduce((a,y,x)=>a+(2*y-1)*(2*bits(x,j)-1),0)),0);ck(M===opt.M&&val===D.best,"DP optimal witness replay")}
 stats.streamFixtures++;let row={name,w,denominator:2*N*W,offlineNumerator:N*W+offline,streamNumerator:N*W+D.best,DP:D,nativeBest,ties};if(full)streamRecords.push(row);return {name,w,denominator:row.denominator,offlineNumerator:row.offlineNumerator,streamNumerator:row.streamNumerator,states:D.levels,truthTies:ties?.length??null};
}
let stream=[];for(let n=1;n<=12;n++)stream.push(verifyStream("uniform "+n,seq(n).map(()=>1)));
for(let n=2;n<=7;n++)for(let i=0;i<7;i++){let w=seq(n).map(()=>rnd(8));if(!w.some(Boolean))w[0]=1;stream.push(verifyStream("weighted "+n+" "+i,w))}
ck(stream[1].streamNumerator===6*stream[1].denominator/8,"Run682 3/4");
ck(24*stream[2].streamNumerator===17*stream[2].denominator,"uniform three stream 17/24");
let hist=[1],prev=0,rows=[];for(let n=1;n<=20;n++){let next=seq(n+1).map(k=>(hist[k]||0)+(hist[k-1]||0)),a=next.reduce((s,c,k)=>s+c*Math.abs(2*k-n),0),zero=(n-1)%2===0?hist[(n-1)/2]:0;ck(a===2*(prev+zero),"absolute-walk recurrence");stats.recurrenceChecks++;rows.push({n,absNumerator:a,denominator:2**n});hist=next;prev=a}
console.log(JSON.stringify({run:685,summary:stats,source:{run:682,assertions:4594296,compactBytes:3748},controls,stream,walk:rows,...(full?{records,streamRecords}:{})}));
