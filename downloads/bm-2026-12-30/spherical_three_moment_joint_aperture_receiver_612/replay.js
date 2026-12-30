// Run 612. Node.js; exact rational arithmetic; --full emits every fixture and result.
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

let count={assertions:0,groups:0,residual:0,feasible:0,rejected:0,mixtures:0,reciprocal:0,arbitrary:0,arbitraryResidual:0,strictSupport:0},groups=[],random=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}
const choose=(arr,k)=>{if(k===0)return [[]];if(arr.length<k)return [];return choose(arr.slice(1),k-1).map(x=>[arr[0],...x]).concat(choose(arr.slice(1),k))};

const E=u=>u.pow(2), K=(u,p)=>u.pow(-p), Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,p)=>[q(1),E(u),E(u).pow(2),E(u).pow(3),K(u,p)];
const der=(u,p)=>[q(0),q(1),E(u).mul(2),E(u).pow(2).mul(3),Kd(u,p)];
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mom=(nodes,w,p)=>feat(nodes[0],p).map((_,i)=>dot(nodes.map(u=>feat(u,p)[i]),w));
function interp(nodes,duplicate,p,t){let A=[],b=[];for(let i=0;i<nodes.length;i++){A.push(feat(nodes[i],p));b.push(K(nodes[i],t));if(duplicate.includes(i)){A.push(der(nodes[i],p));b.push(Kd(nodes[i],t))}}return solve(A,b)}
function reciprocal(e,mm){let [_,M1,M2,M3,x]=mm,N=[q(1),q(1).div(x),M1.div(x),M2.div(x),M3.div(x)],A=N.slice(0,4).map((n,j)=>N[j+1].sub(e.mul(n)));
 let det=A[0].mul(A[2]).sub(A[1].pow(2));ck(det.cmp(0)>0,'weighted variance');
 let Qsum=A[0].mul(A[3]).sub(A[1].mul(A[2])).div(det),P=A[1].mul(A[3]).sub(A[2].pow(2)).div(det);
 let y=M1.sub(e.add(Qsum)).add(x.mul(P.add(e.mul(Qsum)))).div(e.mul(P));return {e,Qsum,P,y,det,N,A}}
