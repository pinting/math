## 54. Extremális kérdések: a Mantel-tétel

A Ramsey-tétel azt mondja, hogy elég nagy gráfban (vagy a komplementerében) **mindig** van nagy teljes részgráf. Most egy rokon, de másfajta kérdést teszünk fel: adottak a $H_1, H_2, \dots$ **tiltott részgráfok**; legfeljebb **hány éle lehet** egy $n$ csúcsú egyszerű gráfnak, ha egyiket sem tartalmazza? (Hasonló kérdéssel már találkoztunk a fáknál, ahol a kör volt a tiltott részgráf, és a maximum $n - 1$ volt.) Az ilyen kérdéseket **extremális gráfelméleti** (Turán-típusú) kérdéseknek nevezzük, a maximális élszámot pedig $\mathrm{ex}(n, H)$-val jelöljük — azt vizsgáljuk, milyen ez a maximum a teljes gráf $\binom{n}{2} \approx \frac{1}{2}n^2$ élszámához képest. Az első és legegyszerűbb eset: a tiltott részgráf a háromszög ($\triangle$).

Egy háromszögmentes gráfra természetes példa a páros gráf; közülük páros $n$ esetén a $K_{n/2, n/2}$ teljes páros gráfnak $(n/2)^2 = \frac{n^2}{4}$ éle van (általánosan a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-nek $\lfloor n/2 \rfloor \cdot \lceil n/2 \rceil = \lfloor n^2/4 \rfloor$ éle van), és háromszög biztosan nincs benne. Kiderül, hogy ennél több él nem lehet, és az egyenlőség is lényegében csak ekkor áll fenn.

> **Tétel (Mantel, 1907).** Ha egy $n$ csúcsú egyszerű $G$ gráf nem tartalmaz háromszöget ($\triangle$), akkor élszáma
> $$|E(G)| \le \frac{n^2}{4}$$
> (mivel $|E(G)|$ egész, $|E(G)| \le \left\lfloor \dfrac{n^2}{4} \right\rfloor$). Páros $n$ esetén egyenlőség pontosan a $K_{n/2, n/2}$ teljes páros gráfra áll fenn (általános $n$-re a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-re).

A bizonyítás előtt emlékeztetünk a **számtani és négyzetes közép közötti egyenlőtlenségre** ($\mathrm{Sz} \le \mathrm{N}$): bármely $a_1, \dots, a_n \ge 0$ számokra
$$\frac{\sum_{i=1}^n a_i}{n} \le \sqrt{\frac{\sum_{i=1}^n a_i^2}{n}},$$
ahonnan négyzetre emelve és $n$-nel szorozva, illetve osztva:
$$\left(\sum_{i=1}^n a_i\right)^2 \le n \sum_{i=1}^n a_i^2, \qquad \frac{1}{n}\left(\sum_{i=1}^n a_i\right)^2 \le \sum_{i=1}^n a_i^2. \qquad (*)$$
Egyenlőség pontosan akkor áll fenn, ha az $a_i$ számok mind egyenlők.

*Bizonyítás.* Legyen $G$ egy $n$ csúcsú, $e = |E(G)|$ élű gráf, amelyben nincs háromszög. Ha két $x \ne y$ csúcs össze van kötve egy éllel, akkor **nincs közös szomszédjuk** (egy közös szomszéd $x$-szel és $y$-nal háromszöget alkotna), tehát a szomszédaik száma együtt legfeljebb $n$:
$$\deg(x) + \deg(y) \le n \qquad \text{minden } xy \in E(G) \text{ élre.}$$
Annyi ilyen egyenlőtlenségünk van, ahány él ($e$ darab). Adjuk össze ezeket az összes $xy \in E(G)$ élre! A jobb oldalon $e \cdot n$ áll. A bal oldalon minden egyes $x \in V(G)$ csúcs $\deg(x)$ foka pontosan annyiszor fordul elő, ahány él illeszkedik $x$-re, vagyis $\deg(x)$-szer! Így a bal oldal összege $\sum_{x \in V(G)} \deg(x)^2$.

Alkalmazzuk most a $(*)$ számtani–négyzetes közép egyenlőtlenséget az $a_x = \deg(x)$ számokra, és használjuk a kézfogási lemmát ($\sum_{x \in V(G)} \deg(x) = 2e$):
$$\frac{1}{n}(2e)^2 = \frac{1}{n}\left(\sum_{x \in V(G)} \deg(x)\right)^2 \le \sum_{x \in V(G)} \deg(x)^2 \le e \cdot n.$$
Ebből ($e = 0$ esetén az állítás triviális, $e > 0$ esetén pedig $e$-vel osztva)
$$\frac{4e^2}{n} \le e \cdot n \implies 4e^2 \le e n^2 \implies e \le \frac{n^2}{4}.$$
Mivel $e$ egész, $e \le \lfloor n^2/4 \rfloor$.

*Mikor áll fenn egyenlőség ($e = n^2/4$, azaz $n$ páros)?* Ha $e = n^2/4 > 0$, akkor a fenti lánc mindkét egyenlőtlenségében egyenlőségnek kell teljesülnie:

1. A számtani–négyzetes közép egyenlőtlenségnél csak akkor van egyenlőség, ha **minden csúcs foka egyenlő**.
2. Az élekre felírt összegezésnél csak akkor van egyenlőség, ha minden $xy \in E(G)$ élre $\deg(x) + \deg(y) = n$.

Mivel van legalább egy él (hiszen $e = n^2/4 \ge 1$) és minden fok egyenlő, szükségképpen **minden $v \in V(G)$ csúcsra $\deg(v) = \frac{n}{2}$**. Válasszunk egy tetszőleges $xy \in E(G)$ élt. Ekkor $x$-nek $y$-on kívül még $\frac{n}{2} - 1 = \frac{n-2}{2}$ szomszédja van, és $y$-nak $x$-en kívül szintén $\frac{n-2}{2}$ szomszédja van. Mivel nincs háromszög, ez a két szomszédhalmaz diszjunkt (és egyik sem tartalmazza $x$-et vagy $y$-t), elemszámuk összege pedig
$$1 + \frac{n-2}{2} + 1 + \frac{n-2}{2} = \frac{n}{2} + \frac{n}{2} = n,$$
tehát felosztják $V(G)$-t két $\frac{n}{2}$ méretű osztályra: $X = \{x\} \cup \big(N(y) \setminus \{x\}\big)$ és $Y = \{y\} \cup \big(N(x) \setminus \{y\}\big)$. Az $Y$-beli csúcsok között nem lehet él, mert mindegyikük szomszédja $x$-nek (háromszög volna); ugyanígy az $X$-beli csúcsok között sem lehet él, mert mindegyikük szomszédja $y$-nak. Így minden csúcsnak csak a másik $\frac{n}{2}$ elemű osztályba futhat éle; mivel pedig minden fok $\frac{n}{2}$, az összes lehetséges keresztél be van húzva, tehát $G = K_{n/2, n/2}$. $\blacksquare$

::: kiegeszites
**Kiegészítés — a páratlan $n$ eset és egy másik bizonyítás.** A Mantel-tétel és az egyenlőségi feltétel általános $n$-re (páratlan $n$-re is) gyorsan látható egy maximális fokú csúcsból indulva. Legyen $v$ egy maximális, $\Delta$ fokú csúcsa a háromszögmentes $G$ gráfnak, és $N(v)$ a szomszédainak halmaza. Az $N(v)$ csúcsai között nincs él (különben $v$-vel háromszöget alkotnának). Legyen $A = V \setminus N(v)$; ekkor $|A| = n - \Delta$, és mivel $N(v)$ független, minden élnek van végpontja $A$-ban, így
$$e(G) \le \sum_{a \in A} \deg(a) \le (n - \Delta)\,\Delta \le \left\lfloor \frac{n^2}{4} \right\rfloor.$$
Ha $e(G) = \lfloor n^2/4 \rfloor$, akkor az első egyenlőtlenség miatt $A$-n belül sincs él (különben egy élt kétszer számoltunk volna), a második miatt minden $a \in A$ foka $\Delta = |N(v)|$, tehát $G = K_{n-\Delta, \Delta}$; végül $(n - \Delta)\Delta = \lfloor n^2/4 \rfloor$ csak $\Delta \in \{\lfloor n/2 \rfloor, \lceil n/2 \rceil\}$ esetén teljesül, így $G = K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$. $\blacksquare$
:::

### Négy hosszú kört nem tartalmazó gráfok

