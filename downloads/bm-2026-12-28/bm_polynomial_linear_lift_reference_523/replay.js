// Run 523: independent polynomial coefficient and native evaluation closure.
// Node.js, no dependencies. --full emits all finite contract records.
const full=process.argv.includes("--full"), rows=[];
const counts={contracts:0,coefficientActions:0,coefficientRanks:0,nativeWordRows:0,nativeEvaluations:0,executionComparisons:0,derivativeChecks:0,involutionChecks:0,squaringRanks:0};
const check=(b,m)=>{if(!b)throw Error(m)};
const range=n=>Array.from({length:n},(_,i)=>i);
const key=a=>a.join(",");
const inverse=(x,p)=>{let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}check(a===1,"inverse");return ((u%p)+p)%p};
const mod=(x,p)=>((x%p)+p)%p;
function pow(x,n,p){let z=1;for(let j=0;j<n;j++)z=z*x%p;return z}
function ranker(n,p){const B=Array(n).fill(null);let rank=0;return {add(x){x=x.map(a=>mod(a,p));for(let i=0;i<n;i++){if(!x[i])continue;if(!B[i]){let d=inverse(x[i],p);for(let j=i;j<n;j++)x[j]=x[j]*d%p;B[i]=x;rank++;return x}let a=x[i];for(let j=i;j<n;j++)x[j]=mod(x[j]-a*B[i][j],p)}return null},get rank(){return rank}}}
function addTerm(m,a,c,p){let k=key(a),v=mod((m.get(k)||0)+c,p);if(v)m.set(k,v);else m.delete(k)}
function mul(A,B,p){const C=new Map();for(const [a,c] of A)for(const[b,d]of B){let x=a.split(",").map(Number),y=b.split(",").map(Number);addTerm(C,x.map((z,i)=>z+y[i]),c*d,p)}return C}
function productPower(A,n,dim,p){let R=new Map([[key(Array(dim).fill(0)),1]]);for(let i=0;i<n;i++)R=mul(R,A,p);return R}
function weights(d){let w=[1];for(const x of d)w.push(w.at(-1)*x);return w}
function exponents(w,W){let out=[];function rec(a,r){if(a.length===w.length){out.push(a);return}for(let k=0;k*w[a.length]<=r;k++)rec([...a,k],r-k*w[a.length])}rec([],W);return out}
function grid(max){let out=[];function rec(a){if(a.length===max.length){out.push(a);return}for(let i=0;i<=max[a.length];i++)rec([...a,i])}rec([]);return out}
function native(x,a,k,d,p){let y=x.slice();y[a]=mod(y[a]+k*(a===0?1:pow(y[a-1],d[a-1],p)),p);return y}
function evalMono(a,x,p){let z=1;for(let i=0;i<a.length;i++)z=z*pow(x[i],a[i],p)%p;return z}
function trial(d,p){
 const n=d.length,w=weights(d),W=w[n],dim=n+1;check(p>W,"characteristic");
 const lower=exponents(w.slice(0,n),W).map(a=>[...a,0]),z=[...Array(n).fill(0),1],basis=[...lower,z],N=basis.length,ix=new Map(basis.map((a,i)=>[key(a),i]));
 // Native shears composed by generic polynomial multiplication, not the rank formula.
 const unit=i=>range(dim).map(j=>+(i===j)),zero=Array(dim).fill(0);
 const ops=range(dim).map(a=>basis.map(alpha=>{
  let C=new Map([[key(zero),1]]);
  for(let j=0;j<dim;j++){
   let F=new Map([[key(unit(j)),1]]);
   if(j===a){let v=zero.slice();if(a>0)v[a-1]=d[a-1];addTerm(F,v,1,p)}
   C=mul(C,productPower(F,alpha[j],dim,p),p);
  }
  let out=Array(N).fill(0);for(const[k,v]of C){check(ix.has(k),"weight bound");out[ix.get(k)]=v}counts.coefficientActions++;return out
 }));
 const apply=(v,a)=>{let t=Array(N).fill(0);for(let i=0;i<N;i++)if(v[i])for(let j=0;j<N;j++)t[j]=mod(t[j]+v[i]*ops[a][i][j],p);return t};
 const R=ranker(N,p),start=Array(N).fill(0);start[N-1]=1;let q=[R.add(start)],growth=[1],cursor=0;
 while(cursor<q.length){let stop=q.length;for(;cursor<stop;cursor++){for(let a=0;a<dim;a++){const v=R.add(apply(q[cursor],a));counts.coefficientRanks++;if(v)q.push(v)}}if(q.length!==growth.at(-1))growth.push(q.length)}
 check(R.rank===N,"coefficient closure");
 // Independent native word observations on a lower-set interpolation grid.
 // No polynomial substitution, no lift matrices in this path.
 const nodes=[...lower,z],S=ranker(N,p);S.add(nodes.map(x=>x[n]));
 let nativeRows=1;
 for(const ks of grid(w.slice(0,n).map(x=>W/x))){
  const vals=nodes.map(x=>{let y=x;for(let a=0;a<n;a++)y=native(y,a,ks[a],d,p);y=native(y,n,1,d,p);return y[n]});
  S.add(vals);nativeRows++;counts.nativeEvaluations+=nodes.length;
 }
 counts.nativeWordRows+=nativeRows;check(S.rank===N,"native sample rank");
 // All target monomials' shear derivatives stay inside the certified span.
 for(let a=0;a<dim;a++)for(const alpha of basis){let b=alpha.slice();if(b[a]){b[a]--;if(a>0)b[a-1]+=d[a-1];check(ix.has(key(b)),"Lie derivative closure")}counts.derivativeChecks++}
 // Independent longer native path; every lift coordinate is compared at every step.
 let sample=0;for(let seed=0;seed<12;seed++){let x=range(dim).map(i=>mod((seed+1)*(i+3)-9,p)),v=basis.map(a=>evalMono(a,x,p));for(let t=0;t<24;t++){let a=(seed*7+t*t+3*t)%dim;x=native(x,a,1,d,p);let next=ops[a].map(row=>row.reduce((s,c,j)=>mod(s+c*v[j],p),0));let actual=basis.map(a=>evalMono(a,x,p));check(next.every((z,j)=>z===actual[j]),"literal path");v=next;sample+=N}}
 counts.executionComparisons+=sample;counts.contracts++;
 const row={degrees:d,prime:p,weights:w,dimension:N,affineCoordinates:N-1,nativeCoordinates:dim,minBits:Math.ceil(dim*Math.log2(p)),coefficientRank:R.rank,rankGrowth:growth,nativeRank:S.rank,nativeRows,executionComparisons:sample};
 if(full)row.basis=basis;rows.push(row);
}
const ds=[];for(let d=1;d<=5;d++)ds.push([d]);for(let d=1;d<=4;d++)for(let e=1;e<=4;e++)ds.push([d,e]);
for(let d=1;d<=3;d++)for(let e=1;e<=3;e++)for(let f=1;f<=3;f++)if(d*e*f<=12)ds.push([d,e,f]);
ds.push([1,1,1,1],[2,1,2,1],[1,2,1,2],[2,2,2,1],[1,1,1,1,1]);
for(const p of [101,103])for(const d of ds)trial(d,p);
// Conjugated involution: no coordinatewise positive weighted degree bound,
// yet all output-polynomial orbits have at most two independent functions each.
let involution=[];
for(const p of [101,103]){const F=([x,y])=>{let u=mod(y+x*x,p);return[u,mod(x-u*u,p)]};for(const x of range(p))for(const y of range(p)){let r=F(F([x,y]));check(r[0]===x&&r[1]===y,"involution");counts.involutionChecks++}involution.push({prime:p,points:p*p})}
// Infinite real-degree obstruction: exact monomial supports through horizons.
// Distinct exponents are a symbolic certificate, not proof by finite sampling.
let squaring=[];for(let k=0;k<=40;k++){let powers=range(k+1).map(j=>(1n<<BigInt(j)).toString());check(new Set(powers).size===k+1,"support");counts.squaringRanks++;squaring.push({horizon:k,degree:powers.at(-1),independent:k+1,...(full?{powers}:{})})}
const example=rows.find(r=>r.prime===101&&key(r.degrees)==="2,3"),nested=rows.find(r=>r.prime===101&&key(r.degrees)==="2,3,2");
const summary={run:523,scope:"exact triangular polynomial continuation, two finite-field rank oracles, full-real proofs separate",counts,example:{...example,basis:undefined},nested:{...nested,basis:undefined},involution,squaringFinal:squaring.at(-1).degree};
if(full)for(const row of [...rows,...squaring])console.log(JSON.stringify(row));
console.log(JSON.stringify(summary));

