"use strict";
const W=[0,1], M=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]];
const P=M.flatMap(a=>M.flatMap(b=>M.map(c=>[a,b,c])));
const h=[0,1,0,1], relabel=(x,i)=>x<0?-1:x^h[i];
const trace=(F,x)=>{const t=[];for(const f of F){x=f[x];t.push(x);if(x<0)break;}return t;};
const endpoint=t=>t.at(-1);
const z={fixtures:0,checks:0,traceCompatible:0,endpointOnlyFalseReuse:0,
 wholeCarrierFalseReject:0,successfulEndpointFalseReuse:0,prefixCounts:[0,0,0,0],examples:{}};
for(const F of P)for(const G of P){
 const same=(i,x)=>relabel(F[i][x],i+1)===G[i][relabel(x,i)];
 let s=W,prefix=0;
 while(prefix<3&&s.every(x=>same(prefix,x))){
  s=[...new Set(s.map(x=>F[prefix][x]).filter(x=>x>=0))];prefix++;
 }
 const direct=W.map(x=>[trace(F,x).map((y,i)=>relabel(y,i+1)),trace(G,relabel(x,0))]);
 const matched=k=>direct.every(([a,b])=>JSON.stringify(a.slice(0,k))===JSON.stringify(b.slice(0,k)));
 let directPrefix=0;for(let i=1;i<=3;i++)if(matched(i))directPrefix=i;
 if(prefix!==directPrefix)throw Error("prefix");
 const term=direct.every(([a,b])=>endpoint(a)===endpoint(b));
 const total=F.every((_,i)=>W.every(x=>same(i,x)));
 if((prefix===3&&!term)||(total&&prefix!==3))throw Error("implication");
 z.fixtures++;z.checks++;z.prefixCounts[prefix]++;
 if(prefix===3&&!total){z.wholeCarrierFalseReject++;z.examples.unreachable??={F,G,direct};}
 if(prefix===3)z.traceCompatible++;
 if(term&&prefix!==3){
  z.endpointOnlyFalseReuse++;
  if(direct.every(([a])=>endpoint(a)>=0)){z.successfulEndpointFalseReuse++;z.examples.endpoint??={F,G,direct};}
 }
}
console.log(JSON.stringify(z,null,2));
