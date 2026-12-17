'use strict';
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function hamming(words){
 let d=Infinity;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)d=Math.min(d,pop(words[i]^words[j]));
 return d;
}
const O={nonlinearMultisets:0,bestByLength:[],faultCases:[],transcripts:0,sharedFaultWitness:null};
for(let n=1;n<=11;n++){
 let best=0,seen=0;
 function visit(w,last,left){
  if(!left){seen++;best=Math.max(best,hamming(w));return;}
  for(let m=last;m<8;m++)visit(w.map((x,i)=>(x<<1)|(i===0?0:m>>(i-1)&1)),m,left-1);
 }
 visit([0,0,0,0],1,n);
 if(best!==Math.floor(2*n/3))throw Error('nonlinear optimum');
 O.bestByLength.push({n,best,seen});O.nonlinearMultisets+=seen;
}
for(let e=0;e<=2;e++)for(let s=0;s<=2;s++){
 const D=2*e+s+1,n=Math.ceil(3*D/2);
 const columns=Array.from({length:n},(_,i)=>i%3+1);
 const words=[0,1,2,3].map(x=>columns.reduce((v,y)=>(v<<1)|(pop(x&y)&1),0));
 if(hamming(words)<D)throw Error('construction');
 const out=new Map(), full=(1<<n)-1;
 for(let j=0;j<4;j++)for(let k=0;k<=full;k++)if(pop(k)<=s){
  const live=full^k;
  for(let f=live;;f=(f-1)&live){
   if(pop(f)<=e){
    const key=k+':'+((words[j]^f)&live);
    if(out.has(key)&&out.get(key)!==j)throw Error('two targets');
    out.set(key,j);
   }
   if(!f)break;
  }
 }
 O.faultCases.push({e,s,n,distance:hamming(words),transcripts:out.size});O.transcripts+=out.size;
}
{
 const columns=[1,1,2,2,3], group=[0,0,1,1,2];
 const words=[0,1].map(x=>columns.reduce((z,r,i)=>z|((pop(x&r)&1)<<i),0));
 const diff=words[0]^words[1], affected=new Set(group.filter((_,i)=>diff>>i&1));
 if(pop(diff)!==3||affected.size!==2)throw Error('group witness');
 O.sharedFaultWitness={columns,group,coordinateDistance:pop(diff),groupDistance:affected.size};
}
console.log(JSON.stringify(O,null,2));
