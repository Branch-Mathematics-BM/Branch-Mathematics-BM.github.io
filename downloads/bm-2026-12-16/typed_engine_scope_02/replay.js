"use strict";
const W=[0,1,2,3],U=15;
const bit=(m,i)=>(m>>i)&1;
// Certificate modes are externally supplied validation states, not authentication.
function maskEngine(o,t,y,m,c,mode){
 const s=t?o:U^o;
 const fit=(s&m)===0?"model-conflict":"model-compatible";
 if(mode!==2)return [fit,"scope-unverified",null];
 const live=s&c;
 if(!live)return [fit,"evidence-conflict",null];
 const a=live&y,b=live&(U^y);
 return [fit,a&&b?"unresolved":"exact",a&&b?null:+!!a];
}
function oracle(o,t,y,m,c,mode){
 const obs=W.filter(w=>bit(o,w)===t);
 const f=obs.some(w=>bit(m,w))?"model-compatible":"model-conflict";
 if(mode<2)return [f,"scope-unverified",null];
 const live=obs.filter(w=>bit(c,w));
 if(!live.length)return [f,"evidence-conflict",null];
 const values=live.map(w=>bit(y,w));
 return values.some(v=>v!==values[0])?[f,"unresolved",null]:[f,"exact",values[0]];
}
const out={cases:0,counts:{},modelOnlyWouldAssertUnderAmbiguity:0,modelOnlyWouldBeWrong:0,
 modelConflictWithRobustAnswer:0,modelCompatibleButScopeDisprovesMembership:0};
for(let o=0;o<16;o++)for(let t=0;t<2;t++)for(let y=0;y<16;y++)
for(let m=0;m<16;m++)for(let c=0;c<16;c++)for(let mode=0;mode<3;mode++){
 const a=maskEngine(o,t,y,m,c,mode),b=oracle(o,t,y,m,c,mode);
 if(a.some((x,i)=>x!==b[i]))throw Error("oracle");
 out.cases++;
 out.counts[a[1]]=(out.counts[a[1]]||0)+1;
 if(mode!==2)continue;
 const s=t?o:U^o, k=m&s, live=s&c;
 // Cheap family-only baseline uses all fitting M worlds, without outer scope.
 const mv=!k?-1:!(k&y)?0:!(k&(U^y))?1:-1;
 if(mv>=0&&a[1]==="unresolved")out.modelOnlyWouldAssertUnderAmbiguity++;
 if(mv>=0&&a[1]==="exact"&&a[2]!==mv)out.modelOnlyWouldBeWrong++;
 if(!k&&a[1]==="exact")out.modelConflictWithRobustAnswer++;
 if(k&&live&&!(live&m))out.modelCompatibleButScopeDisprovesMembership++;
}
console.log(JSON.stringify(out,null,2));
