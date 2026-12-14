# Analízis 1 – 18. feladatlap – megoldások

### I. Mat. BSc Analízis 1 · 2026/27 első félév

Alapfogalmak és tételek a feladatsorhoz:

- **Aszimptoták és teljes függvényvizsgálat:** függőleges, vízszintes és ferde aszimptoták ($y = mx + b$), értelmezési tartomány, monotonitás, szélsőértékek, teraszpontok, konvexitás, inflexiós pontok és függvényvázolás ($xe^{-x}$, $x^2 e^{-x}$, $x^2 \log x$, $\frac{2x^3}{x^2 - 4}$, $x - \log x$, $\frac{x^4}{(1 + x)^3}$, $\frac{e^x}{1 + x}$).
- **L'Hospital-szabály és alkalmazhatóságának korlátai:** $0/0$ és $\infty/\infty$ alakok, valamint klasszikus ellenpéldák, ahol a deriváltak hányadosa nem konvergál vagy $g'(x)$ tetszőlegesen sokszor eltűnik.
- **Taylor-formula és maradéktagok:** Cauchy- és Lagrange-maradéktag, közelítési hibabecslések ($\log(1 + x)$, $\sin(x + \delta)$), szorzatfüggvény Taylor-polinomja ($T_{n, fg}$), nevezetes Maclaurin-polinomok ($e^x \sin x$, $\ln\sqrt{1 + x^2}$, $\tan x$).
- **Elemi differenciálegyenletek:** exponenciális növekedés és csökkenés ($y' = ky$, oldódás, radioaktív bomlás, súlynövekedés).

*(A feladatsorban $\log$ és $\ln$ egyaránt a természetes, $e$-alapú logaritmust jelöli.)*

---

## 187. feladat

Határozzuk meg az $f(x) = \dfrac{x^2 - 6x + 3}{x - 3}$ függvény aszimptotáit.

**Megoldás.**

**Az aszimptoták: $\mathbf{x = 3}$ (függőleges aszimptota) és $\mathbf{y = x - 3}$ (ferde aszimptota mindkét irányban, $x \to \pm\infty$). Vízszintes aszimptota nincs.**

*Levezetés:*
A függvény értelmezési tartománya $D_f = \mathbb{R} \setminus \{3\}$.

1. **Függőleges aszimptota ($x = 3$):**
   Mivel $x \to 3$ esetén a számláló $x^2 - 6x + 3 \to 9 - 18 + 3 = -6 < 0$, a nevező pedig $x - 3 \to 0$:
   $$\lim_{x \to 3^-} \frac{x^2 - 6x + 3}{x - 3} = +\infty, \qquad \lim_{x \to 3^+} \frac{x^2 - 6x + 3}{x - 3} = -\infty.$$
   Tehát az **$x = 3$** egyenes (kétoldali) függőleges aszimptota. Más szakadási pont nincs, így további függőleges aszimptota sincs.

2. **Ferde (és vízszintes) aszimptoták ($x \to \pm\infty$):**
   Végezzük el a polinomosztást (vagy teljes négyzetté alakítást: $x^2 - 6x + 3 = (x - 3)^2 - 6$):
   $$f(x) = \frac{(x - 3)^2 - 6}{x - 3} = x - 3 - \frac{6}{x - 3}.$$
   Ebből közvetlenül (és a definíció szerinti $m, b$ képlettel is) leolvasható:
   $$m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \left(1 - \frac{3}{x} - \frac{6}{x(x - 3)}\right) = 1,$$
   $$b = \lim_{x \to \pm\infty} \bigl(f(x) - 1 \cdot x\bigr) = \lim_{x \to \pm\infty} \left(-3 - \frac{6}{x - 3}\right) = -3.$$
   Így az **$y = x - 3$** egyenes ferde aszimptota mind $x \to +\infty$, mind $x \to -\infty$ esetén. Mivel $m = 1 \neq 0$, vízszintes aszimptota nincs.

::: elmelet
**Elméleti háttér — racionális törtfüggvények ferde aszimptotája.**
Ha $f(x) = \frac{P(x)}{Q(x)}$ racionális törtfüggvényben $\deg P = \deg Q + 1$, akkor a polinomosztás $f(x) = (mx + b) + \frac{R(x)}{Q(x)}$ alakot ad ($\deg R < \deg Q$). Mivel $\frac{R(x)}{Q(x)} \to 0$ ($x \to \pm\infty$), a hányadosként kapott $y = mx + b$ egyenes automatikusan kétirányú ferde aszimptota.
:::

---

## 188. feladat

Végezzünk teljes függvényvizsgálatot:

a) $x e^{-x}$;

b) $x^2 e^{-x}$;

c) $x^2 \log x$;

d) $\dfrac{2x^3}{x^2 - 4}$.

**Megoldás.**

### a) $f(x) = x e^{-x}$

