# Analízis 1 – 2. ZH (2026) – megoldások

### B. Sc. I. Mat. Analízis 1 · Második ZH (2026/27-I. félév)

Alapfogalmak és tételek a feladatsorhoz:

- **Deriválás definícióval és szabályokkal:** differenciahányados határértéke (gyöktelenítéssel), hányados-, szorzat- és láncszabály ($\log$ a természetes alapú logaritmust jelöli).
- **Magasabb rendű deriváltak:** a Leibniz-szabály alkalmazása polinom $\cdot$ trigonometrikus függvény szorzatára, periodikus deriváltmintázat ($\sin^{(m)}(2x) = 2^m \sin(2x + m\pi/2)$).
- **Teljes függvényvizsgálat és szélsőérték-feladat:** első és második derivált, teraszpont és inflexiós pont egybeesése ($x^4 - 4x^3 + 10$), optimalizálás feltételes költségfüggvényre ($m/r = 1/3$).
- **L'Hospital-szabály és középérték-/Bolzano-tétel:** $0/0$ és $1^\infty$ határozatlan alakok, $\operatorname{tg}(x) = x$ gyökeinek létezése, egyértelműsége és aszimptotikus viselkedése.

---

## 1. feladat

Számítsuk ki a derivált definíciójának segítségével az $f(x) = \sqrt{2x + 1}$ függvény deriváltját az $a = 4$ pontban!

**Megoldás.**

**A derivált értéke: $\mathbf{f'(4) = \dfrac{1}{3}}$.**

*Levezetés:*
Az $f$ függvény értelmezési tartománya $\left[-\frac{1}{2}, +\infty\right)$, így $a = 4$ belső pontja az értelmezési tartománynak, és $f(4) = \sqrt{2 \cdot 4 + 1} = \sqrt{9} = 3$.

A derivált definíciója szerint
$$f'(4) = \lim_{x \to 4} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4} \frac{\sqrt{2x + 1} - 3}{x - 4}.$$

A tört $0/0$ alakú, ezért gyöktelenítjük a számlálót a $\sqrt{2x + 1} + 3 > 0$ konjugált kifejezéssel bővítve ($x \neq 4$):
$$\frac{\sqrt{2x + 1} - 3}{x - 4} = \frac{\left(\sqrt{2x + 1} - 3\right)\left(\sqrt{2x + 1} + 3\right)}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{(2x + 1) - 9}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2(x - 4)}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2}{\sqrt{2x + 1} + 3}.$$

A kapott függvény folytonos az $x = 4$ pontban (a nevező $3 + 3 = 6 \neq 0$), ezért a határérték közvetlen behelyettesítéssel adódik:
$$f'(4) = \lim_{x \to 4} \frac{2}{\sqrt{2x + 1} + 3} = \frac{2}{\sqrt{9} + 3} = \frac{2}{6} = \frac{1}{3}.$$

*(Ellenőrzés a láncszabállyal: $f'(x) = \frac{1}{2\sqrt{2x + 1}} \cdot 2 = \frac{1}{\sqrt{2x + 1}}$, amiből $f'(4) = \frac{1}{3}$ ✓. A $h = x - 4 \to 0$ alakban ugyanígy $\frac{\sqrt{9 + 2h} - 3}{h} = \frac{2}{\sqrt{9 + 2h} + 3} \to \frac{1}{3}$.)*

::: elmelet
**Elméleti háttér — a derivált definíciója.**
Az $f$ függvény $a$ pontbeli deriváltja az
$$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
határérték, amennyiben az végesen létezik. Négyzetgyökös függvényeknél a $0/0$ határozatlan alakot az $A - B = \frac{A^2 - B^2}{A + B}$ azonossággal (gyöktelenítéssel) szüntetjük meg, hogy kiemelhessük és kiejthessük az $(x - a)$ tényezőt.
:::

---

## 2. feladat

Számítsuk ki a differenciálási szabályokat felhasználva a következő függvények deriváltjait!

a) $f(x) = \dfrac{x^3 \cdot \log x}{\cos x} + 5^x$,

b) $g(x) = \log\left(\sin(e^{3x^2})\right)$.

**Megoldás.**

*(Az Analízis 1 tananyag jelölésével $\log$ a természetes alapú, $e$-alapú logaritmust jelöli.)*

**a)** Az $f$ függvény ott értelmezett és differenciálható, ahol $x > 0$ és $\cos x \neq 0$ (vagyis $x \in (0, +\infty) \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{N}_0\right\}$).

