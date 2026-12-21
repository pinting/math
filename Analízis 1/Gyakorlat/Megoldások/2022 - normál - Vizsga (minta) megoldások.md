# 2022 - normál - Vizsga (minta) megoldások

*(2022/23 első félév — I. Mat. B.Sc. Analízis, web-minta vizsga)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, infimum vs. minimum, konvexitás zárt intervallumon végpontbeli ugrásokkal, kompozíció határértéke ($[f(x)]$), monoton függvény szakadási helyeinek megszámlálhatósága, racionális/gyökös határérték, $p$-sorok divergenciája, differenciahányados, láncszabály, második derivált próbája, Darboux-tétel, szigorú konvexitás, nevezetes trigonometrikus határérték, Hölder-egyenlőtlenség konjugált kitevői.
- **Alapegyenlőtlenségek, deriválási szabályok és differenciálegyenlet:** Bernoulli-egyenlőtlenség indukciós bizonyítása, a reciprokfüggvény deriváltja $\left(\frac{1}{g}\right)'(a)$, és a $h'(t) = -gt$ differenciálegyenlet összes megoldásának meghatározása a Lagrange-középértéktétel következményével.
- **Folytonosság $\varepsilon$–$\delta$ definícióval:** polinomfüggvény folytonosságának közvetlen igazolása $\delta = \min\{1, \varepsilon/13\}$ választással.
- **Határérték- és konvexitás-tételek:** Heine-féle átviteli elv, összetett függvény határértékére vonatkozó tétel, valamint differenciálható függvények konvexitásának jellemzése az érintőkkel.

---

## 1. feladat

Beugró teszt: az 1/a–1/d kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/e–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($1$) | **1/f** | **D** (N.L.) | **1/k** | **B** (lok. maximuma) |
| **1/b** | **A** ($0$) | **1/g** | **C** ($2$) | **1/l** | **I** |
| **1/c** | **I** | **1/h** | **$+\infty$** | **1/m** | **I** |
| **1/d** | **A** ($0$) | **1/i** | **C** ($nx^{n-1}$) | **1/n** | **B** ($1/2$) |
| **1/e** | **I** | **1/j** | **$\dfrac{1}{x \log x}$** | **1/o** | **C** ($\frac{1}{p} + \frac{1}{q} = 1$) |

*Részletes indoklások:*

- **1/a — B ($1$).** Az ábrán $x$-szel balról tartva $0$-hoz ($x \to 0 - 0$) a $(-1, 0)$-n haladó egyenes szakasz a $(0, 1)$ üres karikába érkezik. Az elszigetelt $f(0) = 1{,}5$ érték és a jobb oldali $+\infty$-be tartó ág nem befolyásolja a bal oldali határértéket, tehát $\lim_{x \to 0 - 0} f(x) = 1$.

- **1/b — A ($0$).** Az $[0, 2]$ zárt intervallumon $f(x) > 0$ minden $x \in [0, 2]$ esetén ($f(0) = 1{,}5$; $(0, 1)$-en $f(x) > 0{,}25$; $f(1) = 2$; $(1, 2]$-n a görbe szigorúan az $x$-tengely fölött halad), tehát a $0$ alsó korlát. Másrészt $x \to 1 + 0$ esetén $f(x) \to 0$, így $0$-nál nagyobb alsó korlát nem létezik. Következésképpen $\inf_{x \in [0, 2]} f(x) = 0$ *(a minimum viszont nem létezik, mert $f$ nem veszi fel a $0$-t)*.

- **1/c — I (igen).** A $(-1, 0)$ nyílt intervallumon a grafikon egy egyenes szakasz ($g(x) = x + 1$), amely konvex a $[-1, 0]$ zárt intervallumon, végponti értékei $g(-1) = 0$ és $g(0) = 1$. Az $f$ függvény a két végpontban ennél szigorúan nagyobb értéket vesz fel:
  $$f(-1) = 1 > 0 = g(-1), \qquad f(0) = 1{,}5 > 1 = g(0),$$
  míg $(-1, 0)$-n $f(x) = g(x)$. Így minden $x \in [-1, 0]$-re $g(x) \le f(x)$, továbbá bármely $x_1 < x_2 \in [-1, 0]$ és $\lambda \in (0, 1)$ esetén $\lambda x_1 + (1 - \lambda)x_2 \in (-1, 0)$, ezért
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \le \lambda g(x_1) + (1 - \lambda)g(x_2) \le \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$-re egyenlőség áll.) Tehát $f$ konvex a $[-1, 0]$ intervallumon.

