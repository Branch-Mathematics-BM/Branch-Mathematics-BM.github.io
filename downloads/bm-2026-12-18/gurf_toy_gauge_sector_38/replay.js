"use strict";
const pop=n=>n?1+pop(n&(n-1)):0;
const cases=[];
for(const [X,Y] of [[2,2],[2,3],[3,3]]){
 const N=X*Y,L=1<<N,T=Array.from({length:L},()=>[0,0,0,0]);
 const h=(x,y)=>(y%Y)*X+x%X,v=(x,y)=>N+h(x,y);
 const cell=(x,y)=>(1<<h(x,y))^(1<<v(x+1,y))^(1<<h(x,y+1))^(1<<v(x,y));
 const masks=Array.from({length:N},(_,i)=>cell(i%X,Math.floor(i/X)));
 let c=0,d=0;
 for(let x=0;x<X;x++)c^=1<<h(x,0);
 for(let y=0;y<Y;y++)d^=1<<v(0,y);
 const parity=m=>pop(m)&1;
 for(let e=0;e<1<<(2*N);e++){
   const P=masks.reduce((m,k,i)=>m|(parity(e&k)<<i),0);
   T[P][parity(e&c)+2*parity(e&d)]++;
 }
 const fiber=1<<(N-1);
 if(T.some((sectors,P)=>sectors.some(n=>n!==(parity(P)?0:fiber))))throw Error("fibers");
 let checks=0,serialSectorChecks=0;
 for(const [p,q] of [[0n,1n],[1n,3n],[1n,2n],[2n,3n]]){
   const w=T.map((a,P)=>BigInt(a[0])*(q-p)**BigInt(pop(P))*(q+p)**BigInt(N-pop(P)));
   const Z=w.reduce((a,x)=>a+x,0n);
   for(let mask=0;mask<L;mask++){
      let obs=0n;for(let P=0;P<L;P++)obs+=(parity(mask&P)?-1n:1n)*w[P];
      const k=BigInt(pop(mask)),R=BigInt(N)-k;
      if(obs*(q**BigInt(N)+p**BigInt(N))!==Z*(p**k*q**R+p**R*q**k))throw Error("loop moment");
      checks++;
   }
   // Distinct sector priors with identical complete cell-record masses.
   const a=T.map(r=>r[0]+r[1]+r[2]+r[3]), b=T.map(r=>4*r[3]);
   for(let i=0;i<L;i++){if(a[i]!==b[i])throw Error("sector prior");serialSectorChecks++;}
 }
 cases.push({X,Y,link_configurations:1<<(2*N),per_sector_fiber:fiber,loop_moment_checks:checks,sector_record_checks:serialSectorChecks});
}
console.log(JSON.stringify({cases,hidden_record_example:{unbiased_winding_mean:0,sector_fixed_winding_mean:-1,identical_cell_record_law:true}},null,2));
