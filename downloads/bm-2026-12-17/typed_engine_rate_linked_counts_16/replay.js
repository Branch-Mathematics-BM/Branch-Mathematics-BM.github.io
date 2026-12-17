'use strict';
const B=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
function grid(n,A){let x=[[]];for(let i=0;i<n;i++)x=x.flatMap(z=>A.map(y=>z.concat(y instanceof Array?[y]:y)));return x;}
function step(k,t,x,z){if(z>=t)return [0,0];const s=Math.min(k,x+1);return [s,+(x<k&&s===k)];}
function scan(k,t,x,w){let c=0;for(const z of w){const [s,h]=step(k,t,x,z);x=s;c+=h;}return [x,c];}
function oracleSet(F,k,t,x){
 const R=Array.from({length:3*(k+1)},()=>new Set());
 for(const w of F){const [y,c]=scan(k,t,x,w);R[w.at(-1)*(k+1)+y].add(c);}return R;
}
function dp(B,up,down,k,t,x){
 const size=3*(k+1), idx=(z,r)=>z*(k+1)+r;
 let row=Array(size).fill(null);
 for(let i=0;i<B.length;i++){
  const next=Array(size).fill(null);
  const push=(z,x,p,q)=>{
   const [y,c]=step(k,t,x,z),j=idx(z,y),old=next[j];
   next[j]=old?[Math.min(old[0],p+c),Math.max(old[1],q+c)]:[p+c,q+c];
  };
  for(let z=B[i][0];z<=B[i][1];z++){
   if(i===0){push(z,x,0,0);continue;}
   for(let w=0;w<=2;w++)if(z-w<=up[i-1]&&w-z<=down[i-1])
    for(let y=0;y<=k;y++)if(row[idx(w,y)])push(z,y,...row[idx(w,y)]);
  }
  row=next;
 }
 return row;
}
const O={families:0,feasible:0,checks:0,feasibleSlices:0,extremalProfilesFail:0,
  noncontiguousEquality:{cells:[[0,2,0],[2,2,2]],threshold:1,k:1,attainableCounts:[2,0]}};
for(const n of [3,4]){
 const seq=grid(n,[0,1,2]), boxes=grid(n,B), rates=grid(2*n-2,[0,1]).filter((_,i)=>n===3||i%7===0);
 for(const R of rates){
  const a=R.slice(0,n-1),b=R.slice(n-1);
  const reachable=seq.filter(w=>a.every((v,i)=>w[i+1]-w[i]<=v&&w[i]-w[i+1]<=b[i]));
  for(const I of boxes){
   const F=reachable.filter(w=>I.every(([l,u],i)=>l<=w[i]&&w[i]<=u));O.families++;
   if(F.length)O.feasible++;
   const low=I.map((_,i)=>Math.min(...F.map(w=>w[i]))),high=I.map((_,i)=>Math.max(...F.map(w=>w[i])));
   for(const k of [1,2,3])for(const t of [1,2])for(let x=0;x<=k;x++){
    const sets=oracleSet(F,k,t,x), pred=dp(I,a,b,k,t,x);
    const all=new Set();
    for(let i=0;i<sets.length;i++){
     const z=[...sets[i]],range=z.length?[Math.min(...z),Math.max(...z)]:null;
     if(JSON.stringify(range)!==JSON.stringify(pred[i]))throw Error('DP');
     if(range&&range[1]-range[0]+1!==z.length)throw Error('gap');
     O.checks++;if(range)O.feasibleSlices++;for(const v of z)all.add(v);
    }
    if(all.size){
     if(Math.max(...all)-Math.min(...all)+1!==all.size)throw Error('total gap');
     const ext=[scan(k,t,x,low)[1],scan(k,t,x,high)[1]];
     if(Math.min(...all)<Math.min(...ext)||Math.max(...all)>Math.max(...ext))O.extremalProfilesFail++;
    }
   }
  }
 }
}
console.log(JSON.stringify(O,null,2));
