'use strict';
function dot(a,b){
 let v=0,x=a&b;while(x){v^=1;x&=x-1;}return v;
}
function mv(rows,x){return rows.reduce((y,r,i)=>y|(dot(r,x)<<i),0);}
function tm(rows,x){return rows.reduce((y,r,i)=>y^((x>>i&1)?r:0),0);}
function first(f,x,step,H){
 for(let t=0;t<=H;t++){if(f(x))return t;x=step(x);}
 return -1;
}
const d=3,N=1<<d,M=N**d,H=2*d+1;
const O={edits:0,stateChecks:0,universalSafeEdits:0,instanceSafe:0,firstDifferenceAt:{},latest:0,sharp:null,higherRankWitness:null};
for(let A=0;A<M;A++){
 const rows=Array.from({length:d},(_,i)=>(A>>(d*i))&(N-1));
 for(let u=1;u<N;u++)for(let v=1;v<N;v++){
  const r=first(a=>dot(a,u),1,a=>tm(rows,a),d-1);
  const B=rows.map((w,i)=>w^((u>>i&1)?v:0));
  O.edits++;if(r<0)O.universalSafeEdits++;
  let min=Infinity;
  for(let x=0;x<N;x++){
   const q=first(a=>dot(v,a),x,a=>mv(rows,a),d-1);
   const p=r<0||q<0?-1:r+q+1;
   const actual=first(([a,b])=>(a^b)&1,[x,x],([a,b])=>[mv(rows,a),mv(B,b)],H);
   if(p!==actual)throw Error(JSON.stringify({rows,u,v,x,r,q,p,actual}));
   O.stateChecks++;
   if(p<0)O.instanceSafe++;
   else{
    min=Math.min(min,p);O.firstDifferenceAt[p]=(O.firstDifferenceAt[p]||0)+1;
    if(p>O.latest){O.latest=p;O.sharp={rows,u,v,x,r,q,first:p};}
   }
  }
  if(min!==(r<0?Infinity:r+1))throw Error('universal');
 }
}
{
 const a=[1,2],b=[2,0],x=3;
 const z=first(([u,v])=>(u^v)&1,[x,x],([u,v])=>[mv(a,u),mv(b,v)],4);
 if(z!==2)throw Error('rank two witness');
 O.higherRankWitness={a,b,x,first:z,naiveChannelTime:1};
}
console.log(JSON.stringify(O,null,2));
