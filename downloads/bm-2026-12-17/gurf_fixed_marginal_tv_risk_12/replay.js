'use strict';
const cmp=([x,y],[u,v])=>x*v-u*y;
function maximum(a,p,alpha,d,L,U){
 const v=p+2*(alpha-a)-d;
 let best=null;
 for(const q of new Set([L,U,Math.max(L,Math.min(U,v))])){
   const x=Math.min(q,alpha,a+(q-p+d)/2), score=[x,q];
   if(!best||cmp(score,best)>0)best=score;
 }
 return best;
}
const O={queries:0,feasible:0,endpointChecks:0,tighterThanUnpinned:0,
 conditionAtNominalFails:0,strictInteriorOptima:0,interior:null,fixedWitness:null};
for(const n of [8,12,16]){
 for(let a=0;a<=n;a+=2)for(let b=0;a+b<=n;b+=2)for(let c=0;a+b+c<=n;c+=2){
  const p=a+b, alpha=a+c, out=n-p-c;
  for(let d=0;d<=n;d+=2){
   const V=[];
   for(let x=0;x<=alpha;x++)for(let y=0;y<=n-alpha;y++){
    const tv=(Math.abs(x-a)+Math.abs(y-b)+Math.abs(alpha-x-c)+Math.abs(n-alpha-y-out))/2;
    if(tv<=d&&x+y>0)V.push([x,x+y]);
   }
   for(let eta=2;eta<=n;eta+=2){
    O.queries++;const L=Math.max(eta,p-d),U=Math.min(n,p+d);
    const S=V.filter(([,q])=>q>=eta);
    if((L<=U)!==!!S.length)throw Error('scope');
    if(L>U)continue;O.feasible++;
    const max=maximum(a,p,alpha,d,L,U), other=maximum(b,p,n-alpha,d,L,U), min=[other[1]-other[0],other[1]];
    let oldLo=S[0],oldHi=S[0];for(const r of S){if(cmp(r,oldLo)<0)oldLo=r;if(cmp(r,oldHi)>0)oldHi=r;}
    if(cmp(min,oldLo)||cmp(max,oldHi))throw Error(JSON.stringify({n,a,b,c,d,eta,max,min,oldLo,oldHi}));
    const nominal=Math.max(p,eta);
    const prevMax=[Math.min(nominal,a+d),nominal],prevMin=[Math.max(0,nominal-b-d),nominal];
    if(cmp(max,prevMax)<0||cmp(min,prevMin)>0)O.tighterThanUnpinned++;
    const nom=[Math.min(nominal,alpha,a+(nominal-p+d)/2),nominal];
    if(cmp(max,nom)>0)O.conditionAtNominalFails++;
    if(max[1]>L&&max[1]<U){
     O.strictInteriorOptima++;
     if(!O.interior)O.interior={n,a,b,c,d,eta,best:max,range:[L,U]};
    }
    O.endpointChecks+=2;
   }
  }
 }
}
O.fixedWitness={base:[2,2,2,2],mass:4,delta:2,unfixed:[0,1],fixed:[1/4,3/4]};
console.log(JSON.stringify(O,null,2));
