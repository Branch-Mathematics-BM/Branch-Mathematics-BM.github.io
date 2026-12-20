"use strict";
const ring=n=>Array.from({length:n},(_,i)=>[i,(i+1)%n]);
function cubic(n){
 if(n===3)return ring(n).concat([[0,1],[1,2]]);
 if(n%2===0)return ring(n).concat(Array.from({length:n/2},(_,i)=>[i,i+n/2]));
 const S=cubic(n-1),[a,b]=S.shift(),z=n-1;
 return S.concat([[a,z],[z,b],[z,2]]);
}
function design(n,r){
 if(n<2)return [];
 if(n===2)return Array.from({length:r},()=>[0,1]);
 if(r===1)return ring(n).slice(0,n-1);
 const E=r%2?cubic(n):[],copies=(r-(r%2?3:0))/2;
 for(let j=0;j<copies;j++)E.push(...ring(n));
 return E;
}
function lower(n,r){return n===1?0:r===1?n-1:Math.ceil(n*r/2);}
let cuts=0,constructions=0,partitions=0,pairChecks=0;
for(let n=1;n<=13;n++)for(let r=1;r<=10;r++){
 const E=design(n,r);let min=Infinity;
 if(E.length!==lower(n,r))throw Error("degree count");
 for(let b=1;b<(1<<(n-1));b++){
   const v=E.filter(([i,j])=>((b>>>i)^(b>>>j))&1).length;min=Math.min(min,v);cuts++;
 }
 if(n>1&&min!==r)throw Error("cut size");
 constructions++;
}
for(let m=1;m<=7;m++)for(let q=0;q<(1<<(m-1));q++){
 const p=[0],ends=[];let n=1;
 for(let j=1;j<=m;j++){if(j===m||((q>>>(j-1))&1)){p.push(0);ends.push(j);}else p.push(n++);}
 const rep=Array.from({length:n},(_,i)=>p.indexOf(i));
 const groups=new Map();
 for(let w=0;w<(1<<m);w++){
   const P=[0];for(let j=0;j<m;j++)P.push(P[j]+((w>>>j)&1));
   const key=ends.map(j=>P[j]).join(",");
   if(!groups.has(key))groups.set(key,[]);groups.get(key).push(P);
 }
 for(let r=1;r<=6;r++){
   const E=design(n,r).map(([a,b])=>[rep[a],rep[b]]);
   let min=Infinity;
   for(const W of groups.values())for(let a=0;a<W.length;a++)for(let b=a+1;b<W.length;b++){
     min=Math.min(min,E.filter(([i,j])=>W[a][j]-W[a][i]!==W[b][j]-W[b][i]).length);pairChecks++;
   }
   if(n>1?min!==r:min!==Infinity)throw Error("binary receipt distance");
 }
 partitions++;
}
console.log(JSON.stringify({cuts,constructions,partitions,pairChecks,example:{vertices:5,oneWrongOneMissing:{distance:4,reports:lower(5,4)},twoWrong:{distance:5,reports:lower(5,5)},noRepeatRestriction:false}},null,2));
