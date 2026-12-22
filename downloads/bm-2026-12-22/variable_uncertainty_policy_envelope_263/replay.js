function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a)}
function rat(n,d=1){if(d<0){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function mid(a,b){return rat(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1])}
function line(z,k){const d=z.d.slice().sort((a,b)=>b-a);return {p:z.b+d.slice(0,k).reduce((s,v)=>s+v,0),m:d[k]||0}}
function val(L,t){return L.p*t[1]+L.m*t[0]}
let points=0,segments=0;
function envelope(P,K){
 const out=[];
 for(let k=0;k<K;k++){
  const L=P.map(z=>line(z,k)),R=[[0,1],[1,1]];
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   if(L[i].m===L[j].m)continue;
   const t=rat(L[j].p-L[i].p,L[i].m-L[j].m);if(cmp(t,[0,1])>0&&cmp(t,[1,1])<0)R.push(t);
  }
  R.sort(cmp);const Q=R.filter((z,i)=>i===0||cmp(z,R[i-1])!==0);points+=Q.length;
  for(let j=1;j<Q.length;j++){
   const a=Q[j-1],b=Q[j],t=mid(a,b);
   let best=0;for(let i=1;i<L.length;i++)if(val(L[i],t)<val(L[best],t))best=i;
   out.push({k,a,b,index:best,p:L[best].p,m:L[best].m});segments++;
  }
 }
 return out;
}
let cases=0,gridChecks=0,slopeChecks=0,strictReentry=0;
function run(P,K){
 const E=envelope(P,K);
 for(let i=1;i<E.length;i++){
  if(E[i-1].m<E[i].m)throw Error("concavity");slopeChecks++;
 }
 for(let k=0;k<K;k++)for(let j=0;j<=100;j++){
  const t=rat(j,100),L=P.map(z=>line(z,k)),trueValue=Math.min(...L.map(l=>val(l,t))),s=E.find(e=>e.k===k&&cmp(e.a,t)<=0&&cmp(e.b,t)>=0);
  if(!s||val(s,t)!==trueValue)throw Error("envelope");gridChecks++;
 }
 const seq=[];for(const s of E)if(seq[seq.length-1]!==s.index)seq.push(s.index);
 if(new Set(seq).size<seq.length)strictReentry++;
 cases++;return E;
}
let seed=263;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<1000;j++){
 const K=2+Math.floor(random()*6),n=2+Math.floor(random()*8),P=Array.from({length:n},()=>({b:Math.floor(random()*20),d:Array.from({length:1+Math.floor(random()*7)},()=>Math.floor(random()*10))}));
 run(P,K);
}
const P=[{b:0,d:[9,1,1]},{b:2,d:[4,4,4]}];
const example={P,envelope:run(P,3)};
console.log(JSON.stringify({cases,points,segments,gridChecks,slopeChecks,strictReentry,example},null,2));