A háromszög ($\triangle$) kétféleképpen is természetesen általánosítható: egyrészt mint a $3$ hosszú kör ($C_3$), másrészt mint a $3$ csúcsú teljes gráf ($K_3$). Ennek megfelelően két irányban mehetünk tovább: tilthatjuk például a $C_4$-et ($4$ hosszú kört), vagy általánosabban a $K_r$ teljes gráfokat. Előbb nézzük a $C_4$ esetét! Itt a kép gyökeresen megváltozik: a teljes páros gráf már tele van négyszögekkel, és kiderül, hogy a $C_4$-mentes gráfoknak nagyságrendileg kevesebb élük lehet.

> **Tétel.** Ha egy $n$ csúcsú egyszerű $G$ gráf nem tartalmaz $C_4$-et ($4$ hosszú kört) részgráfként, akkor élszáma
> $$|E(G)| \le \frac{n}{4}\left(1 + \sqrt{4n - 3}\right) \approx \frac{n^{3/2}}{2}.$$

*Bizonyítás (cseresznye-számlálás).* Számoljuk meg a **cseresznyéket**: az olyan élpárokat, amelyeknek egy csúcsuk közös (vagyis az olyan $(x, \{u, v\})$ elrendezéseket, ahol $u \ne v$ az $x$ csúcs két szomszédja). Számoljuk össze a cseresznyék számát kétféleképpen!

1. **Csúcsokként számolva:** egy $x \in V(G)$ csúcsnál pontosan $\binom{\deg(x)}{2}$ cseresznye található (ennyiféleképpen választható ki két szomszédja). A cseresznyék száma tehát pontosan
   $$\sum_{x \in V(G)} \binom{\deg(x)}{2}.$$
2. **Csúcspáronként számolva:** négyszögmentes gráfban egy $\{u, v\}$ csúcspárnak **legfeljebb egy** közös szomszédja lehet — ha ugyanis két különböző $x$ és $x'$ is szomszédja volna $u$-nak és $v$-nek is, akkor $u\,x\,v\,x'$ egy $4$ hosszú kör volna. Így minden csúcspárhoz legfeljebb egy cseresznye tartozik, tehát a cseresznyék száma legfeljebb $\binom{n}{2}$.

A kettőt összevetve:
$$\sum_{x \in V(G)} \binom{\deg(x)}{2} \le \binom{n}{2}.$$
Szorozzuk meg mindkét oldalt $2$-vel:
$$\sum_{x \in V(G)} \big(\deg(x)^2 - \deg(x)\big) \le n(n - 1), \qquad \sum_{x \in V(G)} \deg(x)^2 - \sum_{x \in V(G)} \deg(x) \le n(n - 1).$$
A kézfogási lemma szerint $\sum_{x \in V(G)} \deg(x) = 2e$ (ahol $e = |E(G)|$), a számtani–négyzetes közép egyenlőtlenség $(*)$ szerint pedig $\sum_{x \in V(G)} \deg(x)^2 \ge \frac{1}{n}\left(\sum_{x \in V(G)} \deg(x)\right)^2 = \frac{1}{n}(2e)^2$. Így
$$\frac{1}{n}(2e)^2 - 2e \le \sum_{x \in V(G)} \deg(x)^2 - 2e \le n(n - 1),$$
ahonnan $n$-nel szorozva és rendezve egy $e$-ben másodfokú egyenlőtlenséget kapunk:
$$4e^2 - 2ne - n^2(n - 1) \le 0.$$
A másodfokú egyenlőtlenségből $e$ nem lehet nagyobb a nagyobbik gyöknél:
$$e \le \frac{2n + \sqrt{4n^2 + 16n^2(n - 1)}}{8} = \frac{n}{4}\left(1 + \sqrt{4n - 3}\right). \ \blacksquare$$

*Mikor áll fenn egyenlőség?* Egyenlőség előfordulhat (például bizonyos projektív síkokból szerkesztett gráfokra), de nehéz ilyen konstrukciót adni — a nagyságrend mindenesetre pontos, vannak $C_4$-mentes gráfok körülbelül $\frac12 n^{3/2}$ éllel (szemben a háromszögmentes gráfok $\frac14 n^2$-ével).

## 55. Turán tétele

> **Algoritmikus példa:** [Turán tétele és a Turán-gráf T(n, r)](../../algorithms/turan-tetel.html)

Most térjünk át a másik általánosításra: a $K_3$ helyett a $K_{r+1}$ teljes részgráfot tiltjuk meg. Turán Pál 1941-ben válaszolta meg a kérdést: hány éle lehet egy $n$ csúcsú gráfnak, ha nem tartalmaz $K_{r+1}$-et? Ehhez a páros gráfok általánosítására van szükség.

> **Definíció.**
>
> - Egy gráf **$r$ osztályú** (vagy $r$-osztályú), ha a csúcshalmaza felbontható $r$ (esetleg üres) diszjunkt **osztályra** úgy, hogy az osztályokon belül nincs él. (Ekvivalensen: $\chi(G) \le r$, azaz $G$ csúcsszínezhető $r$ színnel; a $2$ osztályú gráfok éppen a páros gráfok.)
> - Egy $r$ osztályú gráf **teljes $r$ osztályú**, ha bármely két **különböző** osztályba tartozó csúcs között be van húzva az él.
> - A **Turán-gráf**, $T(n, r)$, az az $n$ csúcsú teljes $r$ osztályú gráf, amelyben az osztályok mérete a lehető legkiegyenlítettebb: $n$-et $r$-rel maradékosan osztjuk, és a maradékot $1$-esével elosztjuk az osztályok között, így minden osztály mérete $\lfloor n/r \rfloor$ vagy $\lceil n/r \rceil$.

A $T(n, r)$ Turán-gráf **nem tartalmaz $K_{r+1}$-et**: egy $K_{r+1}$ teljes részgráf csúcsai között minden pár össze volna kötve, így az osztályokon belül nem futhat él, vagyis a $K_{r+1}$ minden csúcsának különböző osztályba kellene esnie — de csak $r$ darab osztály van!

A $T(n, r)$ élszáma: ha az osztályok mérete $n_1, \dots, n_r$, akkor
$$e\big(T(n, r)\big) = \binom{n}{2} - \sum_{i=1}^{r}\binom{n_i}{2},$$
hiszen a teljes gráfból éppen az osztályokon belüli éleket hagyjuk el.

*Példák.* A $T(n, 2)$ éppen a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$, a Mantel-tétel ($r = 2$) extremális gráfja. A $T(10, 5)$ öt kételemű osztályból áll: élszáma $\binom{10}{2} - 5 \cdot 1 = 45 - 5 = 40$. A $T(11, 4)$ osztályai $3, 3, 3, 2$ eleműek: élszáma $\binom{11}{2} - 3\binom{3}{2} - \binom{2}{2} = 55 - 9 - 1 = 45$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.8,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!30, thin},
  cls/.style={draw=black!70, thick, rounded corners=8pt}
]
  \coordinate (a1) at (-1.2, 3.0);
  \coordinate (a2) at (0, 3.0);
  \coordinate (a3) at (1.2, 3.0);
  \coordinate (b1) at (3.0, 1.2);
  \coordinate (b2) at (3.0, 0);
  \coordinate (b3) at (3.0, -1.2);
  \coordinate (c1) at (-1.2, -3.0);
  \coordinate (c2) at (0, -3.0);
  \coordinate (c3) at (1.2, -3.0);
  \coordinate (d1) at (-3.0, 0.6);
  \coordinate (d2) at (-3.0, -0.6);
  \foreach \x in {a1,a2,a3} { \foreach \y in {b1,b2,b3,c1,c2,c3,d1,d2} { \draw[edge] (\x) -- (\y); } }
  \foreach \x in {b1,b2,b3} { \foreach \y in {c1,c2,c3,d1,d2} { \draw[edge] (\x) -- (\y); } }
  \foreach \x in {c1,c2,c3} { \foreach \y in {d1,d2} { \draw[edge] (\x) -- (\y); } }
  \draw[cls] (-1.65, 2.6) rectangle (1.65, 3.4);
  \draw[cls] (2.6, -1.65) rectangle (3.4, 1.65);
  \draw[cls] (-1.65, -3.4) rectangle (1.65, -2.6);
  \draw[cls] (-3.4, -1.05) rectangle (-2.6, 1.05);
  \foreach \p in {a1,a2,a3,b1,b2,b3,c1,c2,c3,d1,d2} { \node[pt] at (\p) {}; }
  \node[align=center] at (0, -4.25) {\footnotesize A $T(11, 4)$ Turán-gráf: osztályok mérete $3, 3, 3, 2$; \\ \footnotesize minden különböző osztálybeli pár össze van kötve ($45$ él).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Turán, 1941).** Ha $G$ egy $n$ csúcsú, $K_{r+1}$-mentes egyszerű gráf, akkor élszáma
