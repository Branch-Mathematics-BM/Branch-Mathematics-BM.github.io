"use strict";
function receipt(rows){
 const by=new Map();
 rows.forEach(([l,h,t],i)=>{
  if(!by.has(t))by.set(t,{l,h,ids:[]});
  const u=by.get(t);u.l=Math.min(u.l,l);u.h=Math.max(u.h,h);u.ids.push(i);
 });
 const ends=[],code=[];
 for(const u of [...by.values()].sort((a,b)=>a.l-b.l||a.h-b.h)){
  let c=ends.findIndex(e=>e<u.l);if(c<0)c=ends.length;
  ends[c]=u.h;u.ids.forEach(i=>code[i]=c);
 }
 return {m:ends.length,code};
}
function response(k,[l,h,t]){
 const prefix="1".repeat(k)+"0"+"1".repeat(k-t);
 const A=s=>(s.match(/1+/g)??[]).filter(z=>z.length>=k).length;
 return Array.from({length:k+1},(_,j)=>j<l||j>h?null:A(prefix+"1".repeat(j)+"0"));
}
function conflicts(a,b){return a.some((v,i)=>v!==null&&b[i]!==null&&v!==b[i]);}
function minimum(e){
 const order=e.map((_,i)=>i).sort((a,b)=>e[b].filter(Boolean).length-e[a].filter(Boolean).length);
 for(let c=0;c<=e.length;c++){
  const used=Array(e.length).fill(-1);
  function color(j,m){
   if(j===order.length)return true;
   const i=order[j];
   for(let k=0;k<Math.min(m+1,c);k++){
    if(used.some((u,v)=>u===k&&e[i][v]))continue;
    used[i]=k;if(color(j+1,Math.max(m,k+1)))return true;used[i]=-1;
   }
   return false;
  }
  if(color(0,0))return c;
 }
 throw Error("color");
}
let fixtures=0,pairs=0,sharing=0,pointwiseGap=0;
function verify(k,rows){
 const profiles=rows.map(x=>response(k,x));
 const e=profiles.map(a=>profiles.map(b=>conflicts(a,b)));
 const z=receipt(rows);
 const depth=Math.max(...Array.from({length:k+1},(_,L)=>new Set(rows.filter(([l,h])=>l<=L&&L<=h).map(x=>x[2])).size));
 const answers=Math.max(...Array.from({length:k+1},(_,L)=>new Set(profiles.map(p=>p[L]).filter(v=>v!==null)).size));
 if(z.m!==minimum(e)||z.m!==depth)throw Error("minimum");
 if(z.m>answers)pointwiseGap++;
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
  const [l,h,t]=rows[i],[m,n,u]=rows[j];
  if(e[i][j]!==((t!==u)&&Math.max(l,m)<=Math.min(h,n)))throw Error("pair");
  if(z.code[i]===z.code[j]){sharing++;if(e[i][j])throw Error("invalid");}
  pairs++;
 }
 fixtures++;
}
for(let k=1;k<=4;k++){
 const universe=[];
 for(let t=1;t<=k;t++)for(let l=0;l<t;l++)for(let h=t;h<=k;h++)universe.push([l,h,t]);
 function walk(xs,b){verify(k,xs);if(xs.length===5)return;for(let i=b;i<universe.length;i++)walk([...xs,universe[i]],i+1);}
 walk([],0);
}
let seed=125;const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>12);
for(let i=0;i<4096;i++){
 const k=1+rnd()%13;
 const rows=Array.from({length:rnd()%10},()=>{
   const t=1+rnd()%k,l=rnd()%t,h=t+rnd()%(k-t+1);return [l,h,t];
 });
 verify(k,rows);
}
const narrow=[[2,3,1],[2,3,2]],both=narrow.map(x=>response(4,x));
if(conflicts(...both)||receipt(narrow).m!==2)throw Error("hidden transition counterexample");
console.log(JSON.stringify({fixtures,pairs,sharing,pointwiseGap,hiddenCase:{rows:narrow,trueMinimum:1,nominalDepth:2}}));
