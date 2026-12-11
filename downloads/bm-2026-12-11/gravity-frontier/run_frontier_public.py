#!/usr/bin/env python3
"""Exact recurrence; 70-digit replay of radius/third-moment Pareto frontiers."""
import decimal,functools,importlib.util,itertools,json,math,pathlib,random,sys
from decimal import Decimal as D
import base64,zlib,types,tempfile,tarfile,io
merge=types.ModuleType("merge_embedded")
merge.__file__=str(pathlib.Path(__file__).resolve())
exec(zlib.decompress(base64.b85decode((
    'c-lO>*_yIIkgj{)SJ5`gW@vjkgO4JDs2~o=ByxZXBBD$xqtmtT>b-t<ooGo>uSo_G-xrwxrT>#W?*GShga2a(>3>E=d=7)=f'
    'Be^f{nse;qwwLzZWtWA|NOsiQ@i>Ile=aA=hDvNFmMmSf8LVA@t#DXXa8q(u&#Fe_@BSC|KoHI{r^1Lmh1nW?f(6%d;Fiwzh'
    '4iJ|78B--)H~##dFR7Nn+RgZ#TB@aTt1!|GqrJ;J>3oeEvK3-;d()JHb3W>`v>ypa1)DTtxQczhm2vPOfMFcYL`2f3I%%A2;'
    'IvJN7?|@R)eE{P!OEumAm~JKHzy<Iz6;7yKW$|Jm*S_wRQ*;t}7Wf2{uz{$8Qq5%_=Z_9OIC8-n5guyfmj{ulf|e*^owJb#B'
    'C(Et5D|6}6q|NZc2L(qTx=ikr&V^zbvAyv0U1YM1u|2&(OD)s<0<PtXKYrNbqrh^wm#|@wpSxXd#->(g@OX2S!ec0<vQ83tl'
    '-WLJV7d&$jC9ife7vFr-SU$Jw{=WDB{9lZlB*VVo5A+11nk#-A;v1y%?9Z}Rx56ES@Dy&j_}hEUPT#uy&<t(cnoP9==%>T;H'
    '2c1c%{Z(N>Bft&VexM7Ew4MOO0#wSC1z^<2>!ziM=ktq-Klm$YkG}kA6=vWnBo+JS>4xk^QACi>9wYXx=WDBrdCaet<WreTd'
    'iU{?JO3f@K$?AWC<|M2@Kgcr!^M#kee1Zm%CgXjsIboohRmNW79bxa7jj$)qc3Xx|Q#=JLugQDq}wx6}+UVjjLOG&0={?eLf'
    '4;0Bm?V7@X+kVN(p`Av7Gp0h0}lUi*#B7R0HUC!?em1phGJfLmOLLtqkV6H0rH8za_MI^e_^ElQM~a$y*=FN!kz07fs19IM('
    'I$5-yJ?gzcrR(AAmr1mUJNY0G!H5%NUi1EIMkoP=jc<0vbH#bWSjl9&6Z(40A7o<{o)?a0;0X(81O5~5Ydx{zG3Cthw3i^Zy'
    'XzD`QsmVi+U{u-FOj?eBTWYKlZ8<uX(m<%_U@e^7flKw;w+<WoALiMgTwxDhHFIE4qFc2svO~1T{x)0h>BsnWB9Unk@&{FE3'
    'l!T)Dz(e7((udfczHgaj@_*#574Gv^5)8(BZrZGT75j<!bLiIM&b)2|6#_;X@;b(1c7clR?0vxzknNl@;tBZ(^aXd%z>h<84'
    'He{t;QLej<aSAo)&gnVk@7S-Am7*Z9PWk7{#<k-Z!Eqr9|;%g3{;9Vc|0Oe;8;Zw1Q8psncP2tq0QJ`P{7!{nb45%5u?B2en'
    'zI%|}cixA3Njmgj8a&AAP*UlzvTuF;rwBzJ{2U$4lEka9?FYO?Tsu|>3JG14f9|1k6V&QC_!WJ`)fGHTN2kPfRTIr(1y$krv'
    'tXua%$9ePz^+IAalm;2T7694ve%iG`F;CqP>AkDl}BZWrKcH<GsQcAZ9K29<1lF#UWm=yoJ4T1i<)AEDxoAl&>vK%>KlG5cy'
    '1=zgA4Lt^#M!;+l`mZZAk(8^q;0#C9mVLK3iRwC=FO0wGGN~KgS8_})nwO96wAgy5yw3h%I_&I<thtMKaG?Gnt_$Xq^e>xRQ'
    ';5Uqo!@X}G1N}?(|S{oSE*jEH`L2I-5@^IbQLliDlt!st;@cN#*r)a2F-D47>4q!w4yt6ZScE2)y1@e#k(Fj#{;pf+xaG%r<'
    ';kH?BCCP?}|=Ku(k5Y2Kcqam{ZF~LVvG|=B+<FUp^ABqF20TOxzfISaa?#(!0FV!ygFqeGcMD>o=OKBQfQD{Y|k^b3C-c?T8'
    'g&h^(xQVOk-B*Xa8GOx3o>W@d;F&iaj^hl4`*yQsz1Ug!m_cf^_Zcef1O3w-(Z1bK#cgl@F2#4f@Xi+`9^MVBJ~BCCg{@@3F'
    '3wC#NmOT7;E$_HfvODIbRgacAnoHhi1Sv{!po$q{VXSRQi?9T2rYhmLvjY9I*@E`T_v+ze(!)F)Pr{nk1>MujbyHLfZJE#Y9'
    'r(vVLJ|v{P;sNEde05sfa3#bID0!`^jZDsV%e-%AkUQ7GBd!my{%r~iQ}%ASgGQ-&6SuZr+V*4$N?WL%L)7hb`iCLRo>+8Er'
    'p4JxlcrVlbkr|3rk20&27j-g)p*OG{X>_7r2#4sew(KW2=$+?1CO&YWuH}hS1q9Krc#CBPk*O>`qSB3$Wzp8k6G~i50gMui|'
    'v@}<E_Gf-9s`1URwQHLrX(#Gl+ZVa8L?35}Y?7r`_reF3;tW*9Q$<@bnJka{4*ysy41mwOw&1i+(WjSAg0S8|`oLMzBHsALf'
    '<VT+&r<digmHuBfo*YnP96ff08=i_z_R#Y?3GO4XKLr-ytMeQDTk5BD?1y$<=_^lxrTuhAf%R7+xjJ!q~$0}m@7A1?E}Eo}F'
    '{)Y)Cd(=N?lHsBO%5Zb$?Av)W<U*~sw0X>It%^H`@#H_uF{kb>39MRXt#vzHo_E)QvnKxDu5{GK^_WN6X*D>r@M)0$*(7nBm'
    'US(4GWr4POF?ws4u3Xe1?(+lZ&IMK_T<uBJufbj2N17*$O@fDGwAnSV)^PldiIvjh-CHgQ;HB0>cHdyvUAZ->g+R44l<37Pn'
    '7(`MrEl(te;7-6C@<9H&l`4VGGl6kiZ!2{TDwup7%WOXd};M2A%5mdsyVNijg5#(*vD?k)~f5J-v~XvSLzY2th6`{7ngS0+v'
    'e_Bwvy91w$GEtKTP>*S{OVU1?;|`HabYMB-;VU)h12cToE>ZFU63nHLEd(_*xSk8)MM|S$bMS)ybzTjEiSaHZ7RnYC-A);d%'
    'V#|8$g56ON~I#nHb1Fq~2KM+c!0`j-BptuDsHYdY9~zO+T1y8&*RDaKvD^+AI(SK3ow)@F6@_?A-f)<`OJ{koEx!#F)c(>B('
    'x!R7n$c(&#Ze7{!}t=M`0Fe9;d>$H%qAJEKz@ZQgUX3a66hq3tEl|Xk~dO*ypcF`a3iyz>NayS9DwYUc6Sl5Eo7v+E(xGdrM'
    'Fyl*sJ0^z%imG{AE!$jjZD#z#u)~e}xm=B~U-Ib3R162_<)Yxm)wo(+4fv_uq;8p9dL~6gFUW(l&t+5t-sTfT#Dsi|Skydj&'
    'wp}cCo=*OP_2?aA7}?&fk^*m_uzk+dipL=TM>}`-5{P?Ya1lY%YFktT26T$=IXZ#*C%?|jDsh$xHZ1ZlR7}#IR%lB(|Mc?bx'
    'CFCrEhE-dW<;AeyLr}*Qy}Pn5vAQ+;48o=_Ja?UVt7igK6oBFTbNz&R9Lks;VH?3j$dKpz4}%pWH2QGH*Mk7U2BY(|}_1==4'
    'dDn`|FjvIdf~_LWpy?i!UfHEsJ_C7dn}pMRLkH(pww-C(x(Y~dbuAL9dU=D{{U<rsv}3w1Dcsb;Y;ZRS1Np;|xkFl3ZaAc#F'
    '%3#7)agiDI-?|t!k9Fp~o(M7+k|2FdZ<#cbbtA7{(_2g)6Qm*<n#I~bJB)Gk@JJkhQ-<k?|W#dY#EW(-#Ty1U|rK^|KEayQT'
    '?+1iUo6mBq@~$@3E`+}tWTz0677UGM+rfrhZC1N!{~yNr43{oaR;M?K^KK`Yh9x(^yK6>D7ZryY9S@4N8E5n9rg6Ngy)z{-x'
    't_jQVDo??!M@hL_n%%Xowxx_9*bHuqm94|u>sIF&{2i`Np)B&$9}@SlBihCO0*K@!KPKAmDX(tEu$fF^~4yq>kZ_q2fb_l@T'
    'wFbj}G2yD{Y6@4v*}txqnk*yg4siYdj9%C$xpMW;b8-mWovRhj}bOPHm%0{Zd(uFqN{>F-_MS-8R>aSM^a6oRwP(3|X{!B*M'
    'zJ%=*vM_0Yfv?N$YOdDyDjKFzUfT1%KZZVN2XX)e(ufTjWAP8-AzGb`m;YlIJuqi}C-=lO(QUfPe60q?8C{tlFPb)lW{f3wA'
    'bii#pkR&`jpB(K*VFqSok4tI0MINk#^2A<%)vj))}U%N6vYDxCvs~7(;8JcL%F)-60cfYr+-mKCE=8RLEWS0NxmQgJ-sfrmb'
    '`~}N-yyM6Na#?Hgv&N$r7i2VkD(r(^{mQ+;xv)@Pe3mlL{%YSoHcYs4{{^)CrRb^_$~CP_c;CNZ#cd}nVw{^%QX_(jaWuYDm'
    'GYGpjK4vDF^s$1V3xcIOY98L=1W;UwRfWdfa@@Q^oHP(fCiInd82`0<4VV)pMaV<0{Z={?G<40nMMXaED;T;eYl;vOp>fNV*'
    'YF?T-Frvl35GG9VCSTa1?SMuP}=Gof2g|3xiU4zQ{3j?2x-P80t3M-R;X3e}}D~xNY&g!LO_fPn^2r^?Qn{*-b2Yd$oG-vfh'
    'AqSF&$7NFLwst+=A*@3b?NE8X*<T3VgRaIN0l`Bl3>T6=Ty(+az{G-2GTJoM*adw+BPFnk_ySu5iA7S==0{zq!w<ofk+6_00'
    'UKOMkgqJR8|UCp6>85-Kb9iQq;M{O@yq>glZoBO0bdyy!#h1*LdX%tDJmh}8oc{jsB6;a|}k&Xu0gqAk*$=>k}cs*^ukLCbb'
    'MkU%hu8$sVHvID|uq65}?+N+ayE*<|-d>icL21~Wu;k|@$7E&Pd7V*i0TF>+<9XdDP9Y2TUeGU~C%4LUA_!TQnv;oGo5ygt;'
    'rQn>H=gfV=oenvKh%7VZdGfyu;}2Uu`~JZmGwpMB7yRf;#R2d!F{uL1>H)h+9$Aq=9AC4IjSvpwdyaY@%#>!0^o1~?S%&4*q'
    '2#w?1edBIlBMQXXS`AAmrFRpBp|_W3vqEV1CX{8q3;g2$<Db!x!5g_Y6_kc{jeXIC+C|JiC4?8=)Ueq}o5sJJXFpbW!?ZQKA'
    'Z65wLK*bqG&dt&fKkn)K%~;3gf|x3EOdfn9U3KPb9=KKZ0nsUD{vWlsg@l%8_c<r-_TT)4Kt-IAX=dTq%~eyLNQ1Uo5|GiP`'
    't9tW;!W30t*lqS+Eq!NERD@Wjf`O8RadDF2n;_<X?$;xD6LM^Z21bs_QYo3^$3}PO6Td~vjoE4?%XM7&gX0Q2^>Xi49`>TGh'
    'dL65kOZ6;uLzn|o^~0<$8T?pybSEmBm2~gNuw-FNHP~Ti?c-z*GnyIiLx6SBsF2-HyAe*-uU$yCIvg?Z`W8rh73B6S(zn{4A'
    '~~NYZxr?<Ywv4=vT;F<&jfaQ=Q-ZoZFM(VcjS6KQrr!QEr#nOvkIz>dm9;_+KBESg!@Nsf26OvnZji#FPxoT`<^b~Rv!Grpk'
    '13BQ}XLD=GlF*+x1RZe;33(Wb>Ap4!lOQrCchdTIIgv{!0GyAQz8$ck?M7Fq!c7!NpQ|6>mQFA_(tFE8SS$DX*lTybkx3+xw'
    'rgxs-ux_g2#<eWyu^GF+YfsfErC)UxE%TfZ7ib8wGLdDeYuD0v>;_D+EH1!=G;ce`QvyWG5j`rTvgCf8kuPS8f5k7{9e#;fX'
    'Uxhgudf0$!`0lDXgT`6X@+1QU2@HX1QE2EiY$7#u2I`gkB69|JZ0%?ugVM)TMR<U;7gXGH3O-tV6boEH2Rr*j)?gZ^TpE%U1'
    'mMYY!6N=0E&q<4;q&BZoU$2512w%a4Du4z8QzH~UZdv=VBP#djq*ZUy33?bgjeWQK!KAy0UNo*Iyyy9n2`{ZaUOsYWY9hmPW'
    'B2D`yWi?QMUDEe-YgkD741rC0pII3ao&QBPqTTt?b#HsarE`H2qnyFOq=ypq;gYd@4e2rnaSyE-6JCMxnHk&@ildbn|LA5N#'
    '1*&CQ?;wO!1SjeqdnqE7B|$8y!XfBI1=wg$Kuzd-Ij6vvzLAZQLI)6-ZPsQ~~Tyt5t@)LJxSJm`kc42jDPhV0*6?m*m&|?b~'
    ')qcRxW9@7I2ys;5P5+kk$Kz#YrqZ$E9G=jk)O<iuydvM0MLx9-hOA=T!Kn&I&IS-i3!IXRI+Ss#_*JlghGrNJq`b~eKa{Vw#'
    'C=z-nf3A8}soQUPEUzQK^P@n!%XI#etMMxcR^_Vf|(Q@e6^KsN>=dbmjEN0^59i^Q+^&UQAJ;=9ED6*+=L~h&NoxR88bb=XS'
    'jh#YuUh2Ss`X_qQ`>=1}`0Is|!ulUZo1BGhYb3DqYQ2;QQ~5kn*!cVuO7t3j*Hy$~Phw@YzL)!*&liTj*pTiG^8JnDUJBS)Z'
    'rhJ@yFf$~qoT3ja381EedMlZHx3<A>;GR13@~fQc|h&d1Z+TG0o`Mw5!I|3V(X=cq&-?!mb^k8d$qM1bmi)Hda*3NhF!Iwic'
    '?cykuCSNk1%bGN~B<^V#M%#G`^L>Kk4aV$xjQcj_<nhiNi^&VxJ+wMBvz+kt?^R7vFbg2uSVEBjXWO-oYGaf7=^yvD?Yj7jq'
    'g``am1xXUj=5!ra?p)V!QD!_UE^*RJe4&ljpKZ_F>J0msF5Sdz~*^E1o43#>U&k8N)<K0_G<Ab!m^n?$^$<y5<mvcE78&R=l'
    'yp0X?EGhW><Dr<mfc`m$AzY>+E?atDuput(rfLa|HBfrrw{br8$-xys8lGd;VvECqKVCag?N#iLzDALx?&2CaLdV8bU&t%Lo'
    '5<-!{PPtc`W(YTPpTpH9sTv+RkIEDRJJ+H{uEgabA1Vm&GwfSpB=E4p3>P{{sN!?Bc|Ffu{5JL{uK5X7ZLfU~iJ$BXtJA2RD'
    '6MnTB-v<?3;4k4$cQBGs~z}|meTYJ4fNM|aGVtmLC;Yq)37i852IJ4>RBA^Zx{dKWii&~ZOnJF<j*2AY&b7W&2jpdj_IN*af'
    '&Zwuz%9KO5P|wce3<YT#-xdEby<c)@kpkpr%*K$^;u!`Zch!kpS-UE7BV_3uN_MGF9{7|Jh7MU3r|*$uYe?E3##!zn0(S<3Y'
    'd5L3}<*^YIHAHJkP6=@#$1RlOxvbv)=E>Yu|=yFbHuw->bS+m%0Eo1S)X|6y9dlaQVqwYyhqokg|F67V{&P|91y=*1kYuao<'
    '?FKuspeJ_7!qt0WT&P=o!LNMDVy~$ZdUgz6u-)x)kT)tn>qJ)lK-lxgAtbRupuV1^{O1qT@HL6Uc37Mxd&*^x(zXHQWJHM^7'
    '1gj?Jp$7Jh2A?~sy6X|a_Lv6Rs4+h=%>Cwc4mNH^i+Qv;n$fX(nk~Md)u8&Zdq1?hz^~qnny`mdM835L8yz>Vr}O@unjW~4m'
    'I_(X#FY2DYz%|rKwfp|No#lmM<Mj6Ba3fG;<otYNr?HSq9%CWkaX?zs)ZZ6-zU`f@G>lY%^#-BuXkLF9Y@07HEX1bPv+rKX4'
    'k~Va!QZqrM_tN8!koO@Hw#k3j~vTZkq6uYZ)DaU6(;<2L~L95gKDF?>0QIiCJeFX=&@uPK@eLsvmant&)zENvj;f$}L7}<5g'
    '7A$=!QZg3@&qTE_QXwu#w<r&#s1d2iLVn8YK8pNgj{|1w{l>|NPG7&d4iaRLUkEp@(<YsHloAI-&om~atU%yhDG6CCJqqx;H'
    'qwDT3H1WMUh^Sfl29-+$)J@n0x0S-OC38J@cpL<;x_*kyLfW}&~X4Bybup0#!3Uo;WSGKh?2*nQh2Jrr^Mv<f8<DRwK9rS2*'
    '{)Rj3^tTK<xzLYu^r^#?ANdcF1!gi9Veo>ln9x$g3i(jH6>QuK;th)gtvTY&K-4H=#u=@owT=_5O#oHw3-%AQW4GnHo_>o3*'
    'J=QHg8OK@j|T0xM4X-abhIuS-HaKp1yf<$w7gGVGxydWYv}D=QjFQKLTdU;a|cRSD9`AepC5zaSA-34O3juk`AeOH0IU(fZU'
    'H8?u{%B{GYCED$BH~3ZD-L`KCHsZ)D!!?iL$^eF4ub=4)1bhCOgiowX>xQ8+10UH$rpIr|B_s^JVq5onLmB1ASLhw)=k=rBZ'
    'DC7Toiv(|x{3kckmfp8ISKM&PB<H9M6&T^?S(wG``J+yne+;|7lybMJyvbM2$3**R((c`nSytB;ux<5H^&L-p%*yapdUUf=%'
    '1G!?}btv&;jH$^uT4_|c19IQOrOgWDjJN7iuulFBkMs9-+jR-;5BO$lyLj>Bm7j-h3*O2#|ZQ?|ob;>ZwF{$$fhF9*zu-Ucp'
    'TP9NW;Qdwvw%li`P$QSfv6xQY2198=u-~ZudY@wwG;CpytJp0cowmR1>f<U4fX}H?@A7SqNKSI?W0Hb>-g>XWE_8E)^0Djc9'
    'j}P=7isoQ#l(V4o;q5V@C*@)8Ah2WlG_g#=3pS)Y{8eipzUlfNw!t78x{Hr_?K3-31031rZVN0<uQd!_YUp&pMXr!3C2<zJ3'
    'G(<@H2%WT=t*d#!3cYd*1Gut-lKowE4liTGO#k6DH{mWSND{w|Zg#mD&1eRdH)v;cZCLZ`0mkua*w^XocTvWAxUC2CjvSOT4'
    'NIa`oKRexuopmdXx)bL@Jvx3}oLb<h8bfA12_Om`8HQn=O_z49lP@bf)pzESr<j#6R%6sA(?m^)Qsv@_%2wA_<U71=Dx{x>}'
    '@OD$UJRfcku|5~ctZ6p(5McOvoQ7a(9sn&;%jk<jpltp1%7VihM<YMJUt-5xG+udAR_#mTj;A3=Y@DF*@W4`Vl%v(2oB)C_n'
    'jCo;Z)o%HgY?J90{u%bIpGml<f-~-WD&7P1Jcf%!QSz?6o9!~s*J|rW5e=3N#QzS04=YwXrv}SFyJ0t{kRwjr>K8^nEfVI!l'
    '%c_{x4EUOb31yU^JnvE{vxf3ki}-VNvR3bE5qaNI@>SB+lbq_)EBO$)Z$pVBvzAJa|`?IjS-iV-DOFq%BKPvPpi0dEDC=vM6'
    'qUq{X?Q$;i#*FmsHMb;Y5ah%4TF6>yzJ*a$vzulyg^YP0Ut{u}4|jR`8n?QIqyl;OJ19M|VH<tL=5?N`$>cztD1m<ji;}jJL'
    '-kP9_hkTpCf}fYwp|3f?fS@ZQ=#%v#p(V0%=vFYu$6ddKd|2}WO$J`Ur91I&z;1W7K|fePikUcJ?(yIQ*E9yT{xyWM<9&ba*'
    '5im&t?v<l`0<LuzU!n^X$n>43{w%~tGx&r$q{Hog94(TZ%&b1tE;r)FryTt($*d?ZGe@(9h1)+pvEys5fMt;qb*xx-5%s!bL'
    '9+Xw!on1DEo3#Qm{e{OJvBROX@5tuOt{neiszV=GDV~2liv^f{eX<)3^htF*`j$%Bm+Q=@iv+E{1<pqJt}wiI6w2I^y4oMME'
    'Vns5JfHj0Zbq!IOIYrWD~`zE;S#J5BW8E-O8cKqYg{+i-SAli(f%GAvllpZjx^p)ljRwiI9pRe7BkWlYa%Qa+Y9ZtSR`}zJ#'
    'uik7}x#{DkUAQxqz6<d((=Lom8p~FQW;#%WpzwCt}jC4_&lA;ln{cU{#5$N7X-$_O*a4H>w<dG)qg}#JtWeA`^Z#mB(q)jcN'
    'GU>-0J!c)K2mo8yFAHQolho|W>GD7}n<k5b^XE6yM3R_XuNZ#<v@*w~+knh3oIHD3Xf!*$N{iy;6BIWatIf2#cPuH4lblxNQ'
    'o*AA%SlXQDRBPceIQX-x`MSge2lwMV<o9o`V^l<U%?@nEWdQ-{rALiEj@}`W`$Bins3dd(EZH`m+Nm$?8K}p7w%QaBT3OZ^u'
    'tD|HZ$=j)qZu%ptKW|0Nve26N)0wWhQPqtMfQI<z;ZNo7SaflHDeml5{)a*8pm8c4$K!FoE`iK}u?-%pW{=0)1+%odYR^ZlL'
    'r}i5_oGp=tNVU!yO14!vTjt=&9kg&DZkpq#z;|RWhGwc3cWR)Exi}%PG8Q{$<MIsZQp#v$EIPF+RF(L^jK|E7ZGB9oYwcML9'
    '7~oaSgn$%hVqg`p!{iwP(7WY*psABev&T#PsXk_Oed4)GEn;ppwy{VJue;3t>7>h2LnttE{3+?(JdL)H5+y+E5lo93wZ}WaX'
    'a%(ln;K{TO-FUT6cEK0^Ob33{`aHJB`W(R6gVAaiP0QlGCif5Lsg?yuXrQc3s<%SgG#|5`(<EG?`P$U+%6^T(pwh6|M_E!We'
    '$pI@0y)xC@2<zAmH_FdR#jq0q;JlW;Q%AOAldvLj0X?GfHcb^sUWQQC}Eq2>Tjn`I+*$a43e*H8WiJ5LzQsd*~K5(Y&*diCP'
    'OLZ>{w$`eb86?KX^LWttlf4^>IF2mjYMRt^-R{R(;urXMbzY3BPkzR=7Xjek%lrQQwMRwZF`S0nFVae38-L7~2uF0g<0-w~c'
    'BIGdyslQcOV>)SB^2eqoT?oThX5R)aGW%<30()#xkOUNClv|BsE?N_7!WF!kP1J+NaEYcmbcq%*`E5p))43H;6J<5CJ-_=KB'
    'a1R)-QMFK43u%F;aC}0>fs%!x!4$^#PA2cNqt0#wkR4IHfy39r#5I^%}Erc6z-M>*RoHk%vXzwMu8#HxcCLq~U#u%->{wz*I'
    '(p#yB-caT}Qv>yGY~TcS0#?B=Z~0wc#N0lr+Qqr9@vaip$yM`0IvZ<B$a#VU&BOX5!k6zn#jb<t+mv2tQIzqz@Mo(|f-Uj)#'
    '4-pyDptMas0U*Xt}VmI^o8_bUD)pk93z41@!&I0|CVi}{!gqmATyurfj0lEHDj3s94<$)aDg~nBYw7c<^xR~)PKYxR0YUgqU'
    '_!4mMpN>WUOz)MLoWTISSl0ZG6DC488%y(5<1P@Q6!>Jca#-J(usy0*KY~prd5@_1aEPPv?8~Tp-h|748K7LeSB{>y|6#DyB'
    ')5^$suI978KlE9eB9Yjrqg@1C&JSyH+mDHt92X2e$qDIi^}p<CA-UBVVx_=s(Ekp_36!1t3#*5x`5)KZ$23H#$h8Ckk)G5Q-'
    '7GQCoeSr^Qj&;P-p8A_M7Fa@V83}dc5`Sjb^-|Qe>t=d?_k5IYp3-_*gZR7pCkhs{#EQtnb9*o>(BT1io&Wbsod!ihgeTaT`'
    '&80d2ra7Y#k<iR;VZeP{^LL4J*%5iZZpYI`RHC$n3%2Xp;SfPl4c+`S8%Q!oC!8(gj-Hmhz<FP?*nP<3Exi5Y_&5x{xqzw*h'
    'm>9>CiD{@&$Y>IZD*1exGp7#E9?rwVy*|o{`+w$JBNq>9As{4dkwJHpbR#W|R2g?VOoU*NBa}G-zTpMc-A5{~6N*ir>nzgXT'
    'L*4lrh18OtfVu%d2@c;Fal1^hRf#;cQ%gF}8ip3|o~4{C6f}^I5gXYg{_egWf%ay@<6v_?m8?C#B8bxr+f5E0h_Ab;o>=tGx'
    'F*3IpemZtS^VysGiNbj`PrD+n}>EHwnKF=XFB1Dj!S5r-(ZjGl&b32ES#=l%}~2!O>|51`vy@Cn-;xJ0&^I^=wj6WZlz)O*)'
    'm>@+S8I>W)ciJ&-jJFq;=yh5Dk3SYg^k*H8q3oL*-jumhKeu%#rKU>r{(Yy=iMv4xiFu4mC{hDpb1@eAKHh4C=JEnq)QbVC@'
    'XZgIn@+=V+h~X8Mi8ncp6$9$e7T3u)g!BN&j8?9^hm*rR;R7RO0z%rBta9zciG+SGezJoPyWMgDZQ1&P^id#RZeuHRMnHOr@'
    '_fWHnnA2(!qxRtibefii4%Hh}RY&BN#G4Nl}Xvn_DWjQ;e&x#l$H=1qqW*q+2-<8&94T#Ol3!4sHx^kNon^xLpZr#FZKhO^<'
    'uh;Rd3RCv<+al2U5q&kxc-6zo$hGzJH~j%{G%sq@IR#XrA0>Cxb;NgZhaI(l+>kTTzwazz+0IVK^J3P8vYi`pFn*FcSUxZUb'
    ';!4*;1)08SXEoCTV>nXW!rmrK<}}%jD8yW4$|cL@+bD6;Tu4&rZITRhu6t}`!tu9YFFsVI%7rYM(g5wdjTjbuF`=_68eCt6C'
    'RC97?7M3C~0>hrOp96^s}AzdOP>;?6S>{er}D+N4JZo9(v!)<^@#DQ+9P?vF}+{tym01Ri<hOJiiT<E8cu0)*|L?!>7jy1Y6'
    'ixXXYCkH{;G%S>fNJPmAGUH}1?ITi`wg%NeKrbefrgQ1#K@>wWn-Kk3t2pUuawW6sl&bE!bz5A5egsaysh!ei0UR<oX4IuL$'
    'mf2H3AkCToB;|AiL?cQ7(6QA;Zq{Ecxw$2WOzD(jLphQqVoKLQQ7;!=`6h;NZ)INn?CH2?oB3)zT&>jFSp|#!jfQEisZIkna'
    'L$#)P@fPrMIq?U8*tmJu#%T-dkrQAgQfj}?`*`JJo>}<6NSm&-?$@dPIj>47kzus=C{IjVQQSML&P)51Ax7DWpQ+VQp#8KvQ'
    'yqFf26%IV$F{K|iAVb!X4B<3q?6fv8_wk(M>nGrk{XZ8dGzx)wNqXJGzkF}YjTqCoPu=yI}nOZbw9QW@I)<f>zzzai<j6PFa'
    '9pk<`#|aU%+cGHr2`ed29{?k@DHWrzM|xu{m}w9tb&?MXa)FeEmuFy8rA6PUo3VnIrs$^mTdWG^gToQ|;ql79Wtx)L52LYmN'
    'PRY$qD;m-R=u9hEdpRr=@lf}BUKZk?Wbrq_U5k6=^oPmjd_IdH(~t`NU<&)_gk&5EB|jFylW`EosEjJeRp*DOo-nuOb<nZm*'
    'wyx@rwlx*@@X>z!w+796ID*b1|ZS>+XlMN9ZYanmz2<JqpTO9p#tm~RCfxor2++9_1;;85I7=9*=TCFse_-YEF!>~R=%gFOk'
    ')0Xyd&B4=y`S`wV28QIW&m>C&xjibSqq-ia!en{Tc6`E~u5#Z(ZUzeH^$w9gm|tsX*^?@j`tz<}RPS^kkXf}xuzZOSm1}*WO'
    'evE}UkABz+3jLb__n@qaOp;ZF#vgRaC;qQ_>s=xODhP9Cuc_*N2C_|r`_)qDFZoE{5JKWvl6X&`{Y^7QLA?%x_MU++jGA<KH'
    '*if=5M;@EtNNB)xQQ(xV|7eSszwUWCu2+$_9i!c4T>4NeI94{xK{wiZ&B3eRxQ$BvR_ner>z#_@oXc+^*cvaXiXaCHuIZn!L'
    'r9%CmR<-ubW$Wr)c$;X7S=_)La;XMfb^1F-SD-#V=)z8sAAu-ha5M6Y#PU2oCp1kzXkU><nnsr|YfeVhH<9qMhUubh~Fba39'
    '>#A^&{UjvFdPiEF(c#A`@%f`&9y0j%xh@Tow3}3|+TlNm^d78EOPNLmIu(08WU;DEN@HpA2t^Tvpl7F{n<DoZkdLt+gn;}kd'
    '>9Buw+s#`)t(&HXv>y0%dpJ&M1NZGGeY@XJr@*~8!^R{h=@NX;oB$p5)WsIs2kVu1xX*mF7vgeJx5j6h?EiGyN&0wk9=d_IS'
    'EI_N!M#Uobv)4G{32o9>uu!_`_DcTHi*OmJ6xX}G8FGR*99=Yh?9fU%C)@UAGPD=f%8)y@}%$IZ5&UCI_@n!<hS#FL-E*JDe'
    'pV8W<!~7w?WdezwZ5ZdRssatXqLX^saLAa=2|Jy*28xBHyED{JJHbZkH|SAj2yPTH?w&ulrFO(Zy#QKKIb36LrR99sO;CTNV'
    '9!Wlg9euLQSj<_fpf{NAfW^A6KLzpl3SR~xhDWJoAm14?}OGU$vfBHUR=?Q}Wr0ihFA2EjujYsN*5Ih7|!7g!5+x|*Vs577O'
    'G@o(4j*e>R>1ya0!U1Q@KX3oc-rQQ&BwUGzwhhS&rgX?Cw9+&CisTNcwOp9p_<|b_;Zmq;juB%qFncfWGp?(5aJuMDY#gW<o'
    'c5eK(C5#uvgnBTBC(5P%93=0AVb|L1V2Htn+<<QJXtu)p0MY#NO#e70t&S!v2uw@Fk2y+?Ut4cmN4-@!R-2*A)`m{WxbV%!#'
    ')KQ>r`6j0907N1_t2w>?-jMw6*qxW{=4*@t?SVGO?C4oR(-y==i0Sp6Z&Fs68kPX@@F#bprX>(9)P-3z|W_>dGy}oLC!0eD?'
    'E1ccDl&!$R_%^H4?AZW^br5CwxJhck94Dn^$`Xiz^IXXyI<FD$dkyuD++?aIxAUtM`z+3kVz2>mijvM5k7{NZfu9zRFA;ZY{'
    'iVSQcr3{+rzS<CFfn>V3My3~>+!hv2x?`p!5yEqa$|MO{S8FUZ!GojIFrm^DLo^yv0Z<qqTr1bY+jwT4Da<4DHY{n|g2p#zt'
    '9YVkfhA2z1vFb{B|wco#eHt0YkqMFs)anRgvz~zas4R&pYe*gJ8_M<ytsSWDneO?}PE-unrD%0xn+NDojGCx;^KNBX7bziF2'
    'x`>mQ&&AB2_7t=#eAy*Jq{G>7%gB?Mnb&zy(}y(YNX2;}`QoIv_8uEUX~J^1PoXuxd95^Vi^UinzIS^@7z#qZ8%RX0_C2rSx'
    '9nu~dU1|WktoXHoSJuaDG0YBId?kxZzrT;d-SPUQc#6{G>T3CEq}e13;60gm|u`(3!gX^14Mi@9H7Codh0PaAk{k5oz%MZ%}'
    '&0JSl=n$#Q{2r$46&-Yv|Yc(~-_iJ9BP78^tVT#uVd;6>}X!rz97<a7NW(*)5?9uHWoucl$gr`EnR_C~%J^7!b79X%91|1MH'
    'SP+WqP>kfN0$)#S4?W;sx{YH!=TlHvDoto{NT2gqSK?{?hX!EtSnm9}1WjhKwDWz$?>C{{*iop<cj(mO34LHq7Dm-p-O7<%;'
    'nPka+<({W*VLgfP4?^snTLE(#}2tBvE6?-4#`43a9%O^?T>Ru!2>N^Sv;mQH}{#9BOS9w{8*wm|&pIzfL3<mq<XM%SqIr&`r'
    '617v2q%$2HhAMj=+A8y5oH;^B{hMzo;C@1z>FWc@zsD7Jj;!{rAU>UqYhe(VrQN<&piu?bJogq>u^Ytty6U$Ey-}S;ZfOV9J'
    'Am!%PVjM?&;IfsS8js!hs<wdMJrEuDV1(?Hdqcir^hGeeo|c*O3_XvNodWe3E!@9pyl~jh~gPvF_&2jP1}LrY&4tdlXC}kb&'
    '0z5#Z4vc)m0|b-jn^VBFWK+bl1U)(Q$HQr~H8jUdiaa;>gyoZ6~k`)vMIG2LFk&`_|S+o4^@tXYX)zrePP1>{T^bZ^16T-cM'
    'Xv0cxZ<z`h};7Z;_rdOfRC;nEl^XC|oZi5GO|3@LmGxr>WO$ejKH`kJoB)F5~0_M&%Wg7^LXeDaEO(iaW<E5^5RW=IWUWULQ'
    '6<rWs422LcA48y9KL)myKVrdxg;oc_4EI2FsE7b2lERZX&DkZQ~KmCeybSG9*qO+i{vnIdBu*BUN{^Eg(QvD_l@kviufV(j<'
    'Ep7U+Wp6&})p%&eUry8LLgc;4ux<0x?_!?j8#GmvtqfSkp?_<_N7+W0^>3MI3mBov`=c(i{ZKcSR}Oo5KZO9M<rZ~b6-1yMJ'
    'gn2>E8&kvhHS<n*8~i~+__17?4DVP$pEj!ibUcu&pg4Tf`oUiyo<55T$F~tEsAI*F5OyCbp#W#BsJ$eRrIDk15Tvv_<ljG7X'
    'M_|Y%-3nkJ_y^IlG^ZJDkXS8Pgs6N=&zl{@{ShaCm*P;e9LS1b6`BO`88z(bcAC{&JcydY4+)XY(l*#OAMjEgmYBn{YQf`a@'
    '}GJ#6&TFaEO8ZUZ+B31i!dcD$Vgdhx%-Xq@)i@CDd)(2hTvmwceLp|t~FUCGrkPTHyWv$!>j!an9af!>IX;H=*x`ElC1yo+-'
    '((%Ew}S!{34d}zO-Te;Cq4*lS?E-~j0{!IOn`z=_koZrFqld3dZa-SG*Zr!c4vW<0lV~zRy=hp0qzc%{iLG*%ZJ$7-jl+*d@'
    'J6y@V860vLj5b&ZbRoHYwb)rUnr><wu^;^Xkl8oG+R8bD{b~s|4ieDY3kSKlrwk%Dh~u()Hz%E+<d|-|eDN*HB#7brO`iva_'
    'H`<i)uAKY%H+OxJ;mBfK}7JlpY--~Pnq1BcQE3!VO(Q&+)ah}F;N>-=gb11bE6QxM_93K4WZSU{LD|gALht{WT}`gDvR<<P?'
    'J#CIFkRM)!}S=rtYg&2lO7z1BR=sc-95UW2f&o&2J^YQ)TpS4AwK$X?PW_fmToy&!SzkT)(fegOZnVW7ha>iSG*W4zKrai;g'
    'xvw=}V5(BmsEnE-g|&#z590nbxTg8+Rk$clcw`aLdb9SZ7zHeU$~3wJlB!%Xh-ht$)BCN<|G8qKV|#G4F!2Y;(k2V-$O@I>b'
    'j44=lW(3$;s-@y+u`N(rxozvL17}mBWy6PFV{tKQH9=VRnR6I~SpM(>qIzGx~1YILuz4xvIJU?>=ca{v)>koI%efe8kQ~P;4'
    'AJ*KxP+_T?v7I)Oed>wnggkB8Dpc6@jlwd?hwo>O9=$2y!D!pyq1gcKRKOQ}FDcw}RMA&*-9Da9N^R&>pATgH0PQ(f(SJ`!m'
    'R3W%4;?3y^u(Yn^6k~pc4uNiUiEN!j!;Tt7jc&zFN8l8wH{a{7w)5<dw0_+`)m6u0_a_+tTXCsqL*#E)oDJDO!O?R8X-t`q<'
    'ZtWcQ94l+Htu6c7RVQ$T$B;+rd4=?&IU)CTyGSPxSBzw;f)4*0R$}`4ZIMHA;GS^#aERdDzz5JTi{21L3inMaP2<7~lp`(-q'
    'pn5cM?r38?cFg_7row~yDJ2vDUp%V+Z`R(`R*hxdeD?LPAAk875AohXkC__HTQGyRy=Zpr(0jsd^iNudG7Ke?n>jgDpXQ31E'
    'XYVRi>^Kl*iHo%;<A^GB9_iM^$YZfj=@u}@Zs~k*^snR-_a|%)*C8~vOsPz1^t(Q6cZj{!gv{0+=+#)S#^yu%_Es#km<Qy28'
    'GVZ1`MK$-6w1I@3pTDuh8m;pFW6wC*;Id9H%Zqp{LB4V%U86c)7!Y~w-h6P3jZV9)*+#q0p-P4On{J!6Nde@G;8j7$+jR$eY'
    'p1dG4{kKGPl8+&))4y{_Q4qJ3paBD_J9qsDojM#o)2AcNW7Dxd69GMN^C|Cds*-L?5>tBBY5j5ObZ>zlu0J<3HQ3=id{}V4J'
    'XC3$Ei|1%sgkL#Fv&-j><o`HiT-81<WrLL@8Gu$a#L%-NO~X&tBv>xDd(y5iJRico!1}TJJpn-k*f;jolR`w<wYMpVMI){r$'
    'F<$>I@UgTKPITKghbX;gEWQ;)x=S5eWMsLN!NU6gS=IF5O%E`LWmebKJit!&$=_P1l9M5dedEZGj^{(OU^LAf+H#P60?Cwz%'
    '#4DN_!T|4r&y=8%akYuNm+_ZF=bld0a50iBd()L#W&Q5xN)3!mfcAix#ejDi}a!!R%Fz6WdCAq&>$I_L-wi1}>n<gIG-PF9='
    '`XV@&FWdd~o7+Z5f1R(>=NmtR7uu&Rh7r(Tvf-u;nFO0laQ)~o#dAIc{o##=uCB<IJN{W*JKMf)t@a2I?eC>+yFTHqLYKO1T'
    's*39J5}dv1X}dMp0+ufTCb16uGzi0catIrD*YMuRQkS-<8diF*F-|*&}G2Zv9i;hr&6PczU*p}&gP>5$*AW?9z?rVG+3;&<I'
    '!@XqG1^8`uE%;s=$&|2K|y4H=P$-?ITNCD4RO8%YMs5dphf9?Ykz^U*U_^-iO05g1f<@UszgoR%-Ok%JlYSF&oG&Z0~mS&2B'
    'LME65GWm<R1|c^cKjjOv)xV~fcbl-D1bj`z5^eeo)eDu<sbbT`>#jo5@-`b^B%d4(#E&D4)!YBhv9YQr^v-N(SyH+eL`Y}$4'
    '#z2Y6;9^Ro95I`XKB|#$sEGE!EK2gm83KncJKh02WM8-Sj^xNHyyrySrIBJ;2ZTweebAUt8M_+UG6h2G)%&tR=56l?-0iFNV'
    '>Bai&>*e-{7$=4y|E133T02yj*M|$<Xatn^hp|b!+gmJ)@Ugw`M?cAtq7Y*}{Yhxxbk=x=J9zrUG7Iw8-SN{7{dwBz<FXJY)'
    'BIE~njMI4w1wHK8tFI{WS6U;&YG(_{M@Fq&CEneKeq4f3}0NUhov+r|2j|$Yj$o5&jlRR`j#~f&%@#2*=e=hV5=Xld}dr;M>'
    'm`Ehd<YhO^5vWsf?hVa^R9~c^5pBUbi_vS0Z^!Y93Wo=Dx?)7s#e;9WiS3*|5LoZ|+WD0q}CW7wpPyKgWHpbZs~T*YRJ;da9'
    '#@Mk#!~osPDGUMe{$X=OSTu;Tap;utrYkYGuEObiT+r_7XKm%U22KXxCPA2_@k{mR+`(#Gn%p8&w(;7n|_xe~sO%DOe8mqk^'
    'V7S&wPZ^z0sgxG8+vyTHjzEkT>eYT|)<`es?rr46XytoXAN2keTexj-q@DXH>>-w^Reya0E?sh~5kILKc9Er65x3%Z&PFCsm'
    '`}q}mECI#5_VOt9-h0c6NE1++6bov8`yD`1PR=bKu4^U0%x<&$5FxS3o;dkWXn9?s+<{~yyFhnJb>;IVHTTx2@7ONA$`6ksE'
    'bo1-Q8VFD55bQ*Df{k4G2Tm&<q+4`N9WvN^|%IQ-t8nCLrh)y2ywn9QmtBrJyA)zkzYN8gk1PIG`Y>Z&NYRFFj1o_mD*2Z5l'
    '_X)Ms{3s7H7A2czJ5_>s)?4Ei=PaUF&U%v4(J(wcWjCZHl!%ACe^?A$4sR_<Qo|$yP?&<fyOC{EJC)z$Gz(_I3Q8ow!Jx3sF'
    '|tQr&!wnkM<$a@=52YHcOuLSn3$fFhk~qnudtw<af6t|ZOgXf4`@3Ch_<l~dwbY`CfN2VYCN#~E6nQWOif1?+(*dfY-=-^=7'
    'UyGRbXZM|wN8{>29u&PW@a-rN0+crzoa&(r^eI6mm8lFbR2&O<l`%ik2^L0zkbJEmm9rTJB4|V<s5D+wnhIzbx8VRe>z}FjB'
    '28y%;%IQ(ZNawyU<=lryX?R)XD#lD6?RM*1F2hS}FNmmCIld{65}{z@?1R~pJZfz2{gG4Fg3HpOs4N2abh*CFhL^X8FEo_>V'
    '|0J;l!Qzu%3t$F-_z<O$Y3F}C*#@cwvgv$@US-OR=u!K99PlUy@O^CRJ+uHJD12rSlmR&jdeJs@cAW+%ExJP8_;Bh=({7E1e'
    's5T#$@QaFyy4zyzR!hOt-%IDBJ?0L)BYKF5CXikYmEPf-u82Qz}(Y66x?g;q`m(ZLYwTN!Yidc_qottNqNzxixegY3MbdLBr'
    'dVILk2ofM44R$)hjWB!>eAPZYB1IcAivOgSLljs$xpnGId6`6tQKEX<@vu~vW#g>SWx$20bH?${|^FJM(RRmewooZs&}O(am'
    'ny*I0$w>Z7jRK-h`C;fXOyMb;||L8>cy!2+V!?o~?RSaJbY&%;6vDD4(R%`A)yY~9SzS7?=6ZO&pM>FSJJa4c~P#Nz$PZXG;'
    '_p=>@(W|E(RASNK+Uq?jgnKOB0<$RC80(X{l9#-`>XF-*3zt*@O@6GHhrdANOP5(-fyd>WHY7UrRy8|ZZTho7F}jHQI!phxv'
    'B>P`+@>6HZVlze(#HL`9sBNep22gGZ5kD(gMPDhBlBXr;`cE-c;`C~d)pc1J(u0GFqrRV-B5a}c}Mx?T8|q%%TqKORHDmkv3'
    'VSXeKpw+A43!|E9ad*6A7aN)4pjVpOh#;We-_P!1cj2bC?#57@qcwxM5SLJ*wQgHKA>%)mql+%=WS3SP>4a7U6=liwSOYHt('
    'gOA)LzJ8L7?o@`0`#n`3n2<osb}(|`wPj@{lmNnh=tR|Bn6sJGOL?nHK>sowc4ovkR5iNR-x*sVLJqXtpyHM587GT)mYGP`0'
    '_h<B*fVy09lRZ5ue)UrI5D&^}<C!3eFlc9|s(~Mq(ZtF2gwOXUY>4u%BsF)<!Q})2ki9n*9<UCY*bIl5#QSvCxnQ@5Llw#Q<'
    'N0>bJQH3rupFsCfvUMH0KN>Krb(+h~y?m=eH}B_z|LbupF_AVwxtK3iPMNZ|SDb`)!F@4YJIJ)o&Wm1OfE(S<_jISYW(xP{v'
    '{K3ecaLo=!%Ir23UtRkfNq&(qtQ4t+zggjcamFXcL^*LtD<us+BlVm3mv+&+}j70jN}J+T1d~`qfR5(zfRVEK^>J!U>_QKl('
    '&x_GxZs~5SiWrLp8C9U0ZJK)KVIoYw2D9`JkQOp{+&kJcSkC9LF0)r-2%P-R6)A-P)0h#?9RLjL{z>xK$aCQo%y3|EQmXMHK'
    'UlHrzb3D&SOO*E7v<S`WvgxuBd@#bhiWP!lS}u$vr<W=U`FERtDc3gzQlnQ<N^(H4<bd|HIHYmFGM9>bR0r)Q0NAh@}zr)r~'
    'Gi{Ie_p8D|RAU?ok>NR42_e8QgY8P$e+39iSUvE=5IjYxqln5Wk>cN<9(#*xpL7}<iBpW#dUEt-q87qsL8w;Ec;*k9i42E6O'
    'Md>n(=K4`q_w9xiuX6TWw-b2PnrZ{e5YgaH{kSZ#{zHq;(N%|-7K%l2T6K4$k)hA+ISvCGa_?k;(}=qzJN#jg7tTBX&i%2k4'
    'yWY=HX6l7s6^avIUmYOQF$(_Y}Y@PD|xgwDDX9s9+V65t2(MyS_C!-uY1OB-w7&Nk8sWlZl&z5M0eQOd6|hm3bxyYBp`~l<l'
    '5{*A%X)vG!@rV?|m_hboF{@s_OpvXsMC=i3B&cxyY2Rg;U<*)L51tBfqRg?l|jX-J=A2CsS<g7WBo8a|hlh)-C6`wS6s#B@7'
    '{5XvMMy+`^YoY%=a{3?cS0??uXsmHA!$%&H&P#`_d}8&wP#OM$?T_j7q8zV*ZT=)!jl`okVZ$m&AT(>#lsgn|m@%`R_u=bnw'
    '{NJlG8_qDWkC*eyFTaSC`2{S($DjkHQTrAf0@k{EiF4o<|c%U@(kWhe()nVX;3(ac&w%?4Pw(RyKQMkL0Kx$B$XE9dGK=R@c'
    '2?v}8YQ=YV@o_DA)$%bP&2ZbRKTCQlqRu9|@#s7y#*agHg8AroFwcx~58B)4DiUn;WK0MX#d};NT9Yt*4%U=Tb^ynVd~Q}E!'
    '3J#6^t8hDnRB~)K#HfyYU+mWW6Z;eWhlJq-}dWGS@km?)2Vj`m;E2=QS%*gBSlmEK4P<9+(MrHFdQ8uyvB7XFSChRt`iK_^m'
    't0~FgWNzw#F%@7x8n$DFlsH_#q~HwHE4APhKM!4{2@rP(PGTcp+7#wLN_eakIttsAAI=93+Oh{kqkt(92Enm~TP+;hx`D)Xu'
    'fm4Sv+79llN#lG%<C+^|_HeegOP54Z+mDS8}MbB#!=dxJ`0qK$p*YK@s(Cj;(=S{HRd%_lEH;<7uKQ(`Y4+=L8y=eeE&bNyO'
    'u7^MLv&;>P=?!rg1-W+<EtjLhD_ULqST8`p$QK0shRdRlJ_t_?Phl8X%T%oxUn}G7&#Ii~-r(7|S3+dJFrnrxgDhHF>+A<t!'
    '4p4Ez`VW_Sl-IL^?%m_&)PNZEX3Nb91btk))3WpQs@ToccL{OPV^bGmOFnqdf{3QQo)qhk_H(IKbCEU3eXp03S`9LlP{>-l8'
    'zW-vTsC(FzEwUi26(bNXeWni{(+X8O1_rU4+qJcxnKQw!1*qRlvYOib|5U4N13LeEq%_*>xQ55jT2X4;$J89VM32@p;%u^24'
    'aI&cXv4i(r~`#X-vDJ@M`53V~2Djej7)l4WTw)oHJNn%6fx`lP-@n=Svn^Q+tTvP$ZYd8xK@}$d}E0KWrrBP?PUYHz&U*eWs'
    'Szdr0S-#{?Vk7u;$@j?@z~3G0QUd#^B{xTT+sEwGq&7LR(bNl)EIis91GZYVe}XmV%$qeT+GOxtI!x2Q}%I<@|6%@W~jcK3L'
    'c)4g4%%Cs}xL`Lop4;wEPErvEpImr*D85Ue&`Tg`#IFICrC+Z93wD@Xo$RFdpr&m>OQr+v^ffAW;AnheP@rv>|h38vx0LNH?'
    'yLa`ryB)^%oemSdK>IeIVo)p>#R7+hSc~>hY&P*|t=3R&GTzM0yZtyyMQvRyNATV<oJ-EcZZ@9t=}u>}&}KLC656zcShX%+e'
    'T_{`^%gkDCk3v>5?AVYPUvh_0GYR67tUH}w%T;1d%d)c39D&kbRll_v{6;bq)+6J39>1|rS;u69VPp|ycnRI@Qh7^9j?~(Hg'
    'AO*q<xGMQ-YVJD}6s}F~9e*XorWMU}kg<hV?^xjS{zyRK*)$rLeBA+V0%S-)og)M_lc8bv|72od(@{D{6Qy1vW79HFJ*AJn`'
    '1WR}>!nbd`nI5veLyA!FHVv)<j^J=zU`&Kr_+K3wwD9m+S2$W@svca?Rw(2&NXLMS(HyFGnk7-eGFO*=Xv+wuA7zAE8HWZv('
    'uoJ}Ds#yM{$xsitB;t{^?!wMT~p`N;iiAs9lPwMQXn!X5VnAywXgo{o;mg!<c@^utOSQ|dDA%|fYF<*~KaioS}@Lw8weAWKy'
    ')K(Kz(`BB9KHt;%Dk~DDlNzMpB11zl7*S}M#x*nw!+%lq&b8Bd9%A4>mS{4nz1nXH1w&a<Iw2a%DHNct%Z!3kG{hh>Y=J7Yr'
    'YoXLMn0h|assU|v<d}Cmg6af79GN0V5q^#-{!4p0asO2)dk3S3%|Q|lHxL493XDblC%hx14L6v9IQ=yJ(-|y&b9Ftc}Gk{_#'
    '5Usj70uplC?=toGSA;Neh4!`esoeY($&*4^#_-r$t6%O;}M<1c<dESQFwqF&h}DhSOD4z%PJk^gT$~<PgdPH`gm8Ha*xDN2S'
    'T<a%1m7Q}lrLN=X{TB2PXB!hWHC=l3LFX%ZtOU8F2R<6ta61uSyr2^Fw3X$`=y>QT`k*yck80x?H8Wc*L@YzsYkNV<jrtD!f'
    'DL-z0=lg;Q2oIWLn*f;Jyz`pI@L(rG>|B1P{or^=!y^H2m+7*WF1&xqzOEP`opUbkK0Cf|_bmYf(FM~`=K23$#%0_?=VdN<z'
    'B5)$~O(##7fC*!{rKZrpD>+Ji`Xi7Ltk@br(a4`GNAti|lnNG>wRu`#rc4J@B0GA*h=UZ0JPA2aylR4dg&ipg1SjI=>v=7{Z'
    ';?Om$l)83`RSsN%@cuxyqX<5!E5WnB1oy0K3$@unb%$T2LTffM~I)Sort&B+=UVQWDLX4bpi}K^i9V$C&9At6a7s$oXUx+hK'
    'nR^&vU>+f1b9mVc*R0_wP1xA|JBI;tow)MpHr)<C%1THG#Cia-xO<PLPa)RG=XYFA+G8J>`G|ghUiXg{|B%MQxzxR2U({h!R'
    'HBur(b<reXAnZb8@_Tmp&;;ZIXCilob?C~wd+te=^H1k^xEeGXdZ5KgF&8ZzmdKY=%wH3E16w-1>t!O@!gvX<$$uJ`vZBhw0'
    'y-#{(CpMy`)z+BGC7*!|&=ooOI3cW<=P(1SjBQD5Bg}*OG$)id*07XJyfUpY}Dc3ZQPX9UabbDM>dCLodvUwiZRT816em$-U'
    'F3>Lef|J@a$I{gECD8~-a=RUED*S883NV)-nE~s<cVN&ZiL`C_*RMPdgb2Sz6EC*x7xc}JUa(FaMye2D{sJ0?zk4qPMG&B6C'
    '}bbPNW}UL!VI>Z?D~Vue-aiU>+qXY42hehVo1n3#t~5Upg0nWImA?s;5m^&ZPjb9m#YDoMW1<ZiL6koDqdj3I$nQRVTqzE8x'
    '8<EkioYn&36aq+sF^>C8!T>bhQEp%XVNO@{XDV5nDJ*ofP^Er=?Bqix~Xr%^D6MtgHZ8qQHNC#g$D9u_1rdZL@QLEYo9lTw!'
    '+lw5_Y6Z#!PXHOLYdEXlgCgofXdA1TN#(2B<GIGXxNOP6I(wryNn5{uX`bRdKd;`WJarf%*V|M2@y5$x;tXCl!lPIDak%xSF'
    '4dE5Bwlr~>Tjw{zHr_iJ(DOU(KUu{l(g{O^Rzm@z|l0j}a&m>}xa?)%0s?lm|@V~!MTzjqc%C%~>RyEr)0SuvkD}P(Oc0cp|'
    '?v=iPkR&x6n3O^QGqbPxo5D5x@2|uz;3Bu9RSk4%qzbwo>rLmJDC?T~^Cjp`p$1~<JZNj)pJCnBWwRPs?xme2;2|Qo5+qQH5'
    'VNX-3mNB>tP6<YGOLtwbt#gh0sm4>sWp~%0nL&8Gpa!u(-oXYArK@WPNQaaG-C|Tx=0rI8JK|Vkd4A-ti_*A4vWjQih`u$)F'
    'QjQ*|jtQlm%y>QDK%<8{90%;e;i+H3&LU0hb}rw1RYKL%=r7XB^P7M6!15n;LrsYZp}LTd8G0?x;cn9EgMifeb>t9iFY?0TH'
    'ai^xEh-SnprC+YAo$*&b)@Y6jfWibkt@eG;+GO)|_EuIU6kfVLNfSQXJeeO5&q)fzHU?UlX%=qND6OvUD`P3_O`qDdYQOUf_'
    'b5kW?$(A&$?WG{a#*3T=4Ir3te?Kx?ke@%hP&j5e3gYo5$Q`MjIj~^mB0$N;OPdKmBrsDrEf|}?i8iFHTyCT2Ta0P@TFM+21'
    '1sKV`etAcdu~Z}+Hp{|GOLFEx;l?Qn0$?o(z&JTPk_cNL;G&V|+54a0Ez^Zlzq-2EKe{sWb3&gC@F!^#1?j@@FGxFw+MW3E^'
    '+?!B)$Hl)lju8G;t2)=zfl2#sVk6F7#k?|8%Urvg#&ru?e~<K04>Il{4Yx|KZY%mY>FfQPojLQP+$|Jy832eH)AV@8vhFXEF'
    '-@sK~BNUdSH6LVYQyNuUmcOPmeY`P009zKGy)|KwJRkX0K}s@Gr^`QM1$k<bfRME6U>nLE)~;pNq8z1VlgQ?LCM|>o=*3)qM'
    'SbkW!>GYS&XU6QQ74w$ES$wBiJf+I|ik2(`TES?)lCCpp!ThHY=b?0?_!bf<5wh5V}#tPcT71!iY))G`~8S`a^tXo>wMh^7m'
    'G-;wus<SZ%wf^zvM%EdytSSbHJ`yD5O)QOqq1re`<?X{V=Kh*{!&y;ld<GAWG^~ztF<C%LOzoW}8ZLc`!Bmgc@H2kb_C6{W('
    'g=W@p5k!#7%r*+HnnlcIH6C_os1`S~e9$ULX!eH8CGD&tr<(n**;SfbdO(iQ&FNRCnK0?1A}HCAVpFk8j46?+G3D*$o9<uic'
    'J7~pK!-Un_Fd)H;O}M(EKWsj>WB?!DOJV5S}@zQzLiPDk?(mlUF}4R=9UfpY#^Ne&g|&1f87h9|IH2o{tGM+!%XvF7>d4Nm;'
    'h2ahP^y*=P0I=oBsmlmC^-Sg`RyFqDmm~gGf@*siK?vM#{Y55=DSNNM}G!MC&;4E(D}5-0WE__Xphm3$v7QIs'
))),merge.__dict__)
t=merge.t
decimal.getcontext().prec=70
INF=D('Infinity')
def nondom(pairs):
    """Unique incomparable R,T pairs with a stable witness for each."""
    out={};smallest=INF
    for key in sorted(pairs):
        if key[1]<smallest:
            out[key]=pairs[key];smallest=key[1]
    return out
