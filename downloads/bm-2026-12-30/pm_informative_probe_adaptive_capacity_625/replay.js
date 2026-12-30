// Run 625 — exact integer replay. All probabilities have denominators 4 (channels) and 8 (priors).
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,horizons:0,bellmanNodes:0,policyChecks:0,fixedSequences:0,allTrees:0,strictAdaptive:0,probeBeatsAttempt:0,cleanDominance:0,shortestHorizon:0,concavity:0,homogeneity:0};
const D=4,B=8,K=5,inf=K-1;
function ok(v,msg){counts.assertions++;if(!v)throw Error(msg)}
const sum=x=>x.reduce((a,b)=>a+b,0),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,c)=>a.map(x=>x*c);
function step(v,a,y,ch){let w=Array(K).fill(0);for(let l=0;l<K;l++){let k=ch[a][l>0?0:1],f=y?k:D-k,next=a===0&&l>0&&l!==inf?l-1:l;w[next]+=v[l]*f}return w}
function solve(p,q,t,ch){counts.bellmanNodes++;if(t===0)return {v:Math.min(sum(p),sum(q)),tree:null};let opts=[];
 for(let a=0;a<2;a++){let u=solve(step(p,a,0,ch),step(q,a,0,ch),t-1,ch),v=solve(step(p,a,1,ch),step(q,a,1,ch),t-1,ch);opts.push({v:u.v+v.v,tree:[a,u.tree,v.tree]})}
 let best=opts[0].v<=opts[1].v?opts[0]:opts[1];return {...best,choices:opts.map(x=>x.v)}
}
// Direct native path likelihood: no filtering or capacity-law update.
function nativeTree(p,q,tree,ch){let out=[];function walk(tr,weightsP,weightsQ,states,word,acts){if(tr===null){out.push({word,acts,p:sum(weightsP),q:sum(weightsQ)});return}
 let a=tr[0];for(let y=0;y<2;y++){let f=states.map(l=>{let k=ch[a][l>0?0:1];return y?k:D-k});let next=states.map(l=>a===0&&l>0&&l!==inf?l-1:l);walk(tr[1+y],weightsP.map((v,i)=>v*f[i]),weightsQ.map((v,i)=>v*f[i]),next,word+y,acts+a)}}walk(tree,p,q,Array.from({length:K},(_,i)=>i),"","");return {v:sum(out.map(x=>Math.min(x.p,x.q))),out}}
