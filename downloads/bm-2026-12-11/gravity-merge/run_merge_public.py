#!/usr/bin/env python3
"""Compositional positive-source Newtonian quadrupole packets."""
from decimal import Decimal as D
import importlib.util,itertools,json,pathlib,sys
import base64,zlib,types,tempfile,tarfile,io
q=types.ModuleType("quad_embedded")
q.__file__=str(pathlib.Path(__file__).resolve())
exec(zlib.decompress(base64.b85decode((
    'c-ox2S-Yyp(k^;mzhb%-7s#X*jo2LQ8$<yG>{(Bt2#6pcN+))|{W#_v)~avseQwUU7)mzrMn*<PlbMpu{5uLR|K3^NzYQ<`;'
    'iuu@<Pm>Zu7A3OKYo8W*6z<Jw49%IaPofoYIt~;{Jf~1esX^XY4FGXa&mv@hGw~{^WEo1@B2{=e)Rre`cl9C-SJQ1{RwV1d&'
    '@C48|crA5uBXZ0HHs9^<sG8AD7c9{GW~A7=Nl4GyV_u*FW0-u=YP3!~44yYG6MMCoq0|p?!#bbF)(eqg4EP`(ivyeIxiItpE'
    'D_lRxQ^W6a*)!T+UO`@Qki%~G9>;qDAwH}wAn{Sp58VYeQH7x0VzzyH^#e)G>>fBNaWy>T@(@C)nDw@^;5|7JM=f3xuCu0nn'
    'l>IMk@@#FpXFAX{E2CHeU6&FgCM!AevIootH{AAb<#7BNyx7-eXIK%r{9}+k0Oep|2veJwu?Ibtr0B&Wf=E`;*?rxn2lh4q;'
    'NX+plvgTqX0@Ty?U%z1{$72#sp@+=xst9ftD&z#Ls|%+z(=(Gi(wf3K(snC%_0bBTp#qv^OuXNCf!vnP%Z&0oFr#j-k<caWe'
    'z<Fk)l)O3x#>!B40Y*_*Xs`qJQ`BsE{f?*GyoKaVU5PAH6u%0j@%2m$iENhdfd9YcT>+3e!lLU`I?@pZfO}lmc8RBpzpR{7?'
    'EUfJ*viS(&i5tU$#;xj&WKFzhOrGO!3UL#y5X^MIBJOEw+vEw3t&fMe5SH%}Je;vhoecsCht+7X2x<^p3AUptjF+BhjaMiDr'
    '(WP4n}tXVG@ok1nS>zz_Qa<OLol$Ty6V>0JwXLCDnT483R+$LH2|Ii2&<$PE&_22G6SiO+3{{plp*$o?W0TP~{Hyp`H7?^$o'
    'L1_muCwFY?R=uC3BhoBo-+?F~kXVGcjx7BZ$i&6BO%D5e5+5$<-$N8~;Zcl`qin~jp*#vwlf2v(Cz52soTSvB4yKtv7XjxJB'
    'v89%I#<|64mno~u;TnAcgTuDu!jqAn7L!I@lD*Gp#JMom{k(FSUklMI^gRXN<i;Fp1ZHxM^2m$bAqB<Ux7Ty3j}Zg4H16$Qw'
    '6HJk*QIjlag(<at1Pbz?mjWq3PtoGrKWI$RoXfrfQWy?kS1$12VjQvW*mA3iU?w@UtKBR4j`3+tpiS;>3E!@ooTJ!OB6LX>E'
    'VMG%7t_;&L8nR$ZexWpLvWFbu`|zx`iRg4PeX$Ce#KQSDbGcm*om`ZRbq<Jhj}S#OBOKX^Fit7scLI3K(9Kg;8s*D~z>tF4w'
    'kgSD$`1|AHp3E@e&YCHR)(?%Q^@v%?n{Ck|}GV5lHwbo8>hZqDB@>yZm9+cH0{+j+16RJl%Z&>ij)j~;PTJ86P9p`%ti*HyM'
    'O%ZSpmjTVa3U~D+~(Y;}*cVk>`U}+DncP$Sa*I#viRG2PmN-aVL_mg}0hH<hpe6_{J47EhB+(T~^ms1hzymCk^mHMc}6m;v-'
    'it_oV7G_(;)If@25Qau?TOK#UjN{64I@OPt2(u{QAWT?J_Nx<ew(iLZ&d8Z>7<qG)PGHr^i>2!3qRYeZ!Y;TA(v4+ex(Aqff'
    '=b;Ry9bD4IeU3BBV+fdZj0D0x|r^Kr1hVtYD+<a9I)S>+P=m5KB=(+mzig)EwEAehVe_-y(9W%-))}<_Z}<GJQPxv+b5EH&h'
    'u(-cH6bQdq%K~iauJ#{X1k0+!@XW>t;ho>!nI?&L3(g54;>jzNdKZ>2ZPlZ6(iIZhp9Ve8ZS0_yr?y<nCmO#V3R25~y|*7>1'
    '{ueIu9VqZ$zEnk+P`K0j}gj)*i>BRpqkk8!!u(vV4Z1B@K-+{X7_`)<wDik@K;G_{J!{C>xF-!Rn7sBI2B#scxEajLx5PY`e'
    '9OtG9BKjW&G72=X|4X*ZH3rkLreM(z@t0cE$bub0{y`h;Ejd+{We8(S=7`kc!wbqHUPugA2;``q1_6^e{w=KJ~P9q{dl%F%B'
    '5Vj^;QiB%jV@8mK>grInc%oO`?+m0)9Zm*3f7Hunsg^5HQ#QX88|7R%!s|;NM=#{V1oH`2HQ9T4F0o#-6@SBM{nG|;5Nmb_='
    'cPsU{+bKhWH@bDEAW+R0m?Gc_C4^>M!;8Nc;Fo8hK!VbL%b2WR+S7}e4TcO9lv~p+d|OVd)%OXtvoMj5v;YxihTcufhtehFs'
    '$kbc7)CCnH`<v26*uN?5nII0F38bO=eKr!t(iX3-t7*mX3+E^ERc&HBG0+VF}9PEyz;Tbc)KYXnvm#ohE|Kss(^0Pdfh%gX~'
    'I^-mCaPyP<cZ{Bc97K)QBnW&mSY+gr^&W3v7Ik~1>2IbOXzZN0J1ld|SvRq2u%B1kOS3@tvd(G57<0)$rddhcL28``VUXy_l'
    'CR;q64*YmnBD>=l|z<wcL7#;7H8|iS&iE!s(D{0jZs){K>8M$oF#Y0t0&x79c(V{Ag&W)$S8x@wK!niE?@>AA0lYXwWjxXJ^'
    'H@Wi}jk^o<!lBsGRo>hNMyIE-t--O>KGe3AqwT!zuypBM?ag`xT+X#|bz&*Ru?sCH+bdYh7BN_TDP=nA4!ZL>XaKU(?mqe;)'
    '1v|!AYR#Tm_>tGcQe&=bj`W)s4g$LoxV~9)1FZo3tnzDMq2~NfV>+5xA(?(g6sh^VNAwhNm^Y2Zt*gU`NXkb{Oy?$7VUEzI~'
    'bGFpw?;n+dj>G!z8N~COxDc;Sc-V&7;nnTX#(-Q=izIqngwlYEAM&Ld;X#yCs6<?&IFYsY?0&?J5k?V4iQ+TXVv5mYUoGMa}'
    'j~tNc}_>JM}Y);7rE8>XJl)eKGID*=ZyV>GiA3yWbeD|C_+X<pl7*CuA&&7z4M*0IOPjv*`r<Rzd@?1W^9+~Hm|^xLjfr2HO'
    '#+lTpQbAiV~^R5gXS?&YkH_Vi&HmcGP8%WiSOwp73M8V3W2!klw0cgsAdra*Hv3z$4%|-3V9(8{2?6yPU4)(CJY>W?OWO_G<'
    'g}@Ni*$VGqSIlqf)B)Sin89QDSvM%gDCdaUcWEwLGW2dkV;hASDxZv{H#Ws(pPek1l|dfd!fI>B?dy0pJB^nlo7>#5^+C%H&'
    ')X$tmuI{upyOJ!BUoxnW4%BU4q@(Np@*klRt)e12*~Zn;kxsl-A#TCalOYSY@k6K*_cLmqVt83LyicEEn)z(Y(X39xM;NUS!'
    'sM&IV5+NZj%NC7VAcvEBB1295I9tO1CunhUq4&oH+3d=o%Y$Hmzfka28>54%*{l7O-5fL7kv0uD18ePH#63N+un(Gn=iG2=!'
    'J!xw4C8>dCo`bYLxFBNj5s!^)`-=`r#$_1P5wKkH_I&UV+*Dw-gHT!TQQl#ETXgBo_Lg^drn+t#z&`6Q&+_K0kDnvcSes~Zy'
    'w+uXzE#JX(i``cc;J%9#LDgyfTHK~Zc^-ywS-7^48{)Txt_I?a*jQXTz0K+ji&DXKGP`n;1kI|&LPMU{KwvDz<O`5d2b)6r}'
    'T~AB-XoT0X$=l~l7*8egoyt8IJAS2p(yEpErA%$kHP^4C8~77Ijq)H?qPN7h#Bb{UOzX|22#&Qovs;@&d=(>FwNqB#@2kBtC'
    'kJgP+~mzi%#M}Gp^8@!=2(5aqf9DuuOWRxz4UIw3R8!b0oo_(Son#dPxm8%DUV~G=$Zwon!ohjTt(d6?_Q&oZe)9_`$cKr)c'
    'v4KK^KOcjK=f9EQ|G+VwqR!l`V-alw;>KiOTm^g*xtrr4t%Vx|v6@T%9ha-!Of?oQVqiLkXj(X5Wfmv%H`cXPE4%sZz>Yr|I'
    'KxpIw4pK`c7;+hm}S3qT1kakRdhg`G>)RuZ}mpHOL(<$(@enr8GZNgV5MH*1*9;WrF1J{?+(Y)5NUu2yuyV!Zxf%|3o>-*Ut'
    '5p>wFBSWLF`gla81v5|db>*Np!BcdQdlBb2mh{ncSBrT`=T~;qgm`TYjNf>!@3FH?}{Tt?%E6{h+IM(=ne0KKZm=foH);{(!'
    'Fq%GFPPwwvbFFR0Lt)oWIKzzx^z|Jomylv<a0mIB4-0qoy68CEgF~`UQjZ9*nU{St4oZ`&`3;k&i%oVef&2+xF}h3C0N_0-O'
    'KK_)Sn#aj&eMX)qH{byIHjDhkIB<sZJ$p?^(*d9hh2m70Hww(67mxHF2N0f@#b-J2mR5lIzo+)g|2~tRF|&TtJk~%WP<nFS0'
    '|wZ^>pjU<Ry!AyZUP7oQYg=lSOQdav(F<LT#iu6)mc7uZx#_3>`aUZehfm?S%-dG}U`An+GBGI-NQ74HIoQc&_NKGgZ0NIF<'
    'TFn_SoTwg@d=saI-e7HcKWU3*;yS!KfhUd#a7mNpX4lGEUCK8v5cTUFFb(4l%gn<cVv0lRwf^=LplYR65lgOAXZh8LoBb;3-'
    'Al}T<O<;-kEV%j-hS9o)I&vV}DQjw)sMlB6py3%v`mt)Sc7NVn_7hX}gwsbpJ^|an79+pyTi}52oFQ{_o?46I=>l<c&=~U*q'
    '1q0`A?ImK?qA7z?0|k2Ae8PTth=7f|xx83_YZipQ6T11pUiW&7M@QdDOn-2r5*Ef5*ZmaPr}T5}S~VWG)$(xyg_Z0~fj&YT>'
    '+9e?EAT{aEKH`y__;f7<_nt;*W|TD6)Q+wNT!!vX%rNINm^zaTysL9W}!a7T=l`njcUKV83s`R&)_!OZ^NrAl!Zfl6I~T5`^'
    'j$#k9q0ZF<g3?RT)-F?$76_&Xwuf;Q{2D3>rpbTJ9zX+?hCq`gn7<PS>W$99o$~NW{n1rlHe3I9Qogn5+zs-ye6EO-{NOy6J'
    'd<M(ihse%yJ0JEmtU&qCY)O^3uwdG!bNgL~eT=*D8MnSQ8eo!S7A4yQiiaSiTzW4T`8B-d=v-Ba$ur=Bgzz8(6-!%AC6oRNL'
    '6RCu0L-A~l%+^*K%8P-#+nPD0=UKt4c`o6RUrzF413Bu+aCg2`99}7SrR+jXI0P|LxNDoj4<8$dIbvb*@h2_p3E9~-`v+^1y'
    'NDKvRe%!M)r1e=hY&2}33fq`Hv80IBkfMoS7c2G31OpVIGg`l{h8bwTv{Q;=p?z`QQKR{Gg=qRj?hux;zfFS-R2G8fPQs7&p'
    'sH7t^6DP#p={vSyl)tFr3{xVJ5xbt58m>D%(RVjAy#`fOOw*{ol#zfDjvU*a#a>27`l0t!T{r|mee!Zi}nyt`QmnVVfM0Y2('
    '$iET~~<v3hLvzvjx=}>HHfe-T4r36yS0LM0^gKxhRkH&?Ff?P$ZC$)xpY<O!>fxk6W@FB|yZORl&9nz#4&=huR$Ym$TaLoZG'
    'Ft18#UPvg&OsJDhCN@geLEp5HL{Q_TDDtu|pv6rA|@stZnxY(oRHvPd*qY_rHrt?GF7^o0HG(1KS6)nVCalvr@<c88{{+?PQ'
    'XFhPY4CPHL-1!uPGThCUHthzP!BQ)|1V*cHfR%OQr$<6}~))~7@B;>x`qII{U&2NY5sh5y*R+7ApEm2isf4rCiQJqI+@AQr}'
    '>7c_Il#0f3#e#ZO#9duX=-w-o7QNl*v;BZUNKUAd;0QVn9T-YGjccK07kXn-8AG#MwN`0}PG4C!?PcVRpDKKpEq!oCJYl7uC'
    'Od|1^}toF4%eh(Pb*)tiJ?Oi0Zy~|w^P*0-!R8pA$_)IIe~5W&M__T-{Df@%<#5&KJNF3p7iqMC3jfX^mx&dl5%`6z{+XNqD'
    '1#dMY@!Th0b}Jx9M73FVd5lFEh(w(#*m0mb3=t_BTvXrCwH&?Ph~&F|GHOD}EOrjVH^&+$LP{+m%p!G56N^%+nhTw#01*E*C'
    'D<3x8<|7ByPSX2ePR12?t#@iR3F2zPsA?eZh39u%^;`^3<wT7g^u=US&6$;0Gw*IJiz@Oju-^l?Lp$A*)gky0?ORNax@U*#B'
    'Y=CPK)UD@MZ?=VRzJW{zhIt|^`fI3}oVX`X~aumu`yc620fAX6qXST^2?M)aIZ*C??rO_&sSNSGk(>Z{E>dJyg=BL+gwX7~8'
    'Z%S-hRC`qjmjlwt75Ke7mgwuEyzDHoLybXgg<j6bi+V=ftj?n`zB_%x2y}r?!sMk*j0hPK{9X65_An0Z%$UF7>%<0&%WS#Ij'
    '|WHwnTV~!bVbamqwTUVOlI^6x7Z1JywN%<QT|$daZkTnthfSLE{*C331Gfqt`9-Z4R-Z8n9a1}adXrzoL9;n5eqkKfk3lXai'
    '4#z=SzIA_r-06M-9H=)Qx%AU|V7BML&1Qur~<SYqK1`T~JC6sEvJb+3o()H5?lFhT*{hq{`35b)LTrj+y!+C{l}3IiHZr*M{'
    'zcv9%sAC%FSF?xvTKIZ85<O&oM5xqQwu7-uh@X&;^2KxgVV_;=nYdvnXC2LfDDrqg6ae8bpMLpWdbpd-fJM~&c2A<tira59#'
    'dC3)l*%RK4`&26ix1vL<rAGaI!XvPwy37U||$^@nd>TO6BF4@q&Co(s1*M~6SIY8Fz=Rxj%Vu8x2SZXf{0oWB<<=V|@j@!~b'
    'd$KQ_I4HEpP6M-2vUm?xodTHQ=Wcg!szj1M2<2iA?q8L#Yi+VbAzW3)zI4^6=HQ$&(_)nI?7=XDeU|5)L0Rw6GpXv4rHF^-c'
    'a_)q%vCUF4$o)Uqt*0EOp%Z?_|O!(vQpoc^~|$e=JFKAHV{W|YVQRutCgKGRf-K{b{6w|%_(77>2*tu&nBeS6~Sict%4KpLR'
    'oMpcDGFWiu8#;ICrObgXhk#%nU$^QK_u@vd(j_+a<boD#a;m3&+qY<I{jD)d$1{#2QScJG@f#e2y&oPB!X&Oec_^=UeoK2#|'
    '@?C@srw556+dc66Gp@6<YDHFjBshp}1)AmpmsRH#JT7p7)MK%b(NX7yTay|U7E;ntWH*n4L*lJ&+^ytDgCOSQZ8=4Wn(%ej7'
    '_HY$1Zv~yMI42#xu8m+5<+n5|S=hg1GCQy29wDEQPbUH5BT`u{Jiq5EX+q|!U^J@%?XZ{Xi>U9P$JBxKLdn@~R)^&GAJNV?D'
    '>n&0=#_M&ue^_dsFJ(+fZd%TLCYJpGTaOo%GlR<;FUM8%iI;zaa|$%JTggJ4_eSjHn6W4|*BIzzblDLb{c<X_m$iN>Z_0UY`'
    'U%yWm4);mGG`xMu*F^tAliz4>C&j29b6%xvNa{mcNR198l#mG2q)CDb`i&GbQm++b6dXWTLPLEO}bw=E!49)(1kkEQ&sK81Y'
    '3UUeRc<D)?qUZ^Ul8M6?x&%s5D$xpDetlXRm1<shDT5&gB*Pno;?(i-m(=+2ry1?uL0*|LH38=1Hg$)?IDvg~#@kI{DHwk%r'
    'U`&rqyneT<D-(2xS?ERvF|^DAXPn`WVmQ`x7S(@47skR9$dg5mN9ZE-H#&zGU19K5I=ufT0}b?PehYl{>_oix^Am7kO|tO=v'
    '@eqV7Ry?uzZ+$S8w*RyJ7Abf?I`@Mb>>PqePmT9&egWjuwYV7qAomU&1JyXF8$6#bUGIN$EA*G`gBgm}n?v+F7HAWewaBP#!'
    'o)$mzlWcu>&5L5;b4CDb#5K>|-0Z763)?BW(cbyeK4;Rn($H1CO%i0IylW??m5Bla`V!axCO8r0E+q<(>ic*E!KVVPT-h9Xv'
    'WCNU_8|IHQW`eY+L4rx-!R;jpJbiMp?SoQXDZ%_rH8hrtD~p9s?CvPLzPGS!dxg-=C_btnfN`?g-*WM$m~vhN!4BS;%@Tpxl'
    'IqCT=&%SY35p4n?&GX<(d21ea>$RPY$Rrab!i7$20-Qg@Y_LSMm&DUI&sCj2KsTW;D~i`&x4qZCPikg$7lowc0qxY?5?vY)t'
    'YmwS8lV&JI~fy|>+hE)yMy!lk;qeiDz{OYmppB&$^*m~>n}HR-6f2HD(_@9xA*d8Aq1jDTfMuDjD$(>_;WqvOh5p|hxz3zbr'
    '3*?yW_WvAFD;$)E9Qw`NRqCI_iA~)0vAMd%juc3AQIMehlE*iITiN!ZA$fy(EG-8gdyymLPptXb&<auUk)p9Z&jvTw0oFT(C'
    'Ce^Qfm2Sx#MHFUh9V4Fb44DeCwv5U8qSpAF5zPIBoULprmvm-5Q6k=o;uZjBTu*xDENPEYdytuFsA$!CA&>BZ+Kk&q7Xyl|X'
    'QTZr&5C0ej)s;vld9{gnC~RBd@tag#J^4S(Si76(yUhQO|V3iONih;7L^4__L@?JIx{4tkBr&cyD{)8H>sH)_$_lF3G=XMK-'
    '%)mb){-eY6?lU&8I4gXMlA$!e4I#F)i=GQmQBOPU*APd0x8_S7?~b!R<_zaD`uL^l(w%)_e$b@WQU&D<MlId7aa!`6Tbqe%d'
    '-@m#OUlmkhRy&w~m?9p>ZF-EC~!!w~I6LGMu+-|PIe*K9P@k6UAbY?ZV<@4ci3Gazz`!_J=O7jo$;E%gRD8oN&1@pD_al!`8'
    '2kWk_@zynp`rt^J{&GgdB89vuNh*FgYbU*MJ?lR0R)SyYjBm4H*wi`;?>aj^k<q(!u6X3M(Dj|W4p*_S!0@jCF&_xqP6_R7S'
    '#y4}osg+}&-Ut-dVmdC`0n?$2-I8db!NZb7l6qp?uKJGTEvu9tB)d;6;6C)YQ>RWdFIO2|^HQJ!xfRS{^>m+A&z9RLsvYU<s'
    'l#2#e7&OsFP;sALO#FakLKKM@#(Px=@hX|GHs|%rVJ(xwzCI5nAy}u9;P2nyW(U!=z;UT|6EAZ-V-Wk`^j;8Rzm_f9*A|AuN'
    'q4~KbT*1E2-7OoEhAv3EvHz=c~qaUuEFjknV$U+C23-CuGpTYGm+W<CA<L4p3$P4FmGJZXip-ip^#B(KzaiR3_H+Mk{UiJ{$'
    '*1&^f!dEEE<1S&DaDe^K7-wss|i&wv3O5LC4an$kHrd^!e-`<0YMTgmFQ2%VWz$XXvKO_t^CUVTUORkLUBY^gYB`RB6<TwVF'
    'NZ5mbstd3^^!5NF#n;HXW1R*=LdG1`V^=O2F)i#|kNvmCyZ_gUJ0zvYFYVDq_=YhqpD<195N1?4V-?K}(!^6B)7xUaMPGLvP'
    '*~Ow%ZSiqsb0Vh=>Ne(wopIDT2iuOmfn?b^G_`E*s0{+2*GsomzI4lJ{c>FN;pGCjj*LA_!Vz{QKf8mm1mQ5ZU%uK%HDSxXK'
    '+Owvycf&H(wIJmERi5)yV=!NQGx<xkD6-irRRjr1JM`9)mH^-J5DzHNCcwzs77sIxV%562Qi`wytF_*d!4HY2v^{YStHj&aU'
    'AB*tD9w!VtdFr>gGHEc?MtiA9jD7QX-jJ(RtdhE>6vUmWS=dCc*kbbAGQ5<twumy8EOhMC-zKJI5Mn#mr$`<r{`+R#s@GoIN'
    '!o58sLN*I=99EGBQY6Ss_hQ--Ij9cuk!++K~IVXaaan&>+)tu2wFB1&+LS?A^}vR=U^1ENV&n=V7u?UKF7?=~6wNqqJN5GmL'
    'Ig_)lXa5=*?x^}!-9J<$6Lm#c(D=CVZBS&o3<6KyXsIx&dbIjEn+wIU=vafv_mv>myt(;2JEwf{{ucfg&Vyxoyx9c!himb**'
    '1)`!?x|?xa7VDS(E8AL+8e*L=Q6Zl$4RcEce3qyyn^x7%n8NMVCx%MZ8*1Z9Co9*|Yu>mwtV+7xN=c*EyHYnBZReHQtUfDWU'
    'qCzg+<rjP&czrbtT$VTG;1O87_AHWLL|&wdQOYQF{|8}!rH#<!Uc^CFFALc382H)Q>?QxvN!DYlxnTorP2kP(Xr^|SItDm%b'
    '*XV6jd#K!#r<fdy<hB`Ut?J)#BMN0m6gouP9wESLO2rP=RSnm?pOgHm^FH;A;1d&3Du|CAL@@8+tJ~DVKx3)$k{U$y|OgZx5'
    '7vb?YpU4-=#Gu>v@$)d_ezD6;{5FPzg$2;FP9X92y`F5b|M%N{-?9N;ych%UO3r2<ZGqlV-@g6Hi#Ug+|KnC;Eo2tP*4OQ;V'
    '79lTMXm}}-dW(6Yl=e|HK-)~9?PZtYlr23tWAv*JV(K!p!3IUPT^td-^U{7U`%O>B{>Qr=sruc&#N#~i$Hgs@3OBzW<t5*VN'
    '^)U9+olgz8ZN@r@^PpaT{Czp8TJhV5_Pnfb9-e>LZr=&#c`2rljHxA{Kh_>jko7J-Wf{KI(yoVg)AN7^>x*P&Lom{xFz3m5I'
    'T$UueABizcr<wDlX|}6ri5L(e0FY~4l|TbB~;yO9z(HV-P>dc3VcNRNsDufwYgeIgHB^I575@s-b)zSWX@fJ472sV_mXA*0u'
    '3q##!)o|7=qjG7O!?f5vcShJ2^XnKlcUh%A(>SdpHpe?8|9{snX|Hod>Wrf!c`KO==fJ7_Fal&8Q9vZucB_^kunL#A%X^6M*'
    'hIcDo$z2JeWsXf=Y@V>LD6ofBt!+1KW7s-GA-ZkwoGOtX^V9?0Ri!LrW*UaW4BQunb@n)+MC<~YS@9z4^{20zcT{bun@Il^V'
    'F4qKc&+nmil5cYW-vbn9sVK4lwv_UbhI?Qf{f0pO;G4M$ozSML(2b&kP-9F8C;-M^Af`c3?-nl)Xh#T>quziL+nV>JZqI8Dw'
    ';)yBp{*5r}C)#T*wf4DY7s$dwMdF4EKM(xe>(avcW1;h8vmIA+*&GXc(Rw_Yj0bA8ZrVi{JxGbP8{a8Kt2TT@YSYUrNs_PUa'
    'X42Otdnm{pC@H|E$Twh+z%Rt*qBH2;JI8~Z|%4}Q#R3j{7G>iB%qFyW4v5Dq9yg5s+}+TQQtq-)AeG~4=+Ld+{2btO;7$*k4'
    'o<>#dbjVp6fnAuZdSiC9gR|yr)gV<dW?JRmr_cPN5wfdhMJ9(w_ioI)8fS67x>^nV@K4SnqtN)tVV44q%Y6_wYroa+rtSNpC'
    'r&B?hj~>nzo|#+kb^>zTa{fm|mBIv!0k(zHgEUU9pQykq{#+HROv>T?=Z>D1=lB+S7#uhu(u56pU1I#_+}YG;;_iBIv$eHC!'
    'IxCqjlVa;~jW{#%bfwkgtR<lcc0yM>RVTA0a8xq@Uk83sucMtIe^mBEu()c7EZDLWB8bt6~UO8~y<BRoa_E6LsY#rG&$wIXs'
    'bw&(-s<`Z<TzLfZG0<HxE{dxKBpgj%(~})mx^!$$&sPsM2XOJ;i!a=m6`kB|yK8?gS)8^*lhe;LSE=}$rCZ)ARi4hg(+{b=$'
    'R&ZahfimaCIP;oPCyDD0}yZ-?Z{fjSkt*a5>#4P4Y`;#2ZqOYuhFI+X3bjlM)NNFm>#R2qlk2fY)Zpgn7!?S5|h`tOm7lbym'
    'XGOX9~g0A*d%!uT)+;s$FbeUUirHVL!`O^RpwfKJV-oPBmv9JVgBLE#KbF8te^O?=s5howGNEoBuJLYoLT;IB3pf*v^sjhCX'
    '0fx%#XS*&UcFfS8xA(ZZ~>PyW-`Ecy&fAN8c|uFfM{R9EMgS)WqpCr~#l5MW-FLzd3@nRAmH>}4ThKR3Egjl&(gjMtVHVtkS'
    '1mz;Pg6zxGDd)|(ZQ$Jg3GRzW-<8~H8>?UG^N$+cQ74rxgpE`N1soYC!X7VU<h5M?Lp491BGlbl2)4snW$<Gdy>*aI#frU=<'
    'naGvb%mvcDXu?jTjkawDbMXEkwwv`XS8eCJUH)W8yK=f(uWxJ!FaqvX_#Ix-BCT=e+jlDFW=nd0&K^_=gfAVY8+}6ckQB!&J'
    'xiO-8=dZxLt)zu200!ESK-v(+@o1C+$*za0XNe@QI)Gabs~|eD)(T9mDuN^*qs%!dVQEvPFNjX_KuHfkT<c*q^+)x16=xsDY'
    'N;S%%1zrU7A;fa=*J-0=HK!=RUk1MUGAbAv{aT%j__t&P~4~)nj9pP^>&K&>q{aJ8dBx)j4nnyzIepXI=vc+O_trA?T#xDye'
    '+J!BXl`uzyL+c;f=9x9PR5Lm-Ef8-b0mW9bqvTWb-mknSoQj*_TZ@-f?6)^S%W&(}epclX!Po~T`s@$DUXJRj<)@=OS?S<JD'
    'wdzAa!8e%q+EtCwO!edQGbKcH!$J|1r6}HDA^RuzuK69B@zu@K6`dZL>&2zrq64z8N>E`)i;?c*kcfOkqpff&BkmabaK*zXt'
    '<eH}rgA|^V{x=L}Z&L3WtQ7(5knAAhFJca@qto&9HtDf-NeSRPtzXB=@{yk7N;a5Lvw4K6uXro&ye)sm0jj*)Eu_V4<z%4Tm'
    '2sZ38BWPUseD=ft!a`{953q<v1bbX*4s8kYadGB^8mezBqrrffnir3o2Fx?B!)rwgn+C;VMY(`nQORarJm+;o8Ty1cEhB?<5'
    'fS}ltxoinl`Vp%W2I|CQVE>XtxjS79kqOg=`}`wPW*SH#_8ZFaw+89gkM#LjRFag4xXxyKs0dWs8KGK(lS~9EMtF=18lNl*;'
    'WAK7QU$`6J32UGYYnu6e~irqf|c#x#Q4nU=;kT3jaqYSZ4C9HRK;BJKQ4SfqjY&g*@k+&cROchQ<p5*ZRz5)h;+3gp6E?1+~'
    'Oy<1%Q=VRKUnqwJiPqOLr;1(L6D<h{keX+TQw3F@=UY^(um)j>6Cc=o_cdXfjd`#P6n%>nsS?0^jVtIVK=?i#QPevOG+F}#9'
    'mqkhEeyLTc&AKmkQ7E07bLE}NZ2P_0Cl)Zan_cx>kWNQE$B@f0n%FD4D3>LbBe*i0!DFkO433vq^#sV}niVfMaA%gS5#7h2q'
    'EMyFAsD^lRT!<L&?r=^e05H>@7)^T2(qtCJO8<#=3~KD<dE?c6XPM=7XuR}bCud~eZ5cdZ4%d-3oiH0@g!^jK32Wb)2?}44W'
    '*Id5;+db8`UV!9RWnU$BJK6YigBZqVix37-z|Yh0k4e=ZM>fR<i+CmJTBg+RU<Xs#VNU&}}5Ws;|?aTx%jk)Egx5vMwr*WpL'
    '?8-0J|(2L=mPXL91#`wL-;*H8UD8yXo_YVUgGe3O~f@@MO_*O|@?rP*HtBQ@Aw(=60%jSI`>o{$D1)4MlEo$RB#B(L6Ls}v`'
    '<B6D@8&)&@&E44~JIBvy;jpOAjRcmy?4YHJgWYow3oHCs9;f$6(mn=HqRr02X=GtpT8H`Qma$(aIx60t`whaWblgDs&FX5|0'
    '+>R=p0c;_I(Lm2)$FPYn_5DB|ReHH}Zgo!5&Z?rL$>6ji*;NUG-Nk9Bf9?xh-P*XVREZmS109*gubzMJmG;U+-P~HN*=v@J>'
    'z=JbkLy0Z@BIgSyhMSmRF;QlsW^U3)T9<A+0m3k%2qMME+@|_`DP@PPx_>S=00~hOt|Tgw11yhp+R=y$oLAL9ZSnoYR?Lg6Z'
    'gUelBf3!U+UBs2yW<|T~l4i#mV|nLj*N48FgcD#pKp@>+nz-q;Dq#vX6Ar?X91W_TqCHmgy|ya(fRds6Yq2ZkLzgSh3ewgqN'
    'DNTDbRtFctI6^ZASi7jI^-gHHY=ZPim3<wreh>bK$op6A&`+u7#n4Qv;7^G>7qws5<-NnSpOUS0ThgEHI&Tc0|ebk?o~ad-W'
    '8#?@oL96i_agie&HSYl-Q*bDmXwGxPDAHT+J6|tl0vrBRd&eri3NrkddolB`Otd=V3gi))FAxP?<6c-Au+)jSUP;i9YR;}*z'
    'yQ$fSPI1l2p9Z_A*o)%a(~<c*+8VKTPpHvl1?}_2f@n>`N}F86ATu}j<SA_V*u6G>a@VHh@eVD}DgL*=S<qmcU&`FBbv{}(T'
    'i_gTV<cntfh^ky^=jNe5q%(C%#Wz`c7%e2=QkO<4>;C1B*qv6&Z6#eg_f)dYxJOLrI$3&1sTKYtUX$FKSvSqBw>N>6fs}tIC'
    'ZP!p_R??(QDVuK50I&clmk(AKDmUbNw4+v5nm3233VzIi>1VN+i1MqV?eOkT?v;zH~OpSgX=v_68yCdFdHGKaK#{uC|OI?4F'
    'PHMVl%1I2K}pwrYeZCWng>YJ|oOhB)i&peO-nQY&9BQ`FiTU#0?b>7~oIZyjU0O{z-GPj2>NJb&U`={(rI^So{Pxi8Rd(bGZ'
    'kvOEA>xgB5M;dDn|r|zzKUgfZM28~RtqEw^S2=C^Qa_UqoyIX&FSR?oo-bx(wENR7vonKo`e?EH&J$mO+m<sc&I$O%!&!1fm'
    'pr=OG=6MBkJ3KQ77ui_^mMs+RS1qR@8F;PM&_E=G!W<)ceW}Vk^sX^*HtXByRKlF@5eKG~MLvxW+vUUYT#c^a<q3)dTe*DQv'
    'Y#^obKmC9DY}AqHKUa`T`G(#D4iy1KVPR#$nscfs~S8ssw*WERI3#^Pb_iutd9hHSDw#l!HR=ulDzxu7Sy?)_4x97H0xRS@O'
    '+%t!q4(-C)=TSS3LKAy;G;^)uSYErj*c4KzHQHuEpks0q0Fhi}6i@FT`T7Zgek=GYM<>a+T)okzHorYRx=&a&tWvx=?iOWy3'
    'zPC|!4kz3zRy=W#=3MsVAxb)9wdm@S@cse+}<yf3!_W)3^S7H5uXdqfPBMVix3Ev;5)j#_6+6mCL!m#4WBXaK-OT-E8?evl4'
    '0cA7}bLu(|*e*8Hm;?KEv4j|yhuCZHh3uMYqgL@e{pq$29ua<nfQ!Dh68zvm!i~yH7$xr&QzA%34T<=>Ii1i%4wWcj|72L|$'
    'epKk2<$>p{(0;HMfcUfhkmgI!iq^I*a>CW7o#9(T5kcHJwCGW0I=`>>>>?w~w75Uhw)m-!)^aS#;`PaTyrvD*T2=dN-rbF69'
    'GY9Ky~y$?&78`W<K&P5kGS$V@gPq$?`;kftX{U*R&d`F;`LlUFq3r&pKw@t0D_IqV(KE=0>-LDM8LICo)rp7yY4@(Oh?}Lf_'
    'GdH&?!yGM%M${PVuoZXI?K}+-@JYhArO46&ls3a78VOtJ9&?d6<m3b~%xrA$+r^>QJ+g2l%X2+%++8wp_3$1rQ7aUx$8^J2&'
    '9Pt_81;qM6XEh4XR;^BEk8Sb#&f<Lk38u&hGIX(#ZQPTUZkkm;Iu4ayAa+3{uH)PritBowT9KavlZP3ALIpB+wc`SKbD)r&d'
    'a^MdaK=6an@z^qyZD`E`68aT?sxxBVLB7Yy@0Y!B-l^0<{)L=l?Qp$At>V6}uIRGZ8CwJ=B0={;|_6#z}LD8gND(;<@_grN-'
    'V<x5x@0i`P%HAq^YG2u`vlRvF?fYH-(ye1WUHDu}K<wgZp|APsDXYnsXe#Bg%&{)r!UIzC%ZOT1edffU0@l-zs*Qs&eLI%Zo'
    '!O@e<(dFFvfD+H*~;1+56Fc(l-ajzC+AXHMt9HEMPGe3Q>c!i)<+}r9W4$mQekR#+rP%QwA~b+jY5463zdDpz!O2o&B6S13('
    'vUi0dNM#_#mAU*~x}SY>ro7rEdMqPY35}psl=i5ok;cN6;vK!(<_2!Z9O{&E^?aY15K*Etk>PsOJpdaZ#^&W*VvO+47*VfC0'
    'hG+(uz}Kedk;R#A!QHKwLG7${Hml8;P;0rCl1skwul6pxp^)}`=CJZdw0qu|qht#m$6v(>AKzIuyOCd$+s%&YnO`mu}bsk@R'
    'hX@?{I)i~bThcJoNRRzX_Rc$nGdvU4abLA(U(Up0o5(!z?T#jL)|2!Q!vyV-iLc?c(Cs<_Q4&DvA*hn^wUE9vJUVb`Fv2*o6'
    'WcR0BVKms`Dgw>jQvjNjRd!(mUd?i^-EM^(?k9qm&E7Cf_w35+9ga-Ao`qZeb0Fy#xMn{%*?qk_&lQg2YmaipJefPTyyc@7Y'
    '>E&<PqbF&;#W=Oyb*UYha9&@=|uy3jTx7k=WCseN19mH_0vNp)YgUD4+>TAb?u|FI{r8Ue$u}2gv8wsf%-aJlgCUtj4S$p$;'
    '@(02M)KMU*U$%s*hLkZiak8rJ{?Enj=u`spN=l=|yFD(Q_lmr<Fo|We9RSiy!?xD4DD2<`Y0wTRd#HnUUYOQmRI%2-xTIVdE'
    '+RlFVNuWwjUEt>dEKc1T~C_ZM5%e4wY6-<YEP!?vWQJuY>T<LW*vn$!L^R~YBVFK!KD^Id7w9eplY;Ny8}*u_Z?IG!jF95hk'
    '+w9aSYq1~JfZ<W5e&?0hJ%%m5*;uTxAo(n>6^1N?`r-ESkD7YS&wZW38oe9vbkeZMnh$jY`k~xe^6Z{hkGz|8h&jBmAcDDP+'
    'aIG2T?&3N&Qs6DyzL@&m@qK(kiRH$6mhRQgY<ZcO`*#p`r!Y51FKcyZS9Htys-)5vVLQ*(M;o;XWdbX;<7)ib9qirbA==Av5'
    'vS~{dEE!wh0R=TI+NnH17$g9LvS2yp~HOFvJLC>?DVhsxnp_4p>MQwddcipy2^^Q1~h;=-#N?U><!Rt3g{H-<*NBP$bZ(_wb'
    '`Bw<w5rXTB~P~+0|aa@p)9nM<ycX-J!2<b%Gq~H7e#xc7`i9xW_>EmCL2S^Ln5~$Gp1owA6b-d4DxMAl<Cbglsqi<RkRC%aL'
    'iWwFQ*e=T!}Fb{hO+UsWGmt)AO@(6V2i^#_}^8V|?d^&wG5gcZ%ld|l86BU&#*(){S(C=&yF(>TfA3n(nMHyLfJ+XC?t_Dfy'
    '*{GhA@C2b^qE#;`x#I*+s<XiZv)hS`we1(M})D^<>Bx5kcMQhmZ$5C=Eu^^TekRdQXa%D{}In|+p#$`aEbBiYqtTR)d5`<p4'
    'v+(DczmFo^8Bw2zo_)Gz7wc(mQ9EzeomLv4<8TPouGxf1y36(B25PJO-pZ8AnwjkPVJ3O1)zYvJWJb+?mter5w8Mk-aNSF$t'
    'McJh3PzM)n0<ccGoh@@az644inYZakKw^j{diwLKaw(=7G@KEzUC(_UaIu9$_nzu;93Lh%pTY?XlAy%LmlH1M*W$cd7AC}WH'
    '5rgnc#)NY`Pe%q`L8mI!k2g>igm{uQGZ+=XAUK15vCYPZ!!gv?cwZ(nHR~h{IDipF?&!TsF^7&tGDG=HN;%9<EiswmngKVpo'
    'M(XEVL<u##MagFeV3OP~2%Q4CBNy-ZSM-xPZqd%Go(Hw_THsa)ErAQW1JYBUD}tmO3R4TIxyj>=s63DwmuVVF&snwskQjW(3'
    'q?__=w)C$Y~L*pX3Cjbv&v=BZCd!*61;W=frDY%%6t!`zFfhLeY>Pqn)pj%IQH5#sk+~Fcp%|@n4M7cB-iNuQw<OY}y+pl!k'
    'zn7yl1bwy57IEChvd6eG>Y}m5p?~kHi^VFiHmWmSs2sd7jT31#Cz;1fi6U4h`|)XvHlZ<>ZTBgPYFtM^@3GmvUJ!MXET_I_l'
    'b(m7yJ?l|6y#;CQ`6QNsU&WS6Oi6_me%K&#fnW5w?2hr`dL>EdT6lEXRGg7sEYo<-n3H5(1KTGB5Zl{HinCyceh{et2N)bdZ'
    'B7nwnG!dB~lE6!R9emd7dh)Jm_}a5MiWtZ|BcR;W6Pi`FDzXGRwIkYCS=cWr|k`JhbE<e;bu%#m+hz#G9z+7_}^&vu@i%LA='
    'dYZ+$n9#dw~*b((V(P>aFvQmYQO%MRCOrofh`|Mdq1K|jA<!k}APxY<CzUpQffZ{<9loZ$1y3IB4^BQ5-+Gw%)hvpQG^|NQ;'
    '+XAk@rW*|8BFX;0X{}%-Pp&R=jk#Am9-2ly>zN#IK5c+?9jc4;y`?>iU)PEQLD$)%nRD=3|K=;kdJAK)Kx1SmW{n(!_Kir?U'
    'AC~vS{OecCbN!1^5c>7-Rc-yWzp6nH{fR<9LF^~?{*QkD$A6XJ&^Pig0{?mU_^Td7F6b80|5$&$|Ji?iBc)%Yelr6hVDN9^>'
    'qQt=y>9=0`vnU9gN*&t`m6q%+HcPOga5?;sw3zBygB*n{qbhycg^e@E&S6vU0g7Q3I*c-0{E-##R#K|_v8F?_Dh7?>2fi&&^'
    'mdb|MUFw`aeXtsr$dBSN|5;^({2&Qvb%$e^Wfat0Uhrz%M3#^IOnAL;fYZi|UyMNPNrN`X5FAWa=9w{4>zhH@&m|llb?gP$0'
    'h)=y#F+r32+Z$$vrb!Rn{*U2xW+uSVr>o$%DqijB?x7?=6~Yg}&?b>AxU*Wa4p{tPbKFID;PY^NU*@2W2%KX&yGW9fe<^B1W'
    '<Ro^!}{qN!Z>ga<1`8=mTONHI{c>nJC&%gf)f%qPM`Ud$wB!pmOVfUL-8Tt$Q>HZu4zlhlde=+r2Xy@HqO0%Ep&)q-dbUB><'
    'mQ?gJ{tQ%o5A(B#cE5)FOT9kT@z3a8#QiPHue#spI{H(`KIIXFe9`}Yihn)*YW0?of3m!=UVM8(P)7>|goJhM>*Lp3V_eGve'
    '^G)O=<h`{K6%EkuD*Iv-MXt@!5;Wts$VU8;Cr1Szl9b3{LRe2zbEMH;kyX>MVk9f@2m4KdYWUrDSDdmVfsBpRoCBy{ucHx8o'
    'zMgH2xmLI}S7IIQkv{_wT=n6bhv;kiVb*5B6i#d8^y;m#Q6qnVgR-etr@B#p1g>_~D(xU%meN=cIyP!~G)htKHX^|B{D({$l'
    'CZRI5So^+p@>ACv9B$M@S-f+j@0EkpeuhV@$%*iQ|w|8K@Zg?|2TCA<HcP3`CPx7mDmeK!O({9XGGGkG!g_5ZK6`gfx*X5Y@'
    '?zvBPWu(xI!`}d61>Oa8m8V!QKG+NySZ&msQAAf<L-}B`}MgT%zlm1T{*Ps5^3yI!_vIrG^yA|?nRDJ>f=IW<wT)r%VaaG@b'
    'OZD`Pd-{J1xtiU!aUgu}Q)ICRQ7+?3N}Fw+@=_#Q^iV9Y?adGfMUrDSvZPRQVmrvY@63>*s5sdgh^<h=;c$Mwnc;zT(>4`pg'
    '|tW1I4T@)tyEbRY}PIpNeUGF*+^ysvDGDE4|)?a7~%<(l*g9FEbj|#1;fdf2Ja;TqU&Z`7acQFEl=b0qRskzT^8gx!i(-Vo>'
    'p-(x)XZH3Bnt!_*vknPh~mzghXe@oxP2<N2hu%fPC$rw#y`S)YITtOdzn=+fs~xX_N}t4V=YKbT?@@nTD!L21P%!#qP*^cj0'
    'vQi{6KlkO>mwf&f!~jDPTB5_QQ3Q=ob|{<%=ho2pVpshL&TpC>=EO?lEceOB?4ysQDCIb_O0ZMzfjK+r;#mw>m!rB!C2f_R1'
    'uQ+JJ?6Q3Q_IpEU~rb+Ou-TnZT$|WP1LuF-Tsu&VQXtcjSo)G`<1TeE07$@TzXA}Q&pt1|ah%h!Q5)|c7hE{+%3zwK)j5ZIQ'
    'jE6_5zm8?I3;z)IaX(3SRL^zm3~VM1BWYkkEQ9YN4tRj7){QCz)_73m!4N<>z4`&)>2W%q+&0#gm;um@#Hwnto=rW*$;X{|_'
    '#qe2CH!yAZ!6)x+_ZRM8SgVqzse+)2i33L%lXd|sWZL5ROrHu-m?(zYkO$)?HD>{j^Q(Jp!#6=)Lj1(s+oV;_ht9(pWk10*3'
    'YlLf4RE6yt>3%egi`y&;c#Cnuh5L42V7n4qP!5g~NK_#Ud!OJ`2Y1+GMp_m0b@|4nbIS0)w+ErK;O)4@l<UAcuTxWH#I0FUT'
    'OcnvSYT!(|R_#inB(0^N{jZ^Bs&g~TT$U)B&~sqt%k<Qrtr&%b^jW{-#jP02O5$zyPpX;5U<K++Eu47r#gaE<e`zv3u@awGW'
    'GI0}n6MEI=%sv$z+4-tJpkFkAva?7Detjey-iUW`qs_TI)+bP<jZIGCeX^@q>I(lk|>jCsKyEL+~ETKlFd?6;Kz+^h;d8k$y'
    ')E^8g2qPD<G1IL{(A0bJ_~fEGUpFc*!GsFnuI(l%pW-nXLOVdnM>+^-zpf#yv*Vuy@GzAOdme?s-8L)qcFHP#g;ngc3JQvvU'
    '@TW?djxY6V|!NhH_|)+cpPY=<Qh5(>L5XDbgv<@5<-uDL^@j1csi)c`EX0-HO=nSh&kxF2lu;OL|#!is*n2$;BHS((~yLTBp'
    'nL9Ff5nWMh7xb`c}l#Wb28$#7h&2N<7YHW;zcjMM<oIGc75rcEJL3b3J<;<y)LjBwWOa6LOJ6Ps>}=BHr>E<ukko$9|y&a*S'
    'o8rQu`OmWXqped(`ew>pZG&d%R5ymS&Z5uP5u4`(3No6*3OILfxk*8)>M#GTL-0YY&n3k8G4{R22GmEVWw9_>o;$+kvupRtJ'
    'tHt}n0-1<;aG}=u}px^VjPG6p-HlLT^v&#8wdXy|-ulHq5h1&?!s1p1F5Uo_M02j$mOdiX&h3W_3twnquMHeT!z7gi8(fPmh'
    '!;&QW6axTJwiMWCT~KENUZhb0y;f}}B8MfKDgJ9L59pNPk^$d2@-^6p6lPoU_+Y_>jTx?wQp1#2%-<t4Yjzp~R>#MDr{oF$6'
    'ng0*8$cK4Cr}v0V`cO)3hmi|LuJ!J0_jKKg2x(jJl7g=_<2_*kGnE2M=_US#tIIPsHg$9U$`~qo@tZ@B1aMX0<6UnL;4<%u<'
    'WtU{cx-^Im3DFpy%G^Es$?i(%o*y@AiAK#v=UU?r;#NFmwt-UY^Lo|FA`3mYTCQxb{F8zDsc6%nlq5cHn)AZ|%TQ6N%>n*dW'
    '3T+KiEL$H{?E(t~Q5Tblpoye|wt3&$}WJ0P#+9Qw+0ukJZ=b{~7C$*ho0uuYJ!<Y&MIB3qasLLul0C%vOLFI2z#x?h*Q%H<6'
    '#4Ix%@m}lTY;)Z1oDpD(zXMJh$f|!QfO1#2Goowkx>d|(>Hz1yrSXfCZL?GoRQ?-<VJ!#NbP2g3;^J2ScJ4Vv|YAaz1VNNYk'
    'hn4i$96^oPR@q)yj0rh3I=#Ft_nr8O&6uhSD8xm=0gjpnSi2T~X8@Go%KrgmZz%H'
))),q.__dict__)
t=q.t
KEYS=tuple(itertools.product(range(3),repeat=2))
def full(g):
    p=t.packet(g);cov,third=q.upgrade(g,p)
    return p,cov,third