> $$|E(G)| \le |E\big(T(n, r)\big)|,$$
> és egyenlőség csak a $T(n, r)$ Turán-gráfra áll fenn. Speciálisan $|E(G)| \le \left(1 - \dfrac{1}{r}\right)\dfrac{n^2}{2}$.

*Megjegyzés.* Az $r = 2$ eset a Mantel-tétel. A bizonyítás két részből áll: (1) belátni, hogy az extremális $K_{r+1}$-mentes gráf szükségszerűen $r$ osztályú — ezt az előadáson nem bizonyítottuk —; (2) ha már tudjuk, hogy $G$ $r$ osztályú, megmutatni, hogy élszáma legfeljebb $|E(T(n, r))|$. Ezt a második lépést az alábbi állításban igazoljuk.

> **Állítás.** Az $n$ csúcsú $r$ osztályú gráfok közül a $T(n, r)$ Turán-gráfnak van a legtöbb éle (és az egyetlen maximális élszámú ilyen gráf a $T(n, r)$).

*Bizonyítás.* Maximalizáljuk egy $n$ csúcsú, $r$ osztályú $G$ gráf élszámát!

- Bárhogy osztottuk szét a csúcsokat az $r$ osztály között, két különböző osztály közötti minden lehetséges élt be kell húzni (különben új élt behúzva $r$ osztályú gráf maradna, több éllel). Tehát $G$ teljes $r$ osztályú.
- Tegyük fel, hogy van két olyan osztály, amelyek mérete $n_1$ és $n_2$, és legalább $2$-vel eltérnek, vagyis $n_2 \ge n_1 + 2$. **Állítás: megéri áttenni egy csúcsot a nagyobb ($n_2$ méretű) osztályból a kisebb ($n_1$ méretű) osztályba** (a többi $r - 2$ osztály és az ő feléjük futó élek nem változnak, hiszen a teljes $r$ osztályú gráfban az áthelyezett csúcs továbbra is minden másik osztály összes csúcsával össze van kötve). Csak az e két osztály egymás közötti éleiben lesz változás:
  - eddig $n_1 \cdot n_2$ darab él volt a két osztály között;
  - áthelyezés után $(n_1 + 1)(n_2 - 1) = n_1 n_2 + (n_2 - n_1) - 1$ darab él van.

Mivel $n_2 \ge n_1 + 2$, fennáll, hogy $n_2 - n_1 \ge 2$, tehát $(n_2 - n_1) - 1 \ge 1$, vagyis az élszám **legalább eggyel nőtt**.

Ezt ismételve elérhető, hogy az osztályok közötti méretkülönbség legfeljebb $1$ legyen, miközben az élszám minden lépésben szigorúan nő — ez a kiegyenlített osztályelosztás pedig éppen a $T(n, r)$ Turán-gráf. $\blacksquare$

::: kiegeszites
**Kiegészítés — a Turán-tétel felső korlátjának teljes bizonyítása** (a fenti kétlépéses gondolatmenet helyett közvetlenül, indukcióval $n$ szerint, $r$ rögzített). Ha $n \le r$, akkor $T(n, r) = K_n$, és nincs mit bizonyítani. Legyen $n > r$, és $G$ egy $K_{r+1}$-mentes, $n$ csúcsú gráf **maximális** élszámmal. Ekkor $G$ tartalmaz $K_r$-et: $G$ nem teljes (hiszen $n \ge r + 1$), és bármely új élt hozzávéve keletkezne egy $K_{r+1}$, amelyből az új él egyik végpontját elhagyva egy $G$-beli $K_r$ marad.

Legyen $Q$ egy $K_r$ csúcshalmaza. A $G$ éleit három csoportba osztjuk:

- a $Q$-n belül $\binom{r}{2}$ él van;
- egy $Q$-n kívüli csúcs legfeljebb $r - 1$ $Q$-beli csúccsal szomszédos (különben $K_{r+1}$ volna), így a $Q$ és a többi csúcs között legfeljebb $(n - r)(r - 1)$ él van;
- a $G - Q$ gráf $n - r$ csúcsú és $K_{r+1}$-mentes, így az indukciós feltevés szerint legfeljebb $e\big(T(n - r, r)\big)$ éle van.

Összesen $e(G) \le \binom{r}{2} + (n - r)(r - 1) + e\big(T(n-r, r)\big)$. Ez éppen $e\big(T(n, r)\big)$: ha a $T(n - r, r)$ minden osztályához egy új csúcsot adunk, a $T(n, r)$-et kapjuk, és az új élek: az $r$ új csúcs közötti $\binom{r}{2}$ él, valamint minden régi csúcsból $r - 1$ él a másik osztályba került új csúcsokhoz.

A $(1 - \frac1r)\frac{n^2}{2}$ korlát: a $\sum_i \binom{n_i}{2}$ összeg $\sum_i n_i = n$ mellett akkor a legkisebb, ha minden $n_i = \frac{n}{r}$ (konvexitás), így $e\big(T(n,r)\big) \le \binom{n}{2} - r\binom{n/r}{2} = \frac{n^2}{2}\left(1 - \frac{1}{r}\right)$. $\blacksquare$
:::

A tétel ellenőrzéseképpen: $n = 11$, $r = 4$ esetén $\left(1 - \frac14\right)\frac{121}{2} = 45{,}375$, és valóban $e\big(T(11, 4)\big) = 45$.

## 56. Halmazrendszerek: a Sperner-tétel és az LYM-egyenlőtlenség

> **Algoritmikus példa:** [Boole-háló, Sperner-tétel & LYM-egyenlőtlenség](../../algorithms/sperner-boole-halo.html)

Az utolsó szakaszokban a gráfok helyett **halmazrendszerekkel** (**hipergráfokkal**) foglalkozunk — ez a gráfok természetes általánosítása. Legyen $V = \{1, 2, \dots, n\} = [n]$ az alaphalmaz (képzeljük el egy város $n$ lakosának), és legyen $\mathcal{F} = \{C_1, C_2, \dots, C_m\}$ ($C_i \subseteq V$) egy részhalmazokból álló család (**halmazrendszer**; a $C_i$ halmazokat tekinthetjük **kluboknak** vagy **hiperéleknek**). Ha minden $C_i$ kételemű, éppen egy gráf élhalmazát kapjuk.

A fő kérdés: **adott városban bizonyos feltételek mellett legfeljebb hány klub alakítható?** Ha semmilyen feltétel nincs, akkor $V$-nek összesen $2^n$ részhalmaza van, így $|\mathcal{F}| = m \le 2^n$. Az alábbiakban azt vizsgáljuk, hogyan csökken ez a korlát, ha a klubokra valamilyen megszorítást teszünk.

> **Definíció (Sperner-rendszer).** Az $\mathcal{F} = \{C_1, C_2, \dots, C_m\}$ halmazrendszer **Sperner-rendszer** (antilánc), ha egyik tagja sem tartalmazza a másikat (egyik klub sem része egy másiknak): bármely két különböző $i \ne j$ esetén $C_i \not\subseteq C_j$.

*Példa.* Ha a klubok **azonos létszámúak** ($|C_i| = k$ minden $i$-re), akkor biztosan egyik sem tartalmazza a másikat; ekkor az $[n]$ **összes $k$ elemű részhalmaza** Sperner-rendszert alkot, $\binom{n}{k}$ taggal. Ez $k = \lfloor n/2 \rfloor$ esetén a legnagyobb: a Pascal-háromszög sorai közepén állnak a legnagyobb binomiális együtthatók.

> **Tétel (Sperner, 1928).** Ha $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ részhalmazaiból álló Sperner-rendszer, akkor
> $$m = |\mathcal{F}| \le \binom{n}{\lfloor n/2 \rfloor}.$$
> Egyenlőség pontosan akkor áll fenn, ha $\mathcal{F}$ az $[n]$ összes $\lfloor n/2 \rfloor$ elemű részhalmazából áll, vagy (páratlan $n$ esetén) az összes $\lceil n/2 \rceil$ elemű részhalmazából.