1. **Az első tag deriválása (hányados- és szorzatszabály):**
   A számláló $u(x) = x^3 \log x$ deriváltja a szorzatszabállyal:
   $$u'(x) = 3x^2 \log x + x^3 \cdot \frac{1}{x} = 3x^2 \log x + x^2 = x^2(3\log x + 1).$$
   A nevező $v(x) = \cos x$ deriváltja $v'(x) = -\sin x$. A hányadosszabály szerint:
   $$\left(\frac{x^3 \log x}{\cos x}\right)' = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{x^2(3\log x + 1)\cos x - x^3 \log x \cdot (-\sin x)}{\cos^2 x} = \frac{x^2\bigl((3\log x + 1)\cos x + x\log x \sin x\bigr)}{\cos^2 x}.$$

2. **A második tag deriválása:**
   Mivel $5^x = e^{x\log 5}$, ezért $(5^x)' = 5^x \log 5$.

3. **Összegzés (összegszabály):**
   $$f'(x) = \mathbf{\frac{x^2\bigl((3\log x + 1)\cos x + x\log x \sin x\bigr)}{\cos^2 x} + 5^x \log 5}.$$

---

**b)** A $g$ függvény azon $x \in \mathbb{R}$ pontokban értelmezett és differenciálható, amelyekre $\sin(e^{3x^2}) > 0$.

Alkalmazzuk a **láncszabályt** kívülről befelé haladva (négy egymásba ágyazott függvény: $w \mapsto \log w$, $v \mapsto \sin v$, $u \mapsto e^u$, $x \mapsto 3x^2$):
$$\begin{aligned}
g'(x) &= \frac{1}{\sin(e^{3x^2})} \cdot \Bigl(\sin(e^{3x^2})\Bigr)' \\
&= \frac{1}{\sin(e^{3x^2})} \cdot \cos(e^{3x^2}) \cdot \left(e^{3x^2}\right)' \\
&= \frac{\cos(e^{3x^2})}{\sin(e^{3x^2})} \cdot e^{3x^2} \cdot (3x^2)' \\
&= \operatorname{ctg}\!\left(e^{3x^2}\right) \cdot e^{3x^2} \cdot 6x.
\end{aligned}$$

Tehát:
$$g'(x) = \mathbf{6x\, e^{3x^2} \operatorname{ctg}\!\left(e^{3x^2}\right)} = \mathbf{\frac{6x\, e^{3x^2} \cos(e^{3x^2})}{\sin(e^{3x^2})}}.$$

::: elmelet
**Elméleti háttér — az alapvető differenciálási szabályok.**
- *Szorzat- és hányadosszabály:* $(uv)' = u'v + uv'$, illetve $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ ($v \neq 0$).
- *Exponenciális függvény általános alappal:* $(a^x)' = a^x \log a$ ($a > 0$), hiszen $a^x = e^{x\log a}$.
- *Láncszabály többszörös kompozícióra:* $(f_1 \circ f_2 \circ \dots \circ f_m)'(x)$ a külsőtől a legbelső függvényig haladó deriváltak szorzata, minden tényezőt a belső kifejezésben kiértékelve.
:::

---

## 3. feladat

$f^{(2026)}(x) = ?$ ha $f(x) = x^2 \sin(2x)$.

**Megoldás.**

**Végeredmény:**
$$f^{(2026)}(x) = \mathbf{2^{2024}\Bigl(\bigl(4\,102\,650 - 4x^2\bigr)\sin(2x) + 8104\, x \cos(2x)\Bigr)}$$
*(vagy kibontva: $f^{(2026)}(x) = -2^{2026} x^2 \sin(2x) + 2026 \cdot 2^{2026} x \cos(2x) + 2026 \cdot 2025 \cdot 2^{2024} \sin(2x)$).*

*Levezetés:*
Alkalmazzuk a **Leibniz-szabályt** az $u(x) = x^2$ és $v(x) = \sin(2x)$ tényezők szorzatára $n = 2026$ esetén:
$$f^{(n)}(x) = (u \cdot v)^{(n)}(x) = \sum_{k=0}^{n} \binom{n}{k} u^{(k)}(x)\, v^{(n-k)}(x).$$

1. **Az $u(x) = x^2$ tényező deriváltjai:**
   $$u^{(0)}(x) = x^2, \qquad u'(x) = 2x, \qquad u''(x) = 2, \qquad u^{(k)}(x) = 0 \quad (\forall k \ge 3).$$
   Ezért a Leibniz-összegben kizárólag a $k = 0, 1, 2$ tagok nem tűnnek el!

