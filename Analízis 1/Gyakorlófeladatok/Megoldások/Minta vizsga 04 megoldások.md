# Minta vizsga 04 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #04 | Lefedett vizsgatételek: 4, 10 (1. rész), 22, 34, 38 (1. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, minimum vs. infimum, konvexitás második deriválttal, lokális minimum, szakadási helyek osztályozása, infimum, monoton részsorozat, rendőrelv $n$-edik gyökökre, mértani sor, korlátosság nyílt intervallumon, arkusz tangens értékkészlete, láncszabály, nevezetes exponenciális határérték, magasabb rendű deriváltak, Maclaurin-sor együtthatói.
- **Alapvető vizsgatételek (2. feladat):** injektivitás, szürjektivitás, bijektivitás, kompozíció, inverz függvény jellemzése és ekvivalenciareláció (4. tétel); trigonometrikus függvények definíciója, elemi tulajdonságai és a $\operatorname{tg}(x + y)$ addíciós képlet levezetése (22. tétel); magasabb rendű deriváltak, $C^n$ és $C^\infty$ függvényosztályok, Leibniz-szabály indukciós bizonyítása (34. tétel).
- **Gyakorlati számítások (3. feladat):** $\liminf$ és $\limsup$ meghatározása indexfelbontással és periodicitással; mértani sor és parciális törtekre bontott teleszkopikus sor pontos összegzése.
- **Nagy bizonyítások (4. feladat):** Bolzano–Weierstrass-tétel bizonyítása a csúcselemes (kilátópontos) monoton részsorozat-lemmával (10. tétel 1. rész); az $n$-edfokú Taylor-polinom egyértelműsége és a Taylor-formula bizonyítása Lagrange- és Cauchy-féle maradéktaggal (38. tétel 1. rész).

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($1$) | **1/f** | **B** ($2$) | **1/k** | **A** ($-\frac{\pi}{4}$) |
| **1/b** | **D** (N.L.) | **1/g** | **I** | **1/l** | **$3x^2\cos(x^3)$** |
| **1/c** | **I** | **1/h** | **B** ($1$) | **1/m** | **D** ($\log 2$) |
| **1/d** | **N** | **1/i** | **$3$** | **1/n** | **D** ($120$) |
| **1/e** | **B** (elsőfajú / ugrás) | **1/j** | **N** | **1/o** | **$\dfrac{1}{6}$** |

*Részletes indoklások:*

- **1/a — C ($1$).** Az $x \to 1 - 0$ bal oldali határértékhez a $[-2, 1)$ intervallumon lévő harmadfokú görbét figyeljük:
  $$\lim_{x \to 1 - 0} f(x) = 1^3 + \frac{3}{4}\cdot 1^2 - \frac{3}{2}\cdot 1 + \frac{3}{4} = 1.$$
  Az ábrán a görbe balról a $(1, 1)$ üres karikába érkezik; az $f(1) = 0$ érték és a jobb oldali ág nem befolyásolja a bal oldali határértéket.

- **1/b — D (N.L.).** Vizsgáljuk $f$ értékeit a $[0, 3]$ zárt intervallumon:
  - $[0, 1)$-en $f$ minimuma az $x = 0{,}5$ helyen van, értéke $f(0{,}5) = \frac{1}{8} + \frac{3}{16} - \frac{3}{4} + \frac{3}{4} = \frac{5}{16} = 0{,}3125 > 0$;
  - $f(1) = 0$;
  - $(1, 3]$-on $f(x) = x - 2 \in (-1, 1]$, tehát $f(x) > -1$ minden $x \in [0, 3]$-ra, és $\lim_{x \to 1 + 0} f(x) = -1$.
  Így $\inf_{x \in [0, 3]} f(x) = -1$, de a $-1$ értéket $f$ sehol nem veszi fel $[0, 3]$-on, ezért a minimum **nem létezik**.

- **1/c — I (igen).** A $[-2, 1)$ intervallumon $f(x) = x^3 + \frac{3}{4}x^2 - \frac{3}{2}x + \frac{3}{4}$, amelynek első és második deriváltja:
  $$f'(x) = 3x^2 + \frac{3}{2}x - \frac{3}{2}, \qquad f''(x) = 6x + \frac{3}{2}.$$
  Minden $x \in [0, 1)$ esetén $f''(x) = 6x + \frac{3}{2} \ge \frac{3}{2} > 0$, tehát $f$ (szigorúan) konvex a $[0, 1)$ intervallumon.

- **1/d — N (nem).** Bár balról $f(x) > 0 = f(1)$, az $x = 1$ ponttól jobbra minden $x \in (1, 2)$ pontban $f(x) = x - 2 < 0 = f(1)$. Így az $1$ egyetlen környezetében sem teljesül $f(x) \ge f(1)$, tehát az $x = 1$ **nem** lokális minimumhely.

- **1/e — B (elsőfajú (ugrás)).** Mindkét féloldali határérték létezik és véges:
  $$\lim_{x \to 1 - 0} f(x) = 1, \qquad \lim_{x \to 1 + 0} f(x) = -1,$$
  és a két érték különböző ($1 \neq -1$), tehát az $x = 1$ pontban elsőfajú (ugrásos) szakadása van $f$-nek.

- **1/f — B ($2$).** Írjuk át a sorozat általános tagját ($n \in \mathbb{N}^+$):
  $$\frac{2n + 5}{n + 1} = \frac{2(n + 1) + 3}{n + 1} = 2 + \frac{3}{n + 1}.$$
  Minden $n \in \mathbb{N}^+$-ra ez nagyobb $2$-nél (így $2$ alsó korlát), és $n \to \infty$ esetén $2$-höz tart, tehát $2$-nél nagyobb alsó korlát nem létezik. Következésképpen az infimum $2$.

- **1/g — I (igen).** A Bolzano–Weierstrass-tétel bizonyításához használt **csúcselemes (kilátópontos) lemma** szerint **minden** (akár korlátos, akár nem korlátos) valós sorozatnak van monoton részsorozata.

- **1/h — B ($1$).** Rendőrelvvel minden $n \in \mathbb{N}^+$-ra $1 \le n^2 + 3n \le n^2 + 3n^2 = 4n^2$, amiből $n$-edik gyököt vonva:
  $$1 \le \sqrt[n]{n^2 + 3n} \le \sqrt[n]{4n^2} = \sqrt[n]{4} \cdot \bigl(\sqrt[n]{n}\bigr)^2.$$
  Mivel $\lim_{n \to \infty}\sqrt[n]{4} = 1$ és $\lim_{n \to \infty}\sqrt[n]{n} = 1$, a jobb oldal $1 \cdot 1^2 = 1$-hez tart, így a rendőrelv szerint $\lim_{n \to \infty}\sqrt[n]{n^2 + 3n} = 1$.

