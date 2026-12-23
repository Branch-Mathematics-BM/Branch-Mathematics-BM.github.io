// Run 265: robust cost envelope retention versus ordinary set cover.
// All arithmetic at half-integer budgets is scaled by two.
function assert(ok,msg){if(!ok)throw Error(msg)}
function bits(x){let k=0;while(x){x&=x-1;k++}return k}
function make(mask,m){
  let v=[0];
  for(let j=1;j<=2*m;j++){
    let base=3*(2*m-j+1);
    let prevB=(j>1&&(j-1)%2===1&&!(mask&(1<<((j-2)>>1))))?1:0;
    let nowB=(j%2===1&&!(mask&(1<<((j-1)>>1))))?1:0;
    v.push(v[j-1]+base+nowB-prevB)
  }
  // Recover actual nonnegative uncertainty increments.
  let d=v.slice(1).map((x,j)=>x-v[j]);
  assert(d.every((x,j)=>x>=0&&(j===0||x<=d[j-1])),"invalid deviations");
  return d.reverse(); // raw unsorted input to robust receiver
}
function eval2(raw,q){
  let sorted=raw.slice().sort((a,b)=>b-a),j=q>>1;
  return 2*sorted.slice(0,j).reduce((a,b)=>a+b,0)+(q%2?(sorted[j]||0):0);
}
let m=4, p=4, full=(1<<m)-1;
let rows=Array.from({length:full+1},(_,mask)=>Array.from({length:4*m+1},(_,q)=>eval2(make(mask,m),q)));
let families=0, subcollections=0, budgetChecks=0, hist=[0,0,0,0,0], strictSavings=0, greedyFailures=0, firstGreedyFailure=null;
function assess(sets){
  let u=sets.reduce((a,b)=>a|b,0);if(u!==full)return;
  families++;
  let env=Array.from({length:4*m+1},(_,q)=>Math.min(...sets.map(s=>rows[s][q])));
  let bestCover=p+1,bestEnv=p+1;
  for(let select=1;select<(1<<p);select++){
    let union=0,sub=[];
    for(let i=0;i<p;i++)if(select&(1<<i)){union|=sets[i];sub.push(sets[i])}
    let good=true;
    for(let q=0;q<=4*m;q++){
      budgetChecks++;
      if(Math.min(...sub.map(s=>rows[s][q]))!==env[q])good=false;
    }
    subcollections++;
    assert(good===(union===full),"cover/envelope disagreement");
    if(good)bestEnv=Math.min(bestEnv,sub.length);
    if(union===full)bestCover=Math.min(bestCover,sub.length);
  }
  assert(bestEnv===bestCover,"minimum mismatch");hist[bestEnv]++;
  if(bestEnv<p)strictSavings++;
  let reached=0,greedy=0;
  while(reached!==full){
    let idx=0;for(let i=1;i<p;i++)if(bits(sets[i]&~reached)>bits(sets[idx]&~reached))idx=i;
    reached|=sets[idx];greedy++;
  }
  if(greedy>bestEnv){greedyFailures++;if(!firstGreedyFailure)firstGreedyFailure={sets:sets.slice(),greedy,bestEnv}}
}
for(let code=0;code<(1<<(p*m));code++){
  let sets=Array.from({length:p},(_,i)=>(code>>(i*m))&full);assess(sets);
}
// A six-element example with a uniquely largest first greedy choice.
let s=[15,19,44], mm=6;
let ex=s.map(x=>({mask:x,deviations:make(x,mm)}));
let base=Array.from({length:4*mm+1},(_,q)=>Math.min(...ex.map(x=>eval2(x.deviations,q))));
let pair=Array.from({length:4*mm+1},(_,q)=>Math.min(eval2(ex[1].deviations,q),eval2(ex[2].deviations,q)));
assert(base.every((x,i)=>x===pair[i]),"greedy fixture pair not exact");
assert(s.every(x=>x!==63),"single fixture covers all");
console.log(JSON.stringify({m,p,families,subcollections,budgetChecks,minimumSizeHistogram:hist,strictSavings,greedyFailures,firstGreedyFailure,strictGreedyFixture:{policies:ex,greedyCount:3,optimalCount:2,scaledEnvelope:base}},null,2));
