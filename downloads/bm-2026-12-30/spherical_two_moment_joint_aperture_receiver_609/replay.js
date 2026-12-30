// Run 609. Node.js; exact rational arithmetic; --full emits every fixture and result.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){d=-d;n=-n}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(b){return this.add(q(b).neg())}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d)}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n)}
 pow(n){return n<0?new Q(this.d**BigInt(-n),this.n**BigInt(-n)):new Q(this.n**BigInt(n),this.d**BigInt(n))}
 cmp(b){b=q(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=x=>x instanceof Q?x:new Q(x),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>q(x).mul(b[i]))),eq=(a,b)=>q(a).cmp(b)===0;
let count={assertions:0,groups:0,monotonic:0,residual:0,feasible:0,rejected:0,singular:0,mixtures:0,rationalBounds:0,randomMeasures:0},groups=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}
const choose=(arr,k)=>{if(k===0)return [[]];if(arr.length<k)return [];return choose(arr.slice(1),k-1).map(x=>[arr[0],...x]).concat(choose(arr.slice(1),k))};
const E=u=>u.pow(2); // u=sqrt(S-h), rational; h shifts all squared radii and is immaterial here.
const K=(u,p)=>u.pow(-p); // p=2s or 2t
const Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,p)=>[q(1),E(u),E(u).pow(2),K(u,p)];
const der=(u,p)=>[q(0),q(1),E(u).mul(2),Kd(u,p)];
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mom=(nodes,w,p)=>feat(nodes[0],p).map((_,i)=>dot(nodes.map(u=>feat(u,p)[i]),w));
function two(l,u,M){return [u.sub(M).div(u.sub(l)),M.sub(l).div(u.sub(l))]}
function three(A,z,B,M,M2){let nodes=[A,z,B];return nodes.map((e,i)=>{let [j,k]=[0,1,2].filter(x=>x!==i),f=nodes[j],g=nodes[k];return M2.sub(f.add(g).mul(M)).add(f.mul(g)).div(e.sub(f).mul(e.sub(g)))});}
function reciprocal(A,B,M,M2,x){let v=M2.sub(M.pow(2)),Qsum=x.mul(M2).sub(M).div(x.mul(M).sub(1)),p=Qsum.mul(M).sub(M2),z=A.add(B).mul(M).sub(A.mul(B)).sub(M2).div(A.add(B).sub(M).sub(A.mul(B).mul(x))),e1=A.add(B).add(z),e2=A.mul(B).add(A.add(B).mul(z)),e3=A.mul(B).mul(z);
return {Qsum,p,z,lo:Qsum.mul(x).sub(1).div(p),hi:M.sub(e1).add(e2.mul(x)).div(e3),v}}
function interpolate(nodes,duplicates,p,t){let A=[],b=[];for(let i=0;i<nodes.length;i++){A.push(feat(nodes[i],p));b.push(K(nodes[i],t));if(duplicates.includes(i)){A.push(der(nodes[i],p));b.push(Kd(nodes[i],t))}}return solve(A,b)}
function checkMono(A,B,M,M2){let v=M2.sub(M.pow(2)),lmax=M.sub(v.div(B.sub(M))),zmax=M.add(v.div(M.sub(A))),prevL=null,prevZ=null,trace=[];for(let i=0;i<=12;i++){let f=q(i).div(12),l=A.add(lmax.sub(A).mul(f)),u=M.add(v.div(M.sub(l))),wl=two(l,u,M),z=lmax.add(zmax.sub(lmax).mul(f)),wz=three(A,z,B,M,M2);
 for(let [n,w] of [[[l,u],wl],[[A,z,B],wz]]){ck(w.every(x=>x.cmp(0)>=0),'positive monotone weights');ck(eq(sum(w),1)&&eq(dot(n,w),M)&&eq(dot(n.map(x=>x.pow(2)),w),M2),'mono moments')}
 let xL=dot([l.pow(-1),u.pow(-1)],wl),xZ=dot([A.pow(-1),z.pow(-1),B.pow(-1)],wz);
 if(i){ck(xL.cmp(prevL)<0&&xZ.cmp(prevZ)>0,'strict monotonic');count.monotonic+=2}
 prevL=xL;prevZ=xZ;trace.push({l,u,z,xL,xZ});
 }
 ck(eq(trace[0].xL,trace[12].xZ)&&eq(trace[12].xL,trace[0].xZ),'common Radau endpoints');
 return trace
}
function run(roots,p,t,idx){let us=roots.map(q),A=E(us[0]),B=E(us[4]);
 // Alternating unique signed kernel of moments: high rule on endpoints+middle; low on two interior nodes.
 let f=us.map(u=>feat(u,p)),w=solve(f[0].map((_,i)=>f.slice(0,4).map(r=>r[i])),f[4].map(x=>x.neg())).concat(q(1));
 ck(w.every((x,i)=>x.cmp(0)===(i%2===0?1:-1)),'alternating weights');
 let hiN=[us[0],us[2],us[4]],loN=[us[1],us[3]],mass=sum([w[0],w[2],w[4]]),hiW=[w[0],w[2],w[4]].map(x=>x.div(mass)),loW=[w[1],w[3]].map(x=>x.neg().div(mass)),mm=mom(loN,loW,p),mh=mom(hiN,hiW,p);
 ck(mm.every((x,i)=>eq(x,mh[i])),'shared moments');ck(eq(mm[0],1),'normalized');
 let [_,M,M2,x]=mm,v=M2.sub(M.pow(2)),l=E(loN[0]),u=E(loN[1]),z=E(hiN[1]);ck(v.cmp(0)>0&&v.cmp(M.sub(A).mul(B.sub(M)))<0,'strict variance');
 ck(eq(u,M.add(v.div(M.sub(l)))),'two node');ck(two(l,u,M).every((r,i)=>eq(r,loW[i])),'two weights');ck(three(A,z,B,M,M2).every((r,i)=>eq(r,hiW[i])),'three weights');
 let lo=avg(loN,loW,t),hi=avg(hiN,hiW,t);ck(lo.cmp(hi)<0,'strict bounds');
 let il=interpolate(loN,[0,1],p,t),ih=interpolate(hiN,[1],p,t);ck(il!==null&&ih!==null,'interpolants invertible');ck(eq(dot(il,mm),lo)&&eq(dot(ih,mm),hi),'integrated certificates');
 let residuals=[];for(let j=0;j<=36;j++){let u0=us[0].add(us[4].sub(us[0]).mul(q(j).div(36))),r1=K(u0,t).sub(dot(il,feat(u0,p))),r2=K(u0,t).sub(dot(ih,feat(u0,p)));
 ck(r1.cmp(0)===(loN.some(n=>eq(n,u0))?0:1),'lower pointwise');ck(r2.cmp(0)===(hiN.some(n=>eq(n,u0))?0:-1),'upper pointwise');count.residual+=2;residuals.push({u:u0,r1,r2})}
 let mixtures=[];for(let j=0;j<=8;j++){let theta=q(j).div(8),n=[...loN,...hiN],ww=[...loW.map(w=>w.mul(q(1).sub(theta))),...hiW.map(w=>w.mul(theta))];ck(mom(n,ww,p).every((x,i)=>eq(x,mm[i])),'mixture equal constraints');let yy=avg(n,ww,t);ck(eq(yy,lo.add(theta.mul(hi.sub(lo)))),'mixture y');count.mixtures++;mixtures.push({theta,y:yy})}
 let grid=us.concat([us[0].add(us[1]).div(2),us[1].add(us[2]).div(2),us[2].add(us[3]).div(2),us[3].add(us[4]).div(2)]).sort((a,b)=>a.cmp(b));
 let polytopes=[];for(let nn of choose(grid,4)){let ff=nn.map(n=>feat(n,p)),ww=solve(ff[0].map((_,i)=>ff.map(f=>f[i])),mm);if(!ww){count.singular++;continue}if(ww.some(r=>r.cmp(0)<0)){count.rejected++;polytopes.push({nodes:nn,w:ww,admitted:false});continue}
 ck(mom(nn,ww,p).every((r,i)=>eq(r,mm[i])),'direct moments');let yy=avg(nn,ww,t);ck(yy.cmp(lo)>=0&&yy.cmp(hi)<=0,'direct bounds');count.feasible++;polytopes.push({nodes:nn,w:ww,y:yy,admitted:true});}
 let rb=null;if(p===2&&t===4){rb=reciprocal(A,B,M,M2,x);ck(eq(rb.Qsum,l.add(u))&&eq(rb.p,l.mul(u))&&eq(rb.z,z),'closed nodes');ck(eq(rb.lo,lo)&&eq(rb.hi,hi),'closed y');count.rationalBounds++;}
 let mono=checkMono(A,B,M,M2);
 groups.push({idx,roots:us,p,t,mm,loN,loW,hiN,hiW,lo,hi,il,ih,residuals,mixtures,polytopes,rb,mono});count.groups++;
}
let seed=6092026;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<60;i++){let r=[1+rng(3)];for(let j=1;j<5;j++)r.push(r[j-1]+1+rng(4));let [p,t]=[[1,3],[2,4],[2,6],[1,5],[4,6]][i%5];run(r,p,t,i)}
// Arbitrary positive distributions: closed formulas for reciprocal pair, independent of constructed extremizers.
let random=[];
for(let i=0;i<400;i++){let n=3+rng(5),nodes=Array.from({length:n},(_,j)=>q(1+j+rng(2)).add(q(rng(3)).div(3))),A=q(0),B=q(n+3);A=q(1).div(2);let weights=Array.from({length:n},()=>q(1+rng(9))),mass=sum(weights);weights=weights.map(w=>w.div(mass));let M=dot(nodes,weights),M2=dot(nodes.map(x=>x.pow(2)),weights),x=dot(nodes.map(x=>x.pow(-1)),weights),y=dot(nodes.map(x=>x.pow(-2)),weights),z=reciprocal(A,B,M,M2,x);
 ck(z.p.cmp(0)>0&&z.z.cmp(A)>0&&z.z.cmp(B)<0,'positive root parameters');ck(y.cmp(z.lo)>=0&&y.cmp(z.hi)<=0,'arbitrary measure bounds');count.randomMeasures++;random.push({A,B,nodes,weights,M,M2,x,y,bounds:z})
}
let out={run:609,counts:count,physicalFixture:groups[0],reciprocalFixture:groups[1],randomExample:random[0],status:"pass"};
console.log(JSON.stringify(process.argv.includes('--full')?{...out,groups,random}: {...out,physicalFixture:{...groups[0],polytopes:undefined,residuals:undefined,mono:undefined},reciprocalFixture:{...groups[1],polytopes:undefined,residuals:undefined,mono:undefined}}));
