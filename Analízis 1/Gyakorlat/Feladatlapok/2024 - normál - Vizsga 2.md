# 2024 - normál - Vizsga 2

*(2024/25 első félév — I. Mat. B.Sc. Analízis, második vizsga)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.35, yscale=1.15,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-1.6, -1.6) grid (2.9, 2.3);
  \draw[axis] (-1.7, 0) -- (3.05, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.7) -- (0, 2.45) node[above] {\footnotesize $y$};
  \foreach \x in {-1, 1, 2} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % x < 0: f(x) = -2*sqrt(|x|)*cos(3/x), ahol 3 rad = 171.88734 fok
  \begin{scope}
    \clip (-1.6, -1.65) rectangle (0, 2.35);
    \draw[draw=blue!80!black, thick, domain=-1.55:-0.4, samples=90]
      plot (\x, {-2*sqrt(abs(\x))*cos(171.88734/\x)});
    \draw[draw=blue!80!black, thick, domain=-0.4:-0.1, samples=120]
      plot (\x, {-2*sqrt(abs(\x))*cos(171.88734/\x)});
    \draw[draw=blue!80!black, thick, domain=-0.1:-0.02, samples=180]
      plot (\x, {-2*sqrt(abs(\x))*cos(171.88734/\x)});
  \end{scope}
  % (0, 1) U (1, 2): konvex parabolikus iv (x - 1)^2 - 1
  \draw[draw=blue!80!black, very thick, domain=0:2, samples=60]
    plot (\x, {(\x - 1)*(\x - 1) - 1});
  % x > 2: egyenes ag (2, 1)-bol lefele
  \draw[draw=blue!80!black, very thick] (2, 1) -- (2.9, -0.8);
  % Ures karikak a szakadasi/hatarertek pontokban
  \draw[draw=blue!80!black, fill=white, thick] (0, 0) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, -1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (2, 0) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (2, 1) circle (2.2pt);
  % Teli pontok: f(0) = f(1) = 1, f(2) = 2
  \fill[blue!80!black] (0, 1) circle (2.3pt);
  \fill[blue!80!black] (1, 1) circle (2.3pt);
  \fill[blue!80!black] (2, 2) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f$ függvényre vonatkoznak.
($f(x) = -2\sqrt{|x|}\cos\!\left(\frac{3}{x}\right)$ a $(-\infty, 0)$-n, és $f(0) = f(1) = 1$, $f(2) = 2$.)

- **1/a** Az $f$ maximuma a $[0, 2]$-n? A) $0$; B) $1$; C) $2$; D) $+\infty$; E) N.L.
- **1/b** $f'(1) = ?$ A) $0$; B) $1$; C) $-1$; D) $2$; E) N.L.
- **1/c** $\displaystyle\lim_{x \to 2-0} f(x) = ?$ A) $0$; B) $1$; C) $-1$; D) $2$; E) N.L.
- **1/d** Végtelen sok inflexiós pontja van-e $f$-nek?
- **1/e** Konvex-e $f$ az $[1, 2]$-n?
- **1/f** Igaz-e, hogy $\forall y \in (-1, 1)$-re $f^{-1}(\{y\})$ véges halmaz?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/g** Igaz-e, hogy ha $a_n \to 0$ és $b_n$ korlátos, akkor $a_n b_n$ konvergens?
- **1/h** Van-e folytonossági pontja az $x \cdot D(x)$ függvénynek (ahol $D(x)$ a Dirichlet-függvény)?
- **1/i** $\displaystyle\lim_{n \to \infty} \left(1 + \frac{0{,}5}{n}\right)^n = ?$ A) $1/2$; B) $1$; C) $\sqrt{e}$; D) $e$; E) $+\infty$; F) egyik sem.
- **1/j** $(\arccos x)' = ?$
- **1/k** $\left((x^2 + 1)^{13}\right)' = ?$ A) $13(x^2 + 1)^{12}$; B) $(2x + 2)(x^2 + 1)^{13}$; C) $26x(x^2 + 1)^{12}$; D) egyik sem.
- **1/l** Szigorúan monoton-e $\mathbb{R}$-en az $f(x) = x - \sin x$ függvény?
- **1/m** $\displaystyle\lim_{x \to 0} \frac{\sin 10x}{2x} = ?$
- **1/n** Tegyük föl, hogy $f(0) = 0$, $f'(0) = 1$, $f''(0) = 0$, $f'''(0) = -1$. Ekkor a $0$ $f$-nek A) lokális minimuma, B) lokális maximuma, C) inflexiós pontja, D) egyik sem.
- **1/o** A $\displaystyle\cos x = \sum_{n=0}^{\infty} a_n x^n$ Taylor-sorában $a_4 = ?$

