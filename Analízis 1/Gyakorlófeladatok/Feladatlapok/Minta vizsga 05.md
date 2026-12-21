# Minta vizsga 05

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #05)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.15,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.4, -1.2) grid (3.3, 2.4);
  \draw[axis] (-2.5, 0) -- (3.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.3) -- (0, 2.55) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % x < -1: egyenes felegyenes y = x + 1.5
  \draw[draw=blue!80!black, very thick] (-2.4, -0.9) -- (-1, 0.5);
  % (-1, 1): konkav parabolaiv y = 2 - x^2
  \draw[draw=blue!80!black, very thick, domain=-1:1, samples=70]
    plot (\x, {2 - \x*\x});
  % (1, 3]: konstans szakasz y = 1.5
  \draw[draw=blue!80!black, very thick] (1, 1.5) -- (3, 1.5);
  % Ures karikak a szakadasi / hatarertek pontokban
  \draw[draw=blue!80!black, fill=white, thick] (-1, 0.5) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (-1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1.5) circle (2.2pt);
  % Teli pontok: f(-1) = 0, f(1) = 0.5, f(3) = 1.5
  \fill[blue!80!black] (-1, 0) circle (2.3pt);
  \fill[blue!80!black] (1, 0.5) circle (2.3pt);
  \fill[blue!80!black] (3, 1.5) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, $(-\infty, 3]$-on értelmezett $f$ függvényre vonatkoznak.
*(A $(-\infty, -1)$ félegyenesen $f(x) = x + 1{,}5$, a $(-1, 1)$ intervallumon $f(x) = 2 - x^2$, az $(1, 3]$ intervallumon $f(x) = 1{,}5$, továbbá $f(-1) = 0$ és $f(1) = 0{,}5$.)*

- **1/a** $\displaystyle\lim_{x \to -1+0} f(x) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $2$; E) N.L.
- **1/b** Az $f$ szuprémuma a $[-1, 3]$-on? A) $0$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.
- **1/c** Konkáv-e $f$ a $[-1, 1]$ zárt intervallumon?
- **1/d** Ha $h(x) = [x]$ (egészrész), akkor $\displaystyle\lim_{x \to 1} h(f(x)) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $1{,}5$; E) N.L.
- **1/e** Mennyi $f'(2)$? A) $0$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Igaz-e, hogy minden Cauchy-sorozat korlátos?
- **1/g** $\displaystyle\lim_{n \to \infty} \frac{3n^2 + 5n - 1}{6n^2 - n + 4} = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $2$; D) $3$; E) $+\infty$.
- **1/h** Konvergens-e a $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$ váltakozó harmonikus sor?
- **1/i** Igaz-e, hogy ha $f \in C[0, 1]$, $f(0) = -2$ és $f(1) = 5$, akkor létezik $\xi \in (0, 1)$, amelyre $f(\xi) = \pi$?
- **1/j** $\arcsin\!\left(-\dfrac{\sqrt{3}}{2}\right) = ?$ A) $-\dfrac{\pi}{3}$; B) $-\dfrac{\pi}{6}$; C) $\dfrac{2\pi}{3}$; D) $\dfrac{4\pi}{3}$; E) N.L.
- **1/k** $\bigl(\operatorname{arsh} x\bigr)' = ?$
- **1/l** Mi az $f(x) = \dfrac{x^2 + 3x + 1}{x}$ függvény ferde aszimptotájának egyenlete $+\infty$-ben? A) $y = x$; B) $y = x + 3$; C) $y = 3x + 1$; D) nincs ferde aszimptotája.
- **1/m** $\displaystyle\lim_{x \to +\infty} \frac{\log x}{x} = ?$ A) $0$; B) $1$; C) $e$; D) $+\infty$; E) N.L.
- **1/n** Igaz-e, hogy ha $f$ kétszer differenciálható $\mathbb{R}$-en és $f''(a) = 0$, akkor $a$ biztosan inflexiós pontja $f$-nek?
- **1/o** A $\displaystyle\sin x = \sum_{n=0}^{\infty} a_n x^n$ Maclaurin-sorában $a_3 = ?$ A) $\dfrac{1}{6}$; B) $-\dfrac{1}{6}$; C) $\dfrac{1}{3}$; D) $-\dfrac{1}{3}$; E) $0$.

## 2. feladat

a) Mondja ki a sorozat határértékének $\varepsilon$–$n_0$ definícióját és tagadását (divergencia), fogalmazza meg ekvivalens alakjait ($a_n - a \to 0$, $|a_n - a| \to 0$, környezetes jellemzés), és bizonyítsa a határérték egyértelműségét! *(5 pont)*

b) Igazolja a $|\sin x| \le |x|$ becslésből a $\sin x$ és $\cos x$ folytonosságát! Definiálja pontosan az $\arcsin$, $\arccos$, $\arctan$ és $\operatorname{arccot}$ függvényeket (értelmezési tartomány, értékkészlet, monotonitás, folytonosság indoklása, grafikonok vázolása)! *(5 pont)*

c) Sorolja fel a teljes függvényvizsgálat lépéseit, definiálja a függőleges, vízszintes és ferde aszimptotát, és bizonyítsa be a ferde aszimptota ($y = mx + b$) paramétereire vonatkozó határérték-képleteket! *(5 pont)*

## 3. feladat

a) Differenciálszámítás használata nélkül mutassa meg, hogy az $f(x) = x^3 - x^2$ függvény szigorúan konvex az $[1, +\infty)$ intervallumon, és adjon meg egy nem elfajuló intervallumot, ahol $f$ szigorúan konkáv! *(6 pont)*

b) A Jensen-egyenlőtlenség segítségével bizonyítsa be, hogy ha $a_1, \dots, a_n \ge 0$ és $k > 1$ egész szám, akkor
$$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}!$$
*(4 pont)*

## 4. feladat

a) Definiálja a Cauchy-sorozat fogalmát! Mondja ki és mindkét irányban bizonyítsa a sorozatokra vonatkozó Cauchy-féle konvergenciakritériumot! *(10 pont)*

b) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvények három alaptételét (korlátossági tétel, Weierstrass-tétel, Bolzano–Darboux-tétel), és adjon ellenpéldákat arra, mi romlik el, ha az intervallum nem korlátos vagy nem zárt! *(10 pont)*
