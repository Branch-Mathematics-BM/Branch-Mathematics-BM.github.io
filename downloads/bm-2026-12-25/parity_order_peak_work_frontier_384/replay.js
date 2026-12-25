"use strict";
let seed=3842026;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
function rank(xs){let b=Array(16).fill(0),k=0;for(let x of xs){for(let i=15;i>=0&&x;i--)if(x&(1<<i)){if(b[i])x^=b[i];else{b[i]=x;k++;break;}}}return k;}
function span(xs){let s=new Set([0]);for(const x of xs)for(const a of [...s])s.add(a^x);return s;}
const count={fixtures:0,subset_cuts:0,edge_formula_checks:0,positive_replay_steps:0,brute_orders:0,cap_dp_checks:0,peak_greedy_misses:0,work_greedy_misses:0,work_given_min_peak_greedy_misses:0,original_peak_improved:0,original_work_improved:0,strict_tradeoff:0};
const ledger=[], examples={};
function solve(rows,targets,label,brute){const m=rows.length,N=1<<m,F=N-1,R=rank([...rows,...targets]),h=[],rp=[],rq=[],p=[],q=[];
 const c=Array.from({length:N},()=>Array(m).fill(0));
 for(let s=0;s<N;s++){p[s]=rows.filter((_,i)=>s&(1<<i));q[s]=[...targets,...rows.filter((_,i)=>!(s&(1<<i)))];rp[s]=rank(p[s]);rq[s]=rank(q[s]);h[s]=rp[s]+rq[s]-R;count.subset_cuts++;}
 for(let s=0;s<N;s++)for(let i=0;i<m;i++)if(!(s&(1<<i))){let u=s|1<<i,rr=rank([...p[s],...q[u]]),g=rp[s]+rq[u]-rr;
 c[s][i]=(1<<g)*(1+(rank([...p[s],...q[u],rows[i]])===rr?1:0));}
 // Exhaustive interface and admitted-edge check independently by enumerated vector sets.
 if(brute){for(let s=0;s<N;s++){const P=span(p[s]),Q=span(q[s]),H=[...P].filter(x=>Q.has(x));if(H.length!==1<<h[s])throw Error("cut");
 for(let i=0;i<m;i++)if(!(s&(1<<i))){let u=s|1<<i,P2=span(p[u]),Q2=span(q[u]),H2=new Set([...P2].filter(x=>Q2.has(x))),a=0;
 for(let x of H){if(H2.has(x))a++;if(H2.has(x^rows[i]))a++;}if(a!==c[s][i])throw Error("edge");count.edge_formula_checks++;}}}
 // Min peak, then independent cost DP under each cap.
 let peak=Array(N).fill(Infinity);peak[0]=h[0];for(let s=0;s<N;s++)for(let i=0;i<m;i++)if(!(s&(1<<i))){let u=s|1<<i;peak[u]=Math.min(peak[u],Math.max(peak[s],h[u]));}
 let front=[];for(let cap=0;cap<=R;cap++){let w=Array(N).fill(Infinity),pred=Array(N).fill(-1);if(h[0]<=cap)w[0]=0;
 for(let s=0;s<N;s++)if(Number.isFinite(w[s]))for(let i=0;i<m;i++)if(!(s&(1<<i))){let u=s|1<<i;if(h[u]<=cap&&w[s]+c[s][i]<w[u]){w[u]=w[s]+c[s][i];pred[u]=i;}}
 if(Number.isFinite(w[F])){let s=F,order=[];while(s){let i=pred[s];if(i<0)throw Error("pred");order.push(i);s^=1<<i;}front.push({cap,work:w[F],order:order.reverse()});}}
 if(front[0].cap!==peak[F])throw Error("peak dp");
 function score(order){let s=0,work=0,peak=h[0];for(let i of order){work+=c[s][i];s|=1<<i;peak=Math.max(peak,h[s]);}return {peak,work};}
 for(let f of front){let z=score(f.order);if(z.work!==f.work||z.peak>f.cap)throw Error("witness");}
 if(brute){let best=Array(R+1).fill(Infinity);function visit(s,w,p){if(s===F){best[p]=Math.min(best[p],w);count.brute_orders++;return;}for(let i=0;i<m;i++)if(!(s&(1<<i))){let u=s|1<<i;visit(u,w+c[s][i],Math.max(p,h[u]));}}visit(0,0,h[0]);for(let cap=0;cap<=R;cap++){let v=Math.min(...best.slice(0,cap+1)),f=front.find(x=>x.cap===cap);if(v!==(f?f.work:Infinity))throw Error("permutation");count.cap_dp_checks++;}}
 function greedy(kind){let s=0,order=[];while(s!==F){let rem=rows.map((_,i)=>i).filter(i=>!(s&(1<<i)));rem.sort((i,j)=>kind==="width"?h[s|1<<i]-h[s|1<<j]||c[s][i]-c[s][j]||i-j:c[s][i]-c[s][j]||h[s|1<<i]-h[s|1<<j]||i-j);let i=rem[0];order.push(i);s|=1<<i;}return {order,...score(order)};}
 let original=score(rows.map((_,i)=>i)),gw=greedy("width"),gc=greedy("cost"),low=front[0],last=front.at(-1);
 if(gw.peak>low.cap)count.peak_greedy_misses++;
 if(gc.work>last.work)count.work_greedy_misses++;
 if(gw.peak===low.cap&&gw.work>low.work)count.work_given_min_peak_greedy_misses++;
 if(original.peak>low.cap)count.original_peak_improved++;
 if(original.work>last.work)count.original_work_improved++;
 if(low.work>last.work)count.strict_tradeoff++;
 // Positive-factor replay, independently enumerate the entire final coefficient vector.
 let all=new Map([[0,1n]]);for(let i=0;i<m;i++){let nxt=new Map();for(let [x,v] of all){nxt.set(x,(nxt.get(x)||0n)+3n*v);let y=x^rows[i];nxt.set(y,(nxt.get(y)||0n)+v);}all=nxt;}
 const T=span(targets);
 for(let order of [low.order,last.order,gw.order,gc.order]){let s=0,states=new Map([[0,1n]]),w=0;for(let i of order){const u=s|1<<i,Q=span(q[u]),next=new Map();let accepted=0;for(let [x,v] of states){if(Q.has(x)){next.set(x,(next.get(x)||0n)+3n*v);accepted++;}let y=x^rows[i];if(Q.has(y)){next.set(y,(next.get(y)||0n)+v);accepted++;}}
 if(accepted!==c[s][i]||next.size!==1<<h[u])throw Error("positive support");w+=accepted;states=next;s=u;count.positive_replay_steps++;}
 if(w!==score(order).work)throw Error("work");for(let t of T)if((states.get(t)||0n)!==(all.get(t)||0n))throw Error("target coefficient");}
 const rec={label,rows,targets,original,greedy_width:gw,greedy_cost:gc,frontier:front.filter((x,i)=>i===0||x.work<front[i-1].work)};
 if(gw.peak>low.cap&&!examples.greedy_peak)examples.greedy_peak=rec;
 if(gc.work>last.work&&!examples.greedy_work)examples.greedy_work=rec;
 if(low.work>last.work&&!examples.tradeoff)examples.tradeoff=rec;
 count.fixtures++;ledger.push(rec);
}
for(let f=0;f<320;f++){let d=2+rnd(5),m=3+rnd(5),r=Array.from({length:m},()=>rnd(1<<d)),t=Array.from({length:rnd(3)},()=>rnd(1<<d));solve(r,t,"small"+f,true);}
for(let f=0;f<60;f++){let d=5+rnd(4),m=10+rnd(4),r=Array.from({length:m},()=>rnd(1<<d)),t=Array.from({length:rnd(4)},()=>rnd(1<<d));solve(r,t,"large"+f,false);}
const chain=[1,2,4,8,16,32,3,6,12,24,48,1,2,4,8];solve(chain,[32],"separated_chain",false);
const result={seed:3842026,counts:count,examples,chain:ledger.at(-1)};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.ledger=ledger;
console.log(JSON.stringify(result,null,2));
