"use strict";
function minimum(profiles){
 const n=profiles.length;
 const conflicts=profiles.map(a=>profiles.map(b=>a.some((v,i)=>v!==null&&b[i]!==null&&v!==b[i])));
 for(let m=0;m<=n;m++){
  const col=Array(n).fill(-1);
  function walk(i,used){
    if(i===n)return true;
    for(let c=0;c<Math.min(used+1,m);c++){
     if(col.some((x,j)=>x===c&&conflicts[i][j]))continue;
     col[i]=c;if(walk(i+1,Math.max(used,c+1)))return true;col[i]=-1;
    }
    return false;
  }
  if(walk(0,0))return m;
 }
 throw Error("color");
}
function sweep(rows){
 const parts=[];
 const groups=new Map();
 for(const r of rows){if(!groups.has(r.v))groups.set(r.v,[]);groups.get(r.v).push(r);}
 for(const [v,rr] of groups){
  rr.sort((a,b)=>a.l-b.l||a.h-b.h);let u=null;
  for(const r of rr){
   if(u&&r.l<=u.h){u.h=Math.max(u.h,r.h);u.ids.push(r.id);}
   else{u={l:r.l,h:r.h,v,ids:[r.id]};parts.push(u);}
  }
 }
 parts.sort((a,b)=>a.l-b.l||a.h-b.h);
 const colors=[],codes=[];
 for(const u of parts){
   let c=colors.findIndex(h=>h<u.l);if(c<0)c=colors.length;
   colors[c]=u.h;for(const id of u.ids)codes[id]=c;
 }
 return {classes:colors.length,codes,components:parts.length};
}
const base=[];
for(let l=0;l<=2;l++)for(let h=l;h<=2;h++)for(let v=1;v<=3;v++)base.push({l,h,v});
let trials=0,checks=0,merged=0;
function verify(xs){
 const rows=xs.map((x,id)=>({...x,id})),out=sweep(rows);
 const table=rows.map(x=>Array.from({length:3},(_,j)=>j>=x.l&&j<=x.h?x.v:null));
 const point=Math.max(...Array.from({length:3},(_,j)=>new Set(table.map(x=>x[j]).filter(y=>y!==null)).size));
 if(out.classes!==minimum(table)||out.classes!==point)throw Error("minimum");
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)if(out.codes[i]===out.codes[j]){
   checks++;if(table[i].some((v,k)=>v!==null&&table[j][k]!==null&&v!==table[j][k]))throw Error("invalid color");
 }
 trials++;if(out.components<rows.length)merged++;
}
function enumerate(xs,next){
 verify(xs);if(xs.length===5)return;
 for(let i=next;i<base.length;i++)enumerate([...xs,base[i]],i+1);
}
enumerate([],0);
const gaps=[];
for(let k=2;k<=8;k++){
 const rows=Array.from({length:k},(_,j)=>Array.from({length:k+1},(_,L)=>1+Number(L>=j+1)));
 const counted=minimum(rows);
 if(counted!==k)throw Error("nonconstant lower bound");
 gaps.push({threshold:k,maxPointwiseAnswers:2,minimumCodes:counted});
}
console.log(JSON.stringify({trials,checks,merged,gaps}));
