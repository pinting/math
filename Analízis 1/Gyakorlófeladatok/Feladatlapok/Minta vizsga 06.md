# Minta vizsga 06

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #06)*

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
  \draw[gridline] (-2.3, -1.2) grid (2.3, 2.3);
  \draw[axis] (-2.4, 0) -- (2.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.3) -- (0, 2.45) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % [-2, 0): parabola y = 0.5*x^2
  \draw[draw=blue!80!black, very thick, domain=-2:0, samples=70]
    plot (\x, {0.5*\x*\x});
  % (0, 2] \ {1}: f(x) = x*sin(3/x), ahol 3 rad = 171.88734 fok
  \begin{scope}
    \clip (0, -1.2) rectangle (2.05, 2.3);
    \draw[draw=blue!80!black, thick, domain=0.02:0.1, samples=160]
      plot (\x, {\x*sin(171.88734/\x)});
    \draw[draw=blue!80!black, thick, domain=0.1:0.4, samples=120]
      plot (\x, {\x*sin(171.88734/\x)});
    \draw[draw=blue!80!black, thick, domain=0.4:2.0, samples=100]
      plot (\x, {\x*sin(171.88734/\x)});
  \end{scope}
  % Ures karika a megszuntetheto szakadasnal x = 1-ben: (1, sin 3) ≈ (1, 0.1411)
  \draw[draw=blue!80!black, fill=white, thick] (1, 0.1411) circle (2.2pt);
  % Teli pontok: (-2, 2), (0, 0), f(1) = 1.5, (2, 2*sin(1.5)) ≈ (2, 1.995)
  \fill[blue!80!black] (-2, 2) circle (2.3pt);
  \fill[blue!80!black] (0, 0) circle (2.3pt);
  \fill[blue!80!black] (1, 1.5) circle (2.3pt);
  \fill[blue!80!black] (2, 1.995) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, $[-2, 2]$-n értelmezett $f$ függvényre vonatkoznak.
*(A $[-2, 0)$ intervallumon $f(x) = \frac{1}{2}x^2$, $f(0) = 0$, a $(0, 2] \setminus \{1\}$ halmazon $f(x) = x \sin\!\left(\frac{3}{x}\right)$, végül $f(1) = 1{,}5$.)*

- **1/a** Folytonos-e $f$ az $x = 0$ pontban?
- **1/b** Differenciálható-e $f$ az $x = 0$ pontban?
- **1/c** Milyen típusú szakadási helye van $f$-nek az $x = 1$ pontban? A) megszüntethető; B) ugrás; C) másodfajú; D) $f$ folytonos $1$-ben.
- **1/d** Igaz-e, hogy $f$-nek végtelen sok zérushelye van a $[0, 2]$ intervallumon?
- **1/e** $f'(-1) = ?$ A) $-2$; B) $-1$; C) $0$; D) $1$; E) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Igaz-e, hogy ha egy $(a_n)$ sorozatra $a_{n+1} - a_n \to 0$, akkor $(a_n)$ biztosan konvergens?
- **1/g** Megszámlálható-e az irracionális számok $\mathbb{R} \setminus \mathbb{Q}$ halmaza?
- **1/h** $\displaystyle\lim_{n \to \infty} \left(\sqrt{n^2 + 4n} - n\right) = ?$ A) $0$; B) $1$; C) $2$; D) $4$; E) $+\infty$.
- **1/i** $\displaystyle\lim_{x \to 0} \frac{\operatorname{tg}(4x)}{2x} = ?$
- **1/j** Ha $0 < a < 1$ és $x_1 < x_2$ valós számok, akkor melyik egyenlőtlenség teljesül? A) $a^{x_1} < a^{x_2}$; B) $a^{x_1} > a^{x_2}$; C) $a^{x_1} = a^{x_2}$; D) nem dönthető el.
- **1/k** $\left(e^{x^2}\right)' = ?$ A) $e^{x^2}$; B) $x^2 e^{x^2 - 1}$; C) $2x e^{x^2}$; D) $2 e^{x^2}$.
- **1/l** $\displaystyle\lim_{x \to 0+0} x^x = ?$ A) $0$; B) $\dfrac{1}{e}$; C) $1$; D) $e$; E) N.L.
- **1/m** Az $f(x) = \log(1 + x)$ függvény $0$ körüli másodfokú Taylor-polinomja $T_2(x) = ?$ A) $x + \dfrac{x^2}{2}$; B) $x - \dfrac{x^2}{2}$; C) $1 + x - \dfrac{x^2}{2}$; D) $x - x^2$.
- **1/n** Melyik függvény megoldása az $f'(t) = -4 f(t)$ differenciálegyenletnek az $f(0) = 5$ kezdeti feltétellel? A) $f(t) = 4e^{-5t}$; B) $f(t) = 5e^{-4t}$; C) $f(t) = 5e^{4t}$; D) $f(t) = e^{-4t} + 4$.
- **1/o** Igaz-e, hogy minden nyílt intervallumon konvex függvény differenciálható az intervallum minden pontjában?

## 2. feladat

a) Bizonyítsa be, hogy ha $(a_n)$ konvergens, akkor $a_{n+1} - a_n \to 0$ (és adjon ellenpéldát a megfordításra)! Definiálja a részsorozatot, bizonyítsa, hogy konvergens sorozat minden részsorozata ugyanoda tart, továbbá mondja ki és bizonyítsa a rendezés megőrzését határátmenetben! *(5 pont)*

b) Adja meg az $a^x$ ($a > 0$, $x \in \mathbb{R}$) hatványozás felépítését és pontos definícióját ($a > 1$ esetén szuprémummal/infimummal), igazolja a definíció jóldefiniáltságát, és bizonyítsa az $a^{x+y} = a^x \cdot a^y$ hatványazonosságot! *(5 pont)*

c) Adja meg az $f'(t) = k f(t)$ ($k \in \mathbb{R}$) és a $h'(t) = -gt$ differenciálegyenletek összes megoldását $\mathbb{R}$-en, bizonyítsa is az egyértelműségüket, és mutassa be a radioaktív bomlás vagy Newton lehűlési törvényének modelljét! *(5 pont)*

## 3. feladat

a) A függvényhatárérték formális $\varepsilon$–$\delta$ definíciója segítségével igazolja, hogy
$$\lim_{x \to 0} \frac{x^3 - 1}{x^2 + 1} = -1!$$
*(5 pont)*

b) A folytonosság $\varepsilon$–$\delta$ definíciója alapján adott $\varepsilon > 0$-hoz alkalmas $\delta > 0$-t megadva igazolja, hogy az $f(x) = \dfrac{x + 1}{x - 1}$ függvény folytonos az $a = 2$ pontban! *(5 pont)*

## 4. feladat

a) Definiálja az egyenlő számosságot és a megszámlálható halmazt! Bizonyítsa be, hogy megszámlálható halmazok megszámlálható uniója megszámlálható, és innen $\mathbb{Q}$ (és az algebrai számok halmaza) megszámlálható; továbbá bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálható, valamint mondja ki és bizonyítsa Cantor tételét ($|H| < |\mathcal{P}(H)|$)! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálhatóság $f^*$ segédfüggvényes ekvivalens jellemzését, majd ennek segítségével bizonyítsa szigorúan (a $g(x) = g(a)$ esetet is kezelve) a láncszabályt! *(10 pont)*
