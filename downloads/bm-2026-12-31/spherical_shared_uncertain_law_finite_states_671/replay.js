"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,vertices=0,branches=0,arrPoints=0,depthTests=0,seed=6712026;
const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let z=a%b;a=b;b=z}return a||1};
function rat(n,d=1){if(d<0){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const cmp=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]),sum=a=>a.reduce((s,x)=>s+x,0);
function det(A){if(A.length===1)return A[0][0];return sum(A[0].map((v,j)=> (j%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
function comb(n,k,f,p=[],s=0){if(p.length===k){f(p);return}for(let j=s;j<=n-k+p.length;j++)comb(n,k,f,[...p,j],j+1)}
function vertex(rows,idx,n){systems++;let A=idx.map(i=>rows[i].slice(0,n)),b=idx.map(i=>rows[i][n]),d=det(A);if(!d)return null;let p=A[0].map((_,j)=>det(A.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}return{p,d}}
const fits=(rows,v)=>rows.every(r=>sum(v.p.map((x,j)=>x*r[j]))<=r[v.p.length]*v.d);
function fm(rows,n){for(let j=0;j<n;j++){let P=rows.filter(r=>r[0]>0),M=rows.filter(r=>r[0]<0),Z=rows.filter(r=>r[0]===0).map(r=>r.slice(1));for(let p of P)for(let m of M){let r=p.slice(1).map((v,i)=>v*(-m[0])+m[i+1]*p[0]);let g=r.reduce((a,b)=>gcd(a,b),0)||1;Z.push(r.map(x=>x/g))}rows=[...new Map(Z.map(r=>[r.join(","),r])).values()]}return rows.every(r=>r[0]>=0)}
function lp(rows,n){let out=null;comb(rows.length,n,ix=>{if(out)return;let v=vertex(rows,ix,n);if(v&&fits(rows,v)){vertices++;out=v}});ck(!!out===fm(rows,n),"independent FM");return out}
function box(k,T){let n=k+1;return Array.from({length:2*n},(_,i)=>Array.from({length:n+1},(_,j)=>j===n?(i<2?T:1):j===Math.floor(i/2)?(i%2?-1:1):0))}
const s=(g,c,b,tau=0)=>({g,c,b,tau});
const r=(w,...states)=>({w,states});
const fixtures=[
{name:"fixed-opposition",k:1,rs:[r(5,s(0,0,[1])),r(3,s(0,0,[-1])),r(2,s(0,1,[0]))]},
{name:"finite-disconnected",k:1,rs:[r(4,s(0,-2,[0]),s(0,2,[0])),r(3,s(0,0,[0]),s(0,0,[0]))]},
{name:"native-state-gap",k:1,rs:[r(5,s(0,0,[0]),s(0,2,[0])),r(2,s(0,2,[0]),s(0,0,[0]))]},
{name:"scale-restores-shared",k:1,rs:[r(5,s(0,0,[1]),s(2,1,[0])),r(4,s(0,0,[-1]),s(1,1,[0])),r(3,s(0,1,[0]),s(0,1,[0]))]},
{name:"pairwise-finite-not-global",k:1,rs:[r(2,s(0,0,[0]),s(0,1,[0])),r(3,s(0,1,[0]),s(0,2,[0])),r(5,s(0,0,[0]),s(0,2,[0]))]},
{name:"two-coefficients",k:2,rs:[r(5,s(0,0,[1,1])),r(3,s(0,0,[1,-1])),r(2,s(0,2,[0,0]))]},
{name:"robust-quantifier",k:1,rs:[r(4,s(0,0,[1],0)),r(2,s(0,0,[1],1))]}
];
for(let j=0;j<12;j++){let k=j<8?1:2,m=2+rnd(2),q=1+rnd(2);fixtures.push({name:"seeded-"+j,k,rs:Array.from({length:m},()=>r(1+rnd(5),...Array.from({length:q},()=>s(rnd(3),rnd(5)-2,Array.from({length:k},()=>rnd(3)-1),rnd(2)))) )})}
const modes=["PI","PS","NI","NS","R","NR"],native=m=>m==="NI"||m==="NS"||m==="NR",joint=m=>m==="PS"||m==="NS",rob=m=>m==="R"||m==="NR";
function interval(a,R){let B=sum(a.b.map(Math.abs)),h=a.tau+(R?-B:B);return h<0?null:[a.c-h,a.c+h]}
function rows(a,k){return [[1,...a.b.map(x=>-x),a.c+a.tau],[-1,...a.b,-a.c+a.tau]]}
function member(a,v,m){if(joint(m))return fits(rows(a,a.b.length),v);let I=interval(a,rob(m));return !!I&&v.p[0]>=I[0]*v.d&&v.p[0]<=I[1]*v.d}
function stateChoices(f,S,L,m){let idx=f.rs.map((_,i)=>i).filter(i=>S>>i&1),out=[];if(native(m)){for(let j=0;j<f.rs[0].states.length;j++){let a=idx.map(i=>f.rs[i].states[j]);if(a.every(x=>x.g<=L))out.push(a)}}else{function rec(p,i){if(i===idx.length){out.push(p);return}for(let a of f.rs[idx[i]].states)if(a.g<=L)rec([...p,a],i+1)}rec([],0)}return out}
function subsetWitness(f,S,L,m,T){if(!S)return{p:Array(joint(m)?f.k+1:1).fill(0),d:1};for(let a of stateChoices(f,S,L,m)){branches++;if(joint(m)){let v=lp([...box(f.k,T),...a.flatMap(x=>rows(x,f.k))],f.k+1);if(v)return v}else{let I=a.map(x=>interval(x,rob(m)));if(I.every(Boolean)){let l=Math.max(...I.map(x=>x[0])),u=Math.min(...I.map(x=>x[1]));if(l<=u)return{p:[l],d:1}}}}return null}
function weight(f,S){return sum(f.rs.map((r,i)=>S>>i&1?r.w:0))}
function arrangement(f,L,m,T){let n=joint(m)?f.k+1:1,global=box(n-1,T),sets=native(m)?f.rs[0].states.map((_,j)=>f.rs.map(r=>[r.states[j]].filter(a=>a.g<=L))):[f.rs.map(r=>r.states.filter(a=>a.g<=L))],best=0,points=[];
for(let set of sets){let boundary=[...global,...set.flatMap(A=>A.flatMap(a=>joint(m)?rows(a,f.k):(()=>{let I=interval(a,rob(m));return I?[[1,I[1]],[-1,-I[0]]]:[]})()))],seen=new Set();
comb(boundary.length,n,ix=>{let v=vertex(boundary,ix,n);if(!v||!fits(global,v))return;let key=JSON.stringify(v.p.map(x=>rat(x,v.d)));if(seen.has(key))return;seen.add(key);arrPoints++;let S=sum(set.map((A,i)=>A.some(a=>member(a,v,m))?1<<i:0));let w=weight(f,S);if(w>best)best=w;points.push({v,S,w})})}return{best,points}}
let strictLaw=0,strictState=0,strictRobust=0,impossible=0,nonHelly=0,subsetTests=0,budgets=0,records=[];
for(let f of fixtures){let n=f.rs.length,N=1<<n,W=weight(f,N-1),T=1+Math.max(...f.rs.flatMap(r=>r.states.map(a=>Math.abs(a.c)+sum(a.b.map(Math.abs))+a.tau))),levels=[...new Set([0,...f.rs.flatMap(r=>r.states.map(a=>a.g))])].sort((a,b)=>a-b),thresholds=Object.fromEntries(modes.map(m=>[m,Array(N).fill(null)])),out=[];
for(let L of levels){let D={},detail={L,modes:{}};for(let m of modes){let feasible=[],witnesses=[];for(let S=0;S<N;S++){let v=subsetWitness(f,S,L,m,T);subsetTests++;if(v){feasible.push(S);witnesses.push({S,v});if(thresholds[m][S]===null)thresholds[m][S]=L;
let match=stateChoices(f,S,L,m).some(A=>A.every(a=>member(a,v,m)));ck(match,"witness");}}
let best=Math.max(...feasible.map(S=>weight(f,S))),arr=arrangement(f,L,m,T);ck(arr.best===best,"depth");depthTests++;for(let {v,S} of arr.points){if(rob(m)){let match=a=>{let all=true;for(let mask=0;mask<1<<f.k;mask++){let value=a.c+sum(a.b.map((x,j)=>mask>>j&1?x:-x));if(Math.abs(v.p[0]-v.d*value)>v.d*a.tau)all=false}return all};let possibleSets=native(m)?f.rs[0].states.map((_,j)=>f.rs.map(r=>[r.states[j]])):[f.rs.map(r=>r.states)];ck(possibleSets.some(A=>A.every((aa,i)=>!(S>>i&1)||aa.some(a=>a.g<=L&&match(a)))),"robust corners")}}let conflicts=[];for(let S=1;S<N;S++)if(!feasible.includes(S)&&Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1).every(i=>feasible.includes(S^(1<<i))))conflicts.push(S);
let deletion=Math.min(...Array.from({length:N},(_,i)=>i).filter(H=>conflicts.every(C=>C&H)).map(H=>weight(f,H)));ck(deletion===W-best,"conflict");if(m==="PI"&&conflicts.some(S=>S===7))nonHelly++;
D[m]=deletion;detail.modes[m]={feasible,witnesses,conflicts,deletion,points:arr.points};}
for(let [a,b] of [["PI","PS"],["NI","NS"],["PI","NI"],["PS","NS"],["R","NR"],["PS","R"],["NS","NR"]]){ck(D[a]<=D[b],"order "+a+b);if(D[a]<D[b]){if(a==="PI"&&b==="PS"||a==="NI"&&b==="NS")strictLaw++;else if(b==="R"||a==="NS"&&b==="NR")strictRobust++;else strictState++}}
detail.D=D;out.push(detail)}
for(let m of modes)for(let h=0;h<=W;h++){let vals=thresholds[m].filter((v,S)=>v!==null&&W-weight(f,S)<=h),v=vals.length?Math.min(...vals):null,first=out.find(x=>x.D[m]<=h);ck(v===(first?first.L:null),"budget");budgets++;if(v===null)impossible++}
if(f.name==="fixed-opposition"){ck(out[0].D.PI===0&&out[0].D.PS===2,"shared control");ck(out[0].modes.PS.conflicts.includes(7),"triple conflict");let a=f.rs[0].states[0],b=f.rs[1].states[0];ck(member(a,{p:[1],d:1},"PI")&&member(b,{p:[1],d:1},"PI"),"fixed marginal");ck(!lp([...box(1,T),...rows(a,1),...rows(b,1),[1,0,1],[-1,0,-1]],2),"fixed shared")}
if(f.name==="finite-disconnected")ck(out[0].D.PI===3,"not hull");if(f.name==="pairwise-finite-not-global")ck(out[0].modes.PI.conflicts.includes(7),"nonHelly");if(f.name==="native-state-gap")ck(out[0].D.PI===0&&out[0].D.NI===2,"state gap");
records.push({f,T,levels,thresholds,levelsResults:out})}
const result={fixtures:fixtures.length,regimes:sum(fixtures.map(f=>f.rs.length)),checks,systems,vertices,branches,arrPoints,depthTests,subsetTests,budgets,strictLaw,strictState,strictRobust,impossible,nonHelly,controls:records.slice(0,7).map(x=>({name:x.f.name,levels:x.levelsResults.map(z=>({L:z.L,D:z.D})),thresholds:x.thresholds}))};console.log(JSON.stringify(full?{...result,records}:result));
