function product(a){return a.reduce((s,v)=>s*v,1)}
function blockOverlap(r,l,T,z){const k=z.length,A=l**(T-k),B=(1-l)**(T-k);return Math.min(r,A*product(z))+Math.min(1-r,B*product(z.map(v=>1-v)))}
function blockOpt(r,l,T,k){const low=1-r+l**T,A=l**(T-k);return Math.max(low,A)}
function minBlock(r,T){const l=1-(1-r)**(1/T),low=1-r+l**T;for(let k=1;k<T;k++)if(l**(T-k)>low)return k;return T;}
let contracts=0,gridChecks=0,balancedChecks=0,thresholdChecks=0,sampledProperTrap=0,examples=[],family=[];
for(let T=2;T<=12;T++)for(let j=1;j<20;j++){
 const r=.5+(1-2**(-T)-.5)*j/20,l=1-(1-r)**(1/T),low=1-r+l**T,h=r**(1/T),high=r+(1-h)**T;
 const m=minBlock(r,T);thresholdChecks++;
 if(m===T)sampledProperTrap++;
 for(let k=1;k<T;k++){
  const best=blockOpt(r,l,T,k),candidate=Math.max(blockOverlap(r,l,T,Array(k).fill(l)),blockOverlap(r,l,T,Array(k).fill(1)));
  if(Math.abs(best-candidate)>1e-12||((k>=m)!==(best>low)))throw Error("block threshold");
  contracts++;
  for(let t=0;t<=50;t++){if(blockOverlap(r,l,T,Array(k).fill(t/50))>best+1e-12)throw Error("balanced");balancedChecks++;}
  if(k<=4){
   function rec(z){if(z.length===k){if(blockOverlap(r,l,T,z)>best+1e-12)throw Error("grid");gridChecks++;return;}for(let i=0;i<=6;i++)rec([...z,i/6]);}
   rec([]);
  }
 }
 if(T===8&&[1,10,19].includes(j))examples.push({T,r,l,localOverlap:low,globalOverlap:high,minimumImprovingBlock:m});
}
for(let T=5;T<=128;T++){
 const r=1-1/Math.sqrt(T),l=1-(1-r)**(1/T),low=1-r+l**T,h=r**(1/T),high=r+(1-h)**T;
 if(!(r>.5&&l<.5&&l<1-r&&minBlock(r,T)===T))throw Error("all proper blocks");
 const lower=1-2/Math.sqrt(T)-l**T;
 if(high-low<lower-1e-12)throw Error("gap");
 if([5,8,16,32,64,128].includes(T))family.push({T,r,l,localOverlap:low,globalOverlap:high,gap:high-low,analyticLowerGap:lower,minimumImprovingBlock:T});
}
console.log(JSON.stringify({contracts,gridChecks,balancedChecks,thresholdChecks,sampledProperTrap,examples,family},null,2));
