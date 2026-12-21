# Minta vizsga 10

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #10)*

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
  \draw[gridline] (-2.2, -0.3) grid (2.2, 2.6);
  \draw[axis] (-2.35, 0) -- (2.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.35) -- (0, 2.75) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % Páros szimmetrikus kétoldali +végtelen pólusú görbe: 1/(4x^2) + x^2/4 + 1/2
  \begin{scope}
    \clip (-2.2, -0.2) rectangle (2.2, 2.6);
    \draw[draw=blue!80!black, very thick, domain=-2.15:-0.33, samples=90]
      plot (\x, {0.25/(\x*\x) + 0.25*(\x*\x) + 0.5});
    \draw[draw=blue!80!black, very thick, domain=0.33:2.15, samples=90]
      plot (\x, {0.25/(\x*\x) + 0.25*(\x*\x) + 0.5});
  \end{scope}
  % Kiemelt minimumpontok (-1, 1), (1, 1) és izolált érték f(0) = 0
  \fill[blue!80!black] (-1, 1) circle (2.0pt);
  \fill[blue!80!black] (1, 1) circle (2.0pt);
  \fill[blue!80!black] (0, 0) circle (2.4pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható (a teljes $\mathbb{R}$-en értelmezett, az $y$-tengelyre szimmetrikus) $f$ függvényre vonatkoznak.

- **1/a** Páros függvény-e $f$?
- **1/b** $\displaystyle\lim_{x \to 0} f(x) = ?$ A) $0$; B) $1$; C) $-\infty$; D) $+\infty$; E) N.L.
- **1/c** Hány lokális minimumhelye van $f$-nek a $(-2, 2)$ intervallumon? A) $0$; B) $1$; C) $2$; D) $3$; E) végtelen sok.
- **1/d** Konvex-e $f$ a $(0, 2]$ intervallumon?
- **1/e** Az $f$ minimuma a $(0, 1)$ intervallumon? A) $0$; B) $1$; C) $1{,}5$; D) $+\infty$; E) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\sup\left\{\dfrac{5n}{2n + 1} : n \in \mathbb{N}^+\right\} = ?$ A) $\dfrac{5}{3}$; B) $2$; C) $\dfrac{5}{2}$; D) $5$; E) $+\infty$.
- **1/g** Igaz-e, hogy minden felülről korlátos, monoton növekedő valós számsorozat konvergens?
- **1/h** $\displaystyle\lim_{n \to \infty} \frac{4^n}{n!} = ?$ A) $0$; B) $1$; C) $4$; D) $e^4$; E) $+\infty$; F) N.L.
- **1/i** $\displaystyle\sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^n = ?$ A) $\dfrac{1}{2}$; B) $\dfrac{2}{3}$; C) $2$; D) $-2$; E) N.L.
- **1/j** Igaz-e, hogy ha a $\displaystyle\sum_{n=1}^{\infty} a_n$ és a $\displaystyle\sum_{n=1}^{\infty} b_n$ sor is divergens, akkor a $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$ sor is biztosan divergens?
- **1/k** $\bigl(x^x\bigr)' = ?$ ($x > 0$)
- **1/l** Létezik-e olyan $f : \mathbb{R} \to \mathbb{R}$ differenciálható függvény, amelyre $f'(x) = \operatorname{sgn} x$ minden $x \in \mathbb{R}$-re?
- **1/m** $\displaystyle\lim_{x \to 0} \frac{\sin(4x)}{\sin(7x)} = ?$ A) $0$; B) $\dfrac{4}{7}$; C) $\dfrac{7}{4}$; D) $1$; E) N.L.
- **1/n** Mennyi az $f(x) = \log(1 + x)$ függvény $a = 0$ pont körüli $3$-adfokú Taylor-polinomjában az $x^3$ együtthatója? A) $-\dfrac{1}{6}$; B) $-\dfrac{1}{3}$; C) $\dfrac{1}{6}$; D) $\dfrac{1}{3}$; E) $\dfrac{1}{2}$.
- **1/o** Igaz-e, hogy ha egy $f : [0, 1] \to \mathbb{R}$ függvény folytonos a $[0, 1]$ zárt intervallumon és $f(x) > 0$ minden $x \in [0, 1]$-re, akkor létezik olyan $c > 0$ szám, amelyre $f(x) \ge c$ minden $x \in [0, 1]$-re?

