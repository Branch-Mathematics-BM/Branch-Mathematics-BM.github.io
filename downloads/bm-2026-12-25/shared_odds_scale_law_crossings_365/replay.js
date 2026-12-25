"use strict";
let seed=365,rand=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)%n);
function assert(c,m){if(!c)throw Error(m)}
const zeros=k=>Array(k+1).fill(0n),one=k=>{let a=zeros(k);a[0]=1n;return a};
function insert(a,w){for(let i=a.length-1;i>=1;i--)a[i]+=w*a[i-1]}
function remove(a,w){for(let i=1;i<a.length;i++)a[i]-=w*a[i-1];assert(a.every(x=>x>=0n),"negative coefficient")}
function sweep(rows,k){
 const all=[one(k),one(k)];
 for(const r of rows)insert(all[r.g],r.w);
 const B=zeros(k),A=zeros(k);
 for(let j=0;j<=k;j++)B[j]=all[1][j]*all[0][k-j];
 const active=[one(k),one(k)],start=[...rows].sort((a,b)=>a.l-b.l||a.id-b.id),end=[...rows].sort((a,b)=>a.u-b.u||a.id-b.id);
 let i=0;
 for(const r of end){
  while(i<start.length&&start[i].l<=r.u){const s=start[i++];insert(active[s.g],s.w)}
  remove(active[r.g],r.w);
  for(let j=0;j<=k;j++){
   let x=j-r.g,y=k-1-x;
   if(x>=0&&y>=0)A[j]+=r.w*active[1][x]*active[0][y]
  }
 }
 return {A,B}
}
function brute(rows,k){
 const A=zeros(k),B=zeros(k);let masks=0;let chosen=[];
 function f(i,j,w,l,u){
  if(chosen.length===k){B[j]+=w;if(l<=u)A[j]+=w;masks++;return}
  if(rows.length-i<k-chosen.length)return;
  const r=rows[i];chosen.push(i);f(i+1,j+r.g,w*r.w,Math.max(l,r.l),Math.min(u,r.u));chosen.pop();f(i+1,j,w,l,u)
 }
 f(0,0,1n,-Infinity,Infinity);return {A,B,masks}
}
function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
function ev(a,x,y){let k=a.length-1,v=0n;for(let j=0;j<=k;j++)v+=a[j]*x**BigInt(j)*y**BigInt(k-j);return v}
function sign(x){return x>0n?1:x<0n?-1:0}
function changes(a){a=a.map(sign).filter(Boolean);return a.slice(1).reduce((s,x,i)=>s+Number(x!==a[i]),0)}
function derivative(A,B){let D=zeros(2*(A.length-1));for(let j=1;j<A.length;j++)for(let i=0;i<j;i++)D[i+j-1]+=BigInt(j-i)*(A[j]*B[i]-A[i]*B[j]);return D}
const full=typeof process!=="undefined"&&process.argv.includes("--full"),records=[];
let stats={families:0,subset_masks:0,coefficient_checks:0,rational_evaluations:0,derivative_checks:0,monotone_contracts:0,threshold_contracts:0,threshold_grid_comparisons:0,threshold_sign_bound_checks:0,endpoint_only_misses:0,maximum_grid_crossings:0},example=null;
let scales=[[1n,32n],[1n,16n],[1n,8n],[1n,4n],[1n,2n],[1n,1n],[2n,1n],[4n,1n],[8n,1n],[16n,1n],[32n,1n]];
for(let t=0;t<1000;t++){
 let n=3+rand(9),k=1+rand(n),rows=[];
 for(let i=0;i<n;i++){let l=rand(15)-7,u=l+rand(10);rows.push({id:i,l,u,g:Math.floor(rand(100)/50),w:BigInt(1+rand(19))})}
 let {A,B}=sweep(rows,k),d=brute(rows,k);stats.families++;stats.subset_masks+=d.masks;
 for(let j=0;j<=k;j++){assert(A[j]===d.A[j]&&B[j]===d.B[j]&&A[j]<=B[j],"coefficient");stats.coefficient_checks+=2}
 let D=derivative(A,B),nz=B.map((b,j)=>b>0n?j:-1).filter(j=>j>=0);
 let up=true,dn=true;
 for(let i=1;i<nz.length;i++){let p=nz[i-1],q=nz[i],s=sign(A[q]*B[p]-A[p]*B[q]);up&&=s>=0;dn&&=s<=0}
 if(up||dn)stats.monotone_contracts++;
 let values=[];
 for(const [x,y] of scales){
  let a=ev(A,x,y),b=ev(B,x,y);values.push([a,b]);assert(a===ev(d.A,x,y)&&b===ev(d.B,x,y),"ratio");stats.rational_evaluations++;
  let dp=ev(D,x,y),ad=ev(A.map((a,j)=>a*BigInt(j)),x,y),bd=ev(B.map((b,j)=>b*BigInt(j)),x,y);
  assert(dp*x=== (ad*b-a*bd)*y,"derivative identity");stats.derivative_checks++;
  if(up)assert(dp>=0n,"up");if(dn)assert(dp<=0n,"down")
 }
 if(full)records.push({t,n,k,rows:rows.map(r=>({...r,w:String(r.w)})),A:A.map(String),B:B.map(String),D:D.map(String),ratios:values.map(v=>v.map(String))});
 for(let q=1;q<=9;q++){
  let c=A.map((a,j)=>10n*a-BigInt(q)*B[j]),sg=values.map(([a,b])=>10n*a-BigInt(q)*b);
  let v=changes(c),g=changes(sg);assert(g<=v,"crossings");
  stats.threshold_contracts++;stats.threshold_grid_comparisons+=sg.length;stats.threshold_sign_bound_checks++;
  stats.maximum_grid_crossings=Math.max(stats.maximum_grid_crossings,g);
  if(sign(sg[0])===sign(sg.at(-1))&&sg[0]!==0n&&sg.some(x=>sign(x)===-sign(sg[0]))){
   stats.endpoint_only_misses++;
   if(!example)example={n,k,rows:rows.map(r=>({...r,w:String(r.w)})),threshold:q+"/10",A:A.map(String),B:B.map(String),grid_signs:sg.map(sign)}
  }
 }
}
let sharp=[];
for(let k=2;k<=20;k++){
 let N=choose(2*k,k),Q=N+1n,rows=[];
 for(let i=1;i<=k;i++){
  let j=k-i;
  rows.push({id:i-1,g:1,w:Q**BigInt(k-i),l:k%2&&i===k?-8:4*i,u:k%2&&i===k?-4:4*k+8});
  rows.push({id:k+i-1,g:0,w:Q**BigInt(k-i),l:-12,u:4*j+(j%2?-1:1)})
 }
 let {A,B}=sweep(rows,k),c=A.map((a,j)=>2n*a-B[j]),signs=[],certs=0;
 for(let j=0;j<=k;j++){
  let z=2*j-k,x=Q**BigInt(Math.max(0,z)),y=Q**BigInt(Math.max(0,-z));
  let selected=rows.filter(r=>r.g?r.id<j:r.id-k<k-j);
  let success=Math.max(...selected.map(r=>r.l))<=Math.min(...selected.map(r=>r.u));
  assert(success===(j%2===0),"target geometry");
  let t=selected.reduce((a,r)=>a*r.w,1n)*x**BigInt(j)*y**BigInt(k-j);
  let a=ev(A,x,y),b=ev(B,x,y);
  assert(b*Q<=t*(Q+N-1n)&&2n*t>b,"mass certificate");
  if(success)assert(a>=t,"success mass");else assert(b-a>=t,"failure mass");
  let s=sign(2n*a-b);assert(s===(j%2?-1:1),"alternating witness");signs.push(s);certs++;
 }
 assert(changes(c)===k,"sharp coefficient variations");
 sharp.push({k,Q:String(Q),positive_roots:k,certified_signs:signs,coefficient_variations:changes(c),mass_certificates:certs})
}
console.log(JSON.stringify({scope:"Synthetic fixed-count odds-scale interval receiver; exact BigInt arithmetic",stats,example,sharp,...(full?{records}: {})}));
