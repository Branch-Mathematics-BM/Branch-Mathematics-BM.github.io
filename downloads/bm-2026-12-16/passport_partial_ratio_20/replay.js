"use strict";
const box=[[1,0,1,0],[-1,0,1,0],[0,1,1,0],[0,-1,1,0]];
function vertices(R){
 const A=box.concat(R),pts=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const [a,b,c]=A[i],[d,e,f]=A[j];let den=a*e-b*d;
  if(!den)continue;
  let x=c*e-b*f,y=a*f-c*d;
  if(den<0){x=-x;y=-y;den=-den;}
  if(A.every(([p,q,h])=>p*x+q*y<=h*den))pts.push([x,y,den]);
 }
 return pts;
}
function feasible(R){
 let A=box.concat(R);
 for(let i=0;i<2;i++){
  const P=A.filter(r=>r[0]>0),N=A.filter(r=>r[0]<0);
  A=A.filter(r=>!r[0]).map(r=>r.slice(1));
  for(const p of P)for(const n of N){
   const x=p.slice(1,-1).map((z,j)=>z*(-n[0])+n[j+1]*p[0]);
   A.push([...x,p.at(-1)||n.at(-1)]);
  }
 }
 return A.every(([c,strict])=>strict?c>0:c>=0);
}
const T=[-1,0,1].flatMap(a=>[-1,0,1].flatMap(b=>[-1,0,1].map(c=>[a,b,c])));
const z={fixtures:0,checks:0,signBlindWrong:0,unsafeDroppingOutside:0,outcomes:{},witness:null};
for(const N of T)for(const D of T)for(const t of [-1,0,1])for(const e of [1,2]){
 let a=0,r=0,wrongA=0,wrongR=0,oa=0,orr=0;
 const [dx,dy,d0]=D,L=N.map((v,i)=>v-t*D[i]);
 for(const s of [1,-1]){
  const band=[-s*dx,-s*dy,s*d0-e,0];
  const H=L.map(v=>v*s);
  const points=vertices([band]);
  const vals=points.map(([x,y,d])=>H[0]*x+H[1]*y+H[2]*d);
  a|=+vals.some(v=>v>=0);r|=+vals.some(v=>v<0);
  const raw=vals.map(v=>v*s);
  wrongA|=+raw.some(v=>v>=0);wrongR|=+raw.some(v=>v<0);
  oa|=+feasible([band,[-H[0],-H[1],H[2],0]]);
  orr|=+feasible([band,[H[0],H[1],-H[2],1]]);
 }
 const radius=Math.abs(dx)+Math.abs(dy),outside=+(d0-radius<e&&d0+radius>-e);
 const o=+feasible([[dx,dy,e-d0,1],[-dx,-dy,e+d0,1]]);
 if(a!==oa||r!==orr||outside!==o)throw Error("oracle");
 z.fixtures++;z.checks+=3;
 const key=""+a+r+outside;z.outcomes[key]=(z.outcomes[key]||0)+1;
 if(a!==wrongA||r!==wrongR){z.signBlindWrong++;z.witness??={N,D,t,e,got:[a,r,outside],wrong:[wrongA,wrongR,outside]};}
 z.unsafeDroppingOutside+=+(a&&!r&&outside);
}
console.log(JSON.stringify(z,null,2));
