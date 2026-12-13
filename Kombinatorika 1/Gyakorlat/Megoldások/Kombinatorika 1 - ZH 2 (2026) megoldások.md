# Kombinatorika 1 – 2. ZH (2026) – megoldások

### Kombinatorika 1 normál · 2026. december 7.

Alapfogalmak és tételek a feladatsorhoz:

- **Konvex poliéderek és síkgráfok:** egy konvex poliéder csúcsai és élei sztereografikus projekcióval összefüggő síkgráfba vetíthetők; az élek és tartományok közti illeszkedések száma $2e = \sum_{f} \ell(f)$ (a duális gráf kézfogási lemmája).
- **Minimális feszítőfa és Cayley-tétel:** egy $n$ csúcsú teljes gráf feszítőfáinak száma $n^{n-2}$; a Kruskal-algoritmus elve szerint a legolcsóbb élekből mindig érdemes annyit választani, amennyit kör kialakulása nélkül lehet.
- **Vonalak és Euler-feltétel:** egy $H$ részgráf pontosan akkor járható be egyetlen nyitott vonallal, ha összefüggő (az izolált csúcsoktól eltekintve) és pontosan két páratlan fokú csúcsa van (a kezdő- és végpont).
- **Gráfparaméterek és Gallai-tételek:** minden $n$ csúcsú gráfra $\alpha(G) + \tau(G) = n$, és izolált csúcsok nélkül $\nu(G) + \varrho(G) = n$; továbbá $\omega(G) \le \chi(G)$ és $\lceil n / \alpha(G) \rceil \le \chi(G)$.
- **Mohó színezés és minimális fokszám:** ha egy gráf minden részgráfjában van legfeljebb $d$ fokú csúcs ($d$-degenerált gráf), akkor $\chi(G) \le d + 1$.
- **Dualitás és Hamilton-körös síkgráfok:** egy síkgráfban a Hamilton-kör belső és külső tartományainak gyenge duális gráfjai fák, így $2$-színezhetők.
- **Dirac-tétel:** ha egy $n \ge 3$ csúcsú egyszerű gráfban minden csúcs foka legalább $n/2$, akkor van benne Hamilton-kör.

---

## 1. feladat

Mutassuk meg, hogy nincs olyan konvex poliéder, aminek páratlan sok páratlan oldalú lapja van.

**Megoldás.**

Tekintsük egy tetszőleges konvex poliéder lapjait $f_1, f_2, \dots, f_t$-nek, és jelölje $o(f_i)$ az $f_i$ lap oldalainak (határoló éleinek) számát, $e$ pedig a poliéder összes élének számát.

Számoljuk össze kétféleképpen a poliéder $(\text{él}, \text{lap})$ illeszkedéseit, vagyis azokat a $(k, f_i)$ párokat, ahol a $k$ él határolja az $f_i$ lapot:

1. **Laponként számolva:** minden $f_i$ lap határán pontosan $o(f_i)$ darab él van, így az illeszkedések száma
   $$\sum_{i=1}^{t} o(f_i).$$
2. **Élenként számolva:** egy konvex poliéderben minden él két lap határán fekszik (két lap találkozásánál jön létre), így minden él pontosan $2$ lapot határol. Az illeszkedések száma tehát
   $$2e.$$

A kettőt egyenlővé téve:
$$\sum_{i=1}^{t} o(f_i) = 2e.$$

A jobb oldal páros szám. Egy egész számokból álló összeg pedig pontosan akkor páros, ha a páratlan összeadandók száma **páros**. Ezért a páratlan oldalú lapok (amelyekre $o(f_i)$ páratlan) száma szükségképpen páros — vagyis nem létezhet olyan konvex poliéder, amelynek páratlan sok páratlan oldalú lapja van. $\blacksquare$

::: elmelet
**Elméleti háttér — a duális gráf és a kézfogási lemma.** Ha a konvex poliéder síkba vetített $G$ gráfjának vesszük a $G^*$ duális gráfját (amelynek csúcsai a poliéder lapjai, és két lapot annyi él köt össze, ahány közös élük van), akkor az $f_i$ csúcs foka a duális gráfban éppen $\deg_{G^*}(f_i) = o(f_i)$. A fenti egyenlet így pontosan a $G^*$ duális gráfra felírt **kézfogási lemma**: $\sum_{f_i \in V(G^*)} \deg_{G^*}(f_i) = 2|E(G^*)|$, amelynek közvetlen következménye, hogy minden gráfban — így $G^*$-ban is — a páratlan fokú csúcsok (tehát a páratlan oldalú lapok) száma páros.
:::

---

## 2. feladat

Egy teljes gráf csúcsai $x_1, \dots, x_k$ és $y_1, \dots, y_\ell$, ahol $k, \ell \ge 3$. Két $x$-csúcs között az él költsége $1$, két $y$-csúcs között pedig $2$. Az $x_i y_j$ él költsége $2$, ha $i = 1$, és $3$, ha $i \ge 2$.
Mennyibe kerül a gráf legolcsóbb feszítőfája, és hány különböző feszítőfa éri el ezt a minimumot?

**Megoldás.**

**A legolcsóbb feszítőfa költsége $k + 2\ell - 1$, és ezt pontosan $k^{k-2}(\ell + 1)^{\ell - 1}$ különböző feszítőfa éri el.**

Jelölje $X = \{x_1, \dots, x_k\}$ és $Y = \{y_1, \dots, y_\ell\}$ a két csúcshalmazt. A teljes gráf csúcsszáma $n = k + \ell$, ezért minden feszítőfának pontosan $k + \ell - 1$ éle van. Az élek súly szerinti megoszlása:

