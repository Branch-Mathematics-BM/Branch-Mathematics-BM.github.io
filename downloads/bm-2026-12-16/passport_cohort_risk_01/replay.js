"use strict";
const n=12, laws=[];
// Atoms: target, other old-failure within S, good within S,
// old-failure outside S, good outside S. Each is allowed.
for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++)
for(let z=0;z<=n-x-y;z++)for(let w=0;w<=n-x-y-z;w++)
 laws.push({a:x+y+w,s:x+y+z,x});
const out={n,lawCount:laws.length,cases:0,falseFlatTransfers:0,
 tightNontrivial:0,witness:null,capGrid:[]};
for(let a=0;a<=n;a++)for(let b=1;b<=n;b++){
 let X=0,S=1;
 for(const l of laws)if(l.a<=a&&l.s>=b&&l.x*S>X*l.s){X=l.x;S=l.s;}
 const predicted=Math.min(a,b);
 if(X*b!==predicted*S)throw Error("not sharp");
 if(predicted>0&&predicted<b)out.tightNontrivial++;
 if(X*n>a*S){
  out.falseFlatTransfers++;
  out.witness??={oldCap:[a,n],cohortFloor:[b,n],maxConditional:[X,S]};
 }
 out.capGrid.push([a,b,X,S]);out.cases++;
}
console.log(JSON.stringify(out));
