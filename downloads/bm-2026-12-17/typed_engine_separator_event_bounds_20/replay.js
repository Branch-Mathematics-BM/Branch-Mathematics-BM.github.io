'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=a=>a.reduce((x,y)=>x+y,0);
function* comp(n,M,p=[]){if(n===1){yield [...p,M];return}for(let i=0;i<=M;i++)yield* comp(n-1,M-i,[...p,i])}
const bit=(m,k)=>(m>>k)&1;
function tables(r,c){
 const T=[],n=c.length;
 function fill(k,R,C,v){
  if(k===r.length*n){if(!sum(C))T.push(v);return}
  const i=Math.floor(k/n),j=k%n;
  for(let x=0;x<=Math.min(R[i],C[j]);x++){
   if(j===n-1&&R[i]!==x)continue;
   const a=R.slice(),b=C.slice();a[i]-=x;b[j]-=x;
   fill(k+1,a,b,[...v,x]);
  }
 }
 fill(0,r,c,[]);return T;
}
function upper(r,c,M){
 let best=sum(r);
 for(let A=0;A<(1<<r.length);A++){
  let z=0,N=0;
  for(let i=0;i<r.length;i++){
   if(bit(A,i))N|=(M>>(i*c.length))&((1<<c.length)-1);
   else z+=r[i];
  }
  for(let j=0;j<c.length;j++)if(bit(N,j))z+=c[j];best=Math.min(best,z);
 }return best;
}
function bounds(r,c,M){
 ok(sum(r)===sum(c));
 return [sum(r)-upper(r,c,M^((1<<(r.length*c.length))-1)),upper(r,c,M)];
}
function additivity(r,c,M){
 const b=(i,j)=>bit(M,i*c.length+j);
 for(let i=0;i<r.length;i++)for(let k=0;k<r.length;k++)if(r[i]&&r[k]){
  for(let j=0;j<c.length;j++)for(let l=0;l<c.length;l++)if(c[j]&&c[l]&&b(i,j)+b(k,l)!==b(i,l)+b(k,j))return false;
 }return true;
}
const mass=(v,M)=>sum(v.map((x,i)=>x*bit(M,i)));
const out={oneSeparatorCell:0,identified:0,jointTwoSlices:0,strictPooling:0,sharp:[]};
for(const n of [2,3])for(let q=0;q<=3;q++)for(const r of comp(n,q))for(const c of comp(n,q)){
 const T=tables(r,c);
 for(let M=0;M<(1<<(n*n));M++){
  const b=bounds(r,c,M),S=T.map(v=>mass(v,M));
  ok(b[0]===Math.min(...S)&&b[1]===Math.max(...S));
  ok((b[0]===b[1])===additivity(r,c,M));out.identified+=+(b[0]===b[1]);out.oneSeparatorCell++;
 }
}
const X=[];for(let q=0;q<=2;q++)for(const r of comp(2,q))for(const c of comp(2,q))X.push([r,c]);
for(const [r,c] of X)for(const [s,t] of X)for(let M=0;M<16;M++){
 const A=bounds(r,c,M),B=bounds(s,t,M);
 const p=bounds(r.map((x,i)=>x+s[i]),c.map((x,i)=>x+t[i]),M),j=A.map((x,i)=>x+B[i]);
 const V=[];for(const u of tables(r,c))for(const w of tables(s,t))V.push(mass(u,M)+mass(w,M));
 ok(j[0]===Math.min(...V)&&j[1]===Math.max(...V));
 ok(p[0]<=j[0]&&j[1]<=p[1]);out.strictPooling+=+(j.join()!==p.join());out.jointTwoSlices++;
}
const examples=[[[[1,0],[1,0]],[[0,1],[0,1]]],[[[1,0],[0,1]],[[0,1],[1,0]]]];
for(const rows of examples){
 const M=9,a=bounds(...rows[0],M),b=bounds(...rows[1],M);
 out.sharp.push({rows,tight:[a[0]+b[0],a[1]+b[1]],pooled:bounds([1,1],[1,1],M),total:2});
}
console.log(JSON.stringify(out,null,2));