def merges(*children):
    p,cov,third=zip(*children)
    mass=sum(z[0] for z in p)
    center=t.scale(t.vsum([t.scale(z[1],z[0]) for z in p]),1/mass)
    displacement=[t.vsub(z[1],center) for z in p]
    length=[t.norm(h) for h in displacement]
    radius=max(z[2]+d for z,d in zip(p,length))
    sec=sum(z[3]+z[0]*t.dot(h,h) for z,h in zip(p,displacement))
    third_bound=sum(R+3*d*z[3]+3*d*d*(z[0]*z[3]).sqrt()+z[0]*d**3 for z,d,R in zip(p,length,third))
    out_cov={(i,j):sum(Q[i,j]+z[0]*(h[i]*h[j]-(t.dot(h,h)/3 if i==j else 0)) for Q,z,h in zip(cov,p,displacement)) for i,j in KEYS}
    return (mass,center,radius,sec),out_cov,min(third_bound,radius*sec)
def trees(ids):
    if len(ids)==1:yield ids[0];return
    for k in range(0,len(ids)-1):
        for ls in itertools.combinations(ids[1:],k):
            L=(ids[0],)+ls;R=tuple(i for i in ids if i not in L)
            for a,b in itertools.product(trees(L),trees(R)):yield a,b
def form(tree,leaves):
    if isinstance(tree,int):return leaves[tree]
    return merges(*(form(a,leaves) for a in tree))