- **1/i — $3$.** A sor $q = \frac{2}{3}$ hányadosú mértani sor; mivel $|q| = \frac{2}{3} < 1$ és az első tag ($n = 0$-ra) $a_0 = 1$:
  $$\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = \frac{1}{1 - \frac{2}{3}} = \frac{1}{\frac{1}{3}} = 3.$$

- **1/j — N (nem).** A korlátossági tételhez az intervallumnak **korlátosnak és zártnak** kell lennie. Nyílt intervallumon az állítás hamis: például az $f(x) = \frac{1}{x}$ függvény folytonos a $(0, 1)$ intervallumon, mégsem korlátos rajta ($\lim_{x \to 0+0} \frac{1}{x} = +\infty$).

- **1/k — A ($-\dfrac{\pi}{4}$).** Az $\arctan : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ függvény értékkészlete a $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ nyílt intervallum. Ebben az egyetlen szög, amelynek tangense $-1$, a $-\frac{\pi}{4}$ (hiszen $\operatorname{tg}\!\left(-\frac{\pi}{4}\right) = -1$).

- **1/l — $3x^2\cos(x^3)$.** A láncszabály szerint (külső függvény $\sin u$, belső $u = x^3$):
  $$\bigl(\sin(x^3)\bigr)' = \cos(x^3) \cdot (x^3)' = 3x^2 \cos(x^3).$$

- **1/m — D ($\log 2$).** Írjuk át $2^x = e^{x \log 2}$ alakra, és alkalmazzuk az $u = x \log 2 \to 0$ helyettesítést:
  $$\lim_{x \to 0} \frac{2^x - 1}{x} = \lim_{x \to 0} \frac{e^{x \log 2} - 1}{x \log 2} \cdot \log 2 = 1 \cdot \log 2 = \log 2.$$
  *(Vagy a derivált definíciójával: ez pontosan a $2^x$ függvény $0$-beli deriváltja, $(2^x)'\big|_{x=0} = 2^0 \log 2 = \log 2$.)*

- **1/n — D ($120$).** Egymás után deriválva: $f'(x) = 5x^4$, $f''(x) = 20x^3$, $f'''(x) = 60x^2$, $f^{(4)}(x) = 120x$, és végül
  $$f^{(5)}(x) = 5! = 120.$$

- **1/o — $\dfrac{1}{6}$.** Mivel $(e^x)^{(n)} = e^x$, minden $n \ge 0$-ra $f^{(n)}(0) = 1$, így az $e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$ Maclaurin-sorban az $x^3$ együtthatója:
  $$a_3 = \frac{1}{3!} = \frac{1}{6}.$$

::: elmelet
**Elméleti háttér — a beugró teszt kulcsfogalmai:**
- *Infimum vs. minimum (1/b):* Egy $H$ halmaz infimuma akkor is létezhet, ha minimuma nincs — ez pontosan akkor fordul elő, ha $\inf H \notin H$.
- *Szakadási helyek osztályozása (1/e):* Elsőfajú szakadásnál mindkét féloldali határérték létezik és véges (ha egyenlők: megszüntethető; ha különböznek: ugrás). Minden más esetben másodfajú szakadásról beszélünk.
- *Az $\arctan$ értékkészlete (1/k):* Mivel $\operatorname{tg} x$ $\pi$-periodikus, invertálásához a $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ ágra szorítjuk le; ezért $\arctan(-1) = -\frac{\pi}{4}$, és **nem** $\frac{3\pi}{4}$.
:::

---

## 2. feladat

a) Definiálja az injektív, szürjektív, bijektív függvény, a kompozíció, az inverz függvény és az ekvivalenciareláció fogalmát! Bizonyítsa be, hogy $f : A \to B$ és $g : B \to A$ esetén $g = f^{-1}$ pontosan akkor, ha $g \circ f = \mathrm{id}_A$ és $f \circ g = \mathrm{id}_B$, és adjon példát arra, hogy az egyik feltétel önmagában nem elég! *(5 pont)*

b) Adja meg a $\sin x$, $\cos x$, $\operatorname{tg} x$ és $\operatorname{ctg} x$ függvények definícióját, sorolja fel $\sin x$ és $\cos x$ elemi tulajdonságait ($2\pi$-periodicitás, paritás, monotonitás, $\sin^2 x + \cos^2 x = 1$), és mondja ki a szinuszra és koszinuszra vonatkozó addíciós képleteket, majd vezesse le belőlük a $\operatorname{tg}(x + y)$ képletet! *(5 pont)*

c) Definiálja a magasabb rendű deriváltakat ($f^{(n)}$) és a $C^n$, $C^\infty$ függvényosztályokat! Mondja ki és teljes indukcióval bizonyítsa a Leibniz-szabályt $(fg)^{(n)}$-re! *(5 pont)*

**Megoldás.**

### a) Függvény-alapfogalmak, ekvivalenciareláció és az inverz jellemzése *(4. tétel)*

#### Definíciók

Legyenek $A, B, C, D$ halmazok, és legyen $f : A \to B$ függvény (értelmezési tartománya $D(f) = A$, értékkészlete $R(f) = \{f(a) : a \in A\} \subset B$).

1. **Injektív függvény:** $f : A \to B$ **injektív**, ha különböző helyeken különböző értéket vesz fel, azaz minden $a_1, a_2 \in A$ esetén
   $$a_1 \neq a_2 \implies f(a_1) \neq f(a_2) \qquad \bigl(\text{ekvivalensen: } f(a_1) = f(a_2) \implies a_1 = a_2\bigr).$$
2. **Szürjektív függvény:** $f : A \to B$ **szürjektív** (ráképezés), ha $R(f) = B$, azaz minden $b \in B$-hez létezik olyan $a \in A$, amelyre $f(a) = b$.
3. **Bijektív függvény:** $f : A \to B$ **bijektív** (kölcsönösen egyértelmű), ha egyszerre injektív és szürjektív.
4. **Kompozíció (összetett függvény):** Legyen $f : A \to B$ és $g : C \to D$. A $g \circ f$ **kompozíció** az a függvény, amelynek értelmezési tartománya $D(g \circ f) = \{a \in A : f(a) \in C\}$, és minden $a \in D(g \circ f)$-re
   $$(g \circ f)(a) = g\bigl(f(a)\bigr).$$
   *(Az $A$ halmaz identikus függvénye: $\mathrm{id}_A : A \to A$, $\mathrm{id}_A(a) = a$.)*
5. **Inverz függvény:** Ha $f : A \to B$ bijektív, akkor az $f^{-1} : B \to A$ **inverz függvény** minden $b \in B$ elemhez azt az egyértelműen létező $a \in A$ elemet rendeli, amelyre $f(a) = b$:
   $$f^{-1}(b) = a \iff f(a) = b.$$
6. **Ekvivalenciareláció:** Egy $A$ halmazon értelmezett $\sim$ reláció ($\sim \subset A \times A$) **ekvivalenciareláció**, ha minden $a, b, c \in A$ esetén:
   - **reflexív:** $a \sim a$;
   - **szimmetrikus:** $a \sim b \implies b \sim a$;
   - **tranzitív:** $a \sim b$ és $b \sim c \implies a \sim c$.