function seqTree(s){if(!s.length)return null;let t=seqTree(s.slice(1));return [s[0],t,t]}
function seqs(t){if(!t)return [[]];return seqs(t-1).flatMap(s=>[[0,...s],[1,...s]])}
let cache={0:[null]};function allTrees(t){if(cache[t])return cache[t];let v=allTrees(t-1),out=[];for(let a=0;a<2;a++)for(let l of v)for(let r of v)out.push([a,l,r]);return cache[t]=out}
function clean(p,q,t){let v=0;for(let l=0;l<t&&l<inf;l++)v+=Math.min(p[l],q[l]);return v+Math.min(sum(p.slice(Math.min(t,inf))),sum(q.slice(Math.min(t,inf))))}
function pri(){let p=Array(K).fill(0);for(let j=0;j<B;j++)p[rnd(K)]++;return p}
let seed=625;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let fixtures=[];
for(let i=0;i<360;i++){let ch=[[rnd(D+1),rnd(D+1)],[rnd(D+1),rnd(D+1)]],p=pri(),q=pri();if(i%12===0)ch[0]=[4,0];if(i%12===1)ch[0]=[0,4];if(i%12===2)ch[0]=[3,1];if(i%12===3)ch[0]=[2,2];fixtures.push({p,q,ch})}
fixtures.unshift({p:[8,0,0,0,0],q:[0,0,0,0,8],ch:[[3,1],[4,0]]});
fixtures.push({p:[8,0,0,0,0],q:[0,8,0,0,0],ch:[[3,1],[3,1]]});
let witness=null,positiveWitness=null;
for(let i=0;i<fixtures.length;i++){
 let {p,q,ch}=fixtures[i];counts.fixtures++;let prev=B,first=p.findIndex((v,j)=>j<inf&&v!==q[j]),obsFirst=0;
 for(let t=1;t<=4;t++){
 let d=D**t,sol=solve(p,q,t,ch),direct=nativeTree(p,q,sol.tree,ch);ok(direct.v===sol.v,"policy replay");ok(sum(direct.out.map(x=>x.p))===B*d&&sum(direct.out.map(x=>x.q))===B*d,"trace normalization");counts.policyChecks++;
 let all=seqs(t).map(s=>({s,v:nativeTree(p,q,seqTree(s),ch).v}));counts.fixedSequences+=all.length;let best=Math.min(...all.map(v=>v.v)),always=all[0].v;
 ok(sol.v<=best&&best<=always,"adaptive fixed and Attempt");ok(sol.v>=clean(p,q,t)*d,"clean upper TV");ok(sol.v<=prev*D,"horizon monotonic");prev=sol.v;
 if(sol.v<B*d&&obsFirst===0)obsFirst=t;
 if(ch.some(r=>r[0]!==r[1])&&first>=0)ok((sol.v<B*d)===(t>=first+1),"shortest horizon");else ok(sol.v===B*d,"identical priors or channels");
 if(first>=0&&t<first+1)ok(sol.v===B*d,"no earlier capacity category");
 if((ch[0][0]===4&&ch[0][1]===0)||(ch[0][0]===0&&ch[0][1]===4)){ok(sol.v===always&&sol.v===clean(p,q,t)*d,"clean Attempt dominance");counts.cleanDominance++}
 let brute=null;if(t<=2||(t===3&&i<32)||(i===236&&t===4)){let vals=allTrees(t).map(s=>nativeTree(p,q,s,ch).v);brute=Math.min(...vals);counts.allTrees+=vals.length;ok(brute===sol.v,"complete deterministic policy enumeration")}
 if(sol.v<best){counts.strictAdaptive++;if(!witness)witness={i,t,p,q,ch,sol,best,always,all,brute,leaves:direct.out};if(!positiveWitness&&ch.flat().every(v=>v>0&&v<D)&&ch.every(r=>r[0]!==r[1]))positiveWitness={i,t,p,q,ch,sol,best,always,all,brute,leaves:direct.out}}
 if(t===1&&all[1].v<all[0].v)counts.probeBeatsAttempt++;
 if(i===fixtures.length-1&&t===3){ok(always===256&&all.find(x=>x.s.every(a=>a===1)).v===160,"equal-channel repeated Probe beats Attempt")}
 counts.horizons++;if(full)records.push({kind:"discrimination",i,t,p,q,ch,scale:B*d,clean:clean(p,q,t)*d,always,best,sol,all,brute,leaves:direct.out});
 }
 if(first>=0&&ch.some(r=>r[0]!==r[1])){ok(obsFirst===first+1,"aggregate shortest");counts.shortestHorizon++}
}
for(let i=0;i<72;i++){let a=fixtures[i],b=fixtures[i+1],t=1+rnd(3),c=a.ch,ja=solve(a.p,a.q,t,c).v,jb=solve(b.p,b.q,t,c).v,jc=solve(add(a.p,b.p),add(a.q,b.q),t,c).v,js=solve(scale(a.p,3),scale(a.q,3),t,c).v;
ok(jc>=ja+jb,"superadditivity from concavity and homogeneity");counts.concavity++;ok(js===3*ja,"homogeneity");counts.homogeneity++;if(full)records.push({kind:"concavity",i,t,ch:c,a:[a.p,a.q],b:[b.p,b.q],ja,jb,jc,js})}
ok(witness!==null&&positiveWitness!==null,"searched fixtures contain strict adaptive witnesses");
console.log(JSON.stringify(full?{run:625,counts,witness,positiveWitness,records}:{run:625,counts,witness,positiveWitness}));
