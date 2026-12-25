"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
function ok(x,m){if(!x)throw Error(m);}
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a);}
class F{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);ok(d!==0n,"den");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
add(b){return new F(this.n*b.d+b.n*this.d,this.d*b.d);}sub(b){return new F(this.n*b.d-b.n*this.d,this.d*b.d);}mul(b){return new F(this.n*b.n,this.d*b.d);}div(b){return new F(this.n*b.d,this.d*b.n);}neg(){return new F(-this.n,this.d);}eq(b){return this.n===b.n&&this.d===b.d;}str(){return this.n+"/"+this.d;}}
const f=x=>new F(x),Z=f(0),O=f(1);
function pow(a,j){return new F(a.n**BigInt(j),a.d**BigInt(j));}
function fact(n){let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a;}
const kernel=(a,t)=>O.div(pow(O.sub(a.mul(t)),2));
const derivative=(a,t,j)=>f(fact(j+1)).mul(pow(a,j)).div(pow(O.sub(a.mul(t)),j+2));
function det(A){let a=A.map(r=>r.slice()),v=O;for(let i=0;i<a.length;i++){let j=i;while(j<a.length&&!a[j][i].n)j++;if(j===a.length)return Z;if(j!==i){[a[i],a[j]]=[a[j],a[i]];v=v.neg();}
 let p=a[i][i];v=v.mul(p);for(let k=i+1;k<a.length;k++){let m=a[k][i].div(p);for(let l=i+1;l<a.length;l++)a[k][l]=a[k][l].sub(m.mul(a[i][l]));a[k][i]=Z;}}
 return v;}
function solve(A,b){let a=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!a[j][i].n)j++;ok(j<n,"singular");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(x=>x.div(p));for(let k=0;k<n;k++)if(k!==i){let q=a[k][i];a[k]=a[k].map((x,l)=>x.sub(q.mul(a[i][l])));}}return a.map(r=>r[n]);}
const evalH=(p,m,t)=>p.reduce((a,x,i)=>a.add(m[i].mul(kernel(x,t))),Z);
let seed=3992026;const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(seed/4294967296*n));
let counts={wronskians:0,wronskianFactors:0,positiveMinors:0,sharpPairs:0,knownMassPairs:0,positiveMasses:0,matchedReadings:0,massChecks:0,heldOutChecks:0,dictionaryCases:0,dictionarySubsets:0,dictionaryPositiveCandidates:0,dictionaryReadingChecks:0};
function checkWronskian(p,t){for(let n=1;n<=p.length;n++){let a=p.slice(0,n),v=det(Array.from({length:n},(_,j)=>a.map(x=>derivative(x,t,j)))),b=O;
 for(let j=0;j<n;j++)b=b.mul(f(fact(j+1))).mul(kernel(a[j],t));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b=b.mul(a[j].div(O.sub(a[j].mul(t))).sub(a[i].div(O.sub(a[i].mul(t)))));
 ok(v.n>0n&&v.eq(b),"Wronskian");counts.wronskians++;counts.wronskianFactors++;}}
