'use strict';
// Node.js: node replay.js
// -1 means unavailable; caller must already know availability.
function conflict(rows){
  return rows.map((x,i)=>rows.reduce((bits,y,j)=>bits|(x.some((v,q)=>v>=0&&y[q]>=0&&v!==y[q])?1<<j:0),0));
}
function color(adj){
  const n=adj.length, c=Array(n).fill(-1);
  function go(k,used){
    let best=-1, ban=0, score=-1;
    for(let i=0;i<n;i++) if(c[i]<0){
      let b=0,d=0;
      for(let j=0;j<n;j++) if((adj[i]>>j)&1){d++;if(c[j]>=0)b|=1<<c[j];}
      let s=32*b.toString(2).replace(/0/g,'').length+d;
      if(s>score){best=i;ban=b;score=s;}
    }
    if(best<0)return c.slice();
    for(let v=0;v<Math.min(k,used+1);v++) if(!((ban>>v)&1)){
      c[best]=v;const ans=go(k,Math.max(used,v+1));c[best]=-1;if(ans)return ans;
    }
    return null;
  }
  for(let k=1;k<=n;k++){const tags=go(k,0);if(tags)return {k,tags};}
}
function partitions(n){
  const out=[], a=Array(n).fill(0);
  function rec(i,k){
    if(i===n){out.push({k,tags:a.slice()});return;}
    for(let j=0;j<=k;j++){a[i]=j;rec(i+1,Math.max(k,j+1));}
  }
  rec(0,0);return out.sort((a,b)=>a.k-b.k);
}
// Independent baseline: assemble partial decoders directly; no pair graph.
function valid(rows,tags){
  let dict=[];
  for(let i=0;i<rows.length;i++){
    let d=dict[tags[i]]??(dict[tags[i]]=[]);
    for(let q=0;q<rows[i].length;q++){
      const v=rows[i][q]; if(v<0)continue;
      if(d[q]!==undefined&&d[q]!==v)return false;d[q]=v;
    }
  }
  return true;
}
function pairFloor(adj){
  let best=0;
  for(let s=1;s<1<<adj.length;s++){
    let k=0;
    for(let i=0;i<adj.length;i++) if(s>>i&1){
      if((adj[i]&s)!==(s^(1<<i))){k=0;break;}k++;
    }
    best=Math.max(best,k);
  }
  return best;
}
const graphs=[], examples={};
let strict=0, nont=0, graphCases=0, relationCases=0, rowsCases=0, availabilitySavings=0, casesAboveClique=0;
const p4=partitions(4), p5=partitions(5);
const edges=[];
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)edges.push([a,b]);
for(let mask=0;mask<1<<edges.length;mask++){
  const adj=Array(5).fill(0), rows=Array.from({length:5},()=>[]);
  edges.forEach(([a,b],e)=>{if(!(mask>>e&1))return;
    adj[a]|=1<<b;adj[b]|=1<<a; rows.forEach((r,i)=>r.push(i===a?0:i===b?1:-1));
  });
  const g=conflict(rows), sol=color(g), k=p5.find(x=>valid(rows,x.tags)).k;
  if(adj.join()!==g.join()||k!==sol.k||!valid(rows,sol.tags))throw Error('graph realization');
  if(k>pairFloor(g)){strict++;if(!examples.oddCycle)examples.oddCycle={edges:edges.filter((_,e)=>mask>>e&1),rows,tags:sol.tags,minimum:k,pairwiseLowerBound:pairFloor(g)};}
  graphCases++;
}
for(let code=0;code<3**12;code++){
  let t=code;
  const rows=Array.from({length:4},()=>Array.from({length:3},()=>{const v=t%3-1;t=Math.floor(t/3);return v;}));
  const adj=conflict(rows), sol=color(adj), k=p4.find(x=>valid(rows,x.tags)).k;
  if(k!==sol.k||!valid(rows,sol.tags))throw Error('decoder');
  if(k>pairFloor(adj))casesAboveClique++;
  if(k<new Set(rows.map(r=>r.join())).size)availabilitySavings++;
  let found=false;
  for(let a=0;a<4&&!found;a++)for(let b=0;b<4&&!found;b++)for(let c=0;c<4&&!found;c++){
    if(a===b||b===c||a===c)continue;
    relationCases++;
    if(!(adj[a]>>b&1)&&!(adj[b]>>c&1)&&(adj[a]>>c&1)){
      found=true;nont++;if(!examples.nontransitive)examples.nontransitive={rows,states:[a,b,c]};
    }
  }
  rowsCases++;
}
const tiny=[[0],[-1],[1]];
if(color(conflict(tiny)).k!==2||!valid(tiny,[0,0,1])||!valid(tiny,[0,1,1]))throw Error('minimal relation');
console.log(JSON.stringify({rowsCases,graphCases,availabilitySavings,casesAboveClique,strictFiveVertexGraphs:strict,nontransitiveTables:nont,relationTriplesVisited:relationCases,minimalNontransitive:tiny,examples},null,2));
