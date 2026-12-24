"use strict";
const S={words:0,globalGroups:0,blockGroups:0,compositionChecks:0,lawContracts:0,conditionalChecks:0,zeroLikelihood:0,monotonicChecks:0,strictMonotonic:0,invariantChecks:0,blockConditionalChecks:0,blockZeroLikelihood:0,blockReverseWitness:null,example:null};
const choose=(n,k)=>{if(n<0||k<0||k>n)return 0n;let z=1n;for(let i=1;i<=Math.min(k,n-k);i++)z=z*BigInt(n-i+1)/BigInt(i);return z;};
const comp=(K,r)=>r===0?BigInt(K===0):choose(K-1,r-1);
function bounded(K,r,l){if(r===0)return BigInt(K===0);let z=0n;for(let j=0;j<=r;j++){let v=choose(r,j)*choose(K-j*l-1,r-1);z+=j%2?-v:v;}return z;}
function info(w){let K=0,T=0,max=0,run=0,N=[0,0,0,0];for(let i=0;i<w.length;i++){K+=w[i];run=w[i]?run+1:0;max=Math.max(max,run);if(i){T+=w[i]!==w[i-1];N[2*w[i-1]+w[i]]++;}}return {K,T,max,s:w[0],e:w[w.length-1],N};}
const blank=n=>Array.from({length:4},()=>Array(n+1).fill(0n));
function put(map,key,i,n){if(!map.has(key))map.set(key,{K:i.K,T:i.T,H:blank(n)});map.get(key).H[2*i.s+i.e][i.max]++;}
const sum=a=>a.reduce((x,y)=>x+y,0n);
function weight(n,K,T,s,e,P,D,A,L){
 if((T%2)!==Number(s!==e))return 0n;
 const n01=(T+e-s)/2,n10=(T+s-e)/2,n11=K-s-n01,n00=n-K-(1-s)-n10;
 if(Math.min(n01,n10,n11,n00)<0)return 0n;
 const Q=(D-P)*L,u=A*(D-P),v=P*(L-A);
 return BigInt(s?P:D-P)*BigInt(Q-v)**BigInt(n00)*BigInt(v)**BigInt(n01)*BigInt(Q-u)**BigInt(n10)*BigInt(u)**BigInt(n11);
}
function direct(i,P,D,A,L){const Q=(D-P)*L,u=A*(D-P),v=P*(L-A),W=[Q-v,v,Q-u,u];return BigInt(i.s?P:D-P)*i.N.reduce((z,k,c)=>z*BigInt(W[c])**BigInt(k),1n);}
const laws=[];for(let P=1;P<8;P++)for(let A=0;A<=12;A++)if(P*(12-A)<=(8-P)*12)laws.push([P,8,A,12]);
function weighted(g,n,P,D,A,L){let h=Array(n+1).fill(0n);for(let c=0;c<4;c++){let w=weight(n,g.K,g.T,c>>1,c&1,P,D,A,L);for(let j=0;j<=n;j++)h[j]+=g.H[c][j]*w;}return h;}
function uniform(g,n){let h=Array(n+1).fill(0n);for(const a of g.H)for(let j=0;j<=n;j++)h[j]+=a[j];return h;}
function blockKey(w){const j=Math.floor(w.length/2),a=info(w.slice(0,j)),b=info(w.slice(j));return [a.K,a.T,b.K,b.T,Number(w[j-1]!==w[j])].join(",");}
for(let n=2;n<=12;n++){
 const words=[],global=new Map(),blocks=new Map();
 for(let mask=0;mask<2**n;mask++){
  let w=Array.from({length:n},(_,i)=>(mask>>i)&1),i=info(w),key=i.K+","+i.T,bkey=n<=10?blockKey(w):null;
  words.push({i,key,bkey});put(global,key,i,n);if(bkey!==null)put(blocks,bkey,i,n);S.words++;
 }
 S.globalGroups+=global.size;S.blockGroups+=blocks.size;
 for(const [key,g] of blocks){if(g.T%2!==0)continue;const c0=sum(g.H[0]),c1=sum(g.H[3]);if(!c0||!c1)continue;for(let k=1;k<=n;k++){let a=sum(g.H[0].slice(k)),b=sum(g.H[3].slice(k));if(b*c0>a*c1&&!S.blockReverseWitness)S.blockReverseWitness={n,key,K:g.K,T:g.T,k,endpoint0:[String(a),String(c0)],endpoint1:[String(b),String(c1)]};}}
 for(let g of global.values()){
  for(let s=0;s<=1;s++)for(let e=0;e<=1;e++){
   if(g.T%2!==Number(s!==e))continue;
   const r=(g.T+s+e)/2,h=(g.T+2-s-e)/2,H=g.H[2*s+e];
   if(sum(H)!==comp(g.K,r)*comp(n-g.K,h))throw Error("composition count");
   for(let k=1;k<=n;k++){if(sum(H.slice(0,k))!==bounded(g.K,r,k-1)*comp(n-g.K,h))throw Error("bounded composition");S.compositionChecks++;}
  }
  if(g.T>0&&g.T%2===0){
   const H0=g.H[0],H1=g.H[3],C0=sum(H0),C1=sum(H1);
   if(C0&&C1)for(let k=1;k<=n;k++)if(sum(H1.slice(k))*C0>sum(H0.slice(k))*C1)throw Error("stochastic order");
  }
 }
 const prev=new Map();
 for(const [P,D,A,L] of laws){
  const dg=new Map(),db=new Map();for(const w of words){
   const z=direct(w.i,P,D,A,L);
   if(!dg.has(w.key))dg.set(w.key,Array(n+1).fill(0n));dg.get(w.key)[w.i.max]+=z;
   if(w.bkey!==null){if(!db.has(w.bkey))db.set(w.bkey,Array(n+1).fill(0n));db.get(w.bkey)[w.i.max]+=z;}
  }
  S.lawContracts++;
  for(const [key,g] of global){
   let h=weighted(g,n,P,D,A,L),d=dg.get(key),total=sum(h);
   if(h.some((x,j)=>x!==d[j]))throw Error("global weights");
   if(!total){S.zeroLikelihood++;continue;}
   let un=uniform(g,n),Ut=sum(un);
   for(let k=1;k<=n;k++){
    let num=sum(h.slice(k));
    if(g.T%2===1||2*P===D||A*D===P*L){if(num*Ut!==sum(un.slice(k))*total)throw Error("invariance");S.invariantChecks++;}
    let label=P+"|"+key+"|"+k,old=prev.get(label);
    if(old){
     const diff=num*old[1]-old[0]*total;
     if((2*P<D&&diff<0n)||(2*P>D&&diff>0n)||(2*P===D&&diff!==0n))throw Error("monotonic");
     S.monotonicChecks++;if(diff)S.strictMonotonic++;
    }
    prev.set(label,[num,total]);S.conditionalChecks++;
   }
  }
  for(const [key,g] of blocks){
   let h=weighted(g,n,P,D,A,L),d=db.get(key);
   if(h.some((x,j)=>x!==d[j]))throw Error("block weights");
   let total=sum(h);if(!total){S.blockZeroLikelihood++;continue;}
   if(g.T%2===1||2*P===D||A*D===P*L){let un=uniform(g,n),Ut=sum(un);if(h.some((x,j)=>x*Ut!==un[j]*total))throw Error("block invariance");}
   S.blockConditionalChecks++;
  }
 }
 if(n===6){
  let g=global.get("3,2"),k=3,P=2,D=8,L=12;
  S.example={n,K:3,T:2,p:P/D,k,counts:g.H.map(h=>h.map(String)),ratios:[0,3,6,9,11,12].map(A=>{let h=weighted(g,n,P,D,A,L),den=sum(h),num=sum(h.slice(k));return {a:A/L,num:String(num),den:String(den),prob:den?Number(num)/Number(den):null};})};
 }
}
console.log(JSON.stringify(S));
