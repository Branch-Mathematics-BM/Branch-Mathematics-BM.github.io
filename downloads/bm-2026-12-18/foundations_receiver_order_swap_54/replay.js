"use strict";
let seed=0x67bac9d3;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function check(p,A,x,c,pairs,stats){
 const d=x.length;
 const dot=(u,v)=>u.reduce((s,t,i)=>(s+t*v[i])%p,0);
 const apply=(B,v)=>B.map(r=>dot(r,v));
 const back=(r,B)=>r.map((_,j)=>dot(r,B.map(row=>row[j])));
 const delta=(i,j,v)=>apply(A[j],apply(A[i],v)).map((a,k)=>(a+p-apply(A[i],apply(A[j],v))[k])%p);
 function independ(B,v){
   const y=v.slice();
   for(let j=0;j<d;j++)if(y[j]){
      if(!B[j]){const inv=y[j]===1?1:p-1;B[j]=y.map(z=>z*inv%p);return true;}
      const q=y[j];for(let k=j;k<d;k++)y[k]=(y[k]-q*B[j][k]+p*p)%p;
   }
   return false;
 }
 function span(start,f){
    const pivot=Array(d).fill(null),W=[];
    if(independ(pivot,start))W.push({v:start,w:[]});
    for(let i=0;i<W.length;i++)for(let a=0;a<A.length;a++){
      const v=f(W[i].v,A[a]);if(independ(pivot,v))W.push({v,w:[...W[i].w,a]});
    }
    return W;
 }
 function expand(start,f){
   let Q=[{v:start,w:[]}],layer=Q;
   for(let t=1;t<d;t++){
     layer=layer.flatMap(s=>A.map((B,j)=>({v:f(s.v,B),w:[...s.w,j]})));Q=Q.concat(layer);
   }
   return Q;
 }
 const U=span(x,(v,B)=>apply(B,v)),V=span(c,back);
 const X=expand(x,(v,B)=>apply(B,v)),Y=expand(c,back);
 const out=[];
 for(const [i,j] of pairs){
   const value=(v,w)=>dot(w,delta(i,j,v));
   let test=Infinity,brute=Infinity,cert;
   for(const u of U)for(const v of V){const t=u.w.length+v.w.length;
     if(value(u.v,v.v)&&t<test){test=t;cert={prefix:u.w,suffix:v.w.slice().reverse()};}
   }
   for(const u of X){const z=delta(i,j,u.v);for(const v of Y){const t=u.w.length+v.w.length;if(dot(v.v,z)&&t<brute)brute=t;stats.word_context_checks++;}}
   if(test!==brute)throw Error("closure or shortest witness");
   if(test<Infinity&&test>U.length+V.length-2)throw Error("horizon");
   if(test<Infinity&&value(x,c)===0)stats.undetected_without_context++;
   stats.pair_checks++;
   out.push({first_total:brute<Infinity?brute+2:null,cert});
 }
 return out;
}
const stats={fixtures:2600,pair_checks:0,word_context_checks:0,undetected_without_context:0};
for(let i=0;i<stats.fixtures;i++){
 const p=2+i%2,d=2+i%3,n=2+i%2;
 const vec=()=>Array.from({length:d},()=>rng(p));
 const A=Array.from({length:n},()=>Array.from({length:d},vec));
 check(p,A,vec(),vec(),n===2?[[0,1]]:[[0,1],[0,2],[1,2]],stats);
}
const standalone={pair_checks:0,word_context_checks:0,undetected_without_context:0};
const seq=Array.from({length:4},(_,j)=>Array.from({length:5},(_,a)=>Array.from({length:5},(_,b)=>+(a===j+1&&b===j))));
const w=check(2,seq,[1,0,0,0,0],[0,0,0,0,1],[[1,2]],standalone)[0];
if(w.first_total!==4||String(w.cert.prefix)!=="0"||String(w.cert.suffix)!=="3")throw Error("witness");
console.log(JSON.stringify({stats,witness:{named_actions:["P","A","B","S"],swapped_indices:[1,2],...w}},null,2));
