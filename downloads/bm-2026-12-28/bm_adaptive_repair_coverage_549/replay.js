// Run 549: exact positive-ratio robust coverage, Node.js/V8, no dependencies.
const full=process.argv.includes("--full");
let checks=0,strictCalls=0,cycleChecks=0,gridChecks=0,prunes=0,branches=0;
function ok(c,m){checks++;if(!c)throw Error(m);}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function inv(a){return [a[1],a[0]]}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const one=q(1);function exp(k){return k>=0?q(2n**BigInt(k)):q(1,2n**BigInt(-k))}
function edge(i,j,k,s=false){return [i,j,exp(k),s]}
function rev(e){return [e[1],e[0],inv(e[2]),true]}
function tighter(a,b){return !b||cmp(a[0],b[0])<0||(cmp(a[0],b[0])===0&&a[1]&&!b[1])}
function closure(n,E){let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?[one,false]:null));
 for(let [i,j,h,s] of E){let v=[h,s];if(tighter(v,D[i][j]))D[i][j]=v}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]&&D[k][j]){let a=D[i][k],b=D[k][j],v=[mul(a[0],b[0]),a[1]||b[1]];if(tighter(v,D[i][j]))D[i][j]=v}
 return D.some((r,i)=>cmp(r[i][0],one)<0||(cmp(r[i][0],one)===0&&r[i][1]))?null:D;
}
function cycles(n,E){cycleChecks++;let adj=Array.from({length:n},()=>[]);for(let e of E)adj[e[0]].push(e);
 function dfs(root,v,seen,p,s){for(let [,j,h,t] of adj[v]){let z=mul(p,h),u=s||t;if(j===root){if(cmp(z,one)<0||(cmp(z,one)===0&&u))return false;}else if(!seen.includes(j)&&!dfs(root,j,[...seen,j],z,u))return false;}return true}
 for(let i=0;i<n;i++)if(!dfs(i,i,[i],one,false))return false;return true;
}
function gate(n,E){strictCalls++;const D=closure(n,E);ok(!!D===cycles(n,E),"simple cycles vs closure");return D}
function point(n,E){ // rational witness via strict shrink and super-source Bellman-Ford
 for(let k=1;k<=128;k++){let a=2n**BigInt(k),w=q(a-1n,a),A=E.map(([i,j,h,s])=>[i,j,s?mul(h,w):h,false]);if(!closure(n,A))continue;
 let x=Array.from({length:n},()=>one);for(let t=0;t<n;t++)for(let [i,j,h] of A){let z=mul(x[i],h);if(cmp(z,x[j])<0)x[j]=z}
 ok(E.every(([i,j,h,s])=>{let c=cmp(x[j],mul(x[i],h));return s?c<0:c<=0}),"shrink witness");return x;
 }throw Error("bounded fixture shrink search exhausted")
}
function edgesOf(D){let E=[];for(let i=0;i<D.length;i++)for(let j=0;j<D.length;j++)if(i!==j&&D[i][j])E.push([i,j,D[i][j][0],false]);return E}
function contains(D,P){return P.every(([i,j,h])=>D[i][j]&&cmp(D[i][j][0],h)<=0)}
function uncovered(n,Y,Ps){ // use original equivalent conjunction, not redundant closure arcs
 function dfs(E,k){branches++;if(k===Ps.length)return point(n,E);
 for(let e of Ps[k]){let A=[...E,rev(e)];if(gate(n,A)){let w=dfs(A,k+1);if(w)return w}else prunes++;}
 return null;}
 for(let C of Y){if(gate(n,C)){let w=dfs(C,0);if(w)return w;}}return null;
}
function encode(E){return E.map(([i,j,h,s])=>[i,j,h[0].toString(),h[1].toString(),s])}
function accepts(E,x){return E.every(([i,j,h,s])=>{let c=cmp(x[j],mul(x[i],h));return s?c<0:c<=0})}
function maskcost(mask,c){return c.reduce((s,v,i)=>s+((mask>>i)&1)*v,0)}
let state=54920261228;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function interval(i,j,l,h){return [edge(i,j,h),edge(j,i,-l)]}
const logs=[-3,-2,-1,0,1,2,3],records=[],results=[];let adaptiveBetter=0,existBetter=0,endpointFalse=0,uncoveredCount=0,projectionCount=0;
function makeCase(n,Y,rec,cost,base=[],id=""){ // all edges are powers of two, bounded Y for independent exact grid
 let YC=Y.map(E=>gate(n,E)).filter(Boolean);Y=Y.filter(E=>!!closure(n,E));
 ok(Y.length>0,"nonempty uncertainty");let options=[];for(let mask=0;mask<2**rec.length;mask++){
 let E=base.concat(...rec.filter((r,i)=>!((mask>>i)&1)));let D=gate(n,E);if(D){options.push({mask,c:maskcost(mask,cost),E,D});projectionCount++}}
 let levels=[...new Set([0,...options.map(o=>o.c)])].sort((a,b)=>a-b);
 let grid=[];function gr(x){if(x.length===n){if(Y.some(E=>E.every(([i,j,h])=>x[j]-x[i]<=n*Math.log2(Number(h[0])/Number(h[1])))))grid.push(x);return}for(let v=-3*n;v<=3*n;v++)gr([...x,v])}gr([0]);
 ok(grid.length>0,"grid witness");let data=grid.map(x=>{let allowed=options.filter(o=>o.E.every(([i,j,h])=>x[j]-x[i]<=n*Math.log2(Number(h[0])/Number(h[1]))));return {x,c:allowed.length?Math.min(...allowed.map(o=>o.c)):Infinity,masks:allowed.map(o=>o.mask)}});
 let adapt=Infinity,fixed=Infinity,exist=Infinity,queries=[];
 for(let B of levels){let P=options.filter(o=>o.c<=B),w=uncovered(n,Y,P.filter(o=>!P.some(p=>p.mask!==o.mask&&(p.mask&o.mask)===o.mask)).map(o=>o.E)),a=!w,f=P.some(o=>YC.every(D=>contains(D,o.E))),e=P.some(o=>Y.some(E=>!!gate(n,E.concat(o.E))));
 let ga=data.every(d=>d.c<=B),gf=P.some(o=>data.every(d=>d.masks.includes(o.mask))),ge=data.some(d=>d.c<=B);gridChecks+=3;ok(a===ga&&f===gf&&e===ge,"coverage vs exact integer log grid "+id);
 if(w){ok(Y.some(E=>accepts(E,w))&&P.every(o=>!accepts(o.E,w)),"uncovered witness");uncoveredCount++}
 if(a)adapt=Math.min(adapt,B);if(f)fixed=Math.min(fixed,B);if(e)exist=Math.min(exist,B);
 queries.push({B,adaptive:a,fixed:f,existential:e,witness:w?.map(z=>z.map(String))??null,admissibleMasks:P.map(o=>o.mask),gridCovered:data.filter(d=>d.c<=B).length});}
 ok(exist<=adapt&&adapt<=fixed,"quantifier ordering");if(adapt<fixed)adaptiveBetter++;if(exist<adapt)existBetter++;
 let row={id,n,Y:Y.map(encode),records:rec.map(encode),cost,base:encode(base),options:options.map(o=>({mask:o.mask,c:o.c,projection:encode(edgesOf(o.D))})),gridSize:grid.length,exist,adapt,fixed,queries};results.push(row);return row;
}
let A=makeCase(2,[interval(0,1,0,2)],[interval(0,1,0,1),interval(0,1,1,2)],[1,1],[],"overlap");ok(A.adapt===1&&A.fixed===2&&A.exist===0,"overlap costs");
let H=makeCase(2,[interval(0,1,0,2)],[interval(0,1,0,0),interval(0,1,2,2)],[1,1],[],"endpoint-hole");ok(H.adapt===2&&H.fixed===2&&H.exist===1,"interior hole");endpointFalse++;
for(let z=0;z<190;z++){let n=2+z%2,Y=[];for(let t=0;t<1+z%3;t++){let E=[];for(let j=1;j<n;j++){let l=rand(5)-3,h=l+rand(4);E.push(...interval(0,j,l,Math.min(h,3)))}if(n===3&&z%4===0)E.push(edge(1,2,rand(5)-2));if(closure(n,E))Y.push(E)}if(!Y.length)Y=[Array.from({length:n-1},(_,j)=>interval(0,j+1,-2,2)).flat()];let rec=[],cost=[];for(let i=0;i<2+z%3;i++){let u=rand(n),v=(u+1+rand(n-1))%n,k=rand(7)-3;rec.push(z%3===0?interval(u,v,k,k+rand(3)):[edge(u,v,k)]);cost.push(1+rand(4))}
 let base=z%7===0?[edge(0,1,0)]:[];makeCase(n,Y,rec,cost,base,"random-"+z);}
 // Arbitrary rational strict cycles, including parallel edges, exact witnesses
 let rational=[];for(let z=0;z<750;z++){let n=2+z%4,E=[];for(let k=0;k<2+z%9;k++){let i=rand(n),j=(i+1+rand(n-1))%n;E.push([i,j,q(1+rand(9),1+rand(9)),rand(3)===0])}if(z%5===0)E.push([0,1,q(3,2),false],[1,0,q(2,3),true]);let D=gate(n,E),w=D?point(n,E):null;rational.push({n,E:encode(E),feasible:!!D,witness:w?.map(x=>x.map(String))??null});}
 // unbounded adaptivity gap: n disjoint scenarios, one record fault per state
 let gap=[];for(let k=1;k<=12;k++){let masks=Array.from({length:k},(_,i)=>1<<i);let min=Infinity;for(let m=0;m<2**k;m++)if(masks.every(v=>(m&v)===v))min=Math.min(min,maskcost(m,Array(k).fill(1)));ok(min===k,"fixed gap");gap.push({k,scenarios:masks,adaptive:1,fixed:min});}
 const summary={run:549,contracts:results.length,projectionCount,strictCalls,cycleChecks,gridChecks,branches,prunes,uncoveredCount,adaptiveBetter,existBetter,endpointFalse,rationalCases:rational.length,rationalFeasible:rational.filter(x=>x.feasible).length,gapCases:gap.length,assertions:checks,scope:"synthetic exact ratio contracts; no physical or performance claim"};
 console.log(JSON.stringify(full?{summary,contracts:results,rational,gap}:summary));
