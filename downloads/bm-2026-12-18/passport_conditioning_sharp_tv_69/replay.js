'use strict';
function overlap(p,q){return p.reduce((s,x,i)=>s+Math.min(x,q[i]),0);}
function event(p){return p[0]+p[1]+p[2];}
function scores(p,q,N){
 const a=event(p),b=event(q),e=N-overlap(p,q), d=a*b-overlap(p.slice(0,3).map(x=>x*b),q.slice(0,3).map(x=>x*a));
 return {a,b,e,d,den:a*b};
}
let pairs=0,lowEqual=0,highEqual=0,constructs=0;
function verify(p,q,N){
 const z=scores(p,q,N), m=Math.min(z.a,z.b),M=Math.max(z.a,z.b);
 const l=Math.max(0,m-N+z.e),h=Math.min(z.e,M);
 if(z.d*m<l*z.den||z.d*M>h*z.den)throw Error('analytic bound');
 return [z.d*m===l*z.den,z.d*M===h*z.den,z];
}
function compositions(n,k){
 const out=[];
 function go(r,x){
   if(x.length===k-1){out.push(x.concat(r));return;}
   for(let j=0;j<=r;j++)go(r-j,x.concat(j));
 }
 go(n,[]);return out;
}
for(let N=1;N<=7;N++){
 const xs=compositions(N,6).filter(x=>event(x)>0);
 for(const p of xs)for(const q of xs){
   const [l,h]=verify(p,q,N);pairs++;lowEqual+=+l;highEqual+=+h;
 }
}
function extremal(N,m,M,e,upper){
 const S=m;
 let pm,qm,h;
 if(upper){h=Math.max(0,M-e);pm=h*S;qm=h*S;}
 else{h=Math.min(m,N-e);pm=h*S;qm=h*M;}
 const o=(N-e-h)*S;
 return [[pm,m*S-pm,0,o,(N-m)*S-o,0],[qm,0,M*S-qm,o,0,(N-M)*S-o],N*S];
}
for(let N=1;N<=40;N++)for(let m=1;m<=N;m++)for(let M=m;M<=N;M++)for(let e=M-m;e<=N;e++){
 for(const upper of [false,true]){
   const [p,q,K]=extremal(N,m,M,e,upper);
   if(Math.min(...p,...q)<0||p.reduce((s,x)=>s+x)!==K||q.reduce((s,x)=>s+x)!==K)throw Error('law');
   const [l,h,z]=verify(p,q,K);
   if(z.a!==m*m||z.b!==M*m||z.e!==e*m||!(upper?h:l))throw Error('attainment');
   constructs++;
 }
}
const N=1000,m=10,M=10,e=5;
const witness=extremal(N,m,M,e,true),z=scores(...witness);
const forced=extremal(20,8,10,16,false),u=scores(...forced);
console.log(JSON.stringify({pairs,lowEqual,highEqual,constructs,witness:{masses:witness,unconditional:z.e/witness[2],conditional:z.d/z.den},forcedLower:{masses:forced,unconditional:u.e/forced[2],conditional:u.d/u.den}},null,2));
