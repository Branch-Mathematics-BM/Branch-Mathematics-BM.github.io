"use strict";
const assert=(c,m)=>{if(!c)throw Error(m)};
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
const P=33,Q=30,ALL=63;
const local=(b,m)=>b?(m===ALL):((m&P)===P||(m&Q)===Q);
const T=(R)=>{let u=pop(R&P),v=pop(R&Q),p=+(u<2),q=+(v<4);return ((2**u+p)*(2**v+q)-p*q)+2**(u+v)};
function nformula(r,c,R){
 let n=2**pop(R>>>(6*r));for(let i=0;i<r;i++)n*=T((R>>>(6*i))&63);
 return n+ +(R!==(1<<(6*r+c))-1)
}
// Independently minimize raw-state machines by output/transition partition refinement.
function minimize(r,c,R,restricted=false){
 const n=6*r+c,N=1<<n,all=N-1,layouts=1<<r,allowed=restricted?R:all;
 const masks=[];for(let m=0;m<N;m++)if((m|allowed)===all)masks.push(m);
 const index=new Int32Array(N).fill(-1);masks.forEach((m,i)=>index[m]=i);
 const K=masks.length,states=layouts*K,cmd=[];
 for(let i=0;i<n;i++){const bit=1<<i;if(allowed&bit)cmd.push([bit,0]);if(R&bit)cmd.push([bit,1])}
 const next=masks.map(m=>cmd.map(([b,v])=>index[v?m|b:m&~b]));
 let cls=new Int32Array(states);for(let b=0;b<layouts;b++)for(let j=0;j<K;j++){const m=masks[j];let ok=(m>>>(6*r))===((1<<c)-1);for(let i=0;i<r;i++)ok=ok&&local((b>>>i)&1,(m>>>(6*i))&63);cls[b*K+j]=+ok;}
 let count=new Set(cls).size,rounds=0,lookups=0;
 while(true){let ids=new Map,nn=new Int32Array(states);for(let b=0;b<layouts;b++)for(let j=0;j<K;j++){const i=b*K+j,key=cls[i]+":"+next[j].map(x=>cls[b*K+x]).join(",");if(!ids.has(key))ids.set(key,ids.size);nn[i]=ids.get(key)}
   lookups+=states*cmd.length;rounds++;cls=nn;if(ids.size===count)break;count=ids.size;}
 const expected=restricted?3**r:nformula(r,c,R);assert(count===expected,"independent quotient");
 return{r,c,R,restricted,states,commands:cmd.length,rounds,lookups,classes:count,expected};
}
const localRuns=[];for(let R=0;R<=63;R++)localRuns.push(minimize(1,0,R));
const globalRuns=[];for(const R of [0,4|(4<<6),63|(63<<6),63|(4<<6)|(1<<12),(1<<14)-1,17|(42<<6)|(3<<12)])globalRuns.push(minimize(2,2,R));
for(let r=1;r<=4;r++){let R=0;for(let i=0;i<r;i++)R|=4<<(6*i); // avoid enumerating all 2^(6r) masks for r>3 in raw oracle
 if(r<=3)globalRuns.push(minimize(r,1,R,true));}
