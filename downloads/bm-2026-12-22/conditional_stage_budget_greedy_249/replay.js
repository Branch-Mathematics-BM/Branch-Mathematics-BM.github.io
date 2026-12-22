function comps(n,N){if(n===1)return [[N]];const a=[];for(let i=0;i<=N;i++)for(const v of comps(n-1,N-i))a.push([i,...v]);return a}
function tv(p,q){return p.reduce((s,v,i)=>s+Math.abs(v-q[i]),0)/2}
function gain(pi,w,p){return p.reduce((s,v,i)=>s+Math.min(pi[i],w[i]*v),0)}
function solve(pi,w,base,delta){
 const p=base.slice(),D=[],R=[];
 for(let i=0;i<p.length;i++){
  const cap=w[i]>0?Math.min(1,pi[i]/w[i]):0;
  const free=Math.max(0,p[i]-cap),active=Math.min(p[i],cap),room=Math.max(0,cap-p[i]);
  if(free>0)D.push({i,mass:free,slope:0});
  if(active>0)D.push({i,mass:active,slope:w[i]});
  if(room>0&&w[i]>0)R.push({i,mass:room,slope:w[i]});
 }
 D.sort((a,b)=>a.slope-b.slope||a.i-b.i);R.sort((a,b)=>b.slope-a.slope||a.i-b.i);
 let i=0,j=0,left=delta,steps=[],increase=0;
 while(i<D.length&&j<R.length&&left>1e-12&&R[j].slope>D[i].slope+1e-12){
  const d=D[i],r=R[j],t=Math.min(left,d.mass,r.mass);
  if(d.i===r.i)throw Error("simultaneous movement");
  p[d.i]-=t;p[r.i]+=t;left-=t;increase+=t*(r.slope-d.slope);steps.push([d.i,r.i,t]);d.mass-=t;r.mass-=t;if(d.mass<=1e-12)i++;if(r.mass<=1e-12)j++;
 }
 return {p,overlap:gain(pi,w,p),moved:delta-left,increase,steps};
}
function naive(w,base,delta){
 const p=base.slice(),D=w.map((v,i)=>i).sort((a,b)=>w[a]-w[b]||a-b),R=D.slice().reverse();let i=0,j=0;
 while(delta>1e-12&&i<D.length&&j<R.length&&w[R[j]]>w[D[i]]+1e-12){
  const a=D[i],b=R[j],t=Math.min(delta,p[a],1-p[b]);p[a]-=t;p[b]+=t;delta-=t;if(p[a]<=1e-12)i++;if(p[b]>=1-1e-12)j++;
 }
 return p;
}
let cases=0,witnessChecks=0,gridChecks=0,naiveWorse=0,gridExact=0,maxNaiveGap=0,examples=[];
function run(pi,w,b,d,Q,exact=false){
 const S=solve(pi,w,b,d);cases++;
 if(S.p.some(v=>v< -1e-10||v>1+1e-10)||Math.abs(S.p.reduce((a,b)=>a+b,0)-1)>1e-10||tv(S.p,b)>d+1e-10||Math.abs(S.overlap-gain(pi,w,b)-S.increase)>1e-10||Math.abs(tv(S.p,b)-S.moved)>1e-10)throw Error("witness");
 witnessChecks++;let best=-1;
 for(const p of Q)if(tv(p,b)<=d+1e-10){const g=gain(pi,w,p);if(g>S.overlap+1e-10)throw Error("grid");best=Math.max(best,g);gridChecks++;}
 if(exact){if(Math.abs(best-S.overlap)>1e-10)throw Error("exact grid");gridExact++;}
 const N=gain(pi,w,naive(w,b,d));if(N<S.overlap-1e-10)naiveWorse++;maxNaiveGap=Math.max(maxNaiveGap,S.overlap-N);
 return {...S,naiveOverlap:N};
}
const P=comps(3,4).map(a=>a.map(x=>x/4)),Q=comps(3,8).map(a=>a.map(x=>x/8));
for(const pi of P)for(const w of P)for(const b of P)for(const d of [0,.125,.25,.5,1])run(pi,w,b,d,Q);
const X=comps(4,8).map(a=>a.map(x=>x/8));
for(const pi of comps(4,4).map(a=>a.map(x=>x/4)))for(const b of X.filter((_,i)=>i%9===0))for(const d of [.125,.25,.5,1])run(pi,[.25,.25,.25,.25],b,d,X,true);
let seed=249;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
function randLaw(n){const x=Array.from({length:n},()=>random()),s=x.reduce((a,b)=>a+b,0);return x.map(v=>v/s)}
for(let j=0;j<2000;j++){
 const n=3+Math.floor(random()*8),pi=randLaw(n),w=randLaw(n),b=randLaw(n),d=random();
 if(j%2===0){const z=randLaw(n);for(let i=0;i<n;i++)w[i]*=z[i];}
 const grid=Array.from({length:40},()=>{const p=randLaw(n),t=Math.min(1,d/tv(p,b))*random();return b.map((v,i)=>v*(1-t)+p[i]*t);});
 run(pi,w,b,d,grid);
}
for(const [pi,w,b,d] of [[[.1,.6,.3],[.7,.2,.1],[.6,.1,.3],.2],[[.2,.4,.4],[.8,.1,.1],[.5,.25,.25],.4]])examples.push({pi,w,b,d,...run(pi,w,b,d,[])});
console.log(JSON.stringify({cases,witnessChecks,gridChecks,gridExact,naiveWorse,maxNaiveGap,examples},null,2));
