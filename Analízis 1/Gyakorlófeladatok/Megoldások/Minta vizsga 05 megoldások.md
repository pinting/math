# Minta vizsga 05 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #05 | Lefedett vizsgatételek: 5, 10 (2. rész), 19, 23, 36)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, szuprémum, konkávitás zárt intervallumon lefelé irányuló végponti ugrásokkal, kompozíció határértéke ($[f(x)]$), konstans szakasz deriváltja, Cauchy-sorozat korlátossága, racionális sorozathatárérték, váltakozó harmonikus sor konvergenciája, Bolzano–Darboux-tétel, arkusz szinusz és area szinusz hiperbolikusz deriváltja, ferde aszimptota, logaritmus növekedési rendje, inflexiós pont szükséges feltétele, $\sin x$ Maclaurin-sora.
- **Alapvető vizsgatételek (2. feladat):** sorozat határértéke, tagadása, ekvivalens alakjai és egyértelműsége (5. tétel); $\sin x$ és $\cos x$ folytonossága, az arkuszfüggvények pontos definíciója, tulajdonságai és grafikonjai (23. tétel); teljes függvényvizsgálat menete, aszimptoták definíciója és a ferde aszimptota képleteinek levezetése (36. tétel).
- **Gyakorlati számítások (3. feladat):** konvexitás és konkávitás igazolása differenciálszámítás nélkül (húrmeredekségek / hárompontos kritérium), valamint a számtani és a $k$-adik hatványközép egyenlőtlensége Jensen-egyenlőtlenséggel.
- **Nagy bizonyítások (4. feladat):** Cauchy-féle konvergenciakritérium mindkét irányának bizonyítása (10. tétel 2. rész); a korlátos zárt intervallumon folytonos függvények három alaptétele és ellenpéldák a feltételek elhagyására (19. tétel).

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($1$) | **1/f** | **I** | **1/k** | **$\dfrac{1}{\sqrt{x^2 + 1}}$** |
| **1/b** | **D** ($2$) | **1/g** | **B** ($\frac{1}{2}$) | **1/l** | **B** ($y = x + 3$) |
| **1/c** | **I** | **1/h** | **I** | **1/m** | **A** ($0$) |
| **1/d** | **C** ($1$) | **1/i** | **I** | **1/n** | **N** |
| **1/e** | **A** ($0$) | **1/j** | **A** ($-\frac{\pi}{3}$) | **1/o** | **B** ($-\frac{1}{6}$) |

*Részletes indoklások:*

- **1/a — C ($1$).** Az $x \to -1 + 0$ jobb oldali határértéknél a $(-1, 1)$ nyílt intervallumon haladó $2 - x^2$ parabolaív értékét figyeljük:
  $$\lim_{x \to -1 + 0} f(x) = \lim_{x \to -1 + 0} (2 - x^2) = 2 - (-1)^2 = 1.$$
  A görbe jobbról a $(-1, 1)$ üres karikába érkezik.

- **1/b — D ($2$).** A $[-1, 3]$ intervallumon: $f(-1) = 0$; a $(-1, 1)$-en $1 < f(x) = 2 - x^2 \le 2$ és $f(0) = 2$; $f(1) = 0{,}5$; az $(1, 3]$-on $f(x) = 1{,}5$. Tehát $f(x) \le 2$ minden $x \in [-1, 3]$-ra, és a $2$ értéket $f$ az $x = 0$ helyen fel is veszi, így $\sup_{x \in [-1, 3]} f(x) = \max_{x \in [-1, 3]} f(x) = 2$.

- **1/c — I (igen).** A $g(x) = 2 - x^2$ függvény konkáv a $[-1, 1]$ zárt intervallumon (hiszen $g''(x) = -2 < 0$), értékei a végpontokban $g(-1) = 1$ és $g(1) = 1$. Az $f$ függvény a $(-1, 1)$ belső pontokban megegyezik $g$-vel, a két végpontban pedig **lefelé** ugrik:
  $$f(-1) = 0 < 1 = g(-1), \qquad f(1) = 0{,}5 < 1 = g(1).$$
  Így minden $x \in [-1, 1]$-re $f(x) \le g(x)$. Bármely $x_1 < x_2 \in [-1, 1]$ és $\lambda \in (0, 1)$ esetén a $\lambda x_1 + (1 - \lambda)x_2$ belső pont a $(-1, 1)$ intervallumba esik, tehát:
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \ge \lambda g(x_1) + (1 - \lambda)g(x_2) \ge \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$ vagy $x_1 = x_2$ esetén egyenlőség áll, az $x_1 > x_2$ eset pedig a $\lambda \leftrightarrow 1 - \lambda$ szimmetriából adódik.) Következésképpen $f$ **konkáv** a $[-1, 1]$ zárt intervallumon.

- **1/d — C ($1$).** Vizsgáljuk $h(f(x)) = [f(x)]$-et az $x = 1$ pont egy pontozott környezetében, például $0 < |x - 1| < 1$ esetén:
  - ha $x \in (0, 1)$, akkor $0 < x^2 < 1$, tehát $1 < f(x) = 2 - x^2 < 2$, amiből $[f(x)] = 1$;
  - ha $x \in (1, 2)$, akkor $f(x) = 1{,}5 \in [1, 2)$, amiből szintén $[f(x)] = 1$.
  Tehát az $1$ pontozott környezetében $h(f(x)) = 1$ azonosan állandó (függetlenül attól, hogy $\lim_{x \to 1} f(x)$ nem létezik és $f(1) = 0{,}5$), így $\lim_{x \to 1} h(f(x)) = 1$.

- **1/e — A ($0$).** Az $x = 2$ pont környezetében — a teljes $(1, 3)$ nyílt intervallumon — $f(x) = 1{,}5$ konstans függvény, így differenciálható $2$-ben és $f'(2) = 0$.

- **1/f — I (igen).** Minden Cauchy-sorozat korlátos: az $\varepsilon = 1$-hez tartozó $n_1$ küszöbindexet elérve ($m \ge n_1$) teljesül $|a_m - a_{n_1}| < 1 \implies |a_m| < |a_{n_1}| + 1$, az első $n_1 - 1$ tag pedig véges sok (lásd részletesen a 4/a feladat bizonyításában).

- **1/g — B ($\dfrac{1}{2}$).** Osszuk el a számlálót és a nevezőt $n^2$-tel:
  $$\frac{3n^2 + 5n - 1}{6n^2 - n + 4} = \frac{3 + \frac{5}{n} - \frac{1}{n^2}}{6 - \frac{1}{n} + \frac{4}{n^2}} \xrightarrow{n \to \infty} \frac{3}{6} = \frac{1}{2}.$$

