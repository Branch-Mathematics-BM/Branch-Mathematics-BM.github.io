// Run 283: exact structural two-atom theorem, numeric polynomial replay.
const assert=(v,m)=>{if(!v)throw Error(m)};
function value(a,x){let y=0;for(let i=a.length-1;i>=0;i--)y=y*x+a[i];return y}
function der(a){return a.slice(1).map((v,i)=>v*(i+1))}
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function minus(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)-(b[i]||0))}
function roots(a,l,h){
 let scale=Math.max(...a.map(Math.abs));if(scale===0)return [];
 a=a.map(v=>v/scale);while(a.length>1&&Math.abs(a[a.length-1])<1e-14)a.pop();
 if(a.length===1)return [];
 if(a.length===2){let r=-a[0]/a[1];return r>l&&r<h?[r]:[]}
 let split=[l,...roots(der(a),l,h),h],out=[];
 for(let i=0;i<split.length;i++){
  let x=split[i],y=value(a,x);if(i&&i<split.length-1&&Math.abs(y)<1e-12)out.push(x);
  if(i===split.length-1)continue;
  let z=split[i+1],w=value(a,z);if(y*w<0){
   let lo=x,hi=z,base=y;
   for(let it=0;it<75;it++){let m=(lo+hi)/2,v=value(a,m);if(v===0){lo=hi=m;break}if(v*base>0)lo=m;else hi=m}
   out.push((lo+hi)/2)
  }
 }
 return out.sort((a,b)=>a-b).filter((x,i,a)=>i===0||Math.abs(x-a[i-1])>1e-10)
}
function solve(mu,nu){
 let V=nu-mu*mu,a=(mu-nu)/(1-mu),b=nu/mu,L=b,H=1+a;
 let N=[nu*nu*(1-mu),-2*nu*V,(1+mu)*V,-V],D=[nu*(mu-nu),V,-V];
 let poly=minus(conv(der(N),D),conv(N,der(D)));
 let candidates=roots(poly,L,H),r=-1,S=null;
 for(let z of [L,...candidates,H]){let f=value(N,z)/value(D,z);if(f>r){r=f;S=z}}
 let T=S*mu-nu,disc=S*S-4*T,t=(S-Math.sqrt(disc))/2,u=(S+Math.sqrt(disc))/2,w=(u-mu)/(u-t),d=1+r-2*S;
 // Polynomial Q=f+(x-t)^2(x-u)^2(x-d), where high degrees cancel.
 let cq=conv(conv([T,-S,1],[T,-S,1]),[-d,1]);
 cq[3]-=r;cq[4]+=1+r;cq[5]-=1;
 return {r,S,T,t,u,w,d,poly,candidates,cq,b,a}
}
let moments=new Map(),laws=0,positive=0,maxLawSlack=0;
function enumerate(counts){
 laws++;let m=counts.reduce((s,w,i)=>s+w*i,0),n=counts.reduce((s,w,i)=>s+w*i*i,0),mu=m/64,nu=n/512;
 if(!(nu>mu*mu&&nu<mu))return;
 let key=m+","+n,z=moments.get(key);
 if(!z){z=solve(mu,nu);moments.set(key,z)}
 let denom=counts.reduce((s,w,i)=>s+w*(i/8)**3*(1-i/8),0),numer=counts.reduce((s,w,i)=>s+w*(i/8)**4*(1-i/8),0);
 assert(denom>0,"likelihood");let r=numer/denom;positive++;assert(r<=z.r+1e-10,"law upper");maxLawSlack=Math.max(maxLawSlack,z.r-r);
}
function rec(a,rem){if(a.length===8){enumerate([...a,rem]);return}for(let n=0;n<=rem;n++)rec([...a,n],rem-n)}
rec([],8);
let cert=0,maxHighResidual=0,maxWitnessResidual=0,maxD=-Infinity,multi=0;
for(let [key,z] of moments){
 let [m,n]=key.split(",").map(Number),mu=m/64,nu=n/512;
 assert(z.S>z.b&&z.S<1+z.a&&z.t>0&&z.u<1&&z.w>0&&z.w<1&&z.r>z.b,"interior opt");
 assert(z.d<=1e-9,"bad residual root");maxD=Math.max(maxD,z.d);
 if(z.candidates.length>1)multi++;
 let high=Math.max(...z.cq.slice(3).map(Math.abs));maxHighResidual=Math.max(maxHighResidual,high);assert(high<1e-9,"degree cancellation");
 let t=z.t,u=z.u,w=z.w,r=(w*t**4*(1-t)+(1-w)*u**4*(1-u))/(w*t**3*(1-t)+(1-w)*u**3*(1-u));
 let re=Math.max(Math.abs(w*t+(1-w)*u-mu),Math.abs(w*t*t+(1-w)*u*u-nu),Math.abs(r-z.r));maxWitnessResidual=Math.max(maxWitnessResidual,re);assert(re<1e-9,"witness");
 for(let i=0;i<=32;i++){let x=i/32,f=x**3*(1-x)*(x-z.r),Q=value(z.cq.slice(0,3),x);assert(Q>=f-1e-9&&Math.abs(Q-f-(x-t)**2*(x-u)**2*(x-z.d))<1e-9,"certificate");cert++}
}
let ex=solve(.5,.3);
console.log(JSON.stringify({laws,nondegenerateLawChecks:positive,uniqueMoments:moments.size,certificateGridChecks:cert,maxHighResidual,maxWitnessResidual,maxResidualRoot:maxD,moreThanOneStationaryCandidate:multi,maxLawSlack,example:ex},null,2));
