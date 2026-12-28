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

const stats={fields:0,subgroups:0,contracts:0,profileValues:0,pairChecks:0,rankChecks:0,affineRankChecks:0,quotientTransitions:0,nativeContracts:0,nativeStates:0,nativeTransitions:0,nativeRounds:0,dimensionCountChecks:0,zeroShift:0,singleLine:0,multiLine:0,compressed:0,bitSavings:0};
const raw={fields:[],contracts:[],native:[],counts:[]},examples=[];
function groups(F){
 const {q,p,A}=F,seen=new Map([["0",{a:[0],g:[]}]]),out=[seen.get("0")];
 for(let i=0;i<out.length;i++){let {a,g}=out[i],set=new Set(a);for(let v=1;v<q;v++){if(set.has(v))continue;let h=[],t=0;for(let j=0;j<p;j++){for(const u of a)h.push(A(u,t));t=A(t,v)}h.sort((x,y)=>x-y);let key=h.join(",");if(!seen.has(key)){let r={a:h,g:[...g,v]};seen.set(key,r);out.push(r)}}}
 return out;
}
function gaussian(p,m,h){if(h<0||h>m)return 0;let up=1n,down=1n,b=BigInt(p);for(let i=0;i<h;i++){up*=b**BigInt(m-i)-1n;down*=b**BigInt(h-i)-1n}ck(up%down===0n,"Gaussian integer");return Number(up/down)}
function equiv(a,b){const f=new Map(),g=new Map();for(let i=0;i<a.length;i++){if(f.has(a[i])&&f.get(a[i])!==b[i]||g.has(b[i])&&g.get(b[i])!==a[i])return false;f.set(a[i],b[i]);g.set(b[i],a[i])}return true}
function refine(F,d,g){
 let q=F.q,n=q*q,T=Array.from({length:g.length+1},()=>new Int32Array(n)),c=new Int32Array(n);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){let i=x*q+y;c[i]=y;for(let j=0;j<g.length;j++)T[j][i]=F.A(x,g[j])*q+y;T[g.length][i]=x*q+F.A(y,F.pow(x,d))}
 let count=q,history=[q],transitions=0,rounds=0;
 while(true){let z=new Int32Array(n),D=new Map();for(let i=0;i<n;i++){let key=[c[i],...T.map(t=>c[t[i]])].join(",");if(!D.has(key))D.set(key,D.size);z[i]=D.get(key)}rounds++;transitions+=n*T.length;history.push(D.size);if(D.size===count){ck(equiv(z,c),"stable");return {ids:z,count,history,transitions,rounds}}ck(D.size>count,"refine");c=z;count=D.size}
}
for(const [p,m] of [[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[3,2],[3,3],[3,4],[5,1],[5,2],[5,3],[7,1],[7,2]]){
 const F=makeField(p,m),{q,A,M,S,pow}=F,all=Array.from({length:q},(_,i)=>i),sg=groups(F);
 stats.fields++;stats.subgroups+=sg.length;
 if(full)raw.fields.push({p,m,q,poly:F.poly,subgroups:sg.length});
 for(let k=0;k<m;k++){
  const d=p**k+1,gcd1=gcd(m,k),f=p**gcd1,f2=p**gcd(m,2*k),sigma=x=>pow(x,p**k);
  const counts=Array.from({length:m+1},()=>[0,0,0]);
  const nativeTypes=new Set();
  for(const {a,g} of sg){
   const h=g.length,zero=h===0,a0=a[1],ratio=zero?0:M(sigma(a0),pow(a0,q-2));
   const line=!zero&&a.every(v=>sigma(v)===M(ratio,v));
   let kind=zero?"zero":line?"line":"multi";
   counts[h][0]++;if(line)counts[h][1]++;if(!zero&&!line)counts[h][2]++;
   let K=zero?1+(q-1)/gcd(q-1,d):line?q-(f2-f)/2:q;
   let hom,aff;
   if(zero){hom=2;aff=2}else if(k===0){hom=p===2?3:4;aff=p===2?2:3}else if(line){hom=p===2&&a.length===2?3:4;aff=3}else{hom=5;aff=4}
   const rows=a.map(t=>all.map(x=>pow(A(x,t),d))),D=new Map(),ids=[];
   for(let x=0;x<q;x++){let key=rows.map(r=>r[x]).join(",");if(!D.has(key))D.set(key,D.size);ids.push(D.get(key))}
   ck(D.size===K,"profile count");ck(F.rank(rows)+1===hom,"hom rank");ck(F.rank([...rows,all.map(()=>1)])===aff,"aff rank");
   stats.contracts++;stats.profileValues+=q*a.length;stats.rankChecks++;stats.affineRankChecks++;
   stats[zero?"zeroShift":line?"singleLine":"multiLine"]++;
   if(K<q)stats.compressed++;if(bits(q*K)<bits(q*q))stats.bitSavings++;
   // independently use scaled Frobenius root partner, or norm alone when no translations.
   if(q<=32||h<=1||a.length===q){
    for(let x=0;x<q;x++){let z=zero?0:M(x,pow(a0,q-2)),partner=zero?0:M(a0,sigma(z)),cycle=zero?false:sigma(sigma(z))===z;
     for(let y=x;y<q;y++){let eq=zero?M(x,sigma(x))===M(y,sigma(y)):x===y||line&&cycle&&y===partner;ck(eq===(ids[x]===ids[y]),"pair classification");stats.pairChecks++}
    }
   }
   // quotient transitions from actual native actions, checked for every state x and generator.
   const reps=Array(K).fill(-1),inc=Array(K),shift=g.map(()=>Array(K));
   for(let x=0;x<q;x++){let i=ids[x],v=pow(x,d),t=g.map(u=>ids[A(x,u)]);if(reps[i]===-1){reps[i]=x;inc[i]=v;for(let j=0;j<g.length;j++)shift[j][i]=t[j]}else{ck(inc[i]===v,"Y quotient");for(let j=0;j<g.length;j++)ck(shift[j][i]===t[j],"X quotient")}stats.quotientTransitions+=1+g.length}
   if(full)raw.contracts.push({p,m,q,k,h,a,g,kind,K,N:q*K,bits:bits(q*K),hom,aff,ids,inc,shift});
   const nt=[h,kind].join(",");
   if(q<=16||!nativeTypes.has(nt)){nativeTypes.add(nt);let r=refine(F,d,g),expected=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)expected.push(ids[x]*q+y);ck(r.count===q*K&&equiv(r.ids,expected),"native refinement");stats.nativeContracts++;stats.nativeStates+=q*q;stats.nativeTransitions+=r.transitions;stats.nativeRounds+=r.rounds;if(full)raw.native.push({p,m,q,k,h,g,K:r.count,history:r.history,transitions:r.transitions,partition:q<=16?Array.from(r.ids):undefined})}
   if((q===16&&k===2&&h===2||q===81&&k===2&&h===2||q===9&&k===1&&h===1)&&!examples.some(e=>e.q===q&&e.kind===kind))examples.push({p,m,q,k,h,a,g,kind,K,N:q*K,bits:bits(q*K),hom,aff});
  }
  for(let h=0;h<=m;h++){
   let total=gaussian(p,m,h),single=h===0?0:(q-1)/(f-1)*gaussian(p,gcd1,h),multi=h===0?0:total-single;
   ck(counts[h][0]===total&&counts[h][1]===single&&counts[h][2]===multi,"subgroup dimension totals");
   stats.dimensionCountChecks++;
   if(full)raw.counts.push({p,m,q,k,h,total,single,multi});
  }
 }
}
const result={run:527,scope:"Finite-field Frobenius-product receiver with arbitrary additive translation subgroup",stats,examples,full};
console.log(JSON.stringify(full?{...result,raw}:result));