## 2. feladat

a) Bizonyítsa be a Bernoulli-egyenlőtlenséget természetes kitevőre, továbbá a számtani–mértani közép segítségével mutassa meg a racionális kitevős $(1 + x)^r \le 1 + rx$ ($0 < r < 1$, $r \in \mathbb{Q}$, $x \ge -1$) változatot! *(5 pont)*

b) Az $e = \displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítást felhasználva bizonyítsa be (Fourier módszerével), hogy az $e$ szám irracionális! *(5 pont)*

c) Mondja ki és bizonyítsa a Darboux-tételt (minden intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú), és adjon példát olyan differenciálható függvényre, amelynek deriváltja nem folytonos! *(5 pont)*

## 3. feladat

Egy egyenes folyó egyik partján áll egy erőmű ($A$ pont), a folyó túlpartján, folyásirányban $10\text{ km}$-rel lejjebb pedig egy gyár ($B$ pont). A folyó szélessége mindenhol $2\text{ km}$. Elektromos kábelt kell fektetni az erőműtől a gyárig. A víz alatti kábel fektetése $5\text{ millió Ft/km}$, a szárazföldi kábel fektetése pedig $3\text{ millió Ft/km}$ költséggel jár. A folyó túlpartján az erőművel szemközti $C$ ponttól milyen távolságra ($P$ pontban) érjen partot a kábel, hogy a teljes kivitelezési költség a legkisebb legyen? Mennyi a minimális költség? *(10 pont)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95]
  % Folyó sávja
  \fill[blue!10] (-0.8, 0) rectangle (8.8, 2);
  \draw[thick, blue!50!black] (-0.8, 0) -- (8.8, 0);
  \draw[thick, blue!50!black] (-0.8, 2) -- (8.8, 2);
  \node[blue!60!black] at (6.8, 1) {\footnotesize Folyó ($2\text{ km}$)};

  % Merőleges AC szakasz és derékszög
  \draw[dashed, black!70] (0, 0) -- (0, 2);
  \draw[black!70] (0, 1.78) -- (0.22, 1.78) -- (0.22, 2);
  \node[left] at (0, 1) {\footnotesize $2\text{ km}$};

  % Kábel útvonala A -> P -> B
  \draw[very thick, red!80!black] (0, 0) -- (2.2, 2);
  \draw[very thick, red!80!black] (2.2, 2) -- (7.6, 2);
  \node[below right, red!75!black] at (1.15, 0.95) {\scriptsize víz alatti ($5\text{ M Ft/km}$)};
  \node[below, red!75!black] at (4.9, 1.92) {\scriptsize szárazföldi ($3\text{ M Ft/km}$)};

  % Távolságok a túlparton
  \draw[<->, black!75] (0, 2.45) -- (2.2, 2.45) node[midway, above] {\footnotesize $x$};
  \draw[<->, black!75] (2.2, 2.45) -- (7.6, 2.45) node[midway, above] {\footnotesize $10 - x$};
  \draw[<->, black!60] (0, 3.05) -- (7.6, 3.05) node[midway, above] {\footnotesize $10\text{ km}$};

  % Pontok
  \fill[black] (0, 0) circle (2.3pt) node[below] {\footnotesize $A$ (erőmű)};
  \fill[black] (0, 2) circle (2.3pt) node[above left] {\footnotesize $C$};
  \fill[red!80!black] (2.2, 2) circle (2.3pt) node[above] {\footnotesize $P$};
  \fill[black] (7.6, 2) circle (2.3pt) node[above right] {\footnotesize $B$ (gyár)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 4. feladat

a) Mondja ki és bizonyítsa a korlátos zárt intervallumon szigorúan monoton és folytonos függvény inverzének folytonosságára vonatkozó tételt! Bizonyítsa be továbbá, hogy egy nyílt intervallumon monoton függvénynek minden belső pontban léteznek véges féloldali határértékei, és legfeljebb megszámlálhatóan sok szakadási helye van! *(10 pont)*

b) Bizonyítsa be, hogy minden $x \in (-1, 1]$ esetén
$$\log(1 + x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k}$$
(a $[0, 1]$ intervallumon Lagrange-, a $(-1, 0)$ intervallumon Cauchy-féle maradéktaggal), és adja meg a sor összegét $x = 1$ esetén! *(10 pont)*
