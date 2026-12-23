// Run 266: weighted exact retention with requirement compression.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const bit=i=>1n<<BigInt(i);
const has=(x,i)=>(x&bit(i))!==0n;
const ids=(x,n)=>Array.from({length:n},(_,i)=>i).filter(i=>has(x,i));
const sub=(a,b)=>(a&b)===a;
function valid(req,mask){return req.every(r=>(r&mask)!==0n)}
function cost(mask,w){return ids(mask,w.length).reduce((s,i)=>s+w[i],0)}
function brute(req,w){
  let best=Infinity,steps=0;
  for(let mask=0n;mask<bit(w.length);mask++){steps++;if(valid(req,mask))best=Math.min(best,cost(mask,w))}
  return {best,steps}
}
function dp(req,candidates,w){
  let goal=bit(req.length)-1n, states=new Map([[0n,[0,0n]]]), steps=0,peak=1;
  for(const i of candidates){
    let covers=0n;for(let j=0;j<req.length;j++)if(has(req[j],i))covers|=bit(j);
    const next=new Map(states);
    for(const [s,[v,p]] of states){
      steps++;
      let t=s|covers,n=v+w[i],old=next.get(t);
      if(!old||n<old[0])next.set(t,[n,p|bit(i)])
    }
    states=next;peak=Math.max(peak,states.size)
  }
  let out=states.get(goal);
  return {best:out?out[0]:Infinity,mask:out?out[1]:0n,steps,peak}
}
function compressed(input,w){
  assert(w.every(x=>x>=0),"negative retention weight unsupported");
  if(input.some(r=>r===0n))return {best:Infinity,mask:0n,steps:0,peak:0,components:0,forced:0,reduced:0,prep:0};
  let req=[...new Set(input)], chosen=0n,prep=0;
  let active=bit(w.length)-1n;
  while(true){
    // Keep inclusion-minimal requirements only.
    req=req.filter((r,i)=>!req.some((s,j)=>{if(i===j)return false;prep++;return sub(s,r)}));
    let forced=req.filter(r=>(r&(r-1n))===0n).reduce((a,b)=>a|b,0n);
    if(forced){
      chosen|=forced;active&=~forced;req=req.filter(r=>(r&forced)===0n);continue
    }
    // A candidate covering no remaining requirement is unnecessary.
    let union=req.reduce((a,b)=>a|b,0n);active&=union;
    let candidates=ids(active,w.length),removed=-1;
    // Drop a dominated policy, one at a time to preserve a tied representative.
    for(const i of candidates){
      for(const j of candidates){
        if(i===j||w[j]>w[i])continue;
        prep++;
        if(req.every(r=>!has(r,i)||has(r,j))){removed=i;break}
      }
      if(removed>=0)break
    }
    if(removed<0)break;
    active&=~bit(removed);req=[...new Set(req.map(r=>r&~bit(removed)))];
    assert(req.every(r=>r!==0n),"dominance emptied requirement");
  }
  let unseen=req.slice(),components=[];
  while(unseen.length){
    let group=[unseen.shift()],u=group[0];
    let changed=true;
    while(changed){changed=false;
      for(let j=unseen.length-1;j>=0;j--){prep++;
        if((unseen[j]&u)!==0n){let r=unseen.splice(j,1)[0];group.push(r);u|=r;changed=true}
      }
    }
    components.push({req:group,ids:ids(u,w.length)})
  }
  let best=cost(chosen,w),mask=chosen,steps=0,peak=1;
  for(const g of components){
    let z=dp(g.req,g.ids,w);best+=z.best;mask|=z.mask;steps+=z.steps;peak=Math.max(peak,z.peak)
  }
  assert(valid(input,mask)&&cost(mask,w)===best,"invalid witness");
  return {best,mask,steps,peak,components:components.length,forced:ids(chosen,w.length).length,reduced:req.length,prep}
}
let stats={tests:0,infeasible:0,bruteSubsets:0,plainDPTransitions:0,compressedDPTransitions:0,preprocessingComparisons:0,lowerDPTransitions:0,equalDPTransitions:0,largerDPTransitions:0,lowerIncludingPrep:0,forcedCases:0,splitCases:0};
function test(req,w){
  let b=brute(req,w),p=dp(req,ids(bit(w.length)-1n,w.length),w),z=compressed(req,w);
  assert(z.best===b.best&&p.best===b.best,"optimum mismatch");
  stats.tests++;stats.bruteSubsets+=b.steps;stats.plainDPTransitions+=p.steps;stats.compressedDPTransitions+=z.steps;stats.preprocessingComparisons+=z.prep;
  if(!Number.isFinite(z.best))stats.infeasible++;
  if(z.steps<p.steps)stats.lowerDPTransitions++;else if(z.steps===p.steps)stats.equalDPTransitions++;else stats.largerDPTransitions++;
  if(z.steps+z.prep<p.steps)stats.lowerIncludingPrep++;
  if(z.forced)stats.forcedCases++;if(z.components>1)stats.splitCases++;
}
// Exhaustive ordered three requirements over three policies, including empty masks and weights zero through two.
for(let r=0;r<512;r++)for(let n=0;n<27;n++){
  let req=[0,1,2].map(i=>BigInt((r>>(3*i))&7));
  let w=[n%3,Math.floor(n/3)%3,Math.floor(n/9)%3];test(req,w)
}
let seed=0x266ba;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let t=0;t<2400;t++){
  let p=4+rng(7),m=1+rng(10);
  let req=Array.from({length:m},()=>BigInt(rng(1<<p)));
  let w=Array.from({length:p},()=>rng(12));test(req,w)
}
// Targeted small disconnected instances, with redundant crossing requirements.
for(let t=0;t<400;t++){
  let k=2+(t%2),p=3*k,req=[],w=Array.from({length:p},()=>1+rng(9));
  for(let i=0;i<k;i++){
    let a=bit(3*i),b=bit(3*i+1),c=bit(3*i+2);
    req.push(a|b,a|c,b|c);
    if(i>0)req.push(a|b|bit(3*i-3));
  }
  test(req,w);
}
// 20 independent triangles. Each triangle requires two policies; every added cross-triangle requirement is redundant.
let req=[],w=Array(60).fill(1);
for(let i=0;i<20;i++){
  let a=bit(3*i),b=bit(3*i+1),c=bit(3*i+2);
  req.push(a|b,a|c,b|c);
  if(i>0)req.push(a|b|bit(3*i-3));
}
let z=compressed(req,w);assert(z.best===40&&z.components===20,"large fixture optimum");
const out={...stats,large:{policies:w.length,requirements:req.length,unreducedSubsetCount:(1n<<60n).toString(),optimum:z.best,selected:ids(z.mask,w.length),components:z.components,reduced:z.reduced,dpTransitions:z.steps,peakStates:z.peak,preprocessingComparisons:z.prep}};
console.log(JSON.stringify(out,null,2));
