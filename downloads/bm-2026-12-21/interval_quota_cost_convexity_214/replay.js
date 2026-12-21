let seed=214;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function optimum(n,w,rs){
 const o=Array(n+1).fill(null),masks=Array(n+1).fill(0);
 for(let m=0;m<1<<n;m++){
  let q=0,c=0;
  for(let j=0;j<n;j++)if(m>>j&1){q++;c+=w[j];}
  if(rs.some(([s,d])=>s.reduce((v,j)=>v+(m>>j&1),0)<d))continue;
  if(o[q]===null||o[q]>c){o[q]=c;masks[q]=m;}
 }
 return {o,masks};
}
function split(a,b,n){
 const p=[0,0];let k=0;
 for(let i=0;i<n;i++)for(let j=0;j<((a>>i&1)+(b>>i&1));j++)p[k++%2]|=1<<i;
 return p;
}
let checks=0,witnessChecks=0,strict=0;
for(let z=0;z<12000;z++){
 const n=3+rand(8),w=Array.from({length:n},()=>rand(41)-20);
 const rs=Array.from({length:rand(12)},()=>{
  const i=rand(n),len=1+rand(n-i);
  return [Array.from({length:len},(_,j)=>i+j),rand(len+1)];
 });
 const {o,masks}=optimum(n,w,rs);
 for(let t=1;t<n;t++)if(o[t-1]!==null&&o[t+1]!==null){
  checks++;
  if(o[t]===null||2*o[t]>o[t-1]+o[t+1])throw Error("convexity");
  if(2*o[t]<o[t-1]+o[t+1])strict++;
  for(const m of split(masks[t-1],masks[t+1],n)){
   let size=0;
   for(let j=0;j<n;j++)size+=(m>>j&1);
   if(size!==t||rs.some(([s,d])=>s.reduce((v,j)=>v+(m>>j&1),0)<d))throw Error("witness");
   witnessChecks++;
  }
 }
}
let control=null;
for(let z=0;z<20000&&!control;z++){
 const n=5,w=Array.from({length:n},()=>rand(15)-7);
 const rs=Array.from({length:2+rand(7)},()=>{let s=Array.from({length:n},(_,j)=>j).filter(()=>rand(2));return [s,s.length?1:0];});
 const {o}=optimum(n,w,rs);
 for(let t=1;t<n;t++)if(o[t-1]!==null&&o[t+1]!==null&&2*o[t]>o[t-1]+o[t+1]){control={w,rs,o,t};break;}
}
if(!control)throw Error("no noninterval control");
console.log(JSON.stringify({contracts:12000,checks,witnessChecks,strict,control},null,2));
