"use strict";
const V=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function* perm(a){
 if(!a.length){yield [];return;}
 for(const x of a)for(const rest of perm(a.filter(y=>y!==x)))yield [x,...rest];
}
const o={fixtures:0,maskComparisons:0,noFinite:0,zeroDelay:0,byWidth:{}};
for(let n=1;n<=6;n++){
 const W=V(n,i=>i),r=o.byWidth[n]={fixtures:0,noFinite:0,zeroDelay:0};
 for(const p of perm(W))for(let T=1;T<1<<n;T++){
  let cycle=0,memo=new Set();
  for(const i of W)if(!memo.has(i)){
   let j=i,m=0;do{memo.add(j);m|=1<<j;j=p[j];}while(j!==i);
   if((m&T)===m)cycle|=m;
  }
  for(const offset of [0,1,3,8,17]){
   let mask=0;
   for(const i of W){
    let j=i;
    for(let k=0;k<offset;k++)j=p[j];
    let all=true;
    for(let k=0;k<n;k++){all&&=!!(T>>j&1);j=p[j];}
    if(all)mask|=1<<i;
   }
   if(mask!==cycle)throw Error("orbit");
   o.maskComparisons++;
  }
  // Every length has an offline entry point because p^k is a permutation.
  if(!W.some(i=>T>>p[i]&1))throw Error("offline");
  o.fixtures++;r.fixtures++;
  if(cycle){o.zeroDelay++;r.zeroDelay++;}else{o.noFinite++;r.noFinite++;}
 }
}
// Compare two worlds sharing an announced prefix, but requiring opposite starts.
o.parityWitness=[0,1,2,3,7,16,31].map(k=>({
 lookahead:k, firstUnseenExit:[k+1,k+2], requiredStartAtEntry:[k%2,(k+1)%2]
}));
console.log(JSON.stringify(o,null,2));
