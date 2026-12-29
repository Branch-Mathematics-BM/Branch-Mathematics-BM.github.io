"use strict";
const full=process.argv.includes("--full"), raw=[], hist={}, samples={};
let checks=0, graphs=0, starts=0, reachedStates=0, receiptStates=0, refinementRounds=0, codecChecks=0;
function assert(x,msg){checks++;if(!x)throw Error(msg);}
function pop(x){let k=0;for(;x;x&=x-1)k++;return k;}
function graph(n,bits){let G=Array.from({length:n},()=>[]),i=0;for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s){if(bits&(1<<i))G[r].push(s);i++;}return G;}
function run(G,label,mode){
 const n=G.length, M=1<<n, all=M-1, stepN=n+2;graphs++;
 // Full valid physical ledger, independent explicit transition table.
 const states=[], ix=new Map(), key=(r,o,h)=>((r*2+o)*M+h);
 for(let r=0;r<n;r++)for(let o=0;o<2;o++)for(let h=0;h<M;h++)if(!o||(h&(1<<r))){ix.set(key(r,o,h),states.length);states.push([r,o,h]);}
 const T=states.map(([r,o,h])=>Array.from({length:stepN},(_,a)=>{
  let nr=r,no=o,nh=h,ok=1;
  if(a===0){no=1;nh|=1<<r;}
  else if(a===1){no=0;}
  else if(o||!G[r].includes(a-2))ok=0;else nr=a-2;
  return [ix.get(key(nr,no,nh)),ok];
 }));
 // Reachable masks from graph closure; independent SCC via Kosaraju DFS.
 const R=G.map((_,r)=>{let mask=1<<r,todo=[r];while(todo.length){let v=todo.pop();for(const s of G[v])if(!(mask&(1<<s))){mask|=1<<s;todo.push(s);}}return mask;});
 const rev=G.map(()=>[]);G.forEach((a,r)=>a.forEach(s=>rev[s].push(r)));
 let seen=0, order=[];function dfs(r){if(seen&(1<<r))return;seen|=1<<r;for(const s of G[r])dfs(s);order.push(r);}
 G.forEach((_,r)=>dfs(r));seen=0;let C=[],comp=Array(n);
 function back(r,arr){if(seen&(1<<r))return;seen|=1<<r;arr.push(r);for(const s of rev[r])back(s,arr);}
 for(const r of order.reverse())if(!(seen&(1<<r))){let arr=[];back(r,arr);arr.sort((a,b)=>a-b);C.push(arr);}
 C.sort((a,b)=>a[0]-b[0]);C.forEach((arr,i)=>arr.forEach(r=>comp[r]=i));
 for(let r=0;r<n;r++)for(let s=0;s<n;s++)assert((comp[r]===comp[s])===!!((R[r]&(1<<s))&&(R[s]&(1<<r))),"SCC");
 // Independent deterministic Moore refinement: observable status, revision,
 // current history bit and command success indications.
 let cls=states.map(([r,o,h])=>(o?n:r)*2+Number(!!(h&(1<<r))));
 for(;;){const dict=new Map();let nxt=states.map((_,i)=>{const sig=JSON.stringify([cls[i],...T[i].map(([j,ok])=>[ok,cls[j]])]);if(!dict.has(sig))dict.set(sig,dict.size);return dict.get(sig);});refinementRounds++;if(new Set(cls).size===dict.size){cls=nxt;break;}cls=nxt;}
 const Q=states.map(([r,o,h])=>key(r,o,h&R[r]));
 const q2c=new Map(),c2q=new Map();
 for(let i=0;i<states.length;i++){let q=Q[i],c=cls[i];if(!q2c.has(q))q2c.set(q,c);if(!c2q.has(c))c2q.set(c,q);assert(q2c.get(q)===c&&c2q.get(c)===q,"future quotient");}
 const allValid=R.reduce((sum,mask)=>sum+3*2**(pop(mask)-1),0);assert(q2c.size===allValid,"all-valid count");
 let fixtures=[];
 for(let i=0;i<states.length;i++){
  const [r0,o0,h0]=states[i];if(mode==="empty"&&(h0||o0))continue;
  if(mode==="selected" && ((h0*31+r0*7+o0*13)%11!==0 && h0!==0 && h0!==all))continue;
  // Independent concrete reachability; never prune actual H.
  const visited=new Set([i]),todo=[i];for(let j=0;j<todo.length;j++)for(const [next] of T[todo[j]])if(!visited.has(next)){visited.add(next);todo.push(next);}
  const actual=new Set(todo.map(j=>Q[j])), behavioral=new Set(todo.map(j=>cls[j]));
  // Canonical enumeration: SCC, revision, then ready before held,
  // then ascending extra-mask integer. This is a rank codec, not a probabilistic hash.
  let predicted=[],formula=0;
  for(const arr of C){if(!(R[r0]&(1<<arr[0])))continue;
    const cm=arr.reduce((v,r)=>v|(1<<r),0), free=cm&~h0, z=pop(free),k=arr.length-z;
    formula+=k*2**(z+1)+(z?3*z*2**(z-1):0);
    function pack(mask,selection){let v=0,j=0;for(let s=0;s<n;s++)if(selection&(1<<s)){if(mask&(1<<s))v|=1<<j;j++;}return v;}
    for(const r of arr){
      const base=predicted.length;
      for(let o=0;o<2;o++)for(let f=0;f<M;f++)if((f&free)===f){
        const K=(h0&R[r])|f;if(o&&!(K&(1<<r)))continue;
        const selection=o?free&~(1<<r):free;
        const rank=base+(o?2**z:0)+pack(f,selection);
        assert(rank===predicted.length,"direct offset rank");
        predicted.push(key(r,o,K));
      }
    }
  }
  assert(formula===predicted.length,"formula count");assert(actual.size===formula&&behavioral.size===formula,"fixed count");
  assert(new Set(predicted).size===formula,"codec injective");
  const enc=new Map(predicted.map((x,j)=>[x,j])), w=Math.ceil(Math.log2(formula));
  for(let j=0;j<predicted.length;j++){assert(actual.has(predicted[j]),"reachable quotient");assert(enc.get(predicted[j])===j&&j<2**w,"roundtrip");codecChecks++;}
  for(const j of todo)for(const [next] of T[j]){assert(enc.has(Q[next]),"closed transitions");}
  starts++;reachedStates+=todo.length;receiptStates+=formula;
  const delta=Math.ceil(Math.log2(allValid))-w;hist[delta]=(hist[delta]||0)+1;
  fixtures.push({start:[r0,o0,h0],concreteCount:todo.length,behaviorCount:behavioral.size,formula,width:w,codes:predicted});
  if(n===3&&mode==="all"&&h0===0&&o0===0&&r0===0){if(G[0].join()==="1"&&G[1].join()==="2"&&!G[2].length)samples.chain={formula,width:w,allValid,G};if(G.every(a=>a.length===2))samples.complete={formula,width:w,allValid,G};if(G.every(a=>!a.length))samples.edgeless={formula,width:w,allValid,G};}
 }
 raw.push({label,G,R,C,allValid,fixtures});
}
for(let n=1;n<=4;n++)for(let b=0;b<2**(n*(n-1));b++)run(graph(n,b),"exhaustive-"+n+"-"+b,n<=3?"all":"empty");
let seed=592;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;}
for(let n=4;n<=6;n++)for(let t=0;t<20;t++){let G=Array.from({length:n},()=>[]);for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s&&(rng()>>>28)<(t%8+2))G[r].push(s);run(G,"seeded-"+n+"-"+t,"selected");}
const summary={run:592,checks,graphs,starts,reachedStates,receiptStates,refinementRounds,codecChecks,bitSavingsHistogram:hist,samples,fullGroups:raw.length};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
