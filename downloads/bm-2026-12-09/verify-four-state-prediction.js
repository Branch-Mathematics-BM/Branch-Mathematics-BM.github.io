"use strict";
const assert=require("node:assert/strict");
const verify=(an,ax,bn,bx,T=1000000n,rounds=24)=>{
 const moves=Array.from({length:256},(_,i)=>[i&3,(i>>2)&3,(i>>4)&3,(i>>6)&3]);const z=[0n,1n],one=[1n,1n];
 const mx=(a,b)=>a[0]*b[1]>=b[0]*a[1]?a:b;
 const m=([p,q],s,d,c)=>[s*p+c*q,d*q];const result=[];
 for(const k of [3,4]){let survives=[],depth=0,checked=0;
 for(const f of moves)for(const g of moves){
 if(g.every(x=>x===k-1) || (k===4 && f.join("")==="0012" && ["2333","2233","3233"].includes(g.join(""))))continue;
 checked++; let x=Array(8).fill(z);x[k+3]=one;let cut=false;
 for(let r=1;r<=rounds&&!cut;r++){
 const w=x.slice();for(let i=0;i<4;i++){
   w[i]=mx(w[i],m(x[f[i]],T,ax,0n));w[i]=mx(w[i],m(x[g[i]],T,bn,bn-T));w[i]=mx(w[i],m(x[i+4],T,T,-bx));
   w[i+4]=mx(w[i+4],x[i]);
   if(i<k-1)w[i+4]=mx(w[i+4],x[i+1]);if(i>0&&i<k)w[i+4]=mx(w[i+4],x[i-1]);
   w[4+f[i]]=mx(w[4+f[i]],m(x[4+i],an,T,0n));w[4+g[i]]=mx(w[4+g[i]],m(x[4+i],bx,T,T-bx));
 }
 x=w;
 if(x.some((y,i)=>y[0]>(i===0?0n:y[1]))){cut=true;depth=Math.max(depth,r);}
 }
 if(!cut)survives.push([f.join(""),g.join("")]);
 }
 result.push({k,depth,checked,survivors:survives});}
 return result;};
const T=1000000n,an=619000n,ax=687000n,bn=325000n,bx=381000n;
const vm=ax>T-bn?ax:T-bn;
assert(2n*bx<T && an*an+an*T>=T*T && 2n*an>=T && an*an>=bx*T);
assert(ax*T*T*T<=(T*T*T-ax*ax*bx)*T);
assert(ax*(T*T*T-an*an*bn)<=(T-bx)*T*T*T);
assert(ax*ax*vm<=bn*T*T && ax*vm<=2n*bn*T);
assert((T-an)*(T-bn)<=bn*T);
const K=(l,u)=>[l,u];
const validate=(H,D,W,F,G,a,b)=>{
 const sorted=H.slice().sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
 let hi=0n; for(const [l,u] of sorted){assert(l<=hi);if(u>hi)hi=u;}
 assert.equal(hi,D);
 for(let i=0;i<H.length;i++){
  const [l,u]=H[i]; assert(0n<=l&&l<=u&&u<=D&&u-l<=W);
  for(const [tab,m,c] of [[F,a,0n],[G,b,T-b]]){
   const [p,q]=H[tab[i]];
   assert(m*l+c*D>=p*T&&m*u+c*D<=q*T);
  }
 }
};
for(const a of [an,660000n,675000n,ax])for(const b of [bn,334000n,337000n,340000n,360000n,bx]){
 const s=T-b,v=a>s?a:s,w=b*T,z=s*T*T,d=T*T*T-a*a*b;
 const x=a*a*s,y=a*T*s;
 const m=t=>t>0n?t:0n;
 validate([K(0n,w),K(m(a*v-w),a*v),K(m(v*T-w),v*T),K(s*T,T*T)],
          T*T,w,[0,0,1,2],[3,3,3,3],a,b);
 validate([K(0n,x),K(x,y),K(y,z),K(z,d)],d,x,[0,0,1,2],[2,3,3,3],a,b);
}
assert.deepEqual(verify(an,ax,bn,bx,T,19),[
 {k:3,depth:16,checked:65280,survivors:[]},
 {k:4,depth:19,checked:65277,survivors:[]}
]);
console.log("Verified full rectangle across the overlap boundary, 130,557 nonexceptional tables.");