- **1/h — I (igen).** A váltakozó harmonikus sor $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots$ konvergens (a páros részletösszegek növekednek, a páratlanok csökkennek, különbségük $\frac{1}{2k+1} \to 0$, így a Cantor-féle intervallum-skatulyázás szerint közös határértékük van; a $\log(1 + x)$ Taylor-sorából tudjuk, hogy összege $\log 2$). *(Feltételesen konvergens, hiszen abszolút értékeinek sora, a harmonikus sor divergens.)*

- **1/i — I (igen).** A **Bolzano–Darboux-tétel** (közbülsőérték-tétel) szerint $f \in C[0, 1]$ felvesz minden $f(0) = -2$ és $f(1) = 5$ közötti értéket a $(0, 1)$ intervallumon. Mivel $-2 < \pi \approx 3{,}14159 < 5$, létezik $\xi \in (0, 1)$, amelyre $f(\xi) = \pi$.

- **1/j — A ($-\dfrac{\pi}{3}$).** Az $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ függvény értéke az az egyetlen $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$-beli szög, amelynek szinusza $-\frac{\sqrt{3}}{2}$. Mivel $\sin\!\left(-\frac{\pi}{3}\right) = -\frac{\sqrt{3}}{2}$ és $-\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, ezért $\arcsin\!\left(-\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3}$.

- **1/k — $\dfrac{1}{\sqrt{x^2 + 1}}$.** Az inverz függvény deriválási szabályával: ha $y = \operatorname{arsh} x$ (azaz $x = \operatorname{sh} y$), akkor $\operatorname{ch} y = \sqrt{1 + \operatorname{sh}^2 y} = \sqrt{1 + x^2} > 0$, így
  $$\bigl(\operatorname{arsh} x\bigr)' = \frac{1}{\operatorname{sh}' y} = \frac{1}{\operatorname{ch} y} = \frac{1}{\sqrt{x^2 + 1}}.$$
  *(Közvetlenül a $\operatorname{arsh} x = \log\bigl(x + \sqrt{x^2 + 1}\bigr)$ alak deriválásával is ugyanez adódik.)*

- **1/l — B ($y = x + 3$).** Alakítsuk át $f(x)$-et ($x \neq 0$):
  $$f(x) = \frac{x^2 + 3x + 1}{x} = x + 3 + \frac{1}{x}.$$
  Ebből $\lim_{x \to +\infty}\bigl(f(x) - (x + 3)\bigr) = \lim_{x \to +\infty}\frac{1}{x} = 0$, tehát a ferde aszimptota egyenlete $y = x + 3$.

- **1/m — A ($0$).** A természetes logaritmus lassabban nő a hatványfüggvényeknél; a „$\frac{\infty}{\infty}$” alakú L'Hospital-szabállyal:
  $$\lim_{x \to +\infty} \frac{\log x}{x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{1/x}{1} = 0.$$

- **1/n — N (nem).** Az $f''(a) = 0$ feltétel csak **szükséges**, de nem elégséges az inflexiós ponthoz. Ellenpélda: $f(x) = x^4$ és $a = 0$. Ekkor $f''(x) = 12x^2$, tehát $f''(0) = 0$, de $f''(x) \ge 0$ minden $x \in \mathbb{R}$-re (nincs görbületváltás, $f$ végig szigorúan konvex), így a $0$ nem inflexiós pont.

- **1/o — B ($-\dfrac{1}{6}$).** A $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$ Maclaurin-sorában az $x^3$ együtthatója $a_3 = -\frac{1}{3!} = -\frac{1}{6}$.

::: elmelet
**Elméleti háttér — végponti ugrások és konvexitás/konkávitás:**
- Véges végponti féloldali határérték esetén konvex függvény zárt intervallum végpontjában **felfelé**, konkáv függvény pedig **lefelé** ugorhat anélkül, hogy elveszítené konvexitását, illetve konkávitását! Belső pontban azonban nyílt intervallumon konvex/konkáv függvény mindig folytonos (§57).
- A 1/d kérdésnél ismét látjuk a kompozíció finomságát: $\lim_{x\to 1} f(x)$ nem létezik, $\lim_{x\to 1} [f(x)] = 1$ mégis létezik, mert $f(x)$ az $1$ pontozott környezetében a $(1, 2)$ intervallumban marad, ahol az egészrész állandó $1$.
:::

---

## 2. feladat

a) Mondja ki a sorozat határértékének $\varepsilon$–$n_0$ definícióját és tagadását (divergencia), fogalmazza meg ekvivalens alakjait ($a_n - a \to 0$, $|a_n - a| \to 0$, környezetes jellemzés), és bizonyítsa a határérték egyértelműségét! *(5 pont)*

b) Igazolja a $|\sin x| \le |x|$ becslésből a $\sin x$ és $\cos x$ folytonosságát! Definiálja pontosan az $\arcsin$, $\arccos$, $\arctan$ és $\operatorname{arccot}$ függvényeket (értelmezési tartomány, értékkészlet, monotonitás, folytonosság indoklása, grafikonok vázolása)! *(5 pont)*

c) Sorolja fel a teljes függvényvizsgálat lépéseit, definiálja a függőleges, vízszintes és ferde aszimptotát, és bizonyítsa be a ferde aszimptota ($y = mx + b$) paramétereire vonatkozó határérték-képleteket! *(5 pont)*

**Megoldás.**

### a) Sorozat határértéke, ekvivalens alakok és egyértelműség *(5. tétel)*

#### 1. A határérték $\varepsilon$–$n_0$ definíciója és tagadása

> **Definíció (sorozat határértéke).** Az $(a_n)$ valós sorozat **határértéke** az $a \in \mathbb{R}$ valós szám (jelölése: $\lim_{n\to\infty} a_n = a$ vagy $a_n \to a$), ha minden $\varepsilon > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, amelyre minden $n \ge n_0$ esetén $|a_n - a| < \varepsilon$. Kvantorokkal:
> $$\forall \varepsilon > 0\ \exists n_0 \in \mathbb{N}\ \forall n \ge n_0 : \ |a_n - a| < \varepsilon.$$
> Ha létezik ilyen $a \in \mathbb{R}$, a sorozat **konvergens**, ellenkező esetben **divergens**.

**Tagadás ($a_n \not\to a$ és divergencia):**
- Az $(a_n)$ sorozat **nem tart** az adott $a \in \mathbb{R}$ számhoz ($a_n \not\to a$), ha
  $$\exists \varepsilon > 0\ \forall n_0 \in \mathbb{N}\ \exists n \ge n_0 : \ |a_n - a| \ge \varepsilon$$
  (vagyis létezik olyan $\varepsilon > 0$, hogy végtelen sok indexre $|a_n - a| \ge \varepsilon$).
