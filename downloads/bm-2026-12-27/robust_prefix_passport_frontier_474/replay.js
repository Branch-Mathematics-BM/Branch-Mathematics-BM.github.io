"use strict";
const FULL=process.argv.includes("--full"), rows=[], counts={contracts:0,code_assignments:0,valid_ri:0,valid_ui:0,frontiers:0,witnesses:0,strict_ri:0,strict_robust:0,nontrivial_strict:0,root_isolates:0,deadline_fail:0,robust_tradeoff:0,scalarization_miss:0,dominating_checks:0,fixed_width_checks:0,strict_fixed:0,ri_only_deadline:0,randomized_gain:0};
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=474;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
const bits=(s,n)=>Array.from({length:n},(_,i)=>i).filter(i=>(s>>i)&1);
const sum=a=>a.reduce((x,y)=>x+y,0), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const adeq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const key=a=>a.join(",");
function pareto(records){
 const u=Array.from(new Map(records.map(r=>[key(r.c),r])).values());
 return u.filter(r=>!u.some(q=>q!==r&&q.c.every((x,i)=>x<=r.c[i]))).sort((a,b)=>key(a.c).localeCompare(key(b.c)));
}
function solve(n,E,W,D,ri,dom=false){
 const g=Array(n).fill(0);for(const [i,j] of E){g[i]|=1<<j;g[j]|=1<<i;}
 const memo=new Map(),zero=W.map(()=>0),blank=()=>Array(n).fill(null);
 function f(S,d){
  const K=S+","+d;if(memo.has(K))return memo.get(K);
  const I=bits(S,n), iso=I.filter(i=>!(g[i]&S)), T=ri?S^sum(iso.map(i=>1<<i)):S;
  let ans=[];
  if(I.some(i=>D[i]<d))ans=[];
  else if(iso.length===I.length){const w=blank();I.forEach(i=>w[i]="");ans=[{c:zero,w}];}
  else if(bits(T,n).some(i=>D[i]===d))ans=[];
  else{
   const t=bits(T,n), pc=W.map(v=>sum(t.map(i=>v[i])));
   for(let A=(T-1)&T;A;A=(A-1)&T){
    const B=T^A;if(!B||!(A&(T&-T)))continue;
    if(dom&&ri&&(bits(A,n).some(i=>!(g[i]&B))||bits(B,n).some(i=>!(g[i]&A))))continue;
    for(const a of f(A,d+1))for(const b of f(B,d+1)){
      const w=blank();if(ri)iso.forEach(i=>w[i]="");
      bits(A,n).forEach(i=>w[i]="0"+a.w[i]);bits(B,n).forEach(i=>w[i]="1"+b.w[i]);
      ans.push({c:pc.map((x,k)=>x+a.c[k]+b.c[k]),w});
    }
   }ans=pareto(ans);
  }memo.set(K,ans);return ans;
 }return f((1<<n)-1,0);
}
function prefix(a,b){return a.startsWith(b)||b.startsWith(a)}
function verify(n,E,W,D,r,ri){
 assert(r.w.every((s,i)=>typeof s==="string"&&s.length<=D[i]),"depth");
 const len=r.w.map(s=>s.length);assert(adeq(r.c,W.map(v=>dot(v,len))),"cost");
 for(const [i,j] of E)assert(!prefix(r.w[i],r.w[j]),"conflict");
 if(!ri)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)assert(r.w[i]===r.w[j]||!prefix(r.w[i],r.w[j]),"UI");
 // Simulate a receiver context for each conflict edge, stopping only when one answer remains.
 for(const [i,j] of E)for(const [x,y] of [[i,j],[j,i]]){
  let k=0;while(k<=r.w[x].length&&r.w[y].startsWith(r.w[x].slice(0,k)))k++;
  assert(k<=r.w[x].length,"receiver cannot stop");
 }counts.witnesses++;
}
function brute(n,E,W,D){
 const words=[""];for(let d=1;d<=Math.max(...D);d++)for(let k=0;k<2**d;k++)words.push(k.toString(2).padStart(d,"0"));
 const A=Array.from({length:n},(_,i)=>words.filter(s=>s.length<=D[i])), p=Array(n), R=new Map(),U=new Map();
 const g=Array.from({length:n},()=>Array(n).fill(false));for(const [i,j] of E)g[i][j]=g[j][i]=true;
 function rec(i,ui){
  if(i===n){counts.code_assignments++;counts.valid_ri++;const c=W.map(v=>dot(v,p.map(s=>s.length)));const r={c,w:p.slice()};R.set(key(c),r);if(ui){counts.valid_ui++;U.set(key(c),r);}return;}
  for(const s of A[i]){let ok=true,up=ui;for(let j=0;j<i;j++){if(prefix(s,p[j])){if(g[i][j]){ok=false;break;}if(s!==p[j])up=false;}}
   if(ok){p[i]=s;rec(i+1,up);}
  }
 }rec(0,true);return [pareto([...R.values()]),pareto([...U.values()])];
}
function edges(n,m){let a=[],k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if((m>>k)&1)a.push([i,j]);return a;}
function min(a,f){return a.length?Math.min(...a.map(f)):null;}
let witness={}, prefixFrontier=a=>a.map(r=>r.c);
function check(n,E,W,D,br=true){
 counts.contracts++;let R=solve(n,E,W,D,true),U=solve(n,E,W,D,false),T=solve(n,E,W,D,true,true);
 assert(JSON.stringify(prefixFrontier(R))===JSON.stringify(prefixFrontier(T)),"dominating frontier");counts.dominating_checks++;
 for(const r of R)verify(n,E,W,D,r,true);for(const r of U)verify(n,E,W,D,r,false);
 if(br){let [X,Y]=brute(n,E,W,D);assert(JSON.stringify(prefixFrontier(X))===JSON.stringify(prefixFrontier(R)),"RI frontier brute");assert(JSON.stringify(prefixFrontier(Y))===JSON.stringify(prefixFrontier(U)),"UI frontier brute");counts.frontiers+=2;}
 const ri=min(R,r=>r.c[0]),ui=min(U,r=>r.c[0]),robR=min(R,r=>Math.max(...r.c)),robU=min(U,r=>Math.max(...r.c));
 assert(ri===null||ui===null||ri<=ui,"RI > UI");
 const isolated=Array.from({length:n},(_,i)=>i).some(i=>!E.some(e=>e.includes(i)));if(isolated)counts.root_isolates++;
 // Independent fixed-width comparator: proper colorings via restricted growth.
 const g=Array(n).fill(0);for(const [i,j] of E){g[i]|=1<<j;g[j]|=1<<i;}
 let chi=n,col=Array(n).fill(0);function coloring(i,k){if(i===n){chi=Math.min(chi,k);return;}if(k>=chi)return;for(let c=0;c<=k;c++){if(c===k&&k+1>=chi)continue;let ok=true;for(let j=0;j<i;j++)if((g[i]>>j&1)&&col[j]===c){ok=false;break;}if(ok){col[i]=c;coloring(i+1,Math.max(k,c+1));}}}
 coloring(0,0);const depth=Math.ceil(Math.log2(chi)),fixed=depth<=Math.min(...D)?depth*sum(W[0]):null;
 if(fixed!==null){assert(ri!==null&&ui!==null&&ri<=ui&&ui<=fixed,"fixed width comparator");counts.fixed_width_checks++;if(ri<fixed)counts.strict_fixed++;}
 if(ri!==null&&ui===null)counts.ri_only_deadline++;
 const record={n,E,W,D,R,U,ri,ui,robR,robU,chi,fixed};if(ri!==null&&ui===null&&!witness.ri_only_deadline)witness.ri_only_deadline=record;
 if(ri!==null&&ui!==null&&ri<ui){counts.strict_ri++;if(!isolated){counts.nontrivial_strict++;if(!witness.no_isolates)witness.no_isolates=record;}if(!witness.strict)witness.strict=record;}
 if(robR!==null&&robU!==null&&robR<robU){counts.strict_robust++;if(!witness.robust)witness.robust=record;}
 if(ri===null)counts.deadline_fail++;
 // Robust design cannot simply optimize each scenario independently.
 if(R.length&&W.length>1){let lower=Math.max(...W.map((_,i)=>min(R,r=>r.c[i])));
  if(robR>lower){counts.robust_tradeoff++;if(!witness.tradeoff)witness.tradeoff=record;}
  // In two dimensions, check if a minimax-optimal vertex is supported by any nonnegative linear weight.
  if(W.length===2){let opt=R.filter(r=>Math.max(...r.c)===robR),supported=r=>{
   let lo=[0,1],hi=[1,1];const less=(a,b)=>a[0]*b[1]<b[0]*a[1];for(const q of R){let X=r.c[0]-q.c[0],Y=r.c[1]-q.c[1],a=X-Y;if(a>0){let z=[-Y,a];if(less(z,hi))hi=z;}else if(a<0){let z=[Y,-a];if(less(lo,z))lo=z;}else if(Y>0)return false;}return !less(hi,lo);
  };// Exact minimum with shared exogenous code choice: lower envelope of convex combinations.
  let mix=[robR,1], mixWitness=null;
  for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
    const a=R[i].c,b=R[j].c;let num=a[1]-a[0],den=(b[0]-b[1])-(a[0]-a[1]);if(den<0){num=-num;den=-den;}if(den<=0||num<0||num>den)continue;
    const c=a[0]*(den-num)+b[0]*num;assert(c===a[1]*(den-num)+b[1]*num,"mix intersection");
    if(c*mix[1]<mix[0]*den){mix=[c,den];mixWitness={i,j,num,den};}
  }record.randomized={cost:mix,mixture:mixWitness};if(mix[0]<robR*mix[1]){counts.randomized_gain++;if(!witness.randomized)witness.randomized=record;}
  if(opt.every(r=>!supported(r))){counts.scalarization_miss++;if(!witness.unsupported)witness.unsupported=record;}}
 }
 if(FULL)rows.push(record);
}
for(let n=1;n<=4;n++)for(let m=0;m<2**(n*(n-1)/2);m++){
 let E=edges(n,m);for(let k=0;k<5;k++){
  const w=Array.from({length:n},()=>1+rnd(8)),v=w.slice(); // second scenario is a deterministic permutation
  for(let i=n-1;i>0;i--){let j=rnd(i+1);[v[i],v[j]]=[v[j],v[i]]}
  let D=Array.from({length:n},()=>k===0?Math.max(0,n-1):k===1?rnd(n):k===2?2:k===3?1+rnd(Math.max(1,n-1)):Math.max(0,n-1));
  if(k===4&&n>1){w[0]=0;v.splice(0,n,...w.slice().reverse());}
  check(n,E,[w,v],D);
 }
}
for(let n=5;n<=7;n++)for(let k=0;k<180;k++){
 const E=edges(n,rnd(2**(n*(n-1)/2))),w=Array.from({length:n},()=>rnd(12)),v=w.slice().reverse(),D=Array.from({length:n},()=>k%3===0?rnd(3):k%3===1?2:n-1);
 check(n,E,[w,v],D,k%3!==2);
}
console.log(JSON.stringify({counts,witness,...(FULL?{rows}:{})}));
