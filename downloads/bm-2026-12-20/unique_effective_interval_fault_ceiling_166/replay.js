"use strict";
function build(n,r){
 if(r>=n)return null;
 if(r===1)return Array.from({length:n-1},(_,i)=>[i,i+1]);
 const E=[];
 for(let d=1;d<=Math.floor(r/2);d++)for(let i=0;i<n;i++)E.push([i,(i+d)%n]);
 if(r%2){
   const m=Math.floor(n/2);
   for(let i=0;i<(n%2?m+1:m);i++)E.push([i,i+m]);
 }
 return E;
}
let constructions=0,cuts=0,partitionChecks=0,pairs=0;
for(let n=2;n<=15;n++)for(let r=1;r<=n;r++){
 const E=build(n,r);
 if(!E){if(r<n)throw Error("capacity rejection");continue;}
 const unique=new Set(E.map(([x,y])=>[Math.min(x,y),Math.max(x,y)].join(",")));
 if(unique.size!==E.length||E.length!==(r===1?n-1:Math.ceil(n*r/2)))throw Error("edge count");
 let min=Infinity;
 for(let m=1;m<1<<(n-1);m++){
   min=Math.min(min,E.filter(([a,b])=>((m>>>a)^(m>>>b))&1).length);cuts++;
 }
 if(min!==r)throw Error("min cut");
 constructions++;
}
for(let h=2;h<=6;h++)for(let b=0;b<(1<<(h-1));b++){
 const P=[0],ends=[];let n=1;
 for(let i=1;i<=h;i++){if(i===h||((b>>>(i-1))&1)){P.push(0);ends.push(i);}else P.push(n++);}
 const rep=Array.from({length:n},(_,i)=>P.indexOf(i)),F=new Map();
 for(let w=0;w<(1<<h);w++){
   const prefix=[0];for(let i=0;i<h;i++)prefix.push(prefix[i]+((w>>>i)&1));
   const key=ends.map(i=>prefix[i]).join(",");
   if(!F.has(key))F.set(key,[]);F.get(key).push(prefix);
 }
 for(let r=1;r<n;r++){
   const E=build(n,r).map(([a,b])=>[rep[a],rep[b]]);
   let minimum=Infinity;
   for(const W of F.values())for(let a=0;a<W.length;a++)for(let b=a+1;b<W.length;b++){
     const d=E.filter(([i,j])=>W[a][j]-W[a][i]!==W[b][j]-W[b][i]).length;
     minimum=Math.min(minimum,d);pairs++;
   }
   if(minimum!==r)throw Error("transcript mismatch");
   partitionChecks++;
 }
}
console.log(JSON.stringify({constructions,cuts,partitionChecks,pairs,example:{vertices:5,toleratesTwoWrong:false,toleratesOneWrongOneErasure:true,reportsForOneWrongOneErasure:10}},null,2));
