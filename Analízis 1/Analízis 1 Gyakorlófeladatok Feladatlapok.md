<!-- Generated file, do not edit! Source: Analízis 1/Gyakorlófeladatok/Feladatlapok/, regenerate with: make concat -->

# Minta vizsga 01

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #01)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.25,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.3, -0.4) grid (3.3, 2.5);
  \draw[axis] (-2.4, 0) -- (3.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.5) -- (0, 2.7) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below=3pt] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.06, \y) -- (-0.06, \y) node[left] {\scriptsize $\y$};
  }
  % [-2, -1): egyenes szakasz y = -x
  \draw[draw=blue!80!black, very thick] (-2, 2) -- (-1, 1);
  % (-1, 1): parabola y = x^2
  \draw[draw=blue!80!black, very thick, domain=-1:1, samples=70]
    plot (\x, {\x*\x});
  % (1, 3]: egyenes szakasz (1, 2)-bol (3, 1)-be
  \draw[draw=blue!80!black, very thick] (1, 2) -- (3, 1);
  % Ures karikak a szakadasi / hatarertek pontokban
  \draw[draw=blue!80!black, fill=white, thick] (-1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  % Teli pontok: f(-2) = 2, f(-1) = 2, f(1) = 0, f(3) = 1
  \fill[blue!80!black] (-2, 2) circle (2.3pt);
  \fill[blue!80!black] (-1, 2) circle (2.3pt);
  \fill[blue!80!black] (1, 0) circle (2.3pt);
  \fill[blue!80!black] (3, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható $f : [-2, 3] \to \mathbb{R}$ függvényre vonatkoznak *(a $(-1, 1)$ intervallumon $f(x) = x^2$)*.

- **1/a** $\displaystyle\lim_{x \to -1} f(x) = ?$ A) $0$; B) $1$; C) $2$; D) N.L.
- **1/b** Milyen típusú szakadási helye van $f$-nek az $x = 1$ pontban? A) megszüntethető szakadás; B) elsőfajú (ugrás) szakadás; C) másodfajú szakadás; D) $f$ folytonos az $1$-ben.
- **1/c** Konvex-e $f$ a $[0, 1]$ zárt intervallumon?
- **1/d** $\max\{f(x) : x \in [0, 3]\} = ?$ A) $0$; B) $1$; C) $2$; D) N.L.
- **1/e** Ha $g(x) = [x]$ az egészrész-függvény, akkor $\displaystyle\lim_{x \to 1+0} g(f(x)) = ?$ A) $0$; B) $1$; C) $2$; D) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\sup\left\{\dfrac{3n - 1}{n + 2} : n \in \mathbb{N}^+\right\} = ?$ A) $\dfrac{2}{3}$; B) $1$; C) $3$; D) $+\infty$; E) N.L.
- **1/g** $\displaystyle\lim_{n \to \infty} \left(1 + \frac{2}{n}\right)^{3n} = ?$ A) $1$; B) $e^2$; C) $e^5$; D) $e^6$; E) $+\infty$.
- **1/h** $\displaystyle\sum_{n=0}^{\infty} \frac{2^n}{3^{n+1}} = ?$ A) $\dfrac{1}{3}$; B) $1$; C) $3$; D) $+\infty$; E) egyik sem.
- **1/i** Igaz-e, hogy ha $\displaystyle\lim_{n \to \infty} a_n = 0$, akkor a $\displaystyle\sum_{n=1}^{\infty} a_n$ sor konvergens?
- **1/j** $\bigl(\arctan(2x)\bigr)' = ?$
- **1/k** Igaz-e, hogy ha $f$ differenciálható a $0$ pontban és $f'(0) = 0$, akkor $f$-nek lokális szélsőértéke van a $0$ pontban?
- **1/l** Mi az $f(x) = e^{2x}$ függvény $a = 0$ körüli másodfokú Taylor-polinomja ($T_2(x)$)? A) $1 + 2x + 2x^2$; B) $1 + 2x + 4x^2$; C) $1 + x + 2x^2$; D) $1 + 2x + x^2$.
- **1/m** Melyik intervallumon konvex az $f(x) = x^3 - 6x^2 + 1$ függvény? A) $(-\infty, 2]$; B) $[2, +\infty)$; C) $[0, 4]$; D) $\mathbb{R}$; E) egyik sem.
- **1/n** $\displaystyle\lim_{x \to 0} \frac{\sin(3x)}{5x} = ?$ A) $0$; B) $\dfrac{3}{5}$; C) $\dfrac{5}{3}$; D) $1$; E) N.L.
- **1/o** A $2$ és a $8$ pozitív számok harmonikus közepe: A) $3{,}2$; B) $4$; C) $5$; D) $1{,}6$; E) egyik sem.

