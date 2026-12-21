# Minta vizsga 11 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #11 | Lefedett vizsgatételek: 17 (2. rész), 26 (2. rész), 34/39 (kieg.), 40 (1. rész), 41)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** féloldali határérték, szuprémum vs. maximum, kompozíció határértéke ($[f(x)]$), lokális minimum szakadási helyen, töréspont és differenciálhatóság, $e^3$-hoz tartó sorozat, hiperbolikus tangens határértéke és hiperbolikus koszinusz deriválása, folytonos gyengén konvex függvény konvexitása, $x^{1/x}$ határértéke, korlátos sorozat vs. Cauchy-sorozat, trigonometrikus sorozat $\liminf$-je, ferde aszimptota, sehol sem folytonos Darboux-függvény, Newton-féle lehűlés határértéke.
- **Határérték-tulajdonságok, hiperbolikus függvények és elemi differenciálegyenletek:** a függvényhatárérték egyértelműsége, lokális korlátossága, előjeltartása és a rendőrelv; $\operatorname{sh}, \operatorname{ch}, \operatorname{th}, \operatorname{cth}$ és $\operatorname{arsh}$ képlete, deriváltja; $f''' \equiv 0$ összes megoldása és a Newton-féle lehűlési differenciálegyenlet megoldásának egyértelműsége.
- **Teljes függvényvizsgálat:** a $\frac{x^2}{x - 1}$ racionális törtfüggvény vizsgálata (pólus, ferde aszimptota polinomosztással, első és második derivált, értékkészlet, összefoglaló táblázat és vázlat).
- **Az $e$ szám sor-előállítása, kamatos kamat és minden intervallumon minden értéket felvevő függvény:** $e = \sum_{k=0}^{\infty}\frac{1}{k!}$ közvetlen bizonyítása a binomiális tétellel, $\lim_{n\to\infty}(1 + \frac{x}{n})^n = e^x$ és a folytonos kamatozás modellje, valamint a bináris jegyátlagok $\limsup$-jával konstruált, minden részintervallumon szürjektív függvény.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($1{,}5$) | **1/f** | **D** ($e^3$) | **1/k** | **N** |
| **1/b** | **E** (N.L.) | **1/g** | **D** ($1$) | **1/l** | **A** ($-1$) |
| **1/c** | **C** ($1$) | **1/h** | **$3\operatorname{sh}(3x)$** | **1/m** | **C** ($y = x + 2$) |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **I** |
| **1/e** | **N** | **1/j** | **B** ($1$) | **1/o** | **B** ($20$) |

*Részletes indoklások:*

- **1/a — C ($1{,}5$).** Az ábrán $x$-szel jobbról tartva $1$-hez ($x \to 1 + 0$) az $(1, 2]$-n haladó egyenes szakasz az $(1;\, 1{,}5)$ üres karikába érkezik. Tehát $\lim_{x \to 1 + 0} f(x) = 1{,}5$.

- **1/b — E (N.L.).** A $[-2, 3]$ intervallumon minden $x$-re $0 \le f(x) < 2$, ugyanakkor $\lim_{x \to 1 - 0} f(x) = 2$. Így az értékkészlet $R(f) = [0, 2)$ nem zárt: $\sup_{[-2, 3]} f = 2$, de a $2$ értéket a függvény sehol sem veszi fel (az $(1, 2)$ pontban üres karika van, és $f(1) = 0{,}5$), tehát a maximum **nem létezik**.

- **1/c — C ($1$).** Az $x = 1$ pont egy elég kis pontozott környezetében, például a $(0, 2) \setminus \{1\}$ halmazon:
  - ha $x \in (0, 1)$, akkor $1{,}5 < f(x) < 2$, így $g(f(x)) = [f(x)] = 1$;
  - ha $x \in (1, 2)$, akkor $1 < f(x) < 1{,}5$, így itt is $g(f(x)) = [f(x)] = 1$.
  Tehát $g(f(x)) \equiv 1$ a $(0, 2) \setminus \{1\}$ pontozott környezeten, függetlenül attól, hogy $\lim_{x \to 1} f(x)$ nem létezik és $[f(1)] = [0{,}5] = 0$. Ezért $\lim_{x \to 1} g(f(x)) = 1$.

- **1/d — I (igen).** Az $x = 1$ pont $(0, 2)$ nyílt környezetében minden $x \neq 1$ esetén $f(x) > 1 > 0{,}5 = f(1)$. Tehát a definíció szerint $x = 1$ szigorú lokális minimumhelye az $f$ függvénynek (a szakadás ellenére!).

- **1/e — N (nem).** Az $x = -1$ pontban a grafikonnak éles töréspontja van: balról a $-1$ meredekségű egyenes érkezik ($f'_-(-1) = -1$), jobbról viszont pozitív meredekséggel indul a parabola ($f'_+(-1) = 2$). Mivel a két féloldali derivált nem egyenlő, $f$ nem differenciálható az $x = -1$ pontban.

- **1/f — D ($e^3$).** Alakítsuk át a törtsorozatot ($n \ge 2$): $\frac{n + 2}{n - 1} = 1 + \frac{3}{n - 1}$. A $k = n - 1 \to \infty$ jelöléssel és a $\lim_{k \to \infty}\left(1 + \frac{b}{k}\right)^k = e^b$ nevezetes határértékkel:
  $$\lim_{n \to \infty}\left(\frac{n + 2}{n - 1}\right)^n = \lim_{k \to \infty}\left(1 + \frac{3}{k}\right)^{k + 1} = \lim_{k \to \infty}\left(1 + \frac{3}{k}\right)^k \cdot \left(1 + \frac{3}{k}\right) = e^3 \cdot 1 = e^3.$$

- **1/g — D ($1$).** A $\operatorname{th} x$ exponenciális definíciójával, a számlálót és a nevezőt $e^x$-szel elosztva:
  $$\lim_{x \to +\infty} \operatorname{th} x = \lim_{x \to +\infty} \frac{e^x - e^{-x}}{e^x + e^{-x}} = \lim_{x \to +\infty} \frac{1 - e^{-2x}}{1 + e^{-2x}} = \frac{1 - 0}{1 + 0} = 1.$$

- **1/h — $3\operatorname{sh}(3x)$.** Mivel $(\operatorname{ch} u)' = \operatorname{sh} u$ (nincs mínusz előjel!), a láncszabállyal:
  $$\bigl(\operatorname{ch}(3x)\bigr)' = \operatorname{sh}(3x) \cdot (3x)' = 3\operatorname{sh}(3x).$$

- **1/i — I (igen).** Folytonos függvény esetén a gyenge konvexitás ekvivalens a konvexitással: teljes indukcióval először minden $p = \frac{k}{2^m}$ diadikus racionális súlyra igazolható a Jensen-egyenlőtlenség, majd a diadikus számok sűrűségével és $f$ folytonosságával tetszőleges $\lambda \in (0, 1)$-re is átöröklődik.

- **1/j — B ($1$).** Írjuk át $e$-alapú exponenciális alakra ($x > 0$): $x^{1/x} = e^{\frac{\log x}{x}}$. Mivel a L'Hospital-szabállyal (vagy a növekedési hierarchiával) $\lim_{x \to +\infty} \frac{\log x}{x} = 0$, az exponenciális függvény folytonossága miatt:
  $$\lim_{x \to +\infty} x^{1/x} = e^0 = 1.$$

- **1/k — N (nem).** A korlátosság szükséges, de nem elégséges feltétele a Cauchy-tulajdonságnak ($\mathbb{R}$-ben a Cauchy-sorozatok pontosan a konvergens sorozatok). Klasszikus ellenpélda az $a_n = (-1)^n$ sorozat, amely korlátos ($|a_n| \le 1$), de $|a_{n+1} - a_n| = 2$ minden $n$-re, így nem Cauchy-sorozat.

- **1/l — A ($-1$).** A $\cos\!\left(\frac{n\pi}{2}\right)$ sorozat tagjai $4$-periodikusan ismétlődnek: $0, -1, 0, 1, 0, -1, 0, 1, \dots$ Így a sorozat sűrűsödési értékei pontosan $\{-1, 0, 1\}$, ezek legkisebbike $\liminf_{n \to \infty} \cos\!\left(\frac{n\pi}{2}\right) = -1$.

- **1/m — C ($y = x + 2$).** Polinomosztással (mivel $x^2 + 3 = (x - 2)(x + 2) + 7$):
  $$f(x) = \frac{x^2 + 3}{x - 2} = x + 2 + \frac{7}{x - 2}.$$
  Mivel $\lim_{x \to \pm\infty} \frac{7}{x - 2} = 0$, az **$y = x + 2$** egyenes ferde aszimptota mindkét irányban.

- **1/n — I (igen).** A 41. tétel (lásd jelen feladatsor 4/b feladatát!) éppen egy olyan $f : [0, 1] \to \mathbb{R}$ függvényt konstruál, amely minden nem elfajuló részintervallumon minden valós értéket felvesz, így Darboux-tulajdonságú, de sehol sem folytonos.

- **1/o — B ($20$).** A $T'(t) = -2(T(t) - 20)$, $T(0) = 100$ kezdetiérték-probléma egyetlen megoldása $T(t) = 20 + 80 e^{-2t}$, amelyre $t \to +\infty$ esetén $e^{-2t} \to 0$, tehát $\lim_{t \to +\infty} T(t) = 20$ (a környezeti hőmérséklet).

::: elmelet
**Elméleti háttér — miért nem létezik maximum a $[-2, 3]$ intervallumon (1/b)?**
A Weierstrass-tétel a korlátos zárt intervallumon való **folytonosságot** követeli meg: az ábrán látható $f$ függvény a $[-2, 3]$ zárt intervallumon korlátos ugyan, de az $x = 1$ helyen szakad, így nem kell felvennie a szuprémumát. Az 1/c kérdés pedig ismét mutatja, hogy az egészrész-függvénnyel való kompozíció eltüntetheti a belső függvény ugrását, ha a belső függvény értékei egy pontozott környezetben ugyanabba a $[k, k + 1)$ intervallumba esnek (itt a $(0, 2) \setminus \{1\}$ pontozott környezeten $1 < f(x) < 2$, még úgy is, hogy a bal oldali határérték éppen a $2$ jobb végpont, hiszen $f(x)$ alulról tart $2$-höz).
:::

---

## 2. feladat

a) Mondja ki és bizonyítsa a függvényhatárérték egyértelműségét, lokális korlátosságát, előjeltartását és a függvényekre vonatkozó rendőrelvet! *(5 pont)*

b) Definiálja a $\operatorname{sh} x$, $\operatorname{ch} x$, $\operatorname{th} x$ és $\operatorname{cth} x$ hiperbolikus függvényeket, bizonyítsa a $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ és az $\operatorname{sh}(x + y)$ addíciós azonosságot, valamint vezesse le az $\operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right)$ képletet és deriváltját! *(5 pont)*

c) Határozza meg és bizonyítsa az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldását! Oldja meg a Newton-féle lehűlési törvény $T'(t) = -k\bigl(T(t) - T_0\bigr)$ differenciálegyenletét ($T(0) = T_{\text{kezdő}}$ kezdeti feltétellel), igazolva a megoldás egyértelműségét! *(5 pont)*

**Megoldás.**

### a) A függvényhatárérték alaptulajdonságai

Az alábbi négy tételt a véges $\alpha = a \in \mathbb{R}$, véges határértékű esetre mondjuk ki és bizonyítjuk közvetlenül az $\varepsilon$–$\delta$ definícióból (megjegyezve, hogy a bővített $\alpha \in \{a - 0, a, a + 0, -\infty, +\infty\}$ esetek pontosan ugyanígy adódnak a megfelelő pontozott környezetekkel, illetve az átviteli elvvel a sorozatok megfelelő tételeiből is azonnal következnek). Tegyük fel, hogy a szereplő függvények értelmezve vannak $a$ egy $\dot{U} = \dot{B}(a, \delta_0)$ pontozott környezetében.

1. **A határérték egyértelműsége:**
   > **Tétel.** Ha $\displaystyle\lim_{x \to a} f(x) = b_1 \in \mathbb{R}$ és $\displaystyle\lim_{x \to a} f(x) = b_2 \in \mathbb{R}$, akkor $b_1 = b_2$.

   *Bizonyítás.* Tegyük fel indirekt, hogy $b_1 \neq b_2$, és legyen $\varepsilon := \dfrac{|b_1 - b_2|}{2} > 0$. A határérték definíciója szerint létezik $\delta_1, \delta_2 > 0$ úgy, hogy
   - $x \in \dot{B}(a, \delta_1) \cap \dot{U} \implies |f(x) - b_1| < \varepsilon$,
   - $x \in \dot{B}(a, \delta_2) \cap \dot{U} \implies |f(x) - b_2| < \varepsilon$.
   Legyen $\delta := \min\{\delta_0, \delta_1, \delta_2\} > 0$, és válasszunk egy $x \in \dot{B}(a, \delta)$ pontot (pl. $x = a + \frac{\delta}{2}$). Ekkor a háromszög-egyenlőtlenség szerint:
   $$|b_1 - b_2| = \bigl|(b_1 - f(x)) + (f(x) - b_2)\bigr| \le |f(x) - b_1| + |f(x) - b_2| < \varepsilon + \varepsilon = |b_1 - b_2|,$$
   ami ellentmondás. Tehát $b_1 = b_2$. $\blacksquare$

2. **Lokális korlátosság:**
   > **Tétel.** Ha létezik a véges $\displaystyle\lim_{x \to a} f(x) = b \in \mathbb{R}$ határérték, akkor $f$ lokálisan korlátos $a$ egy pontozott környezetében, azaz létezik $\delta > 0$ és $K > 0$, hogy minden $x \in \dot{B}(a, \delta)$ esetén $|f(x)| \le K$.

   *Bizonyítás.* Alkalmazzuk a határérték definícióját $\varepsilon = 1$-re: létezik olyan $0 < \delta \le \delta_0$, amelyre minden $x \in \dot{B}(a, \delta)$ esetén $|f(x) - b| < 1$. A háromszög-egyenlőtlenség szerint ekkor:
   $$|f(x)| = \bigl|(f(x) - b) + b\bigr| \le |f(x) - b| + |b| < 1 + |b|.$$
   A $K := |b| + 1$ választással $f$ korlátos $\dot{B}(a, \delta)$-n. $\blacksquare$

3. **Előjeltartás:**
   > **Tétel.** Ha $\displaystyle\lim_{x \to a} f(x) = b > 0$ (ill. $b < 0$), akkor létezik olyan $\delta > 0$, hogy minden $x \in \dot{B}(a, \delta)$ esetén $f(x) > \dfrac{b}{2} > 0$ (ill. $f(x) < \dfrac{b}{2} < 0$).

   *Bizonyítás.* Legyen $b > 0$, és válasszuk $\varepsilon := \dfrac{b}{2} > 0$-t a határérték definíciójában! Ekkor létezik $0 < \delta \le \delta_0$ úgy, hogy minden $x \in \dot{B}(a, \delta)$ esetén $|f(x) - b| < \frac{b}{2}$, ahonnan
   $$f(x) > b - \frac{b}{2} = \frac{b}{2} > 0.$$
   ($b < 0$ esetén a $-f$ függvényre alkalmazva, vagy $\varepsilon = \frac{|b|}{2}$ választással $f(x) < \frac{b}{2} < 0$ adódik.) $\blacksquare$

4. **Rendőrelv függvényekre:**
   > **Tétel (rendőrelv).** Ha $a$ egy $\dot{U} = \dot{B}(a, \delta_0)$ pontozott környezetében minden $x \in \dot{U}$-ra $f(x) \le g(x) \le h(x)$, és $\displaystyle\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = b \in \mathbb{R}$, akkor létezik $\displaystyle\lim_{x \to a} g(x)$ is, és értéke $b$.

   *Bizonyítás.* Legyen $\varepsilon > 0$ tetszőleges. A feltételek szerint léteznek $\delta_1, \delta_2 > 0$ számok úgy, hogy:
   - $x \in \dot{B}(a, \delta_1) \cap \dot{U} \implies b - \varepsilon < f(x) < b + \varepsilon$,
   - $x \in \dot{B}(a, \delta_2) \cap \dot{U} \implies b - \varepsilon < h(x) < b + \varepsilon$.
   Válasszuk $\delta := \min\{\delta_0, \delta_1, \delta_2\} > 0$-t. Ekkor minden $x \in \dot{B}(a, \delta)$ esetén:
   $$b - \varepsilon < f(x) \le g(x) \le h(x) < b + \varepsilon \implies |g(x) - b| < \varepsilon.$$
   Mivel $\varepsilon > 0$ tetszőleges volt, $\lim_{x \to a} g(x) = b$. $\blacksquare$

---

### b) Hiperbolikus függvények, azonosságok és az $\operatorname{arsh} x$ függvény

1. **Definíciók:**
   $$\operatorname{sh} x := \frac{e^x - e^{-x}}{2} \quad (x \in \mathbb{R}), \qquad \operatorname{ch} x := \frac{e^x + e^{-x}}{2} \quad (x \in \mathbb{R}),$$
   $$\operatorname{th} x := \frac{\operatorname{sh} x}{\operatorname{ch} x} = \frac{e^x - e^{-x}}{e^x + e^{-x}} \quad (x \in \mathbb{R}), \qquad \operatorname{cth} x := \frac{\operatorname{ch} x}{\operatorname{sh} x} = \frac{e^x + e^{-x}}{e^x - e^{-x}} \quad (x \in \mathbb{R} \setminus \{0\}).$$

2. **A $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ azonosság bizonyítása:**
   $$\operatorname{ch}^2 x - \operatorname{sh}^2 x = \left(\frac{e^x + e^{-x}}{2}\right)^2 - \left(\frac{e^x - e^{-x}}{2}\right)^2 = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1. \quad \blacksquare$$

3. **Az $\operatorname{sh}(x + y)$ addíciós azonosság bizonyítása:**
   Állítás: $\operatorname{sh}(x + y) = \operatorname{sh} x \operatorname{ch} y + \operatorname{ch} x \operatorname{sh} y$ minden $x, y \in \mathbb{R}$-re.
   A jobb oldalt a definíciókkal kibontva:
   $$\begin{aligned}
   \operatorname{sh} x \operatorname{ch} y + \operatorname{ch} x \operatorname{sh} y
   &= \frac{e^x - e^{-x}}{2} \cdot \frac{e^y + e^{-y}}{2} + \frac{e^x + e^{-x}}{2} \cdot \frac{e^y - e^{-y}}{2} \\
   &= \frac{\bigl(e^{x+y} + e^{x-y} - e^{-x+y} - e^{-x-y}\bigr) + \bigl(e^{x+y} - e^{x-y} + e^{-x+y} - e^{-x-y}\bigr)}{4} \\
   &= \frac{2e^{x+y} - 2e^{-(x+y)}}{4} = \frac{e^{x+y} - e^{-(x+y)}}{2} = \operatorname{sh}(x + y). \qquad \blacksquare
   \end{aligned}$$

4. **Az $\operatorname{arsh} x$ logaritmikus képlete és deriváltja:**
   Mivel $\operatorname{sh} : \mathbb{R} \to \mathbb{R}$ szigorúan monoton növekedő ($e^x$ szigorúan nő, $-e^{-x}$ szigorúan nő), folytonos, és $\lim_{t \to \pm\infty} \operatorname{sh} t = \pm\infty$, ezért bijekció $\mathbb{R}$ és $\mathbb{R}$ között; inverze az $\operatorname{arsh} : \mathbb{R} \to \mathbb{R}$ függvény.

   Adott $x \in \mathbb{R}$-re keressük azt az egyetlen $y = \operatorname{arsh} x \in \mathbb{R}$ számot, amelyre $\operatorname{sh} y = x$. Az $u := e^y > 0$ jelöléssel:
   $$x = \frac{u - u^{-1}}{2} \iff 2xu = u^2 - 1 \iff u^2 - 2xu - 1 = 0.$$
   A másodfokú egyenlet megoldóképletével:
   $$u = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{x^2 + 1}.$$
   Mivel minden $x \in \mathbb{R}$-re $\sqrt{x^2 + 1} > \sqrt{x^2} = |x| \ge x$, a „$-$” előjelű gyök negatív ($x - \sqrt{x^2 + 1} < 0$), míg $u = e^y > 0$ miatt csak a „$+$” előjelű gyök felel meg:
   $$e^y = x + \sqrt{x^2 + 1} \implies y = \operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right).$$

   **A derivált meghatározása:**
   *1. módszer (közvetlen deriválással a logaritmikus képletből):*
   $$\begin{aligned}
   (\operatorname{arsh} x)' &= \frac{1}{x + \sqrt{x^2 + 1}} \cdot \left(1 + \frac{2x}{2\sqrt{x^2 + 1}}\right) \\
   &= \frac{1}{x + \sqrt{x^2 + 1}} \cdot \frac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}} = \frac{1}{\sqrt{x^2 + 1}} \qquad (\forall x \in \mathbb{R}).
   \end{aligned}$$
   *(2. módszer — az inverz függvény deriválási szabályával: $(\operatorname{sh} y)' = \operatorname{ch} y = \sqrt{1 + \operatorname{sh}^2 y} > 0$, így $(\operatorname{arsh} x)' = \frac{1}{\operatorname{ch}(\operatorname{arsh} x)} = \frac{1}{\sqrt{1 + x^2}}$.)* $\blacksquare$

---

### c) Az $f'''(x) = 0$ egyenlet és a Newton-féle lehűlési törvény

