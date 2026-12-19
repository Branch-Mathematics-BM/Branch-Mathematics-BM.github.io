"use strict";
function sweep(x,k,compress=true){
 const blocks=[];
 for(const v of x){
  if(compress&&blocks.length&&blocks.at(-1).v===v)blocks.at(-1).len++;
  else blocks.push({v,len:1});
 }
 let updates=0,products=0;
 const m=k+1,N=2**Math.ceil(Math.log2(blocks.length)),unit=Array(m*m).fill(null);
 for(let i=0;i<m;i++)unit[i*m+i]=[0,0];
 const leaf=bit=>{
  const a=Array(m*m).fill(null);
  for(let i=0;i<m;i++){
   if(bit!==1)a[i*m]=[0,0];
   if(bit!==0){const z=Number(i===k-1);a[i*m+Math.min(i+1,k)]=[z,z];}
  }
  return a;
 };
 const zero=leaf(0),one=leaf(1),missing=leaf(-1);
 const join=(a,b)=>{
  products++;
  const c=Array(m*m).fill(null);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   const u=a[i*m+j];if(!u)continue;
   for(let h=0;h<m;h++){
    const v=b[j*m+h];if(!v)continue;
    const ix=i*m+h,l=u[0]+v[0],r=u[1]+v[1],p=c[ix];
    c[ix]=p?[Math.min(p[0],l),Math.max(p[1],r)]:[l,r];
   }
  }
  return c;
 };
 const tree=Array(2*N);
 const powers=[missing],cache=new Map([[1,missing]]);
 function unknown(len){
  if(cache.has(len))return cache.get(len);
  const goal=len;let out=unit,j=0;
  while(len){
   if(!powers[j])powers[j]=join(powers[j-1],powers[j-1]);
   if(len%2)out=join(out,powers[j]);
   len=Math.floor(len/2);j++;
  }
  cache.set(goal,out);return out;
 }
 function low(len){
  if(len===1)return one;
  const a=Array(m*m).fill(null);
  for(let i=0;i<m;i++){
   const e=Math.min(k,i+len),z=Number(i<k&&e===k);
   a[i*m+e]=[z,z];
  }
  return a;
 }
 for(let i=0;i<N;i++)tree[N+i]=i>=blocks.length?unit:blocks[i].v<0?unknown(blocks[i].len):zero;
 for(let i=N-1;i>0;i--)tree[i]=join(tree[2*i],tree[2*i+1]);
 function read(){
  const p=tree[1].slice(0,m).filter(Boolean);
  return [Math.min(...p.map(x=>x[0])),Math.max(...p.map(x=>x[1]))];
 }
 const groups=new Map();
 blocks.forEach(({v},i)=>{if(v>=0){if(!groups.has(v))groups.set(v,[]);groups.get(v).push(i);}});
 const rows=[[null,read()]];
 for(const [v,idx] of [...groups].sort(([a],[b])=>a-b)){
  for(const i of idx){let j=N+i;tree[j]=low(blocks[i].len);updates++;for(j>>=1;j>0;j>>=1)tree[j]=join(tree[2*j],tree[2*j+1]);}
  rows.push([v,read()]);
 }
 return {rows,blocks:blocks.length,updates,products};
}
function oracle(x,k,t){
 let min=Infinity,max=-Infinity;
 for(let bits=0;bits<(1<<x.filter(v=>v<0).length);bits++){
  let c=0,run=0,z=0;
  for(const v of x){const b=v<0?((bits>>z++)&1):Number(v<=t);run=b?run+1:0;if(run===k)c++;}
  min=Math.min(min,c);max=Math.max(max,c);
 }
 return [min,max];
}
let series=0,traceComparisons=0,oracleComparisons=0;
for(let n=1;n<=6;n++)for(let z=0;z<4**n;z++){
 let p=z;const x=Array.from({length:n},()=>{const v=(p&3)-1;p>>=2;return v;});
 for(let k=1;k<=n+1;k++){
  const a=sweep(x,k),b=sweep(x,k,false);
  if(JSON.stringify(a.rows)!==JSON.stringify(b.rows))throw Error("slot-tree mismatch");
  traceComparisons++;
  for(let t=-1;t<=2;t++){
   const got=a.rows.filter(([v])=>v===null||v<=t).at(-1)[1];
   if(JSON.stringify(got)!==JSON.stringify(oracle(x,k,t)))throw Error("direct mismatch");
   oracleComparisons++;
  }
 }
 series++;
}
const x=[...Array(400).fill(0),...Array(200).fill(-1),...Array(400).fill(1),...Array(200).fill(0)],k=3;
const compressed=sweep(x,k),bySlot=sweep(x,k,false);
if(JSON.stringify(compressed.rows)!==JSON.stringify(bySlot.rows))throw Error("stress mismatch");
console.log(JSON.stringify({series,traceComparisons,oracleComparisons,example:{length:x.length,k,compressed,bySlot}},null,2));
