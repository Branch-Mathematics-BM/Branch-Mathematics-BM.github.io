"use strict";
const N=8, out={N,fixtures:0,noArrivals:0,endpoints:0,nonpoint:0,
 equalityUnderMissingIdentity:0,examples:{}};
for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++){
 const covered=a+b+c,never=N-covered;
 const ranges=new Map();
 for(let x=0;x<=a;x++)for(let y=0;y<=b;y++)
 for(let p=0;p<=c;p++)for(let q=0;q<=c-p;q++)for(let j=0;j<=c-p-q;j++){
  const f=x+p+j,g=y+q+j,value=x+y+j,k=f*(N+1)+g;
  const rec=ranges.get(k)||[N+1,-1];rec[0]=Math.min(rec[0],value);rec[1]=Math.max(rec[1],value);ranges.set(k,rec);
 }
 for(let f=0;f<=a+c;f++)for(let g=0;g<=b+c;g++){
  out.fixtures++;
  const L=f+g-Math.min(c,f)-Math.min(c,g)+Math.max(0,Math.min(c,f)+Math.min(c,g)-c);
  const H=f+g-Math.max(0,f-a,g-b);
  const [l,h]=ranges.get(f*(N+1)+g);
  if(L!==l||H!==h)throw Error("bounds");
  out.endpoints+=2;
  out.nonpoint+=+(l<h);
  out.noArrivals+=+(covered===0);
  out.equalityUnderMissingIdentity+=+(l===h&&c>0);
  if(a===1&&b===1&&c===2&&f===1&&g===1)
   out.examples.sameMarginals={a,b,c,f,g,never,covered,firstFailRange:[l,h]};
 }
}
console.log(JSON.stringify(out,null,2));
