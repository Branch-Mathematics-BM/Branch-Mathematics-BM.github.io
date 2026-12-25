"use strict";
let seed=3872026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
const I=Infinity;
let stats={small_fixtures:0,large_fixtures:0,brute_words:0,brute_feasible_words:0,threshold_contracts:0,budget_checks:0,unrestricted_checks:0,baseline_candidate_transitions:0,stream_slots:0,deque_pushes:0,deque_dominance_pops:0,deque_expiry_pops:0,deque_forbidden_clears:0,block_candidates:0,budget_changes_unconstrained:0,necessary_by_budget:0,impossible_by_budget:0,infeasible_budgets:0};
function solve(a,k,c){let {e,up,down,start,end}=a,n=e.length,p=Array(n+1).fill(0),bad=Array(n+1).fill(0);
 for(let i=0;i<n;i++){p[i+1]=p[i]+(Number.isFinite(e[i][1])?e[i][1]:0);bad[i+1]=bad[i]+(!Number.isFinite(e[i][1])?1:0);}
 // Unrestricted prefix and suffix min-plus two-state DP.
 let F=[],S=Array(n);for(let i=0;i<n;i++){let last=F[i-1];F.push([e[i][0]+(i?Math.min(last[0],last[1]+down[i]):start[0]),e[i][1]+(i?Math.min(last[1],last[0]+up[i]):start[1])]);}
 for(let i=n-1;i>=0;i--){let next=S[i+1];S[i]=[e[i][0]+(i<n-1?Math.min(next[0],up[i+1]+next[1]):end[0]),e[i][1]+(i<n-1?Math.min(next[1],down[i+1]+next[0]):end[1])];}
 let yes=I;for(let j=0;j+k<=n;j++){let b=j+k-1;c.block_candidates++;if(bad[b+1]!==bad[j])continue;let v=F[j][1]+S[b][1]+p[b+1]-p[j]-e[j][1]-e[b][1];yes=Math.min(yes,v);}
 // Minimum cost with all runs shorter than k. Queue of possible run starts.
 let z=I,o=I,Q=[],head=0,peak=0;
 for(let i=0;i<n;i++){c.stream_slots++;let zz=e[i][0]+(i?Math.min(z,o+down[i]):start[0]);
 if(!Number.isFinite(e[i][1])){Q=[];head=0;c.deque_forbidden_clears++;}
 else {let v=(i?z+up[i]:start[1])-p[i];if(Number.isFinite(v)&&k>1){while(Q.length>head&&Q.at(-1)[1]>=v){Q.pop();c.deque_dominance_pops++;}Q.push([i,v]);c.deque_pushes++;}}
 while(head<Q.length&&Q[head][0]<i-k+2){head++;c.deque_expiry_pops++;}
 o=Q.length>head?p[i+1]+Q[head][1]:I;z=zz;peak=Math.max(peak,Q.length-head);
 }
 let no=Math.min(z+end[0],o+end[1]),any=Math.min(F[n-1][0]+end[0],F[n-1][1]+end[1]);if(Math.min(yes,no)!==any)throw Error("partition");c.unrestricted_checks++;return {yes,no,any,peak};}
function baseline(a,k,c){let {e,up,down,start,end}=a,n=e.length,dp=Array.from({length:2},()=>Array(k+1).fill(I));
 for(let b=0;b<2;b++)dp[b>=k?1:0][b]=start[b]+e[0][b];
 for(let i=1;i<n;i++){let next=Array.from({length:2},()=>Array(k+1).fill(I));
 for(let f=0;f<2;f++)for(let r=0;r<=k;r++){if(!Number.isFinite(dp[f][r]))continue;for(let b=0;b<2;b++){c.baseline_candidate_transitions++;let nr=b?Math.min(k,r+1):0,nf=f||nr===k?1:0,v=dp[f][r]+e[i][b]+(b&&r===0?up[i]:!b&&r>0?down[i]:0);next[nf][nr]=Math.min(next[nf][nr],v);}}dp=next;}
 return {no:Math.min(...dp[0].map((x,r)=>x+end[r?1:0])),yes:Math.min(...dp[1].map((x,r)=>x+end[r?1:0]))};}
