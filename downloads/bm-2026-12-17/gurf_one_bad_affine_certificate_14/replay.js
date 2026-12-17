'use strict';
const low=[1,1],high=[4,1];
const frac=(a,b)=>b<0?[-a,-b]:[a,b], cmp=([a,b],[c,d])=>a*d-c*b;
function core(rows,I){
  let lo=low,hi=high,L=[],H=[];
  for(const i of I)for(const j of I){
    const [x,l]=rows[i],[z,,u]=rows[j],a=z-x,b=u-l;
    if(!a){if(b<0)return [i,j];continue}
    const g=frac(b,a);
    if(a<0&&cmp(g,lo)>0){lo=g;L=[i,j]}
    if(a>0&&cmp(g,hi)<0){hi=g;H=[i,j]}
  }
  return cmp(lo,hi)>0?[...new Set([...L,...H])]:null;
}
function smallCore(rows,I){
  let B=core(rows,I);if(!B)return null;
  for(const i of B){const J=B.filter(j=>j!==i);if(core(rows,J))B=J}
  if(B.length>3)throw Error('Helly');
  return B;
}
function reject(rows,I){
  const B=smallCore(rows,I);if(!B)return null;
  const U=new Set(B);
  for(const i of B){
    const C=smallCore(rows,I.filter(j=>j!==i));if(!C)return null;
    for(const j of C)U.add(j);
  }
  return [...U];
}
function certificate(rows,I){
  let U=reject(rows,I);if(!U)return null;
  for(const i of U){const J=U.filter(j=>j!==i);if(reject(rows,J))U=J}
  return U;
}
function depth(rows){
  const lines=rows.flatMap(([x,l,u])=>[[x,l],[x,u]]);
  const gains=[low,high];
  for(const [x,y] of lines)for(const [z,w] of lines)if(x!==z){
    const g=frac(y-w,x-z);if(cmp(g,low)>=0&&cmp(g,high)<=0)gains.push(g)
  }
  let max=0;
  for(const [a,b] of gains){
    const A=rows.map(([x,l,u])=>[b*l-a*x,b*u-a*x]);
    for(const [c] of A){let count=0;for(const [l,u] of A)if(l<=c&&c<=u)count++;max=Math.max(max,count)}
  }
  return max;
}
const out={grid:0,accepted:0,rejectionsBySize:{},sharp:null};
function verify(rows){
  const I=rows.map((_,i)=>i), C=certificate(rows,I);
  if(Boolean(C)!==(depth(rows)<rows.length-1))throw Error('decision mismatch');
  if(C){
    if(C.length>6||depth(C.map(i=>rows[i]))>=C.length-1)throw Error('bad certificate');
    for(const i of C)if(depth(C.filter(j=>i!==j).map(j=>rows[j]))<C.length-2)throw Error('not minimal');
  }
  return C?.length||0;
}
const M=[[0,0],[1,1],[3,3],[-1,1],[0,2],[2,4]];
for(let m=0;m<6**6;m++){
  const rows=Array.from({length:6},(_,i)=>[i,...M[Math.floor(m/6**i)%6]]);
  const k=verify(rows);out.grid++;if(k)out.rejectionsBySize[k]=(out.rejectionsBySize[k]||0)+1;else out.accepted++;
}
const R=[[0,0],[2,4],[20,30],[22,34],[40,100],[42,104]].map(([x,y])=>[x,y-3,y+3]);
out.sharp={rows:R,certificateSize:verify(R),maxConsistent:depth(R),afterEachDeletion:R.map((_,i)=>depth(R.filter((_,j)=>i!==j)))};
console.log(JSON.stringify(out));