- **1/d — A ($0$).** Az $x = 1$ pont egy elég kis pontozott környezetében (például $0 < |x - 1| < 0{,}5$ esetén):
  - ha $x < 1$ ($x \to 1 - 0$), akkor $f(x) \to 0{,}25$, tehát $0 < f(x) < 1$;
  - ha $x > 1$ ($x \to 1 + 0$), akkor $f(x) \to 0$ felülről, tehát itt is $0 < f(x) < 1$.
  Ebből következik, hogy az $1$ pontozott környezetében minden $x$-re $g(f(x)) = [f(x)] = 0$ (azonosan nulla!), függetlenül attól, hogy $\lim_{x \to 1} f(x)$ nem létezik és $f(1) = 2$. Így $\lim_{x \to 1} g(f(x)) = 0$.

- **1/e — I (igen).** Egy intervallumon monoton függvénynek legfeljebb megszámlálhatóan sok szakadási pontja lehet (minden **belső** szakadási helyén létezik és különbözik a bal és jobb oldali határérték, így minden belső szakadási ponthoz választható egy racionális szám a köztes nyílt értékkészlet-intervallumból, amelyek a monotonitás miatt páronként különbözők). Mivel a $(0, 1)$ nyílt intervallum nem megszámlálható, biztosan létezik (sőt kontinuum sok) olyan $x \in (0, 1)$, ahol $f$ folytonos.

- **1/f — D (N.L.).** Minden $n \in \mathbb{N}$ esetén $\frac{2^n + 1}{2^n} = 1 + \frac{1}{2^n} > 1$, és $\lim_{n \to \infty}\left(1 + \frac{1}{2^n}\right) = 1$. Így a halmaz infimuma $1$, de az $1$ nem eleme a halmaznak, ezért a minimum nem létezik.

- **1/g — C ($2$).** Az Analízis 1 konvenciója szerint $x \to \infty$ itt $x \to +\infty$-t jelöl. Mivel $x > 0$, a negyedik gyök alól $x^{12}$-et kiemelve $\sqrt[4]{x^{12}} = x^3$:
  $$\frac{\sqrt[4]{16x^{12} + x^7 + 5}}{x^3 - 7x + 3} = \frac{x^3 \sqrt[4]{16 + \frac{1}{x^5} + \frac{5}{x^{12}}}}{x^3 \left(1 - \frac{7}{x^2} + \frac{3}{x^3}\right)} = \frac{\sqrt[4]{16 + \frac{1}{x^5} + \frac{5}{x^{12}}}}{1 - \frac{7}{x^2} + \frac{3}{x^3}} \xrightarrow{x \to +\infty} \frac{\sqrt[4]{16}}{1} = 2.$$

- **1/h — $+\infty$.** Minden $n \ge 1$ esetén $\frac{1}{\sqrt{n}} \ge \frac{1}{n} > 0$. Mivel a $\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor összege $+\infty$, a minoráns kritérium alapján $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = +\infty$. *(Közvetlenül is: az $N$-edik részletösszeg $S_N = \sum_{n=1}^N \frac{1}{\sqrt{n}} \ge N \cdot \frac{1}{\sqrt{N}} = \sqrt{N} \to +\infty$.)*

- **1/i — C ($nx^{n-1}$).** A határérték definíció szerint pontosan az $f(t) = t^n$ hatványfüggvény deriváltja az $x$ pontban:
  $$\lim_{y \to x} \frac{y^n - x^n}{y - x} = (x^n)' = n x^{n-1}.$$
  *(Algebrai úton: $y^n - x^n = (y - x)\sum_{k=0}^{n-1} y^{n-1-k} x^k$, és $y \to x$ esetén a $n$ darab $x^{n-1}$ tag összege $nx^{n-1}$.)*

- **1/j — $\dfrac{1}{x \log x}$.** Az értelmezési tartományon ($x > 1$, ahol $\log x > 0$ a természetes logaritmus) a láncszabály szerint:
  $$\bigl(\log(\log x)\bigr)' = \frac{1}{\log x} \cdot (\log x)' = \frac{1}{\log x} \cdot \frac{1}{x} = \frac{1}{x \log x}.$$

- **1/k — B (lok. maximuma).** A második derivált próbája szerint, mivel $f'(2) = 0$ és $f''(2) = -1 < 0$, az $f'$ függvény a $2$ pontban szigorúan lokálisan csökkenő: a $2$-től balra $f'(x) > 0$ ($f$ növekszik), jobbra $f'(x) < 0$ ($f$ csökken), tehát a $2$ szigorú lokális maximumhelye $f$-nek.

