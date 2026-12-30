// Run 615. Node.js; exact rational arithmetic; --full emits every fixture and result.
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


let count={assertions:0,groups:0,reciprocalPairs:0,residual:0,mixtures:0,arbitrary:0,factor:0,orthogonality:0},groups=[],arbitrary=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}

const E=u=>u.pow(2),K=(u,p)=>u.pow(-p),Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,p,n)=>Array.from({length:n+1},(_,j)=>E(u).pow(j)).concat(K(u,p));
const der=(u,p,n)=>Array.from({length:n+1},(_,j)=>j?E(u).pow(j-1).mul(j):q(0)).concat(Kd(u,p));
const mom=(nodes,w,p,n)=>feat(nodes[0],p,n).map((_,j)=>dot(nodes.map(u=>feat(u,p,n)[j]),w));
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(q(0));a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]=c[i+j].add(v.mul(w))));return c};
const evalP=(p,z)=>p.reduceRight((v,c)=>v.mul(z).add(c),q(0));
function endpoints(n,upper,A,B){return n%2?upper?[A]:[B]:upper?[A,B]:[]}
function rule(n,mm,A,B,upper){
 let x=mm[n+1],N=[q(1),...mm.slice(0,n+1).map(v=>v.div(x))],ends=endpoints(n,upper,A,B),k=(n+2-ends.length)/2;
 let W=ends.reduce((v,e)=>mul(v,[e.neg(),q(1)]),[q(1)]),sgn=W.length>1&&evalP(W,A.add(B).div(2)).cmp(0)<0?-1:1;
 let Wpos=W.map(v=>v.mul(sgn)),H=j=>dot(Wpos,N.slice(j,j+Wpos.length)),G=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>H(i+j)));
 // Exact Sylvester tests by positive pivots of symmetric elimination.
 let Piv=G.map(r=>r.slice());for(let i=0;i<k;i++){ck(Piv[i][i].cmp(0)>0,'positive Gram pivot');for(let j=i+1;j<k;j++){let f=Piv[j][i].div(Piv[i][i]);for(let l=i;l<k;l++)Piv[j][l]=Piv[j][l].sub(f.mul(Piv[i][l]))}}
 let P=solve(G,Array.from({length:k},(_,i)=>H(i+k).neg())).concat(q(1));
 for(let j=0;j<k;j++){ck(eq(dot(P,Array.from({length:k+1},(_,i)=>H(i+j))),0),'orthogonality');count.orthogonality++}
 let L=mul(P,W), F=mul(W,mul(P,P));ck(!eq(L[0],0)&&!eq(F[0],0),'nonzero constants');
 let y=x.mul(dot(L.slice(1),N.slice(0,L.length-1))).neg().div(L[0]),C=F.map(v=>v.div(F[0]));
 let I=Array.from({length:n+1},(_,j)=>C[j+2].neg()).concat(C[1].neg());ck(eq(dot(I,mm),y),'integrated factored certificate');
 return {ends,k,N,W,P,L,F,C,I,y};
}
function interp(nodes,A,B,p,t,n){let rows=[],rhs=[];for(let u of nodes){rows.push(feat(u,p,n));rhs.push(K(u,t));if(!eq(E(u),A)&&!eq(E(u),B)){rows.push(der(u,p,n));rhs.push(Kd(u,t))}}ck(rows.length===n+2,'weighted support');let r=solve(rows,rhs);ck(!!r,'unique Hermite');return r}
function pair(n,p,t,rep){
 let us=Array.from({length:n+3},(_,j)=>q(2+j*(rep+1)+(j*j+rep*j)%3)); // use monotonically increasing rational grid below
 us=Array.from({length:n+3},(_,j)=>q(2+3*j+rep*j+(j*j+rep*j)%3));
 let A=E(us[0]),B=E(us[n+2]),f=us.map(u=>feat(u,p,n)),v=solve(f[0].map((_,i)=>f.slice(0,n+2).map(r=>r[i])),f[n+2].map(x=>x.neg())).concat(q(1));
 ck(v.every((w,i)=>w.cmp(0)===(i%2===n%2?1:-1)),'alternating kernel');
 let upperN=us.filter((_,i)=>i%2===0),lowerN=us.filter((_,i)=>i%2!==0),upperW=v.filter((_,i)=>i%2===0).map(w=>n%2?w.neg():w),lowerW=v.filter((_,i)=>i%2!==0).map(w=>n%2?w:w.neg()),mass=sum(upperW);
 upperW=upperW.map(w=>w.div(mass));lowerW=lowerW.map(w=>w.div(mass));
 ck([...upperW,...lowerW].every(w=>w.cmp(0)>0),'positive weights');
 let mm=mom(upperN,upperW,p,n);ck(mm.every((w,i)=>eq(w,mom(lowerN,lowerW,p,n)[i]))&&eq(mm[0],1),'same augmented moments');
 let hi=avg(upperN,upperW,t),lo=avg(lowerN,lowerW,t);ck(lo.cmp(hi)<0,'strict interval');
 let ih=interp(upperN,A,B,p,t,n),il=interp(lowerN,A,B,p,t,n);ck(eq(dot(ih,mm),hi)&&eq(dot(il,mm),lo),'integrated Hermite');
 let rb=null;if(p===2&&t===4){let lower=rule(n,mm,A,B,false),upper=rule(n,mm,A,B,true);for(let [rr,ns,I,y] of [[lower,lowerN,il,lo],[upper,upperN,ih,hi]]){ck(eq(rr.y,y),'closed value');ck(rr.I.every((c,j)=>eq(c,I[j])),'coefficient identity');for(let u of ns){ck(eq(evalP(rr.L,E(u)),0),'node polynomial')}}rb={lower,upper};count.reciprocalPairs++}
 let residuals=[];for(let j=0;j<=48;j++){let u=us[0].add(us[n+2].sub(us[0]).mul(q(j).div(48))),rL=K(u,t).sub(dot(il,feat(u,p,n))),rH=K(u,t).sub(dot(ih,feat(u,p,n)));
 ck(rL.cmp(0)===(lowerN.some(v=>eq(u,v))?0:1),'lower sign');ck(rH.cmp(0)===(upperN.some(v=>eq(u,v))?0:-1),'upper sign');count.residual+=2;
 if(rb){ck(eq(rL,evalP(rb.lower.C,E(u)).div(E(u).pow(2)))&&eq(rH,evalP(rb.upper.C,E(u)).div(E(u).pow(2))),'factored signs');count.factor+=2}residuals.push({u,rL,rH})}
 let mixtures=[];for(let j=0;j<=8;j++){let a=q(j).div(8),nodes=lowerN.concat(upperN),w=lowerW.map(w=>w.mul(q(1).sub(a))).concat(upperW.map(w=>w.mul(a))),y=avg(nodes,w,t);ck(mom(nodes,w,p,n).every((x,i)=>eq(x,mm[i])),'mixture same moment');ck(eq(y,lo.mul(q(1).sub(a)).add(hi.mul(a))),'mixture y');mixtures.push({a,y});count.mixtures++}
 groups.push({n,p,t,rep,A,B,mm,lowerN,lowerW,upperN,upperW,lo,hi,il,ih,rb,residuals,mixtures});count.groups++;
}
for(let n=1;n<=8;n++)for(let rep=0;rep<3;rep++)for(let [p,t] of [[1,3],[2,4],[1,4],[3,5]])pair(n,p,t,rep);
for(let n=1;n<=10;n++)for(let rep=0;rep<12;rep++){
 let A=q(1),B=q(3*n+15),nodes=Array.from({length:n+4},(_,j)=>q(2+2*j+(rep+j)%2)),w=nodes.map((_,j)=>q(1+(j*j+rep*j+rep)%13)),mass=sum(w);w=w.map(v=>v.div(mass));
 let mm=Array.from({length:n+1},(_,i)=>dot(nodes.map(z=>z.pow(i)),w)).concat(dot(nodes.map(z=>z.pow(-1)),w)),actual=dot(nodes.map(z=>z.pow(-2)),w),lower=rule(n,mm,A,B,false),upper=rule(n,mm,A,B,true);ck(lower.y.cmp(actual)<0&&actual.cmp(upper.y)<0,'strict arbitrary fixture');
 let residuals=[];for(let j=0;j<=24;j++){let z=A.add(B.sub(A).mul(q(j).div(24))),rL=evalP(lower.C,z).div(z.pow(2)),rH=evalP(upper.C,z).div(z.pow(2));
 ck(rL.cmp(0)>=0&&rH.cmp(0)<=0,'arbitrary sign');ck(eq(rL,z.pow(-2).sub(dot(lower.I,Array.from({length:n+1},(_,i)=>z.pow(i)).concat(z.pow(-1)))))&&eq(rH,z.pow(-2).sub(dot(upper.I,Array.from({length:n+1},(_,i)=>z.pow(i)).concat(z.pow(-1))))),'independent coefficient evaluation');count.factor+=2;residuals.push({z,rL,rH})}
 arbitrary.push({n,rep,A,B,nodes,w,mm,actual,lower,upper,residuals});count.arbitrary++;
}
const result={run:615,domain:"conditional positive measures; no observation",count,groups:process.argv.includes("--full")?groups:[...groups.slice(0,2),groups.find(g=>g.n===8&&g.p===2)].map(({residuals,mixtures,...rest})=>rest),arbitrary:process.argv.includes("--full")?arbitrary:[(({residuals,...rest})=>rest)(arbitrary[arbitrary.length-1])]};
console.log(JSON.stringify(result));

