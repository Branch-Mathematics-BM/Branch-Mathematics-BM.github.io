"use strict";
let seed=0x5ce48237;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const mod=(a,m)=>(a+m)%m;
function raw(w,k,m,r=0){
 let c=0;
 for(const x of w){if(x==="0")r=0;else if(r<k){r++;if(r===k)c=mod(c+1,m);}}
 return [r,c];
}
function tag(w,k,m){
 const p=Math.min(k,w.match(/^1*/)[0].length);
 const [q,c]=raw(w,k,m);
 return p===w.length&&p<k?["S",p]:["Z",p,q,c];
}
function predicted(t,k,m,r){
 if(t[0]==="S"){const n=t[1];return [Math.min(k,r+n),+(r<k&&r+n>=k)];}
 const [,p,q,c]=t;
 return [q,mod(c+(p===k?(r===k?-1:0):+(r<k&&r+p>=k)),m)];
}
const stats={parameter_pairs:0,reachable_maps:0,letter_transitions:0,random_context_checks:0};
const examples=[];
for(let k=1;k<=11;k++)for(let m=2;m<=8;m++){
 const init=Array.from({length:k+1},(_,r)=>[r,0]);
 const q=[[init,""]],keys=new Set([JSON.stringify(init)]),tags=new Set();
 for(let j=0;j<q.length;j++){
    const [F,w]=q[j],t=tag(w,k,m);tags.add(t.join(","));
    for(let r=0;r<=k;r++)if(predicted(t,k,m,r).join()!==F[r].join())throw Error("compact behavior");
    for(const z of ["0","1"]){
      const A=F.map(([r,c])=>{const [d,e]=raw(z,k,m,r);return [d,mod(c+e,m)];});
      const key=JSON.stringify(A);if(!keys.has(key)){keys.add(key);q.push([A,w+z]);}stats.letter_transitions++;
    }
 }
 const expected=m*(k+1)**2+k;if(q.length!==expected||tags.size!==expected)throw Error("cardinality");
 stats.reachable_maps+=q.length;stats.parameter_pairs++;
 for(let j=0;j<2000;j++){
    const len=rng(6*k+6),r=rng(k+1);let w="";for(let i=0;i<len;i++)w+=rng(6)?"1":"0";
    if(raw(w,k,m,r).join()!==predicted(tag(w,k,m),k,m,r).join())throw Error("context");
    stats.random_context_checks++;
 }
 if(k===8&&[2,4,8].includes(m))examples.push({k,m,stream_states:m*(k+1),block_tags:expected});
}
console.log(JSON.stringify({stats,examples},null,2));
