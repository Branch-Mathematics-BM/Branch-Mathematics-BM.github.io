// Run 288: sharp grouped affine Helly witnesses and nonconvex-prior obstruction.
const assert=(v,m)=>{if(!v)throw Error(m)};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=(d,i)=>Array.from({length:d},(_,j)=>+(i===j));
const zero=d=>Array(d).fill(0);
let stats={sharpFamilies:0,sharpDeletionWitnesses:0,sharpPairChecks:0,randomContracts:0,randomFeasibilityComparisons:0,randomInfeasible:0,randomCoresAtBound:0,maxCoreByDimension:{},nonconvexFamilies:0,nonconvexFullPointChecks:0,nonconvexDeletionWitnesses:0,examples:[]};
function partitions(n,fn,p=[0],g=1){if(p.length===n){fn(p,g);return}for(let i=0;i<=g;i++)partitions(n,fn,[...p,i],Math.max(g,i+1));}
function rawAt(rows,beta,den,T,which="sharp"){
 let limits=new Map();for(let r of rows){
  let v=den*r.y-dot(r.v,beta),g=r.g,old=limits.get(g);
  if(!old)limits.set(g,[v,v]);else{old[0]=Math.min(old[0],v);old[1]=Math.max(old[1],v);}
 }
 if(which==="sharp")stats.sharpPairChecks+=rows.length;
 return [...limits.values()].every(([a,b])=>b-a<=T*den)
}
function sharp(d,groups,g){
 let T=2,vec=Array.from({length:d},(_,i)=>unit(d,i));vec.push(Array(d).fill(-1));
 let rows=Array.from({length:g},(_,i)=>({g:i,v:zero(d),y:0,ref:true}));
 for(let i=0;i<=d;i++)rows.push({g:groups[i],v:vec[i],y:T+(i===d?1:0),ref:false,i});
 assert(rows.length===d+1+g,"size");
 let sum=zero(d),rhs=0;
 for(let r of rows.filter(r=>!r.ref)){for(let i=0;i<d;i++)sum[i]+=r.v[i];rhs+=r.y-T;}
 assert(sum.every(x=>x===0)&&rhs===1,"summed contradiction");
 stats.sharpFamilies++;
 for(let q=0;q<rows.length;q++){
  let r=rows[q],den=1,b=zero(d);
  if(r.ref){den=groups.filter(x=>x===r.g).length;b=Array.from({length:d},(_,i)=>groups[i]===r.g?-1:0);}
  else if(r.i<d)b[r.i]=-1;
  assert(b.every(x=>Math.abs(x)<=den),"prior box");
  assert(rawAt(rows.filter((_,i)=>i!==q),b,den,T),"constructive deletion");stats.sharpDeletionWitnesses++;
 }
 if(d<=3&&groups.every((v,i)=>v===Math.min(i,g-1)))stats.examples.push({d,g,rows:rows.length,bound:Math.min(d+g+1,2*d+2)});
}
for(let d=1;d<=7;d++)partitions(d+1,(p,g)=>sharp(d,p,g));
function inequalities(rows,d,T){
 let a=[];for(let i=0;i<d;i++){a.push([...unit(d,i),2]);a.push([...unit(d,i).map(x=>-x),2]);}
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  let x=rows[i],y=rows[j];if(x.g!==y.g)continue;
  let v=x.v.map((v,k)=>v-y.v[k]),b=x.y-y.y;
  a.push([...v,b+T]);a.push([...v.map(x=>-x),-b+T]);
 }return a
}
function det(M){let n=M.length;if(n===1)return M[0][0];let s=0;for(let j=0;j<n;j++)s+=(j%2?-1:1)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function vertex(rows,d,T){
 let a=inequalities(rows,d,T),ok=false;
 function rec(p,i){
  if(ok)return;
  if(p.length===d){
   let M=p.map(j=>a[j].slice(0,d)),den=det(M);if(!den)return;
   let b=p.map(j=>a[j][d]),num=Array.from({length:d},(_,k)=>det(M.map((r,i)=>r.map((x,j)=>j===k?b[i]:x))));
   if(den<0){den=-den;num=num.map(x=>-x)}
   if(a.every(r=>dot(r.slice(0,d),num)<=r[d]*den)){assert(rawAt(rows,num,den,T,"random"),"raw intercept recovery");ok=true;}
   return;
  }
  for(let j=i;j<=a.length-(d-p.length);j++)rec([...p,j],j+1);
 }rec([],0);return ok
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c;}return a}
function simplify(a){
 let m=new Map();for(let r of a){
  if(r.slice(0,-1).every(x=>x===0)){if(r[r.length-1]<0)return null;continue;}
  let g=r.reduce((s,v)=>gcd(s,v),0)||1;r=r.map(x=>x/g);m.set(String(r),r);
 }return [...m.values()];
}
function fm(rows,d,T){
 let a=inequalities(rows,d,T);
 for(let k=0;k<d;k++){
  let pos=a.filter(r=>r[0]>0),neg=a.filter(r=>r[0]<0),out=a.filter(r=>r[0]===0).map(r=>r.slice(1));
  for(let p of pos)for(let n of neg)out.push(p.slice(1).map((v,i)=>v*(-n[0])+n[i+1]*p[0]));
  a=simplify(out);if(a===null)return false;
 }return true
}
let seed=288;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function test(rows,d,g,T){
 stats.randomContracts++;let bound=Math.min(d+g+1,2*d+2),work=rows.slice();
 function check(rs){let a=vertex(rs,d,T),b=fm(rs,d,T);assert(a===b,"independent feasibility mismatch");stats.randomFeasibilityComparisons++;return a;}
 if(check(work))return;stats.randomInfeasible++;
 for(let i=work.length-1;i>=0;i--){let z=work.filter((_,j)=>i!==j);if(!check(z))work=z;}
 assert(work.length<=bound,"Helly bound");for(let i=0;i<work.length;i++)assert(check(work.filter((_,j)=>i!==j)),"minimal");
 if(work.length===bound)stats.randomCoresAtBound++;
 let key=d+","+g;stats.maxCoreByDimension[key]=Math.max(stats.maxCoreByDimension[key]||0,work.length);
}
for(let d=1;d<=3;d++)for(let z=0;z<160;z++){
 let g=1+rand(d+3),n=g+2+rand(5),T=rand(4),rows=Array.from({length:n},(_,i)=>({g:i<g?i:rand(g),v:Array.from({length:d},()=>rand(5)-2),y:rand(11)-5}));
 test(rows,d,g,T)
}
for(let m=3;m<=50;m++){
 let T=m*m,rows=[];
 for(let i=1;i<=m;i++){rows.push({g:i,v:[0,0],y:0});rows.push({g:i,v:[2*i,-1],y:i*i-1-T});}
 for(let i=1;i<=m;i++){assert(!rawAt(rows,[i,i*i],1,T,"nonconvex"),"full finite domain");stats.nonconvexFullPointChecks++;}
 for(let q=0;q<rows.length;q++){let i=rows[q].g;assert(rawAt(rows.filter((_,j)=>j!==q),[i,i*i],1,T,"nonconvex"),"nonconvex deletion");stats.nonconvexDeletionWitnesses++;}
 stats.nonconvexFamilies++;
}
console.log(JSON.stringify(stats,null,2));
