"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=3982026;const rnd=n=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0,Math.floor(seed/4294967296*n));
function ok(x,m){if(!x)throw Error(m);}
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a);}
class F{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);ok(d!==0n,"denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(b){return new F(this.n*b.d+b.n*this.d,this.d*b.d);} sub(b){return new F(this.n*b.d-b.n*this.d,this.d*b.d);} mul(b){return new F(this.n*b.n,this.d*b.d);} div(b){return new F(this.n*b.d,this.d*b.n);} neg(){return new F(-this.n,this.d);} eq(b){return this.n===b.n&&this.d===b.d;} str(){return this.n+"/"+this.d;}}
const f=x=>new F(x),Z=f(0),O=f(1),zero=n=>Array(n).fill(Z);
function pow(x,n){return new F(x.n**BigInt(n),x.d**BigInt(n));}
function choose(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
function basis(l,j,x){return l<j?Z:f(choose(l,j)).mul(pow(x,l-j));}
function polyMul(A,B){let C=zero(A.length+B.length-1);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=C[i+j].add(A[i].mul(B[j]));return C;}
function polyAdd(A,B){return Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||Z).add(B[i]||Z));}
function polyEval(A,x){return A.reduceRight((a,b)=>a.mul(x).add(b),Z);}
function productRoots(A){return A.reduce((p,x)=>polyMul(p,[x.neg(),O]),[O]);}
function truePQ(p,m){let Q=productRoots(p),P=zero(p.length);for(let i=0;i<p.length;i++)P=polyAdd(P,productRoots(p.filter((_,j)=>j!==i)).map(x=>x.mul(m[i])));return [P,Q];}
function jets(p,m,x,h){return Array.from({length:h},(_,j)=>p.reduce((s,a,i)=>s.add(m[i].mul(f(j%2?-1:1)).div(pow(x.sub(a),j+1))),Z));}
let counts={recoveries:0,knownMassRecoveries:0,strictlyFewerSources:0,equations:0,pivots:0,eliminations:0,crossCoefficients:0,heldOutJets:0,sharpnessPairs:0,knownMassPairs:0,matchingJets:0,positiveMasses:0,massChecks:0};
function linear(A,n){let row=0,piv=[];for(let j=0;j<n;j++){let i=row;while(i<A.length&&!A[i][j].n)i++;if(i===A.length)continue;[A[row],A[i]]=[A[i],A[row]];let z=A[row][j];A[row]=A[row].map(x=>x.div(z));for(let k=0;k<A.length;k++)if(k!==row&&A[k][j].n){let w=A[k][j];A[k]=A[k].map((x,h)=>x.sub(w.mul(A[row][h])));counts.eliminations++;}piv.push(j);row++;counts.pivots++;}
 for(let i=row;i<A.length;i++)ok(!A[i][n].n,"inconsistent interpolation");let x=zero(n);for(let i=0;i<piv.length;i++)x[piv[i]]=A[i][n];return {x,rank:piv.length};}