Például **páros, $2k$ elemű** alaphalmaz esetén a maximális méretű Sperner-rendszer az összes $k$ elemű részhalmaz családja ($\binom{2k}{k}$ taggal), **páratlan, $2k + 1$ elemű** alaphalmaz esetén pedig az összes $k$ elemű vagy az összes $k + 1$ elemű részhalmaz családja ($\binom{2k+1}{k} = \binom{2k+1}{k+1}$ taggal). (Az egyenlőségi állítást az előadáson tényként mondtuk ki, nem bizonyítottuk.)

Az első bizonyítás egy erősebb egyenlőtlenségen alapul, amely a különböző méretű tagokat „súlyozva” számolja.

> **Tétel (LYM-egyenlőtlenség; Lubell, Yamamoto, Meshalkin).** Ha $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ részhalmazaiból álló Sperner-rendszer, akkor
> $$\sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \le 1.$$

*Bizonyítás (permutációs módszerrel).* Sorakoztassuk fel a város $n$ lakosát ($V$ elemeit) egy sorba! $V$ olyan sorba rendezéseit számoljuk, amelyeknél valamely $i \in \{1, \dots, m\}$-re a sor első $|C_i|$ tagja éppen a $C_i$ klub tagjaiból áll (azaz a sor elején egy klub tagjai állnak).

- *Permutációnként:* ha $C_i$ rögzített, egy sorrendben egyértelmű, hogy a sor elején $C_i$ áll-e. A **Sperner-tulajdonság** ($C_i \not\subseteq C_j$ minden $i \ne j$-re) miatt egy ilyen sorbaállás **legfeljebb egy** $i$ indexre fordulhat elő: ha ugyanabban a sorban az első $|C_i|$ elem $C_i$-t, az első $|C_j|$ elem pedig $C_j$-t adná ki, akkor a rövidebb halmaz része volna a hosszabbnak. Így egyetlen permutációt sem számoltunk kétszer, vagyis az ilyen sorbaállások száma legfeljebb az összes sorbaállás száma, $n!$.
- *Klubonként:* egy konkrét $i$-hez hány olyan sorrend tartozik, amely $C_i$ elemeivel kezdődik? Az első $|C_i|$ helyen $C_i$ elemei állnak tetszőleges sorrendben ($|C_i|!$ lehetőség), a fennmaradó $n - |C_i|$ helyen pedig a többi lakos ($(n - |C_i|)!$ lehetőség). Így az összes jó sorrend száma $\sum_{i=1}^m |C_i|!\,(n - |C_i|)!$.

Összevetve:
$$\sum_{i=1}^{m} |C_i|!\,(n - |C_i|)! \le n!.$$
Mindkét oldalt $n!$-sal elosztva:
$$\frac{\sum_{i=1}^m |C_i|!\,(n - |C_i|)!}{n!} = \sum_{i=1}^{m} \frac{|C_i|!\,(n - |C_i|)!}{n!} = \sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \le 1. \ \blacksquare$$

*A Sperner-tétel bizonyítása az LYM-egyenlőtlenségből.* Legyen $\mathcal{F} = \{C_1, \dots, C_m\}$ Sperner-rendszer. A Pascal-háromszög egy sorában a középső elem(ek) a legnagyobb(ak), így minden $k$-ra $\binom{n}{k} \le \binom{n}{\lfloor n/2 \rfloor}$, ezért a reciprokoknál az irány megfordul:
$$1 \ge \sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \ge \sum_{i=1}^{m} \frac{1}{\binom{n}{\lfloor n/2 \rfloor}} = m \cdot \frac{1}{\binom{n}{\lfloor n/2 \rfloor}},$$
ahonnan $\binom{n}{\lfloor n/2 \rfloor} \ge m$. $\blacksquare$

Az LYM-egyenlőtlenség ennél többet is mond: ha egy Sperner-rendszerben vannak „szélső” (nagyon kicsi vagy nagyon nagy) tagok, azok a kis $\binom{n}{|C_i|}$ nevező miatt sokkal többet „fogyasztanak” a rendelkezésre álló $1$-ből, mint a középsők.

## 57. A Sperner-tétel második bizonyítása: láncok és párosítások

A Sperner-tétel második bizonyításához bevezetőként nézzünk egy klasszikus számelméleti feladatot, amelyben a **láncokra bontás** gondolata tiszta formában jelenik meg.

> **Feladat.** A $\{1, 2, \dots, 2n\}$ halmazból legfeljebb hány szám választható ki úgy, hogy semelyik kettő közül egyik se ossza a másikat?

*Megoldás.* $n$ szám könnyen kiválasztható: például a $\{n + 1, n + 2, \dots, 2n\}$ számok közül egyik sem oszthatja a másikat, hiszen a legkisebb többszörös is legalább $2(n + 1) > 2n$.

Skatulyaelvvel igazoljuk, hogy $n$-nél több nem választható. Írjuk fel az $1, 2, \dots, 2n$ számok mindegyikét $(2k - 1) \cdot 2^t$ alakban, ahol $2k - 1$ páratlan és $t \ge 0$ egész (azaz válasszuk le a szám legnagyobb $2$-hatvány osztóját). Csoportosítsuk a számokat a páratlan részük ($a = 2k - 1$) szerint oszlopokba (láncokba):

$$\begin{array}{cccc}
a = 1: & a = 3: & \cdots & a = 2n - 1: \\[4pt]
1 = 1 \cdot 2^0 & 3 = 3 \cdot 2^0 & & 2n - 1 \\
2 = 1 \cdot 2^1 & 6 = 3 \cdot 2^1 & & \\
4 = 1 \cdot 2^2 & 12 = 3 \cdot 2^2 & & \\
\vdots & \vdots & &
\end{array}$$

Egy csoporton (láncon) belül bármely két szám közül a kisebb biztosan osztja a nagyobbat, ezért **minden láncból legfeljebb egy szám** választható ki. Mivel $1$ és $2n$ között pontosan **$n$ darab páratlan szám** van ($1, 3, 5, \dots, 2n - 1$), pontosan $n$ darab láncunk van — és mindegyikből legfeljebb $1$-et választhatunk, tehát összesen legfeljebb $n$ szám választható ki. $\blacksquare$

### Láncfelbontás a Boole-hálón

Ugyanezt a láncokra bontó ötletet alkalmazzuk most a $V = \{1, 2, \dots, n\}$ halmaz összesen $2^n$ darab részhalmazára (az úgynevezett **Boole-hálóra**)!

> **Definíció.** Egy $A_1 \subset A_2 \subset \dots \subset A_t$ halmazsorozatot **láncnak** nevezünk.

A kulcsmegfigyelés: **egy Sperner-rendszer minden láncból legfeljebb egy tagot tartalmazhat**, hiszen a lánc bármely két tagja közül az egyik része a másiknak. Ha tehát a $V$ összes részhalmazát fel tudjuk bontani $\binom{n}{\lfloor n/2 \rfloor}$ darab láncra (amelyek lefedik az összes részhalmazt), akkor a Sperner-tétel azonnal következik.

> **Tétel.** A $V = \{1, 2, \dots, n\}$ halmaz összes $2^n$ részhalmaza felosztható legfeljebb $\binom{n}{\lfloor n/2 \rfloor}$ darab diszjunkt láncra (valójában pontosan ennyire).

*Bizonyítás (a Hall-tétellel).* Készítsünk gráfot a $V$ részhalmazaiból! A gráfnak $n + 1$ **szintje** van: a $0$-adik szinten az üres halmaz ($\binom{n}{0} = 1$ darab), az $1$. szinten az egyeleműek ($\binom{n}{1}$), és általában az $i$-edik szinten az $i$ elemű részhalmazok találhatók ($\binom{n}{i}$ darab), egészen az $n$-edik szintig ($V$, $\binom{n}{n} = 1$ darab). Két szomszédos szint ($i$-edik szinten $A$, $(i+1)$-edik szinten $B$) között pontosan akkor húzunk be élt, ha $B \supset A$.

Tekintsük a két szomszédos szint közötti páros gráfot, és keressünk benne **a kisebbik (vagy egyenlő) szintet fedő párosítást**:

