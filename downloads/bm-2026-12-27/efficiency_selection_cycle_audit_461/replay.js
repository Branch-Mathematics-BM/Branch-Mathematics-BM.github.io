"use strict";
const full=process.argv.includes("--full"),raw=[];
let seed=461;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1}
function frac(a,b){if(b<0){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const assert=(x,m)=>{if(!x)throw Error(m)};
function constraints(bounds,contexts){let n=bounds.length,es=[];for(let i=0;i<n;i++){let[l,u]=bounds[i];es.push([n,i,u,0],[i,n,-l,0])}
 for(let t of contexts){let a=t.chosen;for(let j of t.menu)if(j!==a)es.push([a,j,-t.margin,t.cost[j]-t.cost[a]])}return es}
function cycles(n,es){let adj=Array.from({length:n},()=>[]),out=[];for(let i=0;i<es.length;i++)adj[es[i][0]].push(i);
 function dfs(start,v,seen,p,A,B){for(let i of adj[v]){let[u,w,a,b]=es[i];if(w===start){out.push({edges:[...p,i],a:A+a,b:B+b});continue}if(w<start||seen>>w&1)continue;dfs(start,w,seen|(1<<w),[...p,i],A+a,B+b)}}
 for(let v=0;v<n;v++)dfs(v,v,1<<v,[],0,0);return out}
function interval(cs){let lo=[0,1],hi=[4,1],loID=null,hiID=null;for(let i=0;i<cs.length;i++){let{a,b}=cs[i];if(!b){if(a<0)return {range:null,witness:[i]};continue}let x=frac(-a,b);if(b>0&&cmp(x,lo)>0){lo=x;loID=i}if(b<0&&cmp(x,hi)<0){hi=x;hiID=i}}
 return cmp(lo,hi)>0?{range:null,witness:[loID,hiID]}:{range:[lo,hi],witness:[loID,hiID]}}
function fit(bounds,contexts){let es=constraints(bounds,contexts),cs=cycles(bounds.length+1,es);return {es,cs,...interval(cs)}}
function inside(r,x){return !!r&&cmp(r[0],x)<=0&&cmp(x,r[1])<=0}
function bellman(n,es,x){let d=Array(n).fill(0);for(let z=0;z<n;z++){let changed=false;for(let[u,v,a,b]of es){let w=a*x[1]+b*x[0];if(d[v]>d[u]+w){d[v]=d[u]+w;changed=true}}if(!changed)return {ok:true,potential:d.map(v=>v-d[n-1])}}return {ok:false}}
function brute(bounds,contexts,x){let S=[],n=bounds.length,ok=false;function search(i){if(ok)return;if(i===n){ok=contexts.every(t=>t.menu.every(j=>j===t.chosen||S[t.chosen]-S[j]>=t.margin*x[1]+x[0]*(t.cost[t.chosen]-t.cost[j])));return}for(let z=bounds[i][0]*x[1];z<=bounds[i][1]*x[1];z++){S.push(z);search(i+1);S.pop()}}search(0);return ok}
// Independent bounded-polytope vertex enumeration on original efficiency variables and lambda.
function det(a){if(a.length===1)return a[0][0];let s=0;for(let j=0;j<a.length;j++)s+=(j%2?-1:1)*a[0][j]*det(a.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
function vertexRange(bounds,contexts){let n=bounds.length,d=n+1,rs=[];function row(i,j,p,q){let v=Array(d+1).fill(0);if(i>=0)v[i]=p;v[d]=q;return v}
 for(let i=0;i<n;i++){rs.push(row(i,-1,1,bounds[i][1]),row(i,-1,-1,-bounds[i][0]))}rs.push(row(n,-1,1,4),row(n,-1,-1,0));for(let t of contexts)for(let j of t.menu)if(j!==t.chosen){let r=row(j,-1,1,-t.margin);r[t.chosen]=-1;r[n]=t.cost[t.chosen]-t.cost[j];rs.push(r)}
 let ids=[],lo=null,hi=null,verts=0;function walk(start){if(ids.length===d){let M=ids.map(i=>rs[i].slice(0,d)),b=ids.map(i=>rs[i][d]),D=det(M);if(!D)return;let v=Array.from({length:d},(_,j)=>det(M.map((r,i)=>r.map((x,k)=>j===k?b[i]:x))));if(D<0){v=v.map(x=>-x);D=-D}if(rs.some(r=>r.slice(0,d).reduce((a,c,i)=>a+c*v[i],0)>r[d]*D))return;verts++;let x=frac(v[n],D);if(!lo||cmp(x,lo)<0)lo=x;if(!hi||cmp(x,hi)>0)hi=x;return}
 for(let j=start;j<=rs.length-d+ids.length;j++){ids.push(j);walk(j+1);ids.pop()}}walk(0);return {range:lo?[lo,hi]:null,verts}}
const c=(chosen,cost,margin=0,menu=cost.map((_,i)=>i))=>({chosen,cost,margin,menu});
let stat={systems:0,cycles:0,feasible:0,globalConflictDespiteLocal:0,bellmanChecks:0,bruteChecks:0,originalLPChecks:0,originalLPVertices:0,forecastChecks:0,ambiguousForecasts:0,impossibleForecasts:0,certificateChecks:0};
function audit(f,idx){let {bounds,contexts,prospective}=f,n=bounds.length,z=fit(bounds,contexts);stat.systems++;stat.cycles+=z.cs.length;if(z.range)stat.feasible++;
 let loc=contexts.map(t=>fit(bounds,[t]).range),locRange=[[0,1],[4,1]];for(let r of loc){if(!r){locRange=null;break}if(cmp(r[0],locRange[0])>0)locRange[0]=r[0];if(cmp(r[1],locRange[1])<0)locRange[1]=r[1];if(cmp(locRange[0],locRange[1])>0){locRange=null;break}}
 if(!z.range&&locRange)stat.globalConflictDespiteLocal++;
 if(!z.range){let w=z.witness.filter(i=>i!==null).map(i=>z.cs[i]);assert(!interval(w).range,"certificate");stat.certificateChecks++}
 let grid=Array.from({length:9},(_,i)=>frac(i,2));if(z.range)grid.push(...z.range);
 for(let x of grid){let b=bellman(n+1,z.es,x);assert(b.ok===inside(z.range,x),"BF");if(b.ok)assert(z.es.every(([u,v,a,k])=>b.potential[v]-b.potential[u]<=a*x[1]+k*x[0]),"potential");stat.bellmanChecks++;if(n<=4&&x[1]<=2){assert(brute(bounds,contexts,x)===b.ok,"brute");stat.bruteChecks++}}
 if(n<=3){let v=vertexRange(bounds,contexts);assert(JSON.stringify(v.range)===JSON.stringify(z.range),"LP");stat.originalLPChecks++;stat.originalLPVertices+=v.verts}
 let future=prospective.menu.map(j=>{let t={...prospective,chosen:j},y=fit(bounds,[...contexts,t]),q=y.range;for(let x of grid){assert(inside(q,x)===bellman(n+1,y.es,x).ok,"forecast");stat.forecastChecks++}if(n<=3){let v=vertexRange(bounds,[...contexts,t]);assert(JSON.stringify(v.range)===JSON.stringify(q),"forecast LP");stat.originalLPChecks++;stat.originalLPVertices+=v.verts}return {chosen:j,range:q}});
 let possible=future.filter(x=>x.range).length;if(possible>1)stat.ambiguousForecasts++;if(!possible)stat.impossibleForecasts++;assert(!!possible===!!z.range,"zero-margin future existence");
 let result={idx,bounds,contexts,prospective,localRange:locRange,range:z.range,witness:z.witness,edges:z.es,cycles:z.cs,future};if(full)raw.push(result);return {range:z.range,localRange:locRange,future,witness:z.witness.map(i=>i===null?null:z.cs[i])}}
let examples=[];
const b2=[[0,4],[0,4]],p2={menu:[0,1],cost:[0,0],margin:0};
examples.push(audit({bounds:b2,contexts:[c(0,[0,0],1)],prospective:p2},0));
examples.push(audit({bounds:b2,contexts:[c(1,[0,0],1)],prospective:p2},1));
assert(JSON.stringify(examples[0].range)===JSON.stringify(examples[1].range),"same lambda");assert(examples[0].future[0].range&&!examples[0].future[1].range&&!examples[1].future[0].range&&examples[1].future[1].range,"different future");
examples.push(audit({bounds:b2,contexts:[c(0,[1,0],1),c(1,[0,1],1)],prospective:p2},2));assert(!examples[2].range&&examples[2].localRange,"local conflict");
let two={bounds:[[4,4],[0,0]],contexts:[c(1,[2,0]),c(0,[4,0])],prospective:p2};
let tz=fit(two.bounds,two.contexts);assert(!tz.range&&tz.cs.every(a=>interval([a]).range),"two cycles necessary");examples.push(audit(two,examples.length));
for(let n=3;n<=5;n++){let bounds=Array.from({length:n},()=>[0,4]),contexts=Array.from({length:n},(_,i)=>c(i,Array(n).fill(0),1,[i,(i+1)%n])),p={menu:[0,1],cost:Array(n).fill(0),margin:0};let z=audit({bounds,contexts,prospective:p},examples.length);assert(!z.range&&z.localRange,"cycle");for(let i=0;i<n;i++)assert(fit(bounds,contexts.filter((_,j)=>i!==j)).range,"minimal cycle");examples.push(z)}
for(let z=0;z<140;z++){let n=2+R(4),bounds=Array.from({length:n},()=>{let l=R(4);return [l,l+R(5-l)]}),contexts=[];for(let i=0,k=1+R(5);i<k;i++){let menu=Array.from({length:n},(_,i)=>i).filter(()=>R(3)!==0);if(menu.length<2)menu=[0,1];contexts.push(c(menu[R(menu.length)],Array.from({length:n},()=>R(5)),R(2),menu))}
 let prospective={menu:Array.from({length:n},(_,i)=>i),cost:Array.from({length:n},()=>R(5)),margin:0};audit({bounds,contexts,prospective},z+examples.length)}
console.log(JSON.stringify({run:461,stat,examples,...(full?{raw}:{})}));
