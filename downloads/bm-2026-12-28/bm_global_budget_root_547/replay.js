"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]};
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),inv=a=>[a[1],a[0]],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],le=(a,b)=>!lt(b,a),str=a=>a[1]===1n?String(a[0]):a.join("/");
const one=q(1), vals=[q(1,3),q(1,2),one,q(3,2),q(2),q(3),q(4)];
let seed=54720261228>>>0;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
const sub=(a,b)=>(a&b)===a, masks=n=>Array.from({length:1<<n},(_,i)=>i);
function minimal(ms){return ms.filter(m=>!ms.some(k=>k!==m&&sub(k,m))).sort((a,b)=>a-b)}
function union(A,B){return minimal([...new Set(A.flatMap(a=>B.map(b=>a|b)))])}
const mincost=(ms,c)=>ms.length?Math.min(...ms.map(m=>c[m])):null;
function fw(n,edges){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:null));for(const [i,j,v] of edges)if(!d[i][j]||lt(v,d[i][j]))d[i][j]=v;
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(d[i][k])for(let j=0;j<n;j++)if(d[k][j]){let x=mul(d[i][k],d[k][j]);if(!d[i][j]||lt(x,d[i][j]))d[i][j]=x}
 return d.some((r,i)=>lt(r[i],one))?null:d;
}
function bf(n,edges){let d=Array(n).fill(one);for(let k=0;k<n;k++){let ch=false;for(const [i,j,h] of edges){let v=mul(d[i],h);if(lt(v,d[j])){d[j]=v;ch=true}}if(!ch)return true}return false}
function arcs(records,m){return records.flatMap(({id,i,j,l,h})=>m&(1<<id)?[]:[...(h===null?[]:[[i,j,vals[h]]]),...(l===null?[]:[[j,i,inv(vals[l])]])])}
function rect(d,B){return d?d.slice(0,B).map(z=>z.slice(0,B)):null}
function admit(d,y){return !!d&&d.every((row,i)=>row.every((x,j)=>!x||le(y[j],mul(x,y[i]))))}
function anchor(y,n){return y.flatMap((v,i)=>[[n,i,v],[i,n,inv(v)]])}
const record=(id,i,j,l,h=l)=>({id,i,j,l,h});
const C={contracts:0,disjoint:0,shared:0,localMasks:0,globalMasks:0,anchoredChecks:0,unanchoredChecks:0,queries:0,thresholds:0,minimumAntichains:0,disjointCostChecks:0,maxFalseAccept:0,sumFalseReject:0,cheapestUnionFalseReject:0,nonminimalChoices:0,unknownBoundaryCostDiff:0,dominatedPairs:0,contextFamilies:0,contextPairs:0,contextWitnesses:0,realizationFamilies:0,realizationMaskChecks:0};
let rows=[];
function run(name,B,mods,costs,ys){
 const L=costs.length,ms=masks(L),c=ms.map(m=>costs.reduce((s,v,i)=>s+((m>>i&1)?v:0),0));
 const use=mods.map(r=>r.reduce((s,v)=>s|(1<<v.id),0));
 const dis=use.every((m,i)=>use.slice(0,i).every(k=>!(k&m)));C.contracts++;C[dis?"disjoint":"shared"]++;
 const n=B+mods.length;
 // local modules have boundary vertices 0..B-1 and one private vertex B, globally renamed B+i.
 const glob=mods.flatMap((r,k)=>r.map(z=>({...z,i:z.i===B?B+k:z.i,j:z.j===B?B+k:z.j})));
 const projections=mods.map((r,k)=>ms.map(m=>{if(m&~use[k])return undefined;let e=arcs(r,m),d=fw(B+1,e);ck(!!d===bf(B+1,e),"local unanchored");C.localMasks++;return rect(d,B)}));
 // For every global mask combine reduced boundary closures independently of anchored data.
 const gfree=ms.map(m=>{let ds=projections.map((p,i)=>p[m&use[i]]);let e=ds.flatMap(d=>d?d.flatMap((r,i)=>r.flatMap((h,j)=>h?[[i,j,h]]:[])):[]);
 let good=ds.every(Boolean)&&!!fw(B,e),brute=bf(n,arcs(glob,m));ck(good===brute,"unanchored graft");C.unanchoredChecks++;C.globalMasks++;return brute});
 const globFreeCost=mincost(ms.filter(m=>gfree[m]),c);
 const freeLocal=projections.map((p,i)=>mincost(ms.filter(m=>sub(m,use[i])&&!!p[m]),c));
 if(dis&&freeLocal.reduce((a,b)=>a+b,0)!==globFreeCost)C.unknownBoundaryCostDiff++;
 // Only discard a projection pair if subset mask gives the same nonempty region, including all finite sharp bounds.
 function key(d){return d?JSON.stringify(d.map(r=>r.map(x=>x?str(x):null))):"null"}
 const keep=projections.map((p,i)=>ms.filter(m=>sub(m,use[i])&&p[m]&&!ms.some(k=>k!==m&&sub(k,m)&&key(p[k])===key(p[m]))));
 for(let i=0;i<mods.length;i++)C.dominatedPairs+=ms.filter(m=>sub(m,use[i])&&projections[i][m]).length-keep[i].length;
 let queryRows=[];
 for(const y0 of ys){const y=y0.map(i=>vals[i]);C.queries++;
 const local=projections.map((p,i)=>ms.filter(m=>{if(!sub(m,use[i]))return false;let a=admit(p[m],y),b=bf(B+2,[...arcs(mods[i],m),...anchor(y,B+1)]);ck(a===b,"anchored projected receipt");C.anchoredChecks++;return a}));
 const ant=local.map(minimal);C.minimumAntichains+=ant.reduce((s,a)=>s+a.length,0);
 for(let i=0;i<mods.length;i++){
  for(const m of ms.filter(m=>sub(m,use[i])))ck(local[i].includes(m)===ant[i].some(k=>sub(k,m)),"upward closure");
  ck(JSON.stringify(ant[i])===JSON.stringify(minimal(keep[i].filter(m=>admit(projections[i][m],y)))),"dominance");
 }
 let out=ant.reduce(union,[0]),cost=mincost(out,c),all=ms.filter(m=>bf(n+1,[...arcs(glob,m),...anchor(y,n)]));C.globalMasks+=ms.length;
 ck(JSON.stringify(out)===JSON.stringify(minimal(all)),"labelled global minima");
 ck(cost===mincost(all,c),"union optimum");
 const scalar=ant.map(a=>mincost(a,c)),sum=scalar.reduce((a,b)=>a+b,0),max=Math.max(...scalar);
 if(dis){ck(cost===sum,"disjoint minsum");C.disjointCostChecks++}
 else ck(max<=cost&&cost<=sum,"shared bounds");
 const cheapest=ant.map((a,i)=>a.filter(m=>c[m]===scalar[i])).reduce(union,[0]),cheap=mincost(cheapest,c);
 if(cheap>cost)C.nonminimalChoices++;
 for(let B0=0;B0<=c.at(-1);B0++){let expected=all.some(m=>c[m]<=B0);ck(expected===(cost<=B0),"budget gate");C.thresholds++;if(max<=B0&&!expected)C.maxFalseAccept++;if(sum>B0&&expected)C.sumFalseReject++;if(cheap>B0&&expected)C.cheapestUnionFalseReject++}
 if(full)queryRows.push({y:y.map(str),local_minimal_masks:ant,local_cost:scalar,global_minimal_masks:out,global_cost:cost,global_feasible_masks:all,cheapest_only_cost:cheap});
 }
 if(full)rows.push({name,boundary_count:B,records:mods,costs,disjoint:dis,unanchored_global_cost:globFreeCost,unanchored_local_cost:freeLocal,projection_masks:projections.map((p,i)=>ms.filter(m=>sub(m,use[i])).map(m=>({m,projection:p[m]?p[m].map(r=>r.map(x=>x?str(x):null)):null}))),queries:queryRows});
}
run("disjoint fault disagreement",2,[[record(0,0,1,4)],[record(1,0,1,4)]],[1,1],[[2,2],[2,4]]);
run("shared fault agreement",2,[[record(0,0,1,4)],[record(0,0,1,4)]],[1],[[2,2],[2,4]]);
run("noncheapest local optimum required",2,[[record(0,0,2,2),record(1,0,2,4),record(2,0,2,4)],[record(1,0,1,4),record(2,0,1,4)]],[1,1,1],[[2,2]]);
run("unknown common boundary",2,[[record(0,0,1,4)],[record(1,0,1,5)]],[1,1],[[2,2],[2,4],[2,5]]);
for(let k=0;k<180;k++){let B=2+(k%3===0?1:0),M=2+(k%4===0?1:0),L=k%2===0?M*2:5+(k%3),mods=[];
 for(let i=0;i<M;i++){let r=[],N=2+rnd(4);for(let j=0;j<N;j++){let a=rnd(B+1),b=rnd(B);if(b>=a)b++;let l=rnd(vals.length),h=l+rnd(vals.length-l);const mode=rnd(5);if(mode===0)l=null;if(mode===1)h=null;let id=k%2===0?2*i+rnd(2):rnd(L);r.push(record(id,a,b,l,h))}mods.push(r)}
 let costs=Array.from({length:L},()=>1+rnd(4)),ys=Array.from({length:6},()=>[2,...Array.from({length:B-1},()=>rnd(vals.length))]);run("seeded rational "+k,B,mods,costs,ys)
}
// Canonical-context lower bound for all monotone families on three labels.
const m3=masks(3),allA=[];for(let f=0;f<256;f++){let a=m3.filter(m=>f&(1<<m));if(a.every(m=>a.every(k=>m===k||!sub(m,k))))allA.push(a)}
C.contextFamilies=allA.length;const ctx=[];
const c3=[0,1,2,3,4,5,6,7]; // positive distinct costs 1,2,4
for(let i=0;i<allA.length;i++)for(let j=0;j<i;j++){let A=allA[i],B=allA[j];C.contextPairs++;
 let E=m3.find(e=>A.some(m=>sub(m,e))!==B.some(m=>sub(m,e)));ck(E!==undefined,"distinct families");
 let p=mincost(union(A,[E]),c3),q0=mincost(union(B,[E]),c3),b=c3[E],pass=x=>x!==null&&x<=b;ck(pass(p)!==pass(q0),"context distinguish");C.contextWitnesses++;if(full)ctx.push({A,B,required:E,budget:b,costA:p,costB:q0});
}
// Every nonempty upward mask family is realized by disjoint negative-product cycles.
for(let L=1;L<=4;L++){let ms=masks(L);
 for(let f=1;f<(1<<ms.length);f++){let A=ms.filter(m=>f&(1<<m));if(!A.every(m=>A.every(k=>m===k||!sub(m,k))))continue;
 let bad=ms.filter(e=>!A.some(a=>sub(a,e))),maxbad=bad.filter(e=>!bad.some(d=>d!==e&&sub(e,d)));
 let n=0,es=[];for(const e of maxbad){let labels=Array.from({length:L},(_,j)=>j).filter(j=>!(e&(1<<j)));let k=labels.length;
 if(k===1){es.push([n,n+1,q(1,2),labels[0]],[n+1,n,one,labels[0]]);n+=2}
 else{labels.forEach((id,j)=>es.push([n+j,n+(j+1)%k,j===0?q(1,2):one,id]));n+=k}
 }
 for(const m of ms){let good=bf(n||1,es.filter(e=>!(m&(1<<e[3]))));ck(good===A.some(a=>sub(a,m)),"antichain graph realization");C.realizationMaskChecks++}
 C.realizationFamilies++;
 if(full)ctx.push({kind:"cycle realization",labels:L,antichain:A,maximal_bad:maxbad,edges:es.map(([i,j,v,id])=>[i,j,str(v),id])});
 }
}
const out={schema:"bm-run547",counts:C,assertions:checks,full_rows:rows.length||C.contracts,context_rows:C.contextWitnesses+C.realizationFamilies};
if(full){out.schema="bm-run547-full";out.ratio_values=vals.map(str);out.rows=rows;out.contexts=ctx}
console.log(JSON.stringify(out));