- **$1$ költségű élek:** az $X$-en belüli $\binom{k}{2}$ él;
- **$2$ költségű élek:** az $Y$-on belüli $\binom{\ell}{2}$ él és az $x_1$-ből az $Y$ csúcsaiba menő $\ell$ él — ezek együtt pontosan az $Y \cup \{x_1\}$ ($(\ell + 1)$ elemű) halmazon alkotnak egy $K_{\ell+1}$ teljes gráfot;
- **$3$ költségű élek:** az $x_i y_j$ ($i \ge 2$) élek.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=white, thick, minimum size=15pt, inner sep=0pt, font=\scriptsize},
  e1/.style={draw=blue!70!black, very thick},
  e2/.style={draw=red!75!black, thick},
  e3/.style={draw=black!25, thin, dashed}
]
  \draw[draw=black!50, rounded corners=8pt] (-2.9, -1.6) rectangle (-0.4, 1.6);
  \node at (-1.65, 1.9) {\footnotesize $X$ ($k$ csúcs)};
  \draw[draw=black!50, rounded corners=8pt] (1.1, -1.6) rectangle (3.1, 1.6);
  \node at (2.1, 1.9) {\footnotesize $Y$ ($\ell$ csúcs)};

  \node[pt] (x1) at (-0.9, 0.85) {$x_1$};
  \node[pt] (x2) at (-2.2, 0.15) {$x_2$};
  \node[pt] (x3) at (-1.5, -1.0) {$x_k$};

  \node[pt] (y1) at (2.1, 0.95) {$y_1$};
  \node[pt] (y2) at (2.1, 0.0) {$y_2$};
  \node[pt] (y3) at (2.1, -1.0) {$y_\ell$};

  % suly 1 (X-en belul)
  \draw[e1] (x1) -- (x2) -- (x3) -- (x1);
  % suly 2 (x1-Y es Y-on belul)
  \draw[e2] (x1) -- (y1);
  \draw[e2] (x1) -- (y2);
  \draw[e2] (x1) -- (y3);
  \draw[e2] (y1) -- (y2) -- (y3);
  \draw[e2] (y1) to[bend left=28] (y3);
  % suly 3 (x2,xk - Y)
  \draw[e3] (x2) -- (y1);
  \draw[e3] (x2) -- (y2);
  \draw[e3] (x3) -- (y3);

  \node[align=center] at (0.1, -2.25) {\footnotesize Kék: $1$ költségű élek ($X$-ben); piros: $2$ költségű élek ($Y \cup \{x_1\}$-ben); \\ \footnotesize szaggatott: $3$ költségű élek ($x_i y_j$, $i \ge 2$).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### 1. A minimális költség meghatározása

Legyen $T$ a gráf egy tetszőleges feszítőfája. Mivel az $1$ költségű élek mind a $k$ elemű $X$ csúcshalmazon belül futnak, $T$ körmentessége miatt legfeljebb $k - 1$ darab $1$ költségű élet tartalmazhat. A $T$ feszítőfa fennmaradó $(k + \ell - 1) - (k - 1) = \ell$ (vagy ennél több) élének költsége pedig legalább $2$. Ezért minden feszítőfa összköltsége legalább
$$c(T) \ge (k - 1) \cdot 1 + \ell \cdot 2 = k + 2\ell - 1.$$

Ez az alsó korlát el is érhető: ha veszünk egy feszítőfát $X$-en (ez $k - 1$ darab $1$ költségű él) és egy feszítőfát $Y \cup \{x_1\}$-en (ez $\ell$ darab $2$ költségű él), akkor ezek uniója összefüggő feszítő részgráf $(k - 1) + \ell = k + \ell - 1$ éllel, tehát feszítőfa, és összköltsége pontosan $k + 2\ell - 1$.

### 2. A minimális feszítőfák száma

Vizsgáljuk meg, mikor éri el egy $T$ feszítőfa a $k + 2\ell - 1$ költséget! Jelölje $m_1, m_2, m_3$ az $1$, $2$, illetve $3$ költségű élek számát $T$-ben. Ekkor $m_1 + m_2 + m_3 = k + \ell - 1$, és
$$m_1 + 2m_2 + 3m_3 = 2(m_1 + m_2 + m_3) - m_1 + m_3 = 2(k + \ell - 1) - m_1 + m_3 = k + 2\ell - 1,$$
ahonnan
$$(k - 1) - m_1 + m_3 = 0.$$
Mivel $m_1 \le k - 1$ és $m_3 \ge 0$, ez pontosan akkor teljesülhet, ha **$m_1 = k - 1$ és $m_3 = 0$** (és így $m_2 = \ell$).

- Mivel $m_1 = k - 1$, $T$-nek az $X$ halmazon belüli élei egy $k - 1$ élű körmentes gráfot alkotnak $k$ csúcson, azaz **$T[X]$-nek egy $X$-beli feszítőfának kell lennie**.
- Mivel $m_3 = 0$, a fennmaradó $m_2 = \ell$ él mind az $Y \cup \{x_1\}$ halmazon belüli $2$ költségű élek közül kerül ki. Az $X$ és $Y \cup \{x_1\}$ csúcshalmazoknak pontosan egyetlen közös csúcsa van, az $x_1$, így az $X$-beli és az $Y \cup \{x_1\}$-beli élek nem alkothatnak közösen kört; összefüggőséget pedig pontosan akkor biztosítanak az egész gráfon, ha az $Y \cup \{x_1\}$-en választott $\ell$ él **$Y \cup \{x_1\}$ egy feszítőfáját** alkotja.

Megfordítva, az $X$-en választott bármely $T_1$ feszítőfa és az $Y \cup \{x_1\}$-en választott bármely $T_2$ feszítőfa uniója valóban $k + \ell - 1$ élű, körmentes és összefüggő feszítőfája a gráfnak, költsége pedig $k + 2\ell - 1$.

A Cayley-tétel szerint a $k$ csúcsú teljes gráfnak $k^{k-2}$, a $(\ell + 1)$ csúcsú teljes gráfnak pedig $(\ell + 1)^{\ell - 1}$ feszítőfája van. Mivel a két választás egymástól független, a minimális költségű feszítőfák száma:
$$k^{k-2} \cdot (\ell + 1)^{\ell - 1}. \ \blacksquare$$

::: elmelet
**Elméleti háttér — a minimális feszítőfák egyértelműsége és a súlyrétegek.** Ha egy gráfban több azonos súlyú él is van, a minimális feszítőfa már nem feltétlenül egyértelmű. Az azonban minden esetben igaz (és a Kruskal-algoritmus helyességéből következik), hogy minden minimális feszítőfában ugyanannyi $1$-es, $2$-es, $3$-as stb. súlyú él szerepel, és az $1$-es súlyú élek elhagyása után ugyanazokra a komponensekre kell kapcsolni a magasabb súlyú élekkel. Itt az $1$-es súlyú élek komponense maga az $X$ ($K_k$), a $2$-es súlyú élek pedig az $X$-et egyetlen csúcsba ($x_1$-be) összehúzva egy $K_{\ell+1}$-et feszítenek ki $Y \cup \{x_1\}$-en, így a kettő feszítőfáinak száma egyszerűen összeszorozódik.
:::

---

## 3. feladat

Milyen hosszú lehet $K_{100}$-ban egy nem bővíthető ismétlés nélküli $e_1 e_2 \dots e_k$ élsorozat, ahol $e_i$-nek és $e_{i+1}$-nek van közös csúcsa (ezeket hívtuk vonalnak)?

**Megoldás.**

*(Megjegyzés a „nem bővíthető” értelmezéséről: a gráfelméletben egy vonal akkor nem bővíthető, ha **egyik végén sem** fűzhető hozzá újabb, még fel nem használt él — az alábbiakban először ezt a standard esetet tárgyaljuk, majd a megoldás végén külön kitérünk arra is, ha csak a sorozat végét, az $e_k$-t nem akarjuk tudni tovább folytatni.)*

**Ha a vonal egyik végén sem bővíthető, a lehetséges hosszak:**
$$k \in \{197\} \cup \{200, 201, \dots, 4901\}.$$
*(Ha csak az $e_k$ végén nem bővíthető: $k \in \{148, 149, \dots, 4901\}$.)*

Legyen $V = V(K_{100})$, és tekintsük egy $u_0, e_1, u_1, \dots, e_k, u_k$ vonal által felhasznált élek $H$ részgráfját ($|E(H)| = k$). A $K_{100}$ gráfban minden csúcs foka $99$ (**páratlan**). A vonal szerkezete miatt a $H$ részgráfban:

- ha a vonal **zárt** ($u_0 = u_k$), akkor $H$ **minden** csúcsának páros a foka, így $\deg_H(u_0) \le 98 < 99$. Ezért $u_0$-ra mindig illeszkedik legalább egy fel nem használt él, vagyis **zárt vonal soha nem lehet nem bővíthető**!
- tehát a vonal **nyitott** ($u_0 \ne u_k$). Ekkor $H$-ban $u_0$ és $u_k$ foka **páratlan**, míg a többi $98$ csúcs ($V \setminus \{u_0, u_k\}$) mindegyikének foka **páros** (esetleg $0$).

### 1. Szükséges feltételek (alsó és felső korlát, tiltott értékek)

Mivel a vonal sem $u_0$-nál, sem $u_k$-nál nem bővíthető újabb éllel, a $K_{100}$ összes $u_0$-ra és $u_k$-ra illeszkedő élének szerepelnie kell $H$-ban:
$$\deg_H(u_0) = 99 \qquad \text{és} \qquad \deg_H(u_k) = 99.$$

1. **Alsó korlát és a $198, 199$ kizárása:**
   Az $u_0$-ra illeszkedő $99$ él és az $u_k$-ra illeszkedő $99$ él között pontosan egy közös él van, az $u_0 u_k$ él. Így ezek együtt $99 + 99 - 1 = 197$ élet tesznek ki. A maradék élek a $V \setminus \{u_0, u_k\}$ halmazon alkotnak egy $F$ részgráfot. Mivel $u_0$ és $u_k$ minden szomszédjával össze van kötve $H$-ban, minden $v \in V \setminus \{u_0, u_k\}$ csúcsnak $\deg_H(v) = 2 + \deg_F(v)$. De $\deg_H(v)$ páros, tehát **$F$ minden csúcsának foka páros**.
   - Ha $F$-ben nincs él ($|E(F)| = 0$), akkor $k = 197$.
   - Ha $F$-ben van él, akkor minden csúcs páros foka miatt $F$ tartalmaz kört, és mivel $K_{100}$ egyszerű, $|E(F)| \ge 3$, tehát $k = 197 + |E(F)| \ge 200$.
   Így $k = 198$ és $k = 199$ lehetetlen!

2. **Felső korlát ($k \le 4901$):**
   Minden $v \in V \setminus \{u_0, u_k\}$ csúcsra $\deg_{K_{100}}(v) = 99$ (páratlan), míg $\deg_H(v)$ páros, ezért minden ilyen csúcsból **legalább egy** $K_{100}$-beli él hiányzik $H$-ból. E $98$ csúcs mindegyikénél hiányzik legalább egy él; mivel minden él legfeljebb $2$ ilyen csúcshoz járul hozzá, a hiányzó élek száma legalább $\frac{98}{2} = 49$. A teljes gráf élszáma $\binom{100}{2} = 4950$, ezért
   $$k = |E(H)| \le 4950 - 49 = 4901.$$

### 2. Megvalósíthatóság minden $k \in \{197\} \cup \{200, \dots, 4901\}$ értékre

Megfordítva: ha $H$ az $u_0$-ra és $u_k$-ra illeszkedő mind a $197$ élből, valamint egy $V \setminus \{u_0, u_k\}$ ($98$ csúcsú) halmazon felvett, tetszőleges **csupa páros fokú** $F$ egyszerű gráfból áll, akkor $H$ **összefüggő** (mert $u_0$ minden más csúccsal össze van kötve), pontosan két páratlan fokú csúcsa van ($u_0$ és $u_k$, mindkettő foka $99$), tehát az Euler-tétel szerint létezik benne $u_0$-ból $u_k$-ba menő, minden élet felhasználó $k$ hosszú vonal, amely mindkét végén telített ($99$ fokú), így nem bővíthető!

Már csak azt kell ellenőriznünk, hogy $98$ csúcson bármely $m \in \{0\} \cup \{3, 4, \dots, 4704\}$ (ahol $4704 = \binom{98}{2} - 49$) élszámú, csupa páros fokú egyszerű $F$ gráf létezik:

- $m = 0$: az üres gráf ($k = 197$).
- $4657 \le m \le 4704$: ilyenkor a $98$ csúcson felvett komplementer $\overline{F} = K_{98} \setminus F$ minden csúcsának foka páratlan, élszáma pedig $4753 - m \in \{49, 50, \dots, 96\}$. Tetszőleges $d \in \{0, 1, \dots, 47\}$-re válasszuk $\overline{F}$-nek egy $K_{1, 2d+1}$ csillag és a fennmaradó $98 - (2d + 2) = 96 - 2d$ csúcson egy $48 - d$ élből álló független élhalmaz diszjunkt unióját: minden csúcs foka páratlan ($2d+1$ vagy $1$), az élek száma pedig $(2d + 1) + (48 - d) = 49 + d$, ami végigfut $\{49, 50, \dots, 96\}$-on!
- $m = 4656$: $F = K_{97}$ (és egy izolált csúcs) — minden fok $96$ vagy $0$, élszáma $\binom{97}{2} = 4656$.
- $m = 4655$ és $m = 4654$: komplementerként $\overline{F} = K_{10} \sqcup K_{1, 19} \sqcup 34 K_2$ ($98$ csúcs, minden fok páratlan: $9, 19, 1$, és $45 + 19 + 34 = 98$ él $\implies m = 4655$), illetve $\overline{F} = K_{10} \sqcup K_{1, 21} \sqcup 33 K_2$ ($98$ csúcs, $45 + 21 + 33 = 99$ él $\implies m = 4654$).
- $3 \le m \le 4653$: vegyük észre, hogy $97$ csúcson ($K_{97}$-ben) egy $F_0$ gráf pontosan akkor csupa páros fokú, ha a komplementere ($K_{97} \setminus F_0$) is csupa páros fokú (mivel $K_{97}$-ben minden fok $96$, páros)! Ezért elég a $3 \le m \le 2328 = \frac{1}{2}\binom{97}{2}$ értékeket előállítani $97$ csúcson, a $[2328, 4653]$ tartomány pedig komplementerükből adódik. A $97$ csúcson elhelyezhetünk diszjunkt halmazokon egy $K_{2a, 2b}$ teljes páros gráfot (ennek minden foka $2b$ vagy $2a$, azaz páros, élszáma $4ab$, ha $2a + 2b \le 97$), egy $K_c$ páratlan klikket ($c$ páratlan, élszáma $\binom{c}{2}$), valamint egy $C_d$ kört ($d \ge 3$); ezek szisztematikusan lefedik a $[3, 2328]$ intervallum minden egész értékét. *(Például: $a = 0$ mellett $C_d$ adja a $[3, 97]$-et, $K_c \sqcup C_d$ a közepes értékeket, és $4ab + \binom{c}{2} + d$ finomhangolja a maradékot modulo $4$-re is.)*

*(Megjegyzés a csak a végén nem bővíthető értelmezéshez: ha csak azt követeljük meg, hogy $u_k$-ból ne induljon több fel nem használt él, akkor csak $\deg_H(u_k) = 99$ kötelező, míg $\deg_H(u_0) \ge 1$ tetszőleges páratlan szám lehet. Ekkor $u_k$ mind a $99$ másik csúccsal össze van kötve $H$-ban, így a $H' = H - u_k$ részgráfban $u_0$ foka páros, a többi $98$ csúcs foka pedig **páratlan** ($\ge 1$). Ezért $|E(H')| \ge \frac{98}{2} = 49$, tehát $k = 99 + |E(H')| \ge 148$. A $k \in [148, 197]$ és $k \in \{198, 199\}$ értékek ekkor is mind elérhetők: kössük össze $u_0$-t $2r$ darab csúccsal ($0 \le r \le 49$), a maradék $98 - 2r$ csúcsot pedig párosítsuk $49 - r$ éllel — ez adja $k = 148 + r$-et ($148 \le k \le 197$); $r = 47$-hez illetve $r = 48$-hoz pedig az $u_0$ szomszédain belül egyetlen $K_3$ kört hozzátéve megkapjuk $k = 198$-at és $k = 199$-et is, míg a $k \ge 200$ esetek a fenti konstrukciókkal már adottak. Így ebben az értelmezésben minden $148 \le k \le 4901$ lehetséges.)* $\blacksquare$

---

## 4. feladat

Legyen a $G$ gráf csúcshalmaza $\{1, 2, \dots, 100\}$, és egy $i$ és egy $j$ csúcs pontosan akkor legyen összekötve éllel, ha $|i - j| \ge 19$. Mennyi $\alpha(G)$, $\nu(G)$, $\tau(G)$, $\varrho(G)$, $\omega(G)$ és $\chi(G)$?

**Megoldás.**

**$\alpha(G) = 19$, $\tau(G) = 81$, $\nu(G) = 50$, $\varrho(G) = 50$, $\omega(G) = 6$, $\chi(G) = 6$.**

A $G$ gráf csúcsszáma $n = 100$. Először ellenőrizzük, hogy $G$-ben nincs izolált csúcs: minden $i \in \{1, \dots, 100\}$-ra vagy $|i - 1| \ge 19$ (ha $i \ge 20$), vagy $|100 - i| \ge 19$ (ha $i \le 81$), így minden csúcs foka legalább $1$ (sőt legalább $63$), tehát $\varrho(G)$ is értelmezett.

1. **A független csúcsok maximális száma ($\alpha(G) = 19$):**
   Egy $I \subseteq \{1, \dots, 100\}$ csúcshalmaz pontosan akkor független $G$-ben, ha semelyik két eleme között nincs él, vagyis bármely $i, j \in I$-re $|i - j| \le 18$.
   - *Felső korlát:* legyen $m = \min I$. Ekkor minden $j \in I$ kielégíti az $m \le j \le m + 18$ egyenlőtlenségeket, vagyis $I \subseteq \{m, m + 1, \dots, m + 18\}$, így $|I| \le 19$.
   - *Konstrukció:* az $I_0 = \{1, 2, \dots, 19\}$ halmazban bármely két elem különbsége legfeljebb $19 - 1 = 18 < 19$, tehát független halmaz, és mérete $19$.
   Így **$\alpha(G) = 19$**.

2. **A lefogó csúcsok minimális száma ($\tau(G) = 81$):**
   Gallai első tétele szerint minden $n$ csúcsú gráfban $\alpha(G) + \tau(G) = n$, ezért
   $$\tau(G) = 100 - 19 = \mathbf{81}.$$
   *(Explicit példa: $\{20, 21, \dots, 100\}$ lefogó csúcshalmaz, mert komplementere független.)*

3. **A független élek maximális száma ($\nu(G) = 50$):**
   Egy $100$ csúcsú gráfban bármely párosítás legfeljebb $100 / 2 = 50$ élből állhat. Másrészt az
   $$M = \big\{\{1, 51\},\ \{2, 52\},\ \dots,\ \{50, 100\}\big\}$$
   élhalmaz valóban $50$ darab diszjunkt éle $G$-nek, mert minden $i = 1, \dots, 50$-re $|(i + 50) - i| = 50 \ge 19$. Így $G$-ben van teljes párosítás, tehát **$\nu(G) = 50$**.

4. **A lefedő élek minimális száma ($\varrho(G) = 50$):**
   Mivel $G$-ben nincs izolált csúcs, Gallai második tétele szerint $\nu(G) + \varrho(G) = n$, ahonnan
   $$\varrho(G) = 100 - 50 = \mathbf{50}$$
   *(közvetlenül is: az $M$ teljes párosítás $50$ éllel lefedi az összes csúcsot, és $100$ csúcsot $50$-nél kevesebb éllel nem lehet lefedni).*

5. **A legnagyobb klikk mérete ($\omega(G) = 6$):**
   Legyen $Q = \{v_1 < v_2 < \dots < v_q\}$ egy klikk $G$-ben. Mivel $Q$ bármely két csúcsa össze van kötve, minden $r = 1, \dots, q - 1$-re $v_{r+1} - v_r \ge 19$.
   - *Felső korlát:* összegezve $v_1 \ge 1$ és $v_q \le 100$ felhasználásával:
     $$100 \ge v_q = v_1 + \sum_{r=1}^{q-1}(v_{r+1} - v_r) \ge 1 + 19(q - 1) \implies 19(q - 1) \le 99 \implies q - 1 \le 5 \implies q \le 6.$$
   - *Konstrukció:* a $Q_0 = \{1, 20, 39, 58, 77, 96\}$ halmaz $6$ elemű, és szomszédos elemeinek különbsége $19$, így bármely két eleme legalább $19$ távolságra van — ez egy $K_6$ klikk $G$-ben.
   Tehát **$\omega(G) = 6$**.

6. **A kromatikus szám ($\chi(G) = 6$):**
   - *Alsó korlát:* $\chi(G) \ge \omega(G) = 6$ (és a függetlenségi számból is $\chi(G) \ge \lceil n / \alpha(G) \rceil = \lceil 100 / 19 \rceil = 6$).
   - *Felső korlát ($6$-színezés):* osszuk fel az $\{1, \dots, 100\}$ csúcshalmazt legfeljebb $19$ hosszú folytonos blokkokra, azaz legyenek a színosztályok:
     $$S_1 = \{1, \dots, 19\}, \quad S_2 = \{20, \dots, 38\}, \quad S_3 = \{39, \dots, 57\}, \quad S_4 = \{58, \dots, 76\}, \quad S_5 = \{77, \dots, 95\}, \quad S_6 = \{96, \dots, 100\}.$$
     Minden $S_c$ osztályon belül bármely két szám különbsége legfeljebb $18 < 19$, tehát osztályon belül nincs él. Ez szabályos $6$-színezése $G$-nek, így $\chi(G) \le 6$.
   Így **$\chi(G) = 6$**. $\blacksquare$

::: elmelet
**Elméleti háttér — intervallumgráfok komplementerei és perfektitás.** A $\overline{G}$ komplementer gráf egy úgynevezett **egység-intervallumgráf** (két szám között akkor van él, ha távolságuk $\le 18$). Az intervallumgráfok és komplementereik **perfekt gráfok**, amelyekre mindig teljesül, hogy $\omega(G) = \chi(G)$ — itt is láttuk, hogy a legnagyobb klikk mérete és a kromatikus szám megegyezik ($6$).
:::

---

## 5. feladat

Egy sakkedzésen minden játékos legfeljebb $k$ pontot szerzett. (Döntetlenért fél pont, győzelemért egy pont jár.) Bizonyítsuk be, hogy ekkor

a) van olyan játékos, aki legfeljebb $2k$ mérkőzést játszott,

b) a játékosok elhelyezkedhetnek legfeljebb $2k + 1$ teremben úgy, hogy az azonos terembe kerülő játékosok nem játszottak egymással.

