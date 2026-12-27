"use strict";
const full=process.argv.includes("--full"),ledger=[];
let s=460;function R(n){s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)%n}
const pop=x=>{let z=0;while(x){x&=x-1;z++}return z};
const bits=n=>Array.from({length:n},(_,i)=>1<<i);
function feasible(rows){
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  let [a,b,c]=rows[i],[d,e,f]=rows[j],D=a*e-b*d;if(!D)continue;
  let x=c*e-b*f,y=a*f-c*d;if(D<0){D=-D;x=-x;y=-y}
  if(rows.every(([a,b,c])=>a*x+b*y<=c*D))return true;
 }return false;
}
const strip=([m,h,r])=>[[m,h,r],[-m,-h,r]];
function subs(mask){let a=[];for(let x=mask;;x=(x-1)&mask){a.push(x);if(!x)return a}}
function minimal(xs){let sorted=[...new Set(xs)].sort((a,b)=>pop(a)-pop(b)||a-b),out=[];for(let x of sorted)if(!out.some(y=>(x&y)===y))out.push(x);return out}
function rems(witnesses,selected,legal){return witnesses.map(ws=>minimal(ws.filter(w=>!(w&~legal)).map(w=>w&~selected)))}
function joint(res){let a=[0];for(let b of res)a=minimal(a.flatMap(x=>b.map(y=>x|y)));return a}
function weight(x,c){return c.reduce((v,w,i)=>v+((x>>i&1)*w),0)}
function best(xs,c){return xs.length?Math.min(...xs.map(x=>weight(x,c))):null}
function assert(x,m){if(!x)throw Error(m)}
let stat={systems:0,components:0,componentSubsetChecks:0,globalSubsetChecks:0,continuationChecks:0,residualCostChecks:0,canonicalChecks:0,minimumWitnessCounts:{},lawfullyImpossible:0,globalTwoInsufficient:0,naiveStatusCounterexamples:0,originalLawChecks:0};
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function feasible3(rows){for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let k=j+1;k<rows.length;k++){let a=[rows[i],rows[j],rows[k]],col=c=>a.map(r=>r[c]),p=col(0),q=col(1),r=col(2),b=col(3),D=det3(p,q,r);if(!D)continue;let x=det3(b,q,r),y=det3(p,b,r),z=det3(p,q,b);if(D<0){D=-D;x=-x;y=-y;z=-z}if(rows.every(([p,q,r,b])=>p*x+q*y+r*z<=b*D))return true}return false}
function contrast(alt,lo,hi){let a=[...alt.map(([p,q,b])=>[p,q,p,b]),[0,0,-1,-lo],[0,0,1,hi]],out=a.filter(r=>!r[2]).map(([p,q,z,b])=>[p,q,b]);for(let p of a.filter(r=>r[2]>0))for(let n of a.filter(r=>r[2]<0))out.push([p[0]*(-n[2])+n[0]*p[2],p[1]*(-n[2])+n[1]*p[2],p[3]*(-n[2])+n[3]*p[2]]);return out}
function audit(f,idx){
 let {q,targets,polys,legal,cost}=f,L=(1<<q)-1,all=bits(q),masks=Array.from({length:1<<q},(_,i)=>i),small=masks.filter(x=>pop(x)<=2);
 let direct=polys.map(p=>{assert(feasible(p),"empty component");return masks.map(x=>!feasible([...p,...all.flatMap((b,i)=>x&b?strip(targets[i]):[])]))});
 if(f.original){let {lo,hi,alts}=f.original;for(let i=0;i<alts.length;i++)for(let x of masks){let raw=[[-1,0,0,-lo],[1,0,0,hi],...alts[i].map(([p,q,b])=>[0,p,q,b]),...all.flatMap((b,j)=>{if(!(x&b))return [];let [m,h,r]=targets[j];return [[-m,m,h,r],[m,-m,-h,r]]})];assert(!feasible3(raw)===direct[i][x],"original law");stat.originalLawChecks++}}
 let wit=direct.map(a=>minimal(small.filter(x=>a[x])));
 for(let i=0;i<polys.length;i++)for(let x of masks){assert(direct[i][x]===wit[i].some(y=>(x&y)===y),"pair theorem");stat.componentSubsetChecks++}
 let glob=masks.map(x=>direct.every(a=>a[x])),receipt0=joint(rems(wit,0,L));
 for(let x of masks){assert(glob[x]===receipt0.some(y=>(x&y)===y),"global");stat.globalSubsetChecks++}
 const minCount=best(receipt0,Array(q).fill(1));if(minCount!==null){stat.minimumWitnessCounts[minCount]=(stat.minimumWitnessCounts[minCount]||0)+1;if(minCount>2)stat.globalTwoInsufficient++}
 let states=[],same=new Map(),naive=new Map();
 for(let x of subs(legal)){
  let rem=rems(wit,x,legal),j=joint(rem),available=legal&~x;
  let directMin=[],truth=[];
  for(let y of subs(legal)){let ok=glob[x|y];assert(ok===j.some(z=>(y&z)===z),"continuation");truth.push(+ok);stat.continuationChecks++;if(ok&&!(y&~available))directMin.push(y)}
  assert(best(j,cost)===best(directMin,cost),"cost");stat.residualCostChecks++;
  let a=JSON.stringify(j),b=truth.join("");if(same.has(b))assert(same.get(b)===a,"canonical");else same.set(b,a);stat.canonicalChecks++;
  let k=direct.map(v=>+v[x]).join("");if(naive.has(k)&&naive.get(k)!==a)stat.naiveStatusCounterexamples++;else naive.set(k,a);
  if(full)states.push({selected:x,remaining:j,cost:best(j,cost),componentRemaining:rem});
 }
 if(!glob[legal])stat.lawfullyImpossible++;
 stat.systems++;stat.components+=polys.length;
 let result={idx,q,targets,polys,legal,cost,wit,minimumGlobal:receipt0,minCount,original:f.original,lawfulMinimumCost:best(joint(rems(wit,0,legal)),cost),lawful:glob[legal],direct,states};
 if(full)ledger.push(result);return {q,components:polys.length,minCount,lawful:glob[legal],minCost:result.lawfulMinimumCost,wit,minimumGlobal:receipt0};
}
function sharp(K,deny=false){let q=2*K,D=q*q+1,L=4*q*q*q,targets=Array.from({length:q},(_,j)=>[j+1,D-(j+1)*(j+1),1]),polys=[];
 for(let i=0;i<q;i+=2){let [a,b]=targets[i],[c,d]=targets[i+1];polys.push([[-a,-b,-1],[-c,-d,-1],[L*(a+c),L*(b+d),2*L+1],[-L*(a+c),-L*(b+d),-(2*L+1)]])}
 return {q,targets,polys,legal:(1<<q)-1-(deny?1:0),cost:Array.from({length:q},(_,i)=>i+1)};
}
let examples=[];
for(let K=1;K<=4;K++){let o=audit(sharp(K),examples.length);assert(o.minCount===2*K&&o.lawful,"sharp");for(let i=0;i<K;i++)assert(JSON.stringify(o.wit[i])===JSON.stringify([3<<(2*i)]),"unique pair");examples.push(o)}
let denied=audit(sharp(3,true),examples.length);assert(!denied.lawful&&denied.minCount===6,"denied");examples.push(denied);
// Exact contrast union from a singleton null and two alternatives from a
// hidden cutoff; arbitrary contrast polytopes also covered below.
examples.push(audit({q:3,targets:[[1,0,1],[0,1,1],[1,3,2]],polys:[
 [[-1,0,0],[1,0,1],[0,-1,0],[0,1,0]],
 [[-1,0,0],[1,0,0],[0,-1,-1],[0,1,1]]
 ],legal:7,cost:[1,2,3]},examples.length));
