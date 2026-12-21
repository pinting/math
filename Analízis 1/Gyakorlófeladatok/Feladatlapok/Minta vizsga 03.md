# Minta vizsga 03

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #03)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.4, yscale=1.25,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.3, -0.4) grid (2.3, 2.4);
  \draw[axis] (-2.4, 0) -- (2.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.5) -- (0, 2.6) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below=3pt] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.06, \y) -- (-0.06, \y) node[left] {\scriptsize $\y$};
  }
  % [-2, 0]: szinuszos iv y = -sin(90*x) (fokban)
  \draw[draw=blue!80!black, very thick, domain=-2:0, samples=80]
    plot (\x, {-sin(90*\x)});
  % [0, 1): egyenes szakasz y = x (tores pont a 0-ban!)
  \draw[draw=blue!80!black, very thick] (0, 0) -- (1, 1);
  % (1, 2]: konkav parabola iv y = 2 - (x - 1)^2
  \draw[draw=blue!80!black, very thick, domain=1:2, samples=60]
    plot (\x, {2 - (\x - 1)*(\x - 1)});
  % Ures karikak az x = 1 szakadasi helyen
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  % Teli pontok: f(-2) = 0, f(1) = 1.5, f(2) = 1
  \fill[blue!80!black] (-2, 0) circle (2.3pt);
  \fill[blue!80!black] (1, 1.5) circle (2.3pt);
  \fill[blue!80!black] (2, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f : [-2, 2] \to \mathbb{R}$ függvényre vonatkoznak *(a $[-2, 0]$ szakaszon $f(x) = -\sin\frac{\pi x}{2}$, a $[0, 1)$ szakaszon $f(x) = x$, az $(1, 2]$ szakaszon $f(x) = 2 - (x - 1)^2$, és $f(1) = 1{,}5$)*.

- **1/a** Folytonos-e $f$ az $x = 0$ pontban?
- **1/b** Differenciálható-e $f$ az $x = 0$ pontban?
- **1/c** $\displaystyle\lim_{x \to 1+0} f(x) = ?$ A) $1$; B) $1{,}5$; C) $2$; D) N.L.
- **1/d** Konkáv-e $f$ az $[1, 2]$ zárt intervallumon?
- **1/e** Mennyi $f$ globális (abszolút) minimuma a $[-2, 2]$ intervallumon? A) $0$; B) $1$; C) $1{,}5$; D) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Igaz-e, hogy a $\mathbb{Q}$ racionális számok halmaza megszámlálható?
- **1/g** $\displaystyle\lim_{n \to \infty} \sqrt[n]{3^n + 7^n} = ?$ A) $1$; B) $3$; C) $7$; D) $10$; E) $+\infty$.
- **1/h** $\displaystyle\lim_{x \to 0} \frac{\log(1 + 5x)}{x} = ?$ *(ahol $\log$ a természetes logaritmus)* A) $0$; B) $1$; C) $5$; D) $e^5$; E) N.L.
- **1/i** Konvergens-e a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor?
- **1/j** $\bigl(\arcsin(3x)\bigr)' = ?$ $\left(|x| < \dfrac{1}{3}\right)$
- **1/k** Ha $f(x) = x^3 + 3x + 2$ ($x \in \mathbb{R}$), mennyi $(f^{-1})'(6)$? A) $\dfrac{1}{6}$; B) $\dfrac{1}{3}$; C) $6$; D) $\dfrac{1}{111}$; E) N.L.
- **1/l** Mi a $\operatorname{sh} x$ és $\operatorname{ch} x$ hiperbolikus függvények közötti alapazonosság? A) $\operatorname{ch}^2 x + \operatorname{sh}^2 x = 1$; B) $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$; C) $\operatorname{sh}^2 x - \operatorname{ch}^2 x = 1$; D) egyik sem.
- **1/m** Hol van az $f(x) = x e^{-x}$ függvény inflexiós pontja? A) $x = 0$; B) $x = 1$; C) $x = 2$; D) $x = -1$; E) nincs inflexiós pontja.
- **1/n** Melyek az $y'(t) = 3y(t)$ differenciálegyenlet megoldásai $\mathbb{R}$-en ($C \in \mathbb{R}$)? A) $y(t) = 3t + C$; B) $y(t) = C e^{3t}$; C) $y(t) = e^{3t} + C$; D) $y(t) = C t^3$.
- **1/o** Igaz-e, hogy minden nyílt intervallumon konvex függvény folytonos azon az intervallumon?

## 2. feladat

a) Mondja ki és a teljességi axiómából vezesse le az arkhimédészi tulajdonságot és a Cantor-féle közösrész-tulajdonságot (egymásba skatulyázott korlátos zárt intervallumok)! Adjon ellenpéldát arra, hogy mi romlik el, ha az intervallumok nem zártak vagy nem korlátosak! *(5 pont)*

b) Definiálja egy függvény pontbeli, féloldali és $H$ halmazon vett folytonosságát! Osztályozza a szakadási helyeket (megszüntethető, ugrás / elsőfajú, másodfajú), mindegyikre pontos példával, és bizonyítsa be, hogy két folytonos függvény kompozíciója is folytonos! *(5 pont)*

c) Mondja ki és bizonyítsa az inverz függvény differenciálási szabályát! *(5 pont)*

## 3. feladat

Legyen $a_1 = 0$, $a_{n+1} = \dfrac{1}{8} + a_n^2$, továbbá $b_1 = 0$, $b_{n+1} = \dfrac{9}{10} + b_n^2$ ($n \in \mathbb{N}^+$). Vizsgálja meg az $(a_n)$ és a $(b_n)$ sorozatokat monotonitás, korlátosság és konvergencia szempontjából! Amennyiben létezik a határértékük, adja meg a pontos értékét is! *(10 pont)*

## 4. feladat

a) Mondja ki és bizonyítsa a sorozatokra vonatkozó rendőrelvet, és alkalmazásával igazolja, hogy $\lim_{n \to \infty}\sqrt[n]{a} = 1$ ($a > 0$) és $\lim_{n \to \infty}\sqrt[n]{n} = 1$! Bizonyítsa be továbbá a konvergens sorozatok szorzatának és hányadosának határértékére vonatkozó tételeket! *(10 pont)*

b) Mondja ki a L'Hospital-szabályt („$0/0$” és „$\ast/\infty$” esetek)! Bizonyítsa a „$0/0$”, $\alpha = a + 0$, $\beta = b \in \mathbb{R}$ esetben! Adjon ellenpéldát arra, hogy a szabály megfordítása nem igaz, és alkalmazásával számítsa ki a
$$\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^2 \log x$$
határértékeket *(ahol $\log$ a természetes logaritmus)*! *(10 pont)*