class Instance:
    def __init__(self,g):
        self.g=g; self.n=len(g);self.full=(1<<self.n)-1
        self.geom={}
        self.trials=0
    def source(self,mask):return [x for i,x in enumerate(self.g) if mask>>i&1]
    def geometry(self,mask):
        if mask not in self.geom:self.geom[mask]=t.packet(self.source(mask))
        return self.geom[mask]
    @functools.lru_cache(None)
    def transition(self,mask,i,j):
        _,center,_,S=self.geometry(mask)
        def shifts(k):
            m,c,_,s=self.geometry(k);d=t.norm(t.vsub(c,center))
            return d,3*d*s+3*d*d*(m*s).sqrt()+m*d**3
        return (*shifts(i),*shifts(j),S)
    def combine(self,mask,i,j,p,q):
        di,ki,dj,kj,S=self.transition(mask,i,j)
        rho=max(p[0]+di,q[0]+dj)
        return rho,min(rho*S,p[1]+q[1]+ki+kj)
    @functools.lru_cache(None)
    def solve(self,mask,mode='pareto'):
        idx=mask.bit_length()-1
        if mask&(mask-1)==0:return {(D(0),D(0)):idx}
        least=mask&-mask; d={};a=(mask-1)&mask
        while a:
            b=mask^a
            if a&least:
                for p,x in self.solve(a,mode).items():
                    for q,y in self.solve(b,mode).items():
                        v=self.combine(mask,a,b,p,q); d.setdefault(v,(x,y))
                        if mode=='pareto':self.trials+=1
            a=(a-1)&mask
        if mode=='pareto': return nondom(d)
        if mode=='radius_only':return {min(d):d[min(d)]}
        if mode=='moment_only':
            w=min(d,key=lambda v:v[::-1]);return {w:d[w]}
        return d
    def oracle(self,tree):
        if isinstance(tree,int):return 1<<tree,(D(0),D(0))
        i,p=self.oracle(tree[0]);j,q=self.oracle(tree[1]);return i|j,self.combine(i|j,i,j,p,q)
    def check(self):
        found=self.solve(self.full)
        pairs={};count=0
        for tree in merge.trees(tuple(range(self.n))):
            mask,pair=self.oracle(tree)
            assert mask==self.full
            pairs.setdefault(pair,tree);count+=1
        result=nondom(pairs)
        assert result.keys()==found.keys()
        for p,tree in found.items():assert self.oracle(tree)==(self.full,p)
        return found,count
    def evaluate(self,pair,x,y):
        m,c,_,S=self.geometry(self.full)
        cert=q.qb((m,c,pair[0],S),pair[1],x,y)[0]
        return INF if cert is None else cert