for(let j=0;j<140;j++){let q=2+R(5),k=1+R(5),targets=[],polys=[],cost=[];for(let i=0;i<q;i++){let a=R(6),b=R(6);if(!a&&!b)a=1;targets.push([a,b,1+R(14)]);cost.push(1+R(7))}
 for(let i=0;i<k;i++){let x=R(13)-6,y=R(13)-6,u=R(4),v=R(4),p=[[1,0,x+u],[-1,0,-x+R(4)],[0,1,y+v],[0,-1,-y+R(4)]];for(let z=0;z<3;z++){let a=R(7)-3,b=R(7)-3;if(a||b)p.push([a,b,a*x+b*y+R(5)])}polys.push(p)}
 audit({q,targets,polys,legal:j%3===0?(1<<q)-1:R(1<<q),cost},j+examples.length);
}
for(let j=0;j<42;j++){let q=3+R(3),k=2+R(3),lo=1+R(5),hi=lo+R(4),targets=[],cost=[],alts=[];for(let i=0;i<q;i++){let a=R(6),b=R(6);if(!a&&!b)a=1;targets.push([a,b,1+R(10)]);cost.push(1+R(4))}
 for(let i=0;i<k;i++){let A=1+R(6),B=R(6);let p=[[-1,0,-A],[1,0,A+R(4)],[0,-1,-B],[0,1,B+R(4)]];for(let z=0;z<3;z++){let a=R(7)-3,b=R(7)-3;if(a||b)p.push([a,b,a*A+b*B+R(5)])}alts.push(p)}
 audit({q,targets,cost,legal:j%2?(1<<q)-1:R(1<<q),polys:alts.map(a=>contrast(a,lo,hi)),original:{lo,hi,alts}},146+j);
}
console.log(JSON.stringify({run:460,stat,examples,...(full?{ledger}:{})}));
