
const parts=n=>{const out=[];function go(a,k){if(a.length===n){out.push(a);return;}for(let i=0;i<=k;i++)go([...a,i],Math.max(k,i+1));}go([0],1);return out};
const maps=n=>Array.from({length:n**n},(_,m)=>Array.from({length:n},(_,i)=>Math.floor(m/n**i)%n));
const join=(a,b)=>{const m=new Map();return a.map((x,i)=>{const k=x+":"+b[i];if(!m.has(k))m.set(k,m.size);return m.get(k)})};
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
function refines(a,b){return a.every((x,i)=>a.every((y,j)=>x!==y||b[i]===b[j]));}
const cases=[];let witness=null;
for(let n=1;n<=4;n++){
 const P=parts(n);let count=0,nonIdempotent=0,independent=0;
 for(const f of maps(n))for(const q of P){
   const one=a=>join(q,join(a,f.map(x=>a[x])));
   const first=one(q),second=one(first);let t=second;
   for(;;){const u=one(t);if(eq(t,u))break;t=u;}
   const stable=P.filter(p=>refines(p,q)&&refines(p,f.map(x=>p[x])));
   if(!stable.some(p=>eq(p,t))||stable.some(p=>!refines(p,t)))throw Error("coarsest");
   const start=q.map((_,i)=>i);let v=start,contexts=[];
   do {contexts.push(v);v=v.map(x=>f[x]);}while(!contexts.some(u=>eq(u,v)));
   const via=contexts.reduce((a,y)=>join(a,y.map(i=>q[i])),q);
   if(!eq(via,t))throw Error("all contexts");
   if(!eq(first,second)){nonIdempotent++;witness??={q,f,first,second};}
   count++;independent+=stable.length;
 }
 cases.push({n,count,nonIdempotent,stablePartitionsChecked:independent});
}
if(witness?.q.length!==4)throw Error("minimal witness");
const results={cases,witness};
console.log(JSON.stringify(results,null,2));
