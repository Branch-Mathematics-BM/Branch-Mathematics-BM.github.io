"use strict";
function viaStarts(n,k,p,a,fast){
 const b=p*(1-a)/(1-p),lam=a-b,c=p*(1-a)*a**(k-1),m=n-k+1;
 let prev=Array(m).fill(c);prev[0]=p*a**(k-1);
 let moments=[prev.reduce((x,y)=>x+y,0)];
 const max=Math.floor((n+1)/(k+1));
 for(let q=2;q<=max;q++){
  let cur=Array(m).fill(0),A=0,B=0;
  for(let j=k+1;j<m;j++){
   if(fast){let z=prev[j-k-1];A+=z;B=lam*(B+z);cur[j]=c*(A-B);}
   else for(let i=0;i<=j-k-1;i++)cur[j]+=prev[i]*c*(1-lam**(j-i-k));
  }
  moments.push(cur.reduce((x,y)=>x+y,0));prev=cur;
 }
 return {moments,prob:moments.reduce((v,x,i)=>v+(i%2?-x:x),0)};
}
function path(n,k,p,a){
 const b=p*(1-a)/(1-p);
 let dp=Array(k+1).fill(0);dp[0]=1-p;dp[1]=p;
 for(let i=1;i<n;i++){
  let next=Array(k+1).fill(0);next[k]=dp[k];
  for(let j=0;j<k;j++){let q=j?a:b;next[0]+=dp[j]*(1-q);next[j+1]+=dp[j]*q;}
  dp=next;
 }
 return dp[k];
}
function choose(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v;}
function brute(n,k,p,a){
 const b=p*(1-a)/(1-p),F=Array(Math.floor((n+1)/(k+1))).fill(0);
 let prob=0;
 for(let x=0;x<2**n;x++){
  let w=(x&1)?p:1-p,run=0,J=0,prev=x&1;
  for(let j=0;j<n;j++){
   let z=(x>>j)&1;
   if(j){let q=prev?a:b;w*=z?q:1-q;}prev=z;
   run=z?run+1:0;if(run===k)J++;
  }
  if(J)prob+=w;
  for(let q=1;q<=J;q++)F[q-1]+=w*choose(J,q);
 }
 return {prob,F};
}
let S={contracts:0,fastMomentChecks:0,pathChecks:0,rawWordChecks:0,bruteMomentChecks:0,shortFormulaChecks:0,threeWindowFormulaChecks:0,peakChecks:0,interiorPeakExamples:0,maxAbs:0,examples:[]};
function check(x,y){let d=Math.abs(x-y);S.maxAbs=Math.max(S.maxAbs,d);if(d>1e-10)throw Error("mismatch "+[x,y,d]);}
for(let n=2;n<=30;n++)for(let k=2;k<=Math.min(n,8);k++)for(let z=1;z<=9;z++){
 const p=z/10,lo=Math.max(0,(2*p-1)/p);
 for(let t=0;t<=16;t++){
  let a=lo+(1-lo)*t/16,res=viaStarts(n,k,p,a,true),slow=viaStarts(n,k,p,a,false),ref=path(n,k,p,a);
  S.contracts++;check(res.prob,ref);S.pathChecks++;
  for(let q=0;q<res.moments.length;q++){check(res.moments[q],slow.moments[q]);S.fastMomentChecks++;}
  if(n<=2*k){check(ref,p*a**(k-1)*(1+(n-k)*(1-a)));S.shortFormulaChecks++;}
  if(n===2*k+1){let b=p*(1-a)/(1-p);check(ref,p*a**(k-1)*(1+(n-k)*(1-a))-p*a**(2*k-2)*(1-a)*b);S.threeWindowFormulaChecks++;}
  if(n<=10&&t%4===0&&z%2===1){let raw=brute(n,k,p,a);check(ref,raw.prob);S.rawWordChecks+=2**n;
   for(let q=0;q<res.moments.length;q++){check(res.moments[q],raw.F[q]);S.bruteMomentChecks++;}
  }
 }
 if(n===2*k&&lo<=1-1/k**2){
  const a=1-1/k**2,v=path(n,k,p,a);
  if(v+1e-12<Math.max(path(n,k,p,lo),p))throw Error("peak");S.peakChecks++;
 }
 if(p<=.5&&n>=2*k){
  let a=1-1/(100*n*n),val=path(n,k,p,a);
  if(!(val>p&&path(n,k,p,0)===0))throw Error("interior");
  S.interiorPeakExamples++;
 }
}
for(let [n,k,p] of [[4,2,.5],[6,3,.5],[8,4,.25],[12,3,.3],[20,5,.5]]){
 let gridMax=-1,arg=null;for(let i=0;i<=2000;i++){let a=i/2000,y=path(n,k,p,a);if(y>gridMax){gridMax=y;arg=a;}}
 S.examples.push({n,k,p,pIndependent:path(n,k,p,p),pFrozen:p,gridMax,arg,shortExactPeak:n===2*k?1-1/k**2:null});
}
console.log(JSON.stringify(S));
