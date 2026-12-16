"use strict";
const n=4,W=[0,1,2,3];
const partitions=[];
for(let x=0;x<256;x++){
 const p=W.map(i=>(x>>(2*i))&3);
 if(p[0]===0&&p.slice(1).every((v,i)=>v<=1+Math.max(...p.slice(0,i+1)))) partitions.push(p);
}
const laws=Array.from({length:16},(_,z)=>W.map(i=>(z>>i)&1));
const safe=(base,tag,qs)=>W.every(i=>W.every(j=>base[i]!==base[j]||tag[i]!==tag[j]||qs.every(q=>q[i]===q[j])));
const alph=(base,qs)=>Math.max(...W.map(i=>new Set(W.filter(j=>base[i]===base[j]).map(j=>qs.map(q=>q[j]).join(","))).size));
function oracle(base,qs){
 for(let k=1;k<=4;k++) for(let x=0;x<k**n;x++){
  const t=W.map(i=>Math.floor(x/k**i)%k);
  if(safe(base,t,qs))return k;
 }
 throw Error("no encoding");
}
const raw={partitions:partitions.length,fixtures:0,oracleChecks:0,lateCostsMore:0,versionAloneInsufficient:0,gaps:{}};
for(const s of partitions)for(const a of laws)for(const b of laws){
 const u=alph(s,[a]),v=alph(s,[b]),j=alph(s,[a,b]);
 if(u!==oracle(s,[a])||v!==oracle(s,[b])||j!==oracle(s,[a,b]))throw Error("mismatch");
 raw.oracleChecks+=3;raw.fixtures++;
 const k=Math.max(u,v);
 raw.lateCostsMore+=+(j>k);raw.versionAloneInsufficient+=+(k>1);
 const gap=k+":"+j;raw.gaps[gap]=(raw.gaps[gap]||0)+1;
}
console.log(JSON.stringify(raw,null,2));
