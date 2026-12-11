"""One additive BM experiment. Python 3 standard library, bundled public inputs."""
import hashlib, json, math, pathlib
import base64, zlib
_FIXTURES = {
    'gravity_inputs.json': (
        'c-qxkYi}FJ75(mCAqYr5#p}8E&fK{ZASfJFZJqiBO9>DZ1u-)_YbljPfuw@ELH>KsC{9EgqD&Ok2g0B!?r?YKappYk@|'
        'PzE2Zv=op10-U*9X7g6Fwj1i;MH+YW~L&9D9E```4w+mW+duVj9@QfAxFoPuCZ-RbISrD>Mgp*Ra4@IP{N?pAQZ~ipD;'
        'rI0R!M)vx|&@}8WSsvjab7XsfkJ*7ZG?8D$JiFl=tP5->RQ(Iooua<4LJj)yuH$Bvt*@apthRJe}X)5Zyxs)jQ=xJgee'
        'Kjppb}9N?TDClmPDV?)=y>?Y#h3G&MQyX2#YMmF*=lvY{QB9m<#HS_^5H5k^YDKD^Rs+?{_JeNIR6hiGT_6XrupJBufF'
        '+dIluby=*_EF&tL!fn=d$GhVcKFN5`*EkKg@vz<uHI!olOWe>;9PJN@zPac}tH_~`V_yOZ8<`trreX+MT(K>sln{ph>n'
        'zs%mgeE$0O+s8*QU%Wkianu{$e1AIo{`HH~liu+6S5I%Radh&->@RQLy?TCop&yTL58@uP)92s5yuAeDbvN#xv3#@T#s'
        'Xp~h7=`GN=cHM+^rJvpzMjsENGMz?wZ`-BC}#~afTV$@9TH_{_AgFJUq^e)!8=GNiubA@DhTH_ajeI+K#-Zm}b@JaS3B'
        '1@@w5A?>Q#NGz3OR?=Ew2AdZ6@a3W4J65a)PArj#ZHswmbI@a7qRxaXmFjs1`kk#cn#uBv!pS{+aSb@ta(9|9cc$lF51'
        's<m%norod$pSgEHGT+vQHhc!>}(5u9hHN5;S>O$h`sN)J$2!J_}wh#*Lf@c*fE%iX&dYDL#(F>)D~rs7?UWiu^zUAI7u'
        '`p#pszfSdR(YNCvzlQre02Vk+#i3!<YB3iQ>SngmWXN~zMKQD~!DnzD~I2WrzeWzLRra<0%LvL5d*_&V_z2ev4Vh<Kgc'
        '(1@Oqi-}$0=s4;|qcaT_62vX45&pgxeSghYA1>S2w&5?C#lZyAwhe&tAOL~>5P{&J5MJH@U~uF>>jv^;37Y^EC^5u3i8'
        'FG#3jh;|=9sFBR)bArSBgXp(>KLrB?<wP6I&iDF5A>x&E{Jj(^N|e?GXVe`wYMY)L{vjAcJs9Yed0=IUo%F2^<(CZK5w'
        'F^%BLrGmvJId(rn|tJ@2p&f(TEZNnWsZ1-?~VQd0(B<rwCLa+%m0Mg>zChw7f@f5I28j|<Bz^)dX8am4|MVH1ffiLlQ$'
        'bezXr4((k`jJd0H-;|7Z7OMW-YgSn_7P!6d+hdP;1rdU7j*&)w}!enXoQ-0AP;H4Hte24<OFIAVu2;RBaRKweRp$xzG{'
        'nY$Rij=P^Zw4wm|P8zX#~~PCOvZKyaO51ABmhcOC;!37=3N0q`l|tPlasoivwXnF=eMU1?*9)eHzL7ACk7DNqgK0=MVK'
        'F^pnuiZKTcB^mxuUSEU%H}>|~@Wla!1iTX=OFnpuYo?9{@*+^%=)e$nQM6-^#6g4wilyK^^7mrzRbDI)mLHa@cDW6IKs'
        '6g2TYzZa55Nb4E;~);&_`&tVjkCe_>?^dK&uZA-{7#}WQnnzB8JBfAhn$=A3FeUEG05k=c8sXxz(ZwvsB>iN)hf6qf&5'
        '<sK(fxVBltBdrZr>zcCm1g5icUa!?`|^EK?T_TmQ%qzx|+-8%LH!?KG8un)4XOZQ{1E$YqU!)M^f43QrIfe^N24tgl<y'
        '3k2m22#i%V)q)x5JaH8h_#?T@v@$Tp8~8<Y{o#eXRY1%&l<HnnsZ5VD5Exqm=m&x%~Rh-tfN2)CM1wri{$Jl7?_GCc$t'
        'aJKN<k{S9v84ogAF^j93xkhCk})ME{)jiiG-gZt;Wk$tRD*iMSEAu-|-swUzdekzptib8JhQ#XSf-<O~yUK(2QE)r~R>'
        '#^gK==%Iu8yK7QK*2O8_hXC4S*#&mflzVyxl2i4dwJ{dgYPFIil~E>+8QHo_y=IUpanmfLA19mG`{Eyu_hg?fA18<p{w'
        'X=QX-cxr90TYLdlz96L00`{3I=50rd{Vtn0wQBFZN!y>($Lw`waWRu>lg$L0Et-IJ5`UH&Ewi=;07q;zm^ko&XUQFg3('
        '>M5490M9Hauzmbwb-(j~h^W@>+vQ(GMPt{dJj*SRA!FvQ?I6zOSHH3|Z_kyGbrfg%6V+^%0el!%?-eS-XJ_33kVK-tW-'
        'I{pGfF&~6JBm;)iMD}2QrKxl{=*Iwi}%a#+l!mk{4?-NF$`M@Ef3Y0$#+u#<^_X-?Kbv@C*uSv>WRcWuaUN4u$XUTt<Y'
        '=0ZYR?Rs_TijBH2b#)|MhRCRgN-3BIK=>Ey8si_=()GS_A~!U%>?HBI_xu-o6n5eE2jue~zC(tY2$XGd1NwJ~hUVWa#<'
        '1Hy)Y`%(&!p?E*-o#fTc;_5T7lbAgC&JX6dsjqH_UqWKVwgAAu--3{F*U1DL5+g&F7TjW^LJ5CqOcpRg#4Kk!!LN=z-A'
        '^giv2n$oOr80;CgfeHZ75Zzq9elen02ZM++}h(2S0);$47j)ru!UtyOg-(SsiskSo23+$9nlL^l7(sI|$Z;-1K?|nxY1'
        '~zu0nev(@o+H6*?@XTUNb$XoJ;dx-kLGYI3o6bXJ#K|Y~A5Gw9sl)R6!{(Q|8#*ZRmFZ}9G&(~z6$_6h-zP6g!e2ujgm'
        'mu}()NymFxtLYVMurbn#N#sgFpU7IJzlwm+}?r@?#*@HL()hL=jD9lPs|;>3S>D%2ZTUzHd~PwR3tbovEmIRbT10OU*x'
        'Ns&lO$*ZV-YFTYg{=AMkyIa~)Wa`!h4!&|jn|^h@Bm1_TD)_<aE~M1tFh1Hgl>?-oCD?EYi2u|;1+nl^>FV|pe;kp63h'
        'I?|-B;jR<Z*SWF495h!Lp|?4CG#JJ`Hhv2I6*UL*ZnUmoXhOOWfG~6cmQS9s`Tn5lHnA|+C*J>z?T7Yx@Ckba*de4XB*'
        '+hPpux$pbAts$2wI0<5XfV41NIP1URwX*gu=G^qyv$ruHd`HjsPsh{$qkd=0{dsC3y8YH5k0u@PVa9@l6O}m?Zl+jjhQ'
        '<bt<7e8v1yTi+)Ika6;N^A1STZC%_N`!4VS7JxB)gy!reWyy1dcujpdgKgk_WJ|gh2UC-;;?5A<I8cT=L@1wnKoEG`AK'
        'm9#CIr;Vg^Zfq&>Z^nA048_P>c#o>>bxH0f4AlB5ISUkTerI*Jg{`j)nY!o&Wqt}b$Rh|4z_=NnODna*JmG={gh|RcKy'
        'GccKD=^|JNt~1*v8+kN'
    ),
    'black_hole_observational_root.json': (
        'c-qZZZExE)5dNNDVff<^%X~N0uPu-cNZX+Uwhu!gP~^#GD~Ya1c}<J__nj15k(+cWwqlrI!10lH_uSia%9o49V(Hs`pN'
        'f4K4$zv`!t&YT3(E22>USzhPQ@faS=<>W)l7o2%5Ui^lo7fExYf%neM)#?sd%L|essQZN>fUhWn#mu$}0{~f*};Djj~i'
        '$;H>63Fr^(ckgLivLzb7{a&difA#%ads+Fa&s-zTvkX$)hfdwY3(mCOB!?ja{0dX={L@O;M!f=G<VtMp%JAU6@PH}IDe'
        'md@#tCzI6e)H?|;`#OKLKMHz6{T8j1VtAs&IXj(_VWN#bDJy4b77>UL}OO1(z&HpNL?AcPl+o_5ETGtTp?;Afk=f3qf9'
        'Y3&&BoX`g`4~ifSX7)4+sM=z-+SI9-Ayh=n`N9e_4Wloi1wQd;KR7(B6<IZmp_^Ycn?ewydTbav+tP)s>mVoW+$!Z@^P'
        'HF0jEOUr>UYzdK<CFh*75^<R-mriXEInOJ}urn0RDV@T_!q*Vdq`o-e7*Q<uoo`HcQ^e4BcD!+HS_cVi3SD7C=$vm&8c'
        '&zIl=ku2dR<2wLzOZYY|LuE4O!^6>)O<@_X*aUjH%(*dfSD5Ulhg6UK^8XQ_Oa$sh5`zW@K{Vti88<{qxnE)fH8QFd|k'
        '5wcht-?d|emul<ewFL;S?LBCQy7GhG|`n2oI%!XzSIL&DnI{!Je2{4B?>|xEY=~piZT@gC7QMjAdG~S-&$pt_9rzGQAY'
        '*1Cum1dN$4fctc^snB&dikP=*3|I5>ICd&IaM<G#<$y|F`s<XH$^j`KrKR<7K%#77|)p+uXgaUhnT<({@S8O&2*>0$lZ'
        'm(Qia0Kv|A{8Go1Y~0u?M{@(#0**+$}D??#>X!MCUYagPO_v7a@4G<9LR&L2!Y@ApS|abSpKQa`5fPb`CPSJ-%IRffJj'
        'o8IWREe24V?Ga>ikMZu=V8$dvvLNb&_>qH2{%&U6?!bN+?D5m!Ud}*&O=>?Dw5I21b%y+<#M4;Sw@7B{OPsxCZ#o}CJF'
        'mmXJ`BCk25g|S3XOq5U7PMqh~g$Vs0(O(j6Splv<IkhFwQ#V^l+KsG9mYmxI8--Izz^qJz{qJZhrTe+@Z16nS9CtRg?I'
        '3mZPnS|0V)PGMt`s)GWuS<kLvW(?B2eScEqE<PSdG6!2+p+5zH^uM5qjR{TEi`aD9(aZcuiQUABPP@OSC)Hfr*9gf}hV'
        '~g})xNtY%iop5V@65=1BF`k3a%y*ayllG=V-d>txCaXyL(||&?23H|HPY?C9c@S}2bD*TIIV@g^_55CS8tJ~KS1qwA-L'
        '0B<QUxE==**Pv|zgOrZ}<Gux(Qp>N}!Ga_;LiTk<I+q~<-CyKp%>dOhxv(AGDIG{$lDD}Mjh0A1?4(j+X=%$#qB*br@~'
        'stCuGBC;c$O~+^NgA;LvK1J`~G3I=dHz~{Hi6k!{m0o;R|5=gGD%yr2)wqRy*^S|SKT)0n@ons@%G;qW=H%ajxg*}?YX'
        'BD)X3?Oe@4zii?Y@ZqGb~K&@X&$90mnlu;Q_kgI9vWRs`xLFon;d*yzjST9*YkE`&f)`7A5|pRMj4To@QqCU}%P3ySTm'
        'h3o7||AO'
    ),
    'horizons_responses/1.json': (
        'c-q}q`*YgZ75=?{#TmLYiyIJ<5YK65N<hitjUNNVU8gjei*yZYq${l+w%N?~Z|`@m1cr^{Y};fyQ<*X1>fG<1_d_3Rsm'
        'zKnuMKN|`nuOr(M;Y3ne>M=O41-C%WjZu+7=yNXEODQbW2ZM)?h#_vX%;vmp@$3r{mFUnv51Bsuzhba_KXy(>xPt({xU'
        'TAfu}|G=MF@gz$qRqxy&Fgq{=GPJ3WD&zh#8`ItzR1^JfhYx1IZ&Gv~t@i}!2$L=xEnaDD_x6F5T8yM^IIRoKp8*S6Bn'
        '8blaB&p7%mPsF?cZ~I%x`x^B5HZv|@MS7RNNJoKl*lxQ{R*nnH@Z%@O+Nnsol(-H5RU4p@LSo*b21H+FUxlDPxHp|WpO'
        'A{^2J_-3~2Q_#=wE9HQ+c-C9od!P|^L<>YAoz?UjrpnWuqAqi`kt_)tn{%IsFy^CG<wo+KFsSr*)~<}{sY^m?pQv#Zh0'
        '_?UO?R`$+5p$EQf+iY7#zuWJ0^osj)A@Vp4SS6af23&^e9LF>|Z78uqvzl43j>IAA^H1DFTM8NrVye#z)k;E@GhNrT+u'
        'gpc6&6PZ#WyrnGR*@)$6~hIJ18(_&^i^RfDxal>DormEZvvUMtKxxFeD-<E1==}N~C<?pQ*!M(6l-`#_kOgYF%hU1p+*'
        '1G|Mu~Wvv3!wp_>vZXt4w_M`S6sNzV<s~{_&uSl#7x~f|Z^P~iW@*P_vU97_3=Yl!UV~W#NkpIp4yLNrUvc9KhttOlFd'
        '-@>=!|yZ7l8r3g!=PCLx`AUj$NmZs?XMNz*bW!$JKY{_%Mb?Z7km)iN`xKk*2<Xmp3&~wPeS#3#-KZ}J3T5r)y+JS$Pz'
        '}Q><k2++8svv!gYzL+Q=}7**?kcuH;cOqN8OTt1K5Pr}|%8(V>r8j?>*mbl2|nck2Vo?v~l$K8T8lE<>SYE|9mTvjY&z'
        '?wLDtbvpZ7>LYCR_CP(gy?Y?Y(fv|=_2kTdUmeti#v@oDL%tqePT#+oyEA&321v6W+#R2xZ4TQO=j$$AicI)Yi3Yuyk4'
        'i~f^aJw2FEGzH;BFz(wajT1`&&{XlEZ!Rc>z;+QspwGI;zdyA3kPrk$NDUxQ=7}x>Vzm=m4U0sQEU_Wpsp72Il7=kkF9'
        'YONbX2lWQ8g=L>iC4WypK&vMEG6eoS58XFS>7BJ1`sZdQMG|L{ECO*2p&|>m}cf|?)2fJhf$$qIeVb^3jAJ5!{ON;55+'
        'k8EpFTR0@l~vX<_GOM5Hsn&-*#CPZO?-5lVXW%DT%R;vi@dxUg*jKp2Qz!yFi<|K;=cztx!*EQWAe)}9M`y@R7<^3zPt'
        '&P^iP)RqR5jXr$PmJRzCjmtU1Rv5lZF5yCTS?*Uy4`G&`q77zovRmC7|2PqjzLw~4Iu{>r^La~HGem^_$YW&w8!IogSA'
        'Pkj@ok;pZ*P4y&(M{=?h%IEwWd#E5_ZYFP#xfN>uO$u)XvFn9F!fHk#J!OYL75n-&Jyh=L1m4v+T-mE;qB|r!K50B&5P'
        'tg1`t@hl-#)&6^%<P2&){6WZG3g5{12|B`tG~=g}YR?)3G{Er|dxaYJ4FfG^lACX2%{l?Y7mm?6%YGyU)xX*1JXzYp9Q'
        '%cBk#MoldphMi1N{pc}Be&cNyQEUb4Mq`NNDX`7B?4{Woe*DcUn=x2I8v?ATU)y5vDT6fTv_j&`%=?>aGG@HC`HdqvwM'
        'frcQ3YscTsCp#YR~>HOCtK8%z(c3C;M`qb);KZO(09?|y-YSI6qnI|C(ta*p9_h?h0brW36L4QSml8#V$2C%9H)MuIJ|'
        'TfKurgAaLa+0b7z@v&@{>r{WgX?P6tUEqp{P}ONHDZ$U_$SK*%xZkaG%<TX1)rPQ17o#kYZ4(_N5nG-x@{WV)g*)#{<7'
        'uD~|9&(KSjgqj2`?5<P4lOg)XY0k_t0g|^&kSDNxscr>w<tpUWPmVbjMDkdIRG4vwi(<YtN=-wTloogZnFJ?n&Y|U$2G'
        'UqbnolW{P@~UH?(UXTDp)#V2lPRT49-IV60hXP<RVvZAP|N>Q5_3QW88JmC!-n7ujdQ*tYoDu1>RAKV4DgLazMJmV{L-'
        'ZJqb_Bcz(mG98JjT^zG(_mt#y>s(Ju>sqG1gbgv+WOcm|ROr<MB=iChD4&YR9ggsD)b}&nIfK!&M2R=%e2HkA}@Cdz#B'
        '9Bpt*lWWr$@`pj<a2#0d0wjhSzIB7A1As};p234^0DZ}7!$?fk<)-*Wb&p68E>g@j<;cVgTM3W$&sQDG4$>SVGlG5QG|'
        'y+5oF-ci($4bfnC8^6$d-J>1m6nvv^-hGbu8-l0hR{*7oqtScO}J<+1%Z1jVfg!qQJ~N-HLtZKnB@xA2@yn}`pEQX(E9'
        '0uBxYnD)_``_i4c=VO;%&PHc0jm{@DzPOl8rst!DJ1>1_U%}xXIutMqfeHU0I%N`jo06JncDy`%DEqp?Hm@n+fo52m2B'
        'y>c*lR;S+@1Bw5x*&%=W!08>F7<bOYwe^MYQytcHc4_rw;{qWng7=ht_sFp1pivV#gB(wM_Rm{J30v`>=@M<VXxWJ(E{'
        'f++*xK*AG(Zu_Yly{Tb)b<_Qd{GWiMHU~uOIDrVu6IQ*Q<RWg}xqg4!F!DI@D9PX5@n;m^qdh$eU>AZ+mGHpDO>30nMR'
        'DCtQID(IIt_ExS=I$2qKn(6ncRQ}DuiwApZT0p0cU=AS7+1S4^I%5{hCO*=yx#*}KgRTb1Ninanf@cdr5e3(XS2~_dT~'
        'Cl0&q5S$NIOn^26IU-I7=68EphI_xVMcV!WyZr6gecw5muVNx}dHn{mcqwaBXnt1TIZv2&uMskHKx4B0I%lE!|-rVG`4'
        'jTwX<#`bwtbs59yW30OnA9x%1nxv>J4LZdHeThn6gc%$AwOGX|zr@>?n;vHR@rYlWSmpq$nD2L-y^>0%a9W;!hqTG_Bp'
        'bF`S>_x6NJ2wlyRnXMTP5)sav>+{5Xt%pVi|$%Jrfz5JPIonl)@`{m(de@H<dD4On9*UO@=c0s^DJZcWsY^DnxhyFpia'
        'i5vzG@mBx3BSY2PngP}FpA6xg2z4jViP7i+`;59`O9Ao;ix5qtT@c4q?Lj=DWvO{3<m!X2Cf6E_rd%Z_r!^tMwpta)i`'
        'jmV(dBTf(e%|XHMt+|^hMIXP3RU(+t?f|f<Jt6bF)yK}3biBU&Wa6iif(FRyh0zb4pi`$!|mT-daX5TS+G|6O>S-Yu~x'
        'nWsts%Bqxq<HdinYx2w_Q3-^!HZ2^5xL*M9x=5B~yr_60W'
    ),
    'horizons_responses/10.json': (
        'c-q}q{cqYx8vgzMidWo92Ujq*F`uhSN5IXJO+o~;x2e!pgFS$+X2$Ce61M97?f1;sd~K6<cdyk+=b&K5?>zH<fA~Ww30'
        '8uoS<Fkl52ZwAv4^|TZGYOYU)^2P4>AsZl_H`3-KbP8ZF!soQh>rT?9#_-DdtHQruhB$uY1h}P53rQxZk6zEZkAUs*-J'
        '54f^DoW`e$SS>{{-^6rQG>1fcurn|}b&YjFg?v%<|<g=9fK)0RR*h^~-v(f`GUEWmb{pROJJ^9%_LcJubVYe;YaZJ;(j'
        'Bcab=n&noB&p(<pKXWUua30;wz{2;qmCzfBSV8WoC%7VA7qI_S2V3|vu&E^41+e?aE)l$nv3FW$FfaR!%bz#;sT1wqyB'
        '5Cr&&3`DeS{_qfYg?NP=`%rB&V2fPga`v!lQ!1x&P-sZ63Zk9j5Mt=0T3SYNC%b+jL_4Y8Cg>c7@tU8`#}<|T!9cf_HT'
        'Zz7{gKWe-d(8>#$rgBp$@SdYp8ZM_Ys+<D`9wdp<b)n!-*drROW4ZZ+7_@dytngliEEQZCZAqubH4UiOY@XrueHkeaNd'
        'n)XSf&O=JT_jE-85i(UmGKfm(1g|irE%AKERRPb_|m?r#|E+9*a075$C@0fqGKVwyd_%*22n=Q+d*_4&6be3JF$*rYPH'
        ';mSHuj)M^-=cCNqiA`E`X)S0Oy?u9{=Lg<&&HteR}dGr+zft)gtQdya-qFuSwHd^%0`sT>qb+!qF%snM{=qqsek{TV`('
        '7vL4y~YKPS33o{g%74&*~_q7COxW6T?By^%Uv$Hmj>J1vf8j(l4iSY=Xw)KBvbNs9z;HgF?c5J;&ZcV8t{`8o4}_5S_D'
        'Lg`o_@EF-|u!MT(-B!@~MtNrJO@u_Fi{D@maJN9xhU=qn?(Ev=^S3ChOr7Y*~Ewl81Wh&{MI*wvOS!+|V>EX(RX+f|-n'
        '$Tr%IAL-(vKDd}184AHo%Q4#Yq6R<gd`}A~wPV=%@8%z8tI_IWuVrc0=Hjd8X!ZBiL0!b{29cXkT~(cTucz*WUc~_oxd'
        '*?%r)QhJhNTjAi|$y$kl0w2UQheE@byF0`Uc$1SiIsXEu_CA!8W|7>rdG-E6>^DLta&T@Gr-)KF-B}i<HM_5IQ`ky97Z'
        '(7cAa+IZ3%deFmb2Ams(b#dvs61NV03PQHQEQ$$WmX|O3`w5Q`uMV?u^VxnfkEOyT{@zME{X2T1$OGfl3cJT<3{kl&Fk'
        'a{#7Ox&4Ev(b%PyB<wv-$2B|Dl0C1t}<v(m4fQw-&2NlYoQcnL}jIV&C>j)AExE^o66D5-YyJ;k3#gv0Edq|g;O2=dJd'
        '=ReUPiAoC%*V1HpZynQ@jzSxT7*(j<TU<4tXfZ7k%%hj(otmtMaK9#PBCR0T}bFJrz!urP5zNOuu0^nU4%Z`|2rG$0S='
        '=LyJE4#nMpdMV=#S^!0DqkB+gL*+UqeA@C*dZ;2`Zo-!+?gI638N*va?CuMdT+)?t2*dmaHa%7D)ezoQJ*y{s)eKerD&'
        'ujb`g92Y^vwGGGwW}kUVrlp&YNd&-n^}Tb*20duDST`yXn}S3)^X0O{b}2U0>BNB!nu}EW>QI+h(g{HX9wY+ibWm%of%'
        'i!|K@WCaQPG>N-watv8{@hGBMESZmu&r`_t<Ce|ISqcgSaX4~r8t)^`{ZQHGx4UKPiY^U8s&)n`hR!gnhdcD<XG)=&_@'
        'a0%-tUFaDimOEVf3OOnnjxX)UDLkmsE&EKLrn=h7Sc@R?()2(5_5@UOtW`9T31Ns(f_~_v^BqE9EA(5@oXI+GoU3*1Cd'
        'FL6P}c@9|#p*x(cACgF4u%z)Mvhl&<-{FA5Ts4x(71x7O5if!x5zLl$|j#te*_DFw(axI0fLo~&);HV`X%2+-;)&_q|%'
        'L|4?gSR7000&IhOwDLSB)FgjP4xRf04>6{VQpKzyK=S4h@&vZe#g-vgE<&~X$uZ}GKu)GoVWKkJMt6Wke+pevj1E@G#8'
        'kpoIW+H~K`I5O>4*{zHTr7K*x#y@3YN~;0eui7gR5~2iI=O#<RVwEArJ-?RvZgUW9oHphy4jn@24~Orf8LQDe%rpgt95'
        'iTlOULls3WVfkchUc)nDs><`Imc5FQ}Tg|yB2e6meRfxq01u4i_(4ou}x-xXmO<?W-P6bCe05xe3GZ!Z~dAU0Bk;7E!V'
        'I6=+=!IpNC?PK>!X5F)RO!f9^(p6hE)Hj@3dz(+rz#abPE#izi!KHjvu0162K+4H%PdrQbAfZbwQ@K3dkV2sr07Eoz56'
        'KaiDn@R^Sn%%IaFg4%!V08_+YGvgT38kya-Yt=1!ySo^Y1Hl?>|BymWxCNfGW4mgn|UA;`8Y2y;JO=2nc>yF~NJxA2@q'
        'n@AlBrECx!P%|uw0MkA?abLL;_jcgYt4aUHrT*=Z2IKK$IJ)i6+-dGRhYAk&(4m0I5={6f(a9s}t#fLk$@y~cSoU>=t='
        '&@;GJ#H(71OrX$3YwV;r^^oj`&UCyp<_{M*Y|A7RkeWjA-dNjSePDrvn9ed0-{<fYx?2n7leNvFC|B28r%%)Z={d?Qs#'
        'osUk7(^xKfaiU*9n=lVgcCSWNbMEQlvp|uJODiZz)+hB0-1VSp|BlRBOX_<>;GTm(!GSqLC;E=t&vURhgZ*or_vK`%Kn'
        '+1=npUL!lhJGr(YM$J{M^&x{Ylr4;3wa=h>Pz=K?u)PAzvFH3_4{|c`ROUH_Fd-5jyeom`OI*90K9*S>Hh}s?Nc)SDZs'
        'htU$~P=e>NK5PKyAXOx%I~t*v~?<%Vk`>Xy7fPiW1Mxo^jLit&mP6cdB(<Dw$5C<+4<Y=tubt65q+SnS9!jJ*?`O{ImW'
        'B*<<ui>k*L!(&mq#tcHov3*)pU4`LvFxHLPd$kRG4P(@mDqUfMzC)$YLiIM8uGvC@HyQ8pO~;vjfRVmyS!NfjnD6(TU8'
        '=WFa9TD0_Gq1^QPQi|lf*av6@`Ytc4H;C^_=(yxlkqR5Xt&8#C!v~cZ$eZr<<@)K`y-D4+(u{@48S%T@jvaf1RLAUS_J'
        '-_+8sKOk^xP0T@UjV8mh`Tg37~Ar{w{@nC2T_SgF3Q}2!XccasvCwMg$1?QN)^bWWu44z-`dx+rILgf&c{COx~>EH54X'
        'y}_yZRa&*gZe_1*U!nfOe3{;;OCv*VWf}gQ>cj-qfjMZ)Y=|(I+%>^X44#MBv3nI)mbS6T%ns98kguJR)Glqak~8*Os}'
        'PnfB6r&YYJr'
    ),
    'horizons_responses/2.json': (
        'c-q}qYj4{|7X7}z;zBL3(pI8K>MfwaDiV{*^$U{Xtpg#!h#X67$QhPH+E#=1x9^!D^-Are+fA^*(t<?|@0_{s2R~F&uJ'
        'S0W3@iWmve#13jNgZf2SXYqX&8~?*2%S9hd#P)xX2Yff4PGJHOU1aKG#3o&ZpziIZZ~35moafU>OfIuHCruvxYOM4M9d'
        'XGP3A`GjPFz5ct*iagDww>e?O0>bJjZ*p}_kgbNjBTdJ;`e*CsoD^3Ji$8znq2D)HM(W7I(bz8t#A1H|0eXHB=ltRcTk'
        '2zH}rDN0k0_=MlxHzn(f#zYrQ_dnvWoA*r(@+KlklSv7mwvn7ra+TfG}9zANJiC^1x;1^o;1Jaf;!xSGcBEx5lbmx+nu'
        '&FpyPC{UVC5zj>!8Zw`iTRdo3r$P4(6-$of{lXB!|HTO{vjDtMZO><Ea+wpy)nVJuTl>5(=|vfo>-ZE#+38S^X+eHuk8'
        '9>`OiZmB7{mKhf~C!%wC&*>X_UoiB$ZMhwTbD{Cywlu3XItbQs+x<@8>I_`70Kr%$Qw>zuxDJm4Sz+Np3q~l>oQ4Y5F*'
        '`;zTp1^@y9UkJIb~TWsXEU^(|9HH-nRQ4w`KLT|IsLmrGoJgG%ANSsw<WnEa>{^x?qnMF|p2#Z9)e1mWt>?#${!1y#<f'
        'q2rM&LKN^SWwK^xk5vm*l#%yiTP1UK}wH;KWZMBWsuU1j`ORlY(Ns{R*%nA~x*Rxs_@O6RoLl{MWSEP~+FYIX5XNg8~x'
        ';@J|@lb#m54GyFHD|$kPRAMaT&=4sbA(Db59-iyQ|-;%>R5>H=b!@6xNh6(*>(>;tc~a?pC$ZbEaSp(ysm-z%yo@G+VC'
        'ip+C0hbuF$XH#01D#3Y9UDQT1QV_}Hu5UT1Ll(RJGU+fET1>@ke<n64uxc*fE#O=rg-PN%is{?WbJ9*V!d{flR0{rAN|'
        'Jt#ef5fqa2=z99@_1v4$%QQr8^^uA28M^kc<>(yUrE8{Gzy+(*>-ngVwMjo9ihqTLz5;g(mach5D;aD_u$T|aa`OVV@R'
        '5diN>yakgG0~<CG*q=;lyjVo!^#XT#y|>6h1ZIs*J}cNJVr$2Z1bvj9x&zxSHJ3*t=YKv#%ia9Ilp87NR1V3nkc^Sg?R'
        '?H_n)7pz=BH(6;e0RfQIl7kZaW=r8Qz2_*Zq+=N||>3lr%79K687hdChI$wMR5lgGAxeR!Qk~2h-vg`YQPh^S@UL%sCi'
        'iB9JpR=sE8AX|{Wd}3++b9$Pir9Y!IC<P^ociR~Q#f5O!$K|9Tm<|s6g;Rc#Z{gqc}BSiGgUnP@uD%uHWqOaz`J6|W!5'
        'jkM>IHRc@#3ye3kOGE_q^)kZluQ>iv~>b>S^$(=qulKUbmd4>EKSYEOM9)0kz3+NEkD;gLFDG7-={kED+(0_JA?4%u7y'
        'obFP1D~LTm3KOknv<YY0AuRhV*z{PrXA^i={di@snu%$Q@VHigx+eVe%=+y!>u;W3zj+4d<{6xuH}x;Bl>foC6yJV3zw'
        '(yCZFihbyHoa^xayxt2z6>WmhP9@AnA8{ou1S2zO(yS?^rFn<qmAO-RlmVLBECdF4WkyoNl*0=%QsE^jc2ODc2pVHE>*'
        '~-?bg5KNxg-Sl9S13p}+PXE12FV6NN7x?}LW7y&xn{s4U7*ntP`>RJ>}i}L?q6^uVRp)O5Zv#UC~+n#JuQ$ioz)<Wm*>'
        'awB}a|OK@E#C2DQzKbK{{usd%YVr^3Kyn~#U?~%@FkjYkxLXsU&=HHg$^%M1yIvL9p3A}%XD{{ZO}RL2wgHJJDm=aRHC'
        '^v)JuWfz{p1yc~8hO=#euDky~(gnofM#h~<4K*7Oi&8v|O5G0IfbrC1$G>I!Uwdxd_oAT%WCV|NqH1CKE2O*74`CP4D$'
        '3GxKCFU37Wu3SZW^$*9K3c~d;fmEn;hKr@XwF*r`mz3ss0GXIh*gA*mNr7upDLBoiq&U<V=tg&Ut5YgiI$;O&VTuf{=K'
        '>^Nt{;<!T)lxn7z<f>EG&%?*SnmIW;DN@FT9I_m7)~*CnZALl=+YY(&fI^CivWw=;;{G@3bmM6SS3mw-}Q#XjMblOKfY'
        'z(!GK-WGZN1W=dUICg&=cJA_lg5%xeG+QBTv5l&IA4tx|ab$Zx@;1POZc_vYbwAV&k;*XiuQK0Kn!Shn=&(al=1u`*}3'
        'ZHhzBp-)fj4@X&o;VHox#D+ur16#l=lC1#Zt!<KFzQG#hgfF!LD(bBLKNovxi&NS^Cirt64(`tm2t4Mo0+)uh$i=?RB@'
        ')@N*0Z1S=qxkq=>c%%TxR55M=i(j0!)!E3BAow#x9y@8LPhm`EQArNnxQ2z78Ez>JU1yqDh0yBvG;ayGi~XmmND@zvFA'
        'GQAuvym{d}`w9;CFrk2P2uuV=(a96(ZwhLn+3E7|Q1(rQZQN3#XPRMQ8ko-LW3LVKaCg=pj`*l>UdjwW)6wf*m*jq$MY'
        'QzWt-fQm+kGg&F9J)^16teZc=qzZ#EvJ-YRdFB`f;)N=CFw1)R7qaW-KqQxX0LeZV;y2*Or73)$eo;ZPZ{;q4*!z27@~'
        '%5K;@D$mltl%VaX&#w!V5!Eg$P9PX5DnjLdfc=Cj8=`xR3Jgt8s)9)Disr+jAGKP=pTn*Ot&D}lZff%|k-R-z7zyAD=H'
        '|5u#-*NNPQ(W!3%%dGm7`FC_34afG`xMjv4d9!nWco{hOEG%k&1R#;^y+e62H<Swjm>Xk<-^M{(~_6yiZ%?H`|_$tF@9'
        'NsQev=uT2>^MBvFWht#QU+HP6Zit1VfUwR57AskHPIh3qEtq`n`q=}I)tF@w-yY@e4^w|J$AvF?h!*W19?Bt>1R(-|h{'
        'YgGC?Qrg((Y$a3u>TO$WI?VKAjPwJ?vGpqz%=bIaUU9)wIIW(4hqTGEL=Brwr2^~cB(emyTWfjWEQl|V3w5%NkgPvJ%w'
        'y2K(?r%Li=$Enh46wuDEh?SO{t8gCOq2yTA@t7%5|^tr?$sT<SaS@7)v2w#Bv^6rSd@|me=R;U}yvOP4n@oH(#Uc>G97'
        'ayar3cQ_Mj6d)y-iPcQgAL<ky@b_h)VJQA?<$NW*Z*XumBoj0@%nk!viKPBH?mgvPjKkv*AD|^hILREf>LZv>dwH@kwJ'
        'eyuG<^|MLpmwCXv(g4QLpL?CUZIazha&vv@%FDUy;kZK6|RMOn_C%vs1z@OD#Oa<Xg+G5U7sI<5S9e>Jx_H!fx@xe%5T'
        '5@?caoI0(t'
    ),
    'horizons_responses/301.json': (
        'c-q}qYj4{|7X7}z;zC=XaxGFM^%f9d6^U`>#+D%|**Xv!(BxQRL(Z^#*j9_~Z{Kr=)WeOPbi2uZSXz+i;hi)0{orr4RA'
        'fbz*M_z4zU;M<G#7VaCW0ZI7txklc7q(tZqe~|p_HU1)m<;mHz)M$)v{~=;&bNCuD-usOvj_wG#M>NR4<ai%SFK0ePdL'
        't4ZCwP1SP#ykx8-eB&A*u7FmNn#6&O1?zMVmr*&#rrlq;L@G?Anu&tjQhd!*UBVX`W&up~^3^vygR9~mwU6^lAj==h+b'
        ';RkSNN+t~kch)93z>EgW|;%$7;8FuQ{j{(nz8l~*4YI={;Ac>esT`0FQ`4R9J6m(R=3M|6CpF4)1Y<J2lX-kE%4v!9q`'
        'CDvTz-H$G9NWy09#pNGq;xH>{70!FZ>Z>DV93>iNEi%m&38P#<iYT`j9NY*U*#hMHlDJX9d*+h)tMI^BWQ>kfFsD=*E$'
        'K#-pnS#DCk3H=Wy2>;c$$e@7*h8gdI?Wt+Jh=NjZ=FKq&y;H-qdOIatil+cyP^W)t^jYbQ_Py|Ox{cI*gGPypB1LwG(O'
        'RYrur9^_Y{pvk`dCk{i^xkU2)$V3B4tARTdQL_tJ*VYy^=QvXq^MvA`DDQ6}W;rM1%danSoFn!Lpog*X}XknNT<=4SgC'
        '#HzH6wLs+KmJPspfFH@R1Z+ozqGk~L8T?!a&b`yoa6s)gYkxFmEyd>(H-5ylA-lNU*vqYq!3XbjXAQ~LI(|1a|1zg;Sy'
        '`NP|-b088@=CH+zumU1y<fuz;2x62sDj}jhSh;9@68%3_=eo6qdd}tF1mw3hojTz5>2Hag_4~}KJv|uX}3Ep1*44;SRV'
        'fISOjq9v~06u(SGSteN3iR(i`;6R=<?<GuIV%Z$zXS8YR2CQY5V=ZI-c;a9NpCT|2=cy6m>yJ~he^wZY)wz6(#)Zg2th'
        '#zjn5ktap&rCXZLk8tdky-ymp<8%-A-M-!)%1>>_1rOfy^N0JD{O*ev2LAivpe|G&!xS0H$>?hO{>{Rj)2lQ@cJ#@%@f'
        'kYSu+>JLfQqiX%tQ7-9(=PHmBKdZdzFU2!cJd-yQP<|MNT&=*pfu{7?zc<j=J_t)%z_|Me2ia;<nrN?<+Y*3?b(nL6n}'
        'g*k-wi=_L&7mn8Knc|QYz3XqEm;^k~|O=I_R>CV4`)C+i9PI(xMQl=q|%!vsLSe9|_NdpDPc7~RPkIsCwoV?^+DxtryO'
        'C*r&*J=}XO{R<S++Dh~oL;!b>*-?o6-2D8vKA^3ITH1dvsz>S^^{><BT}-CRCUsL?d9doD9Y;};**1!{Vmd5fSmcC0Zt'
        'yajMJF>`WTKops-X+y^w*p4W$T9R&rM4Ns&__!#pb=|8QX}u+58v4B%Zc<kIUG;RBj1baJ65n`fz5BUm`WRS5Yu5tZK2'
        'qFuPl`E*P^%rCN#Yg3Lwm+h%<RT_J_rgo^FD0n1iO-}}NCnCj#0?f_Dtw@DLgK?X}TS4q1`6sMqbxY^$5T^ANY<jHR^9'
        'j7GalEou%>*J*9gj~MPlxc2&#YfRv;OYs^|#O9ynP1e?YqX8&)Wa{YbC$=W-)VD(rI_>PP<d~Mtn6slMotYIA*Wk>9^Y'
        'beiz-t!0x)IR<FTrDfcFAt8Mps1GJw#toN~w9;oBk{cgM6>GZ9()53aN;|#b!+g;llfMCGum}87C`rwvrwYt5&-R*SS9'
        'jx=YHrkMW-)b>@3wS-(u$%^q;<70J4^~0r%n5a+o10zL;U0CeMNJ8PG*nB@-St(C6LSr%CN1BK1mm45qyOH+93Xxv1PT'
        '`#;pHYoX7H8FLs=*cM!r&Mz)hYgs{m>`sKYxByqufYd?Nr5p$o)-$>|_T6`D9ry^_cc9{I>39|$=H^KDKcatrPrrxRZp'
        'vAPT8n(o7Vqe06SI@1+(C2tNT^#*K%dp%HSLQV2*M%6q>_aefyIn9|_CP4BQ3GxKCujHMFTzM1m>PN>s76fwY-ZtY5SN'
        '6kZscGnv(gF`4lgA00bEuvlm{dtYiz#ISY7Drc-Q99Z1xt_E0ezSvgYz(h#4Gr5IjBJ(j3r)mEG&&N+r6BO=Crt8EZvK'
        'em9iB0k4gmF)bk++q$_;ZCivWw@Pv-%x2($1gm{K9W`2%QeI@H5>?OA+<fVHBF=UEie^+KIU70%PW-xaMr^?j<s6#uLl'
        '{~^J%hiF85~e}-7zQ`27q7?_DiM2av?cM7vyK9;PbJSQxj&05q!*|}S1Nqk9i4n^dO0>>o+nNNevygWB4WIi#5w+k-3|'
        'VpLoALIeTb=dAA~*9Y^sOrg3S#6d<C;*3G52SsyNu$O%HTHES*N%JriCAS2AfttJ)skP%_#gEFasCL(seP!l?Aq+tP~3'
        'W}9g~#T`5+(<b6Wp_G^hiI9T>0j7O)?!I#8?&a8}SM$+@OQXvPjc2p@WO_MTx{K0x_7xoNp+f;f5ts;$qEjTw-;~ru^T'
        '*4>L)q6A*0`pG$C_bj8kkP&W3LVUaCg>6NBp61UaA~G)6tt=m(+e(Mzr+Xtv*+dJ`~`WftArcTHEP({_4QQjwhamb#KF'
        'u%f)wxMFb~DV(9C436&N17(34m!c_QdNeEFt<s539z@Rb{AF&MvcTOM`3!kXyIhm_uve?EqD$*~<;E=<evURhgZ%R*|c'
        'w4$G;v11RK9T8n4E<RB7`}?(qnxY3+P=BFgFFy}`_kQx>+0vv?|4`J{P`Vke|(CoU6*;ZqY1-);teG20k5B8`o95u_mo'
        'V332-GxFWvckw4BZ^7gYex=k8eludRG|rKDT(3O%EZhs=FBD^rYLm7tV7*gmZ)l9wb=h=R>HW3XD})q|TYnWnjOqDNC{'
        '<tZ7mn<|pVe#EAkG+tu{p~Kj|sH!ewwEGzAX5I(h2EHaK>PmyoF+pFU(ic(2#(wSHDDbAzZMo?%(~mLI4{Wq-SjBw5<L'
        'pdGk-}+t{vFaL&y#G}Y-U+t{+vXn#CCJ7?wTd>1#%%L>j=sE6T~70-Fqf7H+dXYDkz1Q;y$BK?A=t#Xfol^_BR>I<XOS'
        'J#-G|Ad$RDNBY?4z5=N}%v71!gGh%gp9uJ1rV1I8uJoWx-bTvKx_XyAMlJGHRp!_}V5rdB}_&r1jjEEfqlfQ^0Ed59Rs'
        'N3sxp4u)9wn6iT%j>7)yUi0`-1GBZ?=bU+{3+DTPf@6{&uVRlx){%=SIb2SHI=9xDR)+EfOB+H6Y~sx#5$DWKaRJ5h3U'
        '1{sAb_A-E)zO+VHnp`4Xr$tX+;4qvrY5>q8L2lAyj5DaR8iY}2Xz{`=ql4Te}CNB'
    ),
    'horizons_responses/399.json': (
        'c-q}q`)}G<7XE$zimU8M3p-%^0t`~6rQo(?k`MvyPAk;vV&8zb_O<Ir5@t02`+n!z=8-0u+1XYrEmKXB%ekM=^E>DG*R'
        'xb)MVOxr&;I^xKP$=R;x@>HKV+jM4MJv^EoSPb!5)5Gp5|Nj?8h1m0EmCD-P!e<_lxOxbiuCYvuk(0oVp9vNXuujOTJ?'
        'R^&GP~ggko}hZ?&S9O`gCC^FXg95o5@1?yRTL(`2P+q$NkIJx9m#_kRMqiI8G(|p0Y+MsV510|vBJ;HOp6dFqvREvF%4'
        'k{`<M>DK`eWLI}z7uJtRJo2ro-%$PJh-W@c6(aCYaY%<c@$?y5?zfPch8`n;jqse0(=$nJQp&Mn+NWC!HkYMa5S^qH%&'
        'lWIEy_vAv==L>>3a;DFG)!W<kDdu}#N|K3eSL`P~PR^U@;Ak0ea3w+A#Uz;lx|rtW-!fEar7L_>0^p*v>J?Al#*7IB$}'
        ';vivbx@}c}b_KZkl(bmX$v(nWjf5Q9ti=bKW0{82vwBX6$KoOvDf8k~)FwMt_bWhg02E&ep2umx!=?i4JGy1|`hBAU45'
        'T~(9B93M_kqcqPw^h`K~SI}CFcI*RagXm35Sd#3CnhL<OboqzN9SqXnlnQse#keb<MWAwnaXl9@MIE3==BXILv5g!6xD'
        'l@LrT~Dh_s8h?&O|!EQwudq@MqF*JA-_c|G2&Es4{9pwTA$Nf&$JPoI=_sxN6C~qx_^oDza@l<e?{i+7Dz!x|Ona`1B+'
        'qB9YOB-0W-5YcVcBx6orGJvnn(dT+b}F+<I8{-=LVm#^dW&Tcc6v7bp&#6q34ZE8t!F+9XCP1y;P%%q;#<LFtihdTZM&'
        ')XiCxB#kU5KQkSQX~1Agou%hH{b`qo$i_RR{FO=P3a);v9EQ+Y5KQNkL_tl45e!B<XS)mi-kzZH=vLtFbwr$VT>!rbGD'
        'n;YRFeifdm@VecT?7HL|De}N$QE3Zl-ZR*S7a+5F^3hT`CGcgQLW+lL;m0RsZT0%c`URPW%HC+~UBhVUAl0^|If_ab%H'
        '88wW;rUKHU8O&KAO$a27tiKMg+y7r(q*Q8;MARtq6ly9a$)(22ZL3;JtA#rn9kowVY4KY&L&6U9$0;(R?&sy7TE`IUO%'
        'l9?sTb@TH*i&SMs*>mYA2Uu>#8w5@?TFu-(+I#VIS=*h8PITs(JZ?l~Oqx%rb5+VGSs*^n(f<6Y76P^IGdR<U72#fjqD'
        'ET}HcW{0VtCV6LUwL)lbbEH6s^d)%hJVZO$gL;~p1K+-Z)^4QR`Q#7bNcU_gSxOGf;%$SVWaEmr?(4t&R(Sf8j%O?!M~'
        'xY4=tVgd5>N5jQc`@$KEbRrJ)`626X)kQs_Hqx8&(Y<ZK=LJ0^J~hSj9fz%<f)bWHg*i;L8Q;Ka3U<F}O@ql7@sM-XMw'
        'FLoKqkiF#T&MQS4ReO8_0t^n;Eg@dcChr*~x;y_4RxffG$?_noIx)sKZK5fHZJ%@5))5wSsOv+$q<prVyrf%k!v4f9k-'
        ')NF>ZT8?r;G92UAk;Jy>#0bsN3&gVilE*h<!zML#D{S{@-JPb=zSq8z{$S>w@RyFQYK0Ve$}WZx;sA2QB_*fRp<j;j|{'
        'doWfCQ2c=sYh4jS@nu-smn-zId<gAcEo|Rw!blG0u8V`l^kzEn&Qs<Y!J!azbA`H0fyiUc2W*fOj$ajgT{EoT$(pAjqA'
        '^ai>r~&2Z^x0neCQc)sD`}HvFJvS*iczPoCk7}t7dN0KiN1A{B3mKsdSQ@|o6#1}%Rc=bVtVY{^9i!6b$qgS%|s0^_`2'
        'D8eAD>(iSzeQoPT)y{M{2c@1DSU_o4O8o$^2UtmF?rEN1RXns(Q~T(4?feOkXm2rbq&u>tjZeOtF3(=iOY>;9<s;Vuk+'
        'w%H$Gb?llnVGeNa;M~I6*41$X;tu8k9p|>f8T1`{fNqJVi50`axq<U8hDc1O1I(Fr-@)vRb6w#(wq;`YbO5E}Ic{6;w#'
        'XEhO!<F^3MK*~RBGaE-*sqyo9xh20uQ6flDNCEIwN8}!=S>JpG2~4(h^10f5$VHVm}gST)xJZ+W^eq#WD|M5n}-H;yCp'
        'KN#&)w0D3y4gIg-RoJOsDi(y4zV-2vW6CEUJj8RBQuOzsEGY>5CnSo<47UvkDag;uw6EAK@@hxq<cL7>4ftFKyraJ0Mt'
        '`9AB4Yi>??Hr|`62a)SN%<`efOjGcH8#yjSrPzwiv&D@>nnN7!IkTfPQQB0sUd1>1Qlk)aOLEtm7az#Sz6!=*u;sji9^'
        'Bba1umgDcE9)<pgf@X)LUNB}#=#C+g5nk%GYsXaV9C^mRFpz@RkFdG%OCdOW&tuO_28TfAQ^-OEyyvK4qIErMdoJ=g*3'
        '3Xi-AJ@+C$u|MNC<jT>68C}P0&%C^CbXT$wAYO9Ur1h?L5J9Gr?b}S{D@}23hHwW+DkQ=lsLN`Yl{~^J+topj5~juOwg'
        'Gg6UwDzn=tPvY7?s6+PCoLfKb1PK<o;RIA-NwXs#D>g-Bsjcu$N;E;d$g~z%Md!Q-p-Kl6a1{rF28S)0+WL?XGx;rfwg'
        'MJ@PC};htAen4urma-?&DxI(e24(hnY)%s8-jfy)~)eNbmu@PIH?cv+840kBY)A&&d@>?tnWuD%YQB1bGOzA0ZkvW+P5'
        'j_-6iBKGHGa`xtQ#m?!U%7MlYV5LC^U<ZtMpqLyp3UZy>D6fIF3Q~5cW|VKDh2FoP{Kc|PLagkwv=XUetJASw0+fK+wW'
        'O|1s{{F3JpS6&egRy)R*<MzIw!i#(5Rz0Gf{8_IoVeuXd;waJoaC!+`_5vam9ChtYOAp1(RMQR_sn<<x9LUzdj;4u>dC'
        's>Hyf@~hcwk5Ol?AEel@5lI-)_>nlY-9$iTCcaV|3f4&=V=_L8!>4Sn$YimL)-iGgTOty2SUXz{JL;D*lP7$~u8L?a($'
        '+IfUn}%;^`q^@5puM8d$AwxZeb71pt-cZ@xJ=;$8UV7e*Ezp?|yzvtNnYa!;KCC+kED|@gDH~V@m%wfFB;S=}!T!<mjb'
        '4pO2Q)+0~*d!1>%AtG`v053gI)NM505Y|FviSF@60ys8DIj3f4G)sc9TgaH~h;f$ebkyl@=cTCf?I*CrU(kfFjuv=Utt'
        '^JD4X0m;O9fTd$_C?io3Bz`<*3I~5x(2-_Df&u_onwQ(MyD^rjDmf^*KtbkSa;>6!%jcON<T0Ro!((!zppiWEu={44NE'
        '|EzRmL_8+JNb=4<~-LQUejwux^$rSK)VkjOd&SwABzBFKFrA#IySVda9-cq#5O_RQUF<%|vq9$kN%p-sLnXx8{c*CQ?q'
        '9v%UVV<{2DY9Cvt@f{&npWnwrpcU9(JNI9a4ZUu>o*w^sgxBUtaEj^2-X8Zz!3S^u;|M1B?T``zo4*JpBK=T5*6a7Xk6'
        'jmSia}>h?e#hPZt{c<_xgNNH?;gde+)JAQZ%aUcfD4lF2?ie^>R@{O(l9qN|O}@;2hJ`M0<@nViU;VAII0f!}faCI?I9'
        '$rspCRXTx95%9lWA!?UZ=V$?amzBm*iA_?hRky1TD!qCjK-+ueczX6>ai);'
    ),
    'horizons_responses/4.json': (
        'c-q}qYjfht5&fQD(M4`mOfCo{9>#nM2Cai*8yB!!YZp~pgETgi6*J0=gw1a4f6p07yw;E1+^j2Ak+H$8?p8lf_wco(xk'
        ';m>)Ght>*IqM8W4;oGhh6H$T14b}74qtyOT~4`w4qa`*8!Ia*Yx_;ghIRqYsr=(U=hVi$fOHW_3#2^y5JP3<x)v1bgMg'
        'BGGmC%RhrPlLIev+zy%u;!6ccrN%)eE;)qF}5R)O)7?$uT5(zhSy-;&yES&~iER`vf<|`GgxHFT#JaYEumn-$-1z&P44'
        'ArQ2J^b{3;*aT_7H}va*Tt*r)w_+R%~6}KnPDN9tU~W6y*vXo`n%HNi<0IIteY}@kHF7WxF%$ncb}BUQL}td5MPZ-bpX'
        'bJ-)y?yX0o62?Wvfkh-sSSx!qS)FTbXuYLN3n#p!5pLw)~h>W|;R>q&z8qeLuu?h{(Y892y5y<R<MvRX%4yl%aYmjhaz'
        'rh`)}rDFO6QapxdUkV{e4Th8c*q{0|9bWp?i{WJY1}+v^x#ue6i3spm7**N+d8X69`qfCuqmbX1D;F%uKlGyH=<~9?OL'
        'MS}gbcL^{xgMx$F<c{8GJcZr&%aO9+sn2hWt)Q9+qcvlqN9{Bb6dC`R#vPRwoc+5tkvVYYD$H`lWc}A)TiY@T7L8`8}G'
        '2$*qQD9rGgYXa4BYpN@xp3XpzoG5|^dHfGCxr}UB~8Mg;iQm9A)G_&}#;*knOvW9VEe#bSJ0jE2SY6Y_&L?X6f2H>6Bf'
        '^h0@kkkF(o)1u6m3_)KGy}LqN4Q<CJdf!gU!dQ-K)-#S{^12ZA70S&;kNS2gYrMPX7ab+CL@0)y=Kd8HCtJ)XIJG1fPk'
        '=gPQ887sW%&qPNNO^rvH1rQ=zKoG`&{CJ3awhv*EQmptnJ9Ij+}gddF_ltGk_cr=HWvb=+h3q|>U`JFSL$e0&UguD|Vd'
        '8eZe%xP#wzqYb(Xddu-Vx6x>~TA()D^%Eb~Rjez%b>;sdD_B!3pxPl$+o=Pf+S^^G7Q2sTB@4_YQktfpc)Tc+%Dex88L'
        'SuoN;w8s=wO`@K!!lcM95U72D^>Yp^&z{vMGR>4sNlsjR&Mr*=nPC#1erG%)&veRScA~+%pMmU=#pFJ`*qo3t&P5*n&@'
        'oa1yBMQmur%rw5Vb`;y5fYQ8Pa<a{?$=P(=A8v!)T7&Df?7`oSN1+=0EtWpjQ6Kkwx0C@8lI05mQTrptfJhId$k2!P%e'
        'liP%CR^#0{pjS8Ml4CExB;J-1#F9<z;y%(tV(j449ReWF(ey{;-iIBm~>zc_=N_7r?3LR%k6FQfz=B*q*cO-$0F1H-i3'
        'cP=#6P|Gnx9AxheT52o6Ss%_$4u2fRzO?GtuxSwf5c#O`b;djoP?9j`hHlB(O9$s>V$$#t2S-Ui63)RMMirihi3VXi^C'
        '1&RuVuvOHejhdO<)02;@ogKNFO0gj$E-XzHCXub$XifYvu`vqme9CQ}$?dc3gk+(Lvq^<lvz395OQ(H@vYq_<r$K*e_+'
        '1)VeKU#Y1PfbksP_bJ*-ptG;$+f0XZIotS6C3FHqEdvP)M7JkyjX2^uZ=?O3y_Cjd{^zc{iLHl#)X|nw7Tdt4c;|wB=#'
        '`Yzwj#6H#8LcX<}$#oA<c@)at_WGS)_MNpP#4ulyQMT2EEI`-fBWB;n})4Or+(x=|lfcm4+crd)`P5nt;JKG74^2k~tV'
        'b+LnuRD3Hf<?|vG(IGEcVj=Bu+<yN&NSUTHAr0+k8L!vo114ndBk^v^GYR9H0-@UZj+iv0+@r&Mz?gDjgIRyn;iro$Q#'
        'Sh16JE%fBbG|#KtD}C``87*xNbrc1J{W+D;UKZNCkgZFOuaHx!x&Hj{AT=y!{u)iM$)4S!-b4BQlfRMz=eMKAeWfXQUN'
        'oGa7{XA%Y3-2^*ZcCrt7B@ft|uF~b4>&h!gzcJ`z@m9sz6g6tG8m4WRyA}L_8+I?<NZb@}KQD1xy#2hyhmX%$wb?TFBx'
        '*=(`IQs;R^iQaM*lYoZ=dt&4=J3<-l;zx_ol<q)ud>^@!0QY|7Te~<7&yXBxWmlq217e0lBY6Im86T2-3umdtFQ<7RQm'
        'mz_xn&Ff~nz8}l_ej<YGEgHvfyDF*1K(zvocV$(=gFK`B--LZXAOx^6;kPeP@Blg*f!LEVET&d7GPSDqw^l4;lvM<<N!'
        '8WDWxzO%R-^Y>u#C7W@pyGVLvFwaXu2Ho1{M)5PlEkK4s~HnI|BNF?LfpAmt6I){2`sc=9RaLgVdhKleX>l>B3VX72y*'
        '8oe=zil?4k%p%`)zZzc(0@XQ|yaeoB1FWXhsF1$`wYl31L_=2|_N-4{?l)`vuA%Klt?d;&JOde_7KfA{oNSu759hAP<V'
        '-81m;vfpK43RELo5IFhs$bL!ny?xX^K5jiH&Z{;DwYeRyulaYE#Fn_V=Tj!(B#+5+T1}uasLT(ew$VE2kB8UONv>)rF*'
        '~%~tZV|#u}uw}Gwc!fLW;lbi@(9?wNxn?agXge)x6aGTFSo!Ds@X&y-BZjetofPLSz!$E3R!nfx~sY(zkDa`Zr%!_;C'
    ),
    'horizons_responses/501.json': (
        'c-q}q`)}Gx7XE$ziX-+)OSWMAz`UeNOTf(~n}i6{s;N+`!JdFyGvn(A39Z_{eZR5It4-S8yNy;_CkkYI=JR=e=Zrs9Vx'
        'DASTIp5(`D?G4pb1|G3HN(+$zn3h8kxFj(BU<bL=CE*XHk&y_=Fz4Y~7d%K)U^@b8#`6I&}T}jXN6jFX(zQzIG<lk>mC'
        'tK$n~eikTl|2~|I=wwTY!=$MAq>>hv)xk!R^L)8U&tG9LQ1X7k}n;m*qCtcI^mI6GxR5)*~M)KA?(C|6gUAwDw4cjiIn'
        '{>wIil=elQ9qn>Un(hGYgtqRnhNhvT(7D|O+WI=bE+F!tMipF#*@?0l&UPHb5qyxAmWkqmdfF}UO#67o9vU^JuY7b^%Z'
        '+BV`BF~QX`go=?gVYvj*vdXN}`|kg|{>9tYA_D__Xa+HLX`kmGq=C|lvd8u9I>FNG`G<^j+|rYsGl*ke5>cO$%IEQQPx'
        'g*Fmi7>Hb|MgdXP=ZljP&1%~-@yoMQ{rqxJCtC6qOiYl~{p-=Ym##CR7jb}8^T;sp+cWi^WvNPN(KSn$&jqW|OSfORsz'
        'JZYIQS?<@&wvVS-jvW&85E~!B)Jd>aU8@dbIF9B{GXW2)@rEt7X4~Z42&yo{0fs&*MWVSB9u^cax-iMW-y@c!fx{OyC{'
        'V&}lY}9Yh@!$V-UR@$iNQ&ehbJJc0FY%HovLU{&U7kNVnB+n0!r@R&Va@2LV(l`tKis$DXozp#r(u<YZuEMWD>9ZVe5>'
        'U4DJ)GtQv^a)HXqq5-A=P6jIr^=_c`}0tMoq8xmUTw7tmKI<7VX8P`A7*cZ;`CALe-3bXzfm}~;m2b*#m+(DmTD$^ej5'
        'nxpUlKKOQS5MOay6C-2V4v-NiN*a^WMpR<J8yzYOlVPv=<}Fwr=R`2t15#10|dM7;F-nKQn0rjyZtJcOSo5TgWi#FL%$'
        't&CToP9<$pHIm3k&=4`<)0&4;5ge48@LL{p;c>c+k*yGRKv|J;v%KB%?i0lH(7ESBWLNEQW#^h9Ork1opVS^M<=2m_-#'
        'oJZ=Hc~MkKnv|1n1S8+Anv?|KOU5-+pt)&P<q1+pwE<UhDZ)`vD=qEw<Kece>q{W$K-dZdiu%Oz&X5saajiuv=}zGTWA'
        '}m+Puo8y(vM;bN2BZ8ovq&etuo+iscNrq$9d(`;eg0FJ4(TkUqoXm;$T*|9oyx!%&OmSMHJwxJtl)6iQEw5uso9A(P?L'
        'sSS|4TPG{L%Xh{2C(4<Jtgoka!eI>S7#MP%oW1iGkwRS<q656`tMjmG5;guXk5NV(`5i=@T5oskzqI?Ps-R=qX{p%0D3'
        '#5gS9F=FpZ>i$pH{zcEPl(=pc$E#++PwCcq7hJg~?I0>@z3PALGl;M*~sc(T5d>p(2%E=ZR-Xp(o-B=4v*G2ge;In;*s'
        'NdPv?1#^*qB(#XxS`D;!JPb7&rAk>P0P^M$cmmsJV$Hyn^H8mR^O$2pU}rv&C5quzQhn75Ps5iKXSe~Im?CV&q2P5m38'
        'GSPaz~VKxY1W5-}bAbRH$^M4&;Lv44y#?5HDA^$pKd{VNhI7j#?gRO#9B&us<R9#+^Esg(^iW@Qzx9iYfD82dv9H<xS|'
        'h6Y&-M6T4Ne><`JXJ7#_CrF8>iW;H;(#O8!pymOF(j0Nr5OzA5v=iCJ04v<txgdLDgTbP+Rz$x0*UXKE%Mt92qI>Ik3O'
        'C>sy%Gz*4{61Aa@>PE-be@Ubvs8y<zKrrth2N%KjQMmr&=8&no(B9Z;kQ|+@MZ$f@s=vxknbtXQk9ZFM9X*YjXm%zOkt'
        'jvsW3x7Pa<qdgt$VnvJSR!ljYH&NSZwE31<mXNuxf^Dm(bP6yXMCc^p4gf^5x#u*lQfB8t&+ljM5xH8Lm3L!=%Gr>syM'
        'a5Ex`0?TuB;=FJs&eg!77nA;_L;b5E4aVciaCC)ZlUwA@u7e{z@={2dQo=u|&io)%NaG-LyxiNj{k+50Zzu|xz$BZ82B'
        'FLSvGYcLbNj4s9`RM<yppLJ(EBgjEt2yv0Oz2xQ7xUO)xklw*?|MRqOcOW!)QAiOkV7j*y^NCdHHOkZWoJh_KPS^Rf&P'
        '8%5TeNJB)4S`a#US@&s3XrZ}{If`E#If1@@O+$MpL%J@izkJ((3iMv_NC2|D^cO+zQ>+F2k$-fktJY*ZX%2sn8*S^E_T'
        'ZLYiA9YWzkfVyLq1tY^Tf-ihq2|)<j+^r1=Xbm*KYo74tJe={wVg5#b~F&!@4OD79pKGFO8+;2ZyvJgF9FU(|J0dG`qR'
        '<)$}J0UGI0j^|9O=6?@RKLyhKlE$-vxK<AP$mvIWJ&5c|07NGyuN01aE=44`V3mN(`b(ll+GL`SF6GE)+;o6Mrx?x;;;'
        'QNO?$g!adGx9qwKquIf+Zp=QYZP05Nqp#HH94F~(bowkzRIo4DTtYV)Z;DO(v;6=^`>tW=>dh0*`CHA-xZp98R-J!)v`'
        'o_|=`|Wj;%o1tP!rg$E#$gU2w#E=6<LQM>+cBj73AJ2A#Iti!qNqW@q*ta^qsxS(isgUc(DCtf;M@UsafNvwy&7TSa<+'
        '1kU}7c<#}u#%R7ZwUO&b|pmVUlH|`&Ld)B`m9sYZOS7%XhjOj~nhkKyl@rAsH34T3P34xP84+SFqwSI(w+kR*}ud5g|='
        'BmAZ&%WC<Qj0r%-sL;A^gewEHSuCJs^o`W+oHOI$>@6O7EmLB-Vv+GN(JB?)6`Hq!yK^)MDVY}?N4xet<)+>u)y@3#k|'
        't{R4HBpReF`HzT0n{UtjEt5RruRn#Zc1AYo``<@4vi{RclqKsN'
    ),
    'horizons_responses/502.json': (
        'c-q}qZExC27XH4!;)uP{k}Vk9ydzaw0&XtZBt$l?nhLcV><PFvGroQyp;i0a_Ziz5(vr6KZljgfjfxqcd3;`<bB0fq*k'
        '1~kq!F(SK2>6wMlS9uS3_smIKRH2-(}=~lp?0#^`ug(Y<Lv=Qb5Ac%*y9lCE{@!B>4W%Uwh33*?i;2+#Ap(i^wo*Wa_3'
        't`^!or88T{6^*jyzghwaz*wxm}xd5ayoLLtalbJ==zu!2M(eQ$<?di2;&nA{LfB;=`CMaT_pT<=Eu--vFC!^ibwH|Jt)'
        'k)WyYH`d(>?d2QF3DZLtv64eQ&ZE8W-g-ZZ3TFC2}vNmZ8qY!W~m}XVUE@{Ok*eAqBAbnJc)dlhQWe+5>mR>>C&@CCW4'
        'nL#6NSrsv0%@&@a!aZfGszD{oBg)5(mgETMB#*YPUip>$Wu<+@%!X9AnrCz*pBzV_>D_FhKB?)|t%EceqF>U8lgT|ao)'
        'G+Oux3n=7~FFh=LfrHv@@)VHex?Ct@;ldj6a?_X08~t7xYFj2OLDC%pJtt=?+*KrnOk;&M5pLj%Os+;gJnr%3NrBetAo'
        '{;NKh?iq4r+xfzJ`%8(i#=_?xkbd^dj<+Yc3fE{syK#Xm(UBbm*GJ%;SR9=%q8voz*BS_6f9`v1rK?T1an8g01;rSA$g'
        ')*wO0ylrzeJ-lt)+(|!lrmfZV17bC=;M~6_33{dCJHct4OPFb{dbCGJ1za`YzYPF0KqK*>e1;pued_yDaYG&C_V7-&DD'
        '51n(7r8p1p*Gg`C88rd=0Mj6s(@4>%*Ll`mkjAI?BXFT`?xC$SUqt@wuM@qO)jna#l)FCfr&*_mRx!~0SygQE!N8ajs@'
        '7N2U29!R=Z$HelrXb#R>Z`yIT~ehg$!0faCkE!l{ivK7>>J?B{N&ro!X5zTn=;Tujp>OcP3lpTzm&e_z%eY-0fz9<pl<'
        'yR!95|DJnvo(4V>jkAa^Q8Y}H2+20&h2PJt>7_NZCnItZejY=NVh|FKOX*t~twEhi+N5eIk&&PwV#1>h52PYEC};Cq9&'
        'zDvx{Z*n5Vk;Bp>ngl-SO@d#Pra)=VN47?Qo@Z%@`(86^~D9$6LwkN7ip1S$}hU{naBluO7j9^``dAo$^1p=Hj>CoT)V'
        'zW~*(qTkWjYv#a(4LV#P^TEEk8_B!2Wv)k=AJBIa4?_s^AHG93L-s~G4quXtn#ky+NrqS%T)nBt~^woM7>q_2io4syRH'
        'w?q<w=KL4>un86>D|7m_sy<uc00v-PwTXM?Y`dZbvr!+_gFV;$`nhP^8XMOOjL?cvw5iOI%)zNZ_!hH7emKPad&lIQN&'
        'y!%ssPrJY1cS%&Y&7#T4;BQjW&uX*65;U<Ox;#1|=s6LO`DJT;o|ybGYWL)zb{!UNMtN>&^I0cID>yNV7%^i;5%lAa52'
        '10xqK@`1oH7`GGh!7aFZNGGnWujR%UOS<!uRR$Vo9W~B6>Rc@LEp-94p?&Ow4Ku+^<R39DBeqc!?HvySjV6gwRtbQ-c?'
        'h1s_PN+FaOEOUtKYolp&_s{o5*6taBHb<wcOM2B}FM7z$T^$TX86O9ZrI%6r7w1#T;(*)X=xPRg?;q9;gF(KLUfN&;rE'
        'E)nl^2)hiej6|<w3MH=(Ibu}K^<lHzj>oQj*Zw2my7NKIwT-X8YQdfBsdX^%dVt-<{%9X=0P6j=*K6R72fq}p3BVJ;AL'
        'M$pBq#z?fWt%B{rDdEOBiufc3W-nxwP^=47Y8_byV~oK!_??*<wHmKg{6r^CsJ7(Y>D3|%155+Pr1%>QNBxcNao2f>s0'
        't_wevBbPDdKTbL4HnPh)<Y1`2O3@E&)i(hd2Zz${fM*-Nx+_ukk8&%zYux~U2?^m8S`7Kex{6f5dr7dKg)9P*^e;vRDr'
        'Bb787(!5f_*QE%yD9eZOQzghY%n$NBz0IQ-uC{TeC*L4*;w(h!rEtm`#Q`@XqA0K|M{VncWm{Jxi(c5nON)kAV;W7T_I'
        'PrIW0RBTPT9ec9$6_QOex_VRA+XO%B69XdAK~-xBaZc)^8{bn7|~Pg$AL^{84%%d$@boH?R1rabC#;K$GFiZinO|@WDB'
        '#Y*b6H)$HL6*y_OnZeCb1-C?wyjO-VCC3ZTgQ(iXPsK@!@oBbk+Q&pnxs`A^hS&6aBT+ffVTb$vl&lHE&PY_TM^KaCKg'
        '1aOTQW+o0;4zyEGI6%+g+#94=#GRO?3|qqJK0U1$z!&qt8~5KQSCcSzf<US@lki>8ab-C8mg7U-3Io+3^kYTcH9&nKfm'
        'Km@$vIJUcEl1)o#i>*wH{>PrmcRKnZwrOzHmy@Xaxs{u1C^3{NfF9?mAyE2k(x+qOp8_bkf$A55~5yg-j>#lYNG)0|@5'
        'q6J075c{a;NGuEk9}QdKjG$_o6b}|#(ll+CL=R4-MW)1HH<^aD{f}c)QNO?$g!adGr|7y0qt(N)ZpuEWZP05Rp|8~F94'
        'F~(bow+<zo^j#TS(|8qiw!vf3_dtXx}#sy^mF#^LLt^als=btvde>Xq6;kJZLoH*wfyJfhMqBTgpu%7rq1+DzXkh*548'
        '4YskG*LfR@>2ZalA;|0Hq={tK@g)<sT@L>DP7;W+_RkOxVZC^8yvfuz<B!xf_i}Tnbl6MNRxPFX>KxbfoZ`>dI^=x=OI'
        'sAHnS7)LB5Yv-xiF=^n!wY#26TEt$5&|cG9tcGGYyGIx?Y56?=XDi>#zM8%@7Z^ogle(W=Uui#OYW0nsIeQNQN=&>+78'
        'tj*^}#;lS54edPk%tD;0oqOjBd+40FWN7yiEvw?Dz@wetCI{{a!!Lp%'
    ),
    'horizons_responses/503.json': (
        'c-q}qZExC27XH4!;)uP{k}Vk9VBVxkOTf(~n}i6{s;N+`!JdFyGvn(Q5?ZyteV?(7AuUOJ@3vZL-Kd!HnaAh#IcNA(iF'
        'lj_Nu^);=g+<7f~I`q$K31FC5y-~Yh>!CLHp~BiS3$uoElU;PeVW9(Fq;DEWJ4wfOG~k`{H6ev+4Tx8)rNmT+sD&a&1p'
        '%W83LNfG#-`6fw_FW2$~w?*N~Z*=`z|iQ8v&GPI6b9B~o*$(E{1a@TL`&6DSN(rcMYMAvlPQh;Zd3g>OJ5x+GL)O$|7Z'
        'nvX#n`XC=?zHHP%Qa6T-=#sY;GTq(uC<y}0GbN#&s?vnMomBT$#bfkn%?`$7nAAfct%y0(7CDWcoFeXx+~>yU9X=rQ8z'
        'T}By*3$*M5D?-ph#Cy&u<z<zD(icvDBOVMF<{Nwn}27Es6|UwT;hLLJSpEb<hR?YdkjTj9YP@p9Lf%o#?jeW3PKCM@x#'
        'D8ZhSvlZ?tl0v4jLK_P=@I@w6BcG`1@#RT@X6hZ9i=UpK>fcWXwZj!(!^9X#J-8mfd+FFydJ*}^HJ1zne|=N$H#@2p+H'
        '}og=5fJl^wJsRu4>TlGV(u45&r`1W-MCrgcj1<l3;7z-`8LjC3d9xKE*PPTnN5T!)Duh2iun1`#cvz1fNHTP>u{x=gu}'
        'x_?k{xv~_clYLUSu)W~kNj1r=b666KM>11?6L;GrGPk({+PQs#u5`SGJYo7+%NZS{Qj_{a$UGJ+BQiU)ZovK|jq`$C>h'
        'p_D9t}bBp*cnc3RO@VfY1c2t&g>VMSVU#XrN<M{P+t{et^Dr@#eA~sffQM})h<|)-wc98vBEyg?iSVQq1gW%;OKs<aB8'
        'EE58)I)`?*`Hsqpx%FSvIy7n3vz(}YstCvpDx-<Nd<+gQMbhwNIzu5A6%zvmvEr-9Ez<1FG!6b%z4Lb45c;rBCpa%s<|'
        ';~}{SKaU|sG3bcLrSz?g)*w$MZBjLq$Vl)IG2zjM2U0N{l$-Kf9&zDvx{Z*n5VpZtp>ngl-7)Vki0Pqo&qv6v+Tlv+nh'
        '{K*DjuKIjyIFnkF4K3vi|1y`m0B9UOj^I>P_vZJLP|H&BbrOITL#>%$8+XEi0?_?5cf-5a1R|>$TgRuGKL+R=aC9P5YV'
        'N#d=F?b}ik|4XbORAvCRgUA1eosasaZ>NWMQp|`Q#!Fo?K%pSg)MjI_wZyGk<1{_oC>VRk&7_bbh+0!AfXY##vtJ!IGT'
        'Y6XTc6&|8n>A&MtxWlUhzceHMX1?CRCXOTfsMB4DZY!5W2U&fI<F{Vt`H`l**hMtPDtj}f5&2q_#Y`p<MK3`t$Z+pD@E'
        'dq6w?X0QbwMdO?ch~(Ay#HZ&cxdX(S~p4uAl|3+7!#2Vo>J=48@y0d8RAf<-<MI0oZ(LO!?!cMs{rmG!mU_+m+SezM9y'
        '<E*2`Sx23V#lEF3pf<FReXwCBn2G!&re(x7YNEa4L7>q%QOYU-kT(y(6WBf%8wRdi1Zwr0*E}=?c4i}4tQc-B)vcC$8o'
        's0`#RJ&H6k#h41+T+N5S4<HGp3lsjh-6$cDIUBq0$3&An!+D@Dy5rc)5B^Hn@5PgQ8+`)Urrp-nXwtgDE*T&dk2dRmod'
        '{`=CXrm@*f3z`E2`-h`f|h^N?}*sXHqU__`svp#W?x`Bbe>LXradqONK9i$*5L1mjMe5GZa8zbC4k_w4X0$H?!nTrFQy'
        'j|_}$YE-9xALJQ{KC>iq7$jC4YtJZ6XhdM^`~6txhUVIIwbRCm~|@rwXA&5r_-T^@Emy?@Y9&zrh&qn3%ti&sdPiWCoo'
        'G@O7;>h+r2mTz_T!gxo)b$4E<b*u*D(b3dM>#*u_m2XNNp#vbe{b#YiQM1~jjf@O3GIEz0s?{8S0D4fBIMPjB-mhO2Fy'
        '>B%?9oHz@SdMTW;MsdK+h$spy%h9R*!k*e!Lz`Yq2bVStu0}MROs1pp6%I~Lo;zg+M|xzXkT9i$cTk<#Q7V_lLFVCdf8'
        'X}A4qLyWFkk|cY!(`XF7rp}jqKs>UEjRotHyaH69A0|FFS3Li@*oxpt4ad-Bz<}XsuQk4si3ris=rc?RYqSu~%ZJlRD>'
        'RvyFP3FTU9?qBvD0`mQR!9h;RHyUg|ch`YrJuKG-IX#E5M6*2!tZ78@)0wI<0p$s0gxgZl~yIx4-3Xbkb$o|gR*|3w{<'
        'e5BTTe?cu3m(;;VEUaxuZxemE7!<T#nn))9PT!-2WF_bbhqQC`1tW1Z;Fo}-|_18F|Bq}=E05z0(<hrPXi_3%`v6_8^A'
        'ZmZ2C)pb1^uzr_;e~Jh^g;0-R3mVfH<X^8N>tY$PwxV_GpV_thk)7`JFa5i!I*DmoGi!@x(wRyaebnkL1A#g;Tp+a=M1'
        'Q)!VYG1yI}VXZuB(?rxSa0a3M@!cu9uEJ<_ajcuL4{96q8b#<UH9E&h`Wl@+4Pq7S3$~EZO-9>%)BbEf#L>QI7<vz@IO'
        'p#)JL7^!NLqFN?b9kr!nogP#IdKn4+BkLyS9{@MlO5_E>vV4fUKVo=4;5kQ$pG*SqFs+a^nTRi|L8ItHK!#C3vv?WsEj'
        '?ma19fhqkYoNLg?IFqA?dh{btq5y?A+SX|%7L!dLTzc=oW{eCvM9v^-^z^k*+e~9Txx5PbA@Zp8LhY4OiPziyPKMw>V{'
        'k4A7?sTkU+j(8Zps`Tx^(p&qlTa;|`n=0_XvuwY3^jHmG^+T!UfZEM!|C{X=HyUgf!-0R$w~#_9MjZDJHs5Y^o9Sg!|l'
        'J|^jfJ^Vt<M0IgNOw|EZGy2vq4;t_IGaaejTVFG55T(i<MBdV++ZnU&9<|Mnlh8bm7'
    ),
    'horizons_responses/504.json': (
        'c-q}q`)}IF7XJPI6-Vq!m)sg-^9HHXCE#YsO+tie)l{g}U{AoUnelpT5?Xct_Wi~-ua-V`Z>uX^H)_cE%s1!xoiltW#a'
        'yLfQtFld^<$rzpb1|Giu*mfW--|{gKAdIru{QuVHl`HQkBY=X%r+pKBLo5(`w8FAl?4dxw;xn9lHJP&K(W<S9CiW-#U}'
        '&$Z>lRpli+q#mo;<Mdf#^0`Mu-8n$KD=}Cobvss`Hxllo}q4I*f)$2<A>?vM$>J2SrnU+42=;B)AyslT(>)Kwur_{FFU'
        '9)x|-EGqamn)vcfk*vt&V30n%e326h}1ORUwK}XZNobB$y2J>rq%q!7vstKXi8<4&}GfCa1ilGdQ0ta%c@*5flbY`%sn'
        'n&1(g+hD`R4hfij3?UiyP<qtmGykl!CRj^{zbLW+1CNFNK3YMHHW7DHd7IiAObwijMBh;KLkk@=(DXdK!ykqJuzDRzKQ'
        '$=wKV8A~BkrO`&h3j>h}859teeZDx$(O?M8#1BtV{qKi^I?<A^V4*@@_ismUp1aP3p2Y#u%_G~!Pp@Y6>TO*PExKij`C'
        'KrAp1b|rQ&sv+#=(0j)KAcE%Hjo2XfFK?3AW<BeHoTfWhV;ogOX|NLGW!F)mzOsux-Kpk25hq?0I|$<;oDH?rv1VS9H$'
        'ejhBm*izMDb4V^~A-a%AQg}i_`9}n+n;M`1|$xpD}O<0^z60C|`?NQ$xn)^Dj5T07kvU<9TbTLea=X#fn=x^-e5iEPZE'
        'elvZat9L!1v?#GJC&=EJN*eJ7ExJn>GK3k)YHXi?EX8!G9R2uC`DFn#uZEQ5B)IF#IO&uw?T3GsP(@FIDFh_9Ao(Y7*1'
        '1kkh`Uv3ZLHxg8OGPF;0^xO(+#XqVm`Oxvsd_#zHQ9WY-FIW$V|$Blqbt4Fe{s7cpO;Xqea`B%6pAe!p<W*Uoe@8jy$Z'
        'a|JO{U?Z+}()Ti6fj_l$jmnWkMuLWj37^(Hl$zk6+=Sorm<x~7eT-~{umj49w43GqmVAFgOb?xVIYf3DblgXC*9>72mG'
        'Sz_INeWPeqsIY3+t~=ufO;L&WkVLym)2&aHsqao|*XdS9k2pM6J=Zn~i2x>)B&`gAm}BrrB+GYK?BU-R#urcB|z)u{v0'
        '9m>5jzomQ*Swk@mKtmW&vW7~BbCt00tz20cqSa0X+-FCfcce~wsx7DdzShs;=o3$2ZoSNO~G+XU@w^^*W&04Jmbcl93c'
        'E_@uid8eTDULSf{~;=v3^bu;L(#75=pk&lK~D)hOdM0q-Q`(H6LX0${7m2QXn965ul@(7DCWPX9F5C2X}S!+44xE8AW{'
        'q`<VhL(dNkpA7eH@^bg<Ti2d0sfEI9x|%q|#tH628;#FUds&jh%Ekp~ueN8lJt+zAEX7JNFU6HiuFavg{TJp{=z165f^'
        'Rar-!iTS>z&Y?E6R{_{C6U;>Zsb~?iwH|68co>>AO0=?C0OZXh@C3Hc#F~LC=b>Kx?3iOiU}rXwDa~*zsXv;zr{PPAQ@'
        'nspOcS=|Q1CjO1W_qCxg$~>ZuIrUxBaLo6)GL61Nk5ZgQw5}#LM+-a=_I~7!((SqnSk-BfoPq>`%zObEnRAu1ektyrUM'
        'OW6C_(0qasvdlP!@M10Nu#O}2#`$Mu(l$EiURBX)F<pA*#n=@kZ&OsV77PM<Kg|Ezva}~lJAgPcDJD?_QVP@h0CvR7KJ'
        '#rX>9+m-ggkM;iNOU5dwc&>NW1@ZJ>;9DMJQKUKbcbZVjIvIJpGGsE_33<IB0MKf1AeObeHv=KnZP;TQm5Ne&wp`NDcK'
        '=rwtH{vfoEX~^So4t8Txq=VN(&}3dM>#*v3s3*M~f5vbZbG6jI5gKFvxy_=*(a24#61KV5=s&4Mt`)B8M%(Q>0QJ^31$'
        'qp}d`L*bMaiUV#&L{VT_j!v9s&cwMHIP`4Nzjmm9Go-<IJQ<E|aCdU^+}U+-q(@c?3DZjW2i2L~rgCZAV~&@5`?jBT*v'
        'cJ6ArqKnv(O-PnLl>k$X;&G`s|2L8t08n05s}9Z?{O!!vLIv%0{(x8ugBCHX0o`z{?9u(E~=?(O~jyuf$d-ebvim8~r+'
        '8e6?Rhaq3D8JY9ZUHrrurGuIDd?iClf@)OOWl`{lXDE^t+P;i?BLTck98Ggy;f=t}aYA%s0xV<AGds}B`!%p@g&*UN7&'
        '`r9U^Vs+b({B}eS^TPaa)lh#Tn*KB!`&M8zzjW?Zg<=jzrKIRtK!%9?|AX@lvdj*^I%66fj#@mw*x!CyHiU4H-N8B+4Q'
        '#nXQF@ZOeX#5Xnf-q1vr^FgY54t%KPt3vXQ(%SF~hc?wfH=F<#MvVq%DWTy!KBMPY!3t#JlWHBE{a^9`A%xlN*@TWOIg'
        '3hXA+$k<)AX)G#NxP#FC`tBB8S7S6VInkKC)7zleFh*Z7=n^;STXgy~R65vKY%Zajj5qnF{oQ_mt9{qDtu9t^&);fx!3'
        'B?zwEF(rqh*prs#mQl<(qG#&=lBiF66qJ3txi^HCgM+`d5Vc3UY6>khx4&Vc~+@c)=eOeP!>ma7I-N9&CTE&?YZZJ!^c'
        '|_7xK;3l9JWQV0aGxR1?a`JfSt=i7J)bO!cI_3_kKX#LyK;hzV16&3}@n7;IOxCaUzKgfHS;8#MO5V-mCP$1Hu>PM}1y'
        'LoCmujm+5=eoUq&A$62(u+HN-efz><S{vgs=OGDN`2F7TU2*28Qo6Z9BL%cJ7PUq=>S|}ni`rHm?IW}2>yMz{U_XBOGZ'
        'fr3rx>x%uBrwrTj~vQm=H=cl*`L+pB#MB9f3^^H|ptByg)Kef;>3KLK=6MBe'
    ),
    'horizons_responses/599.json': (
        'c-q}qYmeGU7X7}z;))$<VH%8|fRQ3C0Vkm+{Sc7sbc7NayBa*P%Z|(LZZewv?R&~L#>{jcvy*70b)yECZ=JgDhktFQOy'
        'ptK8n=G@w%3}|g53pz`D2<SX%Ld8cS%=ujZUxgJP9(E(q}KrwgHIG^^2S3d^&kav&m{g?X)~X;#$3Pm-h^{GX@!5xI)k'
        'aY3f^jK<)S2P66|Tw2@+uG`j&kV_XE;p4!{K7riw)1(jmx1D(!#q^PQDNI>U9?q&+5t{>!r+8S-#v;)$iX4?8$&!qQJ1'
        '$Z5YZdwz*j}Au<1|!Qn>uIWldmV=gT`(6~Y7m0Rwl(dnH#qY5EOfJs@qlle3VA}Rq7KZ_P=Y;Yam2DT@Msclm>(ZWEd5'
        'lEi`aX=CofJJMN&iU3$K6CDZuoBCb5=*4=H1any@s8eQM9=b5PhjvaE=7TN!E^32IWNZpL5>*YArGOI5X@HL?mrNEt<;'
        '65ri-X_tzEw}0D;ty@P!6mnchHM}+Y;;r6kh^pz(-M}(5#a7i~4U}3>1l!1M?s!7dWSXK64ZX6NLfh26>(UksMh7b0RE'
        'GA6UaqA%D$1lmN%}}J%)(%SP@uCd53<~6^t!EeRY}pa6;o{zDAbOVB!*7~F^4*Ox-wKx4!hcf!G~P>TozNDZi1{7lMF>'
        'O$Y<Ni4lHGESP@jlfG#v;G|=pkuB#^Pi9Stf8iuY|Bb)r%4!#?Ndx~Po+R=?hhNj!5Jh<;uMOk8rgfYJh*X|3PY{28}!'
        'r>-a6hqpKMTt_!f@E%Bo%JmG=_sosJU3xYph{NDR;-3j3e<OL?Cn@P@K~q6NNV#FG&nfX;ENy({~>_7gXA*Q6aqbhu{6'
        'aOu4`y$$HGzvlcfGxie4zc@YiX~MdtF1+W+cDO^>vi+?dT9ODmJlLlET=U574bnVaruzG#3zk;8fiZp`M*pa2N?Ujg{$'
        'sa*bjb5IAGk6;QxeVSa)-@RHo3wo9Y$jBbt9G|hSjtxU5_W@nI!u1(<yYy-~DTVFRi#QEF!b;zPyOo=6Sw@@K-xGHuHm'
        '(a*8^x&eh+F+C;ym?0_)DG`1M3}R+cN*RHJ>sr_cfqO|61+^B8Z;CzFtYvRy(IqGsiTw8Uh&)iME7zdNsSDsdKq<7T-b'
        'oC7dp!EQnYs8)~>RQ(y^IEy}D4^XOw$#Ybj)l~%K-a#xI~{qwt60?9sBo3Lv(Urra!%AwW#!s)%7FIV3|#L6mL7W*ti='
        '^V>c*scFPW?-im#=MO@+3CJ?v+~Cz%w*|4n%Ucj0rydi{~X}#VJ~sIvyZ26vX2N#wX}2Yv)h0(zq967d6wiE<)}xZeEi'
        'czZ;5Sg$hZ&hiXd09ei1yNLpsmHz~%ktDcd4wWSXlGvVFoTy+3!ZE}Ye3J|z$4XCjcLJ4107HT7+rMs8M6>(oA!IdZvA'
        'cPxxOR5dWSV7Exj++%c`!dpS?cwvx8HOIGfE*(Nqzk^Lr`pOx+tJ_?uRWmF46+G^AAFmKUe`5XS6YFmtUw{1xoY$YgdH'
        'tsQ&6V;$xYqoKAC_0nn(L;eS*BIQdU18XkPx62OR<NhjV^dNvb4d-u$(h>gmqIfY;80!RdX;L7}jCErzw_ZBO}`*%R<{'
        'X)UZCp`cU?YmN^`vdYBd(WvoklP0=)TMz%g2ssqb5Oss3gx}gqL-7wVAz!(~u>43Yg6vdIE{6AO)O_ofk>!QUuR2?}r%'
        '=V}$frl1yC3AOs-I9s9g(i?z?^v?yP+Ug;y(=hXA99Amg`R7*3y>MSm}ddcV+=7~9H)N3Wq1`;0JR;|!JQ1eOm@534(%'
        'GlL=#|clj$HyV>GM<^_n9$xa1*=yeH%sOr{wH$SwGFnohj97sYpSBDxQ<T>)B77^0}CYrZ*_)D74M_X16FNm!7ed6eD0'
        '?7{C@h~9smNoFMhk~d3`C$N3Z?_A`{O(<9YaLlP7OwNZ$g+gYyvcpzNO+%NI=6C>^T$!+C4lQRUkj9+Ra!!IljlOK&4?'
        'kr}1xqLFfIdi(!E<nd#LMJka*(Tc5D24~TOA8aV@7r^XOjgjZ<Z_PqGY8k1>Q-CkT!Ka$N}kcPihl<)+D~n{^Z_DRZeE'
        '4StGr7<z+n$!(BUoz4*REZdxlyLZ+PRGE?bFDRQoWxdS*A9H9oX=m4|k4V<!E9r-9>x^%w_z$5hH=2?tNB)t|R4SUF>j'
        '(l04N}kueK1)_e*N>B;QsHBkuL?AJI#pnvM@|ENF4%1zO1w44Io?jX8~i<kSTa(ILzH6oQP_rNA&TpHxioWFOx$qi1a<'
        '{uRU91bR*YIetj02Fcfni%S5jy~>sAfli+Q+5Sf1KXhM;?g!LIbv+tP~3ZZ8Tx*&RGb6ef~~LMf4)CjuE92(ZFO7tS+h'
        ';apA~dbXHcI5fGO(e&zSF`HjbR?f2Yow|a<J&I7kXapwwMs%_S^IJ(xv^ZTJAIpAGVS6`}$mwQWng*sT^igZ0cz8JL4@'
        'dm2a9+k4faa4|m=oiAx<<5&Ok<=era6KFyfUx^-J`XgPZ!UQOdNQ^+$M_NMm{bV-y9baoH7yvPln$io7ETx&-H_pdD4;'
        ')qJ1WFXs-i<a>4$<HW)lO0gt8dNgRGk<|>&i_t7SXuV7GxLyiy1E}EV4ZCc^UGj~syd9-0^_cNLPz|hatSI>(h_^8a)V'
        '6ATM?jR4ukbUW4$4&M1^*i2FUthoD_0NxSb?7o1JNhte=QHzu4S4ey(|-l<&0{kCSAc6idFm_{lhyp{a#;o7V&P1S`@+'
        'h{mwZJ_UZD%xxyam?S7nOvsuGlv3)`nvMRJoQ3{bEo&J?WXS@mGECq+>XPINMrR-Ph|-Qqmy)}uCE@!m_!AaoqxmsQm*'
        '-iC}Y)?K;p<u>p&OHo(4bdE{-8kIf|g*5g{cN2rRINg_<j<fv~qrI(Zs(d?#Isd@fbH-T;r<L>Xn08r~h;hF!gs=RPgb'
        'K%YWgFl1OX3UULYb^XB<s%*vj}wWB$2YqqOejyDLiNQf<Ci%S1F?}2^-sA36#m_x$HH*YJ24J+zlH5)0lG@v6{y=X?!n'
        '^ug1TO2SXQNfA2p$_8x3<J#XGN@Oo|%oMQU1SK~GqJiXxe5W(+-(jhSUvyj8mzvqtz!=d%qcGi<N=x=0s{hWNaSt1u}e'
        '%=*3l<XmU3{`k33YGYx)()u4>0*ApT9#0Aj@psR&Pp2K9NpARd5%6}8}Q(t&F$Y|dTn)EBG{sP&QsPJ|Jo{F0=34i%gJ'
        ')mKfiu?3_@5E)OReE@dOG@(ObX$_P754G0_ki'
    ),
    'horizons_responses/6.json': (
        'c-q}qYj4}i5&hm@F;Fj1yH}(h*30@-MPgjJwq;045E}x56}h&yp>|pBQnnK0zxV8tdL_1#-o_|Uny{$h?Cd<x%<4-?i+'
        'jmTmhw{fOG&FN4e?aE>P>o;^Xm)xyGq4pB{lV~hoy39#ZxVm1V_!Um%f%uDc4zS@cpm9_L@l=^Oev%>QXOBMNGANnd;S'
        'gjW*ZBsx9daOV=TnhNtwx)q+6WgSBK!5we&PC8X(s<Q-n1Oc$JD6*2=$N!^jb_k0IW-FZu<^@dugpx4^)rSBFxxy0rwG'
        'xV?!;Q|5+HYOtyMw4cS$FVS6Q_5E=UU8o$oKx%cl<rizVb8bpXY!Z3*8cr+p+U0XOP&f%6`L#{-%Wxsy-fuTcu2Jx?ry'
        '!>J!#n>w&<E^7IDeS^lsA2LsZ!&+bd`{W$8UPG*{7@kOI8>MEV@Hj`uR=OI{3J8U&3-?dweTbFO_6DrN|mi~fP2>hVh='
        'JdM~FBHoM!H`EWVros3XtezN_8Zu(ZbDL00{=i2Bs#WitNw12q)VtLxZXdKNO$Tr6DwWV5Sj7`q_PJPuRfFNAKMtk=O^'
        '26(cQKqyU%|v8D)(GP+=vj{LaFlh-xE;qCGcV;k0O45T)to?f9S>L=+p9e7v^vs3mK&%{Lcgq9@kb*dGPsAT*@LLa<?3'
        '1GU9ha^5}RbN0~{06q&TZ;9mdZ(wkrzi@A)DT}#;I=$GP=M|7UWg2~ER%I{GuOl~EZb;1k3p9Q1KU^*W5DMa|W1{-Mu('
        '9v6Nz|4{v$6cqRL?I(B*ja>HabTY?YbZD7cRb}X<aC!JTfrQJu}G|&0f6T=A^hqq#B|@e=L2L{d7rX%%>X9R5ndmcp9c'
        'L8&(Lq4q2E4DfB%e}_s__Ae_Q_LPWc~PGx^(ZlTk2}^+vPSY&2c1yQ};IK!96L{bu{5)^6Clanh(agWsziNAJ`dC!JcS'
        'c6xH!sJ2@<-D~>ITBly?G+XUPvr+AIKyQQI_8awjyL#HFx2iShQ3Kt|Z~5)|3D{1Xty8RQZ|F6@-Kln3jVj3PR<qLzpk'
        '3LT5?E9IAEJUe#saEs;<W8L0II#=W@@qfXjZboTq2AV(~mq^9Fxkc|AE=b<6jv^<BIIqB7h8`l19i(Wtu{z(nv^KUakw'
        'Er-NIpY~cZEl$(809%Dknh-Tp+NmT-rv)nTYY+w`uMLrQQ1{0zo0c^q3A)JKDTdI|i_w*pl!U@%`qvrF}OwM;Lbq=+my'
        '%s=2$LLu8qUk<mE1(rUV5IVCXsoi90pQIO-~^V><ca|+=dq=Jx6Pp;u+z<bZp2$E`{?JMhA%12@B%h53)mJzf$MM*Se3'
        '*yI3&&C#)zyhibpr}=|gqEFH#_Q1}y-*+`gs&SiOKjsWPnC7Lo4vE`qB;Z%mV$$uzjkRmodHc+etjOj!s!U|kkkZ$i&4'
        'OJvcX*qwD{Z$PzXr|ykH<JFooc_a`oxjrVAZXIMrVmR8ineB)>aDp(9BdL%GTR~0Qh?&VfIeEL<>5+>m=aaGZ3(Jf`C$'
        'd=^uZcez>!Zkx!BO6^wtLwQ$s(2HW4WY8(}7Qo-t>KPv-h{VL4KzBT^3t;Gl_k|g-ti)yMbA@Qrsr_<i0a@&$BRvg<)p'
        'H4E;idu;~PGg<?e=Y~rTUxiFBJCyk4{=1e1%eCpAxv=#3u8Lv^6hw-x|$W~0md7j?oQA`$V?eyd;WR7+rvYWywOB4s(j'
        'EJJZT#k-|x4}5L>Id|8+`9~@cQv5?Xfz%SuX@v9lIPC0gCjj$DHvvzi1w<JC(0gM@;*F1BzJdh-*s5;hLV^`OtLOC2%Y'
        'oC)*J5SX0PwI_@;4QDFZ>n-n({-)I1iz98@-{rDI!$-)MB;fG{sCO%E7thyC%}oe~?J*rU*Hwz02s;_Z%z;<S}0LR)?t'
        'G~3G9WNsu<9@<F4h@;;vhI+>csMP#BwV~i938b>dCn|o<<^oJ6>*ZV_S2&YM$nM73ZrE`Tc_t6ony#|toTud%kba}khv'
        'LHv)e<>su^Osvhr1Q*ff;r#-K@ANK7M}1ZSnE*E8c&2N~_J3xwoQ%z#hMFgx?Chc}nU3M&RvJHvJ)iGue9+jK{s{aC9{'
        '(3UE9Q`tG}n@)=i4?t<t>@<O_%1p{(ljdF+yix!j;L+sO{Be5ij1sb-M(}${=DPGLi<oo_6i4IPsMW$$=o63^%?)RLL^'
        'e%7)q1~~4QgmG_qtU^!Zp1#>WzcJoqOX+c94F{&bowl|KLXJOn=9z1(sjOQcc$;-NPk+ZRZl_1`F^9>8J9do(%SQHmln'
        'n(x?8De9r^!EVqappf3H@RocR)1Xu&!LSiiu`m*D$onf!%W#)S)V<0XI4^upRj;f#u9+*|%mqfMS=cGmc*<x3_r7Vin@'
        'D=87g;ygA_)q~#sJoRIF2(%OS=gQ-EV1ui7J>37gC(mPvIFuQwa4UCD!NUuA4-+CUwh4igKaV9M{jGk~YPXwDE$5z%L1'
        'k{+>r3|CnZy#e`h0XNeDi3YlB&ZLjY|K}Ya6MP{&;vjo#dj161^j}la&p?Ii{(Be}*~YUP$q`{pGK4dM$nZ)4u_}N(DO'
    ),
    'horizons_responses/7.json': (
        'c-q}qZFAbn75?5|afaTR+Pz4C0Q2&x1QZw7HXejCafX@9BCX9fVpr9!ut_HWz0XSGEpeRmHkr;;@dU9t`|Npr&Jmv~T0'
        'BT*vXoc)pDJ2qX^6YZ^&lA3E^aRA?<y4^mDDu28CR;6HBYrr5)uv9t9-6jQm(Vu;QL>H?lqS*<!hmN)Tcp`ikKQ+mAty'
        'wpzU>=GMQ<5#nMg4rQs>PaCHEPztKjrl?Yi(i4xNEvE&?ISeY$3#VTY5mXf+BgYU%&j=FbNOzZ7xse;~U!&h#;F~=pgP'
        '?@m@J}yPL+{!T-kuZ>FhR3lmTvN)|DqeG!0?w(^>(RYRx8lW_?p*$K-`ama9n?>je8p3tsb;g~{cYe+>2)e-#6xN{@Yn'
        'b1{btuj@r-VmW)YXHO1HtFh*52qZNEUf8A~6yp@oVzgdE`gXY%Kyb9#_6pNeYe)5veN8lUHKSV$c}1S)1J1$p?7fa<3&'
        'K{y(*FCkt{Mt3yyuV?=B7g!w_mKri*#S5EIOzy}<1nPC?f=Q>2uz3A?9e*y?>NFd@vb$75e_$6+VA;oV6LyWp!Eox&e4'
        '34~eCKi;%zlB1WmF!xintLWj)hXy-G9$;!6)B|l{|^~!)f)Bnc`*;o0AW#(|wr3O)O-Tits-J96fC;PIdJ07%pXz5QSS'
        '#G8yrEA$fE<my^sSpo&adV#pu=<H`xJjm2C>$gUOa%Ga;N6OZU3iv^Rl^OQfJSeV=)m`%b<zn}Y)D}Oc}4=F_WxrP{N1'
        'JcnuY0%7ynOxeVlSCmSE!$a!T62(}FdHa0<@Y@0GURlhB3mKshp|Yko56q=HX+>lFNo=(b1z27uIk~+&NU;LL??KBT79'
        '1N-+p8L?i=gxo?n0S4V*XMz<Kko`qQ2AKe*=dx8H(^KbKys-DtPkd9CMH^*e+Bw|H)&-Radk&4$-&H@mI2|9ibxCC78?'
        '?RLG@Y<ph2-t*dCx!!c!?OyB5>zviSR-@xJvEBhr%ROtIHJfMMdZ*jzHav?{FV-8aZqw^}?K7|4Yn~PBPRniLfJVKC1G'
        '@EIr|Ua)uWC*4tttNxQNdhc3Dq`n+I1Ze)xmT#v)p|$uUKNP5JrmGd!8&$Nfp)q$n50tuZ*K{MRslxV1`ghBV?xR<e^j'
        '=32DnK?*i!QkQQrOcwicp4?ii7F(P3`vviQ8Dgnz`>A3_qFbcsU9|#<S5z&wUx8UxWPD16Z)LO^~dK6}vgX+Aa76a8>F'
        '7_>T0kxsM7GT3%Fc<lYriYZR!B+H$k;<j9vC3KjkT*}j6WBhNYX+`d#CG+oV~!1ho%!IG&v+|kZ{5Pv@Fk@g9>6AM3EO'
        'fgcpXlHsFIw5F=-ArMr3_a-sVG}K2`_vA_aqI&;rEE?PK!6)k_$ZD#OZS5$WOJ(!U-JrWD)-GykekrDz4=QH!uKWg+Z<'
        'by;Y=2|afrk!62k_tuqz5jEOf&zXeAX|(6^L?B*rb4o1TImkk$l6GxoH{*_SAWY;)DkQ=Vs7+g#xjeur+SOi<0;XEd#q'
        'bNuj6x@}SsQPNKN;(zC?A8PqGRpOvK^8|Dk<i2Nv(EHJ`H*`bSWRczdQ~2ndbLdZ1Lt2=Y&g}Zpe27vuvg0hZLjx-q-`'
        'r!W0&UnGG}a3l+kq6T}sYm36R<n@ShL0I^7#Jnot^jZ|`JK=aBD-cd5%pe&E$XG@T+nTU%#y)UAeEH^sWldq9EIuDUO6'
        'i!*8IN)YP6a|*&=+uAhPyOqmPp_wgE1w3}BN|R7)6w{PF!O^VcXk~d>5-R$VOELgpgMV?!et>%G(BGK@7sRfVVyflVkR'
        '-k=Al98a)0c+kw4s?_0<tyG|p>f05l%lcFssGVgb%UWuscUt!B63wpv{{AS?<?(<4UP@o@Tjuf$d-_9S#Z+t|m&;=BDK'
        'iqlr22yOXo*=&cg&D=<&JhYL75huS}4s}iuP^tM>YD2+o5=do@PgMLZn@chYHmij~u5c!iko~Q*^I<2yDKdG)Hguh>7C'
        'f!K!1P;%-j*Lus8+~P%hgbAH{7jZ56rN0>2}9m`SIgB-jyFezT?f?=d{{RnFl*+2<+(#@9;aoyXTbtZvfvtXVV`7oXf#'
        '0e>xq^#*^!yEWqj1ALiflD4%n+;&~ABk-S9Lv}9oJ>q$W|VcCLGVu*cOb|jW0u|UJNI76tKnexG6L$2#?lj!KJw9FI@c'
        '2ikW-T$C7k<KOFL1_Ql9+X|zVzjz=t(&k9b{q5>rRXbFy1*Os4LW@m+h2j`k}VW;Q|YGIw11}`;+4MFz!YYGrwImI&Ca'
        '>xDU#N{|MqEVOrra>n%0r~&m?vww!05%T`PpIz=f8qW03U=!h8j}_g2VVnpIr7pfFzYM@=v6U6#(MS;2$tw;FBoJhQXL'
        '4{cvDnX&i)V5p=-5X<+mMXDb4{`aZx;~~&F*q>`pUy%*2!Oi&a>j9p_5^;<fsc?sTpy2U^yoU*q6WfHqn?H{wBK@U)bk'
        '^y#pWDtI8-v=yw%3>JyElnl-0AZ^-{G1k^Bk%UQ#305U9W9XgW+_1GYbl+u|)4k?PO&GaDi!R<ep=Wco0(j?Qr`qczdm'
        'U{?oq!`w<06'
    ),
    'horizons_responses/8.json': (
        'c-q}qZExGU75=_oao}BG$*!eXeu-Z`&9&9cSz-saTQr4%f|i(=t4wMl<-{%e-}g|GWxGw%?ykjvDM8{;hY!!|a}M*ll5'
        'm|yrqZkY_2)hdNmITNnuk5=$BBr@t5>OBt9z6`V;-ASa(cy*ZNR1B3BB}m0EqA5R<gASSVXZB()6(896wl@uQ)|2U`8l'
        'O>W&Ql&W~`^owH_I?^bt8=&d$<?PfbOU}8&^8hhfyN(8G?kjapQ(WIH-Q6vo4l<<v;Hr%Bd=hW$T=}sl3e15FEkU!nM_'
        'UosE`tgddc_K8OQU7N2;mypS((6RfkO$;>`0mwfy++3d@|<p%W+9iXN^fTUJWOZwca?}wO6p&r-JB)&+|W{mTS6M}-cw'
        '0*(mCB{&1bFBB!J-1Z#KOz3pvPz4j^VKVhPQ%1USN}oxTL&Xav82cr_W`(!d|j{pl~TdS+N+$cQ!1Z9+Y{Ll+UK)tpNv'
        'of^VY@6~GfcCl8Y`S6w9rDFO6yLb%CJ{6m=YdD$>rvBWg`RLkru12%@FEFu)$~{*hHzL5XP^wz~c!CZ-`%a|fNyzU{t5'
        '?kAANr9w`M5sahdJ0rLWYS5{xiVg<JRI-ho6q&5*7-PyX7R6A-@xnho=iUNlgs0NTp?l?Dapcof)>Vh|3V!wT4~U`n7o'
        'EAzh}CVDjuD;rA#OCQAgfjd|hs3x9I$&!?jS1qeUa5F>5CI=Ykw&#alrr0aAND`cc4JWEj<4*nBn3+1N#jwf6OobD22D'
        '}?<Z60vnNNbu4ogj@RsF+Ftd<q+9bJzObWGlWTWg4d_jr-}dFGwZj{tiOMH{p~Y2Z=b<=`@Z_qo$^0;7V@{>W)puQ>&='
        '$eYPPak&z|ac2mx-XyDhKLZFkyruU&88r~iAcTP3IAwi{iqQEzuTt!Agz>E`R?x!u}%!)r9!t@e4db#CR`SZ}(`cB}3+'
        '&w&HPS_kVEzu`i>Q>!<;cC*oJw2O7ebI;G~_49VE+o*YsPP^+vyQ($Cx2F6*L<N(DB~;tQsq8u+s)GS%Zn^tpQL)5aA<'
        'Pu>4?JF-lFF<9f!WdHUnxi93hm?~zzl(sM#xm9ngXSgP)J)|Sr<T0hqTz(!UNN&Z2n1jgeeJQnx%s{Q88G~N-re1fl&Y'
        '!`AFaxOo@gBxCNh%=_F9jT5W{9rw3tH8K}-WYCcje<Z|CqmrxtpYXLUQ1T&GpXu40>25dzSn5kSE8LO-n0D1EmJb~>Cx'
        'nbbSWn@>sIp)|9*qP0K*_gLh_M@A78os0?#S7TPEMZ#?1+T+N5LK8YW+T!ZZVbu#qWG9iefn4($cqFFo<a){FSoDB2Uo'
        '9PP@)Vgjzy#g{VRVw>`!TSJDdC0xhi=p2##8WjVTLY2dqm2>rLociiDQ^iQQRO_J`!PI(26f7{_ZZ<cUDM<o1+UQaZ>&'
        'CX&iFQ%<?V3<yIxk_w4X0<~xdvycZkdAr){k;7Dr$ryfNsZr=eHfy6T@ke8Q6lQa9n0Ku5EZZSjsN#Gym(*-!<m1t+fl'
        'Jx={q<?UPc^?wBa63?I44-ybVI%ym}M&^J0u_8_r@N07N)QuNNt#*U!V{+9V4z#tf+%s+*Gm@28emmWO3J=X{3@%eOgp'
        'Xct^=-i?Te9pDjVQVIs=&^e&HLyxQtaPrgCs=qyC`P&j3c;((hGQ50B~qf`I2KlR50pI%S<*FN>fLmEsb)8S~`pZl{sc'
        'ghZq^vFuVFsnp(P@Ozh!77&~njSCr_H94wu+A;T5tEo?v(O-PnLkQzWG{DTeRITDjdQFFfJXf{?Q>GgNPu%t*{GIIv(f'
        'R~X0rna1bJa;dcbHq8cbjBmDuUT9)-?k8~Zw6e7|2raoS20fi1rso0S;5%ne1t0~<*gaq_$6Q0Ei@m70H}HWb_?fmGJ`'
        'SVhm-T#(6ZyIv~f3TF}t+1oig8+Nh}c_t6pmd5FN$&=~}Outj;UGd8a)EYTzxf-gK!`%k<zzjQ=?snW3zkYnj`{LJ+?|'
        'A#}DXn%>=E06L1orfWYkUcK`;^lE4dDByZ2Cih3)z3=PpAF)XfmD^1vs7hgY54t$`@R%c^1TMBrni4tr(blJjp30C|Xc'
        'L46#p&j>O_P5@^^KX8=`GQ@mJi$#vab5*^)2i%ijAH<iZK@`_Cp>0IFsLi=m`tmwKH1EX1uChVi#2EB#}`bw29af7}=r'
        '%xkogMG!83c9Ien{V3R=?A#dcRjDx#VYRiJIyY*<O!12-hX?vGA7o&voozj_n&d(N^E!U)#fZ0z6KXsvW`I3F9`EB<UU'
        'v-cV*U5;ey<F$saVmuy<8B<ID;kY=5KCCNEMuYy8mmHIpfe4gdy9N(8aEk1Z4Rp!ffy`aT{4oq_%N?C~42!PCDP9sYTM'
        '=df5DV}>dyaSs$cevtPtA#@^}5V-mCNFvf->qqD9cI&C_+_5n@TiW*el6`k3wu_}cAF>^;c{ER<>L5X*(%<#k4s|w|j&'
        'A0&9BL%dI}$rt*#KN(ni{$nm?Q3m6n{J1{tIrem1;$cdrZ%1!YjScmHeMTm0o4spY_i!Z?5)5h)6<u!xLLiknr4k<;#~'
        'p{To?J2Ic'
    ),
    'horizons_responses/9.json': (
        'c-q}qZExC27XH4!;)uP{hP_}gnDFvxDY&`hCJ+IwnhL2J>`9odnelpT5?b}Y?=xfb)~0Fiy{%SS2L=0h=9%+0&pE@#k{'
        '0)prCGvDy^kfWvLwJ=Y22UnYnL}y^qWe=2PHN2Z$_m`X~PpOl*9<vX_P)yN(t9ll;ZiHKlWNkn(~d%JnYeBCaGPaM!n('
        'E(RCALsiGGw*#=yuJfY{VE&%ZvZY5ibfJGE5A=4g2)zb@-`HEAd0+zy3Qg@W%IbWix?y761^-h|rptm~ZYsb#Bu*8-sO'
        'X*=Hf|Xe{AI4-zBGsf>%A-i6TvNg~D%x;|W}H*E+ody=klXZ{UcF3rxX)+C5tBSEbf^HZTX*g2!HOkHR`A@g&*SZ*d1%'
        '^)-?m}G%%f)?f9J`PCrTSh%SvYH_R(3$A09dL_rpQ`c*WN|5t?cy7vH^_`BQqC2paN$To<2Squy(FO`4q34bv>-66U{}'
        '_45p<?Q{7jXg6ocJtDMJ;g*nLy!T~xo^{K|3HdSKYdsqJp67mA$U#2r2x6uphA7$WIzg(JpM$7s<W>RkVlup?fj^%6)1'
        'P4VEM-YbsaW&erXKa3p@Rt2>(xsptH@Hf(W}?-aUiSHeE7o5QZfCBSv-biABstsH5|<bQ-AK$e01$suST=^PcX5F$~{*'
        'hPep)bp;Tr6?+K>)=vN~p&q97*u3WJ+zv)Nm+52_*5awVT2^l6L_+x;>$F0Gs3_qO0B`g#ocgtBOLw+YD56cTV$<i21l'
        'u1K8_Vw@A)fuL-h|3V!wT4|*ek~q(2&#<)leLS4-(#~dxkpI1F)#dn;ZLsp`E)d(0O98v!$_wfHN77Vc3HF3j&9IdtdN'
        'n0OAP~VIH*;mTPQc>cRb-T;B=QDTQS%VA`u%mgI_OALOAuG5YuDlUJj96m1D`?HA9$0XLwz%JY7@Xd_{iy75Uqz<*&bj'
        '^ZF||uisXFxKsWI*FygC%WUE=WW#H@Ew5$wy1gpjAcP84UB_#8n%!=*-RQWU=e7J_>s`n_$L%z_U9au7I~}j#)pI#@oO'
        'a8s<2GC8UAI;5K;D78<uqDN@4VS<x{YS1)pQ{@_zma0-SV0(x6wIow7RW&AxGEKY&Koj>vmh7>$clgZcOowDgO^qLBnD'
        'Q)f92sR~-=5QSUT2+<mqv8DcIGI*Iu^9<R!z^4<TyOlR|-jH7UcrY#a+hCs<w$V_FL0;Q5rNVC0c6+lhLXt6OH4@{$MY'
        'nAW_4H!B=LkDr9Vz8VUy^!DrMgdslJ%MA;fTkqCEx0?SlR#D1Y9r)5J&1H=LA9-@dB3)h%R@<BLTzZT1=!FIv_t-(={{'
        'i_uoXR^Wpikh8fDD@kT;LP6PUh`8wRdiMn?L@GN*>XPTN-64sxx`t&@8izN93>3)sXAVH*wwufs_gswAh`h%|>ALo&W7'
        'Zf#SkPu0PAk$}N7XaVBo<~8}?>J<!1RLY8F5$Qqy${!E=Q<~k*=KgiAN?r<rlM-QK$^zH{>$1Rj6MF84gogcz-5FQ*hv'
        'c?8jp`&wt8Qx{&jjKnw`F3<-a!U3k+d%}`xbg=f#O6UsgMYJpcd_57V-!uFINXWa+pfddBZOZO&BVX$=Ya3{4q5?3T^i'
        'r<`rwdmZ^{|RB_(*OY&Nld|Y}laLD%dpRWe|O!K=eGI$G#b%K>iH{^Q?v&>Ghi{vMRgRw`Rg()luG81O#7bt{H$A~KwE'
        'B3)IZYo)d6o`4!*tl!XG*Zc-J}pXn_^Oi87TfYPer5}@4HHqGr+0Z2<JDGMJ^2Qiqiu-HqHxL@n*(k}M6tnaj!ylT{?s'
        '22e0n+UU;ES_4{0!&OoyX!f9}un+}T%fq=(%KDKkohN4t~9Dp=*CiKeIG-l6Q<3R}I+4?n#;Gzgvb$KD(E<!-GnmiVl2'
        'j#UbvQU6u@oYXQB;2i91?3Rw#?4Y7}9XKG!H<qRcw6>$c^yNW`olfjgXxrPE*SYZRL5R(1cA^N(_S>=99%Glep-6aOA_'
        '*hTel;9gEhC^(^Doqfg1aP;$`~K3=xa6?WHQ^XmkPPUnM6YNcFwlVj=jk<dC0aj&ek{<R-R${okDMluWF#y$Wg=9P;KA'
        'bZD0?~Fn#H6#%=NS{WIPcU*A9D^_!=(+I5*nGinHI`I%n`_JFrfDg9Rf-#%s2p8{OS{tJIP?axP(@vPW@)2TnO&o;^zT'
        '&=kcqHW0wbWJM;<{nRSiV2Dmln_JglcFNAIF1Agw!s-d)hsPuEVtx1&Mt{gPNhYrXt0~g;>zLYqKT|t;S55DWBaVAx(3'
        '7R;8-_d@69ymHB3-fDs+hx^bIO~7Mb6e=!z{BbW_PTpL96W4{)UKx^BG-DbDvh%`Uj)36j>Fe|xk_(^&UvHLXME-*Mzf'
        'On2_prj`%B1{WH#jzHGW4CZT$duIkYt8^U|F363S{6W(*b615kYG&Zk^j8{X@**?6#&=C$GnujI2w<S3L=cPf*fLQM`t'
        'bADxA72Y3-<Tg;}>LutA8^(emugfvRIsAhAP<O9w~TwA@5;ASdC0V;N;IE^J~`U`q6p2-Fj*|ubLRtmZrQuXWv~K8{uA'
        '`cXo!8KBiBh>L5X((%<yj4s|w|j&A0&9BL#{I}+1bnE+g(n;JS7=p*ih6#qJ&{u55GrB8qRFR(BlzW'
    ),
}
def fixture(name):
    return zlib.decompress(base64.b85decode(_FIXTURES[name]))