- **Értelmezési tartomány:** $D_f = \mathbb{R}$ (mindenütt folytonos és tetszőlegesen sokszor differenciálható).
- **Paritás, periodicitás:** Sem páros, sem páratlan, nem periodikus.
- **Tengelymetszetek:** Mindkét tengelyt kizárólag az origóban metszi: $(0;\, 0)$ (mert $e^{-x} > 0$).
- **Határértékek, aszimptoták:**
  - $\displaystyle\lim_{x \to -\infty} x e^{-x} = -\infty$ (hiszen $x \to -\infty$ és $e^{-x} \to +\infty$), és $\frac{f(x)}{x} = e^{-x} \to +\infty$, így $-\infty$-ben nincs aszimptota.
  - $\displaystyle\lim_{x \to +\infty} x e^{-x} = \lim_{x \to +\infty} \frac{x}{e^x} \stackrel{\text{L'H}}{=} \lim_{x \to +\infty} \frac{1}{e^x} = 0$, így **$y = 0$ vízszintes aszimptota** ($x \to +\infty$, felülről).
- **Első derivált:**
  $$f'(x) = 1 \cdot e^{-x} + x(-e^{-x}) = (1 - x)e^{-x}.$$
  Zérushely: $x = 1$, ahol $f'$ előjelet vált $+$-ról $-$-ra: **lokális és egyben abszolút maximum** $(1;\, e^{-1}) \approx (1;\, 0{,}37)$. Abszolút minimum nincs ($\lim_{x\to -\infty} f = -\infty$), értékkészlet: $(-\infty,\, e^{-1}]$.
- **Második derivált:**
  $$f''(x) = -e^{-x} + (1 - x)(-e^{-x}) = (x - 2)e^{-x}.$$
  Zérushely: $x = 2$, ahol $f''$ előjelet vált $-$-ról $+$-ra: **inflexiós pont** $(2;\, 2e^{-2}) \approx (2;\, 0{,}27)$.

| $x$ | $(-\infty;\, 1)$ | $1$ | $(1;\, 2)$ | $2$ | $(2;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $+$ | $0$ | $-$ | $-$ | $-$ |
| $f''(x)$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$, $\frown$ | absz. max. $(e^{-1})$ | $\searrow$, $\frown$ | infl. $(2e^{-2})$ | $\searrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=1.1, yscale=2.8,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, ystep=0.5] (-1.2, -1) grid (5.2, 0.55);
  \draw[axis] (-1.3, 0) -- (5.4, 0) node[above] {\footnotesize $x$};
  \draw[axis] (0, -1.05) -- (0, 0.62) node[right] {\footnotesize $y$};
  \foreach \x in {-1, 1, 2, 3, 4, 5} {
    \draw (\x, 0.02) -- (\x, -0.02) node[below] {\scriptsize $\x$};
  }
  \draw (0.06, 0.5) -- (-0.06, 0.5) node[left] {\scriptsize $0{,}5$};
  \draw (0.06, -0.5) -- (-0.06, -0.5) node[left] {\scriptsize $-0{,}5$};
  \draw (0.06, -1) -- (-0.06, -1) node[left] {\scriptsize $-1$};
  \begin{scope}
    \clip (-1.2, -1.05) rectangle (5.2, 0.58);
    \draw[draw=blue!80!black, very thick, domain=-0.6:5.2, samples=90]
      plot (\x, {\x * exp(-\x)});
  \end{scope}
  \fill[red!85!black] (1, 0.3679) circle (1.6pt) node[above] {\scriptsize Max $(1;\, e^{-1})$};
  \fill[green!55!black] (1.94, 0.255) rectangle (2.06, 0.286);
  \node[above right] at (2.02, 0.27) {\scriptsize Infl. $(2;\, 2e^{-2})$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### b) $f(x) = x^2 e^{-x}$

- **Értelmezési tartomány:** $D_f = \mathbb{R}$.
- **Paritás, periodicitás:** Sem páros, sem páratlan, nem periodikus. Minden $x \in \mathbb{R}$-re $f(x) \ge 0$.
- **Tengelymetszetek:** Csak az origó: $(0;\, 0)$ (érinti az $x$-tengelyt).
- **Határértékek, aszimptoták:**
  - $\displaystyle\lim_{x \to -\infty} x^2 e^{-x} = +\infty$, és $\frac{f(x)}{x} = x e^{-x} \to -\infty$, így $-\infty$-ben nincs aszimptota.
  - $\displaystyle\lim_{x \to +\infty} \frac{x^2}{e^x} \stackrel{\text{L'H}}{=} \lim_{x \to +\infty} \frac{2x}{e^x} \stackrel{\text{L'H}}{=} \lim_{x \to +\infty} \frac{2}{e^x} = 0$, így **$y = 0$ vízszintes aszimptota** ($x \to +\infty$, felülről).
- **Első derivált:**
  $$f'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}.$$
  Zérushelyek: $x_1 = 0$ és $x_2 = 2$.
  - $x = 0$: **lokális és egyben abszolút minimum** $(0;\, 0)$ (hiszen $f(x) \ge 0$).
  - $x = 2$: **lokális maximum** $(2;\, 4e^{-2}) \approx (2;\, 0{,}54)$. Abszolút maximum nincs ($\lim_{x\to -\infty} f = +\infty$), értékkészlet: $[0, +\infty)$.
- **Második derivált:**
  $$f''(x) = (2 - 2x)e^{-x} - (2x - x^2)e^{-x} = (x^2 - 4x + 2)e^{-x}.$$
  Zérushelyek: $x^2 - 4x + 2 = 0 \iff x_{1,2} = 2 \pm \sqrt{2}$ ($x_1 = 2 - \sqrt{2} \approx 0{,}59$, $x_2 = 2 + \sqrt{2} \approx 3{,}41$). Mindkettőnél előjelet vált $f''$, tehát két **inflexiós pont** van:
  - $\bigl(2 - \sqrt{2};\, (6 - 4\sqrt{2})e^{\sqrt{2}-2}\bigr) \approx (0{,}59;\, 0{,}19)$,
  - $\bigl(2 + \sqrt{2};\, (6 + 4\sqrt{2})e^{-\sqrt{2}-2}\bigr) \approx (3{,}41;\, 0{,}38)$.

| $x$ | $(-\infty;\, 0)$ | $0$ | $(0;\, 2-\sqrt{2})$ | $2-\sqrt{2}$ | $(2-\sqrt{2};\, 2)$ | $2$ | $(2;\, 2+\sqrt{2})$ | $2+\sqrt{2}$ | $(2+\sqrt{2};\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $-$ | $0$ | $+$ | $+$ | $+$ | $0$ | $-$ | $-$ | $-$ |
| $f''(x)$ | $+$ | $+$ | $+$ | $0$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\searrow$, $\smile$ | absz. min. $(0)$ | $\nearrow$, $\smile$ | infl. | $\nearrow$, $\frown$ | lok. max. $(4e^{-2})$ | $\searrow$, $\frown$ | infl. | $\searrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.95, yscale=2.6,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, ystep=0.5] (-1.2, 0) grid (6.5, 1.05);
  \draw[axis] (-1.3, 0) -- (6.8, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.15) -- (0, 1.18) node[above] {\footnotesize $y$};
  \foreach \x in {-1, 1, 2, 3, 4, 5, 6} {
    \draw (\x, 0.025) -- (\x, -0.025) node[below] {\scriptsize $\x$};
  }
  \draw (0.07, 0.5) -- (-0.07, 0.5) node[left] {\scriptsize $0{,}5$};
  \draw (0.07, 1) -- (-0.07, 1) node[left] {\scriptsize $1$};
  \begin{scope}
    \clip (-1.2, -0.05) rectangle (6.6, 1.08);
    \draw[draw=blue!80!black, very thick, domain=-0.8:6.6, samples=100]
      plot (\x, {\x * \x * exp(-\x)});
  \end{scope}
  \fill[red!85!black] (0, 0) circle (1.8pt) node[below left] {\scriptsize Min $(0;\, 0)$};
  \fill[red!85!black] (2, 0.5413) circle (1.8pt) node[above] {\scriptsize Max $(2;\, 4e^{-2})$};
  \fill[green!55!black] (0.52, 0.175) rectangle (0.65, 0.21);
  \fill[green!55!black] (3.35, 0.365) rectangle (3.48, 0.40);
  \node[above right] at (3.45, 0.39) {\scriptsize Infl. $(2+\sqrt{2})$};
  \node[right] at (0.68, 0.16) {\scriptsize Infl. $(2-\sqrt{2})$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) $f(x) = x^2 \log x$

- **Értelmezési tartomány:** $D_f = (0,\, +\infty)$.
- **Tengelymetszetek:** $y$-tengelymetszet nincs ($0 \notin D_f$); $x$-tengely: $\log x = 0 \iff x = 1 \implies (1;\, 0)$.
- **Határértékek, aszimptoták:**
  - Jobb oldali határérték $0$-ban ($0 \cdot (-\infty)$ alak):
    $$\lim_{x \to 0^+} x^2 \log x = \lim_{x \to 0^+} \frac{\log x}{x^{-2}} \stackrel{\text{L'H}}{=} \lim_{x \to 0^+} \frac{1/x}{-2x^{-3}} = \lim_{x \to 0^+} \left(-\frac{x^2}{2}\right) = 0.$$
    Így $x = 0$-ban **nincs függőleges aszimptota** (a függvény $f(0) = 0$ értékkel folytonosan, sőt jobbról differenciálhatóan kiterjeszthető, hiszen $f'_+(0) = \lim_{x \to 0^+} \frac{x^2 \log x}{x} = \lim_{x\to 0^+} x\log x = 0$).
  - $\displaystyle\lim_{x \to +\infty} x^2 \log x = +\infty$, és $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} x \log x = +\infty$, ezért **nincs aszimptota**.
- **Első derivált:**
  $$f'(x) = 2x \log x + x^2 \cdot \frac{1}{x} = x(2\log x + 1).$$
  Mivel $x > 0$, $f'(x) = 0 \iff \log x = -\frac{1}{2} \iff x = e^{-1/2} = \frac{1}{\sqrt{e}} \approx 0{,}61$.
  - Itt $f'$ előjelet vált $-$-ról $+$-ra: **lokális és abszolút minimum** $\left(e^{-1/2};\, -\frac{1}{2e}\right) \approx (0{,}61;\, -0{,}18)$.
  - Értékkészlet: $\left[-\frac{1}{2e},\, +\infty\right)$.
- **Második derivált:**
  $$f''(x) = (2\log x + 1) + x \cdot \frac{2}{x} = 2\log x + 3.$$
  Zérushely: $2\log x + 3 = 0 \iff x = e^{-3/2} \approx 0{,}22$, ahol $f''$ előjelet vált $-$-ról $+$-ra: **inflexiós pont** $\left(e^{-3/2};\, -\frac{3}{2e^3}\right) \approx (0{,}22;\, -0{,}075)$.

| $x$ | $(0;\, e^{-3/2})$ | $e^{-3/2}$ | $(e^{-3/2};\, e^{-1/2})$ | $e^{-1/2}$ | $(e^{-1/2};\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\searrow$, $\frown$ | infl. $\left(-\frac{3}{2e^3}\right)$ | $\searrow$, $\smile$ | absz. min. $\left(-\frac{1}{2e}\right)$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=2.8, yscale=3.2,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, xstep=0.5, ystep=0.25] (0, -0.3) grid (1.8, 0.75);
  \draw[axis] (-0.15, 0) -- (1.9, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.35) -- (0, 0.82) node[above] {\footnotesize $y$};
  \foreach \x in {0.5, 1, 1.5} {
    \draw (\x, 0.02) -- (\x, -0.02) node[below] {\scriptsize $\x$};
  }
  \draw (0.03, 0.5) -- (-0.03, 0.5) node[left] {\scriptsize $0{,}5$};
  \draw (0.03, 0.25) -- (-0.03, 0.25) node[left] {\scriptsize $0{,}25$};
  \draw (0.03, -0.25) -- (-0.03, -0.25) node[left] {\scriptsize $-0{,}25$};
  \begin{scope}
    \clip (0.002, -0.32) rectangle (1.82, 0.78);
    \draw[draw=blue!80!black, very thick, domain=0.01:1.65, samples=100]
      plot (\x, {\x * \x * ln(\x)});
  \end{scope}
  \draw[blue!80!black, fill=white, thick] (0, 0) circle (1.5pt);
  \fill[green!55!black] (0.20, -0.09) rectangle (0.245, -0.06);
  \node[below left] at (0.24, -0.08) {\scriptsize Infl. $(e^{-3/2})$};
  \fill[red!85!black] (0.6065, -0.1839) circle (1.6pt);
  \node[below right] at (0.62, -0.185) {\scriptsize Min $\left(e^{-1/2};\, -\frac{1}{2e}\right)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### d) $f(x) = \dfrac{2x^3}{x^2 - 4}$

- **Értelmezési tartomány:** $D_f = \mathbb{R} \setminus \{-2,\, 2\}$.
- **Paritás:** $f(-x) = \frac{2(-x)^3}{(-x)^2 - 4} = -f(x)$, tehát **páratlan** függvény (középpontosan szimmetrikus az origóra).
- **Tengelymetszetek:** Csak az origó: $(0;\, 0)$.
- **Határértékek, aszimptoták:**
  - Függőleges aszimptoták: **$x = -2$** és **$x = 2$**, hiszen
    $$\lim_{x \to -2^-} f(x) = -\infty, \quad \lim_{x \to -2^+} f(x) = +\infty, \qquad \lim_{x \to 2^-} f(x) = -\infty, \quad \lim_{x \to 2^+} f(x) = +\infty.$$
  - Ferde aszimptota ($x \to \pm\infty$): polinomosztással
    $$\frac{2x^3}{x^2 - 4} = 2x + \frac{8x}{x^2 - 4},$$
    ahonnan $\lim_{x \to \pm\infty} (f(x) - 2x) = 0$, tehát **$y = 2x$ ferde aszimptota** mindkét irányban ($x \to \pm\infty$).
- **Első derivált:**
  $$f'(x) = \frac{6x^2(x^2 - 4) - 2x^3 \cdot 2x}{(x^2 - 4)^2} = \frac{6x^4 - 24x^2 - 4x^4}{(x^2 - 4)^2} = \frac{2x^2(x^2 - 12)}{(x^2 - 4)^2}.$$
  Zérushelyek:
  - $x_1 = -2\sqrt{3} \approx -3{,}46$: **lokális maximum**, $f(-2\sqrt{3}) = \frac{2(-24\sqrt{3})}{8} = -6\sqrt{3} \approx -10{,}39$.
  - $x_2 = 0$: $x^2$ páros multiplicitású, $f'$ nem vált előjelet $\implies$ **teraszpont** $(0;\, 0)$.
  - $x_3 = 2\sqrt{3} \approx 3{,}46$: **lokális minimum**, $f(2\sqrt{3}) = 6\sqrt{3} \approx 10{,}39$.
  *(Abszolút szélsőértéke nincs, mert $\lim_{x\to\pm\infty} f = \pm\infty$.)*
- **Második derivált:**
  $$f''(x) = \frac{(8x^3 - 48x)(x^2 - 4)^2 - (2x^4 - 24x^2) \cdot 2(x^2 - 4) \cdot 2x}{(x^2 - 4)^4} = \frac{(8x^3 - 48x)(x^2 - 4) - 8x(x^4 - 12x^2)}{(x^2 - 4)^3} = \frac{16x(x^2 + 12)}{(x^2 - 4)^3}.$$
  Egyetlen zérushelye $x = 0$, ahol $f''$ előjelet vált $+$-ról $-$-ra: **inflexiós pont** $(0;\, 0)$ (amely egyben vízszintes érintőjű teraszpont is!).

| $x$ | $(-\infty;\, -2\sqrt{3})$ | $-2\sqrt{3}$ | $(-2\sqrt{3};\, -2)$ | $-2$ | $(-2;\, 0)$ | $0$ | $(0;\, 2)$ | $2$ | $(2;\, 2\sqrt{3})$ | $2\sqrt{3}$ | $(2\sqrt{3};\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $+$ | $0$ | $-$ | $\nexists$ | $-$ | $0$ | $-$ | $\nexists$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $-$ | $-$ | $\nexists$ | $+$ | $0$ | $-$ | $\nexists$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\nearrow$, $\frown$ | max $(-6\sqrt{3})$ | $\searrow$, $\frown$ | pólus | $\searrow$, $\smile$ | infl. $(0)$ | $\searrow$, $\frown$ | pólus | $\searrow$, $\smile$ | min $(6\sqrt{3})$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.65, yscale=0.16,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, xstep=1, ystep=5] (-6, -20) grid (6, 20);
  \draw[axis] (-6.4, 0) -- (6.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -21) -- (0, 22) node[above] {\footnotesize $y$};
  \foreach \x in {-6, -4, -2, 2, 4, 6} {
    \draw (\x, 0.7) -- (\x, -0.7) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-20, -10, 10, 20} {
    \draw (0.12, \y) -- (-0.12, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-6.1, -20.2) rectangle (6.1, 20.2);
    \draw[dashed, black!70, thick] (-2, -20.2) -- (-2, 20.2);
    \draw[dashed, black!70, thick] (2, -20.2) -- (2, 20.2);
    \draw[dashed, black!70, thick] (-6.1, -12.2) -- (6.1, 12.2);
    \draw[draw=blue!80!black, very thick, domain=-6.1:-2.24, samples=80]
      plot (\x, {(2*\x*\x*\x)/(\x*\x - 4)});
    \draw[draw=blue!80!black, very thick, domain=-1.86:1.86, samples=80]
      plot (\x, {(2*\x*\x*\x)/(\x*\x - 4)});
    \draw[draw=blue!80!black, very thick, domain=2.24:6.1, samples=80]
      plot (\x, {(2*\x*\x*\x)/(\x*\x - 4)});
  \end{scope}
  \fill[red!85!black] (-3.464, -10.392) circle (2.5pt);
  \node[above left] at (-3.4, -10.0) {\scriptsize Max $(-2\sqrt{3};\, -6\sqrt{3})$};
  \fill[red!85!black] (3.464, 10.392) circle (2.5pt);
  \node[below right] at (3.4, 10.0) {\scriptsize Min $(2\sqrt{3};\, 6\sqrt{3})$};
  \fill[green!55!black] (-0.12, -0.6) rectangle (0.12, 0.6);
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — az $x \mapsto x^2 \log x$ és $x \mapsto \frac{2x^3}{x^2 - 4}$ jellegzetes vonásai.**
- Az $x^2 \log x$ függvénynél $x \to 0^+$ esetén a hatványfüggvény „legyőzi” a logaritmust, így $0$-ban nincs pólus, hanem vízszintes érintővel indul a görbe.
- A $\frac{2x^3}{x^2 - 4}$ függvény pontosan az $y = \frac{x^3}{x^2 - 1}$ görbe $2$-szeres nyújtása mindkét tengely mentén (hiszen $f(2t) = 4 \cdot \frac{t^3}{t^2 - 1}$), így minden kritikus pontja $2$-szeresére (az $y$-értékei $4$-szeresére) skálázódik!
:::

---

## 189. feladat

Igaz-e, hogy ha $x_1 < x_2$ az $f$ függvény inflexiós pontjai, akkor $\exists c \in (x_1, x_2)$ ahol $f$-nek lokális szélsőértéke van.

**Megoldás.**

**Nem igaz!**

*Ellenpélda:* Legyen
$$f(x) = 2x + \sin x \qquad (x \in \mathbb{R}).$$
Ellenőrizzük a feltételeket és az állítás tagadását:
1. $f$ tetszőlegesen sokszor differenciálható $\mathbb{R}$-en:
   $$f'(x) = 2 + \cos x, \qquad f''(x) = -\sin x.$$
2. **Inflexiós pontok:** $f''(x) = -\sin x$ az $x_1 = 0$ pontban $+$-ról $-$-ra, az $x_2 = \pi$ pontban pedig $-$-ról $+$-ra vált előjelet (sőt minden $k\pi$ pontban). Így $x_1 = 0 < x_2 = \pi$ valóban inflexiós pontjai az $f$ függvénynek.
3. **Lokális szélsőértékek hiánya:** Mivel $\cos x \ge -1$ minden $x \in \mathbb{R}$-re,
   $$f'(x) = 2 + \cos x \ge 1 > 0 \qquad (\forall x \in \mathbb{R}).$$
   Így $f$ **szigorúan monoton növekvő** a teljes $\mathbb{R}$-en (különösen a $[0, \pi]$ intervallumon is), ezért sehol — így a $(0, \pi)$ intervallumon sem — lehet lokális szélsőértéke! $\blacksquare$

*(Polinomos ellenpélda: $f(x) = x^5 - 5x^3 + 20x$, amelyre $f'(x) = 5\bigl((x^2 - \frac{3}{2})^2 + \frac{7}{4}\bigr) > 0$, míg $f''(x) = 10x(2x^2 - 3)$ három helyen is előjelet vált: $0$ és $\pm\sqrt{\frac{3}{2}}$.)*

::: elmelet
**Elméleti háttér — mi az, ami VALÓBAN létezik két inflexiós pont között?**
Ha $f$ kétszer differenciálható és $f''(x_1) = f''(x_2) = 0$ (vagy $f''$ előjelet vált), akkor nem $f$-nek, hanem **$f'$-nek** (a meredekségnek) van lokális szélsőértéke $(x_1, x_2)$-ben (és Rolle tétele miatt $f'''$-nak van zérushelye). Ha az $f$ görbéhez hozzáadunk egy elég meredek $Ax$ lineáris tagot, a második derivált ($f''$) egyáltalán nem változik — tehát az inflexiós pontok helyben maradnak —, miközben $f' + A > 0$ eltünteti az összes szélsőértéket!
:::

---

## 190. feladat

a) $\displaystyle\lim_{x \to 0} \frac{\operatorname{tg} x - x}{x - \sin x} = ?$

b) $\displaystyle\lim_{x \to \infty} \frac{\log x}{x^{\varepsilon}}$, $\varepsilon > 0$,

c) $\displaystyle\lim_{x \to 0+0} \frac{\log(\sin 5x)}{\log(\sin 10x)} = ?$

d) $\displaystyle\lim_{x \to 0} \frac{2\sin x - \sin 2x}{x - \sin x} = ?$

**Megoldás.**

**a) $\mathbf{2}$.**

*Levezetés:*
Mind a számláló, mind a nevező $0$-hoz tart $x \to 0$ esetén ($0/0$ alak). Alkalmazzuk a L'Hospital-szabályt (a $0$ egy kis pontozott környezetében a nevező deriváltjai $1 - \cos x > 0$, illetve $\sin x \neq 0$):
$$\begin{aligned}
\lim_{x \to 0} \frac{\operatorname{tg} x - x}{x - \sin x} &\stackrel{\text{L'H}}{=} \lim_{x \to 0} \frac{\frac{1}{\cos^2 x} - 1}{1 - \cos x} = \lim_{x \to 0} \frac{1 - \cos^2 x}{\cos^2 x (1 - \cos x)} \\
&= \lim_{x \to 0} \frac{(1 - \cos x)(1 + \cos x)}{\cos^2 x (1 - \cos x)} = \lim_{x \to 0} \frac{1 + \cos x}{\cos^2 x} = \frac{1 + 1}{1^2} = \mathbf{2}.
\end{aligned}$$
*(Az $(1 - \cos x)$-szel való egyszerűsítés egyetlen L'Hospital-lépés után azonnal célba ér!)*

---

**b) $\mathbf{0}$ (minden $\varepsilon > 0$ esetén).**

*Levezetés:*
Mivel $\varepsilon > 0$, $x \to +\infty$ esetén $\log x \to +\infty$ és $x^\varepsilon \to +\infty$ ($\infty/\infty$ alak). Az $(1, +\infty)$ félegyenesen mindkét függvény differenciálható, és $(x^\varepsilon)' = \varepsilon x^{\varepsilon - 1} > 0$. A L'Hospital-szabály szerint:
$$\lim_{x \to +\infty} \frac{\log x}{x^\varepsilon} \stackrel{\text{L'H}}{=} \lim_{x \to +\infty} \frac{1/x}{\varepsilon x^{\varepsilon - 1}} = \lim_{x \to +\infty} \frac{1}{\varepsilon x^\varepsilon} = \mathbf{0},$$
mert $\varepsilon > 0$ miatt $x^\varepsilon \to +\infty$.

---

**c) $\mathbf{1}$.**

*Levezetés:*
Ha $x \to 0^+$, akkor $\sin 5x \to 0^+$ és $\sin 10x \to 0^+$, így $\log(\sin 5x) \to -\infty$ és $\log(\sin 10x) \to -\infty$ ($\infty/\infty$ alak). A $\left(0, \frac{\pi}{20}\right)$ intervallumon $\sin 5x, \sin 10x > 0$ és $\cos 10x > 0$, így a nevező deriváltja $10\operatorname{ctg}(10x) \neq 0$. A L'Hospital-szabály szerint:
$$\lim_{x \to 0^+} \frac{\log(\sin 5x)}{\log(\sin 10x)} \stackrel{\text{L'H}}{=} \lim_{x \to 0^+} \frac{\frac{5\cos 5x}{\sin 5x}}{\frac{10\cos 10x}{\sin 10x}} = \lim_{x \to 0^+} \left(\frac{5x}{\sin 5x} \cdot \frac{\sin 10x}{10x} \cdot \frac{\cos 5x}{\cos 10x}\right) = 1 \cdot 1 \cdot \frac{1}{1} = \mathbf{1}.$$
*(Alkalmaztuk a $\lim_{u \to 0} \frac{\sin u}{u} = 1$ nevezetes határértéket $u = 5x$-re és $u = 10x$-re.)*

---

**d) $\mathbf{6}$.**

*Levezetés:*
$x \to 0$ esetén $0/0$ alak. Használjuk a $\sin 2x = 2\sin x \cos x$ kétszeresszög-azonosságot, vagy közvetlenül a L'Hospital-szabályt!
*1. módszer (L'Hospital + algebrai egyszerűsítés):*
$$2\sin x - \sin 2x = 2\sin x (1 - \cos x).$$
Alkalmazzuk a L'Hospital-szabályt egyszer, vagy először csak egyszer deriváljuk az eredetit:
$$\begin{aligned}
\lim_{x \to 0} \frac{2\sin x - \sin 2x}{x - \sin x} &\stackrel{\text{L'H}}{=} \lim_{x \to 0} \frac{2\cos x - 2\cos 2x}{1 - \cos x} \\
&\stackrel{\text{L'H}}{=} \lim_{x \to 0} \frac{-2\sin x + 4\sin 2x}{\sin x} = \lim_{x \to 0} \frac{-2\sin x + 8\sin x \cos x}{\sin x} \\
&= \lim_{x \to 0} (-2 + 8\cos x) = -2 + 8 = \mathbf{6}.
\end{aligned}$$
*(Megjegyzés: az első L'Hospital után $\cos 2x = 2\cos^2 x - 1$-gyel $2\cos x - 2(2\cos^2 x - 1) = 2(1 - \cos x)(1 + 2\cos x)$, így $(1 - \cos x)$-szel egyszerűsítve $2(1 + 2\cos x) \to 6$ még gyorsabban kijön!)*

::: elmelet
**Elméleti háttér — L'Hospital és algebrai egyszerűsítés kombinálása.**
A L'Hospital-szabály alkalmazása során minden lépés után érdemes algebrai/trigonometrikus egyszerűsítéseket végezni (pl. $1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$ vagy $\sin 2x = 2\sin x \cos x$), mert így gyakran 1–2 lépésben befejezhető a számolás, míg vakon tovább deriválva feleslegesen bonyolult kifejezéseket kapnánk.
:::

---

## 191. feladat

Gondoljuk meg, hogy a következő feladatokban nem alkalmazható a L'Hospital szabály. Miért nem? Léteznek-e a megadott határértékek?

a) $\displaystyle\lim_{x \to 0} \frac{x^2 \sin \frac{1}{x}}{\sin x} = ?$

b) $\displaystyle\lim_{x \to \infty} \frac{x - \sin x}{x + \sin x} = ?$

c) $\displaystyle\lim_{x \to \infty} \frac{1 + x + \sin x \cos x}{(x + \sin x \cos x) e^{\sin x}} = ?$

**Megoldás.**

### a) $\displaystyle\lim_{x \to 0} \frac{x^2 \sin \frac{1}{x}}{\sin x} = \mathbf{0}$ (a határérték létezik)

- **Miért nem alkalmazható a L'Hospital-szabály?**
  Bár a tört $0/0$ alakú, és $g'(x) = \cos x \neq 0$ a $0$ egy pontozott környezetében, a deriváltak hányadosa:
  $$\frac{f'(x)}{g'(x)} = \frac{2x \sin\frac{1}{x} - \cos\frac{1}{x}}{\cos x}.$$
  Ha $x \to 0$, akkor $2x\sin\frac{1}{x} \to 0$ és $\cos x \to 1$, viszont $\cos\frac{1}{x}$ a $[-1, 1]$ intervallumban oszcillál, ezért **$\displaystyle\lim_{x \to 0} \frac{f'(x)}{g'(x)}$ nem létezik** (sem véges, sem végtelen értelemben). Mivel a L'Hospital-szabálynak feltétele, hogy a deriváltak hányadosának létezzen határértéke, a szabály itt nem ad eredményt!
- **A határérték létezése és értéke:**
  Írjuk át szorzat alakba ($x \neq 0$):
  $$\frac{x^2 \sin\frac{1}{x}}{\sin x} = \frac{x}{\sin x} \cdot x \sin\frac{1}{x}.$$
  Itt $\displaystyle\lim_{x \to 0} \frac{x}{\sin x} = 1$, és a rendőrelv miatt $\left|x \sin\frac{1}{x}\right| \le |x| \to 0$, tehát $\displaystyle\lim_{x \to 0} x \sin\frac{1}{x} = 0$. A szorzat határértéke így:
  $$\lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{\sin x} = 1 \cdot 0 = \mathbf{0}.$$

---

### b) $\displaystyle\lim_{x \to \infty} \frac{x - \sin x}{x + \sin x} = \mathbf{1}$ (a határérték létezik)

- **Miért nem alkalmazható a L'Hospital-szabály?**
  A tört $\infty/\infty$ alakú, azonban **két feltétel is sérül**:
  1. A nevező deriváltja $g'(x) = 1 + \cos x$, amely minden $x_k = (2k + 1)\pi$ ($k \in \mathbb{Z}$) pontban $0$, tehát **nincs olyan $(M, +\infty)$ környezete a végtelennek, ahol $g'(x) \neq 0$**!
  2. Még azokon a pontokon is, ahol $g'(x) \neq 0$, a deriváltak hányadosa
     $$\frac{f'(x)}{g'(x)} = \frac{1 - \cos x}{1 + \cos x} = \operatorname{tg}^2\!\left(\frac{x}{2}\right)$$
     periodikusan oszcillál $0$ és $+\infty$ között, így a határértéke $x \to \infty$-ben **nem létezik**.
- **A határérték létezése és értéke:**
  Osszuk el a számlálót és a nevezőt $x$-szel ($x \neq 0$):
  $$\frac{x - \sin x}{x + \sin x} = \frac{1 - \frac{\sin x}{x}}{1 + \frac{\sin x}{x}}.$$
  Mivel $\left|\frac{\sin x}{x}\right| \le \frac{1}{|x|} \to 0$ ($x \to \infty$), a rendőrelv szerint $\frac{\sin x}{x} \to 0$, így:
  $$\lim_{x \to \infty} \frac{x - \sin x}{x + \sin x} = \frac{1 - 0}{1 + 0} = \mathbf{1}.$$

---

### c) $\displaystyle\lim_{x \to \infty} \frac{1 + x + \sin x \cos x}{(x + \sin x \cos x) e^{\sin x}}$ **NEM létezik!**

- **Miért nem alkalmazható a L'Hospital-szabály?**
  Jelölje $f(x) = 1 + x + \sin x \cos x$ és $g(x) = (x + \sin x \cos x) e^{\sin x}$. Mivel $|\sin x \cos x| \le \frac{1}{2}$ és $e^{\sin x} \ge e^{-1} > 0$, $x \to +\infty$ esetén $f(x) \to +\infty$ és $g(x) \to +\infty$ ($\infty/\infty$ alak).
  Számítsuk ki a deriváltakat (felhasználva, hogy $(\sin x \cos x)' = \cos^2 x - \sin^2 x$, így $1 + (\sin x \cos x)' = 2\cos^2 x$):
  $$f'(x) = 2\cos^2 x,$$
  $$g'(x) = 2\cos^2 x \cdot e^{\sin x} + (x + \sin x \cos x) \cos x \cdot e^{\sin x} = \cos x \cdot e^{\sin x}\bigl(2\cos x + x + \sin x \cos x\bigr).$$
  A nevező deriváltja **minden $x_k = \frac{\pi}{2} + k\pi$ pontban nulla** ($\cos x_k = 0$), tehát **nincs olyan $(M, +\infty)$ környezet, amelyen $g'(x) \neq 0$ teljesülne** — sérül a L'Hospital-szabály alapfeltétele!
  *(Különösen veszélyes csapda: ha valaki szabálytalanul leegyszerűsítene $\cos x$-szel, akkor az $\frac{f'(x)}{g'(x)} = \frac{2\cos x}{(2\cos x + x + \sin x \cos x) e^{\sin x}} \to 0$ hamis „eredményt” kapná!)*
- **A határérték nem létezik:**
  Jelölje $u(x) = x + \sin x \cos x$. Mivel $u(x) \to +\infty$ ($x \to +\infty$), ezért $\frac{1 + u(x)}{u(x)} = 1 + \frac{1}{u(x)} \to 1$, és a kifejezés:
  $$\frac{1 + x + \sin x \cos x}{(x + \sin x \cos x) e^{\sin x}} = \left(1 + \frac{1}{x + \sin x \cos x}\right) e^{-\sin x}.$$
  Válasszunk két $+\infty$-hez tartó sorozatot:
  - $x_k = 2k\pi + \frac{\pi}{2} \to +\infty$: itt $\sin x_k = 1$, így a kifejezés értéke $\left(1 + \frac{1}{x_k}\right) e^{-1} \to e^{-1} = \frac{1}{e}$.
  - $y_k = 2k\pi - \frac{\pi}{2} \to +\infty$: itt $\sin y_k = -1$, így a kifejezés értéke $\left(1 + \frac{1}{y_k}\right) e^{1} \to e$.
  Mivel $e^{-1} \neq e$, az átviteli elv szerint a határérték **nem létezik**.

::: elmelet
**Elméleti háttér — a L'Hospital-szabály két kritikus feltétele.**
A c) feladat R. P. Boas híres ellenpéldájának változata, amely drámaian mutatja, miért nem elhagyható a $g'(x) \neq 0$ feltétel a pontozott környezetben: a $f'/g'$ hányados (a közös $\cos x$ faktorral való egyszerűsítés után) gyönyörűen $0$-hoz tart, mégis az eredeti hányados $e^{-1}$ és $e$ között oszcillál! Az a) és b) példák pedig azt mutatják, hogy a L'Hospital-szabály csak **elégséges**, nem szükséges feltétel: $f'/g'$ határértékének nemlétezéséből nem következik $f/g$ határértékének nemlétezése.
:::

---

## 192. feladat

Végezzünk teljes függvényvizsgálatot:

a) $x - \log x$;

b) $\dfrac{x^4}{(1 + x)^3}$;

c) $\dfrac{e^x}{1 + x}$.

**Megoldás.**

### a) $f(x) = x - \log x$

- **Értelmezési tartomány:** $D_f = (0,\, +\infty)$.
- **Tengelymetszetek:** $y$-tengelymetszet nincs ($0 \notin D_f$). Az alábbi minimumból $f(x) \ge f(1) = 1 > 0$ minden $x > 0$-ra, így **$x$-tengelymetszet sincs** (nincs zérushely).
- **Határértékek, aszimptoták:**
  - $\displaystyle\lim_{x \to 0^+} (x - \log x) = +\infty \implies$ **$x = 0$ függőleges aszimptota** (jobbról).
  - $\displaystyle\lim_{x \to +\infty} (x - \log x) = \lim_{x \to +\infty} x\left(1 - \frac{\log x}{x}\right) = +\infty$.
  - Bár $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \left(1 - \frac{\log x}{x}\right) = 1$, a $b = \lim_{x \to +\infty} (f(x) - x) = \lim_{x \to +\infty} (-\log x) = -\infty$ nem véges, ezért **nincs ferde (és vízszintes) aszimptota**!
- **Első derivált:**
  $$f'(x) = 1 - \frac{1}{x} = \frac{x - 1}{x}.$$
  Zérushely: $x = 1$, ahol $f'$ előjelet vált $-$-ról $+$-ra: **lokális és abszolút minimum** $(1;\, 1)$. Értékkészlet: $[1,\, +\infty)$.
- **Második derivált:**
  $$f''(x) = \frac{1}{x^2} > 0 \qquad (\forall x > 0).$$
  A függvény a teljes $(0, +\infty)$ tartományon **szigorúan konvex**, **inflexiós pontja nincs**.

| $x$ | $(0;\, 1)$ | $1$ | $(1;\, +\infty)$ |
|:-:|:-:|:-:|:-:|
| $f'(x)$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\searrow$, $\smile$ | absz. min. $(1)$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.9, yscale=0.65,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (0, 0) grid (6, 5);
  \draw[axis] (-0.4, 0) -- (6.3, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.4) -- (0, 5.3) node[above] {\footnotesize $y$};
  \foreach \x in {1, 2, 3, 4, 5, 6} {
    \draw (\x, 0.09) -- (\x, -0.09) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {1, 2, 3, 4, 5} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (0.005, -0.1) rectangle (6.1, 5.05);
    \draw[draw=blue!80!black, very thick, domain=0.006:6.05, samples=120]
      plot (\x, {\x - ln(\x)});
  \end{scope}
  \fill[red!85!black] (1, 1) circle (2.2pt) node[below right] {\scriptsize Min $(1;\, 1)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### b) $f(x) = \dfrac{x^4}{(1 + x)^3}$

- **Értelmezési tartomány:** $D_f = \mathbb{R} \setminus \{-1\}$.
- **Paritás, periodicitás:** Sem páros, sem páratlan, nem periodikus.
- **Tengelymetszetek:** Csak az origó: $(0;\, 0)$.
- **Határértékek, aszimptoták:**
  - Függőleges aszimptota: **$x = -1$**, hiszen $x^4 \to 1 > 0$, míg $(1 + x)^3 \to 0^\mp$:
    $$\lim_{x \to -1^-} f(x) = -\infty, \qquad \lim_{x \to -1^+} f(x) = +\infty.$$
  - Ferde aszimptota ($x \to \pm\infty$): polinomosztással (mivel $(1 + x)^3 = x^3 + 3x^2 + 3x + 1$):
    $$x^4 = (x - 3)(x^3 + 3x^2 + 3x + 1) + (6x^2 + 8x + 3) \implies f(x) = x - 3 + \frac{6x^2 + 8x + 3}{(1 + x)^3}.$$
    Mivel a maradéktört $0$-hoz tart $x \to \pm\infty$ esetén, **$y = x - 3$ ferde aszimptota** mindkét irányban ($x \to \pm\infty$).
- **Első derivált:**
  $$f'(x) = \frac{4x^3(1 + x)^3 - x^4 \cdot 3(1 + x)^2}{(1 + x)^6} = \frac{x^3\bigl(4(1 + x) - 3x\bigr)}{(1 + x)^4} = \frac{x^3(x + 4)}{(1 + x)^4}.$$
  Mivel $(1 + x)^4 > 0$ minden $x \neq -1$-re, $f'$ előjelét kizárólag $x^3(x + 4)$ határozza meg. Zérushelyek:
  - $x_1 = -4$: $f'$ előjelet vált $+$-ról $-$-ra $\implies$ **lokális maximum**, $f(-4) = \frac{(-4)^4}{(-3)^3} = -\frac{256}{27} \approx -9{,}48$.
  - $x_2 = 0$: $f'$ előjelet vált $-$-ról $+$-ra $\implies$ **lokális minimum**, $f(0) = 0$.
  *(Abszolút szélsőértéke nincs, mert $\lim_{x \to \pm\infty} f(x) = \pm\infty$.)*
- **Második derivált:**
  $$f''(x) = \frac{(4x^3 + 12x^2)(1 + x)^4 - (x^4 + 4x^3) \cdot 4(1 + x)^3}{(1 + x)^8} = \frac{4x^2(x + 3)(1 + x) - 4x^3(x + 4)}{(1 + x)^5} = \frac{12x^2}{(1 + x)^5}.$$
  - $x \in (-\infty, -1)$ esetén $f''(x) < 0 \implies$ **szigorúan konkáv** $(-\infty, -1)$-en.
  - $x \in (-1, +\infty)$ esetén $f''(x) \ge 0$ (és $f''(x) = 0$ csak az egyetlen $x = 0$ pontban!) $\implies$ **szigorúan konvex** $(-1, +\infty)$-en.
  - Mivel $f''(x)$ az $x = 0$ helyen **nem vált előjelet** ($x^2 \ge 0$), a függvénynek **nincs inflexiós pontja**!

| $x$ | $(-\infty;\, -4)$ | $-4$ | $(-4;\, -1)$ | $-1$ | $(-1;\, 0)$ | $0$ | $(0;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $+$ | $0$ | $-$ | $\nexists$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $-$ | $-$ | $\nexists$ | $+$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$, $\frown$ | lok. max. $\left(-\frac{256}{27}\right)$ | $\searrow$, $\frown$ | pólus $(\mp\infty)$ | $\searrow$, $\smile$ | lok. min. $(0)$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.58, yscale=0.18,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, xstep=2, ystep=5] (-8, -20) grid (6, 15);
  \draw[axis] (-8.4, 0) -- (6.5, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -21) -- (0, 16.5) node[above] {\footnotesize $y$};
  \foreach \x in {-8, -6, -4, -2, 2, 4, 6} {
    \draw (\x, 0.7) -- (\x, -0.7) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-20, -15, -10, -5, 5, 10, 15} {
    \draw (0.15, \y) -- (-0.15, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-8.1, -20.2) rectangle (6.1, 15.2);
    \draw[dashed, black!70, thick] (-1, -20.2) -- (-1, 15.2);
    \draw[dashed, black!70, thick] (-8.1, -11.1) -- (6.1, 3.1);
    \draw[draw=blue!80!black, very thick, domain=-8.1:-1.42, samples=90]
      plot (\x, {(\x*\x*\x*\x)/((1+\x)*(1+\x)*(1+\x))});
    \draw[draw=blue!80!black, very thick, domain=-0.76:6.1, samples=100]
      plot (\x, {(\x*\x*\x*\x)/((1+\x)*(1+\x)*(1+\x))});
  \end{scope}
  \fill[red!85!black] (-4, -9.481) circle (2.5pt);
  \node[above] at (-4.3, -8.5) {\scriptsize Max $\left(-4;\, -\frac{256}{27}\right)$};
  \fill[red!85!black] (0, 0) circle (2.5pt);
  \node[below right] at (0.2, -0.5) {\scriptsize Min $(0;\, 0)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) $f(x) = \dfrac{e^x}{1 + x}$

- **Értelmezési tartomány:** $D_f = \mathbb{R} \setminus \{-1\}$.
- **Paritás, periodicitás:** Sem páros, sem páratlan, nem periodikus.
- **Tengelymetszetek:** $y$-tengely: $(0;\, 1)$; $x$-tengelymetszet nincs ($e^x > 0$ minden $x$-re).
- **Határértékek, aszimptoták:**
  - Függőleges aszimptota: **$x = -1$**, hiszen $e^{-1} > 0$, így:
    $$\lim_{x \to -1^-} \frac{e^x}{1 + x} = -\infty, \qquad \lim_{x \to -1^+} \frac{e^x}{1 + x} = +\infty.$$
  - $x \to -\infty$: $e^x \to 0^+$ és $1 + x \to -\infty$, így $\displaystyle\lim_{x \to -\infty} \frac{e^x}{1 + x} = 0$ (alulról, mert $f(x) < 0$ ha $x < -1$). Tehát **$y = 0$ vízszintes aszimptota** ($x \to -\infty$).
  - $x \to +\infty$: L'Hospital-szabállyal $\displaystyle\lim_{x \to +\infty} \frac{e^x}{1 + x} = \lim_{x \to +\infty} \frac{e^x}{1} = +\infty$, és $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \frac{e^x}{x^2 + x} = +\infty$, így $+\infty$-ben nincs aszimptota.
- **Első derivált:**
  $$f'(x) = \frac{e^x(1 + x) - e^x \cdot 1}{(1 + x)^2} = \frac{x e^x}{(1 + x)^2}.$$
  Mivel $e^x > 0$ és $(1 + x)^2 > 0$ ($x \neq -1$), $f'$ előjele megegyezik $x$ előjelével. Egyetlen zérushely: $x = 0$, ahol $f'$ előjelet vált $-$-ról $+$-ra $\implies$ **lokális minimum** $(0;\, 1)$. *(Abszolút szélsőértéke nincs.)*
- **Második derivált:**
  $$f''(x) = \frac{(x + 1)e^x (1 + x)^2 - x e^x \cdot 2(1 + x)}{(1 + x)^4} = \frac{\bigl((1 + x)^2 - 2x\bigr)e^x}{(1 + x)^3} = \frac{(x^2 + 1)e^x}{(1 + x)^3}.$$
  Mivel $(x^2 + 1)e^x > 0$ minden $x$-re, $f''$ előjele megegyezik $(1 + x)$ előjelével:
  - $x \in (-\infty, -1)$ esetén $f''(x) < 0$ (**szigorúan konkáv**),
  - $x \in (-1, +\infty)$ esetén $f''(x) > 0$ (**szigorúan konvex**).
  **Nincs inflexiós pont** (hiszen $-1 \notin D_f$).

| $x$ | $(-\infty;\, -1)$ | $-1$ | $(-1;\, 0)$ | $0$ | $(0;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $-$ | $\nexists$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $\nexists$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\searrow$, $\frown$ | pólus $(\mp\infty)$ | $\searrow$, $\smile$ | lok. min. $(1)$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.85, yscale=0.55,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-5, -4) grid (3.5, 6);
  \draw[axis] (-5.3, 0) -- (3.8, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -4.3) -- (0, 6.4) node[above] {\footnotesize $y$};
  \foreach \x in {-5, -4, -3, -2, -1, 1, 2, 3} {
    \draw (\x, 0.12) -- (\x, -0.12) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-4, -2, 2, 4, 6} {
    \draw (0.09, \y) -- (-0.09, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-5.1, -4.1) rectangle (3.5, 6.1);
    \draw[dashed, black!70, thick] (-1, -4.1) -- (-1, 6.1);
    \draw[draw=blue!80!black, very thick, domain=-5.1:-1.07, samples=90]
      plot (\x, {exp(\x)/(1+\x)});
    \draw[draw=blue!80!black, very thick, domain=-0.94:3.3, samples=100]
      plot (\x, {exp(\x)/(1+\x)});
  \end{scope}
  \fill[red!85!black] (0, 1) circle (2.5pt) node[below right] {\scriptsize Min $(0;\, 1)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — az $x - \log x \ge 1$ és $\frac{e^x}{1 + x} \ge 1$ nevezetes egyenlőtlenségek.**
A 192a) vizsgálat mellékterméke az $\forall x > 0$-ra érvényes $\log x \le x - 1$ alapegyenlőtlenség (egyenlőség csak $x = 1$-re), a 192c) pedig igazolja, hogy minden $x > -1$-re $e^x \ge 1 + x$ (hiszen $f(x) = \frac{e^x}{1 + x} \ge f(0) = 1$, egyenlőség csak $x = 0$-ra)! A 192b) pedig remek példája annak, hogy $f''(x_0) = 0$ önmagában **nem** elegendő inflexióhoz: itt $x = 0$-ban $f''(0) = 0$, mégis lokális minimum és szigorú konvexitás van.
:::

---

## 193. feladat

Bizonyítsuk be az előadáson kimondott, de nem bizonyított Cauchy-féle maradéktagos Taylor formulát, azaz mutassuk meg, hogy ha $f$, $(n+1)$-szer differenciálható az $[a, x]$-en, akkor $\exists d \in (a, x)$, hogy
$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k + \frac{f^{(n+1)}(d)}{n!} (x - d)^n (x - a).$$

**Megoldás.**

Rögzítsük az $a < x$ végpontokat (a bizonyítás szó szerint ugyanígy működik $x < a$ esetén is az $[x, a]$ intervallumon), és tekintsük az $F : [a, x] \to \mathbb{R}$ segédfüggvényt a $t \in [a, x]$ változó függvényében:
$$F(t) = f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!} (x - t)^k.$$

1. **A Lagrange-féle középértéktétel feltételeinek ellenőrzése $F$-re:**
   Mivel $f$ az $[a, x]$ intervallumon $(n + 1)$-szer differenciálható, az $f, f', \dots, f^{(n)}$ függvények mind differenciálhatók (így folytonosak is) az $[a, x]$ zárt intervallumon. Mivel $(x - t)^k$ polinom, $F$ folytonos az $[a, x]$ zárt intervallumon és differenciálható az $(a, x)$ nyílt intervallumon.

2. **$F$ végpontbeli értékei:**
   - $t = x$ helyen a $k \ge 1$ tagokban $(x - x)^k = 0$, csak a $k = 0$ tag marad meg:
     $$F(x) = f(x) - f(x) = 0.$$
   - $t = a$ helyen éppen a $n$-edfokú Taylor-maradéktagot kapjuk:
     $$F(a) = f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k = R_n(x).$$

3. **$F'(t)$ kiszámítása (teleszkopikus összeg):**
   Deriváljuk $F(t)$-t a $t$ változó szerint a szorzatszabállyal ($k = 0$-ra a $(x - t)^0 = 1$ tényező deriváltja $0$):
   $$\begin{aligned}
   F'(t) &= -\frac{d}{dt}\left(\sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!} (x - t)^k\right) \\
         &= -f'(t) - \sum_{k=1}^{n} \left(\frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{k!} \cdot k(x - t)^{k-1}\right) \\
         &= -\sum_{k=0}^{n} \frac{f^{(k+1)}(t)}{k!}(x - t)^k + \sum_{k=1}^{n} \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k-1}.
   \end{aligned}$$
   A második összegben vezessük be az $m = k - 1$ indexet ($m = 0, 1, \dots, n - 1$):
   $$F'(t) = -\sum_{k=0}^{n} \frac{f^{(k+1)}(t)}{k!}(x - t)^k + \sum_{m=0}^{n-1} \frac{f^{(m+1)}(t)}{m!}(x - t)^m = -\frac{f^{(n+1)}(t)}{n!}(x - t)^n.$$
   Minden $0 \le k \le n - 1$ tag pontosan kiejti egymást, csak a $k = n$ tag marad meg!

4. **A Lagrange-féle középértéktétel alkalmazása:**
   A Lagrange-tétel értelmében létezik olyan $d \in (a, x)$, amelyre
   $$\frac{F(x) - F(a)}{x - a} = F'(d).$$
   Helyettesítsük be $F(x) = 0$-t, $F(a) = R_n(x)$-et és $F'(d)$-t:
   $$\frac{0 - R_n(x)}{x - a} = -\frac{f^{(n+1)}(d)}{n!}(x - d)^n.$$
   Mindkét oldalt $-(x - a)$-val megszorozva kapjuk a Cauchy-féle maradéktagot:
   $$R_n(x) = \frac{f^{(n+1)}(d)}{n!}(x - d)^n (x - a),$$
   vagyis
   $$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k + \frac{f^{(n+1)}(d)}{n!} (x - d)^n (x - a). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az egységes Schlömilch-maradéktag.**
Ha a fenti $F(t)$ függvényre nem a Lagrange-tételt, hanem a Cauchy-féle középértéktételt alkalmazzuk a $g(t) = (x - t)^p$ ($p \in \mathbb{N}^+$) segédfüggvénnyel, akkor az általános **Schlömilch-maradéktagot** kapjuk:
$$R_n(x) = \frac{f^{(n+1)}(d)}{n! \, p} (x - d)^{n + 1 - p} (x - a)^p.$$
Ebből $p = n + 1$ esetén a **Lagrange-féle**, $p = 1$ esetén pedig éppen a **Cauchy-féle maradéktag** adódik! A Cauchy-maradéktag különösen hasznos például $(1 + x)^\alpha$ binomiális sorának konvergenciabizonyításánál a $(-1, 0)$ tartományon, ahol a Lagrange-maradéktag becslése nem elegendő.
:::

---

## 194. feladat

Adjuk meg az $f(x) = \log(1 + x)$, $a = 0$ pont körüli $9$-edfokú Taylor polinomját és a Lagrange maradéktag segítségével adjunk becslést arra, hogy mekkora hibát követünk el akkor, ha a $[0, 1]$ intervallumon a Taylor polinommal közelítjük $f$-et.

**Megoldás.**

**A $9$-edfokú Taylor-polinom:**
$$T_9(x) = \mathbf{x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \frac{x^6}{6} + \frac{x^7}{7} - \frac{x^8}{8} + \frac{x^9}{9}},$$
**a hiba felső becslése a $[0, 1]$ intervallumon:**
$$\mathbf{\bigl|\log(1 + x) - T_9(x)\bigr| \le \frac{1}{10} = 0{,}1} \qquad (\forall x \in [0, 1]).$$

*Levezetés:*

1. **A magasabb rendű deriváltak kiszámítása:**
   Az $f(x) = \log(1 + x)$ függvény a $(-1, +\infty)$ intervallumon végtelenszer differenciálható:
   - $f(x) = \log(1 + x) \implies f(0) = 0$,
   - $f'(x) = (1 + x)^{-1} \implies f'(0) = 1$,
   - $f''(x) = -(1 + x)^{-2} \implies f''(0) = -1$,
   - $f'''(x) = 2(1 + x)^{-3} \implies f'''(0) = 2!$,
   - Teljes indukcióval minden $k \ge 1$ egészre:
     $$f^{(k)}(x) = (-1)^{k-1} (k - 1)! \, (1 + x)^{-k}, \qquad f^{(k)}(0) = (-1)^{k-1} (k - 1)!.$$
   *(Indukciós lépés: deriválva $(-1)^{k-1}(k-1)!(-k)(1+x)^{-(k+1)} = (-1)^k k!(1+x)^{-(k+1)}$.)*

2. **A $9$-edfokú Taylor-polinom felírása ($a = 0$):**
   Mivel $\frac{f^{(k)}(0)}{k!} = \frac{(-1)^{k-1}(k - 1)!}{k!} = \frac{(-1)^{k-1}}{k}$ ($k \ge 1$), ezért:
   $$T_9(x) = \sum_{k=1}^{9} \frac{(-1)^{k-1}}{k} x^k = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \frac{x^6}{6} + \frac{x^7}{7} - \frac{x^8}{8} + \frac{x^9}{9}.$$

3. **Hibabecslés a Lagrange-maradéktaggal a $[0, 1]$ intervallumon:**
   - $x = 0$ esetén $f(0) - T_9(0) = 0$.
   - Tetszőleges $x \in (0, 1]$ esetén a Lagrange-maradéktagos Taylor-formula szerint létezik olyan $\xi \in (0, x) \subset (0, 1)$, amelyre:
     $$R_9(x) = f(x) - T_9(x) = \frac{f^{(10)}(\xi)}{10!} x^{10} = \frac{(-1)^9 \cdot 9! \, (1 + \xi)^{-10}}{10!} x^{10} = -\frac{x^{10}}{10 (1 + \xi)^{10}}.$$
   Mivel $0 < x \le 1$ és $\xi > 0$, fennállnak az $x^{10} \le 1$ és $(1 + \xi)^{10} > 1$ egyenlőtlenségek, tehát:
   $$|R_9(x)| = \frac{x^{10}}{10 (1 + \xi)^{10}} < \frac{x^{10}}{10} \le \frac{1}{10} = 0{,}1.$$
   Következésképpen minden $x \in [0, 1]$-re a közelítési hiba **legfeljebb $\dfrac{1}{10}$** (sőt $x > 0$-ra szigorúan kisebb $\frac{1}{10}$-nél, és előjeléből az is látszik, hogy $T_9(x)$ minden $x \in (0, 1]$-ben felülről becsüli $\log(1 + x)$-et).

::: elmelet
**Elméleti háttér — az alternáló sor és a Lagrange-becslés összevetése.**
Mivel $\log(1 + x) = \sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} x^k$ ($x \in [0, 1]$) Leibniz-típusú alternáló sor, az első elhagyott tag nagysága éppen $\frac{x^{10}}{10} \le \frac{1}{10}$, pontosan egyezve a Lagrange-becsléssel! A valódi maximális hiba $x = 1$-ben $|T_9(1) - \log 2| \approx |0{,}7456 - 0{,}6931| \approx 0{,}0525 < 0{,}1$.
:::

---

## 195. feladat

Mutassuk meg, hogy a $\sin(x + \delta)$ és $\sin(x) + \delta \cos x$ közötti eltérés nem nagyobb, mint $\delta^2 / 2$.

**Megoldás.**

Azt kell igazolnunk, hogy minden $x, \delta \in \mathbb{R}$ valós számra:
$$\bigl|\sin(x + \delta) - (\sin x + \delta \cos x)\bigr| \le \frac{\delta^2}{2}.$$

*Bizonyítás (a Lagrange-féle maradéktagos Taylor-formulával):*
- Ha $\delta = 0$, akkor mindkét oldal $0$, az egyenlőtlenség triviálisan teljesül.
- Ha $\delta \neq 0$, alkalmazzuk a $n = 1$-es rendű, Lagrange-maradéktagos Taylor-formulát a $f(t) = \sin t$ (mindenütt végtelenszer differenciálható) függvényre az $a = x$ pont körül, a $t = x + \delta$ helyen!
  Mivel $f'(t) = \cos t$ és $f''(t) = -\sin t$, létezik olyan $\xi$ az $x$ és $x + \delta$ közötti nyílt intervallumban, amelyre:
  $$f(x + \delta) = f(x) + f'(x)\,\delta + \frac{f''(\xi)}{2!}\,\delta^2,$$
  azaz
  $$\sin(x + \delta) = \sin x + \delta \cos x - \frac{\sin \xi}{2}\,\delta^2.$$
  Rendezzük át és vegyük mindkét oldal abszolút értékét:
  $$\bigl|\sin(x + \delta) - (\sin x + \delta \cos x)\bigr| = \left|-\frac{\sin \xi}{2}\,\delta^2\right| = \frac{|\sin \xi|}{2}\,\delta^2.$$
  Mivel $|\sin \xi| \le 1$ minden $\xi \in \mathbb{R}$-re, azonnal adódik:
  $$\bigl|\sin(x + \delta) - (\sin x + \delta \cos x)\bigr| \le \frac{\delta^2}{2}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az érintőegyenes közelítési hibája.**
Az $y = f(x) + \delta f'(x)$ kifejezés éppen az $f$ függvény $x$ pontbeli érintőegyenesének (elsőfokú Taylor-polinomjának) az értéke az $x + \delta$ helyen. A Lagrange-maradéktag szerint egy kétszer differenciálható függvénynél a lineáris közelítés hibája mindig legfeljebb $\frac{M_2}{2}\delta^2$, ahol $M_2 = \sup |f''|$; a szinuszfüggvénynél $|(-\sin\xi)| \le 1$, innen a $\frac{\delta^2}{2}$ egyetemes korlát!
:::

---

## 196*. feladat

Legyenek $f$ és $g$ az $x_0 \in \mathbb{R}$ pont egy környezetében $(n+1)$-szer folytonosan differenciálható függvények, és jelölje $T_{n, f}(x)$, illetve $T_{n, g}(x)$ az $f$, illetve $g$ függvény $x_0$ pont körüli $n$-edfokú Taylor-polinomját. Ekkor az $h(x) = f(x) g(x)$ szorzatfüggvény $x_0$ körüli $n$-edfokú Taylor-polinomja, $T_{n, fg}(x)$ megegyezik azzal a polinommal, amelyet úgy kapunk, hogy a $T_{n, f}(x) \cdot T_{n, g}(x)$ szorzatból elhagyjuk az $(x - x_0)$ szerinti $n$-ediknél magasabb fokú tagokat.

**Megoldás.**

Mutassunk két rövid, teljes értékű bizonyítást!

### 1. bizonyítás (közvetlen együttható-összehasonlítás a Leibniz-szabállyal)

Írjuk fel a két Taylor-polinomot a definíció szerint:
$$T_{n, f}(x) = \sum_{j=0}^{n} \frac{f^{(j)}(x_0)}{j!}(x - x_0)^j, \qquad T_{n, g}(x) = \sum_{\ell=0}^{n} \frac{g^{(\ell)}(x_0)}{\ell!}(x - x_0)^\ell.$$

Szorozzuk össze a két polinomot, és gyűjtsük össze az $(x - x_0)^k$ tagokat! Egy tetszőleges $0 \le k \le n$ kitevő esetén az $(x - x_0)^k$ együtthatója a $T_{n, f}(x) \cdot T_{n, g}(x)$ szorzatban a $j + \ell = k$ ($0 \le j \le k$) indexpárokból származik:
$$c_k = \sum_{j=0}^{k} \frac{f^{(j)}(x_0)}{j!} \cdot \frac{g^{(k - j)}(x_0)}{(k - j)!} = \frac{1}{k!} \sum_{j=0}^{k} \frac{k!}{j!\,(k - j)!} f^{(j)}(x_0)\, g^{(k - j)}(x_0) = \frac{1}{k!} \sum_{j=0}^{k} \binom{k}{j} f^{(j)}(x_0)\, g^{(k - j)}(x_0).$$

A **Leibniz-szabály** szerint a $h = fg$ szorzatfüggvény $k$-adik deriváltja az $x_0$ pontban pontosan:
$$h^{(k)}(x_0) = (fg)^{(k)}(x_0) = \sum_{j=0}^{k} \binom{k}{j} f^{(j)}(x_0)\, g^{(k - j)}(x_0).$$

Következésképpen minden $0 \le k \le n$-re
$$c_k = \frac{h^{(k)}(x_0)}{k!},$$
ami pontosan az $(x - x_0)^k$ együtthatója a $T_{n, fg}(x)$ polinomban! Tehát a $T_{n, f}(x) \cdot T_{n, g}(x)$ szorzatból a $n$-nél magasabb fokú $(x - x_0)^m$ ($m > n$) tagokat elhagyva pontosan $T_{n, fg}(x)$-et kapjuk. $\blacksquare$

### 2. bizonyítás (Peano-maradéktaggal és a Taylor-polinom egyértelműségével)

A Peano-maradéktagos Taylor-formula szerint $x \to x_0$ esetén:
$$f(x) = T_{n, f}(x) + r_f(x), \qquad g(x) = T_{n, g}(x) + r_g(x),$$
ahol $\displaystyle\lim_{x \to x_0} \frac{r_f(x)}{(x - x_0)^n} = \lim_{x \to x_0} \frac{r_g(x)}{(x - x_0)^n} = 0$.

Jelölje $P_n(x)$ a $T_{n, f}(x) \cdot T_{n, g}(x)$ szorzat $n$-ig csonkolt részét, $Q(x)$ pedig a $n$-nél magasabb fokú tagok összegét, azaz $T_{n, f}(x) T_{n, g}(x) = P_n(x) + Q(x)$, ahol $\deg P_n \le n$ és $\lim_{x \to x_0} \frac{Q(x)}{(x - x_0)^n} = 0$ (mert $Q$ minden tagja osztható $(x - x_0)^{n+1}$-nel). Ekkor:
$$h(x) = f(x) g(x) = P_n(x) + \underbrace{Q(x) + T_{n, f}(x)\, r_g(x) + T_{n, g}(x)\, r_f(x) + r_f(x)\, r_g(x)}_{R(x)}.$$
Mivel $T_{n, f}(x) \to f(x_0)$, $T_{n, g}(x) \to g(x_0)$ és $r_f(x) \to 0$, ezért $x \to x_0$ esetén
$$\frac{R(x)}{(x - x_0)^n} = \frac{Q(x)}{(x - x_0)^n} + T_{n, f}(x)\frac{r_g(x)}{(x - x_0)^n} + T_{n, g}(x)\frac{r_f(x)}{(x - x_0)^n} + r_f(x)\frac{r_g(x)}{(x - x_0)^n} \longrightarrow 0.$$
A Taylor-polinom egyértelműségi tétele szerint ha egy $n$-szer differenciálható $h$ függvényre $h(x) = P_n(x) + o\bigl((x - x_0)^n\bigr)$ valamely legfeljebb $n$-edfokú $P_n$ polinommal, akkor $P_n \equiv T_{n, h}$. Tehát $T_{n, fg} = P_n$. $\blacksquare$

::: elmelet
**Elméleti háttér — algebrai műveletek Taylor-polinomokkal.**
Az 1. bizonyítás valójában gyengébb feltétellel is működik (elég $n$-szeri differenciálhatóság $x_0$-ban!), és megmutatja, hogy a Taylor-polinomok képzése gyűrűhomomorfizmus a $\mathbb{R}[x] / \bigl((x - x_0)^{n+1}\bigr)$ csonkolt polinomgyűrűbe: összegek, szorzatok, sőt (ha $g(x_0) \neq 0$) hányadosok és kompozíciók Taylor-polinomjait is kiszámíthatjuk az ismert elemi Taylor-polinomokból magasabb deriváltak kiszámítása nélkül!
:::

---

## 197. feladat

Határozzuk meg az $f(x) = e^x \sin x$ függvény $4$-edfokú Taylor-polinomját az $x_0 = 0$ pont körül!

**Megoldás.**

**A $4$-edfokú Taylor-polinom ($x_0 = 0$ körül):**
$$T_4(x) = \mathbf{x + x^2 + \frac{1}{3} x^3}.$$
*(Figyelem: az $x^4$-es együttható pontosan $0$!)*

*Levezetés (a 196*. feladat tétele segítségével):*
Írjuk fel $e^x$ és $\sin x$ $4$-edfokú Taylor-polinomjait a $0$ körül:
$$T_{4, e^x}(x) = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24},$$
$$T_{4, \sin x}(x) = x - \frac{x^3}{3!} = x - \frac{x^3}{6}.$$

Szorozzuk össze a két polinomot, és hagyjuk el a $4$-nél magasabb fokú tagokat:
$$\begin{aligned}
T_{4, f}(x) &= \left[\left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24}\right)\left(x - \frac{x^3}{6}\right)\right]_{\le 4} \\
&= \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6}\right) x - (1 + x)\frac{x^3}{6} \\
&= \left(x + x^2 + \frac{1}{2}x^3 + \frac{1}{6}x^4\right) - \left(\frac{1}{6}x^3 + \frac{1}{6}x^4\right) \\
&= x + x^2 + \left(\frac{1}{2} - \frac{1}{6}\right)x^3 + \left(\frac{1}{6} - \frac{1}{6}\right)x^4 \\
&= x + x^2 + \frac{1}{3}x^3.
\end{aligned}$$