## 2. feladat

a) Bizonyítsa be, hogy $\sqrt{2}$ irracionális! Definiálja a valós szám abszolút értékét, mondja ki és bizonyítsa a háromszög-egyenlőtlenséget és a fordított háromszög-egyenlőtlenséget! *(5 pont)*

b) Definiálja a valós függvény korlátosságát, (szigorú) monotonitását, paritását és periodicitását, valamint a lokális szélsőérték fogalmát! Adjon példát korlátos, de nem monoton, és szigorúan monoton, de nem korlátos elemi függvényre! *(5 pont)*

c) Definiálja az $f'(a)$ deriváltat és a féloldali deriváltakat! Bizonyítsa be, hogy ha $f$ differenciálható az $a$ pontban, akkor folytonos is ott, és mutasson ellenpéldát arra, hogy a megfordítás nem igaz! *(5 pont)*

## 3. feladat

a) Legyen $A = \left\{\sqrt{n^2 + \sqrt[3]{n}} - n : n \in \mathbb{N}^+\right\}$. Igazolja, hogy $A$ alulról korlátos, határozza meg $\inf A$-t, és döntse el, hogy létezik-e $\min A$! *(5 pont)*

b) Igazolja, hogy minden $a, b, c \ge 0$ valós számra teljesül a
$$4abc \le a^2 + 2ab + b^2 c^4$$
egyenlőtlenség! *(5 pont)*

## 4. feladat

a) Mondja ki a számtani, mértani és harmonikus közép közötti egyenlőtlenségeket ($H \le G \le A$), bizonyítsa a számtani–mértani egyenlőtlenséget (és vezesse le belőle a harmonikus–mértanit), továbbá mondja ki és bizonyítsa a Bernoulli-egyenlőtlenséget! *(10 pont)*

b) Mondja ki és bizonyítsa a Rolle-, a Lagrange- és a Cauchy-féle középértéktételt! *(10 pont)*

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

# Minta vizsga 05

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #05)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.15,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.4, -1.2) grid (3.3, 2.4);
  \draw[axis] (-2.5, 0) -- (3.45, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.3) -- (0, 2.55) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % x < -1: egyenes felegyenes y = x + 1.5
  \draw[draw=blue!80!black, very thick] (-2.4, -0.9) -- (-1, 0.5);
  % (-1, 1): konkav parabolaiv y = 2 - x^2
  \draw[draw=blue!80!black, very thick, domain=-1:1, samples=70]
    plot (\x, {2 - \x*\x});
  % (1, 3]: konstans szakasz y = 1.5
  \draw[draw=blue!80!black, very thick] (1, 1.5) -- (3, 1.5);
  % Ures karikak a szakadasi / hatarertek pontokban
  \draw[draw=blue!80!black, fill=white, thick] (-1, 0.5) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (-1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1.5) circle (2.2pt);
  % Teli pontok: f(-1) = 0, f(1) = 0.5, f(3) = 1.5
  \fill[blue!80!black] (-1, 0) circle (2.3pt);
  \fill[blue!80!black] (1, 0.5) circle (2.3pt);
  \fill[blue!80!black] (3, 1.5) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, $(-\infty, 3]$-on értelmezett $f$ függvényre vonatkoznak.
*(A $(-\infty, -1)$ félegyenesen $f(x) = x + 1{,}5$, a $(-1, 1)$ intervallumon $f(x) = 2 - x^2$, az $(1, 3]$ intervallumon $f(x) = 1{,}5$, továbbá $f(-1) = 0$ és $f(1) = 0{,}5$.)*

