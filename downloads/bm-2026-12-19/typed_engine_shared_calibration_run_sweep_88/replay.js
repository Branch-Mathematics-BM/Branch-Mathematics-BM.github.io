"use strict";
function sweep(x,k){
 const order=x.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]);
 const parent=x.map(()=>-1),size=x.map(()=>0),out=[];let score=0;
 function find(j){while(j!==parent[j]){parent[j]=parent[parent[j]];j=parent[j];}return j;}
 function merge(i,j){
  if(j<0||j>=x.length||parent[j]<0)return;
  let a=find(i),b=find(j);if(a===b)return;
  if(size[a]<size[b])[a,b]=[b,a];
  score-=Number(size[a]>=k)+Number(size[b]>=k);
  parent[b]=a;size[a]+=size[b];score+=Number(size[a]>=k);
 }
 for(let p=0;p<order.length;){
  const v=order[p][0];
  while(p<order.length&&order[p][0]===v){
   const i=order[p++][1];parent[i]=i;size[i]=1;score+=Number(k===1);
   merge(i,i-1);merge(i,i+1);
  }
  out.push([v,score]);
 }
 return out;
}
function scan(x,k,T){
 let out=0,len=0;
 for(const v of x){len=v<=T?len+1:0;if(len===k)out++;}
 return out;
}
function at(S,T){let z=0;for(const [v,s] of S){if(v>T)break;z=s;}return z;}
function range(S,L,U){
 const vals=[at(S,L),...S.filter(([v])=>v>L&&v<=U).map(([,s])=>s)];
 return [Math.min(...vals),Math.max(...vals)];
}
let series=0,queries=0,breakpointChecks=0;
for(let n=1;n<=8;n++)for(let z=0;z<3**n;z++){
 let o=z;const x=Array.from({length:n},()=>{const d=o%3;o=Math.floor(o/3);return d;});series++;
 for(let k=1;k<=n+1;k++){
  const S=sweep(x,k);
  for(let t=-1;t<=3;t++){if(at(S,t)!==scan(x,k,t))throw Error("breakpoint");breakpointChecks++;}
  for(let L=-1;L<=3;L++)for(let U=L;U<=3;U++){
   const vals=Array.from({length:U-L+1},(_,i)=>scan(x,k,L+i));
   if(JSON.stringify(range(S,L,U))!==JSON.stringify([Math.min(...vals),Math.max(...vals)]))throw Error("range");
   queries++;
  }
 }
}
const x=[0,0,2,0,0], k=2;
console.log(JSON.stringify({series,queries,breakpointChecks,example:{x,k,sweep:sweep(x,k),full:range(sweep(x,k),-1,2),endpointAnswers:[scan(x,k,-1),scan(x,k,2)]}},null,2));