q=merge.q
def choices(instance,alt,x,y):return min((instance.evaluate(p,x,y),p) for p in alt)
def jpl():
    with tempfile.TemporaryDirectory() as work:
        with tarfile.open(fileobj=io.BytesIO(zlib.decompress(base64.b85decode(t.EMBEDDED))),mode='r') as f:
            f.extractall(work,filter='data')
        manifest,rows=t.file_inputs(pathlib.Path(work))
    answers=[];checked=0;trials=0
    for e,b in rows.items():
        ins=Instance([(D(m)*10**9,b[k]) for k,m in t.GM.items()])
        ps,ct=ins.check();checked+=ct;trials+=ins.trials
        for name,x,d in (('Earth',b['Earth'],6371000),('Io',t.vadd(b['Io'],t.xyz(0,15000000)),1000000)):
            for ax in range(3):
                y=t.vadd(x,t.xyz(ax,d))
                got,_=choices(ins,ps,x,y)
                candidates=[]
                for tr in merge.trees(tuple(range(ins.n))):candidates.append(ins.evaluate(ins.oracle(tr)[1],x,y))
                assert got==min(candidates)
                answers.append(dict(epoch=int(e),region=name,axis=ax,bound=None if not got.is_finite() else float(got),frontier=len(ps)))
    earth=[z for z in answers if z['region']=='Earth']
    return dict(jpl_input=manifest,checked_trees=checked,attempted_pareto_merges=trials,rows=answers,
                frontier_sizes=sorted({r['frontier'] for r in answers}),
                earth_pass_1e22=sum(z['bound']<=1e-22 for z in earth))