#### Az inverz függvény kompozíciós jellemzése

> **Tétel.** Legyen $f : A \to B$ és $g : B \to A$. Ekkor $f$ bijektív és $g = f^{-1}$ pontosan akkor, ha egyszerre teljesül:
> $$\text{(I)}\quad g \circ f = \mathrm{id}_A \qquad \text{és} \qquad \text{(II)}\quad f \circ g = \mathrm{id}_B.$$

*Bizonyítás:*
- **($\Rightarrow$ irány):** Tegyük fel, hogy $f$ bijektív és $g = f^{-1}$.
  - Tetszőleges $a \in A$-ra legyen $b = f(a) \in B$. Az inverz definíciója szerint $f^{-1}(b) = a$, vagyis $(g \circ f)(a) = f^{-1}(f(a)) = a = \mathrm{id}_A(a)$, tehát $g \circ f = \mathrm{id}_A$.
  - Tetszőleges $b \in B$-re legyen $a = f^{-1}(b) \in A$. A definíció szerint $f(a) = b$, vagyis $(f \circ g)(b) = f(f^{-1}(b)) = b = \mathrm{id}_B(b)$, tehát $f \circ g = \mathrm{id}_B$.
- **($\Leftarrow$ irány):** Tegyük fel, hogy (I) és (II) is teljesül.
  - **$f$ injektív:** Ha $a_1, a_2 \in A$ és $f(a_1) = f(a_2)$, akkor mindkét oldalra $g$-t alkalmazva és (I)-et felhasználva:
    $$a_1 = (g \circ f)(a_1) = g\bigl(f(a_1)\bigr) = g\bigl(f(a_2)\bigr) = (g \circ f)(a_2) = a_2.$$
  - **$f$ szürjektív:** Tetszőleges $b \in B$-re az $a := g(b) \in A$ elem kielégíti (II) alapján az $f(a) = f(g(b)) = (f \circ g)(b) = b$ egyenlőséget, tehát $R(f) = B$.
  - **$g = f^{-1}$:** Mivel $f$ bijektív, létezik $f^{-1} : B \to A$. Minden $b \in B$-re (II) miatt $f(g(b)) = b$, tehát az inverz definíciója szerint $g(b) = f^{-1}(b)$, azaz $g = f^{-1}$. $\blacksquare$

#### Ellenpélda arra, hogy egyetlen feltétel önmagában nem elég

Legyen $A = B = \mathbb{N} = \{1, 2, 3, \dots\}$, és definiáljuk $f, g : \mathbb{N} \to \mathbb{N}$-et így:
$$f(n) = n + 1, \qquad g(n) = \begin{cases} n - 1, & \text{ha } n > 1, \\ 1, & \text{ha } n = 1. \end{cases}$$
Ekkor minden $n \in \mathbb{N}$-re $n + 1 > 1$, így
$$(g \circ f)(n) = g(n + 1) = (n + 1) - 1 = n = \mathrm{id}_{\mathbb{N}}(n),$$
tehát **(I) teljesül**. Ugyanakkor $(f \circ g)(1) = f(g(1)) = f(1) = 2 \neq 1$, tehát **(II) nem teljesül**, és $f$ nem bijektív (nem szürjektív, mert $1 \notin R(f)$), így nincs inverze. *(Szerepcserével — $f$ és $g$ felcserélésével — kapunk olyan példát is, ahol (II) teljesül, de (I) nem.)*

---

### b) A trigonometrikus függvények definíciója, tulajdonságai és a $\operatorname{tg}(x + y)$ képlet *(22. tétel)*

#### Definíciók

Az analízisben a szögeket ívmértékben (**radiánban**) mérjük: egy szög mértéke az egységsugarú körből kimetszett körív hossza.

1. **$\sin x$ és $\cos x$:** Legyen először $x \in [0, 2\pi)$. Mérjünk fel az origó középpontú egységkörre az $(1, 0)$ pontból kiindulva, pozitív (az óramutató járásával ellentétes) irányban egy $x$ hosszúságú körívet. Az ív $P$ végpontjának első koordinátája $\cos x$, második koordinátája $\sin x$, azaz $P = (\cos x, \sin x)$.
   Tetszőleges $x \in \mathbb{R}$-re válasszuk azt az egyetlen $k \in \mathbb{Z}$ egész számot, amelyre $2k\pi \le x < 2(k + 1)\pi$, és definiáljuk:
   $$\sin x := \sin(x - 2k\pi), \qquad \cos x := \cos(x - 2k\pi).$$
   Mindkettő értelmezési tartománya $\mathbb{R}$, értékkészlete $[-1, 1]$.

2. **$\operatorname{tg} x$ és $\operatorname{ctg} x$:**
   $$\operatorname{tg} x := \frac{\sin x}{\cos x} \quad \left(x \in \mathbb{R} \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\right\}\right), \qquad \operatorname{ctg} x := \frac{\cos x}{\sin x} \quad \bigl(x \in \mathbb{R} \setminus \{k\pi : k \in \mathbb{Z}\}\bigr).$$

#### $\sin x$ és $\cos x$ elemi tulajdonságai

- **$2\pi$-periodicitás:** Minden $x \in \mathbb{R}$-re $\sin(x + 2\pi) = \sin x$ és $\cos(x + 2\pi) = \cos x$ (és $2\pi$ a legkisebb pozitív periódus).
- **Paritás:** A $-x$ ív végpontja az $x$ ív végpontjának tükörképe az $x$-tengelyre, így
  $$\cos(-x) = \cos x \quad (\text{páros}), \qquad \sin(-x) = -\sin x \quad (\text{páratlan}).$$
- **Monotonitás ($k \in \mathbb{Z}$):**
  - $\cos x$ szigorúan monoton csökkenő $[0, \pi]$-n (és $[2k\pi, (2k+1)\pi]$-n), szigorúan monoton növekedő $[\pi, 2\pi]$-n (és $[(2k+1)\pi, (2k+2)\pi]$-n).
  - A $\sin x = \cos\!\left(\frac{\pi}{2} - x\right)$ kapcsolat alapján $\sin x$ szigorúan monoton növekedő $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$-n (és $\left[-\frac{\pi}{2} + 2k\pi, \frac{\pi}{2} + 2k\pi\right]$-n), szigorúan monoton csökkenő $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$-n (és $\left[\frac{\pi}{2} + 2k\pi, \frac{3\pi}{2} + 2k\pi\right]$-n).
- **Alapazonosság (Pitagorasz-tétel az egységkörön):** Mivel $P = (\cos x, \sin x)$ az $u^2 + v^2 = 1$ egységkör pontja, minden $x \in \mathbb{R}$-re
  $$\sin^2 x + \cos^2 x = 1.$$

