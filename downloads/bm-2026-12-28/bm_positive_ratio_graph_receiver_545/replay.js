// Run545 exact positive-ratio constraints, grouped faults, boundary graft.
// node replay.js [--full]; no dependencies.
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a||1n}
class Q{constructor(a,b=1){a=BigInt(a);b=BigInt(b);if(a<0n||b<=0n)throw Error("domain");let g=gcd(a,b);this.a=a/g;this.b=b/g}mul(y){return new Q(this.a*y.a,this.b*y.b)}inv(){return new Q(this.b,this.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),one=q(1),zero=q(0);
const eq=(a,b)=>a===null||b===null?a===b:a.cmp(b)===0,min=(a,b)=>a===null?b:b===null?a:a.cmp(b)<=0?a:b;
const gt=(a,b)=>a===null?b!==null:b===null?false:a.cmp(b)>0;
let seed=5452026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let checks=0,counts={contracts:0,fullFeasible:0,fullReject:0,subsets:0,feasibleMasks:0,negativeMasks:0,pathPairs:0,endpointWitness:0,unboundedWitness:0,robustQueries:0,hullFalse:0,disconnectedUnion:0,exactRatio:0,oneSided:0,wholeRepair:0,negativeCycleMasks:0,grafts:0,graftReject:0,projectionWitness:0,projectionTests:0,projectionReject:0},rows=[];
function ck(c,l){checks++;if(!c)throw Error(l)}
function arcs(rec,mask=0){let es=[];rec.forEach((r,i)=>{if(mask&(1<<i))return;let [u,v,l,h]=r;if(h)es.push([u,v,h,i]);if(l)es.push([v,u,l.inv(),i])});return es}
function floyd(n,es){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:null));for(let [u,v,w] of es)d[u][v]=min(d[u][v],w);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(d[i][k])for(let j=0;j<n;j++)if(d[k][j])d[i][j]=min(d[i][j],d[i][k].mul(d[k][j]));return d.some((r,i)=>r[i].cmp(one)<0)?null:d}
function bf(n,es){let d=Array(n).fill(one);for(let t=0;t<n;t++){let change=false;for(let [u,v,w] of es){let a=d[u].mul(w);if(a.cmp(d[v])<0){d[v]=a;change=true}}if(!change)return d}return null}
function valid(x,es){return !!x&&es.every(([u,v,w])=>x[v].cmp(x[u].mul(w))<=0)}
// Independent exhaustive simple paths and negative simple cycles, including parallel arcs.
function enumerate(n,es){let d=Array.from({length:n},()=>Array(n).fill(null)),bad=new Set();let adj=Array.from({length:n},()=>[]);for(let e of es)adj[e[0]].push(e);
 for(let s=0;s<n;s++){function dfs(u,seen,p,mask){d[s][u]=min(d[s][u],p);for(let [_,v,w,i] of adj[u]){let z=p.mul(w),m=mask|(1<<i);if(v===s){if(z.cmp(one)<0)bad.add(m)}else if(!(seen&(1<<v)))dfs(v,seen|(1<<v),z,m)}}dfs(s,1<<s,one,0)}
 return {d,bad:[...bad].sort((a,b)=>a-b)}
}
function iv(d,s,t){return [d[t][s]?d[t][s].inv():zero,d[s][t]]}
function admit(n,es,s,t,z){return bf(n,[...es,[s,t,z,-1],[t,s,z.inv(),-1]])}
function has([l,h],z){return z.cmp(l)>=0&&(!h||z.cmp(h)<=0)&&z.cmp(zero)>0}
function merge(v){let a=v.slice().sort((a,b)=>a[0].cmp(b[0])),u=[];for(let x of a){let last=u.at(-1);if(!last||last[1]&&last[1].cmp(x[0])<0)u.push(x.slice());else if(gt(x[1],last[1]))last[1]=x[1]}return u}
function nbits(m){let k=0;while(m){m&=m-1;k++}return k}
function closureArcs(d,B){let a=[];for(let i of B)for(let j of B)if(i!==j&&d[i][j])a.push([i,j,d[i][j],-1]);return a}
const vals=[q(1,4),q(1,3),q(1,2),q(2,3),q(1),q(3,2),q(2),q(3),q(4)];
function run(n,rec,s,t,tag){counts.contracts++;const m=rec.length,all=(1<<m)-1,es=arcs(rec),ex=enumerate(n,es),full=floyd(n,es);counts[full?"fullFeasible":"fullReject"]++;counts.negativeCycleMasks+=ex.bad.length;
 let masks=[],repair=Infinity,minconf=Infinity,fullBad=ex.bad;
 for(let mask=0;mask<=all;mask++){let ee=arcs(rec,mask),dd=floyd(n,ee),x=bf(n,ee),expected=!fullBad.some(c=>(c&mask)===0);
 ck(!!dd===expected&&!!x===expected,"cycle mask & BF");counts.subsets++;
 let cost=rec.reduce((a,r,i)=>a+((mask>>i)&1?r[4]:0),0);
 if(!dd){counts.negativeMasks++;minconf=Math.min(minconf,m-nbits(mask));masks.push({mask,cost,ok:false});continue}
 counts.feasibleMasks++;repair=Math.min(repair,cost);ck(valid(x,ee),"potential");
 let v=iv(dd,s,t);if(v[1]&&v[0].cmp(v[1])===0)counts.exactRatio++;if(v[0].cmp(zero)===0||!v[1])counts.oneSided++;
 let brute=enumerate(n,ee);ck(!brute.bad.length,"no negative cycle");for(let i=0;i<n;i++)for(let j=0;j<n;j++){ck(eq(dd[i][j],brute.d[i][j]),"simple path");counts.pathPairs++}
 let ws=[];for(let z of [v[0].cmp(zero)>0?v[0]:null,v[1]])if(z){let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"attain");counts.endpointWitness++;ws.push({z,w})}
 if(!v[1]){let z=v[0].cmp(zero)>0?v[0].mul(q(101)):q(101);let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"unbounded");counts.unboundedWitness++;ws.push({z,w})}
 if(v[0].cmp(zero)===0){let z=v[1]?v[1].mul(q(1,101)):q(1,101);let w=admit(n,ee,s,t,z);ck(valid(w,ee)&&w[t].cmp(w[s].mul(z))===0,"zero infimum");counts.unboundedWitness++;ws.push({z,w})}
 masks.push({mask,cost,ok:true,v,x,ws});
 }
 const hit=Math.min(...masks.filter(z=>!fullBad.some(c=>(c&z.mask)===0)).map(z=>z.cost));
 ck(hit===repair,"group repair");counts.wholeRepair++;
 ck((full?Infinity:Math.min(...fullBad.map(nbits)))===minconf,"min conflicting group certificate");
 let robust=[];
 for(let budget=0;budget<=Math.min(4,rec.reduce((a,r)=>a+r[4],0));budget++){
  let v=masks.filter(z=>z.ok&&z.cost<=budget),un=merge(v.map(z=>z.v));if(un.length>1)counts.disconnectedUnion++;
  for(let z of vals){let inside=un.some(i=>has(i,z)),truth=v.some(i=>!!admit(n,arcs(rec,i.mask),s,t,z));ck(inside===truth,"robust exact union");counts.robustQueries++;if(!inside&&un.length&&has([un[0][0],un.at(-1)[1]],z))counts.hullFalse++}
  robust.push({budget,union:un});
 }
 // Two modules from a record partition. Retain exact directed closure on shared boundary.
 const r1=rec.filter((_,i)=>i%2===0),r2=rec.filter((_,i)=>i%2!==0);
 const e1=arcs(r1),e2=arcs(r2),d1=floyd(n,e1),d2=floyd(n,e2);
 const used=a=>new Set(a.flatMap(e=>e.slice(0,2))),B=[...used(e1)].filter(i=>used(e2).has(i));
 let combined=null;if(d1&&d2)combined=floyd(n,[...closureArcs(d1,B),...closureArcs(d2,B)]);
 ck(!!combined===!!full,"boundary graft");counts.grafts++;if(!combined)counts.graftReject++;
 if(full&&B.length){let w=bf(n,es),a=B[0];for(let ee of [e1,e2]){let constraints=[...ee];for(let i of B){let z=w[i].mul(w[a].inv());constraints.push([a,i,z,-1],[i,a,z.inv(),-1])}let x=bf(n,constraints);ck(valid(x,constraints),"boundary extend");counts.projectionWitness++}}
 // Independently proposed boundary values: closure membership iff interior extension.
 let projection=[];
 for(let [ee,dd] of [[e1,d1],[e2,d2]])if(dd&&B.length){
  for(let k=0;k<8;k++){let a=B[0],x=Array(n).fill(one);for(let i of B)x[i]=vals[rnd(vals.length)];let ok=valid(x,closureArcs(dd,B)),cc=[...ee];
   for(let i of B){let z=x[i].mul(x[a].inv());cc.push([a,i,z,-1],[i,a,z.inv(),-1])}
   let w=bf(n,cc);ck(ok===!!w,"arbitrary projection");counts.projectionTests++;if(!ok)counts.projectionReject++;else ck(valid(w,cc),"projection witness");projection.push({x,ok,w});
  }
 }
 rows.push({projection,tag,n,rec,s,t,negativeCycleMasks:fullBad,full:!!full,minRepair:repair,minConflict:isFinite(minconf)?minconf:null,masks,robust,boundary:B,graft:!!combined});
}
run(2,[[0,1,q(2),q(2),1],[0,1,q(3),q(3),1]],0,1,"disconnected exact 2 or 3");
run(3,[[0,1,q(2),q(2),1],[1,2,q(2),q(2),1],[0,2,q(3),q(3),1]],0,2,"triangle contradiction");
run(4,[[0,1,null,q(2),2],[1,2,q(1,2),null,1]],0,3,"disconnected");
run(3,[[0,1,null,q(2),1],[1,2,null,q(3),1]],0,2,"one-sided");
for(let c=0;c<480;c++){let n=2+rnd(4),m=2+rnd(6),rec=[],truth=Array.from({length:n},()=>vals[rnd(vals.length)]);
 for(let i=0;i<m;i++){let u=rnd(n),v=rnd(n-1);if(v>=u)v++;
 let l=vals[rnd(vals.length)],h=vals[rnd(vals.length)];if(l.cmp(h)>0)[l,h]=[h,l];
 if(c%3===0){let z=truth[v].mul(truth[u].inv());l=z.mul(q(1,1+rnd(3)));h=z.mul(q(1+rnd(3)))}
 let kind=rnd(5);if(kind===0)l=null;else if(kind===1)h=null;else if(kind===2)h=l;
 rec.push([u,v,l,h,1+rnd(3)]);
 }
 let s=rnd(n),t=rnd(n-1);if(t>=s)t++;run(n,rec,s,t,"deterministic synthetic "+c)
}
let out={run:545,scope:"positive ratios; grouped integer-cost record deletion; exact rational reference",counts,checks,full_rows:rows.length,examples:rows.slice(0,4).map(({masks,...r})=>r)};
if(process.argv.includes("--full"))console.log(JSON.stringify({...out,rows}));else console.log(JSON.stringify(out,null,2));
