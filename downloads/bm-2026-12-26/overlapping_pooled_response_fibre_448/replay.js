// Run 448: exact GURF completion fibre, pair-pooled margins and optional total.
const range=(l,u)=>Array.from({length:Math.max(0,u-l+1)},(_,i)=>l+i);
const add=(m,k,v)=>m.set(k,(m.get(k)||0n)+v);
const sort=a=>a.sort((a,b)=>a-b);
const bounds=([n,a,b])=>[Math.max(0,a+b-n),Math.min(a,b)];
// |conditional gap|>1/4, avoid division.
const active=([n,a,b],k)=>4*Math.abs(n*k-a*b)>a*(n-a)?1:0;
function graph(marg,edges){
 let n=marg.length,adj=Array.from({length:n},()=>[]),s=Array(n).fill(0),d=Array(n).fill(0),parts=[];
 for(let [i,j,p] of edges){adj[i].push([j,p]);adj[j].push([i,p])}
 for(let r=0;r<n;r++)if(!s[r]){
  let queue=[r],lo=-Infinity,hi=Infinity,pin=null;s[r]=1;
  for(let i of queue){
   let [l,u]=bounds(marg[i]);if(s[i]===1){lo=Math.max(lo,l-d[i]);hi=Math.min(hi,u-d[i])}else{lo=Math.max(lo,d[i]-u);hi=Math.min(hi,d[i]-l)}
   for(let [j,p] of adj[i]){
    if(!s[j]){s[j]=-s[i];d[j]=p-d[i];queue.push(j)}
    else{let c=s[i]+s[j],b=p-d[i]-d[j];if(c===0){if(b!==0)return null}else{let t=b/c;if(!Number.isInteger(t)||(pin!==null&&pin!==t))return null;pin=t}}
   }
  }
  if(pin!==null){lo=Math.max(lo,pin);hi=Math.min(hi,pin)}
  if(lo>hi)return null;
  let opts=range(lo,hi).map(t=>{let k=queue.map(i=>s[i]*t+d[i]);return {t,k,total:k.reduce((a,b)=>a+b,0),count:k.reduce((a,v,j)=>a+active(marg[queue[j]],v),0)}});
  parts.push({nodes:queue,opts,c:queue.reduce((a,i)=>a+s[i],0)})
 }
 return parts
}
function dist(parts,total,score=true){
 let m=new Map([["0,0",1n]]);
 for(let part of parts){let q=new Map;for(let [key,v] of m){let [a,b]=key.split(",").map(Number);for(let o of part.opts)add(q,[a+o.total,b+(score?o.count:0)].join(","),v)}m=q}
 let by=new Map;for(let [key,v] of m){let [a,b]=key.split(",").map(Number);if(total===null||a===total)add(by,b,v)}return by
}
function convolve(m,opts){let q=new Map;for(let [a,v] of m)for(let o of opts)add(q,a+o.total,v);return q}
function solve(marg,edges,K){
 let parts=graph(marg,edges);if(!parts)return {count:"0",supports:[],active:[]};
 let p=[new Map([[0,1n]])],suffix=Array(parts.length+1);suffix[parts.length]=new Map([[0,1n]]);
 for(let c of parts)p.push(convolve(p.at(-1),c.opts));
 for(let j=parts.length-1;j>=0;j--)suffix[j]=convolve(suffix[j+1],parts[j].opts);
 let N=K===null?[...p.at(-1).values()].reduce((a,b)=>a+b,0n):p.at(-1).get(K)||0n;
 if(!N)return {count:"0",supports:[],active:[]};
 let supp=marg.map(()=>new Set),w=Array(marg.length),remaining=K;
 for(let j=0;j<parts.length;j++){
  let c=parts[j],viable=c.opts.filter(o=>K===null||[...p[j].keys()].some(a=>suffix[j+1].has(K-a-o.total)));
  for(let o of viable)c.nodes.forEach((i,k)=>supp[i].add(o.k[k]));
  let pick=viable.find(o=>remaining===null||suffix[j+1].has(remaining-o.total));if(!pick)throw Error("witness");
  c.nodes.forEach((i,k)=>w[i]=pick.k[k]);if(remaining!==null)remaining-=pick.total
 }
 let by=dist(parts,K);if([...by.values()].reduce((a,b)=>a+b,0n)!==N)throw Error("count");
 return {count:String(N),supports:supp.map(s=>sort([...s])),active:[...by].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)]),witness:w}
}
// Direct enumeration of every integer overlap vector, no graph reduction.
function brute(marg,edges){
 let a=[],worlds=[],visited=0;
 function go(i){if(i===marg.length){visited++;if(edges.every(([u,v,p])=>a[u]+a[v]===p))worlds.push([...a]);return}
 let [l,u]=bounds(marg[i]);for(let t=l;t<=u;t++){a.push(t);go(i+1);a.pop()}}
 go(0);return {worlds,visited}
}
function bruteResult(marg,worlds,K){
 let v=worlds.filter(w=>K===null||w.reduce((a,b)=>a+b,0)===K);if(!v.length)return {count:"0",supports:[],active:[]};
 let m=new Map;for(let w of v)add(m,w.reduce((s,k,i)=>s+active(marg[i],k),0),1n);
 return {count:String(v.length),supports:marg.map((_,i)=>sort([...new Set(v.map(w=>w[i]))])),active:[...m].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)])}
}
let seed=448;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
let stats={graphs:0,contracts:0,fullVectorEnumerations:0,feasible:0,infeasible:0,unique:0,ambiguous:0,projectionCoordinates:0,activeCountCells:0,witnesses:0,gappedContracts:0,gappedCoordinates:0,missingInteriorValues:0},records=[];
function check(marg,edges,totals){
 let b=brute(marg,edges);stats.graphs++;stats.fullVectorEnumerations+=b.visited;
 let res=[];for(let K of totals){stats.contracts++;let x=solve(marg,edges,K),y=bruteResult(marg,b.worlds,K);
 let {witness,...v}=x;if(JSON.stringify(v)!==JSON.stringify(y))throw Error("mismatch "+JSON.stringify({marg,edges,K,x,y}));
 if(x.count==="0")stats.infeasible++;else{stats.feasible++;if(x.count==="1")stats.unique++;else stats.ambiguous++;stats.projectionCoordinates+=marg.length;stats.activeCountCells+=x.active.length;
 if(!b.worlds.some(a=>a.every((v,i)=>v===witness[i]))||K!==null&&witness.reduce((a,b)=>a+b,0)!==K)throw Error("bad witness");stats.witnesses++;
 let holes=0;for(let s of x.supports){let h=s.at(-1)-s[0]+1-s.length;if(h){stats.gappedCoordinates++;stats.missingInteriorValues+=h;holes++}}if(holes)stats.gappedContracts++}
 res.push({K,...x})}
 records.push({margins:marg,edges,results:res});return res
}
for(let i=0;i<1800;i++){
 let n=1+rnd(7),m=Array.from({length:n},()=>{let n=2+rnd(6);return [n,1+rnd(n-1),1+rnd(n-1)]});let w=m.map(a=>{let [l,u]=bounds(a);return l+rnd(u-l+1)}),e=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd(5)<2){let p=w[u]+w[v];if(i%3===0&&rnd(4)===0)p+=rnd(2)?1:-1;e.push([u,v,p])}
 let s=m.reduce((a,q)=>a+bounds(q)[1],0);
 check(m,e,i<500?[null,...range(0,s+1)]:[null,w.reduce((a,b)=>a+b,0),rnd(s+2)])
}
// Two unbalanced stars: 2t+3u=6, t∈[0,3],u∈[0,2].
let m=[...Array(4).fill([6,3,3]),...Array(5).fill([4,2,2])],e=[[0,1,3],[0,2,3],[0,3,3],[4,5,2],[4,6,2],[4,7,2],[4,8,2]];
let gap=check(m,e,[11])[0];if(gap.count!=="2"||gap.supports[0].join()!=="0,3"||gap.supports[4].join()!=="0,2")throw Error("hole witness");
// A balanced component total is insensitive to its alternating shift.
let balance=check(Array(4).fill([4,2,2]),[[0,1,2],[1,2,2],[2,3,2],[3,0,2]],[4])[0];if(balance.count!=="3")throw Error("balance");
let odd=check(Array(3).fill([4,2,2]),[[0,1,1],[1,2,1],[2,0,1]],[null])[0];if(odd.count!=="0")throw Error("integrality");
// Universal two-component exact identification from a single total.
// a*t+b*u, t=0..w, u=0..v. Classical primitive integer kernel test.
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
let kernelCases=0,kernelInjective=0,kernelCollisions=0;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let w=0;w<=6;w++)for(let v=0;v<=6;v++){
 let sums=new Set;for(let t=0;t<=w;t++)for(let u=0;u<=v;u++)sums.add(a*t+b*u);
 let actual=sums.size===(w+1)*(v+1),expected;
 if(!a&&!b)expected=w===0&&v===0;
 else if(!a)expected=w===0;
 else if(!b)expected=v===0;
 else{let g=gcd(a,b);expected=w<Math.abs(b)/g||v<Math.abs(a)/g}
 if(actual!==expected)throw Error("kernel condition");kernelCases++;if(actual)kernelInjective++;else kernelCollisions++;
}
Object.assign(stats,{kernelCases,kernelInjective,kernelCollisions});
let result={scope:"synthetic integer conditional-overlap profiles, not probability or physics",stats,sharpHole:gap,balancedCycle:balance,oddHalfInteger:odd};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.fixtures=records;
console.log(JSON.stringify(result));
