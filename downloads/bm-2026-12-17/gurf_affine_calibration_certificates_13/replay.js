'use strict';
const D=[1,1],H=[3,1];
const rat=(a,b)=>b<0?[-a,-b]:[a,b];
const cmp=([a,b],[c,d])=>Math.sign(a*d-c*b);
const ok=b=>{if(!b)throw Error('mismatch')};
function bounds(rows){
 let lo=D,hi=H,L=[],R=[];
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
  const [x,l]=rows[i], [z,,u]=rows[j],d=z-x,e=u-l;
  if(!d){if(e<0)return {reject:[i,j]};continue}
  const g=rat(e,d);
  if(d<0&&cmp(g,lo)>0){lo=g;L=[i,j]}
  if(d>0&&cmp(g,hi)<0){hi=g;R=[i,j]}
 }
 if(cmp(lo,hi)>0)return {reject:[...new Set([...L,...R])].sort((a,b)=>a-b)};
 return {lo,hi};
}
function cert(rows){
 const b=bounds(rows);if(!b.reject)return b;
 let ids=b.reject.slice();
 for(const i of b.reject){const rest=ids.filter(j=>j!==i);if(bounds(rest.map(j=>rows[j])).reject)ids=rest}
 return {ids,first:b.reject.length}
}
function oracle(rows){
 const G=[D,H],lines=rows.flatMap(([x,l,u])=>[[x,l],[x,u]]);
 for(const [x,y] of lines)for(const [z,w] of lines)if(x!==z)G.push(rat(y-w,x-z));
 return G.filter(g=>cmp(g,D)>=0&&cmp(g,H)<=0).some(([a,b])=>{
   let lo=-Infinity,hi=Infinity;for(const [x,l,u] of rows){lo=Math.max(lo,b*l-a*x);hi=Math.min(hi,b*u-a*x)}return lo<=hi
 });
}
function* tuples(n,p=[]){if(!n){yield p;return}for(let v=0;v<8;v++)yield* tuples(n-1,[...p,v])}
const out={fixtures:0,yes:0,certSize:[0,0,0,0],rawFour:0,exampleFourReduced:null,sharp:null};
function check(rows){
 const v=cert(rows);ok(oracle(rows)===!v.ids);
 if(v.ids){ok(v.ids.length<=3);ok(!oracle(v.ids.map(i=>rows[i])));for(const i of v.ids)ok(oracle(v.ids.filter(j=>i!==j).map(j=>rows[j])))}
 else {const [a,b]=v.lo;const t=Math.max(...rows.map(([x,l])=>b*l-a*x));ok(rows.every(([x,l,u])=>b*l<=a*x+t&&a*x+t<=b*u))}
 return v;
}
for(const x of [[0,1,2,3],[0,0,2,3],[1,1,1,1],[-3,0,1,4]])for(const e of tuples(4)){
 const rows=e.map((v,i)=>{let y=v>>1,r=v%2;return [x[i],y-r,y+r]});
 const v=check(rows);out.fixtures++;
 if(v.ids){out.certSize[v.ids.length]++;if(v.first===4){out.rawFour++;out.exampleFourReduced??={rows,...v}}}
 else out.yes++;
}
const rows=[[0,0,0],[1,1,1],[2,4,4]];out.sharp={rows,...check(rows)};
console.log(JSON.stringify(out,null,2));
