"use strict";
const full=process.argv.includes("--full");
let seed=4542026;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const sum=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
const det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r}return a||1}
function frac(n,d){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
function vertices(H,d){
 let out=new Map();
 function use(rows){
  let M=rows.map(r=>r.slice(0,d)), rhs=rows.map(r=>r[d]);
  const det=m=>d===2?det2(...m):det3(...m);
  let den=det(M);if(!den)return;
  let ns=Array.from({length:d},(_,i)=>det(M.map((r,k)=>r.map((v,j)=>j===i?rhs[k]:v))));
  if(den<0){den=-den;ns=ns.map(x=>-x)}
  if(!H.every(r=>sum(r.slice(0,d),ns)<=r[d]*den))return;
  let g=ns.reduce((g,x)=>gcd(g,x),den);let p=[...ns.map(x=>x/g),den/g];
  out.set(p.join(","),p);
 }
 for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){
  if(d===2)use([H[i],H[j]]);
  else for(let k=j+1;k<H.length;k++)use([H[i],H[j],H[k]]);
 }
 return [...out.values()]
}
// prior [Alo,Ahi,slo,shi,blo,bhi]; rows [mlo,mhi,hlo,hhi,wlo,whi].
function project(p,rows){
 const [al,au,sl,su,bl,bu]=p;
 let L=[[al,0,0,1],[0,1,0,su]],U=[[au,0,0,1],[0,1,0,sl]];
 if(bu>0)L.push([0,0,1,bu]);
 if(bl>0)U.push([0,0,1,bl]);
 let H=[[-1,0,0],[0,-1,0]];
 if(!bu)H.push([0,1,0]);
 for(let [a,c,b,d] of L)for(let [e,f,g,h] of U)H.push([h*c-d*f,h*b-d*g,d*e-h*a]);
 for(let [ml,mu,hl,hu,wl,wu] of rows)H.push([ml,hl,wu],[-mu,-hu,-wl]);
 return H;
}
function direct(p,rows){
 const [al,au,sl,su,bl,bu]=p;
 let H=[[-1,0,0,-al],[1,0,0,au],[sl,-1,0,0],[-su,1,0,0],[bl,0,-1,0],[-bu,0,1,0]];
 for(let [ml,mu,hl,hu,wl,wu] of rows)H.push([0,ml,hl,wu],[0,-mu,-hu,-wl]);
 return H;
}
function extrema(V,lo,hi){
 if(!V.length)return null;
 let loVal,hiVal;
 for(let p of V){let d=p.at(-1),ls=frac(sum(lo,p),d),hs=frac(sum(hi,p),d);if(!loVal||cmp(ls,loVal)<0)loVal=ls;if(!hiVal||cmp(hs,hiVal)>0)hiVal=hs}
 return [loVal,hiVal];
}
function state(range,w,admissible){
 if(!admissible)return "inadmissible";
 if(!range)return "incompatible-calibration";
 if(cmp(range[1],[w[0],1])<0||cmp(range[0],[w[1],1])>0)return "rejected";
 if(cmp(range[0],[w[0],1])>=0&&cmp(range[1],[w[1],1])<=0)return "robust-compatible";
 return "unresolved";
}
const status={},counts={systems:0,feasible:0,infeasible:0,forecastComparisons:0,projectionVertexChecks:0,gateChecks:0,hellyChecks:0,endpointChecks:0};
const rowsOut=[];
const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
function check(x,what){if(!x)throw Error(what)}
function combos(n,k,visit,p=[],start=0){if(p.length===k){visit(p);return}for(let i=start;i<n;i++)combos(n,k,visit,[...p,i],i+1)}
function trial(p,rows,tests,certify){
 let H=project(p,rows),V=vertices(H,2),D=vertices(direct(p,rows),3);
 counts.systems++;check(Boolean(V.length)===Boolean(D.length),"feasibility");
 counts[V.length?"feasible":"infeasible"]++;
 for(let [C,B,q] of V){const [al,au,sl,su,bl,bu]=p;let L=[[al,1],[C,q*su]],U=[[au,1],[C,q*sl]];if(bu)L.push([B,q*bu]);else check(B===0,"zero beta");if(bl)U.push([B,q*bl]);check(L.every(l=>U.every(u=>cmp(l,u)<=0)),"lift");counts.projectionVertexChecks++}
 for(let [A,C,B,q] of D){check(H.every(r=>r[0]*C+r[1]*B<=r[2]*q),"project direct");counts.projectionVertexChecks++}
 let record={p,rows,tests:[],vertices:V};
 for(let [ml,mu,hl,hu,wl,wu,gate] of tests){
  let r=extrema(V,[ml,hl],[mu,hu]),s=extrema(D,[0,ml,hl],[0,mu,hu]);
  check(equal(r,s),"forecast");counts.forecastComparisons++;
  let st=state(r,[wl,wu],gate);status[st]=(status[st]||0)+1;
  check(state(r,[wl,wu],false)==="inadmissible","gate");counts.gateChecks++;
  let entry={m:[ml,mu],h:[hl,hu],w:[wl,wu],gate,range:r,state:st};
  if(certify&&r){
   // A supporting subset of at most 2 training rows suffices for either endpoint.
   let witness=[null,null];
   for(let k=0;k<=Math.min(2,rows.length);k++)combos(rows.length,k,ids=>{
    let z=extrema(vertices(project(p,ids.map(i=>rows[i])),2),[ml,hl],[mu,hu]);
    counts.endpointChecks++;
    for(let j=0;j<2;j++)if(witness[j]===null&&cmp(z[j],r[j])===0)witness[j]=ids;
   });
   check(witness.every(x=>x!==null),"endpoint witness");entry.endpointRows=witness;
  }
  record.tests.push(entry)
 }
 if(certify&&!V.length){
  let witness=null;
  for(let k=0;k<=Math.min(3,rows.length);k++)combos(rows.length,k,ids=>{
   counts.hellyChecks++;if(witness===null&&!vertices(project(p,ids.map(i=>rows[i])),2).length)witness=ids;
  });
  check(witness!==null,"conflict witness");record.conflictRows=witness;
 }
 if(full)rowsOut.push(record);
 return record
}
const fixtures=[
 // independently fitting scales must not be silently resampled
 {p:[1,1,1,2,0,0],rows:[[1,1,0,0,1,1],[1,1,0,0,2,2]],tests:[[1,1,0,0,1,2,true]]},
 // bounded uncertainty with fixed A=1, beta=1, s=1: w in [2,3], normalized box admits w=4
 {p:[1,1,1,1,1,1],rows:[],tests:[[1,2,1,1,4,4,true],[1,2,1,1,2,3,true],[1,2,1,1,3,4,true],[1,2,1,1,2,3,false]]},
 // shared priors generate correlated C,B
 {p:[1,2,1,1,1,1],rows:[],tests:[[1,1,1,1,2,4,true],[1,1,1,1,3,3,true]]},
 // three training rows are necessary to witness rejection
 {p:[1,1,1,3,0,3],rows:[[1,1,0,0,2,3],[0,0,1,1,2,3],[1,1,1,1,0,3]],tests:[[1,1,1,1,0,6,true]]},
 // equality row pins C; additional row pins B
 {p:[1,3,1,2,0,2],rows:[[1,1,0,0,2,2],[0,0,1,1,1,1]],tests:[[2,3,4,5,8,11,true]]}
];
let examples=fixtures.map(f=>trial(f.p,f.rows,f.tests,true));
check(examples[0].vertices.length===0,"shared scale counter");
check(examples[1].tests.map(x=>x.state).join(",")==="rejected,robust-compatible,unresolved,inadmissible","four states");
check(examples[2].vertices.every(v=>v[0]===v[1]),"correlated C B");
check(examples[3].conflictRows.length===3,"sharp three-row conflict");
check(examples[4].tests[0].endpointRows.every(x=>x.length===2),"sharp two endpoint rows");
for(let n=0;n<900;n++){
 let al=1+rand(3),au=al+rand(3),sl=1+rand(3),su=sl+rand(3),bl=rand(3),bu=bl+rand(3);
 let p=[al,au,sl,su,bl,bu],A=al+rand(au-al+1),s=sl+rand(su-sl+1),b=bl+rand(bu-bl+1);
 let rows=[],tests=[];
 for(let i=0,k=rand(7);i<k;i++){
  let ml=rand(6),mu=ml+rand(3),hl=rand(5),hu=hl+rand(3),w=A*s*(ml+rand(mu-ml+1))+A*b*(hl+rand(hu-hl+1));
  let wl,wu;if(n%3===0){wl=rand(55);wu=wl+rand(7)}else{wl=Math.max(0,w-rand(4));wu=w+rand(4)}
  rows.push([ml,mu,hl,hu,wl,wu]);
 }
 for(let j=0;j<4;j++){
  let ml=rand(7),mu=ml+rand(4),hl=rand(7),hu=hl+rand(4),wl=rand(80),wu=wl+rand(15);
  tests.push([ml,mu,hl,hu,wl,wu,Boolean(rand(5))]);
 }
 trial(p,rows,tests,n<200);
}
// An independently normalized rectangle cannot enforce z=w/m and x=h/m.
const normalization={A:1,B:1,m:[1,2],h:1,w:4,x:[0.5,1],z:[2,4],falseWitness:{x:1,z:2},trueUnnormalizedRange:[2,3]};
console.log(JSON.stringify({run:454,scope:"synthetic hard interval calibration and prospective acceptance; not observed physics",counts,status,normalization,examples,...(full?{fixtures:rowsOut}:{})}));