2. **A $v(x) = \sin(2x)$ tényező $m$-edik deriváltja:**
   Állítjuk, hogy minden $m \in \mathbb{N}_0$-ra
   $$v^{(m)}(x) = 2^m \sin\!\left(2x + m\frac{\pi}{2}\right).$$
   *Indukciós igazolás:* $m = 0$-ra $2^0 \sin(2x) = \sin(2x)$ igaz. Ha $m$-re fennáll, akkor deriválva és a $\cos\alpha = \sin\left(\alpha + \frac{\pi}{2}\right)$ azonosságot használva:
   $$v^{(m+1)}(x) = 2^m \cdot 2\cos\!\left(2x + m\frac{\pi}{2}\right) = 2^{m+1}\sin\!\left(2x + (m+1)\frac{\pi}{2}\right).$$

3. **A szükséges három derivált ($m = 2026, 2025, 2024$):**
   Mivel $2024 = 4 \cdot 506$ osztható $4$-gyel, $2024 \cdot \frac{\pi}{2} = 1012\pi$ a $2\pi$ egész számú többszöröse, így:
   - $v^{(2024)}(x) = 2^{2024} \sin(2x + 1012\pi) = 2^{2024} \sin(2x)$,
   - $v^{(2025)}(x) = 2^{2025} \sin\!\left(2x + 1012\pi + \frac{\pi}{2}\right) = 2^{2025} \cos(2x)$,
   - $v^{(2026)}(x) = 2^{2026} \sin(2x + 1012\pi + \pi) = -2^{2026} \sin(2x)$.

4. **Behelyettesítés a Leibniz-formulába:**
   Mivel $\binom{2026}{0} = 1$, $\binom{2026}{1} = 2026$ és $\binom{2026}{2} = \frac{2026 \cdot 2025}{2}$, ezért:
   $$\begin{aligned}
   f^{(2026)}(x) &= 1 \cdot x^2 \cdot \bigl(-2^{2026}\sin(2x)\bigr) + 2026 \cdot (2x) \cdot \bigl(2^{2025}\cos(2x)\bigr) + \frac{2026 \cdot 2025}{2} \cdot 2 \cdot \bigl(2^{2024}\sin(2x)\bigr) \\
   &= -2^{2026} x^2 \sin(2x) + 2026 \cdot 2^{2026} x \cos(2x) + 2026 \cdot 2025 \cdot 2^{2024} \sin(2x).
   \end{aligned}$$
   Kiemelve a $2^{2024}$ tényezőt (felhasználva, hogy $2026 \cdot 2025 = 4\,102\,650$ és $4 \cdot 2026 = 8104$):
   $$f^{(2026)}(x) = 2^{2024}\Bigl(\bigl(4\,102\,650 - 4x^2\bigr)\sin(2x) + 8104\, x \cos(2x)\Bigr).$$

::: elmelet
**Elméleti háttér — a Leibniz-szabály és a $\sin(\omega x)$ ciklikus deriválása.**
Polinom és könnyen deriválható függvény szorzatánál mindig a polinomot válasszuk $u$-nak, mert a fokszámánál magasabb rendű deriváltjai mind $0$-k, így a $n$-edik derivált egy néhány tagú zárt kifejezésre egyszerűsödik. A $\sin(\omega x)$ deriváltjai $4$ szerint periodikus mintát követnek: $\sin \to \cos \to -\sin \to -\cos \to \sin$, ami egyetlen képletben $\omega^m \sin(\omega x + m\pi/2)$ alakban írható fel.
:::

---

## 4. feladat

Végezzünk teljes függvényvizsgálatot az $f(x) = x^4 - 4x^3 + 10$ függvényre!

**Megoldás.**

- **Értelmezési tartomány:** $D_f = \mathbb{R}$ (polinom, mindenütt folytonos és tetszőlegesen sokszor differenciálható).
- **Paritás, periodicitás:** $f(-x) = x^4 + 4x^3 + 10$, amely sem $f(x)$-szel, sem $-f(x)$-szel nem egyenlő, tehát sem páros, sem páratlan, és nem periodikus.
- **Tengelymetszetek:**
  - $y$-tengely ($x = 0$): $f(0) = 10 \implies (0;\, 10)$.
  - $x$-tengely ($f(x) = 0$): zárt racionális gyöke nincs (a racionális gyöktétel szerint a $\pm 1, \pm 2, \pm 5, \pm 10$ jelöltek közül egyik sem gyök). A monotonitásból (alább) és Bolzano tételéből azonban pontosan látható a zérushelyek száma és elhelyezkedése: mivel $f$ szigorúan csökken $(-\infty, 3]$-n $+\infty$-től $-17$-ig, majd szigorúan nő $[3, +\infty)$-en $-17$-től $+\infty$-ig, **pontosan két valós zérushelye van**:
    - $f(1) = 7 > 0$ és $f(2) = -6 < 0 \implies z_1 \in (1, 2)$ (közelítőleg $z_1 \approx 1{,}61$),
    - $f(3) = -17 < 0$ és $f(4) = 10 > 0 \implies z_2 \in (3, 4)$ (közelítőleg $z_2 \approx 3{,}82$).
