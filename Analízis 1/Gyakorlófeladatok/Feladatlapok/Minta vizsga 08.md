# Minta vizsga 08

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #08)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.15, yscale=1.0,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-3.4, -2.4) grid (4.4, 2.4);
  \draw[axis] (-3.5, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -2.5) -- (0, 2.6) node[above] {\footnotesize $y$};
  \foreach \x in {-3, -2, -1, 1, 2, 3, 4} {
    \draw (\x, 0.08) -- (\x, -0.08) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-2, -1, 1, 2} {
    \draw (0.07, \y) -- (-0.07, \y) node[left] {\scriptsize $\y$};
  }
  % (-3, 1]: f'(x) = 2*cos(90*(x+1))
  \draw[draw=blue!80!black, very thick, domain=-3:1, samples=80]
    plot (\x, {2*cos(90*(\x + 1))});
  % [1, 4): f'(x) = -1 - cos(90*(x-1))
  \draw[draw=blue!80!black, very thick, domain=1:4, samples=70]
    plot (\x, {-1 - cos(90*(\x - 1))});
  % Ures karikak a (-3, 4) intervallum vegpontjaiban
  \draw[draw=blue!80!black, fill=white, thick] (-3, -2) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (4, -1) circle (2.2pt);
  % Kiemelt pontok a tengelyen es szelsoertekekben
  \fill[blue!80!black] (-2, 0) circle (2.0pt);
  \fill[blue!80!black] (-1, 2) circle (2.0pt);
  \fill[blue!80!black] (0, 0) circle (2.0pt);
  \fill[blue!80!black] (1, -2) circle (2.0pt);
  \fill[blue!80!black] (3, 0) circle (2.0pt);
  \node[above right, blue!80!black] at (2.8, 0.35) {\footnotesize $y = f'(x)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, a $(-3, 4)$ intervallumon mindenütt differenciálható $f$ függvény $f'$ **deriváltjának** grafikonjára vonatkoznak.

- **1/a** Hol van az $f$ függvénynek lokális **maximuma** a $(-3, 4)$ intervallumon? A) $x = -2$; B) $x = -1$; C) $x = 0$; D) $x = 1$; E) $x = 3$; F) N.L.
- **1/b** Van-e az $f$ függvénynek lokális szélsőértéke az $x = 3$ pontban?
- **1/c** Szigorúan monoton növekedő-e az $f$ függvény a $[-2, 0]$ intervallumon?
- **1/d** Konvex-e az $f$ függvény az $[1, 3]$ intervallumon?
- **1/e** Hány inflexiós pontja van az $f$ függvénynek a $(-3, 4)$ intervallumon? A) $0$; B) $1$; C) $2$; D) $3$; E) $4$.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Ha $a_n \to +\infty$ és $b_n \to 0$, akkor biztosan igaz-e, hogy $a_n b_n \to 0$?
- **1/g** $\displaystyle\lim_{n \to \infty} \left(1 - \frac{2}{n}\right)^n = ?$ A) $0$; B) $1$; C) $e^{-2}$; D) $e^2$; E) N.L.
- **1/h** $\displaystyle\lim_{x \to 0+0} \log x = ?$ A) $-\infty$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/i** Igaz-e, hogy ha $f$ és $g$ konvex függvények egy $I$ intervallumon, akkor az $f + g$ összegfüggvény is konvex az $I$-n?
- **1/j** $(3^x)' = ?$
- **1/k** $(x^{\pi})' = ?$ ($x > 0$)
- **1/l** $\displaystyle\lim_{x \to +\infty} \frac{x^3}{e^x} = ?$ A) $0$; B) $1$; C) $6$; D) $+\infty$; E) N.L.
- **1/m** Igaz-e, hogy a $(0, 1)$ nyílt intervallum megszámlálható halmaz?
- **1/n** Igaz-e, hogy minden $\mathbb{R}$-en végtelen sokszor differenciálható függvény egyenlő a $0$ körüli Taylor-sorának összegével minden $x \in \mathbb{R}$-re?
- **1/o** Mi a $\displaystyle\sum_{n=0}^{\infty} x^n$ hatványsor pontos konvergencia-halmaza? A) $[-1, 1]$; B) $(-1, 1)$; C) $(-1, 1]$; D) $\mathbb{R}$; E) egyik sem.

## 2. feladat

a) Foglalja össze a végtelen határértékű sorozatokkal való alapműveletek szabályait (bizonyítsa például az $a_n \to c > 0$, $b_n \to +\infty \implies a_n b_n \to +\infty$ és $a_n \to 0$, $a_n > 0 \implies 1/a_n \to +\infty$ eseteket)! Sorolja fel a 7 kritikus (határozatlan) alakot, és konkrét példákkal mutassa meg, hogy $0 \cdot \infty$ és $\infty - \infty$ kritikus! *(5 pont)*

b) Definiálja a $\log_a x$ ($a > 0$, $a \neq 1$) és a természetes $\log x$ ($\ln x$) logaritmusfüggvényt mint inverz függvényt! Igazolja folytonosságát, monotonitását, valamint vezesse le a $\log_a(xy) = \log_a x + \log_a y$, $\log_a(x^b) = b\log_a x$ és a $\log_b x = \dfrac{\log_a x}{\log_a b}$ alapváltási azonosságokat! *(5 pont)*

c) Mondja ki és bizonyítsa a Taylor-sorba fejthetőség elégséges feltételét (deriváltak egyenletes korlátossága), ennek segítségével igazolja az $e^x$ és $\sin x$ Maclaurin-sorfejtését, és ismertesse Cauchy $f(x) = e^{-1/x^2}$ ($x \neq 0$), $f(0) = 0$ ellenpéldáját (és a hatványsor fogalmát)! *(5 pont)*

## 3. feladat

a) Számítsa ki a derivált definíciójának segítségével az $f(x) = \sqrt{2x + 1}$ függvény deriváltját az $a = 4$ pontban, és írja fel a grafikon $(4, 3)$ pontjában húzott érintő egyenletét! *(4 pont)*

b) Számítsa ki a $h(x) = (\sin x)^{\cos x}$ ($x \in (0, \pi)$) függvény deriváltját! *(3 pont)*

c) Legyen $g(x) = x^5 + 2x^3 + x - 4$. Igazolja, hogy $g$ invertálható $\mathbb{R}$-en, és határozza meg a $(g^{-1})'(0)$ értéket! *(3 pont)*

## 4. feladat

a) Definiálja a (szigorúan) konvex és konkáv függvény fogalmát egy $I$ intervallumon! Mondja ki és bizonyítsa a konvexitás jellemzését a differenciahányadosok (húrmeredekségek) monotonitásával, továbbá mondja ki és teljes indukcióval bizonyítsa a súlyozott, $n$-tagú Jensen-egyenlőtlenséget! *(10 pont)*

b) Bizonyítsa be, hogy $\displaystyle\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e$ és $\displaystyle\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e$! Ezek segítségével vezesse le $(\log x)'$, $(\log_a x)'$, $(e^x)'$, $(a^x)'$ és $(x^\alpha)'$ ($x > 0$, $\alpha \in \mathbb{R}$) deriváltjait! *(10 pont)*
