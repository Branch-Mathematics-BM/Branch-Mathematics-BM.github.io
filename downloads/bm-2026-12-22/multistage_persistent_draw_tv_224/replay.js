function g(pi,t){
 let m=1;return [...pi].sort((a,b)=>b-a).map(p=>{const c=Math.min(m,p**(1/t));m-=c;return c;});
}
function grid(n,d){
 const R=[];function f(v,q){
  if(v.length===n-1){R.push([...v,q].map(x=>x/d));return;}
  for(let j=0;j<=q;j++)f([...v,j],q-j);
 }f([],d);return R;
}
function over(pi,stages){return pi.reduce((s,x,i)=>s+Math.min(x,stages.reduce((p,q)=>p*q[i],1)),0);}
let checks=0,laws=0,gaps=0;
for(const [n,t,d,e] of [[2,3,9,19],[2,4,7,13],[2,5,5,9],[3,3,5,8],[4,3,3,5],[3,4,3,6]]){
 const G=grid(n,d);
 for(let pi of grid(n,e)){
  pi.sort((a,b)=>b-a);
  const q=g(pi,t),f=q.reduce((s,x)=>s+x**t,0);
  if(Math.abs(f-over(pi,Array(t).fill(q)))>1e-10 || Math.abs(q.reduce((s,x)=>s+x,0)-1)>1e-10)throw Error("attainment");
  if(f>pi.reduce((s,x)=>s+x**t,0)+1e-10)gaps++;
  function test(A){
   if(A.length===t){if(over(pi,A)>f+1e-10)throw Error("proof bound");checks++;return;}
   for(const a of G)test([...A,a]);
  }
  test([]);laws++;
 }
}
const pi=[0.4,0.3,0.2,0.1],n=8;
const samples=[2,3,4,8,16,64,256].map(t=>({
 t,nonuniformTV:1-g(pi,t).reduce((s,x)=>s+x**t,0),
 uniformEightTV:1-g(Array(n).fill(1/n),t).reduce((s,x)=>s+x**t,0),
 uniformEightMarginalLockedTV:1-n**(1-t)
}));
if(samples.some((x,i)=>i&&x.uniformEightTV+1e-10<samples[i-1].uniformEightTV))throw Error("monotonic");
console.log(JSON.stringify({laws,checks,gaps,samples},null,2));
