'use strict';
function pop(n){let c=0;while(n){n&=n-1;c++;}return c;}
function compare(rows,tags,q){
  const dif=[];
  for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)
    if(tags[i]===tags[j]&&rows[i]!==rows[j])dif.push(rows[i]^rows[j]);
  let d=0,g=0,best=q,baseline=q,bestMask=0, extra=0;
  const greedyOrder=[];
  for(let m=0;m<(1<<q);m++){
    const exact=dif.every(x=>x&m);
    // Independent direct decoder: reconstruct the full row by key.
    const D=new Map();
    let good=true;
    for(let i=0;i<rows.length;i++){
      const k=tags[i]*(1<<q)+(rows[i]&m);
      if(D.has(k)&&D.get(k)!==rows[i]){good=false;break;}
      D.set(k,rows[i]);
    }
    if(exact!==good)throw Error('decoder mismatch');
    const c=pop(m);
    if(good)baseline=Math.min(baseline,c);
    if(exact&&(bestMask===0||c<best)){best=c;bestMask=m;if(!m)bestMask=-1;}
    d++;
  }
  if(baseline!==best)throw Error('optimum mismatch');
  const classes=new Map();
  rows.forEach((x,i)=>{if(!classes.has(tags[i]))classes.set(tags[i],new Set());classes.get(tags[i]).add(x);});
  const maxRows=Math.max(...[...classes.values()].map(s=>s.size));
  extra=Math.ceil(Math.log2(maxRows));
  if(extra>best)throw Error('too few bits');
  while(dif.some(x=>!(x&g))){
    let score=-1,jbest=-1;
    for(let j=0;j<q;j++){
      const s=dif.filter(x=>!(x&g)&&(x>>j&1)).length;
      if(s>score){score=s;jbest=j;}
    }
    if(score<=0)throw Error('no cover');
    greedyOrder.push(jbest);g|=1<<jbest;
  }
  return {d,best,bestMask:Math.max(0,bestMask),extra,greedy:pop(g),greedyOrder};
}
let checks=0,fixtures=0,restrictedGap=0,greedyGap=0,firstGreedy=null;
function trial(rows,tags,q){
  const z=compare(rows,tags,q);
  checks+=z.d;fixtures++;
  if(z.best>z.extra)restrictedGap++;
  if(z.greedy>z.best){
    greedyGap++;
    firstGreedy??={rows,tags,q,...z};
  }
}
for(let k=0;k<65536;k++){
  const rows=Array.from({length:4},(_,i)=>(k>>(4*i))&15);
  for(const tags of [[0,0,0,0],[0,0,0,1],[0,0,1,1]])trial(rows,tags,4);
}
let seed=5719;
function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;}
for(let t=0;t<3000;t++){
  const rows=Array.from({length:7},()=>rng()>>>25);
  trial(rows,t%2?[0,0,0,0,0,0,0]:[0,0,0,0,1,1,1],7);
}
const oneHot=[];
for(let n=2;n<=12;n++){
 const z=compare(Array.from({length:n},(_,i)=>1<<i),Array(n).fill(0),n);
 if(z.best!==n-1||z.extra!==Math.ceil(Math.log2(n)))throw Error('one hot');
 checks+=z.d;
 oneHot.push({n,selectedIndicators:z.best,unrestrictedBits:z.extra});
}
console.log(JSON.stringify({fixtures,checks,restrictedGap,greedyGap,firstGreedy,oneHot},null,2));
