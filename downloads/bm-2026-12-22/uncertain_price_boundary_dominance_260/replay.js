function price(mask,c){return c.reduce((s,v,i)=>s+(((mask>>i)&1)?v:0),0)}
function diffSets(x,y){return {plus:(y.private&~x.private)|(y.boundary&~x.boundary),minus:x.private&~y.private,witnessU:x.boundary&~y.boundary}}
function robust(x,y,c,d,G){
 const {plus,minus,witnessU}=diffSets(x,y);
 const active=d.map((z,i)=>({i,z})).filter(o=>(plus>>o.i)&1).sort((a,b)=>b.z-a.z||a.i-b.i);
 let left=G,extra=0,z=Array(c.length).fill(0);
 for(const o of active){const v=Math.min(2,left);left-=v;extra+=v*o.z;z[o.i]=v;}
 return {twiceWorst:2*(price(plus,c)-price(minus,c))+extra,witnessU,z,plus,minus};
}
function diff(x,y,U,c,e,z){
 const w=c.map((v,i)=>2*v+e[i]*z[i]);
 return price(y.private|y.boundary|U,w)-price(x.private|x.boundary|U,w);
}
let cases=0,contexts=0,priceContexts=0,nominalFalse=0,boxTooStrict=0,sharpExtra=0,firstNominal=null,firstBox=null;
let seed=260;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<1300;j++){
 const n=2+Math.floor(random()*5),k=1+Math.floor(random()*(n-1)),Pmask=(1<<k)-1,Bmask=((1<<n)-1)^Pmask;
 const c=Array.from({length:n},()=>Math.floor(random()*6)),e=Array.from({length:n},()=>Math.floor(random()*5)),G=Math.floor(random()*(2*n+1));
 const state=()=>({private:Math.floor(random()*(1<<n))&Pmask,boundary:Math.floor(random()*(1<<n))&Bmask,h:1+Math.floor(random()*4)});
 const x=state(),y=state(),S=robust(x,y,c,e,G);
 let worst=-Infinity;
 for(let U=Bmask;;U=(U-1)&Bmask){
  const z=Array(n).fill(0);
  function rec(i,left){if(i===n){worst=Math.max(worst,diff(x,y,U,c,e,z));priceContexts++;return;}for(let v=0;v<=Math.min(2,left);v++){z[i]=v;rec(i+1,left-v);}}
  rec(0,G);contexts++;if(U===0)break;
 }
 if(worst!==S.twiceWorst||diff(x,y,S.witnessU,c,e,S.z)!==worst)throw Error("sharp");
 const nominal=robust(x,y,c,e,0).twiceWorst,box=robust(x,y,c,e,2*n).twiceWorst,ok=y.h<=x.h;
 cases++;
 if(ok&&nominal<=0&&worst>0){nominalFalse++;if(!firstNominal)firstNominal={x,y,c,e,G,nominal,worst,witness:S};}
 if(ok&&worst<=0&&box>0){boxTooStrict++;if(!firstBox)firstBox={x,y,c,e,G,worst,box,witness:S};}
 if(ok&&worst<=0&&!((y.boundary&x.boundary)===y.boundary)){sharpExtra++;}
}
const simpleX={private:1,boundary:0,h:2},simpleY={private:0,boundary:6,h:2},c=[7,2,2],e=[0,2,2];
const example={x:simpleX,y:simpleY,c,e,budgetOne:robust(simpleX,simpleY,c,e,2),independentBox:robust(simpleX,simpleY,c,e,6)};
console.log(JSON.stringify({cases,contexts,priceContexts,nominalFalse,boxTooStrict,sharpExtra,firstNominal,firstBox,example},null,2));
