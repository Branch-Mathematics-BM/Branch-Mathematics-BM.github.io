#!/usr/bin/env python3
import importlib.util,json,pathlib,random,sys
from decimal import Decimal as D
HERE=pathlib.Path(__file__).resolve().parent
root=pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else HERE.parent
import base64,zlib,types
t=types.ModuleType("differential_embedded")
t.__file__=str(HERE/"embedded_differential.py")
exec(zlib.decompress(base64.b85decode((
    'c-obGXS<@v*68>7729Ljgl!MOIEsQ|&N=imB2hq+fTE)Q_KT^*%z58?uOAw$TB%m8Sa$7j=+C`l|H&!FpQ3U2uuiUQ8u%ao`'
    'OkkwtS)|ZMb9-2g*85O(=aVl6Td!O&-@S+$5jm8{a|@s)I^(g71Q{zMP5`6qW!^}hHJCD>wF6c{h{cVX}ceS$SXRleaWmNYY'
    'O+JI;QbuvF_uG%^HHKe>o@T56L$5fP$up{GF=v@xm{gd&3p&=lqM<dyam6Wt|WDkJsF{jp*J55sxkaezOAMh!pZiy)vv2FRt'
    'JE!4qH@Nzp`x0l(RzV`>NS4$a!4;r>zU5dLR#Zz%!a&%ZuVES1Wnk~sP;`}y_RFoU6FHktjFMU#niFjCpuro{%MIEG-~(kO-'
    '^!Dx*&PP!<F!FV>4Nq@`WSUMSumsw2<)Oe?oM$_4ESO!lZpVvQ@m0^znXaE7fKnVY%G@)yiG2!klO$2n-0_ZQ`6BXlVBA{`9'
    're4p?^NAs!AP5FZkUkEqAOP$a2mWP??%p;&o<xrD=|eK@kK@<rLoq(iiuC|`;W&Hlzv0CH7aWIY0}%Gh`6m+OJdy4w>=RZn-'
    'QUPNdp&^rUx*u~tpn^2_$NLKesgwqu&-~Kb-*^gfAYU;E13Ga6NDb~FPf4fY676|zZ`RK^WxVL{Oga8;3E)^<^LGXy@h-%Q2'
    '5gKe?G(!KnTL0q%4--iY~CR&As)a;+ih25qFvN$FlS<=Dw^a$OD2G@0LtF$v&k2{(L`u>EH|J^aJN_@C*I(LG+1j%O;_-N8l'
    'mKL*UcblOp&;W`03_qKuy6KzHr^j`8*12<ZPJ@Yd^HiWlrxAjj9}p#&~)O~C;iS=6+z$L{`A#Bb2V1LQGjeeH;svHd0r_x_q'
    'YJm+^`7MN=j&(*%9LB4GCIbwnFJLSjw?(zPBa9BxX#6T!QR}A0*4;GNel&J{>ia{eN7>1yD0=Cin1N=~=pJ*SV<^<u-G{omh'
    'l#T2X`2Q!;W0xL|d>4WSQ1B~$-vR6E0RH*dir@u&&}ct#@4ye-4QstteD`7N>t!lmZUFydkru1i;%hPOKLZp9O5TYDZw2HZ!'
    'Z_kRo(9l&Q69_rdZItrKVLr-CvZ3Sf%HUw0RCzKf%3k7#r}HJeb|9`41zurgmUJcE}o9@^-s$%f`oApiKpp5cKPL!U#9@(>*'
    'p61{BQp7pmAqG{DKQTn0)^W`}-$}U&aDTzb@n{!Pie8dJWvE{)iGmT2KsY?>d0=68sq&h<on(rkQMD^nmo|r)p`8&Kim&I_|'
    'go+~+-+umbZ;K2OG?W%9B^+++SLjz5Wg|9s3aY5*>9pMU?5lQ-?aetq#T|N78@c-O#_%Jl(qA2fnA{iTa8d!Kw0yi4wU{{1b'
    ';Te<_hM1K%vJ>o8~Y}(2>$gQ7$N}v9n#Pv6^xsxjfct6ls#}R`p`^wzk9GS(EDIg#Qev`$cplpJ510X@%<@o;joc{d#2fDzz'
    '?5`@jBYyu3vh7}Te*t@O`5c)VYk!PRP9Xh9iM3D9fbe-=;hoe+U|=7g6<$*;SK&WQ>7$7u2=Wd20r5|g(&w19gK{7URKn?@v'
    'cEo_%l-iThtU6V9{~UP`wIS>iX(~!@%^WucfD(hA-(~>IhLllz-J^f>Qz3$@95t@M=FmIBp7k+APs@fnLGAx8}ry4(<AN^Z{'
    ')8}Feei9J+lP_z}#JoZ>(hnp#~7a-%+2&@?HG<`+Zq|zsdy~a6kwRbn_6|xyySehW(ZN`(K;;SS0Z@uU{SIl?-1T9*%K5odM'
    '-b6OD~4|0Ctnz;pN>R8)dco?!%eI<fi?fHgKEfWLe!FgNXobG=>Y&5Zcn19RryeQ(3VAHFQ}xuz%hzs-F^d=Dhj?>c~>>>d2'
    '69`F~}xf7^$-nc(E*&*Jk{imud+vLQ+B|j^y9js9^gQ)!Z7jUQh9QyqGD}|@;8VBzM;tz;t6u*N7RpZ}ZcLgF}XcBpRz#zZB'
    '-mbsd*h4@daMg`seBDcK@Gk6Ah<`8kjl~{+RrBxj_YX%rq<N9Oi^3kC)WO`x(<#41+a~^7F#mGCUU(e%Z^AC|E(HD;sF%3~#'
    'V>HYC!9yJx$mZJ=ZWLbdXaPgjT;!i+W`cHcY%ks5{ePLfnN{35D%TPN5vt6RXx%LV~g4&wlj~Mz}!PVAqA1heO6G<B?p`EFL'
    'wX@1R|RD3pIELzn;q_zCYFwSp3fgJ<R?Ic?5r5)H}Qfm63KL{NDrl9R&EzxPGysU&A=@U3nlWcZ@(Qcjn6X&xZ;=|0W(<_-V'
    '=yUa!F52XP2+!N0!WQ*VIsT*Bwy-?xANmj3TC_V?-hYvnHZlePVP-~P0?1o-!3$h{9edzb64;pDMzft&}?V2vP?{^IlZZE%Q'
    'SH9>9RI1GR9_Z;FO{O^175Q+(0KB%F;e+DH<z)KMCW)UQckKkdMflb`IP{(D17ZeNh7-S{e3VPH39TX2B1x1p?d;h1fTHG|W'
    ')01H^qu;fCFL#6edC>cK>*v)7oeWnNgQWEKOWW8G&(`+a@bLf=2##SvW5K$_z1Yhc#Iq`W1j7TMnP0N<ub3K;`F1DsRPht$*'
    'IoD#Qs2h(%ZA|hxbn}C_&Y)LD|rt>0sA-_geCOdM*Jl5J3RK41%HW@)_;kV>@&#RNhXl5L{RzO>)(4=eAL7De}ZuH3PtRzyu'
    'CwX$QOp*0Y1NB_@k43lVtwqsAN4#%im(>;o)x2aAf^bdA>h^!yJA!_`lwP=@EwxKVWynZ$!RhKi3_Q*!^|i$a|R|Jn!=Tx%('
    '-G0Tbx6XuO-sZ<)(-6wNg5B0ej@@1Nh$z`njA&wt;KAJ5?B?|*IL=eOi1_{t?Oir_=fzfQz|%>364%dx~O8Qpi|^$Ndne%1Z'
    '|ljfN(_e=O<e%INLS&=1v*4xk8|JO?Yw?hB#A0@o?F5iC=dMNZCncyMuJ2=1O|N7OHna3&B8{$vlp8=oc98=r7;_q<mp8y_+'
    '5J&(16F`3`6M_=pTcDTS-21ABTzA;-pa13@<o#dff9DqLZsA)t_&g|vKN^Oh928-Hk9|Q`6;!{<-E3arDzI8H=+^G0E3=1tt'
    'o{k31^|k&3Cg*R9&rEm$8Q_{{n>@y_Zj`dp4Rf?dpsC;)rH5OJNUGT#1DH47M^=8`51V^kBoOu7{~8;kbI6o0sOC!|479SVS'
    'EM7!u*fh61;;?Eiv~T&Pc4T1Znay^6&ioS|h{TrsD*Q4l=zOG^5V%^trvuY{g*bm;<XR0`t})6J#M%BF6S!d`53k=R`peg?I'
    '3Noh@>#Bc>8xiuo1v2=|KgE2zAz$IChBh901v5@dw;@VBve#|#=5I%tu3*R)Rnct4uF1N`-y7yfb#d7u1g;ZK53e&5W%&Vl='
    'z$*F{5ek<MEvqlfNv;QUp#jkD!+0y}@l78bd$@`!n0+mjwLemvGFx8;36-46G{(MTp+P{axVBlL|L-#}5du3(?&Zpgvs6Oxg'
    '&F4?KUR(Mo+XHdm3<%%>@yW;SZGK(qc2l}i+54lkq|L^7wK|O}jX`}}^ap8mbd+meLn%^<HVw5rupm3LI%N_|zmGEJz9J0eL'
    '<(sR=Rxxxn?z%5w2DAxlwFsaozEv5r#-CCdXXlq3$wzZQ1N0L(HG`)A-?SQi;EjY4r&v)kB5$Vev_`r3t9F;D|^$|3QDBBU;'
    'u`_2$4mY!9Z6>o6EeA5Y=fjQ)V~yn6A!VY^v$xDCH-X!tEfQ!%`@cJQqRl>MzpK2onz9Qc6)h9xqg65*r(Cd4~|>)b;bLSxG'
    '&^>nt0=aOHSPXg5_)^qH_Q3SBqxX2?W{&LnXr8ZR~!a6ImF8DmM~lgU1@-d0B~28^LARzq9dy=>4hWR@`1MJ2&PaZBqnqkc~'
    'frB8U$VH+&zAW-g<uSH0;G^)|zp3j~n-P1NC$&Q*+<i)0AP5UGjYDDV|BdbRHEGz;wK+1VxfS-fyF}Ymi<M2ja7kO)t8#T^)'
    'uNdYs{T*M3$NPOSkv}bk_UVj3QY5x@;48-v*wSrb6Js*%Oy7H>L?O;0g*=G1ma|Mv>9E7_Isus+T+AKEA+Xx)#+t2_ux^;#q'
    '*|U6xBemFW#aHKRw{}}J=L7F<h|%$?H0tuNFZCwh2lOl*=N_{iox?QHh@!wPwQ|`jF)oUshi!XtwXenMfkbr_$R{*CyNV0uK'
    ';|{M%Lkyq;&K)LG0yI3~^~EG=hmq_6F>VUcgptd#l<G-RhoE-nL>LxzKLD*oZ<j(mf;mVp;}@RjzhE4hXcYuLe##d7+Uw9m{'
    'lzxiflI=yc?!H><M^GPf=f6`(S5MX$PP_qtw(f-qk*%sQ8WFr3(&iA3yh)B1M$y_ymLjYLt7Bf1*b&clXn>g(3IP1UkfK<-@'
    '<KuI>0^K>T}1w40<-4g2xVXaxHsG0-F!cE=at!)fWjy;;K)f4UBauU`X-cdOZB3i^fzSs!)7Ps?bR2kjG9d8^7X{uf)#sp<n'
    'aX^IWXj!80T|Mip%!SA2Lt1<}?6O6S=CirIa2v~w79ZPR+)zn8*G1M9iRDgKrc|Qo&4`TrHfZZePTE}aY83{X)E2$qi)<>yU'
    'ybp)%kP+7>(-pL)Tm0M-D0wwI|0-sR-Xhi$5H7hLQ|zwWJw%uHg9Pjih%Y-)H|a?GprqaABqA@{l(_Mnui=Ai#IO_yNhtCG}'
    '{ovMp+z<OK50(Op2XC(Oe#>c(#ZQ3>@K?4HSi9NX}nPfzh@+Xe;BKKuJwi+@z{)SKZEZ(K%g(^KsOPugn*lTWEi}@D59m<Kn'
    '5q(1p{gRX7lp(5B|+sY!j73w5fA@FdmBcUzh9oDw5UKRRn_jR;93fkrgP39Uu7noZ@(FsBLe;a0vZ8i)D9-mXrg){D*6VDbJ'
    'm1)-$P95(J)kIl+)yB>x*@j*DN5^N)Tz9<8>QlE^Y?jWunN}a+{ZidGq-nPXdoObHF@D(X<=+<RkDc7r#wed)OP+y#&6&ic7'
    'kz*y}AT$PKADqvFZf)x2>qHMjQqkff-dwD&5r$hW<dvV@Rw7v{*+^oNK03Ck;udRwQ*BqS&jF<v=4FOTpZHWIw?$+U@RY(ZA'
    '4a;~iw#C#s94y=DWXMbvke}KL+L_tXM`XP4~H{@NqMF_1+iQ`B+7*r9rMr@Pi;JYZguLRfhLSjMN}ye*-Lz|#j7|w9h^54bQ'
    '0a8)m%2L@o$5M+5Wb@Y7$+qIBVE2e^vNel#T5RsN89mJdEX$HnTnKip`XjNbDhOy;2uaLvuoImXG;oxztwb6*$;0H8no0@=#'
    '?LgA5<FnOH02?_O-8>@*7X&?3jF$%3)=^VM-Uo~bXW9VunS3_@;AX*tWG5l$*MfmNRFxV7WBW1h<H0j^FWUNV=!Q_XqJN2bo'
    'PF*Fwtw~cOeu-J3M{dn#jIvtj!NMz2Ywj(4W#79MNG-!-OQ@hSX3U;kjmK++5!dOLVbP&2>@q^u&x4~L}pC48mP(76J=hR%H'
    'x|PZ$Gb=U(#!@vN?JA*qX^{-Q*ziV-)T@4f&|YUW2fdEQ`8M0eM>l=eUt>K@t<~F}b-IDGsYYg7vdbRy5G;_jrmK`frCelF%'
    'M(G)aZ}VxU&rGk!=|s4;V67&w5W~_FE(viYNWO$hKQbSrJgJw!O_vsCO$&$neHlfQqFp0Uj%BSp>MPLfZnUijFGP+6^SSwX3'
    'jR>PqrdsBQvC|<3LgP&Mxk+wNRHW5kMVW&0lP?`@?cs<(0Z|zz1|?vR;cPcPwZ^O+FGazI;*r#tj{wZLGmYhtwML%Zcj}hZC'
    '&8J46AV*s(CP@7<zl?NAR{#ojrLQG*@5B>1iy54{sXB*(!MUmCGo8uRpGtZ4D+Ex^tCi_#3*tX8NpRxdSgGq$gy4u!njGI!1'
    'k{H0KnhDg;9kK;3|cpC^~qqL81lU+UT1|@?n6H43Z!2IgPCZ^=`7d!}77L&;1K>-ld?c*y}Za8beS^4>-TqQ&M<l61#R~zye'
    'YcCQ(?tnXsoMm)#(bQC`Hy~udOpGqCS2>MLq~!T%-4u67apZdML~zruxB84S+jPktl72Ss;6=G3r(1>H8CIx;FUU-VEl#uDn'
    '%&U&@F_3s-OR>6W7mD+xHu`JoTY{;Y!i>b#HM+1<!%3Z9m?^;wcf*SgBP0}QRy#d<<YXiyY*z>T*K{BJJZd>SQ{Kf8@ajC=?'
    '&IWUdh;_a5zncq9^BI4iSSuY9%m>Oh_qXbkY30FYeA2Yv}lBm(CWWM_a0T;y`?{X%q~N+QqM{(1axT+WBVY$#z7p2#mmbeAs'
    'CY`-4eNYYyf|ia&M6!g)Z?il{TQ7ps1YNV;lT+7_n$L8dOn&m>OL^)Nj@wVQUDJKrk!i;a$>Gd5urb3_dro*AW<EyZ_7&LSg'
    '?8VR|3!qp0VK4D<%3A^drCF0Z#Gx)%8`gRcplVT5xv086(+w;}<rQNY0IvH`qAZ{&@P0y4gFE*oVaqgGdP=-DaaczHs`MSnz'
    'Tih_St&lf?n4MPh>8>mmdOVn?njYFM-8gq(=L&^Zx!aM7m1tGsW?M2=bz1niE}m^U?oP93i{a>fP|`oyl&6}wRI;b2!;KRiH'
    'a*c-*(lVw6mdMX^fTS#)!l8fyLl>yCw%#Ifc3HL&hcVq*{qrI^^hnu=vX(`9XoC^=x@5PQd5eYt9MO7!Kg+0UEE^m)dAhuc$'
    ';2YT9!GPJ=L7ffdzP=^<~LSg#7v(n~>0cKxruqX_jKq;s~21+-NJg$inR-6kiv--TAmf^h6~N0H^*kA5?Dcv}&O#=Ix&QQ*l'
    '+c3x&Lzm#~CTtAy0_c|L^f$gF2^>dadA535>7bAwoXg0%GFrsj%1Plu;mWR;%R=fvJ)+o*F^xK$5oiIIA#hQp;w6I>a<k5Zk'
    'LxMO#lOh?k2kq;vbQ6|cYF9J}ZX<U-w_;7Jf*UP68UztKXg2{wdPB&4>!boM6adm0rm_&mqAFG)$Co@pFHx8Yg3sl17Tm~b-'
    '*}L%=W2-X57NF3+v*hZR?XZT-H~h55Pev2^bguTdn{Ycm^cW=H9*>;7Fc<N$H_wyGk>O&~aAzH3Bb-VRDhDg)rOd%utWabx)'
    'z~PpT5O#c8)+5lmpygFu<Y(K$WMCbQ!7JcinT3+ZLZ=mS~?jq9+eBmZCPBV87*868WA}gL8b^jo3oe5`o<0cBQjS~nQLId*o'
    '_{Y)Y=kTcdC2Qez76K2_m(HaOMgevL58~UaaH0<w;PZU!Wi<$ZFtJlj?wq)emeO9yMuJC6gJu;1jcBevOMH5yPvcWv5=V<>|'
    'Upw5TXjR$wBTDQR3Dcvm*%lN=wDgTwAJyjG!Tc0Qi<DtM-Msa?vAeC1%4@}>A}6T4Nm+uIiQTR9Y9Q&BwT&DsMlwpzOdJh3L'
    'Kc7DO1wQZ6-Pm|V8V55D?Ru0lT-yFkHg@fmv%~7?;Tpsp@gGRPUt4e)cWqLCR9<R?Pw9AMya02!%YtJ2~Y0IS7f(6ydwUB6V'
    'qYmuL*>gHhmBOW+8MWcFIV=`<p)(l2*bED6-W^w~qyu?}5{)fS@h#Wyjl%r!1WvqG8);hUNJ{m>`AIt0BusD|8N{=MSD?>>a'
    'kK%#95jnn&O#GT%ul4IBfFMVZ6xRWd>5JNmlvBp$`+6yQmM*R03oG2sa^LSUf$K!Dy8q+q=n);a^|){hM!LrI$Vas?F+Jjz('
    'IRcX|_w5^ht6XO%ofC^t3-N)f)LuP1E+K(m0w^aPwkA<M?$%o@$K}nJ(PYQyN4jsHBF4C6Qi0s|iRQ5;}1Lb9rgPii6&GwbC'
    'm|dvB=;oTn$8Jx&Rsa%$X+H1=yf#aqim>4aBRqnaIb6g~QG*nvTGP*&&bMkgUm@MykB)d;3`w!A)=5yH1RG`T|2GTj;_ZIy|'
    'x25AsD(UEp}VRSD})7#Ewk`qat3%kh3Yt&9eWp&GUrdiw<<t$gszSwMCsl}~<HC~7%q>R{GtS?oDBo-G>1<5s|KvoZr3h)8f'
    '(Mdde-W3ivgWC|>kdHR73YF_c6`fp+vs^sBqmjZP*V%56vbLEV7_b`j8t+q%e%h-0ai*c^BolMyN%4fXR#0@wXoVtlTl*#i?'
    '57Z#fahLS9gDjbjR4UKM}}?%xmZk`?ei>(9NTs3LeVvnSeGlJ)-b0?qBxx=uJ1(9AF&6RXbu&AT>$*35MG9<{#=&%VbCQkj_'
    'qiqMDj6$h|gz9VU$bvy+lQ$j44R9@Mv8_o5S>;zNMIBNuBqs`Bd_)ZZlh?c#$kcGspMd6zX&6z$cE7v4p+WV%xJef+5+u1x5'
    '3vR)2+LfW~A-9wK7pP;U*=2DvZeWeS|IK3w-gA?CcXuw0%7n;ScKrDlt?h3EQN9~8)All##|wP34|9uA%IW{|ShQu;*MRV-S'
    'Xu%tX(THY-xh4Nt$0xm#K-4AILla_qG(MH2YE|jENy;Q5yiuqSE9Vo?E#M+jV_w1EP?U{9IZxHYPCfw@PuY*``U1>y8g$1L8'
    'H?8X087#o?un2bQU~G`&_VO}VRQ`Hdz^IoxjtcEkvAXJ}t<8*Ig0pC^<W-4^QR+<HY$UX5=81OG3?F;_CH;=j6jV&b_!F}3U'
    '-Rs_%*Tp#s2Z!H>Cjv_VhCx~>dJYmx5QQ!kL3_YN$t*u;qe3?$HxnNjAtiWK~fyv7b1uC8o6S`HbK`~Webk1K^lE`Yt$6ui>'
    'qu4n6{gvv7Q=rE~#@YJ>Q=3g0P&yWeg`;sM#3=^_@9j!gPz~E3I^9nIcN8B#Z<yx&e{>i8yY`Rw><Dx;zj0A&^TT=T7x~%Aw'
    'Q-yBreN-KnTVQFKi-vN0=P&*uPTmFUFQ4NK^{H*YjrbtVF-Ir$m`!s)h`n^iq^Jj_Kxoyc@<r8C(?uk4n&X?wZ27(p+0;;96'
    '}z5AO!RVdJ%1RXV}E6%P|;EX;dZ79ZqO%a%S@PSwzO1U9l_sxjDk?<%3S3`171Inv(O77sEi>pO*OUZ|HT4N$~C=K%&twe6f'
    '25c=3+`G7KsF{*qyrt){<z}*0r<rnImv7n2I3l%~NOQm0_ZR*2F`u>Rm|s}zqNVdZO3TfgbJ2kuWrtdGPd(z;(Q$?$nHX(-j'
    'Z<&E?R-MF4*0uapB_eQlU=4lqPRX-(-XSkfgF%f;!-r_&?c=;uo)S2|5JRqTaK>d(YTw>w8c=8slX|efSbp;GL`!ioQUs==|'
    'Ok98pAhAU7d_|nph``FE(qWQy)Z1a6%ENc|ls#nrD^Wt~a6bD0CyqGF(=VwTj)+-EOHqONWGJWL&?ji_2uGNRHd&Bmy3j6r~'
    'lBHIZo60afcnH;Kt=n_!3;(|udocv$VYgXVRGB>OUs0@SjfR15?HqC35t#=En~ZZpr)G8e1L;<^%I(`C`29BtQ%8EObZ#O+b'
    '{^V8n-f+wPhK~l>ty^EMXB|%`g%<JHbO<r-PJY}F<e9G*mCqvBdW7<42F5Kvw%FCljA7tbGNJg4i>s~|XSevblv#D#~_{ga$'
    'vAg0j4y#Remh5IN>KK}G249`-6C|_^?dwzOU2;Hcn+Tdg>MU#KE?4q;lPrYaI@LZT_qgE%tEM2)jL`cL1~2q^A(Qv9lHbT2>'
    'S|Gp52+r<dj$+gr0AAoUbQh7RiPl-h8nqAG;3z3FE(f!5og(pRmQRq+24oH4Mpz3g=oFn@WcAq<j*5*Va-v>a+}hMUnCFPq5'
    '&5?Av9$#$K(nuYNOONGauY?j4+0hRwRbN{;^c9>p-RAFWx555~}kIUaVKl&>S}o^`x4dPs?fG>eQ>UuUs}WXxzAvAT^_uUNn'
    '|5%aNwkvWYlQiRDl9j&4puEpk=yYVOEtrsv}f+ii9yopSdu6T9!jl(m{$C}(n?28J6n?I-n}j5+5WKE%9RmzRl*AshDA$R(F'
    'kSU}nq6HPCZHs4i11Dq{Fa<guwl%e5vn|pQL8hUtnod@l6W1(YqY#;Bxv!{^TDgDB3-xOe0NJS!RS<;6~vA=-F3+8Yj>gx;='
    '8B<UnOt$+zn<DkChHYX6hiEcxj!Wug2S28{XsL$v4(F_I<jlm?$F;~Ua^mLi?CFnP)S1dPJ-bS_51`c|x#$+Chvr(p$=n8>-'
    'A3V4R>3s~WxL(UDM4=S#h4c>K=-_?5*9EuBJHMo8mK|78|sUN%CXHm02a*-tJO~Sojt8CFvjSqxn0gG+4{DvrLNKQl$z`bA2'
    'o`IgLdqTm^8p_Wm7`^9MF!ygFRAV$wsRf+oq(F5%M>aO(;2N%)%rJb5<!eYF$E-s8@1<-rg<l++N{n>A;|g<iXDJUCK|Sk9K'
    'yI-_6I<t#zbs6H&dL!DOv8nyU1YT^3HU))DRSx;&ckaC1U7XCWdhfT#9&TkHYqbj~2;?Tn+I-p#z&AbT>Kz-Yb!^Jacz?Pzp'
    'ZY%6012(gTZ+j$5U>dGKKZ9}83#b(y^%Q&RxuVg8Aop}e_VEHKFkdwAmXqJjQaXq@g=S;q}%=g8)%gx^h#F$p!q?LGfZPuK!'
    'o>h{1rNYict1M4KMWLQh*4jGE1}zk|oE#6?HHW1vvA#)-j?-j(wDNOON4&-5voB&c?^{6K!O|4L*{XByoaSNceP$z_A{sBqe'
    'mn&$&Gi0S&!umZYHr)dnuOKSu_c`?sU({|3`_Yb$9A&CCMojub7yXYYzKt%HP2n8Mb26cuc>qMA{;vLTWFUq#haR(+rBHCuC'
    't5QNXd#Fg?zFyfwh*`CsG$M+(XtSp_{uTwIf^TuV+?yG4aZ9M;o5-SaZD+HKRK}V4CT*#d=I$^o1=0WDk|Ss&g1rOAaYkG2R'
    '7K&<ZKqE?by&^P7EC_W%z~<$m|nD;5JoGPtqRw~gBHJBzd{-9k>Tw;KZGe0DKA=lAPtJ=L(b%~jGWbgxs))b@f@I(lytXw8S'
    '6yn;+prwgv_m%an_DAihsZtOz31J1k6rvW@YQ085mX#tJwu?6p1jnW=2mc7UYsEMmfxJf3<x-Nzyc@}|aJ8}w3n?4$Kz{u$B'
    'H_O`)wI}P|YFuUMj#Lk$VcF^KDL-UqeY`}$!~E*n$a=YPcD?q&=@QY;$wC&MIwnFkNnq{g>%BNkO-WJE^)kv<kL?oBH-*}OE'
    '1j_yn}sY^P(B5KGuMrQ$0=0SNSzODK=R^s+{FdxN^W|yqv8#sT;TUu1a~v`Qbn`Mq2%;7bbVRVTXl!)$xHl}ZgtS5*67rWqe'
    'R^4NW=R3fH*E@PJ-uYp)w+qG0{Q51R$osej8|_?lgy511)2O3)iG*TFG{!xtYKRDcmL_skPrbIw8M29pu_6JSgRS?xZmLc?V'
    '3O_0CE%bVt0tv*#>#Sjvgoj?B5`GT(?NbM08UPE|w;PgC$3btIx6#43aw)T`w}ItcBTlRXJRyZA62N}{o&k0KeCQzFgmgx1-'
    'lH6eSu+A!@cM>@LBw%<SDq5I02rrRbp!t4F%v{MdE%7@qp*mV@UOwZ)Qa5%PR90%$t$vlQrrFbVxM}|S@;?NZ)AO#y}hm*>+'
    'ovy~K$>RbR{OMZOj>mLfwi1Q+-jEliTO5|SAtyy{a&57M7W47NzzdV+b=wJ_;)`1O+D#05l{r<8;_YEQC0)ySgU^THY`EDT>'
    'e`_b9q*Rokd$H5WN0wjXF4Z7RaL3L7+!2vi7wGkr~9o%Z7<ivW_+BT#<3C|G8^;6rhsJ~vXtuXRte*99M9U;A{C<M>s#~!A&'
    'Vp1s`QL-NS1QvI+EQsg+5$8<IYx{S2`wv<?VL$ef+R1G(|XD6}j<nCc0F-4W-kI7_ae7UlP(0Ck8p4a<a9;Hu7GY%eqRn+PY'
    'lk2jh@?>(8WlHRGAHW>o<8gJsC>wD9pdF(Z<?-3uDGw+W=Q^|WsrBRL~h+UGeK(9TZwp=EVPS2=oEfKte!KRAbD7&?HO<&qi'
    ';yTe^?EY%Jas`xy#)?@N*W?f3RGtHD{?JB#|CW5xnV`^4Oz4HxmS}DznN^<8=sk`Q>j227x;<>C(_-WR%wJ>$%L^ISMtTFR;'
    'B(xRnSh?Yn@u!1KyUZ*_CQ`^GqmAe-)jw|IT{62XhvAu8BG+i-GJGd#1kt?2WdfGZJ8D$yUiBoRbi90JOGoX5KX6)+mVoIdq'
    'xm<NA^93z(z(lZK2xnp{D6f^Oa_z@KgD?6exfK9)|xfv{fp|+krusj^8Wh}64N~Oaw<uw#JSL-7i4!KWO}95GJGtZodO80$G'
    'g+?l5Fp{U9)G#OlZ2X+Tk6WoyjT*)lvDtV-&FfHM6B=V-2edBb?aVZ4OY|<-PaugHa_eL4wzAm=+IRGyHP2(K|y_CDY}|AVv'
    'HBVZ7Af(^0PFsMdj7WtN^jY1u26?<<tfp%tyQ&H}}}vGrnTjYsB&oR`aoC0MJDiSp@v*2&MKVAl`&F_+j*bUB>4VTXbUg5r3'
    'C+zz)!Lr1YoBByTA<svCYj?-9kE7u}YZOFw^SQ6HZFkDsEKx8sQqp2xvAa-ju9}C5LVLjd2@5;tZP9URyPI968aOHa9>I(5d'
    'Q)ti$bZ~Z)sk)m@<=lECygE)ov<l&oGbu4Duv$}lZM{0@JKjDP<F7^0EM4*QiOt8A5Y+(HUgf5ot@p1{<N}Lx?RnMlFPFy2B'
    'HVF(AMWZLb@qki<jPLln_ewNK|-WA-;~>z(Q0|-C1pu;Y`J0(3np?HjE%liNt3N1H(TuCWX06iOKeD)S8Dw>0V5v+aTAJXCH'
    'vOwK%CS-g~qvym95h@#$Mu~bC#}FMwjb&=w+hA13jLEz)iK>$_z)9P$7y;=9;Q3CKV@|M&)QIs5ERqg5vc9FQ#z)-AU6}t}V'
    '%`X`HPPb}|YrcT^jNvPv3Fi<3QQwhr^tc3cLGI2Klb)uw(TR@&77;;YiNrSP-rDyWApikvFA5a^<pwzjVNU}2L6qGb<r-`yJ'
    'C@FSG4rWh%L7AvxR>3BdYymb?qX$1A!0ug18^9u@J2C$-7yl98bzEIhY-2}+`RL)}6c4uKUx@?pUT~PDFbn;1a+MX=K6${qw'
    '%Daui_}x($b2!U(V#Tu(7i00E9il>Re2<<>c(-y)t$HRnER9H|dCeGl_YzJo61lCk2%S8V&yvh`W|lnmcF827O02%`Z7x`K)'
    'gfALqy0X)Ma!c7_C;tv80FywaE&=;o-Wk6Aac+Ie9X^!s998Z&3W2aqdJPjb7UUFPivsuOw80FbV;qE#nM7YJTDi{tqkU<tv'
    'Aw`In{^nm{x{;o9xn;R(T^60_sFBZOb@K&PGLnO6VNzR+r3VGY>Cr>q5+c2WXy&jJj7Kt8AH|M5_xk*C)uxD#tE3V6xbejYD'
    'ok_5!J+Ae<ClY?k#4ojR81yHUEZA%HU+ls`2HkaAJ3G^Vy$do@c<*?J@qiQPzP7b&FL6(e%%OQX=F<fGyGLKSwRWh@JZvpvk'
    'Mq$dGKP2eb>bY`*5yMSs{7-h0LcKi~@Zz{;X0r$IwL%lJ%m3oZ}FhYrHp@q=Ei8)KnlM@YFigXsz71fJ*Eg7GnlX0EsYP%vb'
    'y&6)XFc`@5OL<SBIGLnu33{L04n;gyU{XfKV!PTcvETc`2oE0<$K5K2=OYNYFe0iX9EYMmbJTL0$VYnuin;cgSZ8kOh!(k2^'
    'K5oFMn_hO1=7iK@s{f3Qxq7hHOY62OL17G((>BVSm-cV+193u3+<J&KP*wA=p|xHBZfDsC|GsFyF3ZeCn%Al4|_gTnDvVzz;'
    '1VKVA)J<;tX;V4Xoh@B|gHgYmLQFT-M?Dad)?*&%M#i4b?1nTWVKo^%Pee2Ytp?Lq>+Vb@+YkQgwFXVl~mGUT+uQ1s2)zk~n'
    'W9)kSBsnHBv>QltHCg2<)!G=#Nrf?ds96g3^1?{k5|mKwUTadTho+7r~Is9rgNfMPpp%gYYyO(#a7(8Qv)+c(J&+$&c`k-b-'
    '%4aTSZVt>Qc+%Zcy;glEaf_Za$%+3;}LoC<sM<x1fH-G$)uOE64fl@n}X!LeTQyVnk#`K^fi4naE^_Y#8^1DfECprC=1MF*1'
    '-j4JVdYM9o#cZruSR&1!k=Rzth-<p7-a6apHoMosKnc-9j2(vFzk7ybgEF3^xw%$5CC-wTXi_kh-rLh7Ki4bOq6y70b}XrdX'
    '|;Bea=JJg0)yIi5^H<jApxvzyA?Q}>*=U+P8fE*M3sBm$+MS`+TL`h%lGkvhRowZl#tk1U29~6C=qMSGq9scXnA4%>S*k(e4'
    '#)eOLHJnK#&HK^AFRix770~JDlI27xD9qH>yjnjZG>V+%Pg!zJt7fSjk!K^a3u~N;S2(s^}ar&ug-H%&w58<mGbRvNWD@r*e'
    '<Tj_^2Sf<6qh;TX~?0~DVo!u!=>H~?~Ps@fZnab6lOAtJd~>kzAhtwvaX8+2sX<JNAnv68pL7}F!d^U!8uP#mgWN+3E}ohBT'
    'AS)I}s2w1ue2l2CsC1JZgebAj$@~pySy1q9h3#fo$*JGb2a-)Umos(g;i7m+e+XT$~bbX-h{o3MZgDItyfKXnDhkHvYTt`dL'
    'p*L?EsojEd9U$*kNxD;mQ&5$k@nW|<s_4)-FOc@Brp9g^q_QbZL-k`kR~F%fcHN6?qx=5vJcQ7ddo|Z3a@rLfG*9(~xE0ZaN'
    'gMOAzM3RL{hsa~hxw|TRhN8dGH!T$HB+t`np8LIlXE292C!5~)64m2J?J(QDa5JK@d4^Ird$JlpF^*=XePZvTv|Ef(RgXS_3'
    '9@M+jAHJpEiy;<3a-(EM&t>xR%RZMrR^XfQA@kVEAl5pPUEV`Kg|0o@p>S0Eh`6cyDLym-kX{I4gSE`$*N&N~LY(1Ub6JCJz'
    '2NUyej4OD%ko;((G?0ZoY&#+Ij?TIz8EgVcu5I4!yr28n4@jd$stnO}{_Io*Pep0(YGg<GW3<q3(m85cPw--nQsc^!hN6O2J'
    '>eK{&$%X+<qjEktYce7CVxNey%xE0EQypCN{No03W_i}6{9BTWrOgfv<l{;1m$FW<=)b4m7&9RaFrP`U#=J_a?)!siyjv9v='
    'D{Ut0D$LuL^f9&dp(A*_Ua?lO4xB)#Ll_3LL+i0I&Cijeio}BEx&UlinPhEe@dFWHfXdaKQFc%>%=MBqZN#z%cj;%B*=79go'
    '}<A<Tf5tZGCr(iX}4Hb<~%k}k^NkHu3UCIpd`d35Id<;vL6j!L4>L|Gdp^rrEbnD(iFvMaXncyn})&pXSh-C#pHtKtT%Zk)l'
    '!?YcV)wjqX<2?B>M|f9a|L<=$`n)WE7TEG_YavIN(x|R;k-KQg|UY*cGJFd7)RUkpz;g1(DSvw#{*0+QA_!cSdjP3~PfWdRM'
    'B)wA-y~WZu6?2c|0%&@2X@B61#&8K+)0mPtqO!eHIV@IAEvuwx6K(1#P-I%UkL7cZ6l9I^0v7%^F$V}2%Y!SM;PPD7BVpU!~'
    'lmT3=OQnjox#VYS$V<q_YB@ys0NtI)<x#wHwCWY|z(cX{fi!77cgwfft!w}a96IE%!J?EC3H(IRb2sYIYDwSX7h~6sJ;p*T*'
    'O;irWUJp*^i`1||Ihpypvf=q|w7Ky*TOMUYMO@MR8Ec8X)pQsx<%j!f%fH0!Tb{)BertuETj!}gA{OGJ+nTPntsTSVGXR=ew'
    '65ymdf4W&aHdE$lCCfh34<-}m)`|cWF|;yh$g13h}dg}IKSIW?q}npW1p!hmR~M+<8mXqJ0ZOj9PTB_SrM+^wrPhdG&-WpH%'
    'sg+0rOy-f?QDcKzzwunSs-2?^rAyPP*@3ae?GG16lEF_H22Z$;!rEw;Ccrtt#yH<ayd&_cIZA=Q^Os<*WE|cLuZDP%|PJVPi'
    'ucF$IqyHcS(VUQ@C8Y1(g%&kd^49u@i}ZXJIYP$hrQ;?>!?3u$yyQ3wnv*5_%SIA~yIE{7uyt(paAK422j1#kv8JC0viL0>-'
    'Q49%Ye9TdP8hntyvwRXU5H|~^uu+d5EvoN0?)NL#AE;;;>xJ%D|_b~~);oRil=fKwDn00bS95B*ZW<B<cY!R6Q_4O(FfBWih'
    '^j53zE;-!E#masD0sf&#9}IK9Qphj_@yRecs~8OP`MgzN+4nn{j~m~@Ubmd*9i8`Ig(2R5QssG_|NaMM;*Xn)zx_3tuaCzqj'
    'kwM_&d2@og7$I0i}(5KH4xR(h@ZDMzJ6T4BYwGv_uDle<#F$iz`h*QzTXNtIgk4vU#zB?Ua%a4sIr<9G`WBLAHS%`MF'
))),t.__dict__)
from itertools import product
BUDGET=(*t.BUDGET,D('1e-21'),D('1e-22'))
def upgrade(g,packet):
    _,c,_,s=packet
    deltas=[(m,t.vsub(z,c)) for m,z in g]
    q=dict()
    for i,j in ((0,0),(1,1),(0,1),(0,2),(1,2)):
        q[i,j]=sum(m*y[i]*y[j] for m,y in deltas)-(s/3 if i==j else 0)
        q[j,i]=q[i,j]
    q[2,2]=-q[0,0]-q[1,1]
    T=sum(m*t.norm(y)**3 for m,y in deltas)
    return q,T