- Az $(a_n)$ sorozat **divergens**, ha egyetlen $a \in \mathbb{R}$ valós számhoz sem tart:
  $$\forall a \in \mathbb{R}\ \exists \varepsilon > 0\ \forall n_0 \in \mathbb{N}\ \exists n \ge n_0 : \ |a_n - a| \ge \varepsilon.$$

#### 2. Ekvivalens átfogalmazások

Minden $(a_n)$ valós sorozatra és $a \in \mathbb{R}$ számra a következő négy állítás ekvivalens:
1. $a_n \to a$;
2. $a_n - a \to 0$;
3. $|a_n - a| \to 0$;
4. **Környezetes jellemzés:** minden $\varepsilon > 0$ esetén a sorozatnak csak **véges sok** (indexű) tagja esik a $B(a, \varepsilon) = (a - \varepsilon, a + \varepsilon)$ környezeten kívülre.

*Rövid igazolás:*
- Az (1) $\iff$ (2) $\iff$ (3) ekvivalenciák közvetlenek, hiszen minden $n$-re $|(a_n - a) - 0| = ||a_n - a| - 0| = |a_n - a|$, így mindhárom definícióban pontosan ugyanazt az $|a_n - a| < \varepsilon$ egyenlőtlenséget kell ellenőrizni.
- (1) $\Rightarrow$ (4): adott $\varepsilon > 0$-hoz az $n_0$ küszöbindexet elérve ($n \ge n_0$) minden tag $B(a, \varepsilon)$-ban van, így kívül legfeljebb az $1, \dots, n_0 - 1$ indexű tagok eshetnek (ha $n_0 = 1$, egy sem), ami véges sok.
- (4) $\Rightarrow$ (1): adott $\varepsilon > 0$-hoz az $\{n \in \mathbb{N} : a_n \notin B(a, \varepsilon)\}$ halmaz véges; ha üres, legyen $n_0 = 1$, különben legyen $n_0$ a legnagyobb ilyen index $+1$. Ekkor minden $n \ge n_0$-ra $a_n \in B(a, \varepsilon)$, azaz $|a_n - a| < \varepsilon$.

#### 3. A határérték egyértelműsége

> **Tétel.** Ha $a_n \to a$ és $a_n \to b$ ($a, b \in \mathbb{R}$), akkor $a = b$.

*Bizonyítás (indirekt):*
Tegyük fel, hogy $a \neq b$, és válasszuk a
$$\varepsilon := \frac{|a - b|}{2} > 0$$
számot.
- Mivel $a_n \to a$, létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n \ge n_1$ esetén $|a_n - a| < \varepsilon$.
- Mivel $a_n \to b$, létezik olyan $n_2 \in \mathbb{N}$, hogy minden $n \ge n_2$ esetén $|a_n - b| < \varepsilon$.

Válasszunk egy $n \ge \max\{n_1, n_2\}$ indexet! Ekkor mindkét egyenlőtlenség egyszerre teljesül, így a háromszög-egyenlőtlenség szerint:
$$|a - b| = |(a - a_n) + (a_n - b)| \le |a_n - a| + |a_n - b| < \varepsilon + \varepsilon = 2\varepsilon = |a - b|.$$
Az $|a - b| < |a - b|$ szigorú egyenlőtlenség ellentmondás. Tehát $a = b$. $\blacksquare$

---

### b) $\sin x$ és $\cos x$ folytonossága, valamint az arkuszfüggvények *(23. tétel)*

#### 1. $\sin x$ és $\cos x$ folytonossága a $|\sin t| \le |t|$ becslésből

Használjuk az addíciós képletekből származó különbség-szorzat azonosságot ($u = \frac{x + y}{2}$, $v = \frac{x - y}{2}$ választással $\sin(u + v) - \sin(u - v) = 2\cos u\sin v$):
$$\sin x - \sin y = 2\sin\frac{x - y}{2}\cos\frac{x + y}{2}.$$
Mivel minden valós számra $|\sin t| \le |t|$ és $|\cos s| \le 1$, ezért bármely $x, y \in \mathbb{R}$ esetén:
$$|\sin x - \sin y| = 2\left|\sin\frac{x - y}{2}\right|\cdot\left|\cos\frac{x + y}{2}\right| \le 2\cdot\frac{|x - y|}{2}\cdot 1 = |x - y|.$$
Hasonlóan a $\cos x = \sin\!\left(\frac{\pi}{2} - x\right)$ azonossággal:
$$|\cos x - \cos y| = \left|\sin\!\left(\frac{\pi}{2} - x\right) - \sin\!\left(\frac{\pi}{2} - y\right)\right| \le \left|\left(\frac{\pi}{2} - x\right) - \left(\frac{\pi}{2} - y\right)\right| = |x - y|.$$
Ebből a Lipschitz-becslésből közvetlenül következik mindkét függvény (sőt egyenletes) folytonossága $\mathbb{R}$-en: bármely $a \in \mathbb{R}$ és $\varepsilon > 0$ esetén $\delta := \varepsilon$ választással
$$|x - a| < \delta \implies |\sin x - \sin a| \le |x - a| < \varepsilon \qquad \text{és} \qquad |\cos x - \cos a| \le |x - a| < \varepsilon.$$
*(Megjegyzés: innen a hányadosszabállyal $\operatorname{tg} x = \frac{\sin x}{\cos x}$ és $\operatorname{ctg} x = \frac{\cos x}{\sin x}$ is folytonos a saját értelmezési tartományán.)*

#### 2. Az arkuszfüggvények pontos definíciója és tulajdonságai

A trigonometrikus függvények periodikusak, ezért a teljes értelmezési tartományukon nem injektívek. Alkalmas, szigorúan monoton intervallumokra szorítva azonban bijekciót kapunk a megadott értékkészletre, és az **inverz függvény folytonosságáról szóló tétel** (55. szakasz: intervallumon folytonos és szigorúan monoton függvény inverze is folytonos és ugyanolyan irányban szigorúan monoton) garantálja mind a négy inverz folytonosságát és szigorú monotonitását:

| Függvény | Leszűkített eredeti függvény | Értelmezési tartomány $D$ | Értékkészlet $R$ | Monotonitás | Folytonosság |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **$\arcsin x$** | $\sin\big|_{[-\pi/2,\ \pi/2]}$ (szig. növő) | $[-1, 1]$ | $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ | szigorúan növekvő | folytonos $[-1, 1]$-en |
| **$\arccos x$** | $\cos\big|_{[0,\ \pi]}$ (szig. csökk.) | $[-1, 1]$ | $[0, \pi]$ | szigorúan csökkenő | folytonos $[-1, 1]$-en |
| **$\arctan x$** | $\operatorname{tg}\big|_{(-\pi/2,\ \pi/2)}$ (szig. növő) | $\mathbb{R}$ | $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ | szigorúan növekvő | folytonos $\mathbb{R}$-en |
| **$\operatorname{arccot} x$** | $\operatorname{ctg}\big|_{(0,\ \pi)}$ (szig. csökk.) | $\mathbb{R}$ | $(0, \pi)$ | szigorúan csökkenő | folytonos $\mathbb{R}$-en |

