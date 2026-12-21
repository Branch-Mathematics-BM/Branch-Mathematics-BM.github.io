"use strict";
function optimize(p,M,D,sign){
 const n=M.length+1,S=2*n,T=S+1,N=T+1,E=[];
 function link(a,b,c,w=0){E.push({a,b,c,w},{a:b,b:a,c:0,w:-w});}
 link(S,0,D-p);link(S,1,p);
 for(let i=0;i<n-1;i++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)
   link(2*i+a,a&&b?T:2*(i+1)+b,M[i][2*a+b],a&&b?sign:0);
 link(2*(n-1),T,D);link(2*(n-1)+1,T,D);
 let flow=0,cost=0;
 while(flow<D){
   const dist=Array(N).fill(Infinity),prev=Array(N).fill(-1);dist[S]=0;
   for(let k=0;k<N-1;k++){let changed=false;for(let j=0;j<E.length;j++){
     const {a,b,c,w}=E[j];if(c&&dist[a]+w<dist[b]){dist[b]=dist[a]+w;prev[b]=j;changed=true;}
   }if(!changed)break;}
   if(E.some(({a,b,c,w})=>c&&dist[a]+w<dist[b]))throw Error("negative residual");
   if(prev[T]<0)throw Error("infeasible");
   let add=D-flow,v=T;while(v!==S){const j=prev[v];add=Math.min(add,E[j].c);v=E[j].a;}
   for(v=T;v!==S;){const j=prev[v];E[j].c-=add;E[j^1].c+=add;v=E[j].a;}
   flow+=add;cost+=add*dist[T];
 }
 return sign*cost;
}
const bit=(w,i)=>(w>>>i)&1;
let contracts=0,couplings=0,narrower=0,middle=0,witness=null;
for(let n=2;n<=6;n++)for(const d of [2,3]){
 const G=new Map(), chars=Array.from({length:1<<n},(_,w)=>{
   const a=Array.from({length:n},(_,i)=>bit(w,i)),pair=a.slice(0,-1).map((v,i)=>2*v+a[i+1]);return [a[0],pair,+pair.includes(3)];
 });
 function direct(start,left,p,M,k,words){
   if(left===0){
     const key=[p,...M.flat()].join(","),o=G.get(key)??{p,M,l:Infinity,h:-Infinity};
     if(k<o.l){o.l=k;o.low=words;}
     if(k>o.h){o.h=k;o.high=words;}G.set(key,o);couplings++;return;
   }
   for(let w=start;w<1<<n;w++){
     const [a,Q,v]=chars[w];
     direct(w,left-1,p+a,M.map((m,i)=>m.map((x,j)=>x+(j===Q[i]))),k+v,words.concat(w));
   }
 }
 direct(0,d,0,Array.from({length:n-1},()=>[0,0,0,0]),0,[]);
 for(const {p,M,l,h,low,high} of G.values()){
   const L=optimize(p,M,d,1),H=optimize(p,M,d,-1);
   if(L!==l||H!==h)throw Error("direct comparison");
   const q=M.map(a=>a[3]);if(l>Math.max(...q)||h<Math.min(d,q.reduce((a,b)=>a+b,0)))narrower++;
   let z=[(d-p)/d,p/d];
   for(const m of M){
     const a=m[0]+m[1],b=m[2]+m[3];
     z=[(a?z[0]*m[0]/a:0)+(b?z[1]*m[2]/b:0),a?z[0]*m[1]/a:0];
   }
   const mark=1-z[0]-z[1];
   if(mark<l/d-1e-9||mark>h/d+1e-9)throw Error("Markov feasible");
   if(mark>l/d+1e-9&&mark<h/d-1e-9){middle++;if(n>=5&&!witness)witness={n,d,p,M,lower:l/d,upper:h/d,markov:+mark.toFixed(9),low,high};}
   contracts++;
 }
}
console.log(JSON.stringify({contracts,couplings,narrower,markovStrictlyInterior:middle,witness},null,2));
