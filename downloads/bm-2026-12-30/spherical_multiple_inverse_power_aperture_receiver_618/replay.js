// Run 618. Node.js; exact rational arithmetic; --full emits every fixture and result.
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



let count={assertions:0,groups:0,reciprocalPairs:0,residual:0,mixtures:0,arbitrary:0,factor:0,orthogonality:0,nonStrict:0},groups=[],arbitrary=[];
function ck(a,m){count.assertions++;if(!a)throw Error(m)}
function solve(A,b){let n=b.length,M=A.map((r,i)=>r.map(q).concat(q(b[i])));for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],0))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>x.div(v));for(let i=0;i<n;i++)if(i!==j&&!eq(M[i][j],0)){let f=M[i][j];M[i]=M[i].map((x,k)=>x.sub(f.mul(M[j][k])))}}return M.map(r=>r[n])}


const E=u=>u.pow(2),K=(u,p)=>u.pow(-p),Kd=(u,p)=>q(-p).div(2).mul(K(u,p)).div(E(u));
const feat=(u,ps,n)=>Array.from({length:n+1},(_,j)=>E(u).pow(j)).concat(ps.map(p=>K(u,p)));
const der=(u,ps,n)=>Array.from({length:n+1},(_,j)=>j?E(u).pow(j-1).mul(j):q(0)).concat(ps.map(p=>Kd(u,p)));
const mom=(nodes,w,ps,n)=>feat(nodes[0],ps,n).map((_,j)=>dot(nodes.map(u=>feat(u,ps,n)[j]),w));
const avg=(nodes,w,p)=>dot(nodes.map(u=>K(u,p)),w);
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(q(0));a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]=c[i+j].add(v.mul(w))));return c};
const evalP=(p,z)=>p.reduceRight((v,c)=>v.mul(z).add(c),q(0));
function endpoints(J,upper,A,B){return J%2?upper?[A]:[B]:upper?[A,B]:[]}
function rule(n,r,mm,A,B,upper){
 let J=n+r,X=mm[J-1],N=Array.from({length:J},(_,j)=>{let k=j-r+1;return (k>=0?mm[k]:mm[n-k]).div(X)}),ends=endpoints(J,upper,A,B),k=(J-ends.length)/2;
 ck(eq(N[0],1),"tilt normalized");
 let W=ends.reduce((v,e)=>mul(v,[e.neg(),q(1)]),[q(1)]),sgn=evalP(W,A.add(B).div(2)).cmp(0)<0?-1:1,Wpos=W.map(v=>v.mul(sgn));
 let H=j=>dot(Wpos,N.slice(j,j+Wpos.length)),G=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>H(i+j)));
 let Piv=G.map(row=>row.slice());for(let i=0;i<k;i++){ck(Piv[i][i].cmp(0)>0,"Gram pivot");for(let j=i+1;j<k;j++){let f=Piv[j][i].div(Piv[i][i]);for(let l=i;l<k;l++)Piv[j][l]=Piv[j][l].sub(f.mul(Piv[i][l]))}}
 let P=solve(G,Array.from({length:k},(_,i)=>H(i+k).neg())).concat(q(1));
 for(let j=0;j<k;j++){ck(eq(dot(P,Array.from({length:k+1},(_,i)=>H(i+j))),0),"orthogonality");count.orthogonality++}
 let L=mul(P,W),F=mul(W,mul(P,P));ck(!eq(L[0],0)&&!eq(F[0],0),"nonzero constants");
 let y=X.mul(dot(L.slice(1),N.slice(0,L.length-1))).neg().div(L[0]),C=F.map(v=>v.div(F[0]));
 let I=Array.from({length:n+1},(_,j)=>C[j+r].neg()).concat(Array.from({length:r-1},(_,j)=>C[r-j-1].neg()));
 ck(eq(dot(I,mm),y),"integrated coefficient certificate");
 return {ends,k,N,W,P,L,F,C,I,y};
}
function interp(nodes,A,B,ps,t,n){let rows=[],rhs=[];for(let u of nodes){rows.push(feat(u,ps,n));rhs.push(K(u,t));if(!eq(E(u),A)&&!eq(E(u),B)){rows.push(der(u,ps,n));rhs.push(Kd(u,t))}}ck(rows.length===n+ps.length+1,"weighted support");let r=solve(rows,rhs);ck(!!r,"unique Hermite");return r}
function pair(n,r,powers,rep){
 let J=n+r,ps=powers.slice(0,-1),t=powers[r-1],us=Array.from({length:J+1},(_,j)=>q(2+3*j+rep*j+(j*j+rep*j)%3)),A=E(us[0]),B=E(us[J]),f=us.map(u=>feat(u,ps,n)),v=solve(f[0].map((_,i)=>f.slice(0,J).map(row=>row[i])),f[J].map(x=>x.neg())).concat(q(1));
 ck(v.every((w,i)=>w.cmp(0)===(i%2===J%2?1:-1)),"alternating kernel");
 let upperN=us.filter((_,i)=>i%2===0),lowerN=us.filter((_,i)=>i%2!==0),upperW=v.filter((_,i)=>i%2===0).map(w=>J%2?w.neg():w),lowerW=v.filter((_,i)=>i%2!==0).map(w=>J%2?w:w.neg()),mass=sum(upperW);
 upperW=upperW.map(w=>w.div(mass));lowerW=lowerW.map(w=>w.div(mass));ck([...upperW,...lowerW].every(w=>w.cmp(0)>0),"positive weights");
 let mm=mom(upperN,upperW,ps,n);ck(mm.every((w,i)=>eq(w,mom(lowerN,lowerW,ps,n)[i]))&&eq(mm[0],1),"shared known moments");
 let hi=avg(upperN,upperW,t),lo=avg(lowerN,lowerW,t);ck(lo.cmp(hi)<0,"positive slice");
 let ih=interp(upperN,A,B,ps,t,n),il=interp(lowerN,A,B,ps,t,n);ck(eq(dot(ih,mm),hi)&&eq(dot(il,mm),lo),"integrated Hermite");
 let rb=null;if(powers.every((p,i)=>p===2*(i+1))){let lower=rule(n,r,mm,A,B,false),upper=rule(n,r,mm,A,B,true);for(let [rr,ns,I,y] of [[lower,lowerN,il,lo],[upper,upperN,ih,hi]]){ck(eq(rr.y,y)&&rr.I.every((c,j)=>eq(c,I[j])),"closed value and coefficient identity");for(let u of ns)ck(eq(evalP(rr.L,E(u)),0),"node polynomial")}rb={lower,upper};count.reciprocalPairs++}
 let residuals=[];for(let j=0;j<=32;j++){let u=us[0].add(us[J].sub(us[0]).mul(q(j).div(32))),rl=K(u,t).sub(dot(il,feat(u,ps,n))),rh=K(u,t).sub(dot(ih,feat(u,ps,n)));
 ck(rl.cmp(0)===(lowerN.some(v=>eq(u,v))?0:1),"lower residual");ck(rh.cmp(0)===(upperN.some(v=>eq(u,v))?0:-1),"upper residual");count.residual+=2;
 if(rb){ck(eq(rl,evalP(rb.lower.C,E(u)).div(E(u).pow(r)))&&eq(rh,evalP(rb.upper.C,E(u)).div(E(u).pow(r))),"factored identity");count.factor+=2}residuals.push({u,rl,rh})}
 let mixtures=[];for(let j=0;j<=6;j++){let a=q(j).div(6),nodes=lowerN.concat(upperN),w=lowerW.map(w=>w.mul(q(1).sub(a))).concat(upperW.map(w=>w.mul(a))),y=avg(nodes,w,t);ck(mom(nodes,w,ps,n).every((x,i)=>eq(x,mm[i])),"mixture moments");ck(eq(y,lo.mul(q(1).sub(a)).add(hi.mul(a))),"mixture y");mixtures.push({a,y});count.mixtures++}
 groups.push({n,r,powers,rep,A,B,mm,lowerN,lowerW,upperN,upperW,lo,hi,il,ih,rb,residuals,mixtures});count.groups++;
}
for(let n=1;n<=6;n++)for(let r=2;r<=6;r++)for(let rep=0;rep<2;rep++)for(let powers of [Array.from({length:r},(_,i)=>2*(i+1)),Array.from({length:r},(_,i)=>2*i+1),Array.from({length:r},(_,i)=>1+i*i)])pair(n,r,powers,rep);
const zfeat=(z,n,r)=>Array.from({length:n+1},(_,i)=>z.pow(i)).concat(Array.from({length:r-1},(_,i)=>z.pow(-i-1)));
for(let n=1;n<=6;n++)for(let r=2;r<=6;r++)for(let rep=0;rep<6;rep++){
 let J=n+r,A=q(1),B=q(3*J+15),nodes=Array.from({length:J+3},(_,j)=>q(2+2*j+(rep+j)%2)),w=nodes.map((_,j)=>q(1+(j*j+rep*j+rep)%13)),mass=sum(w);w=w.map(v=>v.div(mass));
 let mm=zfeat(nodes[0],n,r).map((_,i)=>dot(nodes.map(z=>zfeat(z,n,r)[i]),w)),actual=dot(nodes.map(z=>z.pow(-r)),w),lower=rule(n,r,mm,A,B,false),upper=rule(n,r,mm,A,B,true);ck(lower.y.cmp(actual)<0&&actual.cmp(upper.y)<0,"strict arbitrary fixture");
 let residuals=[];for(let j=0;j<=20;j++){let z=A.add(B.sub(A).mul(q(j).div(20))),rl=evalP(lower.C,z).div(z.pow(r)),rh=evalP(upper.C,z).div(z.pow(r));ck(rl.cmp(0)>=0&&rh.cmp(0)<=0,"arbitrary signs");
 ck(eq(rl,z.pow(-r).sub(dot(lower.I,zfeat(z,n,r))))&&eq(rh,z.pow(-r).sub(dot(upper.I,zfeat(z,n,r)))),"independent coefficient evaluation");count.factor+=2;residuals.push({z,rl,rh})}
 arbitrary.push({n,r,rep,A,B,nodes,w,mm,actual,lower,upper,residuals});count.arbitrary++;
}
// Common support gives a non-strict chord on the upper graph when all previous readings vary.
let chord=[],nodes=[q(1),q(2),q(3)],fake=false;
for(let j=0;j<=8;j++){let a=new Q(1,4).add(new Q(j,96)),w=[a,q(1).sub(a.mul(2)),a],mm=zfeat(nodes[0],1,3).map((_,i)=>dot(nodes.map(z=>zfeat(z,1,3)[i]),w)),actual=dot(nodes.map(z=>z.pow(-3)),w),upper=rule(1,3,mm,q(1),q(3),true);
 ck(eq(mm[1],2)&&eq(actual,upper.y),"fixed mean and upper chord");ck(eq(evalP(upper.P,q(2)),0),"same interior node");if(j>0)ck(upper.I.every((v,i)=>eq(v,chord[0].upper.I[i])),"same supporting graph");chord.push({a,w,mm,actual,upper});count.nonStrict++}
for(let j=0;j<=8;j++){let t=new Q(j,8);ck(chord[j].mm.every((v,i)=>eq(v,chord[0].mm[i].mul(q(1).sub(t)).add(chord[8].mm[i].mul(t)))),"chord known inputs");ck(eq(chord[j].actual,chord[0].actual.mul(q(1).sub(t)).add(chord[8].actual.mul(t))),"non-strict upper chord")}
const full=process.argv.includes("--full");console.log(JSON.stringify({run:618,domain:"conditional positive measures; no observed physical data",count,groups:full?groups:[groups[0],groups[1],groups.find(g=>g.n===1&&g.r===3)].map(({residuals,mixtures,...rest})=>rest),arbitrary:full?arbitrary:[(({residuals,...rest})=>rest)(arbitrary[0])],chord:full?chord:[chord[0],chord[4],chord[8]]}));

