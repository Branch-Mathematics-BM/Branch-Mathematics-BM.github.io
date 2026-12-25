"use strict";
let seed=369,rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
const EPS=1e-8,assert=(c,m)=>{if(!c)throw Error(m)};
function intersect(A,B){if(!A||!B)return null;let l=Math.max(A[0],B[0]),u=Math.min(A[1],B[1]);if(l>u+EPS)return null;if(l>u)l=u=(l+u)/2;return [l,u]}
function project(I,c,H){
 I=intersect(I,[c,c+H/2]);if(!I)return null;
 let [l,u]=I;
 return [u-Math.sqrt(Math.max(0,2*H*(u-c))),l-H+Math.sqrt(Math.max(0,H*H-2*H*(l-c)))]
}
function back(I,c,H){if(!I)return null;let J=project([-I[1],-I[0]],-c,H);return J?[-J[1],-J[0]]:null}
function receiver(obs,c,H){
 let n=obs.length,F=[obs[0]],B=Array(n);B[n-1]=obs[n-1];
 for(let i=0;i<n-1;i++)F.push(intersect(project(F[i],c[i],H[i]),obs[i+1]));
 if(!F[n-1])return null;
 for(let i=n-2;i>=0;i--)B[i]=intersect(back(B[i+1],c[i],H[i]),obs[i]);
 let P=F.map((a,i)=>intersect(a,B[i]));assert(P.every(Boolean),"marginal nonempty");return P
}
function valid(a,b,c,H){let d=a-b;return d>=0&&d<=H&&2*H*(c-b)>=d*d&&2*H*(a-c)>=d*d}
function validLeftInterval(I,b,c,H){let l=Math.max(I[0],b),u=Math.min(I[1],b+H);return l<=u&&2*H*(c-b)>=(l-b)**2&&2*H*(u-c)>=(u-b)**2}
function outer(A,B,c,H){let d=Math.max(0,A[0]-B[1]),u=Math.min(H,A[1]-B[0]);return d<=u&&2*H*(c-B[0])>=d*d&&2*H*(A[1]-c)>=d*d}
function grid(obs,c,H,mode,step){
 let boxes=obs.map(([l,u])=>{
  let X=[];
  if(mode==="inner"){for(let a=l;a<=u;a++)if(a%step===0||a===l||a===u)X.push([a,a])}
  else if(l===u)X.push([l,u]);
  else for(let a=l;a<u;a+=step)X.push([a,Math.min(u,a+step)]);
  return X
 });
 let V=mode==="inner"?(A,B,c,H)=>valid(A[0],B[0],c,H):outer;
 let n=obs.length,F=[boxes[0].map(()=>true)],B=Array(n),checks=0;
 for(let i=0;i<n-1;i++){let v=[];for(let b of boxes[i+1]){let yes=false;for(let j=0;j<boxes[i].length;j++)if(F[i][j]){checks++;if(V(boxes[i][j],b,c[i],H[i])){yes=true;break}}v.push(yes)}F.push(v)}
 if(!F[n-1].some(Boolean))return {ranges:null,checks};
 B[n-1]=boxes[n-1].map(()=>true);
 for(let i=n-2;i>=0;i--){let v=[];for(let a of boxes[i]){let yes=false;for(let j=0;j<boxes[i+1].length;j++)if(B[i+1][j]){checks++;if(V(a,boxes[i+1][j],c[i],H[i])){yes=true;break}}v.push(yes)}B[i]=v}
 let ranges=boxes.map((xs,i)=>{let y=xs.filter((_,j)=>F[i][j]&&B[i][j]);assert(y.length,"grid range");return [y[0][0],y.at(-1)[1]]});
 return {ranges,checks}
}
let stats={single_intervals:0,exact_fixed_right_checks:0,near_boundary_checks:0,chains:0,continuous_accepts:0,continuous_rejects:0,inner_certified_accepts:0,outer_certified_rejects:0,grid_bracket_unresolved:0,grid_edge_checks:0,marginal_bracket_checks:0,local_pass_global_fail:0,two_shell_pass_global_fail:0,two_shell_certified_fail:0,certificate_grid_edge_checks:0,concavity_only_false_accepts:0,constructed_true:0,witness_endpoints_checked:0},full=typeof process!=="undefined"&&process.argv.includes("--full"),records=[],example=null,example2=null,certifiedExample=null;
for(let t=0;t<1600;t++){
 let l=rand(65),u=l+rand(65-l),I=[l,u],c=rand(65),H=1+rand(64),P=project(I,c,H);
 stats.single_intervals++;
 for(let b=-8;b<=72;b++){
  let exact=validLeftInterval(I,b,c,H),got=!!P&&b>=P[0]-EPS&&b<=P[1]+EPS;assert(exact===got,"single projection");stats.exact_fixed_right_checks++;
  if(P&&(Math.abs(b-P[0])<EPS||Math.abs(b-P[1])<EPS))stats.near_boundary_checks++
 }
}
function checkChain(obs,c,H,known){
 let P=receiver(obs,c,H),inner=grid(obs,c,H,"inner",2),outside=grid(obs,c,H,"outer",2);
 stats.chains++;stats.grid_edge_checks+=inner.checks+outside.checks;
 if(P)stats.continuous_accepts++;else stats.continuous_rejects++;
 if(inner.ranges){assert(P,"inner contradicts receiver");stats.inner_certified_accepts++}
 if(!outside.ranges){assert(!P,"outer contradicts receiver");stats.outer_certified_rejects++}
 if(!inner.ranges&&outside.ranges)stats.grid_bracket_unresolved++;
 if(P)for(let i=0;i<P.length;i++){
  assert(outside.ranges&&P[i][0]>=outside.ranges[i][0]-EPS&&P[i][1]<=outside.ranges[i][1]+EPS,"outer marginal");
  stats.marginal_bracket_checks+=2;
  if(inner.ranges){assert(inner.ranges[i][0]>=P[i][0]-EPS&&inner.ranges[i][1]<=P[i][1]+EPS,"inner marginal");stats.marginal_bracket_checks+=2}
 }
 if(known){assert(P,"constructed true rejected");stats.constructed_true++;for(let i=0;i<known.length;i++){assert(known[i]>=P[i][0]-EPS&&known[i]<=P[i][1]+EPS,"constructed slope");stats.witness_endpoints_checked++}}
 if(!P&&c.every((v,i)=>!i||v<=c[i-1]))stats.concavity_only_false_accepts++;
 if(!P&&c.every((v,i)=>receiver(obs.slice(i,i+2),[v],[H[i]]))){stats.local_pass_global_fail++;if(!example)example={obs,c,H}}
 if(!P&&c.length>=3&&c.slice(1).every((_,i)=>receiver(obs.slice(i,i+3),c.slice(i,i+2),H.slice(i,i+2)))){stats.two_shell_pass_global_fail++;if(!example2)example2={obs,c,H};
  let O=obs.map(a=>a.map(x=>4*x)),C=c.map(x=>4*x),J=H.map(x=>4*x),out=grid(O,C,J,"outer",1),local=C.slice(1).map((_,i)=>grid(O.slice(i,i+3),C.slice(i,i+2),J.slice(i,i+2),"inner",1));
  stats.certificate_grid_edge_checks+=out.checks+local.reduce((s,r)=>s+r.checks,0);
  if(!out.ranges&&local.every(r=>r.ranges)){stats.two_shell_certified_fail++;if(!certifiedExample)certifiedExample={obs,c,H,inner_local_ranges_quarter_units:local.map(r=>r.ranges),outer_global_ranges:out.ranges}}
 }
 if(full)records.push({obs,c,H,known,continuous_ranges:P,inner_ranges:inner.ranges,outer_ranges:outside.ranges})
}
for(let t=0;t<1400;t++){
 let n=3+rand(5),obs=[],c=[],H=[],known=null;
 if(t<500){
  known=[2*rand(33)];
  for(let i=1;i<n;i++){let h=4+rand(29),a=known.at(-1),drop=2*rand(1+Math.floor(Math.min(h,a)/2)),b=a-drop;H.push(h);known.push(b);c.push((a+b)/2)}
  obs=known.map(a=>[Math.max(0,a-rand(16)),Math.min(64,a+rand(16))])
 }else{
  let v=8+rand(50);for(let i=1;i<n;i++){c.push(v);H.push(4+rand(29));v=Math.max(0,v-rand(13))}
  obs=Array.from({length:n},(_,i)=>{let mid=c[Math.min(i,n-2)]+rand(19)-9;return [Math.max(0,mid-rand(25)),Math.min(64,Math.max(0,mid+rand(25)))]}).map(([l,u])=>l<=u?[l,u]:[u,l])
 }
 checkChain(obs,c,H,known)
}
// Explicit locally valid shells, concave masses, mutually impossible shared slope.
let obs=[[0,64],[0,64],[0,64]],c=[10,2],H=[4,4];
assert(receiver(obs.slice(0,2),[10],[4])&&receiver(obs.slice(1),[2],[4])&&!receiver(obs,c,H),"explicit inconsistency");
let exactExample={obs,c,H,first_shared:project(obs[0],10,4),second_shared:back(obs[2],2,4)};
let exactTriple={obs:[[39,63],[0,43],[22,53],[18,40]],c:[40,28,27],H:[9,16,27],local_witnesses:[]};
for(let i=0;i<2;i++){let I=exactTriple.obs.slice(i,i+3).map(a=>a.map(x=>4*x)),C=exactTriple.c.slice(i,i+2).map(x=>4*x),H=exactTriple.H.slice(i,i+2).map(x=>4*x),witness=null;outerloop:for(let a=I[0][0];a<=I[0][1];a++)for(let b=I[1][0];b<=I[1][1];b++)if(valid(a,b,C[0],H[0]))for(let c=I[2][0];c<=I[2][1];c++)if(valid(b,c,C[1],H[1])){witness=[a/4,b/4,c/4];break outerloop}assert(witness,"local exact witnesses");exactTriple.local_witnesses.push(witness)}
assert(!receiver(exactTriple.obs,exactTriple.c,exactTriple.H),"triple global reject");exactTriple.global_first_lower=40-9/2;exactTriple.global_second_upper=35.5-16+Math.sqrt(256-32*(35.5-28));exactTriple.third_lower=27;assert(exactTriple.global_second_upper===23.5&&23.5<27,"exact triple contradiction");
console.log(JSON.stringify({scope:"Synthetic Newtonian spherical shell monotone Lipschitz density / epicyclic receiver; exact proof, floating projection with integer grid brackets",stats,example,example2,certifiedExample,exactExample,exactTriple,...(full?{records}: {})}));
