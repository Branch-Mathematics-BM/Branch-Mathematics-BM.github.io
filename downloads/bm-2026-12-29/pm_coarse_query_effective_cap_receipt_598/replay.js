"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};let checks=0,groups=0,starts=0,concrete=0,receipts=0,allClasses=0,rounds=0,exceptionStarts=0,collapsed=0,pairChecks=0,wordChecks=0,properSavings=0,delayChecks=0;
const A=(v,m)=>{checks++;if(!v)throw Error(m);},prod=a=>a.reduce((x,y)=>x*y,1),bits=n=>Math.ceil(Math.log2(n));
function graph(n,b){let g=Array.from({length:n},()=>[]),k=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){if(b&(1<<k))g[i].push(j);k++;}return g;}
function vectors(M){let a=[[]];for(let v of M)a=a.flatMap(h=>Array.from({length:v+1},(_,i)=>[...h,i]));return a;}
function eff(q){let c=q.length-1;while(c&&q[c-1]===q[c])c--;return c;}
function horizon(q,c,a,b){
 let M=q.length-1,k=null;for(let i=0;i<=M;i++)if(q[Math.min(M,a+i)]!==q[Math.min(M,b+i)]){k=i;break;}
 A((k===null)===(Math.min(a,c)===Math.min(b,c)),"local quotient");pairChecks++;
 if(k!==null){let l=c-1-Math.min(a,b);A(k<=l,"last-change bound");A(q[Math.min(M,a+l)]!==q[Math.min(M,b+l)],"explicit witness");}
 return k;
}
function run(g,Q,label,allStarts){
 const n=Q.length,M=Q.map(q=>q.length-1),C=Q.map(eff),vs=vectors(M),S=[],idx=new Map(),key=(r,o,h)=>[r,o,...h].join(",");
 const proj=h=>h.map((v,i)=>Math.min(v,C[i]));
 for(const h of vs)for(let r=0;r<n;r++)for(let o=0;o<2;o++)if(!o||h[r]){idx.set(key(r,o,h),S.length);S.push({r,o,h});}
 let R=g.map((_,r)=>{let seen=new Set([r]),q=[r];for(let v of q)for(let w of g[v])if(!seen.has(w)){seen.add(w);q.push(w);}return [...seen].sort((a,b)=>a-b);});
 let SCC=R.map((a,r)=>a.filter(s=>R[s].includes(r))),T=[],O=[];
 for(let {r,o,h} of S){let k=h.slice();if(!o)k[r]=Math.min(M[r],k[r]+1);let t=[idx.get(key(r,1,k)),idx.get(key(r,0,h))],status=[1,1];for(let s=0;s<n;s++){let ok=!o&&g[r].includes(s);t.push(idx.get(key(ok?s:r,o,h)));status.push(+ok);}T.push(t);O.push([o?"H":r,Q[r][h[r]],...status].join(","));}
 let p=O.map(()=>0),size=0;while(true){let d=new Map(),q=O.map((o,i)=>{let k=o+"|"+T[i].map(j=>p[j]).join(",");if(!d.has(k))d.set(k,d.size);return d.get(k);});rounds++;p=q;if(d.size===size)break;size=d.size;}
 const qi=S.map(({r,o,h})=>[r,o,...R[r].map(i=>Math.min(C[i],h[i]))].join(","));let a=new Map(),b=new Map();
 for(let i=0;i<S.length;i++){let x=qi[i],y=p[i];A(!a.has(x)||a.get(x)===y,"quotient -> machine");A(!b.has(y)||b.get(y)===x,"machine -> quotient");a.set(x,y);b.set(y,x);}
 let Nall=R.reduce((z,v,r)=>z+(C[r]+1+Math.max(1,C[r]))*prod(v.filter(s=>s!==r).map(s=>C[s]+1)),0),Nexact=R.reduce((z,v,r)=>z+(2*M[r]+1)*prod(v.filter(s=>s!==r).map(s=>M[s]+1)),0);A(a.size===Nall&&size===Nall,"all count");A(Nall<=Nexact,"all savings");if(Nall<Nexact)properSavings++;allClasses+=Nall;
 // Verify projected command law on every concrete state, and explicit witness for all local count pairs.
 for(let i=0;i<S.length;i++){let {r,o,h}=S[i],z=proj(h),z2=z.slice();if(!o)z2[r]=Math.min(C[r],z2[r]+1);let t=T[i];A(qi[t[0]]===[r,1,...R[r].map(s=>z2[s])].join(","),"open quotient");A(Q[r][z[r]]===Q[r][h[r]],"query quotient");A(qi[t[1]]===[r,0,...R[r].map(s=>z[s])].join(","),"close quotient");for(let s=0;s<n;s++){let rr=!o&&g[r].includes(s)?s:r;A(qi[t[s+2]]===[rr,o,...R[rr].map(j=>z[j])].join(","),"replace quotient");}}
 for(let r=0;r<n;r++)for(let a=0;a<=M[r];a++)for(let b=a+1;b<=M[r];b++){
   let k=horizon(Q[r],C[r],a,b);if(k===null){collapsed++;continue;}
   for(let o=0;o<2;o++)if(!o||a>0){let ha=M.map(()=>0),hb=M.map(()=>0);ha[r]=a;hb[r]=b;let i=idx.get(key(r,o,ha)),j=idx.get(key(r,o,hb));if(k>0){if(o){i=T[i][1];j=T[j][1];}for(let t=0;t<k;t++){i=T[i][0];j=T[j][0];if(t+1<k){i=T[i][1];j=T[j][1];}}}A(Q[r][S[i].h[r]]!==Q[r][S[j].h[r]],"witness commands");wordChecks++; if(n===1){let aa=idx.get(key(r,o,ha)),bb=idx.get(key(r,o,hb)),seen=new Set([aa+","+bb]),BFS=[[aa,bb,0]],found=null;for(let [u,v,d] of BFS){if(O[u]!==O[v]){found=d;break;}for(let act=0;act<T[u].length;act++){let x=T[u][act],y=T[v][act],k=x+","+y;if(!seen.has(k)){seen.add(k);BFS.push([x,y,d+1]);}}}A(found===(k?2*k-1+o:0),"minimum singleton command delay");delayChecks++;}}
 }
 let fixtures=new Set();
 if(allStarts)S.forEach((_,i)=>fixtures.add(i));else for(let r=0;r<n;r++)for(let h of [M.map(()=>0),M.slice(),M.map(m=>Math.min(1,m)),M.map((m,j)=>(r+j)%(m+1)),M.map((m,j)=>Math.max(0,C[j]-1))])for(let o=0;o<2;o++)if(!o||h[r])fixtures.add(idx.get(key(r,o,h)));
 let group={label,g,Q,M,C,Nall,Nexact,states:S.length,fixtures:[]};
 for(let start of fixtures){starts++;let {r:r0,o:o0,h:original}=S[start],h0=proj(original),L=C.map((c,i)=>c-h0[i]+1),blocks=[],N=0;
   for(let r of R[r0]){let c=SCC[r],D=prod(c.map(i=>L[i])),H=D/L[r]*Math.max(1,L[r]-1);blocks.push({r,c,D,H,off:N});N+=D+H;}
   let regular=N,exc=!!o0&&h0[r0]<C[r0];if(exc){N++;exceptionStarts++;}
   function encode({r,o,h}){
     let z=blocks.find(z=>z.r===r);A(!!z,"revision");let {c,D,off}=z;
     for(let s of R[r])if(!c.includes(s))A(h[s]===h0[s],"fixed downstream");
     if(o&&h[r]<Math.min(C[r],h0[r]+1)){A(exc&&r===r0&&R[r].every(s=>h[s]===h0[s]),"exception");return regular;}
     let j=0,k=1;for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=C[s]-lo+1;A(h[s]>=lo&&h[s]<=C[s],"range");j+=(h[s]-lo)*k;k*=l;}return off+(o?D:0)+j;
   }
   function decode(i){
     A(i>=0&&i<N,"code bound");if(exc&&i===regular)return {r:r0,o:o0,h:h0.slice()};
     let z=blocks.find(z=>i>=z.off&&i<z.off+z.D+z.H),{r,c,D,off}=z,j=i-off,o=+(j>=D),h=h0.slice();if(o)j-=D;
     for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=C[s]-lo+1;h[s]=lo+j%l;j=Math.floor(j/l);}A(j===0,"digits");return {r,o,h};
   }
   let seen=new Set([start]),queue=[start],classes=new Map(),codes=new Map();
   for(let i of queue){for(let j of T[i])if(!seen.has(j)){seen.add(j);queue.push(j);}let state=S[i],c=p[i],k=encode({r:state.r,o:state.o,h:proj(state.h)});A(!classes.has(c)||classes.get(c)===k,"class code");A(!codes.has(k)||codes.get(k)===c,"code class");classes.set(c,k);codes.set(k,c);let d=decode(k);A([d.r,d.o,...R[d.r].map(s=>d.h[s])].join(",")===qi[i],"decode");}
   A(classes.size===N&&codes.size===N,"fixed count");for(let k=0;k<N;k++){A(codes.has(k),"contiguous");A(encode(decode(k))===k,"inverse");}A(N<=Nall,"subset");
   concrete+=seen.size;receipts+=N;let w=bits(N),w0=bits(Nall);hist[w+"/"+w0]=(hist[w+"/"+w0]||0)+1;
   if(full)group.fixtures.push({r0,o0,original,h0,N,regular,exc,concrete:seen.size,bits:w,blocks,codeClasses:[...codes].sort((a,b)=>a[0]-b[0])});
 }
 groups++;if(full)raw.push(group);return {C,Nall,Nexact};
}
function patterns(max){let p=[];for(let M=1;M<=max;M++)for(let i=0;i<2**(M+1);i++)p.push(Array.from({length:M+1},(_,j)=>(i>>j)&1));return p;}
for(let Q of patterns(6))run([[]],[Q],"singleton:"+Q.join(""),true);
let P=patterns(3);for(let b=0;b<4;b++)for(let a of P)for(let c of P)run(graph(2,b),[a,c],"pair:"+b+":"+a.join("")+":"+c.join(""),false);
let seed=598;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}
for(let n of [3,4,5])for(let i=0;i<(n===3?64:12);i++){let b=n===3?i:rand()%(2**(n*(n-1))),Q=Array.from({length:n},()=>Array.from({length:2+rand()%3},()=>rand()%3));run(graph(n,b),Q,"seed:"+n+":"+i,false);}
let ex={};for(let [name,Q] of [["threshold",Array.from({length:16},(_,i)=>+(i>=3))],["parity",Array.from({length:16},(_,i)=>i%2)],["constant",Array(16).fill(0)]])ex[name]=run([[]],[Q],name,true);
A(ex.threshold.Nall===7&&ex.parity.Nall===31&&ex.constant.Nall===2,"examples");
const summary={run:598,checks,groups,starts,concrete,receipts,allClasses,rounds,exceptionStarts,collapsed,pairChecks,wordChecks,delayChecks,properSavings,examples:ex,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
