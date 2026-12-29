// Run 576: exact integer verification of receiver means, not statistical sampling.
const full=process.argv.includes("--full"), data=[], dims=[], simple=[], split=[], high=[];
let checks=0;
function ok(v,msg){checks++;if(!v)throw Error(msg)}
function add(type,obj){data.push({type,...obj})}
function had(k){let H=[[1]];while(H.length<k){const old=H;H=old.map(r=>r.concat(r)).concat(old.map(r=>r.concat(r.map(a=>-a))))}return H}
function dot(a,b){return a.reduce((s,x,j)=>s+x*b[j],0)}
function corn(d,i){return Array.from({length:d},(_,j)=>1-2*((i>>j)&1))}
for(const d of [1,2,3,4,5,6,7,8,9,10,15]){
 const k=2**Math.ceil(Math.log2(d+1)), H=had(k),V=H.map(r=>r.slice(1,d+1));
 for(let i=0;i<k;i++)for(let j=0;j<k;j++)ok(dot(H[i],H[j])===(i===j?k:0),"Hadamard rows");
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)ok(V.reduce((s,r)=>s+r[i]*r[j],0)===(i===j?k:0),"projected columns");
 const n=2**d, trials=d===15?256:n;
 let min=k*d,max=0, zeros=0;
 for(let t=0;t<trials;t++){
  const mask=d===15?(t*127)%n:t,x=corn(d,mask), den=k*d, a=V.map(v=>d+dot(v,x));
  ok(a.every(z=>z>=0),"weights"); ok(a.reduce((s,z)=>s+z,0)===den,"sum");
  const numer=x.map((_,j)=>a.reduce((s,z,i)=>s+z*V[i][j],0));
  ok(numer.every((z,j)=>z===k*x[j]),"decoder mean");
  const err=x.map((z,j)=>den-z*numer[j]);
  ok(err.every(z=>z===k*(d-1)),"mismatch numerator denominator 2kd");
  min=Math.min(min,...a);max=Math.max(max,...a);zeros+=a.filter(z=>z===0).length;
  add("hadamard",{d,k,mask,x,a,den,numer,err});
 }
 dims.push({d,k,trials,bitWidth:Math.log2(k),alpha:[1,d],error:[d-1,2*d],min,max,zeros});
 // When d+1=k the next alpha=(d+1)/d^2 exceeds 1/d.
 if(d+1===k){const den=d*d,num=d+1;ok(num*d>den,"above simplex cap");
 const v=V[0],x=v.map(z=>-z),weights=V.map(r=>den+num*dot(r,x));
 ok(weights[0]<0,"negative opposite barycentric weight");
 add("simplex_reject",{d,k,alpha:[num,den],x,weights,weightDen:k*den});}
}
for(let d=1;d<=10;d++){
 let min=Infinity,zeros=0;
 const b=2*d-1,den=(d+1)*b;
 for(let mask=0;mask<2**d;mask++){
  const x=corn(d,mask),a0=b-x.reduce((s,z)=>s+z,0),a=[a0,...x.map(z=>(d+1)*z+a0)];
  ok(a.every(z=>z>=0),"coordinate simplex weights");
  ok(a.reduce((s,z)=>s+z,0)===den,"coordinate simplex sum");
  const numer=x.map((_,j)=>a[j+1]-a[0]);
  ok(numer.every((z,j)=>z===(d+1)*x[j]),"coordinate simplex means");
  min=Math.min(min,...a);zeros+=a.filter(z=>z===0).length;
  add("coordinate_simplex",{d,mask,x,a,den,numer});
 }simple.push({d,k:d+1,alpha:[1,b],minimumNumerator:min,zeros});
}
// Pairwise support witness for all distinct sign corners. Coordinate-wise maximization independent of V.
for(let d=1;d<=8;d++){
 let max=-1,pairs=0;
 for(let i=0;i<2**d;i++)for(let j=i+1;j<2**d;j++){
  const x=corn(d,i),y=corn(d,j),bound=x.reduce((s,z,l)=>s+Math.abs(z+y[l]),0);
  ok(bound<=2*(d-1),"two high fidelity corners");max=Math.max(max,bound);pairs++;
 }
 high.push({d,pairs,max});add("high_fidelity",{d,pairs,max,thresholdError:[1,2*d]});
}
// Block construction: one receipt tuple. Each block uses its own projected Hadamard decoder.
for(const sizes of [[1,1],[2,1],[3,3,1],[3,4],[2,2,2,2],[7,1],[3,3,3]]){
 const d=sizes.reduce((s,z)=>s+z,0),L=Math.max(...sizes),ks=sizes.map(s=>2**Math.ceil(Math.log2(s+1))),k=ks.reduce((s,z)=>s*z,1);
 const Vs=sizes.map((s,i)=>had(ks[i]).map(r=>r.slice(1,s+1)));
 for(let mask=0;mask<2**d;mask++){
  const x=corn(d,mask);let off=0;
  const ws=Vs.map((V,i)=>{const p=x.slice(off,off+sizes[i]);off+=sizes[i];const a=V.map(v=>L+dot(v,p));ok(a.every(z=>z>=0),"block positive");ok(a.reduce((s,z)=>s+z,0)===ks[i]*L,"block sum");
  ok(p.every((z,j)=>a.reduce((s,w,l)=>s+w*V[l][j],0)===ks[i]*z),"block decoder");return a});
  // Independent product encoder: factors sum to one, so every other block marginal cancels.
  add("block",{sizes,mask,ks,L,x,weightNumerators:ws});
 }split.push({sizes,d,k,bits:Math.log2(k),alpha:[1,L],trials:2**d});
}
console.log(JSON.stringify({run:576,checks,groups:data.length,dims,simple,high,split,...(full?{data}:{})}));
