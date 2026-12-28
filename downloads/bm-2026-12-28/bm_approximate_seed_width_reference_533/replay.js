// Run 533: approximate finite Seed width with static future query and exact update obligations.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),range=n=>A(n,i=>i),key=p=>p.join(","),bits=m=>Math.ceil(Math.log2(m)),gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a};
function must(v,msg){if(!v)throw Error(msg)}
const partitions=n=>{let ans=[],p=[0];function go(m){if(p.length===n){ans.push([...p]);return}for(let i=0;i<=m+1;i++){p.push(i);go(Math.max(m,i));p.pop()}}go(0);return ans};
const P=range(8).map(n=>n?partitions(n):[]);
let pairChecks=0,pairVisits=0,wordChecks=0,witnessSteps=0,edgePass=0,partitionChecks=0,closureVisits=0,closureMerges=0,closureSteps=0,closureFalse=0,compatiblePairTests=0,decoderChecks=0,updateChecks=0,graphDP=0,maxWitness=0;
function conflict(t,D){
 const n=t.length;return A(n,i=>A(n,j=>t[i].some((v,k)=>Math.abs(v-t[j][k])>D[k])));
}
function future(C,f,verify=true){
 const n=C.length,dist=A(n,i=>A(n,j=>C[i][j]?0:-1)),next=A(n,()=>A(n,()=>-1));
 let changed=true,depth=0;
 while(changed){
  changed=false;depth++;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(dist[i][j]<0){
   for(let a=0;a<f.length;a++){
    let l=dist[f[a][i]][f[a][j]];if(l>=0&&l<depth){dist[i][j]=dist[j][i]=l+1;next[i][j]=next[j][i]=a;changed=true;break;}
   }
  }
 }
 const G=dist.map(r=>r.map(v=>v>=0));
 if(verify)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  // Independent forward BFS in unordered pair graph; repeated equal states cannot split.
  let q=[[i,j,0]],seen=new Set([i*n+j]),d=-1;
  for(let ix=0;ix<q.length;ix++){
   let [u,v,l]=q[ix];pairVisits++;if(C[u][v]){d=l;break;}
   for(const a of f){let p=Math.min(a[u],a[v]),r=Math.max(a[u],a[v]);if(p===r||seen.has(p*n+r))continue;seen.add(p*n+r);q.push([p,r,l+1]);}
  }
  must(d===dist[i][j],"pair distance");pairChecks++;
  if(d>=0){
   maxWitness=Math.max(maxWitness,d);must(d<=n*(n-1)/2-1,"length bound");
   let u=i,v=j;for(let l=d;l>0;l--){let a=next[u][v];must(a>=0,"missing predecessor");u=f[a][u];v=f[a][v];must(dist[u][v]===l-1,"bad witness");witnessSteps++;}
   must(C[u][v],"not conflict");wordChecks++;
  }
 }
 return {G,dist,next};
}
const valid=(p,G)=>{for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]===p[j]&&G[i][j])return false;return true};
const invariant=(p,f)=>{for(const a of f)for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[i]===p[j]&&p[a[i]]!==p[a[j]])return false;return true};
const count=p=>Math.max(...p)+1;
function canon(p){let m=new Map();return p.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)})}
function brute(n,C,G,f){
 let now=n,stat=n,dyn=n,np=0,sp=0,dp=0,bestN=null,bestS=null,bestD=null,validDyn=new Set();
 for(const p of P[n]){
  const c=count(p),a=valid(p,C),b=valid(p,G),d=a&&invariant(p,f);
  if(d)must(b,"dynamic conflict");
  if(a){np++;if(c<=now){now=c;bestN=p}}
  if(b){sp++;if(c<=stat){stat=c;bestS=p}}
  if(d){dp++;validDyn.add(key(p));if(c<=dyn){dyn=c;bestD=p}}
  partitionChecks++;
 }
 return {now,stat,dyn,np,sp,dp,bestN,bestS,bestD,validDyn};
}
// Independent exact coloring by independent-set partition, bitmask DP.
function chrom(G){
 const n=G.length,lim=1<<n,ok=A(lim,()=>true),neighbors=A(n,i=>range(n).reduce((m,j)=>m|(G[i][j]?1<<j:0),0)),dp=A(lim,()=>n+1);dp[0]=0;
 for(let b=1;b<lim;b++){
  const e=b&-b,i=31-Math.clz32(e);ok[b]=ok[b^e]&&!(neighbors[i]&(b^e));
  for(let s=b;s;s=(s-1)&b)if((s&e)&&ok[s]){dp[b]=Math.min(dp[b],1+dp[b^s]);graphDP++}
 }
 return dp[lim-1];
}
// Least equivalence closed under all transitions containing existing partition and one merge.
// Deliberately separate union-find image saturation from restricted growth partition enumeration.
function close(p,f,i,j){
 const n=p.length,parent=range(n);
 const find=x=>{while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x};
 const join=(u,v)=>{u=find(u);v=find(v);if(u===v)return false;parent[Math.max(u,v)]=Math.min(u,v);closureMerges++;return true};
 for(let u=0;u<n;u++)for(let v=0;v<u;v++)if(p[u]===p[v])join(u,v);
 join(i,j);let changed=true;
 while(changed){changed=false;for(const a of f)for(let u=0;u<n;u++)for(let v=0;v<u;v++)if(find(u)===find(v)){closureSteps++;if(join(a[u],a[v]))changed=true}}
 return canon(range(n).map(find));
}
function dynSearch(n,C,G,f){
 const init=range(n),seen=new Set([key(init)]),queue=[init];let min=n,best=init;
 for(let k=0;k<queue.length;k++){
  let p=queue[k];closureVisits++;
  if(count(p)<min){min=count(p);best=p}
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(p[i]!==p[j]){
   if(G[i][j])continue; // safe pruning before merge closure
   const q=close(p,f,i,j),s=key(q);
   if(!valid(q,C))continue;
   must(invariant(q,f)&&valid(q,G),"closure invalid");
   if(!seen.has(s)){seen.add(s);queue.push(q);}
  }
 }
 return {min,best,seen};
}
// Check midpoint receiver for every reachable common action map (not arbitrary differing word).
// Use pair range witnesses per target and reachable code subset images; all images finite.
function decode(p,t,D,f,staticMode){
 const n=t.length,blocks=A(count(p),c=>range(n).filter(i=>p[i]===c));
 for(let c=0;c<blocks.length;c++){
  const queue=[blocks[c]],seen=new Set([key(blocks[c])]);
  for(let k=0;k<queue.length;k++){
   const s=queue[k];
   for(let j=0;j<D.length;j++){
    const v=s.map(i=>t[i][j]),l=Math.min(...v),h=Math.max(...v);
    for(const x of v){must(Math.abs(2*x-l-h)<=D[j],"midpoint tolerance");decoderChecks++}
   }
   if(!staticMode)continue;
   for(const a of f){let z=[...new Set(s.map(i=>a[i]))].sort((a,b)=>a-b),q=key(z);if(!seen.has(q)){seen.add(q);queue.push(z)}}
  }
 }
 if(!staticMode)for(const a of f)for(let i=0;i<n;i++){
  const representative=blocks[p[i]][0];must(p[a[i]]===p[a[representative]],"update mismatch");updateChecks++;
 }
}
let cases=0,staticPenalty=0,dynamicPenalty=0,dynamicBitPenalty=0,currentBitPenalty=0,zeroTolerance=0,nonunique=0;
function solve(t,D,f,label){
 const n=t.length,C=conflict(t,D),U=future(C,f),G=U.G,B=brute(n,C,G,f),S=dynSearch(n,C,G,f);
 must(chrom(C)===B.now&&chrom(G)===B.stat,"graph color");must(S.min===B.dyn,"dynamic min");
 must(B.validDyn.size===S.seen.size&&[...S.seen].every(x=>B.validDyn.has(x)),"all congruences");
 must(B.now<=B.stat&&B.stat<=B.dyn,"order");
 if(B.stat>B.now)staticPenalty++;if(B.dyn>B.stat)dynamicPenalty++;if(bits(B.dyn)>bits(B.stat))dynamicBitPenalty++;if(bits(B.stat)>bits(B.now))currentBitPenalty++;
 if(D.every(x=>x===0)){must(B.stat===B.dyn,"exact coincidence");zeroTolerance++}
 let optimal=0;for(const q of B.validDyn)if(count(q.split(",").map(Number))===B.dyn)optimal++;if(optimal>1)nonunique++;
 // Test every compatible pair: direct merge closure iff it occurs inside some valid congruence.
 let failed=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(!G[i][j]){
  const q=close(range(n),f,i,j),allowed=valid(q,C),literal=[...B.validDyn].some(s=>{let b=s.split(",");return b[i]===b[j]});
  must(allowed===literal,"pair closure iff");compatiblePairTests++;if(!allowed){closureFalse++;failed++}
 }
 decode(B.bestN,t,D,[],false);decode(B.bestS,t,D,f,true);decode(B.bestD,t,D,f,false);
 cases++;
 const {validDyn,...small}=B;
 if(full)rows.push({kind:"finite",label,t,D,f,C,G,dist:U.dist,next:U.next,...small,optimal,failed});
 return {now:B.now,stat:B.stat,dyn:B.dyn,optimal,failed};
}
const tri=solve([[0],[1],[2],[1]],[1],[[1,2,3,0]],"4-cycle triangular targets");
must(tri.now===2&&tri.stat===2&&tri.dyn===4&&tri.failed===4,"triangle example");
const ambiguity=solve([[0],[1],[2]],[1],[[0,1,2]],"incomparable optimal partitions");must(ambiguity.dyn===2&&ambiguity.optimal===2,"nonunique example");
let seed=5332026;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rand()%n;
for(let z=0;z<540;z++){
 let n=2+ri(6),m=1+ri(3),d=1+ri(3),t=A(n,()=>A(d,()=>ri(5)-2)),D=A(d,()=>ri(4)),f=A(m,()=>A(n,()=>ri(n)));
 solve(t,D,f,"seeded "+z);
}
// Exhaustive small single-action and ternary scalar output contracts.
for(let z=0;z<27;z++)for(let w=0;w<27;w++){
 const digits=x=>A(3,i=>Math.floor(x/3**i)%3);
 solve(digits(z).map(x=>[x]),[1],[digits(w)],"3-state exhaustive "+z+"/"+w);
}
let graphCases=0;
for(let n=2;n<=5;n++){
 const edges=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)edges.push([i,j]);
 for(let mask=0;mask<(1<<edges.length);mask++){
  const E=edges.filter((_,i)=>mask>>i&1),t=A(n,i=>E.length?E.map(([a,b])=>i===a?0:i===b?2:1):[1]),D=A(t[0].length,()=>1);
  const C=conflict(t,D);for(let i=0;i<n;i++)for(let j=0;j<i;j++){must(C[i][j]===!!E.find(([a,b])=>a===i&&b===j),"encoded graph");edgePass++}
  const r=solve(t,D,[range(n)],"graph "+n+"/"+mask);must(r.now===r.stat&&r.stat===r.dyn,"identity graph");graphCases++;
 }
}
// Cyclic spike family: t(0)=1,t(q)=-1, remaining 0, tolerance 1/2.
// General n,q: conflict graph disjoint cycles; dynamic coset quotients.
let cycles=0,cyclePairs=0,cycleDivisors=0,cycleFormula=0,cycleSmall=0,cycleMaxGap=0,primeCases=0,powerCases=0,cycleColorChecks=0,relaxedPeriodTests=0,relaxedPhaseVisits=0;
function dynamicFormula(n,q){
 let x=n,min=n;
 for(let p=2;p<=x;p++)if(x%p===0){
  let power=1;while(x%p===0){x/=p;power*=p}
  let d=p;while(q%d===0&&d<=power)d*=p;
  if(d<=power)min=Math.min(min,d);
 }
 return min;
}
function constraintsCycle(n,q,exhaustive){
 const t=A(n,i=>[i===0?1:i===q?-1:0]),D=[1],f=[A(n,i=>(i+1)%n)],C=conflict(t,D);
 const g=gcd(n,q),order=n/g,st=order%2?3:2,dynamic=dynamicFormula(n,q);
 let col=A(n,()=>-1);
 for(let i=0;i<g;i++)for(let k=0;k<order;k++)col[(i+k*q)%n]=order%2&&k===order-1?2:k%2;
 must(count(col)===st,"cycle assigned colors");
 // Exact orbit reachability by modular difference, compare actual future pair graph.
 if(exhaustive){
  const {G}=future(C,f,false);
  for(let i=0;i<n;i++)for(let j=0;j<i;j++){
   let expected=(i-j===q||i-j===n-q);must(G[i][j]===expected,"cyclic edge");
   if(expected)must(col[i]!==col[j],"cyclic color");cyclePairs++;
  }
  if(n<=7){const r=solve(t,D,f,"small cycle "+n+"/"+q);must(r.now===2&&r.stat===st&&r.dyn===dynamic,"cycle brute");cycleSmall++}
 }
 let dmin=n;
 for(let d=1;d<=n;d++)if(n%d===0){
  const p=A(n,i=>i%d),ad=valid(p,C);must(invariant(p,f),"coset congruence");
  must(ad===(q%d!==0),"coset range");if(ad)dmin=Math.min(dmin,d);cycleDivisors++;
 }
 must(dmin===dynamic,"prime power formula");cycleFormula++;
 // A finite history-dependent code with deterministic update need not be a canonical quotient.
 // Its eventual cycle length L still must forbid both extreme values in a single phase.
 // Enumerate actual native orbit values along each possible period up through claimed minimum.
 let periodMin=n;
 for(let L=1;L<=dynamic;L++){
  let accepted=true;
  for(let phase=0;phase<L;phase++){
   let start=phase%n,x=start,lo=Infinity,hi=-Infinity;
   do{lo=Math.min(lo,t[x][0]);hi=Math.max(hi,t[x][0]);x=(x+L)%n;relaxedPhaseVisits++}while(x!==start);
   if(hi-lo>1)accepted=false;
  }
  must(accepted===(q%gcd(n,L)!==0),"relaxed cycle orbit");
  if(accepted)periodMin=Math.min(periodMin,L);relaxedPeriodTests++;
 }
 must(periodMin===dynamic,"relaxed dynamic lower bound");
 // independent proper color checks at cycle edges, and odd cycle parity obstruction (odd length).
 for(let i=0;i<n;i++){must(col[i]!==col[(i+q)%n],"edge");cycleColorChecks++}
 if(dynamic===n&&n>2)primeCases++; // full-state cases, not necessarily prime
 if((n&(n-1))===0&&q===n/2)powerCases++;
 cycleMaxGap=Math.max(cycleMaxGap,bits(dynamic)-bits(st));cycles++;
 if(full)rows.push({kind:"cycle",n,q,g,order,now:2,stat:st,dyn:dynamic,staticBits:bits(st),dynamicBits:bits(dynamic),color:col,cosetDivisors:range(n).map(i=>i+1).filter(d=>n%d===0&&q%d!==0)});
}
for(let n=2;n<=44;n++)for(let q=1;q<n;q++)constraintsCycle(n,q,n<=20);
for(const n of [47,53,61,64,81,97,101,127,128,256])for(const q of [...new Set([1,Math.floor(n/2),n-1])])constraintsCycle(n,q,false);
const result={run:533,cases,graphCases,edgePass,pairChecks,pairVisits,wordChecks,witnessSteps,maxWitness,partitionChecks,closureVisits,closureMerges,closureSteps,compatiblePairTests,closureFalse,decoderChecks,updateChecks,graphDP,staticPenalty,dynamicPenalty,dynamicBitPenalty,currentBitPenalty,zeroTolerance,nonunique,cycles,cyclePairs,cycleDivisors,cycleFormula,cycleSmall,cycleMaxGap,fullStateCycleCases:primeCases,powerCases,cycleColorChecks,relaxedPeriodTests,relaxedPhaseVisits,examples:{tri,ambiguity}};
console.log(JSON.stringify(full?{result,rows}:result));
