"use strict";
const one=k=>"1".repeat(k),hit=(s,k)=>s.includes(one(k));
function summary(s,k){
 if(hit(s,k))return "H";
 const p=s.match(/^1*/)[0].length,q=s.match(/1*$/)[0].length;
 return [p,q,p===s.length&&p<k-1?1:0].join(",");
}
function join(a,b,k){
 if(a==="H"||b==="H")return "H";
 const [p,q,t]=a.split(",").map(Number),[r,s,u]=b.split(",").map(Number);
 if(q+r>=k)return "H";
 const x=t?p+r:p,y=u?q+s:s;
 return [x,y,t&&u&&x<k-1?1:0].join(",");
}
const out=[];let seed=0xde65c582;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
for(let k=1;k<=12;k++){
 const rep=new Map(), sig=new Map(), prefix=new Set();
 const add=s=>{
    const a=summary(s,k),v=[];
    for(let l=0;l<k;l++)for(let r=0;r<k;r++)v.push(+hit(one(l)+s+one(r),k));
    const z=v.join("");
    if(rep.has(a)&&rep.get(a).z!==z||sig.has(z)&&sig.get(z)!==a)throw Error("quotient");
    rep.set(a,{s,z});sig.set(z,a);
    prefix.add(v.filter((_,i)=>i<k).join(""));
 };
 add(one(k));
 for(let i=0;i<k;i++){
    add(one(i));
    for(let j=0;j<k;j++)add(one(i)+"0"+one(j));
 }
 for(let i=0;i<512;i++){
    const n=rng(6*k+1);let s="";for(let j=0;j<n;j++)s+=rng(5)?"1":"0";
    add(s);
 }
 if(rep.size!==k*k+k||prefix.size!==k+1)throw Error("formula");
 let products=0,mixed=0,assoc=0;
 for(const [a,x] of rep)for(const [b,y] of rep){
   if(join(a,b,k)!==summary(x.s+y.s,k))throw Error("product");
   products++;
 }
 const ids=[...rep.keys()];
 for(let i=0;i<5000;i++){
    let x="",y="";
    for(let j=0,n=rng(6*k+1);j<n;j++)x+=rng(3)?"1":"0";
    for(let j=0,n=rng(6*k+1);j<n;j++)y+=rng(3)?"1":"0";
    if(join(summary(x,k),summary(y,k),k)!==summary(x+y,k))throw Error("sample");
    mixed++;
    const a=ids[rng(ids.length)],b=ids[rng(ids.length)],c=ids[rng(ids.length)];
    if(join(join(a,b,k),c,k)!==join(a,join(b,c,k),k))throw Error("assoc");
    assoc++;
 }
 out.push({k,two_sided:rep.size,one_sided:prefix.size,products,mixed,assoc});
}
console.log(JSON.stringify({out,example:{k:8,one_sided:9,two_sided:72}},null,2));
