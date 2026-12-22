let seed=217;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function contract(n,rs){
 const D=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===j?0:Infinity));
 for(const [a,b,l,h] of rs){D[a][b]=Math.min(D[a][b],h);D[b][a]=Math.min(D[b][a],-l);}
 for(let k=0;k<=n;k++)for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);
 return D.some((x,i)=>x[i]<0)?null:D;
}
function lift(D,E,x){
 if(E.some((u,i)=>E.some((v,j)=>x[j]-x[i]>D[u][v])))return null;
 return D.map((_,v)=>Math.min(...E.map((u,i)=>x[i]+D[u][v])));
}
const ok=(X,rs)=>rs.every(([a,b,l,h])=>l<=X[b]-X[a]&&X[b]-X[a]<=h);
let contracts=0,tuples=0,accepted=0,rejectedContracts=0,boxFalse=0;
for(let z=0;z<5200;z++){
 const n=2+r(7);
 const rs=Array.from({length:n},(_,i)=>[i,i+1,0,1]);
 for(let i=0,m=r(7);i<m;i++){
  const a=r(n),b=a+1+r(n-a),x=r(b-a+1),y=r(b-a+1);
  rs.push([a,b,Math.min(x,y),Math.max(x,y)]);
 }
 const E=[0,...Array.from({length:n},(_,i)=>i+1).filter(()=>r(3)===0)];
 if(E.length===1)E.push(n);
 const exact=new Set();
 for(let m=0;m<1<<n;m++){const X=[0];for(let j=0;j<n;j++)X.push(X[j]+(m>>j&1));if(ok(X,rs))exact.add(E.map(u=>X[u]).join(','));}
 const D=contract(n,rs);
 contracts++;
 if(!D){if(exact.size)throw Error("cycle");rejectedContracts++;continue;}
 if(!exact.size)throw Error("spurious");
 let x=[0],seen=0;
 function visit(j){
  if(j===E.length){
   const y=lift(D,E,x),a=exact.has(x.join(','));
   tuples++;
   if(a!==!!y)throw Error("projection mismatch");
   if(y){seen++;accepted++;if(!ok(y,rs)||E.some((u,i)=>y[u]!==x[i]))throw Error("witness");}
   else if(E.every((u,i)=>-D[u][0]<=x[i]&&x[i]<=D[0][u]))boxFalse++;
   return;
  }
  for(let p=x[j-1];p<=x[j-1]+E[j]-E[j-1];p++){x[j]=p;visit(j+1);}
 }
 visit(1);if(seen!==exact.size)throw Error("lost tuples");
}
console.log(JSON.stringify({contracts,tuples,accepted,rejectedContracts,boxFalse},null,2));