## 2. feladat

a) Bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálhatóan végtelen! *(5 pont)*

b) Definiálja $a^x$-t $a > 1$ esetén valós $x$-re, feltéve, hogy racionális $x$-re már definiáltuk. Mutassa meg, hogy $a > 1$ esetén $a^{x_1} < a^{x_2}$, ha $x_1 < x_2$ valós számok (ismét felhasználhatja a hasonló tulajdonságot racionális $x$-ekre). *(5 pont)*

c) Definiálja, hogy $f$ lokálisan növekedő az $a \in \mathbb{R}$ pontban. Mondja ki azt a tételt, ami differenciálható függvények lokális növekedési/csökkenési pontjairól és szélsőértékhelyeiről szól. *(5 pont)*

## 3. feladat

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85]
  % OR ut (vizszintes)
  \draw[very thick, black] (0, 0) -- (6, 0);
  % OP fuggoleges tavolsag (szaggatott)
  \draw[dashed, black!65, thick] (0, 0) -- (0, -4);
  % PQ utvonal a mezon
  \draw[thick, blue!80!black] (0, -4) -- (2.2, 0);
  % Derekszog jeloles O-nal
  \draw[thin, black!60] (0.3, 0) -- (0.3, -0.3) -- (0, -0.3);
  % Meretvonalak / feliratok
  \draw[<->, thin, black!60] (0, 0.7) -- (6, 0.7);
  \node[above] at (3, 0.72) {\footnotesize $6\text{ km}$};
  \node[left] at (-0.1, -2) {\footnotesize $4\text{ km}$};
  % Pontok
  \fill[black] (0, 0) circle (2.2pt) node[above left] {\footnotesize $O$};
  \fill[blue!80!black] (2.2, 0) circle (2.2pt) node[above] {\footnotesize $Q$};
  \fill[black] (6, 0) circle (2.2pt) node[above right] {\footnotesize $R$};
  \fill[black] (0, -4) circle (2.2pt) node[below left] {\footnotesize $P$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Egy futó az ábrán látható $P$ pontból indul. Ez a pont az $O$ ponttól $4\text{ km}$-re délre van. Az $O$ ponttól $6\text{ km}$-re keletre van az $R$ pont, ahova minél gyorsabban szeretne eljutni. Az $O$ és $R$ közötti úton $10\text{ km/h}$ sebességgel tud futni, a mezőn, melyet az $OR$ egyenes határol, $6\text{ km/h}$ sebességgel tud haladni a $P$ és $Q$ pontok között. Hol legyen a $Q$ pont, hogy a lehető leggyorsabban eljusson $P$-ből $R$-be? *(10 pont)*

## 4. feladat

a) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvényekre vonatkozó három tételt (korlátosság, Weierstrass, Bolzano–Darboux). *(10 pont)*

b) Mondja ki a L'Hospital-szabályt. Bizonyítsa az $\alpha = a + 0$, $\beta = b$, „$0/0$” speciális esetben. Alkalmazásával adja meg $\displaystyle\lim_{x \to 0+0} x \log x$ és $\displaystyle\lim_{x \to 0} \frac{\cos x - 1}{x^2}$ értékét. *(10 pont)*
