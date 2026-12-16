"use strict";
const M=[[1,0,0,1],[0,1,1,0],[1,1,0,1],[1,-1,0,1],
 [2,0,0,1],[1,0,0,2],[1,0,1,1],[0,1,-1,1]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w+b*y,a*x+b*z,c*w+d*y,c*x+d*z];
const classify=(p,q,t)=>((p-t*q)*Math.sign(q)>=0?"accept":"reject");
function direct(seq,e,u,v,t){
 for(let i=0;i<seq.length;i++){
  const [a,b,c,d]=seq[i],p=a*u+b*v,q=c*u+d*v;
  if(!q||Math.abs(q)<e[i]*Math.abs(v))return "outside-"+(i+1);
  if(q<0){u=-p;v=-q;}else{u=p;v=q;}
 }
 return classify(u,v,t);
}
function prefix(seq,e,u,v,t){
 let B=[1,0,0,1],last=v;
 for(let i=0;i<seq.length;i++){
  B=mul(seq[i],B);const q=B[2]*u+B[3]*v;
  if(!q||Math.abs(q)<e[i]*Math.abs(last))return "outside-"+(i+1);
  last=q;
 }
 return classify(B[0]*u+B[1]*v,last,t);
}
const z={fixtures:0,checks:0,invalidLooksAccepting:0,scaleWithoutGuardChanges:0,counts:{},witness:null};
for(const A of M)for(const B of M)for(const C of M){
 const F=[A,B,C],G=[A,B.map(x=>2*x),C],P=mul(C,mul(B,A));
 for(let u=-3;u<=3;u++)for(let v=1;v<=3;v++)for(let h=0;h<=2;h++)for(let t=-1;t<=1;t++){
  const e=[h,h,h],a=prefix(F,e,u,v,t),b=direct(F,e,u,v,t);
  if(a!==b||a!==prefix(G,[h,2*h,h],u,v,t))throw Error("oracle");
  z.fixtures++;z.checks+=2;z.counts[a]=(z.counts[a]||0)+1;
  z.scaleWithoutGuardChanges+=+(a!==prefix(G,e,u,v,t));
  const q=P[2]*u+P[3]*v;
  if(a.startsWith("outside")&&q&&classify(P[0]*u+P[1]*v,q,t)==="accept"){
   z.invalidLooksAccepting++;z.witness??={F,u,v,e,t,guarded:a,unguarded:"accept"};
  }
 }
}
console.log(JSON.stringify(z,null,2));
