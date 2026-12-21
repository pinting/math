# Minta vizsga 12 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #12 | Lefedett vizsgatételek: 13 (2. rész), 37 (kieg.), 42, 44, 45)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** vízszintes aszimptota $-\infty$-ben, elsőfajú (ugrásos) szakadás, inflexiós pont, korlátos oszcilláció határérték nélkül, teleszkopikus sor, harmonikus sor divergenciája, L'Hospital-szabály és korlátai, $\cos(2x)$ Taylor-polinomja, sehol sem differenciálható folytonos függvény, logisztikus differenciálegyenlet egyensúlya és inflexiója, iránymező izoklinái.
- **Pozitív tagú sorok, iránymezők és L'Hospital-ellenpéldák:** részletösszegek korlátossága, majoráns/minoráns kritérium, $\sum 1/n^2$ és a mértani sor; iránymezők és az $y' = \frac{y}{x}$, $y' = \frac{x}{y}$, $y' = -\frac{x}{y}$ egyenletek megoldása segédfüggvényekkel (ortogonális trajektóriák); a L'Hospital-szabály alkalmazhatóságának két különböző sérülése.
- **Számítási gyakorlatok:** $[1^\infty]$ és $[0^0]$ típusú hatványhatárértékek L'Hospital-szabállyal, $\log(1 + x)$ $9$-edfokú Taylor-polinomja és Lagrange-hibabecslése $[0, 1]$-en, valamint az exponenciális oldódás szöveges differenciálegyenlete.
- **Gillis-konstrukció és a logisztikus differenciálegyenlet:** mindenütt folytonos, sehol sem monoton és sehol sem differenciálható függvény kontinuum sok ősképpel, valamint a Verhulst-féle logisztikus egyenlet teljes analitikus és minőségi megoldása.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : \mathbb{R} \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($0$) | **1/f** | **A** ($1/4$) | **1/k** | **N** |
| **1/b** | **C** (elsőfajú / ugrás) | **1/g** | **N** | **1/l** | **C** ($y \equiv 10$) |
| **1/c** | **I** | **1/h** | **B** ($1/2$) | **1/m** | **C** ($y = 5$) |
| **1/d** | **E** (N.L.) | **1/i** | **C** ($0$) | **1/n** | **C** ($y = cx$, $x \neq 0$) |
| **1/e** | **I** | **1/j** | **$1 - 2x^2 + \dfrac{2}{3}x^4$** | **1/o** | **N** |

*Részletes indoklások:*

- **1/a — B ($0$).** A grafikon $x \to -\infty$ esetén aszimptotikusan az $x$-tengelyhez ($y = 0$) simul (a konkrétan ábrázolt $e^x$ görbére $\lim_{x \to -\infty} e^x = 0$), tehát $\lim_{x \to -\infty} f(x) = 0$.

- **1/b — C (elsőfajú / ugrás).** Az $x = 1$ pontban mindkét féloldali határérték létezik és véges, de különböznek: $f(1 - 0) = f(1) = 1{,}5$, míg $f(1 + 0) = 1$. Ez pontosan az elsőfajú, ugrásos szakadási hely definíciója (az ugrás nagysága $1 - 1{,}5 = -0{,}5$).

- **1/c — I (igen).** Az $x = 0$ pontban a grafikon simán csatlakozik (létezik az érintő: $f'_-(0) = f'_+(0) = 1$), balról ($x < 0$) szigorúan konvex, jobbról ($0 < x < 1$) pedig szigorúan konkáv, tehát görbületet vált: a $(0;\, 1)$ pont inflexiós pontja $f$-nek.

- **1/d — E (N.L.).** Az $x > 1$ félegyenesen $f$ periodikusan hullámzik $0$ és $1$ között (például $k \in \mathbb{N}^+$-ra $x_k = 2k \to +\infty$ mentén $f(x_k) = 0$, míg $y_k = 2k + 1 \to +\infty$ mentén $f(y_k) = 1$), ezért az átviteli elv szerint $\lim_{x \to +\infty} f(x)$ nem létezik.

- **1/e — I (igen).** Minden $x \in \mathbb{R}$ esetén $0 \le f(x) \le 1{,}5$ ($x \le 0$-ra $0 < f(x) \le 1$; $0 \le x \le 1$-re $1 \le f(x) \le 1{,}5$; $x > 1$-re $0 \le f(x) \le 1$), tehát $f$ alulról és felülről is korlátos $\mathbb{R}$-en.

- **1/f — A ($\dfrac{1}{4}$).** Teleszkopikus sor: mivel $\frac{1}{n(n + 1)(n + 2)} = \frac{1}{2}\left(\frac{1}{n(n + 1)} - \frac{1}{(n + 1)(n + 2)}\right)$, az $N$-edik részletösszeg
  $$s_N = \frac{1}{2}\left(\frac{1}{1 \cdot 2} - \frac{1}{(N + 1)(N + 2)}\right) \xrightarrow{N \to \infty} \frac{1}{4}.$$

- **1/g — N (nem).** A $\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens ($\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$), hiszen a tagokat kettőhatvány-hosszú blokkokba ($\frac{1}{2^{j-1}+1} + \dots + \frac{1}{2^j}$, $j = 1, \dots, k$) csoportosítva minden blokk összege legalább $\frac{1}{2}$, így $s_{2^k} \ge 1 + \frac{k}{2} \to +\infty$.

- **1/h — B ($\dfrac{1}{2}$).** Kétszeri L'Hospital-szabállyal (vagy $e^x = 1 + x + \frac{x^2}{2} + o(x^2)$ Taylor-formulával):
  $$\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{e^x - 1}{2x} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}.$$

- **1/i — C ($0$).** A $[0 \cdot (-\infty)]$ alakot átírva $\left[\frac{-\infty}{+\infty}\right]$ alakra és L'Hospital-szabályt alkalmazva:
  $$\lim_{x \to 0^+} x \log x = \lim_{x \to 0^+} \frac{\log x}{x^{-1}} \overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{1/x}{-x^{-2}} = \lim_{x \to 0^+} (-x) = 0.$$

- **1/j — $1 - 2x^2 + \dfrac{2}{3}x^4$.** A $\cos u = 1 - \frac{u^2}{2!} + \frac{u^4}{4!} - \dots$ Maclaurin-sorba $u = 2x$-et helyettesítve (vagy a $0$-beli deriváltakból: $f(0) = 1$, $f'(0) = 0$, $f''(0) = -4$, $f'''(0) = 0$, $f^{(4)}(0) = 16$):
  $$T_4(x) = 1 - \frac{(2x)^2}{2} + \frac{(2x)^4}{24} = 1 - 2x^2 + \frac{2}{3}x^4.$$

- **1/k — N (nem).** Létezik olyan $f \in C[0, 1]$ folytonos függvény, amely a $[0, 1]$ intervallum **egyetlen** pontjában sem differenciálható (Weierstrass 1872, illetve a 4/a feladatban igazolt Gillis-konstrukció).

- **1/l — C ($y \equiv 10$).** A konstans megoldásoknál $y' \equiv 0$, így $3y\left(1 - \frac{y}{10}\right) = 0 \iff y = 0$ vagy $y = 10$. A pozitív egyensúlyi megoldás tehát $y \equiv 10$ (az eltartóképesség $K = 10$).

- **1/m — C ($y = 5$).** A logisztikus egyenletnél $y'' = r y'\left(1 - \frac{2y}{K}\right)$, amely $0 < y < K$ esetén pontosan $y = \frac{K}{2} = \frac{10}{2} = 5$ értéknél vált előjelet ($+$-ról $-$-ra). Mivel $y(0) = 2 < 5 < 10$, a szigorúan növekedő megoldásgörbe valóban eléri az $y = 5$ szintet, ahol inflexiós pontja van.

