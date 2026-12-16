"use strict";
function run(F,n){
 const W=Array.from({length:n},(_,i)=>i),U=(1<<n)-1;
 const q=W.map(i=>+(!!(F[1]>>i&1)));
 const out={n,graphs:0,offlineAll:0,onlineAll:0,separations:0,checks:0,witness:null};
 for(let k=0;k<2**(n*n);k++){
  const rows=W.map(i=>k>>(n*i)&U);
  const S=(f,b)=>W.reduce((r,i)=>r|((f>>i&1)?rows[i]&F[b]:0),0);
  const G=F.map(f=>F.map((_,i)=>!!S(f,i)));
  const todo=F.slice(),seen=new Set(F);let offline=true;
  for(let i=0;i<todo.length&&offline;i++){
   const f=todo[i],a=+(!!(f&F[1]));
   for(let b=0;b<2;b++)if(G[a][b]){
    const s=S(f,b);if(!s){offline=false;break;}
    if(!seen.has(s)){seen.add(s);todo.push(s);}
   }
  }
  let keep=U;
  for(;;){
   const next=W.reduce((s,w)=>s|((keep>>w&1)&&G[q[w]].every((a,b)=>!a||!!(rows[w]&F[b]&keep))?1<<w:0),0);
   if(next===keep)break;keep=next;
  }
  function game(w,left){
   if(!left)return true;
   return G[q[w]].every((legal,b)=>!legal||W.some(v=>q[v]===b&&(rows[w]>>v&1)&&game(v,left-1)));
  }
  const exact=W.reduce((s,w)=>s|(game(w,n)?1<<w:0),0);
  if(exact!==keep)throw Error("game");
  const online=F.every(f=>!!(f&keep));if(online&&!offline)throw Error("implication");
  out.graphs++;out.checks++;out.offlineAll+=+offline;out.onlineAll+=+online;
  if(offline&&!online){out.separations++;out.witness??={rows,G,keep};}
 }
 return out;
}
const report=[run([1,2],2),run([3,4],3),run([3,12],4)];
console.log(JSON.stringify(report,null,2));
