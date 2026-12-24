"use strict";
const S={sharedConstructions:0,sharedLawVertices:0,sharedInequalityChecks:0,sharedProperSubsetWitnesses:0,sharedSubsetChecks:0,independentConstructions:0,independentProperSubsetWitnesses:0,independentCoordinateChecks:0,intervalContracts:0,intervalInconsistent:0,intervalWitness1:0,intervalWitness2:0,intervalSubsetChecks:0,example:null};
function need(x,m){if(!x)throw Error(m);}
function bits(m){let s=0;while(m){s+=m&1;m>>>=1;}return s;}
for(let d=2;d<=10;d++)for(let h=1;h<=40;h++){
 const Q=100*(h+1)*(d+1),readings=[];
 for(let j=0;j<h;j++){
  const i=2*j+1;
  readings.push([i,0,x=>(2*i-1)*x[0]-x[1]-(i-1)*i*Q]);
  readings.push([i,1,x=>(2*i+1)*x[0]-x[1]-i*(i+1)*Q]);
  for(let z=2;z<d;z++)readings.push([i,z,x=>2*i*x[0]-x[1]-i*i*Q+x[z]]);
 }
 const laws=[];
 for(let j=0;j<h;j++){
  const i=2*j+1,vertices=[];
  for(let k=0;k<=d;k++){
   const r=Array.from({length:d},(_,z)=>k===d?4:z===k?2*d:-2);
   let dx=(r[1]-r[0])/2,dy=(2*i-1)*dx-r[0],x=[i*Q+dx,i*i*Q+dy];
   for(let z=2;z<d;z++)x.push(r[z]-2*i*dx+dy);
   let v=readings.map(a=>a[2](x));
   for(let z=0;z<v.length;z++){
    if(Math.floor(z/d)===j)need(v[z]===r[z%d],"own residual");
    else need(v[z]<0,"other law reading not slack");
    S.sharedInequalityChecks++;
   }
   need(v.slice(j*d,j*d+d).reduce((a,b)=>a+b,0)>0,"positive cut sum");
   if(k<d){need(v.every((a,z)=>(z===j*d+k)?a>0:a<0),"proper subset witness");S.sharedProperSubsetWitnesses++;}
   vertices.push(v);S.sharedLawVertices++;
  }
  laws.push(vertices);
 }
 // (zero, large positive y, zero remaining coordinates) satisfies all common readings.
 const common=[0,Q*(2*h+1)**2,...Array(d-2).fill(0)];
 need(readings.every(a=>a[2](common)<0),"common readings must be feasible");
 // Each proper subset admits the vertex attached to some missing reading. Full set
 // impossible on every convex hull because the sum of its own affine residuals is positive.
 const m=d*h;
 if(m<=14)for(let mask=0;mask<2**m;mask++){
  let found=laws.some(vs=>vs.some(v=>v.every((a,z)=>!(mask&(1<<z))||a<=0)));
  need(found===(mask!==2**m-1),"exhaustive shared subset");S.sharedSubsetChecks++;
 }
 S.sharedConstructions++;
 if(d===3&&h===3)S.example={dimension:d,laws:h,sharedReads:m,allProperSubsetsFeasible:true,scale:Q,law0VertexResiduals:laws[0]};
}
// Law-specific readings, d+1 per law: coordinate lower bounds and sum <= -1.
// Only one law is ever tested by a reading; all other laws treat it as vacuous.
for(let h=1;h<=50;h++)for(let seed=0;seed<20;seed++){
 let dims=Array.from({length:h},(_,j)=>(seed+3*j)%9);
 let m=dims.reduce((s,d)=>s+d+1,0);
 for(let j=0;j<h;j++){
  let d=dims[j];
  for(let omit=0;omit<=d;omit++){
   const x=Array.from({length:d},(_,z)=>omit===z?-1:0);
   let v=x.map(z=>-z);v.push(x.reduce((s,z)=>s+z,0)+1);
   need(v.every((z,k)=>k===omit?z>0:z<=0),"independent witness");
   S.independentCoordinateChecks+=d+1;S.independentProperSubsetWitnesses++;
  }
  // The sum of all residuals is identically 1, including d=0.
 }
 need(m===dims.reduce((s,d)=>s+d+1,0),"count");S.independentConstructions++;
}
let seed=329,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);};
function interval(){let a=rand(21)-10,b=a+rand(10);if(rand(7)===0)a=-Infinity;if(rand(7)===0)b=Infinity;return [a,b];}
function intersection(rs,mask){let a=-Infinity,b=Infinity;for(let j=0;j<rs.length;j++)if(mask&(1<<j)){a=Math.max(a,rs[j][0]);b=Math.min(b,rs[j][1]);}return [a,b];}
function feasible(rs,ls,mask){let [a,b]=intersection(rs,mask);return a<=b&&ls.some(([l,r])=>Math.max(l,a)<=Math.min(r,b));}
for(let z=0;z<8000;z++){
 const n=1+rand(9),h=1+rand(6),rs=Array.from({length:n},interval),ls=Array.from({length:h},interval),all=(1<<n)-1;
 let a=0,b=0;for(let i=1;i<n;i++){if(rs[i][0]>rs[a][0])a=i;if(rs[i][1]<rs[b][1])b=i;}
 let ext=(1<<a)|(1<<b),whole=feasible(rs,ls,all);
 need(feasible(rs,ls,ext)===whole,"two extremes");
 let brute=Infinity;for(let m=0;m<=all;m++){if(!feasible(rs,ls,m))brute=Math.min(brute,bits(m));S.intervalSubsetChecks++;}
 if(!whole){S.intervalInconsistent++;let best=rs.some((_,i)=>!feasible(rs,ls,1<<i))?1:2;need(best===brute,"minimum");if(best===1)S.intervalWitness1++;else S.intervalWitness2++;}
 else need(brute===Infinity,"consistency monotonicity");
 S.intervalContracts++;
}
console.log(JSON.stringify(S));
