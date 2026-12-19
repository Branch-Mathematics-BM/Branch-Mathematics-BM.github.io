"use strict";
function prefixMax(s,k,L){
 const first=s===k?k+1:k-s;
 return L<first?0:1+Math.floor((L-first)/(k+1));
}
function closed(k,L){
 const n=k+1,a=Array(n*n).fill(null);
 function add(s,e,l,h){
  const j=s*n+e,p=a[j];a[j]=p?[Math.min(p[0],l),Math.max(p[1],h)]:[l,h];
 }
 for(let s=0;s<n;s++){
  const e=Math.min(k,s+L),score=Number(s<k&&e===k);
  add(s,e,score,score);
  for(let e=0;e<n;e++)if(L>=e+1){
   const alarm=Number(e===k);
   add(s,e,alarm,alarm+prefixMax(s,k,L-e-1));
  }
 }
 return a;
}
function brute(k,L){
 const n=k+1,a=Array(n*n).fill(null);
 for(let s=0;s<n;s++)for(let b=0;b<2**L;b++){
  let e=s,z=0;
  for(let j=0;j<L;j++){
   if((b>>j)&1){z+=Number(e===k-1);e=Math.min(k,e+1);}else e=0;
  }
  const ix=s*n+e,p=a[ix];a[ix]=p?[Math.min(p[0],z),Math.max(p[1],z)]:[z,z];
 }
 return a;
}
function power(k,L){
 const n=k+1;let products=0;
 function mult(a,b){
  const z=Array(n*n).fill(null);products++;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(a[i*n+j])for(let h=0;h<n;h++)if(b[j*n+h]){
   const ix=i*n+h,v=z[ix],l=a[i*n+j][0]+b[j*n+h][0],u=a[i*n+j][1]+b[j*n+h][1];
   z[ix]=v?[Math.min(v[0],l),Math.max(v[1],u)]:[l,u];
  }
  return z;
 }
 let a=brute(k,0),b=brute(k,1);
 while(L){if(L%2)a=mult(a,b);L=Math.floor(L/2);if(L)b=mult(b,b);}
 return {a,products};
}
let bruteMatrices=0,bruteWords=0,powerMatrices=0,entries=0;
function test(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error("matrix mismatch");entries+=a.length;}
for(let k=1;k<=10;k++)for(let L=0;L<=14;L++){
 test(closed(k,L),brute(k,L));bruteMatrices++;bruteWords+=(k+1)*2**L;
}
for(let k=1;k<=18;k++)for(const L of [0,1,2,3,7,21,63,128,129,1025,10**6,10**9]){
 test(closed(k,L),power(k,L).a);powerMatrices++;
}
const k=12,L=1000000,p=power(k,L);
console.log(JSON.stringify({bruteMatrices,bruteWords,powerMatrices,entries,example:{
 k,L,densePowerProducts:p.products,closedMatrixEntries:(k+1)**2,fromZeroToZero:p.a[0],fromZeroToCapped:p.a[k]
}},null,2));
