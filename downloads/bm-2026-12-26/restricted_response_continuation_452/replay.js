// Run 452: GURF+BM restricted continuation receiver, no external inputs.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=452202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const R=(l,u)=>Array.from({length:Math.max(0,u-l+1)},(_,i)=>l+i);
const B=([n,a,b])=>[Math.max(0,a+b-n),Math.min(a,b)],active=([n,a,b],k)=>4*Math.abs(n*k-a*b)>a*(n-a)?1:0;
const add=(M,k,v)=>M.set(k,(M.get(k)||0n)+v);
const ser=M=>[...M].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>[JSON.parse(k),v.toString()]);
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+" "+JSON.stringify([a,b]))};
const stat={fixtures:0,inconsistent:0,bruteVectors:0,compatibleVectors:0,initialChecks:0,appendChecks:0,pinChecks:0,countCells:0,compressed:0,hiddenPolyCells:0,trimmedCells:0,rows:0};
function graph(F){
 let n=F.m.length,A=Array.from({length:n},()=>[]),s=Array(n).fill(0),d=Array(n).fill(0),parts=[];
 for(const [i,j,p] of F.e){A[i].push([j,p]);A[j].push([i,p])}
 for(let r=0;r<n;r++)if(!s[r]){
  let Q=[r],l=-Infinity,u=Infinity,pin=null;s[r]=1;
  for(let i of Q){let [a,b]=B(F.m[i]);if(s[i]===1){l=Math.max(l,a-d[i]);u=Math.min(u,b-d[i])}else{l=Math.max(l,d[i]-b);u=Math.min(u,d[i]-a)}
   for(let [j,p] of A[i])if(!s[j]){s[j]=-s[i];d[j]=p-d[i];Q.push(j)}else{let c=s[i]+s[j],b=p-d[i]-d[j];if(!c){if(b)return null}else{let t=b/c;if(!Number.isInteger(t)||(pin!==null&&pin!==t))return null;pin=t}}
  }
  if(pin!==null){l=Math.max(l,pin);u=Math.min(u,pin)}if(u<l)return null;
  parts.push({nodes:Q,opts:R(l,u).map(t=>{let k=Q.map(i=>s[i]*t+d[i]);return {t,k,C:k.reduce((a,b)=>a+b,0),H:k.reduce((a,b,j)=>a+active(F.m[Q[j]],b),0)}})})
 }
 return parts
}
function receipt(F){
 let parts=graph(F),J=new Map;if(!parts)return {J,poly:0,trim:0,hidden:0};
 let exposed=parts.filter(p=>p.nodes.some(i=>F.S.includes(i))),hidden=parts.filter(p=>p.nodes.every(i=>!F.S.includes(i)));
 let P=new Map([["0,0",1n]]);
 for(let p of hidden){let Q=new Map;for(let [key,v] of P){let [a,b]=key.split(",").map(Number);for(let o of p.opts)add(Q,[a+(F.K===null?0:o.C),b+o.H].join(","),v)}P=Q}
 // Enumerate exposed profiles only; hidden never expanded.
 let ex=[],v=Array(F.m.length);
 function walk(i,C,H){if(i===exposed.length){ex.push({x:F.S.map(i=>v[i]),C,H});return}
 let p=exposed[i];for(let o of p.opts){p.nodes.forEach((j,k)=>v[j]=o.k[k]);walk(i+1,C+o.C,H+o.H)}}
 walk(0,0,0);let residual=new Set(ex.map(o=>F.K===null?0:F.K-o.C));
 let G=new Map;for(let [k,v] of P){let [c,h]=k.split(",").map(Number);if(!residual.has(c))continue;if(!G.has(c))G.set(c,[]);G.get(c).push([h,v])}
 for(let o of ex)for(let [h,v] of G.get(F.K===null?0:F.K-o.C)||[])add(J,JSON.stringify([...o.x,o.H+h]),v);
 return {J,poly:P.size,trim:[...G.values()].reduce((a,b)=>a+b.length,0),hidden:hidden.length}
}
function original(F){let v=[],W=[];function walk(i){if(i===F.m.length){stat.bruteVectors++;if(F.e.every(([a,b,p])=>v[a]+v[b]===p)&&(F.K===null||v.reduce((a,b)=>a+b,0)===F.K))W.push(v.slice());return}for(let k of R(...B(F.m[i]))){v.push(k);walk(i+1);v.pop()}}walk(0);stat.compatibleVectors+=W.length;return W}
function direct(F,W){let J=new Map;for(let w of W)add(J,JSON.stringify([...F.S.map(i=>w[i]),w.reduce((a,b,j)=>a+active(F.m[j],b),0)]),1n);return J}
function pred(q,x){return q.length===4?x[q[0]]>=q[2]&&x[q[0]]<=q[3]:x[q[0]]+x[q[1]]===q[2]}
function filter(J,q){let M=new Map;for(let [k,v] of J)if(pred(q,JSON.parse(k)))M.set(k,v);return M}
function target(J){let M=new Map;for(let [k,v] of J)add(M,JSON.stringify(JSON.parse(k).at(-1)),v);return ser(M)}
function evaluate(F){
 let W=original(F),z=receipt(F),J=z.J,raw=ser(J),baseW=W.slice();stat.fixtures++;stat.initialChecks++;
 eq(raw,ser(direct(F,W)),"initial J");if(!W.length)stat.inconsistent++;if(J.size<W.length)stat.compressed++;stat.rows+=J.size;stat.hiddenPolyCells+=z.poly;stat.trimmedCells+=z.poly-z.trim;
 // Every legal exact pin combination, including impossible ones, differentiates joint target receipts.
 let x=[],pins=[];
 function walk(i){if(i===F.S.length){let Q=J;for(let j=0;j<x.length;j++)Q=filter(Q,[j,j,x[j],x[j]]);
 let w=baseW.filter(w=>F.S.every((k,j)=>w[k]===x[j]));
 eq(ser(Q),ser(direct(F,w)),"pinned J");stat.pinChecks++;stat.countCells+=Q.size;pins.push([x.slice(),target(Q)]);return}
 for(let k of R(...B(F.m[F.S[i]]))){x.push(k);walk(i+1);x.pop()}}
 walk(0);
 // Repeated append interactions on exposed coordinates only, compare against original filtered worlds.
 let steps=[];for(let t=0;t<9&&F.S.length;t++){
 let i=rnd(F.S.length),q;if(F.S.length>1&&rnd(2)){let j=(i+1+rnd(F.S.length-1))%F.S.length;
 let p=W.length&&rnd(5)?W[rnd(W.length)][F.S[i]]+W[rnd(W.length)][F.S[j]]:rnd(7);q=[i,j,p]}
 else{let [a,b]=B(F.m[F.S[i]]),v=a+rnd(b-a+1),u=v+rnd(b-v+1);if(W.length&&rnd(3)){v=W[rnd(W.length)][F.S[i]];u=v+rnd(b-v+1)}q=[i,i,v,u]}
 J=filter(J,q);W=W.filter(w=>pred(q,F.S.map(j=>w[j])));eq(ser(J),ser(direct(F,W)),"append J");stat.appendChecks++;stat.countCells+=J.size;steps.push({q,J:ser(J),target:target(J)})
 }
 return {raw,hiddenPolynomialCells:z.poly,retainedCells:z.trim,compatible:baseW.length,target:target(new Map(raw.map(([k,v])=>[JSON.stringify(k),BigInt(v)]))),pins,steps}
}
const m=Array.from({length:4},()=>[4,2,2]),S=[0];
const cases=[
 {name:"marginal A",m,S,K:3,e:[[0,1,1],[0,2,1]]},
 {name:"marginal B",m,S,K:3,e:[[0,1,1],[0,2,2]]},
 {name:"same support A",m,S,K:1,e:[[2,3,0]]},
 {name:"same support B",m,S,K:1,e:[]},
 {name:"same joint A",m,S,K:1,e:[[0,1,0]]},
 {name:"same joint B",m,S,K:1,e:[[0,2,0]]}
];
for(let z=0;z<1200;z++){let n=2+rnd(7),m=R(0,n-1).map(()=>{let N=3+rnd(5);return [N,1+rnd(N-1),rnd(N+1)]}),w=m.map(a=>{let [l,u]=B(a);return l+rnd(u-l+1)}),e=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(9)===0)e.push([i,j,w[i]+w[j]+(rnd(30)===0?1:0)]);
 let K=rnd(5)===0?null:w.reduce((a,b)=>a+b,0)+(rnd(20)===0?1:0);
 let S=R(0,n-1).filter(()=>rnd(3)===0).slice(0,4);cases.push({m,S,K,e})}