- **Határértékek, aszimptoták:**
  $$\lim_{x \to \pm\infty} f(x) = \lim_{x \to \pm\infty} x^4\left(1 - \frac{4}{x} + \frac{10}{x^4}\right) = +\infty.$$
  Mivel $\lim_{x \to \pm\infty} \frac{f(x)}{x} = \pm\infty$, a függvénynek **nincs aszimptotája** (sem függőleges, sem vízszintes, sem ferde).
- **Első derivált, monotonitás és szélsőértékek:**
  $$f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3).$$
  Zérushelyek: $x_1 = 0$ és $x_2 = 3$.
  - Mivel $4x^2 \ge 0$ minden $x$-re, $f'(x)$ előjelét kizárólag $(x - 3)$ határozza meg:
    - $x \in (-\infty, 0) \cup (0, 3)$ esetén $f'(x) < 0$,
    - $x \in (3, +\infty)$ esetén $f'(x) > 0$.
  - Az $x = 0$ pontban $f'$ nem vált előjelet, így $(0;\, 10)$ **teraszpont** (nem szélsőértékhely!).
  - A folytonosság miatt $f$ **szigorúan monoton csökken** a $(-\infty, 3]$ intervallumon, és **szigorúan monoton nő** a $[3, +\infty)$ intervallumon.
  - Az $x = 3$ helyen **lokális és egyben abszolút minimuma** van:
    $$f(3) = 3^4 - 4 \cdot 3^3 + 10 = 81 - 108 + 10 = -17 \implies \text{Min } (3;\, -17).$$
  - Abszolút maximum nincs ($\lim_{x\to\pm\infty} f(x) = +\infty$), értékkészlet: $R_f = [-17, +\infty)$.
