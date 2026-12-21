# Minta vizsga 04

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #04)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.05,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.4, -1.7) grid (3.3, 2.5);
  \draw[axis] (-2.5, 0) -- (3.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.8) -- (0, 2.65) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % [-2, 1): f(x) = x^3 + 0.75*x^2 - 1.5*x + 0.75
  \draw[draw=blue!80!black, very thick, domain=-2:1, samples=90]
    plot (\x, {\x*\x*\x + 0.75*\x*\x - 1.5*\x + 0.75});
  % (1, 3]: egyenes szakasz y = x - 2
  \draw[draw=blue!80!black, very thick] (1, -1) -- (3, 1);
  % Ures karikak x = 1-nel
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, -1) circle (2.2pt);
  % Teli pontok: vegpontok es elszigetelt pont f(1) = 0
  \fill[blue!80!black] (-2, -1.25) circle (2.3pt);
  \fill[blue!80!black] (1, 0) circle (2.3pt);
  \fill[blue!80!black] (3, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, $[-2, 3]$-on értelmezett $f$ függvényre vonatkoznak.
*(A $[-2, 1)$ intervallumon $f(x) = x^3 + \frac{3}{4}x^2 - \frac{3}{2}x + \frac{3}{4}$, amelynek $-1$-ben lokális maximuma, $-0{,}25$-ben inflexiós pontja és $0{,}5$-ben lokális minimuma van; $f(1) = 0$; az $(1, 3]$ intervallumon pedig $f(x) = x - 2$.)*

- **1/a** $\displaystyle\lim_{x \to 1-0} f(x) = ?$ A) $-1$; B) $0$; C) $1$; D) $2$; E) N.L.
- **1/b** Az $f$ minimuma a $[0, 3]$-n? A) $-1$; B) $0$; C) $1$; D) N.L.; E) egyik sem.
- **1/c** Konvex-e $f$ a $[0, 1)$ intervallumon?
- **1/d** Van-e $f$-nek lokális minimuma az $x = 1$ pontban?
- **1/e** Az $x = 1$ pontban milyen típusú szakadási helye van $f$-nek? A) megszüntethető; B) elsőfajú (ugrás); C) másodfajú; D) $f$ folytonos $1$-ben.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\inf\left\{\dfrac{2n + 5}{n + 1} : n \in \mathbb{N}^+\right\} = ?$ A) $1$; B) $2$; C) $\dfrac{7}{2}$; D) $5$; E) N.L.
- **1/g** Igaz-e, hogy minden korlátos valós sorozatnak van monoton részsorozata?
- **1/h** $\displaystyle\lim_{n \to \infty} \sqrt[n]{n^2 + 3n} = ?$ A) $0$; B) $1$; C) $3$; D) $+\infty$; E) N.L.
- **1/i** $\displaystyle\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = ?$
- **1/j** Igaz-e, hogy ha $f$ folytonos a $(0, 1)$ nyílt intervallumon, akkor $f$ korlátos a $(0, 1)$-en?
- **1/k** $\arctan(-1) = ?$ A) $-\dfrac{\pi}{4}$; B) $\dfrac{3\pi}{4}$; C) $-\dfrac{\pi}{2}$; D) $\dfrac{\pi}{4}$; E) N.L.
- **1/l** $\bigl(\sin(x^3)\bigr)' = ?$
- **1/m** $\displaystyle\lim_{x \to 0} \frac{2^x - 1}{x} = ?$ *(ahol $\log$ a természetes logaritmus)* A) $0$; B) $1$; C) $2$; D) $\log 2$; E) N.L.
- **1/n** Ha $f(x) = x^5$, akkor $f^{(5)}(x) = ?$ A) $0$; B) $5$; C) $24$; D) $120$; E) $120x$.
- **1/o** Az $\displaystyle e^x = \sum_{n=0}^{\infty} a_n x^n$ Maclaurin-sorában $a_3 = ?$

## 2. feladat

a) Definiálja az injektív, szürjektív, bijektív függvény, a kompozíció, az inverz függvény és az ekvivalenciareláció fogalmát! Bizonyítsa be, hogy $f : A \to B$ és $g : B \to A$ esetén $g = f^{-1}$ pontosan akkor, ha $g \circ f = \mathrm{id}_A$ és $f \circ g = \mathrm{id}_B$, és adjon példát arra, hogy az egyik feltétel önmagában nem elég! *(5 pont)*

b) Adja meg a $\sin x$, $\cos x$, $\operatorname{tg} x$ és $\operatorname{ctg} x$ függvények definícióját, sorolja fel $\sin x$ és $\cos x$ elemi tulajdonságait ($2\pi$-periodicitás, paritás, monotonitás, $\sin^2 x + \cos^2 x = 1$), és mondja ki a szinuszra és koszinuszra vonatkozó addíciós képleteket, majd vezesse le belőlük a $\operatorname{tg}(x + y)$ képletet! *(5 pont)*

c) Definiálja a magasabb rendű deriváltakat ($f^{(n)}$) és a $C^n$, $C^\infty$ függvényosztályokat! Mondja ki és teljes indukcióval bizonyítsa a Leibniz-szabályt $(fg)^{(n)}$-re! *(5 pont)*

## 3. feladat

a) Határozza meg az $a_n = (-1)^n\left(2 + \dfrac{3}{n}\right)$ és a $b_n = 1 + 2\cdot(-1)^{n+1} + (-1)^{\frac{n(n-1)}{2}}$ sorozatok $\liminf$-jét és $\limsup$-ját! *(5 pont)*

b) Határozza meg a következő két végtelen sor pontos összegét:
$$\sum_{n=2}^{\infty} \frac{7 \cdot 2^n}{3^{n-1}} \qquad \text{és} \qquad \sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}!$$
*(5 pont)*

## 4. feladat

a) Mondja ki és bizonyítsa a Bolzano–Weierstrass-tételt (minden korlátos valós sorozatnak van konvergens részsorozata)! *(10 pont)*

b) Definiálja egy $f$ függvény $a$ pont körüli $n$-edfokú Taylor-polinomját, és igazolja annak egyértelműségét! Mondja ki és bizonyítsa a Taylor-formulát Lagrange- és Cauchy-féle maradéktaggal! *(10 pont)*
