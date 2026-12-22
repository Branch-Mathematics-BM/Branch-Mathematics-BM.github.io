function product(a){return a.reduce((s,v)=>s*v,1)}
function gain(r,x){return Math.min(r,product(x))+Math.min(1-r,product(x.map(v=>1-v)))}
function cap(a,b,R){
 const lo=product(a),hi=product(b);
 if(R<lo-1e-13||R>hi+1e-13)return null;
 if(R<=lo)return a.slice();if(R>=hi)return b.slice();
 const f=z=>a.map((v,i)=>Math.max(v,Math.min(b[i],z)));
 let l=0,h=1;
 for(let k=0;k<60;k++){const m=(l+h)/2;if(product(f(m))<R)l=m;else h=m;}
 return f((l+h)/2);
}
function solve(r,a,b){
 const n=a.length,order=Array.from({length:n},(_,i)=>i).sort((i,j)=>a[i]-a[j]||b[i]-b[j]||i-j);
 const A=Array(n+1).fill(1),B=Array(n+1).fill(1);
 for(let k=n-1;k>=0;k--){A[k]=A[k+1]*a[order[k]];B[k]=B[k+1]*(1-a[order[k]]);}
 let p=1,q=1,best=-1,split=0;
 for(let k=0;k<=n;k++){
  const g=Math.min(r,p*A[k])+Math.min(1-r,q*B[k]);
  if(g>best){best=g;split=k;}
  if(k<n){p*=b[order[k]];q*=1-b[order[k]];}
 }
 let witness=a.slice();for(let k=0;k<split;k++)witness[order[k]]=b[order[k]];
 let type="prefix",U=cap(a,b,r),Z=cap(b.map(v=>1-v),a.map(v=>1-v),1-r);if(Z)Z=Z.map(v=>1-v);
 for(const [label,x] of [["one-cap",U],["zero-cap",Z]])if(x&&gain(r,x)>best){best=gain(r,x);witness=x;type=label;}
 const old=Math.max(gain(r,a),gain(r,b),U?gain(r,U):-1,Z?gain(r,Z):-1);
 return {best,witness,type,split,order,old};
}
let cases=0,vertexChecks=0,gridChecks=0,witnessChecks=0,oldFailures=0,commonCases=0,maxOldGap=0,firstCounter=null;
function run(r,a,b,N){
 const n=a.length,S=solve(r,a,b),{best,witness,old}=S;
 cases++;
 if(witness.some((v,i)=>v<a[i]-1e-10||v>b[i]+1e-10)||Math.abs(gain(r,witness)-best)>1e-10)throw Error("witness");
 witnessChecks++;
 for(let mask=0;mask<(1<<n);mask++){
  const x=a.map((v,i)=>(mask>>i)&1?b[i]:v);
  if(gain(r,x)>best+1e-10)throw Error("vertex");
  vertexChecks++;
 }
 if(N>0){
  function rec(i,x){if(i===n){if(gain(r,x)>best+1e-10)throw Error("grid");gridChecks++;return;}for(let j=0;j<=N;j++)rec(i+1,[...x,a[i]+(b[i]-a[i])*j/N]);}
  rec(0,[]);
 }
 if(Math.max(...a)<=Math.min(...b)){commonCases++;if(best>old+1e-10)throw Error("common box old result");}
 if(best>old+1e-10){oldFailures++;maxOldGap=Math.max(maxOldGap,best-old);if(!firstCounter)firstCounter={r,a,b,...S};}
 return S;
}
const intervals=[];for(let i=0;i<=5;i++)for(let j=i;j<=5;j++)intervals.push([i/5,j/5]);
for(let k=0;k<=10;k++)for(const A of intervals)for(const B of intervals)run(k/10,[A[0],B[0]],[A[1],B[1]],8);
let seed=248;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<3500;j++){
 const n=3+Math.floor(random()*7),a=[],b=[];
 for(let i=0;i<n;i++){const x=random(),y=random();a.push(Math.min(x,y));b.push(Math.max(x,y));}
 run(random(),a,b,n<=5?3:0);
}
const simple={r:.5,a:[0,.7],b:[.3,1],...run(.5,[0,.7],[.3,1],16)};
console.log(JSON.stringify({cases,vertexChecks,gridChecks,witnessChecks,oldFailures,commonCases,maxOldGap,firstCounter,simple},null,2));
