// 582: exact q-ary deferred coordinate receipt fixtures, Node >=18; no dependencies.
let assertions=0;function ck(b){assertions++;if(!b)throw Error("check "+assertions)}
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)}
const words=(q,d)=>Array.from({length:q**d},(_,a)=>Array.from({length:d},(_,j)=>Math.floor(a/q**j)%q));
function comps(d,m){if(d===1)return [[m]];let a=[];for(let i=0;i<=m;i++)for(let v of comps(d-1,m-i))a.push([i,...v]);return a}
const sum=a=>a.reduce((s,x)=>s+x,0);let shell=[],rounding=[],single=[],parity=[],exhaustive=[],scaling=[];
for(let q=2;q<=4;q++)for(let d=1;d<=5;d++){let W=words(q,d),weights=comps(d,5);for(let t=0;t<=d;t++){
 let S=W.filter(w=>w.filter(a=>a!==0).length===t),n=choose(d,t)*(q-1)**t;ck(S.length===n);
 for(let w of weights){let losses=S.map(v=>sum(v.map((a,i)=>a===0?0:w[i]))),total=sum(losses);ck(total*d===n*t*5);
 // eps0=t/d, eps1=(2t+1)/(2d) (t=d is excluded from Markov claim).
 let good=losses.filter(z=>2*d*z<=5*(2*t+1)).length;if(t<d)ck(good*(2*t+1)>=n); // 1-t/d / eps1 =1/(2t+1)
 shell.push({q,d,t,weights:w,count:n,weightedLossSum:total,good,epsilon1:[2*t+1,2*d]})}
}}
let seed=582;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
// Exact integer largest-remainder simplex rounding.
for(let d=1;d<=20;d++)for(let j=0;j<40;j++){let nums=Array.from({length:d},()=>rnd(31)),den=sum(nums);if(!den){nums[0]=1;den=1}
 let m=d*d+1,base=nums.map(x=>Math.floor(m*x/den)),order=nums.map((x,i)=>[m*x%den,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);let remaining=m-sum(base);for(let i=0;i<remaining;i++)base[order[i][1]]++;
 ck(sum(base)===m);let err=sum(base.map((b,i)=>Math.abs(b*den-m*nums[i])));ck(err<=d*den);
 for(let t=0;t<5;t++){let mask=nums.map(()=>rnd(2));let diff=Math.abs(sum(mask.map((v,i)=>v*(base[i]*den-m*nums[i]))));ck(diff<=err)}
 rounding.push({d,nums,den,m,base,l1Numerator:err,l1Denominator:m*den})
}
// Single task capacities over rational decoder simplex grids, and exact partition construction.
for(let q=2;q<=8;q++)for(let den=1;den<=8;den++){let all=comps(q,den);for(let num=1;num<=den;num++){let a=Math.min(q,Math.floor(den/num)),k=Math.ceil(q/a),max=0;
 for(let r of all){let hits=r.filter(v=>v>=num).length;ck(hits<=a);if(hits>max)max=hits}
 ck(max===a);let groups=Array.from({length:k},(_,i)=>Array.from({length:Math.min(a,q-i*a)},(_,j)=>i*a+j));ck(sum(groups.map(g=>g.length))===q);for(let g of groups)ck(g.length*num<=den);
 single.push({q,s:[num,den],maxCovered:max,k,groups,gridRows:all.length})}}
// Deterministic dictionary exact at epsilon=1/d. All lines hit by one parity codeword.
// For every missing input, change any single coordinate to force zero mod q.
for(let q=2;q<=6;q++)for(let d=2;d<=5;d++){if(q**d>2000)continue;let W=words(q,d),D=W.filter(w=>sum(w)%q===0);ck(D.length===q**(d-1));let fixtures=[];
 for(let x of W){let r=sum(x)%q,enc=r===0?[x]:x.map((v,j)=>x.map((w,i)=>i===j?(w-r+q)%q:w));
 for(let y of enc)ck(sum(y)%q===0);let e=x.map((v,j)=>enc.filter(y=>y[j]!==v).length);ck(e.every(a=>a*d<=enc.length));ck(r===0||e.every(a=>a===1));fixtures.push({x,enc,errorNumerators:e,den:enc.length})}
 // independent check of every coordinate-fibre transversal
 for(let j=0;j<d;j++){let M=new Set(D.map(w=>w.filter((_,i)=>i!==j).join(",")));ck(M.size===q**(d-1))}
 parity.push({q,d,k:D.length,dict:D,fixtures})
}
// Exhaust all dictionaries for d=2 (q<=4) and q=2,d=3.
// At epsilon=1/d, hitting every coordinate line is equivalent to for each missing x every axis has a Hamming-one neighbour.
for(let [q,d] of [[2,2],[3,2],[4,2],[2,3],[2,4]]){let W=words(q,d),N=W.length,min=N,counts=Array(N+1).fill(0),examples=[];
 const lineMasks=W.map(x=>Array.from({length:d},(_,j)=>W.reduce((s,y,i)=>s|(y.every((v,k)=>k===j||v===x[k])?(1<<i):0),0)));
 for(let mask=1;mask<(1<<N);mask++){let n=0,t=mask;while(t){t&=t-1;n++}let a=lineMasks.every(L=>L.every(v=>(v&mask)!==0));
 let b=true;for(let i=0;i<N&&b;i++){if(mask&(1<<i))continue;for(let j=0;j<d;j++){let exists=false;for(let h=0;h<N;h++)if((mask&(1<<h))&&W[h][j]!==W[i][j]&&W[h].every((x,k)=>k===j||x===W[i][k])){exists=true;break}if(!exists){b=false;break}}}
 ck(a===b);if(a){counts[n]++;if(n<min){min=n;examples=[mask]}else if(n===min&&examples.length<8)examples.push(mask)}
 }
 ck(min===q**(d-1));exhaustive.push({q,d,min,counts,examples,examined:(1<<N)-1})
}
// Log asymptotic diagnostics (not interval certificates).
function h(e){return -e*Math.log2(e)-(1-e)*Math.log2(1-e)}
for(let q of [2,3,4,8,16])for(let eps of [.1,.25,.4])for(let d of [64,256,1024,4096]){if(eps>=1-1/q)continue;let e0=eps-2/d,e1=eps-1/d,t=Math.floor(e0*d),m=2*d*d,lnC=0;for(let i=1;i<=t;i++)lnC+=Math.log(d-i+1)-Math.log(i);let logP=Math.log1p(-e0/e1)+lnC+t*Math.log(q-1)-d*Math.log(q),logK=(Math.log(d*(Math.log(q)+Math.log(m+1))+1)-logP)/Math.LN2,rate=Math.log2(q)-h(eps)-eps*Math.log2(q-1);
 ck(Number.isFinite(logK));scaling.push({q,eps,d,t,rate,logUpperBeforeCeiling:logK,excessOverRate:logK-d*rate,cap:d*Math.log2(q)})
}
const compact={run:582,assertions,shellCases:shell.length,roundingCases:rounding.length,singleTaskCases:single.length,parityCases:parity.length,parityInputs:sum(parity.map(x=>x.fixtures.length)),exhaustiveCases:exhaustive.length,exhaustiveDictionaries:sum(exhaustive.map(x=>x.examined)),scalingCases:scaling.length,exactBoundary:exhaustive.map(x=>({q:x.q,d:x.d,min:x.min})),fullGroups:shell.length+rounding.length+single.length+parity.length+exhaustive.length+scaling.length};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,shell,rounding,single,parity,exhaustive,scaling}:compact,null,2));