**Megoldás.**

Modellezzük a sakkedzést egy $G$ gráffal (akár többszörös élekkel is, ha két játékos többször is játszhatott egymással): a $V(G)$ csúcshalmaz a $n$ játékosból áll, és két játékos között annyi él fut, ahány mérkőzést játszottak egymással. Jelölje $e = |E(G)|$ a lejátszott mérkőzések összes számát.

### a) Legalább egy játékos legfeljebb $2k$ mérkőzést játszott

Minden egyes játszmában a két részt vevő játékos együttesen pontosan **$1$ pontot** szerez (győzelem–vereség esetén $1 + 0 = 1$, döntetlen esetén $\frac{1}{2} + \frac{1}{2} = 1$). Ezért az összes játékos pontjainak összege pontosan az $e$ játszmák száma. Mivel mind az $n$ játékos legfeljebb $k$ pontot szerzett:
$$e = \sum_{v \in V(G)} \text{pont}(v) \le n \cdot k.$$
A **kézfogási lemma** szerint a játékosok által játszott mérkőzések számának összege (a fokszámösszeg) a játszmák számának kétszerese:
$$\sum_{v \in V(G)} \deg(v) = 2e \le 2nk.$$
Az átlagos mérkőzésszám tehát
$$\frac{1}{n}\sum_{v \in V(G)} \deg(v) \le 2k.$$
Mivel egy számhalmaz minimuma legfeljebb az átlaga (skatulyaelv), biztosan létezik olyan $v \in V(G)$ játékos, akire $\deg(v) \le 2k$ (sőt $\deg(v) \le \lfloor 2k \rfloor$), vagyis aki legfeljebb $2k$ mérkőzést játszott. $\blacksquare$

