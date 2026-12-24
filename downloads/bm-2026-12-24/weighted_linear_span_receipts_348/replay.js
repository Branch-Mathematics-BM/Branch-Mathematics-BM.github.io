"use strict";
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z};
function basis(rows,d,mask){let B=Array(d).fill(0);for(let i=0;i<rows.length;i++)if(mask>>i&1){let x=rows[i];for(let j=d-1;j>=0&&x;j--)if(x>>j&1){if(B[j])x^=B[j];else{B[j]=x;break}}}return B}
function inSpan(B,x){for(let j=B.length-1;j>=0&&x;j--)if(x>>j&1)x^=B[j];return x===0}
function sameSpan(rows,d,a,b){let A=basis(rows,d,a),B=basis(rows,d,b);return A.every(x=>inSpan(B,x))&&B.every(x=>inSpan(A,x))}
function layering(rows,c,d,B,mask,weighted=true){
 let n=rows.length,left=c.map((w,i)=>mask>>i&1?(weighted?w:1):0),rounds=0,ret=0,blocks=[];
 let cap=weighted?B:Math.floor(B/Math.min(...c.filter((_,i)=>mask>>i&1)));
 if(!Number.isFinite(cap))return {ret,blocks,rounds};
 const order=rows.map((_,i)=>i).sort((i,j)=>weighted?c[j]-c[i]||i-j:i-j);
 while(rounds<=cap){
  let bas=Array(d).fill(0),ids=[];
  for(let i of order)if(left[i]>0){let x=rows[i];for(let j=d-1;j>=0&&x;j--)if(x>>j&1){if(bas[j])x^=bas[j];else{bas[j]=x;ids.push(i);break}}}
  if(!ids.length)break;
  let a=Math.min(cap+1-rounds,...ids.map(i=>left[i]));if(a<1)throw Error("round");
  for(let i of ids){left[i]-=a;ret|=1<<i}
  blocks.push({ids,multiplicity:a});rounds+=a;
 }
 return {ret,blocks,rounds};
}
function dual(rows,c,d,B,full,ret){
 for(let f=1;f<1<<d;f++){let a=0,b=0;
  for(let i=0;i<rows.length;i++)if(pop(f&rows[i])%2){if(full>>i&1)a+=c[i];if(ret>>i&1)b+=c[i]}
  if(b<Math.min(B+1,a))return false;
 }return true
}
function mass(c,m){return c.reduce((s,x,i)=>s+((m>>i&1)?x:0),0)}
function brute(rows,c,d,B,full,ret){for(let z=full;;z=(z-1)&full){if(mass(c,z)<=B&&!sameSpan(rows,d,full&~z,ret&~z))return false;if(!z)break}return true}
function minReceipt(rows,c,d,B,full){let best=full;for(let m=full;;m=(m-1)&full){if(pop(m)<pop(best)&&dual(rows,c,d,B,full,m))best=m;if(!m)break}return best}
function inconsistent(rows,d,m){return inSpan(basis(rows,d,m),1<<(d-1))}
let seed=348,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const S={families:0,rows:0,weightedRetained:0,unweightedRetained:0,weightedSmaller:0,weightedLarger:0,weightedBlocks:0,rankChecks:0,consistencyChecks:0,mergeChecks:0,appendChecks:0,dualEquivalenceChecks:0,optimalChecks:0,nonminimum:0,naiveFailures:0,example:null,naiveExample:null,sharpFamilies:0,sharpOmissions:0};
for(let t=0;t<720;t++){
 let n=4+rand(7),d=2+rand(4),rows=Array.from({length:n},()=>rand(1<<d)),c=Array.from({length:n},()=>1+rand(5)),B=rand(9),full=(1<<n)-1;
 let R=layering(rows,c,d,B,full),U=layering(rows,c,d,B,full,false),rank=basis(rows,d,full).filter(Boolean).length;
 if(pop(R.ret)>(B+1)*rank||!dual(rows,c,d,B,full,R.ret)||!dual(rows,c,d,B,full,U.ret))throw Error("receipt");
 S.families++;S.rows+=n;S.weightedRetained+=pop(R.ret);S.unweightedRetained+=pop(U.ret);S.weightedSmaller+=+(pop(R.ret)<pop(U.ret));S.weightedLarger+=+(pop(R.ret)>pop(U.ret));S.weightedBlocks+=R.blocks.length;
 let left=rand(1<<n),right=full^left,merge=layering(rows,c,d,B,layering(rows,c,d,B,left).ret|layering(rows,c,d,B,right).ret).ret;
 let last=1<<(n-1),append=layering(rows,c,d,B,layering(rows,c,d,B,full^last).ret|last).ret;
 let naive=layering(rows,c,d,0,full).ret;
 for(let z=0;z<=full;z++)if(mass(c,z)<=B){
  if(!sameSpan(rows,d,full&~z,R.ret&~z)||!sameSpan(rows,d,full&~z,U.ret&~z))throw Error("span");
  S.rankChecks+=2;
  if(inconsistent(rows,d,full&~z)!==inconsistent(rows,d,R.ret&~z))throw Error("consistency");S.consistencyChecks++;
  if(!sameSpan(rows,d,full&~z,merge&~z))throw Error("merge");S.mergeChecks++;
  if(!sameSpan(rows,d,full&~z,append&~z))throw Error("append");S.appendChecks++;
  if(!sameSpan(rows,d,full&~z,naive&~z)){S.naiveFailures++;if(!S.naiveExample)S.naiveExample={rows,c,d,B,deleted:z,naive,robust:R.ret}}
 }
 if(t<180){
  let M=minReceipt(rows,c,d,B,full);S.optimalChecks++;if(pop(M)>pop(R.ret))throw Error("minimum");
  if(pop(M)<pop(R.ret)){S.nonminimum++;if(!S.example)S.example={rows,c,d,B,greedy:R.ret,blocks:R.blocks,minimum:M}}
  for(let z=0;z<=full;z++){let x=dual(rows,c,d,B,full,z),y=brute(rows,c,d,B,full,z);if(x!==y)throw Error("dual equivalence");S.dualEquivalenceChecks++}
 }else for(let j=0;j<8;j++){let z=rand(1<<n);if(dual(rows,c,d,B,full,z)!==brute(rows,c,d,B,full,z))throw Error("dual sampled");S.dualEquivalenceChecks++}
}
for(let d=1;d<=4;d++)for(let B=0;B<=3;B++)for(let w=1;w<=3;w++){
 let copies=Math.floor(B/w)+1,rows=[],c=[];for(let j=0;j<d;j++)for(let q=0;q<copies;q++){rows.push(1<<j);c.push(w)}
 let full=(1<<rows.length)-1,R=layering(rows,c,d,B,full);
 if(R.ret!==full)throw Error("sharp");
 for(let i=0;i<rows.length;i++){if(dual(rows,c,d,B,full,full^(1<<i)))throw Error("sharp omission");S.sharpOmissions++}S.sharpFamilies++;
}
console.log(JSON.stringify(S,null,2));
