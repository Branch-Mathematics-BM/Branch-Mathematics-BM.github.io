"use strict";
const H=[1,2,3,7,8,9],mask=H.reduce((s,p)=>s|(1<<p),0);
const Q=H.flatMap((_,i)=>H.slice(i).map((_,j)=>H.slice(i,i+j+1)));
const bit=(w,j)=>(w>>>j)&1, sum=(w,A)=>A.reduce((s,j)=>s+bit(w,j),0);
const F=new Map(),R=[],answers=[];
for(let w=0;w<4096;w++){
 const k=[w&~mask,sum(w,H.slice(0,3)),sum(w,H.slice(3))].join(",");
 if(!F.has(k))F.set(k,[]);F.get(k).push(w);
 let m=0,r=0;for(let j=0;j<12;j++){r=bit(w,j)?r+1:0;m=Math.max(m,r);}R[w]=m;
 answers[w]=Q.map(q=>sum(w,q));
}
function study(name,label){
 const fs=[...F.values()].map(W=>({W, pair:W.map(a=>W.flatMap(b=>label(R[a])===label(R[b])?[]:[Q.reduce((s,_,i)=>s|((answers[a][i]!==answers[b][i])<<i),0)]))})).filter(f=>f.pair.some(x=>x.length));
 function evalFast(D){
   let global=0,worst=0;
   for(const {W,pair} of fs){let c=0;for(const x of pair)if(x.some(v=>!(v&D)))c++;
     global+=c;worst=Math.max(worst,c*9/W.length);
   }
   return [global,worst];
 }
 function evalDirect(D){
   let global=0,worst=0;
   for(const W of F.values()){
     let c=0;const M=new Map();
     for(const w of W){
       const key=answers[w].filter((_,j)=>D&(1<<j)).join(",");
       const o=M.get(key)??[0,new Set()];o[0]++;o[1].add(label(R[w]));M.set(key,o);
     }
     for(const [n,L] of M.values())if(L.size>1)c+=n;
     global+=c;worst=Math.max(worst,c*9/W.length);
   }
   return [global,worst];
 }
 const results=[];
 function ports(m){return Q.flatMap((q,i)=>m&(1<<i)?[[q[0],q.at(-1)+1]]:[]);}
 for(let k=0;k<=4;k++){
   let u=null,v=null,seen=0,joint=0;
   function gen(i,m,d){
     if(d===0){
       const [a,b]=evalFast(m);seen++;
       if(!u||a<u[0]||(a===u[0]&&b<u[1]))u=[a,b,m];
       if(!v||b<v[1]||(b===v[1]&&a<v[0]))v=[a,b,m];
       return;
     }for(let j=i;j<=Q.length-d;j++)gen(j+1,m|(1<<j),d-1);
   }
   gen(0,0,k);
   for(const [a,b,m] of [u,v])if(String(evalDirect(m))!==String([a,b]))throw Error("group comparator");
   results.push({k,seen,average:{ambiguousWords:u[0],worstNinths:u[1],intervals:ports(u[2])},protected:{ambiguousWords:v[0],worstNinths:v[1],intervals:ports(v[2])}});
 }
 return {name,results};
}
console.log(JSON.stringify({denominatorWorst:9,words:4096,fibers:F.size,targets:[study("run3",x=>+(x>=3)),study("run4",x=>+(x>=4)),study("both",x=>Math.min(4,Math.max(2,x)))]},null,2));