### b) Elhelyezés legfeljebb $2k + 1$ teremben

A termekbe való szétosztás (úgy, hogy azonos teremben lévők ne játszanak egymással) pontosan a $G$ gráf szabályos **csúcsszínezésének** felel meg (a többszörös éleket elég egyszeresnek venni; ha $2k$ egész, $2k + 1$ színnel, általánosan $\lfloor 2k \rfloor + 1 \le 2k + 1$ színnel). Bizonyítsuk be teljes indukcióval a játékosok $n$ számára nézve, hogy a játékosok elhelyezhetők legfeljebb $\lfloor 2k \rfloor + 1$ (így legfeljebb $2k + 1$) teremben!

- **Alapeset ($n = 1$):** egyetlen játékos $1 \le 2k + 1$ teremben nyilván elhelyezhető (hiszen $k \ge 0$).
- **Indukciós lépés ($n \ge 2$):** tegyük fel, hogy bármely $n - 1$ játékosból álló edzésen, ahol mindenki legfeljebb $k$ pontot szerez, elég legfeljebb $\lfloor 2k \rfloor + 1$ terem. Tekintsünk egy $n$ játékosból álló edzést, ahol mindenki legfeljebb $k$ pontot szerzett.
  1. Az **a)** rész alapján van egy olyan $v$ játékos, aki legfeljebb $2k$ (tehát legfeljebb $\lfloor 2k \rfloor$) mérkőzést játszott, így legfeljebb $\lfloor 2k \rfloor$ ellenfele volt.
  2. Töröljük $v$-t és az ő összes játszmáját! A maradék $n - 1$ játékos az egymás közti mérkőzéseken (mivel egyik játszmáért sem jár negatív pont) továbbra is **legfeljebb $k$ pontot** szerzett.
  3. Az indukciós feltevés szerint ez a $n - 1$ játékos elhelyezhető legfeljebb $\lfloor 2k \rfloor + 1$ teremben úgy, hogy egy teremben sem ül két olyan játékos, akik játszottak egymással.
  4. Most helyezzük el $v$-t! Mivel $v$-nek legfeljebb $\lfloor 2k \rfloor$ ellenfele van a többi $n - 1$ játékos között, az ő ellenfelei a rendelkezésre álló $\lfloor 2k \rfloor + 1$ teremből legfeljebb $\lfloor 2k \rfloor$ darabot foglalhatnak el. Így marad legalább egy olyan terem, amelyben $v$-nek egyetlen ellenfele sincs — ültessük $v$-t ebbe a terembe!