AU=149597.8707e6; C=299792458.; G=6.67430e-11; HBAR=6.62607015e-34/(2*math.pi)
LP2=G*HBAR/C**3; MPC=3.085677581491367e22
JOV=('Jupiter','Io','Europa','Ganymede','Callisto')
R_KM={'Earth':6371.0084,'Moon':1737.4,'Jupiter':71492,'Io':1821.49,'Europa':1560.80,
      'Ganymede':2631.20,'Callisto':2410.30,'Sun':695700.}
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,k): return tuple(x*k for x in a)
def norm(a): return math.hypot(*a)
def vsum(values):
    return tuple(map(math.fsum,zip(*values)))
def inward(mu,offset):
    return mul(offset,-mu/norm(offset)**3)
def force(src,x): return inward(src[0],sub(x,src[1]))
def relgap(a,b): return norm(sub(a,b))/norm(a)
def field(srcs,x): return vsum([force(s,x) for s in srcs])
def group(srcs):
    m=math.fsum(s[0] for s in srcs)
    center=vsum([mul(s[1],s[0]/m) for s in srcs])
    offsets=[norm(sub(s[1],center)) for s in srcs]
    return m,center,max(offsets),math.fsum(s[0]*r*r for s,r in zip(srcs,offsets))
def group_bound(packet,x):
    m,center,rho,second=packet
    r=norm(sub(x,center))
    return None if r<=rho else 12*second/(r-rho)**4
