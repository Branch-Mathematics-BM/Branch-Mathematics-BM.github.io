"use strict";
let seed=0x3bc51a9e;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const sub=(a,b)=>(a&b)===a, pop=m=>m?1+pop(m&(m-1)):0;
function rank(M,p){
 M=M.map(r=>r.slice());
 let j=0;
 for(let k=0;k<M[0].length&&j<M.length;k++){
   const r=M.findIndex((row,i)=>i>=j&&row[k]);
   if(r<0)continue;
   [M[j],M[r]]=[M[r],M[j]];
   for(let i=j+1;i<M.length;i++)if(M[i][k]){
     const a=M[j][k],b=M[i][k];
     for(let c=k;c<M[0].length;c++)M[i][c]=(a*M[i][c]-b*M[j][c]+p*p)%p;
   }
   j++;
 }
 return j;
}
function run(p,g,d,rules,bans){
 const N=1<<g,all=Array.from({length:N},(_,i)=>i);
 const legal=all.filter(s=>rules.every(([a,b])=>!sub(a,s)||sub(b,s))&&bans.every(a=>!sub(a,s)));
 const close=all.map(a=>{
   const possible=legal.filter(s=>sub(a,s));
   return possible.length?possible.reduce((v,s)=>v&s,N-1):-1;
 });
 if(close.some(c=>c>=0&&!legal.includes(c)))throw Error("closure");
 const vec=()=>Array.from({length:d},()=>rnd(p));
 const mat=()=>Array.from({length:d},vec);
 const A=mat(),D=Array.from({length:g},mat),x=vec(),c=vec();
 const dot=(a,b)=>a.reduce((acc,ai,i)=>(acc+ai*b[i])%p,0);
 const mul=(B,y)=>B.map(r=>dot(r,y));
 const B=legal.map(s=>A.map((r,i)=>r.map((v,j)=>D.reduce((a,T,k)=>(a+((s>>k&1)?T[i][j]:0))%p,v))));
 let state=B.map(()=>x),Y=all.map(m=>m?x.map(()=>0):x),z=x;
 const out={degree_rank_checks:0,replay_value_checks:0,smaller_probe_menus:0,feasible_small_seed_large_probe:0,ranks_before_after:0};
 for(let t=1;t<=2*d-1;t++){
    const mon=all.filter(m=>pop(m)<=t);
    const candidates=[...new Set(mon.map(m=>close[m]).filter(v=>v>=0))];
    const design=legal.map(s=>mon.map(m=>+sub(m,s)));
    const expected=candidates.length;
    if(rank(design,p)!==expected||rank(candidates.map(s=>design[legal.indexOf(s)]),p)!==expected)throw Error("rank");
    out.degree_rank_checks+=2;
    out.smaller_probe_menus+=expected<legal.length;
    out.feasible_small_seed_large_probe+=candidates.some(s=>pop(s)>t);
    if(t===1)out.ranks_before_after=expected;
    const Z=Y.map(y=>mul(A,y));
    for(let m=0;m<N;m++)for(let j=0;j<g;j++){
      const q=m|1<<j,w=mul(D[j],Y[m]);
      for(let a=0;a<d;a++)Z[q][a]=(Z[q][a]+w[a])%p;
    }
    Y=Z;z=mul(A,z);state=state.map((y,i)=>mul(B[i],y));
    const F=all.map(()=>0);
    for(const m of mon)if(m&&close[m]>=0)F[close[m]]=(F[close[m]]+dot(c,Y[m]))%p;
    let lo=Infinity,pr=Infinity;
    for(let i=0;i<legal.length;i++){
      const s=legal[i],observed=(dot(c,state[i])-dot(c,z)+p)%p;
      const calc=candidates.reduce((a,C)=>(a+(sub(C,s)?F[C]:0))%p,0);
      if(calc!==observed)throw Error("replay");
      if(observed){lo=Math.min(lo,pop(s));if(candidates.includes(s))pr=Math.min(pr,pop(s));}
      out.replay_value_checks++;
    }
    if(lo!==pr)throw Error("minimum cost menu");
 }
 return out;
}
const summary={fixtures:2400,degree_rank_checks:0,replay_value_checks:0,smaller_probe_menus:0,feasible_small_seed_large_probe:0};
for(let i=0;i<summary.fixtures;i++){
 const p=i%2?3:2,g=3+i%4,d=2+i%3;
 const rules=Array.from({length:1+rnd(g+2)},()=>[(1<<rnd(g))|(rnd(2)?1<<rnd(g):0),1<<rnd(g)]);
 const bans=Array.from({length:rnd(3)},()=> (1<<rnd(g))|(1<<rnd(g)));
 const r=run(p,g,d,rules,bans);
 for(const k of Object.keys(summary))if(k!=="fixtures")summary[k]+=r[k];
}
const forced={switches:6,rules:Array.from({length:5},(_,j)=>[1,1<<(j+1)]),degree:1};
const feasible=Array.from({length:64},(_,x)=>x).filter(m=>!sub(1,m)||m===63);
forced.minimum_positive_probe_size=Math.min(...feasible.filter(m=>m&1).map(pop));
if(forced.minimum_positive_probe_size!==6)throw Error("forced witness");
console.log(JSON.stringify({summary,forced,nonintersection_closed_example:{legal:[0,3,5],seed:1,intersection:1,least_legal_superset:null}},null,2));
