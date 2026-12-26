// Run 451: pooled conditional-response fibre and lawful acquisition.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=451202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const R=(l,u)=>Array.from({length:Math.max(0,u-l+1)},(_,i)=>l+i),sort=x=>[...new Set(x)].sort((a,b)=>a-b);
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+" "+JSON.stringify([a,b]))};
const B=([n,a,b])=>[Math.max(0,a+b-n),Math.min(a,b)],active=([n,a,b],k)=>4*Math.abs(n*k-a*b)>a*(n-a)?1:0;
const stat={fixtures:0,inconsistent:0,contracts:0,bruteVectors:0,feasibleVectors:0,states:0,supportChecks:0,gateChecks:0,oracleStates:0,exactFinite:0,ungatedOnly:0,relaxLost:0,relaxCost:0,holeGates:0,jointGates:0};
function graph(F){
 let n=F.m.length,A=Array.from({length:n},()=>[]),s=Array(n).fill(0),d=Array(n).fill(0),parts=[],partOf=[];
 for(const [i,j,p] of F.e){A[i].push([j,p]);A[j].push([i,p])}
 for(let r=0;r<n;r++)if(!s[r]){
  let Q=[r],l=-Infinity,u=Infinity,pin=null;s[r]=1;
  for(let i of Q){partOf[i]=parts.length;let [a,b]=B(F.m[i]);if(s[i]===1){l=Math.max(l,a-d[i]);u=Math.min(u,b-d[i])}else{l=Math.max(l,d[i]-b);u=Math.min(u,d[i]-a)}
   for(let [j,p] of A[i])if(!s[j]){s[j]=-s[i];d[j]=p-d[i];Q.push(j)}else{let c=s[i]+s[j],b=p-d[i]-d[j];if(!c){if(b)return null}else{let t=b/c;if(!Number.isInteger(t)||(pin!==null&&pin!==t))return null;pin=t}}
  }
  if(pin!==null){l=Math.max(l,pin);u=Math.min(u,pin)}if(u<l)return null;
  parts.push({nodes:Q,opts:R(l,u).map(t=>{let k=Q.map(i=>s[i]*t+d[i]);return {t,k,C:k.reduce((a,b)=>a+b,0),H:k.reduce((a,b,j)=>a+active(F.m[Q[j]],b),0)}})})
 }
 return {parts,partOf,s,d}
}
function evaluate(F){
 const n=F.m.length,worlds=[],V=[];
 function brute(i){if(i===n){stat.bruteVectors++;if(F.e.every(([a,b,p])=>V[a]+V[b]===p)&&(F.K===null||V.reduce((a,b)=>a+b,0)===F.K))worlds.push({k:V.slice(),H:V.reduce((a,b,j)=>a+active(F.m[j],b),0)});return}for(let k of R(...B(F.m[i]))){V.push(k);brute(i+1);V.pop()}}
 brute(0);stat.feasibleVectors+=worlds.length;
 let g=graph(F);if(!g){eq(worlds.length,0,"graph contradiction");stat.inconsistent++;return {status:"inconsistent"}}
 let {parts,partOf,s,d}=g;
 // Exact coefficient support on (total,active count); no full worlds in optimized solver.
 function sums(options,skip=-1,withH=false){let m=new Set(["0,0"]);for(let j=0;j<options.length;j++){if(j===skip)continue;let t=new Set;for(let k of m){let [a,b]=k.split(",").map(Number);for(let o of options[j])t.add([a+(F.K===null?0:o.C),b+(withH?o.H:0)].join(","))}m=t}return m}
 const caches=new Map;
 function info(fix){
 let key=fix.join(",");if(caches.has(key))return caches.get(key);
 let O=parts.map((p,j)=>p.opts.filter(o=>fix[j]===null||fix[j]===o.t));
 let H=sort([...sums(O,-1,true)].map(k=>k.split(",").map(Number)).filter(a=>F.K===null||a[0]===F.K).map(a=>a[1]));
 if(!H.length){caches.set(key,null);return null}
 let T=O.map((opt,j)=>{let others=sums(O,j,false);return opt.filter(o=>F.K===null||others.has([F.K-o.C,0].join(",")))});
 let coords=R(0,n-1).map(i=>sort(T[partOf[i]].map(o=>s[i]*o.t+d[i])));
 let independent=new Set([0]);for(let t of T){let x=new Set;for(let a of independent)for(let o of t)x.add(a+o.H);independent=x}
 let W=worlds.filter(w=>fix.every((v,j)=>v===null||w.k[parts[j].nodes[0]]===v));
 eq(coords,R(0,n-1).map(i=>sort(W.map(w=>w.k[i]))),"coordinate supports");
 eq(H,sort(W.map(w=>w.H)),"joint score support");stat.supportChecks+=n+1;
 let z={T,coords,H,independent:sort(independent),W};caches.set(key,z);return z
 }
 const origin=parts.map(()=>null),initial=info(origin);if(!initial){eq(worlds.length,0,"total contradiction");stat.inconsistent++;return {status:"inconsistent"}}
 const target=(z,mode)=>mode.i===-1?z.H: z.coords[mode.i].map(k=>F.m[mode.i][0]*k-F.m[mode.i][1]*F.m[mode.i][2]);
 const gate=(z,q,method)=>q.g.every(g=>{let a=g.i===-1?(method==="relaxed"?z.independent:z.H):z.coords[g.i];if(method==="relaxed")a=R(Math.min(...a),Math.max(...a));return a.every(v=>g.ok.includes(v))});
 const records=[];
 for(const mode of F.target){
 stat.contracts++;let solutions={};
 for(let method of ["exact","relaxed","ungated"]){
 const memo=new Map;
 function dp(fix){let key=fix.join(",");if(memo.has(key))return memo.get(key);stat.states++;let z=info(fix),a=target(z,mode),cost=Infinity,pick=-1;
 if(Math.max(...a)-Math.min(...a)<=2*mode.eps)cost=0;
 else for(let qid=0;qid<F.q.length;qid++){let q=F.q[qid],j=partOf[q.i],opts=z.T[j];if(opts.length<2)continue;
 let lawful=gate(z,q,"exact"),loose=gate(z,q,"relaxed");if(loose&&!lawful)throw Error("relax not conservative");
 if(method==="exact"){stat.gateChecks++;let direct=z.W.every(w=>q.g.every(g=>g.ok.includes(g.i===-1?w.H:w.k[g.i])));eq(lawful,direct,"gate oracle");if(lawful&&!loose){if(q.g.some(g=>g.i===-1&&z.independent.some(v=>!g.ok.includes(v))))stat.jointGates++;else stat.holeGates++}}
 if(method!=="ungated"&&!(method==="exact"?lawful:loose))continue;
 let child=opts.map(o=>{let next=fix.slice();next[j]=o.t;return dp(next).cost});let c=q.cost+Math.max(...child);if(c<cost){cost=c;pick=qid}}
 let r={cost,pick};memo.set(key,r);return r}
 let root=dp(origin).cost;solutions[method]={cost:Number.isFinite(root)?root:null,states:[...memo].map(([key,v])=>[key,Number.isFinite(v.cost)?v.cost:null,v.pick])}
 }
 // Separate original-world decision tree, without affine component coordinates or convolution.
 let memo=new Map;function oracle(W){let key=W.join(",");if(memo.has(key))return memo.get(key);stat.oracleStates++;let ww=W.map(i=>worlds[i]);
 let yy=ww.map(w=>mode.i===-1?w.H:F.m[mode.i][0]*w.k[mode.i]-F.m[mode.i][1]*F.m[mode.i][2]);let v=Infinity;
 if(Math.max(...yy)-Math.min(...yy)<=2*mode.eps)v=0;
 else for(let q of F.q){if(!ww.every(w=>q.g.every(g=>g.ok.includes(g.i===-1?w.H:w.k[g.i]))))continue;let a=sort(ww.map(w=>w.k[q.i]));if(a.length<2)continue;v=Math.min(v,q.cost+Math.max(...a.map(k=>oracle(W.filter(i=>worlds[i].k[q.i]===k)))))}
 memo.set(key,v);return v}
 const c=oracle(R(0,worlds.length-1));eq(solutions.exact.cost,Number.isFinite(c)?c:null,"DP world oracle");
 let a=solutions.exact.cost,b=solutions.relaxed.cost,u=solutions.ungated.cost;if(a!==null)stat.exactFinite++;if(a===null&&u!==null)stat.ungatedOnly++;if(a!==null&&b===null)stat.relaxLost++;if(a!==null&&b!==null&&b>a)stat.relaxCost++;if((a??Infinity)<(u??Infinity)||(b??Infinity)<(a??Infinity))throw Error("cost order");
 records.push({mode,solutions});
 }
 return {status:"feasible",vectors:worlds.length,initial:{coords:initial.coords,H:initial.H,independent:initial.independent},records}
}
const fs=[];
// Run448 two stars, exact hole in permissible overlap; only authorized read is second center.
fs.push({name:"gapped permission",m:[...Array.from({length:4},()=>[6,3,3]),...Array.from({length:5},()=>[4,2,2])],e:[[0,1,3],[0,2,3],[0,3,3],[4,5,2],[4,6,2],[4,7,2],[4,8,2]],K:11,q:[{i:4,cost:1,g:[{i:0,ok:[0,3]}]}],target:[{i:0,eps:0}]});
// Total K=1 forces exactly one active of two, though each may be active.
fs.push({name:"joint permission",m:[[4,2,2],[4,2,2]],e:[],K:1,q:[{i:0,cost:1,g:[{i:-1,ok:[1]}]}],target:[{i:0,eps:0}]});
fs.push({name:"information without authorization",m:[[4,2,2],[4,2,2]],e:[],K:1,q:[{i:0,cost:1,g:[{i:1,ok:[0]}]}],target:[{i:0,eps:0}]});
for(let z=0;z<1000;z++){
 let n=2+rnd(6),m=Array.from({length:n},()=>{let N=3+rnd(5);return [N,1+rnd(N-1),rnd(N+1)]}),w=m.map(a=>{let [l,u]=B(a);return l+rnd(u-l+1)}),e=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(8)===0)e.push([i,j,w[i]+w[j]+(rnd(24)===0?1:0)]);
 let K=rnd(4)===0?null:w.reduce((a,b)=>a+b,0)+(rnd(20)===0?1:0);
 let q=R(0,n-1).map(i=>{let g=[];for(let j=0,L=rnd(4)===0?0:1+rnd(2);j<L;j++){let k=rnd(n+1)-1,vals=k===-1?R(0,n):R(...B(m[k]));g.push({i:k,ok:vals.filter(v=>rnd(3)!==0)})}return {i,cost:1+rnd(3),g}});
 fs.push({m,e,K,q,target:[{i:-1,eps:0},{i:rnd(n),eps:rnd(2)}]})
}
const ledger=[];for(let F of fs){stat.fixtures++;ledger.push({F,result:evaluate(F)})}
const examples=ledger.slice(0,3).map(x=>({name:x.F.name,initial:x.result.initial,cost:Object.fromEntries(Object.entries(x.result.records[0].solutions).map(([k,v])=>[k,v.cost]))}));
eq(examples.map(x=>x.cost),[{exact:1,relaxed:null,ungated:1},{exact:1,relaxed:null,ungated:1},{exact:null,relaxed:null,ungated:1}],"sharp examples");
let out={scope:"synthetic finite conditional-response count and permission model",stat,examples};if(full)out.ledger=ledger;console.log(JSON.stringify(out,null,2));
