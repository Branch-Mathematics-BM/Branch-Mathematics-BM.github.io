"use strict";
let seed=3852026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
const eps=1e-10;
function transfer(I,q,H){if(!I)return null;let A=Math.max(I[0],q-H/2),B=Math.min(I[1],q+H/2);if(A>B+eps)return null;if(A>B){A=B=(A+B)/2;}
 return [B+H-2*Math.sqrt(Math.max(0,H*(B-q+H/2))),A-H+2*Math.sqrt(Math.max(0,H*(q-A+H/2)))];}
function central(q,H){if(q.length!==H.length||H.some(h=>!(h>0)))throw Error("contract");let I=[-Infinity,Infinity];for(let i=q.length-1;i>=0;i--)I=transfer(I,q[i],H[i]);return I;}
function both(q,H){if(q.length!==H.length||H.some(h=>!(h>0)))throw Error("contract");let n=q.length,F=[[-Infinity,Infinity]],B=Array(n+1);B[n]=[-Infinity,Infinity];for(let i=0;i<n;i++)F.push(transfer(F[i],q[i],H[i]));for(let i=n-1;i>=0;i--)B[i]=transfer(B[i+1],q[i],H[i]);return F.map((f,i)=>!f||!B[i]||Math.max(f[0],B[i][0])>Math.min(f[1],B[i][1])+eps?null:[Math.max(f[0],B[i][0]),Math.min(f[1],B[i][1])]);}
function low(a,b,H){return (a+b)/2-H/4+(a-b)**2/(4*H);}
function high(a,b,H){return (a+b)/2+H/4-(a-b)**2/(4*H);}
// Independent exact oracle on integer-scaled rational endpoints and H.
function member(A,B,b,q,H){let a=Math.max(A,b-H),z=Math.min(B,b+H);return a<=z&&2*H*(a+b)-H*H+(a-b)**2<=4*H*q&&2*H*(z+b)+H*H-(z-b)**2>=4*H*q;}
const count={single_shell_fixtures:0,exact_memberships:0,near_float_guard:0,chain_fixtures:0,feasible:0,infeasible:0,first_strict_tightening:0,neighbor_pass_global_fail:0,inner_certified:0,outer_rejected:0,grid_unresolved:0,grid_edge_checks:0,generated_profiles:0,generated_endpoint_checks:0,constructive_segment_checks:0};
const ledger=[],examples={};
for(let j=0;j<1800;j++){let H=1+rnd(30),q=rnd(51)-25,A=rnd(71)-35,B=A+rnd(31),s=8,ans=transfer([A/s,B/s],q/s,H/s);count.single_shell_fixtures++;for(let b=q-H-2;b<=q+H+2;b++){let exact=member(A,B,b,q,H),x=b/s,pred=!!ans&&x>=ans[0]-eps&&x<=ans[1]+eps;count.exact_memberships++;if(ans&&Math.min(Math.abs(x-ans[0]),Math.abs(x-ans[1]))<eps)count.near_float_guard++;if(pred!==exact)throw Error("membership");}}
function grid(q,H,outer,scale){let n=q.length,Q=q.map(x=>Math.round(x*scale)),K=H.map(x=>Math.round(x*scale)+(outer?1:0)),pad=outer?1:0,allowed=[];
 for(let i=0;i<=n;i++){let l=-Infinity,u=Infinity;for(let j of [i-1,i])if(j>=0&&j<n){l=Math.max(l,Math.ceil(Q[j]-K[j]/2-pad/2));u=Math.min(u,Math.floor(Q[j]+K[j]/2+pad/2));}allowed.push([l,u]);}
 let states=[];for(let a=allowed[0][0];a<=allowed[0][1];a++)states.push(a);
 for(let i=0;i<n;i++){let nxt=[],h=K[i],q2=Q[i];for(let b=allowed[i+1][0];b<=allowed[i+1][1];b++){for(let a of states){count.grid_edge_checks++;if(Math.abs(a-b)>h)continue;let l=2*h*(a+b)-h*h+(a-b)**2,u=2*h*(a+b)+h*h-(a-b)**2;if(l<=4*h*q2+2*h*pad&&u>=4*h*q2-2*h*pad){nxt.push(b);break;}}}states=nxt;if(!states.length)return false;}return states.length>0;}
for(let f=0;f<1200;f++){let n=3+rnd(4),H=Array.from({length:n},()=>1+rnd(5)),q=Array.from({length:n},()=> (rnd(25)-12)/2),a=central(q,H),feasible=!!a;
 count.chain_fixtures++;if(feasible){count.feasible++;if(a[1]-a[0]<H[0]-eps)count.first_strict_tightening++;}else count.infeasible++;
 let pairpass=q.slice(0,-1).every((v,i)=>central([v,q[i+1]],[H[i],H[i+1]])!==null);if(pairpass&&!feasible){count.neighbor_pass_global_fail++;if(!examples.local_failure)examples.local_failure={q,H};}
 let inner=grid(q,H,false,8),outer=grid(q,H,true,8);if(inner&&!feasible||!outer&&feasible)throw Error("grid bracket");
 if(inner)count.inner_certified++;else if(!outer)count.outer_rejected++;else count.grid_unresolved++;
 if(feasible&&a[1]-a[0]<H[0]-eps&&!examples.tightening)examples.tightening={q,H,first:[q[0]-H[0]/2,q[0]+H[0]/2],central:a};
 ledger.push({q,H,central:a,pairpass,inner,outer});}
 // Generated continuous profiles with linear-plus-triangular curvature; exact dyadic inputs.
for(let f=0;f<500;f++){let n=2+rnd(6),H=[],q=[],v=[(rnd(41)-20)/4];
 for(let i=0;i<n;i++){let h=2+rnd(5),delta=(rnd(4*h+1)-2*h)/4,b=v[i]+delta,t=(rnd(5)-2)/8*(h-Math.abs(delta));H.push(h);v.push(b);q.push((v[i]+b)/2+t/2);}
 let ranges=both(q,H);count.generated_profiles++;for(let j=0;j<=n;j++){if(!ranges[j]||v[j]<ranges[j][0]-eps||v[j]>ranges[j][1]+eps)throw Error("generated endpoint lost");count.generated_endpoint_checks++;}
 for(let i=0;i<n;i++){let a=v[i],b=v[i+1],h=H[i],lo=low(a,b,h),hi=high(a,b,h);if(q[i]<lo-eps||q[i]>hi+eps)throw Error("constructed average");
 // Integrate the piecewise-linear lower and upper tents at their switches independently.
 let x=(a-b+h)/(2*h),y=(b-a+h)/(2*h),lv=a-h*x,hv=a+h*y,li=(a+lv)*x/2+(lv+b)*(1-x)/2,ui=(a+hv)*y/2+(hv+b)*(1-y)/2;
 if(Math.abs(li-lo)>eps||Math.abs(ui-hi)>eps)throw Error("tent integral");count.constructive_segment_checks++;}
}
const worked=[{q:[0,0.8],H:[1,1]},{q:[0,1],H:[1,1]},{q:[0,0.9,0],H:[1,1,1]}].map(x=>({...x,central:central(x.q,x.H),marginals:both(x.q,x.H)}));
let result={seed:3852026,counts:count,worked,examples};if(typeof process!=="undefined"&&process.argv.includes("--full"))result.ledger=ledger;console.log(JSON.stringify(result,null,2));