- **Második derivált, konvexitás és inflexiós pontok:**
  $$f''(x) = 12x^2 - 24x = 12x(x - 2).$$
  Zérushelyek: $x_1 = 0$ és $x_3 = 2$.
  - $x \in (-\infty, 0) \cup (2, +\infty)$ esetén $f''(x) > 0 \implies$ $f$ **szigorúan konvex** a $(-\infty, 0]$ és a $[2, +\infty)$ intervallumokon.
  - $x \in (0, 2)$ esetén $f''(x) < 0 \implies$ $f$ **szigorúan konkáv** a $[0, 2]$ intervallumon.
  - Mindkét zérushelyen előjelet vált $f''$, így két **inflexiós pont** van:
    - $(0;\, 10)$ — amely egyúttal vízszintes érintőjű teraszpont ($f'(0) = 0$),
    - $(2;\, -6)$, hiszen $f(2) = 16 - 32 + 10 = -6$ (itt az érintő meredeksége $f'(2) = -16$).

| $x$ | $(-\infty;\, 0)$ | $0$ | $(0;\, 2)$ | $2$ | $(2;\, 3)$ | $3$ | $(3;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $-$ | $0$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\searrow$, $\smile$ | terasz- és infl. $(10)$ | $\searrow$, $\frown$ | infl. $(-6)$ | $\searrow$, $\smile$ | absz. min. $(-17)$ | $\nearrow$, $\smile$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.95, yscale=0.14,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline, xstep=1, ystep=5] (-2, -20) grid (5, 20);
  \draw[axis] (-2.3, 0) -- (5.4, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -21) -- (0, 22) node[above] {\footnotesize $y$};
  \foreach \x in {-2, -1, 1, 2, 3, 4, 5} {
    \draw (\x, 0.7) -- (\x, -0.7) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-20, -15, -10, -5, 5, 10, 15, 20} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-2.1, -20.5) rectangle (5.1, 20.5);
    \draw[draw=blue!80!black, very thick, domain=-1.3:4.25, samples=100]
      plot (\x, {\x*\x*\x*\x - 4*\x*\x*\x + 10});
  \end{scope}
  \fill[green!55!black] (-0.08, 9.3) rectangle (0.08, 10.7);
  \node[above right] at (0.12, 10.2) {\scriptsize Terasz / Infl. $(0;\, 10)$};
  \fill[green!55!black] (1.92, -6.7) rectangle (2.08, -5.3);
  \node[right] at (2.15, -5.5) {\scriptsize Infl. $(2;\, -6)$};
  \fill[red!85!black] (3, -17) circle (2.5pt);
  \node[below] at (3.2, -18.0) {\scriptsize Min $(3;\, -17)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — az $x = 0$ egyidejű terasz- és inflexiós pontja.**
Az $f'(x) = 4x^2(x - 3)$ deriváltban az $x = 0$ páros multiplicitású gyök ($x^2$), így $f'$ nem vált előjelet: a görbe érintője ugyan vízszintes, de a függvény a pont mindkét oldalán szigorúan csökken (nincs szélsőérték). Ugyanakkor $f''(x) = 12x(x - 2)$ egyszeres gyöke a $0$, tehát $f''$ előjelet vált: a grafikon $0$-ban átmetszi a vízszintes $y = 10$ érintőjét.
:::

---

## 5. feladat

Egy egyenes körhenger alakú, felül nyitott, $V$ térfogatú tartályt készítünk. Az alapkör anyaga négyzetméterenként $k$ forintba kerül, míg az oldalfal (palást) anyaga ennek a háromszorosába, $3k$ forintba. Milyen legyen a henger magasságának és alapköre sugarának aránya ($m/r$), hogy a tartály anyagköltsége minimális legyen?

**Megoldás.**

**Az optimális arány: $\mathbf{\dfrac{m}{r} = \dfrac{1}{3}}$** (vagyis $r = 3m$).

*Levezetés:*
Jelölje $r > 0$ a henger alapkörének sugarát, $m > 0$ a magasságát ($V > 0$, $k > 0$ adott pozitív állandók).

1. **A térfogati mellékfeltétel:**
   $$V = r^2 \pi m \implies m = \frac{V}{\pi r^2}.$$

2. **A költségfüggvény felírása egy változóval:**
   A tartály felül nyitott, így az alapkör területe $A_{\text{alap}} = \pi r^2$, a palást területe $A_{\text{palást}} = 2\pi r m$. A teljes anyagköltség:
   $$K(r) = k \cdot \pi r^2 + 3k \cdot 2\pi r m = k\pi r^2 + 6k\pi r \cdot \frac{V}{\pi r^2} = k\pi r^2 + \frac{6kV}{r} \qquad (r > 0).$$

3. **A minimumhely megkeresése deriválással:**
   A $K$ függvény minden $r > 0$-ra kétszer differenciálható:
   $$K'(r) = 2k\pi r - \frac{6kV}{r^2} = \frac{2k(\pi r^3 - 3V)}{r^2}.$$
   A stacionárius pont ($K'(r) = 0$):
   $$\pi r^3 - 3V = 0 \iff r^3 = \frac{3V}{\pi} \iff r_0 = \sqrt[3]{\frac{3V}{\pi}}.$$

4. **Globális minimum igazolása:**
   - Az $r \in (0, r_0)$ intervallumon $\pi r^3 < 3V$, tehát $K'(r) < 0$ ($K$ szigorúan csökken).
   - Az $r \in (r_0, +\infty)$ intervallumon $\pi r^3 > 3V$, tehát $K'(r) > 0$ ($K$ szigorúan nő).
   *(Második deriválttal is látszik: $K''(r) = 2k\pi + \frac{12kV}{r^3} > 0$ minden $r > 0$-ra, így $K$ szigorúan konvex $(0, +\infty)$-en.)*
   Következésképpen $r = r_0$ az egyetlen, **abszolút minimumhely** a $(0, +\infty)$ tartományon.

5. **Az $m/r$ arány kiszámítása:**
   A minimumhelyen fennáll a $\pi r_0^3 = 3V$ összefüggés. Helyettesítsük ide vissza a $V = \pi r_0^2 m_0$ térfogatképletet:
   $$\pi r_0^3 = 3\pi r_0^2 m_0.$$
   Osztva $\pi r_0^2 > 0$-val kapjuk, hogy $r_0 = 3m_0$, vagyis
   $$\frac{m_0}{r_0} = \frac{1}{3}.$$
   *(Az optimális arány tehát független a $V$ térfogattól és a $k$ egységártól is!)*

*(Alternatív megoldás deriválás nélkül, számtani–mértani közép egyenlőtlenséggel:*
$$K(r) = k\pi r^2 + \frac{3kV}{r} + \frac{3kV}{r} \ge 3\sqrt[3]{k\pi r^2 \cdot \frac{3kV}{r} \cdot \frac{3kV}{r}} = 3k\sqrt[3]{9\pi V^2}.$$
Egyenlőség pontosan akkor áll fenn, ha a három tag egyenlő: $k\pi r^2 = \frac{3kV}{r} = 3k\pi r m \iff r = 3m \iff \frac{m}{r} = \frac{1}{3}$.)*

::: elmelet
**Elméleti háttér — miért laposabb a tartály, ha a palást drágább?**
Ha az alap és a palást azonos árú lenne ($1:1$), a felül nyitott henger optimális aránya $m/r = 1$ lenne (az alapkör és a palást költsége ekkor $1:2$ arányban oszlik meg, hiszen $K = c_1 r^2 + c_2 / r$ minimumánál mindig $2c_1 r^2 = c_2 / r$, vagyis a palástköltség pontosan kétszerese az alapköltségnek!). Mivel itt a palást négyzetméterára $3$-szoros, a költségek $1:2$ egyensúlya ($k\pi r^2 \cdot 2 = 3k \cdot 2\pi r m$) pontosan $r = 3m$, azaz $m/r = \frac{1}{3}$ mellett áll be.
:::

---

## 6. feladat

Számítsuk ki az alábbi határértékeket:

a) $\displaystyle\lim_{x \to 0} \frac{e^{2x} - 1 - 2x}{x^2}$,

b) $\displaystyle\lim_{x \to 0^+} (\cos x)^{\frac{1}{x^2}}$.

**Megoldás.**

**a) $\mathbf{2}$.**