#### 1. Az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldása

**A megoldások pontosan a legfeljebb másodfokú polinomok:**
$$\mathbf{f(x) = c_2 x^2 + c_1 x + c_0} \qquad (c_0, c_1, c_2 \in \mathbb{R}).$$

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** Ha $f(x) = c_2 x^2 + c_1 x + c_0$, akkor $f'(x) = 2c_2 x + c_1$, $f''(x) = 2c_2$, és $f'''(x) = 0$ minden $x \in \mathbb{R}$-re.
- **Csak ezek a megoldások:** Tegyük fel, hogy $f : \mathbb{R} \to \mathbb{R}$ háromszor differenciálható, és $f'''(x) = 0$ minden $x \in \mathbb{R}$-re. Felhasználjuk a Lagrange-középértéktétel következményét: *ha egy differenciálható függvény deriváltja azonosan $0$ az $\mathbb{R}$ intervallumon, akkor a függvény állandó $\mathbb{R}$-en.*
  1. Mivel $(f'')'(x) = f'''(x) = 0$ minden $x \in \mathbb{R}$-re, létezik $A \in \mathbb{R}$, hogy $f''(x) = A$ ($\forall x \in \mathbb{R}$).
  2. Ekkor $\bigl(f'(x) - Ax\bigr)' = f''(x) - A = 0$ minden $x \in \mathbb{R}$-re, tehát létezik $B \in \mathbb{R}$, hogy $f'(x) - Ax = B$, azaz $f'(x) = Ax + B$.
  3. Végül $\left(f(x) - \frac{A}{2}x^2 - Bx\right)' = f'(x) - Ax - B = 0$ minden $x \in \mathbb{R}$-re, tehát létezik $C \in \mathbb{R}$, hogy
     $$f(x) = \frac{A}{2}x^2 + Bx + C.$$
  A $c_2 := \frac{A}{2}$, $c_1 := B$, $c_0 := C$ jelöléssel pontosan $f(x) = c_2 x^2 + c_1 x + c_0$ adódik. $\blacksquare$

#### 2. A Newton-féle lehűlési törvény differenciálegyenlete

Tekintsük a $T'(t) = -k\bigl(T(t) - T_0\bigr)$ ($t \in \mathbb{R}$, $k, T_0 \in \mathbb{R}$ állandók) differenciálegyenletet a $T(0) = T_{\text{kezdő}}$ kezdeti feltétellel.

**Az egyetlen megoldás:**
$$\mathbf{T(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}} \qquad (t \in \mathbb{R}).$$

*Bizonyítás (létezés és egyértelműség):*
1. **A megadott függvény megoldás:** Ha $T(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}$, akkor:
   - $T'(t) = -k(T_{\text{kezdő}} - T_0)e^{-kt} = -k\bigl(T(t) - T_0\bigr)$ minden $t \in \mathbb{R}$-re;
   - $T(0) = T_0 + (T_{\text{kezdő}} - T_0)e^0 = T_{\text{kezdő}}$.
2. **Egyértelműség (más megoldás nincs):** Tegyük fel, hogy $T : \mathbb{R} \to \mathbb{R}$ tetszőleges megoldása a kezdetiérték-problémának. Vezessük be a hőmérséklet-különbségre az $u(t) := T(t) - T_0$ segédfüggvényt; ekkor $u'(t) = T'(t) = -k\,u(t)$ és $u(0) = T_{\text{kezdő}} - T_0$.
   Tekintsük most a
   $$g(t) := u(t)\,e^{kt} \qquad (t \in \mathbb{R})$$
   segédfüggvényt! A szorzat- és láncszabály szerint minden $t \in \mathbb{R}$-re:
   $$g'(t) = u'(t)\,e^{kt} + u(t)\cdot k\,e^{kt} = \bigl(-k\,u(t) + k\,u(t)\bigr)e^{kt} = 0.$$
   Mivel $g' \equiv 0$ az $\mathbb{R}$ intervallumon, $g$ állandó: létezik olyan $C \in \mathbb{R}$, hogy $u(t)e^{kt} = C$, azaz $u(t) = C e^{-kt}$ minden $t \in \mathbb{R}$-re. A $t = 0$ helyettesítéssel $C = u(0) = T_{\text{kezdő}} - T_0$, tehát egyértelműen:
   $$T(t) = T_0 + u(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az exponenciális integráló tényező trükkje:**
Az $u' = -ku$ egyenletnél azért szoroztunk $e^{kt}$-vel, mert $(u(t)e^{kt})' = (u'(t) + ku(t))e^{kt} = 0$, így integrálszámítás nélkül, pusztán a Lagrange-középértéktétel „$g' \equiv 0 \implies g \equiv C$” következményével megkapjuk az összes megoldást és az egyértelműséget is.
:::

---

## 3. feladat

Végezze el az
$$f(x) = \frac{x^2}{x - 1}$$
függvény teljes függvényvizsgálatát (értelmezési tartomány, tengelymetszetek, paritás, határértékek és aszimptoták, első derivált / monotonitás / szélsőértékek, második derivált / konvexitás / inflexiós pontok, értékkészlet, összefoglaló táblázat és grafikon vázolása)! *(10 pont)*

**Megoldás.**

1. **Értelmezési tartomány és folytonosság:**
   A nevező pontosan $x = 1$ esetén $0$, tehát
   $$D_f = \mathbb{R} \setminus \{1\} = (-\infty, 1) \cup (1, +\infty).$$
   Racionális törtfüggvényként $D_f$-en mindenütt folytonos és tetszőlegesen sokszor differenciálható.

2. **Paritás, periodicitás:**
   Mivel $D_f$ nem szimmetrikus az origóra ($-1 \in D_f$, de $1 \notin D_f$), a függvény **sem páros, sem páratlan**; továbbá nem periodikus (hiszen pl. egyetlen pólusa van, ill. $\lim_{x \to +\infty} f(x) = +\infty$).

3. **Tengelymetszetek és előjel:**
   - $y$-tengelymetszet ($x = 0$): $f(0) = \frac{0}{-1} = 0 \implies (0;\, 0)$.
   - $x$-tengelymetszet ($f(x) = 0$): $x^2 = 0 \iff x = 0 \implies$ egyetlen zérushelye az origó, $(0;\, 0)$.
   - Előjel: $x < 1$, $x \neq 0$ esetén $f(x) < 0$; $x > 1$ esetén $f(x) > 0$.

4. **Határértékek és aszimptoták:**
   - **Függőleges aszimptota ($x = 1$):** Mivel $x \to 1$ esetén a számláló $x^2 \to 1 > 0$, míg a nevező $x - 1 \to 0^\mp$:
     $$\lim_{x \to 1^-} \frac{x^2}{x - 1} = -\infty, \qquad \lim_{x \to 1^+} \frac{x^2}{x - 1} = +\infty.$$
     Tehát az **$x = 1$** egyenes kétoldali függőleges aszimptota (pólus).
   - **Határértékek a végtelenben és ferde aszimptota ($x \to \pm\infty$):**
     Polinomosztással (hiszen $x^2 = (x^2 - 1) + 1 = (x - 1)(x + 1) + 1$):
     $$f(x) = \frac{x^2}{x - 1} = x + 1 + \frac{1}{x - 1}.$$
     Innen azonnal látszik, hogy $\lim_{x \to -\infty} f(x) = -\infty$ és $\lim_{x \to +\infty} f(x) = +\infty$, továbbá a ferde aszimptota paraméterei:
     $$m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \frac{x}{x - 1} = 1, \qquad b = \lim_{x \to \pm\infty} \bigl(f(x) - x\bigr) = \lim_{x \to \pm\infty} \left(1 + \frac{1}{x - 1}\right) = 1.$$
     Tehát az **$y = x + 1$** egyenes ferde aszimptota mindkét irányban ($x \to \pm\infty$). Mivel $f(x) - (x + 1) = \frac{1}{x - 1}$, a görbe $x < 1$-re az aszimptota *alatt*, $x > 1$-re pedig az aszimptota *fölött* halad. Vízszintes aszimptota nincs.

5. **Első derivált, monotonitás és szélsőértékek:**
   Az $f(x) = x + 1 + (x - 1)^{-1}$ alakot (vagy a hányadosszabályt) deriválva:
   $$f'(x) = 1 - \frac{1}{(x - 1)^2} = \frac{(x - 1)^2 - 1}{(x - 1)^2} = \frac{x^2 - 2x}{(x - 1)^2} = \frac{x(x - 2)}{(x - 1)^2} \qquad (x \neq 1).$$
   Mivel $(x - 1)^2 > 0$, $f'$ előjelét a számláló $x(x - 2)$ szorzat határozza meg. Stacionárius pontok ($f'(x) = 0$): $x_1 = 0$ és $x_2 = 2$.
   - $x \in (-\infty, 0) \implies f'(x) > 0$: $f$ szigorúan monoton növekedő $(-\infty, 0]$-n.
   - $x \in (0, 1) \implies f'(x) < 0$: $f$ szigorúan monoton csökkenő $[0, 1)$-en.
   - $x \in (1, 2) \implies f'(x) < 0$: $f$ szigorúan monoton csökkenő $(1, 2]$-n.
   - $x \in (2, +\infty) \implies f'(x) > 0$: $f$ szigorúan monoton növekedő $[2, +\infty)$-en.
   - **Szélsőértékek:**
     - $x = 0$: $f'$ előjelet vált $+$-ról $-$-ra $\implies$ **lokális maximum**, $f(0) = 0$, pont: $(0;\, 0)$.
     - $x = 2$: $f'$ előjelet vált $-$-ról $+$-ra $\implies$ **lokális minimum**, $f(2) = \frac{4}{1} = 4$, pont: $(2;\, 4)$.
     - Abszolút (globális) szélsőértéke nincs, hiszen $\lim_{x \to \pm\infty} f(x) = \pm\infty$.

6. **Második derivált, konvexitás és inflexiós pontok:**
   Az $f'(x) = 1 - (x - 1)^{-2}$ alakot deriválva:
   $$f''(x) = \frac{2}{(x - 1)^3} \qquad (x \neq 1).$$
   - $f''(x) = 0$-nak nincs megoldása, így **inflexiós pontja nincs** ($x = 1 \notin D_f$).
   - $x \in (-\infty, 1) \implies f''(x) < 0$: $f$ **szigorúan konkáv** a $(-\infty, 1)$ intervallumon.
   - $x \in (1, +\infty) \implies f''(x) > 0$: $f$ **szigorúan konvex** az $(1, +\infty)$ intervallumon.

7. **Értékkészlet:**
   - A $(-\infty, 1)$ intervallumon $f$ folytonos, maximuma $f(0) = 0$, és $\lim_{x \to -\infty} f(x) = \lim_{x \to 1^-} f(x) = -\infty$, tehát a Bolzano–Darboux-tétel szerint $f\bigl((-\infty, 1)\bigr) = (-\infty, 0]$.
   - Az $(1, +\infty)$ intervallumon $f$ folytonos, minimuma $f(2) = 4$, és $\lim_{x \to 1^+} f(x) = \lim_{x \to +\infty} f(x) = +\infty$, tehát $f\bigl((1, +\infty)\bigr) = [4, +\infty)$.
   - Összesen:
     $$R(f) = (-\infty, 0] \cup [4, +\infty).$$

8. **Összefoglaló táblázat:**

| $x$ | $(-\infty;\, 0)$ | $0$ | $(0;\, 1)$ | $1$ | $(1;\, 2)$ | $2$ | $(2;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $+$ | $0$ | $-$ | $\nexists$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $-$ | $-$ | $\nexists$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\nearrow$, $\frown$ | lok. max. $(0)$ | $\searrow$, $\frown$ | pólus $(\mp\infty)$ | $\searrow$, $\smile$ | lok. min. $(4)$ | $\nearrow$, $\smile$ |

9. **A függvény grafikonja:**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.85, yscale=0.45,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-3, -4) grid (5, 8);
  \draw[axis] (-3.2, 0) -- (5.3, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -4.2) -- (0, 8.4) node[above] {\footnotesize $y$};
  \foreach \x in {-3, -2, -1, 1, 2, 3, 4, 5} {
    \draw (\x, 0.12) -- (\x, -0.12) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-4, -2, 2, 4, 6, 8} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-3.1, -4.1) rectangle (5.1, 8.1);
    \draw[dashed, black!70, thick] (1, -4.1) -- (1, 8.1);
    \draw[dashed, black!70, thick] (-3.1, -2.1) -- (5.1, 6.1);
    \draw[draw=blue!80!black, very thick, domain=-3.1:0.86, samples=75]
      plot (\x, {(\x*\x)/(\x - 1)});
    \draw[draw=blue!80!black, very thick, domain=1.14:5.1, samples=75]
      plot (\x, {(\x*\x)/(\x - 1)});
  \end{scope}
  \node[right] at (1.05, 7.5) {\scriptsize $x = 1$};
  \node[above left] at (4.9, 5.9) {\scriptsize $y = x + 1$};
  \fill[red!85!black] (0, 0) circle (2.8pt) node[above left] {\scriptsize Max $(0;\, 0)$};
  \fill[red!85!black] (2, 4) circle (2.8pt) node[below right] {\scriptsize Min $(2;\, 4)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — az $(1;\, 2)$ középpontos szimmetria és a „lokális min $>$ lokális max” jelenség:**
Az $f(x) = x + 1 + \frac{1}{x - 1} = 2 + (x - 1) + \frac{1}{x - 1}$ átírás megmutatja, hogy a grafikon középpontosan szimmetrikus a két aszimptota metszéspontjára, az $(1;\, 2)$ pontra (hiszen $t = x - 1$-gyel $f(1 + t) - 2 = t + \frac{1}{t}$ páratlan!). A két ágat a függőleges aszimptota elválasztja egymástól, ezért fordulhat elő, hogy a lokális minimum értéke ($4$) nagyobb a lokális maximum értékénél ($0$).
:::

---

## 4. feladat

a) Az $e = \displaystyle\lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ definícióból kiindulva (Taylor-sor használata nélkül, közvetlenül a binomiális tétellel) bizonyítsa be, hogy a $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens és összege $e$! Mutassa be továbbá $e^x$ kapcsolatát a folytonos kamatos kamattal $\left(\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x\right)$! *(10 pont)*

b) Konstruáljon olyan $f : [0, 1] \to \mathbb{R}$ függvényt, amely minden nem elfajuló részintervallumon minden valós értéket felvesz (a kettes számrendszerbeli jegyek átlagának $\limsup$-ja és a $\operatorname{tg}$ függvény segítségével), és bizonyítsa be ezt a tulajdonságot (valamint azt, hogy $f$ Darboux-tulajdonságú, de sehol sem folytonos)! *(10 pont)*

