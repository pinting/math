# Minta vizsga 11

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #11)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.25,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.3, -0.3) grid (3.3, 2.3);
  \draw[axis] (-2.4, 0) -- (3.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.35) -- (0, 2.45) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % Segédjelölések 0,5 és 1,5 magasságban
  \draw (0.04, 0.5) -- (-0.04, 0.5) node[left] {\scriptsize $0{,}5$};
  \draw (0.04, 1.5) -- (-0.04, 1.5) node[left] {\scriptsize $1{,}5$};

  % [-2, -1]: egyenes szakasz (-2, 1)-től (-1, 0)-ig
  \draw[draw=blue!80!black, very thick] (-2, 1) -- (-1, 0);
  % [-1, 1): parabola y = 2 - 0.5*(x - 1)^2
  \draw[draw=blue!80!black, very thick, domain=-1:1, samples=60]
    plot (\x, {2 - 0.5*(\x - 1)*(\x - 1)});
  % (1, 2]: egyenes szakasz (1, 1.5)-től (2, 1)-ig, majd [2, 3]: konstans y = 1
  \draw[draw=blue!80!black, very thick] (1, 1.5) -- (2, 1) -- (3, 1);

  % Üres karikák a szakadási pontnál: (1, 2) és (1, 1.5)
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1.5) circle (2.2pt);

  % Teli pontok: végpontok (-2, 1), (3, 1), töréspont (-1, 0), izolált f(1) = 0.5
  \fill[blue!80!black] (-2, 1) circle (2.3pt);
  \fill[blue!80!black] (-1, 0) circle (2.0pt);
  \fill[blue!80!black] (1, 0.5) circle (2.3pt);
  \fill[blue!80!black] (3, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, a $[-2, 3]$ intervallumon értelmezett $f$ függvényre vonatkoznak.

- **1/a** $\displaystyle\lim_{x \to 1+0} f(x) = ?$ A) $0{,}5$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.
- **1/b** Az $f$ maximuma a $[-2, 3]$ intervallumon? A) $1$; B) $1{,}5$; C) $2$; D) $+\infty$; E) N.L.
- **1/c** Ha $g(x) = [x]$, akkor $\displaystyle\lim_{x \to 1} g\bigl(f(x)\bigr) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $2$; E) N.L.
- **1/d** Van-e az $f$ függvénynek lokális minimuma az $x = 1$ pontban?
- **1/e** Differenciálható-e $f$ az $x = -1$ pontban?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\displaystyle\lim_{n \to \infty} \left(\frac{n + 2}{n - 1}\right)^n = ?$ A) $1$; B) $e$; C) $e^2$; D) $e^3$; E) $+\infty$.
- **1/g** $\displaystyle\lim_{x \to +\infty} \operatorname{th} x = ?$ A) $-1$; B) $0$; C) $\dfrac{1}{2}$; D) $1$; E) $+\infty$.
- **1/h** $\bigl(\operatorname{ch}(3x)\bigr)' = ?$
- **1/i** Igaz-e, hogy ha egy $f : (a, b) \to \mathbb{R}$ függvény folytonos és gyengén konvex (azaz minden $x, y \in (a, b)$-re $f\!\left(\frac{x + y}{2}\right) \le \frac{f(x) + f(y)}{2}$), akkor $f$ biztosan konvex az $(a, b)$ intervallumon?
- **1/j** $\displaystyle\lim_{x \to +\infty} x^{1/x} = ?$ A) $0$; B) $1$; C) $e$; D) $+\infty$; E) N.L.
- **1/k** Igaz-e, hogy minden korlátos valós számsorozat Cauchy-sorozat?
- **1/l** Mennyi a $\displaystyle\liminf_{n \to \infty} \cos\!\left(\frac{n\pi}{2}\right)$ értéke? A) $-1$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/m** Az $f(x) = \dfrac{x^2 + 3}{x - 2}$ függvény ferde aszimptotájának egyenlete: A) $y = x$; B) $y = x - 2$; C) $y = x + 2$; D) $y = 2x$; E) nincs ferde aszimptotája.
- **1/n** Igaz-e, hogy létezik olyan $f : [0, 1] \to \mathbb{R}$ függvény, amely Darboux-tulajdonságú, de egyetlen pontban sem folytonos?
- **1/o** A $T'(t) = -2\bigl(T(t) - 20\bigr)$ differenciálegyenlet $T(0) = 100$ kezdeti feltételű megoldására mennyi $\displaystyle\lim_{t \to +\infty} T(t)$? A) $0$; B) $20$; C) $80$; D) $100$; E) $+\infty$.

## 2. feladat

a) Mondja ki és bizonyítsa a függvényhatárérték egyértelműségét, lokális korlátosságát, előjeltartását és a függvényekre vonatkozó rendőrelvet! *(5 pont)*

b) Definiálja a $\operatorname{sh} x$, $\operatorname{ch} x$, $\operatorname{th} x$ és $\operatorname{cth} x$ hiperbolikus függvényeket, bizonyítsa a $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ és az $\operatorname{sh}(x + y)$ addíciós azonosságot, valamint vezesse le az $\operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right)$ képletet és deriváltját! *(5 pont)*

c) Határozza meg és bizonyítsa az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldását! Oldja meg a Newton-féle lehűlési törvény $T'(t) = -k\bigl(T(t) - T_0\bigr)$ differenciálegyenletét ($T(0) = T_{\text{kezdő}}$ kezdeti feltétellel), igazolva a megoldás egyértelműségét! *(5 pont)*

## 3. feladat

Végezze el az
$$f(x) = \frac{x^2}{x - 1}$$
függvény teljes függvényvizsgálatát (értelmezési tartomány, tengelymetszetek, paritás, határértékek és aszimptoták, első derivált / monotonitás / szélsőértékek, második derivált / konvexitás / inflexiós pontok, értékkészlet, összefoglaló táblázat és grafikon vázolása)! *(10 pont)*

## 4. feladat

a) Az $e = \displaystyle\lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ definícióból kiindulva (Taylor-sor használata nélkül, közvetlenül a binomiális tétellel) bizonyítsa be, hogy a $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens és összege $e$! Mutassa be továbbá $e^x$ kapcsolatát a folytonos kamatos kamattal $\left(\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x\right)$! *(10 pont)*

b) Konstruáljon olyan $f : [0, 1] \to \mathbb{R}$ függvényt, amely minden nem elfajuló részintervallumon minden valós értéket felvesz (a kettes számrendszerbeli jegyek átlagának $\limsup$-ja és a $\operatorname{tg}$ függvény segítségével), és bizonyítsa be ezt a tulajdonságot (valamint azt, hogy $f$ Darboux-tulajdonságú, de sehol sem folytonos)! *(10 pont)*
