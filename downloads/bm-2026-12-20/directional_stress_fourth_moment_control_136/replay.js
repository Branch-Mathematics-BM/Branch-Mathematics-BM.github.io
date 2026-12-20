"use strict";
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function orbit(v){
 const out=[];
 for(const p of permutations)for(let mask=0;mask<8;mask++)
   out.push(p.map((j,i)=>((mask>>i&1)?-1:1)*v[j]));
 return out;
}
function moments(v,q){
 const D=v.reduce((a,b)=>a+b*b,0),Q=q.reduce((a,b)=>a+b*b,0),members=orbit(v);
 let s2=0,s4=0;
 for(const w of members){
   const d=w.reduce((a,x,j)=>a+x*q[j],0);s2+=d*d;s4+=d**4;
 }
 return {s2,s4,d2:members.length*D*Q,d4:members.length*D*D*Q*Q};
}
let families=0,checks=0,stressChecks=0;
const qs=[[0,0,1],[1,1,0],[1,1,1],[1,2,3],[-2,4,1]];
for(let a=0;a<=7;a++)for(let b=a;b<=7;b++)for(let c=b;c<=7;c++){
 if(c===0)continue;const v=[a,b,c];families++;
 const D=a*a+b*b+c*c, mem=orbit(v);
 for(const q of qs){
  const m=moments(v,q);checks++;
  if(m.s2*3!==m.d2||m.s4*9<m.d4||m.s4*3>m.d4)throw Error("bounds");
  for(const [parallel,transverse] of [[1,0],[-1,0],[3,2],[-2,4]]){
    const Q=q.reduce((x,y)=>x+y*y,0);
    const total=mem.reduce((acc,w)=>{
      const dot=w.reduce((x,y,i)=>x+y*q[i],0);
      return acc+transverse*D*Q+(parallel-transverse)*dot*dot;
    },0);
    if(3*total!==(parallel+2*transverse)*mem.length*D*Q)throw Error("stress");
    stressChecks++;
  }
 }
}
const cases=[[0,0,1],[1,1,1]].map(v=>({v,vertical:moments(v,[0,0,1]),diagonal:moments(v,[1,1,1])}));
if(cases[0].vertical.s4*3!==cases[0].vertical.d4||cases[1].vertical.s4*9!==cases[1].vertical.d4)throw Error("sharp");
console.log(JSON.stringify({families,checks,stressChecks,cases}));
