const fail=m=>{throw Error(m)};
const ok=(x,m)=>{if(!x)fail(m)};
const pc=x=>x.toString(2).replaceAll("0","").length;
const cover=(s,edges)=>edges.every(e=>s&e);
function arcs(old,neo,policy,cap){
 const seq=Array.from({length:32},()=>[]);
 const legal=s=>pc(s%16)<=cap&&cover(s%16,s>=16?neo:old);
 function emit(s,t,c){if(legal(s)&&legal(t))seq[s].push([t,c]);}
 for(let s=0;s<32;s++){
 const m=s%16,phase=s>=16?1:0;
 for(let j=0;j<4;j++){const bit=1<<j,on=m&bit,allow=(on?policy.drop:policy.add)[phase];if(allow&bit)emit(s,s^bit,on?1:2);}
 if(!phase&&policy.up) emit(s,s+16,3);
 if(phase&&policy.down) emit(s,s-16,3);
 // Declared compound operation switches phase and flips either or both of A/B.
 // This is a separate semantics; only endpoints are seen.
 if(policy.atomic){const dest=(s^16)^3;if((!phase&&(m&3)===1)||(phase&&(m&3)===2&&policy.reverseAtomic))emit(s,dest,4);}
 }
 return seq;
}
function walk(g,seed,allowed=()=>true){
 const q=[seed],visited=new Set(q);
 for(const x of q)for(const [y] of g[x])if(allowed(y)&&!visited.has(y)){visited.add(y);q.push(y);}
 return visited;
}
function planner(g,start,end,needRollback){
 const rev=g.map(()=>[]);g.forEach((row,x)=>row.forEach(([y,c])=>rev[y].push([x,c])));
 const good=needRollback?walk(rev,start):new Set(g.keys());
 if(!good.has(end))return Infinity;
 const d=g.map(()=>Infinity),fixed=new Set();d[start]=0;
 while(true){
 let x=-1;for(const j of good)if(!fixed.has(j)&&Number.isFinite(d[j])&&(x<0||d[j]<d[x]))x=j;
 if(x<0||x===end) return d[end];
 fixed.add(x);
 for(const [y,c] of g[x])if(good.has(y))d[y]=Math.min(d[y],d[x]+c);
 }
}
function reference(g,goals,roll){
 function bounded(from,to,bound,allowed){
 let d=g.map(()=>Infinity);d[from]=0;
 for(let t=0;t<bound;t++){
 let w=d.slice();for(let i=0;i<g.length;i++)if(allowed(i))for(const [j,c] of g[i])if(allowed(j))w[j]=Math.min(w[j],d[i]+c);
 d=w;
 }
 return d[to];
 }
 const [s,t]=goals;
 const safe=g.map((_,i)=>!roll||Number.isFinite(bounded(i,s,31,()=>true)));
 return safe[t]?bounded(s,t,31,i=>safe[i]):Infinity;
}
const universal={add:[15,15],drop:[15,15],up:true,down:true,atomic:false,reverseAtomic:false};
const cfg=(changes={})=>({...universal,...changes});
const policies=[cfg(),cfg({down:false}),cfg({atomic:true}),cfg({atomic:true,reverseAtomic:true}),
 cfg({drop:[15,14]}),cfg({add:[15,14]}),cfg({drop:[14,15],add:[15,7]}),cfg({up:false,atomic:true})];
let verdicts=0,forcedRollbackRejects=0;
for(const old of [[1],[3,12],[5,10],[15]])for(const neo of [[2],[3,12],[6,9],[5,10]])for(const p of policies)for(let c=1;c<=4;c++){
 const g=arcs(old,neo,p,c);
 for(const [s,e] of [[1,2],[5,6],[3,9],[15,15]])if(pc(s)<=c&&pc(e)<=c&&cover(s,old)&&cover(e,neo)){
 const t=e+16,open=planner(g,s,t,false),safe=planner(g,s,t,true);
 for(const [a,h] of [[open,false],[safe,true]]){ok(a===reference(g,[s,t],h),"weighted rollback oracle");verdicts++;}
 if(Number.isFinite(open)&&!Number.isFinite(safe))forcedRollbackRejects++;
 }
}
ok(planner(arcs([1],[2],cfg(),1),1,18,false)===Infinity,"need temporary slot");
ok(planner(arcs([1],[2],cfg(),2),1,18,true)===6,"normal cutover");
ok(planner(arcs([1],[2],cfg({atomic:true}),1),1,18,false)===4,"atomic cutover");
ok(planner(arcs([1],[2],cfg({atomic:true}),1),1,18,true)===Infinity,"forward only atomic");
ok(planner(arcs([1],[2],cfg({atomic:true,reverseAtomic:true}),1),1,18,true)===4,"atomic rollback");
ok(planner(arcs([1],[2],cfg(),2),5,22,true)===9,"minimum needs detour");
const oldset=[[1],[3],[3,12],[5,10],[15],[6,9],[3,5,9]],newset=[...oldset,[2]];
let families=0,extra=0,detours=0;
for(const a of oldset)for(const b of newset){
 const graphs=[1,2,3,4].map(c=>arcs(a,b,cfg(),c));
 for(let s=1;s<16;s++)if(cover(s,a))for(let t=1;t<16;t++)if(cover(t,b)){
 let base=Math.max(pc(s),pc(t)),best;
 for(let c=base;c<=4;c++)if(walk(graphs[c-1],s).has(t+16)){best=c;break;}
 ok(best!==undefined,"full capacity");
 if(best>base)extra++;
 // Endpoint-only directed paths from s: toggling any differing bit is
 // allowed exactly when it strictly reduces distance to t.
 const gd=graphs[best-1].map((row,x)=>row.filter(([y])=>x%16===y%16||pc((y%16)^t)<pc((x%16)^t)));
 if(!walk(gd,s).has(t+16))detours++;
 families++;
 }
}
ok(families===5609&&extra===344&&detours===82,"previous result");
const result={families,extra,detours,verdicts,forcedRollbackRejects};

console.log(result);
