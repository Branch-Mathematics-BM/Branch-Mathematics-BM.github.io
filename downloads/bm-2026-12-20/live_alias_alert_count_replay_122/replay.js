"use strict";
function receipt(word,k){
 const last=new Map();
 for(let i=0;i<word.length;i++)if(typeof word[i]==="string")last.set(word[i],i);
 let live=[],state=new Map([["|0",1n]]),width=0,peak=1,transitions=0;
 for(let i=0;i<word.length;i++){
   const x=word[i],alias=typeof x==="string",j=alias?live.indexOf(x):-1;
   const nextLive=live.slice();
   if(alias){
     if(j>=0&&last.get(x)===i)nextLive.splice(j,1);
     if(j<0&&last.get(x)>i)nextLive.push(x);
   }
   const next=new Map();
   for(const [key,counts] of state){
     const [bits,len]=key.split("|"),r=Number(len);
     const choices=!alias?[x]:j>=0?[Number(bits[j])]:[0,1];
     for(const b of choices){
       let carry=bits;
       if(alias&&j>=0&&last.get(x)===i)carry=bits.slice(0,j)+bits.slice(j+1);
       if(alias&&j<0&&last.get(x)>i)carry=bits+String(b);
       const t=b?Math.min(k,r+1):0, enters=b&&r===k-1;
       const z=carry+"|"+t;
       next.set(z,(next.get(z)??0n)|(enters?counts<<1n:counts));
       transitions++;
     }
   }
   live=nextLive;state=next;
   width=Math.max(width,live.length);peak=Math.max(peak,state.size);
 }
 let c=0n;for(const x of state.values())c|=x;
 const possible=[];for(let i=0;c;i++,c>>=1n)if(c&1n)possible.push(i);
 return {possible,width,peak,transitions};
}
function brute(w,k){
 const names=[...new Set(w.filter(x=>typeof x==="string"))],result=new Set();
 for(let m=0;m<2**names.length;m++){
   const bits=w.map(x=>typeof x==="string"?(m>>names.indexOf(x)&1):x).join("");
   result.add((bits.match(/1+/g)??[]).filter(x=>x.length>=k).length);
 }
 return [...result].sort((a,b)=>a-b);
}
let fixtures=0,states=0,maxWidth=0;const choices=[0,1,"a","b","c"];
function verify(w,k){
 const z=receipt(w,k),r=brute(w,k);fixtures++;states+=z.transitions;maxWidth=Math.max(maxWidth,z.width);
 if(z.possible.join()!==r.join())throw Error("count mismatch");
 if(z.peak>(k+1)*2**z.width)throw Error("state bound");
}
for(let n=0;n<=6;n++)for(let v=0;v<choices.length**n;v++){
 let x=v,w=[];for(let i=0;i<n;i++){w.push(choices[x%choices.length]);x=Math.floor(x/choices.length);}
 for(let k=1;k<=4;k++)verify(w,k);
}
let seed=17;const rnd=()=>seed=(Math.imul(1664525,seed)+1013904223)>>>0;
const alphabet=[0,1,"a","b","c","d","e","f","g",0,1];
for(let test=0;test<4096;test++){
 const w=Array.from({length:8+rnd()%25},()=>alphabet[rnd()%alphabet.length]);
 verify(w,1+rnd()%7);
}
let toy=[];
for(let i=0;i<100;i++)toy.push("u"+i,1,0,"u"+i,1,0);
const compact=receipt(toy,2);
if(compact.width!==1||compact.possible.length!==101||!compact.possible.every((v,i)=>v===2*i))throw Error("large fixture");
console.log(JSON.stringify({fixtures,transitions:states,maxWidth,large:{aliases:100,slots:toy.length,bruteAssignments:(2n**100n).toString(),...compact}}));