- **1/a** $\displaystyle\lim_{x \to -1+0} f(x) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $2$; E) N.L.
- **1/b** Az $f$ szuprémuma a $[-1, 3]$-on? A) $0$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.
- **1/c** Konkáv-e $f$ a $[-1, 1]$ zárt intervallumon?
- **1/d** Ha $h(x) = [x]$ (egészrész), akkor $\displaystyle\lim_{x \to 1} h(f(x)) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $1{,}5$; E) N.L.
- **1/e** Mennyi $f'(2)$? A) $0$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** Igaz-e, hogy minden Cauchy-sorozat korlátos?
- **1/g** $\displaystyle\lim_{n \to \infty} \frac{3n^2 + 5n - 1}{6n^2 - n + 4} = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $2$; D) $3$; E) $+\infty$.
- **1/h** Konvergens-e a $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}$ váltakozó harmonikus sor?
- **1/i** Igaz-e, hogy ha $f \in C[0, 1]$, $f(0) = -2$ és $f(1) = 5$, akkor létezik $\xi \in (0, 1)$, amelyre $f(\xi) = \pi$?
- **1/j** $\arcsin\!\left(-\dfrac{\sqrt{3}}{2}\right) = ?$ A) $-\dfrac{\pi}{3}$; B) $-\dfrac{\pi}{6}$; C) $\dfrac{2\pi}{3}$; D) $\dfrac{4\pi}{3}$; E) N.L.
- **1/k** $\bigl(\operatorname{arsh} x\bigr)' = ?$
- **1/l** Mi az $f(x) = \dfrac{x^2 + 3x + 1}{x}$ függvény ferde aszimptotájának egyenlete $+\infty$-ben? A) $y = x$; B) $y = x + 3$; C) $y = 3x + 1$; D) nincs ferde aszimptotája.
- **1/m** $\displaystyle\lim_{x \to +\infty} \frac{\log x}{x} = ?$ A) $0$; B) $1$; C) $e$; D) $+\infty$; E) N.L.
- **1/n** Igaz-e, hogy ha $f$ kétszer differenciálható $\mathbb{R}$-en és $f''(a) = 0$, akkor $a$ biztosan inflexiós pontja $f$-nek?
- **1/o** A $\displaystyle\sin x = \sum_{n=0}^{\infty} a_n x^n$ Maclaurin-sorában $a_3 = ?$ A) $\dfrac{1}{6}$; B) $-\dfrac{1}{6}$; C) $\dfrac{1}{3}$; D) $-\dfrac{1}{3}$; E) $0$.

## 2. feladat

a) Mondja ki a sorozat határértékének $\varepsilon$–$n_0$ definícióját és tagadását (divergencia), fogalmazza meg ekvivalens alakjait ($a_n - a \to 0$, $|a_n - a| \to 0$, környezetes jellemzés), és bizonyítsa a határérték egyértelműségét! *(5 pont)*

b) Igazolja a $|\sin x| \le |x|$ becslésből a $\sin x$ és $\cos x$ folytonosságát! Definiálja pontosan az $\arcsin$, $\arccos$, $\arctan$ és $\operatorname{arccot}$ függvényeket (értelmezési tartomány, értékkészlet, monotonitás, folytonosság indoklása, grafikonok vázolása)! *(5 pont)*

c) Sorolja fel a teljes függvényvizsgálat lépéseit, definiálja a függőleges, vízszintes és ferde aszimptotát, és bizonyítsa be a ferde aszimptota ($y = mx + b$) paramétereire vonatkozó határérték-képleteket! *(5 pont)*

## 3. feladat

a) Differenciálszámítás használata nélkül mutassa meg, hogy az $f(x) = x^3 - x^2$ függvény szigorúan konvex az $[1, +\infty)$ intervallumon, és adjon meg egy nem elfajuló intervallumot, ahol $f$ szigorúan konkáv! *(6 pont)*

b) A Jensen-egyenlőtlenség segítségével bizonyítsa be, hogy ha $a_1, \dots, a_n \ge 0$ és $k > 1$ egész szám, akkor
$$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}!$$
*(4 pont)*

## 4. feladat

a) Definiálja a Cauchy-sorozat fogalmát! Mondja ki és mindkét irányban bizonyítsa a sorozatokra vonatkozó Cauchy-féle konvergenciakritériumot! *(10 pont)*

b) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvények három alaptételét (korlátossági tétel, Weierstrass-tétel, Bolzano–Darboux-tétel), és adjon ellenpéldákat arra, mi romlik el, ha az intervallum nem korlátos vagy nem zárt! *(10 pont)*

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

# Minta vizsga 07

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #07)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=0.95,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.4, -1.4) grid (3.4, 4.4);
  \draw[axis] (-2.5, 0) -- (3.6, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -1.5) -- (0, 4.6) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.08) -- (\x, -0.08) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-1, 1, 2, 3, 4} {
    \draw (0.06, \y) -- (-0.06, \y) node[left] {\scriptsize $\y$};
  }
  % [-2, 0): y = 0.5*x
  \draw[draw=blue!80!black, very thick] (-2, -1) -- (0, 0);
  % [0, 1): y = 1 + x^2
  \draw[draw=blue!80!black, very thick, domain=0:1, samples=50]
    plot (\x, {1 + \x*\x});
  % [1, 3]: y = 3 + 0.5*(x - 1)
  \draw[draw=blue!80!black, very thick] (1, 3) -- (3, 4);
  % Ures karikak a szakadasi pontokban
  \draw[draw=blue!80!black, fill=white, thick] (0, 0) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  % Teli pontok: f(-2) = -1, f(0) = 1, f(1) = 3, f(3) = 4
  \fill[blue!80!black] (-2, -1) circle (2.3pt);
  \fill[blue!80!black] (0, 1) circle (2.3pt);
  \fill[blue!80!black] (1, 3) circle (2.3pt);
  \fill[blue!80!black] (3, 4) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, a $[-2, 3]$ intervallumon értelmezett $f$ függvényre vonatkoznak.

- **1/a** $\displaystyle\lim_{x \to 1-0} f(x) = ?$ A) $1$; B) $2$; C) $3$; D) $4$; E) N.L.
- **1/b** Szigorúan monoton növekedő-e $f$ a $[-2, 3]$ intervallumon?
- **1/c** Invertálható-e $f$ a $[-2, 3]$ intervallumon?
- **1/d** Milyen típusú szakadási helye van $f$-nek az $x = 0$ pontban? A) megszüntethető; B) elsőfajú (ugrás); C) másodfajú; D) folytonos $0$-ban.
- **1/e** Mi az $f$ értékkészlete ($R(f)$)? A) $[-1, 4]$; B) $[-1, 0] \cup [1, 2] \cup [3, 4]$; C) $[-1, 0) \cup [1, 2) \cup [3, 4]$; D) $(-1, 0) \cup (1, 2) \cup (3, 4)$; E) egyik sem.

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\sup\left\{1 - \dfrac{1}{n} : n \in \mathbb{N}\right\} = ?$ A) $0$; B) $1$; C) $+\infty$; D) N.L.
- **1/g** Igaz-e, hogy ha $(a_n)$ konvergens valós sorozat, akkor $a_{n+1} - a_n \to 0$?
- **1/h** $\displaystyle\liminf_{n \to \infty} \frac{3n + (-1)^n n}{n + 2} = ?$ A) $-1$; B) $2$; C) $3$; D) $4$; E) N.L.
- **1/i** $\displaystyle\sum_{n=1}^{\infty} \frac{3}{4^n} = ?$ A) $\dfrac{3}{4}$; B) $1$; C) $3$; D) $4$; E) $+\infty$.
- **1/j** $\displaystyle\lim_{x \to +\infty} \left(\frac{1}{2}\right)^x = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $1$; D) $+\infty$; E) N.L.
- **1/k** $\bigl(\operatorname{tg}(3x)\bigr)' = ?$ $\left(\cos(3x) \neq 0\right)$
- **1/l** Igaz-e, hogy ha egy $f : \mathbb{R} \to \mathbb{R}$ függvénynek lokális minimuma van az $x = 0$ pontban, akkor $f$ biztosan differenciálható a $0$-ban?
- **1/m** $\displaystyle\lim_{x \to 0} \frac{1 - \cos(2x)}{x^2} = ?$ A) $0$; B) $\dfrac{1}{2}$; C) $1$; D) $2$; E) N.L.
- **1/n** Igaz-e, hogy ha egy $(a_n)$ valós sorozat minden konvergens részsorozata ugyanahhoz az $a \in \mathbb{R}$ számhoz tart, akkor $(a_n)$ biztosan konvergens?
- **1/o** Mennyi a $\operatorname{sh} x$ függvény $0$ körüli Taylor-sorában az $x^5$ együtthatója? A) $-\dfrac{1}{120}$; B) $\dfrac{1}{120}$; C) $\dfrac{1}{24}$; D) $\dfrac{1}{5}$; E) $0$.

