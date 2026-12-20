"use strict";
const add=m=>(m&1)+8*((m>>1)&1)+64*((m>>2)&1);
function choices(S,w){
 const R=new Set(S);for(const z of S)R.add(z+w);return R;
}
let cases=0,vectorCuts=0,alertChecks=0,infeasible=0,coarseRejects=0,coarseGhosts=0,completions=0;
for(let n=1;n<=4;n++)for(let code=0;code<8**n;code++){
 const vals=Array.from({length:n},(_,j)=>add((code>>>(3*j))&7));
 const F=[new Set([0])],S=[];S[n]=new Set([0]);
 for(let j=0;j<n;j++)F.push(choices(F[j],vals[j]));
 for(let j=n-1;j>=0;j--)S[j]=choices(S[j+1],vals[j]);
 const direct=new Map();
 for(let bits=0;bits<(1<<n);bits++){
   let sum=0,run=0,best=0;const path=[0];
   for(let j=0;j<n;j++){
     if((bits>>>j)&1){sum+=vals[j];run++;}else run=0;
     best=Math.max(best,run);path.push(sum);
   }
   if(!direct.has(sum))direct.set(sum,[]);
   direct.get(sum).push([path,best]);completions++;
 }
 const cap=vals.reduce((a,b)=>a+b,0);
 for(let a=0;a<=(cap&7);a++)for(let b=0;b<=((cap>>3)&7);b++)for(let c=0;c<=(cap>>6);c++){
   const q=a+8*b+64*c, records=direct.get(q)??[];
   const live=F.map((set,i)=>new Set([...set].filter(p=>S[i].has(q-p))));
   if(records.length===0)infeasible++;
   let allCoarse=true;
   for(let i=0;i<=n;i++){
     const d=new Set(records.map(r=>r[0][i])), sp=vals.slice(i).reduce((x,y)=>x+y,0);
     if(d.size!==live[i].size||[...d].some(x=>!live[i].has(x)))throw Error("frontier mismatch");
     const coarse=[...F[i]].filter(p=>[0,3,6].every(j=>((q>>j)&7)>=((p>>j)&7)&&((q>>j)&7)-((p>>j)&7)<=((sp>>j)&7)));
     if(coarse.length===0)allCoarse=false;
     coarseGhosts+=coarse.length-live[i].size;vectorCuts++;
   }
   if(!records.length&&allCoarse)coarseRejects++;
   for(let k=1;k<=n;k++){
     let M=live[0].size?new Map([[0,[0,0]]]):new Map();
     for(let i=0;i<n;i++){
       const N=new Map(),step=(r,t)=>r===k?k:t?r+1:0;
       for(const [p,[l,h]] of M)for(let t=0;t<2;t++){
         const pp=p+t*vals[i];if(!live[i+1].has(pp))continue;
         const old=N.get(pp)??[Infinity,-Infinity];
         N.set(pp,[Math.min(old[0],step(l,t)),Math.max(old[1],step(h,t))]);
       }
       M=N;
     }
     const got=M.get(q), expected=[records.some(r=>r[1]<k),records.some(r=>r[1]>=k)];
     if(!!got!==!!records.length||(got&&((got[0]<k)!==expected[0]||(got[1]===k)!==expected[1])))throw Error("alert mismatch");
     alertChecks++;
   }
   cases++;
 }
}
const triangle=[];
for(let bits=0;bits<8;bits++){
 const x=bits&1,y=(bits>>1)&1,z=(bits>>2)&1;triangle.push([x+y,x+z,y+z]);
}
const pairWitnessCounts=[0,1,2].map(omit=>triangle.filter(v=>v.every((a,i)=>i===omit||a===1)).length);
const allWitnesses=triangle.filter(v=>v.every(a=>a===1)).length;
if(pairWitnessCounts.some(v=>v===0)||allWitnesses!==0)throw Error("triangle witness");
console.log(JSON.stringify({quotaCases:cases,vectorCuts,alertChecks,infeasible,coordinateGhostKeys:coarseGhosts,infeasiblePassingAllCoordinateCuts:coarseRejects,completions,triangle:{pairWitnessCounts,allWitnesses}},null,2));
