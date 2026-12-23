function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a)}
function rat(n,d=1){if(d<0){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function mid(a,b){return rat(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1])}
function line(z,k){const d=z.d.slice().sort((a,b)=>b-a);return {p:z.b+d.slice(0,k).reduce((s,v)=>s+v,0),m:d[k]||0}}
function val(L,t){return L.p*t[1]+L.m*t[0]}
function pop(x){let s=0;while(x){x&=x-1;s++;}return s}
function cells(P,K){
 const out=[];
 for(let k=0;k<K;k++){
  const L=P.map(z=>line(z,k)),R=[[0,1],[1,1]];
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   if(L[i].m===L[j].m)continue;
   const t=rat(L[j].p-L[i].p,L[i].m-L[j].m);if(cmp(t,[0,1])>0&&cmp(t,[1,1])<0)R.push(t);
  }
  R.sort(cmp);const Q=R.filter((z,i)=>i===0||cmp(z,R[i-1])!==0);
  for(let i=1;i<Q.length;i++){
   const t=mid(Q[i-1],Q[i]),values=L.map(l=>val(l,t)),v=Math.min(...values);let mask=0;
   for(let j=0;j<values.length;j++)if(values[j]===v)mask|=1<<j;
   out.push({k,a:Q[i-1],b:Q[i],mask});
  }
 }
 return out;
}
function envelopeSubset(P,K){
 const C=cells(P,K),masks=[...new Set(C.map(c=>c.mask))];
 let best=(1<<P.length)-1;
 for(let S=1;S<1<<P.length;S++)if(pop(S)<pop(best)&&masks.every(m=>(m&S)!==0))best=S;
 return {best,C};
}
function pairwise(P,K){
 const A=P.map(z=>Array.from({length:K+1},(_,k)=>line(z,k).p));
 let mask=0;
 for(let i=0;i<P.length;i++)if(!A.some((y,j)=>j!==i&&y.every((v,k)=>v<=A[i][k])&&(y.some((v,k)=>v<A[i][k])||j<i)))mask|=1<<i;
 return mask;
}
let cases=0,cellChecks=0,gridChecks=0,subsetChecks=0,strictSavings=0,maxSavings=0;
function run(P,K){
 const {best,C}=envelopeSubset(P,K),prior=pairwise(P,K);
 if(pop(best)>pop(prior))throw Error("pairwise upper");
 const all=(1<<P.length)-1;
 function cost(S,k,t){return Math.min(...P.map((p,i)=>(S>>i)&1?val(line(p,k),t):Infinity));}
 for(const c of C){
  for(const t of [c.a,mid(c.a,c.b),c.b])if(cost(best,c.k,t)!==cost(all,c.k,t))throw Error("cell");cellChecks+=3;
 }
 for(let S=1;S<1<<P.length;S++)if(pop(S)<pop(best)){if(C.every(c=>c.mask&S))throw Error("minimum");subsetChecks++;}
 for(let k=0;k<K;k++)for(let j=0;j<=40;j++){const t=rat(j,40);if(cost(best,k,t)!==cost(all,k,t))throw Error("grid");gridChecks++;}
 if(pop(best)<pop(prior)){strictSavings++;maxSavings=Math.max(maxSavings,pop(prior)-pop(best));}cases++;
 return {P,K,best,prior,selectedIndices:P.map((_,i)=>i).filter(i=>(best>>i)&1),cells:C};
}
let seed=264;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<1200;j++){
 const K=1+Math.floor(random()*5),n=2+Math.floor(random()*8),P=Array.from({length:n},()=>({b:Math.floor(random()*15),d:Array.from({length:K},()=>Math.floor(random()*12))}));run(P,K);
}
const example=run([{b:4,d:[2]},{b:0,d:[8]},{b:5,d:[0]}],1);
console.log(JSON.stringify({cases,cellChecks,gridChecks,subsetChecks,strictSavings,maxSavings,example},null,2));