Képletesen:
- $y = \arcsin x \iff \sin y = x$ és $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$;
- $y = \arccos x \iff \cos y = x$ és $y \in [0, \pi]$;
- $y = \arctan x \iff \operatorname{tg} y = x$ és $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$;
- $y = \operatorname{arccot} x \iff \operatorname{ctg} y = x$ és $y \in (0, \pi)$.

További alapazonosságok: $\arcsin x + \arccos x = \frac{\pi}{2}$ ($x \in [-1, 1]$) és $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$ ($x \in \mathbb{R}$). Az $\arctan$ aszimptotái $y = \pm\frac{\pi}{2}$, az $\operatorname{arccot}$ aszimptotái $y = \pi$ ($-\infty$-ben) és $y = 0$ ($+\infty$-ben).

#### 3. Az arkuszfüggvények grafikonjai

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  guide/.style={draw=black!40, dashed, thin}
]
  % --- 1. arcsin x ---
  \begin{scope}[xshift=0cm, yshift=0cm]
    \draw[axis] (-1.6, 0) -- (1.7, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -2.0) -- (0, 2.2) node[above] {\footnotesize $y$};
    \draw[guide] (-1, -1.571) -- (-1, 0);
    \draw[guide] (1, 1.571) -- (1, 0);
    \draw[guide] (-1, -1.571) -- (0, -1.571);
    \draw[guide] (1, 1.571) -- (0, 1.571);
    \draw[draw=blue!80!black, very thick]
      (-1.000, -1.571) -- (-0.985, -1.396) -- (-0.940, -1.222) -- (-0.866, -1.047) -- (-0.766, -0.873) -- (-0.643, -0.698) -- (-0.500, -0.524) -- (-0.342, -0.349) -- (-0.174, -0.175) -- (0.000, 0.000) -- (0.174, 0.175) -- (0.342, 0.349) -- (0.500, 0.524) -- (0.643, 0.698) -- (0.766, 0.873) -- (0.866, 1.047) -- (0.940, 1.222) -- (0.985, 1.396) -- (1.000, 1.571);
    \fill[blue!80!black] (-1, -1.571) circle (2pt);
    \fill[blue!80!black] (1, 1.571) circle (2pt);
    \node[above] at (-1, 0.05) {\scriptsize $-1$};
    \node[below] at (1, -0.05) {\scriptsize $1$};
    \node[left] at (-0.05, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[right] at (0.05, -1.571) {\scriptsize $-\frac{\pi}{2}$};
    \node[above] at (0, -2.6) {\footnotesize $y = \arcsin x$};
  \end{scope}

  % --- 2. arccos x ---
  \begin{scope}[xshift=5.2cm, yshift=-0.9cm]
    \draw[axis] (-1.6, 0) -- (1.7, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.5) -- (0, 3.6) node[above] {\footnotesize $y$};
    \draw[guide] (-1, 3.142) -- (-1, 0);
    \draw[guide] (-1, 3.142) -- (0, 3.142);
    \draw[draw=blue!80!black, very thick]
      (-1.000, 3.142) -- (-0.985, 2.967) -- (-0.940, 2.793) -- (-0.866, 2.618) -- (-0.766, 2.443) -- (-0.643, 2.269) -- (-0.500, 2.094) -- (-0.342, 1.920) -- (-0.174, 1.745) -- (0.000, 1.571) -- (0.174, 1.396) -- (0.342, 1.222) -- (0.500, 1.047) -- (0.643, 0.873) -- (0.766, 0.698) -- (0.866, 0.524) -- (0.940, 0.349) -- (0.985, 0.175) -- (1.000, 0.000);
    \fill[blue!80!black] (-1, 3.142) circle (2pt);
    \fill[blue!80!black] (1, 0) circle (2pt);
    \node[below] at (-1, -0.05) {\scriptsize $-1$};
    \node[below] at (1, -0.05) {\scriptsize $1$};
    \node[right] at (0.05, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[right] at (0.05, 3.142) {\scriptsize $\pi$};
    \node[above] at (0, -1.7) {\footnotesize $y = \arccos x$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  guide/.style={draw=black!40, dashed, thin}
]
  % --- 3. arctan x ---
  \begin{scope}[xshift=0cm, yshift=0cm, xscale=0.65]
    \draw[axis] (-4.4, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -2.0) -- (0, 2.2) node[above] {\footnotesize $y$};
    \draw[guide] (-4.2, 1.571) -- (4.2, 1.571);
    \draw[guide] (-4.2, -1.571) -- (4.2, -1.571);
    \draw[draw=blue!80!black, very thick]
      (-4.000, -1.326) -- (-3.000, -1.249) -- (-2.200, -1.144) -- (-1.600, -1.012) -- (-1.200, -0.876) -- (-0.800, -0.675) -- (-0.500, -0.464) -- (-0.250, -0.245) -- (0.000, 0.000) -- (0.250, 0.245) -- (0.500, 0.464) -- (0.800, 0.675) -- (1.200, 0.876) -- (1.600, 1.012) -- (2.200, 1.144) -- (3.000, 1.249) -- (4.000, 1.326);
    \node[above left] at (0, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[below right] at (0, -1.571) {\scriptsize $-\frac{\pi}{2}$};
    \node[above] at (0, -2.6) {\footnotesize $y = \arctan x$};
  \end{scope}

  % --- 4. arccot x ---
  \begin{scope}[xshift=6.4cm, yshift=-0.9cm, xscale=0.65]
    \draw[axis] (-4.4, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.5) -- (0, 3.6) node[above] {\footnotesize $y$};
    \draw[guide] (-4.2, 3.142) -- (4.2, 3.142);
    \draw[draw=blue!80!black, very thick]
      (-4.000, 2.897) -- (-3.000, 2.820) -- (-2.200, 2.715) -- (-1.600, 2.583) -- (-1.200, 2.447) -- (-0.800, 2.246) -- (-0.500, 2.034) -- (-0.250, 1.816) -- (0.000, 1.571) -- (0.250, 1.326) -- (0.500, 1.107) -- (0.800, 0.896) -- (1.200, 0.695) -- (1.600, 0.559) -- (2.200, 0.427) -- (3.000, 0.322) -- (4.000, 0.245);
    \node[above right] at (0, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[above right] at (0, 3.142) {\scriptsize $\pi$};
    \node[above] at (0, -1.7) {\footnotesize $y = \operatorname{arccot} x$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Teljes függvényvizsgálat és aszimptoták *(36. tétel)*

#### 1. A teljes függvényvizsgálat lépései

1. **Értelmezési tartomány** ($D(f)$) meghatározása.
2. **Paritás, periodicitás, szimmetriák** és **zérushelyek / előjel** vizsgálata.
3. **Folytonosság** és szakadási helyek feltárása.
4. **Határértékek** az értelmezési tartomány végpontjaiban, a szakadási helyeken és $\pm\infty$-ben; ezekből **aszimptoták** (függőleges, vízszintes, ferde) meghatározása.
5. **Első derivált** ($f'$), stacionárius (és nem differenciálható) pontok, $f'$ előjelének vizsgálata $\implies$ **monotonitási intervallumok**.
6. **Lokális és globális (abszolút) szélsőértékek** (helyeik és értékeik).
7. **Második derivált** ($f''$) és előjelének vizsgálata $\implies$ **konvexitási/konkávitási intervallumok** és **inflexiós pontok**.
8. **Értékkészlet** ($R(f)$) meghatározása, összefoglaló táblázat és a **grafikon vázolása**.

#### 2. Aszimptoták definíciója

- **Függőleges aszimptota:** Az $x = a$ ($a \in \mathbb{R}$) egyenes az $f$ függvény függőleges aszimptotája, ha az $a$-beli bal vagy jobb oldali határértékek közül legalább az egyik $+\infty$ vagy $-\infty$, azaz
  $$\lim_{x \to a - 0} f(x) = \pm\infty \qquad \text{vagy} \qquad \lim_{x \to a + 0} f(x) = \pm\infty.$$
- **Ferde (és vízszintes) aszimptota $+\infty$-ben:** Az $y = mx + b$ ($m, b \in \mathbb{R}$) egyenes az $f$ függvény aszimptotája $+\infty$-ben, ha $f$ értelmezve van $+\infty$ egy környezetében és
  $$\lim_{x \to +\infty}\bigl(f(x) - (mx + b)\bigr) = 0.$$
  Ha $m = 0$, az $y = b$ egyenest **vízszintes aszimptotának** (ekkor $\lim_{x\to+\infty} f(x) = b$), ha $m \neq 0$, **ferde aszimptotának** nevezzük. Analóg módon definiáljuk az aszimptotát $-\infty$-ben is ($x \to -\infty$).

#### 3. A ferde aszimptota paramétereinek határérték-képletei

> **Tétel.** Legyen $f$ értelmezve $+\infty$ egy környezetében. Az $y = mx + b$ ($m, b \in \mathbb{R}$) egyenes pontosan akkor aszimptotája az $f$ függvénynek $+\infty$-ben, ha léteznek és végesek az alábbi határértékek, és értékeik $m$, illetve $b$:
> $$m = \lim_{x \to +\infty} \frac{f(x)}{x}, \qquad b = \lim_{x \to +\infty}\bigl(f(x) - mx\bigr).$$
> *(Hasonlóan a $-\infty$ esetre is.)*

*Bizonyítás:*
- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{x \to +\infty}\bigl(f(x) - mx - b\bigr) = 0$.
  1. A $b$-re vonatkozó képlet azonnal adódik a határértékek összeadási szabályából:
     $$\lim_{x \to +\infty}\bigl(f(x) - mx\bigr) = \lim_{x \to +\infty}\Bigl[\bigl(f(x) - mx - b\bigr) + b\Bigr] = 0 + b = b.$$
  2. Az $m$-re vonatkozó képlethez osszuk el $f(x) - mx - b$-t $x$-szel ($x > 0$):
     $$\frac{f(x)}{x} - m = \frac{f(x) - mx - b}{x} + \frac{b}{x}.$$
     Mivel $x \to +\infty$ esetén $\frac{1}{x} \to 0$, $f(x) - mx - b \to 0$ és $\frac{b}{x} \to 0$, a jobb oldal $0 \cdot 0 + 0 = 0$-hoz tart. Ezért
     $$\lim_{x \to +\infty} \frac{f(x)}{x} = m.$$

- **($\Leftarrow$ irány):** Tegyük fel, hogy $\lim_{x \to +\infty}\frac{f(x)}{x} = m \in \mathbb{R}$ és $\lim_{x \to +\infty}\bigl(f(x) - mx\bigr) = b \in \mathbb{R}$. Ekkor a határérték kivonási szabálya szerint
  $$\lim_{x \to +\infty}\bigl(f(x) - (mx + b)\bigr) = \lim_{x \to +\infty}\Bigl[\bigl(f(x) - mx\bigr) - b\Bigr] = b - b = 0,$$
  vagyis az $y = mx + b$ egyenes valóban aszimptotája $f$-nek $+\infty$-ben. $\blacksquare$

---

## 3. feladat

a) Differenciálszámítás használata nélkül mutassa meg, hogy az $f(x) = x^3 - x^2$ függvény szigorúan konvex az $[1, +\infty)$ intervallumon, és adjon meg egy nem elfajuló intervallumot, ahol $f$ szigorúan konkáv! *(6 pont)*

b) A Jensen-egyenlőtlenség segítségével bizonyítsa be, hogy ha $a_1, \dots, a_n \ge 0$ és $k > 1$ egész szám, akkor
$$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}!$$
*(4 pont)*

**Megoldás.**

### a) $f(x) = x^3 - x^2$ szigorú konvexitása és konkávitása differenciálszámítás nélkül *(6 pont)*

Használjuk a konvexitás húrmeredekséges (hárompontos) jellemzését: egy $f : I \to \mathbb{R}$ függvény pontosan akkor **szigorúan konvex** (illetve **szigorúan konkáv**) az $I$ intervallumon, ha tetszőleges $x_1 < x_2 < x_3$ ($x_i \in I$) pontokra a húrmeredekségek szigorúan növekednek (illetve szigorúan csökkennek):
$$S(x_1, x_2) < S(x_2, x_3) \qquad \bigl(\text{illetve } S(x_1, x_2) > S(x_2, x_3)\bigr),$$
ahol $S(u, v) := \dfrac{f(v) - f(u)}{v - u}$ ($u \neq v$).

*(Indoklás az ekvivalenciára: ha $x_2 = \lambda x_1 + (1 - \lambda)x_3$, ahol $\lambda = \frac{x_3 - x_2}{x_3 - x_1} \in (0, 1)$, akkor $f(x_2) < \lambda f(x_1) + (1 - \lambda)f(x_3) \iff (x_3 - x_1)f(x_2) < (x_3 - x_2)f(x_1) + (x_2 - x_1)f(x_3) \iff (x_3 - x_2)\bigl(f(x_2) - f(x_1)\bigr) < (x_2 - x_1)\bigl(f(x_3) - f(x_2)\bigr) \iff S(x_1, x_2) < S(x_2, x_3)$.)*

Számítsuk ki $S(u, v)$-t az $f(x) = x^3 - x^2$ függvényre ($u \neq v$):
$$\begin{aligned}
S(u, v) &= \frac{(v^3 - v^2) - (u^3 - u^2)}{v - u} = \frac{(v^3 - u^3) - (v^2 - u^2)}{v - u} \\
&= \frac{(v - u)(v^2 + uv + u^2) - (v - u)(v + u)}{v - u} = u^2 + uv + v^2 - u - v.
\end{aligned}$$

Most számítsuk ki $S(x_2, x_3) - S(x_1, x_2)$ különbségét tetszőleges $x_1 < x_2 < x_3$ valós számokra:
$$\begin{aligned}
S(x_2, x_3) - S(x_1, x_2) &= \left(x_2^2 + x_2 x_3 + x_3^2 - x_2 - x_3\right) - \left(x_1^2 + x_1 x_2 + x_2^2 - x_1 - x_2\right) \\
&= (x_3^2 - x_1^2) + x_2(x_3 - x_1) - (x_3 - x_1) \\
&= (x_3 - x_1)(x_3 + x_1) + (x_3 - x_1)x_2 - (x_3 - x_1) \\
&= (x_3 - x_1)(x_1 + x_2 + x_3 - 1).
\end{aligned}$$

1. **Szigorú konvexitás az $[1, +\infty)$ intervallumon:**
   Ha $1 \le x_1 < x_2 < x_3$, akkor egyrészt $x_3 - x_1 > 0$, másrészt $x_1 \ge 1$, $x_2 > 1$, $x_3 > 1$, tehát
   $$x_1 + x_2 + x_3 - 1 > 1 + 1 + 1 - 1 = 2 > 0.$$
   Két pozitív szám szorzataként $S(x_2, x_3) - S(x_1, x_2) > 0$, azaz $S(x_1, x_2) < S(x_2, x_3)$. Tehát $f$ **szigorúan konvex az $[1, +\infty)$ intervallumon**.

2. **Nem elfajuló intervallum, ahol $f$ szigorúan konkáv:**
   Válasszuk például a **$J = \left(-\infty, \dfrac{1}{3}\right]$** (vagy még egyszerűbben a **$J = (-\infty, 0]$**) intervallumot!
   Bármely $x_1 < x_2 < x_3 \le \frac{1}{3}$ esetén $x_3 - x_1 > 0$, míg $x_1 < \frac{1}{3}$, $x_2 < \frac{1}{3}$, $x_3 \le \frac{1}{3}$, így
   $$x_1 + x_2 + x_3 < \frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1 \implies x_1 + x_2 + x_3 - 1 < 0.$$
   Ebből $S(x_2, x_3) - S(x_1, x_2) = (x_3 - x_1)(x_1 + x_2 + x_3 - 1) < 0$, vagyis $S(x_1, x_2) > S(x_2, x_3)$. Így $f$ **szigorúan konkáv a $\left(-\infty, \frac{1}{3}\right]$ intervallumon** (és minden nem elfajuló részintervallumán, pl. $(-\infty, 0]$-n is).

---

### b) Hatványközép-egyenlőtlenség a Jensen-egyenlőtlenséggel *(4 pont)*

1. **A $g(x) = x^k$ függvény konvexitása $[0, +\infty)$-en ($k > 1$ egész):**
   Rögzítsünk egy tetszőleges $a \in [0, +\infty)$ pontot. A differenciahányados ($x \in [0, +\infty) \setminus \{a\}$):
   $$m_a(x) = \frac{x^k - a^k}{x - a} = x^{k - 1} + a x^{k - 2} + \dots + a^{k - 2} x + a^{k - 1}.$$
   Mivel $k - 1 \ge 1$, az első tag, $x \mapsto x^{k - 1}$, **szigorúan** monoton nő $[0, +\infty)$-en, míg $a \ge 0$ miatt az összes többi tag (beleértve a konstans $a^{k - 1}$ tagot is) nemnegatív együtthatójú, monoton növekedő függvénye $x$-nek (ha $a = 0$, akkor egyszerűen $m_0(x) = x^{k-1}$). Összegük, $m_a(x)$ tehát szigorúan monoton nő $[0, +\infty) \setminus \{a\}$-n, vagyis $g(x) = x^k$ **szigorúan konvex** $[0, +\infty)$-en. *(Megjegyzés: differenciálszámítással $g''(x) = k(k - 1)x^{k - 2} \ge 0$ $[0, +\infty)$-en, amiből szintén adódik a konvexitás.)*

2. **A Jensen-egyenlőtlenség alkalmazása:**
   Mivel $a_1, \dots, a_n \in [0, +\infty)$ és a $p_1 = p_2 = \dots = p_n = \frac{1}{n} > 0$ súlyok összege $\sum_{i=1}^n p_i = 1$, a többtagú Jensen-egyenlőtlenség szerint:
   $$g\!\left(\frac{a_1 + \dots + a_n}{n}\right) \le \frac{1}{n}g(a_1) + \dots + \frac{1}{n}g(a_n),$$
   azaz
   $$\left(\frac{a_1 + \dots + a_n}{n}\right)^k \le \frac{a_1^k + \dots + a_n^k}{n}.$$
   Mindkét oldal nemnegatív, és a $t \mapsto \sqrt[k]{t}$ függvény a $[0, +\infty)$ intervallumon szigorúan monoton növekvő, ezért $k$-adik gyököt vonva az egyenlőtlenség iránya megmarad:
   $$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}. \qquad \blacksquare$$

*(Megjegyzés: $g(x) = x^k$ szigorú konvexitása miatt egyenlőség pontosan akkor áll fenn, ha $a_1 = a_2 = \dots = a_n$.)*

---

## 4. feladat

a) Definiálja a Cauchy-sorozat fogalmát! Mondja ki és mindkét irányban bizonyítsa a sorozatokra vonatkozó Cauchy-féle konvergenciakritériumot! *(10 pont)*

b) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvények három alaptételét (korlátossági tétel, Weierstrass-tétel, Bolzano–Darboux-tétel), és adjon ellenpéldákat arra, mi romlik el, ha az intervallum nem korlátos vagy nem zárt! *(10 pont)*

