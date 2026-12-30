// Run 630: exact integer-coordinate intervals and rational midpoint sweep.
let seed=6302026,checks=0,assignments=0,sweepCells=0,nativeTests=0,removals=0,pairChecks=0,targetChecks=0,strictHull=0,hullFalse=0,disconnected=0,singletons=0,independentOnly=0,oneModeReject=0,largeGroups=0,largeAssignments=0,assignmentRejects=0,assignmentSingles=0,assignmentPairs=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(c,m){checks++;if(!c)throw Error(m)}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function merge(xs){let a=xs.filter(x=>x&&x[0]<=x[1]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]),r=[];for(let [l,h] of a){if(!r.length||l>r[r.length-1][1])r.push([l,h]);else r[r.length-1][1]=Math.max(r[r.length-1][1],h)}return r}
function intersect(a,b){let i=0,j=0,r=[];while(i<a.length&&j<b.length){let l=Math.max(a[i][0],b[j][0]),h=Math.min(a[i][1],b[j][1]);if(l<=h)r.push([l,h]);if(a[i][1]<b[j][1])i++;else j++}return merge(r)}
function mode(g,m,Q){let [a,b]=g.y,[u,v]=m,l=Math.max(0,a-u,Q-b-v),h=Math.min(Q,a+u,Q-b+v);return l<=h?[l,h]:null}
function group(g,Q){return merge(g.m.map(m=>mode(g,m,Q)))}
function joint(G,Q){return G.reduce((a,g)=>intersect(a,group(g,Q)),[[0,Q]])}
function inside(U,x2){return U.some(([a,b])=>2*a<=x2&&x2<=2*b)}
function nativeMode(g,m,Q,x2){nativeTests++;return x2>=0&&x2<=2*Q&&Math.abs(2*g.y[0]-x2)<=2*m[0]&&Math.abs(2*g.y[1]-(2*Q-x2))<=2*m[1]}
function native(G,Q,x2){return G.every(g=>g.m.some(m=>nativeMode(g,m,Q,x2)))}
function assignmentUnion(G,Q){let intervals=[],certs=[];function visit(i,l,h,w){if(i===G.length){assignments++;if(l<=h)intervals.push([l,h]);let witness=null;if(l>h){assignmentRejects++;let sets=G.map((g,k)=>mode(g,g.m[w[k]],Q));let a=sets.findIndex(x=>x===null);if(a>=0){witness=[a];assignmentSingles++;}else {let il=0,ih=0;for(let z=1;z<sets.length;z++){if(sets[z][0]>sets[il][0])il=z;if(sets[z][1]<sets[ih][1])ih=z}ok(sets[il][0]>sets[ih][1]&&il!==ih,'assignment conflict pair');witness=[il,ih];assignmentPairs++;}let W=witness.map(k=>({y:G[k].y,m:[G[k].m[w[k]]]}));ok(!joint(W,Q).length,'assignment witness replay');}certs.push([w.join(','),l,h,witness]);return}let g=G[i];for(let j=0;j<g.m.length;j++){let [u,v]=g.m[j],a=g.y[0],b=g.y[1];visit(i+1,Math.max(l,a-u,Q-b-v),Math.min(h,a+u,Q-b+v),[...w,j])}}visit(0,0,Q,[]);return {union:merge(intervals),certs}}
function sweep(G,Q){let cuts=[0,Q];for(let g of G)for(let [u,v] of g.m)cuts.push(g.y[0]-u,g.y[0]+u,Q-g.y[1]-v,Q-g.y[1]+v);cuts=[...new Set(cuts.filter(z=>0<=z&&z<=Q))].sort((a,b)=>a-b);let cells=[],raw=[];for(let i=0;i<cuts.length;i++){let a=cuts[i];let yes=native(G,Q,2*a);sweepCells++;cells.push([2*a,yes]);if(yes)raw.push([a,a]);if(i+1<cuts.length){let b=cuts[i+1],mid=native(G,Q,a+b);sweepCells++;cells.push([a+b,mid]);if(mid){ok(yes&&native(G,Q,2*b),'closed endpoints');raw.push([a,b])}}}return {union:merge(raw),cells}}
function relaxation(G,Q){return G.reduce((A,g)=>{let U=group(g,Q);return intersect(A,U.length?[[U[0][0],U[U.length-1][1]]]:[])},[[0,Q]])}
function commonLabel(G,Q){let raw=[];for(let j=0;j<Math.min(...G.map(g=>g.m.length));j++){let a=[[0,Q]];for(let g of G){let v=mode(g,g.m[j],Q);a=intersect(a,v?[v]:[])}raw.push(...a)}return merge(raw)}
function fromIntervals(Q,L){return {y:[0,0],m:L.map(([a,b])=>[b,Q-a])}}
function target(U,Q){return merge(U.map(([a,b])=>[3*Q-2*b,3*Q-2*a]))}
let Q=60,fixtures=[
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[10,50]])],name:'disconnected sharp target'},
{G:[fromIntervals(Q,[[0,30]]),fromIntervals(Q,[[30,60]])],name:'singleton endpoint'},
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[40,60],[0,20]])],name:'independent mode vs same mode'},
{G:[fromIntervals(Q,[[0,12]]),fromIntervals(Q,[[40,60]])],name:'one mode pair conflict'},
{G:[fromIntervals(Q,[[0,20],[40,60]]),fromIntervals(Q,[[25,35]])],name:'convex hull false admission'},
{G:[{y:[100,100],m:[[1,1]]}],name:'empty mode'},
{G:[{y:[0,60],m:[[0,0]]}],name:'degenerate singleton'}];
for(let i=0;i<216;i++){let G=[];for(let j=0;j<1+rnd(6);j++){let g={y:i%3===0?[0,0]:[rnd(81)-10,rnd(81)-10],m:[]};let m=1+rnd(3);for(let a=0;a<m;a++)g.m.push([1+rnd(70),1+rnd(70)]);G.push(g)}if(i%9===0)G=G.map(g=>({...g,m:[g.m[0]]}));fixtures.push({G,name:'generated '+i})}
let full=[];
for(let f of fixtures){let {G}=f,U=joint(G,Q),A=assignmentUnion(G,Q),S=sweep(G,Q),R=relaxation(G,Q),C=commonLabel(G,Q),T=target(U,Q);
ok(eq(U,A.union)&&eq(U,S.union),'three-way intersection');
for(let x2=0;x2<=2*Q;x2++){let yes=native(G,Q,x2);ok(inside(U,x2)===yes,'direct membership');ok(!yes||inside(R,x2),'valid outer hull');ok(!inside(C,x2)||yes,'common label subset');
let h2=6*Q-2*x2;ok(inside(T,h2)===yes,'negative affine target');targetChecks++;}
if(!eq(R,U))strictHull++;if(!U.length&&R.length)hullFalse++;if(U.length>1)disconnected++;if(U.some(([l,h])=>l===h))singletons++;if(U.length&&!C.length)independentOnly++;
if(G.every(g=>g.m.length===1)&&!U.length){oneModeReject++;let witness=false;for(let i=0;i<G.length;i++)for(let j=i;j<G.length;j++){let Z=joint([G[i],G[j]],Q);pairChecks++;if(!Z.length)witness=true}ok(witness,'line Helly pairs including singleton')}
full.push({...f,U,A,S,R,C,T});
}
ok(eq(full[0].U,[[10,20],[40,50]])&&eq(full[0].T,[[80,100],[140,160]]),'target control');
ok(eq(full[1].U,[[30,30]]),'singleton control');ok(full[2].U.length===2&&!full[2].C.length,'coupling control');ok(!full[4].U.length&&full[4].R.length,'relaxation control');
// Minimal infeasible families: all calibration boxes strictly positive widths.
let large=[];
for(let m=3;m<=64;m++){let q=4*(m-1),G=[];for(let i=0;i<m;i++){let c=4*i,L=i===0?[[3,q]]:i===m-1?[[0,q-3]]:[[0,c-3],[c+3,q]];G.push(fromIntervals(q,L))}
largeGroups+=m;ok(G.every(g=>g.m.every(v=>v.every(w=>w>0))),'full-dimensional boxes');let U=joint(G,q),S=sweep(G,q),R=relaxation(G,q);ok(!U.length&&!S.union.length,'empty joint');ok(inside(R,q),'midpoint relaxed');let witnesses=[];
for(let i=0;i<m;i++){let c=4*i,remaining=G.filter((_,j)=>j!==i);ok(!native([G[i]],q,2*c)&&native(remaining,q,2*c),'center exact witness');let F=joint(remaining,q);ok(inside(F,2*c),'minimality interval');removals++;witnesses.push({i,c,remaining:F});}
if(m<=10){let A=assignmentUnion(G,q);largeAssignments+=A.certs.length;ok(!A.union.length,'small exhaustive mode assignments')}
large.push({m,q,G,U,S,R,witnesses});
}
let compact={run:630,seed:6302026,fixtures:fixtures.length,largeFamilies:large.length,largeGroups,checks,assignments,sweepCells,nativeTests,removals,pairChecks,targetChecks,strictHull,hullFalse,disconnected,singletons,independentOnly,oneModeReject,largeAssignments,assignmentRejects,assignmentSingles,assignmentPairs,maxMinimalConflict:64,controls:full.slice(0,7).map(f=>({name:f.name,U:f.U,R:f.R,C:f.C,T:f.T}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,large}:compact));

