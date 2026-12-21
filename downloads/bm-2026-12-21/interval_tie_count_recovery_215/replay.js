let seed=215;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
const pc=m=>{let a=0;while(m){m&=m-1;a++;}return a;};
function split(a,b){const common=a&b;let d=a^b,x=common,y=common,j=0;
 while(d){const p=d&-d;d^=p;if(j++%2)y|=p;else x|=p;}return [x,y];
}
function recover(a,b,t){
 let steps=0;
 while(pc(a)<t&&t<pc(b)){
  const [x,y]=split(a,b);steps++;
  if(pc(x)===t)return [x,steps];
  if(pc(y)===t)return [y,steps];
  if(pc(x)<t)a=x;else b=y;
 }
 return [pc(a)===t?a:b,steps];
}
let targets=0,maxSteps=0,maxGap=0,nontrivial=0;
for(let z=0;z<9000;z++){
 const n=3+r(9),w=Array.from({length:n},()=>r(7)-3),pen=r(5)-2;
 const ref=r(1<<n);
 const rs=Array.from({length:r(8)},()=>{let i=r(n),l=1+r(n-i);let b=((1<<l)-1)<<i,v=pc(ref&b);return [b,r(v+1),v+r(l-v+1)];});
 const ok=m=>rs.every(([b,h,u])=>pc(m&b)>=h&&pc(m&b)<=u);
 const cost=m=>w.reduce((v,c,i)=>v+(m>>i&1)*(c+pen),0);
 let val=Infinity, best=new Map();
 for(let m=0;m<1<<n;m++){
  if(!ok(m))continue;
  let c=cost(m);
  if(c<val){val=c;best.clear();}
  if(c===val)best.set(pc(m),m);
 }
 const lo=Math.min(...best.keys()),hi=Math.max(...best.keys());maxGap=Math.max(maxGap,hi-lo);
 for(let t=lo;t<=hi;t++){
  const [m,j]=recover(best.get(lo),best.get(hi),t);
  if(!ok(m)||pc(m)!==t||cost(m)!==val||!best.has(t)||j>Math.ceil(Math.log2(Math.max(1,hi-lo))))throw Error("recovery mismatch");
  targets++;if(j)nontrivial++;maxSteps=Math.max(maxSteps,j);
 }
}
const wide=recover(0,(1<<28)-1,9);
if(pc(wide[0])!==9)throw Error("wide tie case");
console.log(JSON.stringify({contracts:9000,targets,nontrivial,maxSteps,maxGap,wideTie:{sites:28,target:9,rounds:wide[1]}},null,2));
