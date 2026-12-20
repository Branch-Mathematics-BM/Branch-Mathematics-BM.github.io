"use strict";
const H=[1,2,3,7,8,9], hm=H.reduce((s,i)=>s|(1<<i),0);
const Q=H.flatMap((_,i)=>H.slice(i).map((_,j)=>H.slice(i,i+j+1)));
const sum=(w,ix)=>ix.reduce((x,i)=>x+((w>>>i)&1),0);
function longest(w){let r=0,m=0;for(let j=0;j<12;j++){r=((w>>>j)&1)?r+1:0;m=Math.max(r,m);}return m;}
const fibers=new Map();
for(let w=0;w<4096;w++){
 const key=[w&~hm,sum(w,H.slice(0,3)),sum(w,H.slice(3))].join(",");
 if(!fibers.has(key))fibers.set(key,[]);
 fibers.get(key).push(w);
}
function study(name,goal){
 const adaptive=[0,0,0,0,0],fixed=[0,0,0,0,0];let gain=0,states=0,rollouts=0,worstExample=null,gainExample=null;
 for(const [key,words] of fibers){
   const N=words.length,all=(1<<N)-1,values=words.map(goal),answers=Q.map(q=>words.map(w=>sum(w,q)));
   const split=answers.map(row=>{
     const b=[];row.forEach((r,i)=>b[r]=(b[r]??0)|(1<<i));return b.filter(Boolean);
   });
   function pure(B){let x=null;for(let i=0;i<N;i++)if(B&(1<<i)){if(x===null)x=values[i];else if(x!==values[i])return false;}return true;}
   const memo=new Map(),policy=new Map();
   function depth(B){
     if(memo.has(B))return memo.get(B);
     states++;
     if(pure(B)){memo.set(B,0);return 0;}
     let d=Infinity;
     for(let j=0;j<Q.length;j++){
       const pieces=split[j].map(p=>p&B).filter(Boolean);
       if(pieces.length<=1)continue;
       const trial=1+Math.max(...pieces.map(depth));
       if(trial<d){d=trial;policy.set(B,j);}
     }
     memo.set(B,d);return d;
   }
   const d=depth(all);adaptive[d]++;
   let max=0;
   for(let i=0;i<N;i++){
      let B=all,steps=0;
      while(policy.has(B)){
        const q=policy.get(B),v=answers[q][i];
        let next=0;
        for(let j=0;j<N;j++)if((B&(1<<j))&&answers[q][j]===v)next|=1<<j;
        if(!next||next===B)throw Error("rollout");
        B=next;steps++;
      }
      if(!pure(B)||!(B&(1<<i)))throw Error("leaf");
      max=Math.max(max,steps);rollouts++;
   }
   if(max!==d)throw Error("depth");
   const conflicts=[];
   for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(values[i]!==values[j]){
      let m=0;answers.forEach((a,k)=>{if(a[i]!==a[j])m|=1<<k;});conflicts.push(m);
   }
   function choose(j,b,n){
     if(n===0)return conflicts.every(c=>c&b);
     for(let q=j;q<=Q.length-n;q++)if(choose(q+1,b|(1<<q),n-1))return true;
     return false;
   }
   let f=d;while(f<=4&&!choose(0,0,f))f++;
   if(f>4)throw Error("fixed threshold");
   fixed[f]++;
   if(!worstExample||d>worstExample.d)worstExample={key,d,f,words};
   if(f>d){gain++;gainExample??={key,d,f,words};}
 }
 return {name,adaptive,fixed,gain,states,rollouts,worstExample,gainExample};
}
console.log(JSON.stringify({fibers:fibers.size,depths:[0,1,2,3,4],tasks:[study("run3",w=>+(longest(w)>=3)),study("run4",w=>+(longest(w)>=4)),study("both",w=>Math.min(4,Math.max(2,longest(w)))),study("identity",w=>w)]},null,2));
