"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const sum=a=>a.reduce((s,x)=>s+x,0);
function config(m,c,D,d){
 const a=m.filter((_,i)=>c[i]>0);if(!a.length)return false;
 const l=Math.max(0,Math.max(...a)-d),h=Math.min(D,Math.min(...a)+d);
 if(l>h)return false;
 const t=Math.min(h,Math.max(l,Math.min(...a),d));
 return sum(m.map((v,i)=>c[i]*Math.max(0,v-d,t-d)))<=t;
}
function typed(m,C,D,d){
 const rad=C.map(x=>x+1),stride=[];let N=1;
 for(const r of rad){stride.push(N);N*=r;}
 const view=s=>rad.map((r,i)=>Math.floor(s/stride[i])%r);
 const templates=[];
 for(let s=1;s<N;s++){const c=view(s);if(config(m,c,D,d))templates.push({s,c});}
 const dp=Array(N).fill(Infinity),pick=[],checks={count:0};dp[0]=0;
 for(let s=1;s<N;s++){
  const c=view(s),p=c.findIndex(x=>x>0);
  for(const g of templates)if(g.c[p]>0){
   checks.count++;
   if(g.c.every((v,j)=>v<=c[j])&&dp[s-g.s]+1<dp[s]){dp[s]=dp[s-g.s]+1;pick[s]=g;}
  }
 }
 const used=new Map(),cnt=C.map(()=>0);
 for(let s=N-1;s;){const g=pick[s];assert(g);for(let i=0;i<C.length;i++)cnt[i]+=g.c[i];used.set(g.c.join(),1+(used.get(g.c.join())||0));s-=g.s;}
 assert(cnt.every((v,i)=>v===C[i])&&sum([...used.values()])===dp[N-1]);
 return {groups:dp[N-1],states:N,templates:templates.length,checks:checks.count,used:[...used]};
}
function baseline(m,C,D,d){
 const a=m.flatMap((x,j)=>Array(C[j]).fill(x)),N=1<<a.length;
 const ok=[];
 for(let s=1;s<N;s++){
  const v=a.filter((_,i)=>s&(1<<i));ok[s]=false;
  for(let t=0;t<=D;t++)if(v.every(x=>Math.abs(x-t)<=d)&&sum(v.map(x=>Math.max(0,t-d,x-d)))<=t){ok[s]=true;break;}
 }
 const q=Array(N).fill(Infinity);q[0]=0;
 for(let s=1;s<N;s++){
  const j=s&-s;
  for(let sub=s;sub;sub=(sub-1)&s)if((sub&j)&&ok[sub])q[s]=Math.min(q[s],1+q[s^sub]);
 }
 return {groups:q[N-1],states:N};
}
let seed=17716815;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12);
const suite={cases:2200,typedStates:0,identityStates:0};
for(let t=0;t<suite.cases;t++){
 const n=1+rnd()%11,D=8+rnd()%15,d=rnd()%(D+1);
 const pre=Array.from({length:1+rnd()%4},()=>rnd()%(D+1));
 const map=new Map();for(let i=0;i<n;i++){const v=pre[rnd()%pre.length];map.set(v,1+(map.get(v)||0));}
 const m=[...map.keys()],C=[...map.values()],a=typed(m,C,D,d),b=baseline(m,C,D,d);
 assert(a.groups===b.groups);suite.typedStates+=a.states;suite.identityStates+=b.states;
}
const cases=[{m:[7,8],C:[100,100],D:10,d:5},{m:[6,7,8],C:[30,30,30],D:10,d:5}];
const large=cases.map(x=>({...x,...typed(x.m,x.C,x.D,x.d)}));
assert(large[0].groups===75);
console.log(JSON.stringify({suite,large},null,2));
