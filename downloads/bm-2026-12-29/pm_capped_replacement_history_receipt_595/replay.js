"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};
let checks=0,graphs=0,starts=0,concrete=0,receipts=0,allClasses=0,rounds=0,codecChecks=0,exceptionStarts=0,jumps=0,example=null;
function A(x,m){checks++;if(!x)throw Error(m);}
function prod(a){return a.reduce((x,y)=>x*y,1);}
function bits(n){return Math.ceil(Math.log2(n));}
function graph(n,b){let g=Array.from({length:n},()=>[]),k=0;for(let r=0;r<n;r++)for(let s=0;s<n;s++)if(r!==s){if(b&(1<<k))g[r].push(s);k++;}return g;}
function vectors(M){let a=[[]];for(const m of M)a=a.flatMap(h=>Array.from({length:m+1},(_,i)=>[...h,i]));return a;}
function run(g,M,label,allStarts){
 const n=M.length,vs=vectors(M),S=[],idx=new Map(),key=(r,o,h)=>[r,o,...h].join(",");
 for(const h of vs)for(let r=0;r<n;r++)for(let o=0;o<2;o++)if(!o||h[r]){idx.set(key(r,o,h),S.length);S.push({r,o,h});}
 let R=g.map((_,r)=>{let seen=new Set([r]),q=[r];for(const v of q)for(const w of g[v])if(!seen.has(w)){seen.add(w);q.push(w);}return [...seen].sort((a,b)=>a-b);});
 let C=R.map((a,r)=>a.filter(s=>R[s].includes(r))),T=[],O=[];
 for(const {r,o,h} of S){
   let k=h.slice();if(!o)k[r]=Math.min(M[r],k[r]+1);
   let t=[idx.get(key(r,1,k)),idx.get(key(r,0,h))],status=[1,1];
   for(let s=0;s<n;s++){let ok=!o&&g[r].includes(s);t.push(idx.get(key(ok?s:r,o,h)));status.push(+ok);}
   T.push(t);O.push([o?"H":r,h[r],...status].join(","));
 }
 let p=O.map((_,i)=>0),size=0;
 while(true){let d=new Map(),q=O.map((o,i)=>{let k=o+"|"+T[i].map(j=>p[j]).join(",");if(!d.has(k))d.set(k,d.size);return d.get(k);});rounds++;p=q;if(d.size===size)break;size=d.size;}
 let qi=S.map(({r,o,h})=>[r,o,...R[r].map(i=>h[i])].join(",")),a=new Map(),b=new Map();
 for(let i=0;i<S.length;i++){let x=qi[i],y=p[i];A(!a.has(x)||a.get(x)===y,"quotient -> machine");A(!b.has(y)||b.get(y)===x,"machine -> quotient");a.set(x,y);b.set(y,x);}
 let Nall=R.reduce((z,v,r)=>z+(2*M[r]+1)*prod(v.filter(s=>s!==r).map(s=>M[s]+1)),0);A(a.size===Nall&&size===Nall,"all count");allClasses+=Nall;
 let fixtures=new Set();
 if(allStarts)S.forEach((_,i)=>fixtures.add(i));
 else for(let r=0;r<n;r++)for(const h of [M.map(()=>0),M.slice(),M.map(m=>Math.min(1,m)),M.map((m,j)=>(r+j)%(m+1))])for(let o=0;o<2;o++)if(!o||h[r])fixtures.add(idx.get(key(r,o,h)));
 let group={label,g,M,Nall,states:S.length,fixtures:[]};
 for(let start of fixtures){
   starts++;let {r:r0,o:o0,h:h0}=S[start],L=M.map((m,i)=>m-h0[i]+1),blocks=[],N=0;
   for(let r of R[r0]){let c=C[r],D=prod(c.map(i=>L[i])),H=D/L[r]*Math.max(1,L[r]-1);blocks.push({r,c,D,H,off:N});N+=D+H;}
   let regular=N,exc=!!o0&&h0[r0]<M[r0];if(exc){N++;exceptionStarts++;}
   if(bits(N)>bits(regular)){jumps++;if(!example||n<example.M.length)example={g,M,r0,o0,h0,regular,N};}
   function encode({r,o,h}){
     const z=blocks.find(z=>z.r===r);A(!!z,"revision");let {c,D,off}=z;
     for(let s of R[r])if(!c.includes(s))A(h[s]===h0[s],"fixed downstream");
     if(o&&h[r]<Math.min(M[r],h0[r]+1)){A(exc&&r===r0&&R[r].every(s=>h[s]===h0[s]),"exception");return regular;}
     let j=0,k=1;for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=M[s]-lo+1;A(h[s]>=lo&&h[s]<=M[s],"range");j+=(h[s]-lo)*k;k*=l;}
     return off+(o?D:0)+j;
   }
   function decode(i){
     A(i>=0&&i<N,"code bound");
     if(exc&&i===regular)return {r:r0,o:o0,h:h0.slice()};
     let z=blocks.find(z=>i>=z.off&&i<z.off+z.D+z.H),{r,c,D,off}=z,j=i-off,o=+(j>=D),h=h0.slice();if(o)j-=D;
     for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=M[s]-lo+1;h[s]=lo+j%l;j=Math.floor(j/l);}A(j===0,"digits");return {r,o,h};
   }
   let seen=new Set([start]),queue=[start],classes=new Map(),codes=new Map();
   for(let i of queue){for(let j of T[i])if(!seen.has(j)){seen.add(j);queue.push(j);}let c=p[i],k=encode(S[i]);A(!classes.has(c)||classes.get(c)===k,"class code");A(!codes.has(k)||codes.get(k)===c,"code class");classes.set(c,k);codes.set(k,c);let d=decode(k);A([d.r,d.o,...R[d.r].map(s=>d.h[s])].join(",")===qi[i],"decode");codecChecks++;}
   A(classes.size===N&&codes.size===N,"fixed count");for(let k=0;k<N;k++){A(codes.has(k),"contiguous");let d=decode(k);A(encode(d)===k,"inverse");}
   A(N<=Nall,"subset");
   concrete+=seen.size;receipts+=N;let w=bits(N),w0=bits(Nall);hist[w+"/"+w0]=(hist[w+"/"+w0]||0)+1;
   group.fixtures.push({r0,o0,h0,N,regular,exc,concrete:seen.size,bits:w,blocks,codeClasses:[...codes].sort((a,b)=>a[0]-b[0])});
 }
 graphs++;if(full)raw.push(group);
}
for(let n=1;n<=3;n++)for(let g=0;g<2**(n*(n-1));g++)for(let v of vectors(Array(n).fill(2)))run(graph(n,g),v.map(x=>x+1),n+":"+g+":"+v.join(""),n<=2);
let seed=595;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let n of [4,5])for(let i=0;i<12;i++){let g=graph(n,rand()%(2**(n*(n-1)))),M=Array.from({length:n},()=>1+rand()%3);run(g,M,"seed:"+n+":"+i,false);}
A(!!example,"width jump");
const summary={run:595,checks,graphs,starts,concrete,receipts,allClasses,rounds,codecChecks,exceptionStarts,jumps,example,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
