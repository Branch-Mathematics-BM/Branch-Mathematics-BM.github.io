#!/usr/bin/env python3
"""Same Newtonian monopole, two distinct acceleration receiver contracts."""
import decimal,hashlib,json,pathlib,random,sys
from collections import Counter
from decimal import Decimal as D
decimal.getcontext().prec=60
HERE=pathlib.Path(__file__).resolve().parent
GM={'Jupiter':'126686531.9','Io':'5959.91547','Europa':'3202.71210','Ganymede':'9887.83275','Callisto':'7179.28340'}
ZERO=(D(0),)*3
BUDGET=tuple(map(D,('1e-14','1e-16','1e-18','1e-20')))
def vadd(a,b):return tuple(x+y for x,y in zip(a,b))
def vsub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,s):return tuple(x*s for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a).sqrt()
def vsum(rows):return tuple(map(sum,zip(*rows)))
def field(mu,source,x):
    d=vsub(source,x);return scale(d,mu/norm(d)**3)
def packet(group):
    total=sum(m for m,_ in group)
    center=scale(vsum([scale(y,m) for m,y in group]),1/total)
    rho=max(norm(vsub(y,center)) for _,y in group)
    S=sum(m*dot(vsub(y,center),vsub(y,center)) for m,y in group)
    return total,center,rho,S
def bounds(shell,a,b):
    total,center,rho,S=shell
    p,q=vsub(a,center),vsub(b,center);v=vsub(q,p);L=norm(v)
    r0,r1=norm(p)-rho,norm(q)-rho
    safe_ends=min(r0,r1)>0
    old=12*S*(r0**-4+r1**-4) if safe_ends else None
    tight=3*S*(r0**-4+r1**-4) if safe_ends else None
    t=max(D(0),min(D(1),-dot(p,v)/dot(v,v))) if L else D(0)
    gap=norm(vadd(p,scale(v,t)))-rho
    paired=12*S*L/gap**5 if gap>0 else None
    selected=min(tight,paired) if paired is not None else tight
    return old,tight,paired,selected
def exact_and_monopole(group,shell,a,b):
    native=vsum([vsub(field(m,y,b),field(m,y,a)) for m,y in group])
    mono=vsub(field(*shell[:2],b),field(*shell[:2],a))
    return native,norm(vsub(native,mono))
def file_inputs(f):
    source=json.loads((f/'jpl_manifest.json').read_text())
    epochs=list(map(D,source['epoch_jd_tdb']))
    records={e:{} for e in epochs}
    for name,meta in source['files'].items():
        raw=(f/'horizons'/f'{name}.json').read_bytes()
        assert hashlib.sha256(raw).hexdigest()==meta['sha256']
        data=json.loads(raw)['result']
        assert 'Solar System Barycenter' in data and 'Ecliptic of J2000.0' in data
        assert f'Target body name: {name} ({meta["target"]})' in data
        seen=[]
        for line in data.split('$$SOE')[1].split('$$EOE')[0].strip().splitlines():
            row=line.split(',');e=D(row[0]);seen.append(e)
            records[e][name]=tuple(D(s)*1000 for s in row[2:5])
        assert seen==epochs
    return source,records
def xyz(i,length):return tuple(D(length if j==i else 0) for j in range(3))
def real(f):
    manifest,records=file_inputs(f);out=[]
    for e,pos in records.items():
        g=[(D(m)*10**9,pos[name]) for name,m in GM.items()]
        s=packet(g)
        probes={'Earth local':(pos['Earth'],6371000),'Io local':(vadd(pos['Io'],xyz(0,15000000)),1000000)}
        for name,(origin,dist) in probes.items():
            for ax in range(3):
                b=vadd(origin,xyz(ax,dist)); result,err=exact_and_monopole(g,s,origin,b)
                bt=bounds(s,origin,b)
                assert all(x is None or err<=x for x in bt)
                out.append(dict(epoch=int(e),probe=name,axis=ax,group_relative_field_norm=float(norm(result)),
                                error=float(err),bounds=[None if x is None else float(x) for x in bt]))
    tally={}
    for name in ('Earth local','Io local'):
        r=[i for i in out if i['probe']==name]
        tally[name]={str(t):[sum(i['bounds'][k] is not None and i['bounds'][k]<=float(t) for i in r) for k in range(4)] for t in BUDGET}
    return dict(provenance=manifest,results=out,pass_counts=tally,
            bound_order=['old independent endpoint constant 12','sharper independent endpoint constant 3','differential-only bound','min of both sharp bounds'])
