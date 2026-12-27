const full=process.argv.includes("--full");
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a;}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let h=gcd(n,d);this.n=n/h;this.d=d/h}
add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
sub(b){return new Q(this.n*b.d-b.n*this.d,this.d*b.d)}
mul(b){return new Q(this.n*b.n,this.d*b.d)}
div(b){return new Q(this.n*b.d,this.d*b.n)}
cmp(b){let a=this.n*b.d-b.n*this.d;return a<0n?-1:a>0n?1:0}
toString(){return this.d===1n?String(this.n):this.n+"/"+this.d}
toJSON(){return this.toString()}}
const q=(n,d=1)=>new Q(n,d), zero=q(0), one=q(1);
function ok(x){if(!x)throw Error("failed")}
function eq(a,b){return a.cmp(b)===0}
function z(g,m,A,B){return m.mul(g.add(A)).div(g.add(B))}
function line(p,r){return r[1].sub(p[1]).div(r[0].sub(p[0]))}
function valid(m,B,K){return m.cmp(zero)>0&&B.cmp(zero)>=0&&K.cmp(zero)>0&&K.cmp(m.mul(B))>=0}
function fit(rows){
 const [p,r,s]=rows,[g1,z1]=p,[g2,z2]=r,[g3,z3]=s;
 if(eq(z1,z2)&&eq(z2,z3))return z1.cmp(zero)>0?{kind:"Newtonian",m:z1}:null;
 const d=line(p,r),e=line(r,s);if(d.cmp(zero)>=0||e.cmp(zero)>=0||d.cmp(e)>=0)return null;
 const B=e.mul(g3).sub(d.mul(g1)).div(d.sub(e));
 const m=z1.add(d.mul(g2.add(B))),N=zero.sub(d.mul(g1.add(B)).mul(g2.add(B))),K=m.mul(B).add(N);
 return valid(m,B,K)?{kind:"unique",m,B,K,A:K.div(m)}:null;
}
function det(a){return a[0][0].mul(a[1][1].mul(a[2][2]).sub(a[1][2].mul(a[2][1]))).sub(a[0][1].mul(a[1][0].mul(a[2][2]).sub(a[1][2].mul(a[2][0])))).add(a[0][2].mul(a[1][0].mul(a[2][1]).sub(a[1][1].mul(a[2][0]))))}
function independent(rows){
 const matrix=rows.map(([g,z])=>[g,zero.sub(z),one]), rhs=rows.map(([g,z])=>g.mul(z)),D=det(matrix);
 if(eq(D,zero)){if(rows.every(r=>eq(r[1],rows[0][1]))&&rows[0][1].cmp(zero)>0)return {kind:"Newtonian",m:rows[0][1]};return null}
 const [m,B,K]=[0,1,2].map(j=>det(matrix.map((r,i)=>r.map((v,k)=>k===j?rhs[i]:v))).div(D));
 return valid(m,B,K)?{kind:"unique",m,B,K,A:K.div(m)}:null;
}
function known(p,r,A){const [g,u]=p,[h,v]=r;
 const den=u.mul(h.add(A)).sub(v.mul(g.add(A)));
 if(eq(den,zero))return null;
 const B=v.mul(h).mul(g.add(A)).sub(u.mul(g).mul(h.add(A))).div(den);
 const m=u.mul(g.add(B)).div(g.add(A));
 return valid(m,B,m.mul(A))?{m,B}:null}
function pair(p,r){const [g,u]=p,[h,v]=r;
 if(eq(u,v))return {kind:"Newtonian",m:u};
 if(u.cmp(v)<0)return null;
 const d=line(p,r),end=u.div(zero.sub(d)).sub(h);
 return end.cmp(zero)>0?{kind:"range",d,end}:null}
