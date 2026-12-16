
const A=[0,1,2], U=-1;
const maps=(base,n,values)=>Array.from({length:base**n},(_,i)=>Array.from({length:n},(_,k)=>values[Math.floor(i/base**k)%base]));
const M=maps(4,3,[-1,0,1,2]), P=maps(3,3,[0,1,2]); // 0 outside; 1 reject; 2 accept
function pull(f, pair){
 const [D,H]=pair;
 return [f.reduce((s,v,i)=>s|+(v>=0&&!!(D&(1<<v)))*(1<<i),0),
         f.reduce((s,v,i)=>s|+(v>=0&&!!(H&(1<<v)))*(1<<i),0)];
}
const pair=p=>[p.reduce((m,v,i)=>m+(v>0?1<<i:0),0),p.reduce((m,v,i)=>m+(v===2?1<<i:0),0)];
const defined=f=>f.reduce((m,v,i)=>m+(v>=0?1<<i:0),0);
const mask=(g,p)=>g.reduce((s,v,i)=>s+(v>=0&&(p>>v&1)?1<<i:0),0);
const results={cases:0,pointComparisons:0,booleanCollisions:0,foldMismatches:0,statusCounts:[0,0,0,0,0]};
for(const f of M)for(const g of M){
 const h=f.map(y=>y===U?U:g[y]);
 const d1=defined(f),d2=mask(f,defined(g));
 for(const p of P){
 const [D,H]=pull(h,pair(p)),[D2,H2]=pull(f,pull(g,pair(p)));
 if(D!==D2||H!==H2)throw Error("composition");
 const status=[];
 for(const x of A){
  const y=f[x], z=y===U?U:g[y];
  const direct=y===U?0:z===U?1:p[z]+2;
  const indirect=!(d1>>x&1)?0:!(d2>>x&1)?1:!(D>>x&1)?2:!(H>>x&1)?3:4;
  if(direct!==indirect)throw Error("status");
  status.push(direct);results.statusCounts[direct]++;results.pointComparisons++;
 }
 results.cases++;
 if(new Set(status.filter(v=>v<4)).size>1)results.booleanCollisions++;
 if(status.some(v=>v===0||v===1)&&status.some(v=>v===2))results.foldMismatches++;
 }
}
// Independently exhibit two undefined locations and the three defined final outcomes.
// 0,1,2,3,4 cannot be merged if the contract must report which one happened.
const chainWitness=[
  [-1,-1,2],   // stage 1 fails
  [0,-1,2],    // stage 2 fails
  [0,0,0],     // outside receiver domain
  [0,0,1],     // rejected within domain
  [0,0,2],     // accepted
];
for(const [i,[f,g,p]] of chainWitness.entries())if((f<0?0:g<0?1:p+2)!==i)throw Error("all outcomes possible");
console.log(JSON.stringify(results,null,2));
