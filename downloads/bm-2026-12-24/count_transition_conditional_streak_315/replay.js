// Run 315: count-transition summary and exact conditional streak count.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={words:0,endpointContracts:0,transitionOnlyContracts:0,conditionalCountChecks:0,transitionMixtureChecks:0,deterministicRangeChecks:0,mergeChecks:0,associativityChecks:0,examples:[]};
function comb(n,k){if(n<0||k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function comp(n,r){return r===0?(n===0?1n:0n):n>=r?comb(n-1,r-1):0n}
function avoid(t,r,k){
 if(r===0)return t===0?1n:0n;
 if(k===1||t<r)return 0n;
 let x=t-r,b=k-1,sum=0n;
 for(let j=0;j<=r&&j*b<=x;j++)sum+=(j%2?-1n:1n)*comb(r,j)*comb(x-j*b+r-1,r-1);
 return sum;
}
function rc(K,T,s,e){let R=(T+s+e)/2,H=(T+2-s-e)/2;return {R,H}}
function predicted(n,K,T,s,e,k){
 if((s^e)!==(T%2))return [0n,0n];
 if(T===0&&s!==e)return [0n,0n];
 let {R,H}=rc(K,T,s,e);
 if(!Number.isInteger(R)||!Number.isInteger(H)||R<0||H<0)return [0n,0n];
 let high=comp(n-K,H),total=comp(K,R)*high,no=avoid(K,R,k)*high;
 if(total===0n)return [0n,0n];
 return [total,total-no];
}
function receipt(a){
 if(!a.length)return {n:0,K:0,R:0,T:0,s:null,e:null};
 let K=0,R=0,T=0;
 for(let i=0;i<a.length;i++){K+=a[i];if(a[i]&&(!i||!a[i-1]))R++;if(i&&a[i]!==a[i-1])T++}
 return {n:a.length,K,R,T,s:a[0],e:a[a.length-1]};
}
function join(a,b){
 if(!a.n)return b;if(!b.n)return a;
 return {n:a.n+b.n,K:a.K+b.K,R:a.R+b.R-(a.e&&b.s?1:0),T:a.T+b.T+(a.e!==b.s?1:0),s:a.s,e:b.e}
}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function add(M,key,n,L){
 if(!M.has(key))M.set(key,{all:0n,mn:n+1,mx:-1,H:Array(n+1).fill(0n)});
 let a=M.get(key);a.all++;a.mn=Math.min(a.mn,L);a.mx=Math.max(a.mx,L);a.H[L]++;
}
for(let n=1;n<=14;n++){
 let G=new Map(),M=new Map();
 for(let m=0;m<(1<<n);m++){
  let a=Array.from({length:n},(_,i)=>(m>>i)&1),q=receipt(a),{K,T,s,e,R}=q,run=0,L=0;
  for(let x of a){run=x?run+1:0;L=Math.max(L,run)}
  assert(R===rc(K,T,s,e).R,"runs from transitions");
  add(G,[K,T,s,e].join(","),n,L);add(M,[K,T].join(","),n,L);S.words++;
  if(n<=10)for(let i=0;i<=n;i++){assert(eq(q,join(receipt(a.slice(0,i)),receipt(a.slice(i)))),"merge");S.mergeChecks++}
  let p=Math.floor(n/3),r=Math.floor(2*n/3),X=receipt(a.slice(0,p)),Y=receipt(a.slice(p,r)),Z=receipt(a.slice(r));
  assert(eq(join(join(X,Y),Z),join(X,join(Y,Z)))&&eq(q,join(X,join(Y,Z))),"assoc");S.associativityChecks++;
 }
 for(let K=0;K<=n;K++)for(let T=0;T<n;T++){
  for(let s=0;s<=1;s++)for(let e=0;e<=1;e++){
   let g=G.get([K,T,s,e].join(",")),{R}=rc(K,T,s,e);S.endpointContracts++;
   for(let k=1;k<=n;k++){
    let [total,yes]=predicted(n,K,T,s,e,k),ref=g?g.H.slice(k).reduce((x,y)=>x+y,0n):0n;
    assert(total===(g?.all??0n)&&yes===ref,"endpoint count");S.conditionalCountChecks++;
   }
   if(g){let mn=R?Math.ceil(K/R):0,mx=R?K-R+1:0;assert(g.mn===mn&&g.mx===mx,"sharp range");S.deterministicRangeChecks++}
  }
  let g=M.get([K,T].join(","));S.transitionOnlyContracts++;
  for(let k=1;k<=n;k++){
   let total=0n,yes=0n;
   for(let s=0;s<=1;s++)for(let e=0;e<=1;e++){let [a,b]=predicted(n,K,T,s,e,k);total+=a;yes+=b}
   assert(total===(g?.all??0n)&&yes===(g?g.H.slice(k).reduce((x,y)=>x+y,0n):0n),"mixture");S.transitionMixtureChecks++;
  }
 }
}
let n=10,K=6,T=4,k=4;
let show=(s,e)=>{let [total,yes]=predicted(n,K,T,s,e,k);return {s,e,R:rc(K,T,s,e).R,total:String(total),yes:String(yes)}};
S.examples.push({n,K,T,k,endpoints:[show(0,0),show(1,1)],unknownEndpoints:{total:"45",yes:"21"}});
let A=[0,1,0,1,1,1,0],B=[0,1,1,0,1,1,0];assert(eq(receipt(A),receipt(B)),"summary witness");
S.examples.push({sameReceipt:receipt(A),A,B,longestA:3,longestB:2});
console.log(JSON.stringify(S,null,2));