## 2. feladat

a) Definiálja az $a_n \to +\infty$ és $a_n \to -\infty$ tágabb értelemben vett határértéket! Vizsgálja a $q^n$ mértani sorozat határértékét $q \in \mathbb{R}$ értékétől függően, továbbá mondja ki és bizonyítsa, hogy konvergens sorozat tetszőleges átrendezése (bijekcióval) ugyanoda tart! *(5 pont)*

b) Foglalja össze az $x \mapsto a^x$ ($a > 0$, $a \neq 1$) exponenciális és az $x \mapsto x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$) hatványfüggvények tulajdonságait (monotonitás, folytonosság bizonyításának gondolatmenete, értékkészlet, határértékek $\pm\infty$-ben / $0+0$-ban, grafikonok vázolása)! *(5 pont)*

c) Definiálja a (szigorúan) lokálisan növekedő/csökkenő függvény fogalmát az $a$ pontban! Mondja ki és bizonyítsa a Fermat-tételt (belső lokális szélsőértékhelyen $f'(a) = 0$) és az elégséges feltételt ($f'(a) > 0 \implies$ szigorúan lokálisan növekedő)! *(5 pont)*

## 3. feladat

a) Határozza meg a következő függvények szakadási helyeit és azok típusát:
$$f(x) = \frac{x^3 - 1}{x - 1}, \qquad g(x) = \frac{x^2 - 1}{|x - 1|}, \qquad h(x) = x\left[\frac{1}{x}\right]!$$
*(5 pont)*

b) Legyen $f : [a, b] \to \mathbb{R}$ folytonos függvény, amelyre minden $x \in [a, b]$ esetén létezik olyan $y \in [a, b]$, hogy $|f(y)| \le \dfrac{1}{2}|f(x)|$. Bizonyítsa be, hogy létezik olyan $c \in [a, b]$, amelyre $f(c) = 0$! *(5 pont)*

## 4. feladat

a) Definiálja egy $(a_n)$ valós sorozat $\limsup a_n$ és $\liminf a_n$ értékét, igazolja, hogy minden valós sorozatra léteznek (bővített értelemben), és $\liminf a_n \le \limsup a_n$! Bizonyítsa be, hogy $\lim a_n = a \in \mathbb{R} \iff \liminf a_n = \limsup a_n = a$, valamint definiálja a sűrűsödési értéket, és bizonyítsa, hogy $\limsup a_n$ a legnagyobb sűrűsödési érték! *(10 pont)*

b) Bizonyítsa be a $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határértéket! Ennek segítségével vezesse le $(\sin x)'$, $(\cos x)'$ és $(\operatorname{tg} x)'$ képleteit, majd az inverz függvény deriválási szabályával $(\arcsin x)'$ és $(\operatorname{arctg} x)'$ deriváltjait! *(10 pont)*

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

# Minta vizsga 11

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #11)*

> **Beugró teszt (1. feladat):** Minden helyes válasz 1 pontot ér. Akinek nincs legalább 11 pontja, az nem folytathatja a vizsgát. Az összevont pontszámba a teszten elért pontok a következő módon számítanak bele: $3 \cdot (\text{tesztpontszám} - 9)$. Azaz, aki mondjuk 13 pontot ér el a beugró teszten, az $3 \cdot (13 - 9) = 12$ pontot visz tovább az összesített vizsgapontszámba.
>
> **2–4. feladatok:** A 2–4. feladatok megoldásakor minden lépést indokolni kell. Csak indokolt válaszokra, részválaszokra adunk pontot. Minden feladatot külön lapra kell írni, és minden lapra rá kell írni a nevet.
>
> **Várható pontozás:** 0–19 pont elégtelen, 20–29 pont elégséges, 30–39 pont közepes, 40–49 pont jó, 50–63 pont jeles.

