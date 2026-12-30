// Run 638: interval connectivity thresholds; homogeneous BigInt rational LP vertices.
let seed=638;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
function norm(v){if(v.at(-1)<0n)v=v.map(x=>-x);let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v}
const cmp=(p,q)=>{let z=p[0]*q[1]-q[0]*p[1];return z<0n?-1:z>0n?1:0},eq=(p,q)=>cmp(p,q)===0,min=(p,q)=>cmp(p,q)<=0?p:q,max=(p,q)=>cmp(p,q)>=0?p:q,key=p=>p.join(","),st=p=>p.map(String),zero=[0n,1n];
let C={assertions:0,fixtures:0,regimes:0,edges:0,lpSystems:0,lpFeasible:0,slicePairs:0,sliceVertices:0,scales:0,edgeChecks:0,nodeChecks:0,componentChecks:0,strictTargetLawGap:0,lateBirthIncrease:0,allBornChecks:0};function ck(x,m){C.assertions++;if(!x)throw Error(m)}
function det(A){let n=A.length;if(n===1)return A[0][0];if(n===2)return A[0][0]*A[1][1]-A[0][1]*A[1][0];let s=0n;for(let j=0;j<n;j++)if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function vertex(rows){let A=rows.map(r=>r.slice(0,-1)),d=det(A);if(!d)return null;let p=Array.from({length:A.length},(_,j)=>det(A.map((r,i)=>r.map((x,k)=>k===j?rows[i].at(-1):x))));return norm([...p,d])}
function inside(p,H){return H.every(h=>h.slice(0,-1).reduce((s,x,i)=>s+x*p[i],0n)<=h.at(-1)*p.at(-1))}
function enumVerts(H,d,kind){let v=new Map();function go(ix,start){if(ix.length===d){C[kind==="lp"?"lpSystems":"slicePairs"]++;let p=vertex(ix.map(i=>H[i]));if(p&&inside(p,H)){C[kind==="lp"?"lpFeasible":"sliceVertices"]++;v.set(key(p),p)}return}for(let i=start;i<=H.length-(d-ix.length);i++)go([...ix,i],i+1)}go([],0);return [...v.values()]}
const box=[[1,0,1],[-1,0,0],[0,1,1],[0,-1,0]],tri=[[-1,0,0],[0,-1,0],[1,1,1]];
function primitives(rows){return rows.flatMap(([a,b,c,w])=>[[a,b,c,w],[-a,-b,-c,w]].map(x=>x.map(BigInt)))}
function cap(ls){return ls.map(([a,b,c,w])=>norm([c,w])).reduce(max)}
function lp(K,ls,ms=null){let d=ms?4:3,H,U;if(ms){U=max(cap(ls),cap(ms));H=[...K.map(([a,b,c])=>[a,b,0n,0n,c]),...K.map(([a,b,c])=>[a,0n,b,0n,c]),...ls.map(([a,b,c,w])=>[a,b,0n,-w,-c]),...ms.map(([a,b,c,w])=>[a,0n,b,-w,-c]),[0n,0n,0n,-1n,0n],[0n,0n,0n,U[1],U[0]]]}else{U=cap(ls);H=[...K.map(([a,b,c])=>[a,b,0n,c]),...ls.map(([a,b,c,w])=>[a,b,-w,-c]),[0n,0n,-1n,0n],[0n,0n,U[1],U[0]]]}let vs=enumVerts(H,d,"lp");ck(vs.length>0,"epigraph empty");let vals=vs.map(p=>norm([p[d-1],p[d]])),m=vals.reduce(min);return {m,witness:vs[vals.findIndex(x=>eq(x,m))]}}
function slice(K,ls,lambda){let [n,d]=lambda,H=[...K,...ls.map(([a,b,c,w])=>[a*d,b*d,w*n-c*d])];let vs=enumVerts(H,2,"slice");if(!vs.length)return null;let h=vs.map(p=>norm([p[0],p[2]]));return [h.reduce(min),h.reduce(max)]}
function merge(intervals){let I=intervals.filter(Boolean).sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1])),out=[];for(let i of I){if(out.length&&cmp(i[0],out.at(-1)[1])<=0)out[out.length-1]=[out.at(-1)[0],max(i[1],out.at(-1)[1])];else out.push(i)}return out}
function overlap(a,b){return !!a&&!!b&&cmp(max(a[0],b[0]),min(a[1],b[1]))<=0}
function parts(n,birth,edges,scale){let par=Array.from({length:n},(_,i)=>i),find=i=>{while(par[i]!==i)i=par[i];return i};for(let e of edges)if(cmp(e.k,scale)<=0){let a=find(e.a),b=find(e.b);par[a]=b}let m=new Map();for(let i=0;i<n;i++)if(cmp(birth[i],scale)<=0){let j=find(i);if(!m.has(j))m.set(j,[]);m.get(j).push(i)}return [...m.values()]}
function mst(n,edges){let par=Array.from({length:n},(_,i)=>i),find=i=>{while(par[i]!==i)i=par[i];return i},t=zero,chosen=[];for(let e of [...edges].sort((a,b)=>cmp(a.k,b.k))){let a=find(e.a),b=find(e.b);if(a!==b){par[a]=b;t=max(t,e.k);chosen.push([e.a,e.b])}}ck(chosen.length===n-1,"mst");return {t,chosen}}
let raw=[],summary=[];
function run(id,KK,rows){C.fixtures++;let K=KK.map(x=>x.map(BigInt)),G=rows.map(primitives),n=G.length;C.regimes+=n;let birthLP=G.map(g=>lp(K,g)),birth=birthLP.map(r=>r.m),edges=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){C.edges++;let edge=lp(K,G[a],G[b]),shared=lp(K,[...G[a],...G[b]]),k=edge.m;ck(cmp(k,max(birth[a],birth[b]))>=0&&cmp(k,shared.m)<=0,"bounds");if(cmp(k,shared.m)<0)C.strictTargetLawGap++;edges.push({a,b,k,law:shared.m,witness:edge.witness,lawWitness:shared.witness})}
let E=[...new Map([zero,...birth,...edges.map(x=>x.k)].map(x=>[key(x),x])).values()].sort(cmp),scales=[...E];for(let i=1;i<E.length;i++)scales.push(norm([E[i-1][0]*E[i][1]+E[i][0]*E[i-1][1],2n*E[i-1][1]*E[i][1]]));let m=E.at(-1);scales.push(norm([m[0]+m[1],m[1]]));scales.sort(cmp);let records=[],lastCount=0,first=null,bm=birth.reduce(max),tree=mst(n,edges),threshold=max(bm,tree.t);
for(let scale of scales){C.scales++;let I=G.map(g=>slice(K,g,scale)),components=parts(n,birth,edges,scale),merged=merge(I);for(let i=0;i<n;i++){ck(Boolean(I[i])===(cmp(scale,birth[i])>=0),"birth");C.nodeChecks++}
for(let e of edges){ck(overlap(I[e.a],I[e.b])===(cmp(scale,e.k)>=0),"edge");C.edgeChecks++}
ck(merged.length===components.length,"component number");let hulls=components.map(ids=>[ids.map(i=>I[i][0]).reduce(min),ids.map(i=>I[i][1]).reduce(max)]).sort((a,b)=>cmp(a[0],b[0]));ck(hulls.every((h,i)=>eq(h[0],merged[i][0])&&eq(h[1],merged[i][1])),"component intervals");C.componentChecks++;
if(lastCount>0&&merged.length>lastCount)C.lateBirthIncrease++;lastCount=merged.length;
let all=I.every(Boolean);if(all){ck((merged.length===1)===(cmp(scale,threshold)>=0),"bottleneck");C.allBornChecks++;if(merged.length===1&&first===null)first=scale}
records.push({scale:st(scale),intervals:I.map(x=>x&&x.map(st)),components,union:merged.map(x=>x.map(st))})}
ck(first&&eq(first,threshold),"first all-born connected");let info={id,birth:birth.map(st),edges:edges.map(({a,b,k,law})=>({a,b,k:st(k),law:st(law)})),bottleneck:st(threshold),scales:records.length};summary.push(info);raw.push({id,K:KK,rows,...info,birthWitnesses:birthLP.map(r=>st(r.witness)),edgeWitnesses:edges.map(e=>({a:e.a,b:e.b,witness:st(e.witness),lawWitness:st(e.lawWitness)})),tree:tree.chosen,records});return {info,records}}
let a=run("same-target-not-same-law",box,[[[0,1,0,1]],[[0,1,-1,1]]]);ck(eq(a.info.edges[0].k.map(BigInt),zero)&&eq(a.info.edges[0].law.map(BigInt),[1n,2n]),"strict target control");
let b=run("late-disconnected-birth",box,[[[1,0,0,1]],[[1,0,-1,1],[0,0,1,4]]]);ck(b.info.birth[1].join(",")==="1,4"&&b.info.bottleneck.join(",")==="1,2"&&b.records.find(x=>x.scale.join(",")==="1,4").union.length===2,"late birth");
let c=run("chain-overlap",box,[[[1,0,0,1]],[[2,0,-1,2]],[[1,0,-1,1]]]);ck(c.info.bottleneck.join(",")==="1,4"&&c.info.edges.find(e=>e.a===0&&e.b===2).k.join(",")==="1,2","chain");
let d=run("all-flat",box,[[[0,0,0,1]],[[0,0,1,2]],[[0,0,1,2]]]);ck(d.info.bottleneck.join(",")==="1,2","ties");
for(let i=0;i<32;i++){let n=2+rnd(3),rows=Array.from({length:n},()=>Array.from({length:1+rnd(2)},()=>[rnd(5)-2,rnd(5)-2,rnd(7)-3,1+rnd(3)]));run(i,i%3===0?tri:box,rows)}
let result={run:638,count:C,fixtures:summary};if(process.argv.includes("--full"))result.raw=raw;console.log(JSON.stringify(result));