**Megoldás.**

### a) Az $e$ szám sor-előállítása és a folytonos kamatos kamat

#### 1. Az $e = \sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítás közvetlen bizonyítása

> **Tétel.** A $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens, és összege az $e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ szám:
> $$e = \sum_{k=0}^{\infty} \frac{1}{k!} = 1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \dots$$

*Bizonyítás:*
Bontsuk ki a binomiális tétellel az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat $n$-edik tagját ($n \in \mathbb{N}^+$). Mivel minden $0 \le k \le n$ esetén
$$\binom{n}{k}\frac{1}{n^k} = \frac{n(n - 1)\cdots(n - k + 1)}{k!\,n^k} = \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right)$$
(ahol $k = 0$-ra az üres szorzat értéke $1$ és $0! = 1$), ezért:
$$\left(1 + \frac{1}{n}\right)^n = \sum_{k=0}^{n} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right).$$

1. **Alsó becslés és a sor konvergenciája:**
   Rögzítsünk egy tetszőleges $N \in \mathbb{N}$ indexet. Minden $n > N$ esetén a szumma $k = N + 1, \dots, n$ tagjai szigorúan pozitívak, így elhagyásukkal:
   $$\left(1 + \frac{1}{n}\right)^n > \sum_{k=0}^{N} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right).$$
   Rögzített $N$ mellett vegyük az $n \to \infty$ határátmenetet! A jobb oldalon véges sok tényező szorzataiból álló véges összeg szerepel, és minden rögzített $m$-re $\lim_{n \to \infty}\left(1 - \frac{m}{n}\right) = 1$, így a műveleti szabályok és a rendezés öröklődése szerint:
   $$e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n \ge \sum_{k=0}^{N} \frac{1}{k!}.$$
   Mivel a $\sum_{k=0}^{\infty} \frac{1}{k!}$ sor pozitív tagú, és részletösszegeinek sorozata felülről korlátos ($s_N \le e$ minden $N$-re), a pozitív tagú sorok konvergenciakritériuma alapján a sor **konvergens**, és $N \to \infty$ határátmenettel:
   $$\sum_{k=0}^{\infty} \frac{1}{k!} \le e.$$

