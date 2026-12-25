"use strict";
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const rat=(a,b=1n)=>{if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const cmp=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t<0n?-1:t>0n?1:0};
const fmt=a=>a[0]+"/"+a[1];
function* combos(lo,hi,n,prefix=[]){if(n===0){yield prefix;return}for(let x=lo;x<=hi-n+1;x++)yield* combos(x+1,hi,n-1,[...prefix,x])}
function bin(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function fall(n,k){if(k>n)return 0n;let x=1n;for(let j=0;j<k;j++)x*=BigInt(n-j);return x}
function weights(nodes){
 let ds=nodes.map((x,i)=>nodes.reduce((z,y,j)=>i===j?z:z*BigInt(x-y),1n));
 let L=1n;for(let d of ds)L=L*abs(d)/gcd(L,d);
 let w=ds.map(d=>L/d*(ds[0]<0n?-1n:1n));
 let sum=w.filter(x=>x>0n).reduce((a,b)=>a+b,0n);
 return {w,sum,D:rat(w[0],sum)};
}
function interpolate(xs,ys,x){
 let r=[0n,1n];for(let i=0;i<xs.length;i++){
   let a=ys[i];for(let j=0;j<xs.length;j++)if(i!==j)a=mul(a,rat(BigInt(x-xs[j]),BigInt(xs[i]-xs[j])));
   r=add(r,a)
 }return r
}
let counts={contracts:0,supports:0,momentChecks:0,dualPointChecks:0,closedFormChecks:0,monotonicChecks:0,liftMarginalChecks:0,explicitMaskChecks:0,gridLaws:0,gridMomentClasses:0,gridBoundChecks:0},table=[],bestmap=new Map();
for(let m=1;m<=16;m++)for(let t=0;t<=m;t++){
 let D=[0n,1n],best=null;
 if(t<m)for(const rest of combos(1,m,t+1)){
   let nodes=[0,...rest],r=weights(nodes);counts.supports++;
   if(cmp(r.D,D)>0){D=r.D;best={nodes,w:r.w,sum:r.sum}}
 }
 if(t<m){
   let {nodes,w,sum}=best;
   for(let j=0;j<=t;j++){if(w.reduce((z,c,i)=>z+c*BigInt(nodes[i])**BigInt(j),0n)!==0n)throw Error("moment");counts.momentChecks++}
   if(w[0]<=0n||w.reduce((z,c)=>z+abs(c),0n)!==2n*sum)throw Error("sign");
   let e=rat(D[0],2n*D[1]),ys=nodes.map((x,i)=>sub(rat(x===0?1n:0n),mul(rat(w[i]>0n?1n:-1n),e)));
   for(let x=0;x<=m;x++){
     let v=interpolate(nodes.slice(0,-1),ys.slice(0,-1),x),r=sub(rat(x===0?1n:0n),v);
     if(cmp(rat(abs(r[0]),r[1]),e)>0)throw Error("dual");counts.dualPointChecks++;
   }
   for(let k=m;k<=m+2;k++)for(let l=m;l<=m+2;l++)if(Math.min(k,l)===m){
     for(let a=0;a<=t;a++)for(let b=0;b<=t-a;b++){
       let z=w.reduce((s,c,i)=>s+c*fall(k-nodes[i],a)*fall(nodes[i],b),0n);
       if(z!==0n)throw Error("lift");counts.liftMarginalChecks++;
     }
   }
 }
 const formulas=[];
 if(t===0)formulas.push([1n,1n]);
 if(t===1)formulas.push(rat(BigInt(m-1),BigInt(m)));
 if(t===2){let F=BigInt(Math.floor((m-1)**2/4));formulas.push(rat(F,F+BigInt(m)))}
 if(t===m-1)formulas.push(rat(1n,2n**BigInt(m-1)));
 if(t===m)formulas.push([0n,1n]);
 for(let f of formulas){if(cmp(D,f)!==0)throw Error("formula");counts.closedFormChecks++}
 if(t>0){if(cmp(D,bestmap.get(m+":"+(t-1)).D)>0)throw Error("order");counts.monotonicChecks++}
 if(m>1&&t<m){if(cmp(D,bestmap.get((m-1)+":"+t).D)<0)throw Error("size");counts.monotonicChecks++}
 bestmap.set(m+":"+t,{D,best});
 table.push({m,t,D:fmt(D),nodes:best?.nodes??[],weights:best?.w.map(String)??[],mass:best?String(best.sum):"0"});
 counts.contracts++;
}
// Independently lift the extremizers to all k-subsets and enumerate each actual joint-marginal table.
for(let n=4;n<=10;n++)for(let k=2;k<n;k++){
 let m=Math.min(k,n-k),T=(1<<k)-1;
 for(let t=0;t<m;t++){
   let {best,D}=bestmap.get(m+":"+t),{nodes,w,sum}=best;
   let weightsByDef=new Map(nodes.map((x,j)=>[x,w[j]]));
   const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
   let den=1n;for(let i of nodes){let z=bin(k,i)*bin(n-k,i);den=den*z/gcd(den,z)}
   let W=[];
   for(let s=0;s<(1<<n);s++)if(pop(s)===k){
     let i=k-pop(s&T),z=bin(k,i)*bin(n-k,i);
     const c=(weightsByDef.get(i)??0n)*den/z;W.push([s,c])
   }
   for(let A=0;A<(1<<n);A++)if(pop(A)<=t){
     if(W.reduce((s,[B,c])=>s+((B&A)===A?c:0n),0n)!==0n)throw Error("joint table");counts.explicitMaskChecks++;
   }
   const c=W.find(([B])=>B===T)[1];
   if(cmp(rat(c,den*sum),D)!==0)throw Error("objective");
 }
}
// Independent finite probability-grid lower check: group by moments and compare largest endpoint spread.
function* comp(n,total,p=[]){if(n===1){yield [...p,total];return}for(let x=0;x<=total;x++)yield* comp(n-1,total-x,[...p,x])}
let grid=[];
for(let m=1;m<=7;m++)for(let t=0;t<=m;t++){
  let H=new Map(),N=10;
  for(const c of comp(m+1,N)){
    let key=[];for(let j=1;j<=t;j++)key.push(c.reduce((s,a,i)=>s+a*i**j,0));
    let code=key.join(","),r=H.get(code);
    if(!r)H.set(code,[c[0],c[0]]);else{r[0]=Math.min(r[0],c[0]);r[1]=Math.max(r[1],c[0])}
    counts.gridLaws++;
  }
  let best=0,D=bestmap.get(m+":"+t).D;
  for(let [l,h] of H.values()){if(cmp(rat(BigInt(h-l),BigInt(N)),D)>0)throw Error("grid");best=Math.max(best,h-l);counts.gridBoundChecks++}
  counts.gridMomentClasses+=H.size;grid.push({m,t,gridMax:fmt(rat(BigInt(best),BigInt(N))),sharp:fmt(D)});
}
let examples=table.filter(r=>(r.m===4||r.m===8||r.m===16)&&[0,1,2,3,r.m-1,r.m].includes(r.t));
let result={counts,examples,table,grid};console.log(JSON.stringify(result));
