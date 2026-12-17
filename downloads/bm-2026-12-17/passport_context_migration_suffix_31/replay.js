'use strict';
const V=Array.from({length:25},(_,i)=>[Math.floor(i/5),i%5]);
const dist=(a,b)=>Math.min(Math.abs(a-b),5-Math.abs(a-b));
const G=V.map(([x,y],i)=>V.flatMap(([a,b],j)=>i!==j&&dist(x,a)<=1&&dist(y,b)<=1?[j]:[]));
const Q=Array.from({length:5},(_,i)=>{const j=(i+1)%5;return [i*5+i,i*5+j,j*5+i,j*5+j];});
const O={oldPlans:0,bySuffix:{},exactExtensionChecks:0,oldOnlyBounds:{},witnesses:{}};
function solve(old,B,oldOnly){
 const code=Array(25).fill(-1), K=4*B,F=(1<<K)-1;
 const allowed=old.map(p=>p<0?(oldOnly?0:F):((1<<B)-1)<<(p*B));
 const live=allowed.map((z,i)=>z?i:-1).filter(i=>i>=0);
 function go(){
  let who=-1,best=K+1,opts=0;
  for(const u of live)if(code[u]<0){
   let o=allowed[u];for(const v of G[u])if(code[v]>=0)o&=~(1<<code[v]);
   if(!o)return false;
   let n=0,t=o;while(t){t&=t-1;n++;}
   if(n<best){who=u;opts=o;best=n;}
  }
  if(who<0)return true;
  while(opts){const q=opts&-opts;opts^=q;code[who]=31-Math.clz32(q);if(go())return true;code[who]=-1;}
  return false;
 }
 return go()?code:null;
}
function plan(diag){
 const t=Array(25).fill(-1);
 diag.forEach((x,i)=>t[i*6]=x);
 for(let s=0;s<32;s++){
  for(let j=0;j<5;j++){
   const [a,u,v,b]=Q[j],free=[0,1,2,3].filter(x=>x!==t[a]&&x!==t[b]);
   t[u]=free[s>>j&1];t[v]=free[1-(s>>j&1)];
  }
  O.oldPlans++;
  for(const C of Q)if(new Set(C.map(u=>t[u])).size!==4)throw Error('old plan');
  let B0=1;while(!solve(t,B0,true))B0++;
  O.oldOnlyBounds[B0]=(O.oldOnlyBounds[B0]||0)+1;
  let B=B0,code=null;
  while(!(code=solve(t,B,false)))B++;
  O.exactExtensionChecks++;
  for(let u=0;u<25;u++){
   if(t[u]>=0&&Math.floor(code[u]/B)!==t[u])throw Error('prefix');
   for(const v of G[u])if(code[u]===code[v])throw Error('conflict');
  }
  if(!O.witnesses[B])O.witnesses[B]={old:t.slice(),combined:code,oldOnly:B0};
  O.bySuffix[B]=(O.bySuffix[B]||0)+1;
 }
}
function rec(diag){
 if(diag.length===5){if(diag[4]!==diag[0])plan(diag);return;}
 for(let x=0;x<4;x++)if(x!==diag.at(-1))rec(diag.concat(x));
}
rec([]);
console.log(JSON.stringify(O,null,2));
