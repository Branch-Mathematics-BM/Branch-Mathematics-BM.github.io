'use strict';
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
function poly(n,k,j){
  let dp=new Map([['0,0,0',1n]]);
  for(let t=0;t<n;t++){
    const nx=new Map(), add=(a,v)=>nx.set(a,(nx.get(a)||0n)+v);
    for(const [key,v] of dp){
      const [r,c,h]=key.split(',').map(Number);
      add([0,c,h].join(),v);
      add([Math.min(k,r+1),Math.min(j+1,c+(r===k-1)),h+1].join(),v);
    }
    dp=nx;
  }
  const A=Array(n+1).fill(0n);
  for(const [key,v] of dp){const [,c,h]=key.split(',').map(Number);if(c===j)A[h]+=v;}
  return A;
}
function split(B){
  const n=B.length-1;
  let row=B.slice(),L=[],R=[];
  for(let k=0;k<=n;k++){
    const pad=BigInt(n-k);L.push(row[0]<<pad);R.push(row.at(-1)<<pad);
    row=row.slice(0,-1).map((x,i)=>x+row[i+1]);
  }
  return [L,R.reverse()];
}
const max=a=>a.reduce((x,y)=>x>y?x:y);
function certify(A,levels,middleHalf){
  const n=A.length-1;
  let den=Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((x,y)=>x*y,1n);
  let cells=[A.map((x,h)=>x*(den/choose(n,h)))];
  if(middleHalf){const [L,R]=split(cells[0]);cells=[split(L)[1],split(R)[0]];den<<=BigInt(2*n);}
  for(let t=0;t<levels;t++){cells=cells.flatMap(split);den<<=BigInt(n);}
  const upper=max(cells.map(max)),lower=max(cells.map(a=>max([a[0],a.at(-1)])));
  if(lower>upper)throw Error('cert order');
  return {lowerNumerator:String(lower),upperNumerator:String(upper),denominator:String(den),
    decimal:[Number(lower)/Number(den),Number(upper)/Number(den)],cells:cells.length};
}
let fixtures=0, coeffChecks=0;
for(let n=1;n<=10;n++)for(let k=1;k<=n;k++){
 const hist=Array.from({length:n+1},()=>Array(n+1).fill(0n));
 for(let i=0;i<1<<n;i++){
   const bits=i.toString(2),h=(bits.match(/1/g)||[]).length;
   const j=(bits.match(/1+/g)||[]).filter(x=>x.length>=k).length;
   hist[j][h]++;
 }
 for(let j=0;j<=n;j++){
   if(poly(n,k,j).join()!==hist[j].join())throw Error('coefficients');
   fixtures++;coeffChecks+=n+1;
 }
}
const a=poly(4,1,2),cert=certify(a,10,true),p=(3-Math.sqrt(3))/2,f=p=>3*p*p-4*p*p*p+p**4;
if(cert.decimal[0]>f(p)+1e-12||cert.decimal[1]<f(p)-1e-12)throw Error('algebraic check');
const b=poly(10,2,2),more=certify(b,9,true);
console.log(JSON.stringify({fixtures,coeffChecks,fixture:{wordCounts:a.map(String),endpointValues:[f(.25),f(.75)],argmax:p,algebraicValue:f(p),cert},largerFixture:{wordCounts:b.map(String),...more}},null,2));