- **1/l — I (igen).** A **Darboux-tétel** szerint egy intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú (akkor is, ha $f'$ nem folytonos!): mivel $f$ differenciálható a $[0, 13]$ intervallumon, $f'$ felvesz minden $f'(13) = 1$ és $f'(0) = 3$ közötti értéket a $(0, 13)$ intervallumon. Mivel $1 < e \approx 2{,}71828 < 3$, létezik $c \in (0, 13) \subset \mathbb{R}$, amelyre $f'(c) = e$.

- **1/m — I (igen).** Az $f(x) = x^4 + e^x$ függvény kétszer differenciálható $\mathbb{R}$-en:
  $$f'(x) = 4x^3 + e^x, \qquad f''(x) = 12x^2 + e^x.$$
  Mivel minden $x \in \mathbb{R}$-re $12x^2 \ge 0$ és $e^x > 0$, ezért $f''(x) > 0$ minden $x \in \mathbb{R}$-re, tehát $f$ szigorúan konvex $\mathbb{R}$-en.

- **1/n — B ($1/2$).** A L'Hospital-szabályt kétszer alkalmazva (mindkét lépés „$0/0$” alakú):
  $$\lim_{x \to 0} \frac{1 - \cos x}{x^2} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{\sin x}{2x} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{\cos x}{2} = \frac{1}{2}.$$
  *(Vagy a $1 - \cos x = 2\sin^2\frac{x}{2}$ azonossággal: $\frac{2\sin^2(x/2)}{x^2} = \frac{1}{2}\left(\frac{\sin(x/2)}{x/2}\right)^2 \to \frac{1}{2}$.)*

- **1/o — C ($\dfrac{1}{p} + \dfrac{1}{q} = 1$).** A Hölder-egyenlőtlenség ($\sum_{k=1}^n |a_k b_k| \le \left(\sum_{k=1}^n |a_k|^p\right)^{1/p}\left(\sum_{k=1}^n |b_k|^q\right)^{1/q}$) a konjugált kitevőkre teljesül, amelyekre $p, q > 0$ mellett $\frac{1}{p} + \frac{1}{q} = 1$ (amiből automatikusan következik $p, q > 1$ is).

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Kompozíció határértéke (1/d):* Attól még, hogy $\lim_{x \to a} f(x)$ nem létezik, a $\lim_{x \to a} g(f(x))$ határérték létezhet, ha $g$ konstans az $f$ által $a$ pontozott környezetében felvett értékek tartományán (itt $f(x) \in (0, 1)$, ahol $[y] \equiv 0$).
- *Monoton függvény folytonossága (1/e):* Monoton függvénynek legfeljebb megszámlálhatóan sok (és kizárólag elsőfajú) szakadása lehet; mivel egy nem elfajuló intervallum kontinuum számosságú, szinte minden pontjában folytonos.
- *Darboux-tétel (1/l):* Deriváltaknak nem lehet ugrásuk — minden két felvett érték közötti értéket felvesznek, még folytonosság nélkül is.
:::

---

## 2. feladat

a) Mondja ki és bizonyítsa a Bernoulli-egyenlőtlenséget. *(5 pont)*

b) Mondja ki és vezesse le az $\left(\dfrac{1}{g}\right)'(a)$-ra vonatkozó differenciálási szabályt. *(5 pont)*

c) Adja meg a $h'(t) = -gt$ differenciálegyenlet összes megoldását és bizonyítsa is, hogy csak ezek a függvények a megoldások. *(5 pont)*

**Megoldás.**

### a) A Bernoulli-egyenlőtlenség

> **Tétel (Bernoulli-egyenlőtlenség).** Ha $x \ge -1$ valós szám, akkor minden $n \in \mathbb{N}^+$ egész szám esetén (továbbá $x > -1$ esetén $n = 0$-ra is, ill. a $0^0 := 1$ megállapodással $x = -1$, $n = 0$-ra is)
> $$(1 + x)^n \ge 1 + nx.$$

*Bizonyítás (teljes indukcióval $n \in \mathbb{N}^+$-ra):*
- **Bázislépés ($n = 1$):** $(1 + x)^1 = 1 + x = 1 + 1 \cdot x$, az egyenlőtlenség (egyenlőséggel) teljesül. *(Megjegyzés: $n = 0$, $x > -1$ esetén $(1 + x)^0 = 1 = 1 + 0 \cdot x$ közvetlenül teljesül.)*
- **Indukciós feltevés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $(1 + x)^n \ge 1 + nx$.
- **Indukciós lépés ($n \to n + 1$):** Mivel $x \ge -1$, ezért $1 + x \ge 0$. Szorozzuk meg az indukciós feltevés mindkét oldalát a nemnegatív $(1 + x)$ számmal (az egyenlőtlenség iránya megmarad):
  $$(1 + x)^{n+1} = (1 + x)(1 + x)^n \ge (1 + x)(1 + nx) = 1 + nx + x + nx^2 = 1 + (n + 1)x + nx^2.$$
  Mivel $n \ge 1$ és $x^2 \ge 0$, ezért $nx^2 \ge 0$, így ezt elhagyva:
  $$(1 + x)^{n+1} \ge 1 + (n + 1)x.$$