*Ellenőrzés közvetlen deriválással:*
- $f(x) = e^x \sin x \implies f(0) = 0$,
- $f'(x) = e^x(\sin x + \cos x) \implies f'(0) = 1$,
- $f''(x) = 2e^x \cos x \implies f''(0) = 2$,
- $f'''(x) = 2e^x(\cos x - \sin x) \implies f'''(0) = 2$,
- $f^{(4)}(x) = -4e^x \sin x \implies f^{(4)}(0) = 0$.
Így $T_4(x) = 0 + 1 \cdot x + \frac{2}{2!}x^2 + \frac{2}{3!}x^3 + \frac{0}{4!}x^4 = x + x^2 + \frac{1}{3}x^3$ ✓.

::: elmelet
**Elméleti háttér — miért tűnik el az $x^4$ tag?**
Komplex alakban $e^x \sin x = \operatorname{Im}\bigl(e^{(1+i)x}\bigr) = \sum_{k=0}^\infty \frac{\operatorname{Im}((1+i)^k)}{k!} x^k$. Mivel $(1 + i)^4 = (2i)^2 = -4 \in \mathbb{R}$ tisztán valós, a képzetes része $0$ — általánosan minden $4m$-edik hatvány ($x^4, x^8, x^{12}, \dots$) együtthatója $0$!
:::