#### Addíciós képletek és $\operatorname{tg}(x + y)$ levezetése

Minden $x, y \in \mathbb{R}$ valós számra teljesülnek a következő addíciós képletek:
$$\begin{aligned}
\sin(x + y) &= \sin x \cos y + \cos x \sin y, & \sin(x - y) &= \sin x \cos y - \cos x \sin y, \\
\cos(x + y) &= \cos x \cos y - \sin x \sin y, & \cos(x - y) &= \cos x \cos y + \sin x \sin y.
\end{aligned}$$

**A $\operatorname{tg}(x + y)$ képlet levezetése:**
Tegyük fel, hogy $\operatorname{tg} x$, $\operatorname{tg} y$ és $\operatorname{tg}(x + y)$ is értelmezett, azaz $\cos x \neq 0$, $\cos y \neq 0$ és $\cos(x + y) \neq 0$ (utóbbi az osztás után ekvivalens azzal, hogy $1 - \operatorname{tg} x \operatorname{tg} y \neq 0$). A tangens definícióját és az addíciós képleteket használva:
$$\operatorname{tg}(x + y) = \frac{\sin(x + y)}{\cos(x + y)} = \frac{\sin x \cos y + \cos x \sin y}{\cos x \cos y - \sin x \sin y}.$$
Mivel $\cos x \cos y \neq 0$, osszuk el a számlálót és a nevezőt is $\cos x \cos y$-nal:
$$\operatorname{tg}(x + y) = \frac{\dfrac{\sin x \cos y}{\cos x \cos y} + \dfrac{\cos x \sin y}{\cos x \cos y}}{\dfrac{\cos x \cos y}{\cos x \cos y} - \dfrac{\sin x \sin y}{\cos x \cos y}} = \frac{\dfrac{\sin x}{\cos x} + \dfrac{\sin y}{\cos y}}{1 - \dfrac{\sin x}{\cos x}\cdot\dfrac{\sin y}{\cos y}} = \frac{\operatorname{tg} x + \operatorname{tg} y}{1 - \operatorname{tg} x \operatorname{tg} y}. \qquad \blacksquare$$

---

### c) Magasabb rendű deriváltak, $C^n$ és $C^\infty$ osztályok, Leibniz-szabály *(34. tétel)*

#### Definíciók

1. **Magasabb rendű deriváltak:** Legyen $f$ egy $I$ intervallumon (vagy $a$ egy környezetében) értelmezett valós függvény. Megállapodás szerint $f^{(0)} := f$. Ha $f$ differenciálható $a$ egy környezetében, és az $f'$ függvény is differenciálható az $a$ pontban, akkor az $f$ $a$-beli **második deriváltja** $f''(a) = f^{(2)}(a) := (f')'(a)$.
   Rekurzívan (indukcióval): ha valamely $k \in \mathbb{N}$ esetén létezik az $f^{(k)}$ függvény az $a$ egy környezetében és differenciálható $a$-ban, akkor az $f$ **$(k + 1)$-edik deriváltja** az $a$ pontban
   $$f^{(k+1)}(a) := \bigl(f^{(k)}\bigr)'(a).$$
   Ha $f^{(n)}(a)$ létezik és véges, $f$-et **$n$-szer differenciálhatónak** nevezzük az $a$ pontban.

2. **$C^n$ és $C^\infty$ függvényosztályok:** Legyen $I \subset \mathbb{R}$ nem elfajuló intervallum és $n \in \mathbb{N}$ *(esetleges zárt végpontokban a megfelelő féloldali deriváltat értve)*.
   - $C^0(I) = C(I)$ az $I$-n folytonos függvények osztálya.
   - **$C^n(I)$:** az $I$ intervallumon **$n$-szer folytonosan differenciálható** függvények osztálya, azaz azon $f : I \to \mathbb{R}$ függvények halmaza, amelyekre $f^{(n)}$ létezik $I$ minden pontjában és $f^{(n)}$ folytonos $I$-n (ebből automatikusan következik, hogy $f, f', \dots, f^{(n-1)}$ is folytonos $I$-n).
   - **$C^\infty(I)$:** az $I$-n **végtelenszer (akárhányszor) differenciálható** függvények osztálya:
     $$C^\infty(I) = \bigcap_{n=0}^{\infty} C^n(I).$$

#### A Leibniz-szabály

> **Tétel (Leibniz-szabály).** Ha az $f$ és $g$ függvények $n$-szer differenciálhatók az $a$ pontban ($n \in \mathbb{N}$, illetve $n = 0$-ra is), akkor az $f \cdot g$ szorzatfüggvény is $n$-szer differenciálható $a$-ban, és
> $$(fg)^{(n)}(a) = \sum_{k=0}^{n} \binom{n}{k} f^{(k)}(a)\, g^{(n - k)}(a).$$

*Bizonyítás ($n \in \mathbb{N}$-re teljes indukcióval; a változót/pontot a tömörség kedvéért elhagyjuk):*

- **Bázislépés ($n = 1$):**
  $$\sum_{k=0}^{1} \binom{1}{k} f^{(k)} g^{(1 - k)} = \binom{1}{0} f^{(0)} g' + \binom{1}{1} f' g^{(0)} = f g' + f' g = (fg)',$$
  ami éppen a szorzatfüggvény differenciálási szabálya (szorzatszabály). *(Megjegyzés: $n = 0$-ra $\binom{0}{0}f^{(0)}g^{(0)} = fg$ szintén teljesül.)*

- **Indukciós feltevés:** Tegyük fel, hogy valamely $n \in \mathbb{N}$ esetén minden $n$-szer differenciálható $f, g$ függvényre igaz:
  $$(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n - k)}.$$

