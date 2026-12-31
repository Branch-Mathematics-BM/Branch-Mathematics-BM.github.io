"use strict";
const summary={assertions:0,policies:0,replayed_actions:0,challenge_encodings:0,challenge_controllers:0,universal_bound_witnesses:0}, full={horizons:[],challenge:[],universal:[]};
function check(b,s){summary.assertions++;if(!b)throw Error(s)}
// Complete binary observation tree, breadth-first action bits.
function act(p,t,h){return (p>>>((1<<t)-1+h))&1}
function residual(p,H,t,h){let a=[];for(let k=0;k<H-t;k++)for(let j=0;j<(1<<k);j++)a.push(act(p,t+k,(h<<k)+j));return a.join("")}
for(let H=1;H<=4;H++){
 let hist={}, witness={},rows=[];
 for(let p=0;p<2**((1<<H)-1);p++){
  summary.policies++;
  let tables=Array(H),layers=Array(H),counts=Array(H);
  // Bottom-up transition/output signatures, canonically numbered by first occurrence.
  for(let t=H-1;t>=0;t--){
   let keys=new Map(),C=[],tab=[];
   for(let h=0;h<(1<<t);h++){
    let a=act(p,t,h),next=t===H-1?[]:[layers[t+1][2*h],layers[t+1][2*h+1]],sig=[a,...next].join(",");
    if(!keys.has(sig)){keys.set(sig,keys.size);tab.push({action:a,next})}
    C.push(keys.get(sig));
   }
   tables[t]=tab;layers[t]=C;counts[t]=tab.length;
   // Independent breadth-first enumeration of the complete future action maps.
   let direct=Array.from({length:1<<t},(_,h)=>residual(p,H,t,h));
   check(new Set(direct).size===counts[t],"direct count");
   for(let h=0;h<direct.length;h++)for(let j=0;j<h;j++)check((direct[h]===direct[j])===(C[h]===C[j]),"equivalence");
   check(counts[t]<=Math.min(1<<t,2**((1<<(H-t))-1)),"stage bound");
  }
  let W=Math.max(...counts),bits=Math.ceil(Math.log2(W));hist[bits]=(hist[bits]||0)+1;
  if(witness[bits]===undefined)witness[bits]=p;
  // Replay every full history through synthesized finite controller, all actions checked.
  for(let word=0;word<(1<<(H-1));word++){
   let s=0,h=0;
   for(let t=0;t<H;t++){
    check(s===layers[t][h],"state");check(s<W,"capacity");check(tables[t][s].action===act(p,t,h),"action");
    summary.replayed_actions++;
    if(t<H-1){let o=(word>>>(H-2-t))&1;s=tables[t][s].next[o];h=2*h+o}
   }
  }
  if(H===3)check(W<=2,"three stage one bit");
  if(H===4)check(W<=4,"four stage two bits");
  rows.push({p,counts,W,bits});
 }
 const universal=Math.max(...Array.from({length:H},(_,t)=>Math.min(1<<t,2**((1<<(H-t))-1))));
 check(Math.max(...rows.map(x=>x.W))===universal,"universal bound tight");
 full.horizons.push({H,hist,witness,universal,rows});
}
// Four-stage independent fair bits; final query asks for one of the two earlier bits.
// Explicitly enumerate all intermediate binary encodings; every one is attainable
// by storing the first bit, then applying the chosen two-input Boolean function.
let max=-1,min=9,byEncoding=[];
for(let e=0;e<16;e++){
 summary.challenge_encodings++;
 let scores=[],best=-1,optimal=[];
 for(let d=0;d<16;d++){
  summary.challenge_controllers++;
  let good=0;
  for(let h=0;h<4;h++)for(let q=0;q<2;q++){
   let m=(e>>h)&1,a=(d>>(2*m+q))&1,target=(h>>(1-q))&1;
   good+=a===target;
  }
  scores.push(good);
  if(good>best){best=good;optimal=[d]}else if(good===best)optimal.push(d);
 }
 // Independent cluster majority optimization, both query values.
 let maj=0;
 for(let m=0;m<2;m++)for(let q=0;q<2;q++){
  let n=[0,0];for(let h=0;h<4;h++)if(((e>>h)&1)===m)n[(h>>(1-q))&1]++;
  maj+=Math.max(...n)
 }
 check(maj===best,"majority exact");check(best<=6,"one bit bound");
 max=Math.max(max,best);min=Math.min(min,best);byEncoding.push(best);full.challenge.push({e,scores,best,optimal,majority:maj});
}
check(max===6,"one bit optimal");check(min===4,"constant/parity encoding lower");check(byEncoding[12]===6,"store first bit");
let fullScore=0,lastOnly=0;
for(let h=0;h<4;h++)for(let q=0;q<2;q++){const a=(h>>(1-q))&1;fullScore+=a===((h>>(1-q))&1);lastOnly+=a===0}
check(fullScore===8,"two bits");check(lastOnly===4,"query only");
full.challenge.unshift({denominator:8,fullScore,oneBit:max,zeroMemoryAtQuery:lastOnly,byEncoding});
// General universal capacity formula: verify constructive witnesses without enumerating all policies.
// q observations, a actions, H stages. At the maximizing stage, assign distinct
// suffix maps to its prefix nodes until either count is exhausted.
for(let q=1;q<=3;q++)for(let a=1;a<=3;a++)for(let H=1;H<=6;H++){
 let levels=[];
 for(let t=0;t<H;t++){
  let prefixes=q**t,nodes=Array.from({length:H-t},(_,k)=>q**k).reduce((x,y)=>x+y,0);
  let cap=1;for(let i=0;i<nodes&&cap<prefixes;i++)cap*=a;
  let C=Math.min(prefixes,cap);
  let maps=new Set();
  for(let h=0;h<prefixes;h++){let v=h%C,seq=[];for(let j=0;j<nodes;j++){seq.push(v%a);v=Math.floor(v/a)}maps.add(seq.join(","))}
  check(maps.size===C,"constructive suffix witness");summary.universal_bound_witnesses++;levels.push(C)
 }
 full.universal.push({q,a,H,levels,states:Math.max(...levels),bits:Math.ceil(Math.log2(Math.max(...levels)))})
}
const compact={run:682,summary,horizons:full.horizons.map(({rows,...x})=>x),challenge:full.challenge[0],universal:full.universal};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,details:full}:compact));
