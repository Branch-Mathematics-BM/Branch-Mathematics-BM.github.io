"use strict";
let seed=0xb0ea324f;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const pc=m=>m?1+pc(m&(m-1)):0;
function paths(n,A,B,adj=false){
 const dist=new Map([[B,0]]),queue=[B],out=new Map();
 for(let i=0;i<queue.length;i++){
   const m=queue[i],d=dist.get(m),k=pc(m&A);
   if(!out.has(k))out.set(k,d);
   for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if((!adj||b===a+1)&&((m>>a&1)!==(m>>b&1))){
     const z=m^(1<<a)^(1<<b);if(!dist.has(z)){dist.set(z,d+1);queue.push(z);}
   }
 }
 return out;
}
const bounds=(n,A,B)=>{const a=pc(A),b=pc(B);return [Math.max(0,a+b-n),Math.min(a,b),pc(A&B)];};
let single=0,aggregate=0;
for(let n=1;n<=6;n++)for(let A=0;A<1<<n;A++)for(let B=0;B<1<<n;B++){
 const [l,u,k]=bounds(n,A,B),D=paths(n,A,B);
 if(D.size!==u-l+1)throw Error("support");
 for(let j=l;j<=u;j++){if(D.get(j)!==Math.abs(k-j))throw Error("distance");single++;}
}
for(let f=0;f<2200;f++){
 const parts=Array.from({length:2+rand(3)},()=>{
   const n=2+rand(5),A=rand(1<<n),B=rand(1<<n),w=rand(10)-4;
   return {w,K:bounds(n,A,B),D:paths(n,A,B)};
 });
 for(let h=0;h<6;h++){
   let min=Infinity,max=-Infinity;
   function dfs(i,b,y){if(i===parts.length){min=Math.min(min,y);max=Math.max(max,y);return;}
     const {D,w}=parts[i];for(const [k,d] of D)if(d<=b)dfs(i+1,b-d,y+w*k);
   }
   dfs(0,h,0);
   let ref=0;const up=[],down=[];
   for(const {w,K:[l,u,k]} of parts){
      ref+=w*k;up.push(...Array(w>=0?u-k:k-l).fill(Math.abs(w)));
      down.push(...Array(w>=0?k-l:u-k).fill(Math.abs(w)));
   }
   const top=x=>x.sort((a,b)=>b-a).slice(0,h).reduce((a,b)=>a+b,0);
   if(ref-top(down)!==min||ref+top(up)!==max)throw Error("weighted min/max");
   aggregate++;
 }
}
const c=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const exactTail=(n,a,b,j)=>{
 let num=0n;for(let k=j;k<=Math.min(a,b);k++)num+=c(a,k)*c(n-a,b-k);
 const den=c(n,b);return {numerator:String(num),denominator:String(den),approx:Number(num)/Number(den)};
};
const before=exactTail(20,10,10,8),after=exactTail(20,10,10,7);
if(before.approx>=.05||after.approx<=.05)throw Error("flip");
const adjacent=paths(3,3,6,true),unrestricted=paths(3,3,6);
if(adjacent.get(2)!==2||unrestricted.get(2)!==1)throw Error("restricted counterexample");
console.log(JSON.stringify({single_distance_checks:single,weighted_global_checks:aggregate,threshold_fixture:{n:20,margins:[10,10],overlaps:[8,7],before,after},restricted_fixture:{A_bits:3,B_bits:6,to_overlap:2,arbitrary_swaps:1,adjacent_swaps:2}},null,2));
