function compositions(n,N){
 if(n===1)return [[N]];
 const a=[];for(let i=0;i<=N;i++)for(const v of compositions(n-1,N-i))a.push([i,...v]);return a;
}
function tv(p,q){return p.reduce((s,v,i)=>s+Math.abs(v-q[i]),0)/2;}
function gain(pi,stages){return pi.reduce((s,v,i)=>s+Math.min(v,stages.reduce((z,p)=>z*p[i],1)),0);}
function optimum(pi,T,delta){
 const order=pi.map((_,i)=>i).sort((a,b)=>pi[b]-pi[a]||a-b);
 let c=0,s=0,g=0,p=Array(pi.length).fill(0),prefix=[];
 for(const i of order){
  c+=pi[i]**(1/T);s+=pi[i];
  const h=Math.min(c,s+delta,1);p[i]=h-g;g=h;prefix.push(h);
 }
 return {p,overlap:gain(pi,Array(T).fill(p)),prefix};
}
let finiteChecks=0,lawBudgetCases=0,productChecks=0,witnessChecks=0,gridExactChecks=0,randomChecks=0,maxGridGap=0,examples=[];
function evalWitness(pi,T,d){
 const q=optimum(pi,T,d);
 if(q.p.some((v,i)=>v<-1e-10||v>pi[i]**(1/T)+1e-10)||Math.abs(q.p.reduce((a,b)=>a+b,0)-1)>1e-10||tv(q.p,pi)>d+1e-10)throw Error("witness");
 witnessChecks++;return q;
}
for(const n of [2,3,4,5]){
 const P=compositions(n,n<=3?6:4).map(a=>a.map(v=>v/(n<=3?6:4)));
 const Q=compositions(n,n<=3?12:8).map(a=>a.map(v=>v/(n<=3?12:8)));
 for(const pi of P)for(const T of [2,3,4,6])for(let j=0;j<=12;j++){
  const d=j/12,q=evalWitness(pi,T,d);lawBudgetCases++;
  let best=-1;
  for(const p of Q)if(tv(p,pi)<=d+1e-10){
   const v=gain(pi,Array(T).fill(p));if(v>q.overlap+1e-10)throw Error("grid upper");finiteChecks++;best=Math.max(best,v);
  }
  maxGridGap=Math.max(maxGridGap,q.overlap-best);
 }
}
const P=compositions(3,6).map(a=>a.map(v=>v/6));
for(const pi of P)for(const d of [0,1/6,1/3,1/2,1]){
 const q=evalWitness(pi,2,d),allowed=P.filter(p=>tv(p,pi)<=d+1e-10);
 for(const a of allowed)for(const b of allowed){if(gain(pi,[a,b])>q.overlap+1e-10)throw Error("independent pair");productChecks++;}
}
const C=compositions(3,4).map(a=>a.map(v=>v/4));
for(const pi of C)for(const d of [0,.25,.5,1]){
 const q=evalWitness(pi,3,d),allowed=C.filter(p=>tv(p,pi)<=d+1e-10);
 for(const a of allowed)for(const b of allowed)for(const c of allowed){if(gain(pi,[a,b,c])>q.overlap+1e-10)throw Error("independent triple");productChecks++;}
}
const Q=compositions(4,20).map(a=>a.map(v=>v/20));
for(let j=0;j<=20;j++){
 const pi=[.25,.25,.25,.25],d=j/20,q=evalWitness(pi,2,d);
 const best=Math.max(...Q.filter(p=>tv(p,pi)<=d+1e-10).map(p=>gain(pi,[p,p])));
 if(Math.abs(best-q.overlap)>1e-10)throw Error("exact grid case");gridExactChecks++;
}
let seed=245;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<30000;j++){
 const n=2+Math.floor(random()*14),T=2+Math.floor(random()*7),d=random(),rnd=()=>{const p=Array.from({length:n},()=>random());const s=p.reduce((a,b)=>a+b,0);return p.map(v=>v/s);},pi=rnd(),q=evalWitness(pi,T,d),stages=[];
 for(let t=0;t<T;t++){const p=rnd(),u=tv(p,pi),mix=Math.min(1,d/u)*random();stages.push(pi.map((v,i)=>v*(1-mix)+p[i]*mix));}
 if(gain(pi,stages)>q.overlap+1e-10)throw Error("random product");randomChecks++;
}
for(const pi of [[.25,.25,.25,.25],[.6,.24,.1,.06],[.5,.3,.2]])for(const T of [2,3])for(const d of [0,.05,.1,.2,.4,1]){
 const q=evalWitness(pi,T,d);examples.push({pi,T,delta:d,witness:q.p,minimumTV:1-q.overlap});
}
console.log(JSON.stringify({lawBudgetCases,finiteChecks,productChecks,witnessChecks,gridExactChecks,randomChecks,maxGridGap,examples},null,2));
