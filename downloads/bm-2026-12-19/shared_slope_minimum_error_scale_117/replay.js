"use strict";
// Exact integer/rational fixtures; all positions, centers and radii are small.
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function opt(rows){
  const lo=[],hi=[]; let best=[0,1],ids=[];
  function raise(n,d,w){
    if(n<=0)return true;
    if(!d){ids=w;return false;}
    if(cmp([n,d],best)>0){best=[n,d];ids=w;}
    return true;
  }
  for(let i=0;i<rows.length;i++) for(let j=i+1;j<rows.length;j++){
    let a=rows[i],b=rows[j];if(a.g!==b.g)continue;
    if(a.x>b.x)[a,b]=[b,a];
    const w=[i,j],d=b.x-a.x,v=b.y-a.y,R=b.r+a.r;
    if(!d){
      if(!raise(Math.abs(v),R,w))return {t:null,ids};
    }else{
      lo.push({d,v,R,w});hi.push({d,v,R,w});
    }
  }
  for(const a of lo)for(const b of hi){
    const w=[...new Set([...a.w,...b.w])];
    if(!raise(a.v*b.d-b.v*a.d,a.R*b.d+b.R*a.d,w))return {t:null,ids};
  }
  return {t:best,ids};
}
function at(rows,[p,q]){
  const lines=rows.map(r=>({...r,L:r.y*q-r.r*p,U:r.y*q+r.r*p}));
  const slopes=[[0,1]], groups=[...new Set(lines.map(r=>r.g))];
  for(const a of lines)for(const b of lines)if(a.x<b.x)
    for(const u of [a.L,a.U])for(const v of [b.L,b.U])slopes.push([v-u,b.x-a.x]);
  return slopes.some(([s,d])=>groups.every(g=>{
    let L=-Infinity,U=Infinity;
    for(const a of lines)if(a.g===g){L=Math.max(L,a.L*d-s*a.x);U=Math.min(U,a.U*d-s*a.x);}
    return L<=U;
  }));
}
const opts=[[-1,0],[-1,1],[0,0],[0,2],[1,0],[1,1]];
const shapes=[[0,1,2,0,1,2],[0,0,2,0,1,3],[0,2,5,0,3,8]];
// Max denominator is 4*8+4*8=64. Distinct reduced fractions
// with denominators <=64 differ by at least 1/4096.
const K=8192;
let tests=0,zero=0,positive=0,impossible=0,witnessChecks=0,belowChecks=0;
const counted={2:0,3:0,4:0};
for(const xs of shapes)for(let c=0;c<opts.length**xs.length;c++){
  let v=c;
  const rows=xs.map((x,i)=>{const [y,r]=opts[v%opts.length];v=Math.floor(v/opts.length);return {x,y,r,g:i<3?0:1};});
  const z=opt(rows);tests++;
  const witness=z.ids.map(i=>rows[i]);
  if(!z.t){
    impossible++;
    if(at(rows.filter(r=>!r.r),[0,1])||at(witness.filter(r=>!r.r),[0,1])) throw Error("rigid constraints");
    witnessChecks++;
  }else{
    if(!at(rows,z.t))throw Error("not feasible at answer");
    const [p,q]=z.t;
    if(!p)zero++;
    else {
      positive++;belowChecks++;
      const below=[p*K-q,q*K];
      if(at(rows,below)||at(witness,below))throw Error("not sharp");
      witnessChecks++;
    }
  }
  if(z.ids.length)counted[z.ids.length]++;
}
const sharp=[{x:0,y:0,r:1,g:0},{x:1,y:0,r:1,g:0},{x:0,y:0,r:1,g:1},{x:1,y:1,r:1,g:1}];
const example=opt(sharp), omitted=sharp.map((_,j)=>opt(sharp.filter((_,i)=>i!==j)).t);
if(cmp(example.t,[1,4])||!omitted.every(q=>cmp(q,[0,1])===0))throw Error("four required");
console.log(JSON.stringify({tests,zero,positive,impossible,witnessChecks,belowChecks,counted,example,omitted}));
