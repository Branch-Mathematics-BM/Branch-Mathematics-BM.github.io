"use strict";
const FULL=process.argv.includes("--full"),rows=[], counts={contracts:0,feasible:0,infeasible:0,lp3:0,polygon:0,grid_direct:0,vertices:0,lifts:0,forecast_queries:0,forecast_bisections:0,forecast_witnesses:0,known_A:0,both_synthetic_baseline_rejects:0,only_shared_conflict:0,sharp_unknown_subsets:0,sharp_known_subsets:0,rejection_certificates:0,max_reject_rows:0,forecast_inner_points:0,forecast_outer_rejects:0};
const assert=(a,m)=>{if(!a)throw Error(m)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n;}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}assert(b!==0n,"zero denominator");let g=gcd(a,b);return [a/g,b/g];}
const zero=Q(0),one=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],le=(a,b)=>cmp(a,b)<=0n, mn=(a,b)=>le(a,b)?a:b,mx=(a,b)=>le(a,b)?b:a;
const str=q=>q[0]+"/"+q[1],num=q=>Number(q[0])/Number(q[1]),serial=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v)),fmt=x=>x.map(str);
function ints(q){let D=q.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n);let z=q.map(x=>x[0]*(D/x[1]));let g=z.reduce((s,x)=>x===0n?s:s===0n?abs(x):gcd(s,x),0n)||1n;return z.map(x=>x/g);}
const row=(a,b,c)=>ints([a,b,c]);
const rs=(R,g)=>mul(R,g),qg=(R,g)=>mul(rs(R,g),g);
// Data can include null g endpoints (one-sided forecast query); calibration intervals are finite.
function make2(p,obs){
 const {ml,mh,al,ah}=p;const L=[[al,zero,zero]],U=[[ah,zero,zero]]; // C affine coefficient triples [m,B,const]
 const out=[row(one,zero,mh),row(neg(one),zero,neg(ml)),row(zero,one,ah),row(zero,neg(one),zero)];
 for(const {R,l,u} of obs){
  if(l!==null)L.push([neg(l),rs(R,l),qg(R,l)]);
  if(u!==null){U.push([neg(u),rs(R,u),qg(R,u)]);out.push(row(one,zero,rs(R,u)));}
 }
 for(const a of L)for(const b of U)out.push(row(sub(a[0],b[0]),sub(a[1],b[1]),sub(b[2],a[2])));
 return out;
}
function make3(p,obs){const {ml,mh,al,ah}=p;let out=[ints([one,zero,zero,mh]),ints([neg(one),zero,zero,neg(ml)]),ints([zero,one,zero,ah]),ints([zero,neg(one),zero,zero]),ints([al,zero,neg(one),zero]),ints([neg(ah),zero,one,zero])];
 for(const {R,l,u} of obs){
 if(l!==null)out.push(ints([neg(l),rs(R,l),neg(one),neg(qg(R,l))]));
 if(u!==null){out.push(ints([u,neg(rs(R,u)),one,qg(R,u)]));out.push(ints([one,zero,zero,rs(R,u)]));}
 }return out;
}
// Exact two-dimensional Fourier-Motzkin (m eliminated); returns a rational witness.
function fm(H){
 const P=H.filter(x=>x[0]>0n),N=H.filter(x=>x[0]<0n),Z=H.filter(x=>x[0]===0n).map(x=>x.slice(1));
 for(const p of P)for(const n of N)Z.push([p[0]*n[1]-n[0]*p[1],p[0]*n[2]-n[0]*p[2]]);
 let lo=null,hi=null;
 for(const [b,c] of Z){if(b===0n){if(c<0n)return null;}else if(b>0n){let x=Q(c,b);hi=hi===null?x:mn(hi,x);}else{let x=Q(c,b);lo=lo===null?x:mx(lo,x);}}
 if(lo!==null&&hi!==null&&!le(lo,hi))return null;
 const B=lo??hi??zero;let mlo=null,mhi=null;
 for(const [a,b,c] of H){if(a===0n)continue;let t=div(sub(Q(c),mul(Q(b),B)),Q(a));if(a<0n)mlo=mlo===null?t:mx(mlo,t);else mhi=mhi===null?t:mn(mhi,t);}
 if(mlo!==null&&mhi!==null&&!le(mlo,mhi))return null;
 return [mlo??mhi??zero,B];
}
// Independent exact 2D vertex intersections; cross-multiplication only.
function vertices(H){let V=new Map();for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){
 const [a,b,c]=H[i],[d,e,f]=H[j];let D=a*e-b*d;if(!D)continue;let x=c*e-b*f,y=a*f-c*d;if(D<0n){x=-x;y=-y;D=-D;}
 if(H.every(([a,b,c])=>a*x+b*y<=c*D)){let v=[Q(x,D),Q(y,D)];V.set(fmt(v).join(),v);}
 }return [...V.values()];}