*Levezetés:*
Legyen $f(x) = e^{2x} - 1 - 2x$ és $g(x) = x^2$.
- $x \to 0$ esetén $f(x) \to 1 - 1 - 0 = 0$ és $g(x) \to 0$ ($0/0$ határozatlan alak).
- Mindkét függvény differenciálható $\mathbb{R}$-en, és $g'(x) = 2x \neq 0$ a $0$ pontozott környezetében.
- Alkalmazzuk először a L'Hospital-szabályt:
  $$\frac{f'(x)}{g'(x)} = \frac{2e^{2x} - 2}{2x} = \frac{e^{2x} - 1}{x}.$$
- Ez ismét $0/0$ alakú ($x \to 0$), a nevező deriváltja $1 \neq 0$, így másodszor is alkalmazható a L'Hospital-szabály (vagy közvetlenül a nevezetes $\lim_{u \to 0} \frac{e^u - 1}{u} = 1$ határérték $u = 2x$-szel):
  $$\lim_{x \to 0} \frac{e^{2x} - 1}{x} = \lim_{x \to 0} \frac{2e^{2x}}{1} = 2e^0 = 2.$$
Mivel a deriváltak hányadosának határértéke létezik, a L'Hospital-szabály értelmében visszafelé következtetve:
$$\lim_{x \to 0} \frac{e^{2x} - 1 - 2x}{x^2} = 2.$$

*(Gyors ellenőrzés Taylor-sorfejtéssel: $e^{2x} = 1 + 2x + \frac{(2x)^2}{2!} + o(x^2) = 1 + 2x + 2x^2 + o(x^2)$, így $\frac{e^{2x} - 1 - 2x}{x^2} = 2 + o(1) \to 2$ ✓.)*

---

**b) $\mathbf{e^{-1/2} = \dfrac{1}{\sqrt{e}}}$.**

*Levezetés:*
Az $x \in \left(0, \frac{\pi}{2}\right)$ intervallumon $\cos x > 0$, így a kifejezés értelmezett és pozitív; $x \to 0^+$ esetén $\cos x \to 1$, $\frac{1}{x^2} \to +\infty$, azaz $1^\infty$ határozatlan alakot kapunk.

Írjuk át exponenciális alakra:
$$(\cos x)^{\frac{1}{x^2}} = \exp\!\left(\frac{\log(\cos x)}{x^2}\right).$$

Számítsuk ki a kitevő határértékét! Legyen $u(x) = \log(\cos x)$ és $v(x) = x^2$:
- $x \to 0^+$ esetén $u(x) \to \log 1 = 0$ és $v(x) \to 0$ ($0/0$ alak).
- A $\left(0, \frac{\pi}{2}\right)$ intervallumon $u, v$ differenciálhatók, $v'(x) = 2x \neq 0$, továbbá
  $$u'(x) = \frac{-\sin x}{\cos x} = -\operatorname{tg} x.$$