def correction(p,q,x):
    _,c,_,_=p
    d=t.vsub(x,c);r=t.norm(d)
    qd=tuple(sum(q[i,j]*d[j] for j in range(3)) for i in range(3))
    return t.vsub(t.scale(qd,3/r**5),t.scale(d,D('7.5')*t.dot(d,qd)/r**7))
def native_correction(p,g,x):
    _,c,_,_=p
    d=t.vsub(x,c);r=t.norm(d)
    terms=[]
    for m,src in g:
        y=t.vsub(src,c); b=t.dot(d,y)
        terms.append(t.scale(t.vsum([t.scale(y,6*b/r**5),
                    t.scale(d,3*t.dot(y,y)/r**5),t.scale(d,-15*b*b/r**7)]),m/2))
    return t.vsum(terms)
def qb(p,T,a,b):
    _,c,rho,_=p
    u,v=t.vsub(a,c),t.vsub(b,c); delta=t.vsub(v,u); L=t.norm(delta)
    d0,d1=t.norm(u)-rho,t.norm(v)-rho
    endpoint=4*T*(d0**-5+d1**-5) if min(d0,d1)>0 else None
    param=max(D(0),min(D(1),-t.dot(u,delta)/t.dot(delta,delta))) if L else D(0)
    clearance=t.norm(t.vadd(u,t.scale(delta,param)))-rho
    line=20*T*L/clearance**6 if clearance>0 else None
    vals=[k for k in (endpoint,line) if k is not None]
    return (min(vals) if vals else None), line
