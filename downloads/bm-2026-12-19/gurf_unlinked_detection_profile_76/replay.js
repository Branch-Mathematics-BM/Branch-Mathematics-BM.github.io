"use strict";
function bounds(n,c,k) {
  const D=[0];
  for(const x of [...c].sort((a,b)=>b-a)) D.push(D.at(-1)+x);
  const m=c.length,S=D[m];
  let lo=0,hi=n;
  for(let j=k;j<=m;j++) lo=Math.max(lo,Math.ceil((D[j]-(k-1)*n)/(j-k+1)));
  for(let j=0;j<k;j++) hi=Math.min(hi,Math.floor((S-D[j])/(k-j)));
  return [lo,hi];
}
function joint(c,h) {
  const sorted=[...c].sort((a,b)=>b-a);
  let a=0,b=0;
  for(let j=0;j<c.length;j++) {
    a+=sorted[j];b+=h[j];if(a>b) return false;
  }
  return a===b;
}
let matrices=0,margins=0,thresholds=0,jointChecks=0,violation=null;
for(let n=1;n<=6;n++) for(let m=1;m<=6;m++) if(n*m<=18) {
  const oracle=new Map();
  for(let b=0;b<2**(n*m);b++) {
    const counts=Array(m).fill(0),h=Array(m).fill(0);
    for(let i=0;i<n;i++){
      let d=0;
      for(let j=0;j<m;j++){const x=(b>>>(i*m+j))&1;counts[j]+=x;d+=x;}
      for(let k=0;k<d;k++)h[k]++;
    }
    const key=counts.join(",");
    if(!oracle.has(key))oracle.set(key,new Set());
    oracle.get(key).add(h.join(","));matrices++;
  }
  const profiles=[];
  function gen(h,top,total) {
    if(h.length===m){profiles.push([h.join(","),h,total]);return;}
    for(let t=0;t<=top;t++)gen([...h,t],t,total+t);
  }
  gen([],n,0);
  for(const [key,set] of oracle){
    const c=key.split(",").map(Number),S=c.reduce((x,y)=>x+y,0);
    const columns=Array.from({length:m},()=>new Set());
    for(const p of set) p.split(",").map(Number).forEach((v,k)=>columns[k].add(v));
    const intervals=columns.map((values,k)=>{
      const range=bounds(n,c,k+1),[l,u]=range;
      if(values.size!==u-l+1)throw Error("cardinality");
      for(let z=l;z<=u;z++)if(!values.has(z))throw Error("membership");
      thresholds++;return range;
    });
    for(const [keyH,h,total] of profiles) {
      const ok=joint(c,h);
      if(ok!==set.has(keyH))throw Error("joint");
      if(!ok&&total===S&&h.every((x,k)=>intervals[k][0]<=x&&x<=intervals[k][1])&&
        (!violation||n*m<violation.n*violation.c.length)){
        violation={n,c,h,intervals,actualProfiles:[...set].sort().map(p=>p.split(",").map(Number))};
      }
      jointChecks++;
    }
    margins++;
  }
}
console.log(JSON.stringify({matrices,margins,thresholds,jointChecks,violation},null,2));
