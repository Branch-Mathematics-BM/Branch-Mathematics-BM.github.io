"use strict";
let seed=155;
function pick(d){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%d;}
function floyd(n,E){
 const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
 for(const [u,v,w] of E)D[u][v]=Math.min(D[u][v],w);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D.some((d,i)=>d[i]<0)?null:D;
}
function feasible(n,E){
 const d=Array(n).fill(0);
 for(let i=0;i<n;i++){
   let changed=false;
   for(const [u,v,w] of E)if(d[u]+w<d[v]){d[v]=d[u]+w;changed=true;}
   if(!changed)return d;
 }
 return null;
}
function verify(p,E){if(E.some(([a,b,c])=>p[b]-p[a]>c))throw Error("witness");}
let cases=0,crossingCases=0,alertChecks=0,rangeChecks=0,enumerated=0,inconsistent=0;
for(let test=0;test<12000;test++){
 const n=3+pick(7), seedWord=Array.from({length:n},()=>pick(2));
 const known=seedWord.map(x=>pick(3)?-1:x);
 const reports=[];
 for(let t=0,J=2+pick(7);t<J;t++){
   const a=pick(n),b=a+1+pick(n-a), tot=seedWord.slice(a,b).reduce((p,q)=>p+q,0);
   const d=pick(4)===0?pick(b-a+1):tot, lo=pick(2)?d:Math.max(0,d-1),hi=pick(2)?d:Math.min(b-a,d+1);
   reports.push([a,b,lo,hi]);
 }
 if(reports.some(([a,b])=>reports.some(([c,d])=>a<c&&c<b&&b<d)))crossingCases++;
 const E=[];
 for(let i=0;i<n;i++){
   const x=known[i];E.push([i,i+1,x<0?1:x],[i+1,i,x<0?0:-x]);
 }
 for(const [a,b,l,h] of reports)E.push([a,b,h],[b,a,-l]);
 const ref=[];
 for(let mask=0;mask<(1<<n);mask++){
   let p=[0],r=0,m=0,ok=true;enumerated++;
   for(let j=0;j<n;j++){
     const x=(mask>>>j)&1;
     if(known[j]>=0&&known[j]!==x){ok=false;break;}
     p.push(p[j]+x);r=x?r+1:0;m=Math.max(r,m);
   }
   if(ok&&reports.every(([a,b,l,h])=>l<=p[b]-p[a]&&p[b]-p[a]<=h))ref.push([p,m]);
 }
 const D=floyd(n+1,E);
 if(!!D!==!!ref.length)throw Error("consistency");
 if(!D){inconsistent++;continue;}
 cases++;
 for(let a=0;a<n;a++)for(let b=a+1;b<=n;b++){
   const vals=ref.map(([p])=>p[b]-p[a]);
   if(D[a][b]!==Math.max(...vals)||-D[b][a]!==Math.min(...vals))throw Error("range");
   verify(D[a],E);verify(D[b],E);rangeChecks++;
 }
 for(let k=1;k<=n+1;k++){
   const Q=E.slice();let yes=false;
   for(let a=0;a+k<=n;a++){Q.push([a,a+k,k-1]);yes||=D[a][a+k]===k;}
   const witness=feasible(n+1,Q);
   if(witness)verify(witness,Q);
   if(yes!==ref.some(([,m])=>m>=k)||!!witness!==ref.some(([,m])=>m<k))throw Error("alert");
   alertChecks++;
 }
}
console.log(JSON.stringify({contracts:cases+inconsistent,crossingCases,inconsistent,rangeChecks,alertChecks,enumerated},null,2));