def assess(g,a,b):
    p=t.packet(g);q,T=upgrade(g,p)
    c1,c2=correction(p,q,a),correction(p,q,b)
    for c,x in ((c1,a),(c2,b)):
        ref=native_correction(p,g,x)
        assert t.norm(t.vsub(c,ref)) <= (t.norm(c)+sum(abs(v) for v in q.values())/t.norm(t.vsub(x,p[1]))**4)*D('1e-55')
    native,merr=t.exact_and_monopole(g,p,a,b)
    mono=t.vsub(t.field(*p[:2],b),t.field(*p[:2],a))
    pred=t.vadd(mono,t.vsub(c2,c1))
    err=t.norm(t.vsub(native,pred))
    base=t.bounds(p,a,b)[-1];patched,line=qb(p,T,a,b)
    assert base is None or merr<=base
    assert patched is None or err<=patched
    for x in (a,b):
        clearance=t.norm(t.vsub(x,p[1]))-p[2]
        if clearance>0:
            true=t.vsum([t.field(m,y,x) for m,y in g])
            pred2=t.vadd(t.field(*p[:2],x),correction(p,q,x))
            assert t.norm(t.vsub(true,pred2)) <= 4*T/clearance**5
    return base,patched,merr,err,line
def collider():
    # Same total, center, radius and trace; different traceless tensor.
    x=[(D('0.5'),t.xyz(0,D(a))) for a in (1,-1)]
    y=[(D('0.5'),t.xyz(1,D(a))) for a in (1,-1)]
    a,b=t.xyz(0,2),t.xyz(0,3)
    assert t.packet(x)==t.packet(y)
    def actual(g):return t.exact_and_monopole(g,t.packet(g),a,b)[0]
    assert actual(x)!=actual(y)
    return dict(shared_packet_values=['M=1','centroid=(0,0,0)','rho=1','S=1'],
                differential_separation=float(t.norm(t.vsub(actual(x),actual(y)))))
