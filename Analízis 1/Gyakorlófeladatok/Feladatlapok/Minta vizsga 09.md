# Minta vizsga 09

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #09)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.1, yscale=0.95,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.4, -1.4) grid (4.4, 4.4);
  \draw[axis] (-2.5, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.5) -- (0, 4.6) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3, 4} {
    \draw (\x, 0.08) -- (\x, -0.08) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2, 3, 4} {
    \draw (0.07, \y) -- (-0.07, \y) node[left] {\scriptsize $\y$};
  }
  % Ferde aszimptota y = x - 1 (+infty-ben)
  \draw[dashed, red!75!black, thick] (0, -1) -- (4.4, 3.4);
  \node[below right, red!75!black] at (2.8, 1.75) {\footnotesize $y = x - 1$};
  % Bal ag (x <= 0): (x + 1)^3 + 2 (konkavbol konvexbe valt x = -1-ben)
  \begin{scope}
    \clip (-2.45, -1.3) rectangle (4.45, 4.35);
    \draw[draw=blue!80!black, very thick, domain=-2.45:0, samples=70]
      plot (\x, {(\x + 1)*(\x + 1)*(\x + 1) + 2});
    % Jobb ag (x >= 0): x - 1 + 4*2^(-x)
    \draw[draw=blue!80!black, very thick, domain=0:4.45, samples=80]
      plot (\x, {\x - 1 + 4*exp(-0.693147*\x)});
  \end{scope}
  % Torespont (0, 3) es inflexios pont (-1, 2)
  \fill[blue!80!black] (0, 3) circle (2.2pt);
  \fill[blue!80!black] (-1, 2) circle (2.0pt);
  % Megszuntetheto szakadas x = 1-ben: ures karika (1, 2), teli pont (1, 3)
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  \fill[blue!80!black] (1, 3) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f : \mathbb{R} \to \mathbb{R}$ függvényre vonatkoznak (a szaggatott $y = x - 1$ egyenes a függvény ferde aszimptotája $+\infty$-ben).

- **1/a** $\displaystyle\lim_{x \to 1} f(x) = ?$ A) $0$; B) $1$; C) $2$; D) $3$; E) N.L.
- **1/b** Differenciálható-e $f$ az $x = 0$ pontban?
- **1/c** Milyen típusú szakadási helye van $f$-nek az $x = 1$ pontban? A) megszüntethető; B) elsőfajú (ugrás); C) másodfajú; D) folytonos $1$-ben.
- **1/d** $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x} = ?$ A) $-1$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/e** Van-e az $f$ függvénynek inflexiós pontja a $(-2, 0)$ intervallumon?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Igaz-e, hogy ha $\displaystyle\sum_{n=1}^{\infty} a_n$ konvergens sor, akkor $a_n \to 0$?
- **1/g** Igaz-e, hogy ha a $\displaystyle\sum_{n=1}^{\infty} |a_n|$ sor konvergens, akkor a $\displaystyle\sum_{n=1}^{\infty} a_n$ sor is biztosan konvergens?
- **1/h** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(2n - 1)(2n + 1)} = ?$ A) $\dfrac{1}{4}$; B) $\dfrac{1}{2}$; C) $1$; D) $2$; E) $+\infty$.
- **1/i** Igaz-e, hogy ha $f$ konvex a $[0, 1]$ **zárt** intervallumon, akkor $f$ biztosan folytonos a $[0, 1]$ intervallumon?
- **1/j** $\bigl(e^{\sin x}\bigr)' = ?$
- **1/k** Igaz-e, hogy ha $f$ differenciálható az $\mathbb{R} \setminus \{0\}$ halmazon és $f'(x) = 0$ minden $x \neq 0$-ra, akkor $f$ konstans $\mathbb{R} \setminus \{0\}$-n?
- **1/l** $\displaystyle\lim_{x \to 0} (1 + 2x)^{1/x} = ?$ A) $1$; B) $2$; C) $e$; D) $e^2$; E) N.L.
- **1/m** A $p = 3$ kitevőhöz tartozó konjugált $q$ kitevő a Hölder-egyenlőtlenségben: $q = ?$ A) $\dfrac{1}{3}$; B) $\dfrac{2}{3}$; C) $\dfrac{3}{2}$; D) $3$; E) N.L.
- **1/n** $\displaystyle\lim_{n \to \infty} \frac{5^n + 2^n}{5^{n+1} - 3^n} = ?$ A) $0$; B) $\dfrac{1}{5}$; C) $1$; D) $5$; E) $+\infty$.
- **1/o** A Cauchy–Bunyakovszkij-egyenlőtlenség szerint bármely $a, b \in \mathbb{R}$ esetén $(3a + 4b)^2 \le C \cdot (a^2 + b^2)$, ahol a legkisebb ilyen $C$ állandó: A) $5$; B) $7$; C) $12$; D) $25$; E) egyik sem.

## 2. feladat

a) Definiálja a végtelen sor részletösszegeit, konvergenciáját és összegét! Mondja ki és bizonyítsa a sorokra vonatkozó Cauchy-kritériumot, a konvergencia szükséges feltételét ($a_n \to 0$), és bizonyítsa be, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens! *(5 pont)*

b) Mondja ki és bizonyítsa (a $h_{a,b}$ húregyenletre vonatkozó lemmával együtt), hogy ha $f$ konvex egy nyílt $I$ intervallumon, akkor $f$ folytonos $I$-n! Adjon ellenpéldát zárt intervallum végpontjára! *(5 pont)*

c) Mondja ki és a Lagrange-középértéktétel segítségével bizonyítsa a differenciálható függvények intervallumbeli monotonitására ($f' \ge 0$, $f' > 0$) és konstans voltára ($f' \equiv 0$) vonatkozó tételeket, valamint mondja ki a második derivált próbáját lokális szélsőértékre! *(5 pont)*

## 3. feladat

a) Bizonyítsa be, hogy az $x^7 + 8x^2 + 5x - 23 = 0$ egyenletnek legfeljebb három különböző valós gyöke van! *(3 pont)*

b) A Lagrange-középértéktétel segítségével igazolja, hogy minden $x, y \in \mathbb{R}$-re $|\operatorname{arctg} x - \operatorname{arctg} y| \le |x - y|$! *(3 pont)*

c) Bizonyítsa be, hogy minden $x \ge 0$ valós számra teljesül $x - \dfrac{x^2}{2} \le \log(1 + x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$! *(4 pont)*

## 4. feladat

a) Mondja ki és bizonyítsa a függvények határértékére vonatkozó átviteli elvet (Heine-féle jellemzés), majd alkalmazásával bizonyítsa az összetett függvény határértékére vonatkozó tételt (ellenpéldával megmutatva a $g(x) \neq \gamma$ feltétel szükségességét)! *(10 pont)*

b) A $\log$ függvény konkávitásából és a Jensen-egyenlőtlenségből kiindulva mondja ki és bizonyítsa a súlyozott számtani–mértani egyenlőtlenséget, a Young-egyenlőtlenséget, a Hölder-egyenlőtlenséget és a Cauchy–Bunyakovszkij-egyenlőtlenséget! *(10 pont)*
