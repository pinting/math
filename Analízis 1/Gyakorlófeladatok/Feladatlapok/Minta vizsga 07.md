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