def static(mu,r):
    u=mu/(r*C*C)
    if r<=2*mu/C**2:
        return dict(status='no Schwarzschild static observer at or inside the horizon',compactness=u)
    lapse=math.sqrt(1-2*u)
    return dict(status='model',compactness=u,rate_deficit=2*u/(1+lapse),
            Newton_acceleration_m_s2=mu/r**2,static_proper_acceleration_m_s2=mu/r**2/lapse,
            Newtonian_rate_error_fraction=(2*u/(1+lapse)-u)/(2*u/(1+lapse)))
def q_branch(r):
    if r<100*math.sqrt(LP2):
        return dict(status='not evaluated; selected perturbative safety gate failed')
    return dict(status='long-distance EFT scaling proxy only; not force or measurement',
                potential_ratio_scale=LP2/r**2,scattering_potential_term_ratio=(41/(10*math.pi))*LP2/r**2)
def clock_branch(srcs,x,v):
    gravity=math.fsum(s[0]/norm(sub(x,s[1])) for s in srcs)/C**2
    speed=norm(v); beta=speed/C
    sr=beta**2/(1+math.sqrt(1-beta**2))
    return dict(weak_GR_potential_term=gravity,SR_kinematic_term=sr,
                leading_combined_deficit=gravity+beta**2/2)