- *Az alsó félben ($i < n/2$):* az $i$-edik szint kisebb (vagy egyenlő) méretű, mint az $(i+1)$-edik. Azt állítjuk, hogy a Hall-tétel szerint létezik az $i$-edik szintet fedő párosítás. Legyen ugyanis $X$ az $i$-edik szint egy tetszőleges részhalmaza, és $N(X)$ a szomszédainak halmaza az $(i+1)$-edik szinten. Számoljuk össze az $X$ és $N(X)$ közötti éleket kétféleképpen:
  - *felfelé:* $X$ minden $i$ elemű halmaza $(n - i)$ darab $(i+1)$-elemű részhalmazba bővíthető, tehát az élek száma $|X| \cdot (n - i)$;
  - *lefelé:* $N(X)$ minden $(i+1)$ elemű halmazának pontosan $i + 1$ darab $i$ elemű részhalmaza van (amelyekből legfeljebb ennyi eshet $X$-be), így az élek száma legfeljebb $|N(X)| \cdot (i + 1)$.

  Tehát
  $$|X| \cdot (n - i) \le |N(X)| \cdot (i + 1), \qquad |N(X)| \ge |X| \cdot \frac{n - i}{i + 1} \ge |X|,$$
  hiszen az alsó félben voltunk ($i < n/2$, vagyis $i \le \frac{n-1}{2}$, így $i + 1 \le n - i$, azaz $\frac{n - i}{i + 1} \ge 1$). A Hall-feltétel teljesül, tehát létezik az $i$-edik szintet fedő párosítás felfelé. (Páratlan $n$ esetén $i = \lfloor n/2 \rfloor$ is ide tartozik: a két középső, $\lfloor n/2 \rfloor$-edik és $\lceil n/2 \rceil$-edik szint azonos méretű, ezért a köztük kapott párosítás **mindkét** szintet lefedi.)
- *A felső félben ($i > \lceil n/2 \rceil$, azaz az $(i-1)$-edik és $i$-edik szint között):* szimmetriából (komplementerképzéssel, $A \mapsto V \setminus A$, amely az $i$-edik szintet az $(n - i)$-edikre viszi, ahol $n - i < n/2$) ugyanígy létezik az $i$-edik szintet fedő párosítás lefelé, a nagyobbik szint irányába.

