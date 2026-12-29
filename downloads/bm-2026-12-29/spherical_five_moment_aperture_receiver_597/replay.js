"use strict";
const full=process.argv.includes("--full"),raw=[],summary={run:597,checks:0,pairs:0,boundaries:0,hermite:0,bump:0,generic:0,degenerate:0,example:null};
function A(q,m){summary.checks++;if(!q)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d);}sub(y){return this.add(q(y).neg());}mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d);}div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n);}neg(){return new Q(-this.n,this.d);}pow(k){return k<0?new Q(this.d**BigInt(-k),this.n**BigInt(-k)):new Q(this.n**BigInt(k),this.d**BigInt(k));}cmp(y){y=q(y);let v=this.n*y.d-y.n*this.d;return v>0n?1:v<0n?-1:0;}eq(y){return this.cmp(y)===0;}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d;}}
const q=x=>x instanceof Q?x:new Q(x),S=a=>a.reduce((z,x)=>z.add(x),q(0)),P=a=>a.reduce((z,x)=>z.mul(x),q(1));
function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return q(a);}
function poly(nodes){let p=[q(1)];for(let x of nodes){let b=Array(p.length+1).fill(q(0));p.forEach((v,i)=>{b[i]=b[i].sub(v.mul(x));b[i+1]=b[i+1].add(v);});p=b;}return p;}
function pmul(a,b){let c=Array(a.length+b.length-1).fill(q(0));a.forEach((v,i)=>b.forEach((u,j)=>c[i+j]=c[i+j].add(v.mul(u))));return c;}
function evalp(p,x){return S(p.map((v,i)=>v.mul(x.pow(i))));}
function expect(p,m){return S(p.map((v,i)=>v.mul(m[i])));}
function deriv(p){return p.slice(1).map((v,i)=>v.mul(i+1));}
function solve(M,v){let a=M.map((r,i)=>[...r,v[i]]),n=M.length;for(let i=0;i<n;i++){let j=a.findIndex((r,k)=>k>=i&&r[i].cmp(0)!==0);A(j>=0,"pivot");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(x=>x.div(p));for(let j=0;j<n;j++)if(j!==i){let t=a[j][i];a[j]=a[j].map((x,k)=>x.sub(t.mul(a[i][k])));}}return a.map(r=>r[n]);}
function moments(x,w,n=5){return Array.from({length:n+1},(_,k)=>S(x.map((v,i)=>w[i].mul(v.pow(k)))));}
function weights(x,m){return x.map((v,i)=>{let others=x.filter((_,j)=>j!==i);return expect(poly(others),m).div(P(others.map(u=>v.sub(u))));});}
function matching(nodes){let b=nodes.map((v,i)=>q(1).div(P(nodes.filter((_,j)=>j!==i).map(u=>v.sub(u))))),pos=[],neg=[],wp=[],wn=[];for(let i=0;i<nodes.length;i++){if(b[i].cmp(0)>0){pos.push(nodes[i]);wp.push(b[i]);}else{neg.push(nodes[i]);wn.push(b[i].neg());}}let z=S(wp);A(z.eq(S(wn)),"mass cancellation");return {pos,neg,wp:wp.map(v=>v.div(z)),wn:wn.map(v=>v.div(z))};}
function orth(m,n,weight){let W=i=>weight===0?m[i]:weight===1?m[i+1]:weight===2?m[i].sub(m[i+1]):m[i+1].sub(m[i+2]);let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>W(i+j))),rhs=Array.from({length:n},(_,i)=>W(i+n).neg());return [...solve(M,rhs),q(1)];}
function bounds(m){let L=orth(m,2,1),R=orth(m,2,2),l=pmul([q(0),q(1)],pmul(L,L)),r=pmul([q(1),q(-1)],pmul(R,R));A(l[5].eq(1)&&r[5].eq(-1),"fifth coeff");return {L,R,lo:expect(l.slice(0,5),m).neg(),hi:expect(r.slice(0,5),m)};}
function testHerm(nodes,endpoint,k){let mat=[],rhs=[];function fun(z){return q(2).add(z).pow(-k);}function df(z){return q(-k).mul(q(2).add(z).pow(-k-1));}for(let z of nodes){mat.push(Array.from({length:6},(_,j)=>z.pow(j)));rhs.push(fun(z));if(!endpoint||(!z.eq(0)&&!z.eq(1))){mat.push(Array.from({length:6},(_,j)=>j?q(j).mul(z.pow(j-1)):q(0)));rhs.push(df(z));}}
 let h=solve(mat,rhs),res=[];for(let j=0;j<=12;j++){let t=new Q(j,12),diff=fun(t).sub(evalp(h,t)),sgn=endpoint?-1:1;A(diff.cmp(0)*sgn>=0,"Hermite sign");if(!nodes.some(z=>z.eq(t)))A(diff.cmp(0)*sgn>0,"strict Hermite");else A(diff.eq(0),"node");summary.hermite++;res.push(diff);}return {h,res};
}
function pair(Snodes,label){let a=Snodes[0],b=Snodes[6],x=Snodes.map(v=>v.sub(a).div(b.sub(a))),{pos:L,neg:G,wp:wL,wn:wG}=matching(x),m=moments(G,wG,6),lm=moments(L,wL,6);for(let i=0;i<=5;i++)A(m[i].eq(lm[i]),"moment match");
 let B=bounds(m),t=m[5];A(B.lo.cmp(t)<0&&t.cmp(B.hi)<0,"strict fifth");
 let g=orth(m,3,0),l=orth(m,2,3);A(G.every(v=>evalp(g,v).eq(0)),"Gaussian polynomial");A(L.slice(1,-1).every(v=>evalp(l,v).eq(0)),"Lobatto polynomial");A(weights(G,m).every((v,i)=>v.eq(wG[i])),"G weights");A(weights(L,m).every((v,i)=>v.eq(wL[i])),"L weights");A([...wG,...wL].every(v=>v.cmp(0)>0),"positive");A(m[6].cmp(lm[6])<0,"sixth kernel difference");
 let hg=[],hl=[];for(let k of [1,2,3]){let a=testHerm(G,false,k),b=testHerm(L,true,k);A(expect(a.h,m).eq(S(G.map((v,i)=>wG[i].mul(q(2).add(v).pow(-k))))),"G exact kernel");A(expect(b.h,m).eq(S(L.map((v,i)=>wL[i].mul(q(2).add(v).pow(-k))))),"L exact kernel");A(expect(a.h,m).cmp(expect(b.h,m))<0,"strict interval");hg.push(a);hl.push(b);}
 if(full)raw.push({kind:"pair",label,Snodes,x,G,L,wG,wL,m,lm,B,g,l,hg,hl});
 summary.pairs++;
 if(label==="square-example"){
 let sg=G.map(v=>a.add(b.sub(a).mul(v))),sl=L.map(v=>a.add(b.sub(a).mul(v)));
 // S-1 is a positive integral square in this fixture
 function K(s){let i=1n;while(i*i<s.n-s.d)i++;A(s.d===1n&&i*i===s.n-1n,"square");return new Q(1n,i**3n);}
 let lo=S(sg.map((v,i)=>wG[i].mul(K(v)))),hi=S(sl.map((v,i)=>wL[i].mul(K(v)))),C=lo.add(hi).div(4),force=[C.mul(2).sub(hi),C.mul(2).sub(lo)],J=m.slice(1,6).map((v,i)=>v.mul(b.sub(a).pow(i+1)));
 A(force[0].cmp(0)<0&&force[1].cmp(0)>0,"opposite signs");summary.example={sg,sl,wG,wL,m:m.slice(0,6),J,lo,hi,C,force,admission:[B.lo,B.hi]};
 }
}
function boundary(nodes){let {pos:R,neg:L,wp:wR,wn:wL}=matching(nodes),m=moments(L,wL),r=moments(R,wR);
 for(let i=0;i<=4;i++)A(m[i].eq(r[i]),"fourth match");
 let B=bounds(m);A(B.lo.eq(m[5])&&B.hi.eq(r[5]),"fifth endpoints");A(B.lo.cmp(B.hi)<0,"nonempty");
 A(L.slice(1).every(v=>evalp(B.L,v).eq(0))&&R.slice(0,-1).every(v=>evalp(B.R,v).eq(0)),"Radau roots");
 for(let t of [new Q(1,10),new Q(1,2),new Q(9,10)]){let fifth=B.lo.add(t.mul(B.hi.sub(B.lo)));let mix=[...wL.map(v=>v.mul(q(1).sub(t))),...wR.map(v=>v.mul(t))],mm=moments([...L,...R],mix);A(mm[5].eq(fifth)&&mm.slice(0,5).every((v,i)=>v.eq(m[i])),"mix");}
 let badL=m.slice(),badR=r.slice();badL[5]=B.lo.sub(new Q(1,100));badR[5]=B.hi.add(new Q(1,100));A(expect(pmul([q(0),q(1)],pmul(B.L,B.L)),badL).eq(new Q(-1,100)),"lower reject");A(expect(pmul([q(1),q(-1)],pmul(B.R,B.R)),badR).eq(new Q(-1,100)),"upper reject");summary.boundaries++;
 if(full)raw.push({kind:"boundary",nodes,L,R,wL,wR,m,r,B});
}
function combos(a,k,start=0,p=[],out=[]){if(!k){out.push(p);return out;}for(let i=start;i<=a.length-k;i++)combos(a,k-1,i+1,[...p,a[i]],out);return out;}
pair([2,5,10,17,26,37,50].map(q),"square-example");
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),7))pair(seq.map(v=>q(v*v+1)),"square:"+seq.join(","));
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),7))pair(seq.map(v=>new Q(v,10+v)),"rational:"+seq.join(","));
for(let seq of combos(Array.from({length:9},(_,i)=>i+1),4))boundary([q(0),...seq.map(v=>new Q(v,10)),q(1)]);
// Arbitrary positive finite laws, exact lower/upper square checks.
let seed=597;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}
for(let i=0;i<180;i++){let x=Array.from({length:6},(_,j)=>new Q(j*10+1+rnd()%9,60)),w0=x.map(()=>q(1+rnd()%20)),z=S(w0),w=w0.map(v=>v.div(z)),m=moments(x,w),B=bounds(m),l=pmul([q(0),q(1)],pmul(B.L,B.L)),r=pmul([q(1),q(-1)],pmul(B.R,B.R));A(expect(l,m).eq(m[5].sub(B.lo))&&expect(r,m).eq(B.hi.sub(m[5])),"square identities");A(m[5].cmp(B.lo)>0&&m[5].cmp(B.hi)<0,"generic interior");summary.generic++;if(full)raw.push({kind:"generic",x,w,m,B});}
// Additional close/irregular exact matched pairs and fourth boundary laws.
for(let i=0;i<120;i++){let x=[q(0)];for(let j=0;j<6;j++)x.push(x[x.length-1].add(new Q(1+rnd()%50,1+rnd()%50)));pair(x,"irregular:"+i);}
for(let i=1;i<=16;i++){let a=new Q(i,40),b=new Q(25+i%14,40),G=[a,b],wG=[new Q(i,20),new Q(20-i,20)],L=[q(0),a,q(1)],wL=[new Q(i,40),new Q(20-i,40),new Q(1,2)];
 for(let [x,w,kind] of [[G,wG,"gauss"],[L,wL,"lobatto"]]){let m=moments(x,w),orth2=orth(m,2,0),u=m[2].sub(m[3]).div(m[1].sub(m[2])),lo=expect(pmul(orth2,orth2),m),hi=expect(pmul([q(0),q(1),q(-1)],pmul([u.neg(),q(1)],[u.neg(),q(1)])),m);A(kind==="gauss"?lo.eq(0):hi.eq(0),"fourth boundary");A(weights(x,m).every((v,j)=>v.eq(w[j])),"unique boundary weights");summary.degenerate++;if(full)raw.push({kind:"degenerate-"+kind,x,w,m,lo,hi});}
}
// Exact binomial correction for symmetric uniform bump (algebra fixture, not smoothness proof).
for(let i=1;i<=9;i++){let x=[new Q(1,4),new Q(1,2),new Q(3,4)],w=[new Q(1,5),new Q(2,5),new Q(2,5)],c=moments(x,w),eps=new Q(i,100),b=[q(1),q(0),eps.pow(2).div(3),q(0),eps.pow(4).div(5),q(0)],m=c.map((_,k)=>S(Array.from({length:k+1},(_,j)=>choose(k,j).mul(c[k-j]).mul(b[j])))),cc=[q(1),m[1],m[2].sub(b[2]),m[3].sub(m[1].mul(b[2]).mul(3))];cc.push(m[4].sub(cc[2].mul(b[2]).mul(6)).sub(b[4]));cc.push(m[5].sub(cc[3].mul(b[2]).mul(10)).sub(cc[1].mul(b[4]).mul(5)));A(cc.every((v,j)=>v.eq(c[j])),"bump moments");summary.bump++;if(full)raw.push({kind:"bump",c,b,m,cc});}
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