- **Indukciós lépés ($n \to n + 1$):** Legyen $f$ és $g$ $(n + 1)$-szer differenciálható az $a$ pontban. Ekkor $f$ és $g$ $n$-szer differenciálható $a$ egy környezetében, tehát azon a környezeten fennáll az indukciós feltevés. Mivel az összeg minden $f^{(k)} g^{(n - k)}$ tagja differenciálható $a$-ban, az összeg- és a szorzatszabály alapján $(fg)^{(n)}$ is differenciálható $a$-ban:
  $$\begin{aligned}
  (fg)^{(n + 1)} &= \bigl((fg)^{(n)}\bigr)' = \sum_{k=0}^{n} \binom{n}{k} \bigl(f^{(k)} g^{(n - k)}\bigr)' \\
  &= \sum_{k=0}^{n} \binom{n}{k} \left(f^{(k + 1)} g^{(n - k)} + f^{(k)} g^{(n - k + 1)}\right) \\
  &= \sum_{k=0}^{n} \binom{n}{k} f^{(k + 1)} g^{(n - k)} + \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n + 1 - k)}.
  \end{aligned}$$
  Az első összegben végezzük el a $j = k + 1$ indexeltolást ($j$ ekkor $1$-től $n + 1$-ig fut, és $k = j - 1$), a második összegben pedig nevezzük át a futóindexet $k$-ról $j$-re:
  $$(fg)^{(n + 1)} = \sum_{j=1}^{n + 1} \binom{n}{j - 1} f^{(j)} g^{(n + 1 - j)} + \sum_{j=0}^{n} \binom{n}{j} f^{(j)} g^{(n + 1 - j)}.$$
  Válasszuk le az első összeg $j = n + 1$-es és a második összeg $j = 0$-ás tagját, a középső ($1 \le j \le n$) tagokat pedig vonjuk össze:
  $$(fg)^{(n + 1)} = \binom{n}{0} f^{(0)} g^{(n + 1)} + \sum_{j=1}^{n} \left[\binom{n}{j - 1} + \binom{n}{j}\right] f^{(j)} g^{(n + 1 - j)} + \binom{n}{n} f^{(n + 1)} g^{(0)}.$$
  Használjuk a Pascal-azonosságot, $\binom{n}{j - 1} + \binom{n}{j} = \binom{n + 1}{j}$ ($1 \le j \le n$), valamint hogy $\binom{n}{0} = 1 = \binom{n + 1}{0}$ és $\binom{n}{n} = 1 = \binom{n + 1}{n + 1}$:
  $$(fg)^{(n + 1)} = \sum_{j=0}^{n + 1} \binom{n + 1}{j} f^{(j)} g^{(n + 1 - j)}.$$

A teljes indukció elve szerint a Leibniz-szabály minden $n \in \mathbb{N}$-re igaz. $\blacksquare$

::: elmelet
**Elméleti háttér — az egységes struktúrák:**
- A 2/a rész két feltétele független szerepet tölt be: $g \circ f = \mathrm{id}_A$ az $f$ **injektivitását** (és $g$ szürjektivitását), míg $f \circ g = \mathrm{id}_B$ az $f$ **szürjektivitását** (és $g$ injektivitását) garantálja.
- A 2/c rész Leibniz-szabálya pontosan a binomiális tétel szerkezetét követi: $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^k b^{n-k}$, ami különösen hasznos polinom és exponenciális/trigonometrikus függvény szorzatának magasabb rendű deriválásánál.
:::

---

## 3. feladat

a) Határozza meg az $a_n = (-1)^n\left(2 + \dfrac{3}{n}\right)$ és a $b_n = 1 + 2\cdot(-1)^{n+1} + (-1)^{\frac{n(n-1)}{2}}$ sorozatok $\liminf$-jét és $\limsup$-ját! *(5 pont)*

b) Határozza meg a következő két végtelen sor pontos összegét:
$$\sum_{n=2}^{\infty} \frac{7 \cdot 2^n}{3^{n-1}} \qquad \text{és} \qquad \sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)}!$$
*(5 pont)*

**Megoldás.**

### a) $\liminf$ és $\limsup$ meghatározása *(5 pont)*

Emlékeztető: egy korlátos sorozat $\limsup$-ja a legnagyobb, $\liminf$-je pedig a legkisebb sűrűsödési értéke (konvergens részsorozatok határértékei közül a legnagyobb, illetve legkisebb).

#### 1. Az $(a_n)$ sorozat: $\mathbf{\liminf\limits_{n\to\infty} a_n = -2}$, $\mathbf{\limsup\limits_{n\to\infty} a_n = 2}$

Bontsuk fel a természetes számok halmazát páros és páratlan indexekre (ez két diszjunkt részsorozat, amelyek lefedik $\mathbb{N}$-et):
- **Páros indexek ($n = 2k$, $k \in \mathbb{N}$):** $(-1)^{2k} = 1$, így
  $$a_{2k} = 2 + \frac{3}{2k} \xrightarrow{k \to \infty} 2.$$
- **Páratlan indexek ($n = 2k - 1$, $k \in \mathbb{N}$):** $(-1)^{2k - 1} = -1$, így
  $$a_{2k - 1} = -\left(2 + \frac{3}{2k - 1}\right) \xrightarrow{k \to \infty} -2.$$

Bármely konvergens részsorozatnak vagy végtelen sok páros, vagy végtelen sok páratlan indexű tagja van, így más sűrűsödési érték nem létezhet. Mivel $(a_n)$ korlátos ($|a_n| = 2 + \frac{3}{n} \le 5$), a sűrűsödési értékek halmaza $S_a = \{-2, 2\}$, ahonnan:
$$\liminf_{n \to \infty} a_n = \min S_a = -2, \qquad \limsup_{n \to \infty} a_n = \max S_a = 2.$$

#### 2. A $(b_n)$ sorozat: $\mathbf{\liminf\limits_{n\to\infty} b_n = -2}$, $\mathbf{\limsup\limits_{n\to\infty} b_n = 4}$

Vizsgáljuk a $(b_n)$ sorozat periodicitását!
- A $(-1)^{n+1}$ tag $2$ szerint periodikus (tehát $4$ szerint is).
- Az $\frac{n(n-1)}{2}$ kitevő paritása $4$ szerint periodikus, hiszen minden $n \in \mathbb{N}$-re:
  $$\frac{(n + 4)(n + 3)}{2} - \frac{n(n - 1)}{2} = \frac{(n^2 + 7n + 12) - (n^2 - n)}{2} = \frac{8n + 12}{2} = 4n + 6,$$
  amely páros egész szám. Így $(-1)^{\frac{(n+4)(n+3)}{2}} = (-1)^{\frac{n(n-1)}{2}}$, tehát $b_{n + 4} = b_n$ minden $n \in \mathbb{N}$-re.

Számítsuk ki egy teljes periódus négy tagját ($n = 4k + r$):

| $n \bmod 4$ | $1$ | $2$ | $3$ | $0$ (azaz $4$) |
| :---: | :---: | :---: | :---: | :---: |
| $2\cdot(-1)^{n+1}$ | $+2$ | $-2$ | $+2$ | $-2$ |
| $\frac{n(n-1)}{2}$ ($n = 1, 2, 3, 4$-re) | $0$ (páros) | $1$ (páratlan) | $3$ (páratlan) | $6$ (páros) |
| $(-1)^{\frac{n(n-1)}{2}}$ | $+1$ | $-1$ | $-1$ | $+1$ |
| $b_n = 1 + 2(-1)^{n+1} + (-1)^{\frac{n(n-1)}{2}}$ | **$4$** | **$-2$** | **$2$** | **$0$** |

A sorozat tehát végtelenül ismétli a $(4, -2, 2, 0)$ négyest (különösen korlátos). A négy állandó részsorozat lefedi $\mathbb{N}$-et, így a sűrűsödési értékek halmaza $S_b = \{-2, 0, 2, 4\}$. Ebből:
$$\liminf_{n \to \infty} b_n = \min S_b = -2, \qquad \limsup_{n \to \infty} b_n = \max S_b = 4.$$