**Megoldás.**

### a) A Cauchy-féle konvergenciakritérium *(10. tétel 2. rész)*

> **Definíció (Cauchy-sorozat).** Az $(a_n)$ valós sorozat **Cauchy-sorozat** (más szóval Cauchy-tulajdonságú), ha minden $\varepsilon > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, hogy minden $n, m \ge n_0$ indexpár esetén
> $$|a_n - a_m| < \varepsilon.$$

> **Tétel (Cauchy-féle konvergenciakritérium).** Egy $(a_n)$ valós sorozat akkor és csak akkor konvergens, ha Cauchy-sorozat.

*Bizonyítás:*

#### 1. Szükségesség ($\Rightarrow$): Minden konvergens sorozat Cauchy-sorozat

Tegyük fel, hogy $(a_n)$ konvergens, és jelölje $a = \lim_{n \to \infty} a_n \in \mathbb{R}$ a határértékét. Legyen $\varepsilon > 0$ tetszőleges.
A konvergencia definíciója szerint a $\frac{\varepsilon}{2} > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$, hogy minden $k \ge n_0$ esetén $|a_k - a| < \frac{\varepsilon}{2}$.
Ekkor bármely $n, m \ge n_0$ indexpárra a háromszög-egyenlőtlenség alapján:
$$|a_n - a_m| = |(a_n - a) + (a - a_m)| \le |a_n - a| + |a_m - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Tehát $(a_n)$ Cauchy-sorozat.

