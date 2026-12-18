"use strict";
const pop=m=>m?1+pop(m&(m-1)):0;
const where=(n,B)=>Array.from({length:n},(_,i)=>i).filter(i=>B>>i&1);
function solve(n,A,B,W){
 const e=[0];for(const w of W)e.push(e.at(-1)+w);
 const s=where(n,B),m=s.length;
 let D=Array.from({length:m+1},()=>Array(m+1).fill(Infinity));D[0][0]=0;
 for(let j=0;j<n;j++){
   const E=D.map(r=>r.slice()),a=A>>j&1;
   for(let i=0;i<m;i++)for(let k=0;k<=i;k++){
      E[i+1][k+a]=Math.min(E[i+1][k+a],D[i][k]+Math.abs(e[s[i]]-e[j]));
   }
   D=E;
 }
 return D[m];
}
function oracle(n,B,W){
 const N=1<<n,dist=Array(N).fill(Infinity),used=Array(N).fill(false);dist[B]=0;
 for(;;){
   let j=-1;for(let k=0;k<N;k++)if(!used[k]&&Number.isFinite(dist[k])&&(j<0||dist[k]<dist[j]))j=k;
   if(j<0)break;
   used[j]=true;
   for(let k=0;k<n-1;k++)if((j>>k&1)!==(j>>(k+1)&1)){
     const q=j^(3<<k);dist[q]=Math.min(dist[q],dist[j]+W[k]);
   }
 }
 return dist;
}
const stats={state_transport_checks:0,overlap_min_cost_checks:0,budget_range_checks:0};
for(let n=1;n<=6;n++)for(let B=0;B<1<<n;B++)for(const weighted of [false,true]){
 const W=Array.from({length:n-1},(_,k)=>weighted?1+((n+B+k*7)%5):1);
 const ds=oracle(n,B,W),e=[0];
 for(const w of W)e.push(w+e.at(-1));
 for(let T=0;T<1<<n;T++)if(pop(T)===pop(B)){
   const s=where(n,B),t=where(n,T);
   const cost=t.reduce((a,j,i)=>a+Math.abs(e[s[i]]-e[j]),0);
   let net=0,over=0;for(let k=0;k<n-1;k++){net+=(B>>k&1)-(T>>k&1);over+=W[k]*Math.abs(net);}
   if(cost!==ds[T]||over!==cost)throw Error("transport");
   stats.state_transport_checks++;
 }
 for(let A=0;A<1<<n;A++){
   const expected=Array(pop(B)+1).fill(Infinity);
   for(let T=0;T<1<<n;T++)expected[pop(A&T)]=Math.min(expected[pop(A&T)],ds[T]);
   const D=solve(n,A,B,W);
   for(let k=0;k<D.length;k++){if(D[k]!==expected[k])throw Error("dp");stats.overlap_min_cost_checks++;}
   for(let h=0;h<=6;h++){
     const a=D.map((d,k)=>d<=h?k:-1).filter(k=>k>=0);
     if(a.at(-1)-a[0]+1!==a.length)throw Error("holes");
     stats.budget_range_checks++;
   }
 }
}
const long=[];
for(let n=2;n<=25;n++){
 const A=(1<<(n-1))-1,B=1,W=Array(n-1).fill(1);
 const h=solve(n,A,B,W)[0];
 if(h!==n-1)throw Error("distance gap");
 long.push([n,1,h]);
}
console.log(JSON.stringify({stats,long_distance_gap_columns:["rows","unrestricted_swaps","local_swaps"],long},null,2));
