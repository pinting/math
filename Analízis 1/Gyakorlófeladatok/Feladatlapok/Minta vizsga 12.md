# Minta vizsga 12

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #12)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.2, yscale=1.35,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.5, -0.2) grid (3.5, 2.0);
  \draw[axis] (-2.6, 0) -- (3.7, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.3) -- (0, 2.15) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  \draw (0.04, 1.5) -- (-0.04, 1.5) node[left] {\scriptsize $1{,}5$};

  % x <= 0: e^x (vízszintes aszimptota y = 0, konvex)
  \draw[draw=blue!80!black, very thick, domain=-2.5:0, samples=70]
    plot (\x, {exp(\x)});
  % 0 <= x <= 1: 1 + x - 0.5*x^2 (C^1 csatlakozás, konkáv -> inflexió (0, 1)-ben)
  \draw[draw=blue!80!black, very thick, domain=0:1, samples=50]
    plot (\x, {1 + \x - 0.5*\x*\x});
  % x > 1: korlátos periodikus oszcilláció 0.5 + 0.5*cos(180*(x - 1))
  \draw[draw=blue!80!black, very thick, domain=1:3.5, samples=90]
    plot (\x, {0.5 + 0.5*cos(180*(\x - 1))});

  % Szakadási pont x = 1: teli (1, 1.5) és üres karika (1, 1)
  \fill[blue!80!black] (1, 1.5) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  % Inflexiós pont megjelölése nélkül csak a görbe halad át (0, 1)-en
  \fill[blue!80!black] (0, 1) circle (1.8pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, a teljes $\mathbb{R}$-en értelmezett $f$ függvényre vonatkoznak (a grafikon $x \to -\infty$ esetén aszimptotikusan az $x$-tengelyhez simul, $x > 1$-re pedig periodikusan, a $[0, 1]$ értéksávban hullámozva folytatódik).

- **1/a** $\displaystyle\lim_{x \to -\infty} f(x) = ?$ A) $-\infty$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/b** Milyen típusú szakadási helye van $f$-nek az $x = 1$ pontban? A) folytonos; B) megszüntethető szakadás; C) elsőfajú (ugrás); D) másodfajú.
- **1/c** Van-e az $f$ függvénynek inflexiós pontja az $x = 0$ helyen?
- **1/d** $\displaystyle\lim_{x \to +\infty} f(x) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $+\infty$; E) N.L.
- **1/e** Korlátos-e az $f$ függvény $\mathbb{R}$-en?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n + 1)(n + 2)} = ?$ A) $\dfrac{1}{4}$; B) $\dfrac{1}{2}$; C) $1$; D) $+\infty$; E) N.L.
- **1/g** Igaz-e, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor konvergens?
- **1/h** $\displaystyle\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $1$; D) $2$; E) N.L.
- **1/i** $\displaystyle\lim_{x \to 0^+} x \log x = ?$ A) $-\infty$; B) $-1$; C) $0$; D) $1$; E) N.L.
- **1/j** Mi az $f(x) = \cos(2x)$ függvény $a = 0$ pont körüli $4$-edfokú Taylor-polinomja?
- **1/k** Igaz-e, hogy ha egy $f \in C[0, 1]$ függvény minden pontban folytonos a $[0, 1]$ intervallumon, akkor legalább egy pontban differenciálható?
- **1/l** Az $y' = 3y\left(1 - \dfrac{y}{10}\right)$ logisztikus differenciálegyenlet pozitív konstans (egyensúlyi) megoldása: A) $y \equiv 3$; B) $y \equiv 5$; C) $y \equiv 10$; D) $y \equiv 30$; E) nincs ilyen.
- **1/m** Az $y' = 3y\left(1 - \dfrac{y}{10}\right)$ logisztikus differenciálegyenlet $y(0) = 2$ kezdeti feltételű megoldásgörbéjének milyen $y$-értéknél van az inflexiós pontja? A) $y = 2$; B) $y = 3$; C) $y = 5$; D) $y = 10$; E) nincs inflexiós pontja.
- **1/n** Mely görbék az $y' = \dfrac{y}{x}$ ($x \neq 0$) differenciálegyenlet iránymezőjének izoklinái? A) $y = c$ vízszintes egyenesek; B) $x^2 + y^2 = c$ körök; C) $y = cx$ ($x \neq 0$) origón átmenő egyenesek; D) $y = \dfrac{c}{x}$ hiperbolák.
- **1/o** Igaz-e, hogy ha a L'Hospital-szabály alkalmazásakor $\displaystyle\lim_{x \to a} \frac{f'(x)}{g'(x)}$ nem létezik, akkor $\displaystyle\lim_{x \to a} \frac{f(x)}{g(x)}$ sem létezhet?

## 2. feladat

a) Mondja ki és bizonyítsa a pozitív tagú sorok konvergenciakritériumát (részletösszegek korlátossága) és a majoráns/minoráns kritériumot! Ezek segítségével igazolja, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor konvergens, és vezesse le a mértani sor összegképletét ($|q| < 1$)! *(5 pont)*