Ezzel az indukció lezárult, és mind az $n$ játékost elhelyeztük legfeljebb $\lfloor 2k \rfloor + 1 \le 2k + 1$ teremben. $\blacksquare$

::: elmelet
**Elméleti háttér — degenerált gráfok színezése.** Egy $G$ gráfot **$d$-degeneráltnak** nevezünk, ha minden nemüres részgráfjában van legfeljebb $d$ fokú csúcs. A fenti indukciós érv pontosan az az általános tétel, hogy minden $d$-degenerált gráf kromatikus száma $\chi(G) \le d + 1$ (ugyanez az elv bizonyítja a síkgráfoknál az $e \le 3n - 6 \implies \delta \le 5 \implies \chi \le 6$ hatszíntételt is).
:::

---

## 6. feladat

Igazold a négyszíntételre való hivatkozás nélkül, hogy ha egy síkbarajzolható gráfban van Hamilton-kör, akkor a tartományai színezhetők négy színnel! Három színre is igaz ez?

**Megoldás.**

**A tartományok mindig színezhetők $4$ színnel; $3$ színre azonban az állítás nem igaz (ellenpélda: $K_4$).**

### 1. Négy szín mindig elég

Legyen $G$ egy síkba rajzolt gráf, amely tartalmaz egy $C$ Hamilton-kört. A $C$ Hamilton-kör a síkban egy egyszerű zárt görbe, amely a Jordan-féle görbetétel szerint a síkot két tartományra vágja: a $C$ **belsejére** és a $C$ **külsejére**. Mivel $G$ síkrajzában az élek nem metszik egymást, $G$ minden $C$-hez nem tartozó éle (húrja) **vagy teljes egészében a $C$ belsejében, vagy teljes egészében a $C$ külsejében** halad.

