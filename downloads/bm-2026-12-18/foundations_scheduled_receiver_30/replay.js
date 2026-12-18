"use strict";
let seed=0x563bf30e;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function audit(p,D,Q,c,A,go,out){
 const dot=(x,y)=>x.reduce((a,v,i)=>(a+v*y[i])%p,0);
 const row=(x,B)=>x.map((_,j)=>dot(x,B.map(b=>b[j])));
 const mul=(B,v)=>B.map(r=>dot(r,v));
 const put=(B,x)=>{
   x=x.slice();
   for(let i=0;i<D;i++)if(x[i]){
     if(!B[i]){const z=x[i]===1?1:p-1;B[i]=x.map(y=>y*z%p);return;}
     const z=x[i];x=x.map((y,j)=>(y-z*B[i][j]+p*p)%p);
   }
 };
 let L=Array.from({length:Q},()=>Array(D).fill(null));
 for(let s=0;s<Q;s++)put(L[s],c[s]);
 const layers=[L], H=Q*D-1;
 for(let t=1;t<=H;t++){
   const M=L.map(b=>b.slice());
   for(let s=0;s<Q;s++)for(let a=0;a<A.length;a++)if(go[s][a]>=0)
      for(const r of L[go[s][a]])if(r)put(M[s],row(r,A[a]));
   layers.push(M);L=M;
 }
 const zeros=(B,v)=>B.every(r=>!r||!dot(r,v));
 const enc=v=>v.reduceRight((s,x)=>s*p+x,0), zero=Array(D).fill(0);
 const maxrank=Math.max(...L.map(b=>b.filter(Boolean).length)), pooled=Array(D).fill(null);
 for(const B of L)for(const r of B)if(r)put(pooled,r);
 const pr=pooled.filter(Boolean).length;
 const measured=new Set(),per=Array.from({length:Q},()=>new Set());let max=-1;
 for(let m=0;m<p**D;m++) {
   let z=m;const v=zero.map(()=>{const a=z%p;z=Math.floor(z/p);return a;});
   const codes=[];
   for(let s=0;s<Q;s++){
      const visited=new Set([s*p**D+m]), pending=[[s,v,0]];let h=-1;
      for(let i=0;i<pending.length;i++){
        const [r,w,t]=pending[i];
        if(dot(c[r],w)){h=t;break;}
        for(let a=0;a<A.length;a++)if(go[r][a]>=0){
          const f=go[r][a],u=mul(A[a],w), key=f*p**D+enc(u);
          if(!visited.has(key)){visited.add(key);pending.push([f,u,t+1]);}
        }
      }
      if(layers.findIndex(b=>!zeros(b[s],v))!==h)throw Error("oracle");
      max=Math.max(max,h);out.bfs_checks++;
      const k=L[s].filter(Boolean).map(r=>dot(r,v)).join("");
      codes.push(k);per[s].add(k);
      for(let a=0;a<A.length;a++)if(go[s][a]>=0&&zeros(L[s],v)&&!zeros(L[go[s][a]],mul(A[a],v)))throw Error("update");
   }
   measured.add(codes.join("|"));
 }
 if(Math.max(...per.map(s=>s.size))!==p**maxrank||measured.size!==p**pr)throw Error("tag count");
 out.fixtures++;out.pooled_exceeds_local+=pr>maxrank;out.touches_full_horizon+=max===H;
 return {H,max,maxrank,pr};
}
const stats=()=>({fixtures:0,bfs_checks:0,pooled_exceeds_local:0,touches_full_horizon:0});
const seeded=stats(),sharp=[];
for(let i=0;i<2000;i++){
 const p=2+i%2,D=2+i%3,Q=2+(i>>2)%3;
 const vec=()=>Array.from({length:D},()=>rng(p));
 const A=Array.from({length:2},()=>Array.from({length:D},vec));
 const c=Array.from({length:Q},()=>rng(3)?vec():Array(D).fill(0));
 const go=Array.from({length:Q},()=>[rng(Q+1)-1,rng(Q+1)-1]);
 audit(p,D,Q,c,A,go,seeded);
}
for(let D=2;D<=5;D++)for(let Q=2;Q<=5;Q++){
 const I=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>+(i===j)));
 const J=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>+(i===j+1)));
 const c=Array.from({length:Q},(_,s)=>Array.from({length:D},(_,i)=>+(s===Q-1&&i===D-1)));
 const go=Array.from({length:Q},(_,s)=>s===Q-1?[-1,0]:[s+1,-1]);
 const x=audit(2,D,Q,c,[I,J],go,stats());
 if(x.max!==x.H)throw Error("sharp");
 sharp.push([D,Q,x.max]);
}
const gap=audit(2,2,2,[[1,0],[0,1]],[[[1,0],[0,1]]],[[-1],[-1]],stats());
if(gap.maxrank!==1||gap.pr!==2)throw Error("phase gap");
console.log(JSON.stringify({seeded,sharp,phase_encoder_gap:gap},null,2));
