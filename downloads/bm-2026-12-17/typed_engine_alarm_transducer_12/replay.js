'use strict';
function scan(bits,k,x){
 let e=0;for(const b of bits){if(!b)x=0;else if(x<k&&++x===k)e++;}
 return [x,e];
}
// A: all-low block with capped length. R: at least one reset.
function evalS(S,k,x){
 if(S[0]==='A'){const y=Math.min(k,x+S[1]);return [y,+(x<k&&y===k)];}
 return [S[2],S[3]+(x<k&&x+S[1]>=k?1:0)];
}
function join(a,b,k){
 if(a[0]==='A'&&b[0]==='A')return ['A',Math.min(k,a[1]+b[1])];
 const p=a[0]==='A'?Math.min(k,a[1]+b[1]):a[1];
 const t=b[0]==='A'?Math.min(k,a[2]+b[1]):b[2];
 const [u,n]=evalS(a,k,k), [,m]=evalS(b,k,u);
 return ['R',p,t,n+m];
}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const O={words:0,stateComparisons:0,splitComparisons:0,descriptorCounts:[],countOnlyWitness:null};
for(let k=1;k<=6;k++){
 const fwd=new Map(),rev=new Map();
 for(let n=0;n<=11;n++)for(let w=0;w<1<<n;w++){
  const b=Array.from({length:n},(_,i)=>w>>i&1), A=['A',0];
  const L=[A],R=Array(n+1);R[n]=A;
  for(let i=0;i<n;i++)L.push(join(L[i],b[i]?['A',1]:['R',0,0,0],k));
  for(let i=n-1;i>=0;i--)R[i]=join(b[i]?['A',1]:['R',0,0,0],R[i+1],k);
  const S=L[n], signature=[];
  for(let x=0;x<=k;x++){
   const r=scan(b,k,x);
   if(!eq(r,evalS(S,k,x)))throw Error('row mismatch');
   signature.push(r);O.stateComparisons++;
  }
  const D=JSON.stringify(S), F=JSON.stringify(signature);
  if((fwd.has(D)&&fwd.get(D)!==F)||(rev.has(F)&&rev.get(F)!==D))throw Error('canonical mismatch');
  fwd.set(D,F);rev.set(F,D);
  for(let cut=0;cut<=n;cut++){
   if(!eq(join(L[cut],R[cut],k),S))throw Error('split mismatch');
   O.splitComparisons++;
  }
  O.words++;
 }
 O.descriptorCounts.push({k,distinct:fwd.size,tableRows:k+1});
}
const k=3;
const first=[1,0,0], second=[0,1,0], incoming=2;
const witness={k,first,second,incoming,fromZero:[scan(first,k,0),scan(second,k,0)],
               fromIncoming:[scan(first,k,incoming),scan(second,k,incoming)]};
if(!eq(witness.fromZero[0],witness.fromZero[1])||eq(witness.fromIncoming[0],witness.fromIncoming[1]))
 throw Error('witness');
O.countOnlyWitness=witness;
console.log(JSON.stringify(O,null,2));