#### 2. Elégségesség ($\Leftarrow$): Minden valós Cauchy-sorozat konvergens

Tegyük fel, hogy $(a_n)$ Cauchy-sorozat. Három lépésben bizonyítjuk a konvergenciáját:

- **1. lépés: $(a_n)$ korlátos.**
  Alkalmazzuk a Cauchy-tulajdonságot $\varepsilon = 1$-re: létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n, m \ge n_1$ esetén $|a_n - a_m| < 1$.
  Rögzítsük $n = n_1$-et! Ekkor minden $m \ge n_1$-re $|a_m - a_{n_1}| < 1$, ahonnan a háromszög-egyenlőtlenség szerint:
  $$|a_m| = |(a_m - a_{n_1}) + a_{n_1}| \le |a_m - a_{n_1}| + |a_{n_1}| < 1 + |a_{n_1}|.$$
  Az $n_1$ előtti tagok száma véges, így a
  $$K := \max\bigl\{|a_1|, |a_2|, \dots, |a_{n_1 - 1}|,\ 1 + |a_{n_1}|\bigr\}$$
  számra (ha $n_1 = 1$, egyszerűen $K = 1 + |a_1|$) minden $m \in \mathbb{N}$ esetén $|a_m| \le K$, tehát $(a_n)$ korlátos.

