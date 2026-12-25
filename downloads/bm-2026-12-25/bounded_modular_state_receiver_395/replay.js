// Run 395: exact bounded modular-state receiver with signed linear queries.
let seed=39520261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(b,m){if(!b)throw Error(m);}
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function mod(a,M){let r=a%M;return r<0n?r+M:r;}
function floor(a,M){return (a-mod(a,M))/M;}
function ceil(a,M){return -floor(-a,M);}
function offsets(n,M,E){let adj=Array.from({length:n},()=>[]);for(let [u,v,d] of E){adj[u].push([v,d]);adj[v].push([u,-d]);}let p=Array(n).fill(null),queue=[0];p[0]=0n;
for(let u of queue)for(let [v,d] of adj[u]){let x=mod(p[u]+d,M);if(p[v]===null){p[v]=x;queue.push(v);}else if(p[v]!==x)return null;}assert(queue.length===n,'disconnected');return p;}
function merge(I){let out=[];for(let [a,b] of I.slice().sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0)){if(out.length&&a<=out.at(-1)[1]+1n)out.at(-1)[1]=max(b,out.at(-1)[1]);else out.push([a,b]);}return out;}
function solve(M,E,I,queries){let n=I.length,p=offsets(n,M,E);if(!p)return {consistent:false,cells:[],range:queries.map(()=>null),exact:queries.map(()=>null),eventUpdates:0,p};
let lo=[],hi=[],events=new Map([[0n,[]],[M,[]]]),bad=0,Q=queries.map(q=>q.reduce((s,v)=>s+v,0n)),C=queries.map(q=>q.reduce((s,v,i)=>s+v*p[i],0n)),L=queries.map(()=>0n),H=L.slice(),range=queries.map(()=>null),exact=queries.map(()=>[]),cells=[],eventUpdates=0;
function contrib(q,i){let v=queries[q][i];return v>=0n?[v*lo[i],v*hi[i]]:[v*hi[i],v*lo[i]];}
function event(A,i,side){let r=mod(A,M)+1n;if(r<M){if(!events.has(r))events.set(r,[]);events.get(r).push([i,side]);}}
for(let i=0;i<n;i++){let a=I[i][0]-p[i]+M-1n,b=I[i][1]-p[i];lo[i]=floor(a,M);hi[i]=floor(b,M);event(a,i,0);event(b,i,1);if(lo[i]>hi[i])bad++;
for(let q=0;q<queries.length;q++){let [l,h]=contrib(q,i);L[q]+=l;H[q]+=h;}}
let keys=[...events.keys()].sort((a,b)=>a<b?-1:a>b?1:0);
for(let j=0;j<keys.length-1;j++){let a=keys[j],b=keys[j+1]-1n;for(let [i,side] of events.get(a)){if(lo[i]>hi[i])bad--;for(let q=0;q<queries.length;q++){let [l,h]=contrib(q,i);L[q]-=l;H[q]-=h;}if(side===0)lo[i]--;else hi[i]--;eventUpdates++;if(lo[i]>hi[i])bad++;for(let q=0;q<queries.length;q++){let [l,h]=contrib(q,i);L[q]+=l;H[q]+=h;}}
if(bad)continue;let local=[];
for(let q=0;q<queries.length;q++){let xl=C[q]+M*L[q]+min(Q[q]*a,Q[q]*b),xh=C[q]+M*H[q]+max(Q[q]*a,Q[q]*b);
if(range[q]===null)range[q]=[xl,xh];else range[q]=[min(range[q][0],xl),max(range[q][1],xh)];
if(Q[q]===0n&&queries[q].every(v=>v>=-1n&&v<=1n))exact[q].push([L[q],H[q]]);local.push([xl,xh]);}
cells.push({a,b,local});}
return {consistent:true,p,cells,range,exact:exact.map((v,q)=>Q[q]===0n&&queries[q].every(x=>x>=-1n&&x<=1n)?{base:C[q],intervals:merge(v)}:null),eventUpdates};}
function brute(M,E,I,queries){let n=I.length,values=queries.map(()=>new Set),residues=new Set,assignments=0,feasible=0;
function rec(x){if(x.length===n){assignments++;if(!E.every(([u,v,a])=>mod(x[v]-x[u]-a,M)===0n))return;feasible++;residues.add(mod(x[0],M));queries.forEach((q,j)=>values[j].add(q.reduce((s,v,i)=>s+v*x[i],0n)));return;}
let [l,h]=I[x.length];for(let v=l;v<=h;v++)rec(x.concat(v));}rec([]);return {values,residues,assignments,feasible};}
function check(M,E,I,queries,id){let R=solve(M,E,I,queries),B=brute(M,E,I,queries),rangeChecks=0,membershipChecks=0,residueChecks=0;
for(let r=0n;r<M;r++){assert(R.cells.some(c=>r>=c.a&&r<=c.b)===B.residues.has(r),'residue');residueChecks++;}
for(let q=0;q<queries.length;q++){let v=[...B.values[q]].sort((a,b)=>a<b?-1:a>b?1:0);assert(v.length?R.range[q]&&R.range[q][0]===v[0]&&R.range[q][1]===v.at(-1):R.range[q]===null,'range');rangeChecks++;
if(q===0&&R.consistent){let A=R.exact[q],u=new Set;for(let [l,h] of A.intervals)for(let k=l;k<=h;k++){let x=A.base+M*k;assert(B.values[q].has(x),'spurious');u.add(x);membershipChecks++;}for(let x of v){assert(u.has(x),'missing');membershipChecks++;}}
}
let I0=R.exact[0],holes=I0?I0.intervals.length>1:false;
return {id,M,E,I,queries,consistent:R.consistent,assignments:B.assignments,feasible:B.feasible,residueChecks,rangeChecks,membershipChecks,holes,eventUpdates:R.eventUpdates,cells:R.cells,range:R.range,exact:R.exact};}
let rows=[];
for(let z=0;z<400;z++){let n=2+rnd(4),M=BigInt(2+rnd(7)),p=Array.from({length:n},()=>BigInt(rnd(Number(M)))),E=[];for(let i=1;i<n;i++){let u=rnd(i);E.push([u,i,mod(p[i]-p[u],M)]);}for(let j=0;j<rnd(4);j++){let u=rnd(n),v=rnd(n);E.push([u,v,mod(p[v]-p[u]+(z%7===0?1n:0n),M)]);}
let I=Array.from({length:n},()=>{let l=BigInt(rnd(21)-10);return [l,l+BigInt(rnd(7))];}),q=Array(n).fill(0n),perm=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd(j+1);[perm[j],perm[k]]=[perm[k],perm[j]];}let k=1+rnd(Math.floor(n/2));for(let j=0;j<k;j++){q[perm[j]]=1n;q[perm[j+k]]=-1n;}let q2=Array.from({length:n},()=>BigInt(rnd(7)-3));rows.push(check(M,E,I,[q,q2],z));}
rows.push(check(5n,[[0,1,0n],[0,2,0n],[0,3,0n]],[[0n,4n],[0n,4n],[4n,5n],[4n,5n]],[[1n,1n,-1n,-1n],[1n,2n,3n,-2n]],'hole'));
rows.push(check(5n,[[0,1,1n],[1,2,1n],[0,2,3n]],[[0n,10n],[0n,10n],[0n,10n]],[[1n,-1n,0n],[1n,2n,3n]],'cycle'));
let M=1000000000039n,n=512,root=7777777777n,E=[],I=[],q=[],q2=[];for(let i=0;i<n;i++){let p=i===0?0n:BigInt(i)*1234567891n%M;if(i)E.push([0,i,p]);let x=root+p+M*BigInt(i%5-2);I.push([x-BigInt(i+1)*1234567n,x+BigInt(i+2)*7654321n]);q.push(i%2?1n:-1n);q2.push(BigInt(i%7-3));}
let R=solve(M,E,I,[q,q2]),cuts=new Set([0n,M]);for(let i=0;i<n;i++){let p=R.p[i];cuts.add(mod(I[i][0]-p+M-1n,M)+1n);cuts.add(mod(I[i][1]-p,M)+1n);}let edges=[...cuts].sort((a,b)=>a<b?-1:a>b?1:0),refRange=[null,null],checks=0,refCells=0;
for(let j=0;j<edges.length-1;j++){let a=edges[j],b=edges[j+1]-1n;for(let r of new Set([a,b])){let L=I.map(([lo],i)=>ceil(lo-R.p[i]-r,M)),H=I.map(([,hi],i)=>floor(hi-R.p[i]-r,M)),valid=L.every((l,i)=>l<=H[i]),cell=R.cells.find(c=>r>=c.a&&r<=c.b);assert(valid===!!cell,'large feasibility');checks+=n;if(valid){if(r===a)refCells++;for(let k=0;k<2;k++){let v=k?q2:q,lo=0n,hi=0n;for(let i=0;i<n;i++){let x=R.p[i]+r+M*L[i],y=R.p[i]+r+M*H[i];lo+=min(v[i]*x,v[i]*y);hi+=max(v[i]*x,v[i]*y);}if(!refRange[k])refRange[k]=[lo,hi];else refRange[k]=[min(refRange[k][0],lo),max(refRange[k][1],hi)];checks+=n;}}}}
assert(refCells===R.cells.length&&refRange.every((x,i)=>x.every((v,j)=>v===R.range[i][j])),'large extrema');
let sum={};for(let k of ['assignments','feasible','residueChecks','rangeChecks','membershipChecks','eventUpdates'])sum[k]=rows.reduce((s,r)=>s+r[k],0);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:395,fixtures:rows.length,summary:sum,inconsistent:rows.filter(r=>!r.consistent).length,feasible:rows.filter(r=>r.feasible).length,holes:rows.filter(r=>r.holes).length,examples:rows.slice(-2),large:{M,n,events:R.eventUpdates,cutCount:edges.length,feasibleCells:R.cells.length,checks,range:R.range,exact:R.exact[0]},...(full?{rows}:{})},(_,v)=>typeof v==='bigint'?String(v):v,2));
