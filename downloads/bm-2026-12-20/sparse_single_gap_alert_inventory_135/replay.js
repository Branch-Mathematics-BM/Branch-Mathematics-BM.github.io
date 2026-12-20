"use strict";
function state(s,k){return s.includes("1".repeat(k))?k:s.match(/1*$/)[0].length;}
function inventory(n,k,S){
 const map=new Set(Array.from({length:k+1},(_,a)=>a+"/"+a));
 for(let a=0;a<k;a++)for(let b=a+1;b<=k;b++){
  if(S.includes(a)||(b===k&&a<=n-k-1&&S.some(j=>j>a)))map.add(a+"/"+b);
 }
 return map;
}
let contracts=0,positions=0,rawComparisons=0,checks=0;
const examples=[];
for(let k=1;k<=6;k++)for(let n=k;n<=k+3;n++){
 const diagonal=new Map(),single=Array.from({length:n},()=>new Map());
 for(let v=0;v<2**n;v++){
  const p=v.toString(2).padStart(n,"0"),a=state(p,k);diagonal.set(a+"/"+a,p);
  for(let j=0;j<n;j++){
   const i=n-j-1,s=p.slice(0,i)+"?"+p.slice(i+1),l=state(s.replace("?","0"),k),u=state(s.replace("?","1"),k);
   single[j].set(l+"/"+u,s);positions++;
  }
 }
 for(let mask=0;mask<2**n;mask++){
  const S=[];const observed=new Map(diagonal);
  for(let j=0;j<n;j++)if(mask>>j&1){S.push(j);for(const [key,s] of single[j])observed.set(key,s);}
  const pred=inventory(n,k,S);contracts++;rawComparisons+=observed.size;
  if(pred.size!==observed.size||[...observed].some(([v])=>!pred.has(v)))throw Error("raw inventory");
  for(const H of [...new Set([0,1,Math.floor(k/2),k])]){
   const floor=Math.max(0,k-H-1);
   const proposed=new Set([...pred].map(z=>z.split("/").map(a=>Math.max(0,+a-floor)).join("/")));
   const actual=new Set();
   for(const p of observed.values()){
    let pcode="";
    for(let j=0;j<=H;j++){
     const suffix="1".repeat(j)+"0".repeat(H-j),needle="1".repeat(k);
     const l=(p.replace("?","0")+suffix).includes(needle),u=(p.replace("?","1")+suffix).includes(needle);
     pcode+=l?"Y":u?"?":"N";checks++;
    }
    actual.add(pcode);
   }
   if(proposed.size!==actual.size)throw Error("clipped count");
  }
  if(k===4&&n===7&&S.length===1&&[0,2,4,6].includes(S[0]))examples.push({k,n,offset:S[0],pairs:[...pred]});
 }
}
console.log(JSON.stringify({contracts,positions,rawComparisons,checks,examples}));
