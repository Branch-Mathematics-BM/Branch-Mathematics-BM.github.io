"use strict";
const full=process.argv.includes("--full");
const ck=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function bits(n){let b=0,t=1;while(t<n){t*=2;b++}return b}
const rho=(d,q)=>1+(d-1)%(q-1);
function makeField(p,m){
 const q=p**m,mod=x=>(x%p+p)%p;
 const digits=(n,k)=>Array.from({length:k},()=>{let r=n%p;n=Math.floor(n/p);return r});
 const enc=a=>a.reduceRight((v,d)=>v*p+mod(d),0);
 function rem(a,b){a=a.slice();for(let i=a.length-1;i>=b.length-1;i--){let lead=a[i];if(lead)for(let j=0;j<b.length;j++)a[i-b.length+1+j]=mod(a[i-b.length+1+j]-lead*b[j])}return a.slice(0,b.length-1)}
 let poly=null,trials=0,divisorTests=0;
 for(let n=0;n<q;n++){let a=[...digits(n,m),1];if(m>1&&!a[0])continue;trials++;let ok=true;for(let k=1;k<=Math.floor(m/2)&&ok;k++)for(let b=0;b<p**k;b++){divisorTests++;if(rem(a,[...digits(b,k),1]).every(x=>!x)){ok=false;break}}if(ok){poly=a;break}}
 ck(poly!==null,"irreducible");
 const coordinates=Array.from({length:q},(_,n)=>digits(n,m));
 const add=new Uint16Array(q*q),neg=new Uint16Array(q),mul=new Uint16Array(q*q);
 for(let a=0;a<q;a++){neg[a]=enc(coordinates[a].map(x=>-x));for(let b=0;b<q;b++){
  add[a*q+b]=enc(coordinates[a].map((x,i)=>x+coordinates[b][i]));
  let v=Array(2*m-1).fill(0);for(let i=0;i<m;i++)for(let j=0;j<m;j++)v[i+j]=mod(v[i+j]+coordinates[a][i]*coordinates[b][j]);
  mul[a*q+b]=enc(rem(v,poly));
 }}
 const A=(a,b)=>add[a*q+b],M=(a,b)=>mul[a*q+b],S=(a,b)=>A(a,neg[b]);
 const powers=Array.from({length:q},(_,a)=>{let ar=new Uint16Array(q);ar[0]=1;for(let d=1;d<q;d++)ar[d]=M(ar[d-1],a);return ar});
 const pow=(a,d)=>d===0?1:powers[a][rho(d,q)];
 const inv=new Uint16Array(q);
 for(let a=1;a<q;a++){inv[a]=pow(a,q-2);ck(M(a,inv[a])===1,"field inverse")}
 function rank(rows){
  let z=rows.map(r=>Array.from(r));let r=0;
  for(let c=0;c<q&&r<z.length;c++){let j=r;while(j<z.length&&!z[j][c])j++;if(j===z.length)continue;[z[r],z[j]]=[z[j],z[r]];let u=inv[z[r][c]];for(let l=c;l<q;l++)z[r][l]=M(z[r][l],u);for(let k=r+1;k<z.length;k++){let t=z[k][c];if(t)for(let l=c;l<q;l++)z[k][l]=S(z[k][l],M(t,z[r][l]))}r++}
  return r
 }
 return {p,m,q,poly,trials,divisorTests,A,M,S,pow,rank,digits,powers}
}
const stats={fields:0,irreducibilityTests:0,inverses:0,contracts:0,profileValues:0,potentialProfilePairs:0,ratioChecks:0,rankChecks:0,affineRankChecks:0,fullShiftRankChecks:0,fullShiftSeparationChecks:0,frobeniusContracts:0,frobeniusFixedChecks:0,frobeniusPairChecks:0,indicatorContracts:0,coprimeContracts:0,noncoprimeInjective:0,nativeContracts:0,nativeStates:0,nativeTransitions:0,nativeRefinementRounds:0,quotientTransitions:0,bitSavings:0};
const raw={fields:[],contracts:[],frobenius:[],native:[],fullShift:[]},examples=[];
function profileGroups(F,d,translations){let map=new Map(),ids=[];for(let x=0;x<F.q;x++){let key=translations.map(a=>F.pow(F.A(x,a),d)).join(",");if(!map.has(key))map.set(key,map.size);ids.push(map.get(key))}return {count:map.size,ids}}
function equivalentPartitions(a,b){let f=new Map(),g=new Map();for(let i=0;i<a.length;i++){if(f.has(a[i])&&f.get(a[i])!==b[i]||g.has(b[i])&&g.get(b[i])!==a[i])return false;f.set(a[i],b[i]);g.set(b[i],a[i])}return true}
// Independent partition refinement on native q^2 states, no profile data in the transitions.
function refine(F,d){
 const q=F.q,n=q*q,X=new Int32Array(n),Y=new Int32Array(n);
 let c=new Int32Array(n);for(let x=0;x<q;x++)for(let y=0;y<q;y++){let i=x*q+y;c[i]=y;X[i]=F.A(x,1)*q+y;Y[i]=x*q+F.A(y,F.pow(x,d))}
 let count=q,rounds=0,transitions=0,history=[q];
 while(true){const h=new Map(),z=new Int32Array(n);for(let i=0;i<n;i++){let k=c[i]+","+c[X[i]]+","+c[Y[i]];if(!h.has(k))h.set(k,h.size);z[i]=h.get(k)}rounds++;transitions+=2*n;history.push(h.size);if(h.size===count){ck(equivalentPartitions(c,z),"stable partition");c=z;break}ck(h.size>count,"refinement count");c=z;count=h.size}
 return {ids:c,count,rounds,transitions,history}
}
for(const [p,m] of [[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[3,1],[3,2],[3,3],[3,4],[3,5],[5,1],[5,2],[5,3],[7,1],[7,2],[11,1],[11,2]]){
 const F=makeField(p,m),q=F.q,prime=Array.from({length:p},(_,i)=>i),all=Array.from({length:q},(_,i)=>i);
 stats.fields++;stats.irreducibilityTests+=F.divisorTests;stats.inverses+=q-1;
 if(full)raw.fields.push({p,m,q,poly:F.poly,trials:F.trials,divisorTests:F.divisorTests});
 let byD=new Map(),selected=new Set([1,q-1,rho(2,q),rho(3,q),rho(p+1,q),rho(Math.floor(q/2),q)]);
 for(let k=0;k<m;k++)selected.add(rho(p**k+1,q));
 for(let d=1;d<q;d++){
  const g=profileGroups(F,d,prime),K=g.count,N=q*K,B=bits(N),nativeBits=bits(q*q);
  const rows=prime.map(a=>all.map(x=>F.pow(F.A(x,a),d))),D=F.digits(d,m),sum=D.reduce((a,b)=>a+b,0);
  let rank=F.rank(rows),rank1=F.rank([...rows,all.map(()=>1)]),hom=1+rank,aff=rank1;
  // y adds an independent dimension. Affine rank is dim(span(W,1))-1, equal to rank1.
  ck(hom===2+Math.min(p-1,sum),"homogeneous rank");
  ck(aff===hom-(sum<=p-1?1:0),"affine rank");
  stats.rankChecks++;stats.affineRankChecks++;stats.contracts++;stats.profileValues+=p*q;
  let counts=Array(K).fill(0);for(const id of g.ids)counts[id]++;
  const samePairs=counts.reduce((z,a)=>z+a*(a-1)/2,0);
  // Verify profile equivalence and multiplicative root ratio using independently formed differences.
  // All pairs for q<=49; deterministic selected larger fields and exponents.
  if(q<=49||selected.has(d)){
   let h=gcd(d,q-1);
   for(let x=0;x<q;x++)for(let y=x+1;y<q;y++){
    let ok=true;
    for(const a of prime){let u=F.A(x,a),v=F.A(y,a);if(!u||!v){if(u!==v){ok=false;break}}else if(F.pow(u,h)!==F.pow(v,h)){ok=false;break}}
    ck(ok===(g.ids[x]===g.ids[y]),"root ratio equivalence");stats.ratioChecks++;
   }
  }
  stats.potentialProfilePairs+=q*(q-1)/2;
  if(gcd(d,q-1)===1){ck(K===q,"coprime exponent");stats.coprimeContracts++}else if(K===q)stats.noncoprimeInjective++;
  if(d===q-1){ck(K===(m===1?p:p+1),"indicator classes");stats.indicatorContracts++}
  if(B<nativeBits)stats.bitSavings++;
  // Construct exact quotient transitions for every x using equivalence classes.
  const xr=new Int32Array(K).fill(-1),yr=new Int32Array(K).fill(-1);
  for(let x=0;x<q;x++){let i=g.ids[x],j=g.ids[F.A(x,1)],v=F.pow(x,d);if(xr[i]===-1){xr[i]=j;yr[i]=v}else ck(xr[i]===j&&yr[i]===v,"quotient well-defined");stats.quotientTransitions+=2}
  byD.set(d,{K,N,B,ids:g.ids,hom,aff});
  if(full)raw.contracts.push({p,m,q,d,digits:D,sum,K,N,B,nativeBits,hom,aff,samePairs,counts,profileIds:g.ids,quotientX:Array.from(xr),quotientYIncrement:Array.from(yr)});
  // Selected full-shift comparator: all coordinates recover by zero location.
  if(q<=27||selected.has(d)){
   let h=profileGroups(F,d,all);ck(h.count===q,"all-shift separation");stats.fullShiftSeparationChecks+=q;
   if(q<=27||(q<=81&&selected.has(d))){
    let r=F.rank(all.map(a=>all.map(x=>F.pow(F.A(x,a),d)))),want=D.reduce((a,b)=>a*(b+1),1);
    ck(r===want,"full shift rank");stats.fullShiftRankChecks++;if(full)raw.fullShift.push({p,m,q,d,r,hom:r+1,aff:r,classes:q*q});
   }
  }
  // All d for small fields, selected d for larger fields up to q=125.
  if(q<=27||(q<=125&&selected.has(d))){
   let z=refine(F,d),expected=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)expected.push(g.ids[x]*q+y);
   ck(z.count===N&&equivalentPartitions(z.ids,expected),"native profile theorem");
   stats.nativeContracts++;stats.nativeStates+=q*q;stats.nativeRefinementRounds+=z.rounds;stats.nativeTransitions+=z.transitions;
   if(full)raw.native.push({p,m,q,d,count:z.count,history:z.history,rounds:z.rounds,transitions:z.transitions,partition:q<=27?Array.from(z.ids):undefined});
  }
 }
 for(let k=0;k<m;k++){
  let d=p**k+1,r=rho(d,q),o=byD.get(r),a=p**gcd(m,k),b=p**gcd(m,2*k),K=q-(b-a)/2;
  ck(o.K===K,"Frobenius count");
  let fixed1=0,fixed2=0,partners=0;
  for(let x=0;x<q;x++){let y=F.pow(x,p**k),z=F.pow(y,p**k);if(x===y)fixed1++;if(x===z)fixed2++;if(y!==x&&z===x)partners++;stats.frobeniusFixedChecks++;
   for(let v=0;v<q;v++){ck((o.ids[x]===o.ids[v])===(x===v||(z===x&&v===y)),"Frobenius pair");stats.frobeniusPairChecks++}
  }
  ck(fixed1===a&&fixed2===b&&partners===b-a,"fixed subfield count");stats.frobeniusContracts++;
  if(full)raw.frobenius.push({p,m,q,k,d,reduced:r,a,b,K,N:o.N,bits:o.B,hom:o.hom,aff:o.aff,partners});
  if(k===1&&(q<=25||q===64||q===81||q===256))examples.push({p,m,q,k,d,K,N:o.N,bits:o.B,hom:o.hom,aff:o.aff,indicator:byD.get(q-1).K,indicatorBits:byD.get(q-1).B});
 }
}
const result={run:526,scope:"finite field triangular two-coordinate execution; restricted prime-subfield shifts, exact quotient and feature ranks",stats,examples,full};
console.log(JSON.stringify(full?{...result,raw}:result));
