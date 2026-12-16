"use strict";
const W=[1,2,4,8],U=15,R=[[1,0,2],[2,0,4],[0,2,4],[0,4,2],[4,0,8],[0,1,8],[1,8,4],[0,0,1]];
const K=1<<R.length,rs=Array.from({length:K},(_,m)=>R.filter((_,i)=>m>>i&1));
const idx=b=>W.indexOf(b);
function strata(rows){
 const r=[0,0,0,0];
 for(let k=0;k<4;k++){
  let changed=false;
  for(const [p,n,h] of rows)for(const b of W)if((p|n)&b){
   const z=r[idx(b)]+ +(!!(n&b)),i=idx(h);
   if(z>r[i]){r[i]=z;changed=true;}
  }
  if(!changed)return r;
 }
 return null;
}
function bruteStrata(rows){
 for(let j=0;j<256;j++){
  const r=W.map((_,i)=>j>>(2*i)&3);
  if(rows.every(([p,n,h])=>W.every((b,i)=>(!(p&b)||r[i]<=r[idx(h)])&&(!(n&b)||r[i]<r[idx(h)]))))return true;
 }
 return false;
}
function solve(rows,r,f,foot=U,prior=0){
 let s=f|(prior&~foot);
 for(let h=0;h<4;h++)for(;;){
  const old=s;
  for(const [p,n,z] of rows)if((z&foot)&&r[idx(z)]===h&&(s&p)===p&&!(s&n))s|=z;
  if(old===s)break;
 }
 return s;
}
function stable(rows,f){
 const sols=[];
 for(let s=0;s<=U;s++){
  const reduct=rows.filter(([,n])=>!(n&s));let a=f;
  for(;;){
   const b=reduct.reduce((t,[p,,z])=>t|((p&a)===p?z:0),a);
   if(a===b)break;a=b;
  }
  if(a===s)sols.push(s);
 }
 if(sols.length!==1)throw Error("not unique");
 return sols[0];
}
function impact(rows,head,neg){
 for(;;){
  const next=rows.reduce((a,[p,n,z])=>a|(((p|(neg?n:0))&head)?z:0),head);
  if(next===head)return head;
  head=next;
 }
}
const st=rs.map(strata),table=rs.map((rows,i)=>st[i]&&Array.from({length:16},(_,f)=>{
 const x=stable(rows,f);if(x!==solve(rows,st[i],f))throw Error("full");
 return x;
}));
const out={programs:K,invalid:0,fullChecks:0,editChecks:0,negativeBlindMismatch:0,
 deletions:0,deletionCreatesTruth:0,witness:null};
for(let m=0;m<K;m++){
 if(!!st[m]!==bruteStrata(rs[m]))throw Error("strata");
 if(!st[m]){out.invalid++;continue;}
 out.fullChecks+=16;
 for(let i=0;i<R.length;i++){
  const j=m^(1<<i);if(!st[j])continue;
  const h=R[i][2],a=impact(rs[j],h,true),b=impact(rs[j],h,false);
  for(let f=0;f<=U;f++){
   const prior=table[m][f],want=table[j][f],x=solve(rs[j],st[j],f,a,prior);
   if(x!==want)throw Error("edit");
   out.editChecks++;
   out.negativeBlindMismatch+=+(solve(rs[j],st[j],f,b,prior)!==want);
   if(m&(1<<i)){
    out.deletions++;
    if(want&~prior){out.deletionCreatesTruth++;out.witness??={old:rs[m],next:rs[j],f,prior,want};}
   }
  }
 }
}
console.log(JSON.stringify(out,null,2));
