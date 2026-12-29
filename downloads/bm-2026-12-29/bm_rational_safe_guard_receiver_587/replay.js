// Run 587. Rational safe-domain receiver and undefinedness boundary.
// node run587.js [--full], no dependencies.
let assertions=0;const groups=[];function check(b){assertions++;if(!b)throw Error('assertion '+assertions)}
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('undefined');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],square=a=>mul(a,a),one=q(1),zero=q(0),str=a=>a.map(String);
const F=a=>div(add(a,one),add(one,square(a))),R=a=>div(one,a),H=a=>square(a),Hr=a=>div(one,add(one,square(a)));
const states=[];for(let d=1;d<=5;d++)for(let n=-12;n<=12;n++){let x=q(n,d);if(!states.some(y=>eq(x,y)))states.push(x)}
let safePairs=0,signPairs=0;
for(const [label,f,h,rule,omit0] of [['global-square',F,H,(x,y)=>eq(x,y),false],['global-rational-output',F,Hr,(x,y)=>eq(x,y),false],['reciprocal-square',R,H,(x,y)=>eq(square(x),square(y)),true]]){
let fixtures=[];const xs=states.filter(x=>!omit0||x[0]);for(const x of xs)for(const y of xs){let h0=eq(h(x),h(y)),h1=eq(h(f(x)),h(f(y)));check((h0&&h1)===rule(x,y));let a=x,b=y,hs=[];for(let k=0;k<=3;k++){hs.push([str(h(a)),str(h(b))]);a=f(a);b=f(b)}check(hs.every(([r,s])=>r.join('/')===s.join('/'))===rule(x,y));fixtures.push({x:str(x),y:str(y),h0,h1,through3:hs,rule:rule(x,y)});safePairs++}
groups.push({type:'safe-pairs',label,fixtures})}
let signs=[];for(const x of states){let y=[-x[0],x[1]],L=sub(H(F(x)),H(F(y))),rhs=div(mul(q(4),x),square(add(one,H(x))));check(eq(L,rhs));check((L[0]===0n)===(x[0]===0n));signs.push([str(x),str(L),str(rhs)]);signPairs++}groups.push({type:'sign-identity',signs});
// Exact symbolic bivariate integer polynomial operations (sparse exponents).
const P=(terms)=>{let m=new Map();for(const [i,j,c] of terms){let k=i+','+j,v=(m.get(k)||0n)+c;if(v)m.set(k,v);else m.delete(k)}return m};
const entries=m=>[...m].map(([k,c])=>[...k.split(',').map(Number),c]);
const pa=(a,b)=>P([...entries(a),...entries(b)]),pn=a=>P(entries(a).map(([i,j,c])=>[i,j,-c])),pm=(a,b)=>P(entries(a).flatMap(([i,j,c])=>entries(b).map(([k,l,d])=>[i+k,j+l,c*d]))),ps=a=>pm(a,a),pe=(a,b)=>pa(a,pn(b)).size===0,rem=a=>P(entries(a).map(([i,j,c])=>[i+2*Math.floor(j/2),j%2,c]));
const X=P([[1,0,1n]]),Y=P([[0,1,1n]]),I=P([[0,0,1n]]),D=pa(ps(X),pn(ps(Y))),Ax=pa(I,ps(X)),Ay=pa(I,ps(Y)),Bx=pa(X,I),By=pa(Y,I);
const next=pa(pm(ps(Bx),ps(Ay)),pn(pm(ps(By),ps(Ax))));const expected=pm(P([[1,0,2n],[0,1,-2n]]),ps(Ax));
check(pe(rem(next),expected));check(pe(rem(D),P([])));
function complexAtIminusI(A){let r=0n,i=0n;for(const [k,l,c] of entries(A)){let t=((k-l)%4+4)%4;if(t===0)r+=c;if(t===1)i+=c;if(t===2)r-=c;if(t===3)i-=c;}return [r,i]}
check(complexAtIminusI(D).every(v=>v===0n));check(complexAtIminusI(next).every(v=>v===0n));check(!complexAtIminusI(pa(X,pn(Y))).every(v=>v===0n));
groups.push({type:'polynomial-certificate',current:entries(D).map(a=>a.map(String)),next:entries(next).map(a=>a.map(String)),remainder:entries(rem(next)).map(a=>a.map(String)),complexWitness:[complexAtIminusI(D).map(String),complexAtIminusI(next).map(String),complexAtIminusI(pa(X,pn(Y))).map(String)]});
// Partial action f(x,z)=(x-1,1/x) with observable failure, H=0 for all live states.
function step(s){return s===null||s[0][0]===0n?null:[sub(s[0],one),div(one,s[0])]}
function failAt(x,limit){let s=[x,zero];for(let k=1;k<=limit;k++){s=step(s);if(s===null)return k}return null}
function tau(x){return x[1]===1n&&x[0]>=0n?Number(x[0])+1:null}
let guardCases=0,guardSteps=0;
let delays=[];for(let n=0;n<=500;n++){let x=[q(n),zero],y=[q(n+1),zero];let first=null;for(let k=1;k<=n+2;k++){x=step(x);y=step(y);guardSteps+=2;if((x===null)!==(y===null)){if(first===null)first=k}if(k<=n)check(x!==null&&y!==null);if(k===n+1)check(x===null&&y!==null);if(k===n+2)check(x===null&&y===null)}check(first===n+1);delays.push({n,first,priorEqual:n});guardCases++}groups.push({type:'arbitrary-delay',delays});
let other=[];for(const x of states){let got=failAt(x,80),want=tau(x);check(got===want);other.push({x:str(x),got,want});guardCases++}groups.push({type:'safe-domain',other});
let receipts=[];for(let k=0;k<=36;k++){let records=[];let labels=new Set();for(let n=0;n<=40;n++){let t=failAt(q(n),k),lab=t===null?'tail':String(t);labels.add(lab);records.push([n,t,lab])}labels.add('tail');check(labels.size===k+1);let left=q(k),right=q(-1);check(failAt(left,k)===failAt(right,k));check(failAt(left,k+1)!==failAt(right,k+1));receipts.push({k,classes:labels.size,bits:Math.ceil(Math.log2(labels.size)),records})}groups.push({type:'bounded-horizon-class-count',receipts});
let caps=[];for(let M=0;M<=40;M++){let labels=new Set(['infinite']);for(let n=0;n<=M;n++)labels.add(String(tau(q(n))));check(labels.size===M+2);let b=Math.ceil(Math.log2(M+2));check(2**b>=M+2&&(b===0||2**(b-1)<M+2));caps.push({M,classes:labels.size,bits:b})}groups.push({type:'bounded-full-class-count',caps});
// Cancellation is an operation on functions on a declared domain, not domain extension.
let cancel=[];for(let n=-10;n<=10;n++){let x=q(n);let original=x[0]===0n?null:div(x,x);check(original===null?n===0:eq(original,one));cancel.push({x:n,original:original===null?'undefined':str(original),canceled:str(one)})}groups.push({type:'cancellation',cancel});
const compact={run:587,assertions,groups:groups.length,states:states.length,safePairs,signPairs,guardCases,guardSteps,scope:'exact rational total laws on a common invariant safe domain; arbitrary delayed observable undefinedness outside it; no finite-bit claim on continuum'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