2. **Felső becslés:**
   Másrészt minden $n \ge 1$, $0 \le k \le n$ és $0 \le m \le k - 1$ esetén $0 < 1 - \frac{m}{n} \le 1$, ezért a szorzat legfeljebb $1$:
   $$\left(1 + \frac{1}{n}\right)^n = \sum_{k=0}^{n} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right) \le \sum_{k=0}^{n} \frac{1}{k!} < \sum_{k=0}^{\infty} \frac{1}{k!}.$$
   Vegyük itt az $n \to \infty$ határátmenetet:
   $$e \le \sum_{k=0}^{\infty} \frac{1}{k!}.$$

A két egyenlőtlenségből együttesen következik, hogy $e = \displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$. $\blacksquare$

---

#### 2. Az $e^x$ függvény és a folytonos kamatos kamat

Először belátjuk a függvényhatárértékes általánosítást:

> **Lemma.** $\displaystyle\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = \lim_{t \to -\infty}\left(1 + \frac{1}{t}\right)^t = e$.

*Bizonyítás.*
- *$t \to +\infty$:* Legyen $t_n \to +\infty$ tetszőleges sorozat; elég nagy $n$-től $t_n \ge 1$, ekkor $k_n := [t_n] \in \mathbb{N}^+$, tehát $k_n \le t_n < k_n + 1$ és $k_n \to +\infty$. Mivel $t > 0$-ra $1 + \frac{1}{t} > 1$ szigorúan csökkenő, és a hatványozás pozitív kitevővel az alapban, illetve egynél nagyobb alappal a kitevőben szigorúan monoton növekedő:
  $$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} < \left(1 + \frac{1}{t_n}\right)^{t_n} < \left(1 + \frac{1}{k_n}\right)^{k_n + 1}.$$
  A bal oldal $\left(1 + \frac{1}{k_n + 1}\right)^{k_n + 1}\left(1 + \frac{1}{k_n + 1}\right)^{-1} \to e \cdot 1 = e$, a jobb oldal $\left(1 + \frac{1}{k_n}\right)^{k_n}\left(1 + \frac{1}{k_n}\right) \to e \cdot 1 = e$. A rendőrelv és az átviteli elv alapján $\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = e$.
