// Run 537: exact planar finite-vector receiver audits. Node.js; --full emits data.
const full=process.argv.includes("--full"), stats={contracts:0,ballChecks:0,subsetChecks:0,closureChecks:0,witnessChecks:0,pairFalse:0,futureOnly:0,allPairsPassBad:0,staticHistoryGap:0,historyCanonicalGap:0,strictBoth:0,staticHistoryBitGap:0,historyCanonicalBitGap:0,familyChecks:0,partitions:0,searchNodes:0,primeChecks:0}, examples={};
const check=(x,m)=>{if(!x)throw Error(m)};
const bits=k=>Math.ceil(Math.log2(k)), pop=x=>{let c=0;while(x){x&=x-1;c++}return c}, subset=(a,b)=>(a&b)===a;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function frac(a,b){check(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0,"unsafe rational");let g=gcd(a,b);return [a/g,b/g]}
function cmp(a,b){let x=a[0]*b[1],y=b[0]*a[1];check(Number.isSafeInteger(x)&&Number.isSafeInteger(y),"unsafe comparison");return Math.sign(x-y)}
const dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
function ball(P){let C=P.map(p=>[p[0],p[1],1]);for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let a=P[i],b=P[j];C.push([a[0]+b[0],a[1]+b[1],2]);for(let k=0;k<j;k++){let c=P[k],u=2*(b[0]-a[0]),v=2*(b[1]-a[1]),w=2*(c[0]-a[0]),z=2*(c[1]-a[1]),h=dist(b,[0,0])-dist(a,[0,0]),l=dist(c,[0,0])-dist(a,[0,0]),d=u*z-v*w;if(d)C.push([Math.sign(d)*(h*z-v*l),Math.sign(d)*(u*l-h*w),Math.abs(d)])}}
let best=null,center=null;for(let [x,y,d] of C){let r=frac(Math.max(...P.map(p=>(p[0]*d-x)**2+(p[1]*d-y)**2)),d*d);if(!best||cmp(r,best)<0){best=r;center=[x,y,d]}}return {radius:best,center}}
function supportRadius(P){let r=[0,1];for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let a=P[i],b=P[j],ab=dist(a,b);let f=frac(ab,4);if(cmp(f,r)>0)r=f;for(let k=0;k<j;k++){let c=P[k],bc=dist(b,c),ca=dist(c,a),m=Math.max(ab,bc,ca),cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(cross&&2*m<ab+bc+ca){f=frac(ab*bc*ca,4*cross*cross);if(cmp(f,r)>0)r=f}}}return r}
function partitions(n,fn){function go(i,L){if(i===n){fn(L);return}for(let j=0;j<L.length;j++){let A=L.slice();A[j]|=1<<i;go(i+1,A)}go(i+1,[...L,1<<i])}go(0,[])}
function solve(P,eps,F,tag){
 const n=P.length,N=1<<n,all=N-1,M=Array.from({length:all},(_,i)=>i+1),map=F.map(f=>M.reduce((r,s)=>(r[s]=f.reduce((a,x,i)=>s&(1<<i)?a|(1<<x):a,0),r),[0])),small=M.filter(s=>pop(s)<=3),now=[false],B=[null];
 for(let s of M){let Q=P.filter((_,i)=>s&(1<<i)),b=ball(Q);check(cmp(b.radius,supportRadius(Q))===0,"support");stats.ballChecks++;B[s]=b;now[s]=cmp(b.radius,eps)<=0}
 // reverse breadth-first closure on small witnesses (shortest failure word).
 let rev=Array.from({length:N},()=>[]);for(let s of small)for(let a=0;a<F.length;a++)rev[map[a][s]].push([s,a]);
 let D=Array(N).fill(-1),next=Array(N).fill(null),Q=small.filter(s=>!now[s]);for(let s of Q)D[s]=0;
 for(let i=0;i<Q.length;i++)for(let [s,a] of rev[Q[i]])if(D[s]<0){D[s]=D[Q[i]]+1;next[s]=[a,Q[i]];Q.push(s)}
 for(let s of small)if(D[s]>=0){let t=s,w=0;while(D[t]){let [a,u]=next[t];check(map[a][t]===u&&D[u]===D[t]-1,"word");t=u;w++}check(!now[t]&&w===D[s]&&w<small.length,"witness");stats.witnessChecks++}
 let good=[true],literalDist=[-1];for(let s of M)good[s]=!small.some(t=>D[t]>=0&&subset(t,s));for(let s of M){let q=[s],seen=new Set(q),ds=[0],failed=-1;for(let i=0;i<q.length;i++){stats.closureChecks++;if(!now[q[i]]){failed=ds[i];break}for(let m of map){let t=m[q[i]];if(!seen.has(t)){seen.add(t);q.push(t);ds.push(ds[i]+1)}}}literalDist[s]=failed;check(good[s]===(failed<0),"literal closure");if(pop(s)<=3)check(D[s]===failed,"shortest");stats.subsetChecks++;
 if(!good[s]&&now[s])stats.futureOnly++;if(!now[s]&&!small.some(t=>pop(t)===2&&subset(t,s)&&!now[t]))stats.pairFalse++;
 if(!good[s]&&!small.some(t=>pop(t)===2&&subset(t,s)&&D[t]>=0))stats.allPairsPassBad++;
 if(good[s])for(let m of map)check(good[m[s]],"forward closure")}
 let cand=M.filter(s=>good[s]),stat=n,canon=n,statP=null,canP=null;
 partitions(n,L=>{stats.partitions++;if(!L.every(s=>good[s]))return;if(L.length<=stat){stat=L.length;statP=L}if(L.every(s=>map.every(m=>L.some(t=>subset(m[s],t))))&&L.length<=canon){canon=L.length;canP=L}});
 // obligation branching; a selected set must have a selected successor containing each image.
 let hist=canon,cover=canP;
 for(let k=stat;k<=canon;k++){let seen=new Set();function dfs(L){stats.searchNodes++;let key=L.slice().sort((a,b)=>a-b).join(",");if(seen.has(key))return null;seen.add(key);let un=all&~L.reduce((a,b)=>a|b,0),ob=[];for(let i=0;i<n;i++)if(un&(1<<i))ob.push(1<<i);for(let s of L)for(let m of map)if(!L.some(t=>subset(m[s],t)))ob.push(m[s]);if(!ob.length)return L;if(L.length===k)return null;let options=ob.map(s=>cand.filter(t=>subset(s,t)&&!L.includes(t))).sort((a,b)=>a.length-b.length)[0];for(let t of options){let r=dfs([...L,t]);if(r)return r}return null}let r=dfs([]);if(r){hist=k;cover=r;break}}
 // independent enumeration of every family at minimum-or-smaller cardinality in small contracts
 if(n<=4){let found=n;function visit(i,L){if(L.length>hist)return;stats.familyChecks++;if(L.length&&L.reduce((a,b)=>a|b,0)===all&&L.every(s=>map.every(m=>L.some(t=>subset(m[s],t))))){found=Math.min(found,L.length)}for(let j=i;j<cand.length;j++)visit(j+1,[...L,cand[j]])}visit(0,[]);check(found===hist,"literal families")}
 check(stat<=hist&&hist<=canon&&cover&&cover.reduce((a,b)=>a|b,0)===all,"width order");check(cover.every(s=>map.every(m=>cover.some(t=>subset(m[s],t)))),"cover");
 const row={tag,P,eps,F,nowBad:small.filter(s=>!now[s]),futureBad:small.filter(s=>D[s]>=0).map(s=>[s,D[s],next[s]]),radii:B.slice(1),literalDist:literalDist.slice(1),stat,hist,canon,statP,cover,canP};
 stats.contracts++;if(hist>stat){stats.staticHistoryGap++;examples.staticHistoryGap??=row}if(canon>hist){stats.historyCanonicalGap++;examples.historyCanonicalGap??=row}if(stat<hist&&hist<canon){stats.strictBoth++;examples.strictBoth??=row}if(bits(hist)>bits(stat))stats.staticHistoryBitGap++;if(bits(canon)>bits(hist))stats.historyCanonicalBitGap++;if(full)console.log(JSON.stringify(row));
 return row
}
const tri=[[0,0],[2,0],[1,2]],eps=[36,25];
let r=solve(tri,eps,[[1,2,0]],"acute-cycle");check(r.stat===2&&r.hist===3&&r.canon===3&&r.futureBad.length===1,"acute cycle");
r=solve([...tri,[1,1]],eps,[[1,2,0,3]],"acute-cycle-neutral");check(r.stat===2&&r.hist===3&&r.canon===4,"neutral cycle");
r=solve([...tri,[0,0]],eps,[[0,1,2,2]],"future-only-triple");check(!r.nowBad.includes(11)&&r.futureBad.some(x=>x[0]===11&&x[1]===1)&&r.futureBad.every(x=>pop(x[0])===3),"future-only triple");
function maps(n){let a=[];for(let x=0;x<n**n;x++){let y=x,f=[];for(let i=0;i<n;i++){f.push(y%n);y=Math.floor(y/n)}a.push(f)}return a}
for(let P of [tri,[[0,0],[1,0],[4,0]],[[0,0],[2,0],[1,1]],[[0,0],[0,0],[1,2]]])for(let e of [[0,1],[1,1],[36,25],[25,16],[4,1]])for(let f of maps(3))solve(P,e,[f],"exhaustive3");
for(let P of [[...tri,[1,1]],[...tri,[3,3]],[[0,0],[2,0],[2,2],[0,2]],[[0,0],[1,0],[3,0],[5,0]]])for(let e of [[1,1],[36,25],[25,16],[2,1]])for(let f of maps(4))solve(P,e,[f],"exhaustive4");
let seed=537;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let n of [4,5,6])for(let i=0;i<350;i++){let P=Array.from({length:n},()=>[rnd(7)-3,rnd(7)-3]),e=[rnd(20),4],F=Array.from({length:1+rnd(3)},()=>Array.from({length:n},()=>rnd(n)));solve(P,e,F,"random"+n)}
// Exact simplex family: for k distinct vertices e_i, center average, radius^2=1-1/k.
// Prime cycle forces eventual machine period divisible by p. Enumerate candidate periods and verify orbit coverage.
for(let p of [3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
 let periods=[];for(let l=1;l<=2*p;l++){let seen=new Set();let x=0;do{seen.add(x);x=(x+l)%p}while(x!==0);check(seen.size===p/gcd(p,l),"orbit size");check((seen.size<p)===(l%p===0),"prime cycle");stats.primeChecks++;periods.push([l,seen.size])}
 const row={tag:"prime-simplex",p,dimension:p-1,toleranceSquared:frac(p-2,p-1),properRadiusSquared:frac(p-2,p-1),fullRadiusSquared:frac(p-1,p),stat:2,hist:p,canon:p,canonWithFixedCentroid:p+1,staticBits:1,historyBits:bits(p),periods};check(cmp(row.properRadiusSquared,row.fullRadiusSquared)<0,"radius gap");if(full)console.log(JSON.stringify(row));
}
const compact={run:537,stats,examples};
console.log(JSON.stringify(compact));

