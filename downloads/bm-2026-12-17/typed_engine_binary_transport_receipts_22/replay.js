'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=v=>v.reduce((x,y)=>x+y,0), bit=(n,i)=>(n>>i)&1;
const slots=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]);
function totals(z){const R=[0,0,0],C=[0,0,0];slots.forEach(([i,j],k)=>{R[i]+=z[k];C[j]+=z[k]});return [R,C]}
function flow(cap,R,C,w,sgn){
 const E=Array.from({length:8},()=>[]),s=6,t=7;
 function arc(a,b,u,v){E[a].push({b,u,v,rev:E[b].length});E[b].push({b:a,u:0,v:-v,rev:E[a].length-1})}
 R.forEach((r,i)=>arc(s,i,r,0));C.forEach((c,j)=>arc(3+j,t,c,0));
 slots.forEach(([i,j],k)=>arc(i,3+j,cap[k],sgn*w[k]));
 let left=sum(R),value=0;
 while(left){
  const d=Array(8).fill(Infinity),prev=[];d[s]=0;
  for(let h=0;h<7;h++){let change=false;for(let i=0;i<8;i++)for(let j=0;j<E[i].length;j++){
   const {b,u,v}=E[i][j];if(u&&d[i]+v<d[b]){d[b]=d[i]+v;prev[b]=[i,j];change=true}
  }if(!change)break}
  if(d[t]===Infinity){const I=[0,1,2].filter(i=>d[i]<Infinity),J=[0,1,2].filter(j=>d[3+j]<Infinity);
   const cut=sum(R.filter((_,i)=>!I.includes(i)))+sum(C.filter((_,j)=>J.includes(j)))+sum(cap.filter((_,k)=>I.includes(slots[k][0])&&!J.includes(slots[k][1])));
   ok(cut<sum(R));return {cut,I,J};
  }
  let n=left,path=[];
  for(let b=t;b!==s;){const [i,j]=prev[b],e=E[i][j];n=Math.min(n,e.u);path.push([i,j]);b=i;if(path.length>8)throw Error('predecessor cycle')}
  for(const [i,j] of path){const e=E[i][j];e.u-=n;E[e.b][e.rev].u+=n}
  left-=n;value+=n*d[t];
 }return {value:sgn*value};
}
function* vectors(U,p=[]){if(!U.length){yield p;return}for(let x=0;x<=U[0];x++)yield* vectors(U.slice(1),[...p,x])}
const W=[
 slots.map(([i,j])=>+(i===j)),
 slots.map(([i,j])=>((2*i+j)%3)-1),
 slots.map(([i,j])=>(i<j?1:i>j?-1:0))
];
const out={tables:0,marginCases:0,feasible:0,cuts:0,eventComparisons:0,hallWitness:null};
for(let m=0;m<512;m++){
 const U=slots.map((_,i)=>bit(m,i)),G=new Map();
 for(const z of vectors(U)){const [R,C]=totals(z),id=[...R,...C].join();if(!G.has(id))G.set(id,[]);G.get(id).push(z);out.tables++}
 const [r,c]=totals(U);
 for(const R of vectors(r))for(const C of vectors(c))if(sum(R)===sum(C)){
  const T=G.get([...R,...C].join());out.marginCases++;
  const q=flow(U,R,C,W[0],1);
  if(!T){ok(q.cut!==undefined);out.cuts++;if(!out.hallWitness)out.hallWitness={U,R,C,...q};continue}
  out.feasible++;
  for(const w of W){
   const low=flow(U,R,C,w,1),high=flow(U,R,C,w,-1);
   const v=T.map(z=>sum(z.map((x,k)=>x*w[k])));
   ok(low.value===Math.min(...v)&&high.value===Math.max(...v));out.eventComparisons++;
  }
 }
}
console.log(JSON.stringify(out,null,2));