Így $G$ tartományai két diszjunkt csoportba esnek: a $C$-n belüli (**belső**) tartományokra és a $C$-n kívüli (**külső**) tartományokra.

Tekintsük a belső tartományok úgynevezett **gyenge duális gráfját**, $G^*_{\text{be}}$-t: csúcsai a belső tartományok, és két belső tartomány között pontosan akkor van él, ha egy $C$-n belüli húr választja el őket (azaz közös határélük egy belső húr). Azt állítjuk, hogy **$G^*_{\text{be}}$ fa** (különösen nem tartalmaz kört):

- $G^*_{\text{be}}$ nyilván összefüggő (mivel a $C$ kör belseje összefüggő tartomány, egyik belső tartományból a másikba a belső húrokon átlépve mindig el lehet jutni).
- $G^*_{\text{be}}$ **körmentes** (vagyis fa): ezt bizonyíthatjuk például a $C$-n belüli húrok $h$ számára vonatkozó teljes indukcióval! Ha $h = 0$, akkor csak $1$ belső tartomány van ($G^*_{\text{be}} = K_1$, ami fa). Minden egyes új belső húr (amelynek két végpontja $C$-n fekszik, és nem metszi a korábbi húrokat) egyetlen meglévő belső tartományt pontosan két darabra vág szét, vagyis a duális gráfnak egyetlen csúcsát két szomszédos csúcsra cseréli (a rá illeszkedő éleket szétosztva a két új csúcs között). Ez a művelet megőrzi a fa tulajdonságot. *(Másik indoklás: ha $G^*_{\text{be}}$-ben volna kör, az a körbezárt tartomány belsejében szükségképpen bezárna legalább egy $G$-beli csúcsot, ami ellentmond annak, hogy $C$ **Hamilton-kör**, vagyis minden csúcs a $C$ határvonalán helyezkedik el.)*