- **2. lépés: Van konvergens részsorozata.**
  Mivel $(a_n)$ korlátos valós sorozat, a **Bolzano–Weierstrass-tétel** (amely a valós számok teljességi axiómáján múlik) szerint létezik egy $(a_{n_k})_{k=1}^\infty$ konvergens részsorozata. Jelölje határértékét $a \in \mathbb{R}$, azaz $\lim_{k \to \infty} a_{n_k} = a$.

- **3. lépés: Az egész $(a_n)$ sorozat $a$-hoz konvergál.**
  Legyen $\varepsilon > 0$ tetszőleges.
  - A Cauchy-tulajdonság alapján létezik olyan $n_0 \in \mathbb{N}$, hogy minden $n, m \ge n_0$ esetén $|a_n - a_m| < \frac{\varepsilon}{2}$.
  - Mivel $a_{n_k} \to a$, létezik olyan $k_0 \in \mathbb{N}$, hogy minden $k \ge k_0$ esetén $|a_{n_k} - a| < \frac{\varepsilon}{2}$.
  Mivel a részsorozat indexei szigorúan növekednek, $n_k \ge k$ minden $k \in \mathbb{N}$-re. Válasszunk tehát egy olyan rögzített $k \in \mathbb{N}$ indexet, amelyre $k \ge \max\{k_0, n_0\}$; ekkor egyszerre teljesül $k \ge k_0$ és $n_k \ge k \ge n_0$.
  Ekkor bármely $n \ge n_0$ esetén (az $m = n_k \ge n_0$ választással) a háromszög-egyenlőtlenségből:
  $$|a_n - a| \le |a_n - a_{n_k}| + |a_{n_k} - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$

Mivel minden $\varepsilon > 0$-hoz találtunk ilyen $n_0 \in \mathbb{N}$-et, $\lim_{n \to \infty} a_n = a$, vagyis $(a_n)$ konvergens. $\blacksquare$

---

### b) Korlátos zárt intervallumon folytonos függvények három alaptétele *(19. tétel)*

Legyen $[a, b] \subset \mathbb{R}$ ($a < b$) korlátos zárt intervallum, és legyen $f \in C[a, b]$ (azaz $f$ folytonos az $[a, b]$ intervallum minden pontjában, a végpontokban a megfelelő féloldali folytonosságot értve).

#### 1. Korlátossági tétel (Weierstrass I.)

> **Tétel.** Ha $f \in C[a, b]$, akkor $f$ korlátos az $[a, b]$ intervallumon (létezik $K \in \mathbb{R}$, hogy $|f(x)| \le K$ minden $x \in [a, b]$-re).

*Bizonyítás (indirekt):*
Tegyük fel, hogy $f$ nem korlátos $[a, b]$-n. Ekkor minden $n \in \mathbb{N}$-hez létezik olyan $x_n \in [a, b]$, amelyre
$$|f(x_n)| > n.$$
Az $(x_n)$ sorozat korlátos (mivel $a \le x_n \le b$), tehát a **Bolzano–Weierstrass-tétel** szerint van konvergens $(x_{n_k})$ részsorozata: $x_{n_k} \to c \in \mathbb{R}$.
Mivel $a \le x_{n_k} \le b$ minden $k$-ra, a rendezés határátmenetben való megőrzése miatt $a \le c \le b$, tehát $c \in [a, b]$.
Mivel $f$ folytonos a $c$ pontban ($[a, b]$-re szorítkozva), a folytonosságra vonatkozó átviteli elv szerint
$$f(x_{n_k}) \to f(c) \in \mathbb{R}.$$
Minden konvergens sorozat korlátos, így az $\bigl(f(x_{n_k})\bigr)$ sorozat korlátos. Ez azonban ellentmond annak, hogy $|f(x_{n_k})| > n_k \ge k \to +\infty$. Tehát $f$ korlátos $[a, b]$-n. $\blacksquare$

#### 2. Weierstrass maximum- és minimumtétele (Weierstrass II.)

