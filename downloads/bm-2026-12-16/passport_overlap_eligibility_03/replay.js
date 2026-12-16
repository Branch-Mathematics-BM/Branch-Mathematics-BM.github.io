"use strict";
const n=6,O=1,G=2,F=4;
const cmp=([a,b],[c,d])=>a*d-b*c;
function sharp(w,m,a,b,k){
 const lo=w.map((v,i)=>m[i]&O?0:v),hi=w.map((v,i)=>m[i]&(G|F)?v:0);
 const l=Math.max(lo[1],a-hi[0],b-hi[2]);
 const h=Math.min(hi[1],a-lo[0],b-lo[2],a+b-k);
 if(l>h)return null;
 const bounds=t=>{
  const e=[a-t,t,b-t],s=a+b-t;
  return [ [e.reduce((u,x,i)=>u+((m[i]&G)?0:x),0),s],
           [e.reduce((u,x,i)=>u+((m[i]&F)?x:0),0),s] ];
 };
 const x=bounds(l),y=bounds(h);
 return [cmp(x[0],y[0])<=0?x[0]:y[0],cmp(x[1],y[1])>=0?x[1]:y[1]];
}
function states(w,m){
 return Array.from({length:w+1},(_,e)=>Array.from({length:e+1},(_,f)=>[e,f])).flat()
  .filter(([e,f])=>(e===w||m&O)&&(e===f||m&G)&&(!f||m&F));
}
const z={fixtures:0,infeasible:0,endpoints:0,tighterUpper:0,tighterLower:0,
 pointIdentified:0,witness:null};
for(let w0=1;w0<n;w0++)for(let w1=1;w1<n-w0;w1++)
for(let a0=1;a0<=7;a0++)for(let a1=1;a1<=7;a1++)for(let a2=1;a2<=7;a2++){
 const w=[w0,w1,n-w0-w1],m=[a0,a1,a2],T=w.map((x,i)=>states(x,m[i]));
 const bins=new Map();
 for(const [e0,f0] of T[0])for(const [e1,f1] of T[1])for(const [e2,f2] of T[2]){
  const id=(e0+e1)*(n+1)+e1+e2;
  if(!bins.has(id))bins.set(id,[]);
  bins.get(id).push([f0+f1+f2,e0+e1+e2]);
 }
 const mass=pred=>w.reduce((s,x,i)=>s+(pred(m[i])?x:0),0);
 const Fcap=mass(q=>q&F),Gcap=mass(q=>q&G);
 for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let k=1;k<=n;k++){
  const p=sharp(w,m,a,b,k),valid=(bins.get(a*(n+1)+b)||[]).filter(x=>x[1]>=k);
  z.fixtures++;
  if(!valid.length){if(p)throw Error("false feasibility");z.infeasible++;continue;}
  if(!p)throw Error("false rejection");
  let l=[1,1],h=[0,1];
  for(const x of valid){if(cmp(x,l)<0)l=x;if(cmp(x,h)>0)h=x;}
  if(cmp(p[0],l)||cmp(p[1],h))throw Error("endpoint");
  z.endpoints+=2;
  const L=Math.max(k,Gcap+mass(q=>q===F)),H=Math.max(k,Fcap+mass(q=>q===G));
  const prior=[[L-Gcap,L],[Fcap,H]],less=cmp(h,prior[1])<0,more=cmp(l,prior[0])>0;
  z.tighterUpper+=+less;z.tighterLower+=+more;
  z.pointIdentified+=+(cmp(l,h)===0);
  if(less&&more&&cmp(l,h)!==0)z.witness??={w,m,a,b,k,prior,sharp:p};
 }
}
console.log(JSON.stringify(z,null,2));
