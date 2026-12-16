"use strict";
const R=[[1,2],[2,4],[4,2],[4,8],[8,4],[1,8],[6,8],[9,2],[0,1]],U=15,N=1<<R.length;
const filter=m=>R.filter((_,i)=>m>>i&1);
function closure(rs,s,write=U){
 for(;;){const old=s;for(const [b,h] of rs)if((s&b)===b)s|=h&write;if(s===old)return s;}
}
function oracle(rs,f){
 let ans=U;
 for(let s=0;s<=U;s++)if((s&f)===f&&rs.every(([b,h])=>(s&b)!==b||(s&h)===h))ans&=s;
 return ans;
}
function impact(rs,S){
 for(;;){const old=S;for(const [b,h] of rs)if(S&b)S|=h;if(S===old)return S;}
}
function stalePrune(rs,f,s){
 for(;;){let t=f;for(const [b,h] of rs)if((s&b)===b)t|=h;
  t&=s;if(t===s)return s;s=t;
 }
}
const out={fixtures:0,checks:0,deletions:0,staleFalseRetention:0,
 smallerRegion:0,affectedRules:0,fullRules:0,affectedVerdictUnchanged:0,witness:null};
for(let old=0;old<N;old++)for(let i=0;i<R.length;i++){
 const om=filter(old),delta=1<<i,nm=filter(old^delta);
 const s=impact(nm,R[i][1]),rules=nm.filter(([,h])=>h&s);
 if(s!==impact([...om,...nm],R[i][1]))throw Error("impact");
 for(let f=0;f<=U;f++){
  const prior=closure(om,f),want=oracle(nm,f);
  const got=closure(rules,f|(prior&~s),s);
  if(got!==want||((prior^want)&~s))throw Error("wrong footprint");
  out.fixtures++;out.checks+=2;out.smallerRegion+=+(s!==U);
  out.affectedRules+=rules.length;out.fullRules+=nm.length;
  out.affectedVerdictUnchanged+=+(prior===want);
  if(old&delta){
   out.deletions++;
   const naive=stalePrune(nm,f,prior);
   if(naive!==want){
    out.staleFalseRetention++;
    if(!out.witness)out.witness={before:om,after:nm,f,prior,want,naive};
   }
  }
 }
}
console.log(JSON.stringify(out,null,2));
