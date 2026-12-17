'use strict';
const O={cases:0,stateDifferenceChecks:0,maxDistinguishingDepth:0,policyWidthDisagreements:0,commonWidthOverMax:0,witness:null,sharp:[]};
function check(d,g,mt,all){
 const m=1<<d, P=g.length;
 const parity=x=>{let a=0;while(x){a^=1;x&=x-1;}return a;};
 const R=(r,a)=>mt[a].reduce((s,t,i)=>s^((r>>i&1)?t:0),0);
 const T=(x,a)=>mt[a].reduce((s,t,i)=>s|(parity(x&t)<<i),0);
 const add=(S,x)=>{for(const y of [...S])S.add(x^y);};
 const applicable=p=>g[p].entries();
 let W=Array.from({length:P},()=>new Set([0,1]));
 const H=P*(d-1);
 for(let k=1;k<=H;k++){
   const V=W.map(S=>new Set(S));
   for(let q=0;q<P;q++)for(const [a,r] of applicable(q))if(r>=0)
     for(const w of W[r])add(V[q],R(w,a));
   W=V;
 }
 for(let q=0;q<P;q++)for(const [a,r] of applicable(q))if(r>=0)
   for(const w of W[r])if(!W[q].has(R(w,a)))throw Error('not stable');
 const sum=new Set([0]);for(const S of W)for(const w of S)add(sum,w);
 let caseDepth=0;
 for(let q=0;q<P;q++)for(let v=0;v<m;v++){
   if(!all&&v!==m/2)continue;
   let curr=new Set([q*m+v]), visited=new Set(curr), at=null;
   for(let h=0;curr.size;h++){
     if([...curr].some(z=>z&1)){at=h;break;}
     const next=new Set();
     for(const z of curr){const p=Math.floor(z/m),x=z%m;
       for(const [a,r] of applicable(p))if(r>=0){
         const u=r*m+T(x,a);if(!visited.has(u)){visited.add(u);next.add(u);}
       }
     }
     curr=next;
   }
   const seen=[...W[q]].some(w=>parity(w&v));
   if((at!==null)!==seen||at>H)throw Error('oracle disagreement');
   if(at!==null)caseDepth=Math.max(caseDepth,at);
   if(all)O.stateDifferenceChecks++;
 }
 if(all){
  O.cases++;O.maxDistinguishingDepth=Math.max(O.maxDistinguishingDepth,caseDepth);
  const ranks=W.map(S=>Math.log2(S.size));
  if(new Set(ranks).size>1)O.policyWidthDisagreements++;
  if(sum.size>Math.max(...W.map(S=>S.size)))O.commonWidthOverMax++;
  if(caseDepth===H&&!O.witness)O.witness={g,mt,ranks,caseDepth};
 }
 return caseDepth;
}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<81;c++){
 const s=Array.from({length:4},(_,i)=>Math.floor(c/3**i)%3-1);
 check(2,[s.slice(0,2),s.slice(2)],[[a&3,a>>2],[b&3,b>>2]],true);
}
for(let d=2;d<=5;d++)for(let P=1;P<=5;P++){
 const g=Array.from({length:P},(_,i)=>i<P-1?[i+1,-1]:[-1,0]);
 const mt=[Array.from({length:d},(_,i)=>1<<i),Array.from({length:d},(_,i)=>i<d-1?2<<i:0)];
 const depth=check(d,g,mt,false);
 if(depth!==P*(d-1))throw Error('sharp witness');
 O.sharp.push([d,P,depth]);
}
const before=O.commonWidthOverMax;
check(3,[[0,-1],[-1,1]],[[2,0,0],[4,0,0]],true);
if(O.commonWidthOverMax!==before+1)throw Error('width witness');
O.commonWidthWitness={d:3,states:2,contextualWidth:2,commonWidth:3};
// Counts below exclude this separately checked width witness.
O.cases--;O.stateDifferenceChecks-=16;O.commonWidthOverMax--;
console.log(JSON.stringify(O,null,2));