- **1/n — C ($y = cx$, $x \neq 0$).** Az izoklina a konstans $c \in \mathbb{R}$ meredekségű pontok halmaza: $\frac{y}{x} = c$ ($x \neq 0$), azaz $y = cx$ ($x \neq 0$), vagyis az origón átmenő egyenesek (az origó nélkül).

- **1/o — N (nem).** A L'Hospital-szabály csak **elégséges**, nem szükséges feltétel: ha $\lim_{x \to a} \frac{f'(x)}{g'(x)}$ nem létezik, attól még $\lim_{x \to a} \frac{f(x)}{g(x)}$ létezhet (lásd a 2/c feladat ellenpéldáit!).

::: elmelet
**Elméleti háttér — korlátosság vs. határérték és a L'Hospital-szabály iránya:**
- *Korlátos, de nem konvergens (1/d–1/e):* A konvergenciához a korlátosság szükséges, de nem elégséges — a periodikus oszcilláció korlátos marad, még sincs határértéke $+\infty$-ben.
- *Logisztikus modell alapadatai (1/l–1/m):* Az $y' = ry(1 - y/K)$ egyenletből ránézésre leolvasható a két egyensúly ($0$ és $K$) és a maximális növekedési sebességhez tartozó inflexiós szint ($K/2$).
:::

---

## 2. feladat

a) Mondja ki és bizonyítsa a pozitív tagú sorok konvergenciakritériumát (részletösszegek korlátossága) és a majoráns/minoráns kritériumot! Ezek segítségével igazolja, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor konvergens, és vezesse le a mértani sor összegképletét ($|q| < 1$)! *(5 pont)*

b) Definiálja az elsőrendű $y' = f(x, y)$ differenciálegyenlet iránymezőjét és izoklináit! Integrálszámítás nélkül, alkalmas segédfüggvényekkel oldja meg az $y' = \dfrac{y}{x}$ ($x \neq 0$), $y' = \dfrac{x}{y}$ ($y \neq 0$) és $y' = -\dfrac{x}{y}$ ($y \neq 0$) differenciálegyenleteket, és értelmezze geometriailag a megoldásgörbéket (beleértve az ortogonális trajektóriákat)! *(5 pont)*

c) Mutasson két különböző okból adódó példát arra, amikor a L'Hospital-szabály nem alkalmazható (például $\displaystyle\lim_{x \to 0}\frac{x^2 \sin\frac{1}{x}}{\sin x}$ és $\displaystyle\lim_{x \to +\infty}\frac{x - \sin x}{x + \sin x}$), indokolja a szabály alkalmazhatatlanságát, és határozza meg mindkét határértéket! *(5 pont)*

**Megoldás.**

### a) Pozitív tagú sorok, összehasonlító kritérium, $\sum \frac{1}{n^2}$ és a mértani sor

1. **Pozitív (nemnegatív) tagú sorok konvergenciakritériuma:**
   > **Tétel.** Ha minden $k \ge 1$-re $a_k \ge 0$, akkor a $\displaystyle\sum_{k=1}^{\infty} a_k$ sor pontosan akkor konvergens, ha az $s_n = \sum_{k=1}^{n} a_k$ részletösszegek sorozata felülről korlátos. Ha $(s_n)$ nem korlátos felülről, akkor $\displaystyle\sum_{k=1}^{\infty} a_k = +\infty$.

   *Bizonyítás.* Mivel minden $n \ge 1$-re $a_{n+1} \ge 0$, ezért $s_{n+1} = s_n + a_{n+1} \ge s_n$, vagyis az $(s_n)$ sorozat **monoton növekedő**. Monoton növekedő sorozat pontosan akkor konvergens, ha felülről korlátos (ekkor határértéke $\sup_n s_n \in \mathbb{R}$); ha nem korlátos felülről, akkor $s_n \to +\infty$. $\blacksquare$

2. **Majoráns és minoráns (összehasonlító) kritérium:**
   > **Tétel (összehasonlító kritérium).** Tegyük fel, hogy minden $k \ge 1$-re $0 \le a_k \le b_k$.
   > - **Majoráns kritérium:** Ha $\sum_{k=1}^{\infty} b_k$ konvergens, akkor $\sum_{k=1}^{\infty} a_k$ is konvergens (és $\sum a_k \le \sum b_k$).
   > - **Minoráns kritérium:** Ha $\sum_{k=1}^{\infty} a_k = +\infty$, akkor $\sum_{k=1}^{\infty} b_k = +\infty$.

   *Bizonyítás.* Az $s_n = \sum_{k=1}^{n} a_k$ és $t_n = \sum_{k=1}^{n} b_k$ részletösszegekre minden $n$-re $0 \le s_n \le t_n$.
   - Ha $\sum b_k = B < +\infty$, akkor $s_n \le t_n \le B$ minden $n$-re, így $(s_n)$ felülről korlátos, tehát az előző tétel szerint $\sum a_k$ konvergens (és rendezés öröklődésével $\sum a_k \le B$).
   - Ha $\sum a_k = +\infty$, akkor $s_n \to +\infty$, és $t_n \ge s_n$ miatt $t_n \to +\infty$, tehát $\sum b_k = +\infty$. $\blacksquare$

3. **A $\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor konvergenciája:**
   Minden $k \ge 2$ egész számra:
   $$0 < \frac{1}{k^2} < \frac{1}{k(k - 1)} = \frac{1}{k - 1} - \frac{1}{k}.$$
   A részletösszegekre tehát ($n \ge 2$ esetén) teleszkopikus összegzéssel:
   $$s_n = \sum_{k=1}^{n} \frac{1}{k^2} < 1 + \sum_{k=2}^{n} \left(\frac{1}{k - 1} - \frac{1}{k}\right) = 1 + \left(1 - \frac{1}{n}\right) = 2 - \frac{1}{n} < 2$$
   (és $n = 1$-re $s_1 = 1 < 2$). Mivel a pozitív tagú sor részletösszegei felülről korlátosak $2$-vel (illetve $\sum_{k=2}^{\infty} \frac{1}{k^2}$-nek majoránsa a konvergens $\sum_{k=2}^{\infty} \frac{1}{k(k-1)} = 1$ teleszkopikus sor), a sor **konvergens**, és összege legfeljebb $2$. $\blacksquare$

4. **A mértani sor összegképlete ($|q| < 1$):**
   Tekintsük a $\sum_{n=0}^{\infty} q^n$ sort. Ha $q \neq 1$, akkor az $N$-edik részletösszeg ($s_N = 1 + q + \dots + q^N$) kielégíti a $(1 - q)s_N = (1 + q + \dots + q^N) - (q + q^2 + \dots + q^{N+1}) = 1 - q^{N+1}$ teleszkopikus azonosságot, tehát:
   $$s_N = \frac{1 - q^{N+1}}{1 - q}.$$
   Ha $|q| < 1$, akkor $q^{N+1} \to 0$ ($N \to \infty$), így
   $$\sum_{n=0}^{\infty} q^n = \lim_{N \to \infty} s_N = \lim_{N \to \infty} \frac{1 - q^{N+1}}{1 - q} = \frac{1}{1 - q}.$$
   *(Megjegyzés: $|q| \ge 1$ esetén $|q^n| \ge 1$, így $q^n \not\to 0$, ezért a konvergencia szükséges feltétele miatt a sor divergens.)* $\blacksquare$

---

### b) Iránymezők, izoklinák és a három példa differenciálegyenlet