---

### b) Végtelen sorok pontos összege *(5 pont)*

#### 1. Első sor: $\displaystyle\sum_{n=2}^{\infty} \frac{7 \cdot 2^n}{3^{n-1}} = \mathbf{28}$

Alakítsuk át az általános tagot mértani sor alakúra ($3^{n-1} = \frac{3^n}{3}$):
$$c_n = \frac{7 \cdot 2^n}{3^{n-1}} = 21 \cdot \left(\frac{2}{3}\right)^n.$$
Ez $q = \frac{2}{3}$ hányadosú mértani sor; mivel $|q| = \frac{2}{3} < 1$, a sor konvergens. Az összegzés $n = 2$-től indul, így az első tag:
$$c_2 = 21 \cdot \left(\frac{2}{3}\right)^2 = 21 \cdot \frac{4}{9} = \frac{28}{3}.$$
Az $N$-edik ($N \ge 2$) részletösszeg:
$$S_N = \sum_{n=2}^{N} 21 \left(\frac{2}{3}\right)^n = \frac{28}{3} \cdot \frac{1 - \left(\frac{2}{3}\right)^{N - 1}}{1 - \frac{2}{3}} = 28 \cdot \left(1 - \left(\frac{2}{3}\right)^{N - 1}\right).$$
Mivel $\lim_{N \to \infty} \left(\frac{2}{3}\right)^{N - 1} = 0$, a sor összege:
$$\sum_{n=2}^{\infty} \frac{7 \cdot 2^n}{3^{n-1}} = \lim_{N \to \infty} S_N = 28.$$

#### 2. Második sor: $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)} = \mathbf{\frac{1}{3}}$

Bontsuk az általános tagot parciális törtekre: keressük az
$$\frac{1}{(3n - 2)(3n + 1)} = \frac{A}{3n - 2} + \frac{B}{3n + 1}$$
alakot. Közös nevezőre hozva:
$$1 = A(3n + 1) + B(3n - 2) = (3A + 3B)n + (A - 2B).$$
Az együtthatók egyezéséből $A + B = 0 \implies B = -A$, és $A - 2(-A) = 3A = 1 \implies A = \frac{1}{3}$, $B = -\frac{1}{3}$. Tehát minden $n \ge 1$-re:
$$\frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right).$$

Írjuk fel az $N$-edik részletösszeget! Mivel az $(n + 1)$-edik tag első nevezője $3(n + 1) - 2 = 3n + 1$ megegyezik az $n$-edik tag második nevezőjével, a belső tagok teleszkopikusan kiejtik egymást:
$$\begin{aligned}
T_N &= \sum_{n=1}^{N} \frac{1}{(3n - 2)(3n + 1)} = \frac{1}{3}\sum_{n=1}^{N} \left(\frac{1}{3n - 2} - \frac{1}{3n + 1}\right) \\
&= \frac{1}{3}\left[\left(1 - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{7}\right) + \left(\frac{1}{7} - \frac{1}{10}\right) + \dots + \left(\frac{1}{3N - 2} - \frac{1}{3N + 1}\right)\right] \\
&= \frac{1}{3}\left(1 - \frac{1}{3N + 1}\right).
\end{aligned}$$
Mivel $\lim_{N \to \infty} \frac{1}{3N + 1} = 0$, a sor konvergens és pontos összege:
$$\sum_{n=1}^{\infty} \frac{1}{(3n - 2)(3n + 1)} = \lim_{N \to \infty} T_N = \frac{1}{3}(1 - 0) = \frac{1}{3}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — sűrűsödési értékek és nevezetes sorok:**
- Ha $\mathbb{N} = I_1 \cup \dots \cup I_r$ végtelen indexhalmazokra való véges felbontás, és az egyes indexhalmazokon a részsorozatok $L_1, \dots, L_r$ értékekhez tartanak, akkor a teljes sorozat sűrűsödési értékeinek halmaza pontosan $\{L_1, \dots, L_r\}$.
- Mértani sornál a kezdőindex ellenőrzése kulcsfontosságú: $\sum_{n=k}^\infty c q^n = \frac{cq^k}{1 - q}$ ($|q| < 1$). Teleszkopikus soroknál a részletösszeg zárt alakját kell felírni, majd annak $N \to \infty$ határértékét venni.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a Bolzano–Weierstrass-tételt (minden korlátos valós sorozatnak van konvergens részsorozata)! *(10 pont)*

b) Definiálja egy $f$ függvény $a$ pont körüli $n$-edfokú Taylor-polinomját, és igazolja annak egyértelműségét! Mondja ki és bizonyítsa a Taylor-formulát Lagrange- és Cauchy-féle maradéktaggal! *(10 pont)*

**Megoldás.**

### a) A Bolzano–Weierstrass-tétel *(10. tétel 1. rész)*

> **Tétel (Bolzano–Weierstrass-tétel).** Minden korlátos valós sorozatnak van konvergens részsorozata.

A bizonyításhoz először igazolunk egy minden valós sorozatra érvényes segédtételt (lemmát).

> **Lemma.** Minden valós $(a_n)$ sorozatnak van monoton részsorozata.

*A lemma bizonyítása:*
Nevezzük az $a_k$ tagot (illetve a $k$ indexet) **kilátópontnak** (csúcselemnek), ha utána már egyetlen tag sem nagyobb nála, azaz
$$\forall m > k : \ a_m \le a_k.$$
Két eset lehetséges a kilátópontok számát tekintve:

1. **eset: végtelen sok kilátópont van.**
   Soroljuk fel a kilátópontok indexeit szigorúan növekvő sorrendben: $k_1 < k_2 < k_3 < \dots$. Mivel minden $j \in \mathbb{N}$ esetén $k_j$ kilátópont és $k_{j + 1} > k_j$, a kilátópont definíciója szerint:
   $$a_{k_{j + 1}} \le a_{k_j} \qquad (\forall j \in \mathbb{N}).$$
   Így az $(a_{k_j})_{j=1}^\infty$ részsorozat **monoton csökkenő**.

2. **eset: csak véges sok kilátópont van (esetleg egy sem).**
   Ekkor létezik olyan $s \in \mathbb{N}$ index, hogy egyetlen $m \ge s$ index sem kilátópont (ha van kilátópont, $s$ legyen a legnagyobb kilátópont indexénél eggyel nagyobb; ha nincs egy sem, legyen $s = 1$).
   Az, hogy egy $m \ge s$ index *nem* kilátópont, a definíció tagadása szerint pontosan azt jelenti:
   $$\exists m' > m : \ a_{m'} > a_m.$$
   Konstruáljuk meg rekurzívan a részsorozat indexeit:
   - Legyen $k_1 := s$.
   - Ha $k_j \ge s$ már definiált, akkor mivel $k_j$ nem kilátópont, választható olyan $k_{j + 1} > k_j$ index, amelyre $a_{k_{j + 1}} > a_{k_j}$ (és ekkor $k_{j + 1} > k_j \ge s$ is fennáll).
   Így egy $k_1 < k_2 < k_3 < \dots$ indexsorozatot kapunk, amelyre
   $$a_{k_1} < a_{k_2} < a_{k_3} < \dots,$$
   vagyis az $(a_{k_j})_{j=1}^\infty$ részsorozat **szigorúan monoton növekedő**.

