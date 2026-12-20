"use strict";
function alarms(s,k){return (s.match(/1+/g)??[]).filter(a=>a.length>=k).length;}
function direct(rows,k){
 const prof=rows.map(([r,h])=>{
   const p=r===k?"1".repeat(k):"1".repeat(k)+"0"+"1".repeat(r);
   return Array.from({length:h+1},(_,j)=>alarms(p+"1".repeat(j)+"0",k));
 });
 const e=rows.map((_,i)=>rows.map((_,j)=>prof[i].some((v,t)=>t<prof[j].length&&v!==prof[j][t])));
 const order=rows.map((_,i)=>i).sort((a,b)=>e[b].filter(Boolean).length-e[a].filter(Boolean).length);
 for(let m=0;m<=rows.length;m++){
   const used=Array(rows.length).fill(-1);
   function search(t){
     if(t===rows.length)return true;
     const i=order[t];let max=0;
     for(let a=0;a<t;a++)max=Math.max(max,used[order[a]]+1);
     for(let c=0;c<Math.min(max+1,m);c++){
       if(used.some((x,j)=>x===c&&e[i][j]))continue;
       used[i]=c;if(search(t+1))return true;used[i]=-1;
     }
     return false;
   }
   if(search(0))return {m,e,strict:new Set(prof.map(x=>x.join(","))).size};
 }
 throw Error("coloring");
}
function receipt(rows,k){
 const ts=rows.map(([r,h])=>r<k&&k-r<=h?k-r:0);
 const active=[...new Set(ts.filter(Boolean))].sort((a,b)=>a-b);
 const largest=active.at(-1)??0;
 const code=rows.map((_,i)=>ts[i]?active.indexOf(ts[i]):rows[i][1]<largest?active.length-1:active.length);
 return {m:new Set(code).size,code,active};
}
let fixtures=0,savings=0,checks=0;
function verify(rows,k){
 const a=receipt(rows,k),b=direct(rows,k);
 if(a.m!==b.m)throw Error("minimum mismatch");
 fixtures++;if(a.m<b.strict)savings++;
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
   checks++;if(a.code[i]===a.code[j]&&b.e[i][j])throw Error("unsafe merge");
 }
 return {m:a.m,strict:b.strict,code:a.code,conflicts:b.e};
}
for(let k=1;k<=4;k++)for(let code=0;code<(k+2)**(k+1);code++){
 let c=code,rows=[];
 for(let r=0;r<=k;r++){const h=c%(k+2)-1;c=Math.floor(c/(k+2));if(h>=0)rows.push([r,h]);}
 verify(rows,k);
}
let seed=11;const rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let z=0;z<4096;z++){
 const k=1+(rnd()>>>16)%10;
 const rows=Array.from({length:(rnd()>>>16)%9},()=>[(rnd()>>>16)%(k+1),(rnd()>>>16)%(k+1)]);
 verify(rows,k);
}
const example=verify([[2,2],[1,3],[4,1]],4);
if(example.m!==2||example.strict!==3||example.conflicts[0][2]||example.conflicts[1][2])throw Error("nontransitive");
console.log(JSON.stringify({fixtures,savings,checks,example}));
