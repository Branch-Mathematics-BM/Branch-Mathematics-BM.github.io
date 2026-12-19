"use strict";
function receipt(def,r){
 const q=def.filter(x=>x===0).length,d=def.filter(x=>x>0).sort((a,b)=>a-b);
 const sums=[];let z=0;
 for(const x of d){z+=x;if(z>r)break;sums.push(z);}
 return [q,sums,q?null:Math.min(r,d.reduce((a,x)=>a+x-1,0))];
}
function answers([q,sums,safe],t){
 return [q+Number(safe!==null&&t>safe),q+sums.filter(x=>x<=t).length];
}
let configurations=0,states=0,queries=0,words=0,classes=0,ambiguous=null,lowerWitness=null;
for(let n=1;n<=5;n++)for(let k=1;k<=5;k++)for(let r=0;r<=5;r++){
 const f=new Map(),g=new Map(),upr=new Map();
 function gen(d,min){
  if(d.length<n){for(let z=min;z<=k;z++)gen([...d,z],z);return;}
  states++;
  const p=receipt(d,r),table=[];
  for(let t=0;t<=r;t++){
   const set=new Set(),tally=Array(n).fill(0);
   function enumr(i){
    if(i===t){set.add(d.filter((z,j)=>tally[j]>=z).length);words++;return;}
    for(let j=0;j<n;j++){tally[j]++;enumr(i+1);tally[j]--;}
   }
   enumr(0);
   const [lo,hi]=answers(p,t);
   if(set.size!==hi-lo+1)throw Error("size");
   for(let x=lo;x<=hi;x++)if(!set.has(x))throw Error("gap");
   table.push([lo,hi]);queries++;
  }
  const key=JSON.stringify(p), val=JSON.stringify(table), up=JSON.stringify(p.slice(0,2));
  if(f.has(key)&&f.get(key).val!==val||g.has(val)&&g.get(val)!==key)throw Error("partition");
  if(r>=2&&f.has(key)&&!ambiguous&&JSON.stringify(d.map(x=>Math.min(x,r+1)))!==JSON.stringify(f.get(key).d.map(x=>Math.min(x,r+1))))ambiguous={n,k,r,p,d,other:f.get(key).d};
  if(r>=2&&upr.has(up)&&!lowerWitness&&upr.get(up).val!==val)lowerWitness={n,k,r,d,table,other:upr.get(up).d,otherTable:JSON.parse(upr.get(up).val)};
  f.set(key,{d,val});g.set(val,key);upr.set(up,{d,val});
 }
 gen([],0);classes+=f.size;configurations++;
}
console.log(JSON.stringify({configurations,states,queries,words,classes,ambiguous,lowerWitness},null,2));