- *$t \to -\infty$:* Az $s = -t \to +\infty$ ($s > 1$) helyettesítéssel:
  $$\left(1 - \frac{1}{s}\right)^{-s} = \left(\frac{s}{s - 1}\right)^s = \left(1 + \frac{1}{s - 1}\right)^{s - 1}\left(1 + \frac{1}{s - 1}\right) \xrightarrow{s \to +\infty} e \cdot 1 = e. \qquad \blacksquare$$

> **Tétel.** Minden $x \in \mathbb{R}$ esetén $\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x$.

*Bizonyítás.* Ha $x = 0$, akkor minden $n$-re $\left(1 + 0\right)^n = 1 = e^0$. Ha $x \neq 0$, vezessük be a $t_n := \dfrac{n}{x}$ sorozatot (amelyre $t_n \to +\infty$ ha $x > 0$, illetve $t_n \to -\infty$ ha $x < 0$). Elég nagy $n$-re $1 + \frac{x}{n} > 0$, és a hatványazonosságokkal:
$$\left(1 + \frac{x}{n}\right)^n = \left[\left(1 + \frac{1}{t_n}\right)^{t_n}\right]^x.$$
A lemma alapján $\left(1 + \frac{1}{t_n}\right)^{t_n} \to e$, így az $u \mapsto u^x$ hatványfüggvény folytonossága miatt az $n \to \infty$ határérték pontosan $e^x$. $\blacksquare$