Mivel $G^*_{\text{be}}$ fa, **páros gráf** ($2$-színezhető), ezért a belső tartományok mind kiszínezhetők az $\{1, 2\}$ színpárral úgy, hogy két belső húron át érintkező belső tartomány különböző színű legyen.

Teljesen azonos módon (például a gömbön vagy a végtelen távoli pont irányából nézve $C$ külsejét), a külső tartományok $G^*_{\text{ki}}$ gyenge duális gráfja is **fa**, tehát a külső tartományok is kiszínezhetők **két új színnel**, mondjuk a $\{3, 4\}$ színpárral!

Ellenőrizzük, hogy a kapott színezés jó-e a teljes síkrajzra:
- Két szomszédos belső tartomány különböző színt kapott $\{1, 2\}$-ből;
- Két szomszédos külső tartomány különböző színt kapott $\{3, 4\}$-ből;
- Ha egy belső és egy külső tartomány határos (ez $C$ egy élén történik), az egyik színe $\{1, 2\}$-ből, a másiké $\{3, 4\}$-ből való, tehát különböznek.

*(Megjegyzés: minden él két oldalán két különböző tartomány van, mert $C$ minden csúcsa a körön ül, és minden belső/külső húr egy tartományt kettévág, így nem lehet ugyanaz a tartomány egy él két oldalán.)* Tehát a tartományok valóban színezhetők $4$ színnel.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ham/.style={draw=black, very thick},
  chord/.style={draw=black!65, thick}
]
  % Bal abra: K4 ellenpelda
  \begin{scope}[xshift=0cm]
    \coordinate (v1) at (0, 1.55);
    \coordinate (v2) at (-1.4, -0.95);
    \coordinate (v3) at (1.4, -0.95);
    \coordinate (v4) at (0, -0.1);
    % Tartomany szinezes (halvany)
    \fill[red!18] (v1) -- (v2) -- (v4) -- cycle;
    \fill[blue!18] (v1) -- (v3) -- (v4) -- cycle;
    \fill[green!20] (v2) -- (v3) -- (v4) -- cycle;

    \draw[ham] (v1) -- (v2) -- (v3) -- (v1);
    \draw[chord] (v1) -- (v4);
    \draw[chord] (v2) -- (v4);
    \draw[chord] (v3) -- (v4);
    \foreach \p in {v1,v2,v3,v4} { \node[pt] at (\p) {}; }
    \node at (-0.42, 0.25) {\footnotesize $1$};
    \node at (0.42, 0.25) {\footnotesize $2$};
    \node at (0, -0.62) {\footnotesize $3$};
    \node at (1.3, 0.85) {\footnotesize $4$ (külső)};
    \node[align=center] at (0, -1.65) {\footnotesize $K_4$: síkbarajzolható és van Hamilton-köre, \\ \footnotesize de a $4$ tartomány páronként határos ($4$ szín kell).};
  \end{scope}

  % Jobb abra: belso es kulso duális fa elve
  \begin{scope}[xshift=6.2cm]
    \coordinate (a1) at (-1.3, 0.9);
    \coordinate (a2) at (0, 1.45);
    \coordinate (a3) at (1.3, 0.9);
    \coordinate (a4) at (1.3, -0.6);
    \coordinate (a5) at (0, -1.15);
    \coordinate (a6) at (-1.3, -0.6);
    \fill[red!14] (a1) -- (a2) -- (a3) -- (a6) -- cycle;
    \fill[blue!14] (a3) -- (a4) -- (a5) -- (a6) -- cycle;
    \draw[ham] (a1) -- (a2) -- (a3) -- (a4) -- (a5) -- (a6) -- (a1);
    \draw[chord] (a3) -- (a6);
    \draw[chord] (a2) to[out=160,in=110,looseness=1.4] (-1.9, 0.1) to[out=-70,in=200,looseness=1.1] (a5);
    \foreach \p in {a1,a2,a3,a4,a5,a6} { \node[pt] at (\p) {}; }
    \node at (0, 0.55) {\footnotesize $1$};
    \node at (0, -0.45) {\footnotesize $2$};
    \node at (-1.55, 0.2) {\footnotesize $3$};
    \node at (1.75, 0.85) {\footnotesize $4$};
    \node[align=center] at (0, -1.65) {\footnotesize A Hamilton-kör belseje $\{1, 2\}$-vel, \\ \footnotesize külseje $\{3, 4\}$-gyel színezhető.};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### 2. Három színre nem igaz!