> **Tétel (Weierstrass).** Ha $f \in C[a, b]$, akkor $f$ felveszi a maximumát és a minimumát az $[a, b]$ intervallumon, azaz léteznek $x_{\min}, x_{\max} \in [a, b]$ pontok úgy, hogy
> $$f(x_{\min}) \le f(x) \le f(x_{\max}) \qquad (\forall x \in [a, b]).$$

*Bizonyítás:*
Az előző tétel szerint az $\{f(x) : x \in [a, b]\}$ nemüres halmaz korlátos, tehát a teljességi axióma alapján létezik a szuprémuma:
$$M := \sup\{f(x) : x \in [a, b]\} \in \mathbb{R}.$$
Megmutatjuk indirekt, hogy létezik $x_{\max} \in [a, b]$, amelyre $f(x_{\max}) = M$.
Tegyük fel, hogy minden $x \in [a, b]$-re $f(x) < M$. Ekkor $M - f(x) > 0$ minden $x \in [a, b]$-re, tehát a
$$g(x) := \frac{1}{M - f(x)} \qquad (x \in [a, b])$$
függvény értelmezett és folytonos $[a, b]$-n (folytonos függvények hányadosa nem nulla nevezővel).
A korlátossági tétel szerint $g$ korlátos $[a, b]$-n: létezik $K > 0$, hogy minden $x \in [a, b]$-re
$$0 < \frac{1}{M - f(x)} \le K \implies M - f(x) \ge \frac{1}{K} \implies f(x) \le M - \frac{1}{K}.$$
Ez azt jelenti, hogy $M - \frac{1}{K} < M$ felső korlátja az $\{f(x) : x \in [a, b]\}$ halmaznak, ami ellentmond annak, hogy $M$ a **legkisebb** felső korlát! Tehát $f$ felveszi a maximumát.

A minimum létezése azonnal adódik, ha a fenti eredményt a szintén folytonos $-f \in C[a, b]$ függvényre alkalmazzuk (hiszen $-f$ maximumhelye éppen $f$ minimumhelye). $\blacksquare$

#### 3. Bolzano–Darboux-tétel (közbülsőérték-tétel)

> **Tétel (Bolzano–Darboux).** Ha $f \in C[a, b]$, akkor $f$ felvesz minden $f(a)$ és $f(b)$ közé eső értéket: bármely $c \in \mathbb{R}$ esetén, ha $f(a) < c < f(b)$ vagy $f(b) < c < f(a)$, akkor létezik olyan $\xi \in (a, b)$, amelyre $f(\xi) = c$.

*Bizonyítás:*
Feltehetjük, hogy $f(a) < c < f(b)$ (a fordított $f(a) > c > f(b)$ eset a $-f$ függvényre és $-c$-re visszavezethető). Definiáljuk a
$$H := \{x \in [a, b] : f(x) \le c\}$$
halmazt. Mivel $f(a) < c$, $a \in H$, tehát $H \neq \emptyset$; továbbá $H \subset [a, b]$, tehát $b$ felső korlátja $H$-nak. A teljességi axióma szerint létezik
$$\xi := \sup H \in [a, b].$$
Belátjuk, hogy $f(\xi) = c$:

1. **$f(\xi) \le c$:** A szuprémum $\varepsilon$-os jellemzése szerint minden $n \in \mathbb{N}$-hez létezik $x_n \in H$ úgy, hogy $\xi - \frac{1}{n} < x_n \le \xi$. A rendőrelv miatt $x_n \to \xi$. Mivel $x_n \in H$, minden $n$-re $f(x_n) \le c$. Az $f$ folytonossága miatt $f(x_n) \to f(\xi)$, így a rendezés öröklődéséből $f(\xi) \le c$.
   *(Mivel $f(\xi) \le c < f(b)$, innen az is következik, hogy $\xi < b$.)*
2. **$f(\xi) \ge c$:** Mivel $\xi = \sup H$ és $\xi < b$, minden $x \in (\xi, b]$ pontra $x \notin H$, azaz $f(x) > c$. Az $x \to \xi + 0$ jobb oldali határértéket véve $f$ folytonossága és a rendezés öröklődése miatt:
   $$f(\xi) = \lim_{x \to \xi + 0} f(x) \ge c.$$

A két egyenlőtlenségből $f(\xi) = c$. Mivel $f(a) < c = f(\xi) < f(b)$, ezért $\xi \neq a$ és $\xi \neq b$, vagyis $\xi \in (a, b)$. $\blacksquare$

#### 4. Ellenpéldák a feltételek elhagyására

- **Ha az intervallum nem zárt:**
  - *Korlátossági tétel megdől:* $f(x) = \dfrac{1}{x}$ folytonos a $(0, 1]$ intervallumon, mégsem korlátos rajta ($\lim_{x \to 0+0} \frac{1}{x} = +\infty$).
  - *Weierstrass-tétel megdől (korlátos függvényre is!):* $f(x) = x$ folytonos és korlátos a $(0, 1)$ nyílt intervallumon, még sincs se maximuma ($\sup = 1$), se minimuma ($\inf = 0$).
- **Ha az intervallum nem korlátos:**
  - *Korlátossági tétel megdől:* $f(x) = x$ folytonos a $[0, +\infty)$ zárt félegyenesen, mégsem korlátos.
  - *Weierstrass-tétel megdől (korlátos függvényre is!):* $f(x) = \dfrac{1}{1 + x^2}$ folytonos és korlátos a teljes $\mathbb{R}$-en ($0 < f(x) \le 1$), még sincs minimuma ($\inf = 0$, de $f(x) > 0$ minden $x$-re).
- *(Megjegyzés: a Bolzano–Darboux-tétel tetszőleges intervallumon igaz, ott az intervallum **összefüggősége** — pl. $[0, 1] \cup [2, 3]$-on hamis — és a **folytonosság** — pl. $\operatorname{sgn} x$ a $[-1, 1]$-en — nem hagyható el.)*

::: elmelet
**Elméleti háttér — a teljességi axióma szerepe a 4. feladatban:**
- Mind a Cauchy-kritérium ($\Leftarrow$ iránya), mind a Weierstrass- és Bolzano–Darboux-tételek a valós számok **teljességi axiómáján** állnak vagy buknak. A racionális számok $\mathbb{Q}$ halmazában mindegyik hamis (pl. $\sqrt{2}$ tizedes közelítései Cauchy-sorozatot alkotnak, de nem konvergálnak $\mathbb{Q}$-ban; $f(x) = x^2 - 2$ nem vesz fel $0$-t $\mathbb{Q}$-ban; $g(x) = \frac{1}{x^2 - 2}$ folytonos $[0, 2] \cap \mathbb{Q}$-n, mégsem korlátos).
:::