def real():
    import tempfile,tarfile,io
    with tempfile.TemporaryDirectory() as work:
        with tarfile.open(fileobj=io.BytesIO(zlib.decompress(base64.b85decode(t.EMBEDDED))),mode='r') as f:
            f.extractall(work,filter='data')
        manifest,records=t.file_inputs(pathlib.Path(work))
    out=[]
    for e,pos in records.items():
        g=[(D(m)*10**9,pos[name]) for name,m in t.GM.items()]
        probes={'Earth local':(pos['Earth'],6371000),'Io local':(t.vadd(pos['Io'],t.xyz(0,15000000)),1000000)}
        for (label,(a,dist)),axis in product(probes.items(),range(3)):
            b=t.vadd(a,t.xyz(axis,dist)); bounds=assess(g,a,b)
            out.append((int(e),label,axis,bounds))
    tally={}
    def choice(pair,eps):
        return 'monopole' if pair[0] is not None and pair[0]<=eps else (
               'quadrupole' if pair[1] is not None and pair[1]<=eps else 'direct')
    for label in ('Earth local','Io local'):
        rows=[z for _,r,_,z in out if label==r]
        tally[label]={}
        for eps in BUDGET:
            counts={k:0 for k in ('monopole','quadrupole','direct')}
            for z in rows:counts[choice(z,eps)]+=1
            tally[label][str(eps)]={**counts,'total_scalar_fields':sum(n*{'monopole':6,'quadrupole':12,'direct':20}[k] for k,n in counts.items()),
                'monopole_or_direct_fields_without_quadrupole':counts['monopole']*6+(len(rows)-counts['monopole'])*20}
    rows=[dict(epoch=e,probe=r,axis=i,monopole_bound=float(z[0]) if z[0] is not None else None,
           quadrupole_bound=float(z[1]) if z[1] is not None else None,monopole_error=float(z[2]),quadrupole_error=float(z[3])) for e,r,i,z in out]
    return dict(provenance=manifest,rows=rows,policies=tally)