let ledger=cases.map(F=>({F,result:evaluate(F)})),examples=ledger.slice(0,6).map(({F,result})=>({name:F.name,J:result.raw,target:result.target}));
eq(examples[0].target,examples[1].target,"same H marginal");
function xm(J){let M=new Map;for(let [k,v] of J)add(M,JSON.stringify(k.slice(0,-1)),BigInt(v));return ser(M)}
eq(xm(examples[0].J),xm(examples[1].J),"same visible marginal");if(JSON.stringify(examples[0].J)===JSON.stringify(examples[1].J))throw Error("joint collision failed");
eq(examples[2].J.map(x=>x[0]),examples[3].J.map(x=>x[0]),"same support");if(JSON.stringify(examples[2].J)===JSON.stringify(examples[3].J))throw Error("counts did not differ");
eq(examples[4].J,examples[5].J,"same joint");
let hiddenA=original(cases[4]).filter(w=>w[1]===1).length,hiddenB=original(cases[5]).filter(w=>w[1]===1).length;eq([hiddenA,hiddenB],[0,1],"new hidden query separates");
const choose=(n,k)=>{let c=1n;if(k<0||k>n)return 0n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c};
let large={m:R(0,59).map(()=>[2,1,1]),S:[0,1],K:30,e:[]},z=receipt(large),L=ser(z.J);for(let [k,v] of L)eq(v,choose(58,30-k[0]-k[1]).toString(),"binomial");
eq([...z.J.values()].reduce((a,b)=>a+b,0n).toString(),choose(60,30).toString(),"large count");
let output={scope:"synthetic fixed-domain restricted append",stat,examples,extraHiddenQuery:[hiddenA,hiddenB],large:{n:60,visible:2,K:30,total:choose(60,30).toString(),hiddenPolynomialCells:z.poly,retainedCells:z.trim,rows:L}};if(full)output.ledger=ledger;console.log(JSON.stringify(output,null,2));