def synth():
    rng=random.Random(9012026);checked=0;trials=0;widest=0;wit=None;scenarios=0
    # One 8-source exact oracle, 3 at size 7, 30 at size 6, 20 at size 5.
    for n,count in [(5,20),(6,30),(7,3),(8,1)]:
        for rec in range(count):
            group=[(D(rng.randrange(1,16)),tuple(D(rng.randrange(-24,25)) for _ in range(3))) for i in range(n)]
            a=Instance(group);f,c=a.check();checked+=c;trials+=a.trials; widest=max(widest,len(f));scenarios+=1
            if len(f)<2 or wit:continue
            left=min(f);right=min(f,key=lambda v:v[::-1])
            if not (left[0]<right[0] and left[1]>right[1]):continue
            _,centre,_,_=a.geometry(a.full)
            # Both probes lie farther than the *true* radius. The larger
            # conservative radius alone blocks the moment-only proof.
            near=t.vadd(centre,t.xyz(0,(left[0]+right[0])/2))
            increment=t.xyz(0,(right[0]-left[0])/10)
            far=t.vadd(centre,t.xyz(0,right[0]*D(10000)))
            ne=t.vadd(near,increment);fe=t.vadd(far,increment)
            ln,rn,lf,rf=[a.evaluate(p,x,y) for x,y in ((near,ne),(far,fe)) for p in (left,right)]
            if not (ln.is_finite() and not rn.is_finite() and rf<lf):continue
            naive_r=choices(a,a.solve(a.full,'radius_only'),far,fe)[0]
            naive_t=choices(a,a.solve(a.full,'moment_only'),near,ne)[0]
            bestn,bn=choices(a,f,near,ne);bestf,bf=choices(a,f,far,fe)
            mid=t.vadd(centre,t.xyz(0,right[0]*D(2)));me=t.vadd(mid,increment)
            lm,rm=[a.evaluate(p,mid,me) for p in (left,right)]
            assert lm.is_finite() and rm.is_finite() and lm<rm
            if not (naive_r>bestf and naive_t>bestn):continue
            wit=dict(group=group,centre=centre,probes=dict(near=[near,ne],middle=[mid,me],far=[far,fe]),
                      alternatives=[dict(radius=left[0],third=left[1],tree=f[left],near=ln,middle=lm,far=lf),
                      dict(radius=right[0],third=right[1],tree=f[right],near=None,middle=rm,far=rf)],
                      optimal_near=bestn,optimal_far=bestf,naive_radius_only_far=naive_r,
                      naive_moment_only_near=naive_t if naive_t.is_finite() else None)
    assert wit
    return dict(exhaustive_tree_checks=checked,scenarios=scenarios,attempted_pareto_merges=trials,
                largest_root_frontier=widest,one_coordinate_policy_failure=wit)
if __name__=='__main__':
    print(json.dumps(dict(jpl=jpl(),synthetic=synth(),scope='optimal only within stated receiver and binary merging rule'),indent=2,sort_keys=True,default=float,allow_nan=False))
