# Minta vizsga 02 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #02 | Lefedett vizsgatételek: 1 (2. rész), 7 (1. rész), 16, 28, 35 (1. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** függőleges aszimptota és féloldali határértékek, másodfajú szakadás, infimum vs. minimum, monotonitás sérülése végponti ugrásnál, váltakozó előjelű halmaz infimuma, racionális/gyökös határérték, $\limsup$, teleszkopikus sor, szorzat- és láncszabály, Bolzano–Weierstrass-tétel, Weierstrass-tétel zártsági feltétele, logaritmus deriváltja, exponenciális határérték, Cauchy–Bunyakovszkij-egyenlőtlenség.
- **Alaptételek (2. feladat):** korlátok, max/min, teljességi axióma, $\sup$ $\varepsilon$-os jellemzése és $\inf$ létezése; pontozott környezet, torlódási pont és a függvényhatárérték egységes sémája; szorzat-, reciprok- és hányadosszabály deriválásra.
- **Gyakorlati feladatok (3. feladat):** sorozathatárérték $\varepsilon$–$n_\varepsilon$ bizonyítása racionális kifejezésre, és $\infty - \infty$ alakú határérték gyöktelenítéssel.
- **Nagytételek (4. feladat):** konvergens $\implies$ korlátos, monoton korlátos sorozat konvergenciája és az $e_n = (1 + 1/n)^n$ sorozat konvergenciája; konvexitás jellemzése $f'$ monotonitásával, $f''$ előjelével és az érintőegyenessel.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : (-\infty, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **D** ($+\infty$) | **1/f** | **B** ($-1$) | **1/k** | **I** |
| **1/b** | **A** ($-1$) | **1/g** | **B** ($1$) | **1/l** | **N** |
| **1/c** | **C** (másodfajú) | **1/h** | **C** ($2$) | **1/m** | **C** ($1$) |
| **1/d** | **A** ($-1$) | **1/i** | **B** ($1$) | **1/n** | **C** ($3$) |
| **1/e** | **N** | **1/j** | **$(2x + 3x^2)e^{3x}$** | **1/o** | **B** ($p = 2,\ q = 2$) |

*Részletes indoklások:*

- **1/a — D ($+\infty$).** Az ábrán $x \to 1 - 0$ esetén a bal oldali ág az $x = 1$ függőleges aszimptota mentén minden határon túl felfelé nő, tehát $\lim_{x \to 1 - 0} f(x) = +\infty$.

- **1/b — A ($-1$).** Ha $x$ jobbról közeledik $1$-hez ($x \to 1 + 0$), a jobb oldali ág az $(1, -1)$ üres karikához tart (az elszigetelt $f(1) = 1$ pont nem befolyásolja a jobb oldali határértéket), tehát $\lim_{x \to 1 + 0} f(x) = -1$.

- **1/c — C (másodfajú).** Elsőfajú szakadáshoz (megszüntethetőhöz vagy ugráshoz) mindkét féloldali határértéknek léteznie kell és **végesnek** kell lennie. Itt $\lim_{x \to 1 - 0} f(x) = +\infty$ nem véges, ezért az $x = 1$ helyen **másodfajú** szakadás van.

- **1/d — A ($-1$).** Az $[1, 3]$ intervallumon $f(1) = 1$, míg az $(1, 3]$ félig nyílt intervallumon a görbe szigorúan az $y = -1$ szint fölött halad és $x \to 1 + 0$ esetén $-1$-hez tart. Ezért $-1$ alsó korlátja az értékeknek, és $-1$-nél nagyobb alsó korlát nem létezik, tehát $\inf_{x \in [1, 3]} f(x) = -1$ *(a minimum nem létezik)*.

- **1/e — N (nem).** Bár a $(1, 3]$ intervallumon a görbe szigorúan monoton növekszik, az $[1, 3]$ zárt intervallum bal végpontjában $f(1) = 1$, míg például $x = 2 \in (1, 3]$ esetén $f(2) < 1$ (sőt $f(1{,}5) = 0 < 1$). Mivel $1 < 1{,}5$, mégis $f(1) > f(1{,}5)$, a függvény **nem** monoton növekedő az $[1, 3]$ intervallumon.

- **1/f — B ($-1$).** Vizsgáljuk $H$ elemeit $n$ paritása szerint:
  - páros $n$-re: $(-1)^n + \frac{1}{n} = 1 + \frac{1}{n} > 1$;
  - páratlan $n$-re: $(-1)^n + \frac{1}{n} = -1 + \frac{1}{n} > -1$.
  Minden elem nagyobb $-1$-nél, és a páratlan indexű elemek ($n = 2k - 1 \to \infty$) tartanak $-1$-hez, tehát $\inf H = -1$ *(minimum nincs)*.

