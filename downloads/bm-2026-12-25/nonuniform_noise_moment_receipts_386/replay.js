"use strict";
let seed=3862026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
function dot(a,b){return parity(a&b);}
function xorRows(rows,s){return rows.reduce((a,r,i)=>s&(1<<i)?a^r:a,0);}
function apply(rows,x){return rows.reduce((a,r,i)=>a|(dot(r,x)<<i),0);}
function rank(rows){let b=Array(16).fill(0),n=0;for(let x of rows)for(let i=15;x&&i>=0;i--)if(x&(1<<i)){if(b[i])x^=b[i];else{b[i]=x;n++;break;}}return n;}
function span(rows){let s=new Set([0]);for(let r of rows)for(let x of [...s])s.add(x^r);return s;}
function walsh(w){return w.map((_,s)=>w.reduce((a,v,x)=>a+(dot(s,x)?-v:v),0));}
function same(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
function eqset(a,b){return a.size===b.size&&[...a].every(x=>b.has(x));}
let stats={systems:0,frequency_checks:0,prior_support_checks:0,class_pairs:0,conditional_joint_checks:0,mixture_transform_checks:0,moment_isolation_checks:0,uniform_reduction_checks:0,hidden_correlation_systems:0,evidence_only_loss:0,prior_span_overretention_count:0,uniform_class_undercount:0,noise_states:0,deterministic_classes:0,visible_moments_including_constant:0};
let examples={},ledger=[];
function solve(n,h,A,B,T,w,label){let m=A.length,k=T.length,C=[...A,...T],D=[...B,...T.map(()=>0)],N=1<<(m+k),U=1<<h,fx=walsh(w),mass=w.reduce((a,b)=>a+b,0);
 // Paired elimination maps each accessible latent frequency to one lift's noise frequency.
 let piv=Array(16).fill(null),kernelM=[];for(let i=0;i<C.length;i++){let x=C[i],y=D[i];for(let j=15;x&&j>=0;j--)if(x&(1<<j)){if(piv[j]){x^=piv[j][0];y^=piv[j][1];}else{piv[j]=[x,y];x=-1;break;}}if(x===0)kernelM.push(y);}
 function lift(x){let y=0;for(let j=15;x&&j>=0;j--)if(x&(1<<j)){if(!piv[j])return null;x^=piv[j][0];y^=piv[j][1];}return y;}
 let km=span(kernelM),K=new Set(),lr=[];for(let s=0;s<fx.length;s++)if(fx[s]!==0){let y=lift(s);if(y!==null){lr.push(y);for(let a of km)K.add(a^y);}}
 let direct=new Set(),active=[],ev=new Set(),uniform=new Set();for(let f=0;f<N;f++){let c=xorRows(C,f),d=xorRows(D,f);if(c===0)uniform.add(d);if(fx[c]!==0){direct.add(d);active.push([f,c,d]);if(f<(1<<m))ev.add(d);}stats.frequency_checks++;}
 if(!eqset(K,direct))throw Error("construction");
 let r=rank([...K]),qrank=rank([...kernelM,...lr]);if(r!==qrank)throw Error("rank");
 const priorSpan=span(fx.map((v,i)=>v?i:0)),naive=new Set();for(let f=0;f<N;f++){if(priorSpan.has(xorRows(C,f)))naive.add(xorRows(D,f));stats.prior_support_checks++;}
 if(rank([...naive])>r)stats.prior_span_overretention_count++;
 if(rank([...uniform])<r)stats.uniform_class_undercount++;
 if(rank([...ev])<r)stats.evidence_only_loss++;
 if(K.size<1<<r)stats.hidden_correlation_systems++;
 let joints=[];for(let u=0;u<U;u++){let z=Array(N).fill(0);for(let x=0;x<w.length;x++)z[apply(C,x)^apply(D,u)]+=w[x];joints.push(z);let fz=walsh(z);for(let f=0;f<N;f++){let v=fx[xorRows(C,f)]*(dot(xorRows(D,f),u)?-1:1);if(fz[f]!==v)throw Error("conditional");stats.conditional_joint_checks++;}}
 let vals=[...K].sort((a,b)=>a-b),labels=Array.from({length:U},(_,u)=>vals.map(v=>dot(v,u)).join(""));
 for(let a=0;a<U;a++)for(let b=a;b<U;b++){if((labels[a]===labels[b])!==same(joints[a],joints[b]))throw Error("class");stats.class_pairs++;}
 if(new Set(labels).size!==1<<r)throw Error("count");
 // Uniform-prior rank identity checked regardless of actual prior.
 let ccols=Array.from({length:n},(_,i)=>apply(C,1<<i)),dcols=Array.from({length:h},(_,i)=>apply(D,1<<i));
 if(rank([...uniform])!==rank([...ccols,...dcols])-rank(ccols))throw Error("uniform relation");stats.uniform_reduction_checks++;
 let mu=Array.from({length:U},()=>rnd(7));if(!mu.some(Boolean))mu[0]=1;
 let fm=walsh(mu),mix=Array(N).fill(0);for(let u=0;u<U;u++)for(let y=0;y<N;y++)mix[y]+=mu[u]*joints[u][y];let mz=walsh(mix);
 for(let f=0;f<N;f++){if(mz[f]!==fx[xorRows(C,f)]*fm[xorRows(D,f)])throw Error("mixture");stats.mixture_transform_checks++;}
 // Two legal nuisance priors 2 +/- character isolate each nonzero Fourier frequency.
 for(let v=1;v<U;v++){let a=Array(N).fill(0),b=Array(N).fill(0);for(let u=0;u<U;u++){let s=dot(v,u)?-1:1;for(let y=0;y<N;y++){a[y]+=(2+s)*joints[u][y];b[y]+=(2-s)*joints[u][y];}}if((!same(a,b))!==K.has(v))throw Error("linear visibility");stats.moment_isolation_checks++;}
 stats.systems++;stats.noise_states+=U;stats.deterministic_classes+=1<<r;stats.visible_moments_including_constant+=K.size;
 let rec={label,n,h,A,B,T,prior_weights:w,noise_rank:r,visible_frequencies:vals,uniform_rank:rank([...uniform]),evidence_rank:rank([...ev]),naive_rank:rank([...naive]),class_count:1<<r,moment_count:K.size,prior_mass:mass};
 if(K.size<1<<r&&!examples.hidden_correlation)examples.hidden_correlation=rec;
 if(rank([...naive])>r&&!examples.naive_span)examples.naive_span=rec;
 if(rank([...ev])<r&&!examples.target_refinement)examples.target_refinement=rec;
 ledger.push(rec);return rec;
}
function sparse(n,freq){let base=1+freq.reduce((a,[s,c])=>a+Math.abs(c),0);return Array.from({length:1<<n},(_,x)=>base+freq.reduce((a,[s,c])=>a+(dot(s,x)?-c:c),0));}
for(let f=0;f<420;f++){let n=1+rnd(5),h=1+rnd(4),m=1+rnd(4),k=rnd(3),A=Array.from({length:m},()=>rnd(1<<n)),B=Array.from({length:m},()=>rnd(1<<h)),T=Array.from({length:k},()=>rnd(1<<n)),w;
 if(f%4===0)w=Array(1<<n).fill(1);else if(f%4===1)w=Array.from({length:1<<n},()=>rnd(5));else if(f%4===2)w=sparse(n,Array.from({length:1+rnd(n)},()=>[1+rnd((1<<n)-1),rnd(5)-2]));else w=Array.from({length:1<<n},(_,i)=>i===rnd(1<<n)?2:rnd(2));
 if(!w.some(Boolean))w[0]=1;solve(n,h,A,B,T,w,"random"+f);}
let w=sparse(2,[[1,1],[2,1]]),worked=[];
worked.push(solve(2,2,[1,2],[1,2],[],w,"two_bit_marginals_only"));
worked.push(solve(2,2,[1,2],[1,2],[1],w,"target_reveals_correlation"));
worked.push(solve(2,1,[3],[1],[],w,"intersection_before_span"));
let n=6,rows=Array.from({length:n},(_,i)=>1<<i);
worked.push(solve(n,n,rows,rows,[],sparse(n,rows.map(r=>[r,1])),"six_bit_singleton_moments"));
let result={seed:3862026,stats,worked,examples};if(typeof process!=="undefined"&&process.argv.includes("--full"))result.ledger=ledger;console.log(JSON.stringify(result,null,2));