function fromPair(p,r,B){const f=pair(p,r),[g,u]=p,[h]=r,d=f.d,m=u.add(d.mul(h.add(B))),N=zero.sub(d.mul(g.add(B)).mul(h.add(B)));return {m,B,N,A:m.cmp(zero)>0?B.add(N.div(m)):null}}
function pred(p,r,B,x){const d=line(p,r);return p[1].add(d.mul(x.sub(p[0])).mul(r[0].add(B)).div(x.add(B)))}
function forecast(p,r,B,R2){const {m,N}=fromPair(p,r,B);let a=R2,b=R2*Number(B.n)/Number(B.d)-Number(m.n)/Number(m.d),c=-(Number(m.n)/Number(m.d)*Number(B.n)/Number(B.d)+Number(N.n)/Number(N.d));return 2*(-c)/(b+Math.sqrt(b*b-4*a*c))}
const counts={generated:0,known:0,cramer:0,fourth:0,corrupt:0,arbitrary:0,accepted:0,newtonian:0,pairReject:0,pairSamples:0,thirdBand:0,fixedRadius:0,nearNewtonian:0};
const records=full?[]:null;
const gs=[q(1,5),q(1,2),q(1),q(2),q(5),q(9)], masses=[q(1,3),q(1),q(3),q(8)],As=[q(1,4),q(1),q(4),q(10)],ratios=[q(0),q(1,100),q(1,4),q(1,2),q(9,10),q(1)];
for(const m of masses)for(const A of As)for(const b of ratios){
 const B=A.mul(b),all=gs.map(g=>[g,z(g,m,A,B)]);
 for(let i=0;i<gs.length;i++)for(let j=i+1;j<gs.length;j++){
  const f=known(all[i],all[j],A);ok(f&&eq(f.m,m)&&eq(f.B,B));counts.known++;
  for(let k=j+1;k<gs.length;k++){
   const rs=[all[i],all[j],all[k]],f=fit(rs),c=independent(rs);counts.generated++;counts.cramer++;
   ok(JSON.stringify(f)===JSON.stringify(c));ok(f&&eq(f.m,m));if(eq(b,one))ok(f.kind==="Newtonian");else ok(eq(f.A,A)&&eq(f.B,B));
   let held=[];for(let l=0;l<gs.length;l++)if(l!==i&&l!==j&&l!==k){
    const [g,y]=all[l],v=f.kind==="Newtonian"?f.m:z(g,f.m,f.A,f.B);
    ok(eq(v,y));counts.fourth++;const shifted=y.add(q(1,1000));ok(!eq(v,shifted));counts.corrupt++;if(full)held.push([g,y,shifted])
   }
   if(full)records.push(["generated",rs,f,held]);
  }
 }
}
const levels=Array.from({length:10},(_,i)=>q(i+1,2));
for(let a=0;a<gs.length;a++)for(let b=a+1;b<gs.length;b++)for(let c=b+1;c<gs.length;c++)for(const y1 of levels)for(const y2 of levels)for(const y3 of levels){
 const rows=[[gs[a],y1],[gs[b],y2],[gs[c],y3]],f=fit(rows),h=independent(rows);counts.arbitrary++;counts.cramer++;ok(JSON.stringify(f)===JSON.stringify(h));
 const p=pair(rows[0],rows[1]);if(!p){counts.pairReject++;ok(!f)}
 else if(p.kind==="Newtonian")ok(Boolean(f)===eq(y1,y3));
 else{
  const lo=pred(rows[0],rows[1],p.end,gs[c]),hi=pred(rows[0],rows[1],zero,gs[c]);
  // Outside both anchor accelerations, prediction strictly decreases with B.
  ok(lo.cmp(hi)<0);ok(Boolean(f)===(y3.cmp(lo)>0&&y3.cmp(hi)<=0));counts.thirdBand++;
 }
 if(f){counts.accepted++;if(f.kind==="Newtonian")counts.newtonian++;else ok(rows.every(([g,y])=>eq(z(g,f.m,f.A,f.B),y)))}
 if(full)records.push(["arbitrary",rows,f]);
}
for(let i=0;i<gs.length;i++)for(let j=i+1;j<gs.length;j++)for(const u of levels)for(const v of levels){
 const p=[gs[i],u],r=[gs[j],v],f=pair(p,r);if(!f||f.kind!=="range")continue;
 const targets=[gs[i].div(q(2)),gs[i].add(gs[j]).div(q(2)),gs[j].mul(q(2))];
 for(const x of targets){
  const end0=pred(p,r,zero,x),end1=pred(p,r,f.end,x);
  for(let t=0;t<10;t++){
   const B=f.end.mul(q(t,10)),w=fromPair(p,r,B),y=z(x,w.m,w.A,B),yp=pred(p,r,B,x);ok(eq(y,yp));ok(y.cmp(end0)*y.cmp(end1)<=0);ok(eq(z(p[0],w.m,w.A,B),u)&&eq(z(r[0],w.m,w.A,B),v));counts.pairSamples++;if(full)records.push(["pair",p,r,x,B,y,end0,end1]);
  }
  const R2=Number(x.n)/Number(x.d); // arbitrary positive radius squared
  const Bs=[zero,f.end.div(q(2)),f.end];const actual=Bs.map(B=>forecast(p,r,B,R2));
  const num=w=>Number(w.n)/Number(w.d);for(let t=0;t<3;t++){const {m,N}=fromPair(p,r,Bs[t]);const g=actual[t],predZ=num(m)+num(N)/(g+num(Bs[t]));ok(Math.abs(g*R2-predZ)<=1e-8*Math.max(1,predZ));}if(full)records.push(["fixed-radius",p,r,R2,Bs,actual]);
  ok(actual.every(v=>Number.isFinite(v)&&v>0));ok((actual[1]-actual[0])*(actual[1]-actual[2])<=1e-10);counts.fixedRadius++;
 }
}
const conditioning=[];
for(const epsilon of [q(1,10),q(1,100),q(1,1000),q(1,10000),q(1,100000),q(1,1000000)]){
 const m=q(1),A=q(1),B=A.sub(epsilon),rows=[q(1),q(2),q(3)].map(g=>[g,z(g,m,A,B)]),d=line(rows[0],rows[1]),e=line(rows[1],rows[2]),curv=e.sub(d);
 const pert=rows.map(r=>r.slice());pert[2][1]=pert[2][1].add(curv.div(q(2)));
 const f=fit(pert);counts.nearNewtonian++;const gentle=rows.map(r=>r.slice());gentle[2][1]=gentle[2][1].add(curv.div(q(10)));const w=fit(gentle);ok(w&&eq(w.B,B.add(q(3)).mul(q(10,11)).sub(q(3))));conditioning.push({epsilon,B,curvature:curv,thirdPerturbation:curv.div(q(2)),changedFit:f,smallerPerturbation:curv.div(q(10)),validChangedFit:w});
}
const p=[q(1),q(4)],r=[q(2),q(3)],f=pair(p,r),example={p,r,Bmax:f.end,targets:[q(1,2),q(3,2),q(4)].map(x=>({g:x,atZero:pred(p,r,zero,x),atLimit:pred(p,r,f.end,x)})),fitMiddle:fromPair(p,r,f.end.div(q(2)))};
const result={counts,example,conditioning};if(full)result.records=records;console.log(JSON.stringify(result));