def synthetic():
    rng=random.Random(40322);rat=D(0);n=0
    def rv(lo,hi):return tuple(D(rng.randrange(lo,hi)) for i in range(3))
    for k in range(3000):
        g=[(D(rng.randrange(1,50)),rv(-10,11)) for _ in range(rng.randrange(2,9))]
        p=packet(g)
        a=vadd(rv(-40,41),(D(100),D(0),D(0)));b=vadd(a,scale(rv(-20,21),D('.23')))
        _,err=exact_and_monopole(g,p,a,b)
        for v in bounds(p,a,b):
            if v is not None: assert err<=v
        q=bounds(p,a,b)[2]
        if q:rat=max(rat,err/q)
        n+=1
    sharp=[]
    for epsilon in map(D,['.1','.01','.001','.0001','.00001']):
        g=[(D('.5'),xyz(0,epsilon)),(D('.5'),xyz(0,-epsilon))]
        p=packet(g);a=xyz(0,1);b=xyz(0,1+epsilon)
        _,e=exact_and_monopole(g,p,a,b)
        _,t,d,_=bounds(p,a,b)
        ea=norm(vsub(vsum([field(m,y,a) for m,y in g]),field(*p[:2],a)))
        sharp.append(dict(epsilon=float(epsilon),differential_ratio=float(e/d),
             absolute_ratio=float(ea/(3*p[-1]/(1-epsilon)**4))))
    assert min(sharp[-1]['differential_ratio'],sharp[-1]['absolute_ratio'])>.9999
    # Individually exterior endpoints need not have an exterior joining segment.
    p=packet([(D(1),xyz(1,2)),(D(1),xyz(1,-2))])
    x=bounds(p,xyz(0,4),xyz(0,-4));assert x[2] is None and x[3]==x[1]
    return dict(groups=n,max_differential_ratio=float(rat),sharp_axis_family=sharp,
                segment_crossing_rejects_differential_but_keeps_valid_endpoint_proof=True)
def embedded():
    import base64,io,tarfile,tempfile,zlib
    with tempfile.TemporaryDirectory() as temp:
        p=pathlib.Path(temp)
        with tarfile.open(fileobj=io.BytesIO(zlib.decompress(base64.b85decode(EMBEDDED))),mode='r') as tar:
            tar.extractall(p,filter='data')
        return real(p)