A teljes indukció elve alapján az egyenlőtlenség minden $n \in \mathbb{N}^+$-ra igaz. $\blacksquare$

---

### b) A reciprokfüggvény differenciálási szabálya

> **Tétel.** Ha a $g$ függvény differenciálható az $a \in \mathbb{R}$ pontban, és $g(a) \neq 0$, akkor az $\dfrac{1}{g}$ függvény is differenciálható az $a$ pontban, és
> $$\left(\frac{1}{g}\right)'(a) = -\frac{g'(a)}{g(a)^2}.$$

*Bizonyítás:*
1. **Értelmezhetőség $a$ környezetében:** Mivel $g$ differenciálható az $a$ pontban, ott folytonos is, tehát $\lim_{x \to a} g(x) = g(a) \neq 0$. A határérték előjeltartási tulajdonsága szerint létezik olyan $\delta > 0$, hogy $x \in (a - \delta, a + \delta)$ esetén $g(x) \neq 0$. Így a $\frac{1}{g}$ függvény értelmezve van az $a$ egy környezetében.
2. **A differenciahányados átalakítása és határértéke:** Tetszőleges $x \in \dot{B}(a, \delta)$ ($x \neq a$) esetén hozzuk közös nevezőre a differenciahányadost:
   $$\frac{\dfrac{1}{g(x)} - \dfrac{1}{g(a)}}{x - a} = \frac{\dfrac{g(a) - g(x)}{g(x)g(a)}}{x - a} = -\frac{g(x) - g(a)}{x - a} \cdot \frac{1}{g(x)g(a)}.$$
   Vegyük az $x \to a$ határértéket!
   - A $g$ differenciálhatósága miatt $\lim_{x \to a} \frac{g(x) - g(a)}{x - a} = g'(a)$.
   - A $g$ folytonossága és a $g(a) \neq 0$ feltétel miatt $\lim_{x \to a} \frac{1}{g(x)g(a)} = \frac{1}{g(a)^2}$.
   A határértékek szorzási szabálya alapján létezik és véges a határérték:
   $$\left(\frac{1}{g}\right)'(a) = \lim_{x \to a} \frac{\frac{1}{g(x)} - \frac{1}{g(a)}}{x - a} = -g'(a) \cdot \frac{1}{g(a)^2} = -\frac{g'(a)}{g(a)^2}. \qquad \blacksquare$$

---

### c) A $h'(t) = -gt$ differenciálegyenlet összes megoldása

**A megoldások (egy $I \subset \mathbb{R}$ intervallumon, pl. $\mathbb{R}$-en):**
$$\mathbf{h(t) = -\frac{gt^2}{2} + C} \qquad (C \in \mathbb{R} \text{ tetszőleges állandó}).$$

*Bizonyítás:*

1. **Minden ilyen alakú függvény megoldás:**
   Legyen $C \in \mathbb{R}$ tetszőleges, és $h(t) = -\frac{gt^2}{2} + C$. A differenciálási szabályok szerint minden $t \in I$-re:
   $$h'(t) = -\frac{g}{2} \cdot 2t + 0 = -gt,$$
   tehát $h$ valóban kielégíti a differenciálegyenletet.

2. **Más megoldás nem létezik (egyértelműség egy konstans erejéig):**
   Tegyük fel, hogy $h : I \to \mathbb{R}$ a $h'(t) = -gt$ egyenlet tetszőleges megoldása az $I$ intervallumon (ahol $h$ minden pontban differenciálható), és tekintsük a $h_1(t) = -\frac{gt^2}{2}$ speciális megoldást. Definiáljuk a különbségfüggvényt:
   $$F(t) = h(t) - h_1(t) = h(t) + \frac{gt^2}{2} \qquad (t \in I).$$
   Ekkor $F$ differenciálható $I$-n, és minden $t \in I$-re:
   $$F'(t) = h'(t) - h_1'(t) = -gt - (-gt) = 0.$$
   Megmutatjuk, hogy ha egy differenciálható függvény deriváltja azonosan $0$ az $I$ intervallumon, akkor a függvény állandó $I$-n: rögzítsünk egy $t_0 \in I$ pontot, és legyen $t \in I$, $t \neq t_0$ tetszőleges. A $t_0$ és $t$ által határolt zárt intervallum része $I$-nek, így ezen $F$ folytonos, a belsején pedig differenciálható. A **Lagrange-féle középértéktétel** szerint létezik $c$ szigorúan $t_0$ és $t$ között, amelyre
   $$F(t) - F(t_0) = F'(c)(t - t_0) = 0 \cdot (t - t_0) = 0 \implies F(t) = F(t_0).$$
   Jelölje $C := F(t_0) \in \mathbb{R}$. Ekkor minden $t \in I$-re $F(t) = C$, azaz
   $$h(t) - \left(-\frac{gt^2}{2}\right) = C \implies h(t) = -\frac{gt^2}{2} + C.$$
   Ezzel igazoltuk, hogy pontosan ezek a függvények a megoldások. $\blacksquare$

::: elmelet
**Elméleti háttér — az állandó függvény jellemzése és a szabadesés egyenlete:**
- A c) rész kulcsa a Lagrange-középértéktétel egyik legfontosabb következménye: **ha $F'(t) = 0$ egy $I$ intervallum minden pontjában, akkor $F$ konstans $I$-n**. Az intervallum-feltétel lényeges: nem összefüggő tartományon (pl. $\mathbb{R} \setminus \{0\}$) a különböző komponenseken eltérő állandók is szerepelhetnek!
- Fizikai jelentés: a $h'(t) = -gt$ egyenlet a nyugalomból ($v(0) = 0$) induló szabadesés sebességegyenlete, ahol a $C = h(0)$ konstans a kezdeti magasság.
:::

