// Run 339: exact count-conditioned independent Bernoulli withdrawals.
const Q=4n,bit=(m,i)=>!!(m&(1<<i));
function rank(a,b,j){return a.I[j][0]-b.I[j][0]||a.id-b.id;}
function compat(R,active,j){let l=-Infinity,u=Infinity;for(const e of R)if(bit(active,e.id)){l=Math.max(l,e.I[j][0]);u=Math.min(u,e.I[j][1]);}return l<=u;}
function coeff(A,B,p){
 const n=p.length;let f=[1n];if(A&B)return Array(n+1).fill(0n);
 for(let i=0;i<n;i++){
  const a=bit(B,i)?0n:Q-p[i],b=bit(A,i)?0n:p[i],g=Array(f.length+1).fill(0n);
  for(let k=0;k<f.length;k++){g[k]+=f[k]*a;g[k+1]+=f[k]*b;}f=g;
 }
 return f;
}
function canonical(R,p,L){
 const n=p.length,all=R.reduce((m,e)=>m|1<<e.id,0),J=1<<L,absent=coeff(0,all,p);
 const F=Array.from({length:L},(_,j)=>R.map(e=>[1<<e.id,R.reduce((m,f)=>m|((rank(f,e,j)>0||f.I[j][1]<e.I[j][0])?1<<f.id:0),0)]));
 const ints=Array.from({length:J},()=>Array(n+1).fill(0n));ints[0]=coeff(0,0,p);let leaves=0;
 for(let S=1;S<J;S++){
  const laws=Array.from({length:L},(_,j)=>j).filter(j=>bit(S,j)),ans=absent.slice();
  function dfs(k,A,B){
   if(A&B)return;
   if(k===laws.length){const v=coeff(A,B,p);for(let z=0;z<=n;z++)ans[z]+=v[z];leaves++;return;}
   for(const [a,b] of F[laws[k]])dfs(k+1,A|a,B|b);
  }
  dfs(0,0,0);ints[S]=ans;
 }
 const union=Array(n+1).fill(0n);
 for(let S=1;S<J;S++){let k=0;for(let x=S;x;x&=x-1)k++;for(let z=0;z<=n;z++)union[z]+=(k%2?1n:-1n)*ints[S][z];}
 return {ints,union,leaves};
}
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
function direct(R,p,L){
 const n=p.length,J=1<<L,ALL=(1<<n)-1,ints=Array.from({length:J},()=>Array(n+1).fill(0n));let union=Array(n+1).fill(0n),masks=[];
 for(let D=0;D<=ALL;D++){
  const k=pc(D),active=ALL^D;let w=1n,H=0;for(let i=0;i<n;i++)w*=bit(D,i)?p[i]:Q-p[i];
  for(let j=0;j<L;j++)if(compat(R,active,j))H|=1<<j;
  for(let s=0;s<J;s++)if((s&H)===s)ints[s][k]+=w;
  if(H)union[k]+=w;masks.push([D,k,w,H]);
 }
 return {ints,union,masks};
}
function receipt(R,L,B){
 const S=new Set();for(let j=0;j<L;j++)for(let k=0;k<2;k++){
  const sorted=R.slice().sort((a,b)=>(k===0?b.I[j][0]-a.I[j][0]:a.I[j][1]-b.I[j][1])||b.c-a.c||a.id-b.id);
  let cost=0;for(const e of sorted){S.add(e.id);cost+=e.c;if(cost>B)break;}
 }
 return R.filter(e=>S.has(e.id));
}
function tail(R,p,B){
 // Joint distribution of deletion count and cost, before conditioning.
 const n=p.length,C=R.reduce((s,e)=>s+e.c,0);
 let f=Array.from({length:n+1},()=>Array(C+1).fill(0n));f[0][0]=1n;
 for(const e of R){const g=Array.from({length:n+1},()=>Array(C+1).fill(0n));
  for(let k=0;k<=n;k++)for(let c=0;c<=C;c++)if(f[k][c]){g[k][c]+=f[k][c]*(Q-p[e.id]);g[k+1][c+e.c]+=f[k][c]*p[e.id];}
  f=g;
 }
 return f.map(row=>row.slice(B+1).reduce((s,x)=>s+x,0n));
}
let state=339;function rand(){return (state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32;}
let families=0,maskChecks=0,coefficientChecks=0,leaves=0,defined=0,undefinedCells=0,indOver=0,indUnder=0,indExact=0,uniformMonotone=0,receiptChecks=0,receiptErrors=0,tailTight=0,maxUnder=0,maxOver=0,underExample=null,overExample=null;
for(let L=1;L<=3;L++)for(let t=0;t<200;t++){
 const n=3+t%7,uniform=(t%2===0),p=Array.from({length:n},()=>uniform?2n:BigInt(Math.floor(rand()*5)));
 const R=Array.from({length:n},(_,id)=>({id,c:1+Math.floor(rand()*3),I:Array.from({length:L},()=>{const a=Math.floor(rand()*9)-4;return [a,a+Math.floor(rand()*5)];})}));
 const D=direct(R,p,L),C=canonical(R,p,L);families++;maskChecks+=D.masks.length;leaves+=C.leaves;
 for(let s=0;s<(1<<L);s++)for(let k=0;k<=n;k++){if(D.ints[s][k]!==C.ints[s][k])throw Error("poly");coefficientChecks++;}
 for(let k=0;k<=n;k++){
  if(D.union[k]!==C.union[k])throw Error("union");
  const den=C.ints[0][k];if(!den){undefinedCells++;continue;}defined++;
  const marg=Array.from({length:L},(_,j)=>C.ints[1<<j][k]),scale=den**BigInt(L),ind=scale-marg.reduce((a,b)=>a*(den-b),1n),trueU=C.union[k]*den**BigInt(L-1);
  const diff=Number(trueU-ind)/Number(scale);
  if(trueU>ind)indUnder++;else if(trueU<ind)indOver++;else indExact++;
  const obj={L,n,k,p:p.map(String),R,marginalNumerators:marg.map(String),den:String(den),trueNumerator:String(C.union[k]),indNumerator:String(ind),indDenominator:String(scale),difference:diff};
  if(diff>maxUnder){maxUnder=diff;underExample=obj;}if(-diff>maxOver){maxOver=-diff;overExample=obj;}
  if(uniform&&k>0){if(C.union[k]*C.ints[0][k-1]<C.union[k-1]*den)throw Error("uniform monotone");uniformMonotone++;}
 }
 for(let B=0;B<=3;B++){
  const S=receipt(R,L,B),G=canonical(S,p,L),T=tail(R,p,B),e=Array(n+1).fill(0n),directTail=Array(n+1).fill(0n);
  for(const [d,k,w,H] of D.masks){const cost=R.reduce((z,x)=>z+(bit(d,x.id)?x.c:0),0);const active=((1<<n)-1)^d,ok=Array.from({length:L},(_,j)=>compat(S,active,j)).some(Boolean);
   if(cost<=B&&ok!==!!H)throw Error("budget");if(cost>B)directTail[k]+=w;
   if(ok&&!H)e[k]+=w;if(!ok&&H)throw Error("monotone");
  }
  for(let k=0;k<=n;k++){if(T[k]!==directTail[k]||G.union[k]-C.union[k]!==e[k]||e[k]>T[k])throw Error("conditional tail");
   if(C.ints[0][k]){receiptChecks++;if(e[k]>0n)receiptErrors++;if(e[k]>0n&&e[k]===T[k])tailTight++;}
  }
 }
}
// Uniform one-out-of-L deletion partitions the law feasibility events.
// The never-deleted anchor is present; all other reading intervals neutral
// except the single specialized incompatible reading.
let sharp=[];
for(let L=2;L<=8;L++){
 const n=L+1,p=[0n,...Array(L).fill(2n)];
 const R=Array.from({length:n},(_,id)=>({id,I:Array.from({length:L},(_,j)=>id===0?[0,0]:id===j+1?[1,1]:[-1,2])}));
 const D=direct(R,p,L),den=D.ints[0][1],marg=D.ints[1][1];
 if(D.union[1]!==den||marg*BigInt(L)!==den||D.ints[3][1]!==0n)throw Error("partition");
 const num=BigInt(L-1)**BigInt(L),d=BigInt(L)**BigInt(L);
 sharp.push({L,trueUnion:"1",marginal:["1",String(L)],understatement:[String(num),String(d)]});
}
console.log(JSON.stringify({families,maskChecks,coefficientChecks,leaves,defined,undefinedCells,indOver,indUnder,indExact,uniformMonotone,receiptChecks,receiptErrors,tailTight,maxUnder,maxOver,underExample,overExample,sharp},null,2));
