"use strict";let assertions=0,groups=[],residualChecks=0,feasibleTriples=0,rejectedTriples=0,mixChecks=0,monotoneChecks=0,rootChecks=0,wedgeFailures=0;function ck(v,m){assertions++;if(!v)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");let g=gcd(a,b);if(b<0n)g=-g;this.a=a/g;this.b=b/g;}add(y){return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}neg(){return new Q(-this.a,this.b)}sub(y){return this.add(y.neg())}mul(y){return new Q(this.a*y.a,this.b*y.b)}div(y){return new Q(this.a*y.b,this.b*y.a)}cmp(y){let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}pow(k){return new Q(this.a**BigInt(k),this.b**BigInt(k))}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b)=>new Q(a,b),Z=q(0),O=q(1),a=q(2),b=q(50),h=q(1),S=r=>O.add(r.pow(2)),sum=a=>a.reduce((s,x)=>s.add(x),Z),val=(p,x)=>p.reduceRight((s,c)=>s.mul(x).add(c),Z),der=(p,x)=>val(p.slice(1).map((c,i)=>c.mul(q(i+1))),x),kernel=(r,k)=>O.div(r.pow(k));
function solve(A,b){let n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let i=M.findIndex((r,k)=>k>=j&&r[j].a);if(i<0)throw Error("singular");[M[j],M[i]]=[M[i],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let k=0;k<n;k++)if(k!==j){let t=M[k][j];M[k]=M[k].map((x,l)=>x.sub(t.mul(M[j][l])));}}return M.map(r=>r[n]);}
function powers(x,N){return Array.from({length:N+1},(_,i)=>x.pow(i));}
function drow(x,N){return Array.from({length:N+1},(_,i)=>i?x.pow(i-1).mul(q(i)):Z);}
const moment=(rs,w,N)=>Array.from({length:N+1},(_,j)=>sum(rs.map((r,i)=>w[i].mul(S(r).pow(j))))),meanK=(rs,w,k)=>sum(rs.map((r,i)=>w[i].mul(kernel(r,k)))),equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x.cmp(b[i])===0);