- **1/g — B ($1$).** Mivel $x \to +\infty$ esetén $x > 0$, kiemelhetjük az $x^2 = \sqrt{x^4}$ vezető tagot:
  $$\frac{\sqrt{9x^4 + 5x^2 + 1}}{3x^2 - x + 7} = \frac{x^2\sqrt{9 + \frac{5}{x^2} + \frac{1}{x^4}}}{x^2\left(3 - \frac{1}{x} + \frac{7}{x^2}\right)} = \frac{\sqrt{9 + \frac{5}{x^2} + \frac{1}{x^4}}}{3 - \frac{1}{x} + \frac{7}{x^2}} \xrightarrow{x \to +\infty} \frac{\sqrt{9}}{3} = \frac{3}{3} = 1.$$

- **1/h — C ($2$).** Mivel $\frac{2n + 1}{n + 1} = \frac{2 + 1/n}{1 + 1/n} \to 2$:
  - a páros indexű részsorozat ($n = 2k$) tart $+2$-höz;
  - a páratlan indexű részsorozat ($n = 2k - 1$) tart $-2$-höz.
  A torlódási értékek halmaza $\{-2, 2\}$, így a legnagyobb torlódási érték $\limsup_{n \to \infty} (-1)^n \frac{2n+1}{n+1} = 2$.

- **1/i — B ($1$).** Parciális törtekre bontással $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, így az $N$-edik részletösszeg teleszkopikus:
  $$S_N = \sum_{n=1}^{N} \left(\frac{1}{n} - \frac{1}{n+1}\right) = 1 - \frac{1}{N + 1} \xrightarrow{N \to \infty} 1.$$
  A sor tehát konvergens és összege $1$.

- **1/j — $(2x + 3x^2)e^{3x}$.** A szorzat- és láncszabály szerint:
  $$\bigl(x^2 e^{3x}\bigr)' = (x^2)' e^{3x} + x^2 (e^{3x})' = 2x e^{3x} + x^2 \cdot 3e^{3x} = (2x + 3x^2)e^{3x}.$$

- **1/k — I (igen).** Ez pontosan a **Bolzano–Weierstrass-tétel** állítása.

- **1/l — N (nem).** A Weierstrass-féle maximumtételhez az intervallum **zártsága** lényeges. Ellenpélda: $f(x) = x$ a $(0, 1)$ nyílt intervallumon folytonos és korlátos ($0 < f(x) < 1$), szuprémuma $1$, de maximuma nincs.

- **1/m — C ($1$).** A láncszabállyal $f'(x) = \frac{1}{x^2 + 1} \cdot 2x = \frac{2x}{x^2 + 1}$, így $f'(1) = \frac{2 \cdot 1}{1^2 + 1} = 1$.

- **1/n — C ($3$).** A nevezetes $\lim_{t \to 0}\frac{e^t - 1}{t} = 1$ határérték alapján (ez éppen az $e^t$ függvény $0$-beli deriváltja, $e^0 = 1$, ezért L'Hospital-szabályra nincs szükség):
  $$\lim_{x \to 0}\frac{e^{3x} - 1}{x} = 3\lim_{x \to 0}\frac{e^{3x} - 1}{3x} = 3 \cdot 1 = 3.$$

- **1/o — B ($p = 2,\ q = 2$).** A Hölder-egyenlőtlenségben $\frac{1}{p} + \frac{1}{q} = 1$; a $p = q = 2$ választás pontosan a $\sum |a_k b_k| \le \sqrt{\sum a_k^2}\sqrt{\sum b_k^2}$ Cauchy–Bunyakovszkij-egyenlőtlenséget adja.

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Függőleges aszimptota és szakadás (1/a–1/c):* Ha egy pontban akár csak az egyik féloldali határérték $\pm\infty$ (vagy nem létezik), akkor a szakadás **másodfajú**.
- *Zárt vs. nyílt intervallum (1/e, 1/l):* Az $[1, 3]$ zárt intervallum végpontjában tett ugrás megbonthatja a $(1, 3]$-n fennálló monotonitást; a $(0, 1)$ nyílt intervallumon pedig elromlik a Weierstrass-tétel.
:::

---

## 2. feladat

a) Definiálja a felső/alsó korlát, maximum/minimum, szuprémum és infimum fogalmát, mondja ki a teljességi axiómát, valamint mondja ki és bizonyítsa a szuprémum $\varepsilon$-os jellemzését és az infimum létezését! *(5 pont)*

b) Definiálja a pontozott környezet és a torlódási pont fogalmát! Adja meg a $\lim_{x \to \alpha} f(x) = \beta$ függvényhatárérték egységes környezetes definícióját, és írja ki konkrétan a $\lim_{x \to a - 0} f(x) = +\infty$ és a $\lim_{x \to -\infty} f(x) = b \in \mathbb{R}$ eseteket! *(5 pont)*

c) Mondja ki és bizonyítsa a szorzat- és a hányadosszabályt differenciálható függvényekre (beleértve a reciprok szabályát is)! *(5 pont)*

**Megoldás.**

### a) Korlátosság, szuprémum, infimum és a teljességi axióma

