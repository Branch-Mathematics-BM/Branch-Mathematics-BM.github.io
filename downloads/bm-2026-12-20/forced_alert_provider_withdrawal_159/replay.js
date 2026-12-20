"use strict";
let seed=159;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
function test(n,E,mask){
 const d=Array(n).fill(0),pred=Array(n).fill(null);
 let changed;
 for(let i=0;i<n;i++){
   changed=-1;
   for(const e of E){const [a,b,w,g]=e;if(g>=0&&((mask>>>g)&1))continue;
     if(d[a]+w<d[b]){d[b]=d[a]+w;pred[b]=e;changed=b;}
   }
   if(changed<0)return {d};
 }
 let x=changed;for(let i=0;i<n;i++)x=pred[x][0];
 let y=x,labels=0,sum=0;
 do {const [a,b,w,g]=pred[y];if(b!==y)throw Error("bad reverse edges");
   if(g>=0)labels|=1<<g;sum+=w;y=a;
 }while(y!==x);
 if(sum>=0||labels&mask)throw Error("cycle certificate");
 return {labels};
}
function start(n,E){
 let tested=0;const todo=[[0,0]],seen=new Set([0]);
 for(let j=0;j<todo.length;j++){
   const [mask,count]=todo[j], z=test(n,E,mask);tested++;
   if(z.d){
     for(const [a,b,w,g] of E)if((g<0||!(mask&(1<<g)))&&z.d[b]-z.d[a]>w)throw Error("potential");
     return {count,tested};
   }
   for(let l=z.labels;l;l&=l-1){const q=mask|(l&-l);if(!seen.has(q)){seen.add(q);todo.push([q,count+1]);}}
 }
 return {count:Infinity,tested};
}
let contracts=0,branches=0,exhaustiveMasks=0,words=0,costPositive=0,protectedCount=0,largestFinite=0;
for(let z=0;z<3200;z++){
 const n=3+rnd(7),k=1+rnd(n),base=Array.from({length:n},()=>rnd(2)),known=base.map(v=>rnd(4)?-1:v);
 const E=[], reports=[];
 for(let i=0;i<n;i++){
   const b=known[i];E.push([i,i+1,b<0?1:b,-1],[i+1,i,b<0?0:-b,-1]);
   if(i+k<=n)E.push([i,i+k,k-1,-1]);
 }
 for(let j=0;j<12;j++){
   const a=rnd(n),b=a+1+rnd(n-a),v=base.slice(a,b).reduce((x,y)=>x+y,0);
   const lo=Math.max(0,v-rnd(2)),hi=Math.min(b-a,v+rnd(2)),g=j>>1;
   E.push([a,b,hi,g],[b,a,-lo,g]);reports.push([a,b,lo,hi,g]);
 }
 let ref=Infinity;
 for(let mask=0;mask<1<<n;mask++){
   const P=[0];let run=0,ok=true;words++;
   for(let i=0;i<n;i++){const v=(mask>>>i)&1;run=v?run+1:0;
     if(run>=k||(known[i]>=0&&v!==known[i])){ok=false;break;}P.push(P[i]+v);}
   if(!ok)continue;
   let bad=0;for(const [a,b,l,h,g] of reports)if(P[b]-P[a]<l||P[b]-P[a]>h)bad|=1<<g;
   let c=0;for(;bad;bad&=bad-1)c++;
   ref=Math.min(ref,c);
 }
 const got=start(n+1,E);
 if(got.count!==ref)throw Error("minimum withdrawal mismatch");
 if(ref===Infinity)protectedCount++;else if(ref>0){costPositive++;largestFinite=Math.max(largestFinite,ref);}
 contracts++;branches+=got.tested;exhaustiveMasks+=64;
}
const forced=15;
const feasible=Array.from({length:16},(_,m)=>m).filter(m=>[0,1,2,3].reduce((s,j)=>s+((m>>>j)&1),0)===3);
const pair=(m,j)=>((m>>>j)&3)===3;
if(!feasible.every(m=>[0,1,2].some(j=>pair(m,j)))||[0,1,2].some(j=>feasible.every(m=>pair(m,j))))throw Error("no single witness example");
console.log(JSON.stringify({contracts,branches,exhaustiveMasks,words,costPositive,protectedCount,largestFinite,example:{length:4,exactLowCount:3,target:2,legalWords:feasible.length,anyFixedPairForced:false}},null,2));