## 1. feladat

*(Kizárólag a sorvégi pontozott vonalra írt válaszokat tudjuk elfogadni. Ha valami, aminek a meghatározását kéri a feladat, nem létezik, akkor írjon N.L.-et a pontozott vonalra. Ha egy eldöntendő kérdésre kell válaszolni, írjon I-t, ha a válasz igenlő, és N-et, ha a válasz nemleges. Ha több alternatíva (A, B, C, stb.) között kell választania, akkor írja be a megfelelő betűjelét a pontozott vonalra. „Egyik sem” azt jelenti, hogy a korábbi alternatívák közül egyik sem igaz.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.25, yscale=1.25,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-2.3, -0.3) grid (3.3, 2.3);
  \draw[axis] (-2.4, 0) -- (3.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.35) -- (0, 2.45) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3} {
    \draw (\x, 0.06) -- (\x, -0.06) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2} {
    \draw (0.05, \y) -- (-0.05, \y) node[left] {\scriptsize $\y$};
  }
  % Segédjelölések 0,5 és 1,5 magasságban
  \draw (0.04, 0.5) -- (-0.04, 0.5) node[left] {\scriptsize $0{,}5$};
  \draw (0.04, 1.5) -- (-0.04, 1.5) node[left] {\scriptsize $1{,}5$};

  % [-2, -1]: egyenes szakasz (-2, 1)-től (-1, 0)-ig
  \draw[draw=blue!80!black, very thick] (-2, 1) -- (-1, 0);
  % [-1, 1): parabola y = 2 - 0.5*(x - 1)^2
  \draw[draw=blue!80!black, very thick, domain=-1:1, samples=60]
    plot (\x, {2 - 0.5*(\x - 1)*(\x - 1)});
  % (1, 2]: egyenes szakasz (1, 1.5)-től (2, 1)-ig, majd [2, 3]: konstans y = 1
  \draw[draw=blue!80!black, very thick] (1, 1.5) -- (2, 1) -- (3, 1);

  % Üres karikák a szakadási pontnál: (1, 2) és (1, 1.5)
  \draw[draw=blue!80!black, fill=white, thick] (1, 2) circle (2.2pt);
  \draw[draw=blue!80!black, fill=white, thick] (1, 1.5) circle (2.2pt);

  % Teli pontok: végpontok (-2, 1), (3, 1), töréspont (-1, 0), izolált f(1) = 0.5
  \fill[blue!80!black] (-2, 1) circle (2.3pt);
  \fill[blue!80!black] (-1, 0) circle (2.0pt);
  \fill[blue!80!black] (1, 0.5) circle (2.3pt);
  \fill[blue!80!black] (3, 1) circle (2.3pt);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A következő kérdések az ábrán látható, a $[-2, 3]$ intervallumon értelmezett $f$ függvényre vonatkoznak.

- **1/a** $\displaystyle\lim_{x \to 1+0} f(x) = ?$ A) $0{,}5$; B) $1$; C) $1{,}5$; D) $2$; E) N.L.
- **1/b** Az $f$ maximuma a $[-2, 3]$ intervallumon? A) $1$; B) $1{,}5$; C) $2$; D) $+\infty$; E) N.L.
- **1/c** Ha $g(x) = [x]$, akkor $\displaystyle\lim_{x \to 1} g\bigl(f(x)\bigr) = ?$ A) $0$; B) $0{,}5$; C) $1$; D) $2$; E) N.L.
- **1/d** Van-e az $f$ függvénynek lokális minimuma az $x = 1$ pontban?
- **1/e** Differenciálható-e $f$ az $x = -1$ pontban?

A következő kérdések **NEM** vonatkoznak az ábrán látható függvényre.