Most **csak a párosítások éleit nézzük** (minden szomszédos szintpár között vegyük az egy-egy kiválasztott párosítást)! Ebben a részgráfban minden csúcsból **legfeljebb két él indul** (legfeljebb egy felfelé és legfeljebb egy lefelé, hiszen két különböző párosításból jöhet rá él), és mivel az élek csak szomszédos szintek között felfelé haladnak, a gráf komponensei **láncokra bomlanak**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=white, thick, inner sep=1.8pt},
  match/.style={draw=blue!70!black, very thick},
  singleton/.style={draw=red!75!black, thick, rounded corners=2pt}
]
  % Boole-halo szintek n=4-re: 1, 4, 6, 4, 1
  % 0. szint
  \node[pt] (l0) at (0, 0) {};
  % 1. szint (4 pont)
  \node[pt] (l1a) at (-1.8, 1.0) {};
  \node[pt] (l1b) at (-0.6, 1.0) {};
  \node[pt] (l1c) at (0.6, 1.0) {};
  \node[pt] (l1d) at (1.8, 1.0) {};
  % 2. szint (6 pont: 2 szelso egyelemu lanc + 4 kozepso)
  \node[pt] (l2s1) at (-3.0, 2.0) {};
  \node[pt] (l2a) at (-1.8, 2.0) {};
  \node[pt] (l2b) at (-0.6, 2.0) {};
  \node[pt] (l2c) at (0.6, 2.0) {};
  \node[pt] (l2d) at (1.8, 2.0) {};
  \node[pt] (l2s2) at (3.0, 2.0) {};
  % 3. szint (4 pont)
  \node[pt] (l3a) at (-1.8, 3.0) {};
  \node[pt] (l3b) at (-0.6, 3.0) {};
  \node[pt] (l3c) at (0.6, 3.0) {};
  \node[pt] (l3d) at (1.8, 3.0) {};
  % 4. szint
  \node[pt] (l4) at (0, 4.0) {};

  % Parositas elei (lancok)
  \draw[match] (l0) -- (l1a) -- (l2a) -- (l3a) -- (l4);
  \draw[match] (l1b) -- (l2b) -- (l3b);
  \draw[match] (l1c) -- (l2c) -- (l3c);
  \draw[match] (l1d) -- (l2d) -- (l3d);

  % Egyelemu lancok bekeretezve a kozepso szinten
  \draw[singleton] (-3.25, 1.75) rectangle (-2.75, 2.25);
  \draw[singleton] (2.75, 1.75) rectangle (3.25, 2.25);

  % Szintmeretek jobbra
  \node[right, font=\scriptsize] at (3.6, 0) {$1$};
  \node[right, font=\scriptsize] at (3.6, 1.0) {$4$};
  \node[right, font=\scriptsize] at (3.6, 2.0) {$6$};
  \node[right, font=\scriptsize] at (3.6, 3.0) {$4$};
  \node[right, font=\scriptsize] at (3.6, 4.0) {$1$};

  \node[align=center] at (0, -0.7) {\footnotesize A Boole-háló ($n = 4$) párosításokkal kapott láncfelbontása: \\ \footnotesize minden lánc tartalmaz egy csúcsot a középső szinten (két lánc egyelemű).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Hány lánc van így?

- A középső ($\lfloor n/2 \rfloor$-edik) szintig **bárhonnan el tudunk jutni** a láncokon haladva: a középső szint alatti minden csúcsnak van párja felfelé, a fölötte levő minden csúcsnak pedig van párja lefelé (páratlan $n$ esetén az $\lceil n/2 \rceil$-edik szint minden csúcsának is az azonos méretű $\lfloor n/2 \rfloor$-edik szinten). Így minden lánc eléri a középső szintet (a láncok egy része pedig csupán $1$ darab pont a középső szinten).
- Egy lánc egy szintből **legfeljebb egy** csúcsot tartalmazhat, így az előző ponttal együtt a középső szintből **pontosan egy** csúcsot tartalmaz.

Következésképpen a láncok száma pontosan a középső szint mérete, vagyis $\binom{n}{\lfloor n/2 \rfloor}$! Mivel pedig a Sperner-rendszer minden láncból legfeljebb egy halmazt tartalmazhat, $|\mathcal{F}| \le \binom{n}{\lfloor n/2 \rfloor}$. $\blacksquare$

## 58. Metsző halmazrendszerek: az Erdős–Ko–Rado-tétel

> **Algoritmikus példa:** [Erdős–Ko–Rado-tétel: Katona ciklikus módszere](../../algorithms/katona-ekr.html)

A Sperner-rendszereknél a tiltott viszony a tartalmazás volt. Most egy másik természetes megszorítást vizsgálunk: egy $n$ lakosú városban ($V = \{1, 2, \dots, n\}$) szeretnénk $m$ darab klubot ($\mathcal{F} = \{C_1, \dots, C_m\}$) alakítani úgy, hogy **bármely két klubnak kell legyen közös tagja**!

> **Definíció.** Az $\mathcal{F} = \{C_1, \dots, C_m\}$ halmazrendszer **metsző halmazrendszer**, ha bármely két tagjának van közös eleme: $C_i \cap C_j \ne \emptyset$ minden $i, j$-re.

Ha a klubok létszámára nincs megkötés (azaz $\forall |C_i| = k$ nem követelmény), akkor akár $m = 2^{n-1}$ klub is alakítható — például kiválasztunk egy lakost, aki minden klubnak tagja. Ennél több pedig a skatulyaelv miatt nem lehet: a $2^n$ darab részhalmazt $2^n / 2 = 2^{n-1}$ darab $\{A, V \setminus A\}$ komplementerpárba rendezhetjük (egy részhalmaz és a komplementere nem metszik egymást), és egy metsző rendszer minden párból legfeljebb $1$ darabot tartalmazhat.

Érdekesebb a kérdés, ha adott $k$ esetén **csak pontosan $k$ tagú klubokat** lehet alakítani, vagyis $\forall |C_i| = k$ (**$k$-uniform halmazrendszer**). Ha a $k \le \frac{n}{2}$ feltételt elhagyjuk, azaz $k > \frac{n}{2}$ is megengedett, akkor bármely két $k$ elemű részhalmaz biztosan metszi egymást, így az összes $\binom{n}{k}$ darab $k$ elemű halmaz jó: $m \le \binom{n}{k}$. Ha viszont $k \le \frac{n}{2}$, akkor a természetes konstrukció az, hogy $1$ darab elemet kiválasztunk, aki mindegyik klubban benne van (**csillag**): ennek $\binom{n-1}{k-1}$ tagja van. Kiderül, hogy ennél jobb nincs!

> **Tétel (Erdős–Ko–Rado, 1961).** Ha $1 \le k \le \dfrac{n}{2}$, és $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ halmaz $k$ elemű részhalmazaiból álló metsző halmazrendszer, akkor
> $$m = |\mathcal{F}| \le \binom{n-1}{k-1}.$$
> ($k = 0$ esetén $\emptyset \cap \emptyset = \emptyset$, így $\mathcal{F} = \emptyset$ és $|\mathcal{F}| = 0$.)

*Bizonyítás (Katona Gyula ciklikus módszere).* Tekintsük a $V = \{1, \dots, n\}$ halmaz elemeinek (a város $n$ emberének) az összes **ciklikus sorrendjét** (körbeültetését egy kerekasztal körül); ezek száma $(n - 1)!$. Számoljuk meg kétféleképpen azokat az $(\sigma, C_i)$ párokat, ahol $\sigma$ egy ciklikus sorrend, $C_i \in \mathcal{F}$, és ebben a ciklikus sorrendben $C_i$ tagjai **egymás mellett ülnek** (azaz $C_i$ egy $k$ hosszú **ív** a körön)!

- **Klubonként számolva:** egy rögzített $C_i \in \mathcal{F}$ klub tagjai hány ciklikus sorrendben ülnek egymás mellett? A $C_i$ klub tagjai egymás közt $k!$-féleképpen ülhetnek le az íven, a maradék $n - k$ ember pedig a kör többi helyén $(n - k)!$-féleképpen rendezhető el (a körbeültetésnél az egymás mellett ülő $C_i$-blokkot rögzített kezdőpontnak tekintve). Így minden klubhoz $k!\,(n - k)!$ jó ciklikus sorrend tartozik, tehát az összes jó $(\sigma, C_i)$ pár száma pontosan
  $$m \cdot k!\,(n - k)!.$$
- **Ciklikus sorrendenként számolva ($*$):** állítjuk, hogy egy rögzített ciklikus sorrendben **legfeljebb $k$** darab egymás mellett ülő $\mathcal{F}$-beli $C_i$ klub lehet!

  Valóban: ha egyetlen ilyen klub sincs a körön, akkor $0 \le k$, készen vagyunk. Különben legyen egy rögzített $I \in \mathcal{F}$ klub a körön az $1., 2., \dots, k.$ helyen. Minden más jó $C_j \in \mathcal{F}$ ívnek metszenie kell $I$-t (nem lehet diszjunkt tőle), tehát vagy a $2., 3., \dots, k.$ helyek valamelyikén kezdődik, vagy az $1., 2., \dots, k - 1.$ helyek valamelyikén végződik. Ez látszólag $2(k - 1)$ lehetőséget adna, de párosítsuk őket! Minden $i = 1, \dots, k - 1$-re nézzük az $i$-edik helyen **végződő** ívet és az $(i + 1)$-edik helyen **kezdődő** ívet: ez a két ív együtt $2k$ egymást követő helyet fed le, és mivel $2k \le n$, ez a két ív **diszjunkt** (nem metszi egymást)! Így az ilyen párok mindegyikéből legfeljebb az **egyik** ív lehet $\mathcal{F}$-ben! A $k - 1$ párból legfeljebb $k - 1$ ív jön, meg maga a rögzített $I$ ($+1$), tehát együtt **legfeljebb $k$** darab klub ülhet egymás mellett egy körön.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.92,
  pt/.style={circle, draw=black, fill=white, thick, minimum size=14pt, inner sep=0pt, font=\scriptsize}
]
  \draw[draw=black!25, thick] (0, 0) circle (1.8);
  \foreach \j in {1,...,9} {
    \pgfmathsetmacro{\ang}{90 - (\j - 1) * 40}
    \node[pt] (c\j) at (\ang:1.8) {$\j$};
  }
  % I = {1,2,3}
  \draw[draw=black, very thick] (98:2.15) arc (98:2:2.15);
  \node at (50:2.45) {\footnotesize $I$};
  % Diszjunkt pár i = 2-re: {9,1,2} és {3,4,5}
  \draw[draw=red!75!black, very thick, dashed] (138:1.42) arc (138:42:1.42);
  \draw[draw=blue!70!black, very thick] (18:1.42) arc (18:-78:1.42);
  \node[align=center, red!75!black] at (108:0.75) {\scriptsize $i=2$-n \\[-2pt] \scriptsize végződő};
  \node[align=center, blue!70!black] at (-30:0.72) {\scriptsize $3$-on \\[-2pt] \scriptsize kezdődő};

  \node[align=center] at (0, -2.45) {\footnotesize Katona párosítása ($n = 9$, $k = 3$, $i = 2$): az $i$-edik helyen végződő és az $(i+1)$-ediken \\ \footnotesize kezdődő ív együtt $2k \le n$ helyet fed le, tehát diszjunktak.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Összevetve a két leszámlálást:
$$(n - 1)! \cdot k \ge m \cdot k!\,(n - k)!,$$
ahonnan osztással:
$$m \le \frac{(n - 1)!\,k}{k!\,(n - k)!} = \frac{(n - 1)!}{(k - 1)!\,(n - k)!} = \binom{n - 1}{k - 1}. \ \blacksquare$$

($k < n/2$ esetén a csillagok az egyetlen maximális rendszerek; $n = 4$, $k = 2$ esetén viszont a korlátot ($\binom{3}{1} = 3$) a $\{12, 13, 14\}$ csillag mellett a $\{12, 13, 23\}$ „háromszög” is eléri.)

## 59. Keresztben metsző halmazrendszerek: Bollobás tétele

Az Erdős–Ko–Rado-tételben egyetlen halmazrendszer tagjai metszették egymást. Most **két** halmazrendszert vizsgálunk egyszerre, amelyek tagjai párba vannak állítva, és **keresztben** metszik egymást.

Legyen $V$ egy $n$ elemű alaphalmaz, valamint adott két $m$ tagú halmazcsalád:
$$\mathcal{A} = \{A_1, A_2, \dots, A_m\}, \qquad \mathcal{B} = \{B_1, B_2, \dots, B_m\} \qquad (A_i, B_i \subseteq V).$$
Tegyük fel, hogy

- **minden $i$-re** $A_i \cap B_i = \emptyset$, és
- **minden $i \ne j$-re** $A_i \cap B_j \ne \emptyset$

(azaz minden $i$-re az egyik család $i$-edik tagja diszjunkt a saját párjától, de metszi a másik család minden más tagját). Ekkor a halmazpárok számára a LYM-egyenlőtlenséghez hasonló gyönyörű egyenlőtlenség teljesül.

> **Tétel (Bollobás, 1965).** Ha az $\mathcal{A} = \{A_1, \dots, A_m\}$ és $\mathcal{B} = \{B_1, \dots, B_m\}$ halmazrendszerekre minden $i$-re $A_i \cap B_i = \emptyset$ és minden $i \ne j$-re $A_i \cap B_j \ne \emptyset$, akkor
> $$\sum_{i=1}^{m} \frac{1}{\binom{|A_i| + |B_i|}{|A_i|}} \le 1.$$

*Megjegyzés (az uniform eset).* Ha minden $i$-re $|A_i| = r$ és $|B_i| = s$, akkor minden összeadandó azonos, így
$$\sum_{i=1}^{m} \frac{1}{\binom{r + s}{r}} = m \cdot \frac{1}{\binom{r + s}{r}} \le 1 \implies m \le \binom{r + s}{r}.$$
Ez becslést ad az ilyen halmazpárok számára — és ez a korlát éles: egy $r + s$ elemű alaphalmaz összes $r$ elemű $A_i$ részhalmaza a $B_i = V \setminus A_i$ komplementerével pontosan $\binom{r+s}{r}$ ilyen párt alkot.

*Bizonyítás (permutációs módszerrel).* Nézzük a $V$ halmaz összesen $n!$ darab sorbaállását (permutációját)! Számoljuk meg kétféleképpen azokat a $(\pi, i)$ párokat, ahol $\pi$ egy sorbaállás, $1 \le i \le m$, és $\pi$-ben **$A_i$ minden eleme megelőzi $B_i$ minden elemét**.

- **Sorbaállásonként számolva ($*$):** állítjuk, hogy minden egyes sorbaállásban **legfeljebb egy** olyan $i$ index lehet, amelyre $A_i$ minden eleme megelőzi $B_i$ minden elemét.

  Tegyük fel ugyanis indirekt, hogy egy rögzített sorbaállásban két különböző indexre, $i \ne j$-re is teljesül: $A_i$ minden eleme megelőzi $B_i$ minden elemét, **és** $A_j$ minden eleme is megelőzi $B_j$ minden elemét. A keresztben metsző feltétel szerint
  - $A_i \cap B_j \ne \emptyset$, tehát van egy olyan elem — mondjuk $b$ —, amely benne van $A_i$-ben és $B_j$-ben is ($b \in A_i \cap B_j$);
  - $A_j \cap B_i \ne \emptyset$, tehát van egy olyan elem — mondjuk $a$ —, amely benne van $A_j$-ben és $B_i$-ben is ($a \in A_j \cap B_i$).

  Mivel $b \in A_i$ és $a \in B_i$, az $i$-edik pár tulajdonsága szerint **$b$ előbb van a sorban, mint $a$**. Másrészt viszont $a \in A_j$ és $b \in B_j$, így a $j$-edik pár tulajdonsága miatt **$a$-nak kellene megelőznie $b$-t** — ellentmondás!

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black!15, inner sep=1.4pt},
  ai/.style={circle, draw=red!75!black, fill=red!30, thick, inner sep=1.8pt},
  bi/.style={circle, draw=blue!70!black, fill=blue!25, thick, inner sep=1.8pt}
]
  \draw[draw=black!30, thick] (-4.5, 0) -- (4.5, 0);
  \node[pt] at (-4.0, 0) {};
  \node[ai] at (-3.2, 0) {};
  \node[ai, label=above:{\footnotesize $b \in A_i \cap B_j$}] (b) at (-2.1, 0) {};
  \node[pt] at (-1.1, 0) {};
  \node[ai] at (-0.2, 0) {};
  \node[pt] at (0.8, 0) {};
  \node[bi] at (1.7, 0) {};
  \node[bi, label=above:{\footnotesize $a \in A_j \cap B_i$}] (a) at (2.7, 0) {};
  \node[pt] at (3.6, 0) {};
  \node[bi] at (4.2, 0) {};

  \draw[red!75!black, thick] (-3.4, -0.3) -- (-3.4, -0.45) -- (0.0, -0.45) -- (0.0, -0.3);
  \node[red!75!black] at (-1.7, -0.78) {\footnotesize $A_i$ elemei elöl};
  \draw[blue!70!black, thick] (1.5, -0.3) -- (1.5, -0.45) -- (4.35, -0.45) -- (4.35, -0.3);
  \node[blue!70!black] at (2.925, -0.78) {\footnotesize $B_i$ elemei hátul};
