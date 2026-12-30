// Run 624, Node.js. Exact rational finite support primal/dual replay.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,exactProjectionRejects:0,toleranceDual:0,sliceAtoms:0,toleranceContracts:0,targetContracts:0,targetDual:0,primalVertices:0,dualCandidates:0,gridFixtures:0,analyticPoints:0};
function ok(c,msg){counts.assertions++;if(!c)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero divisor");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(o){o=q(o);return new Q(this.a*o.b+o.a*this.b,this.b*o.b)}neg(){return new Q(-this.a,this.b)}sub(o){return this.add(q(o).neg())}mul(o){o=q(o);return new Q(this.a*o.a,this.b*o.b)}div(o){o=q(o);return new Q(this.a*o.b,this.b*o.a)}cmp(o){o=q(o);let z=this.a*o.b-o.a*this.b;return z<0n?-1:z>0n?1:0}abs(){return this.cmp(0)<0?this.neg():this}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
function q(x){return x instanceof Q?x:new Q(x)}
const sum=v=>v.reduce((a,b)=>a.add(b),q(0)),min=v=>v.reduce((a,b)=>a.cmp(b)<=0?a:b),max=v=>v.reduce((a,b)=>a.cmp(b)>=0?a:b);
function cmb(n,k){let out=[];function rec(s,v){if(v.length===k){out.push(v);return}for(let i=s;i<=n-k+v.length;i++)rec(i+1,[...v,i])}rec(0,[]);return out}
function sol(M,b){let n=b.length,A=M.map((r,i)=>[...r.map(q),q(b[i])]);for(let j=0;j<n;j++){let k=A.findIndex((r,i)=>i>=j&&r[j].cmp(0)!==0);if(k<0)return null;[A[j],A[k]]=[A[k],A[j]];let s=A[j][j];A[j]=A[j].map(x=>x.div(s));for(let i=0;i<n;i++)if(i!==j){let s=A[i][j];A[i]=A[i].map((x,l)=>x.sub(s.mul(A[j][l])))}}return A.map(r=>r[n])}
function evalw(P,ij,p,k){return sum(ij.map((j,i)=>p[i].mul(P[j][k])))}
function slice(P,z){let out=[];for(let i=0;i<P.length;i++)if(P[i][1].cmp(z)===0)out.push({ids:[i],p:[q(1)],x:P[i][0],h:P[i][2]});
for(let ij of cmb(P.length,2)){let a=P[ij[0]][1],b=P[ij[1]][1];if(a.cmp(b)===0)continue;let p=[b.sub(z).div(b.sub(a)),z.sub(a).div(b.sub(a))];if(p.some(w=>w.cmp(0)<0))continue;out.push({ids:ij,p,x:evalw(P,ij,p,0),h:evalw(P,ij,p,2)})}return out}
function targetPrimal(P,z,lo,hi,S){let out=S.filter(v=>v.x.cmp(lo)>=0&&v.x.cmp(hi)<=0);
for(let x of [lo,hi])for(let ij of cmb(P.length,3)){let p=sol([ij.map(()=>1),ij.map(i=>P[i][1]),ij.map(i=>P[i][0])],[1,z,x]);if(!p||p.some(w=>w.cmp(0)<0))continue;out.push({ids:ij,p,x,h:evalw(P,ij,p,2)})}return out}
function lines(P,sgn){return cmb(P.length,2).map(([i,j])=>[P[i][0].sub(P[j][0]),P[i][1].sub(P[j][1]),P[i][2].sub(P[j][2]).mul(sgn)]).filter(([a,b])=>a.cmp(0)!==0||b.cmp(0)!==0)}
function intersections(L){let out=[];for(let [i,j] of cmb(L.length,2)){let a=L[i],b=L[j],p=sol([a.slice(0,2),b.slice(0,2)],[a[2],b[2]]);if(p)out.push(p)}return out}
function dualTol(P,y,z,w){let b=q(1).div(w),pts=intersections([...lines(P,0),[1,0,b],[1,0,b.neg()],[0,1,0],[1,0,0]]);
let cand=pts.filter(([a])=>a.abs().cmp(b)<=0).map(([a,c])=>({a,c,v:a.mul(y).add(c.mul(z)).sub(max(P.map(([x,s])=>a.mul(x).add(c.mul(s)))))}));counts.dualCandidates+=cand.length;return cand.reduce((v,t)=>t.v.cmp(v.v)>0?t:v)}
function dualTarget(P,y,z,e,sign){let pts=intersections([...lines(P,sign),[1,0,0],[0,1,0]]);let cand=pts.map(([a,c])=>({a,c,v:max(P.map(([x,s,h])=>h.mul(sign).sub(a.mul(x)).sub(c.mul(s)))).add(a.mul(y)).add(c.mul(z)).add(a.abs().mul(e))}));counts.dualCandidates+=cand.length;return cand.reduce((v,t)=>t.v.cmp(v.v)<0?t:v)}
let seed=624;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let t=0;t<72;t++){
 let n=4+rnd(3),P=Array.from({length:n},(_,i)=>[q(rnd(15)-7),q(i===0?0:i===1?4:rnd(5)),q(rnd(19)-9)]),w=new Q(1+rnd(5),1+rnd(3)),z=t%9===0?q(5):t%8===0?q(-1):new Q(rnd(9),2),y=new Q(rnd(25)-12,2);
 let S=slice(P,z);counts.fixtures++;counts.sliceAtoms+=S.length;
 if(!S.length){ok(z.cmp(0)<0||z.cmp(4)>0,"exact projection rejection");let a=z.cmp(0)<0?q(-1):q(1),v=a.mul(z).sub(max(P.map(p=>a.mul(p[1]))));ok(v.cmp(0)>0,"zero-noise separator");counts.exactProjectionRejects++;if(full)records.push({kind:"projection_reject",t,P,y,z,w,zeroNoiseSeparator:a,gap:v});continue}
 let l=min(S.map(v=>v.x)),u=max(S.map(v=>v.x)),lam=max([q(0),l.sub(y),y.sub(u)]).div(w),dt=dualTol(P,y,z,w);ok(dt.v.cmp(lam)===0,"slice and full tolerance dual");counts.toleranceDual++;
 for(let L of [lam,lam.add(new Q(1,2)),lam.sub(new Q(1,2))].filter(x=>x.cmp(0)>=0)){
 let e=L.mul(w),lo=y.sub(e),hi=y.add(e),pr=targetPrimal(P,z,lo,hi,S);let feasible=L.cmp(lam)>=0;ok((pr.length>0)===feasible,"target vertices and slice feasibility");counts.toleranceContracts++;
 if(!feasible){if(full)records.push({kind:"below_threshold",t,P,y,z,w,l,u,lam,L,dt});continue}
 let low=min(pr.map(v=>v.h)),high=max(pr.map(v=>v.h)),dl=dualTarget(P,y,z,e,-1),du=dualTarget(P,y,z,e,1);ok(dl.v.neg().cmp(low)===0,"min primal dual");ok(du.v.cmp(high)===0,"max primal dual");counts.targetDual+=2;counts.targetContracts++;counts.primalVertices+=pr.length;
 for(let v of pr){ok(sum(v.p).cmp(1)===0&&evalw(P,v.ids,v.p,1).cmp(z)===0,"vertex exact");ok(v.x.cmp(lo)>=0&&v.x.cmp(hi)<=0&&v.p.every(p=>p.cmp(0)>=0),"vertex admissible")}
 if(full)records.push({kind:"target",t,P,y,z,w,slice:S,l,u,lam,L,dt,pr,low,high,dl,du});
 }
}
// Continuous boundary nonattainment, explicit finite dual sequence.
for(let n=1;n<=20;n++){let s=new Q(1,2*n),h=s.sub(s.mul(s).mul(n));ok(h.cmp(new Q(1,4*n))===0,"critical max");ok(h.cmp(0)>0,"positive support");let v=q(1).sub(h);ok(v.cmp(1)<0,"tolerance dual approach");if(full)records.push({kind:"continuous_dual_sequence",n,s,h,toleranceDual:v,targetDual:h});counts.analyticPoints++}
// Dyadic grid: exact mean m=1/3, minimum second moment via adjacent nodes.
for(let j=1;j<=8;j++){let N=2**j,m=new Q(1,3),l=new Q(Math.floor(N/3),N),u=l.add(new Q(1,N)),a=u.sub(m).div(u.sub(l)),b=m.sub(l).div(u.sub(l)),second=a.mul(l.mul(l)).add(b.mul(u.mul(u))),gap=m.sub(l).mul(u.sub(m));ok(a.add(b).cmp(1)===0&&a.mul(l).add(b.mul(u)).cmp(m)===0,"exact mean");ok(gap.cmp(0)>0&&second.sub(m.mul(m)).cmp(gap)===0,"gap");
 for(let i=0;i<=N;i++){let s=new Q(i,N);ok(s.sub(l).mul(s.sub(u)).cmp(0)>=0,"adjacent atom inequality")}
 let third=a.mul(l.mul(l).mul(l)).add(b.mul(u.mul(u).mul(u))),fourth=a.mul(l.mul(l).mul(l).mul(l)).add(b.mul(u.mul(u).mul(u).mul(u)));
 ok(third.sub(new Q(1,27)).abs().cmp(1)<=0,"third tolerated");ok(fourth.sub(new Q(1,81)).abs().cmp(new Q(4,N))<=0,"target relaxation bound");counts.gridFixtures++;
 if(full)records.push({kind:"dyadic_grid",N,m,l,u,a,b,second,gap,third,fourth,exactFeasible:false,relaxedFeasible:true});
}
console.log(JSON.stringify(full?{run:624,counts,records}:{run:624,counts}));