> **Definíció (iránymező és izoklina).** Legyen $D \subset \mathbb{R}^2$ és $f : D \to \mathbb{R}$. Az $y' = f(x, y)$ elsőrendű differenciálegyenlet **iránymezője** (meredekségmezője) azt jelenti, hogy minden $(x, y) \in D$ ponthoz hozzárendeljük az $m = f(x, y)$ meredekségű irányt (a ponton átmenő $f(x, y)$ meredekségű kis egyenesszakaszt). Egy $y : I \to \mathbb{R}$ differenciálható függvény pontosan akkor megoldása az egyenletnek, ha grafikonja (**megoldásgörbe**) minden $(x, y(x))$ pontjában érinti az iránymezőt.
>
> Rögzített $c \in \mathbb{R}$-hez a $\{(x, y) \in D : f(x, y) = c\}$ ponthalmazt **izoklinának** (azonos dőlésű görbének) nevezzük: ezen a halmazon az iránymező minden szakasza $c$ meredekségű (párhuzamos).

1. **$y' = \dfrac{y}{x}$ ($x \neq 0$):**
   Legyen $I \subset (0, +\infty)$ vagy $I \subset (-\infty, 0)$ nyílt intervallum, és tekintsük a $g(x) := \dfrac{y(x)}{x}$ segédfüggvényt! A hányadosszabállyal:
   $$g'(x) = \frac{y'(x)\cdot x - y(x)}{x^2} = \frac{\frac{y(x)}{x}\cdot x - y(x)}{x^2} = 0 \qquad (x \in I).$$
   Mivel $g' \equiv 0$ az $I$ intervallumon, $g$ állandó: $\frac{y(x)}{x} = C$, vagyis **$y(x) = Cx$** ($C \in \mathbb{R}$). Ellenőrzés: $(Cx)' = C = \frac{Cx}{x}$. $\checkmark$
   - *Geometriai kép:* Az origón átmenő egyenesek (a jobb és bal félsíkon külön választható meredekséggel); az iránymező radiális (minden pontban az origó felé mutat), az izoklinák is az $y = cx$ ($x \neq 0$) egyenesek.

2. **$y' = \dfrac{x}{y}$ ($y \neq 0$):**
   Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$. Az egyenletből $2y(x)y'(x) - 2x = 0$, ami a láncszabály szerint:
   $$\bigl(y(x)^2 - x^2\bigr)' = 0 \qquad (x \in I).$$
   Tehát létezik $C \in \mathbb{R}$, hogy $y(x)^2 - x^2 = C$, azaz $y(x)^2 = x^2 + C$. Mivel $y$ folytonos és sehol sem $0$ az $I$ intervallumon, a Bolzano–Darboux-tétel miatt állandó előjelű $I$-n, így minden megoldás
   $$y(x) = \sqrt{x^2 + C} \qquad \text{vagy} \qquad y(x) = -\sqrt{x^2 + C}$$
   (olyan $I$ intervallumon, ahol $x^2 + C > 0$). Ellenőrzés: $\left(\pm\sqrt{x^2 + C}\right)' = \pm\frac{x}{\sqrt{x^2 + C}} = \frac{x}{y(x)}$. $\checkmark$
   - *Geometriai kép:* $C = 0$ esetén az $y = \pm x$ aszimptota-egyenesek ($x \neq 0$); $C > 0$ esetén az $y^2 - x^2 = C$ egyenlő szárú hiperbolák felső és alsó ágai; $C < 0$ esetén az $x^2 - y^2 = -C$ hiperbolák jobb és bal ágának felső, ill. alsó felei ($|x| > \sqrt{-C}$).