function brute(a,c){let {e,up,down,start,end}=a,n=e.length,byRun=Array(n+1).fill(I);
 for(let mask=0;mask<1<<n;mask++){c.brute_words++;let prev=mask&1,v=start[prev]+e[0][prev],r=prev,max=r;for(let i=1;i<n;i++){let b=(mask>>i)&1;v+=e[i][b]+(b&&!prev?up[i]:!b&&prev?down[i]:0);r=b?r+1:0;max=Math.max(max,r);prev=b;}v+=end[prev];if(Number.isFinite(v))c.brute_feasible_words++;byRun[max]=Math.min(byRun[max],v);}return byRun;}
function klass(z,b){return z.yes<=b?(z.no<=b?"unresolved":"necessary"):(z.no<=b?"impossible":"infeasible");}
function clean(x){return typeof x==="number"&&!Number.isFinite(x)?"inf":x;}
function fixture(n){let e=Array.from({length:n},()=>{let t=rnd(5),a=rnd(6),b=rnd(6);return t===0?[a,I]:t===1?[I,b]:[a,b];}),up=Array.from({length:n},()=>rnd(9)),down=Array.from({length:n},()=>rnd(9)),start=[rnd(5),rnd(5)],end=[rnd(5),rnd(5)];if(rnd(7)===0)start[rnd(2)]=I;if(rnd(7)===0)end[rnd(2)]=I;return {e,up,down,start,end};}
let ledger=[],examples={};
function test(a,ks,label,doBrute){let n=a.e.length,B=doBrute?brute(a,stats):null,rows=[];
 for(let k of ks){let z=solve(a,k,stats),base=baseline(a,k,stats);stats.threshold_contracts++;
 if(z.yes!==base.yes||z.no!==base.no)throw Error("baseline");
 if(B){let yes=Math.min(...B.slice(k)),no=Math.min(...B.slice(0,k));if(yes!==z.yes||no!==z.no)throw Error("brute");}
 let budgets=new Set([0,1,5,20,50,100]);for(let v of [z.any,z.no,z.yes])if(Number.isFinite(v)){budgets.add(Math.max(0,v-1));budgets.add(v);budgets.add(v+1);}
 let row={k,yes:clean(z.yes),no:clean(z.no),any:clean(z.any),peak_deque:z.peak};
 for(let b of budgets){let cl=klass(z,b),ref=klass(base,b);if(cl!==ref)throw Error("budget");stats.budget_checks++;if(cl==="infeasible")stats.infeasible_budgets++;if(Number.isFinite(z.no)&&Number.isFinite(z.yes)&&cl!=="unresolved"&&cl!=="infeasible"){stats.budget_changes_unconstrained++;if(cl==="necessary")stats.necessary_by_budget++;else stats.impossible_by_budget++;if(!examples[cl])examples[cl]={label,a,k,b,yes:z.yes,no:z.no};}}
 rows.push(row);}
 ledger.push({label,a,rows});}
for(let f=0;f<360;f++){let n=1+rnd(11);test(fixture(n),Array.from({length:n+1},(_,i)=>i+1),"small"+f,true);stats.small_fixtures++;}
let workload=[];for(let n of [128,512,2048,8192]){let a=fixture(n); // use all-soft rows to stress long-run states, not short hard breaks
 a.e=a.e.map(x=>x.map(v=>Number.isFinite(v)?v:6));let k=n/16;
 let before={...stats};test(a,[k],"workload"+n,false);let d={};for(let key of ["baseline_candidate_transitions","stream_slots","deque_pushes","deque_dominance_pops","deque_expiry_pops","deque_forbidden_clears","block_candidates"])d[key]=stats[key]-before[key];workload.push({n,k,...d,result:ledger.at(-1).rows[0]});stats.large_fixtures++;}
const worked=[{e:[[0,I],[0,0],[0,0],[0,I]],up:[0,3,3,3],down:[0,5,5,5],start:[0,0],end:[0,0]},{e:[[I,0],[0,0],[0,0],[I,0]],up:[0,1,1,1],down:[0,1,1,1],start:[0,0],end:[0,0]}];
test(worked[0],[2],"forced0_boundaries",true);test(worked[1],[3],"forced1_boundaries",true);
let result={seed:3872026,stats,workload,worked:ledger.slice(-2),examples};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.ledger=ledger;
console.log(JSON.stringify(result,(k,v)=>clean(v),2));
