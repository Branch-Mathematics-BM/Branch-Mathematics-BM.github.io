// Run 338: exact independent-outage law compatibility and receipt bounds.
const Q=4n;
const bit=(m,i)=>!!(m&(1<<i));
function prodWeight(A,B,p){
 if(A&B)return 0n;
 let w=1n;for(let i=0;i<p.length;i++)w*=bit(A,i)?Q-p[i]:bit(B,i)?p[i]:Q;
 return w;
}
function rank(a,b,j){return a.I[j][0]-b.I[j][0]||a.id-b.id;}
function compat(R,active,j){let l=-Infinity,u=Infinity;for(const e of R)if(bit(active,e.id)){l=Math.max(l,e.I[j][0]);u=Math.min(u,e.I[j][1]);}return l<=u;}
function canonical(R,p,L){
 const n=p.length,all=R.reduce((m,e)=>m|1<<e.id,0),absent=prodWeight(0,all,p),J=1<<L;
 const F=Array.from({length:L},(_,j)=>R.map(e=>[1<<e.id,R.reduce((m,f)=>m|((rank(f,e,j)>0||f.I[j][1]<e.I[j][0])?1<<f.id:0),0)]));
 const intersections=Array(J).fill(0n);intersections[0]=Q**BigInt(n);
 let leaves=0;
 for(let S=1;S<J;S++){
  const laws=Array.from({length:L},(_,j)=>j).filter(j=>bit(S,j));let ans=absent;
  function dfs(k,A,B){
   if(A&B)return;
   if(k===laws.length){ans+=prodWeight(A,B,p);leaves++;return;}
   for(const [a,b] of F[laws[k]])dfs(k+1,A|a,B|b);
  }
  dfs(0,0,0);intersections[S]=ans;
 }
 let union=0n;
 for(let S=1;S<J;S++){let k=0;for(let x=S;x;x&=x-1)k++;union+=(k%2?1n:-1n)*intersections[S];}
 return {intersections,union,leaves};
}
function direct(R,p,L){
 const n=p.length,J=1<<L,ALL=(1<<n)-1,ints=Array(J).fill(0n);let union=0n;const byMask=[];
 for(let D=0;D<=ALL;D++){
  const active=ALL^D,w=prodWeight(active,D,p);
  let H=0;for(let j=0;j<L;j++)if(compat(R,active,j))H|=1<<j;
  for(let s=0;s<J;s++)if((s&H)===s)ints[s]+=w;
  if(H)union+=w;byMask.push([D,w,H]);
 }
 return {intersections:ints,union,byMask};
}
function receipt(R,L,B){
 const S=new Set();for(let j=0;j<L;j++)for(let k=0;k<2;k++){
  const sorted=R.slice().sort((a,b)=>(k===0?b.I[j][0]-a.I[j][0]:a.I[j][1]-b.I[j][1])||b.c-a.c||a.id-b.id);
  let cost=0;for(const e of sorted){S.add(e.id);cost+=e.c;if(cost>B)break;}
 }
 return R.filter(e=>S.has(e.id));
}
function countTail(R,p,B){
 let dist=[1n];for(const e of R){const next=new Array(dist.length+e.c).fill(0n);for(let i=0;i<dist.length;i++){next[i]+=dist[i]*(Q-p[e.id]);next[i+e.c]+=dist[i]*p[e.id];}dist=next;}
 return dist.slice(B+1).reduce((a,b)=>a+b,0n);
}
let state=338;function rand(){return (state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32;}
let families=0,subsets=0,enumeratedMasks=0,canonicalLeaves=0,receiptChecks=0,positiveAssoc=0,strictInd=0,strictReceipt=0,tailLoose=0,budgetTight=0,maxGap=0,example=null;
for(let L=1;L<=3;L++)for(let t=0;t<300;t++){
 const n=3+t%8,p=Array.from({length:n},()=>BigInt(Math.floor(rand()*5)));
 const R=Array.from({length:n},(_,id)=>({id,c:1+Math.floor(rand()*3),I:Array.from({length:L},()=>{const a=Math.floor(rand()*9)-4;return [a,a+Math.floor(rand()*5)];})}));
 const D=direct(R,p,L),C=canonical(R,p,L),den=Q**BigInt(n);
 if(D.union!==C.union||D.intersections.some((x,i)=>x!==C.intersections[i]))throw Error("canonical");
 families++;subsets+=C.intersections.length;enumeratedMasks+=D.byMask.length;canonicalLeaves+=C.leaves;
 const marginal=Array.from({length:L},(_,j)=>C.intersections[1<<j]);
 const scale=den**BigInt(L),ind=scale-marginal.reduce((a,b)=>a*(den-b),1n),uni=C.union*den**BigInt(L-1);
 if(uni>ind||marginal.some(x=>x>C.union))throw Error("association");
 if(C.intersections[(1<<L)-1]*den**BigInt(L-1)<marginal.reduce((a,b)=>a*b,1n))throw Error("intersection association");
 positiveAssoc+=2;if(uni<ind)strictInd++;
 const gap=Number(ind-uni)/Number(scale);
 if(gap>maxGap){maxGap=gap;example={L,n,p:p.map(String),R,marginal:marginal.map(String),union:String(C.union),den:String(den),independentNumerator:String(ind),independentDenominator:String(scale),gap};}
 let prev=den;
 for(let B=0;B<=3;B++){
  const S=receipt(R,L,B),r=canonical(S,p,L),tail=countTail(R,p,B);
  let e=0n,tProb=0n;
  for(const [d,w,H] of D.byMask){
   const alive=((1<<n)-1)^d,ok=Array.from({length:L},(_,j)=>compat(S,alive,j)).some(Boolean);
   const cost=R.reduce((s,v)=>s+(bit(d,v.id)?v.c:0),0);
   if(cost<=B&&ok!==!!H)throw Error("receipt budget");
   if(cost>B)tProb+=w;
   if(ok&&!H)e+=w;
   if(!ok&&H)throw Error("monotone");
  }
  if(tProb!==tail||r.union-C.union!==e||e>tail||r.union>prev)throw Error("receipt bound");
  receiptChecks++;if(e>0n)strictReceipt++;if(e<tail)tailLoose++;if(e===tail&&e>0n)budgetTight++;
  prev=r.union;
 }
}
// Sharp lower and upper law dependence examples. Each law has one fixed
// incompatible pair with one certain survivor, other reading deleted w.p.1/4.
let examples=[];
for(let L=1;L<=6;L++){
 const n=L+1,p=[0n,...Array(L).fill(1n)],den=Q**BigInt(n);
 const R=Array.from({length:n},(_,id)=>({id,I:Array.from({length:L},(_,j)=>id===0?[0,0]:id===j+1?[1,1]:[-1,2])}));
 const full=direct(R,p,L),max=Q**BigInt(n-1),ind=den-3n**BigInt(L)*Q;
 if(full.union!==ind||full.intersections[1]!==max)throw Error("independence sharp");
 const N=2,P=[0n,1n],same=Array.from({length:N},(_,id)=>({id,I:Array.from({length:L},()=>[id,id])}));
 const shared=direct(same,P,L);if(shared.union!==Q)throw Error("lower sharp");
 examples.push({L,sharedUnion:[String(shared.union),String(Q**2n)],independentUnion:[String(full.union),String(den)]});
}
console.log(JSON.stringify({families,subsets,enumeratedMasks,canonicalLeaves,receiptChecks,positiveAssoc,strictInd,strictReceipt,tailLoose,budgetTight,maxGap,example,examples},null,2));