def run():
    raw=fixture('gravity_inputs.json'); d=json.loads(raw)
    b=d['bodies']
    checks=0
    for label,v in b.items():
        response=fixture(f"horizons_responses/{v['jpl_target']}.json")
        assert hashlib.sha256(response).hexdigest()==v['response_sha256']
        s=json.loads(response)['result'].split('$$SOE')[1].split('$$EOE')[0].strip().split(',')
        assert float(s[0])==d['epoch_jd_tdb'] and list(map(float,s[2:8]))==v['r_km']+v['v_km_s']
        checks+=2
    s={k:(v['gm_km3_s2']*1e9,mul(v['r_km'],1000)) for k,v in b.items()}
    allsources=list(s.values()); jsrc=[s[k] for k in JOV]; others=[v for k,v in s.items() if k not in JOV]
    j=group(jsrc); earth=s['Earth'][1]; moon=s['Moon'][1]; io=s['Io'][1]
    moonline=sub(moon,earth); base=mul(moonline,1/norm(moonline))
    earthprobe=add(earth,mul(base,2*R_KM['Earth']*1000))
    iorad=sub(io,s['Jupiter'][1]); direction=mul(iorad,1/norm(iorad))
    ioprobe=add(io,mul(direction,2*R_KM['Io']*1000))
    probe={'Earth-side at two Earth radii':earthprobe,'Io-side at two Io radii':ioprobe}
    out={}
    for name,x in probe.items():
        direct=field(allsources,x); jdirect=field(jsrc,x)
        monopole=force(j[:2],x); bound=group_bound(j,x); err=norm(sub(jdirect,monopole))
        use=bound is not None and bound<=1e-10
        if bound is not None: assert err<=bound*(1+1e-9)+1e-22
        packed=field(others+([j[:2]] if use else jsrc),x)
        assert norm(sub(direct,packed))<=(bound if use else 0)+1e-13
        checks+=2
        out[name]=dict(accel_vector_m_s2=direct,root_Jovian_summary_used=use,
                       absolute_tolerance_for_accel_m_s2=1e-10,
                       Jovian_accel_direct_m_s2=norm(jdirect),Jovian_monopole_error_m_s2=err,
                       Jovian_monopole_relative_error=err/norm(jdirect),
                       certified_Jovian_absolute_error_m_s2=bound,
                       full_accel_with_root_m_s2=packed,
                       full_accel_error_m_s2=norm(sub(direct,packed)),
                       full_coordinate_acceleration_terms=len(others)+(1 if use else len(jsrc)))
    earth_frame={k:dict(absolute_m_s2=norm(force(s[k],earth)),
        differential_m_s2=norm(sub(force(s[k],earthprobe),force(s[k],earth))))
        for k in ('Sun','Moon','Jupiter')}
    assert earth_frame['Sun']['absolute_m_s2'] > earth_frame['Moon']['absolute_m_s2']
    assert earth_frame['Sun']['differential_m_s2'] < earth_frame['Moon']['differential_m_s2']; checks+=2
    scan=dict(points=0,max_measured_error_over_bound=0.)
    for factor in (1.01,1.1,1.5,2,3,10,100,1000,1e4):
        for n in range(1024):
            z=1-2*(n+.5)/1024
            t=n*math.pi*(3-math.sqrt(5))
            h=math.sqrt(1-z*z)
            x=add(j[1],mul((h*math.cos(t),h*math.sin(t),z),factor*j[2]))
            err=norm(sub(field(jsrc,x),force(j[:2],x))); cert=group_bound(j,x)
            assert err/cert<1+1e-9
            scan['points']+=1
            scan['max_measured_error_over_bound']=max(scan['max_measured_error_over_bound'],err/cert)
    checks+=scan['points']
    comparison={k:dict(GR=static(s[k][0],1000*v),quantum_EFT=q_branch(1000*v)) for k,v in R_KM.items()}
    # Exact Schwarzschild overlap uses a stationary test clock, not an orbiting or rotating clock.
    assert comparison['Sun']['GR']['compactness']>comparison['Jupiter']['GR']['compactness']>comparison['Earth']['GR']['compactness']>comparison['Moon']['GR']['compactness']
    assert math.isclose(comparison['Earth']['GR']['rate_deficit'],comparison['Earth']['GR']['compactness'],rel_tol=1e-9)
    checks+=2
    mu_bh=10*s['Sun'][0]; rs=2*mu_bh/C**2
    bmodel=dict(assumption='illustrative 10-solar-mass isolated Schwarzschild black hole, not a GW source fit',
                horizon_m=rs,GR_at_3_rs=static(mu_bh,3*rs),GR_at_horizon=static(mu_bh,rs),
                quantum_EFT_length_proxy_at_3_rs=q_branch(3*rs),
                caveat='Long-distance scattering potential is not a correction to the strong-field metric here; shown only as a length-ratio diagnostic.')
    assert math.isclose(bmodel['GR_at_3_rs']['rate_deficit'],1-math.sqrt(2/3),rel_tol=1e-14)
    assert bmodel['GR_at_horizon']['status'].startswith('no Schwarzschild'); checks+=2
    v=mul(b['Earth']['v_km_s'],1000)
    clock=clock_branch(allsources,earthprobe,v)
    quantum=dict(at_1_micron=q_branch(1e-6),at_1_planck_length=q_branch(math.sqrt(LP2)),
                 full_quantum_gravity='not specified or inferred')
    assert quantum['at_1_planck_length']['status'].startswith('not evaluated'); checks+=1
    h0=67.4; om=.315; ol=1-om
    scl=(1,2,10,100,10000)
    hubble=[dict(a=a,H_km_s_Mpc=h0*math.sqrt(om/a**3+ol)) for a in scl]
    h_inf=h0*math.sqrt(ol)
    assert all(x['H_km_s_Mpc']>=h_inf for x in hubble)
    assert math.isclose(hubble[-1]['H_km_s_Mpc'],h_inf,rel_tol=1e-12); checks+=2
    allpacket=group(allsources); center=allpacket[1]; rho=allpacket[2]
    far=[]
    for multiple in (2,3,10,100,1e4):
        x=add(center,(multiple*rho,0.,0.))
        distance=norm(sub(x,center))
        finite_upper=allpacket[0]/(distance-rho)**2
        acc=norm(field(allsources,x)); assert acc<=finite_upper; checks+=1
        far.append(dict(distance_AU=distance/AU,model_local_pull_m_s2=acc,upper_bound_m_s2=finite_upper))
    obs=fixture('black_hole_observational_root.json')
    ob=json.loads(obs)
    assert 2e-10 < (229000.)**2/(.008122*MPC) < 2.2e-10; checks+=1
    # A looser tolerance can omit this same group's weak far-away influence,
    # but the same packet cannot certify a near-field acceleration.
    assert out['Earth-side at two Earth radii']['root_Jovian_summary_used']
    assert not out['Io-side at two Io radii']['root_Jovian_summary_used']
    assert out['Io-side at two Io radii']['Jovian_monopole_relative_error']>.3; checks+=3
    return dict(scope='One receiver, several typed observables; no overall scalar sum and no fitted common theory.',
        solar_provenance=dict(epoch_jd_TDB=d['epoch_jd_tdb'],frame=d['frame'],input_sha256=hashlib.sha256(raw).hexdigest(),
            gravitating_entries=len(allsources),source_mass_GM_is_exclusive_for_resolved_moons=True),
        primary_sources=dict(horizons='https://ssd.jpl.nasa.gov/horizons/manual.html',
            JPL_planetary_radii='https://ssd.jpl.nasa.gov/planets/phys_par.html',
            solar_radius='https://www.iau.org/static/resolutions/IAU2015_English.pdf',
            quantum_EFT='https://doi.org/10.1103/PhysRevD.67.084033',
            galactic_rotation='https://arxiv.org/abs/1810.09466',cosmology='https://arxiv.org/abs/1807.06209'),
        receiver=dict(source_Root='epoch, frame, exclusive GM, position, velocity, physical units, provenance',
            group_Seed='GM sum, GM-weighted position, enclosing radius and GM-weighted squared offsets',
            graft_rule='Only use group Seed for absolute Newtonian coordinate acceleration if bound fits budget; not certified for tide, potential, spin, propagating perturbations or clock',
            Leaves=dict(shared_coordinate_field=out,earth_coaccelerating_frame_comparison=earth_frame,
                static_clock_and_spherical_reference=comparison,weak_field_moving_earth_probe_clock=clock,
                quantum_gravity=quantum,strong_classical_regime=bmodel,
                black_hole_observational_root=dict(type='previous measured-data replay outputs; not additional forces',
                    sha256=hashlib.sha256(obs).hexdigest(),timing_light_rule_ms=ob['timing_maximum_ms'],
                    M87_ring_fit_uas=ob['ring_fit_range_uas'],joint_response=ob['joint_response']),
                Milky_Way=dict(model='circular radial acceleration at the solar circle, not an acceleration correction to the barycentric comparison',
                    radius_kpc_assumed=8.122,speed_km_s_model_fit=229.,
                    radial_acceleration_m_s2=(229000.)**2/(.008122*MPC),
                    significance='Model-dependent circular-speed fit; source reports 2–5 percent speed systematics; does not identify total galaxy mass or its infinity limit.'),
                large_scale=dict(assumptions='flat matter+Lambda, Planck 2018 inputs, radiation omitted, future constant Lambda if extrapolated; not Newtonian sum over universe',
                    H_as_scale_factor_tends_to_infinity_km_s_Mpc=h_inf,H_future_values=hubble,
                    finite_local_sources_far=far,finite_local_sources_newtonian_tail_limit_m_s2=0,
                    actual_universe_global_force='not defined by this model; infinite-source Newtonian sum not assumed'))),
        verification=dict(assertion_cases=checks,geometric_bound_cross_check=scan,
                          classical_reference='direct vector sum, no estimated benchmark speedup'))
if __name__=='__main__':
    print(json.dumps(run(),indent=2,sort_keys=True,allow_nan=False))