Legyen $H \subset \mathbb{R}$ valós számhalmaz.

- **Felső és alsó korlát:** A $K \in \mathbb{R}$ szám $H$ **felső korlátja**, ha $\forall h \in H: h \le K$; a $k \in \mathbb{R}$ szám $H$ **alsó korlátja**, ha $\forall h \in H: h \ge k$. A $H$ halmaz felülről (alulról) korlátos, ha van felső (alsó) korlátja; korlátos, ha mindkettő teljesül.
- **Maximum és minimum:** Az $M \in \mathbb{R}$ szám $H$ **maximuma** ($\max H$), ha $M \in H$ és $M$ felső korlátja $H$-nak. Az $m \in \mathbb{R}$ szám $H$ **minimuma** ($\min H$), ha $m \in H$ és $m$ alsó korlátja $H$-nak.
- **Szuprémum és infimum:** Az $s \in \mathbb{R}$ szám $H$ **szuprémuma** ($\sup H$), ha $H$ **legkisebb felső korlátja** (azaz $s$ felső korlát, és minden $K$ felső korlátra $s \le K$). Az $m \in \mathbb{R}$ szám $H$ **infimuma** ($\inf H$), ha $H$ **legnagyobb alsó korlátja** (azaz $m$ alsó korlát, és minden $k$ alsó korlátra $k \le m$).

> **Teljességi axióma.** Minden nem üres, felülről korlátos $H \subset \mathbb{R}$ halmaznak létezik legkisebb felső korlátja ($\sup H \in \mathbb{R}$).

> **Tétel (a szuprémum $\varepsilon$-os jellemzése).** Legyen $H \subset \mathbb{R}$ nem üres és felülről korlátos, $s \in \mathbb{R}$. Ekkor $s = \sup H$ pontosan akkor, ha:
> 1. $\forall h \in H : h \le s$ ($s$ felső korlát);
> 2. $\forall \varepsilon > 0\ \exists h \in H : h > s - \varepsilon$.

*Bizonyítás:*
- **($\Rightarrow$):** Ha $s = \sup H$, akkor $s$ felső korlát (1.). Ha $\varepsilon > 0$, akkor $s - \varepsilon < s$, és mivel $s$ a legkisebb felső korlát, $s - \varepsilon$ nem felső korlátja $H$-nak; ennek definíciója szerint létezik $h \in H$, amelyre $h > s - \varepsilon$ (2.).
- **($\Leftarrow$):** Tegyük fel, hogy (1.) és (2.) teljesül. Ekkor $s$ felső korlát. Legyen $K < s$ tetszőleges, és válasszuk az $\varepsilon = s - K > 0$ számot! A (2.) feltétel szerint létezik $h \in H$, amelyre $h > s - \varepsilon = K$, tehát $K$ nem felső korlát. Így minden felső korlát $\ge s$, vagyis $s = \sup H$. $\blacksquare$

> **Tétel (az infimum létezése).** Minden nem üres, alulról korlátos $H \subset \mathbb{R}$ halmaznak létezik infimuma ($\inf H \in \mathbb{R}$).

*Bizonyítás:*
Tekintsük a tükrözött $-H = \{-h : h \in H\}$ halmazt! Mivel $H \neq \emptyset$, ezért $-H \neq \emptyset$. Ha $k$ alsó korlátja $H$-nak ($\forall h \in H: k \le h$), akkor $\forall h \in H: -h \le -k$, tehát $-k$ felső korlátja $-H$-nak. A teljességi axióma szerint létezik $M = \sup(-H) \in \mathbb{R}$. Állítjuk, hogy $m := -M = \inf H$:
1. Minden $h \in H$-ra $-h \in -H$, így $-h \le M \implies h \ge -M = m$, tehát $m$ alsó korlátja $H$-nak.
2. Ha $k$ tetszőleges alsó korlátja $H$-nak, akkor $-k$ felső korlátja $-H$-nak, így $M = \sup(-H) \le -k \implies k \le -M = m$.
Tehát $m = -M$ a legnagyobb alsó korlát, azaz $\inf H = -\sup(-H)$. $\blacksquare$

---

### b) Pontozott környezet, torlódási pont és a függvényhatárérték egységes definíciója

> **Definíció (pontozott környezet).** Egy $a \in \mathbb{R}$ pont $\delta > 0$ sugarú **pontozott környezete**:
> $$\dot{B}(a, \delta) = B(a, \delta) \setminus \{a\} = (a - \delta, a) \cup (a, a + \delta).$$
> A féloldali és végtelen pontozott környezetek megállapodás szerint:
> $$\dot{B}(a - 0, \delta) = (a - \delta, a), \qquad \dot{B}(a + 0, \delta) = (a, a + \delta),$$
> $$\dot{B}(+\infty, K) = B(+\infty, K) = (K, +\infty), \qquad \dot{B}(-\infty, K) = B(-\infty, K) = (-\infty, K) \qquad (K \in \mathbb{R}).$$

