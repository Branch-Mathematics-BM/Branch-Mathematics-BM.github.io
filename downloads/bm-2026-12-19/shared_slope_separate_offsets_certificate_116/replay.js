"use strict";
// Synthetic exact rational calibration audit. No external inputs.
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function certify(rows){
  let low=null,high=null;
  for(let i=0;i<rows.length;i++) for(let j=i+1;j<rows.length;j++){
    let a=rows[i],b=rows[j]; if(a.g!==b.g) continue;
    if(a.x>b.x) [a,b]=[b,a];
    if(a.x===b.x){
      if(Math.max(a.l,b.l)>Math.min(a.u,b.u)) return {ok:false,ids:[i,j]};
      continue;
    }
    const d=b.x-a.x,lo=[b.l-a.u,d],hi=[b.u-a.l,d];
    if(!low||cmp(lo,low.q)>0) low={q:lo,ids:[i,j]};
    if(!high||cmp(hi,high.q)<0) high={q:hi,ids:[i,j]};
  }
  if(low&&high&&cmp(low.q,high.q)>0) return {ok:false,ids:[...new Set([...low.ids,...high.ids])]};
  return {ok:true,low:low?.q??null,high:high?.q??null};
}
function brute(rows){
  const g=[...new Set(rows.map(r=>r.g))], points=[[0,1]];
  // Overpartition the line at every intersection of any two endpoint
  // functions, including across groups. Check every cell and breakpoint.
  for(const a of rows) for(const b of rows) if(a.x<b.x)
    for(const p of [a.l,a.u]) for(const q of [b.l,b.u]) points.push([q-p,b.x-a.x]);
  points.sort(cmp);
  const candidates=[...points,[points[0][0]-points[0][1],points[0][1]]];
  for(let i=1;i<points.length;i++){
    const [p,q]=points[i-1], [r,s]=points[i];
    if(p*s!==r*q) candidates.push([p*s+r*q,2*q*s]);
  }
  const [p,q]=points.at(-1); candidates.push([p+q,q]);
  return candidates.some(([n,d])=>g.every(k=>{
    let L=-Infinity,U=Infinity;
    for(const r of rows) if(r.g===k){
      L=Math.max(L,r.l*d-n*r.x); U=Math.min(U,r.u*d-n*r.x);
    }
    return L<=U;
  }));
}
const layouts=[[0,1,2,0,1,2],[0,0,1,1,1,2],[0,2,5,0,3,8]];
const opts=[[-1,-1],[-1,0],[-1,1],[0,0],[0,1],[1,1]];
let tests=0, feasible=0, certificateSizes={2:0,3:0,4:0}, checks=0;
for(const xs of layouts) for(let c=0;c<opts.length**xs.length;c++){
  let v=c; const rows=xs.map((x,i)=>{
    const [l,u]=opts[v%opts.length]; v=Math.floor(v/opts.length);return {g:i<3?0:1,x,l,u};
  });
  const z=certify(rows);tests++;
  if(z.ok!==brute(rows)) throw Error("feasibility");
  if(z.ok){feasible++;continue;}
  certificateSizes[z.ids.length]++;checks++;
  if(brute(z.ids.map(i=>rows[i]))) throw Error("invalid witness");
}
const sharp=[
  {g:0,x:0,l:0,u:0},{g:0,x:1,l:0,u:0},
  {g:1,x:0,l:0,u:0},{g:1,x:1,l:1,u:1}
];
const sharpAll=brute(sharp), sharpOmit=sharp.map((_,j)=>brute(sharp.filter((_,i)=>i!==j)));
if(sharpAll||!sharpOmit.every(Boolean)) throw Error("sharpness");
console.log(JSON.stringify({tests,feasible,infeasible:tests-feasible,certificateSizes,checks,sharp,sharpAll,sharpOmit}));
