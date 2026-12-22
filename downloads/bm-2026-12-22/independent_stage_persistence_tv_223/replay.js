function opt(pi){
 const caps=pi.map(Math.sqrt).sort((a,b)=>b-a);
 let left=1,q=[];
 for(const c of caps){const z=Math.min(c,left);q.push(z);left-=z;}
 return {q,overlap:q.reduce((s,z)=>s+z*z,0)};
}
function grid(n,d){
 const R=[];
 function f(x,left){if(x.length===n-1){R.push([...x,left].map(v=>v/d));return;}
 for(let k=0;k<=left;k++)f([...x,k],left-k);}
 f([],d);return R;
}
const overlap=(pi,a,b)=>pi.reduce((s,x,i)=>s+Math.min(x,a[i]*b[i]),0);
let laws=0,pairs=0,strictVsMarginal=0,largestGap=0;
for(const [n,d,td] of [[2,20,13],[3,13,9],[4,8,7],[5,5,5]]){
 const G=grid(n,d);
 for(const pi of grid(n,td)){
  const sort=[...pi].sort((a,b)=>b-a),x=opt(pi);
  if(Math.abs(x.q.reduce((s,z)=>s+z,0)-1)>1e-10||Math.abs(x.overlap-overlap(sort,x.q,x.q))>1e-10)throw Error("witness");
  let g=0;
  for(const a of G)for(const b of G){g=Math.max(g,overlap(pi,a,b));pairs++;}
  if(g>x.overlap+1e-10)throw Error("lower bound violated");
  if(x.overlap>overlap(pi,pi,pi)+1e-10)strictVsMarginal++;
  largestGap=Math.max(largestGap,x.overlap-g);laws++;
 }
}
const controls=[2,4,10,100,101].map(n=>({n,tv:1-opt(Array(n).fill(1/n)).overlap,matchingMarginalsTV:1-1/n}));
console.log(JSON.stringify({laws,pairs,strictVsMarginal,largestGridGap:largestGap,controls},null,2));