> **Definíció (torlódási pont).** Az $\alpha \in \overline{\mathbb{R}}$ elem az $A \subset \mathbb{R}$ halmaz **torlódási pontja**, ha $\alpha$ minden $U$ környezetében az $A$-nak végtelen sok pontja van *(ekvivalensen: minden $\dot{U}$ pontozott környezetére $\dot{U} \cap A \neq \emptyset$)*.

> **Definíció (a függvényhatárérték egységes környezetes sémája).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Azt mondjuk, hogy $\displaystyle\lim_{x \to \alpha} f(x) = \beta$, ha:
> 1. **(I)** az $f$ függvény értelmezve van $\alpha$ egy $\dot{U}_0$ pontozott környezetében ($\dot{U}_0 \subset D(f)$);
> 2. **(II)** a $\beta$ minden $V$ környezetéhez létezik $\alpha$-nak olyan $\dot{U} \subset \dot{U}_0$ pontozott környezete, hogy minden $x \in \dot{U}$ esetén $f(x) \in V$.

**A két konkrét eset kiírása:**
1. **$\displaystyle\lim_{x \to a - 0} f(x) = +\infty$** (itt $\dot{U} = (a - \delta, a)$, $V = (K, +\infty)$):
   - **(I)** létezik $\delta_0 > 0$, hogy $(a - \delta_0, a) \subset D(f)$;
   - **(II)** $\forall K \in \mathbb{R}\ \exists \delta > 0\ (\delta \le \delta_0)\ \forall x \in (a - \delta, a) : f(x) > K$.
2. **$\displaystyle\lim_{x \to -\infty} f(x) = b \in \mathbb{R}$** (itt $\dot{U} = (-\infty, K)$, $V = (b - \varepsilon, b + \varepsilon)$):
   - **(I)** létezik $K_0 \in \mathbb{R}$, hogy $(-\infty, K_0) \subset D(f)$;
   - **(II)** $\forall \varepsilon > 0\ \exists K \in \mathbb{R}\ (K \le K_0)\ \forall x < K : |f(x) - b| < \varepsilon$.

---

### c) Szorzat-, reciprok- és hányadosszabály

> **Tétel.** Ha az $f$ és $g$ függvények differenciálhatók az $a \in \mathbb{R}$ pontban, akkor:
> 1. $f \cdot g$ differenciálható $a$-ban, és $(f \cdot g)'(a) = f'(a)g(a) + f(a)g'(a)$;
> 2. ha $g(a) \neq 0$, akkor $\dfrac{1}{g}$ differenciálható $a$-ban, és $\left(\dfrac{1}{g}\right)'(a) = -\dfrac{g'(a)}{g(a)^2}$;
> 3. ha $g(a) \neq 0$, akkor $\dfrac{f}{g}$ differenciálható $a$-ban, és $\left(\dfrac{f}{g}\right)'(a) = \dfrac{f'(a)g(a) - f(a)g'(a)}{g(a)^2}$.

*Bizonyítás:*

1. **Szorzatszabály:** Mivel $f$ és $g$ differenciálható $a$-ban, értelmezve vannak $a$ egy közös környezetében, továbbá $g$ folytonos is $a$-ban, tehát $\lim_{x \to a} g(x) = g(a)$. Az $x \neq a$ pontokban adjunk hozzá és vonjunk ki $f(a)g(x)$-et a számlálóban:
   $$\begin{aligned}
   \frac{f(x)g(x) - f(a)g(a)}{x - a} &= \frac{f(x)g(x) - f(a)g(x) + f(a)g(x) - f(a)g(a)}{x - a} \\
   &= \frac{f(x) - f(a)}{x - a} \cdot g(x) + f(a) \cdot \frac{g(x) - g(a)}{x - a}.
   \end{aligned}$$
   Az $x \to a$ határértéket véve a határértékek műveleti szabályai szerint:
   $$(f \cdot g)'(a) = f'(a)g(a) + f(a)g'(a).$$

2. **Reciprok szabálya:** Mivel $g$ folytonos $a$-ban és $g(a) \neq 0$, az előjeltartás szerint $a$ egy környezetében $g(x) \neq 0$, így $\frac{1}{g}$ ott értelmezett. Ekkor $x \neq a$-ra:
   $$\frac{\frac{1}{g(x)} - \frac{1}{g(a)}}{x - a} = \frac{g(a) - g(x)}{(x - a)\,g(x)g(a)} = -\frac{g(x) - g(a)}{x - a} \cdot \frac{1}{g(x)g(a)}.$$
   Ha $x \to a$, az első tényező $-g'(a)$-hoz, a második (a $g$ folytonossága és $g(a) \neq 0$ miatt) $\frac{1}{g(a)^2}$-hez tart, tehát:
   $$\left(\frac{1}{g}\right)'(a) = -\frac{g'(a)}{g(a)^2}.$$

