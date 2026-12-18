# 2022 - normál - Vizsga (minta)

*(2022/23 első félév — I. Mat. B.Sc. Analízis, web-minta vizsga)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.45, yscale=1.25,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-1.6, -0.4) grid (2.3, 2.3);
  \draw[axis] (-1.65, 0) -- (2.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.45) -- (0, 2.45) node[above] {\footnotesize $y$};
  \foreach \x in {-1, 1, 2} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % x < -1 es (-1, 0): V-alaku egyenes szakaszok
  \draw[draw=blue!80!black, very thick] (-1.6, 0.6) -- (-1, 0) -- (0, 1);
  % (0, 1): hiperbola y = 1/(4x)
  \begin{scope}
    \clip (0, 0) rectangle (1.05, 2.32);
    \draw[draw=blue!80!black, very thick, domain=0.105:1, samples=80]
      plot (\x, {0.25/\x});
  \end{scope}
  % x > 1: (1, 0)-bol konvexen felfele ivelo ag
  \draw[draw=blue!80!black, very thick, domain=1:2.3, samples=50]
    plot (\x, {0.42*(\x - 1) + 0.18*(\x - 1)*(\x - 1)});
  % Ures karikak a szakadasi / hatarertek pontokban
  \draw[draw=blue!80!black, fill=white, thick] (-1, 0) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (0, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 0.25) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 0) circle (2.2pt);
  % Teli pontok: f(-1) = 1, f(0) = 1.5, f(1) = 2
  \fill[blue!80!black] (-1, 1) circle (2.3pt);
  \fill[blue!80!black] (0, 1.5) circle (2.3pt);
  \fill[blue!80!black] (1, 2) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f$ függvényre vonatkoznak.

- **1/a** $\displaystyle\lim_{x \to 0-0} f(x) = ?$ A) $0$; B) $1$; C) $1{,}5$; D) $+\infty$; E) N.L.
- **1/b** Az $f$ infimuma az $[0, 2]$-n? A) $0$; B) $1$; C) $2$; D) $+\infty$; E) N.L.
- **1/c** Konvex-e $f$ a $[-1, 0]$-n?
- **1/d** Ha $g(x) = [x]$, akkor $\displaystyle\lim_{x \to 1} g(f(x)) = ?$ A) $0$; B) $0{,}25$; C) $2$; D) $+\infty$; E) N.L.; F) egyik sem.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/e** Igaz-e, hogy ha $f$ monoton a $[0, 1]$-en, akkor $\exists x \in (0, 1)$, ahol $f$ folytonos?
- **1/f** $\min\left\{\dfrac{2^n + 1}{2^n} : n \in \mathbb{N}\right\} = ?$ A) $0$; B) $1$; C) $2$; D) N.L.
- **1/g** $\displaystyle\lim_{x \to \infty} \frac{\sqrt[4]{16x^{12} + x^7 + 5}}{x^3 - 7x + 3} = ?$ A) $0$; B) $1$; C) $2$; D) $16$; E) $+\infty$; F) N.L.; G) egyik sem.
- **1/h** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}} = ?$
- **1/i** $\displaystyle\lim_{y \to x} \frac{y^n - x^n}{y - x} = ?$ A) $n y^{n-1} x$; B) $(n - 1)y^n$; C) $n x^{n-1}$; D) $n x^n$.
- **1/j** $(\log \log x)' = ?$
- **1/k** Ha $f(2) = 1$, $f'(2) = 0$ és $f''(2) = -1$, akkor a $2$-ben az $f$-nek A) lok. minimuma; B) lok. maximuma; C) inflexiós pontja van.
- **1/l** Igaz-e, hogy ha $f$ differenciálható $\mathbb{R}$-en, $f'(0) = 3$ és $f'(13) = 1$, akkor $\exists c \in \mathbb{R}$, amire $f'(c) = e$?
- **1/m** Szigorúan konvex-e $\mathbb{R}$-en az $f(x) = x^4 + e^x$ függvény?
- **1/n** $\displaystyle\lim_{x \to 0} \frac{1 - \cos x}{x^2} = ?$ A) $0$; B) $1/2$; C) $1$; D) $2$; E) N.L.
- **1/o** A Hölder-egyenlőtlenségben szereplő $p, q > 0$ kitevőkről mit kell feltenni? A) $p \cdot q > 1$; B) $p^2 + q^2 = 1$; C) $\dfrac{1}{p} + \dfrac{1}{q} = 1$; D) egyik sem.

## 2. feladat

a) Mondja ki és bizonyítsa a Bernoulli-egyenlőtlenséget. *(5 pont)*

b) Mondja ki és vezesse le az $\left(\dfrac{1}{g}\right)'(a)$-ra vonatkozó differenciálási szabályt. *(5 pont)*

c) Adja meg a $h'(t) = -gt$ differenciálegyenlet összes megoldását és bizonyítsa is, hogy csak ezek a függvények a megoldások. *(5 pont)*

## 3. feladat

Adott $\varepsilon > 0$-hoz alkalmas $\delta > 0$-t keresve mutassa meg, hogy az $f(x) = x^2 + 8x$ függvény folytonos az $a = 2$ pontban! *(10 pont)*

## 4. feladat

a) Mondja ki és bizonyítsa a függvények határértékére vonatkozó átviteli elvet, valamint a függvényhatárértékre és kompozícióra vonatkozó tételt! *(10 pont)*

b) Mondja ki és bizonyítsa azt a tételt, mely szükséges és elégséges feltételt ad a konvexitásra a grafikon és az érintő egymáshoz való viszonya segítségével. *(10 pont)*
