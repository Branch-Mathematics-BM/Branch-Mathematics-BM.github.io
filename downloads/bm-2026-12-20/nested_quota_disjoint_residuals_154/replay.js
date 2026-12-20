"use strict";
const masks=[0,1,3,5,11], parent=[-1,0,0,1], group=[-1,0,1,2,3];
const key=v=>v.join(",");
function residual(q,U){
 const r=q.slice();
 for(let j=0;j<parent.length;j++)if(parent[j]>=0)r[parent[j]]-=q[j];
 return r.every((x,j)=>x>=0&&x<=U[j])?r:null;
}
function alerts(w,U,r,k){
 if(r===null)return [false,false];
 let cur=new Map([["0,0,0,0",[new Array(4).fill(0),0,0]]]), seen=new Array(4).fill(0);
 const step=(s,v)=>s===k?k:v?s+1:0;
 for(const g of w){
   if(g>=0)seen[g]++;
   const next=new Map();
   for(const [v,l,h] of cur.values())for(let t=0;t<=1;t++){
      const p=v.slice();
      if(g>=0){
        p[g]+=t;
        if(p[g]>r[g]||p[g]+U[g]-seen[g]<r[g])continue;
        if(seen[g]===U[g])p[g]=0;
      }
      const K=key(p), L=step(l,t),H=step(h,t),o=next.get(K);
      if(o){o[1]=Math.min(o[1],L);o[2]=Math.max(o[2],H);}else next.set(K,[p,L,H]);
   }
   cur=next;
 }
 const o=cur.get("0,0,0,0");return o?[o[1]<k,o[2]===k]:[false,false];
}
let reports=0,checks=0,impossible=0,completions=0,passingSeparateChildChecks=0;
for(let n=1;n<=4;n++)for(let idx=0;idx<5**n;idx++){
 const w=[],g=[],U=[0,0,0,0],capacity=[0,0,0,0];let code=idx;
 for(let j=0;j<n;j++){
   const i=code%5;code=Math.floor(code/5);w.push(masks[i]);g.push(group[i]);
   if(group[i]>=0)U[group[i]]++;
   for(let m=0;m<4;m++)capacity[m]+=(masks[i]>>>m)&1;
 }
 const direct=new Map();
 for(let bits=0;bits<(1<<n);bits++){
   const q=[0,0,0,0];let r=0,m=0;
   for(let i=0;i<n;i++){
     if((bits>>>i)&1){for(let j=0;j<4;j++)q[j]+=(w[i]>>>j)&1;r++;}else r=0;
     m=Math.max(m,r);
   }
   const K=key(q),o=direct.get(K)??[Infinity,-Infinity];
   direct.set(K,[Math.min(o[0],m),Math.max(o[1],m)]);completions++;
 }
 for(let a=0;a<=capacity[0];a++)for(let b=0;b<=capacity[1];b++)
 for(let c=0;c<=capacity[2];c++)for(let d=0;d<=capacity[3];d++){
   const q=[a,b,c,d],z=residual(q,U),truth=direct.get(key(q));
   if(!!z!==!!truth)throw Error("consistency");
   if(!z){impossible++;if(b<=a&&c<=a&&d<=b)passingSeparateChildChecks++;}
   for(let k=1;k<=n+1;k++){
     const [no,yes]=alerts(g,U,z,k);
     if(no!==(!!truth&&truth[0]<k)||yes!==(!!truth&&truth[1]>=k))throw Error("alert");
     checks++;
   }
   reports++;
 }
}
console.log(JSON.stringify({reports,checks,impossible,passingSeparateChildChecks,completions},null,2));