---

## 3. feladat

Adott $\varepsilon > 0$-hoz alkalmas $\delta > 0$-t keresve mutassa meg, hogy az $f(x) = x^2 + 8x$ függvény folytonos az $a = 2$ pontban! *(10 pont)*

**Megoldás.**

**Alkalmas választás: $\mathbf{\delta = \min\left\{1,\ \dfrac{\varepsilon}{13}\right\}}$.**

*Előkészítő becslés (mellékszámítás):*
A folytonosság $\varepsilon$–$\delta$ definíciója szerint azt kell megmutatnunk, hogy minden $\varepsilon > 0$-hoz létezik olyan $\delta > 0$, amelyre
$$|x - 2| < \delta \implies |f(x) - f(2)| < \varepsilon.$$

Számoljuk ki $f(2)$-t és alakítsuk szorzattá az $f(x) - f(2)$ különbséget:
$$f(2) = 2^2 + 8 \cdot 2 = 4 + 16 = 20,$$
$$f(x) - f(2) = x^2 + 8x - 20 = (x - 2)(x + 10).$$
Tehát
$$|f(x) - f(2)| = |x - 2| \cdot |x + 10|.$$

Az $|x + 10|$ tényezőt korlátozzuk felülről úgy, hogy először kikötjük: $|x - 2| < 1$ (vagyis $\delta \le 1$). Ekkor a háromszög-egyenlőtlenségből (vagy az $1 < x < 3$ egyenlőtlenségből):
$$|x + 10| = |(x - 2) + 12| \le |x - 2| + 12 < 1 + 12 = 13.$$
Ekkor tehát $|f(x) - f(2)| \le 13|x - 2|$, amely kisebb $\varepsilon$-nál, ha $|x - 2| < \frac{\varepsilon}{13}$.

*A formális bizonyítás:*

Legyen $\varepsilon > 0$ tetszőleges, és válasszuk a következő pozitív számot:
$$\delta := \min\left\{1,\ \frac{\varepsilon}{13}\right\} > 0.$$
Tegyük fel, hogy $x \in \mathbb{R}$ kielégíti az $|x - 2| < \delta$ feltételt. Ekkor egyszerre teljesül:
1. $|x - 2| < \delta \le 1$, amiből $1 < x < 3$, tehát $11 < x + 10 < 13$, vagyis $|x + 10| < 13$;
2. $|x - 2| < \delta \le \dfrac{\varepsilon}{13}$.

Ezeket felhasználva:
$$|f(x) - f(2)| = |x^2 + 8x - 20| = |x - 2| \cdot |x + 10| \le 13 \cdot |x - 2| < 13 \cdot \frac{\varepsilon}{13} = \varepsilon.$$

Mivel minden $\varepsilon > 0$-hoz találtunk ilyen $\delta > 0$-t, az $f(x) = x^2 + 8x$ függvény a definíció szerint folytonos az $a = 2$ pontban. $\blacksquare$