def audit():
    n=1600; rng=random.Random(22091); ratio=D(0); linear_roundtrips=0
    def r(i,j):return tuple(D(rng.randrange(i,j)) for _ in range(3))
    for k in range(n):
        g=[(D(rng.randrange(1,40)),r(-10,11)) for _ in range(rng.randrange(2,9))]
        a=t.vadd(r(-20,21),t.xyz(0,80)); b=t.vadd(a,t.scale(r(-8,9),D('.2')))
        p=t.packet(g);q,_=upgrade(g,p)
        probes=(t.xyz(0,1),t.xyz(1,1),(D(1),D(1),D(0)),(D(1),D(0),D(1)),(D(0),D(1),D(1)))
        h=[sum(v[i]*q[i,j]*v[j] for i in range(3) for j in range(3)) for v in probes]
        qxx,qyy=h[:2];qzz=-qxx-qyy
        recovered=(qxx,qyy,(h[2]-qxx-qyy)/2,(h[3]-qxx-qzz)/2,(h[4]-qyy-qzz)/2)
        assert max(abs(x-q[i,j]) for x,(i,j) in zip(recovered,((0,0),(1,1),(0,1),(0,2),(1,2))))<=max(abs(x) for x in q.values())*D('1e-56')
        linear_roundtrips+=1
        _,bound,_,err,_=assess(g,a,b)
        if bound:ratio=max(ratio,err/bound)
    return dict(synthetic_groups=n,max_error_over_certificate=float(ratio),linear_five_probe_roundtrips=linear_roundtrips)
if __name__=='__main__':
    print(json.dumps(dict(jpl=real(),collision=collider(),replay=audit()),sort_keys=True,indent=2,allow_nan=False))