const mat=(p,T)=>T.map(t=>p.map(a=>kernel(a,t)));
function sharp(p,T,known){let K=p.length/2,rows=known?[Z,...T]:T;ok(rows.length===p.length-1,"row count");
 let A=mat(p,rows),r=p.map((_,j)=>{let z=det(A.map(row=>row.filter((_,i)=>i!==j)));ok(z.n>0n,"positive minor");counts.positiveMinors++;return j%2?z.neg():z;});
 // Integer scale for compact, exact positive masses.
 let l=r.reduce((a,x)=>a*x.d/gcd(a,x.d),1n),ints=r.map(x=>x.n*(l/x.d)),g=ints.reduce((a,x)=>gcd(a,x),0n);r=ints.map(x=>f(x/g));
 let P=[],M=[],Q=[],N=[];for(let i=0;i<p.length;i++){if(r[i].n>0n){P.push(p[i]);M.push(r[i]);}else{Q.push(p[i]);N.push(r[i].neg());}counts.positiveMasses++;}
 ok(P.length===K&&Q.length===K,"alternating sign");for(const t of T){ok(evalH(P,M,t).eq(evalH(Q,N,t)),"same field");counts.matchedReadings++;}
 let ma=evalH(P,M,Z),mb=evalH(Q,N,Z);ok(known===ma.eq(mb),"mass boundary");counts.massChecks++;
 let off=new F(1n,BigInt(100+p.length)),gap=evalH(P,M,off).sub(evalH(Q,N,off));ok(gap.n!==0n,"distinct field");counts.heldOutChecks++;counts.sharpPairs++;if(known)counts.knownMassPairs++;
 return {K,known,p:p.map(x=>x.str()),readings:T.map(t=>({t:t.str(),H:evalH(P,M,t).str()})),A:P.map((x,i)=>[x.str(),M[i].str()]),B:Q.map((x,i)=>[x.str(),N[i].str()]),massA:ma.str(),massB:mb.str(),heldOut:{t:off.str(),normalizedGap:gap.str()}};}
function positions(n){let x=1+rnd(3),p=[];for(let i=0;i<n;i++){x+=1+rnd(3);p.push(new F(x,2));}return p;}
function times(p,n){let base=Number(p[p.length-1].n/p[p.length-1].d)+2,x=base;let T=[];for(let i=0;i<n;i++){x+=1+rnd(5);T.push(new F(1,x));}return T.reverse();}
function dictionary(p,K,trueIds,m,T,known){let P=trueIds.map(i=>p[i]),rows=known?[Z,...T]:T,observed=rows.map(t=>evalH(P,m,t)),hits=[];
 for(let mask=1;mask<(1<<p.length);mask++){let ids=p.map((_,i)=>i).filter(i=>mask>>i&1);if(ids.length>K)continue;counts.dictionarySubsets++;
 let q=ids.map(i=>p[i]),A=mat(q,rows.slice(0,q.length)),v=solve(A,observed.slice(0,q.length));if(v.some(x=>x.n<=0n))continue;counts.dictionaryPositiveCandidates++;
 let pass=true;for(let i=0;i<rows.length;i++){counts.dictionaryReadingChecks++;if(!evalH(q,v,rows[i]).eq(observed[i])){pass=false;break;}}if(pass)hits.push({ids,v});}
 ok(hits.length===1,"unique dictionary health");ok(hits[0].ids.join(",")===trueIds.join(",")&&hits[0].v.every((x,i)=>x.eq(m[i])),"recovered source");counts.dictionaryCases++;
 return {p:p.map(x=>x.str()),K,trueIds,m:m.map(x=>x.str()),known,rows:rows.map((t,i)=>[t.str(),observed[i].str()]),verified:hits[0].ids};}
let led=[],dict=[];
for(let K=1;K<=5;K++)for(let i=0;i<36;i++){let p=positions(2*K);let u=times(p,1)[0];checkWronskian(p,u);checkWronskian(p,Z);
 for(let known of [false,true])led.push(sharp(p,times(p,2*K-(known?2:1)),known));}
for(let j=0;j<180;j++){let K=1+rnd(3),p=positions(5+rnd(4)),k=1+rnd(K),ids=[];while(ids.length<k){let z=rnd(p.length);if(!ids.includes(z))ids.push(z);}ids.sort((a,b)=>a-b);let m=ids.map(()=>new F(1+rnd(9),1+rnd(5)));
 for(let known of [false,true])dict.push(dictionary(p,K,ids,m,times(p,2*K-(known?1:0)),known));}
let worked=sharp([f(1),f(2),f(3),f(4)],[new F(1,10),new F(1,8)],true);
let result={run:399,counts,worked,scope:"Exact exterior axial Newtonian force from at most K positive collinear point sources; known side and source interval; no noise or arbitrary three-dimensional source claim. Dictionary recovery tests use finite predefined candidate sites."};
if(full){result.counterexamples=led;result.dictionary=dict;}
console.log(JSON.stringify(result,null,2));