def assert_contains(parent,global_):
    (m,c,r,s),cov,T=parent
    (m0,c0,r0,s0),cov0,T0=global_
    assert m==m0
    for group in [(t.norm(t.vsub(c,c0)),t.norm(c0)),(abs(s-s0),s0),*[ (abs(cov[i]-cov0[i]),s0) for i in KEYS ]]:
        err,sz=group
        assert err<=max(D(1),sz)*D('1e-49'), (err,sz)
    assert r>=r0*(1-D('1e-49')) and T>=T0*(1-D('1e-49'))
def translation_collision():
    # Same exact centered packet, different centered third moment after one merge.
    mass=D('0.25')
    x=[(mass,(D(a),D(b),D(0))) for a,b in ((1,0),(-1,0),(0,1),(0,-1))]
    y=[(mass,(D(a)/5,D(b)/5,D(0))) for a,b in ((3,4),(-3,-4),(-4,3),(4,-3))]
    sibling=(D(1),t.xyz(0,2))
    X,Y=full(x),full(y)
    assert X==Y
    XX,YY=full(x+[sibling]),full(y+[sibling])
    assert XX[2]!=YY[2] and XX[1]==YY[1]
    merged=merges(X,full([sibling]))
    for target in (XX,YY): assert_contains(merged,target)
    return dict(exact_parent_third_moments=[float(XX[2]),float(YY[2])],
                certified_parent_third_upper=float(merged[2]),
                actual_parent_radii=[float(XX[0][2]),float(YY[0][2])])
