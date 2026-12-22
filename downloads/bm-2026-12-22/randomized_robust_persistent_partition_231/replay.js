function shapes(n,L){const R=[];function f(A,left,k){
 if(!k){if(!left)R.push(A);return;}
 for(let j=Math.min(A.at(-1)??n,left-k+1);j>=Math.ceil(left/k);j--)f([...A,j],left-j,k-1);
 }f([],n,L);return R;}
function grid(n,d){const R=[];function f(A,left){
 if(A.length===n-1){R.push([...A,left].map(x=>x/d));return;}
 for(let i=0;i<=left;i++)f([...A,i],left-i);
 }f([],d);return R;}
function loss(x,T){let q=x.reduce((a,b)=>a+b,0);return q?q-x.reduce((a,b)=>a+b**T,0)/q**(T-1):0;}
function comb(n,k){const R=[];function f(A,i){if(A.length===k){R.push(A);return;}
 for(let j=i;j<=n-(k-A.length);j++)f([...A,j],j+1);
 }f([],0);return R;}
let comparisons=0,shapeChecks=0,strictVsFixed=0;
for(let n=2;n<=7;n++){
 const G=grid(n,n<=5?12:8),C=Array.from({length:n+1},(_,s)=>comb(n,s));
 for(let T=2;T<=5;T++)for(let L=1;L<=n;L++){
  const minUniform=((n-L+1)-(n-L+1)**(2-T))/n;
  const minFixed=1-Math.ceil(n/L)**(1-T);
  if(minUniform<minFixed-1e-10)strictVsFixed++;
  const S=shapes(n,L);
  for(const p of G){
   const avg=Array.from({length:n+1},(_,k)=>k?C[k].reduce((a,I)=>a+loss(I.map(i=>p[i]),T),0)/C[k].length:0);
   for(const s of S){
    const phi=s.reduce((a,k)=>a+avg[k],0);
    const u=s.reduce((a,k)=>a+k*(1-k**(1-T))/n,0);
    if(phi>u+1e-9)throw Error("uniform maximum");
    if(s===S[0]&&Math.abs(u-minUniform)>1e-9)throw Error("optimal uniform");
    comparisons++;
   }
  }
  shapeChecks+=S.length;
 }
}
const examples=[{n:4,L:2,T:3},{n:7,L:3,T:3},{n:9,L:3,T:2}].map(({n,L,T})=>({n,L,T,fixed:1-Math.ceil(n/L)**(1-T),randomized:(n-L+1-(n-L+1)**(2-T))/n,postDrawWorst:1-(n-L+1)**(1-T)}));
console.log(JSON.stringify({comparisons,shapeChecks,strictVsFixed,examples},null,2));