3. **Hányadosszabály:** Írjuk $\frac{f}{g}$-t $f \cdot \frac{1}{g}$ alakba, és alkalmazzuk az 1. és a 2. pontot:
   $$\left(\frac{f}{g}\right)'(a) = \left(f \cdot \frac{1}{g}\right)'(a) = f'(a) \cdot \frac{1}{g(a)} + f(a) \cdot \left(-\frac{g'(a)}{g(a)^2}\right) = \frac{f'(a)g(a) - f(a)g'(a)}{g(a)^2}. \qquad \blacksquare$$

---

## 3. feladat

a) Adja meg az
$$a_n = \frac{3n^3 - 2n^2}{4n^3 - 613}$$
sorozat határértékét, és a határérték definíciója alapján adott $\varepsilon > 0$-hoz keressen alkalmas $n_\varepsilon$ küszöbindexet! *(7 pont)*

b) Számítsa ki a
$$\lim_{n \to \infty} \left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right)$$
határértéket! *(3 pont)*

**Megoldás.**

### a) Határérték és $n_\varepsilon$ küszöbindex keresése

**A határérték: $\mathbf{A = \dfrac{3}{4}}$.**
**Alkalmas küszöbindex tetszőleges $\varepsilon > 0$-hoz: $\mathbf{n_\varepsilon = \max\left\{16,\ \left\lfloor \dfrac{1}{\varepsilon} \right\rfloor + 1\right\}}$.**

*Levezetés:*
1. **A határérték meghatározása:**
   Osszuk el a számlálót és a nevezőt $n^3$-nal:
   $$a_n = \frac{3 - \frac{2}{n}}{4 - \frac{613}{n^3}} \xrightarrow{n \to \infty} \frac{3 - 0}{4 - 0} = \frac{3}{4}.$$

2. **Az eltérés átalakítása:**
   A definíció szerint adott $\varepsilon > 0$-hoz olyan $n_\varepsilon \in \mathbb{N}^+$ küszöbindexet kell találnunk, amelyre minden $n \ge n_\varepsilon$ esetén $\left|a_n - \frac{3}{4}\right| < \varepsilon$. Hozzuk közös nevezőre a különbséget:
   $$a_n - \frac{3}{4} = \frac{3n^3 - 2n^2}{4n^3 - 613} - \frac{3}{4} = \frac{4(3n^3 - 2n^2) - 3(4n^3 - 613)}{4(4n^3 - 613)} = \frac{1839 - 8n^2}{4(4n^3 - 613)}.$$

3. **Felülbecslés egyszerű $1/n$ alakkal:**
   - *Számláló:* Ha $n \ge 16$, akkor $8n^2 \ge 8 \cdot 256 = 2048 > 1839$, tehát
     $$|1839 - 8n^2| = 8n^2 - 1839 < 8n^2.$$
   - *Nevező:* Ha $n \ge 7$, akkor $4n^3 \ge 4 \cdot 343 = 1372 > 2 \cdot 613 = 1226$, vagyis $613 < 2n^3$, amiből
     $$4n^3 - 613 > 4n^3 - 2n^3 = 2n^3 > 0 \implies 4(4n^3 - 613) > 8n^3.$$

   A két becslést egyesítve minden $n \ge 16$ esetén:
   $$\left|a_n - \frac{3}{4}\right| = \frac{|1839 - 8n^2|}{4(4n^3 - 613)} < \frac{8n^2}{8n^3} = \frac{1}{n}.$$

4. **A küszöbindex igazolása:**
   Legyen adott $\varepsilon > 0$, és válasszuk az
   $$n_\varepsilon := \max\left\{16,\ \left\lfloor \frac{1}{\varepsilon} \right\rfloor + 1\right\} \in \mathbb{N}^+$$
   küszöbindexet! Ha $n \ge n_\varepsilon$, akkor egyszerre teljesül:
   - $n \ge 16$, így a fenti becslés érvényes: $\left|a_n - \frac{3}{4}\right| < \frac{1}{n}$;
   - $n \ge \left\lfloor \frac{1}{\varepsilon} \right\rfloor + 1 > \frac{1}{\varepsilon}$, amiből $\frac{1}{n} < \varepsilon$.
   Összevetve minden $n \ge n_\varepsilon$-re:
   $$\left|a_n - \frac{3}{4}\right| < \frac{1}{n} < \varepsilon.$$
   Ezzel a definíció alapján igazoltuk, hogy $\lim_{n \to \infty} a_n = \frac{3}{4}$. $\blacksquare$

---

### b) Gyökös különbség határértéke

**Eredmény: $\mathbf{0}$.**

