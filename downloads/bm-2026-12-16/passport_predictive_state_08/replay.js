"use strict";
const v=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const sig=(K,g,H)=>{
 let x=g.slice(),r=g.map(()=>[]);
 for(let t=0;t<H;t++){x.forEach((y,i)=>r[i].push(y));x=K.map(row=>row.reduce((s,y,i)=>s+y*x[i],0));}
 return r.map(a=>a.join(","));
};
const part=n=>{
 const p=[];
 function add(x){if(x.length===n)p.push(x);else for(let i=0;i<=1+Math.max(...x);i++)add([...x,i]);}
 add([0]);return p;
};
const equal=(a,b)=>a.every((x,i)=>a.every((y,j)=>(x===y)===(b[i]===b[j])));
const key=x=>{const m=new Map();return x.map(s=>{if(!m.has(s))m.set(s,m.size);return m.get(s);});};
const stable=(K,p,i,j)=>p.every(c=>p.reduce((s,x,t)=>s+(x===c?K[i][t]-K[j][t]:0),0)===0);
function refine(K,g){
 let p=key(g);
 for(;;){
  const n=K.length,q=key(K.map((r,i)=>[p[i],...v(n,c=>r.reduce((s,x,j)=>s+(p[j]===c?x:0),0))].join(",")));
  if(equal(p,q))return p;p=q;
 }
}
const out={fixtures:0,oracleChecks:0,coarserPrediction:0,bySize:{},witness:null};
function check(K,g){
 const n=K.length,p=refine(K,g),f=key(sig(K,g,n)),long=key(sig(K,g,2*n));
 const valid=part(n).filter(q=>q.every((c,i)=>q.every((d,j)=>c!==d||(g[i]===g[j]&&stable(K,q,i,j)))));
 if(!valid.some(q=>equal(q,p))||!valid.every(q=>q.every((c,i)=>q.every((d,j)=>c!==d||p[i]===p[j]))))throw Error("quotient");
 if(!equal(f,long)||!p.every((c,i)=>p.every((d,j)=>c!==d||f[i]===f[j])))throw Error("predictive");
 out.fixtures++;out.oracleChecks+=2;
 const e=out.bySize[n]??={fixtures:0,coarser:0};e.fixtures++;
 if(!equal(p,f)){out.coarserPrediction++;e.coarser++;out.witness={K,g,p,f};}
}
const rows=n=>v(n,i=>v(n,j=>j<i?null:v(n,k=>+(k===i)+ +(k===j)))).flat().filter(Boolean);
const m=rows(3);
for(const a of m)for(const b of m)for(const c of m)for(let g=0;g<8;g++)check([a,b,c],v(3,i=>g>>i&1));
let state=31973;
const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>8;};
const R=rows(4);for(let t=0;t<4096;t++)check(v(4,()=>R[next()%R.length]),v(4,()=>next()&1));
const Nx=6,links=[[2,3],[4,4],[2,2],[5,5],[2,5],[5,5]];
const K=links.map(([a,b])=>v(Nx,i=>+(i===a)+ +(i===b)));
check(K,[0,0,0,0,0,1]);
const g2=[0,0,0,0,1,0];
out.changedQuestion=key(sig(K,g2,Nx));
console.log(JSON.stringify(out,null,2));
