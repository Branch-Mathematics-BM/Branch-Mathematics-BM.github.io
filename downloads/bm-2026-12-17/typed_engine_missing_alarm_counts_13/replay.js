'use strict';
function scan(w,k,x){let c=0;for(const b of w){if(!b)x=0;else if(x<k&&++x===k)c++;}return [x,c];}
function add(t,j,lo,hi){if(t[j]){t[j][0]=Math.min(lo,t[j][0]);t[j][1]=Math.max(hi,t[j][1]);}else t[j]=[lo,hi];}
function blank(k){return Array.from({length:k+1},()=>Array(k+1).fill(null));}
function leaf(b,k){
 const m=blank(k);for(let x=0;x<=k;x++)for(const z of b===2?[0,1]:[b]){
  const [y,c]=scan([z],k,x);add(m[x],y,c,c);
 }
 return m;
}
function compose(a,b,k){
 const t=blank(k);
 for(let x=0;x<=k;x++)for(let y=0;y<=k;y++)if(a[x][y])for(let z=0;z<=k;z++)if(b[y][z]){
  const [al,ah]=a[x][y],[bl,bh]=b[y][z];add(t[x],z,al+bl,ah+bh);
 }
 return t;
}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const O={fixtures:0,endpointCells:0,feasibleCells:0,splitChecks:0,fillBothFailForSomeIncoming:0,
 maxWitness:null,minWitness:null,maxWitnessK2:null,minWitnessK2:null};
for(let k=1;k<=5;k++)for(let n=0;n<=7;n++)for(let i=0;i<3**n;i++){
 const w=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3);
 const completions=[[]];
 for(const v of w){const old=completions.splice(0);for(const o of old)for(const b of v===2?[0,1]:[v])completions.push(o.concat(b));}
 const L=[blank(k)],R=Array(n+1);
 for(let x=0;x<=k;x++)L[0][x][x]=[0,0];R[n]=L[0];
 for(let j=0;j<n;j++)L[j+1]=compose(L[j],leaf(w[j],k),k);
 for(let j=n-1;j>=0;j--)R[j]=compose(leaf(w[j],k),R[j+1],k);
 O.fixtures++;
 for(let x=0;x<=k;x++){
  const sets=Array.from({length:k+1},()=>new Set());
  const all=new Set();
  for(const v of completions){const [y,c]=scan(v,k,x);sets[y].add(c);all.add(c);}
  for(let y=0;y<=k;y++){
   const z=[...sets[y]],ex=z.length?[Math.min(...z),Math.max(...z)]:null;
   if(ex&&z.length!==ex[1]-ex[0]+1)throw Error('gap');
   if(!eq(ex,L[n][x][y]))throw Error('bound disagreement');O.endpointCells++;if(ex)O.feasibleCells++;
  }
  const lo=Math.min(...all),hi=Math.max(...all);
  if(all.size!==hi-lo+1)throw Error('unconditioned gap');
  const extremes=[0,1].map(z=>scan(w.map(v=>v===2?z:v),k,x)[1]);
  const maxFail=hi>Math.max(...extremes), minFail=lo<Math.min(...extremes);
  if(maxFail||minFail)O.fillBothFailForSomeIncoming++;
  if(maxFail&&!O.maxWitness)O.maxWitness={k,w,x,extremes,lo,hi};
  if(minFail&&!O.minWitness)O.minWitness={k,w,x,extremes,lo,hi};
  if(k===2&&x===0&&maxFail&&!O.maxWitnessK2)O.maxWitnessK2={k,w,x,extremes,lo,hi};
  if(k===2&&x===0&&minFail&&!O.minWitnessK2)O.minWitnessK2={k,w,x,extremes,lo,hi};
 }
 for(let cut=0;cut<=n;cut++){
  if(!eq(compose(L[cut],R[cut],k),L[n]))throw Error('split mismatch');
  O.splitChecks++;
 }
}
console.log(JSON.stringify(O,null,2));
