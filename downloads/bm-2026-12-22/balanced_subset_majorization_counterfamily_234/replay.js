function design(k){
 const n=2*k+1,C=k*(k-1)/2,D=2*n*C;
 const seq=(start,count)=>Array.from({length:count},(_,i)=>start+i);
 const X=seq(0,k),Y=seq(k,k+1);
 const cap=[[X,2*k*C],...Y.map(i=>[Y.filter(j=>i!==j),2*C])];
 const overlap=seq(0,k-1),a=k-1,b=k,Z=seq(k+1,k);
 const alternate=[[[...overlap,a],k*C],[[...overlap,b],k*C],[Z,(k+2)*C]];
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)alternate.push([[a,b,...Z.filter((_,z)=>z!==i&&z!==j)],k]);
 return {k,n,C,D,cap,alternate};
}
function check(n,k,D,rows){
 const counts=Array(n).fill(0);let total=0;
 const seen=new Set();
 for(const [S,w] of rows){
  if(S.length!==k||new Set(S).size!==k||w<=0||seen.has(S.slice().sort((a,b)=>a-b).join(",")))throw Error("invalid subset");
  seen.add(S.slice().sort((a,b)=>a-b).join(","));total+=w;S.forEach(i=>counts[i]+=w);
 }
 if(total!==D||counts.some(c=>c*n!==D*k))throw Error("balance");
 return rows.map(r=>r[1]).sort((a,b)=>b-a);
}
let cases=0,membershipChecks=0,subsets=0,example,k2;
for(let k=2;k<=65;k++){
 const {n,D,cap,alternate}=design(k),p=check(n,k,D,cap),q=check(n,k,D,alternate);
 const s=(a,j)=>a.slice(0,j).reduce((u,v)=>u+v,0);
 if(k===2){if(s(p,1)!==s(q,1)||s(p,3)!==s(q,3))throw Error("pair control");k2="same two prefixes";continue;}
 if(s(p,1)<=s(q,1)||s(p,3)>=s(q,3))throw Error("prefix separation");
 if(s(p,1)*n!==k*D||s(p,3)*n!==(k+2)*D||2*n*s(q,3)!==(3*k+2)*D)throw Error("formula");
 cases++;membershipChecks+=2*n;subsets+=p.length+q.length;
 if(k===3)example={n,k,cap:{D,rows:cap,prefix1:s(p,1),prefix3:s(p,3)},alternate:{D,rows:alternate,prefix1:s(q,1),prefix3:s(q,3)}};
}
console.log(JSON.stringify({cases,membershipChecks,subsets,k2,example},null,2));