Mindkét esetben találtunk monoton részsorozatot. Ezzel a lemmát bizonyítottuk. $\blacksquare$

*A Bolzano–Weierstrass-tétel bizonyítása:*
Legyen $(a_n)$ korlátos valós sorozat, vagyis létezik $K \in \mathbb{R}$, amelyre $|a_n| \le K$ minden $n \in \mathbb{N}$-re.
1. A fenti lemma szerint az $(a_n)$ sorozatnak létezik egy $(a_{k_j})_{j=1}^\infty$ **monoton** részsorozata.
2. Mivel az eredeti sorozat korlátos, minden részsorozata — így $(a_{k_j})$ is — korlátos ($|a_{k_j}| \le K$ minden $j$-re).
3. A monoton korlátos sorozatok konvergenciatétele szerint (amely a valós számok teljességi axiómájából következik: monoton növekedő esetben a határérték $\sup_j a_{k_j}$, csökkenő esetben $\inf_j a_{k_j}$) az $(a_{k_j})$ részsorozat **konvergens**.

Ezzel a Bolzano–Weierstrass-tételt bebizonyítottuk. $\blacksquare$

*(Megjegyzés: A tétel felezéses módszerrel is bizonyítható: ha $a_n \in [A, B]$ minden $n$-re, az intervallumot ismételten felezve mindig kiválasztjuk azt a felet, amelyben végtelen sok indexű tag van. Az így kapott $[A_k, B_k]$ egymásba skatulyázott korlátos zárt intervallumok hossza $\frac{B - A}{2^k} \to 0$, így a Cantor-féle tulajdonság szerinti közös $c$ pontjukhoz konvergál az $[A_k, B_k]$-kból szigorúan növő indexszel kiválasztott $a_{n_k}$ részsorozat.)*

---

### b) Taylor-polinom, egyértelműség és Taylor-formula *(38. tétel 1. rész)*

#### 1. Az $n$-edfokú Taylor-polinom definíciója és egyértelműsége

> **Definíció (Taylor-polinom).** Legyen az $f$ függvény $n$-szer differenciálható az $a \in \mathbb{R}$ pontban ($n \in \mathbb{N}_0$). Az $f$ függvény $a$ pont körüli **$n$-edfokú Taylor-polinomjának** nevezzük a következő, legfeljebb $n$-edfokú polinomot:
> $$T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

**A Taylor-polinom egyértelműségének igazolása (két szempontból):**

1. **Egyértelműség a deriváltak egyezése alapján:**
   Minden legfeljebb $n$-edfokú polinom felírható $(x - a)$ hatványai szerint:
   $$p(x) = \sum_{j=0}^{n} c_j (x - a)^j.$$
   Deriváljuk $p$-t $k$-szor ($0 \le k \le n$):
   - a $j < k$ fokú tagok $k$-adik deriváltja azonosan $0$;
   - a $j = k$ tag $k$-adik deriváltja $k!\,c_k$;
   - a $j > k$ fokú tagok $k$-adik deriváltja tartalmazza az $(x - a)^{j - k}$ tényezőt ($j - k \ge 1$), amely $x = a$ esetén $0$.
   Tehát minden $0 \le k \le n$-re
   $$p^{(k)}(a) = k!\,c_k.$$
   Így $p^{(k)}(a) = f^{(k)}(a)$ pontosan akkor teljesül minden $k = 0, 1, \dots, n$-re, ha $c_k = \frac{f^{(k)}(a)}{k!}$ minden $k$-ra, azaz **$p = T_n$ az egyetlen olyan legfeljebb $n$-edfokú polinom, amelynek $0$-adiktól $n$-edikig minden $a$-beli deriváltja megegyezik $f$-ével.**