**Pénzügyi értelmezés (folytonos kamatos kamat — Jacob Bernoulli):**
Tegyünk be $K_0 > 0$ kezdőtőkét egy évre $r > 0$ névleges éves kamatlábbal (pl. $r = 0{,}05$ az $5\%$-os kamat).
- Ha évente $n$-szer tőkésítenek (vagyis minden $\frac{1}{n}$-ed év végén jóváírják a névleges kamat $\frac{1}{n}$-ed részét, és az új összeg kamatozik tovább), akkor $1$ év végén a tőke:
  $$K_n = K_0\left(1 + \frac{r}{n}\right)^n,$$
  tetszőleges $t > 0$ év végén pedig $[nt]$ tőkésítés után $K_n(t) = K_0\left(1 + \frac{r}{n}\right)^{[nt]}$ (egész $t \in \mathbb{N}^+$ esetén egyszerűen $K_0\left[\left(1 + \frac{r}{n}\right)^n\right]^t$).
- A tőkésítés gyakoriságát minden határon túl növelve ($n \to \infty$, azaz „minden pillanatban tőkésítő” **folytonos kamatozás** esetén) az $1$ év végi tőke az előző tétel szerint:
  $$K = \lim_{n \to \infty} K_0\left(1 + \frac{r}{n}\right)^n = K_0\,e^r$$
  (általánosan tetszőleges $t > 0$ év után az $nt - 1 < [nt] \le nt$ egyenlőtlenségből adódó $K_0\left(1 + \frac{r}{n}\right)^{nt}\left(1 + \frac{r}{n}\right)^{-1} < K_n(t) \le K_0\left(1 + \frac{r}{n}\right)^{nt}$ becsléssel és a rendőrelvvel $K(t) = \lim_{n \to \infty} K_n(t) = K_0 (e^r)^t = K_0 e^{rt}$, ami egyben a $K'(t) = r\,K(t)$ differenciálegyenlet megoldása!). Az $e$ szám így annak a növekedési faktornak a határértéke, amelyet $100\%$-os ($r = 1$) folytonos kamatozás ad $1$ év alatt ($e \approx 2{,}71828$).

---

### b) Minden intervallumon minden értéket felvevő függvény

> **Tétel.** Létezik olyan $f : [0, 1] \to \mathbb{R}$ függvény, amely a $[0, 1]$ minden nem elfajuló részintervallumán felvesz minden valós értéket. Ez a függvény Darboux-tulajdonságú, de egyetlen pontban sem folytonos.

*Konstrukció és bizonyítás:*

**1. lépés: az $\tilde{f} : [0, 1] \to [0, 1]$ segédfüggvény konstrukciója.**
Minden $x \in [0, 1]$ számot írjunk fel kettes számrendszerben:
$$x = 0{,}a_{x,1}a_{x,2}a_{x,3}\dots_{(2)} = \sum_{j=1}^{\infty} \frac{a_{x,j}}{2^j} \qquad \bigl(a_{x,j} \in \{0, 1\}\bigr),$$
ahol a kétféle felírású (diadikus racionális) számoknál a véges (nullákra végződő) alakot választjuk, kivéve $x = 1 = 0{,}111\dots_{(2)}$ esetén. Definiáljuk az első $n$ jegy átlagát és annak limesz szuperiorát:
$$f_n(x) := \frac{a_{x,1} + a_{x,2} + \dots + a_{x,n}}{n}, \qquad \tilde{f}(x) := \limsup_{n \to \infty} f_n(x).$$
Mivel $0 \le f_n(x) \le 1$ minden $n$-re, ezért $\tilde{f}(x) \in [0, 1]$ minden $x \in [0, 1]$-re.

**2. lépés: $\tilde{f}$ minden nem elfajuló részintervallumon minden $y \in [0, 1]$ értéket felvesz.**
Legyen adott egy tetszőleges nem elfajuló $J \subset [0, 1]$ részintervallum és egy tetszőleges $y \in [0, 1]$ szám. A $J$ belsejében létezik egy zárt $[a, b] \subset J$ ($a < b$) intervallum, ebben pedig választható egy nyílt diadikus részintervallum:
$$I = \left(\frac{t}{2^{k_0}},\, \frac{t + 1}{2^{k_0}}\right) \subset [a, b] \subset J$$
alkalmas $k_0 \in \mathbb{N}^+$ és $0 \le t < 2^{k_0}$ egészekkel (elég $\frac{2}{2^{k_0}} < b - a$-t választani).

Ha $x$-nek az első $k_0$ kettes számrendszerbeli jegye $(a_{x,1}, \dots, a_{x,k_0})$ megegyezik $\frac{t}{2^{k_0}}$ véges alakjának első $k_0$ jegyével, a $j > k_0$ jegyek sorozata pedig **sem csupa $0$-ra, sem csupa $1$-re nem végződik**, akkor biztosan $x \in I$ (szigorúan a két végpont közé esik), és ez a megadott sorozat éppen $x$ kanonikus kettes számrendszerbeli alakja. Három esetet vizsgálunk $y$ értékétől függően:

- **1. eset ($y = 0$):** Válasszuk a $j > k_0$ jegyeket a következőképpen:
  $$a_{x,j} := \begin{cases} 1, & \text{ha } j = k_0 + m^2 \text{ valamely } m \in \mathbb{N}^+\text{-ra}, \\ 0, & \text{egyébként.} \end{cases}$$
  A sorozatban végtelen sok $0$ és végtelen sok $1$ is szerepel, tehát $x \in I$. Az első $n$ jegy között a $k_0$-on túl legfeljebb $\sqrt{n}$ darab $1$-es van, ezért
  $$0 \le f_n(x) \le \frac{k_0 + \sqrt{n}}{n} = \frac{k_0}{n} + \frac{1}{\sqrt{n}} \xrightarrow{n \to \infty} 0,$$
  vagyis $\tilde{f}(x) = \lim_{n \to \infty} f_n(x) = 0 = y$.

- **2. eset ($y = 1$):** Szimmetrikusan legyen $a_{x,j} := 0$, ha $j = k_0 + m^2$ ($m \in \mathbb{N}^+$), és $a_{x,j} := 1$ egyébként ($j > k_0$). Ismét $x \in I$, és az első $n$ jegy között legfeljebb $k_0 + \sqrt{n}$ darab $0$ van, így
  $$1 - \frac{k_0 + \sqrt{n}}{n} \le f_n(x) \le 1 \implies \lim_{n \to \infty} f_n(x) = 1 \implies \tilde{f}(x) = 1 = y.$$

- **3. eset ($0 < y < 1$):** Válasszunk egy $k_1 > k_0$ indexet úgy, hogy $\dfrac{a_{x,1} + \dots + a_{x,k_0}}{k_1} < y$, és legyen $a_{x,j} := 0$ minden $k_0 < j \le k_1$-re; ekkor $f_{k_1}(x) < y$. A további jegyeket rekurzívan definiáljuk ($k \ge k_1$):
  $$a_{x,k+1} := \begin{cases} 1, & \text{ha } \dfrac{a_{x,1} + \dots + a_{x,k} + 1}{k + 1} < y, \\ 0, & \text{egyébként.} \end{cases}$$
  - **Felső becslés ($\tilde{f}(x) \le y$):** Indukcióval minden $k \ge k_1$-re $f_k(x) < y$ (hiszen ha $a_{x,k+1} = 1$, akkor definíció szerint $f_{k+1}(x) < y$; ha $a_{x,k+1} = 0$, akkor $f_{k+1}(x) = \frac{k}{k+1}f_k(x) < y$). Innen $\tilde{f}(x) = \limsup_{n \to \infty} f_n(x) \le y$.
  - **Alsó becslés ($\tilde{f}(x) \ge y$) és $x \in I$:** Végtelen sok $m > k_1$ indexre teljesül $a_{x,m} = 0$ (különben egy indextől kezdve csupa $1$-es következne, ekkor $f_n(x) \to 1$, ami ellentmond annak, hogy $f_n(x) < y < 1$). Minden olyan $m > k_1$ indexre, amelyre $a_{x,m} = 0$, a rekurzió feltétele szerint:
    $$\frac{a_{x,1} + \dots + a_{x,m-1} + 1}{m} \ge y \implies f_m(x) = \frac{a_{x,1} + \dots + a_{x,m-1}}{m} \ge y - \frac{1}{m}.$$
    Ha $m_1 < m_2 < \dots$ ezen végtelen sok index sorozata, akkor $f_{m_j}(x) \ge y - \frac{1}{m_j} \to y$, tehát $\tilde{f}(x) = \limsup_{n \to \infty} f_n(x) \ge y$.
  - A két becslésből $\tilde{f}(x) = y$. Végül végtelen sok $1$-es is szerepel (különben $f_n(x) \to 0$ lenne, ellentmondva $\tilde{f}(x) = y > 0$-nak), így $x$ valóban az $I$ nyílt intervallumba esik!

**3. lépés: Kiterjesztés $\mathbb{R}$-re a $\operatorname{tg}$ függvénnyel.**
Definiáljuk a $g : [0, 1] \to \mathbb{R}$ szürjektív függvényt a következőképpen:
$$g(t) := \begin{cases} \operatorname{tg}\!\left(\pi t - \dfrac{\pi}{2}\right), & \text{ha } t \in (0, 1), \\ 0, & \text{ha } t \in \{0, 1\}. \end{cases}$$
Mivel $t \mapsto \pi t - \frac{\pi}{2}$ a $(0, 1)$ intervallumot a $(-\frac{\pi}{2}, \frac{\pi}{2})$ intervallumra képezi, a $\operatorname{tg}$ pedig azt bijektíven $\mathbb{R}$-re, ezért $g\bigl((0, 1)\bigr) = \mathbb{R}$. Legyen
$$f(x) := g\bigl(\tilde{f}(x)\bigr) \qquad \bigl(x \in [0, 1]\bigr).$$
Mivel $\tilde{f}$ minden nem elfajuló $J \subset [0, 1]$ intervallumon felvesz minden $t \in (0, 1)$ értéket, $f$ minden nem elfajuló $J \subset [0, 1]$ intervallumon felvesz **minden valós értéket**, azaz $f(J) = \mathbb{R}$.

**4. lépés: Darboux-tulajdonság és sehol sem folytonosság.**
- **Darboux-tulajdonság:** Bármely $a < b$ ($a, b \in [0, 1]$) esetén $f\bigl((a, b)\bigr) = \mathbb{R}$, így $f$ speciálisan minden $f(a)$ és $f(b)$ közötti értéket felvesz az $(a, b)$ intervallumban.
- **Sehol sem folytonos:** Ha $f$ folytonos lenne valamely $x_0 \in [0, 1]$ pontban, akkor létezne olyan $\delta > 0$, hogy a $J = (x_0 - \delta, x_0 + \delta) \cap [0, 1]$ (nem elfajuló!) intervallumon $|f(x) - f(x_0)| < 1$, vagyis $f$ korlátos volna $J$-n. Ez ellentmond annak, hogy $f(J) = \mathbb{R}$. Tehát $f$ egyetlen $x_0 \in [0, 1]$ pontban sem folytonos. $\blacksquare$

::: elmelet
**Elméleti háttér — az $e$ sor-előállítása és a Darboux-tulajdonság határai:**
- *Sor-előállítás (4/a):* A bizonyítás egyik finomsága, hogy az alsó becslésnél előbb rögzített $N$-re csonkolunk, csak azután vesszük az $n \to \infty$ határátmenetet — mert végtelen sok tag határértékét nem szabad összeadással felcserélni!
- *Minden intervallumon szürjektív függvény (4/b):* Ez a konstrukció (John Conway „13-as alapú függvényének” bináris testvére) drasztikusan igazolja, hogy a Darboux-tulajdonság önmagában messze nem vonja maga után a folytonosságot — még csak egyetlen pontbeli lokális korlátosságot sem!
:::