const bits=n=>n<=1n?0:(n-1n).toString(2).length;
const large=[];for(const r of [1,2,8,16,32,64,128]){
 const RR=BigInt(r);
 const counts=[BigInt(r+1),2n**RR,3n**RR,4n**RR+1n,7n**RR+1n,2n**(17n*RR)];
 large.push({r,counts:counts.map(String),bits:counts.map(bits)});
}
assert(JSON.stringify(large.find(x=>x.r===64).bits)===JSON.stringify([7,64,102,129,180,1088]),"reported large bits");
let seed=2349472;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const sum=a=>a.reduce((x,y)=>x+y,0),prod=a=>a.reduce((x,y)=>x*y,1n);
function own(mask,w){let x=0;for(let j=0;j<6;j++)if(mask&(1<<j))x+=w[j];return x}
function choices(b,m){return (b?[ALL]:[P,Q]).filter(a=>(m&a)===a)}
function convolve(a,b){let c=new Map;for(const [i,x] of a)for(const [j,y] of b)c.set(i+j,(c.get(i+j)||0n)+x*y);return c}
function sortPoly(a){return [...a].sort((p,q)=>p[0]-q[0]).map(([i,x])=>[i,String(x)])}
let fixtures=0,live=0,dead=0,enumerated=0,polyChecks=0,criticalChecks=0,minimumChecks=0,updateChecks=0,ledgers=[];
function evaluate(b,m,w,c,cm,cw,record=false){
 const r=b.length,ls=b.map((v,i)=>choices(v,m[i])),full=cm===(1<<c)-1,good=full&&ls.every(a=>a.length);
 let poly=good?new Map([[sum(cw),1n]]):new Map, total=good?prod(ls.map(a=>BigInt(a.length))):0n;
 if(good)for(let i=0;i<r;i++){let p=new Map;for(const a of ls[i]){let cost=own(a,w[i]);p.set(cost,(p.get(cost)||0n)+1n)}poly=convolve(poly,p)}
 let ref=new Map,rc=Array(6*r+c).fill(0n),ec=0;
 // Enumerate all original alternatives, independently reject by active mask.
 function rec(i,mask,cost){if(i===r){const C=(1n<<BigInt(c))-1n,fullmask=mask|(C<<BigInt(6*r));let legal=full;for(let j=0;j<r;j++)if(((Number((mask>>BigInt(6*j))&63n))&m[j])!==Number((mask>>BigInt(6*j))&63n))legal=false;
   if(legal){ec++;ref.set(cost+sum(cw),(ref.get(cost+sum(cw))||0n)+1n);for(let k=0;k<rc.length;k++)if(fullmask&(1n<<BigInt(k)))rc[k]++}return}
  for(const a of b[i]?[ALL]:[P,Q])rec(i+1,mask|(BigInt(a)<<(BigInt(6*i))),cost+own(a,w[i]));}
 rec(0,0n,0);enumerated+=ec;assert(BigInt(ec)===total,"count");
 assert(JSON.stringify(sortPoly(ref))===JSON.stringify(sortPoly(poly)),"cost polynomial");polyChecks++;
 const minCost=good?sum(cw)+sum(ls.map((a,i)=>Math.min(...a.map(x=>own(x,w[i]))))):null;
 const minCount=good?prod(ls.map((a,i)=>{const cs=a.map(x=>own(x,w[i]));return BigInt(cs.filter(x=>x===Math.min(...cs)).length)})):0n;
 assert(minCost===(ec?Math.min(...ref.keys()):null)&&minCount===(ec?ref.get(minCost):0n),"weighted minimum");minimumChecks++;
 for(let k=0;k<rc.length;k++){let predicted=0n;if(good){if(k>=6*r)predicted=total;else{const i=Math.floor(k/6);predicted=total/BigInt(ls[i].length)*BigInt(ls[i].filter(a=>a&(1<<(k%6))).length)}}assert(predicted===rc[k],"row inclusion");criticalChecks++}
 if(record)return{b,m,w,c,cm,cw,count:String(total),minCost,minCount:String(minCount),poly:sortPoly(poly),rowCount:rc.map(String)};
 return good;
}
for(let f=0;f<1000;f++){
 const r=1+rnd(10),c=1+rnd(4),b=Array.from({length:r},()=>rnd(2)),m=Array.from({length:r},()=>rnd(3)?63:rnd(64)),w=Array.from({length:r},()=>Array.from({length:6},()=>rnd(10))),cw=Array.from({length:c},()=>rnd(8));let cm=rnd(4)?(1<<c)-1:rnd(1<<c);
 const rec=evaluate(b,m,w,c,cm,cw,true);if(rec.count!=="0")live++;else dead++;fixtures++;
 if(typeof process!=="undefined"&&process.argv.includes("--full"))ledgers.push(rec);
 const policy=Array.from({length:r},()=>rnd(64));for(let j=0;j<8;j++){
  const k=rnd(6*r+c),v=rnd(2);if(k>=6*r){if(!v)cm&=~(1<<(k-6*r));else cm|=1<<(k-6*r);}else{const i=Math.floor(k/6),bit=1<<(k%6);if(!v)m[i]&=~bit;else if(policy[i]&bit)m[i]|=bit}
  evaluate(b,m,w,c,cm,cw);updateChecks++;
 }
}
const result={dfa:{localPolicies:localRuns.length,globalPolicies:globalRuns.length,states:sum([...localRuns,...globalRuns].map(x=>x.states)),transitionLookups:sum([...localRuns,...globalRuns].map(x=>x.lookups)),localRuns,globalRuns},largeLogicalCounts:large,weightedCertificateQueries:{fixtures,live,dead,updates:updateChecks,enumerated,polyChecks,minimumChecks,criticalChecks}};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.weightedLedger=ledgers;
console.log(JSON.stringify(result,null,2));
