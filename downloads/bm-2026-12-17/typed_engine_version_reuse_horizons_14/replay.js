'use strict';
const parity=x=>{let v=0;while(x){v^=1;x&=x-1;}return v;};
function rowStep(rows,r){return rows.reduce((v,x,i)=>v^((r>>i&1)?x:0),0);}
function stateStep(rows,x){return rows.reduce((v,r,i)=>v|(parity(r&x)<<i),0);}
function rowSeq(rows,h){
 let r=1;return Array.from({length:h+1},()=>{const p=r;r=rowStep(rows,r);return p;});
}
function colSeq(rows,x,h){
 return Array.from({length:h+1},()=>{const p=x&1;x=stateStep(rows,x);return p;});
}
const O={matrixPairs:0,instanceChecks:0,maxFirstUniversal:0,maxFirstSpecific:0,lateSpecificAfterUniversalHorizon:0,
 firstUniversalHistogram:{},firstSpecificHistogram:{},sharp:[]};
const d=3,N=1<<d,M=N**d,H=2*d+2;
const bank=Array.from({length:M},(_,i)=>{
 const a=Array.from({length:d},(_,j)=>(i>>(d*j))&(N-1));
 return {rows:rowSeq(a,H), seq:Array.from({length:N},(_,x)=>colSeq(a,x,H))};
});
const first=(x,y)=>x.findIndex((v,i)=>v!==y[i]);
function add(o,k){o[k<0?'never':k]=(o[k<0?'never':k]||0)+1;}
for(const a of bank)for(const b of bank){
 const f=first(a.rows,b.rows); O.matrixPairs++;
 if(f>d)throw Error('universal horizon');
 O.maxFirstUniversal=Math.max(O.maxFirstUniversal,f);
 add(O.firstUniversalHistogram,f);
 for(let x=0;x<N;x++){
  const z=first(a.seq[x],b.seq[x]);
  const p=a.rows.findIndex((r,i)=>parity((r^b.rows[i])&x));
  if(p!==z||z>2*d-1)throw Error('instance horizon');
  O.instanceChecks++;add(O.firstSpecificHistogram,z);
  if(z>d)O.lateSpecificAfterUniversalHorizon++;
  O.maxFirstSpecific=Math.max(O.maxFirstSpecific,z);
 }
}
for(let n=1;n<=12;n++){
 const a=Array.from({length:n},(_,j)=>j<n-1?2<<j:0),b=a.slice();b[n-1]=1;
 const x=1<<(n-1),hu=first(rowSeq(a,2*n),rowSeq(b,2*n)),hs=first(colSeq(a,x,2*n),colSeq(b,x,2*n));
 if(hu!==n||hs!==2*n-1)throw Error('sharp');
 O.sharp.push({dimension:n,universal:hu,instance:hs});
}
console.log(JSON.stringify(O,null,2));
