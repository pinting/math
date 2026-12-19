# Minta vizsga 02

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #02)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.15, yscale=1.05,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-3.2, -1.4) grid (3.4, 3.2);
  \draw[axis] (-3.3, 0) -- (3.6, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.5) -- (0, 3.4) node[above] {\footnotesize $y$};
  \foreach \x in {-3, -2, -1, 1, 2, 3} {
    \draw (\x, 0.07) -- (\x, -0.07) node[below=2pt] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2, 3} {
    \draw (0.07, \y) -- (-0.07, \y) node[left] {\scriptsize $\y$};
  }
  % Fuggoleges aszimptota x = 1
  \draw[dashed, red!70!black, thick] (1, -1.4) -- (1, 3.2);
  % x < 1: hiperbola ag y = 0.5/(1 - x)
  \begin{scope}
    \clip (-3.2, -1.4) rectangle (1.0, 3.2);
    \draw[draw=blue!80!black, very thick, domain=-3.2:0.84, samples=80]
      plot (\x, {0.5/(1 - \x)});
  \end{scope}
  % (1, 3]: szigoruan monoton novekedo ag y = -1 + sqrt(2*(x - 1))
  \draw[draw=blue!80!black, very thick, domain=1.002:3, samples=80]
    plot (\x, {-1 + sqrt(2*(\x - 1))});
  % Ures karika: (1, -1)
  \draw[draw=blue!80!black, fill=white, thick] (1, -1) circle (2.2pt);
  % Teli pontok: f(1) = 1, f(3) = 1
  \fill[blue!80!black] (1, 1) circle (2.3pt);
  \fill[blue!80!black] (3, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f : (-\infty, 3] \to \mathbb{R}$ függvényre vonatkoznak *(a grafikon bal oldali ágának az $y = 0$ egyenes vízszintes aszimptotája $-\infty$-ben, a szaggatott $x = 1$ egyenes pedig függőleges aszimptotája)*.

- **1/a** $\displaystyle\lim_{x \to 1-0} f(x) = ?$ A) $-1$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/b** $\displaystyle\lim_{x \to 1+0} f(x) = ?$ A) $-1$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/c** Milyen típusú szakadási helye van $f$-nek az $x = 1$ pontban? A) megszüntethető; B) elsőfajú (ugrás); C) másodfajú; D) $f$ folytonos az $1$-ben.
- **1/d** $\inf\{f(x) : x \in [1, 3]\} = ?$ A) $-1$; B) $0$; C) $1$; D) $-\infty$; E) N.L.
- **1/e** Szigorúan monoton növekedő-e $f$ az $[1, 3]$ zárt intervallumon?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Legyen $H = \left\{(-1)^n + \dfrac{1}{n} : n \in \mathbb{N}^+\right\}$. Mennyi $\inf H$? A) $-2$; B) $-1$; C) $0$; D) $-\infty$; E) N.L.
- **1/g** $\displaystyle\lim_{x \to +\infty} \frac{\sqrt{9x^4 + 5x^2 + 1}}{3x^2 - x + 7} = ?$ A) $0$; B) $1$; C) $3$; D) $9$; E) $+\infty$.
- **1/h** $\displaystyle\limsup_{n \to \infty} (-1)^n \frac{2n + 1}{n + 1} = ?$ A) $-2$; B) $0$; C) $2$; D) $+\infty$; E) N.L.
- **1/i** Konvergens-e a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$ sor? Ha igen, mennyi az összege? A) $0$; B) $1$; C) $2$; D) $+\infty$ (divergens); E) egyik sem.
- **1/j** $\bigl(x^2 e^{3x}\bigr)' = ?$
- **1/k** Igaz-e, hogy minden korlátos valós sorozatnak van konvergens részsorozata?
- **1/l** Igaz-e, hogy ha $f$ folytonos a $(0, 1)$ nyílt intervallumon és korlátos rajta, akkor biztosan felveszi a maximumát a $(0, 1)$-en?
- **1/m** Ha $f(x) = \log(x^2 + 1)$ *(ahol $\log$ a természetes logaritmus)*, akkor $f'(1) = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $1$; D) $2$; E) N.L.
- **1/n** $\displaystyle\lim_{x \to 0} \frac{e^{3x} - 1}{x} = ?$ A) $0$; B) $1$; C) $3$; D) $e^3$; E) N.L.
- **1/o** A Cauchy–Bunyakovszkij-egyenlőtlenség a Hölder-egyenlőtlenség melyik speciális esete? A) $p = 1,\ q = \infty$; B) $p = 2,\ q = 2$; C) $p = 3,\ q = \dfrac{3}{2}$; D) egyik sem.

## 2. feladat

a) Definiálja a felső/alsó korlát, maximum/minimum, szuprémum és infimum fogalmát, mondja ki a teljességi axiómát, valamint mondja ki és bizonyítsa a szuprémum $\varepsilon$-os jellemzését és az infimum létezését! *(5 pont)*

b) Definiálja a pontozott környezet és a torlódási pont fogalmát! Adja meg a $\lim_{x \to \alpha} f(x) = \beta$ függvényhatárérték egységes környezetes definícióját, és írja ki konkrétan a $\lim_{x \to a - 0} f(x) = +\infty$ és a $\lim_{x \to -\infty} f(x) = b \in \mathbb{R}$ eseteket! *(5 pont)*

c) Mondja ki és bizonyítsa a szorzat- és a hányadosszabályt differenciálható függvényekre (beleértve a reciprok szabályát is)! *(5 pont)*

## 3. feladat

a) Adja meg az
$$a_n = \frac{3n^3 - 2n^2}{4n^3 - 613}$$
sorozat határértékét, és a határérték definíciója alapján adott $\varepsilon > 0$-hoz keressen alkalmas $n_\varepsilon$ küszöbindexet! *(7 pont)*

b) Számítsa ki a
$$\lim_{n \to \infty} \left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right)$$
határértéket! *(3 pont)*

## 4. feladat

a) Bizonyítsa be, hogy minden konvergens sorozat korlátos, továbbá hogy minden monoton és korlátos sorozat konvergens (határértéke $\sup$, ill. $\inf$)! Ennek alkalmazásával igazolja az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat konvergenciáját! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálható, illetve kétszer differenciálható függvények konvexitásának jellemzését az első derivált monotonitása, a második derivált előjele és az érintőegyenes segítségével! *(10 pont)*