::: elmelet
**Elméleti háttér — $\varepsilon$–$\delta$ bizonyítás kétlépcsős stratégiája polinomokra:**
- Polinomoknál $f(x) - f(a)$ mindig osztható $(x - a)$-val: $f(x) - f(a) = (x - a)q(x)$.
- A megmaradó $|q(x)|$ tényező nem állandó, ezért először egy rögzített környezetben (tipikusan $|x - a| < 1$) konstanssal felülről becsüljük: $|q(x)| \le M$.
- Végül $\delta = \min\{1, \varepsilon/M\}$ garantálja, hogy egyszerre éljen a $|q(x)| \le M$ korlát és a $|x - a| < \varepsilon/M$ becslés (az $x = a$ esetet a $\le M|x - a|$ írásmód automatikusan lefedi).
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a függvények határértékére vonatkozó átviteli elvet, valamint a függvényhatárértékre és kompozícióra vonatkozó tételt! *(10 pont)*

b) Mondja ki és bizonyítsa azt a tételt, mely szükséges és elégséges feltételt ad a konvexitásra a grafikon és az érintő egymáshoz való viszonya segítségével. *(10 pont)*

**Megoldás.**

### a) Az átviteli elv és az összetett függvény határértékére vonatkozó tétel

#### 1. Az átviteli elv (Heine-féle jellemzés)

> **Tétel (átviteli elv).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy az $f$ függvény értelmezve van $\alpha$ egy $\dot{U}$ pontozott környezetében. Ekkor
> $$\lim_{x \to \alpha} f(x) = \beta \iff \text{minden } (a_n) \text{ sorozatra, amelyre } a_n \in \dot{U} \text{ és } a_n \to \alpha,\ \text{teljesül } f(a_n) \to \beta.$$

*Bizonyítás (a véges $\alpha = a \in \mathbb{R}$, $\beta = b \in \mathbb{R}$ esetben; a többi határérték-típus pontosan ugyanígy megy a megfelelő környezetekkel):*

- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$, és legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}$ (tehát $a_n \neq a$) és $a_n \to a$. Legyen $\varepsilon > 0$ tetszőleges.
  A függvényhatárérték definíciója szerint létezik olyan $\delta > 0$, hogy minden $x \in \dot{B}(a, \delta) \cap \dot{U}$ esetén $|f(x) - b| < \varepsilon$.
  Mivel $a_n \to a$, létezik olyan $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$ esetén $|a_n - a| < \delta$. Mivel $a_n \in \dot{U}$, ezért $a_n \neq a$, tehát $0 < |a_n - a| < \delta$, azaz $a_n \in \dot{B}(a, \delta) \cap \dot{U}$. Ebből minden $n \ge n_0$-ra:
  $$|f(a_n) - b| < \varepsilon.$$
  Mivel $\varepsilon > 0$ tetszőleges volt, $\lim_{n \to \infty} f(a_n) = b$.

- **($\Leftarrow$ irány, kontrapozícióval):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$ **nem** teljesül. Megmutatjuk, hogy létezik olyan $a_n \in \dot{U}$, $a_n \to a$ sorozat, amelyre $f(a_n) \not\to b$.
  A határérték definíciójának tagadása szerint létezik olyan $\varepsilon_0 > 0$, hogy minden $\delta > 0$-hoz található olyan $x \in \dot{B}(a, \delta) \cap \dot{U}$, amelyre $|f(x) - b| \ge \varepsilon_0$.
  Legyen $\dot{U} = \dot{B}(a, \delta_0)$. Minden $n \in \mathbb{N}^+$ számra alkalmazzuk a fentieket a $\delta_n = \min\left\{\delta_0, \frac{1}{n}\right\} > 0$ választással: kapunk egy $a_n \in \dot{U}$ pontot úgy, hogy
  $$0 < |a_n - a| < \frac{1}{n} \qquad \text{és} \qquad |f(a_n) - b| \ge \varepsilon_0.$$
  Az $0 < |a_n - a| < \frac{1}{n}$ egyenlőtlenségből a rendőrelv miatt $a_n \to a$ (és $a_n \in \dot{U}$ minden $n$-re), ugyanakkor $|f(a_n) - b| \ge \varepsilon_0 > 0$ minden $n$-re, így az $\bigl(f(a_n)\bigr)$ sorozat nem konvergálhat $b$-hez — tehát a jobb oldali feltétel nem teljesül. $\blacksquare$

---

#### 2. Függvényhatárérték és kompozíció

