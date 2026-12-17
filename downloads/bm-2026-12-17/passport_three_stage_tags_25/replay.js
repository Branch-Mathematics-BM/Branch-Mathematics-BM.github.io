'use strict';
const pair=[];
for(let p=0;p<8;p++)for(let q=p+2;q<8;q+=2)pair.push([p,q]);
const fit=(mask,blockers)=>blockers.some(b=>(b&mask)===0);
const pop=n=>{let c=0;while(n){n&=n-1;c++;}return c;};
const path=Array.from({length:7},(_,i)=>[i,i+1]);
const choices=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if((i&1)===(j&1))choices.push([i,j]);
function split(mask,vertices){
 const [a,b,c,d]=vertices;
 const valid=(p,q)=>!(mask>>pair.findIndex(([i,j])=>i===Math.min(p,q)&&j===Math.max(p,q))&1);
 return (valid(a,b)&&valid(c,d))||(valid(a,c)&&valid(b,d))||(valid(a,d)&&valid(b,c));
}
if(JSON.stringify(pair)!==JSON.stringify(choices))throw Error('order');
const direct=new Set(), later=new Set();
let permutations=0;
function perm(labels, used){
 if(labels.length<8){
   for(let g=0;g<8;g++)if(!(used>>g&1))perm(labels.concat(g),used|1<<g);
   return;
 }
 permutations++;
 if(path.some(([p,q])=>(labels[p]>>1)===(labels[q]>>1)))return;
 let block=0;
 pair.forEach(([p,q],i)=>{if((labels[p]>>1)===(labels[q]>>1))block|=1<<i;});
 later.add(block);
 if(path.every(([p,q])=>(labels[p]>>2)!==(labels[q]>>2)))direct.add(block);
}
perm([],0);
const out={permutations,cases:0,jointPass:0,jointFail:0,freshLaterPass:0,relaxationFalseApprovals:0,firstCounterexampleSize:null,firstCounterexampleEdges:null};
for(let m=0;m<1<<pair.length;m++){
 const j=split(m,[0,2,4,6])&&split(m,[1,3,5,7]);
 if(j!==fit(m,[...direct]))throw Error('independent oracle disagrees at '+m);
 const relaxed=fit(m,[...later]);out.cases++;
 if(j)out.jointPass++;else out.jointFail++;
 if(relaxed)out.freshLaterPass++;
 if(relaxed&&!j){
   out.relaxationFalseApprovals++;
   if(out.firstCounterexampleSize===null||pop(m)<out.firstCounterexampleSize){
     out.firstCounterexampleSize=pop(m);out.firstCounterexampleEdges=pair.filter((_,i)=>m>>i&1);
   }
 }
}
console.log(JSON.stringify(out,null,2));
