"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full"),ledger=[];
const A=(v,m)=>{if(!v)throw Error(m)},gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const frac=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],str=a=>a[1]===1?String(a[0]):a.join("/");
let seed=408;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
let counts={systems:0,frontierCells:0,walkUpdates:0,splitChecks:0,cycleCalls:0,simpleCycles:0,oracleSubsetThresholds:0,queryChecks:0,certificateChecks:0,strictFrontiers:0,bridgeThresholdImprovements:0};
function receiver(n,rows){
 const H=Math.min(n+1,rows.length),idx=(s,u,v)=>(s*n+u)*n+v,D=Array.from({length:H+1},()=>Array(2*n*n).fill(null));
 for(let s=0;s<2;s++)for(let u=0;u<n;u++)D[0][idx(s,u,u)]={val:0,path:[]};
 for(let j=0;j<H;j++)for(let i=0;i<rows.length;i++){
  let [u,v,b,d]=rows[i];
  for(let s=0;s<2;s++)for(let a=0;a<n;a++)for(const [y,z] of (u===v?[[u,v]]:[[u,v],[v,u]])){
   let prev=D[j][idx(s,a,y)];if(!prev)continue;
   let sg=(s===0?1:-1)*(j%2===0?1:-1),score=prev.val+sg*b-d,k=idx(s,a,z);counts.walkUpdates++;
   if(!D[j+1][k]||score>D[j+1][k].val)D[j+1][k]={val:score,path:prev.path.concat([[i,sg]])};
  }
 }
 let frontier=[{ratio:[0,1],path:[]}];
 for(let h=1;h<=H;h++){
  let best=frontier[h-1];
  function take(num,den,paths){if(num>0&&cmp([num,den],best.ratio)>0)best={ratio:frac(num,den),path:paths.flat()}}
  if(h%2===0)for(let s=0;s<2;s++)for(let u=0;u<n;u++){let R=D[h][idx(s,u,u)];if(R)take(R.val,h,[R.path])}
  for(let a=1;a<h;a+=2)for(let b=1;b<=h-a;b+=2){
   let p=h-a-b;
   for(let s=0;s<2;s++)for(let u=0;u<n;u++)for(let v=0;v<n;v++){
    let X=D[a][idx(s,u,u)],P=D[p][idx(1-s,u,v)],Y=D[b][idx(p%2===0?1-s:s,v,v)];counts.splitChecks++;
    if(X&&P&&Y)take(X.val+2*P.val+Y.val,h+p,[X.path,P.path,Y.path,P.path.slice().reverse()]);
   }
  }
  frontier.push(best);
 }
 return frontier;
}
// Independent oracle: enumerate simple directed cycles in the doubled difference-constraint graph.
// Each arc has base cost w; increasing common slack by t adds t to each cost.
function oracle(n,rows,H){
 const adj=Array.from({length:2*n},()=>[]);
 rows.forEach(([u,v,b,d],i)=>{
  let e=[[2*v+1,2*u,b+d],[2*u+1,2*v,b+d],[2*v,2*u+1,-b+d],[2*u,2*v+1,-b+d]];
  let seen=new Set();for(let [x,y,w] of e){let key=[x,y,w].join(",");if(!seen.has(key)){seen.add(key);adj[x].push([y,w,i])}}
 });
 let best=Array.from({length:H+1},()=>[0,1]);
 for(let root=0;root<2*n;root++){
  function dfs(u,seen,mask,cost,len){
   counts.cycleCalls++;
   for(let [v,w,i] of adj[u]){
    let M=mask|(1<<i),s=cost+w,j=len+1;
    if(v===root){counts.simpleCycles++;if(s>=0)continue;let k=0;for(let x=M;x;x>>>=1)k+=x&1;
     if(k<=H&&cmp([-s,j],best[k])>0)best[k]=frac(-s,j);
    }else if(v>root&&!(seen&(1<<v)))dfs(v,seen|(1<<v),M,s,j);
   }
  }
  dfs(root,1<<root,0,0,0);
 }
 for(let h=1;h<=H;h++)if(cmp(best[h-1],best[h])>0)best[h]=best[h-1];
 return best;
}
function feasible(n,rows,t){
 let z=Array(2*n).fill(0),arcs=[];
 for(let [u,v,b,d] of rows){let x=(b+d)*t[1]+t[0],y=(-b+d)*t[1]+t[0];arcs.push([2*v+1,2*u,x],[2*u+1,2*v,x],[2*v,2*u+1,y],[2*u,2*v+1,y])}
 for(let k=0;k<2*n;k++){let changed=false;for(let [u,v,w] of arcs)if(z[v]>z[u]+w){z[v]=z[u]+w;changed=true}if(!changed)return true}return false;
}
function test(n,rows,label){
 counts.systems++;let F=receiver(n,rows),O=oracle(n,rows,F.length-1),positive=0;
 F.forEach(({ratio,path},h)=>{
  counts.frontierCells++;A(cmp(ratio,O[h])===0,"frontier mismatch");
  if(h&&cmp(ratio,F[h-1].ratio)>0){positive++;if(path.length>h)counts.bridgeThresholdImprovements++}
  if(ratio[0]>0){
   let l=Array(rows.length).fill(0),s=Array(n).fill(0),num=0,den=0,ids=[];
   for(let [i,sg] of path)l[i]+=sg;
   l.forEach((k,i)=>{if(k){let [u,v,b,d]=rows[i];s[u]+=k;s[v]+=k;num+=k*b-Math.abs(k)*d;den+=Math.abs(k);ids.push(i)}});
   A(s.every(x=>x===0)&&ids.length<=h&&cmp([num,den],ratio)===0,"invalid frontier witness");
   let R=ids.map(i=>rows[i]);A(feasible(n,R,ratio),"boundary fit");
   let below=frac(ratio[0]*100-1,ratio[1]*100);A(!feasible(n,R,below),"below boundary conflict");
   counts.certificateChecks+=2;
  }
 });
 if(positive>1)counts.strictFrontiers++;
 // For each exact frontier knot and a point immediately below it, compare smallest contradictory size
 // with ordinary exhaustive subset feasibility at the exact rational slack.
 const queries=[[0,1]];
 for(const {ratio} of F)if(ratio[0]>0){queries.push(ratio,frac(ratio[0]*100-1,ratio[1]*100))}
 let seen=new Set();
 for(let t of queries){let key=str(t);if(seen.has(key)||t[0]<0)continue;seen.add(key);
  let ans=F.findIndex(x=>cmp(x.ratio,t)>0), actual=-1;
  if(!feasible(n,rows,t)){
   let best=rows.length+1;
   for(let mask=1;mask<(1<<rows.length);mask++){
    let R=rows.filter((_,i)=>(mask>>i)&1);if(R.length>=best)continue;counts.oracleSubsetThresholds++;if(!feasible(n,R,t))best=R.length;
   }actual=best;
  }
  A(ans===actual,"threshold query mismatch");counts.queryChecks++;
 }
 const rec={label,n,rows,frontier:F.map(x=>({criticalSlack:str(x.ratio),walk:x.path}))};if(full)ledger.push(rec);return rec;
}
const types=[[0,0],[1,1],[2,2],[0,1],[0,2],[1,2]];
for(let code=0;code<4096;code++){
 let a=code,rows=[];for(let [u,v] of types){let d=a%4;a=Math.floor(a/4);if(d)rows.push([u,v,d-2,0])}test(3,rows,"exhaustive");
}
for(let j=0;j<600;j++){
 let n=1+rnd(5),m=1+rnd(9),rows=Array.from({length:m},()=>[rnd(n),rnd(n),rnd(17)-8,rnd(4)]);test(n,rows,"seeded");
}
let example=test(3,[[0,0,0,0],[0,0,2,0],[1,1,0,0],[2,2,0,0],[1,2,6,0]],"frontierExample");
A(example.frontier[2].criticalSlack==="1"&&example.frontier[3].criticalSlack==="3","example");
console.log(JSON.stringify({run:408,seed:408,counts,example,scope:"Unrestricted real pair-sum constraints with fixed row-specific baseline tolerances plus a single common nonnegative slack. Exact integer/rational synthetic replay, not arbitrary nonlinear constraints.",...(full?{ledger}:{})},null,2));
