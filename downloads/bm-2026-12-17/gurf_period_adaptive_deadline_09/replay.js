'use strict';
function costs(p,q,N){
 const sig=n=>Array.from({length:(1<<n)-2},(_,i)=>i+1);
 const P=sig(p),Q=sig(q),W=P.concat(Q);
 const base=(1n<<BigInt(P.length))-1n, start=(1n<<BigInt(W.length))-1n, other=start^base;
 const masks=Array.from({length:N},(_,t)=>W.reduce((z,v,i)=>z|((v>>(t%(i<P.length?p:q))&1)?1n<<BigInt(i):0n),0n));
 const T=(a,b)=>Boolean((a&base)&&(a&other));
 const mem=new Map(), dec=new Map();
 function best(w,i){
  if(!T(w))return 0;
  const key=w+':'+i;
  if(mem.has(key))return mem.get(key);
  let opt=Infinity, choice=-1;
  for(let t=i;t<N;t++){
   const z=w&masks[t];if(!z||z===w)continue;
   const k=1+Math.max(best(z,t+1),best(w^z,t+1));
   if(k<opt){opt=k;choice=t;}
  }
  mem.set(key,opt);dec.set(key,choice);return opt;
 }
 const adaptive=best(start,0);
 // Independent small oracle: enumerate all chronological decision trees with depth cap.
 function doable(pw,qw,i,b){
  if(!pw.length||!qw.length)return true;
  if(!b)return false;
  for(let t=i;t<N;t++){
   const bits=(f,n)=>+(f>>(t%n)&1);
   if([0,1].every(y=>doable(pw.filter(f=>bits(f,p)===y),qw.filter(f=>bits(f,q)===y),t+1,b-1)))return true;
  }
  return false;
 }
 if(N<=10){
  const budget=Number.isFinite(adaptive)?adaptive:N;
  if(doable(P,Q,0,budget)!==Number.isFinite(adaptive)|| (Number.isFinite(adaptive)&&doable(P,Q,0,budget-1)))
   throw Error('adaptive oracle');
 }
 function side(a,b){
  const v=Array(b).fill(0);for(let t=0;t<N;t++)v[t%b]|=1<<(t%a);
  let min=Infinity;
  for(let m=1;m<1<<b;m++){
   const H=v.filter((_,i)=>m>>i&1);
   if(!H[0])continue;
   let w=H[0], prev=-1;
   while(w!==prev){prev=w;H.forEach(s=>{if(s&w)w|=s;});}
   if(w===(1<<a)-1)min=Math.min(min,a+H.length-1);
  }
  return min;
 }
 const fixed=Math.min(side(p,q),side(q,p));
 if(adaptive>fixed)throw Error('fixed dominance');
 function tree(w,i){
   if(!T(w))return (w&base)?p:q;
   const t=dec.get(w+':'+i);if(t===-1||t===undefined)throw Error('unresolved tree');
   const z=w&masks[t];return {time:t,zero:tree(w^z,t+1),one:tree(z,t+1)};
 }
 return {p,q,N,adaptive:Number.isFinite(adaptive)?adaptive:null,fixed:Number.isFinite(fixed)?fixed:null,
          states:mem.size,witness:adaptive<fixed?tree(start,0):null};
}
const out=[];
for(const [p,q,limit] of [[2,3,6],[2,5,10],[3,5,15],[3,7,18],[5,7,18]]){
 const rows=[];for(let N=1;N<=limit;N++)rows.push(costs(p,q,N));
 out.push({p,q,limit,rows:rows.map(x=>[x.N,x.adaptive,x.fixed,x.states]),firstStrict:rows.find(x=>x.witness)||null});
}
console.log(JSON.stringify(out,null,2));