*Levezetés:*
A kifejezés „$\infty - \infty$” határozatlan alakú ($n \ge 2$-re valós, hiszen $n^2 - 2 \ge 2 > 0$). Bővítsünk a konjugálttal (gyöktelenítés):
$$\sqrt{n^2 + 2} - \sqrt{n^2 - 2} = \frac{\left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right)\left(\sqrt{n^2 + 2} + \sqrt{n^2 - 2}\right)}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} = \frac{(n^2 + 2) - (n^2 - 2)}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} = \frac{4}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}}.$$
Mivel minden $n \ge 2$-re $\sqrt{n^2 + 2} > n$ és $\sqrt{n^2 - 2} > 0$, fennáll a
$$0 < \frac{4}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} < \frac{4}{n}$$
becslés. Mivel $\lim_{n \to \infty} \frac{4}{n} = 0$, a rendőrelv szerint:
$$\lim_{n \to \infty} \left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right) = 0. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — $\varepsilon$–$n_\varepsilon$ becslési stratégia:**
- Racionális sorozatnál a közös nevezőre hozás után a számláló foka legalább eggyel kisebb a nevezőénél; ha egy rögzített $N_0$-tól a számlálót felülről $C_1 n^{k-1}$-nel, a nevezőt alulról $C_2 n^k$-val becsüljük, az eltérés $\frac{C}{n}$ alakra egyszerűsödik, amiből $n_\varepsilon = \max\{N_0, \lfloor C/\varepsilon \rfloor + 1\}$ azonnal adódik.
:::

---

## 4. feladat

a) Bizonyítsa be, hogy minden konvergens sorozat korlátos, továbbá hogy minden monoton és korlátos sorozat konvergens (határértéke $\sup$, ill. $\inf$)! Ennek alkalmazásával igazolja az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat konvergenciáját! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálható, illetve kétszer differenciálható függvények konvexitásának jellemzését az első derivált monotonitása, a második derivált előjele és az érintőegyenes segítségével! *(10 pont)*

**Megoldás.**

### a) Konvergens sorozat korlátossága, monoton korlátos sorozatok és az $(e_n)$ sorozat

#### 1. Minden konvergens sorozat korlátos

> **Tétel.** Ha az $(a_n)$ valós sorozat konvergens, akkor korlátos.

*Bizonyítás:*
Legyen $\lim_{n \to \infty} a_n = a \in \mathbb{R}$. Alkalmazzuk a konvergencia definícióját $\varepsilon = 1$-re: létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$ esetén $|a_n - a| < 1$. Ekkor a háromszög-egyenlőtlenség szerint minden $n \ge n_0$-ra:
$$|a_n| = |(a_n - a) + a| \le |a_n - a| + |a| < 1 + |a|.$$
Legyen
$$K := \max\bigl\{|a_1|,\ |a_2|,\ \dots,\ |a_{n_0 - 1}|,\ 1 + |a|\bigr\}$$
*(ha $n_0 = 1$, akkor $K := 1 + |a|$)*. Ekkor a sorozat első $n_0 - 1$ tagjára és az összes $n \ge n_0$ tagjára is teljesül $|a_n| \le K$, tehát $(a_n)$ korlátos. $\blacksquare$

#### 2. Monoton és korlátos sorozatok konvergenciája

> **Tétel.** Ha az $(a_n)$ sorozat monoton növekedő és felülről korlátos, akkor konvergens, és $\lim_{n \to \infty} a_n = \sup\{a_n : n \in \mathbb{N}^+\}$. Hasonlóan, ha $(a_n)$ monoton csökkenő és alulról korlátos, akkor konvergens, és $\lim_{n \to \infty} a_n = \inf\{a_n : n \in \mathbb{N}^+\}$.

*Bizonyítás:*
Tekintsük a monoton növekedő, felülről korlátos esetet! A $H = \{a_n : n \in \mathbb{N}^+\}$ halmaz nem üres és felülről korlátos, így a teljességi axióma szerint létezik $a := \sup H \in \mathbb{R}$.

Legyen $\varepsilon > 0$ tetszőleges. A szuprémum $\varepsilon$-os jellemzése szerint $a - \varepsilon$ nem felső korlátja $H$-nak, ezért létezik olyan $n_0 \in \mathbb{N}^+$ index, amelyre
$$a_{n_0} > a - \varepsilon.$$
Mivel $(a_n)$ monoton növekedő és $a$ felső korlátja $H$-nak, minden $n \ge n_0$ esetén:
$$a - \varepsilon < a_{n_0} \le a_n \le a < a + \varepsilon \implies |a_n - a| < \varepsilon.$$
Tehát $\lim_{n \to \infty} a_n = a = \sup\{a_n : n \in \mathbb{N}^+\}$.

A monoton csökkenő, alulról korlátos eset visszavezethető az előzőre a $b_n = -a_n$ sorozattal: ekkor $(b_n)$ monoton növekedő és felülről korlátos, tehát $b_n \to \sup\{-a_n\} = -\inf\{a_n\}$, amiből $a_n = -b_n \to \inf\{a_n\}$. $\blacksquare$

#### 3. Az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat konvergenciája

Megmutatjuk, hogy $(e_n)$ szigorúan monoton növekedő és felülről korlátos (például $4$-gyel), így a fenti tétel szerint konvergens.