---

## 198. feladat

Írjuk fel az $f(x) = \ln\!\left(\sqrt{1 + x^2}\right)$ függvény $6$-odfokú Taylor-polinomját az $x_0 = 0$ pont körül!

**Megoldás.**

**A $6$-odfokú Taylor-polinom ($x_0 = 0$ körül):**
$$T_6(x) = \mathbf{\frac{1}{2} x^2 - \frac{1}{4} x^4 + \frac{1}{6} x^6}.$$

*Levezetés:*
1. **Logaritmus-azonosság alkalmazása:**
   Mivel $1 + x^2 \ge 1 > 0$ minden $x \in \mathbb{R}$-re:
   $$f(x) = \ln\!\left((1 + x^2)^{1/2}\right) = \frac{1}{2} \ln(1 + x^2).$$

2. **Behelyettesítés a $\ln(1 + u)$ Maclaurin-polinomjába:**
   Ismert, hogy $u \to 0$ esetén a $\ln(1 + u)$ függvény $3$-adfokú Taylor-polinomja Peano-maradéktaggal:
   $$\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3} + o(u^3).$$
   Helyettesítsük be $u = x^2$-et ($x \to 0 \implies u = x^2 \to 0$, és $o(u^3) = o(x^6)$):
   $$\ln(1 + x^2) = x^2 - \frac{x^4}{2} + \frac{x^6}{3} + o(x^6).$$
   Szorozva $\frac{1}{2}$-del:
   $$f(x) = \frac{1}{2}\ln(1 + x^2) = \frac{1}{2}x^2 - \frac{1}{4}x^4 + \frac{1}{6}x^6 + o(x^6).$$

