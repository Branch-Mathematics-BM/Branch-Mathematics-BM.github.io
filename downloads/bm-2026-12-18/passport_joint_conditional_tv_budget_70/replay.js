'use strict';
function overlap(p,q){return p.reduce((s,x,i)=>s+Math.min(x,q[i]),0);}
function c(n,k){
 const out=[];
 function go(r,a){if(a.length===k-1){out.push(a.concat(r));return;}for(let j=0;j<=r;j++)go(r-j,a.concat(j));}
 go(n,[]);return out;
}
function add(p,q){return [p[0]*q[1]+q[0]*p[1],p[1]*q[1]];}
function le(p,q){return p[0]*q[1]<=q[0]*p[1];}
function test(p,q,T,g){
 let L=[0,1],U=[0,1],sum=0;
 const ds=[];
 for(let i=0;i<p.length;i+=g){
   const x=p.slice(i,i+g),y=q.slice(i,i+g),a=x.reduce((s,z)=>s+z,0),b=y.reduce((s,z)=>s+z,0);
   if(!a||!b)return null;
   const m=Math.min(a,b),M=Math.max(a,b),D=a*b,t=overlap(x.map(w=>w*b),y.map(w=>w*a));
   const lo=[m*t,D],hi=[Math.min(m*D,M*t),D],o=overlap(x,y);
   if(!le(lo,[o,1])||!le([o,1],hi))throw Error('stratum bound');
   L=add(L,lo);U=add(U,hi);sum+=o;ds.push([D-t,D]);
 }
 if(!le(L,[sum,1])||!le([sum,1],U)||sum!==overlap(p,q))throw Error('joint bound');
 return {L,U,sum,ds,eps:[T-sum,T]};
}
let pairChecks=0,validPairs=0,exactConstructions=0;
for(let N=2;N<=7;N++){
 const a=c(N,6);
 for(const p of a)for(const q of a){pairChecks++;if(test(p,q,N,2))validPairs++;}
}
function witnesses(a,b,k,D){
 const t=D-k;
 const x=[a*t,a*k,0],y=[b*t,0,b*k];
 const l=[x,y];
 let h=[[a*D,0,0],[b*t,b*k,0]];
 if(a>b)h=[[a*t,a*k,0],[b*D,0,0]];
 return [l,h];
}
let seed=70001;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16);
for(let i=0;i<12500;i++){
 const n=2+i%3,N=9,D=5;
 const bins=c(N-n,n),a=bins[rnd()%bins.length].map(x=>x+1),b=bins[rnd()%bins.length].map(x=>x+1);
 const ks=a.map(()=>rnd()%6);
 for(const j of [0,1,2,3]){
   const p=[],q=[];
   let expected=0;
   for(let t=0;t<n;t++){
     const [l,h]=witnesses(a[t],b[t],ks[t],D);
     p.push(...l[0].map(x=>x*(3-j)),...h[0].map(x=>x*j));
     q.push(...l[1].map(x=>x*(3-j)),...h[1].map(x=>x*j));
     expected+=(3-j)*Math.min(a[t],b[t])*(D-ks[t])+j*Math.min(Math.min(a[t],b[t])*D,Math.max(a[t],b[t])*(D-ks[t]));
   }
   const z=test(p,q,N*D*3,6);
   if(z.sum!==expected||z.ds.some(([num,den],i)=>num*D!==ks[i]*den))throw Error('construction');
   if(j===0&&z.L[0]!==z.sum*z.L[1]||j===3&&z.U[0]!==z.sum*z.U[1])throw Error('endpoint');
   exactConstructions++;
 }
}
const p=[5,0,5,0],q=[4,1,5,0],q2=[4,1,4,1];
console.log(JSON.stringify({pairChecks,validPairs,exactConstructions,example:{groupMasses:[.5,.5],single:test(p,q,10,2),both:test(p,q2,10,2),targetGlobalTV:.1}},null,2));