def audit():
    with tempfile.TemporaryDirectory() as d:
        with tarfile.open(fileobj=io.BytesIO(zlib.decompress(base64.b85decode(t.EMBEDDED))),mode="r") as f:
            f.extractall(d,filter="data")
        manifest,recs=t.file_inputs(pathlib.Path(d))
    result=[]
    # Jupiter and two inner moons, outer pair; all binary rootings as the oracle.
    natural=((0,(1,2)),(3,4)); chain=((((0,1),2),3),4)
    shapes=list(trees(tuple(range(5))));assert len(shapes)==105 and len(set(map(repr,shapes)))==105
    for epoch,b in recs.items():
        g=[(D(m)*10**9,b[k]) for k,m in t.GM.items()]
        exact=full(g);leaves=[full([child]) for child in g]
        models=[(shape,form(shape,leaves)) for shape in shapes]
        for _,pack in models:assert_contains(pack,exact)
        named={'natural':form(natural,leaves),'chain':form(chain,leaves),'single_parent':merges(*leaves)}
        for pack in named.values():assert_contains(pack,exact)
        for name,a,L in [('Earth local',b['Earth'],6371000),('Io local',t.vadd(b['Io'],t.xyz(0,15000000)),1000000)]:
            for axis in range(3):
                v=t.vadd(a,t.xyz(axis,L))
                exact_bound=q.qb(exact[0],exact[2],a,v)[0]
                e=q.assess(g,a,v)[3]
                metrics=[]
                def bound(p):
                    z=q.qb(p[0],p[2],a,v)[0]
                    assert z is None or e<=z
                    return z
                all_certs=[(z,tree) for tree,pack in models if (z:=bound(pack)) is not None]
                mn=min(all_certs,key=lambda x:x[0]) if all_certs else None
                mx=max(all_certs,key=lambda x:x[0]) if all_certs else None
                row=dict(epoch=int(epoch),probe=name,axis=axis,actual_error=float(e),exact_source_bound=exact_bound,
                         best_binary=None if mn is None else [mn[0],mn[1]],worst_binary=None if mx is None else [mx[0],mx[1]],
                         finite_tree_count=len(all_certs),named={k:bound(p) for k,p in named.items()})
                result.append(row)
    # A strict witness contrasting upper bounds for representations of the same mass distribution.
    witness=next(r for r in result if r['best_binary'] and r['best_binary'][0]<r['worst_binary'][0])
    return dict(rows=result,binary_trees_per_epoch=len(shapes),witness=witness,provenance=manifest,exact_packet_translation_collision=translation_collision())
if __name__=='__main__':
    print(json.dumps(audit(),sort_keys=True,indent=2,allow_nan=False,default=float))