3. **A Taylor-polinom egyértelműsége alapján:**
   Mivel a kapott polinom legfeljebb $6$-odfokú és a maradék $o(x^6)$, ez pontosan az $f$ függvény $0$ körüli $6$-odfokú Taylor-polinomja:
   $$T_6(x) = \frac{1}{2}x^2 - \frac{1}{4}x^4 + \frac{1}{6}x^6.$$

*(Megjegyzés: $f$ páros függvény, ezért minden páratlan hatvány együtthatója $0$. Ellenőrzés $f'(x) = \frac{x}{1 + x^2} = x(1 - x^2 + x^4 - \dots) = x - x^3 + x^5 + o(x^5)$ integrálásával is pontosan $\frac{x^2}{2} - \frac{x^4}{4} + \frac{x^6}{6}$-ot ad ✓.)*

::: elmelet
**Elméleti háttér — helyettesítés és a Taylor-polinom egyértelműsége.**
Közvetlenül hatodrendű deriváltat számolni az $\ln(\sqrt{1 + x^2})$ függvényre nagyon hosszadalmas lenne. Ehelyett az algebrai egyszerűsítés ($\frac{1}{2}\ln(1 + x^2)$) és az ismert $\ln(1 + u)$ sorfejtésbe való $u = x^2$ helyettesítés a Peano-maradéktaggal együtt három sorban, hibamentesen megadja a pontos Taylor-polinomot.
:::

---

## 199. feladat

Határozzuk meg az $f(x) = \tan x$ függvény $5$-ödfokú Taylor-polinomját az $x_0 = 0$ pont körül!

**Megoldás.**

**Az $5$-ödfokú Taylor-polinom ($x_0 = 0$ körül):**
$$T_5(x) = \mathbf{x + \frac{1}{3} x^3 + \frac{2}{15} x^5}.$$

*Levezetés:*

**1. módszer (a 196*. feladat tételével, a $\sin x = \tan x \cdot \cos x$ azonosságból):**
Mivel $\tan x$ páratlan függvény ($\tan(-x) = -\tan x$), minden páros kitevőjű tag együtthatója $0$, tehát az $5$-ödfokú Taylor-polinom alakja:
$$T_5(x) = a_1 x + a_3 x^3 + a_5 x^5.$$
A $\sin x = \tan x \cdot \cos x$ azonosságra alkalmazva a 196*. feladat tételét ($x_0 = 0$, $n = 5$), a
$$T_{5, \tan x}(x) \cdot T_{5, \cos x}(x) = (a_1 x + a_3 x^3 + a_5 x^5)\left(1 - \frac{x^2}{2} + \frac{x^4}{24}\right)$$
szorzat $5$-ödfokig csonkolt részének meg kell egyeznie a $T_{5, \sin x}(x) = x - \frac{x^3}{6} + \frac{x^5}{120}$ polinommal! Hasonlítsuk össze az együtthatókat:
- **$x^1$:** $a_1 = 1$.
- **$x^3$:** $a_3 - \frac{a_1}{2} = -\frac{1}{6} \implies a_3 = \frac{1}{2} - \frac{1}{6} = \frac{1}{3}$.
- **$x^5$:** $a_5 - \frac{a_3}{2} + \frac{a_1}{24} = \frac{1}{120} \implies a_5 = \frac{1}{120} + \frac{1}{6} - \frac{1}{24} = \frac{1 + 20 - 5}{120} = \frac{16}{120} = \frac{2}{15}$.

Tehát:
$$T_5(x) = x + \frac{1}{3}x^3 + \frac{2}{15}x^5.$$

**2. módszer (közvetlen deriválással, a $t = \tan x$ jelöléssel és $t' = 1 + t^2$ szabállyal):**
Mivel $f(x) = t$ esetén $t(0) = 0$ és $t' = 1 + t^2$:
- $f(x) = t \implies f(0) = 0$,
- $f'(x) = 1 + t^2 \implies f'(0) = 1$,
- $f''(x) = 2t(1 + t^2) = 2t + 2t^3 \implies f''(0) = 0$,
- $f'''(x) = (2 + 6t^2)(1 + t^2) = 2 + 8t^2 + 6t^4 \implies f'''(0) = 2$,
- $f^{(4)}(x) = (16t + 24t^3)(1 + t^2) = 16t + 40t^3 + 24t^5 \implies f^{(4)}(0) = 0$,
- $f^{(5)}(x) = (16 + 120t^2 + 120t^4)(1 + t^2) \implies f^{(5)}(0) = 16$.

Behelyettesítve a Taylor-formulába:
$$T_5(x) = x + \frac{2}{3!}x^3 + \frac{16}{5!}x^5 = x + \frac{2}{6}x^3 + \frac{16}{120}x^5 = x + \frac{1}{3}x^3 + \frac{2}{15}x^5. \quad \checkmark$$

::: elmelet
**Elméleti háttér — polinomok osztása és a $\tan x$ sorfejtése.**
A $\sin x = \tan x \cdot \cos x$ módszer (együttható-összehasonlítás csonkolt polinomokkal) lényegében formális hatványsorosztás, amely elkerüli a magasabb rendű hányadosderiváltakat. A 2. módszerben pedig a $t' = 1 + t^2$ autonóm differenciálegyenlet miatt $f^{(k)}(x)$ mindig $t = \tan x$ polinomja marad, így $f^{(k)}(0)$ egyszerűen a konstans tag!
:::

---

## 200. feladat

Cukor vízben oldódása során az oldódás sebessége arányos a még fel nem oldódott cukor mennyiségével. Ha eredetileg $50\text{ kg}$ cukor volt az oldatban és öt óra elteltével $20\text{ kg}$ fel nem oldódott cukor maradt, akkor mennyi időt kell még várni hogy a cukor $90\%$-a feloldódjon.

**Megoldás.**

**Még $\mathbf{\dfrac{10\ln 2}{\ln(5/2)} \approx 7{,}56\text{ órát}}$ (kb. $7\text{ óra } 34\text{ percet}$) kell várni** (az indulástól számítva összesen $\frac{5\ln 10}{\ln(5/2)} \approx 12{,}56$ óra telik el).

*Levezetés:*
Jelölje $y(t) > 0$ a $t \ge 0$ óra elteltével még fel nem oldódott cukor mennyiségét kilogrammban!

1. **A differenciálegyenlet és általános megoldása:**
   Az oldódás sebessége ($-y'(t)$) arányos a még fel nem oldódott mennyiséggel, tehát létezik olyan $k > 0$ arányossági tényező, amelyre:
   $$y'(t) = -k\, y(t).$$
   A változók szétválasztásával (vagy az $(e^{kt} y(t))' = 0$ átírással):
   $$\frac{y'(t)}{y(t)} = -k \implies \ln y(t) = -kt + C \implies y(t) = y_0\, e^{-kt},$$
   ahol a kezdeti feltételből $y_0 = y(0) = 50\text{ kg}$, tehát:
   $$y(t) = 50\, e^{-kt}.$$

2. **A $k$ állandó meghatározása:**
   A $t = 5$ órai adat szerint $y(5) = 20\text{ kg}$:
   $$50\, e^{-5k} = 20 \iff e^{-5k} = \frac{2}{5} \iff 5k = \ln\frac{5}{2} \iff k = \frac{1}{5}\ln\frac{5}{2}.$$

3. **A $90\%$-os feloldódás időpontja:**
   Ha a cukor $90\%$-a feloldódott, akkor $10\%$-a maradt feloldatlanul, vagyis $y(T) = 0{,}1 \cdot 50 = 5\text{ kg}$:
   $$50\, e^{-kT} = 5 \iff e^{-kT} = \frac{1}{10} \iff kT = \ln 10 \iff T = \frac{\ln 10}{k} = \frac{5\ln 10}{\ln(5/2)} \approx 12{,}565\text{ óra}.$$

4. **A még hátralévő várakozási idő:**
   Mivel $5$ óra már eltelt, a kérdéses („mennyi időt kell *még* várni”) időtartam:
   $$\Delta t = T - 5 = 5\left(\frac{\ln 10}{\ln(5/2)} - 1\right) = 5 \cdot \frac{\ln 10 - \ln(5/2)}{\ln(5/2)} = 5 \cdot \frac{\ln\!\left(\frac{10}{5/2}\right)}{\ln(5/2)} = \frac{5\ln 4}{\ln(5/2)} = \frac{10\ln 2}{\ln(5/2)} \approx 7{,}565\text{ óra}$$
   (ami körülbelül **$7\text{ óra } 34\text{ perc}$**).

*(Ellenőrzés: $t = 5$-kor $20\text{ kg}$ marad; ahhoz, hogy $20\text{ kg}$-ról $5\text{ kg}$-ra csökkenjen — azaz negyedelődjön —, $e^{-k\Delta t} = \frac{1}{4}$ kell, amiből $\Delta t = \frac{\ln 4}{k} = \frac{5\ln 4}{\ln(5/2)} = \frac{10\ln 2}{\ln(5/2)}$ ✓.)*

::: elmelet
**Elméleti háttér — az exponenciális folyamat „emlékezetmentessége”.**
Az $y' = -ky$ egyenlet megoldásánál adott időtartam alatt mindig ugyanakkora *aránnyal* csökken a mennyiség, függetlenül attól, honnan indulunk. Ezért $5$ óra után $20\text{ kg}$-ról újra kiindulva a maradék idő csak a $20 \to 5$ ($1/4$-es) aránytól függ.
:::

---

## 201. feladat

Egy radioaktív anyag $30\%$-a bomlik el $15$ év alatt. Mennyi a felezési ideje?

**Megoldás.**

**A felezési idő: $\mathbf{T_{1/2} = \dfrac{15\ln 2}{\ln(10/7)} \approx 29{,}15\text{ év}}$.**

*Levezetés:*
Jelölje $m(t) > 0$ a radioaktív anyag tömegét $t \ge 0$ év elteltével, $m_0 = m(0) > 0$ pedig a kezdeti mennyiséget!

1. **A bomlási törvény:**
   A radioaktív bomlás sebessége arányos a jelen lévő mennyiséggel, tehát $m'(t) = -\lambda\, m(t)$ ($\lambda > 0$), amelynek megoldása a kezdeti feltétellel:
   $$m(t) = m_0\, e^{-\lambda t}.$$

2. **A $\lambda$ bomlási állandó meghatározása:**
   $15$ év alatt az anyag $30\%$-a bomlik el, így **$70\%$-a marad meg**, azaz $m(15) = 0{,}7\, m_0 = \frac{7}{10} m_0$:
   $$m_0\, e^{-15\lambda} = \frac{7}{10} m_0 \iff e^{-15\lambda} = \frac{7}{10} \iff 15\lambda = \ln\frac{10}{7} \iff \lambda = \frac{1}{15}\ln\frac{10}{7}.$$

3. **A felezési idő ($T_{1/2}$) kiszámítása:**
   A felezési idő az a $T_{1/2} > 0$ időtartam, amely alatt a mennyiség a felére csökken, azaz $m(T_{1/2}) = \frac{1}{2} m_0$:
   $$m_0\, e^{-\lambda T_{1/2}} = \frac{1}{2} m_0 \iff e^{-\lambda T_{1/2}} = \frac{1}{2} \iff \lambda T_{1/2} = \ln 2.$$
   Behelyettesítve $\lambda$ értékét:
   $$T_{1/2} = \frac{\ln 2}{\lambda} = \frac{15\ln 2}{\ln(10/7)} \approx \frac{15 \cdot 0{,}69315}{0{,}35667} \approx 29{,}15\text{ év}.$$

::: elmelet
**Elméleti háttér — az $y' = -\lambda y$ egyenlet és a felezési idő.**
A felezési idő kizárólag a bomlási állandótól függ ($T_{1/2} = \frac{\ln 2}{\lambda}$), független a kezdeti $m_0$ tömegtől. A feladatban tipikus hiba a „$30\%$-a bomlik el” megfogalmazást $0{,}3$-mal való szorzásnak venni — a függvényben mindig a *megmaradó* hányad ($1 - 0{,}3 = 0{,}7$) szerepel!
:::

---

## 202. feladat

Az újszülöttek testsúlynövekedési sebessége kezdetben arányos a súlyukkal. Ha egy újszülött $4\text{ kg}$ súllyal születik és két hét múlva $4{,}4$ kilogrammot nyom, akkor mennyi volt a súlya öt nappal a születése után?

**Megoldás.**

**Az újszülött súlya öt nappal a születése után: $\mathbf{4 \cdot (1{,}1)^{5/14} = 4\sqrt[14]{(1{,}1)^5} \approx 4{,}14\text{ kg}}$** (pontosabban $\approx 4{,}1385\text{ kg}$).

*Levezetés:*
Mérjük a $t \ge 0$ időt **napokban**, és jelölje $m(t) > 0$ az újszülött testsúlyát kilogrammban a születés utáni $t$-edik napon!

1. **A differenciálegyenlet megoldása:**
   A növekedési sebesség arányos a pillanatnyi súllyal, tehát létezik $k > 0$, amelyre:
   $$m'(t) = k\, m(t) \implies m(t) = m_0\, e^{kt}.$$
   A kezdeti feltétel $m(0) = 4\text{ kg}$, így:
   $$m(t) = 4\, e^{kt}.$$

2. **A növekedési állandó meghatározása:**
   Két hét $= 14$ nap elteltével $m(14) = 4{,}4\text{ kg}$:
   $$4\, e^{14k} = 4{,}4 \iff e^{14k} = \frac{4{,}4}{4} = 1{,}1 \iff k = \frac{\ln(1{,}1)}{14} \quad\text{(vagyis } e^k = (1{,}1)^{1/14}\text{)}.$$

3. **A súly kiszámítása $t = 5$ napra:**
   $$m(5) = 4\, e^{5k} = 4 \cdot \left(e^k\right)^5 = 4 \cdot (1{,}1)^{5/14} = 4\sqrt[14]{(1{,}1)^5} \approx 4 \cdot 1{,}03463 \approx 4{,}1385\text{ kg} \approx \mathbf{4{,}14\text{ kg}}.$$

::: elmelet
**Elméleti háttér — exponenciális növekedés vs. lineáris interpoláció.**
Ha lineárisan interpolálnánk ($4 + \frac{5}{14} \cdot 0{,}4 = 4{,}1429\text{ kg}$), enyhén felülbecsülnénk a valódi súlyt! Miért? Mert az $m(t) = 4 e^{kt}$ függvény szigorúan **konvex** ($m''(t) = 4k^2 e^{kt} > 0$), így a húrja (a lineáris interpoláció) minden közbenső pontban a függvény görbéje fölött halad ($4{,}1385 < 4{,}1429$).
:::
