function product(a){return a.reduce((s,v)=>s*v,1)}
function overlap(r,x){return Math.min(r,product(x))+Math.min(1-r,product(x.map(v=>1-v)))}
function cond(r,A,B,z){return Math.min(r,A*z)+Math.min(1-r,B*(1-z))}
function condOpt(r,A,B){
 const C=[0,1];if(A>0&&r/A<=1)C.push(r/A);if(B>0&&1-(1-r)/B>=0)C.push(1-(1-r)/B);
 let best=-1,m=null;for(const x of C){const v=cond(r,A,B,x);if(v>best){best=v;m=x;}}return {best,m};
}
let contracts=0,strictChecks=0,gridChecks=0,closedFormChecks=0,maxGap=0,examples=[],family=[];
for(let T=2;T<=12;T++)for(let j=1;j<40;j++){
 const r=.5+(1-2**(-T)-.5)*j/40,l=1-(1-r)**(1/T),h=r**(1/T),A=l**(T-1),B=(1-l)**(T-1);
 const local=overlap(r,Array(T).fill(l)),global=overlap(r,Array(T).fill(h));
 if(!(A<B&&A<r&&global>local))throw Error("strict condition");
 const O=condOpt(r,A,B);
 if(Math.abs(O.m-l)>1e-10||Math.abs(O.best-local)>1e-10)throw Error("coordinate optimizer");closedFormChecks++;
 for(let i=0;i<=1000;i++){
  const z=i/1000,v=cond(r,A,B,z);
  if(v>local+1e-12)throw Error("conditional grid");gridChecks++;
  if(z!==l){const loss=z<l?(l-z)*A:(z-l)*(B-A);if(!(loss>0)||Math.abs(local-v-loss)>1e-12)throw Error("strict algebraic gap");strictChecks++;}
 }
 contracts++;maxGap=Math.max(maxGap,global-local);
 if([2,3,5,10].includes(T)&&j===20)examples.push({T,r,low:l,high:h,localOverlap:local,globalOverlap:global,gap:global-local});
}
for(let T=3;T<=40;T++){
 const r=1-2**(1-T),l=1-(1-r)**(1/T),h=r**(1/T);
 const low=1-r+l**T,high=r+(1-h)**T,lowerGap=1-5*2**(-T);
 if(!(low<=3*2**(-T)+1e-14&&high>=r-1e-14&&high-low>=lowerGap-1e-14))throw Error("family gap");
 if([3,4,8,12,20,32,40].includes(T))family.push({T,r,l,high:h,localOverlap:low,globalOverlap:high,gap:high-low,analyticLowerGap:lowerGap});
}
console.log(JSON.stringify({contracts,strictChecks,gridChecks,closedFormChecks,maxGap,examples,family},null,2));