2. **Egyértelműség a Peano-féle közelítési tulajdonság alapján:**
   Legyen $p$ és $q$ két olyan legfeljebb $n$-edfokú polinom, amelyre
   $$\lim_{x \to a} \frac{f(x) - p(x)}{(x - a)^n} = 0 \qquad \text{és} \qquad \lim_{x \to a} \frac{f(x) - q(x)}{(x - a)^n} = 0.$$
   Ekkor a különbségük, $r(x) = p(x) - q(x) = \sum_{k=0}^{n} d_k(x - a)^k$ is legfeljebb $n$-edfokú polinom, és
   $$\lim_{x \to a} \frac{r(x)}{(x - a)^n} = \lim_{x \to a} \frac{\bigl(f(x) - q(x)\bigr) - \bigl(f(x) - p(x)\bigr)}{(x - a)^n} = 0.$$
   Megmutatjuk indukcióval, hogy $d_0 = d_1 = \dots = d_n = 0$:
   - Ha $d_0 = \dots = d_{m - 1} = 0$ valamely $0 \le m \le n$-re, akkor $\frac{r(x)}{(x - a)^m} = d_m + d_{m+1}(x - a) + \dots + d_n(x - a)^{n-m}$.
   - Másrészt $x \neq a$-ra $\frac{r(x)}{(x - a)^m} = \frac{r(x)}{(x - a)^n} \cdot (x - a)^{n - m}$: ha $m < n$, akkor $(x - a)^{n - m} \to 0$, így a szorzat $0 \cdot 0 = 0$-hoz tart; ha $m = n$, akkor $(x - a)^{n - m} = 1$, így a szorzat $0 \cdot 1 = 0$-hoz tart.
   - Az $x \to a$ határérték a polinom-alakból $d_m$, tehát $d_m = 0$.
   Így $r \equiv 0$, azaz $p = q$.

   Megmutatjuk, hogy $T_n$-re valóban teljesül a $\lim_{x \to a}\frac{f(x) - T_n(x)}{(x - a)^n} = 0$ Peano-tulajdonság (ha $n \ge 1$, és $f$ $n$-szer differenciálható $a$-ban; $n = 0$-ra ehhez $f$ $a$-beli folytonossága szükséges): mivel $f^{(k)}(a) = T_n^{(k)}(a)$ minden $0 \le k \le n$-re, $n \ge 1$ esetén **$(n - 1)$-szeri** L'Hospital-szabállyal (minden lépés „$0/0$” alakú, és $f^{(n-1)}$ létezik $a$ egy környezetében):
   $$\lim_{x \to a}\frac{f(x) - T_n(x)}{(x - a)^n} \overset{(n-1)\times\text{L'H}}{=} \lim_{x \to a}\frac{f^{(n-1)}(x) - f^{(n-1)}(a) - f^{(n)}(a)(x - a)}{n!\,(x - a)} = \frac{1}{n!}\lim_{x \to a}\left(\frac{f^{(n-1)}(x) - f^{(n-1)}(a)}{x - a} - f^{(n)}(a)\right) = 0$$
   az $f^{(n)}(a)$ derivált definíciója alapján. *(Az utolsó lépésre nem szabad L'Hospital-szabályt alkalmazni, mert $f^{(n)}$ csak az $a$ pontban létezik feltétlenül!)* Következésképpen $T_n$ az **egyetlen** ilyen legfeljebb $n$-edfokú polinom.

---

#### 2. A Taylor-formula Lagrange- és Cauchy-féle maradéktaggal

> **Tétel (Taylor-formula).** Legyen $n \in \mathbb{N}_0$, $a \neq x \in \mathbb{R}$, és tegyük fel, hogy az $f$ függvény $(n + 1)$-szer differenciálható az $a$ és $x$ által határolt $I$ zárt intervallumon (zárt végpontokban féloldali deriváltat értve; valójában elég, ha $f^{(n)}$ folytonos $I$-n és $f^{(n+1)}$ létezik $I$ belsejében). Ekkor:
> 1. **(Lagrange-féle maradéktag):** Létezik olyan $c$ szigorúan $a$ és $x$ között, amelyre
>    $$f(x) = T_n(x) + \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n + 1} = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n + 1}.$$
> 2. **(Cauchy-féle maradéktag):** Létezik olyan $d$ szigorúan $a$ és $x$ között, amelyre
>    $$f(x) = T_n(x) + \frac{f^{(n+1)}(d)}{n!}(x - d)^n (x - a).$$

*Bizonyítás (az $a < x$ esetre; az $x < a$ eset szó szerint ugyanígy megy az $[x, a]$ intervallumon):*

Rögzítsük $a$-t és $x$-et ($a < x$), és tekintsük a $t \in [a, x]$ változó következő segédfüggvényét:
$$R(t) := \left[f(t) + \frac{f'(t)}{1!}(x - t) + \frac{f''(t)}{2!}(x - t)^2 + \dots + \frac{f^{(n)}(t)}{n!}(x - t)^n\right] - f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!}(x - t)^k - f(x).$$

1. **Végponti értékek:**
   - $t = x$ esetén minden $k \ge 1$ tagban $(x - x)^k = 0$, így $R(x) = f(x) - f(x) = 0$.
   - $t = a$ esetén $R(a) = T_n(x) - f(x)$, tehát $f(x) - T_n(x) = -R(a)$.

2. **$R$ folytonossága és deriváltja:**
   A feltétel szerint $R$ folytonos az $[a, x]$ zárt intervallumon és differenciálható az $(a, x)$ nyílt intervallumon. Deriváljuk $R(t)$-t $t$ szerint! A $k = 0$ tag deriváltja $f'(t)$, minden $1 \le k \le n$ tag deriváltja pedig a szorzatszabály szerint:
   $$\left(\frac{f^{(k)}(t)}{k!}(x - t)^k\right)' = \frac{f^{(k+1)}(t)}{k!}(x - t)^k + \frac{f^{(k)}(t)}{k!}\cdot k(x - t)^{k-1}\cdot(-1) = \frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k-1}.$$
   Összegezve $k = 0$-tól $n$-ig a belső tagok **teleszkopikusan** kiejtik egymást (minden tag második fele pontosan az előző tag első felének ellentettje), és kizárólag a $k = n$ tag első fele marad meg:
   $$R'(t) = f'(t) + \sum_{k=1}^{n} \left(\frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k-1}\right) = \frac{f^{(n+1)}(t)}{n!}(x - t)^n.$$

3. **A Lagrange-féle maradéktag levezetése:**
   Legyen $h(t) := (x - t)^{n + 1}$ ($t \in [a, x]$). Ekkor $h$ folytonos $[a, x]$-en, differenciálható $(a, x)$-en, $h(x) = 0$, $h(a) = (x - a)^{n + 1}$, és minden $t \in (a, x)$-re:
   $$h'(t) = -(n + 1)(x - t)^n \neq 0.$$
   Alkalmazzuk a **Cauchy-féle középértéktételt** az $R$ és $h$ függvényekre az $[a, x]$ intervallumon! Létezik olyan $c \in (a, x)$, amelyre
   $$\frac{R(x) - R(a)}{h(x) - h(a)} = \frac{R'(c)}{h'(c)}.$$
   Behelyettesítve a kiszámított értékeket és egyszerűsítve az $(x - c)^n \neq 0$ tényezővel:
   $$\frac{0 - R(a)}{0 - (x - a)^{n + 1}} = \frac{\dfrac{f^{(n+1)}(c)}{n!}(x - c)^n}{-(n + 1)(x - c)^n} = -\frac{f^{(n+1)}(c)}{(n + 1)!}.$$
   Innen
   $$R(a) = -\frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n + 1} \implies f(x) - T_n(x) = -R(a) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n + 1}.$$

4. **A Cauchy-féle maradéktag levezetése:**
   Most legyen $h_1(t) := x - t$ ($t \in [a, x]$). Ekkor $h_1(x) = 0$, $h_1(a) = x - a$, és $h_1'(t) = -1 \neq 0$ minden $t \in (a, x)$-re. Alkalmazzuk ismét a **Cauchy-féle középértéktételt** az $R$ és $h_1$ függvényekre az $[a, x]$-en! Létezik olyan $d \in (a, x)$, amelyre
   $$\frac{R(x) - R(a)}{h_1(x) - h_1(a)} = \frac{R'(d)}{h_1'(d)}, \qquad \text{azaz} \qquad \frac{-R(a)}{-(x - a)} = \frac{\dfrac{f^{(n+1)}(d)}{n!}(x - d)^n}{-1}.$$
   Átrendezve kapjuk:
   $$f(x) - T_n(x) = -R(a) = \frac{f^{(n+1)}(d)}{n!}(x - d)^n(x - a). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért kétféle maradéktag és mi a kapcsolat a középértéktételekkel?**
- A Taylor-formula $n = 0$ esete pontosan a Lagrange-féle középértéktétel: $f(x) = f(a) + f'(c)(x - a)$.
- A **Lagrange-maradéktag** a leggyakrabban használt alak numerikus hibabecslésekhez és pl. $e^x$, $\sin x$, $\cos x$ Taylor-sorának konvergenciájához, míg a **Cauchy-maradéktag** a Lagrange-maradéktag helyett szükséges például $\log(1 + x)$ Maclaurin-sorfejtésének a $(-1, 0)$ (speciálisan a $(-1, -\frac{1}{2}]$) intervallumon való igazolásához.
- Mindkét maradéktag ugyanannak a bizonyításnak a speciális esete a $h_p(t) = (x - t)^p$ ($p = n + 1$, illetve $p = 1$) választással (Schlömilch-féle maradéktag).
:::