function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function lp3(H){for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)for(let k=j+1;k<H.length;k++){
 const t=[H[i],H[j],H[k]],A=t.map(r=>r.slice(0,3));let D=det(...A);if(!D)continue;let N=[0,1,2].map(c=>det(...t.map(r=>r.slice(0,3).map((x,l)=>l===c?r[3]:x))));if(D<0n){D=-D;N=N.map(x=>-x);}
 if(H.every(r=>r[0]*N[0]+r[1]*N[1]+r[2]*N[2]<=r[3]*D))return N.map(x=>Q(x,D));
 }return null;}
function Cinterval(p,obs,m,B){
 let L=mx(mul(m,p.al),mul(m,B)),U=mul(m,p.ah);
 for(const {R,l,u} of obs){function bound(g){return sub(mul(rs(R,g),add(g,B)),mul(m,g));}
 if(l!==null)L=mx(L,bound(l));if(u!==null)U=mn(U,bound(u));}
 return [L,U];
}
function physical(p,obs,m,B,C){
 if(!le(p.ml,m)||!le(m,p.mh)||!le(zero,B)||!le(mul(m,p.al),C)||!le(C,mul(m,p.ah))||!le(mul(m,B),C))return false;
 const P=(R,g)=>sub(sub(mul(rs(R,g),add(g,B)),mul(m,g)),C);
 return obs.every(({R,l,u})=>(l===null||le(P(R,l),zero))&&(u===null||le(zero,P(R,u))));
}
function lift(p,obs,v){
 let [m,B]=v,[L,U]=Cinterval(p,obs,m,B);assert(le(L,U),"invalid lift");
 assert(physical(p,obs,m,B,L)&&physical(p,obs,m,B,U),"physical sign");counts.lifts+=2;return [m,B,L,U];
}
function root(R,m,B,C){const x=num(sub(div(m,R),B)),y=num(div(C,R));return x>=0?(x+Math.sqrt(x*x+4*y))/2:2*y/(Math.sqrt(x*x+4*y)-x);}
function forecast(p,obs,R){
 const lo=div(p.ml,R),hi=add(div(p.mh,R),p.ah);
 function evaluate(t,upper){
  const o=[...obs,{R,l:upper?t:null,u:upper?null:t}],h=make2(p,o),f=fm(h);
  counts.forecast_queries++;
  // separate vertex algorithm for exact query; lift if attainable on the indicated side
  const v=vertices(h);assert(!!f===(v.length>0),"forecast FM/vertex");if(f){lift(p,o,f);counts.forecast_witnesses++;}
  return !!f;
 }
 // low can equal minimum; maintain bracket that includes endpoint even if low is feasible.
 let a=lo,b=hi,c=lo,d=hi;
 for(let i=0;i<18;i++){let t=div(add(a,b),Q(2));if(evaluate(t,false))b=t;else a=t;t=div(add(c,d),Q(2));if(evaluate(t,true))c=t;else d=t;counts.forecast_bisections+=2;}
 // Every point between two inner endpoint brackets is attainable, no interpolation of model parameters assumed.
 if(le(b,c)){for(let j=0;j<=4;j++){let t=add(b,mul(sub(c,b),Q(j,4))),o=[...obs,{R,l:t,u:t}],v=fm(make2(p,o));assert(v,"interior forecast hole");lift(p,o,v);counts.forecast_inner_points++;}}
 const eps=div(sub(hi,lo),Q(2**18));for(const t of [sub(a,eps),add(d,eps)])if(cmp(t,zero)>0n){assert(!fm(make2(p,[...obs,{R,l:t,u:t}])),"outer forecast accepted");counts.forecast_outer_rejects++;}
 return [a,b,c,d].map(str);
}
let seed=475;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296);}
function datum(R,l,u){return{R:Q(R),l:Q(l),u:Q(u)};}
function check(p,obs,doForecast){
 counts.contracts++;if(cmp(p.al,p.ah)===0n)counts.known_A++;
 const H=make2(p,obs),f=fm(H),V=vertices(H),v3=lp3(make3(p,obs));counts.lp3++;counts.polygon++;
 assert(!!f===!!v3&&!!f===(V.length>0),"LP disagreement");
 let rec={p:serial(p),obs:serial(obs),feasible:!!f,V:V.map(fmt),witness:null,forecast:null};
 if(f){counts.feasible++;rec.witness=fmt(lift(p,obs,f));if(v3){let [m,B,C]=v3;assert(physical(p,obs,m,B,mx(C,mul(m,B))),"3D lift");}
 for(const v of V){lift(p,obs,v);counts.vertices++;}
 if(doForecast){let R=Q(1+rnd(12));let F=forecast(p,obs,R);rec.forecast={R:str(R),brackets:F};}
 // Compare pure Newtonian and simple MOND parameter boundaries without changing any data.
 const H0=[...H,row(zero,one,zero)]; // B=0
 const N=obs.reduce((a,o)=>[mx(a[0],rs(o.R,o.l)),mn(a[1],rs(o.R,o.u))],[p.ml,p.mh]);
 const base={simple:!!fm(H0),Newtonian:le(...N)};rec.baselines=base;if(!base.simple&&!base.Newtonian)counts.both_synthetic_baseline_rejects++;
 }else{counts.infeasible++;if(obs.every(o=>!!fm(make2(p,[o]))))counts.only_shared_conflict++;
 let best=null;for(let mask=1;mask<2**obs.length;mask++){let idx=obs.map((_,i)=>i).filter(i=>(mask>>i)&1);if(best&&idx.length>=best.length)continue;if(!fm(make2(p,idx.map(i=>obs[i]))))best=idx;}
 assert(best&&best.length<=(cmp(p.al,p.ah)===0n?3:4),"Helly certificate");assert(!lp3(make3(p,best.map(i=>obs[i]))),"independent certificate");
 for(let i=0;i<best.length;i++)assert(fm(make2(p,best.filter((_,j)=>i!==j).map(i=>obs[i]))),"certificate not inclusion minimal");
 counts.rejection_certificates++;counts.max_reject_rows=Math.max(counts.max_reject_rows,best.length);rec.minimum_conflict_rows=best;}
 // Test original root signs for independently chosen rational m,B and a feasible C interval.
 for(let mi=0;mi<5;mi++)for(let bi=0;bi<5;bi++){
 const m=add(p.ml,mul(sub(p.mh,p.ml),Q(mi,4))),B=mul(p.ah,Q(bi,4));
 const [l,u]=Cinterval(p,obs,m,B),direct=le(l,u),projected=H.every(([a,b,c])=>le(add(mul(Q(a),m),mul(Q(b),B)),Q(c)));
 assert(direct===projected,"grid original/projected");if(direct)assert(physical(p,obs,m,B,l),"grid physical");counts.grid_direct++;
 }
 if(FULL)rows.push(rec);return rec;
}
let examples={};
for(let k=0;k<420;k++){
 let ml=1+rnd(5),mh=ml+rnd(12),al=1+rnd(4),ah=k%4===0?al:al+rnd(5),p={ml:Q(ml),mh:Q(mh),al:Q(al),ah:Q(ah)},m=Q(ml+rnd(mh-ml+1)),A=Q(al+rnd(ah-al+1)),B=mul(A,Q(rnd(5),4)),C=mul(m,A),obs=[];
 for(let j=0;j<1+rnd(5);j++){let R=Q(1+rnd(9)),g=root(R,m,B,C);let l,u;if(k%3===0){l=Math.max(0,Math.floor(g));u=Math.ceil(g);}else if(k%3===1){l=rnd(7);u=l+rnd(4)+1;}else{l=Math.max(0,Math.floor(g)+rnd(3)-1);u=l+1+rnd(2);}obs.push({R,l:Q(l),u:Q(u)});}
 let rec=check(p,obs,k%5===0);if(rec.feasible&&!examples.feasible)examples.feasible=rec;if(!rec.feasible&&!examples.infeasible)examples.infeasible=rec;if(rec.baselines&&!rec.baselines.simple&&!rec.baselines.Newtonian&&!examples.both_baselines)examples.both_baselines=rec;
}
// Sharp Helly witness: choose interior m,A,B and exact accelerations, then perturb just last radius.
function sharp(known){
 const p={ml:Q(1),mh:Q(12),al:Q(known?4:2),ah:Q(known?4:6)},m=Q(5),A=Q(4),B=Q(2),n=known?3:4;
 const obs=Array.from({length:n},(_,i)=>{const g=Q(i+1);return {R:div(mul(m,add(g,A)),mul(g,add(g,B))),l:g,u:g};});
 obs[n-1].R=mul(obs[n-1].R,Q(10001,10000));
 const witnesses=[];for(let mask=0;mask<(1<<n);mask++){const sub=obs.filter((_,i)=>(mask>>i)&1),v=fm(make2(p,sub)),v3=lp3(make3(p,sub));assert(!!v===!!v3,"sharp LP3");assert(!!v===(mask!==(1<<n)-1),"sharp subset");if(known)counts.sharp_known_subsets++;else counts.sharp_unknown_subsets++;witnesses.push({mask,witness:v?fmt(lift(p,sub,v)):null});}
 return{p:serial(p),obs:serial(obs),witnesses};
}
examples.sharp_unknown=sharp(false);examples.sharp_known=sharp(true);
console.log(JSON.stringify({counts,examples,...(FULL?{rows}:{})}));