\end{tikzpicture}
\end{adjustbox}
\end{center}

  Így minden sorbaállásban legfeljebb egy ilyen pár lehet, azaz a $(\pi, i)$ párok száma legfeljebb $n! \cdot 1$.

- **Indexenként ($i$-nként) számolva:** egy rögzített $i$ esetén $A_i \cap B_i = \emptyset$, ezért $A_i \cup B_i$ mérete pontosan $|A_i| + |B_i|$. Hány sorbaállásban előzi meg $A_i$ minden eleme $B_i$ minden elemét?
  - Válasszuk ki a sor $n$ helyéből azt az $|A_i| + |B_i|$ darab helyet, ahová $A_i \cup B_i$ elemei kerülnek — ez $\binom{n}{|A_i| + |B_i|}$-féleképpen tehető meg.
  - E kiválasztott helyek közül az első $|A_i|$ helyre kerülnek $A_i$ elemei ($|A_i|!$ egymás közti sorrend), a hátsó $|B_i|$ helyre pedig $B_i$ elemei ($|B_i|!$ egymás közti sorrend).
  - A többi $n - (|A_i| + |B_i|)$ elem a maradék helyekre $\big(n - |A_i| - |B_i|\big)!$-féleképpen kerülhet.

Összevetve a két leszámlálást:
$$n! \ge \sum_{i=1}^{m} \binom{n}{|A_i| + |B_i|} \cdot |A_i|! \cdot |B_i|! \cdot \big(n - |A_i| - |B_i|\big)! = \sum_{i=1}^{m} \frac{n!}{\big(n - |A_i| - |B_i|\big)!\,(|A_i| + |B_i|)!} \cdot |A_i|!\,|B_i|!\,\big(n - |A_i| - |B_i|\big)!.$$
Egyszerűsítve $(n - |A_i| - |B_i|)!$-sal és mindkét oldalt $n!$-sal elosztva:
$$1 \ge \sum_{i=1}^{m} \frac{|A_i|!\,|B_i|!}{(|A_i| + |B_i|)!} = \sum_{i=1}^{m} \frac{1}{\binom{|A_i| + |B_i|}{|A_i|}}. \ \blacksquare$$

## 60. Lineáris algebrai bizonyítások

A 11. szakaszban már láttuk, hogy a lineáris algebra a kombinatorikában is hasznos: a rekurzió megoldásai alteret alkottak, és a dimenzió megmondta, hány szabad paraméter van. Most egy másik, nagyon erős alkalmazást mutatunk be: a **dimenzióérvet**.

**A módszer.** Ha egy halmazrendszer minden tagjához hozzá tudunk rendelni egy vektort egy $n$ dimenziós vektortérben úgy, hogy ezek a vektorok **lineárisan függetlenek** legyenek, akkor a rendszernek **legfeljebb $n$ tagja** van — hiszen egy $n$ dimenziós térben legfeljebb $n$ lineárisan független vektor van.

Egy $A \subseteq [n]$ halmaz **karakterisztikus vektora** az a $v_A \in \{0,1\}^n$ vektor, amelynek $i$-edik koordinátája $1$, ha $i \in A$, és $0$ különben (ez a 2. szakasz $0$–$1$ sorozata). A skaláris szorzat kombinatorikai jelentése:
$$v_A \cdot v_B = \sum_{i=1}^{n} (v_A)_i (v_B)_i = |A \cap B|.$$

> **Tétel („páratlan város”).** Egy városban $n$ lakos klubokat alapít, a következő szabályokkal: minden klubnak **páratlan** sok tagja van, és bármely két különböző klubnak **páros** sok közös tagja. Ekkor legfeljebb $n$ klub lehet.

*Bizonyítás.* Dolgozzunk a kételemű $\mathbb{Z}_2 = \{0, 1\}$ test fölött (modulo $2$ számolunk). Legyenek a klubok $A_1, \dots, A_m \subseteq [n]$, karakterisztikus vektoraik $v_1, \dots, v_m \in \mathbb{Z}_2^n$. A feltételek szerint modulo $2$
$$v_i \cdot v_i = |A_i| \equiv 1, \qquad v_i \cdot v_j = |A_i \cap A_j| \equiv 0 \quad (i \ne j).$$
Tegyük fel, hogy $\lambda_1v_1 + \dots + \lambda_mv_m = 0$ valamely $\lambda_i \in \mathbb{Z}_2$ együtthatókkal. Szorozzuk meg skalárisan $v_j$-vel: a bal oldalon csak a $j$-edik tag marad, $\lambda_j \cdot 1 = 0$, tehát $\lambda_j = 0$. Ez minden $j$-re igaz, így a vektorok lineárisan függetlenek a $\mathbb{Z}_2^n$ $n$ dimenziós vektortérben, és ezért $m \le n$. $\blacksquare$

A korlát éles: az $n$ darab egyelemű klub megfelel a szabályoknak. A tétel tisztán kombinatorikus megfogalmazású, mégsem ismert rá egyszerű, lineáris algebra nélküli bizonyítás. Hogy a paritási feltétel lényeges, mutatja a „páros város”: ha minden klub mérete **páros** és minden metszet páros, akkor akár $2^{\lfloor n/2 \rfloor}$ klub is lehet (osszuk a lakosokat párokba, és minden klub párok uniója legyen).

> **Tétel (Fisher-egyenlőtlenség, általánosított alak).** Legyen $n \ge 1$, $\lambda \ge 1$, és $A_1, \dots, A_m \subseteq [n]$ különböző halmazok, amelyek közül bármely kettőnek **pontosan $\lambda$** közös eleme van. Ekkor $m \le n$.

