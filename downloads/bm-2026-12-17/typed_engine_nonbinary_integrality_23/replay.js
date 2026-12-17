'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const T=[
 [[1,0,1,0,1,0],[0,1,1,0,0,1],[0,1,0,1,1,0],[1,0,0,1,0,1]],
 [[1,1,1,1,0,0],[1,1,0,0,1,1],[0,0,1,1,1,1]],
 Array.from({length:4},()=>[1,1,1])
];
const V=(a,b,c)=>[T[0][b][a],T[1][c][a],T[2][b][c]];
const C=[];for(let a=0;a<6;a++)for(let b=0;b<4;b++)for(let c=0;c<3;c++)if(V(a,b,c).every(Boolean))C.push([a,b,c]);
const keys=([a,b,c])=>['u:'+b+':'+a,'v:'+c+':'+a,'w:'+b+':'+c];
const L=new Map();
C.forEach((x,i)=>{for(const k of keys(x)){if(!L.has(k))L.set(k,[]);L.get(k).push(i)}});
ok(L.size===T.flat(2).reduce((a,b)=>a+b,0));for(const row of L.values())ok(row.length===2);
const G=C.map(()=>[]);for(const [a,b] of L.values()){G[a].push(b);G[b].push(a)}
let seen=new Set(),components=[],cycle=null;
for(let start=0;start<G.length;start++)if(!seen.has(start)){
 const q=[start],color=new Map([[start,0]]),parent=new Map();seen.add(start);let odd=false;
 for(let i=0;i<q.length;i++)for(const j of G[q[i]]){
  const k=q[i];if(!seen.has(j)){seen.add(j);q.push(j);color.set(j,1-color.get(k));parent.set(j,k)}
  else if(color.get(j)===color.get(k)){odd=true;if(!cycle){
   const a=[k],b=[j];while(parent.has(a.at(-1)))a.push(parent.get(a.at(-1)));while(parent.has(b.at(-1)))b.push(parent.get(b.at(-1)));
   while(a.at(-1)===b.at(-1)&&a.length>1&&b.length>1&&a.at(-2)===b.at(-2)){a.pop();b.pop()}
   ok(a.at(-1)===b.at(-1));cycle=[...a,...b.slice(0,-1).reverse()];
  }}
 }
 components.push({size:q.length,odd});
}
ok(cycle.length%2===1&&cycle.every((j,i)=>G[j].includes(cycle[(i+1)%cycle.length])));
function audit(m){
 const fractional=C.map(()=>m);
 for(const row of L.values())ok(row.reduce((s,i)=>s+fractional[i],0)===2*m);
 let visited=0;
 function go(p){
  visited++;
  if(p.length===C.length)return true;
  for(let x=0;x<=m;x++){const q=[...p,x];
   if([...L.values()].every(R=>{const a=R.filter(j=>j<q.length),z=a.reduce((s,j)=>s+q[j],0);return z<=m&&(a.length<2||z===m)})&&go(q))return true;
  }return false;
 }
 const integer=go([]);ok(integer===(m%2===0));
 return {scaledMargins:m,integer,visited};
}
const out={shape:[6,4,3],allowed:C.length,positiveLineConstraints:L.size,components,oddCycle:cycle.map(i=>C[i]),halfMassCount:C.length,totalMass:C.length/2,scaleChecks:[1,2,3,4,5,6,7,8].map(audit)};

// Collapse an axis to two labels and independently construct whole records.
function collapse(axis,mask){
 const dims=[6,4,3],others=[0,1,2].filter(j=>j!==axis),[lo,hi]=others,[r,c]=others.map(j=>dims[j]);
 const U=Array.from({length:r},()=>Array(c).fill(0)),R=Array(r).fill(0),D=Array(c).fill(0);
 for(const x of C){const i=x[lo],j=x[hi];U[i][j]++;if(mask>>x[axis]&1){R[i]++;D[j]++}}
 for(const k of [...R,...D,...U.flat()])ok(k%2===0);
 for(let i=0;i<r;i++){R[i]/=2;for(let j=0;j<c;j++)U[i][j]/=2}
 for(let j=0;j<c;j++)D[j]/=2;
 const n=r+c+2,start=n-2,finish=n-1,Q=Array.from({length:n},()=>Array(n).fill(0));
 R.forEach((x,i)=>Q[start][i]=x);D.forEach((x,j)=>Q[r+j][finish]=x);
 for(let i=0;i<r;i++)for(let j=0;j<c;j++)Q[i][r+j]=U[i][j];
 let got=0;
 for(;;){const prev=Array(n).fill(-1),queue=[start];prev[start]=start;
  for(let k=0;k<queue.length&&prev[finish]<0;k++)for(let j=0;j<n;j++)if(Q[queue[k]][j]>0&&prev[j]<0){prev[j]=queue[k];queue.push(j)}
  if(prev[finish]<0)break;
  for(let j=finish;j!==start;j=prev[j]){Q[prev[j]][j]--;Q[j][prev[j]]++}got++;
 }
 ok(got===R.reduce((a,b)=>a+b,0));
 for(let i=0;i<r;i++)ok(U[i].reduce((z,_,j)=>z+Q[r+j][i],0)===R[i]);
 for(let j=0;j<c;j++)ok(U.reduce((z,_,i)=>z+Q[r+j][i],0)===D[j]);
}
out.binaryCoarsenings=[6,4,3].map((n,j)=>{let z=0;for(let mask=1;mask<(1<<(n-1));mask++){collapse(j,mask);z++}return z});
console.log(JSON.stringify(out,null,2));