- A deriváltak hányadosának határértéke (felhasználva a $\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határértéket):
  $$\lim_{x \to 0^+} \frac{u'(x)}{v'(x)} = \lim_{x \to 0^+} \frac{-\sin x}{2x \cos x} = -\frac{1}{2} \lim_{x \to 0^+} \frac{\sin x}{x} \cdot \frac{1}{\cos x} = -\frac{1}{2} \cdot 1 \cdot 1 = -\frac{1}{2}.$$
A L'Hospital-szabály szerint tehát $\displaystyle\lim_{x \to 0^+} \frac{\log(\cos x)}{x^2} = -\frac{1}{2}$.

Mivel az $t \mapsto e^t$ exponenciális függvény mindenütt folytonos, a határérték bevihető a kitevőbe:
$$\lim_{x \to 0^+} (\cos x)^{\frac{1}{x^2}} = e^{-1/2} = \frac{1}{\sqrt{e}}.$$

*(Gyors ellenőrzés Taylor-közelítéssel: $\cos x = 1 - \frac{x^2}{2} + o(x^2)$ és $\log(1 + t) = t + o(t)$, így $\frac{\log(\cos x)}{x^2} = \frac{-x^2/2 + o(x^2)}{x^2} \to -\frac{1}{2}$ ✓.)*

::: elmelet
**Elméleti háttér — L'Hospital-szabály és $1^\infty$ alakok.**
A $1^\infty$ (valamint $0^0$, $\infty^0$) típusú határértékeket $a(x)^{b(x)} = e^{b(x)\log a(x)}$ átírással vezetjük vissza $0 \cdot \infty$, majd $0/0$ vagy $\infty/\infty$ alakra. Fontos, hogy a L'Hospital-szabály alkalmazása előtt ellenőrizzük a feltételeket ($0/0$ vagy $\infty/\infty$ alak, differenciálhatóság és $g'(x) \neq 0$ a pontozott környezetben), a végén pedig hivatkozzunk az exponenciális függvény folytonosságára.
:::

---

## 7. feladat

Bizonyítsuk be, hogy a
$$\operatorname{tg}(x) = x$$
egyenletnek minden $k \in \mathbb{Z}$ egész szám esetén pontosan egy megoldása van a $I_k = \left(k\pi - \frac{\pi}{2},\, k\pi + \frac{\pi}{2}\right)$ nyílt intervallumon. Jelöljük ezt a gyököt $x_k$-val, és mutassuk meg, hogy $k \to +\infty$ esetén
$$\lim_{k \to \infty} \left(x_k - \left(k\pi + \frac{\pi}{2}\right)\right) = 0.$$

**Megoldás.**

Rögzítsünk tetszőleges $k \in \mathbb{Z}$ egész számot, és tekintsük az
$$h(x) = \operatorname{tg}(x) - x, \qquad x \in I_k = \left(k\pi - \frac{\pi}{2},\, k\pi + \frac{\pi}{2}\right)$$
függvényt! A $\operatorname{tg}(x) = x$ egyenlet megoldásai $I_k$-n pontosan a $h(x) = 0$ zérushelyek.

### 1. Létezés (Bolzano-tétel)

A $h$ függvény folytonos (és differenciálható) a teljes $I_k$ nyílt intervallumon, hiszen $\cos x \neq 0$ minden $x \in I_k$-ra. Az intervallum két végpontjában a féloldali határértékek:
$$\lim_{x \to \left(k\pi - \frac{\pi}{2}\right)^+} h(x) = \lim_{x \to \left(k\pi - \frac{\pi}{2}\right)^+} (\operatorname{tg} x - x) = -\infty,$$
$$\lim_{x \to \left(k\pi + \frac{\pi}{2}\right)^-} h(x) = \lim_{x \to \left(k\pi + \frac{\pi}{2}\right)^-} (\operatorname{tg} x - x) = +\infty.$$
Emiatt létezik olyan $a, b \in I_k$ ($a < b$), amelyre $h(a) < 0$ és $h(b) > 0$. Mivel $h$ folytonos az $[a, b] \subset I_k$ zárt intervallumon, **Bolzano tétele** szerint létezik legalább egy $x_k \in (a, b) \subset I_k$, amelyre $h(x_k) = 0$, azaz $\operatorname{tg}(x_k) = x_k$.

### 2. Egyértelműség (szigorú monotonitás)