function weight2(r,z,m){let u=S(r),v=S(z),w=m.sub(v).div(u.sub(v));return [w,O.sub(w)];}
function line(r,z,k){let f=kernel(r,k),g=kernel(z,k),s=g.sub(f).div(S(z).sub(S(r)));return [f.sub(s.mul(S(r))),s];}
function at(l,x){return l[0].add(l[1].mul(x));}
function dK(r,k){return q(-k,2).mul(kernel(r,k+2));}
function ddK(r,k){return q(k*(k+2),4).mul(kernel(r,k+4));}
function herm(E,Zr,k,l){let a=[O,S(E),kernel(E,k)],b=[O,S(Zr),kernel(Zr,k)],c=[Z,O,dK(Zr,k)],v=[kernel(E,l),kernel(Zr,l),dK(Zr,l)],p=solve([a,b,c],v);for(let i=0;i<3;i++)ck(sum([a,b,c][i].map((x,j)=>x.mul(p[j]))).cmp(v[i])===0,"generalized Hermite");return p;}
function res(p,r,k,l){return kernel(r,l).sub(p[0].add(p[1].mul(S(r))).add(p[2].mul(kernel(r,k))));}
function fixture(A,B,L,R,k,l,tag){let left=[A,L],right=[R,B],ll=line(A,L,k),rr=line(R,B,k);
let m=rr[0].sub(ll[0]).div(ll[1].sub(rr[1]));ck(m.cmp(S(R))>0&&m.cmp(S(L))<0,"mean between nodes");
let wL=weight2(A,L,m),wR=weight2(R,B,m),x=meanK(left,wL,k),ylo=meanK(right,wR,l),yhi=meanK(left,wL,l);
ck(equal(moment(left,wL,1),moment(right,wR,1)),"common moment");ck(meanK(right,wR,k).cmp(x)===0,"same x");ck(ylo.cmp(yhi)<0,"strict slice");
let pL=herm(A,L,k,l),pR=herm(B,R,k,l);ck(ddK(L,l).sub(pL[2].mul(ddK(L,k))).cmp(Z)<0,"left curvature");ck(ddK(R,l).sub(pR[2].mul(ddK(R,k))).cmp(Z)>0,"right curvature");
ck(pL[0].add(pL[1].mul(m)).add(pL[2].mul(x)).cmp(yhi)===0,"upper certificate");ck(pR[0].add(pR[1].mul(m)).add(pR[2].mul(x)).cmp(ylo)===0,"lower certificate");
let points=Array.from({length:13},(_,i)=>A.add(B.sub(A).mul(q(i,12))));for(let v of [L,R])if(!points.some(p=>p.cmp(v)===0))points.push(v);points.sort((a,b)=>a.cmp(b));
let samples=[];for(let r of points){let f=res(pL,r,k,l),g=res(pR,r,k,l),leftNode=r.cmp(A)===0||r.cmp(L)===0,rightNode=r.cmp(B)===0||r.cmp(R)===0;ck(f.cmp(Z)===(leftNode?0:-1)&&g.cmp(Z)===(rightNode?0:1),"strict residual sign");residualChecks++;samples.push({r,f,g});}
let leftCandidates=points.filter(r=>S(r).cmp(m)>0),rightCandidates=points.filter(r=>S(r).cmp(m)<0),lc=[],rc=[];for(let r of leftCandidates)lc.push([r,meanK([A,r],weight2(A,r,m),k)]);for(let r of rightCandidates)rc.push([r,meanK([r,B],weight2(r,B,m),k)]);
for(let i=1;i<lc.length;i++){ck(lc[i][1].cmp(lc[i-1][1])>0,"left monotone");monotoneChecks++;}
for(let i=1;i<rc.length;i++){ck(rc[i][1].cmp(rc[i-1][1])<0,"right monotone");monotoneChecks++;}
let triples=[];for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++)for(let v=j+1;v<points.length;v++){let rs=[points[i],points[j],points[v]],M=[rs.map(()=>O),rs.map(S),rs.map(r=>kernel(r,k))],w=solve(M,[O,m,x]);if(w.some(z=>z.cmp(Z)<0)){rejectedTriples++;continue;}let y=meanK(rs,w,l);ck(equal(moment(rs,w,1),[O,m])&&meanK(rs,w,k).cmp(x)===0,"triple constraints");ck(y.cmp(ylo)>=0&&y.cmp(yhi)<=0,"triple bounds");feasibleTriples++;triples.push({rs,w,y});}
let mixes=[];for(let i=0;i<=8;i++){let e=q(i,8),w=[...wL.map(v=>v.mul(e)),...wR.map(v=>v.mul(O.sub(e)))],rs=[...left,...right],y=meanK(rs,w,l);ck(equal(moment(rs,w,1),[O,m])&&meanK(rs,w,k).cmp(x)===0&&y.cmp(yhi.mul(e).add(ylo.mul(O.sub(e))))===0,"slice convex mixture");mixChecks++;mixes.push({e,y,w});}
if(k===1){let M=m.sub(h);for(let [E,Zr] of [[A,L],[B,R]]){let value=O.sub(x.mul(E)).mul(Zr).mul(Zr.add(E));ck(value.cmp(M.sub(E.pow(2)))===0,"exact inverse-square root equation");rootChecks++;}}
let wedge=null;if(k===1&&l===3){let M=m.sub(h);for(let denom=1;denom<=12;denom++)for(let num=1;num<=84;num++){let z=q(num,denom);if(z.pow(2).cmp(M)!==0)continue;let x0=kernel(z,k),y0=kernel(z,l),wU=weight2(A,B,m),x1=meanK([A,B],wU,k),y1=meanK([A,B],wU,l),dmin=q(5).div(B.pow(2)),dmax=q(5).div(A.pow(2));
let low1=y0.add(dmin.mul(x.sub(x0))),low2=y1.sub(dmax.mul(x1.sub(x))),high1=y0.add(dmax.mul(x.sub(x0))),high2=y1.sub(dmin.mul(x1.sub(x))),low=low1.cmp(low2)>0?low1:low2,high=high1.cmp(high2)<0?high1:high2;
ck(low.cmp(ylo)<=0&&high.cmp(yhi)>=0,"safe 603 wedge");if(low.cmp(ylo)<0||high.cmp(yhi)>0)wedgeFailures++;wedge={z,x0,y0,x1,y1,low,high};break;} }
groups.push({tag,A,B,L,R,k,l,m,x,ylo,yhi,wL,wR,pL,pR,samples,lc,rc,triples,mixes,wedge});}
for(let [A,B] of [[1,5],[1,7],[2,8],[1,9]])for(let R=A+1;R<B-1;R++)for(let L=R+1;L<B;L++)if((A+R+L+B)%3===0)for(let [k,l] of [[1,3],[1,5],[2,4],[3,5]])fixture(q(A),q(B),q(L),q(R),k,l,"integer-squares");
for(let i=1;i<=11;i++){let A=q(2,3),B=q(13,2),R=q(9+i,6),L=q(27+i,6);fixture(A,B,L,R,1,3,"fractional-square");}
// Search a nontrivial rational mean-square fixture for a fully exact safe-wedge comparison.
let found=false;outer:for(let A=1;A<=4;A++)for(let B=A+3;B<=20;B++)for(let R=A+1;R<B-1;R++)for(let L=R+1;L<B;L++){let ll=line(q(A),q(L),1),rr=line(q(R),q(B),1),m=rr[0].sub(ll[0]).div(ll[1].sub(rr[1])).sub(h);for(let den=1;den<=12;den++)for(let num=den*A+1;num<den*B&&num<=84;num++)if(q(num,den).pow(2).cmp(m)===0){fixture(q(A),q(B),q(L),q(R),1,3,"exact-mean-square-wedge");found=true;break outer;}}
ck(found,"mean square witness");
let W=groups.find(g=>g.tag==="exact-mean-square-wedge");ck(W.wedge&&wedgeFailures>0,"wedge is not sufficient");
let summary={run:606,assertions,groups:groups.length,residualChecks,feasibleTriples,rejectedTriples,mixChecks,monotoneChecks,rootChecks,wedgeFailures,example:{A:W.A,B:W.B,L:W.L,R:W.R,mean:W.m,x:W.x,lo:W.ylo,hi:W.yhi,wedge:W.wedge},scope:"conventional spherical isotropic moment contract; exact N=1 joint inverse-power region, no physical inference"};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,raw:groups}:summary));
