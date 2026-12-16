
const ck=(p,m)=>{if(!p)throw Error(m)};
const indices=n=>Array.from({length:n},(_,i)=>i);
const triples=indices(27).map(i=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
const roots=indices(8).map(i=>[i&1,i>>1&1,i>>2&1]);
const passports=indices(9).map(i=>[i%3,Math.floor(i/3)]);
const terminals=["bridge1-undefined","bridge2-undefined","receiver-outside","receiver-rejected","accepted"];
const symbol=(a,b,p)=>a===0?0:b===0?1:p[b-1]+2;
// Latent law on three symbols for each bridge conditional on the output of bridge 1.
// Rows are integer counts totaling 3. Symbol 0 is undefined; 1 and 2 are valid.
function rows(xs){return indices(3).map(j=>xs.filter(k=>k===j).length);}
function byKernel(F,G,P){
 const v=[3*F[0],0,0,0,0];
 for(let a=1;a<=2;a++){v[1]+=F[a]*G[a-1][0];for(let b=1;b<=2;b++)v[P[b-1]+2]+=F[a]*G[a-1][b];}
 return v;
}
function byWorlds(f,g0,g1,P){
 const z=[0,0,0,0,0];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const a=f[i],b=a===0?0:(a===1?g0[j]:g1[j]);
 z[symbol(a,b,P)]++;
 }
 return z;
}
function taggedExact(P){return {kind:"exact-deterministic",outcome:terminals[symbol(...P)]};}
function law(F,G,P){return {kind:"model-law",outcomes:terminals,numerators:byKernel(F,G,P),denominator:9};}
function evidence(e){
 // Illustrative predeclared model for zero reports: Bernoulli event p under independent
 // representative windows, perfect detection, fixed n, one predeclared event and cap.
 // cap=1/100 and one-sided alpha=1/20; exact integer comparisons.
 const valid=e.kind==="data"&&e.window==="predeclared"&&e.event==="not-accepted"&&
   e.independent&&e.representative&&e.perfectDetection&&Number.isSafeInteger(e.n)&&e.n>0&&e.n<=10000;
 if(!valid)return {kind:"unresolved",reason:"evidence-contract-mismatch"};
 if(e.failures!==0)return {kind:"unresolved",reason:"zero-event-rule-not-applicable"};
 const n=BigInt(e.n);
 return {kind:"statistical-decision",cap:"1/100",alpha:"1/20",
   verdict:20n*99n**n<=100n**n?"passed":"unresolved"};
}
let cases=0, deterministic=0;let firstByAccept={};let differentWithSameAccept=0;
for(const f of triples)for(const g of triples)for(const h of triples)for(const P of passports){
 const z=law(rows(f),[rows(g),rows(h)],P).numerators;
 const oracle=byWorlds(f,g,h,P);
 ck(z.every((x,i)=>x===oracle[i]),"kernel against explicit native worlds");
 ck(z.reduce((x,y)=>x+y,0)===9,"mass normalized");
 const k=z[4];
 if(firstByAccept[k]&&z.some((x,i)=>x!==firstByAccept[k][i]))differentWithSameAccept++;
 firstByAccept[k]??=z.slice();
 if([f,g,h].every(row=>row.every(x=>x===row[0]))){
  const a=f[0],b=(a===2?h:g)[0];
  const value=taggedExact([a,b,P]).outcome;
  ck(z[terminals.indexOf(value)]===9,"deterministic exact embedding");deterministic++;
 }
 cases++;
}
const data={kind:"data",window:"predeclared",event:"not-accepted",independent:true,representative:true,perfectDetection:true,n:299,failures:0};
ck(evidence(data).verdict==="passed","299");
ck(evidence({...data,n:298}).verdict==="unresolved","298");
for(const field of ["independent","representative","perfectDetection"])ck(evidence({...data,[field]:false}).kind==="unresolved","bad design");
ck(evidence(law([0,3,0],[[0,3,0],[0,3,0]],[2,2])).kind==="unresolved","model is not data");
ck(evidence({...data,failures:1}).kind==="unresolved","nonzero is not a failed hypothesis");
const results={cases,deterministic,differentWithSameAccept,zeroEventThreshold:299};
console.log(JSON.stringify(results,null,2));