EMBEDDED=(
    'c-rk<`BNN6miEu{S7flWT3FFV-iIQHT?{Q7jSxhGwIi?AilV!Kw)>hsWHAo=Z{P1_ouEdRh460JRX*sh&U%&a%F0*o%a`BJM'
    'sLRHWO$J+mdW>v>Ew&ge{dXD>-ZPP?Y~A@QGU+P3!x<cg7GhYhhw!^rgPl>i$CY_(_a|d$Y#_2)tm1JZ<d4ejVJ8CagH&mjW'
    'F75S6{4Zd~vez#f!$5z?)w}{Y7%$_##~6i?jxx|A$U&TntCq0=@Vt{<^WBjz+`9a$23ixy4l~jm4P_#dS!}g-J!o0=MU4z=I'
    'A(xxu;8nZD3UUu4`kFSK_)&1^al1Kbandol20W4ojYE4a*-plP_SPOj!7y35saIa@s0*;y<G$@jBSGD#O{ayfmwlg@@aSJV0'
    'MpVP@A!I%HIn9j%Pa+e(G(f;w#(cX)LT@ZY<-+gh`?cpQ;SIzmO?#b8Pqc>--PP)4<yZdLyz0*f$&ks+}b_=2ZtK2UnUVMVM'
    'i%*bs@d<)1KZW8GiMaR#`4*ob+?;xT!)FJN&JK^d`IobUFCX=~Pv4w8-+R&B?e0H6JUKhue{}rK*_&@(9G;!-{_Uu9`e^_3<'
    '(sF+y`#Oe-B;byN9gjKv%N2$cXws{yno#5?Y=mE(cOr0`#BfiMmL==uhy&0tDs!S+=U9~(q?wR&BeLw^Gq1kmwnCkK&Mh>LJ'
    'ed%$Nz0cYVC(?FbGzxQ=1Cm^QsL5|D0-D&8M?;z1}iD7$~mJFWg0Xp|$j(A8hEmFt7t}``!e_rGnoHb8*23=gz=4&v~lPr7<'
    'B(*Seeh-0mj-lzRIrom`KzLAG9V(hO|4(BhoizVqfn>3;vhtBatd#lJ>Ejls(hd~jg3Kk&+5TwDaGH4LOZU#mIwxizQ$l$tx'
    'd<Kbq{&AC1g-swT$!ljmH=T=AoF3(e+D%CfA3qH9s^oYwc<!l-ZRNa?2Dc9;ud~ThIKc&u|t!BezHeate=ZqhiVA4JwW=8hI'
    'px@ULbJ}p>Qg6k1|3Y96!c}nT`Ncq_qK~JWKj%jD1N?5C;y(A|&HULOZ-1fxe*ViB?a@3+JJ~7c*$)r|emMSvJ#lv{{*%(_H'
    'vaov;=he~wpfiY#BBWg=RICeSTB1!Tx5eM>?oZxA-9?2Qn30cZI11*&0;{^V(SkCQLiT;dAfJjeg6FLtjkWmesy}dzxSM-^o'
    '~!uy|csa=@T?yM_D>y^K>v=E!gG{<AUHW;!MF4#U6K<NK8TXAe$_P%WJlI$@=5(I%;bdKYFF96;C+bld-Rkh|YIvXYrk^ySK'
    '}na3PV6*1@r_vgtTm&WC-rH#*M-Q#9j=aI9z|iQaEHUT%tQ-jvBM>xhJ#Te3LreR+7sHq#}0CgDK|XECHFfpgw@mQHYy*^1&'
    'h&BnvdIQ@P)XX(4)Vw<H=O206%?Y-JY`}$_b^Yh^{9kE$9A5I52fmSxLA?k2I)VlqCHX(i?#ch_A7yc6E;k0h@(wi>R<#0Nw'
    '2=21e>q-A=KAlWg3!-*7>5qn!*l3##8QUCWms>eCFv4C>KD&w1KcAgwcXpMH!QldSy?1i>=9|-Qk3F3aVQzgU1U%u1F;9#lc'
    'd+aPkL^J=Nw?WIr+c}icG%a&u>1hMJBw2ac0L_kvq?J6p44u*2`^jYfIls!t9c&{zhBLiHE+P%Wj6Tv^<*Eq&*n{1r_&K!{q'
    '%aV%*O1?bbj5>n`{<FT#-8HYAq@f9e80@kofZW;1$bfCJ(^<DMtGxTMoyCtv+FU$w5;436JXG{0VsxIRoY*bk%gm)?Ot#P-;'
    'isaaA@0Xa6kS0$d-S?)SQISeol}X!i2}EEZb1%%+2EiIM0DIpcQqzcr)GPu<RFI*H!4{XAXfANEE|8W?Id_pjlc1Ni!HBY5!'
    'cn&@mF{PQL`8ls1}ST<LaL3S~mWP`2OljGHLwpy~)WVl@9Khtavm!+d@GJtiB!B;$gG<=s0*t6AWm`--SnrD}Ansic8SYFSv'
    'LhfI6kB_=%y~BOhhx)SxnlU{0@u_N^&yizm$u?(GSR{ramQDujZ8n<H0Ef=?vWsk<P5K$Tn8RApxQiicMq-{`l!NaB=(H)^X'
    '9uvZZFciHnv3QDEU``eytTdldGhx=&cC|j{I~1Rzr2Ia%RA`2{C4}Z3+4adcs=>+Ur&#_uO~%7lvH!p?Oz#2AQqDZ=cNt-!J'
    '$;b+U{fSab72wm?&?pc7k(bWPYBW*g^^1iTj|GwgTr}em*!w;Z;z<dc|>GfR0F{#T-Wp?~QdTnBu%k5Nm-tntCrh=iLsM+c^'
    '&i<<|3n30p_4<3al1ackT}2CIs`(s^{<5hF@!u5`tN<^g@x&LY4B(*+MY;pnN;%6VfHI*0Q_UnNcmFbl@46hXS`Jeq0?Stwx'
    '~m}~HWAoLDBtR@{9-s3?hMh7K>qz+iAY{dh_Ea?V9NGrIlc#y<dut8g{z2}u4xYyiS;pj!EaJ3$+=gJ|thkP}}Rh-v}HO2~Q'
    'q=EPZWCSZIctH5Po`+LBL8N<+2L)Q%I;XiMOQ`f<i8rS##7A!%ysvoR0n=0GB)90U@f8nN1<XPeqzEpRs{1ND9?%xrfFweQe'
    'I>nlAq-}^!U@=cGz~o<@L$hEd_dawc#sJRPQU;lJQXxAcyMTdzQDW?1sWrY^PK=5tj7fk>VPQ8Hf-z@3@DH#DXyLJr7bz~E3'
    'm31Wa4p?;=G2Rz_iG9B-qxbp@$IG@*tu=tl>c<4n2`UagPrB=yN#_3QnsPr?+)5eO2&alOU~ucF-|LMp*D5$se?WIZ0gOoh$'
    'S}?X{Ca!8DzR3luy+cHl_kKbR8kE@~d=Wy^XVqCe>Oc)<AJw1NB~btQr;>>KCNMf?E%FfbWk@&FsK3THezrh-tV9zp_bDur='
    'CVleZi9y%sbT4Ma7Um^9%*I|?33!Z{8Nx}tqg9qX6;34{hyv+mThtX3?8ZJGo-`R=>ID&N;NTst5y()N+iGi?btmNodi2AY7'
    'A21}s)t&Tk7Zpl9_yoOjoVX(Y)vDmZBo4!{HX2U@*uQAl620JB&%?S2W4t%K5Y9+Lx*-`>wqzxq0m4E-((yPZ<~(qtVFp16_'
    '$uy?^Cr>><j<f24dGE!j7zXR*r$WOpbjWp`Pv^GMltw5;y*l7Y~j;?{cD#Vb$^7XHX=uwaL1szib^O*Ke$HBG3+BEJ)^n(=I'
    'afbxNk57$7gS{+0_=C=Ci{e(*>Jn|5#-RYz7HCyBcEV*q=_8!^sN4E9+0E^8tmfSso=I_CxF8Tbh_*COT!ys|*B2h;82@)WW'
    'T2^C_a>*!uMZbH|kRG0XgcVGcUSUDyzFPkg#L-Rw_0<LTSs<dXe3TwX<@ix_b&V#M`&a$bjA=jb+izZhb+92>?a|F&S4^Yks'
    'f^!PCwjS_aaq|Q<UOzyK8=8?Gk_2g}ex%Byn&c1h>n~Z?Z7_l#C20Wh9$0V0DWXa|$`~aR(n$Xi68}oh$2~DSyjGZ2`MFuer'
    '=#4=6k*3_}(v9w*{cw&M{tCUo#5|*)Sxhj4p?UFQA&Hva-+SJDaj@58r>{=Wx<`3e@=&3FBZMHGrhV`M?pA%0Ci+=58Blb<('
    'hCyh-T@Qvq|R}F*%9XTWOE38O|G|CI<EvoB<B-Wg&~Ekk~k+{K;1(a6%3&wWLQb&^`t>34`=Fr<Yczlk5@zV5pqda%PArivf'
    '9x#%ib+XMgxjp@;<+wRQI9?DjiH`F_OW*+T`zo*q8eW)U)PppubvV7poD`dp*H@`d4IbSM+{h9z7-AB#Bqo%r+zoR?>cdMQT'
    'R>`ctTFF@s*wvBD2Zy-kbPOS#cRy)UwKL0Jp7$6jw#<U7;J=o)T$Q-9=w>DzQT%I)+b*W&EzdJ+4Xy@lm0qKfFI5Xu<N0Wm|'
    'P1a>0B=yjiVd)*iNUG}uMchqHjFAmuL@p13q@WtL)_cXViD#C+#L|0g*)QLgEJLB87yftIJo2Q@DVPTBGI<MGlluoiIxoV)g'
    'D33}S@yGIB@7>~7VD)0U1fj#dZ=7Y*^U)Av4m=y);<fUaeQOT^^mE5rupj43cDUbrT6d!C6TJ$Iu`m6cpZvBy3FjnF9QMim%'
    'F(Q%QCjX`IM4dU3%<?AG=_GzpwP)8d#~H*U}*%CDKS5rj_%^Q7)(yD$LCYnN|sJwkWWfs$6z>q$SwIGy=E^~<MV93{eh9b?9'
    'ktfKb`(`3>&4f8eOY`|F_@=Y|wj)@`_i*pO3%d+v3m1U-9zq>v~nbg=k!{1I2EA;O%im@YT9b--qD0>v;Mkg0ClgUv_)Fy|c'
    'sP7pH{-_Ilm@_&sX5ey1K^*%Z_l>?*~`{o*(uV*14+XwFjTeqKD0(%Eb@!~>h??4zrzW%0xLHA|ADG@=`CEelIoV04?VX4}='
    'PSav+=JRic`>({%d#Z#APXhhcRIQ@YxL%$B@c&==-XW5dS;7Pw4ElAnV)AK3%Hl1JR7uD~6_xBjXOpXVf{pNJ9?Ace@B%8x%'
    '>HX*vc4x*nZ+wKYkOpgdnfrmp*%<BKP^08(IUW@v$eEvHKQ7n@uC3CA)Ua{+Hw!!_zgp2;<D)Jgr;}AWY7p3;P9{)d@xJbSK'
    'K+p>7RRsCgQ6p`f7yArF2%BUa@hRZpw~%f!<#e*(|(;juRD12fZc<IL1#n;!5AKO6KMK&{}@7av+nY&Lps<wr^oAu_`6un=w'
    '#KOH}Q&O`EI$6>Y_i#gKF`sQY)#R?)MH)&Q5buhZ8(I<}|Y+1w6xS>LB?F^N7pgWcZ)W%OBwF=EnBMVt9$!^J<=LJo#xOPZD'
    'fA*?6&cy0`P}<azCc&?H*F&F17!Xdx20@pGHizkmKeK93&;0si6qzvRxy+xTx|+x-9Ul>fisc{d$v``0}2=k4DGKCp+$`)D1'
    '2AV2c?^9K(VLJSTm6SM|6z&7Xkz3>dZW+C23=K1oMQv}HoQ_#DKDcEK78Z6=BafdSd@%g)0uy=xgCpB7KZtcc*{!)b40zMF<'
    'iGQq;0-mtVei%11`=I9&p<H<;(i^4M&`IpdNt~wSS^MUd@ls<G_)+7Lw;WFwjTR;$!M$VXp7894OCtCbVLZY|nls!ycA40b!'
    'PA>>DM4D%oV^brEE+8mT@r*&a)Je(Vw+v=^vB;RcH{o$mgf3%_+F!hOl(C^76hM3wt3j?okAhv77l_$D!7+c8lB@g@I+pYvb'
    'qIj8B{?~7X&ZgU`jV8C<mh~9|T$fL_$JuguPYP7x<9rD&{>Yq%BzX%DhJ~s|m(;Ar!KXwjx32xssR!h=Sk{lbj~OkXUDKv3&'
    'VvS`oaZ6!ee`vpVy1gc(;(4i-f%6sDoDjU2W@R+7V3ZqZS}TSTN<8Le!5_E+61=+JxXiVhPU3=-q?7QNk^T+~Aj^yn`7=`5?'
    '`0MHQ$B+4idAX>fYGJzjak`g!CS!~@@C+CjxGErKmtNBHW7!dJ$TH|`?Z5B?@TL@U$)x5AAl?0`=4JH(jlM%g4U^k4_=W_N1'
    'TRFMtQJ}^05Ph31(AZP5in0*(%qmN73NW$qgX9Dhb&Fhe`E!a7CesAslqK&nj!*0ekxm{<VO}|34%4Q5l;Zw|e<y5)(RZ<m)'
    '<isVcAn1b-V_qVyne<u&lX$T>~D~jchS$P)a-P$8fUp`OIdMpgkr3a6}{}@0yFfaq?Z-+jJaW5N9pAx!VbncFVu4@*k!uHVA'
    'h*`r=m?&Azhloq;BwOU9*3~MFP*hObRU2F6*eo$DuS2+YmX>8<{2B{I8vHj?e-RAObcw>2(46DKso}lTb%j*$B@!I;G%9o9V'
    '1L0eW9|pC29*@Pu#zIihO+>%HFI{#mzoczSlYpX1AptJf^cY5vk?n+>wd!Va|x5^)?lS6V8XQ~;_dT*5p$&0+{xBCHm(EE{Y'
    '`KdFX83?HEo!X3nvH5j5XVC7(}sHFh{i|gW*TI|@)AWAiO%&8oC$JfKr=-(E&<yDqDJU!K@^EwGtSpJ7XT8aNJNUMCNvWeNq'
    '`j;Yiz@u7(Rg17{5mqh2szq3R2w~Nch=8nhnrkn;5ZV+d0Lp_%7Z5rcNi)n)WY!hJHp6iRntNJuj`KRw3C`<)rzIYm2r&u-P'
    'sd;qiP>quJd+ad6$$`hfmRZePY+TY_vv=H`80$TA*P)5LP{a6@mkl2g&>s=J_t;b5mCs3x7b%BG2Ovz9{n;o4}{3l$~$ybX='
    '{Tt1sVhGm9^5Lv)pK@b%k(H!XlPJ_~QwrL1+y9i3ls1aNNUy4@krYTceE(NzZF=p(Vn$LJtyQjWx<!Pe>ExLcs(2%9RFFM9%'
    'pN(T2DVokZWE9HkLl6}%zVAUu={1n?0s1Mr|e5n)9EgB1{;(L$+Qu0Ea@IK?&k6fBn!{gUg!5QIW#@1+bpB6SK|!femE;2r&'
    'mXr^37fv_145vr9cNA{47xr9^<qXTVkpxA~Uej~z)5GBSVjDZaZ>y&Kx1McmhSWc+JU@JW!=9d)yLTk?O(jVX_0@~z31wmN8'
    '0u@942DcI+co<SpqD1R?LiT_(!a_w3r<*+dHiQ-VL*SNpa8`H|T!m<}@B;}Wwvrnac%=s@ULp>JB?qe`S|+z8<KZ<PeXtbXH'
    '2lHg7i-9`oGsCm9i5mEEaWepChU!?dH4i`l`#a<LTAZUxv9`b26peHg6SxV5-S^{;fMe~-hz{e2rc{p(Hs27A=brjszMyX#p'
    '&fy$lcdh{-6+iJ7u}H;7~UF;kP2J=pMm2ZD9Bj@a7vRB<VbaM9?J@ecHzMXr)aM)+<Gwt^7ebp^R}6zJ|dvM-~!q7B-Jlh;k'
    'KNsq%G@fp&xd<5EU+lKwP=6|)#O0`BdN;|5lxa>P`WpCYUwC+MlRy3&J`^elnNXv2lowLeH&hYPdk_(9vEujmb2*G5RAainK'
    'LQbilq9>WN<gu%mw(w16;Rg17{5mqh2szq3}2&)!h)gr7~gjI{MY7tf~!s;OqR(C<9YWz<u`}H6IpkJ^5p>N}V2oludfBxw8'
    'KXRM<i0U6y|3luZ{s*OAjpYet&|@tQbw~XVdfBDQiXNr_K(I9xK+qKIBu+?Cw$|(Ge^|#J@5Cmme!$<a0*Dr$y#fgP1%s)$S'
    'pZ~R1rU`O^TFaDMfH#1#hsNuA{!r9{3BA+R<^}I9w;T9``{)VZ0mz5>9+Vso0@J@(`{<HO-+AV@edmmC1aFxLB(PodGQbBz2'
    'YheE1c6()Wtt&)xV*Cl@mc!g)@|wMtY|(Nft7gqA-I=C>cu2$3t8rZj19ivBsOgDHZGmKHsbOhZ3~7KM1ZlIMH?S4-sMfRH;'
    '-e8ydwwl!C0h@&es0)4(e6)PL(J1tV;1pQl8n#>}5eop5LIJgU+vf#L@$6`{Oxs!{CVQ;L63K1o{byi_uXM)41HM^fnmse})'
    'W;vZh4Gq@;tCCcI-5;L&CHAEep37A+`1sf=P<!P0@QHFC>7eNq|yrU!*q-R7!51&x{108abi$J9UDma5pU@OqGR7wZSm1`9L'
    '(1uEzDDLoAS3HPVVMC!UCv&S(qMirCDWhvRRTpWbb)m6fox#6B-M9D$RpB6b1^2d0>r(L#5i}L7F-F5xY+d{V`hlxx7<hp4>'
    'Y@|iN?RBbRbf$~hGYZ*YXT|n3>UJ}kM#y-YGC}N4ROEXAC%3LRH6f}C3Ic<!+9#JLRmlvM%TqZT!f8a7@!QSu8Myc6FjAxLB'
    '^4N=P77PKYGuhGeJ-T9V-2BD!oIX4g>29s@B6Nq^4nvxTWLpY6!AX`~%|*0YxaKEOn#!hf;zH09kJdP+Fz3skjXEMo=2<rLF'
    '9q>Je+9FebTRWetA-L*77Y&clcJ{fd7$s&*sMC5K^2ghufXhmjAKLmhCcQT!t~PWfXF8woWJFd(uQZ!rMK3T`4W=5mrO{pN)'
    '6l`VPrnSh8eELzX){fd9Uu!ZFqDFbDR>*60YPQz#&21Q*JCBj&#tRqOTfGvA1i{c*`m&h~Wp|B~zD_BWLFaqlUdlgm&j9i6&'
    '=y^iJEj@bz!BN`cA8l&7O-;9{={7aprl#A}beo!PQ`2o~x=l^Dsp;RZ_{VQ8LC_Ze_$>85%I%~6Pxk-N@9qC#+WjB@`1$|R='
    '00lw4|U)CzqAS?N}m50iMw<EkD%r4{QsK$Kd2mo_l{~t_@cGDBmb|}XWjpU-v2#B_8)h0{6_wNP4?f>`lpXc{|jwD$KD^s<{'
    '$2lwj|yBf64z>KDY@NYd8OB^Z#xBzs>)*`TqyV|5LukNoOo&o*VgpL#qa9Whj@*H1hvc2A=Y)loKj9&IpN+0beOqgv*Ltcw9'
    'nF=|(L$l~2l-!}8cZSgmMR1j@7C$Q6D{{vTZl+yxhG;AKvb^8ZwrUKr^tcPiAmb1ElK`9(?<nkw&1Gc0Xnh<hCvZ)GFT=CyI'
    'cX%)N{t~wt=kUmh#8~2v>e))eTg0~v~IIm12|4;jk1ZY5e$xV&JkhG$fGRb&625+ln#+Fi`($UW1%6VDn0rKWXTd?H>`Vkr%'
    'o5U*nPz5b!HR^twe^}*c(JdID41Qzt56Ht96;tH$#^xU!Dj*3$z@f_j(^`Aul`^z<Mwu&&c}?eoB}3zya<-i!AI)jOE~izpv'
    '@Y2-bLXFs{||Iyp=tTHu#NmbAz{d5U}aVLgOG6A*d$OXgCL|S^ZzcfiZ=MrhEn=Y_$vQTnPsE7@KRbWYu+5Eom`Z2RAo}A`{'
    'n<&)3o*-9fr~JM*bfI1dIzN2Cpyk&a|-!z9DFES|}TRw8%RvDTU!)gFCK8RSE!>%0UXljiYUEs%71h%!szMr(f*-Hvce63m<'
    'D2;Lfhjonzp!2yn>KtSGS!9i717eUu)oKvXykTC(n-2#i(^gHy=^l}n(-^B}KicWF^Cm9|ih6>t*)t1|Ll`F{)>g7(%Cw2t1'
    '3I{$Ad`A_f$1?Ehh|Mw(6#kt48V$1wLd=%axX|1+|Q+iipcer#oPdEkTt4)a{A;pajLMYnINa%a!|1o|_M<5oVLUZ#Ep+mrE'
    'h2cqxdTb3aaM&?zi-e&-Rr!A!t-u1zB3NEx6^Oo)RBS@iJ}8nmN|#7Y4;kfY!yw@c9@_kWoBwa~|84%i&HuOg|2F^M=KtILf'
    '1Cer^Z#xBzs>*uQS<+Y(}&so<D>Hb@9qD=+x<WO1o?jqJX7{j%m10-;@<23y`(CJ4WjR*|6^%?BYm0ww;#;^n_xl`gfT_yHR'
    '=C+{r@ND|KCgh=d1s%|LpnyUznEi*B1X1NFZ_UgX#Y~`>&n+Q1<_$SN}(9ik_owLHdWt{=@$^;aYb(UYq@Iv;S@Ozs>%)+5d'
    'ZH|D6xCXqS7>g=(z+r$yG*(f;%bBTAk9r^W6VaH$4$&~@fq$>6LEn$~PfS!UB{1#HYjdqepnZ>nskvXp5wf(xldbA{@sW&gS'
    'KE_iU^xM{BbcgE0uI+PN>vHIU~BOI|(S1=F>K0D(y_zfJys%#pifzd7Ejw&wKh3U1UTH=Nlq?0V}nf>>QQhX|CuA13@5Arf*'
    'FRe3;>_6nEpaNl~4uu{dS3#x4xq^;3<$0@Yn$jfdxRe{WsjC7=<%Od12trz=`8~7$l$|F<a9RT1SpBa(75C?~6M<6A)&GJ@Y'
    'Ab2EEKwLV&!vQ^rpgN3dL^suvZ1=?w4&Zn&3IF1)Ft#q<@*Dy*4;Dvuc!>WP?S(rLNr(ZJ6g-_0~en2I{P2J0a`GIYReZH+g'
    'NBmXwSWt!GptkBLEGH6b?TLTAkl0Snokscu&|FsqeY^UlVwOq-q>*uKw53cn5jYMggW?{U5lD{k4=;7uD*2L3=a^XKAAVRoV'
    '>kARt&TJuFNrU1oAAOC40)eL%rhZMawVUn>>J2%rtPo@!+OCES$uwBWQTy<Yu~3j;x9=s#6w&N)<okx9W4Bv&;LP%fDzrJSv'
    'mvO*=1Aqh=IOq5olQI+IVvj04SDq!O_gl6{N5pqfsPKs(uG*<r$O4mCA0R?9&J>Z0Jgu%kFC0totKO`9INJN}QQi!DR2aR!$'
    '#&QC35DbXlGy4zfl4JA+A7urVxcXmEF?o*X2aTfj>VFGyf;meSR(QGkU&Lwwv4(^~q^)XXm7%iz4nrHBACOlywrZ*jLgNVZq'
    'l0X-|84fa&HlI9|2F&IX8+slf1CYpv;S@Ozs>%)+5a~C|A){27b)0>00I0;{vVFwZm<6r#<uzY-zWcnFZbL2UEl+In8A<M0|'
    ';pL7Y+BriF6Y}j1X(oz`@?x9^0Jfw;;NCfTVbyCO=9S3-*o){++a#&0KC(Ac7=#u^vRQ(;t6FOQ@-cfRZ*=5ujH*am)KI#mY'
    '$qOb`t5I^hkR&_O=#X!gUnAb1j|B)1U^yUbc|^y7|*(ZtIs0{94Z=rtOmQNUE<ai_8N{wV@>1d22}xPc=;SYowz5#jJ2Y@uv'
    'o<V`vDru`pcWQVAiB(!<d-#OZf#H1B*vOXLn6qYAts(<tF@DMG+6*FcWceNLSEm*T<d@ryGj&~M0EgBV!Hx-;Ce+4l}ueaIN'
    'd=dNhOGtt=;l})QJyHYeke14oDnXTm^U4!POmtxR<Ft9jZc!UTIwcF8CGnlfHoHUz$7L(26BlmC<%HBxw460sGD-Q1sIVbI+'
    'i`k187^0tDiz3%-B`kwHyb2ub2=+ygsoWb!QD)>9#_#G;;|Sz=4>*R2*n23WuXUzQkXyH4JzD)5Q(=Uc-q>MT{CufORW?wl?'
    'plBBkEy*smpa4v{z<C$%UZl#yf-(i7j(li&>TpwiyKjxU+)Ag=lbl%kdQ4V%j-NDqo<^S@XDK*xwpkge>~$ENc=fcr_t0x5A'
    'UXH**Ay+2*jHZSC}CmHK0T?1lut9*#x`Ko^+K!;)cm2}650qvjuh&^dvGuCh@sgS}bxF=ssrKiVrMw)Dba$u|FMXWX<%)9lT'
    'SIvGafgU`F+cr|7x6k{*x)x}}2K?H(y)fM=nn_q1H&TDcX0xj0&A+R>(gK85GqpcQe(_(E}tWArxX|XmBfVI&9vtZ{9Z9Z-q'
    'SQ|l`tkYiTv^hfqYZEXc2X6@P;7Xi|qq(Bd&f)2yjV@P%#})0AHJ8qDYl6~s^$JeeV?`UYJJnnb{z+IHO&h>ls`g<_6KjJW1'
    '_T%0DQ|5PYojTpEe(NycvUS#fj1ts(@xQb6$KBNIxA3>&Qq>fSzYmFF$405GawVp=kJTPfq+!p;z1~`8ar)BDqBH&l~~Nn8('
    '14oh=*W&+y$h<3&nyO9&87$3>Q`I8cOj>(aTp3UDvyaKy8o%w-BC{;=YwO2=U^z&{8<p+-U=`7**wmyz(jtCDw+ZAG9nV2E|'
    'p4c`|4&l~BfEx?JucKzJA0cHSu{$mY9_6g#1WxM_=}$_%jDdtz;ZbwSY^X02VlvjA<`;=O^&MbH)Yj4Ev?OO+7<?ARIAs8XR'
    'ccN%JgwMkc1a!?3il{WapeO^VR#B<RuFK{|-r~<@2u{K^1zKzVrS=YeYNKV^kKq_b<8(16YK}jv}vk;9+8?@I5tdX!dQk3{C'
    '=$Wdf7*D=VK$eOJ!b{NJ5uWTxsrzAV2<ZZqTCI%qy0Oy+#O5@W?+H~k7sA>IMehcJBaW4+c)-A*t)hw)3Z_}_QsILqa27#5t'
    'k(5T8*p-}9zpwgU^r3ttF!@)lFdqu@zVL`P8$+qts)eb<F3Zqz)9k!J$dn#ng@x2i3&0r+D=4OJircV7{KTzIAILS>PBb`-S'
    'B{ua3FWzN*lDJii=20?HX7c=vl)8Xh#$sDjo>sXQ_4%Y(z)gqbcYp!rMVbnl{U+Fi(a?RgWh}pq(~qTMC{)IM4u9+c7QHrp4'
    'N{Seq7W(_(E}tWArxX|Xmf)~3bUv{;)KYx9s;n-(n79_`T{?a?0X(H`y59_`T{?a?0X(H`y59_`T{?a?0X(H`y59_{gmKK>V'
    'tU|p;'
)
if __name__=='__main__':
    print(json.dumps(dict(contract='Jupiter group two-probe acceleration, point-mass model only',
          jpl=embedded(),synthetic=synthetic()),
          indent=2,sort_keys=True,allow_nan=False))