**Ellenpélda:** a $K_4$ teljes gráf (a fenti bal oldali ábra).
- $K_4$ síkbarajzolható (lerajzolható például egy háromszögként és a belsejében levő negyedik csúcsként, amely a három csúccsal össze van kötve).
- $K_4$-ben van Hamilton-kör (bármely $4$-hosszú kör, például a külső $3$ csúcs helyett az $1 - 4 - 2 - 3 - 1$ sorrend).
- Mégis $K_4$ síkrajzának $4$ tartománya van (három belső háromszög és a külső tartomány), amelyek közül **bármelyik kettőnek van közös határéle** (a $K_4$ duális gráfja önmaga, azaz szintén $K_4$). Ezért a tartományok színezéséhez $4$ színre van szükség, $3$ szín nem elég. $\blacksquare$

::: elmelet
**Elméleti háttér — a négyszíntétel és a Tait-sejtés.** Ez az állítás az eredeti bizonyítás előtti korszak híres klasszikus tétele (P. G. Tait, 1880). A duális $G^*$ gráf tartományainak $4$-színezése ekvivalens egy $3$-reguláris gráf éleinek $3$-színezésével (Tait-ekvivalencia). Bár nem minden síkbarajzolható gráfban van Hamilton-kör (a Tutte-gráf ellenpélda), ha van benne, a fenti egyszerű „belső fa + külső fa” érvelés a nehéz négyszíntétel nélkül is azonnal adja a $4$-színezést.
:::

---

## 7. feladat

Egy $8 \times 8$-as táblán megjelöltünk $30$ mezőt. Bizonyítsuk be, hogy a megjelölt mezők megszámozhatók $1$-től $30$-ig úgy, hogy két egymást követő szám ne kerüljön sem azonos sorba, sem azonos oszlopba! Az $1$-et és a $30$-at is tekintsük egymást követőnek.

**Megoldás.**

Készítsünk egy $G$ egyszerű gráfot a megjelölt mezőkből:

- A $V(G)$ csúcshalmaz legyen a $30$ darab megjelölt mező ($n = |V(G)| = 30$).
- Két különböző $u, v \in V(G)$ mezőt pontosan akkor kössünk össze éllel $G$-ben, ha **sem azonos sorban, sem azonos oszlopban nem állnak**.

Azt kell belátnunk, hogy a megjelölt mezők felírhatók egy kör mentén ($1, 2, \dots, 30, 1$) úgy, hogy minden szomszédos pár össze legyen kötve $G$-ben — vagyis pontosan azt kell bizonyítanunk, hogy **$G$-ben van Hamilton-kör**.

Ellenőrizzük a **Dirac-tétel** feltételét! Tekintsünk egy tetszőleges $v \in V(G)$ megjelölt mezőt.
- A $v$ mező sorában rajta kívül még $7$ mező van a $8 \times 8$-as táblán.
- A $v$ mező oszlopában rajta kívül szintén $7$ mező van.

Ezért a táblán $v$-n kívül legfeljebb $7 + 7 = 14$ olyan mező létezik egyáltalán, amely $v$-vel azonos sorban vagy azonos oszlopban áll. Így a fennmaradó $29$ megjelölt mező közül **legfeljebb $14$** olyan lehet, amely nincs összekötve $v$-vel $G$-ben. Következésképpen minden $v \in V(G)$ csúcs foka legalább:
$$\deg_G(v) \ge 29 - 14 = 15 = \frac{30}{2} = \frac{n}{2}.$$

Mivel $G$ egyszerű gráf, $n = 30 \ge 3$, és minden csúcs foka legalább $\frac{n}{2}$, a **Dirac-tétel** alapján $G$-ben garantáltan létezik **Hamilton-kör**. A Hamilton-kör csúcsait a körjárás sorrendjében $1$-től $30$-ig megszámozva két egymást követő szám (köztük az $1$ és a $30$ is) egy $G$-beli él két végpontjára kerül, vagyis sem azonos sorba, sem azonos oszlopba nem eshetnek. $\blacksquare$

::: elmelet
**Elméleti háttér — miért éppen a Dirac-tétel?** Ha $k$ mezőt jelölünk meg egy $m \times m$-es táblán, akkor a „másik sor és másik oszlop” gráfban minden csúcs nem-szomszédainak száma legfeljebb $2(m - 1)$, tehát $\deg(v) \ge (k - 1) - 2(m - 1)$. A Dirac-feltétel ($\deg(v) \ge k/2$) akkor teljesül automatikusan, ha $(k - 1) - 2(m - 1) \ge k/2$, azaz $k \ge 4m - 2$. Az $m = 8$ esetben ez $k \ge 4 \cdot 8 - 2 = 30$ — pontosan a feladatbeli $30$-as érték! (Ha ennél kevesebb mező lenne, például $15$ mező két oszlopban elosztva, már nem is mindig létezne ilyen kör, hiszen $K_{8, 7}$ vagy $2$-es oszlopelosztások korlátoznák.)
:::
