"use strict";
const alarm=(s,k)=>(s.match(/1+/g)??[]).some(r=>r.length>=k);
function optimal(n,k){
 const pow=Array.from({length:n},(_,i)=>3**i),mem=new Int8Array(3**n).fill(-1);
 let visits=0;
 function go(code){
   if(mem[code]>=0)return mem[code];visits++;
   let v=code,forced=0,possible=0,yes=false,maybe=false;const ask=[];
   for(let i=0;i<n;i++){
    const a=v%3;v=(v-a)/3;
    if(!a)ask.push(i);
    forced=a===2?forced+1:0;possible=a!==1?possible+1:0;
    if(forced>=k)yes=true;if(possible>=k)maybe=true;
   }
   if(yes||!maybe)return mem[code]=0;
   let best=n;
   for(const j of ask)best=Math.min(best,1+Math.max(go(code+pow[j]),go(code+2*pow[j])));
   return mem[code]=best;
 }
 return {reads:go(0),visits};
}
function degree(n,k){
 const p=Array.from({length:2**n},(_,x)=>+alarm(x.toString(2).padStart(n,"0"),k));
 for(let j=0;j<n;j++)for(let i=0;i<p.length;i++)if(i>>j&1)p[i]-=p[i^(1<<j)];
 let d=0;
 for(let i=0;i<p.length;i++)if(p[i])d=Math.max(d,i.toString(2).replaceAll("0","").length);
 return d;
}
function independent(n,k){
 const words=Array.from({length:2**n},(_,i)=>[i,alarm(i.toString(2).padStart(n,"0"),k)]);
 function can(ws,b){
   if(ws.every(x=>x[1]===ws[0][1]))return true;
   if(!b)return false;
   for(let j=0;j<n;j++){
    const a=ws.filter(x=>!(x[0]>>j&1)),z=ws.filter(x=>x[0]>>j&1);
    if(a.length&&z.length&&can(a,b-1)&&can(z,b-1))return true;
   }
   return false;
 }
 for(let b=0;b<=n;b++)if(can(words,b))return b;
 throw Error("independent");
}
const table=[];let independentChecks=0,polynomialMatches=0;
for(let n=1;n<=11;n++)for(let k=1;k<=n;k++){
 const z=optimal(n,k),d=degree(n,k);
 if(z.reads<d)throw Error("decision tree degree");
 if(k<n&&n<=2*k-1&&z.reads!==k+1)throw Error("common-core formula");
 if(z.reads===d)polynomialMatches++;
 if(n<=6){if(independent(n,k)!==z.reads)throw Error("full completion");independentChecks++;}
 table.push({n,k,adaptive:z.reads,fixed:n,degree:d,states:z.visits});
}
console.log(JSON.stringify({contracts:table.length,independentChecks,polynomialMatches,table}));