- **1/f** $\displaystyle\lim_{n \to \infty} \left(\frac{n + 2}{n - 1}\right)^n = ?$ A) $1$; B) $e$; C) $e^2$; D) $e^3$; E) $+\infty$.
- **1/g** $\displaystyle\lim_{x \to +\infty} \operatorname{th} x = ?$ A) $-1$; B) $0$; C) $\dfrac{1}{2}$; D) $1$; E) $+\infty$.
- **1/h** $\bigl(\operatorname{ch}(3x)\bigr)' = ?$
- **1/i** Igaz-e, hogy ha egy $f : (a, b) \to \mathbb{R}$ függvény folytonos és gyengén konvex (azaz minden $x, y \in (a, b)$-re $f\!\left(\frac{x + y}{2}\right) \le \frac{f(x) + f(y)}{2}$), akkor $f$ biztosan konvex az $(a, b)$ intervallumon?
- **1/j** $\displaystyle\lim_{x \to +\infty} x^{1/x} = ?$ A) $0$; B) $1$; C) $e$; D) $+\infty$; E) N.L.
- **1/k** Igaz-e, hogy minden korlátos valós számsorozat Cauchy-sorozat?
- **1/l** Mennyi a $\displaystyle\liminf_{n \to \infty} \cos\!\left(\frac{n\pi}{2}\right)$ értéke? A) $-1$; B) $0$; C) $1$; D) $+\infty$; E) N.L.
- **1/m** Az $f(x) = \dfrac{x^2 + 3}{x - 2}$ függvény ferde aszimptotájának egyenlete: A) $y = x$; B) $y = x - 2$; C) $y = x + 2$; D) $y = 2x$; E) nincs ferde aszimptotája.
- **1/n** Igaz-e, hogy létezik olyan $f : [0, 1] \to \mathbb{R}$ függvény, amely Darboux-tulajdonságú, de egyetlen pontban sem folytonos?
- **1/o** A $T'(t) = -2\bigl(T(t) - 20\bigr)$ differenciálegyenlet $T(0) = 100$ kezdeti feltételű megoldására mennyi $\displaystyle\lim_{t \to +\infty} T(t)$? A) $0$; B) $20$; C) $80$; D) $100$; E) $+\infty$.

## 2. feladat

a) Mondja ki és bizonyítsa a függvényhatárérték egyértelműségét, lokális korlátosságát, előjeltartását és a függvényekre vonatkozó rendőrelvet! *(5 pont)*

b) Definiálja a $\operatorname{sh} x$, $\operatorname{ch} x$, $\operatorname{th} x$ és $\operatorname{cth} x$ hiperbolikus függvényeket, bizonyítsa a $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ és az $\operatorname{sh}(x + y)$ addíciós azonosságot, valamint vezesse le az $\operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right)$ képletet és deriváltját! *(5 pont)*

c) Határozza meg és bizonyítsa az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldását! Oldja meg a Newton-féle lehűlési törvény $T'(t) = -k\bigl(T(t) - T_0\bigr)$ differenciálegyenletét ($T(0) = T_{\text{kezdő}}$ kezdeti feltétellel), igazolva a megoldás egyértelműségét! *(5 pont)*

## 3. feladat

Végezze el az
$$f(x) = \frac{x^2}{x - 1}$$
függvény teljes függvényvizsgálatát (értelmezési tartomány, tengelymetszetek, paritás, határértékek és aszimptoták, első derivált / monotonitás / szélsőértékek, második derivált / konvexitás / inflexiós pontok, értékkészlet, összefoglaló táblázat és grafikon vázolása)! *(10 pont)*

## 4. feladat

a) Az $e = \displaystyle\lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ definícióból kiindulva (Taylor-sor használata nélkül, közvetlenül a binomiális tétellel) bizonyítsa be, hogy a $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens és összege $e$! Mutassa be továbbá $e^x$ kapcsolatát a folytonos kamatos kamattal $\left(\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x\right)$! *(10 pont)*

b) Konstruáljon olyan $f : [0, 1] \to \mathbb{R}$ függvényt, amely minden nem elfajuló részintervallumon minden valós értéket felvesz (a kettes számrendszerbeli jegyek átlagának $\limsup$-ja és a $\operatorname{tg}$ függvény segítségével), és bizonyítsa be ezt a tulajdonságot (valamint azt, hogy $f$ Darboux-tulajdonságú, de sehol sem folytonos)! *(10 pont)*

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
