'use strict';
const D=5;
function starts(word,n,k){
  // Independent batch oracle: find maximal strings of ones.
  const bits=word.toString(2).padStart(n,'0');
  return (bits.match(/1+/g)||[]).filter(s=>s.length>=k).length;
}
function enumerate(rows,k,target,adaptive){
  const n=rows.length, nodes=adaptive?(1<<n)-1:n;
  const good=Array.from({length:1<<n},(_,w)=>starts(w,n,k)===target);
  let mn=Infinity,mx=-1,checks=0,best;
  for(let p=0;p<(1<<nodes);p++){
    let sum=0;
    for(let w=0;w<(1<<n);w++)if(good[w]){
      let prod=1,h=0;
      for(let t=0;t<n;t++){
        const b=(w>>(n-t-1))&1, q=rows[t][(p>>(adaptive?h:t))&1];
        prod*=b?q:D-q; h=2*h+1+b;
      }
      sum+=prod;
    }
    mn=Math.min(mn,sum);if(sum>mx){mx=sum;best=p;}
    checks++;
  }
  return {mn,mx,checks,best};
}
function dp(rows,k,target){
  const n=rows.length,memo=new Map();
  function go(t,r,c){
    if(t===n)return [+(c===target),+(c===target)];
    const key=[t,r,c].join();
    if(memo.has(key))return memo.get(key);
    const z=go(t+1,0,c),p=go(t+1,Math.min(k,r+1),Math.min(target+1,c+(r===k-1)));
    const a=rows[t].map(q=>(D-q)*z[0]+q*p[0]),b=rows[t].map(q=>(D-q)*z[1]+q*p[1]);
    const res=[Math.min(...a),Math.max(...b)];
    memo.set(key,res);return res;
  }
  return go(0,0,0);
}
let seed=61491, policyChecks=0, fixedChecks=0, fixtures=0, upperGap=0, lowerGap=0, largest=null;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%6;
function trial(rows,k,target){
  const aa=enumerate(rows,k,target,true),oo=enumerate(rows,k,target,false), v=dp(rows,k,target), den=D**rows.length;
  if(v[0]!==aa.mn||v[1]!==aa.mx||aa.mn>oo.mn||aa.mx<oo.mx)throw Error('bound');
  policyChecks+=aa.checks;fixedChecks+=oo.checks;fixtures++;
  if(aa.mx>oo.mx)upperGap++;
  if(aa.mn<oo.mn)lowerGap++;
  const gap=(aa.mx-oo.mx)/den;
  if(!largest||gap>largest.upperGap)largest={rows,k,target,den,fixed:[oo.mn,oo.mx],adaptive:[aa.mn,aa.mx],upperGap:gap,bestAdaptiveTreeMask:aa.best,bestFixedMask:oo.best};
  return {fixed:[oo.mn,oo.mx],adaptive:[aa.mn,aa.mx],den,bestAdaptiveTreeMask:aa.best};
}
const fixture=trial([[1,4],[1,4],[1,4]],1,1);
for(let i=0;i<300;i++){
 const n=i<264?3:4, k=1+i%2;
 const rows=Array.from({length:n},()=>[rand(),rand()].sort((a,b)=>a-b));
 trial(rows,k,i%3);
}
console.log(JSON.stringify({fixtures,policyChecks,fixedChecks,upperGap,lowerGap,fixture,largest},null,2));
