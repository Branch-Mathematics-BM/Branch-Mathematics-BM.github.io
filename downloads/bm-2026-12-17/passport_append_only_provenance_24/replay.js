'use strict';
const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
const members=(x,n)=>Array.from({length:n},(_,i)=>i).filter(i=>x>>i&1);
function cover(rows,universe,n,A,B){
 const sets=Array.from({length:1<<n},(_,x)=>x).filter(x=>(x&universe)===x&&pc(x)<=B);
 function candidate(c){
   if(c.reduce((s,x)=>s|x,0)!==universe)return false;
   for(const r of rows) for(let u=r;u;u=(u-1)&r)
     if(c.filter(s=>s&u).length<pc(u))return false;
   return true;
 }
 function search(c,start){
   if(c.length===A)return candidate(c);
   for(let j=start;j<sets.length;j++)if(search(c.concat(sets[j]),j))return true;
   return false;
 }
 return search([],0);
}
function oracle(rows,n,A,B){
 const ordered=rows.map(r=>members(r,n)).sort((a,b)=>b.length-a.length);
 function step(k,j,used,c){
   if(k===ordered.length)return true;
   if(j===ordered[k].length)return step(k+1,0,0,c);
   const p=1<<ordered[k][j];
   for(let a=0;a<A;a++)if(!(used>>a&1)){
     const w=c[a]|p;if(pc(w)>B)continue;
     const d=c.slice();d[a]=w;
     if(step(k,j+1,used|1<<a,d))return true;
   }
   return false;
 }
 return step(0,0,0,Array(A).fill(0));
}
const out={families:0,comparisons:0,capacityFalseApprovals:0,unitAdditionalCapacityCases:0,minFailedRowsA2B2:null,trianglePlusSingleton:null,star:null,byUniverseSize:{}};
for(let n=1;n<=4;n++){
 const domain=Array.from({length:(1<<n)-1},(_,i)=>i+1).filter(x=>pc(x)<=2);
 for(let m=1;m<1<<domain.length;m++){
   const rows=domain.filter((_,i)=>m>>i&1), u=rows.reduce((s,x)=>s|x,0);
   if(u!==(1<<n)-1)continue;
   out.families++; out.byUniverseSize[n]=(out.byUniverseSize[n]||0)+1;
   for(let A=1;A<=3;A++) for(let B=1;B<=3;B++){
     const a=cover(rows,u,n,A,B),b=oracle(rows,n,A,B);
     if(a!==b)throw Error(JSON.stringify({n,rows,A,B,a,b}));
     out.comparisons++;
     const bound=rows.every(r=>pc(r)<=A)&&pc(u)<=A*B;
     if(a&&!bound)throw Error('capacity necessity');
     if(bound&&!a){
       out.capacityFalseApprovals++;
       if(cover(rows,u,n,A,B+1))out.unitAdditionalCapacityCases++;
       if(A===2&&B===2&&(out.minFailedRowsA2B2===null||rows.length<out.minFailedRowsA2B2))out.minFailedRowsA2B2=rows.length;
     }
   }
 }
}
for(const [name,rows] of [['trianglePlusSingleton',[3,5,6,8]],['star',[3,5,9]]]){
 out[name]={rows,twoByTwo:oracle(rows,4,2,2),twoByThree:oracle(rows,4,2,3)};
 if(out[name].twoByTwo||!out[name].twoByThree)throw Error(name);
}
console.log(JSON.stringify(out,null,2));
