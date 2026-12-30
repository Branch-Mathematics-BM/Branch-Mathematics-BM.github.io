// Run 623: exact integer rank and rational edge consistency.
// Node.js; run with --full for all deterministic fixtures.
const full=process.argv.includes("--full"), records=[], counts={assertions:0,partitions:0,cells:0,pullbacks:0,overlap:0,graphs:0,consistent:0,inconsistent:0};
function ok(t,msg){counts.assertions++;if(!t)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a}
function rank(rows){if(!rows.length)return 0;let m=rows.map(r=>r.map(BigInt)),k=0;for(let j=0;j<m[0].length&&k<m.length;j++){let i=m.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[m[k],m[i]]=[m[i],m[k]];for(let l=k+1;l<m.length;l++){if(!m[l][j])continue;let a=m[k][j],b=m[l][j];m[l]=m[l].map((v,s)=>a*v-b*m[k][s]);let g=m[l].reduce(gcd,0n);if(g)m[l]=m[l].map(v=>v/g)}k++}return k}
function basis(rows){let r=[];for(let v of rows)if(rank([...r,v])>r.length)r.push(v);return r}
function rest(rows,E){return rows.map(r=>E.map(i=>r[i]))}
let seed=623;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function arr(n,f){return Array.from({length:n},(_,i)=>f(i))}
for(let t=0;t<300;t++){
 let n=3+rnd(10),p=1+rnd(Math.min(n,5)),label=arr(n,i=>i<p?i:rnd(p)),cells=arr(p,j=>arr(n,i=>i).filter(i=>label[i]===j));
 let A=basis([arr(n,()=>1),...arr(p,j=>label.map(i=>+(i===j))),...arr(rnd(4),()=>arr(n,()=>rnd(7)-3))]);
 let tasks=cells.map(E=>arr(1+rnd(6),()=>E.map(()=>rnd(11)-5)));
 let def=cells.map((E,j)=>{let a=basis(rest(A,E)),b=basis([...a,...tasks[j]]);return b.slice(a.length)});
 let k=Math.max(...def.map(d=>d.length)),W=[...A,...arr(k,j=>arr(n,i=>{let h=label[i];return def[h][j]?.[cells[h].indexOf(i)]??0}))];
 ok(rank(W)===A.length+k,"global rank");
 for(let h=0;h<p;h++){let E=cells[h],R=rest(W,E),a=rank(rest(A,E)),b=rank([...rest(A,E),...tasks[h]]);
 ok(def[h].length===b-a,"deficit");ok(rank(R)===b,"cell rank");for(let v of tasks[h]){ok(rank([...R,v])===b,"pullback");counts.pullbacks++}counts.cells++}
 // independent full global pullback with zero extensions, never smaller.
 let G=[...A,...cells.flatMap((E,h)=>tasks[h].map(v=>arr(n,i=>E.includes(i)?v[E.indexOf(i)]:0)))];let rG=rank(G);
 ok(rG>=rank(W),"global >= conditional");ok(rank(W)<=n,"carrier bound");
 counts.partitions++;if(full)records.push({kind:"partition",t,n,labels:label,A,tasks,def,W,globalRank:rG,conditionalRank:rank(W)});
}
const atomA=arr(3,j=>arr(6,i=>+(Math.floor(i/2)===j)));
const diffRow=ds=>ds.flatMap(d=>[0,d]);
const E=[[0,1,2,3],[2,3,4,5],[0,1,4,5]], target=[[0,1,0,1],[0,1,0,1],[0,1,0,2]];
let W=[...atomA,diffRow([1,1,1]),diffRow([0,0,1])];
ok(rank(W)===5,"overlap W");
for(let i=0;i<3;i++){let r=rest(atomA,E[i]);ok(rank([...r,target[i]])-rank(r)===1,"overlap deficit");let w=rest(W,E[i]);ok(rank([...w,target[i]])===rank(w),"overlap extension");counts.overlap++}
if(full)records.push({kind:"triangle",A:atomA,E,target,W,rank:rank(W),oneRowInconsistent:"d0=d1=d2 != 0 and d2=2*d0"});
// Exact nonzero rational ratios in graph. Propagate via cross multiplication.
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function mul(x,a,b){return rat(x[0]*BigInt(a),x[1]*BigInt(b))}
function eq(x,y){return x[0]===y[0]&&x[1]===y[1]}
function propagate(n,edges){let d=arr(n,()=>null),consistent=true;for(let i=0;i<n;i++)if(d[i]===null){d[i]=rat(1);let Q=[i];while(Q.length){let u=Q.shift();for(let [a,b,r,s] of edges){let v,m,l;if(a===u){v=b;m=s;l=r}else if(b===u){v=a;m=r;l=s}else continue;let w=mul(d[u],m,l);if(d[v]===null){d[v]=w;Q.push(v)}else if(!eq(w,d[v]))consistent=false}}}return {consistent,d}}
for(let t=0;t<400;t++){
 let n=3+rnd(6),d0=arr(n,()=>{let x=rnd(9)-4;return x||1}),edges=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(3)!==0){let r=d0[i],s=d0[j];if(t%2===1&&rnd(4)===0)s*=-2;edges.push([i,j,r,s])}
 if(!edges.length)edges.push([0,1,1,1]);
 let {consistent,d}=propagate(n,edges),M=edges.map(([i,j,r,s])=>arr(n,k=>k===i?s:k===j?-r:0)),rk=rank(M);
 // Independent check: if equations force coordinate i to zero, e_i belongs to row space.
 let forced=arr(n,i=>rank([...M,arr(n,j=>+(j===i))])===rk);
 ok(consistent===!forced.some(Boolean),"graph vs independent nullspace");
 let A=arr(n,i=>arr(2*n,j=>+(Math.floor(j/2)===i)));
 let W2=[...A,diffRow(arr(n,()=>1)),diffRow(arr(n,i=>i+1))];
 ok(rank(W2)===n+2,"graph two features");
 let k=consistent?1:2;
 if(consistent){let common=d.reduce((a,x)=>a*x[1],1n),integer=d.map(x=>Number(x[0]*(common/x[1])));ok(integer.every(Number.isSafeInteger),"safe fixture");let W1=[...A,diffRow(integer)];ok(rank(W1)===n+1,"graph one feature");for(let [i,j,r,s] of edges){let E=[2*i,2*i+1,2*j,2*j+1];let z=rest(W1,E);ok(rank([...z,[0,r,0,s]])===rank(z),"graph one update")}}
 for(let [i,j,r,s] of edges){let E=[2*i,2*i+1,2*j,2*j+1];let z=rest(W2,E);ok(rank([...z,[0,r,0,s]])===rank(z),"graph two update")}
 counts.graphs++;counts[consistent?"consistent":"inconsistent"]++;
 if(full)records.push({kind:"graph",t,n,edges,rank:rk,forced,consistent,potential:d.map(x=>x.map(String)),added:k});
}
// Run 620 sign flip: current x and status already suffice.
let x=[-2,-1,1,2],g=x.map(v=>+(v>=0)),A=[[1,1,1,1],x,g],f=x.map(v=>v>=0?-v:v);
ok(rank([...A,f])===4,"global sign flip");
for(let E of [[0,1],[2,3]])ok(rank(rest([...A,f],E))===rank(rest(A,E)),"conditional sign flip");
if(full)records.push({kind:"sign_flip",A,f,globalRank:4,conditionalRank:3});
console.log(JSON.stringify(full?{run:623,counts,records}:{run:623,counts}));
