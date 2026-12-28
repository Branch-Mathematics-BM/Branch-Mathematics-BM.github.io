'use strict';
// Run 518. Synthetic local lapse jets; x0=ct. All arithmetic is integer and safe.
const full=process.argv.includes("--full"), rows=[], radial=[], totals={jets:0,connection_entries:0,riemann_entries:0,ricci_entries:0,einstein_entries:0,kretschmann_checks:0,nec_checks:0,direction_checks:0,coordinate_false:0,trace_false:0,receiver_checks:0,nec_pass:0,vacuum:0,dec_pass:0,radial_checks:0};
function ck(b,msg){if(!b)throw Error(msg)}
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,v,j)=>s+(-1)**j*v*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
const q=(M,w)=>w.reduce((s,a,i)=>s+a*w.reduce((t,b,j)=>t+M[i][j]*b,0),0);
const dirs=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if(x||y||z)dirs.push([x,y,z]);
const samples=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1]];
function audit(N,g,H,detail){
 const lap=tr(H), M=mat(3,(i,j)=>(i===j?lap:0)-H[i][j]);
 // A=N Gamma; B_d=N^2 partial_d Gamma, from direct metric derivatives.
 const A=Array.from({length:4},()=>mat(4,()=>0));
 const B=Array.from({length:4},()=>Array.from({length:4},()=>mat(4,()=>0)));
 const metric=[-N*N,1,1,1];
 const dg=(d,i,j)=>d&&i===0&&j===0?-2*N*g[d-1]:0;
 const ddg=(d,e,i,j)=>d&&e&&i===0&&j===0?-2*(g[d-1]*g[e-1]+N*H[d-1][e-1]):0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
  const num=dg(b,a,c)+dg(c,a,b)-dg(a,b,c);
  A[a][b][c]=N*num/(2*metric[a]);
  const expected=a===0&&((b===0)!==(c===0))?g[Math.max(b,c)-1]:a>0&&b===0&&c===0?N*N*g[a-1]:0;
  ck(A[a][b][c]===expected,'connection');totals.connection_entries++;
  for(let d=1;d<4;d++){
   const dn=ddg(d,b,a,c)+ddg(d,c,a,b)-ddg(d,a,b,c);
   B[d][a][b][c]=N*N*(dn*metric[a]-num*dg(d,a,a))/(2*metric[a]*metric[a]);
   ck(Number.isInteger(B[d][a][b][c]),'integer derivative');
  }
 }
 const R=mat(4,()=>0);let Kscaled=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let mu=0;mu<4;mu++)for(let nu=0;nu<4;nu++){
  let v=B[mu][a][nu][b]-B[nu][a][mu][b];
  for(let l=0;l<4;l++)v+=A[a][mu][l]*A[l][nu][b]-A[a][nu][l]*A[l][mu][b];
  let e=0;
  if(a===0&&b>0){if(mu===0&&nu>0)e=-N*H[b-1][nu-1];if(nu===0&&mu>0)e=N*H[b-1][mu-1]}
  if(a>0&&b===0){if(nu===0&&mu>0)e=N**3*H[a-1][mu-1];if(mu===0&&nu>0)e=-(N**3)*H[a-1][nu-1]}
  ck(v===e,'Riemann');totals.riemann_entries++;
  if(a===mu)R[b][nu]+=v;
  // R^a_bmunu scaled N^2; contraction times N^2.
  if(v)Kscaled+=v*v*metric[a]/(metric[b]*metric[mu]*metric[nu]*N*N);
 }
 ck(Kscaled===4*H.flat().reduce((s,x)=>s+x*x,0),'Kretschmann');totals.kretschmann_checks++;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const e=i===0&&j===0?N**3*lap:i&&j?-N*H[i-1][j-1]:0;ck(R[i][j]===e,'Ricci');totals.ricci_entries++}
 const scalarN=R.reduce((s,r,i)=>s+r[i]/metric[i],0)/N;
 ck(scalarN===-2*lap,'scalar');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const G=R[i][j]-(i===j?metric[i]*scalarN*N/2:0);
 ck(G===(i&&j?N*M[i-1][j-1]:0),'Einstein');totals.einstein_entries++}
 const minors=[];for(let s=1;s<8;s++){const ix=[0,1,2].filter(i=>s>>i&1);minors.push(det(ix.map(i=>ix.map(j=>M[i][j]))))}
 const nec=minors.every(x=>x>=0), e2=M[0][0]*M[1][1]+M[0][0]*M[2][2]+M[1][1]*M[2][2]-M[0][1]**2-M[0][2]**2-M[1][2]**2;
 ck(nec===(tr(M)>=0&&e2>=0&&det(M)>=0),'PSD characteristic');
 totals.nec_checks++;
 const directional=dirs.map(w=>q(M,w));
 if(nec)ck(directional.every(v=>v>=0),'direction PSD');
 totals.direction_checks+=dirs.length;
 const D=samples.map(w=>q(M,w)), recovered=mat(3,(i,j)=>i===j?D[i]:0);
 for(const [k,i,j] of [[3,0,1],[4,0,2],[5,1,2]])recovered[i][j]=recovered[j][i]=(D[k]-D[i]-D[j])/2;
 ck(JSON.stringify(recovered)===JSON.stringify(M),'six directions');
 ck(H.every((r,i)=>r.every((v,j)=>v===(i===j?tr(recovered)/2:0)-recovered[i][j])),'recover Hess');
 totals.receiver_checks+=2;
 const zero=H.flat().every(x=>x===0), dec=M.flat().every(x=>x===0);ck(zero===dec,'DEC');
 totals.jets++;totals.nec_pass+=+nec;totals.vacuum+=+zero;totals.dec_pass+=+dec;
 totals.coordinate_false+=+(D.slice(0,3).every(x=>x>=0)&&!nec);totals.trace_false+=+(lap>=0&&!nec);
 if(full||detail)rows.push({N,g,H,lap,M,minors,nec,dec,K_times_N2:Kscaled,six:D,min_integer_direction:Math.min(...directional)});
}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)for(let e=-2;e<=2;e++)for(let f=-2;f<=2;f++){
 const N=1+(totals.jets%3),g=[(totals.jets%5)-2,(Math.floor(totals.jets/5)%5)-2,(Math.floor(totals.jets/25)%5)-2];
 audit(N,g,[[a,d,e],[d,b,f],[e,f,c]],a===1&&b===1&&c===1&&d===2&&e===0&&f===0);
}
// Spherical Hessian at points r=integer with coordinate axes and rational 3-4-5 orientation.
// Scale radial derivative values to avoid fractional Hessian: H=25 ht I+(hr-ht) w w^T.
for(let hr=-4;hr<=4;hr++)for(let ht=-4;ht<=4;ht++)for(const w of [[5,0,0],[0,5,0],[0,0,5],[3,4,0],[0,3,4],[4,0,3]]){
 const H=mat(3,(i,j)=>(i===j?25*ht:0)+(hr-ht)*w[i]*w[j]), lap=tr(H), M=mat(3,(i,j)=>(i===j?lap:0)-H[i][j]);
 const rad=2*ht*25,tan=(hr+ht)*25;
 ck(q(M,w)===25*rad,'radial pressure');ck(tr(M)===rad+2*tan,'tangential pressure');ck(det(M)===rad*tan*tan,'eigenproduct');
 const test=rad>=0&&tan>=0;let psd=true;for(let s=1;s<8;s++){const ix=[0,1,2].filter(i=>s>>i&1);if(det(ix.map(i=>ix.map(j=>M[i][j])))<0)psd=false}
 ck(test===psd,'radial NEC');totals.radial_checks+=4;
 if(full)radial.push({hr,ht,w,H,M,rad,tan,nec:test});
}
// Five linear directional samples cannot determine all six entries. For the coordinate-only receiver, M=I and M=I+2(E12+E21) have equal diagonal, opposite NEC.
const example={good:[[1,0,0],[0,1,0],[0,0,1]],bad:[[1,2,0],[2,1,0],[0,0,1]],witness:[1,-1,0]};
ck(q(example.good,example.witness)>0&&q(example.bad,example.witness)<0,'coordinate witness');
// Asymptotic power lapse N=1-a/r^p, a>0,p>0: multiply N'/r and N''+N'/r by r^(p+2)/a.
const powers=[];for(let p=1;p<=12;p++){const radial=2*p,tangent=-p*p;ck(radial>0&&tangent<0,'power signs');powers.push({p,scaledRadial:radial,scaledTangential:tangent})}
const result={run:518,scope:'synthetic C2 local lapse jets, static Euclidean spatial metric, zero shift, Einstein tensor',totals,powers,example,rows,radial};
console.log(JSON.stringify(result));
