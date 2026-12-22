function value(s,l,h,T){
 let R=1-s.reduce((a,b)=>a+b*l,0),v=0;
 for(const n of [...s].sort((a,b)=>b-a)){const d=Math.min(R,n*(h-l));R-=d;v+=(n*l+d)*(1-n**(1-T));}
 if(Math.abs(R)>1e-8)throw Error("infeasible box");
 return v;
}
function shapes(n,L){let out=[];function go(A,left,k){
 if(!k){if(!left)out.push(A);return;}
 for(let j=Math.min(A.at(-1)??n,left-k+1);j>=1;j--)go([...A,j],left-j,k-1);
 }go([],n,L);return out;}
function grid(n,l,h,D){const a=[];function go(A,R){
 if(A.length===n){if(!R)a.push(A.map(x=>x/D));return;}
 for(let j=l;j<=Math.min(R,h);j++)go([...A,j],R-j);
 }go([],D);return a;}
function observed(p,s,T){
 let j=0,v=0;
 for(const n of s){const G=p.slice(j,j+n),w=G.reduce((a,b)=>a+b,0);j+=n;if(w)v+=w-G.reduce((a,b)=>a+b**T,0)/w**(T-1);}
 return v;
}
let cases=0,checks=0,attainmentChecks=0,gridEqual=0;
for(let n=2;n<=7;n++)for(let lo=0;lo<=Math.floor(12/n);lo++)for(let hi=Math.ceil(12/n);hi<=12;hi+=2){
 const G=grid(n,lo,hi,12);
 for(let L=1;L<=n;L++)for(const s of shapes(n,L))for(let T=2;T<=4;T++){
  const v=value(s,lo/12,hi/12,T);
  let rem=1-n*lo/12,p=[];
  for(const k of s){const d=Math.min(rem,k*(hi-lo)/12);rem-=d;for(let i=0;i<k;i++)p.push(lo/12+d/k);}
  if(Math.abs(observed(p,s,T)-v)>1e-10)throw Error("attainment");
  attainmentChecks++;
  let max=-1;
  for(const x of G){const a=observed(x,s,T);if(a>v+1e-10)throw Error("grid");max=Math.max(a,max);checks++;}
  if(Math.abs(max-v)<1e-10)gridEqual++;
  cases++;
 }
}
let switches=[];
for(let T=2;T<=7;T++){
 const b=(1-2**(1-T))/(1-3**(1-T))-0.75;
 for(let j=0;j<=1000;j++){
  const d=j/4000,a=value([3,1],.25-d,.25+d,T),c=value([2,2],.25-d,.25+d,T);
  if(d<b-1e-10&&a>=c||d>b+1e-10&&a<=c)throw Error("switch");
 }
 switches.push({T,delta:b});
}
const sixCases=[0,.02,.04,.06,.08,.1,.12,.14,1/6].map(d=>({d,scores:shapes(6,3).map(s=>({s,worst:value(s,1/6-d,1/6+d,3)})).sort((a,b)=>a.worst-b.worst)}));
console.log(JSON.stringify({cases,checks,attainmentChecks,gridEqual,switches,sixCases},null,2));