3. **$y' = -\dfrac{x}{y}$ ($y \neq 0$):**
   Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$. A $2y(x)$-szel való szorzás után $2x + 2y(x)y'(x) = 0$, azaz
   $$\bigl(x^2 + y(x)^2\bigr)' = 0 \qquad (x \in I).$$
   Így $x^2 + y(x)^2$ állandó $I$-n, és $y(x) \neq 0$ miatt ez az állandó szigorúan pozitív, jelöljük $R^2$-tel ($R > 0$). Az állandó előjel miatt minden megoldás:
   $$y(x) = \sqrt{R^2 - x^2} \qquad \text{vagy} \qquad y(x) = -\sqrt{R^2 - x^2} \qquad \bigl(I \subset (-R, R)\bigr).$$
   Ellenőrzés: $\left(\pm\sqrt{R^2 - x^2}\right)' = \pm\frac{-x}{\sqrt{R^2 - x^2}} = -\frac{x}{y(x)}$. $\checkmark$
   - *Geometriai kép és ortogonális trajektóriák:* Az origó középpontú, $R > 0$ sugarú körök felső és alsó nyílt félkörei. Mivel az 1. és a 3. egyenlet meredekségeinek szorzata minden $x, y \neq 0$ pontban $\frac{y}{x} \cdot \left(-\frac{x}{y}\right) = -1$, a körök minden metszéspontban merőlegesen metszik az $y = Cx$ sugarakat: a két megoldáscsalád egymás **ortogonális trajektóriája**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.82]
  % --- 1. y' = y/x ---
  \begin{scope}[xshift=0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[thick, black!80] (-1.8, -1.8) -- (-0.08, -0.08);
    \draw[thick, black!80] (0.08, 0.08) -- (1.8, 1.8);
    \draw[thick, black!80] (-1.8, 1.8) -- (-0.08, 0.08);
    \draw[thick, black!80] (0.08, -0.08) -- (1.8, -1.8);
    \draw[thick, black!55] (-1.8, -0.72) -- (-0.1, -0.04);
    \draw[thick, black!55] (0.1, 0.04) -- (1.8, 0.72);
    \draw[thick, black!55] (-1.8, 0.72) -- (-0.1, 0.04);
    \draw[thick, black!55] (0.1, -0.04) -- (1.8, -0.72);
    \draw[thick, black!55] (-0.8, -1.8) -- (-0.04, -0.09);
    \draw[thick, black!55] (0.04, 0.09) -- (0.8, 1.8);
    \draw[thick, black!55] (-0.8, 1.8) -- (-0.04, 0.09);
    \draw[thick, black!55] (0.04, -0.09) -- (0.8, -1.8);
    \draw[fill=white] (0,0) circle (2pt);
    \node at (0, -2.55) {\footnotesize $y' = \frac{y}{x} \implies y = Cx$};
  \end{scope}

  % --- 2. y' = x/y ---
  \begin{scope}[xshift=5.5cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[dashed, black!60] (-1.8, -1.8) -- (1.8, 1.8);
    \draw[dashed, black!60] (-1.8, 1.8) -- (1.8, -1.8);
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {sqrt(\x*\x + 0.5)});
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {-sqrt(\x*\x + 0.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {sqrt(\x*\x + 1.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {-sqrt(\x*\x + 1.5)});
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \node at (0, -2.55) {\footnotesize $y' = \frac{x}{y} \implies y^2 - x^2 = C$};
  \end{scope}

  % --- 3. y' = -x/y ---
  \begin{scope}[xshift=11.0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[thick, black!55] (0, 0) circle (0.65);
    \draw[thick, black!80] (0, 0) circle (1.2);
    \draw[thick, black!80] (0, 0) circle (1.75);
    \foreach \r in {0.65, 1.2, 1.75} {
      \draw[fill=white] (\r, 0) circle (1.8pt);
      \draw[fill=white] (-\r, 0) circle (1.8pt);
    }
    \node at (0, -2.55) {\footnotesize $y' = -\frac{x}{y} \implies x^2 + y^2 = R^2$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Mikor NEM alkalmazható a L'Hospital-szabály? (Két különböző ok)

1. **1. példa — $\displaystyle\lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{\sin x} = \mathbf{0}$ (nem létezik $\lim \frac{f'}{g'}$):**
   - *Miért nem alkalmazható a L'Hospital-szabály?*
     A tört $\left[\frac{0}{0}\right]$ alakú, és a $0$ egy pontozott környezetében $g'(x) = \cos x \neq 0$, azonban a deriváltak hányadosa:
     $$\frac{f'(x)}{g'(x)} = \frac{2x\sin\frac{1}{x} - \cos\frac{1}{x}}{\cos x}.$$
     Mivel $x \to 0$ esetén $2x\sin\frac{1}{x} \to 0$ és $\cos x \to 1$, viszont $-\cos\frac{1}{x}$ a $[-1, 1]$ intervallumban oszcillál (az $x_n = \frac{1}{2n\pi}$ sorozaton $\cos\frac{1}{x_n} = +1$, így $\frac{f'(x_n)}{g'(x_n)} \to -1$, míg az $y_n = \frac{1}{(2n+1)\pi}$ sorozaton $\cos\frac{1}{y_n} = -1$, így $\frac{f'(y_n)}{g'(y_n)} \to +1$ adódik), ezért **$\displaystyle\lim_{x \to 0} \frac{f'(x)}{g'(x)}$ nem létezik**. Így a L'Hospital-szabály alkalmazásának feltétele sérül.
   - *A határérték kiszámítása:*
     Írjuk át szorzat alakba ($x \neq 0$):
     $$\frac{x^2 \sin\frac{1}{x}}{\sin x} = \frac{x}{\sin x} \cdot x\sin\frac{1}{x}.$$
     Mivel $\lim_{x \to 0} \frac{x}{\sin x} = 1$, és $\left|x\sin\frac{1}{x}\right| \le |x| \to 0$ miatt a rendőrelv szerint $\lim_{x \to 0} x\sin\frac{1}{x} = 0$, a szorzat határértéke:
     $$\lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{\sin x} = 1 \cdot 0 = \mathbf{0}.$$

2. **2. példa — $\displaystyle\lim_{x \to +\infty} \frac{x - \sin x}{x + \sin x} = \mathbf{1}$ (a nevező deriváltja végtelen sokszor eltűnik):**
   - *Miért nem alkalmazható a L'Hospital-szabály?*
     A tört $\left[\frac{+\infty}{+\infty}\right]$ alakú, azonban a nevező deriváltja $g'(x) = 1 + \cos x$, amely minden $x_k = (2k + 1)\pi$ ($k \in \mathbb{N}$) pontban **nulla**, tehát **nincs olyan $(M, +\infty)$ környezete a $+\infty$-nek, amelyen $g'(x) \neq 0$ teljesülne**! (Ráadásul a megmaradó pontokon $\frac{f'(x)}{g'(x)} = \frac{1 - \cos x}{1 + \cos x} = \operatorname{tg}^2\frac{x}{2}$ is $0$ és $+\infty$ között oszcillál, tehát nincs határértéke.)
   - *A határérték kiszámítása:*
     Osszuk el a számlálót és a nevezőt $x$-szel ($x > 0$):
     $$\frac{x - \sin x}{x + \sin x} = \frac{1 - \frac{\sin x}{x}}{1 + \frac{\sin x}{x}}.$$
     Mivel $\left|\frac{\sin x}{x}\right| \le \frac{1}{x} \to 0$ ($x \to +\infty$), a rendőrelv alapján $\lim_{x \to +\infty}\frac{\sin x}{x} = 0$, így:
     $$\lim_{x \to +\infty} \frac{x - \sin x}{x + \sin x} = \frac{1 - 0}{1 + 0} = \mathbf{1}.$$

::: elmelet
**Elméleti háttér — miért tilos mechanikusan L'Hospitalt alkalmazni?**
A L'Hospital-szabály feltételei ($g' \neq 0$ egy pontozott környezetben ÉS $\lim \frac{f'}{g'}$ létezése) nem puszta formalitások: ha $\lim \frac{f'}{g'}$ nem létezik, az eredeti határérték még létezhet; ha pedig $g'$ tetszőlegesen közel $0$-t vesz fel, a Cauchy-középértéktétel sem alkalmazható (és egy közös zérushely-tényezővel való szabálytalan egyszerűsítés akár hamis határértéket is adhat!).
:::

---

## 3. feladat

a) Számítsa ki a következő határértékeket a L'Hospital-szabály segítségével:
$$\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^{\sin x}!$$
*(4 pont)*

b) Adja meg az $f(x) = \log(1 + x)$ függvény $a = 0$ pont körüli $9$-edfokú Taylor-polinomját, és a Lagrange-féle maradéktag segítségével adjon hibabecslést a $[0, 1]$ intervallumon! *(3 pont)*

c) Cukor vízben oldódása során az oldódás sebessége arányos a még fel nem oldódott cukor mennyiségével. Ha eredetileg $50\text{ kg}$ cukor volt az oldatban és $5$ óra elteltével $20\text{ kg}$ fel nem oldódott cukor maradt, akkor mennyi időt kell még várni ahhoz, hogy a cukor $90\%$-a feloldódjon? *(3 pont)*

**Megoldás.**

### a) Határértékek a L'Hospital-szabály segítségével

1. **$\displaystyle\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \mathbf{e^2}$:**
   Ha $x \to 0^+$, akkor $1 + \sin(2x) \to 1$ és $\operatorname{ctg} x \to +\infty$, tehát $[1^\infty]$ alakú határozatlansággal állunk szemben. A $\left(0, \frac{\pi}{4}\right)$ intervallumon $1 + \sin(2x) > 1 > 0$, így exponenciális alakba írva:
   $$\bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \exp\Bigl(\operatorname{ctg} x \cdot \log\bigl(1 + \sin(2x)\bigr)\Bigr).$$
   Számítsuk ki a kitevő határértékét a $\operatorname{ctg} x = \frac{1}{\operatorname{tg} x}$ átírással ($\left[\frac{0}{0}\right]$ alak; $\left(0, \frac{\pi}{4}\right)$-en $\operatorname{tg} x > 0$ és $(\operatorname{tg} x)' = \frac{1}{\cos^2 x} \neq 0$):
   $$\begin{aligned}
   \lim_{x \to 0^+} \frac{\log\bigl(1 + \sin(2x)\bigr)}{\operatorname{tg} x}
   &\overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{\frac{2\cos(2x)}{1 + \sin(2x)}}{\frac{1}{\cos^2 x}} \\
   &= \lim_{x \to 0^+} \frac{2\cos(2x)\cos^2 x}{1 + \sin(2x)} = \frac{2 \cdot 1 \cdot 1^2}{1 + 0} = 2.
   \end{aligned}$$
   Az $e^t$ exponenciális függvény folytonossága miatt:
   $$\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \mathbf{e^2}.$$

2. **$\displaystyle\lim_{x \to 0^+} x^{\sin x} = \mathbf{1}$:**
   Ha $x \to 0^+$, mind az alap, mind a kitevő $0$-hoz tart ($[0^0]$ határozatlan alak). A $\left(0, \frac{\pi}{2}\right)$ intervallumon $x > 0$ és $\sin x > 0$, így:
   $$x^{\sin x} = \exp\bigl(\sin x \cdot \log x\bigr).$$
   Írjuk a kitevőt $\left[\frac{-\infty}{+\infty}\right]$ hányados alakra (ahol $\left(\frac{1}{\sin x}\right)' = -\frac{\cos x}{\sin^2 x} \neq 0$ a $\left(0, \frac{\pi}{2}\right)$ intervallumon):
   $$\begin{aligned}
   \lim_{x \to 0^+} (\sin x \cdot \log x)
   &= \lim_{x \to 0^+} \frac{\log x}{\frac{1}{\sin x}} \overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{\cos x}{\sin^2 x}} \\
   &= -\lim_{x \to 0^+} \frac{\sin^2 x}{x\cos x} = -\lim_{x \to 0^+} \left(\frac{\sin x}{x} \cdot \operatorname{tg} x\right) = -(1 \cdot 0) = 0.
   \end{aligned}$$
   Az $e^t$ függvény folytonossága alapján:
   $$\lim_{x \to 0^+} x^{\sin x} = e^0 = \mathbf{1}.$$

---

### b) A $\log(1 + x)$ függvény $9$-edfokú Taylor-polinomja és hibabecslése $[0, 1]$-en

Az $f(x) = \log(1 + x)$ ($x > -1$) magasabb rendű deriváltjai ($k \ge 1$):
$$f^{(k)}(x) = (-1)^{k-1}(k - 1)!\,(1 + x)^{-k}, \qquad f(0) = 0, \qquad f^{(k)}(0) = (-1)^{k-1}(k - 1)!.$$
Mivel $\frac{f^{(k)}(0)}{k!} = \frac{(-1)^{k-1}}{k}$, az $a = 0$ körüli $9$-edfokú Taylor-polinom:
$$T_9(x) = \mathbf{x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \frac{x^6}{6} + \frac{x^7}{7} - \frac{x^8}{8} + \frac{x^9}{9}}.$$

**Hibabecslés a $[0, 1]$ intervallumon (Lagrange-maradéktaggal):**
- $x = 0$-ra $f(0) - T_9(0) = 0$.
- Tetszőleges $x \in (0, 1]$ esetén létezik $\xi \in (0, x) \subset (0, 1)$, amelyre:
  $$R_9(x) = f(x) - T_9(x) = \frac{f^{(10)}(\xi)}{10!} x^{10} = \frac{(-1)^9 \cdot 9!\,(1 + \xi)^{-10}}{10!} x^{10} = -\frac{x^{10}}{10(1 + \xi)^{10}}.$$
Mivel $0 < x \le 1$ és $\xi > 0$, fennáll $x^{10} \le 1$ és $(1 + \xi)^{10} > 1$, tehát minden $x \in [0, 1]$-re:
$$\bigl|\log(1 + x) - T_9(x)\bigr| = |R_9(x)| \le \frac{x^{10}}{10} \le \mathbf{\frac{1}{10} = 0{,}1}.$$

---

### c) Cukor oldódása — exponenciális differenciálegyenlet

Jelölje $y(t) > 0$ a $t \ge 0$ óra elteltével még fel nem oldódott cukor mennyiségét kilogrammban.

1. **A differenciálegyenlet és megoldása:**
   Az oldódás sebessége ($-y'(t)$) arányos $y(t)$-vel, tehát létezik $k > 0$ állandó, amelyre:
   $$y'(t) = -k\,y(t).$$
   Az $(e^{kt} y(t))' = (y'(t) + k y(t))e^{kt} = 0$ egyenlőségből $y(t) = y_0 e^{-kt}$. A kezdeti feltétel szerint $y(0) = 50\text{ kg}$, így:
   $$y(t) = 50\,e^{-kt}.$$

2. **A $k$ állandó meghatározása:**
   $t = 5$ óra után $y(5) = 20\text{ kg}$ maradt:
   $$50\,e^{-5k} = 20 \iff e^{-5k} = \frac{2}{5} \iff 5k = \log\frac{5}{2} \iff k = \frac{1}{5}\log\frac{5}{2}.$$

3. **A $90\%$-os feloldódás időpontja és a még hátralévő idő:**
   Ha a cukor $90\%$-a feloldódott, akkor $10\%$-a maradt feloldatlanul, azaz $y(T) = 0{,}1 \cdot 50 = 5\text{ kg}$:
   $$50\,e^{-kT} = 5 \iff e^{-kT} = \frac{1}{10} \iff kT = \log 10 \iff T = \frac{\log 10}{k} = \frac{5\log 10}{\log(5/2)} \approx 12{,}565\text{ óra}.$$
   Mivel $5$ óra már eltelt, a még hátralévő várakozási idő:
   $$\Delta t = T - 5 = 5\left(\frac{\log 10}{\log(5/2)} - 1\right) = 5\cdot\frac{\log 10 - \log(5/2)}{\log(5/2)} = 5\cdot\frac{\log 4}{\log(5/2)} = \mathbf{\frac{10\log 2}{\log(5/2)} \approx 7{,}56\text{ óra}}$$
   (körülbelül **$7\text{ óra } 34\text{ perc}$**).

::: elmelet
**Elméleti háttér — gyors ellenőrzések:**
- A 3/a első részében $(1 + \sin 2x)^{\operatorname{ctg} x} = \bigl[(1 + \sin 2x)^{1/\sin 2x}\bigr]^{\sin 2x \cdot \operatorname{ctg} x} \to e^2$, hiszen $\sin 2x \cdot \operatorname{ctg} x = 2\cos^2 x \to 2$.
- A 3/c feladatban az exponenciális folyamat emlékezetmentessége miatt $t = 5$ órától ($20\text{ kg}$-tól) indulva a negyedelődéshez ($20 \to 5\text{ kg}$) szükséges idő közvetlenül $e^{-k\Delta t} = \frac{1}{4} \implies \Delta t = \frac{\log 4}{k} = \frac{10\log 2}{\log(5/2)}$.
:::

---

## 4. feladat

a) Bizonyítsa be Gillis konstrukciójával (egymásba skatulyázott zárt téglalapok segítségével), hogy létezik olyan $f \in C[0, 1]$ folytonos függvény, amely egyetlen nem elfajuló részintervallumon sem monoton, sehol sem differenciálható, és minden $y_0 \in [0, 1]$ értékre $f^{-1}(y_0)$ kontinuum számosságú! *(10 pont)*

b) Definiálja a logisztikus differenciálegyenletet ($y' = r\,y\left(1 - \dfrac{y}{K}\right)$, $r, K > 0$)! Határozza meg az összes konstans és sehol el nem tűnő megoldását (a $z = \dfrac{1}{y}$ helyettesítéssel, egyértelműséggel együtt) adott $y(0) = y_0 \neq 0$ kezdeti feltétel mellett! Végezze el a megoldásgörbék minőségi vizsgálatát ($0 < y_0 < K$, $y_0 > K$, $y_0 < 0$), határozza meg a szigmoid görbe inflexiós pontját, és vázolja a megoldásgörbéket! *(10 pont)*

**Megoldás.**

### a) Sehol sem monoton, sehol sem differenciálható folytonos függvény (Gillis-konstrukció)

> **Tétel (Gillis).** Létezik olyan $f \in C[0, 1]$ folytonos függvény, amely egyetlen nem elfajuló részintervallumon sem monoton, sehol sem differenciálható (a végpontokban féloldali értelemben sem), és minden $y_0 \in [0, 1]$ értékre az $f^{-1}(y_0)$ őskép kontinuum számosságú.

*Bizonyítás:*

**1. A konstrukció lépései és $f$ jóldefiniáltsága:**
A függvény grafikonját zárt téglalapok egymásba skatulyázott $F_0 \supset F_1 \supset F_2 \supset \dots$ unióinak metszeteként állítjuk elő a $[0, 1] \times [0, 1]$ egységnégyzetben.

- **0-adik szint:** $F_0 := [0, 1] \times [0, 1]$, a megjelölt két átellenes sarokpont $(0, 0)$ és $(1, 1)$.
- **1-es szint:** $F_0$-on belül elhelyezünk $6$ zárt téglalapot, amelyek szélessége $\frac{1}{6} < \frac{1}{4}$, magassága $\frac{1}{2}$, $x$-vetületeik felosztják a $[0, 1]$ intervallumot, és minden szomszédos pár a közös függőleges oldalegyenesen lévő megjelölt sarokpontban csatlakozik:
  $$R_1 = \left[0, \tfrac{1}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_2 = \left[\tfrac{1}{6}, \tfrac{2}{6}\right]\!\times\!\left[\tfrac{1}{2}, 1\right],\quad R_3 = \left[\tfrac{2}{6}, \tfrac{3}{6}\right]\!\times\!\left[\tfrac{1}{2}, 1\right],$$
  $$R_4 = \left[\tfrac{3}{6}, \tfrac{4}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_5 = \left[\tfrac{4}{6}, \tfrac{5}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_6 = \left[\tfrac{5}{6}, 1\right]\!\times\!\left[\tfrac{1}{2}, 1\right].$$
  A megjelölt átellenes sarokpontok rendre $(0, 0)$ és $(\frac{1}{6}, \frac{1}{2})$; $(\frac{1}{6}, \frac{1}{2})$ és $(\frac{2}{6}, 1)$; $(\frac{2}{6}, 1)$ és $(\frac{3}{6}, \frac{1}{2})$; $(\frac{3}{6}, \frac{1}{2})$ és $(\frac{4}{6}, 0)$; $(\frac{4}{6}, 0)$ és $(\frac{5}{6}, \frac{1}{2})$; valamint $(\frac{5}{6}, \frac{1}{2})$ és $(1, 1)$. Legyen $F_1 := \bigcup_{i=1}^{6} R_i$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.72, yscale=4.2]
  \draw[thin, black!40] (0, 0) rectangle (6, 1);
  \draw[draw=black, fill=black!8, thin] (0, 0) rectangle (1, 0.5);
  \draw[draw=black, fill=black!8, thin] (1, 0.5) rectangle (2, 1);
  \draw[draw=black, fill=black!8, thin] (2, 0.5) rectangle (3, 1);
  \draw[draw=black, fill=black!8, thin] (3, 0) rectangle (4, 0.5);
  \draw[draw=black, fill=black!8, thin] (4, 0) rectangle (5, 0.5);
  \draw[draw=black, fill=black!8, thin] (5, 0.5) rectangle (6, 1);
  \draw[dashed, black!55] (0, 0) -- (1, 0.5) -- (2, 1) -- (3, 0.5) -- (4, 0) -- (5, 0.5) -- (6, 1);
  \foreach \x/\y in {0/0, 1/0.5, 2/1, 3/0.5, 4/0, 5/0.5, 6/1} {
    \fill[black] (\x, \y) circle (1.8pt);
  }
  \node[below left] at (0, 0) {\footnotesize $(0, 0)$};
  \node[above right] at (6, 1) {\footnotesize $(1, 1)$};
  \node[below] at (0.5, 0) {\footnotesize $R_1$};
  \node[above] at (1.5, 1) {\footnotesize $R_2$};
  \node[above] at (2.5, 1) {\footnotesize $R_3$};
  \node[below] at (3.5, 0) {\footnotesize $R_4$};
  \node[below] at (4.5, 0) {\footnotesize $R_5$};
  \node[above] at (5.5, 1) {\footnotesize $R_6$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

- **$k \to k + 1$ lépés ($k \ge 1$):** Minden $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ zárt téglalapban — amelynek szélessége $\frac{1}{6^k} < \frac{1}{4^k}$ ($k \ge 1$), magassága $\frac{1}{2^k}$, és két átellenes sarka meg van jelölve — az $1$-es szint mintájára (ha a bal alsó és jobb felső sarok megjelölt, közvetlenül átskálázva; ha a bal felső és jobb alsó, akkor függőlegesen tükrözve) elhelyezünk $6$ darab, $\frac{1}{6^{k+1}}$ széles és $\frac{1}{2^{k+1}}$ magas zárt altéglalapot a megfelelő megjelölt sarkokkal. Legyen $F_{k+1}$ ezen $6^{k+1}$ darab $(k+1)$-edik szintű téglalap uniója.

Minden $x \in [0, 1]$ esetén az $S_k(x) := \{t \in \mathbb{R} : (x, t) \in F_k\}$ függőleges metszet:
- egyetlen $\frac{1}{2^k}$ hosszú zárt intervallum, ha $x$ nem esik $k$-adik szintű oldalegyenesre (vagy $x \in \{0, 1\}$);
- két, a közös megjelölt sarokban metsző $\frac{1}{2^k}$ hosszú zárt intervallum uniója, vagyis egy legfeljebb $\frac{2}{2^k} = \frac{1}{2^{k-1}}$ hosszú korlátos zárt intervallum, ha $x$ közös függőleges oldalra esik.

Mivel $S_0(x) \supset S_1(x) \supset \dots$ egymásba skatulyázott korlátos zárt intervallumok, amelyek hossza $\le \frac{2}{2^k} \to 0$, a Cantor-féle közösrész-tulajdonság szerint minden $x \in [0, 1]$-hez **egyetlen** $y = f(x) \in [0, 1]$ létezik úgy, hogy $\{(x, f(x))\} = \bigcap_{k=0}^{\infty} F_k \cap \{(x, t) : t \in \mathbb{R}\}$. Minden megjelölt sarokpont minden további szinten is megjelölt marad, így illeszkedik $f$ grafikonjára; speciálisan $f(0) = 0$ és $f(1) = 1$.

**2. Folytonosság ($f \in C[0, 1]$):**
Legyen $x \in [0, 1]$ és $\varepsilon > 0$; válasszunk $k \in \mathbb{N}$-et úgy, hogy $\frac{1}{2^k} < \varepsilon$.
- Ha $x \in (a_k, b_k)$ valamely $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ téglalap $x$-vetületének belsejében van, akkor minden $t \in [a_k, b_k]$-ra $f(t), f(x) \in [c_k, d_k]$, tehát $|f(t) - f(x)| \le \frac{1}{2^k} < \varepsilon$.
- Ha $x$ két $k$-adik szintű téglalap, $[a_k, x] \times [c_k, d_k]$ és $[x, b'_k] \times [c'_k, d'_k]$ közös oldalán van, akkor $(x, f(x))$ a közös megjelölt sarkuk, így $f(x) \in [c_k, d_k] \cap [c'_k, d'_k]$. Ezért mind $t \in [a_k, x]$, mind $t \in [x, b'_k]$ esetén $|f(t) - f(x)| \le \frac{1}{2^k} < \varepsilon$, tehát az $(a_k, b'_k)$ környezeten teljesül $|f(t) - f(x)| < \varepsilon$. (A végpontokon féloldali folytonosság ugyanígy adódik.)

Mivel $f \in C[0, 1]$, $f(0) = 0$, $f(1) = 1$ és $f(x) \in [0, 1]$, a Bolzano–Darboux-tétel miatt $R(f) = [0, 1]$.

**3. Egyetlen nem elfajuló részintervallumon sem monoton:**
Legyen $[a, b] \subset [0, 1]$, $a < b$. Válasszunk $k$-t úgy, hogy $\frac{2}{6^k} \le b - a$; ekkor létezik egy $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ téglalap, amelyre $[a_k, b_k] \subset [a, b]$. A $T_k$-n belüli $6$ altéglalap osztópontjait $a_k = t_0 < t_1 < \dots < t_6 = b_k$-val jelölve a megjelölt sarkok értékei vagy $f(t_0) = c_k < f(t_2) = d_k > f(t_4) = c_k$, vagy (tükrözött esetben) $f(t_0) = d_k > f(t_2) = c_k < f(t_4) = d_k$. Egyik esetben sem monoton $f$ az $[a_k, b_k]$-n, tehát $[a, b]$-n sem.

**4. Sehol sem differenciálható:**
Tegyük fel indirekt, hogy valamely $\xi \in (0, 1)$ pontban létezik a véges $f'(\xi)$ derivált. Ekkor $\varepsilon = 1$-hez létezik $\delta > 0$, hogy minden $x \in [0, 1]$, $0 < |x - \xi| < \delta$ esetén
$$\left|\frac{f(x) - f(\xi)}{x - \xi} - f'(\xi)\right| < 1 \implies |f(x) - f(\xi)| \le M|x - \xi|,$$
ahol $M := |f'(\xi)| + 1 > 0$ (és az $|f(x) - f(\xi)| \le M|x - \xi|$ egyenlőtlenség $x = \xi$-re is triviálisan teljesül). Válasszunk $k \in \mathbb{N}$-et úgy, hogy egyszerre teljesüljön $\frac{1}{6^k} < \delta$ és $2^k > M$ (azaz $M \cdot \frac{1}{4^k} < \frac{1}{2^k}$), és legyen $T_k = [a_k, b_k] \times [c_k, d_k]$ egy olyan $k$-adik szintű téglalap, amelyre $\xi \in [a_k, b_k]$. Mivel $b_k - a_k = \frac{1}{6^k} < \delta$, azért $a_k, b_k \in (\xi - \delta, \xi + \delta)$, és a háromszög-egyenlőtlenséggel:
$$|f(b_k) - f(a_k)| \le |f(b_k) - f(\xi)| + |f(\xi) - f(a_k)| \le M(b_k - \xi) + M(\xi - a_k) = M(b_k - a_k) = \frac{M}{6^k} < \frac{M}{4^k} < \frac{1}{2^k}.$$
Másrészt $T_k$ két átellenes megjelölt sarka rajta van $f$ grafikonján, így $|f(b_k) - f(a_k)| = d_k - c_k = \frac{1}{2^k}$, ami ellentmondás! (A $\xi = 0$ és $\xi = 1$ végpontokra a féloldali deriváltaknál ugyanígy ellentmondást kapunk a $[0, \frac{1}{6^k}]$ és $[\frac{6^k-1}{6^k}, 1]$ téglalapokkal.)

**5. Minden $y_0 \in [0, 1]$ esetén $f^{-1}(y_0)$ kontinuum számosságú:**
Legyen $y_0 \in [0, 1]$. Az $1$-es szint téglalapjai közül:
- ha $y_0 \in \left[0, \frac{1}{2}\right]$, akkor $R_1$ és $R_4$;
- ha $y_0 \in \left(\frac{1}{2}, 1\right]$, akkor $R_2$ és $R_6$
olyan két zárt téglalap, amelyek $y$-vetülete tartalmazza $y_0$-t, míg $x$-vetületeik **diszjunkt** zárt intervallumok! Ugyanez a kettéágazás minden $T_n = I_{y_0, \omega|_n} \times [c_n, d_n]$ ($y_0 \in [c_n, d_n]$) téglalapon belül megismételhető (akár eredeti, akár tükrözött állású $T_n$ esetén az $1$-es és $4$-es, ill. a $2$-es és $6$-os altéglalapok diszjunkt $x$-vetületűek).

Így minden végtelen $\omega = (\omega_1, \omega_2, \dots) \in \{0, 1\}^{\mathbb{N}^+}$ sorozathoz indukcióval kapunk egy $I_{y_0, \omega|_1} \supset I_{y_0, \omega|_2} \supset \dots$ egymásba skatulyázott zárt intervallumsorozatot, amelynek hossza $\frac{1}{6^n} \to 0$. A Cantor-tétel szerint metszetük egyetlen $\{x(\omega)\}$ pont, és mivel $(x(\omega), y_0) \in F_n$ minden $n$-re, ezért $f(x(\omega)) = y_0$. Ha $\omega \neq \omega'$, akkor az első eltérő $n$ indexnél $I_{y_0, \omega|_n} \cap I_{y_0, \omega'|_n} = \emptyset$, tehát $x(\omega) \neq x(\omega')$. Mivel $\omega \mapsto x(\omega)$ injektív leképezés a kontinuum számosságú $\{0, 1\}^{\mathbb{N}^+}$ halmazból $f^{-1}(y_0) \subseteq [0, 1]$-be, ezért $f^{-1}(y_0)$ kontinuum számosságú. $\blacksquare$

---

### b) A logisztikus differenciálegyenlet

> **Definíció (logisztikus differenciálegyenlet).** Az
> $$y'(t) = r\,y(t)\left(1 - \frac{y(t)}{K}\right) \qquad (r > 0,\ K > 0)$$
> elsőrendű differenciálegyenletet **logisztikus differenciálegyenletnek** (Verhulst-egyenletnek) nevezzük, ahol $r$ a kis populációra jellemző növekedési ráta, $K$ pedig a környezet eltartóképessége (telítési szintje).

1. **Konstans (egyensúlyi) megoldások:**
   Ha $y(t) \equiv c$ konstans, akkor $y' \equiv 0$, tehát $rc\left(1 - \frac{c}{K}\right) = 0 \iff c = 0$ vagy $c = K$. Így a két konstans megoldás minden $t \in \mathbb{R}$-re:
   $$y(t) \equiv 0 \qquad \text{és} \qquad y(t) \equiv K.$$

2. **Az összes sehol el nem tűnő megoldás meghatározása ($z = \frac{1}{y}$ helyettesítéssel):**
   > **Tétel.** Legyen $I \subset \mathbb{R}$ nyílt intervallum, és $y : I \to \mathbb{R}$ differenciálható, sehol el nem tűnő ($y(t) \neq 0$) függvény. Ekkor $y$ pontosan akkor megoldása a logisztikus egyenletnek $I$-n, ha létezik olyan $A \in \mathbb{R}$ állandó (amelyre $1 + A e^{-rt} \neq 0$ minden $t \in I$-re), hogy
   > $$y(t) = \frac{K}{1 + A e^{-rt}} \qquad (t \in I).$$
   > Adott $y(0) = y_0 \neq 0$ kezdeti feltétel ($0 \in I$) mellett $A = \dfrac{K - y_0}{y_0}$, és az egyetlen megoldás:
   > $$y(t) = \frac{K y_0}{y_0 + (K - y_0)e^{-rt}} = \frac{K}{1 + \frac{K - y_0}{y_0}e^{-rt}}.$$

   *Bizonyítás:*
   - **Csak ezek a megoldások (egyértelműség):** Legyen $y : I \to \mathbb{R}$ megoldás, $y(t) \neq 0$ ($\forall t \in I$), és vezessük be a $z(t) := \dfrac{1}{y(t)}$ segédfüggvényt! A reciprok deriválási szabályával:
     $$z'(t) = -\frac{y'(t)}{y(t)^2} = -\frac{r\,y(t)\left(1 - \frac{y(t)}{K}\right)}{y(t)^2} = -r\left(\frac{1}{y(t)} - \frac{1}{K}\right) = -r\left(z(t) - \frac{1}{K}\right).$$
     A $w(t) := z(t) - \dfrac{1}{K}$ jelöléssel $w'(t) = -r\,w(t)$ az $I$ intervallumon. Ekkor
     $$\bigl(w(t)e^{rt}\bigr)' = \bigl(w'(t) + r\,w(t)\bigr)e^{rt} = 0 \qquad (t \in I),$$
     tehát létezik $C \in \mathbb{R}$ állandó, amelyre $w(t) = C e^{-rt}$. Visszahelyettesítve és $A := K C$ jelöléssel:
     $$\frac{1}{y(t)} = z(t) = \frac{1}{K} + C e^{-rt} = \frac{1 + A e^{-rt}}{K} \implies y(t) = \frac{K}{1 + A e^{-rt}},$$
     ahol $1 + A e^{-rt} \neq 0$ minden $t \in I$-re. ($A = 0$ pontosan az $y \equiv K$ egyensúlyi megoldást adja.)
   - **Minden ilyen függvény megoldás:** Ha $y(t) = \frac{K}{1 + A e^{-rt}}$ ($1 + A e^{-rt} \neq 0$), akkor:
     $$y'(t) = \frac{K \cdot A r e^{-rt}}{(1 + A e^{-rt})^2} = r\cdot\frac{K}{1 + A e^{-rt}}\cdot\frac{A e^{-rt}}{1 + A e^{-rt}} = r\,y(t)\left(1 - \frac{1}{1 + A e^{-rt}}\right) = r\,y(t)\left(1 - \frac{y(t)}{K}\right).$$
   - **Kezdeti feltétel:** Ha $y(0) = y_0 \neq 0$, akkor $\frac{K}{1 + A} = y_0 \iff A = \frac{K - y_0}{y_0}$. $\blacksquare$

3. **A megoldásgörbék minőségi vizsgálata és a szigmoid inflexiós pontja:**
   Deriváljuk a differenciálegyenlet mindkét oldalát a második derivált meghatározásához:
   $$y''(t) = r\,y'(t)\left(1 - \frac{2y(t)}{K}\right) = r^2 y(t)\left(1 - \frac{y(t)}{K}\right)\left(1 - \frac{2y(t)}{K}\right).$$

   - **1. eset: $0 < y_0 < K$ (logisztikus növekedés, szigmoid görbe):**
     Ekkor $A = \frac{K - y_0}{y_0} > 0$, tehát $1 + A e^{-rt} > 1$ minden $t \in \mathbb{R}$-re. A megoldás a teljes $\mathbb{R}$-en értelmezett, $0 < y(t) < K$, $y'(t) > 0$ (szigorúan monoton növekedő), és
     $$\lim_{t \to -\infty} y(t) = 0, \qquad \lim_{t \to +\infty} y(t) = K.$$
     Az $y''(t)$ képletéből látszik, hogy $y < \frac{K}{2}$ esetén $y'' > 0$ (**konvex**, gyorsuló növekedés), $y > \frac{K}{2}$ esetén $y'' < 0$ (**konkáv**, lassuló növekedés), és az **inflexiós pont** pontosan az $y(t^*) = \dfrac{K}{2}$ szintnél van:
     $$\frac{K}{1 + A e^{-rt^*}} = \frac{K}{2} \iff A e^{-rt^*} = 1 \iff t^* = \frac{1}{r}\log A = \frac{1}{r}\log\frac{K - y_0}{y_0}.$$
     *(Ha $0 < y_0 < \frac{K}{2}$, akkor $t^* > 0$; ha $\frac{K}{2} < y_0 < K$, akkor $t^* < 0$, tehát $t \ge 0$-ra már végig konkáv.)* Az inflexiós pontban a növekedési sebesség maximális: $y'(t^*) = r\cdot\frac{K}{2}\cdot\frac{1}{2} = \frac{rK}{4}$.

   - **2. eset: $y_0 > K$ (túlnépesedésből csökkenés az eltartóképesség felé):**
     Ekkor $-1 < A = \frac{K - y_0}{y_0} < 0$, tehát a nevező $t_0 := \frac{1}{r}\log(-A) < 0$ pontban válik nullává. A $(t_0, +\infty)$ intervallumon $y(t) > K$, $y'(t) < 0$ (szigorúan monoton csökkenő), $y''(t) > 0$ (végig szigorúan konvex, nincs inflexiós pont), $\lim_{t \to t_0^+} y(t) = +\infty$ és $\lim_{t \to +\infty} y(t) = K$.

   - **3. eset: $y_0 < 0$:**
     Ekkor $A = \frac{K - y_0}{y_0} = \frac{K}{y_0} - 1 < -1$, így $t_0 := \frac{1}{r}\log(-A) > 0$. A $(-\infty, t_0)$ intervallumon $y(t) < 0$, $y'(t) < 0$, $y''(t) < 0$ (szigorúan csökkenő és konkáv), $\lim_{t \to -\infty} y(t) = 0$, és véges időben $\lim_{t \to t_0^-} y(t) = -\infty$.

4. **A megoldásgörbék vázlata:**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95]
  \draw[->] (-0.4, 0) -- (6.4, 0) node[right] {\footnotesize $t$};
  \draw[->] (0, -1.3) -- (0, 4.1) node[above] {\footnotesize $y(t)$};

  % Eltartóképesség y = K (= 3) és inflexiós szint y = K/2 (= 1.5)
  \draw[dashed, black!70] (0, 3) -- (6.1, 3);
  \node[left] at (0, 3) {\footnotesize $K$};
  \draw[dotted, black!55] (0, 1.5) -- (6.1, 1.5);
  \node[left] at (0, 1.5) {\footnotesize $\frac{K}{2}$};
  \node[below left] at (0, 0) {\footnotesize $0$};

  % Szigmoid görbe (0 < y0 < K/2): y(t) = 3 / (1 + 8*exp(-1.1*t))
  \draw[thick, blue!80!black, domain=0:6, samples=60] plot (\x, {3 / (1 + 8 * exp(-1.1 * \x))});
  % Inflexiós pont: t* = ln(8)/1.1 ≈ 1.89
  \fill[red!85!black] (1.89, 1.5) circle (2pt);
  \draw[dotted, black!55] (1.89, 0) -- (1.89, 1.5);
  \node[below] at (1.89, 0) {\footnotesize $t^*$};
  \node[right] at (2.05, 1.35) {\footnotesize inflexió};

  % Második növekvő görbe (K/2 < y0 < K)
  \draw[blue!60!black, domain=0:6, samples=50] plot (\x, {3 / (1 + 0.5 * exp(-1.1 * \x))});

  % Csökkenő görbe (y0 > K)
  \draw[blue!60!black, domain=0:6, samples=50] plot (\x, {3 / (1 - 0.25 * exp(-1.1 * \x))});
  \node[right] at (1.2, 3.65) {\footnotesize $y_0 > K$};
  \node[right] at (3.2, 2.52) {\footnotesize $0 < y_0 < K$};

  % Negatív kezdeti értékű görbe (y0 < 0): y(t) = 3 / (1 - 7*exp(-1.1*t)) -> t0 ≈ 1.77
  \begin{scope}
    \clip (0, -1.25) rectangle (6.1, 0);
    \draw[black!60, domain=0:0.9, samples=40] plot (\x, {3 / (1 - 7 * exp(-1.1 * \x))});
  \end{scope}
  \node[right] at (0.72, -0.9) {\footnotesize $y_0 < 0$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — miért különleges a $z = 1/y$ helyettesítés?**
A logisztikus egyenlet nemlineáris ($y^2$ tagot tartalmaz), azonban a $z = 1/y$ reciprokfüggvényre áttérve **lineáris**, állandó együtthatós differenciálegyenletre ($z' = -r(z - 1/K)$) transzformálódik (ez a Bernoulli-típusú differenciálegyenletek legfontosabb esete), amely már elemi Analízis 1 eszközökkel, integrálszámítás nélkül, egyértelműen megoldható!
:::
