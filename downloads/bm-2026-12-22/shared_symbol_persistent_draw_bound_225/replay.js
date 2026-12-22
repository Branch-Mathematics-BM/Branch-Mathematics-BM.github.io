let seed=225;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function prob(n){
 const p=Array.from({length:n},()=>1+r(13)),z=p.reduce((a,b)=>a+b,0);
 return p.map(x=>x/z);
}
function upper(pi,L,T){
 let b=L**(1-1/T),v=0;
 for(const p of [...pi].sort((a,b)=>b-a)){const q=Math.min(b,p**(1/T));v+=q**T;b-=q;}
 return v;
}
function overlap(pi,w,P){
 return pi.reduce((s,t,i)=>s+Math.min(t,w.reduce((v,q,j)=>v+q*P[j].reduce((f,p)=>f*p[i],1),0)),0);
}
let comparisons=0;
for(let j=0;j<45000;j++){
 const n=2+r(11),L=1+r(5),T=2+r(5);
 const pi=prob(n),w=prob(L),p=Array.from({length:L},()=>Array.from({length:T},()=>prob(n)));
 if(overlap(pi,w,p)>upper(pi,L,T)+1e-10)throw Error("bound violation");
 comparisons++;
}
let family=0;
for(let L=1;L<=6;L++)for(let T=2;T<=5;T++)for(let k=1;k<=4;k++){
 const n=L*k**T,pi=Array(n).fill(1/n),w=Array(L).fill(1/L);
 const P=Array.from({length:L},(_,j)=>Array(T).fill(Array.from({length:n},(_,i)=>i>=j*k&&i<(j+1)*k?1/k:0)));
 let a=overlap(pi,w,P),b=upper(pi,L,T);
 if(Math.abs(a-b)>1e-9||Math.abs(a-1/k**(T-1))>1e-9)throw Error("sharp construction");
 family++;
}
const n=3,L=2,T=2,pi=Array(n).fill(1/n),w=[1/3,2/3],q=[0,1/Math.sqrt(2),1-1/Math.sqrt(2)];
const P=[[[1,0,0],[1,0,0]],[q,q]];
console.log(JSON.stringify({comparisons,family,examples:{n8_L2_T2:1-upper(Array(8).fill(1/8),2,2),n16_L2_T3:1-upper(Array(16).fill(1/16),2,3),n3_L2_T2:{lowerTV:1-upper(pi,L,T),explicitTV:1-overlap(pi,w,P)}}},null,2));