function residualFormula(z,r){return z.sub(r.e).mul(z.pow(2).sub(r.Qsum.mul(z)).add(r.P).pow(2)).neg().div(r.e.mul(r.P.pow(2)).mul(z.pow(2)))}
function run(roots,p,t,idx){let us=roots.map(q),A=E(us[0]),B=E(us[5]),f=us.map(u=>feat(u,p));
 let w=solve(f[0].map((_,i)=>f.slice(0,5).map(r=>r[i])),f[5].map(x=>x.neg())).concat(q(1));
 ck(w.every((x,i)=>x.cmp(0)===(i%2===0?-1:1)),'alternating weights');
 let hiN=[us[0],us[2],us[4]],loN=[us[1],us[3],us[5]],mass=sum([w[1],w[3],w[5]]),hiW=[w[0],w[2],w[4]].map(x=>x.neg().div(mass)),loW=[w[1],w[3],w[5]].map(x=>x.div(mass)),mm=mom(hiN,hiW,p);
 ck(mm.every((x,i)=>eq(x,mom(loN,loW,p)[i])),'shared moments');ck(eq(mm[0],1),'mass');
 // Strict interior base: even the two interior nodes alone force positivity of any nonzero nonnegative cubic on [A,B].
 ck(hiW.every(v=>v.cmp(0)>0)&&loW.every(v=>v.cmp(0)>0),'strict support');count.strictSupport+=2;
 let lo=avg(loN,loW,t),hi=avg(hiN,hiW,t);ck(lo.cmp(hi)<0,'strict bounds');
 let il=interp(loN,[0,1],p,t),ih=interp(hiN,[1,2],p,t);ck(il&&ih,'interpolants invertible');ck(eq(dot(il,mm),lo)&&eq(dot(ih,mm),hi),'integrated certificates');
 let rb=null;if(p===2&&t===4){let low=reciprocal(B,mm),high=reciprocal(A,mm);
 ck(eq(low.Qsum,E(loN[0]).add(E(loN[1])))&&eq(low.P,E(loN[0]).mul(E(loN[1]))),'right quadratic nodes');
 ck(eq(high.Qsum,E(hiN[1]).add(E(hiN[2])))&&eq(high.P,E(hiN[1]).mul(E(hiN[2]))),'left quadratic nodes');
 ck(eq(low.y,lo)&&eq(high.y,hi),'reciprocal exact y');rb={low,high};count.reciprocal++}
 let residuals=[];for(let j=0;j<=48;j++){let u=us[0].add(us[5].sub(us[0]).mul(q(j).div(48))),r1=K(u,t).sub(dot(il,feat(u,p))),r2=K(u,t).sub(dot(ih,feat(u,p)));
 ck(r1.cmp(0)===(loN.some(n=>eq(n,u))?0:1),'lower pointwise');ck(r2.cmp(0)===(hiN.some(n=>eq(n,u))?0:-1),'upper pointwise');count.residual+=2;
 if(rb){ck(eq(r1,residualFormula(E(u),rb.low))&&eq(r2,residualFormula(E(u),rb.high)),'factorized residual')}
 residuals.push({u,r1,r2})}
 let mixtures=[];for(let j=0;j<=8;j++){let theta=q(j).div(8),n=[...loN,...hiN],ww=[...loW.map(w=>w.mul(q(1).sub(theta))),...hiW.map(w=>w.mul(theta))];ck(mom(n,ww,p).every((x,i)=>eq(x,mm[i])),'mixture constraints');let yy=avg(n,ww,t);ck(eq(yy,lo.add(theta.mul(hi.sub(lo)))),'mixture y');count.mixtures++;mixtures.push({theta,y:yy})}
 let grid=us.concat([us[0].add(us[1]).div(2),us[2].add(us[3]).div(2),us[4].add(us[5]).div(2)]).sort((a,b)=>a.cmp(b)),polytopes=[];
 for(let nn of choose(grid,5)){let ff=nn.map(n=>feat(n,p)),ww=solve(ff[0].map((_,i)=>ff.map(f=>f[i])),mm);ck(ww!==null,'T system distinct nonsingular');if(ww.some(r=>r.cmp(0)<0)){count.rejected++;polytopes.push({nodes:nn,w:ww,admitted:false});continue}
 ck(mom(nn,ww,p).every((r,i)=>eq(r,mm[i])),'direct moments');let yy=avg(nn,ww,t);ck(yy.cmp(lo)>=0&&yy.cmp(hi)<=0,'direct bounds');count.feasible++;polytopes.push({nodes:nn,w:ww,y:yy,admitted:true});}
 groups.push({idx,roots:us,p,t,mm,loN,loW,hiN,hiW,lo,hi,il,ih,residuals,mixtures,polytopes,rb});count.groups++;
}
let seed=6122026;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<45;i++){let r=[1+rng(3)];for(let j=1;j<6;j++)r.push(r[j-1]+1+rng(4));let [p,t]=[[1,3],[2,4],[2,6],[1,5],[4,6]][i%5];run(r,p,t,i)}
for(let i=0;i<240;i++){let n=4+rng(5),nodes=[q(1+rng(3))];for(let j=1;j<n;j++)nodes.push(nodes[j-1].add(1+rng(3)));
 let ww=nodes.map(()=>q(1+rng(12))),total=sum(ww);ww=ww.map(w=>w.div(total));let mm=mom(nodes,ww,2),y=avg(nodes,ww,4),aa=E(nodes[0]),bb=E(nodes.at(-1)),lo=reciprocal(bb,mm),hi=reciprocal(aa,mm);
 ck(lo.y.cmp(y)<0&&y.cmp(hi.y)<0,'arbitrary strict interior bounds');
 for(let r of [lo,hi]){let vals=nodes.map(u=>residualFormula(E(u),r));ck(eq(dot(vals,ww),y.sub(r.y)),'integrated exact residual identity');for(let j=0;j<=20;j++){let z=aa.add(bb.sub(aa).mul(q(j).div(20))),v=residualFormula(z,r);ck(r===lo?v.cmp(0)>=0:v.cmp(0)<=0,'arbitrary pointwise factor');count.arbitraryResidual++}}
 random.push({nodes,ww,mm,y,lo,hi});count.arbitrary++;
}
const result={run:612,count,fixture:groups[0],reciprocalFixture:{...groups[1],polytopes:[],residuals:[]},arbitraryFixture:random[0],status:"pass"};
console.log(JSON.stringify(process.argv.includes('--full')?{...result,groups,random}: {...result,fixture:{...result.fixture,polytopes:[],residuals:[]}}));