> **Tétel (összetett függvény határértéke).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$), valamint $\gamma, \beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy:
> 1. $\displaystyle\lim_{x \to \alpha} g(x) = \gamma$;
> 2. $\alpha$ egy $\dot{U}$ pontozott környezetében $g(x) \neq \gamma$ (amely $\gamma = \pm\infty$ esetén automatikusan teljesül);
> 3. $\displaystyle\lim_{t \to \gamma} f(t) = \beta$.
>
> Ekkor létezik az $f \circ g$ kompozíció határértéke $\alpha$-ban, és
> $$\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta.$$
> *(Megjegyzés: ha $f$-nek csak féloldali határértéke adott, pl. $\lim_{t \to c + 0} f(t) = \beta$, akkor a 2. feltétel helyett $g(x) > c$ szükséges $\alpha$ egy pontozott környezetében — általánosan az, hogy $g(x)$ beleessen $f$ értelmezési tartományának a $\gamma$-hoz tartozó $\dot{V}$ pontozott környezetébe.)*

*Bizonyítás (az átviteli elv segítségével):*
Mivel $\lim_{t \to \gamma} f(t) = \beta$, $f$ értelmezve van $\gamma$ egy $\dot{V}$ pontozott környezetében ($\gamma \in \mathbb{R}$ esetén $\dot{V} = \dot{B}(\gamma, \eta)$, $\gamma = \pm\infty$ esetén $(K, +\infty)$, ill. $(-\infty, K)$). Mivel $\lim_{x \to \alpha} g(x) = \gamma$ és a 2. feltétel szerint $g(x) \neq \gamma$ az $\alpha$ egy $\dot{U}$ pontozott környezetében, létezik olyan $\dot{U}_1 \subset \dot{U}$ pontozott környezete $\alpha$-nak, hogy minden $x \in \dot{U}_1$-re $g(x) \in \dot{V}$ (így $f(g(x))$ értelmezett $\dot{U}_1$-en).

Legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}_1$ és $a_n \to \alpha$. Legyen $t_n := g(a_n)$.
- Az átviteli elv ($\Rightarrow$ irány) és az 1. feltétel alapján $t_n = g(a_n) \to \gamma$.
- Továbbá $a_n \in \dot{U}_1$ miatt $t_n = g(a_n) \in \dot{V}$ (különösen $t_n \neq \gamma$).
- Most a 3. feltételre ($\lim_{t \to \gamma} f(t) = \beta$) alkalmazva az átviteli elvet ($\Rightarrow$ irány) a $(t_n)$ sorozatra kapjuk:
  $$f\bigl(g(a_n)\bigr) = f(t_n) \to \beta.$$

Mivel ez minden $a_n \in \dot{U}_1$, $a_n \to \alpha$ sorozatra teljesül, az átviteli elv ($\Leftarrow$ irány) szerint $\displaystyle\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta$. $\blacksquare$

*(Megjegyzés: ha $\gamma \in \mathbb{R}$ és $f$ **folytonos** $\gamma$-ban, azaz $\lim_{t \to \gamma} f(t) = f(\gamma)$, akkor a 2. feltétel — $g(x) \neq \gamma$ — elhagyható, mert ha $t_n = \gamma$, akkor is $f(t_n) = f(\gamma)$.)*

---

### b) Konvexitás jellemzése a grafikon és az érintő viszonyával

> **Tétel (a konvexitás érintős jellemzése).** Legyen $I \subset \mathbb{R}$ intervallum, és legyen $f : I \to \mathbb{R}$ differenciálható az $I$ intervallumon (zárt végpontban a megfelelő féloldali deriváltat értve). Ekkor $f$ pontosan akkor **konvex** $I$-n, ha minden $a \in I$ pontban húzott érintőegyenes a grafikon **alatt** halad, vagyis minden $a, x \in I$ esetén:
> $$f(x) \ge f(a) + f'(a)(x - a).$$