1. **$(e_n)$ szigorúan monoton növekedő:**
   Alkalmazzuk a számtani–mértani közép közötti egyenlőtlenséget a következő $n + 1$ pozitív számra: $n$ darab $\left(1 + \frac{1}{n}\right)$ és egy darab $1$-es. Mivel $1 + \frac{1}{n} \neq 1$, az egyenlőtlenség szigorú:
   $$\sqrt[n+1]{\left(1 + \frac{1}{n}\right)^n \cdot 1} < \frac{n\left(1 + \frac{1}{n}\right) + 1}{n + 1} = \frac{n + 2}{n + 1} = 1 + \frac{1}{n + 1}.$$
   Mindkét oldalt $(n + 1)$-edik hatványra emelve:
   $$e_n = \left(1 + \frac{1}{n}\right)^n < \left(1 + \frac{1}{n + 1}\right)^{n+1} = e_{n+1}.$$

2. **$(e_n)$ felülről korlátos:**
   Vezessük be a $d_n = \left(1 + \frac{1}{n}\right)^{n+1}$ segédsorozatot, amelyre $\frac{1}{d_n} = \left(\frac{n}{n + 1}\right)^{n+1}$. Alkalmazzuk az AM–GM egyenlőtlenséget $n + 1$ darab $\frac{n}{n + 1}$ számra és egy darab $1$-esre (összesen $n + 2$ nem mind egyenlő pozitív szám):
   $$\sqrt[n+2]{\left(\frac{n}{n + 1}\right)^{n+1} \cdot 1} < \frac{(n + 1)\cdot\frac{n}{n + 1} + 1}{n + 2} = \frac{n + 1}{n + 2}.$$
   Az $(n + 2)$-edik hatványra emelve $\frac{1}{d_n} < \frac{1}{d_{n+1}}$, ahonnan reciprokot véve $d_n > d_{n+1}$, tehát $(d_n)$ szigorúan monoton csökkenő. Ebből minden $n \in \mathbb{N}^+$-ra:
   $$e_n < e_n \left(1 + \frac{1}{n}\right) = d_n \le d_1 = \left(1 + \frac{1}{1}\right)^2 = 4.$$

3. **Konvergencia:**
   Mivel $(e_n)$ szigorúan monoton növekedő és felülről korlátos ($2 = e_1 \le e_n < 4$), a 2. pont tétele alapján **konvergens**. Határértékét $e$-vel jelöljük ($2 < e \le 4$). $\blacksquare$

---

### b) Differenciálható és kétszer differenciálható függvények konvexitásának jellemzése

Legyen $I \subset \mathbb{R}$ nem elfajuló (legalább két pontú) intervallum, és $f : I \to \mathbb{R}$ differenciálható az $I$-n *(esetleges zárt végpontban a megfelelő féloldali deriváltat értve)*.

#### 1. Jellemzés az első derivált monotonitásával

> **Tétel.** Az $f$ függvény pontosan akkor **konvex** $I$-n, ha $f'$ **monoton növekedő** $I$-n (és pontosan akkor **szigorúan konvex**, ha $f'$ **szigorúan monoton növekedő** $I$-n).

*Bizonyítás:*
- **($\Rightarrow$):** Legyen $f$ konvex $I$-n, és $a < b$ ($a, b \in I$). Minden $x \in (a, b)$-re a konvexitás definíciója szerint $f(x) \le f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b)$, amiből átrendezéssel (és a pozitív $x - a$, ill. $b - x$ tényezőkkel való osztással) adódik a három húr lemma:
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a} \le \frac{f(b) - f(x)}{b - x}.$$
  A bal oldali egyenlőtlenségben $x \to a + 0$, a jobb oldaliban $x \to b - 0$ határátmenetet véve (a határérték rendezéstartása miatt):
  $$f'(a) \le \frac{f(b) - f(a)}{b - a} \le f'(b), \qquad (*)$$
  tehát $f'(a) \le f'(b)$, vagyis $f'$ monoton növekedő $I$-n. *(Szigorú konvexitás esetén tetszőleges közbülső $x_0 \in (a, b)$ ponttal $f'(a) \le \frac{f(x_0) - f(a)}{x_0 - a} < \frac{f(b) - f(a)}{b - a} \le f'(b)$, így $f'(a) < f'(b)$.)*