*Bizonyítás.* $m = 1$ esetén $1 \le n$ triviális. Ha $m \ge 2$, akkor a valós számok fölött dolgozunk, a $v_i$ karakterisztikus vektorokkal. Tegyük fel, hogy $\sum_i c_iv_i = 0$. Ennek önmagával vett skaláris szorzata
$$0 = \Big|\sum_i c_iv_i\Big|^2 = \sum_i c_i^2|A_i| + \sum_{i \ne j} c_ic_j\lambda = \lambda\Big(\sum_i c_i\Big)^2 + \sum_i c_i^2\big(|A_i| - \lambda\big).$$
Minden $|A_i| \ge \lambda$ (hiszen $A_i$-nek egy másik halmazzal van egy $\lambda$ elemű metszete), és **legfeljebb egy** $i$-re lehet $|A_i| = \lambda$: ha két ilyen volna, mindkettő a $\lambda$ elemű közös részükkel egyezne, tehát egyenlők volnának. Így az összeg minden tagja nemnegatív, tehát mind $0$: $\sum_i c_i = 0$, és $c_i = 0$ minden olyan $i$-re, amelyre $|A_i| > \lambda$. Ha van egy $i_0$ index, amelyre $|A_{i_0}| = \lambda$, akkor a többi $c_i$ nulla volta miatt $c_{i_0} = \sum_i c_i = 0$. Tehát minden $c_i = 0$: a vektorok lineárisan függetlenek $\mathbb{R}^n$-ben, és $m \le n$. $\blacksquare$

A két bizonyítás közös gondolata: a kombinatorikus feltételek (méretek, metszetek) a **skaláris szorzatokról** szólnak, a skaláris szorzatokból pedig a lineáris függetlenség kiolvasható.

## A IV. rész összefoglalása

- **Menger-tételek:** irányított és irányítatlan gráfokban is igaz (mind él-, mind belsőleg csúcsdiszjunkt változatban, utóbbinál a két végpont közötti közvetlen él hiányában), hogy két csúcs közötti diszjunkt utak maximális száma egyenlő az összes ilyen utat lefogó élek, illetve belső csúcsok minimális számával ($\max \le \min$ nyilvánvaló, az egyenlőség Menger tétele).
- **Többszörös összefüggőség:** $G$ $k$-szorosan csúcsösszefüggő, ha legalább $k+1$ csúcsú, és bármely $k - 1$ csúcs törlése után összefüggő marad; $k$-szorosan élösszefüggő, ha legalább $2$ csúcsú, és legfeljebb $k - 1$ él törlése után összefüggő marad ($k = 1$ mindkettőnél a közönséges összefüggőség). $\kappa(G)$ és $\kappa'(G)$ a legnagyobb ilyen $k$ (nem teljes gráfra: a legkisebb elvágó csúcs-, illetve élhalmaz mérete). A csúcsösszefüggőség erősebb: $\kappa \le \kappa' \le \delta$ (**Whitney**), fordítva nem igaz (pl. három $K_4$ egy közös csúccsal: $\kappa = 1$, $\kappa' = 3$, vagy két $K_6$ egy közös csúccsal: $\kappa = 1$, $\kappa' = 5$; híd megléte kizárja a $2$-él- és a $2$-csúcsösszefüggőséget is). Páros fokú gráfban $\kappa'$ páros. Menger tételéből: $k$-szorosan élösszefüggő $\iff$ bármely két csúcs között $k$ éldiszjunkt út; $k$-szorosan csúcsösszefüggő $\iff$ legalább $k+1$ csúcsú és bármely két csúcs között $k$ belsőleg csúcsdiszjunkt út. $n \ge 3$-ra: $2$-szeresen összefüggő $\iff$ bármely két csúcs (bármely két él) közös körön van.
- **Ramsey:** $R(k, l)$ a legkisebb $n$, amelyre a $K_n$ bármely kétszínezésében van piros $K_k$ vagy kék $K_l$. $R(3,3) = 6$, $R(3,4) = 9$ ($K_8$ színezése, ill. $18 \le 2 R(3,4)$), $R(3,6) = 18$ (Kéry Gerzson), $R(4,4) = 18$ (alsó korlát: $17$-csúcsú Paley-gráf). Felső becslés: $R(k,l) \le R(k-1,l) + R(k,l-1) \le \binom{k+l-2}{k-1}$. Erdős alsó becslése: $R(k, k) > 2^{\frac{k-1}{2}}$, összességében $(\sqrt{2})^k < R(k, k) < 4^k$. Aszimmetrikus eset: $R(3, t) < t^2$ (Ajtai–Komlós–Szemerédi és Kim: $\Theta(t^2 / \log t)$), $R(4, t) < t^3$ (Mattheus–Verstraete: $\Omega(t^3 / \log^4 t)$), $R(s, t) \lesssim t^{s-1}$ ($s \ge 5$: Bradač). Végtelen Ramsey-tétel ($K_\infty$, Komjáth Péter) és gráf-Ramsey ($F \to (H, H)$). Egy konkrét színezés csak alsó becslést ad.
- **Többszínű Ramsey:** $R(k_1,\dots,k_s)$ létezése színösszevonással: $R(k_1, k_2, \dots, k_s) \le R\big(R(k_1, k_2), k_3, \dots, k_s\big)$. $R(3,3,3) = 17$; $R_t \le t(R_{t-1} - 1) + 2 = t R_{t-1} - t + 2$, $R_t \le 1 + \lfloor e \cdot t! \rfloor$ (az előadáson biz. nélkül). Általános felső becslés: $R(k_1, \dots, k_s) \le \sum_i R(\dots, k_i - 1, \dots) - s + 2$. **Schur:** $[n]$ bármely $t$-színezésében van egyszínű $x + y = z$, ha $n \ge R_t - 1$.
- **Mantel:** háromszögmentes gráfnak legfeljebb $\lfloor n^2/4 \rfloor$ éle van (bizonyítás: $\deg(x)+\deg(y)\le n$ összegezve és $\mathrm{Sz} \le \mathrm{N}$), egyenlőség csak $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-re. $C_4$-mentes gráfnak legfeljebb $\frac{n}{4}(1 + \sqrt{4n-3})$ éle van (cseresznyék kettős leszámlálása).
- **Turán:** $T(n, r)$ a kiegyenlített teljes $r$ osztályú gráf, $e(T(n,r)) = \binom{n}{2} - \sum_i \binom{n_i}{2} \le (1 - \frac1r)\frac{n^2}{2}$; az $r$ osztályú gráfok között ennek a legtöbb az éle. Turán tétele: $K_{r+1}$-mentes $n$ csúcsú gráfnak legfeljebb $e(T(n,r))$ éle van. $e(T(10,5)) = 40$, $e(T(11,4)) = 45$.
- **Sperner:** Sperner-rendszer (egyik tag sem része a másiknak) legfeljebb $\binom{n}{\lfloor n/2 \rfloor}$ tagú; LYM: $\sum_{A \in \mathcal{F}} 1/\binom{n}{|A|} \le 1$ (bizonyítás: permutációk). Második bizonyítás (előtte: $\{1, \dots, 2n\}$-ből legfeljebb $n$ osztásmentes szám választható ki $(2k-1)\cdot 2^t$ láncokkal): a részhalmazok $\binom{n}{\lfloor n/2 \rfloor}$ láncra bonthatók a Boole-hálón (Hall-tétel a szomszédos szintek között).
- **Erdős–Ko–Rado:** $k \le n/2$ esetén egy $k$ elemű halmazokból álló metsző rendszer legfeljebb $\binom{n-1}{k-1}$ tagú (Katona ciklikus bizonyítása); éles a csillagra. Tetszőleges méretű tagokra a korlát $2^{n-1}$, $k > n/2$-re $\binom{n}{k}$.
- **Bollobás tétele (keresztben metsző halmazrendszerek):** ha $A_i \cap B_i = \emptyset$ és $A_i \cap B_j \ne \emptyset$ ($i \ne j$), akkor $\sum_{i=1}^m 1/\binom{|A_i|+|B_i|}{|A_i|} \le 1$ (permutációs bizonyítás); uniform esetben ($|A_i|=r, |B_i|=s$) $m \le \binom{r+s}{r}$.
- **Lineáris algebrai módszer:** független vektorok száma legfeljebb a dimenzió. Páratlan város: páratlan méretű klubok páros metszetekkel — legfeljebb $n$ klub ($\mathbb{Z}_2$ fölött). Fisher: ha bármely két halmaz metszete pontosan $\lambda \ge 1$ elemű, legfeljebb $n$ halmaz van.
