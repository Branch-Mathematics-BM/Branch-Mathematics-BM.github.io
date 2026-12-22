function shapes(n,L){let out=[];function go(A,left,k){if(!k){if(!left)out.push(A);return;}
 for(let j=Math.min(A.at(-1)??n,left-k+1);j>=Math.ceil(left/k);j--)go([...A,j],left-j,k-1);
 }go([],n,L);return out;}
function line(s,T){
 const n=s.reduce((a,b)=>a+b,0);
 let A=0,B=0,left=n;
 for(const k of s){const c=1-k**(1-T),m=Math.min(left,2*k);left-=m;A+=k*c/n;B+=(m-k)*c;}
 return {s,A,B};
}
let examined=0,shapeCount=0,first=null,strictIntermediateCases=0;
for(let n=4;n<=22;n++)for(let L=2;L<=Math.min(n-1,6);L++)for(let T=2;T<=8;T++){
 const S=shapes(n,L).map(s=>line(s,T)),ends=[S[0],S.at(-1)];
 for(let j=1;j<100;j++){
  const d=j/(n*100);let best=Math.min(...S.map(x=>x.A+d*x.B)),e=Math.min(...ends.map(x=>x.A+d*x.B));
  if(best<e-1e-10){strictIntermediateCases++;if(!first)first={n,L,T,d,lines:S,best:S.filter(x=>Math.abs(x.A+d*x.B-best)<1e-10)};}
  examined++;
 }
 shapeCount+=S.length;
}
const N=7,scale=25200n;
const exact=shapes(N,3).map(s=>{
 let A=0n,B=0n,left=N;
 for(let k of s){
  const c=scale-scale/BigInt(k*k),m=Math.min(left,2*k);left-=m;
  A+=BigInt(k)*c/BigInt(N);B+=BigInt(m-k)*c;
 }
 return {s,A,B};
});
// Every affine comparison over a closed segment follows from its endpoints.
const bounds=[[0n,1n],[15n,203n],[12n,119n],[1n,7n]],wins=[0,2,3];
const scores=(x,d)=>x.A*d[1]+x.B*d[0];
const boundaryChecks=[];
for(let i=0;i<3;i++){
 const chosen=exact[wins[i]],ds=bounds.slice(i,i+2);
 for(const d of ds)for(const x of exact)if(scores(chosen,d)>scores(x,d))throw Error("exact envelope");
 const mid=[ds[0][0]*ds[1][1]+ds[1][0]*ds[0][1],2n*ds[0][1]*ds[1][1]];
 if(exact.some((x,j)=>j!==wins[i]&&scores(chosen,mid)>=scores(x,mid)))throw Error("nonunique inside segment");
 boundaryChecks.push({shape:chosen.s,range:ds.map(d=>d.join("/"))});
}
console.log(JSON.stringify({examined,shapeCount,strictIntermediateCases,first,exact:{scale:String(scale),lines:exact.map(x=>({s:x.s,A:String(x.A),B:String(x.B)})),boundaryChecks}},null,2));