- **($\Leftarrow$):** Tegyük fel, hogy $f'$ monoton növekedő $I$-n, és legyenek $a < x < b$ ($a, b \in I$). Alkalmazzuk a Lagrange-féle középértéktételt az $[a, x]$ és $[x, b]$ intervallumokon! Léteznek $u \in (a, x)$ és $v \in (x, b)$ pontok úgy, hogy
  $$f'(u) = \frac{f(x) - f(a)}{x - a}, \qquad f'(v) = \frac{f(b) - f(x)}{b - x}.$$
  Mivel $u < x < v$, a feltevés szerint $f'(u) \le f'(v)$, tehát
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(x)}{b - x}.$$
  A pozitív $(x - a)(b - x)$ szorzattal beszorozva és rendezve:
  $$\bigl(f(x) - f(a)\bigr)(b - x) \le \bigl(f(b) - f(x)\bigr)(x - a) \implies f(x)(b - a) \le f(a)(b - a) + \bigl(f(b) - f(a)\bigr)(x - a),$$
  ahonnan $(b - a) > 0$-val osztva:
  $$f(x) \le f(a) + \frac{f(b) - f(a)}{b - a}(x - a),$$
  ami éppen $f$ konvexitásának definíciója. *(Ha $f'$ szigorúan monoton növekedő, akkor $f'(u) < f'(v)$, így szigorú egyenlőtlenség adódik.)* $\blacksquare$

#### 2. Jellemzés a második derivált előjelével

> **Tétel.** Ha $f$ kétszer differenciálható az $I$ intervallumon, akkor
> $$f \text{ konvex } I\text{-n} \iff f''(x) \ge 0 \text{ minden } x \in I\text{-re}.$$
> Továbbá ha $f''(x) > 0$ az $I$ minden belső pontjában, akkor $f$ szigorúan konvex $I$-n *(a megfordítás nem igaz, pl. $f(x) = x^4$-re $f''(0) = 0$)*.

*Bizonyítás:*
Az 1. tétel szerint $f$ pontosan akkor konvex $I$-n, ha $f'$ monoton növekedő $I$-n. Alkalmazva a monotonitási tételt a differenciálható $g = f'$ függvényre ($g' = f''$):
- $g$ pontosan akkor monoton növekedő $I$-n, ha $g' \ge 0$ az $I$-n (ugyanis ha $g$ növekedő, differenciahányadosai $\ge 0$, így $g' \ge 0$; megfordítva, ha $g' \ge 0$, a Lagrange-tétel miatt $g(b) - g(a) = g'(c)(b - a) \ge 0$ minden $a < b$-re);
- ha $g' = f'' > 0$ az $I$ belsejében, akkor a Lagrange-tétel miatt $g = f'$ szigorúan monoton növekedő $I$-n, amiből az 1. tétel szerint $f$ szigorúan konvex $I$-n. $\blacksquare$

#### 3. Jellemzés az érintőegyenessel

> **Tétel.** Az $I$-n differenciálható $f$ pontosan akkor konvex $I$-n, ha minden $a \in I$ pontban húzott érintőegyenes a grafikon **alatt** halad, azaz minden $a, x \in I$ esetén:
> $$f(x) \ge f(a) + f'(a)(x - a).$$

*Bizonyítás:*
- **($\Rightarrow$):** Legyen $f$ konvex $I$-n, és $a, x \in I$.
  - Ha $x = a$, egyenlőség áll.
  - Ha $x > a$, akkor a fenti $(*)$ bal oldali egyenlőtlenségéből (az $a < x$ párra) $f'(a) \le \frac{f(x) - f(a)}{x - a}$, ahonnan a pozitív $(x - a)$-val szorozva $f(x) \ge f(a) + f'(a)(x - a)$.
  - Ha $x < a$, akkor a $(*)$ jobb oldali egyenlőtlenségéből (az $x < a$ párra) $\frac{f(a) - f(x)}{a - x} \le f'(a)$, ahonnan a pozitív $(a - x)$-szel szorozva $f(a) - f(x) \le f'(a)(a - x)$, és átrendezve ismét $f(x) \ge f(a) + f'(a)(x - a)$.

- **($\Leftarrow$):** Tegyük fel, hogy minden $u, v \in I$-re $f(v) \ge f(u) + f'(u)(v - u)$. Legyenek $a < b$ ($a, b \in I$). A feltételt először $u = a, v = b$, majd $u = b, v = a$ választással felírva:
  $$f(b) - f(a) \ge f'(a)(b - a) \implies \frac{f(b) - f(a)}{b - a} \ge f'(a),$$
  $$f(a) - f(b) \ge f'(b)(a - b) \implies f(b) - f(a) \le f'(b)(b - a) \implies \frac{f(b) - f(a)}{b - a} \le f'(b).$$
  A kettőt összevetve $f'(a) \le f'(b)$, tehát $f'$ monoton növekedő $I$-n, így az 1. tétel alapján $f$ konvex $I$-n. $\blacksquare$

::: elmelet
**Elméleti háttér — a három jellemzés összekapcsolódása:**
- A bizonyítás lánca jól áttekinthető: a húrmeredekségek monotonitása adja a $(*)$ kettős egyenlőtlenséget, amely egyszerre bizonyítja az $f'$ monotonitását és az érintő alulmaradását; a visszairányokban pedig a Lagrange-tétel, illetve a két végponti érintő-egyenlőtlenség zárja be a kört.
- Konkáv függvényekre ugyanezek az ekvivalenciák fordított egyenlőtlenségekkel ($f'$ monoton csökkenő, $f'' \le 0$, érintők a grafikon fölött) teljesülnek, hiszen $f$ konkáv $\iff -f$ konvex.
:::
