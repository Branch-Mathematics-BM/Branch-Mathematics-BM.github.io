'use strict';
const d=3, N=1<<d, M=N**d;
const par=x=>{let y=0;while(x){y^=1;x&=x-1;}return y;};
const data=Array.from({length:M},(_,m)=>{
 const rows=Array.from({length:d},(_,i)=>(m>>(d*i))&(N-1));
 return {r:Array.from({length:N},(_,x)=>rows.reduce((y,r,i)=>y^((x>>i&1)?r:0),0)),
 c:Array.from({length:N},(_,x)=>rows.reduce((y,r,i)=>y|(par(x&r)<<i),0))};
});
const vec=R=>Array.from({length:N},(_,i)=>i).filter(i=>R>>i&1);
function add(R,x){for(const y of vec(R))R|=1<<(x^y);return R;}
const size=R=>vec(R).length;
const O={pairs:0,xorDifferences:0,strictWidthGaps:0,maxWidthGap:0,lateFirstDistinction:0,widthMatrix:Array.from({length:4},()=>Array(4).fill(0)),examples:[]};
for(let a=0;a<M;a++)for(let b=0;b<M;b++){
 const A=data[a], B=data[b];
 let fi=3;
 for(const X of [A,B]){let r=1;for(let i=1;i<d;i++){r=X.r[r];fi=add(fi,r);}}
 let sw=3;
 for(let i=1;i<d;i++){let nw=sw;for(const r of vec(sw)){nw=add(nw,A.r[r]);nw=add(nw,B.r[r]);}sw=nw;}
 const x=Math.log2(size(fi)), y=Math.log2(size(sw));O.pairs++;O.widthMatrix[x][y]++;
 if(y>x){O.strictWidthGaps++;O.maxWidthGap=Math.max(O.maxWidthGap,y-x);}
 for(let delta=0;delta<N;delta++){
  const fiPred=vec(fi).every(r=>!par(r&delta)),swPred=vec(sw).every(r=>!par(r&delta));
  let fix=true;
  for(const X of [A,B]){let z=delta;for(let t=0;t<=5;t++){if(z&1)fix=false;z=X.c[z];}}
  let set=new Set([delta]), first=null;
  for(let t=0;t<=5;t++){
   if([...set].some(z=>z&1)){first=t;break;}
   set=new Set([...set].flatMap(z=>[A.c[z],B.c[z]]));
  }
  if(fix!==fiPred||(first===null)!==swPred)throw Error(JSON.stringify({a,b,delta,fix,first}));
  O.xorDifferences++;
  if(fix&&first===d-1){O.lateFirstDistinction++;if(O.examples.length<1)O.examples.push({a,b,delta,first,fixedBits:x,switchBits:y});}
 }
}
console.log(JSON.stringify(O,null,2));
