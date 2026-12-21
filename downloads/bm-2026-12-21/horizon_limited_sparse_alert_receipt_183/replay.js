"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
function test(T){
 const K=T.at(-1),J=T.length,st=[];
 for(let m=0;m<K;m++)for(let r=0;r<=m;r++)st.push([m,r]);
 st.push([K,0],[K,1]);
 const key=(m,r)=>m+":"+r;
 const index=new Map(st.map(([m,r],i)=>[key(m,r),i]));
 const jOf=m=>T.filter(t=>t<=m).length;
 const edges=st.map(([m,r])=>[0,1].map(b=>{
  if(m===K)return index.get(key(K,b));
  const R=b?r+1:0,L=Math.max(m,R);
  return index.get(key(L,L===K?1:R));
 }));
 const tags=[st.map(([m,r])=>key(jOf(m),+(r>0)))];
 for(let h=1;h<=K;h++){
  const ids=new Map();
  tags.push(tags[0].map((tag,i)=>{
   const z=[tag,...edges[i].map(x=>tags[h-1][x])].join("|");
   if(!ids.has(z))ids.set(z,ids.size);return ids.get(z);
  }));
 }
 const widths=[], arbitrary=[];
 let prefixes=0,layerChecks=0,stateChecks=0;
 for(let h=0;h<=K;h++){
  const d=new Map(),e=new Map();
  for(let i=0;i<st.length;i++){
   const [m,r]=st[i],j=jOf(m);
   const c=key(j,j===J||r===0?r:T[j]-r<=h?r:"far");
   if(d.has(c))assert(d.get(c)===tags[h][i]);else d.set(c,tags[h][i]);
   if(e.has(tags[h][i]))assert(e.get(tags[h][i])===c);else e.set(tags[h][i],c);
   stateChecks++;
  }
  const closed=2+T.reduce((s,t)=>s+1+Math.min(h,t-1)+Number(h<t-1),0);
  assert(d.size===closed);arbitrary.push(closed);
 }
 for(let n=1;n<=K+1;n++){
  const seen=new Set();
  for(let w=0;w<2**n;w++){
   let m=0,r=0;
   for(let i=0;i<n;i++){r=(w>>i)&1?r+1:0;m=Math.max(m,r);}
   seen.add(key(jOf(m),m>=K?+(r>0):r));prefixes++;
  }
  const expected=new Set();
  for(let j=0;j<J;j++)for(let r=0;r<T[j];r++){
   if(j===0?r<=n:r>=T[j-1]?r<=n:T[j-1]+1+r<=n)expected.add(key(j,r));
  }
  if(n>=K)expected.add(key(J,1));
  if(n>K)expected.add(key(J,0));
  assert(seen.size===expected.size&&[...seen].every(v=>expected.has(v)));
  const candidates=st.map(([m,r],i)=>({i,j:jOf(m),r})).filter(x=>expected.has(key(x.j,x.r)));
  const layer=[];
  for(let h=0;h<=K;h++){
   const direct=new Set(),base=new Set();
   for(const {i,j,r} of candidates){
    direct.add(key(j,j===J||r===0?r:T[j]-r<=h?r:"far"));
    base.add(tags[h][i]);
   }
   assert(direct.size===base.size);layer.push(direct.size);layerChecks++;
  }
  widths.push(layer);
 }
 return {T,prefixes,layerChecks,stateChecks,arbitrary,widths};
}
const rows=[];
for(let s=1;s<256;s++)rows.push(test(Array.from({length:8},(_,i)=>i+1).filter(t=>s&(1<<(t-1)))));
const totals=Object.fromEntries(["prefixes","layerChecks","stateChecks"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]));
const examples=[[4,5],[2,8],[8]].map(T=>rows.find(r=>r.T.join()===T.join()));
console.log(JSON.stringify({contracts:rows.length,totals,examples,rowEncoding:"base36 digit per width, ordered by h from zero",perContract:rows.map(({T,arbitrary,widths})=>[T,...[arbitrary,...widths].map(row=>row.map(v=>v.toString(36)).join(""))])}));
