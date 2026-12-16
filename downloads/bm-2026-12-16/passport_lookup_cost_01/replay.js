"use strict";
const W=[0,1,2,3,4,5,6,7];
const masks=W;
const all=masks.flatMap(m=>W.filter(v=>(m&v)===v).map(v=>[m,v]));
const cold=masks.map(m=>[m,0]);
const hot=Array.from({length:16},()=>all).flat();
const result={};
for(const [name,qs] of Object.entries({cold,hot})){
 const rows={scan:0,memo:0,compile:0,group:0};
 let checks=0,memoCells=0,compiledCells=0,groupCells=0;
 for(let law=0;law<256;law++){
  const y=w=>(law>>w)&1;
  const memo=new Map(),tables=new Map(),groups=new Map();
  function scan(m,v,c){
   let old=-2;
   for(const w of W){
    rows[c]++;
    if((m&w)!==v) continue;
    const t=y(w);
    if(old>=0 && old!==t) return -1;
    old=t;
   }
   return old;
  }
  for(const [m,v] of qs){
   const key=8*m+v;
   const direct=scan(m,v,"scan");
   if(!memo.has(key)) memo.set(key,scan(m,v,"memo"));
   if(!tables.has(m)){
    const table=new Map();
    for(const w of W){
     rows.compile++;
     const k=w&m,t=y(w);
     if(!table.has(k)) table.set(k,t);
     else if(table.get(k)!==t) table.set(k,-1);
    }
    tables.set(m,table);
   }
   if(!groups.has(m)){
    const g=new Uint8Array(8);
    for(const w of W){rows.group++;g[w&m]|=1<<y(w);}
    groups.set(m,g);
   }
   const bits=groups.get(m)[v];
   const group=bits===3?-1:bits-1;
   const labels=new Set(W.filter(w=>(w&m)===v).map(y));
   const oracle=labels.size===1?[...labels][0]:-1;
   for(const answer of [direct,memo.get(key),tables.get(m).get(v),group]){
    if(answer!==oracle) throw Error(JSON.stringify({name,law,m,v,answer,oracle}));
    checks++;
   }
  }
  memoCells+=memo.size;
  compiledCells += [...tables.values()].reduce((s,t)=>s+t.size,0);
  groupCells += [...groups.values()].reduce((s,g)=>s+g.length,0);
 }
 result[name]={queriesPerLaw:qs.length,checks,rows,memoCells,compiledCells,groupCells};
}
console.log(JSON.stringify(result,null,2));
