"use strict";
// Run with: node verify_acquisition_replay.cjs path/to/acquisition-replay.html
const assert=require("node:assert/strict");
const fs=require("node:fs");
const source=fs.readFileSync(process.argv[2],"utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
const {edges,replay,traceFor,expected}=new Function("module",source+"\nreturn module.exports;")({});
const policies=["always","skip","early"];
let checked=0;
function walk(s,t,d){
 if(!d){
  for(const p of policies)for(const entry of replay(t,p)){
   assert.equal(entry.alert,entry.actual);checked++;
  }
  return;
 }
 for(const [label,next] of Object.entries(edges[s]))walk(next,[...t,label],d-1);
}
for(let h=1;h<=30;h++)walk("R",[],h);
assert.deepEqual(policies.map(p=>replay(traceFor("Y",11,false),p).filter(x=>x.read).length),[12,11,6]);
for(const p of policies){
 assert.equal(replay(traceFor("Y",11,true),p).at(-1).alert,1);
 assert.equal(replay(traceFor("X",11,true),p).at(-1).alert,0);
}
assert.deepEqual(expected(2,.25,.5,.5,false),[1.25,1.5]);
assert.deepEqual(expected(2,.75,.5,.5,false),[1.75,1.5]);
assert.deepEqual(expected(2,.75,.5,.5,true),[1.75,1]);
console.log(checked+" alert comparisons passed, plus opening-cost and trace checks.");
