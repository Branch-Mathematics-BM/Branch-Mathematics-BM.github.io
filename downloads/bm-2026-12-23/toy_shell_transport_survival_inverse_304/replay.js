// Run 304: exact discrete outward transport and common survival feasibility.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={fixtures:0,shiftContracts:0,lineagePairChecks:0,referenceGridChecks:0,zeroChecks:0,adjacentFalseFeasible:0,positiveOnly:0,zeroOnly:0,zeroAndPositive:0,infeasible:0,multiShiftFixtures:0,examples:[]};
const rat=(a,b=1,d=1)=>({a:BigInt(a),b:BigInt(b),d});
const cmp=(x,y)=>{let a=x.a**BigInt(y.d)*y.b**BigInt(x.d),b=y.a**BigInt(x.d)*x.b**BigInt(y.d);return a<b?-1:a>b?1:0};
const label=x=>({num:String(x.a),den:String(x.b),root:x.d});
function chains(A,s){
 let T=A.length,n=A[0].length,C=[];
 for(let t=0;t<T;t++)for(let j=0;j<n;j++)if(t===0||j<s){
  let a=[];for(let p=t,q=j;p<T&&q<n;p++,q+=s)a.push(A[p][q]);C.push(a);
 }return C;
}
function exact(C,adjacent=false){
 let lo=rat(0),hi=rat(1),ok=true,zero=true;
 for(let a of C){
  for(let j=1;j<a.length;j++)if(a[j][0]>0)zero=false;
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length&&(!adjacent||j===i+1);j++){
   if(!adjacent)S.lineagePairChecks++;
   let [L,U]=a[i],[l,u]=a[j],d=j-i;
   if(l>0){if(U===0)ok=false;else {let q=rat(l,U,d);if(cmp(q,lo)>0)lo=q}}
   if(L>0){if(u===0)ok=false;else {let q=rat(u,L,d);if(cmp(q,hi)<0)hi=q}}
  }
 }
 if(cmp(lo,hi)>0||hi.a===0n)ok=false;
 return {zero,ok,lo,hi};
}
function includes(E,p,q){if(p===0)return E.zero;let z=rat(p,q);return E.ok&&cmp(z,E.lo)>=0&&cmp(z,E.hi)<=0}
function reference(C,p,q){
 // For positive alpha, intersect exact rational intervals for the initial mass.
 if(p===0)return C.every(a=>a.slice(1).every(([L,U])=>L===0));
 for(let a of C){
  let L=0n,Ld=1n,U=null,Ud=1n;
  for(let i=0;i<a.length;i++){
   let den=BigInt(p)**BigInt(i),factor=BigInt(q)**BigInt(i),lo=BigInt(a[i][0])*factor,hi=BigInt(a[i][1])*factor;
   if(lo*Ld>L*den){L=lo;Ld=den}
   if(U===null||hi*Ud<U*den){U=hi;Ud=den}
  }if(L*Ud>U*Ld)return false;
 }return true;
}
function report(E){return {zero:E.zero,positive:E.ok?{lower:label(E.lo),lowerOpen:E.lo.a===0n,upper:label(E.hi)}:null}}
function run(A){
 S.fixtures++;let feasible=0;
 for(let s=0;s<A[0].length;s++){
  S.shiftContracts++;let C=chains(A,s),E=exact(C),F=exact(C,true);
  if(E.zero||E.ok)feasible++;
  if(E.zero&&E.ok)S.zeroAndPositive++;else if(E.zero)S.zeroOnly++;else if(E.ok)S.positiveOnly++;else S.infeasible++;
  if((F.zero||F.ok)&&!(E.zero||E.ok))S.adjacentFalseFeasible++;
  for(let q=1;q<=6;q++)for(let p=0;p<=q;p++){
   assert(includes(E,p,q)===reference(C,p,q),"reference");S.referenceGridChecks++;if(!p)S.zeroChecks++;
  }
 }if(feasible>1)S.multiShiftFixtures++;
}
let boxes=[[0,0],[0,2],[1,1],[1,3],[2,2]];
function gen(a,n){if(!n){run([a.slice(0,2),a.slice(2,4),a.slice(4,6)]);return}for(let b of boxes)gen([...a,b],n-1)}
gen([],6);
let seed=304;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let t=0;t<600;t++){
 let T=2+rnd(4),n=2+rnd(7),A=[];
 for(let i=0;i<T;i++){let a=[];for(let j=0;j<n;j++){let L=rnd(7);a.push([L,L+rnd(5)])}A.push(a)}
 run(A);
}
const point=A=>A.map(a=>a.map(v=>[v,v]));
let A=point([[64,32,16,8],[32,16,8,4],[16,8,4,2]]);
S.examples.push({kind:"exponentialProfileShiftAmbiguity",intervals:A,shifts:Array.from({length:4},(_,s)=>({s,...report(exact(chains(A,s)))}))});
let B=[[[1,1]],[[0,2]],[[2,2]]];
S.examples.push({kind:"neighborOnlyFalseFeasible",intervals:B,allPairs:report(exact(chains(B,0))),adjacentOnly:report(exact(chains(B,0),true))});
console.log(JSON.stringify(S,null,2));
