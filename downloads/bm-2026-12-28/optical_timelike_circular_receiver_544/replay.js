// Run 544: exact rational local jets, independent fixed-L potential and optical inverse.
// Node.js, no dependencies. --full emits case-level ledger.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(y){y=q(y);return new Q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){y=q(y);return this.add(new Q(-y.a,y.b))}mul(y){y=q(y);return new Q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return new Q(this.a*y.b,this.b*y.a)}sq(){return this.mul(this)}pow(n){let z=q(1);for(let i=0;i<n;i++)z=z.mul(this);return z}eq(y){return this.sub(y).a===0n}sign(){return Number(this.a>0n)-Number(this.a<0n)}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
const q=(a,b=1)=>a instanceof Q?a:new Q(a,b);
const one=q(1),two=q(2);const rows=[],count={jet:0,schwarzschild:0,positive:0,marginal:0,negative:0,admission:0,inverse:0,sign_reject:0,scale:0,anchor:0,anchor_values:0,anchor_slopes:0,anchor_epicycles:0,integral:0,power:0,mass:0};let checks=0;
function ck(c,label){checks++;if(!c)throw Error(label)}
function jet(r,b,br,brr,A2,kind,meta={}){
 const r2=r.sq(),s=r.mul(br).div(b.mul(2)),u2=r2.div(b),j=one.sub(s);
 ck(s.sign()>0&&j.sign()>0&&b.sign()>0&&A2.sign()>0,"domain");
 const L2=r2.mul(s).div(j),E2=b.div(j),omega2=s.div(u2);
 const vprime=br.mul(one.add(L2.div(r2))).sub(b.mul(2).mul(L2).div(r.pow(3)));
 ck(vprime.eq(0),"stationary V");ck(E2.eq(b.mul(one.add(L2.div(r2)))),"energy");
 const Vrr=brr.mul(one.add(L2.div(r2))).sub(br.mul(4).mul(L2).div(r.pow(3))).add(b.mul(6).mul(L2).div(r.pow(4)));
 const directK=j.mul(Vrr).div(A2.mul(2));
 const rsr=s.add(r2.mul(brr).div(b.mul(2))).sub(s.sq().mul(2));
 const H=s.div(j),F2=A2.div(j.sq()),usprime=rsr.div(j),N=usprime.add(s.mul(2));
 const k=N.div(F2.mul(j).mul(u2));
 ck(k.eq(directK),"fixed L comparison");
 const dLdr=r.mul(2).mul(s).div(j).add(r.mul(rsr).div(j.sq()));
 ck(dLdr.sign()===N.sign(),"L stability");
 ck(omega2.eq(br.div(r.mul(2))),"orbital frequency");
 ck(H.eq(s.div(j))&&F2.mul(j.sq()).eq(A2),"metric inverse");
 count.jet++;count[k.sign()>0?"positive":k.sign()<0?"negative":"marginal"]++;
 if(k.sign()){ck(N.div(k.mul(j).mul(u2)).eq(F2),"epicycle inverse");count.inverse++;ck(N.div(k.mul(-1).mul(j).mul(u2)).sign()<0,"wrong sign");count.sign_reject++}
 else {ck(N.eq(0),"marginal");ck(N.div(F2.mul(4).mul(j).mul(u2)).eq(0),"marginal freedom")}
 count.admission++;
 // Global constant lapse and areal length scaling: beta x c^2, r x c,
 // beta' x c, beta'' unchanged, A^2 fixed. Optical u and all frequencies fixed.
 const c=q(3,2),rr=r.mul(c),bb=b.mul(c.sq()),bbr=br.mul(c);
 const ss=rr.mul(bbr).div(bb.mul(2)),uu=rr.sq().div(bb);
 const rrs=ss.add(rr.sq().mul(brr).div(bb.mul(2))).sub(ss.sq().mul(2));
 ck(ss.eq(s)&&uu.eq(u2)&&rrs.eq(rsr),"scale invariance");
 count.scale++;
 const row={kind,...meta,r,b,br,brr,A2,s,H,u2,F2,L2,E2,omega2,rsr,usprime,N,Vrr,k,directK,dLdr,m:r.mul(one.sub(one.div(A2))).div(2)};
 rows.push(row);return row
}
for(let r0 of [1,2,3,5,7])for(let b0 of [q(1,4),q(2,3),q(1),q(3,2)])for(let s0 of [q(1,10),q(1,4),q(1,2),q(3,4),q(9,10)])for(let N0 of [-3,-1,0,1,3])for(let A0 of [q(1,2),q(1),q(3,2),q(4)]){
 let r=q(r0),b=b0,s=s0,N=q(N0,3),rsr=one.sub(s).mul(N.sub(s.mul(2)));
 let br=b.mul(2).mul(s).div(r),brr=b.mul(2).mul(rsr.sub(s).add(s.sq().mul(2))).div(r.sq());
 let row=jet(r,b,br,brr,A0,"local-rational",{N0:N});
 ck(row.N.eq(N),"requested stability");
}
for(let M0 of [1,2,3,5,8])for(let n=7;n<=48;n++){
 let M=q(M0),r=M.mul(q(n,2)),b=one.sub(M.mul(2).div(r)),br=M.mul(2).div(r.sq()),brr=M.mul(-4).div(r.pow(3));
 let t=jet(r,b,br,brr,one.div(b),"Schwarzschild",{M});
 let om=M.div(r.pow(3)),k=om.mul(one.sub(M.mul(6).div(r)));
 ck(t.omega2.eq(om)&&t.k.eq(k)&&t.s.eq(M.div(r.sub(M.mul(2)))),"Schwarzschild");
 ck(t.m.eq(M),"mass");count.mass++;count.schwarzschild++;
}
for(let r0 of [1,2,4,7])for(let b of [q(1,3),q(1),q(5,2)])for(let s of [q(1,5),q(1,2),q(4,5)])for(let A2 of [q(1),q(2),q(5)]){
 let r=q(r0),p=s.mul(2),t=jet(r,b,b.mul(p).div(r),b.mul(p).mul(p.sub(1)).div(r.sq()),A2,"power-law",{p});
 ck(t.k.div(t.omega2).eq(one.sub(s).mul(2).div(A2)),"power-law ratio");count.power++;
}
// H=c+eps*u*P(u)^2. Both s and ds/du equal baseline at nodes;
// exact integral of log lapse difference = eps * integral P^2.
function pmul(a,b){let z=Array.from({length:a.length+b.length-1},()=>q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=z[i+j].add(a[i].mul(b[j]));return z}
function ev(a,x){x=q(x);return a.reduceRight((z,y)=>z.mul(x).add(y),q(0))}
function der(a){return a.slice(1).map((y,i)=>y.mul(i+1))}
for(let n=1;n<=5;n++)for(let lo=1;lo<=4;lo++)for(let stride=1;stride<=3;stride++)for(let c of [q(1,4),q(1),q(3)])for(let ep of [q(1,1000),q(1,1000000)]){
 const nodes=Array.from({length:n},(_,i)=>q(lo+i*stride)),base=q(lo),end=q(lo+n*stride);
 let P=[q(1)];for(let x of nodes)P=pmul(P,[x.mul(-1),one]);const P2=pmul(P,P),H=[c,...P2.map(y=>y.mul(ep))],Hp=der(H);
 let sample=[];for(let x of nodes){let h=ev(H,x),s=h.div(one.add(h)),usprime=x.mul(ev(Hp,x)).div(one.add(h).sq());
 ck(h.eq(c)&&s.eq(c.div(one.add(c))),"same s");count.anchor_values++;
 ck(usprime.eq(0),"same slope");count.anchor_slopes++;
 const F2=q(3),k=usprime.add(s.mul(2)).div(F2.mul(one.sub(s)).mul(x.sq()));
 ck(k.eq(c.mul(2).div(F2.mul(x.sq()))),"same epicycle");count.anchor_epicycles++;sample.push({x,s,usprime,k})}
 let integral=P2.reduce((z,y,i)=>z.add(y.mul(end.pow(i+1).sub(base.pow(i+1))).div(i+1)),q(0)).mul(ep);
 ck(integral.sign()>0&&ev(H,end).sub(c).sign()>0,"finite-anchor nonuniqueness");count.integral++;count.anchor++;
 rows.push({kind:"finite-anchor",nodes,c,ep,P,P2,H,base,end,sample,log_lapse_ratio_at_end:integral});
}
const out={run:544,scope:"static spherical, actual timelike circular geodesics, monotone optical radius; synthetic only",counts:count,checks,full_rows:rows.length,example:rows.find(r=>r.kind==="Schwarzschild"&&r.r.eq(6)&&r.M.eq(1)),anchor_example:rows.find(r=>r.kind==="finite-anchor")};
if(process.argv.includes("--full"))console.log(JSON.stringify({...out,rows}));else console.log(JSON.stringify(out,null,2));
