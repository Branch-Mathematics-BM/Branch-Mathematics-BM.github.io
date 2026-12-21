"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const det=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function inside(a,b,c,p){
 const z=[det(a,b,p),det(b,c,p),det(c,a,p)];return z.every(x=>x>=0)||z.every(x=>x<=0);
}
const rows=[];
for(let D=3;D<=10;D++){
 const grid=Array.from({length:(D+1)**2},(_,i)=>[Math.floor(i/(D+1)),i%(D+1)]);
 const proof=[ [0,1],[1,0],[D,D-1],[D-1,D] ], three=[[1,0],[0,1],[1,1]];
 let triangles=0,maxTwiceArea=0,forbidden=0,threeCovers=0,cornerChecks=0;
 for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++)for(let k=j+1;k<grid.length;k++){
  const a=grid[i],b=grid[j],c=grid[k],d=Math.abs(det(a,b,c));
  if(!d)continue;triangles++;maxTwiceArea=Math.max(maxTwiceArea,d);
  forbidden+=Number(proof.every(p=>inside(a,b,c,p)));
  threeCovers+=Number(three.every(p=>inside(a,b,c,p)));
 }
 assert(maxTwiceArea===D*D&&forbidden===0&&threeCovers>0&&det(...three)!==0);
 for(const [x,y] of grid){
  const q=[(D-x)*(D-y),x*(D-y),(D-x)*y,x*y];
  assert(q.every(p=>p>=0)&&q.reduce((a,b)=>a+b,0)===D*D&&(q[1]+q[3])===x*D&&(q[2]+q[3])===y*D);
  cornerChecks++;
 }
 const boxTwiceArea=Math.abs(proof.reduce((t,p,i)=>{const q=proof[(i+1)%4];return t+p[0]*q[1]-p[1]*q[0];},0));
 assert(boxTwiceArea===4*(D-1));
 rows.push({D,proof,twiceAreaNumerator:boxTwiceArea,twiceAreaDenominator:D*D,triangles,forbidden,threeCovers,cornerChecks});
}
const exampleN=32, examples=[
 {name:"one",points:[[3,5],[3,5]],denominator:exampleN,minimum:1},
 {name:"two",points:Array.from({length:exampleN+1},(_,i)=>[i,i]),denominator:exampleN,minimum:2},
 {name:"three",points:[[1,0],[0,1],[1,1]],denominator:exampleN,minimum:3},
 {name:"four",points:[[0,1],[1,0],[exampleN,exampleN-1],[exampleN-1,exampleN]],denominator:exampleN,minimum:4}
];
console.log(JSON.stringify({rows,examples,totalTriangles:rows.reduce((t,r)=>t+r.triangles,0),totalCornerChecks:rows.reduce((t,r)=>t+r.cornerChecks,0)},null,2));
