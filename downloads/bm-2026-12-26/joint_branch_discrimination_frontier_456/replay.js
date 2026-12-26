"use strict";
const full=process.argv.includes("--full");
let seed=4562026;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let z=a%b;a=b;b=z}return a||1}
function frac(n,d){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function det2(a,b){return a[0]*b[1]-a[1]*b[0]}
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function det4(a,b,c,d){let x=0;for(let j=0;j<4;j++){let k=[0,1,2,3].filter(i=>i!==j);x+=(j%2?-1:1)*a[j]*det3(k.map(i=>b[i]),k.map(i=>c[i]),k.map(i=>d[i]))}return x}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function combinations(n,k,f,p=[],start=0){if(p.length===k){f(p);return}for(let i=start;i<=n-(k-p.length);i++)combinations(n,k,f,[...p,i],i+1)}
function vertices(H,d){
 let found=new Map(),det=m=>[null,null,det2,det3,det4][d](...m);
 combinations(H.length,d,ids=>{
  let M=ids.map(i=>H[i].slice(0,d)),rhs=ids.map(i=>H[i][d]),den=det(M);if(!den)return;
  let v=Array.from({length:d},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))));
  if(den<0){den=-den;v=v.map(x=>-x)}
  if(H.some(r=>dot(r.slice(0,d),v)>den*r[d]))return;
  let g=v.reduce((g,x)=>gcd(g,x),den),p=[...v.map(x=>x/g),den/g];found.set(p.join(","),p)
 });
 return [...found.values()]
}
// Declared common training bands [x,lower z,upper z].
function calibrate(prior,train){
 let [al,au,bl,bu]=prior,l=al,u=au;
 let H=[[-1,0,-al],[1,0,au],[bl,-1,0],[-bu,1,0]];
 for(let [x,lo,hi] of train){l=Math.max(l,lo);u=Math.min(u,hi);H.push([-1,-x,-lo],[1,x,hi])}
 return {l,u,H,V:vertices(H,2)}
}
// D=A1-A0, E=B1. Eliminate A0 from its interval plus all alt constraints.
function contrast(cal){
 let rows=[[-1,0,0,-cal.l],[1,0,0,cal.u],...cal.H.map(([a,b,c])=>[a,a,b,c])];
 let lo=rows.filter(r=>r[0]<0),hi=rows.filter(r=>r[0]>0);
 let P=rows.filter(r=>!r[0]).map(r=>r.slice(1));
 for(let l of lo)for(let h of hi)P.push([h[0]*l[1]-l[0]*h[1],h[0]*l[2]-l[0]*h[2],h[0]*l[3]-l[0]*h[3]]);
 // Normalize duplicate integer halfspaces to keep the replay compact.
 let map=new Map();for(let r of P){let g=r.reduce((a,b)=>gcd(a,b),0);r=r.map(x=>x/g);map.set(r.join(","),r)}
 return [...map.values()]
}
function epigraph(P,targets){
 let H=P.map(([a,b,c])=>[a,b,0,c]);H.push([0,0,-1,0],[0,0,1,200]);
 for(let [x,r] of targets)H.push([1,x,-r,0],[-1,-x,-r,0]);
 return H
}
function original(cal,targets){
 // independent 4D formulation in A0,A1,B1,t.
 let H=[[-1,0,0,0,-cal.l],[1,0,0,0,cal.u],...cal.H.map(([a,b,c])=>[0,a,b,0,c]),[0,0,0,-1,0],[0,0,0,1,200]];
 for(let [x,r] of targets)H.push([-1,1,x,-r,0],[1,-1,-x,-r,0]);return H
}
function minT(V){let best=null;for(let p of V){let t=frac(p.at(-2),p.at(-1));if(!best||cmp(t,best)<0)best=t}return best}
const counts={systems:0,calibrationCompatible:0,nullRejected:0,alternativeRejected:0,bothRejected:0,directMarginChecks:0,contrastVertexChecks:0,pairMargins:0,singleMargins:0,prefixChecks:0,disjoint:0,touching:0,overlap:0,pairOnly:0};
function check(x,msg){if(!x)throw Error(msg)}
let all=[];
function test(prior,training,targets,label,directCheck){
 counts.systems++;
 let cal=calibrate(prior,training);let ok0=cal.l<=cal.u,ok1=cal.V.length>0;
 if(!ok0||!ok1){let st=!ok0&&!ok1?"bothRejected":!ok0?"nullRejected":"alternativeRejected";counts[st]++;let rec={label,prior,training,targets,calibration:st};if(full)all.push(rec);return rec}
 counts.calibrationCompatible++;
 let P=contrast(cal),v=vertices(P,2);
 // projected contrast vertices must have a common A0; opposite inclusion
 // follows by testing every vertex of alt polygon minus both interval endpoints.
 for(let [D,E,q] of v){
  let l=[cal.l,1],u=[cal.u,1];
  for(let [a,b,c] of cal.H){
   let num=c*q-a*D-b*E;
   if(a>0){let f=frac(num,a*q);if(cmp(f,u)<0)u=f}
   else if(a<0){let f=frac(num,a*q);if(cmp(f,l)>0)l=f}
   else check(num>=0,"lift zero");
  }
  check(cmp(l,u)<=0,"lift");counts.contrastVertexChecks++
 }
 for(let [A,B,q] of cal.V)for(let a0 of [cal.l,cal.u]){
  check(P.every(([a,b,c])=>a*(A-a0*q)+b*B<=c*q),"contrast endpoint");
  counts.contrastVertexChecks++
 }
 let M=minT(vertices(epigraph(P,targets),3));check(M!==null,"bounded epigraph");
 if(directCheck){let m=minT(vertices(original(cal,targets),4));check(m&&cmp(m,M)===0,"original margin");counts.directMarginChecks++}
 let max=[0,1],witness=[],single=[],pairs=[];
 for(let i=0;i<targets.length;i++){
  let m=minT(vertices(epigraph(P,[targets[i]]),3));counts.singleMargins++;
  single.push(m);if(cmp(m,max)>0){max=m;witness=[i]}
 }
 for(let i=0;i<targets.length;i++)for(let j=i+1;j<targets.length;j++){
  let m=minT(vertices(epigraph(P,[targets[i],targets[j]]),3));counts.pairMargins++;
  pairs.push([i,j,m]);if(cmp(m,max)>0){max=m;witness=[i,j]}
 }
 check(cmp(M,max)===0,"two-target margin");
 // For all prefixes compare online max of newly arrived single and pair margins
 // with fresh joint LP. Fixed P is not recalibrated by prospective rows.
 let running=[0,1];
 for(let i=0;i<targets.length;i++){
  let c=[single[i],...pairs.filter(z=>z[1]===i).map(z=>z[2])];
  for(let m of c)if(cmp(m,running)>0)running=m;
  let fresh=minT(vertices(epigraph(P,targets.slice(0,i+1)),3));check(cmp(running,fresh)===0,"prefix");counts.prefixChecks++
 }
 let st=cmp(M,[1,1])>0?"disjoint":cmp(M,[1,1])===0?"touching":"overlap";counts[st]++;
 if(st==="disjoint"&&single.every(m=>cmp(m,[1,1])<=0))counts.pairOnly++;
 let rec={label,prior,training,targets,calibration:"both compatible",contrastVertices:v,margin:M,state:st,single,pairs,witness};
 if(full)all.push(rec);return rec
}
const examples=[
 test([1,5,1,1],[],[[0,1],[4,1]],"two targets necessary",true),
 test([1,5,0,2],[],[[0,1],[7,1]],"nested null",true),
 test([1,5,1,1],[],[[0,1],[2,1]],"exact touching",true),
 test([1,5,1,2],[[0,2,2],[2,2,2]],[[1,1]],"alternative rejected on calibration",true),
 test([1,5,1,2],[[0,1,1],[2,3,3]],[[1,1]],"null rejected on calibration",true)
];
check(examples[0].state==="disjoint"&&examples[0].witness.length===2&&examples[0].single.every(m=>cmp(m,[1,1])<=0),"pair-only sharp");
check(examples[1].margin[0]===0,"nested");
check(examples[2].state==="touching","touch");
for(let k=0;k<300;k++){
 let al=1+rand(3),au=al+rand(4),bl=rand(3),bu=bl+rand(3),prior=[al,au,bl,bu],training=[];
 for(let j=0,n=rand(4);j<n;j++){
  let x=rand(7),lo,hi;
  if(k%3===0){lo=rand(16);hi=lo+rand(8)}
  else{lo=Math.max(0,al-rand(3));hi=au*(1+x*bu)+rand(4)}
  training.push([x,lo,hi])
 }
 let targets=Array.from({length:2+rand(4)},()=>[rand(9),1+rand(5)]);
 test(prior,training,targets,"fixture "+k,k<100)
}
console.log(JSON.stringify({run:456,scope:"conditional normalized branch with fixed calibration and synthetic symmetric error budgets; no observed physics",counts,examples,...(full?{fixtures:all}:{})}));