function interpolate(K,sites,known){
 let A=[];for(const {x,y} of sites)for(let j=0;j<y.length;j++){
  let row=zero(2*K+1);for(let l=0;l<K;l++)row[l]=basis(l,j,x);
  for(let l=0;l<=K;l++){
   let a=Z;for(let t=0;t<=j;t++)a=a.add(y[t].mul(basis(l,j-t,x)));
   if(l<K)row[K+l]=a.neg();else row[2*K]=a;
  }A.push(row);}
 if(known!==null){let row=zero(2*K+1);row[K-1]=O;row[2*K]=known;A.push(row);}
 counts.equations+=A.length;
 let {x,rank}=linear(A,2*K);return {P:x.slice(0,K),Q:[...x.slice(K),O],rank};
}
function partition(total){let x=6+ rnd(4),out=[];while(total){let h=1+rnd(Math.min(3,total));out.push({x:f(x),h});total-=h;x+=1+rnd(4);}return out;}
function randomSources(k){let a=-8-rnd(10),p=[],m=[];for(let i=0;i<k;i++){a+=1+rnd(2);p.push(new F(2*a-10,2));m.push(new F(1+rnd(15),1+rnd(6)));}return {p,m};}
function recover(K,p,m,known,layout){let total=m.reduce((a,b)=>a.add(b),Z);let sites=layout.map(({x,h})=>({x,y:jets(p,m,x,h)}));let R=interpolate(K,sites,known?total:null),[P,Q]=truePQ(p,m);
 let A=polyMul(R.P,Q),B=polyMul(P,R.Q);for(let i=0;i<Math.max(A.length,B.length);i++){ok((A[i]||Z).eq(B[i]||Z),"cross polynomial");counts.crossCoefficients++;}
 // Two independent, unused observation sites verify the rational identity by direct point-source evaluation (avoid removable roots).
 let checked=0;for(let x=41;checked<2;x++){let a=f(x),q=polyEval(R.Q,a);if(!q.n)continue;ok(polyEval(R.P,a).div(q).eq(jets(p,m,a,1)[0]),"held out");counts.heldOutJets++;checked++;}
 counts.recoveries++;if(known)counts.knownMassRecoveries++;if(p.length<K)counts.strictlyFewerSources++;
 return {K,p:p.map(x=>x.str()),m:m.map(x=>x.str()),known,sites:sites.map(v=>({x:v.x.str(),y:v.y.map(x=>x.str())})),rank:R.rank,P:R.P.map(x=>x.str()),Q:R.Q.map(x=>x.str())};}
function sharp(K,known,layout){
 let p=Array.from({length:2*K},(_,i)=>new F(2*i-4*K,2)),roots=[];for(const {x,h} of layout)for(let i=0;i<h;i++)roots.push(x);
 let P=productRoots(roots),Q=productRoots(p),A=[],B=[];
 for(let i=0;i<p.length;i++){let denom=p.reduce((a,b,j)=>j===i?a:a.mul(p[i].sub(b)),O),r=polyEval(P,p[i]).div(denom);
 ok(r.n!==0n,"nonzero residue");(r.n>0n?A:B).push({p:p[i],m:r.n>0n?r:r.neg()});counts.positiveMasses++;}
 ok(A.length===K&&B.length===K,"alternating residues");
 let ap=A.map(a=>a.p),am=A.map(a=>a.m),bp=B.map(a=>a.p),bm=B.map(a=>a.m),MA=am.reduce((a,b)=>a.add(b),Z),MB=bm.reduce((a,b)=>a.add(b),Z);
 ok(known?MA.eq(MB):MA.sub(MB).eq(O),"leading coefficient");counts.massChecks++;
 if(known)counts.knownMassPairs++;
 for(const {x,h} of layout){let a=jets(ap,am,x,h),b=jets(bp,bm,x,h);for(let j=0;j<h;j++){ok(a[j].eq(b[j]),"sharp matching jets");counts.matchingJets++;}}
 let x=f(100),gap=jets(ap,am,x,1)[0].sub(jets(bp,bm,x,1)[0]);
 ok(gap.n!==0n&&gap.eq(polyEval(P,x).div(polyEval(Q,x))),"unmeasured split");
 counts.sharpnessPairs++;
 return {K,known,layout:layout.map(v=>[v.x.str(),v.h]),A:A.map(v=>[v.p.str(),v.m.str()]),B:B.map(v=>[v.p.str(),v.m.str()]),totalA:MA.str(),totalB:MB.str(),heldOutGap:gap.str()};
}
let ledger=[],counter=[];
for(let K=1;K<=5;K++)for(let j=0;j<40;j++){let k=1+rnd(K),{p,m}=randomSources(k);for(let known of [false,true]){ledger.push(recover(K,p,m,known,partition(2*K-(known?1:0))));counter.push(sharp(K,known,partition(2*K-(known?2:1))));}}
let worked=sharp(2,true,[{x:f(6),h:2}]);
let dense=Array.from({length:8},(_,i)=>f(10+2*i)),src=randomSources(4),example=recover(4,src.p,src.m,false,dense.map(x=>({x,h:1})));
let result={run:398,counts,worked,example,scope:"Newtonian collinear positive point sources on a known bounded line segment; exact potential and consecutive spatial derivative jets outside the segment; exact no-noise sparse model only."};
if(full){result.ledger=ledger;result.counterexamples=counter;}
console.log(JSON.stringify(result,null,2));
