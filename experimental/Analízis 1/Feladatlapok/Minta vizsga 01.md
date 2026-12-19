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
