// Run 586. Exact total-degree polynomial control probes, no dependencies.
// node run586.js [--full]
let assertions=0;const groups=[];
function check(ok){assertions++;if(!ok)throw Error('assertion '+assertions)}
function C(n,k){if(k<0)return 0n;let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function inds(p,D){if(!p)return [[]];let a=[];for(let i=0;i<=D;i++)for(const b of inds(p-1,D-i))a.push([i,...b]);return a.sort((a,b)=>a.reduce((s,v)=>s+v,0)-b.reduce((s,v)=>s+v,0)||a.join(',').localeCompare(b.join(','),'en'))}
const total=a=>a.reduce((s,v)=>s+v,0), less=(a,b)=>a.every((v,i)=>v<=b[i]), key=a=>a.join(',');
const N=(a,u)=>a.reduce((s,k,i)=>s*C(u[i],k),1n);
const mono=(a,u)=>a.reduce((s,k,i)=>s*BigInt(u[i])**BigInt(k),1n);
let interpolationCases=0,cardinalCases=0;
for(let p=1;p<=4;p++)for(let D=0;D<=6;D++){
 let A=inds(p,D);check(BigInt(A.length)===C(p+D,p));let mat=A.map(u=>A.map(a=>N(a,u)));
 for(let i=0;i<A.length;i++){check(mat[i][i]===1n);for(let j=i+1;j<A.length;j++)check(mat[i][j]===0n)}
 let cases=[];
 for(let trial=0;trial<12;trial++){
 let coeff=A.map((a,j)=>BigInt(((j+1)*17+trial*31+total(a)*13+j*j)%29-14));
 let direct=u=>coeff.reduce((s,c,i)=>s+c*mono(A[i],u),0n);
 let values=A.map(direct);
 // Forward substitution against integer binomial basis, and independent finite differences.
 let fitted=[];for(let i=0;i<A.length;i++){let v=values[i];for(let j=0;j<i;j++)v-=mat[i][j]*fitted[j];fitted.push(v)}
 let independent=A.map(a=>A.reduce((s,b,j)=>less(b,a)?s+((total(a)-total(b))%2?-1n:1n)*N(b,a)*values[j]:s,0n));
 check(fitted.every((v,i)=>v===independent[i]));let tests=[];
 for(let t=0;t<25;t++){let u=Array.from({length:p},(_,k)=>(t*11+k*7+trial*3)%15-7),left=direct(u),right=A.reduce((s,a,i)=>s+fitted[i]*N(a,u),0n);check(left===right);tests.push({u,direct:String(left),reconstructed:String(right)})}
 cases.push({trial,monomialCoefficients:coeff.map(String),values:values.map(String),newtonCoefficients:fitted.map(String),tests});interpolationCases++;
 }
 // Cardinal polynomials L_b: removing any one simplex node loses a degree <=D polynomial.
 // Check every entry of inverse evaluation at each node using separability and binomial inversion.
 let cards=[];
 for(let bi=0;bi<A.length;bi++){let b=A[bi],coef=A.map(a=>less(b,a)?((total(a)-total(b))%2?-1n:1n)*N(b,a):0n);for(let ui=0;ui<A.length;ui++){let value=coef.reduce((s,c,j)=>s+(c===0n?0n:c*mat[ui][j]),0n);check(value===(ui===bi?1n:0n))}cards.push({b,coefficients:coef.map(String)});cardinalCases++}
 groups.push({type:'simplex',p,D,indices:A,cases,cards});
}
let restrictedCases=0;for(let D=0;D<=12;D++){let A=inds(2,D),exps=[...new Set(A.map(([a,b])=>a+2*b))].sort((a,b)=>a-b);check(exps.length===2*D+1&&exps.every((v,i)=>v===i));let cases=[];for(let trial=0;trial<16;trial++){let c=A.map((a,j)=>BigInt((j*19+trial*7+j*j)%23-11)),g=Array(2*D+1).fill(0n);A.forEach(([a,b],j)=>g[a+2*b]+=c[j]);let tests=[];for(let t=-5n;t<=5n;t++){let lhs=A.reduce((s,a,j)=>s+c[j]*mono(a,[Number(t),Number(t*t)]),0n),rhs=g.reduceRight((s,v)=>s*t+v,0n);check(lhs===rhs);tests.push([String(t),String(lhs),String(rhs)])}cases.push({c:c.map(String),g:g.map(String),tests});restrictedCases++}groups.push({type:'parabola',D,A,cases});}
const F=(x,u)=>[x[0],u,1n,x[0]*x[2]*(u-x[1])],H=x=>x[3];let historyCases=0;
function obs(x,w){let a=[H(x)];for(const u of w){x=F(x,u);a.push(H(x))}return a}
for(let depth=0;depth<=6;depth++){let results=[];function visit(w){if(w.length===depth){let a=obs([0n,0n,0n,0n],w),b=obs([1n,0n,0n,0n],w);let fixed=w.length<2||w.every(u=>u===w[0]);check(a.every((v,i)=>v===b[i])===fixed);for(let j=2;j<b.length;j++)check(b[j]===w[j-1]-w[j-2]);results.push({word:w.map(String),a:a.map(String),b:b.map(String),equal:fixed});historyCases++;return}for(const u of [-1n,0n,1n])visit(w.concat(u))}visit([]);groups.push({type:'history',depth,results});}
let translationCases=0;let witness=[];for(let x=-5n;x<=5n;x++)for(let y=-5n;y<=5n;y++)for(let u=-5n;u<=5n;u++){let d=x*x-y*y,pull=(x+u)**2n-(y+u)**2n;check(pull===d+2n*u*(x-y));check((d===0n&&pull===0n)===(u===0n?x*x===y*y:x===y));witness.push([String(x),String(y),String(u),String(d),String(pull)]);translationCases++}groups.push({type:'translation',witness});
const compact={run:586,assertions,groups:groups.length,interpolationCases,cardinalCases,restrictedCases,historyCases,translationCases,scope:'exact total polynomial transitions with independently selectable controls; simplex and restricted parabola probes; no performance or finite-bit claim'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