*(A szigorú konvexitás esetén az egyenlőtlenség minden $x \neq a$ pontban szigorú: $f(x) > f(a) + f'(a)(x - a)$. Konkáv függvény esetén az egyenlőtlenség iránya megfordul: a grafikon az érintői alatt halad.)*

*Bizonyítás:*

- **Szükségesség ($\Rightarrow$):** Tegyük fel, hogy $f$ konvex az $I$ intervallumon, és legyenek $a, x \in I$.
  - Ha $x = a$, mindkét oldal $f(a)$, így egyenlőség teljesül.
  - Ha $x > a$, akkor tetszőleges $\lambda \in (0, 1)$ esetén az $x_\lambda = (1 - \lambda)a + \lambda x = a + \lambda(x - a)$ pont az $(a, x) \subset I$ intervallumba esik. A konvexitás definíciója szerint:
    $$f\bigl(a + \lambda(x - a)\bigr) \le (1 - \lambda)f(a) + \lambda f(x) = f(a) + \lambda\bigl(f(x) - f(a)\bigr).$$
    Kivonva $f(a)$-t és elosztva a pozitív $\lambda(x - a)$ számmal:
    $$\frac{f\bigl(a + \lambda(x - a)\bigr) - f(a)}{\lambda(x - a)} \le \frac{f(x) - f(a)}{x - a}.$$
    Ha $\lambda \to 0 + 0$, akkor $x_\lambda \to a + 0$, így a bal oldal $f'(a)$-hoz tart. A határérték rendezéstartása miatt:
    $$f'(a) \le \frac{f(x) - f(a)}{x - a}.$$
    Beszorozva a pozitív $(x - a)$ tényezővel és átrendezve:
    $$f(a) + f'(a)(x - a) \le f(x).$$
  - Ha $x < a$, akkor tetszőleges $\lambda \in (0, 1)$ esetén $x_\lambda = (1 - \lambda)a + \lambda x = a + \lambda(x - a) \in (x, a) \subset I$, és a konvexitásból ismét
    $$f(x_\lambda) - f(a) \le \lambda\bigl(f(x) - f(a)\bigr).$$
    Most $x_\lambda - a = \lambda(x - a) < 0$, ezért ezzel elosztva az egyenlőtlenség megfordul:
    $$\frac{f(x_\lambda) - f(a)}{x_\lambda - a} \ge \frac{f(x) - f(a)}{x - a}.$$
    $\lambda \to 0 + 0$ esetén $x_\lambda \to a - 0$, így a bal oldal $f'(a)$-hoz tart, amiből $f'(a) \ge \frac{f(x) - f(a)}{x - a}$. A negatív $(x - a)$ tényezővel beszorozva az egyenlőtlenség visszafordul:
    $$f'(a)(x - a) \le f(x) - f(a) \implies f(a) + f'(a)(x - a) \le f(x).$$

- **Elégségesség ($\Leftarrow$):** Tegyük fel, hogy minden $a, x \in I$ esetén $f(x) \ge f(a) + f'(a)(x - a)$.
  Legyenek $x_1, x_2 \in I$ tetszőleges pontok és $\lambda \in [0, 1]$, továbbá jelölje
  $$a := \lambda x_1 + (1 - \lambda)x_2 \in I$$
  a konvex kombinációjukat. Alkalmazzuk a feltételt ebben az $a$ pontban az $x = x_1$ és az $x = x_2$ helyekre:
  $$f(x_1) \ge f(a) + f'(a)(x_1 - a),$$
  $$f(x_2) \ge f(a) + f'(a)(x_2 - a).$$
  Szorozzuk meg az első egyenlőtlenséget a nemnegatív $\lambda$-val, a másodikat $(1 - \lambda) \ge 0$-val, majd adjuk őket össze:
  $$\lambda f(x_1) + (1 - \lambda)f(x_2) \ge \bigl(\lambda + (1 - \lambda)\bigr)f(a) + f'(a)\Bigl(\underbrace{\lambda x_1 + (1 - \lambda)x_2}_{= a} - a\Bigr) = f(a) = f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr).$$
  Ez pontosan a konvexitás definíciója az $I$ intervallumon. $\blacksquare$

*(Megjegyzés — a ($\Leftarrow$) irány másik, a jegyzetben szereplő bizonyítása: bármely $a < b \in I$ esetén a két feltételből $\frac{f(b) - f(a)}{b - a} \ge f'(a)$ és $\frac{f(b) - f(a)}{b - a} \le f'(b)$ adódik, tehát $f'(a) \le f'(b)$, vagyis $f'$ monoton növekedő $I$-n, amiből a 79. szakasz tétele szerint $f$ konvex $I$-n.)*

::: elmelet
**Elméleti háttér — az érintő mint alsó lineáris becslés:**
- A konvexitás érintős jellemzése ($f(x) \ge f(a) + f'(a)(x - a)$) az egyik legerősebb eszköz klasszikus egyenlőtlenségek gyors levezetésére: például $e^x \ge 1 + x$ ($a = 0$), $\log x \le x - 1$ ($a = 1$, konkáv), illetve a valós kitevős Bernoulli-egyenlőtlenség: $(1 + x)^p \ge 1 + px$ ($p \ge 1$, $x > -1$, $a = 0$).
- A 4/a tételben a kompozíciós szabály $g(x) \neq \gamma$ feltétele alapvető: nélküle hamis (például $g \equiv 0$, $f(t) = (\operatorname{sgn} t)^2$ esetén $\lim_{t \to 0} f(t) = 1$, de $\lim_{x \to 0} f(g(x)) = 0$).
:::