Számítsuk ki $h$ deriváltját az $I_k$ intervallumon:
$$h'(x) = \frac{1}{\cos^2 x} - 1 = \frac{1 - \cos^2 x}{\cos^2 x} = \operatorname{tg}^2 x \ge 0 \qquad (\forall x \in I_k).$$
Figyeljük meg, hogy $h'(x) = 0 \iff \operatorname{tg} x = 0 \iff x = k\pi$, tehát $I_k$-n a derivált **kizárólag az egyetlen $x = k\pi$ pontban nulla**, míg a $\left(k\pi - \frac{\pi}{2},\, k\pi\right)$ és a $\left(k\pi,\, k\pi + \frac{\pi}{2}\right)$ részintervallumokon szigorúan pozitív ($h'(x) > 0$).

A Lagrange-féle középértéktétel következménye (és $h$ folytonossága $k\pi$-ben) alapján $h$ szigorúan monoton nő a $\left(k\pi - \frac{\pi}{2},\, k\pi\right]$ és a $\left[k\pi,\, k\pi + \frac{\pi}{2}\right)$ intervallumokon, következésképpen **szigorúan monoton nő a teljes $I_k$ intervallumon**!

Egy szigorúan monoton növő függvény legfeljebb egy helyen veheti fel a $0$ értéket, így $x_k \in I_k$ **egyértelmű**. *(Speciálisan $k = 0$-ra $x_0 = 0$; $k \ge 1$-re $h(k\pi) = -k\pi < 0 \implies x_k \in \left(k\pi,\, k\pi + \frac{\pi}{2}\right)$.)*

### 3. A határérték igazolása ($k \to +\infty$)

Minden $k \in \mathbb{Z}$-re $x_k \in \left(k\pi - \frac{\pi}{2},\, k\pi + \frac{\pi}{2}\right)$, ezért
$$x_k - k\pi \in \left(-\frac{\pi}{2},\, \frac{\pi}{2}\right).$$
A tangensfüggvény $\pi$-periodicitása és a $\operatorname{tg}(x_k) = x_k$ egyenlet szerint:
$$\operatorname{tg}(x_k - k\pi) = \operatorname{tg}(x_k) = x_k.$$
Mivel az $\operatorname{arctg} : \mathbb{R} \to \left(-\frac{\pi}{2},\, \frac{\pi}{2}\right)$ függvény pontosan a $\left.\operatorname{tg}\right|_{(-\pi/2,\, \pi/2)}$ szűkítés inverze, és $x_k - k\pi \in \left(-\frac{\pi}{2},\, \frac{\pi}{2}\right)$, ezért minden $k \in \mathbb{Z}$-re pontosan teljesül:
$$x_k - k\pi = \operatorname{arctg}(x_k).$$

Másrészt $x_k > k\pi - \frac{\pi}{2}$ (sőt $k \ge 1$-re $x_k > k\pi$), ezért $k \to +\infty$ esetén $x_k \to +\infty$. Mivel $\displaystyle\lim_{u \to +\infty} \operatorname{arctg}(u) = \frac{\pi}{2}$, a határérték átviteli tulajdonsága alapján:
$$\lim_{k \to \infty} (x_k - k\pi) = \lim_{k \to \infty} \operatorname{arctg}(x_k) = \frac{\pi}{2}.$$
Ebből $\frac{\pi}{2}$-t kivonva azonnal adódik a bizonyítandó határérték:
$$\lim_{k \to \infty} \left(x_k - \left(k\pi + \frac{\pi}{2}\right)\right) = \lim_{k \to \infty} (x_k - k\pi) - \frac{\pi}{2} = \frac{\pi}{2} - \frac{\pi}{2} = 0. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — izolált zérushelyű derivált és az $x_k$ gyökök aszimptotikája.**
1. *Monotonitási finomság:* A $h'(x) = \operatorname{tg}^2 x$ derivált nem mindenütt szigorúan pozitív $I_k$-n, hiszen $h'(k\pi) = 0$! Azonban ha $f' \ge 0$ egy intervallumon, és $f'$ csak izolált pontokban (vagy nem üres nyílt részintervallumot nem tartalmazó halmazon) válik $0$-vá, akkor $f$ továbbra is **szigorúan** monoton növekvő.
2. *Pontosabb aszimptotika:* Mivel $t_k = \left(k\pi + \frac{\pi}{2}\right) - x_k = \frac{\pi}{2} - \operatorname{arctg}(x_k) = \operatorname{arctg}\!\left(\frac{1}{x_k}\right) \sim \frac{1}{x_k} \sim \frac{1}{k\pi}$, a gyökök nemcsak hogy tartanak a jobb oldali aszimptotához, hanem éppen $\approx \frac{1}{(k + 1/2)\pi}$ távolságra közelítik azt!
:::
