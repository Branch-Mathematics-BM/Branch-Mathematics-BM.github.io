"use strict";
let seed=0xc1f10d75;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function vec(m,p,d){return Array.from({length:d},()=>{const a=m%p;m=Math.floor(m/p);return a;});}
function mat(m,p,d){return Array.from({length:d},()=>{const a=vec(m,p,d);m=Math.floor(m/p**d);return a;});}
function test(p,A,c,out){
 const d=c.length, dot=(x,y)=>x.reduce((a,v,i)=>(a+v*y[i])%p,0);
 const next=(r,B)=>r.map((_,j)=>dot(r,B.map(b=>b[j])));
 const mul=(B,v)=>B.map(b=>dot(b,v));
 const put=(basis,input)=>{
   const r=input.slice();
   for(let j=0;j<d;j++)if(r[j]){
      if(basis[j]){const s=r[j];for(let q=j;q<d;q++)r[q]=(r[q]-s*basis[j][q]+p*p)%p;}
      else {const inv=r[j]===1?1:p-1;basis[j]=r.map(x=>x*inv%p);return true;}
   }
   return false;
 };
 const fixed=Array(d).fill(null);
 for(const B of A){let r=c;for(let t=0;t<d;t++){put(fixed,r);r=next(r,B);}}
 const switched=fixed.slice(); let passes=0;
 while(true){
   const before=switched.filter(Boolean); let added=false;
   for(const r of before)for(const B of A)added=put(switched,next(r,B))||added;
   if(!added)break;
   passes++;
   if(passes>d-fixed.filter(Boolean).length)throw Error("passes");
 }
 const known=(b,v)=>b.every(r=>!r||!dot(r,v));
 let falsePairs=0, maxFirst=0;
 for(let j=1;j<p**d;j++){
   const v=vec(j,p,d);let S=[v],h=-1;
   for(let t=0;t<=d-1;t++){
     if(S.some(y=>dot(c,y))){h=t;break;}
     S=S.flatMap(y=>A.map(B=>mul(B,y)));
   }
   if(known(switched,v)!==(h<0))throw Error("exact");
   let one=true;
   for(const B of A){let y=v;for(let t=0;t<=d-1;t++){if(dot(c,y))one=false;y=mul(B,y);}}
   if(one!==known(fixed,v))throw Error("fixed");
   if(one&&h>=0)falsePairs++;
   if(h>maxFirst)maxFirst=h;
   out.pair_checks++;
 }
 if(Boolean(falsePairs)!==Boolean(passes))throw Error("invariance");
 out.fixtures++;out.false_pairs+=falsePairs;out.false_fixtures+=Boolean(falsePairs);
 out.tight_horizon_fixtures+=maxFirst===d-1;
 return {falsePairs,maxFirst,passes};
}
const empty=()=>({fixtures:0,pair_checks:0,false_pairs:0,false_fixtures:0,tight_horizon_fixtures:0});
const exhaustive2=empty(),sampled=empty(),witnesses=[];
for(let i=0;i<16;i++)for(let j=0;j<16;j++)for(let k=0;k<4;k++)test(2,[mat(i,2,2),mat(j,2,2)],vec(k,2,2),exhaustive2);
for(let i=0;i<2400;i++){
 const p=i%2?2:3,d=3+i%2,Q=p**(d*d);
 test(p,[mat(rng(Q),p,d),mat(rng(Q),p,d)],vec(rng(p**d),p,d),sampled);
}
for(let d=3;d<=8;d++){
 const A=[0,1].map(b=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j+1&&j%2===b))));
 const c=Array.from({length:d},(_,i)=>+(i===d-1));
 const r=test(2,A,c,empty());
 if(!r.falsePairs||r.maxFirst!==d-1)throw Error("sharp");
 witnesses.push({dimension:d,first_difference:d-1,word:Array.from({length:d-1},(_,i)=>i%2),passes:r.passes});
}
console.log(JSON.stringify({exhaustive2,sampled,witnesses},null,2));
