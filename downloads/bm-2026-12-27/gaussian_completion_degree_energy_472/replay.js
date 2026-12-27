const full=process.argv.includes("--full");
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("div0");if(d<0n){n=-n;d=-d}const h=gcd(n,d);this.n=n/h;this.d=d/h}
 add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){return new Q(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){return new Q(this.n*b.n,this.d*b.d)}
 div(b){return new Q(this.n*b.d,this.d*b.n)}
 cmp(b){const a=this.n*b.d-b.n*this.d;return a<0n?-1:a>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=(n,d=1)=>new Q(n,d),Z=q(0),O=q(1),eq=(a,b)=>a.cmp(b)===0;
const sum=a=>a.reduce((s,x)=>s.add(x),Z);
function ok(x){if(!x)throw Error("assert")}
function fact(n){let a=1n;for(let k=2;k<=n;k++)a*=BigInt(k);return a}
function pow(x,n){let a=O;for(let i=0;i<n;i++)a=a.mul(x);return a}
function comps(n,d){if(d===1)return [[n]];let a=[];for(let j=n;j>=0;j--)for(const r of comps(n-j,d-1))a.push([j,...r]);return a}
function model(v,L){const norm=v.reduce((a,x)=>a+x*x,0);let d=v.length,U=v.map((x,i)=>v.map((y,j)=>q((i===j?norm:0)-2*x*y,norm)));
 const M=U.map(r=>U.map(s=>sum(r.map((w,j)=>w.mul(s[j]).mul(L[j]))))),p=U[0].map(x=>x.mul(x));ok(eq(sum(p),O));return {M,p,L}}
function spectral(p,L,n){
 const rows=comps(n,p.length).map(alpha=>{const mult=q(fact(n),alpha.reduce((a,x)=>a*fact(x),1n)),w=alpha.reduce((a,x,i)=>a.mul(pow(p[i],x)),mult),s=sum(alpha.map((x,i)=>q(x).mul(L[i])));return {alpha,w,s}});
 ok(eq(sum(rows.map(r=>r.w)),O));return {rate:O.div(sum(rows.map(r=>r.w.div(r.s)))).div(q(n)),rows};
}
function convolution(p,L,n){let a=new Map([["0",{s:Z,w:O}]]);for(let k=0;k<n;k++){let b=new Map();for(const {s,w} of a.values())for(let i=0;i<p.length;i++){let t=s.add(L[i]),key=JSON.stringify(t),prev=b.get(key);b.set(key,{s:t,w:(prev?prev.w:Z).add(w.mul(p[i]))})}a=b}
 return O.div(sum([...a.values()].map(({s,w})=>w.div(s)))).div(q(n))}
function direct(M,n){
 const d=M.length,alpha=comps(n,d),map=new Map(alpha.map((a,i)=>[a.join(","),i])),N=alpha.length,H=Array.from({length:N},()=>Array(N).fill(Z));
 for(let j=0;j<N;j++){let a=alpha[j];H[j][j]=sum(a.map((x,i)=>q(x).mul(M[i][i])));
 for(let i=0;i<d;i++)if(a[i])for(let k=0;k<d;k++)if(k!==i){const b=a.slice();b[i]--;b[k]++;let l=map.get(b.join(","));H[l][j]=H[l][j].add(q(a[i]).mul(M[i][k]))}}
 const A=H.map((r,i)=>[...r,i===0?O:Z]);for(let k=0;k<N;k++){ok(A[k][k].cmp(Z)>0);for(let i=k+1;i<N;i++){if(eq(A[i][k],Z))continue;let f=A[i][k].div(A[k][k]);for(let j=k;j<=N;j++)A[i][j]=A[i][j].sub(f.mul(A[k][j]))}}
 const x=Array(N).fill(Z);for(let i=N-1;i>=0;i--)x[i]=A[i][N].sub(sum(x.slice(i+1).map((v,j)=>v.mul(A[i][i+1+j])))).div(A[i][i]);
 for(let i=0;i<N;i++)ok(eq(sum(H[i].map((v,j)=>v.mul(x[j]))),i===0?O:Z));
 const coeff=x.map(v=>v.div(x[0])),rate=O.div(x[0]).div(q(n));ok(eq(coeff[0],O));
 // Independent Gaussian gradient energy via Hermite orthogonality.
 const grad=comps(n-1,d);let E=Z;
 for(const a of grad){const v=M.map((_,i)=>{let b=a.slice();b[i]++;return q(b[i]).mul(coeff[map.get(b.join(","))])});
 const norm=q(a.reduce((s,k)=>s*fact(k),1n),fact(n));
 E=E.add(norm.mul(sum(v.map((u,i)=>u.mul(sum(v.map((w,j)=>M[i][j].mul(w))))))))
 }
 ok(eq(E,rate.mul(q(n))));
 return {rate,coeff};
}
const C={models:0,spectral:0,convolution:0,direct:0,gradientWitness:0,strictGrowth:0,flatGrowth:0,strictRelaxation:0,affineComparator:0,varianceBounds:0};
const rec=full?[]:null;
const vs=[[1,0],[1,1],[1,2],[2,3],[1,3],[2,5],[1,1,1],[1,2,3],[2,2,1],[0,1,2],[1,0,2],[3,4,5]];
for(const v of vs){
 const d=v.length;const raw=d===2?comps(7,2).filter(a=>a[0]>0&&a[1]>0).map(a=>a.map(x=>q(x,2))):[[1,2,3],[1,1,5],[2,3,4],[3,3,3],[1,4,7],[2,2,6]].map(a=>a.map(x=>q(x,2)));
 for(const L of raw){const {M,p}=model(v,L);const a=M[0][0],mean=sum(p.map((w,i)=>w.mul(L[i])));ok(eq(a,mean));const variance=sum(p.map((w,i)=>w.mul(L[i].sub(a)).mul(L[i].sub(a))));
 const min=L.reduce((x,y)=>x.cmp(y)<0?x:y),max=L.reduce((x,y)=>x.cmp(y)>0?x:y);
 const base=O.div(sum(p.map((w,i)=>w.div(L[i]))));let prev=null;C.models++;
 for(let n=1;n<=(d===2?14:8);n++){
  const s=spectral(p,L,n),r=s.rate;C.spectral++;ok(eq(r,convolution(p,L,n)));C.convolution++;
  let w=null;if(d===2||n<=5){w=direct(M,n);ok(eq(w.rate,r));C.direct++;C.gradientWitness++;}
  if(n===1){ok(eq(r,base));if(d===2)ok(eq(r,M[0][0].sub(M[0][1].mul(M[1][0]).div(M[1][1]))));C.affineComparator++}
  if(prev){if(eq(variance,Z)){ok(eq(r,prev));C.flatGrowth++}else{ok(r.cmp(prev)>0);C.strictGrowth++}}
  ok(r.cmp(a)<=0&&r.cmp(base)>=0);if(!eq(variance,Z)){ok(r.cmp(a)<0);C.strictRelaxation++}
  const lower=min.mul(variance).div(q(n).mul(a).mul(max)),upper=variance.div(q(n).mul(min)),gap=a.sub(r);ok(gap.cmp(lower)>=0&&gap.cmp(upper)<=0);C.varianceBounds++;
  if(full)rec.push({v,L,M,p,n,rate:r,coarseOnly:a,variance,lower,upper,spectral:s.rows,witness:w?.coeff??null});
  prev=r;
 }
 }
}
const examples=[];
for(const b of [q(0),q(1,2),q(9,10),q(99,100)]){const M=[[O,b],[b,O]],L=[O.sub(b),O.add(b)],p=[q(1,2),q(1,2)],rows=[];for(const n of [1,2,3,5,10,20,50]){let s=spectral(p,L,n);if(n<=10)ok(eq(s.rate,direct(M,n).rate));rows.push({n,rate:s.rate,approx:Number(s.rate.n)/Number(s.rate.d)})}examples.push({M,rows})}
const result={counts:C,examples};if(full)result.records=rec;console.log(JSON.stringify(result))
