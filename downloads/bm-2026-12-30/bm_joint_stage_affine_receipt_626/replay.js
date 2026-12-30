// Run 626 — exact finite carrier rank and joint-stage receipts. Node.js --full.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,predecessorFixtures:0,predecessorMaps:0,quotientRanks:0,monotonicity:0,triangleWeights:0,disjointWeights:0,choiceFixtures:0,tightFixtures:0,tightCells:0,tightSteps:0,avoidanceTrials:0};
function ok(x,m){counts.assertions++;if(!x)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function norm(r){let g=r.reduce(gcd,0n);return g?r.map(x=>x/g):r}
function elim(rows,all=false){if(!rows.length)return {M:[],p:[]};let M=rows.map(r=>r.map(BigInt)),p=[],k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let i=M.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i<0)continue;[M[k],M[i]]=[M[i],M[k]];for(let l=all?0:k+1;l<M.length;l++){if(l===k||!M[l][j])continue;let a=M[k][j],b=M[l][j];M[l]=norm(M[l].map((v,s)=>a*v-b*M[k][s]))}p.push(j);k++}return {M,p}}
const rank=rows=>elim(rows).p.length;
function basis(rows){let B=[];for(let r of rows)if(rank([...B,r])>B.length)B.push(r.map(BigInt));return B}
function arr(n,f){return Array.from({length:n},(_,i)=>f(i))}
const ones=n=>arr(n,()=>1n),rest=(R,E)=>R.map(r=>E.map(i=>r[i])),pull=(R,f)=>R.map(r=>f.map(i=>r[i])),dot=(a,b)=>a.reduce((s,v,i)=>s+BigInt(v)*BigInt(b[i]),0n);
function kernel(A,n){let {M,p}=elim(A,true),d=p.reduce((a,j,i)=>a*M[i][j],1n);let N=[];for(let j=0;j<n;j++)if(!p.includes(j)){let v=arr(n,()=>0n);v[j]=d;for(let i=0;i<p.length;i++)v[p[i]]=-M[i][j]*(d/M[i][p[i]]);N.push(norm(v))}return N}
let seed=626;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function rr(n){return arr(n,()=>BigInt(rnd(9)-4))}
for(let t=0;t<240;t++){
 let n=3+rnd(8),W=basis([ones(n),...arr(1+rnd(n),()=>rr(n))]),V=W.slice(0,1+rnd(W.length));let m=1+rnd(4),maps=[];
 for(let i=0;i<m;i++){let k=2+rnd(9),f=arr(k,()=>rnd(n)),A=basis([ones(k),...arr(rnd(k),()=>rr(k))]);let R=pull(W,f),N=kernel(A,k),W_s=basis([...A,...R]),V_s=basis([...A,...pull(V,f)]);
 ok(rank(N)===k-A.length,"kernel dimension");for(let v of N)for(let a of A)ok(dot(v,a)===0n,"kernel constraints");
 let qRank=rank(R.map(r=>N.map(v=>dot(r,v))));ok(qRank===W_s.length-A.length,"quotient rank computed independently");ok(rank([...W_s,...A,...R])===W_s.length,"predecessor closure");ok(V_s.length<=W_s.length,"monotonicity");ok(rank([...W_s,...V_s])===W_s.length,"predecessor inclusion");counts.predecessorMaps++;counts.quotientRanks++;counts.monotonicity++;maps.push({f,A,N,W_s,V_s,qRank});
 }counts.predecessorFixtures++;if(full)records.push({kind:"predecessors",t,W,V,maps})
}
// Three two-point atoms, all pair differences (1,1).
const atom=(n,k)=>arr(n,j=>arr(n*k,i=>BigInt(+(Math.floor(i/k)===j))));
const d2=d=>d.flatMap(x=>[0n,BigInt(x)]);
const d3=d=>d.flatMap(x=>[0n,BigInt(x[0]),BigInt(x[1])]);
function feasible(A,W,cells,tasks){return cells.every((E,j)=>rank([...rest(W,E),...tasks[j]])===rank(rest(W,E)))&&rank([...W,...A])===rank(W)}
let A=atom(3,2),cells=[[0,1,2,3],[2,3,4,5],[0,1,4,5]],tasks=cells.map(()=>[[0n,1n,0n,1n]]);
let Wmin=[...A,d2([1,1,1])],Whigh=[...A,d2([1,-1,0]),d2([0,1,-1])];
ok(feasible(A,Wmin,cells,tasks)&&feasible(A,Whigh,cells,tasks),"triangle both feasible");ok(rank(Wmin)===4&&rank(Whigh)===5&&rank([...Wmin,...Whigh])===6,"triangle ranks");
for(let m=1;m<=8;m++)for(let wt=0;wt<=7;wt++){let ws=arr(m,i=>1+(i*3+wt)%5),w=ws.reduce((a,b)=>a+b,0);let lo=wt*(rank(Wmin)-1)+w*(rank([...Wmin,...Whigh])-1),hi=wt*(rank(Whigh)-1)+w*(rank(Whigh)-1);ok(lo===3*wt+5*w&&hi===4*wt+4*w,"triangle costs");ok(hi-lo===wt-w,"weight threshold");counts.triangleWeights++;if(full)records.push({kind:"triangle_objective",m,wt,ws,lo,hi,optimal:Math.min(lo,hi),maxMin:5,maxHigh:4})}
if(full)records.push({kind:"triangle_spaces",A,cells,tasks,Wmin,Whigh});
// Two disjoint three-point cells. Their required within-cell differences are (1,0).
A=atom(2,3);cells=[[0,1,2],[3,4,5]];tasks=cells.map(()=>[[0n,1n,0n]]);
Wmin=[...A,d3([[1,0],[1,0]])];Whigh=[...A,d3([[1,0],[0,1]]),d3([[0,1],[1,0]])];
ok(feasible(A,Wmin,cells,tasks)&&feasible(A,Whigh,cells,tasks),"disjoint feasible");ok(rank(Wmin)===3&&rank(Whigh)===4&&rank([...Wmin,...Whigh])===5,"disjoint ranks");
for(let m=1;m<=8;m++)for(let wt=0;wt<=7;wt++){let ws=arr(m,i=>1+(i*2+wt)%5),w=ws.reduce((a,b)=>a+b,0);let lo=2*wt+4*w,hi=3*wt+3*w;ok(hi-lo===wt-w,"disjoint weight threshold");counts.disjointWeights++;if(full)records.push({kind:"disjoint_objective",m,wt,ws,lo,hi,optimal:Math.min(lo,hi),maxMin:4,maxHigh:3})}
if(full)records.push({kind:"disjoint_spaces",A,cells,tasks,Wmin,Whigh});
// Equal minimum dimensions can differ in preceding pullback.
A=atom(2,2);cells=[[0,1],[2,3]];tasks=cells.map(()=>[[0n,1n]]);
for(let r=1;r<=20;r++)for(let s=1;s<=20;s++){let Wa=[...A,d2([1,r])],Wb=[...A,d2([1,s])];ok(feasible(A,Wa,cells,tasks)&&feasible(A,Wb,cells,tasks),"choice feasible");
ok(rank(Wa)===3&&rank(Wb)===3,"equal local rank");ok(rank([...Wa,...Wb])===(r===s?3:4),"preceding rank");counts.choiceFixtures++;if(full)records.push({kind:"equal_local_choice",r,s,Wa,Wb,predecessorA:Wa,aligned:2,other:rank([...Wa,...Wb])-1})}
// Tight feasible W: select one row at a time avoiding every currently deficient restriction.
// For basis w_i, z(u)=sum u^i w_i spans W as u varies over sufficiently many distinct real u.
// A proper subspace excludes all but at most dim(W)-1 values of this polynomial curve.
for(let t=0;t<220;t++){
 let n=3+rnd(8),es=1+rnd(6),cells=arr(es,()=>{let m=arr(n,i=>rnd(2)?i:-1).filter(i=>i>=0);return m.length?m:[rnd(n)]});
 // Declare each cell as success status, its complement (if nonempty) as denial; mandate all indicators.
 cells=cells.flatMap(E=>{let C=arr(n,i=>i).filter(i=>!E.includes(i));return C.length?[E,C]:[E]});
 let A=basis([ones(n),...cells.map(E=>arr(n,i=>BigInt(+E.includes(i)))),...arr(rnd(3),()=>rr(n))]);
 let W=basis([...A,...arr(1+rnd(n),()=>rr(n))]),B=cells.map(E=>rest(W,E)),d=cells.map((E,i)=>rank(B[i])-rank(rest(A,E))),m=Math.max(...d),Z=A.slice(),selected=[];
 for(let j=0;j<m;j++){let lack=cells.map((E,i)=>rank(rest(Z,E))<rank(B[i])?i:-1).filter(v=>v>=0);ok(lack.length>0,"nonzero remaining deficit");
 let bound=lack.length*(W.length-1),found=false;
 for(let u=0;u<=bound;u++){let p=1n,z=arr(n,()=>0n);for(let w of W){z=z.map((v,i)=>v+p*w[i]);p*=BigInt(u)}counts.avoidanceTrials++;
 if(lack.every(i=>rank(rest([...Z,z],cells[i]))>rank(rest(Z,cells[i])))){Z.push(z);selected.push({u,z,lack});found=true;break}}
 ok(found,"finite real-polynomial avoidance");counts.tightSteps++;
 }ok(rank(Z)===A.length+m,"tight minimum rank");ok(rank([...W,...Z])===W.length,"contained");for(let i=0;i<cells.length;i++){ok(rank(rest(Z,cells[i]))===rank(B[i]),"tight restriction");counts.tightCells++}
 counts.tightFixtures++;if(full)records.push({kind:"tight_reduction",t,A,W,cells,d,m,Z,selected})
}
console.log(JSON.stringify(full?{run:626,counts,records}:{run:626,counts},(_,v)=>typeof v==="bigint"?String(v):v));