b) Definiálja az elsőrendű $y' = f(x, y)$ differenciálegyenlet iránymezőjét és izoklináit! Integrálszámítás nélkül, alkalmas segédfüggvényekkel oldja meg az $y' = \dfrac{y}{x}$ ($x \neq 0$), $y' = \dfrac{x}{y}$ ($y \neq 0$) és $y' = -\dfrac{x}{y}$ ($y \neq 0$) differenciálegyenleteket, és értelmezze geometriailag a megoldásgörbéket (beleértve az ortogonális trajektóriákat)! *(5 pont)*

c) Mutasson két különböző okból adódó példát arra, amikor a L'Hospital-szabály nem alkalmazható (például $\displaystyle\lim_{x \to 0}\frac{x^2 \sin\frac{1}{x}}{\sin x}$ és $\displaystyle\lim_{x \to +\infty}\frac{x - \sin x}{x + \sin x}$), indokolja a szabály alkalmazhatatlanságát, és határozza meg mindkét határértéket! *(5 pont)*

## 3. feladat

a) Számítsa ki a következő határértékeket a L'Hospital-szabály segítségével:
$$\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^{\sin x}!$$
*(4 pont)*

b) Adja meg az $f(x) = \log(1 + x)$ függvény $a = 0$ pont körüli $9$-edfokú Taylor-polinomját, és a Lagrange-féle maradéktag segítségével adjon hibabecslést a $[0, 1]$ intervallumon! *(3 pont)*

c) Cukor vízben oldódása során az oldódás sebessége arányos a még fel nem oldódott cukor mennyiségével. Ha eredetileg $50\text{ kg}$ cukor volt az oldatban és $5$ óra elteltével $20\text{ kg}$ fel nem oldódott cukor maradt, akkor mennyi időt kell még várni ahhoz, hogy a cukor $90\%$-a feloldódjon? *(3 pont)*

## 4. feladat

a) Bizonyítsa be Gillis konstrukciójával (egymásba skatulyázott zárt téglalapok segítségével), hogy létezik olyan $f \in C[0, 1]$ folytonos függvény, amely egyetlen nem elfajuló részintervallumon sem monoton, sehol sem differenciálható, és minden $y_0 \in [0, 1]$ értékre $f^{-1}(y_0)$ kontinuum számosságú! *(10 pont)*

b) Definiálja a logisztikus differenciálegyenletet ($y' = r\,y\left(1 - \dfrac{y}{K}\right)$, $r, K > 0$)! Határozza meg az összes konstans és sehol el nem tűnő megoldását (a $z = \dfrac{1}{y}$ helyettesítéssel, egyértelműséggel együtt) adott $y(0) = y_0 \neq 0$ kezdeti feltétel mellett! Végezze el a megoldásgörbék minőségi vizsgálatát ($0 < y_0 < K$, $y_0 > K$, $y_0 < 0$), határozza meg a szigmoid görbe inflexiós pontját, és vázolja a megoldásgörbéket! *(10 pont)*
