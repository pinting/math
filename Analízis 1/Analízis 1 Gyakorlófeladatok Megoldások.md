<!-- Generated file, do not edit! Source: Analízis 1/Gyakorlófeladatok/Megoldások/, regenerate with: make concat -->

# Minta vizsga 01 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #01 | Lefedett vizsgatételek: 1 (1. rész), 3, 14, 27, 32 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** megszüntethető és ugrásos szakadás, konvexitás megsértése lefelé irányuló végponti ugrással, maximum nemlétezése, kompozíció jobb oldali határértéke ($[f(x)]$), szuprémum, $e$-hez vezető határérték, mértani sor, sorok konvergenciájának szükséges feltétele, láncszabály ($\arctan$), Fermat-tétel megfordítása, Taylor-polinom, konvexitás második deriválttal, nevezetes trigonometrikus határérték, harmonikus közép.
- **Alaptételek (2. feladat):** $\sqrt{2}$ irracionalitása, abszolút érték és (fordított) háromszög-egyenlőtlenség; valós függvények globális és lokális tulajdonságai; derivált, féloldali deriváltak, differenciálhatóság $\implies$ folytonosság és ellenpélda ($|x|$).
- **Gyakorlati feladatok (3. feladat):** $\inf A$ és $\min A$ vizsgálata gyöktelenítéssel; többváltozós egyenlőtlenség AM–GM-mel és teljes négyzetek összegével.
- **Nagytételek (4. feladat):** $H \le G \le A$ bizonyítása Cauchy-féle kétirányú indukcióval és reciprokokkal, Bernoulli-egyenlőtlenség; Rolle-, Lagrange- és Cauchy-féle középértéktételek.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($1$) | **1/f** | **C** ($3$) | **1/k** | **N** |
| **1/b** | **B** (elsőfajú / ugrás) | **1/g** | **D** ($e^6$) | **1/l** | **A** ($1 + 2x + 2x^2$) |
| **1/c** | **N** | **1/h** | **B** ($1$) | **1/m** | **B** ($[2, +\infty)$) |
| **1/d** | **D** (N.L.) | **1/i** | **N** | **1/n** | **B** ($3/5$) |
| **1/e** | **B** ($1$) | **1/j** | **$\dfrac{2}{1 + 4x^2}$** | **1/o** | **A** ($3{,}2$) |

*Részletes indoklások:*

- **1/a — B ($1$).** Az ábrán $x \to -1 - 0$ esetén a bal oldali egyenes szakasz ($y = -x$) a $(-1, 1)$ üres karikához tart, és $x \to -1 + 0$ esetén a parabola ($y = x^2$) szintén a $(-1, 1)$ ponthoz tart. Így $\lim_{x \to -1 - 0} f(x) = \lim_{x \to -1 + 0} f(x) = 1$, ezért a kétoldali határérték létezik és $\lim_{x \to -1} f(x) = 1$. Az elszigetelt $f(-1) = 2$ függvényérték nem befolyásolja a határértéket *(az $x = -1$ pontban megszüntethető szakadás van)*.

- **1/b — B (elsőfajú (ugrás) szakadás).** Az $x = 1$ pontban a két féloldali határérték egyaránt létezik és véges, de különböző:
  $$\lim_{x \to 1 - 0} f(x) = \lim_{x \to 1 - 0} x^2 = 1, \qquad \lim_{x \to 1 + 0} f(x) = 2.$$
  Mivel mindkét féloldali határérték véges és $f(1 - 0) \neq f(1 + 0)$, az $x = 1$ helyen **elsőfajú (ugrás) szakadás** van.

- **1/c — N (nem).** A $[0, 1]$ zárt intervallum végpontjaiban $f(0) = 0$ és $f(1) = 0$, így a két végpontot összekötő húr az $y = 0$ vízszintes egyenes. Ugyanakkor például az $x = \frac{1}{2} \in (0, 1)$ felezőpontban
  $$f\!\left(\frac{1}{2}\right) = \left(\frac{1}{2}\right)^2 = \frac{1}{4} > 0 = \frac{1}{2}f(0) + \frac{1}{2}f(1).$$
  A grafikon tehát a húr **fölött** halad, mert a jobb végpontban a függvény lefelé ugrik. Következésképpen $f$ **nem** konvex a $[0, 1]$ intervallumon.

- **1/d — D (N.L.).** Vizsgáljuk $f$ értékeit a $[0, 3]$ intervallumon: $f(0) = 0$, $(0, 1)$-en $0 < f(x) < 1$, $f(1) = 0$, végül $(1, 3]$-n az $(1, 2)$ üres karikától a $(3, 1)$ pontig haladó szakaszon $1 \le f(x) < 2$. Tehát minden $x \in [0, 3]$-ra $f(x) < 2$, ugyanakkor $\lim_{x \to 1 + 0} f(x) = 2$. Így $\sup_{x \in [0, 3]} f(x) = 2$, de a $2$ értéket a függvény sehol nem veszi fel a $[0, 3]$ intervallumon, ezért $\max_{x \in [0, 3]} f(x)$ **nem létezik**.

- **1/e — B ($1$).** Ha $x \in (1, 3)$, akkor a jobb oldali egyenes szakaszon $1 < f(x) < 2$ teljesül (ahogy $x \to 1 + 0$, $f(x)$ szigorúan **alulról** tart $2$-höz). Emiatt minden $x \in (1, 3)$-ra az egészrész állandóan
  $$g\bigl(f(x)\bigr) = [f(x)] = 1,$$
  tehát $\lim_{x \to 1 + 0} g(f(x)) = 1$.

- **1/f — C ($3$).** Alakítsuk át a kifejezést:
  $$\frac{3n - 1}{n + 2} = \frac{3(n + 2) - 7}{n + 2} = 3 - \frac{7}{n + 2}.$$
  Minden $n \in \mathbb{N}^+$ esetén $3 - \frac{7}{n + 2} < 3$, tehát a $3$ felső korlát. Másrészt $\lim_{n \to \infty}\left(3 - \frac{7}{n + 2}\right) = 3$, így $3$-nál kisebb felső korlát nincs. Tehát a szuprémum $3$.

- **1/g — D ($e^6$).** Ismert, hogy $\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = e$. A $t = \frac{n}{2} \to +\infty$ jelöléssel:
  $$\left(1 + \frac{2}{n}\right)^{3n} = \left[\left(1 + \frac{1}{n/2}\right)^{n/2}\right]^6 \xrightarrow{n \to \infty} e^6.$$

- **1/h — B ($1$).** Ez egy konvergens mértani sor $a_0 = \frac{1}{3}$ kezdőtaggal és $q = \frac{2}{3}$ ($|q| < 1$) hányadossal:
  $$\sum_{n=0}^{\infty} \frac{2^n}{3^{n+1}} = \frac{1}{3}\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = \frac{1}{3}\cdot\frac{1}{1 - \frac{2}{3}} = \frac{1}{3}\cdot 3 = 1.$$

- **1/i — N (nem).** Az $a_n \to 0$ feltétel csak **szükséges**, de nem elégséges feltétele a $\sum_{n=1}^\infty a_n$ sor konvergenciájának. Klasszikus ellenpélda a harmonikus sor: $a_n = \frac{1}{n} \to 0$, mégis $\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$.

- **1/j — $\dfrac{2}{1 + 4x^2}$.** A láncszabály és az $(\arctan u)' = \frac{1}{1 + u^2}$ képlet alapján:
  $$\bigl(\arctan(2x)\bigr)' = \frac{1}{1 + (2x)^2} \cdot (2x)' = \frac{2}{1 + 4x^2}.$$

- **1/k — N (nem).** A Fermat-tétel csak szükséges feltétel; az $f'(0) = 0$ feltételből önmagában nem következik lokális szélsőérték. Ellenpélda: $f(x) = x^3$, ahol $f'(0) = 0$, de $f$ szigorúan monoton növekszik $\mathbb{R}$-en, így a $0$-ban nincs szélsőértéke.

- **1/l — A ($1 + 2x + 2x^2$).** Az $f(x) = e^{2x}$ deriváltjai a $0$-ban: $f(0) = 1$, $f'(x) = 2e^{2x} \implies f'(0) = 2$, $f''(x) = 4e^{2x} \implies f''(0) = 4$. A másodfokú Maclaurin- (Taylor-) polinom:
  $$T_2(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 = 1 + 2x + \frac{4}{2}x^2 = 1 + 2x + 2x^2.$$

- **1/m — B ($[2, +\infty)$).** Számítsuk ki a deriváltakat: $f'(x) = 3x^2 - 12x$, $f''(x) = 6x - 12 = 6(x - 2)$. A kétszer differenciálható $f$ egy intervallumon pontosan akkor konvex, ha ott $f''(x) \ge 0$; mivel $6(x - 2) \ge 0 \iff x \ge 2$, a legnagyobb ilyen intervallum (és a megadott opciók közül az egyetlen, amelyen $f$ konvex) a $[2, +\infty)$.

- **1/n — B ($3/5$).** A nevezetes $\lim_{t \to 0}\frac{\sin t}{t} = 1$ határértéket a $t = 3x \to 0$ helyettesítéssel alkalmazva:
  $$\lim_{x \to 0}\frac{\sin(3x)}{5x} = \frac{3}{5}\lim_{x \to 0}\frac{\sin(3x)}{3x} = \frac{3}{5} \cdot 1 = \frac{3}{5}.$$

- **1/o — A ($3{,}2$).** A definíció szerint a $2$ és a $8$ harmonikus közepe:
  $$H = \frac{2}{\frac{1}{2} + \frac{1}{8}} = \frac{2}{\frac{5}{8}} = \frac{16}{5} = 3{,}2.$$
  *(Összevetésül: mértani közepük $G = \sqrt{16} = 4$, számtani közepük $A = 5$, valóban $H < G < A$.)*

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Végpontbeli ugrás és konvexitás (1/c):* Egy nyílt intervallumon konvex, a végpontban véges féloldali határértékű függvény a végpontban **felfelé** ugorhat a konvexitás megőrzésével, de **lefelé** nem — lefelé ugráskor a végponttal húzott húrok a végpont közelében a grafikon alá kerülnek.
- *Egészrész-kompozíció határértéke (1/e):* Mivel $[y]$ az egész számokban nem folytonos (jobbról folytonos, balról ugrik), a $\lim [f(x)]$ számításakor döntő, hogy $f(x)$ alulról vagy felülről közelíti-e az egész határértéket.
- *Szükséges vs. elégséges feltételek (1/i, 1/k):* $\sum a_n$ konvergens $\implies a_n \to 0$, illetve ha $f$ differenciálható az $a$ pontban és $a$ lokális szélsőértékhely, akkor $f'(a) = 0$; egyik implikáció sem fordítható meg!
:::

---

## 2. feladat

a) Bizonyítsa be, hogy $\sqrt{2}$ irracionális! Definiálja a valós szám abszolút értékét, mondja ki és bizonyítsa a háromszög-egyenlőtlenséget és a fordított háromszög-egyenlőtlenséget! *(5 pont)*

b) Definiálja a valós függvény korlátosságát, (szigorú) monotonitását, paritását és periodicitását, valamint a lokális szélsőérték fogalmát! Adjon példát korlátos, de nem monoton, és szigorúan monoton, de nem korlátos elemi függvényre! *(5 pont)*

c) Definiálja az $f'(a)$ deriváltat és a féloldali deriváltakat! Bizonyítsa be, hogy ha $f$ differenciálható az $a$ pontban, akkor folytonos is ott, és mutasson ellenpéldát arra, hogy a megfordítás nem igaz! *(5 pont)*

**Megoldás.**

### a) A $\sqrt{2}$ irracionalitása, abszolút érték és a háromszög-egyenlőtlenségek

#### 1. $\sqrt{2}$ irracionalitása

> **Tétel.** Nincs olyan racionális szám, amelynek a négyzete $2$, azaz $\sqrt{2} \notin \mathbb{Q}$.

*Bizonyítás (indirekt, párossággal):*
Tegyük fel indirekt, hogy léteznek olyan $p, q \in \mathbb{Z}$ ($q \neq 0$) egész számok, amelyekre $\sqrt{2} = \frac{p}{q}$. Feltehetjük, hogy a tört már legegyszerűbb alakban van, különösen $p$ és $q$ **nem mindketten párosak** (különben $2$-vel addig egyszerűsítjük, amíg legalább az egyik páratlan lesz).

Négyzetre emelve és $q^2$-tel beszorozva:
$$2q^2 = p^2.$$
A bal oldal páros, tehát $p^2$ páros. Mivel páratlan szám négyzete páratlan ($(2k + 1)^2 = 4k^2 + 4k + 1$), ebből következik, hogy $p$ is páros: létezik $k \in \mathbb{Z}$, amelyre $p = 2k$. Behelyettesítve:
$$2q^2 = (2k)^2 = 4k^2 \implies q^2 = 2k^2.$$
Eszerint $q^2$ is páros, amiből ugyanúgy következik, hogy $q$ is páros. Ez ellentmond annak, hogy $p$ és $q$ nem mindketten párosak. Tehát $\sqrt{2} \notin \mathbb{Q}$. $\blacksquare$

#### 2. Abszolút érték és háromszög-egyenlőtlenségek

> **Definíció (abszolút érték).** Egy $x \in \mathbb{R}$ valós szám abszolút értéke:
> $$|x| = \begin{cases} x, & \text{ha } x \ge 0, \\ -x, & \text{ha } x < 0. \end{cases}$$

A definícióból közvetlenül adódik, hogy minden $x \in \mathbb{R}$-re $-|x| \le x \le |x|$, valamint minden $r \ge 0$-ra $|x| \le r \iff -r \le x \le r$.

> **Tétel (háromszög-egyenlőtlenség).** Minden $a, b \in \mathbb{R}$ esetén
> $$|a + b| \le |a| + |b|.$$

*Bizonyítás:*
A $-|x| \le x \le |x|$ tulajdonságot $a$-ra és $b$-re felírva:
$$-|a| \le a \le |a| \qquad \text{és} \qquad -|b| \le b \le |b|.$$
A két kettős egyenlőtlenséget összeadva:
$$-\bigl(|a| + |b|\bigr) \le a + b \le |a| + |b|.$$
Az $|x| \le r \iff -r \le x \le r$ ekvivalencia alapján ($x = a + b$, $r = |a| + |b| \ge 0$) ez pontosan azt jelenti, hogy $|a + b| \le |a| + |b|$. $\blacksquare$

> **Következmény (fordított háromszög-egyenlőtlenség).** Minden $a, b \in \mathbb{R}$ esetén
> $$\bigl|\,|a| - |b|\,\bigr| \le |a - b|.$$

*Bizonyítás:*
Írjuk $a$-t $a = (a - b) + b$ alakba, és alkalmazzuk a háromszög-egyenlőtlenséget:
$$|a| = |(a - b) + b| \le |a - b| + |b| \implies |a| - |b| \le |a - b|.$$
Az $a$ és $b$ szerepét felcserélve ugyanígy:
$$|b| = |(b - a) + a| \le |b - a| + |a| \implies |b| - |a| \le |b - a| = |a - b| \implies -|a - b| \le |a| - |b|.$$
A két egyenlőtlenség együtt $-|a - b| \le |a| - |b| \le |a - b|$, vagyis $\bigl||a| - |b|\bigr| \le |a - b|$. $\blacksquare$

---

### b) Valós függvények globális és lokális tulajdonságai

Legyen $f : D(f) \to \mathbb{R}$ egyváltozós valós függvény ($D(f) \subset \mathbb{R}$), és $A \subset D(f)$.

1. **Korlátosság:** Az $f$ függvény **alulról korlátos**, **felülről korlátos**, illetve **korlátos** az $A$ halmazon, ha az $f(A) = \{f(x) : x \in A\}$ képhalmaz alulról korlátos, felülről korlátos, illetve korlátos; vagyis $f$ korlátos $A$-n, ha létezik $K \in \mathbb{R}$, hogy minden $x \in A$-ra $|f(x)| \le K$.
2. **Monotonitás:** Az $f$ függvény az $A$ halmazon:
   - **monoton növekedő**, ha minden $x_1, x_2 \in A$, $x_1 < x_2$ esetén $f(x_1) \le f(x_2)$;
   - **szigorúan monoton növekedő**, ha $x_1 < x_2$ esetén $f(x_1) < f(x_2)$;
   - **monoton csökkenő**, ha $x_1 < x_2$ esetén $f(x_1) \ge f(x_2)$;
   - **szigorúan monoton csökkenő**, ha $x_1 < x_2$ esetén $f(x_1) > f(x_2)$.
3. **Paritás:** Ha $D(f)$ szimmetrikus a $0$-ra ($x \in D(f) \iff -x \in D(f)$), akkor $f$:
   - **páros**, ha minden $x \in D(f)$-re $f(-x) = f(x)$;
   - **páratlan**, ha minden $x \in D(f)$-re $f(-x) = -f(x)$.
4. **Periodicitás:** Az $f$ függvény **periodikus** a $p \neq 0$ periódussal, ha minden $x \in \mathbb{R}$-re $x \in D(f) \iff x + p \in D(f)$, és minden $x \in D(f)$-re $f(x + p) = f(x)$.
5. **Lokális szélsőérték:** Az $a \in D(f)$ pont az $f$ **lokális maximumhelye**, ha létezik olyan $\delta > 0$, hogy $B(a, \delta) = (a - \delta, a + \delta) \subset D(f)$, és minden $x \in B(a, \delta)$-ra $f(x) \le f(a)$. Hasonlóan, $a$ **lokális minimumhely**, ha $B(a, \delta) \subset D(f)$ és minden $x \in B(a, \delta)$-ra $f(x) \ge f(a)$. *(Ha $x \neq a$-ra szigorú egyenlőtlenség áll, akkor szigorú lokális maximum-, ill. minimumhelyről beszélünk.)*

**Példák elemi függvényekre ($\mathbb{R}$-en):**
- *Korlátos, de nem monoton:* $f(x) = \sin x$ (hiszen $|\sin x| \le 1$ minden $x \in \mathbb{R}$-re, de $\sin 0 = 0 < \sin\frac{\pi}{2} = 1 > \sin \pi = 0$, így nem monoton). *(Másik példa: $f(x) = \frac{1}{1 + x^2}$.)*
- *Szigorúan monoton, de nem korlátos:* $g(x) = x$ (vagy $g(x) = x^3$, ill. $g(x) = e^x$): ha $x_1 < x_2$, akkor $g(x_1) < g(x_2)$, de értékkészlete felülről — $x$ és $x^3$ esetén alulról is — nem korlátos.

---

### c) A derivált, féloldali deriváltak, és a differenciálhatóság–folytonosság kapcsolat

> **Definíció (derivált).** Az $f$ függvény **differenciálható** az $a \in \mathbb{R}$ pontban, ha $f$ értelmezve van $a$ egy környezetében, és létezik a
> $$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
> **véges** határérték. Az $f'(a) \in \mathbb{R}$ számot $f$ $a$-beli **deriváltjának** nevezzük.
>
> **Definíció (féloldali deriváltak).** Az $f$ **jobbról differenciálható** $a$-ban, ha értelmezve van egy $[a, a + \delta)$ intervallumon ($\delta > 0$), és létezik a véges
> $$f'_+(a) = \lim_{x \to a + 0} \frac{f(x) - f(a)}{x - a}$$
> határérték (**jobb oldali derivált**). Hasonlóan, $f$ **balról differenciálható** $a$-ban, ha értelmezve van egy $(a - \delta, a]$ intervallumon, és létezik a véges
> $$f'_-(a) = \lim_{x \to a - 0} \frac{f(x) - f(a)}{x - a}$$
> **bal oldali derivált**. *(A kétoldali $f'(a)$ pontosan akkor létezik, ha $f'_-(a)$ és $f'_+(a)$ is létezik és egyenlő.)*

> **Tétel.** Ha $f$ differenciálható az $a$ pontban, akkor $f$ folytonos az $a$ pontban.

*Bizonyítás:*
Mivel $f$ differenciálható $a$-ban, értelmezve van $a$ egy $B(a, \delta)$ környezetében, és $\lim_{x \to a}\frac{f(x) - f(a)}{x - a} = f'(a) \in \mathbb{R}$. Tetszőleges $x \in \dot{B}(a, \delta)$ esetén írjuk fel a következő azonosságot:
$$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a).$$
Mindkét tényezőnek van véges határértéke $x \to a$ esetén (rendre $f'(a)$ és $0$), így a határértékek szorzási szabálya alapján:
$$\lim_{x \to a} \bigl(f(x) - f(a)\bigr) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} \cdot \lim_{x \to a}(x - a) = f'(a) \cdot 0 = 0.$$
Ebből $\lim_{x \to a} f(x) = f(a)$, vagyis $f$ folytonos az $a$ pontban. $\blacksquare$

**Ellenpélda a megfordításra (folytonos $\not\Rightarrow$ differenciálható):**
Legyen $f(x) = |x|$ ($x \in \mathbb{R}$) az $a = 0$ pontban.
- *Folytonos a $0$-ban:* $\lim_{x \to 0} |x| = 0 = |0|$ (adott $\varepsilon > 0$-hoz $\delta = \varepsilon$ jó).
- *Nem differenciálható a $0$-ban:* $x \neq 0$ esetén a differenciahányados $\frac{|x| - |0|}{x - 0} = \frac{|x|}{x} = \operatorname{sgn}(x)$, így a féloldali deriváltak:
  $$f'_+(0) = \lim_{x \to 0 + 0} \frac{x}{x} = 1, \qquad f'_-(0) = \lim_{x \to 0 - 0} \frac{-x}{x} = -1.$$
  Mivel $f'_+(0) \neq f'_-(0)$, a kétoldali határérték nem létezik, tehát $f(x) = |x|$ nem differenciálható a $0$-ban. *(Egy másik típusú ellenpélda $g(x) = \sqrt[3]{x}$ a $0$-ban, ahol a differenciahányados határértéke $+\infty$, nem véges.)*

---

## 3. feladat

a) Legyen $A = \left\{\sqrt{n^2 + \sqrt[3]{n}} - n : n \in \mathbb{N}^+\right\}$. Igazolja, hogy $A$ alulról korlátos, határozza meg $\inf A$-t, és döntse el, hogy létezik-e $\min A$! *(5 pont)*

b) Igazolja, hogy minden $a, b, c \ge 0$ valós számra teljesül a
$$4abc \le a^2 + 2ab + b^2 c^4$$
egyenlőtlenség! *(5 pont)*

**Megoldás.**

### a) $\inf A$ és $\min A$ vizsgálata

**Eredmény: $A$ alulról korlátos, $\mathbf{\inf A = 0}$, és $\mathbf{\min A}$ nem létezik.**

*Levezetés:*
Jelölje $x_n = \sqrt{n^2 + \sqrt[3]{n}} - n$ minden $n \in \mathbb{N}^+$ esetén.

1. **Alulról korlátosság:**
   Mivel $n \ge 1$, ezért $\sqrt[3]{n} > 0$, amiből a négyzetgyökfüggvény szigorú monotonitása miatt:
   $$n^2 + \sqrt[3]{n} > n^2 \implies \sqrt{n^2 + \sqrt[3]{n}} > \sqrt{n^2} = n \implies x_n = \sqrt{n^2 + \sqrt[3]{n}} - n > 0.$$
   Az $A$ halmaz minden eleme szigorúan pozitív, tehát a $0$ alsó korlátja $A$-nak, így **$A$ alulról korlátos**.

2. **Az infimum meghatározása:**
   Bővítsük az $x_n$ kifejezést a konjugálttal (gyöktelenítés):
   $$x_n = \frac{\left(\sqrt{n^2 + \sqrt[3]{n}} - n\right)\left(\sqrt{n^2 + \sqrt[3]{n}} + n\right)}{\sqrt{n^2 + \sqrt[3]{n}} + n} = \frac{n^2 + \sqrt[3]{n} - n^2}{\sqrt{n^2 + \sqrt[3]{n}} + n} = \frac{n^{1/3}}{\sqrt{n^2 + n^{1/3}} + n}.$$
   Becsüljük a nevezőt alulról a $\sqrt{n^2 + n^{1/3}} > n$ egyenlőtlenséggel:
   $$0 < x_n = \frac{n^{1/3}}{\sqrt{n^2 + n^{1/3}} + n} < \frac{n^{1/3}}{n + n} = \frac{1}{2n^{2/3}}.$$
   Mivel $n \to \infty$ esetén $\frac{1}{2n^{2/3}} \to 0$, a rendőrelv szerint $\lim_{n \to \infty} x_n = 0$.

   Ellenőrizzük az infimum $\varepsilon$-os jellemzését $m = 0$-ra:
   - $0$ alsó korlátja $A$-nak ($x_n > 0$ minden $n \in \mathbb{N}^+$-ra);
   - tetszőleges $\varepsilon > 0$-hoz az $x_n \to 0$ határérték miatt létezik olyan $n \in \mathbb{N}^+$, amelyre $x_n < 0 + \varepsilon = \varepsilon$.

   Következésképpen $\mathbf{\inf A = 0}$.

3. **A minimum létezése:**
   Ha $\min A$ létezne, akkor szükségképpen $\min A = \inf A = 0$ és $0 \in A$ teljesülne. Az 1. pont szerint azonban minden $n \in \mathbb{N}^+$-ra $x_n > 0$, így $0 \notin A$. Ezért **$\min A$ nem létezik**. $\blacksquare$

---

### b) A $4abc \le a^2 + 2ab + b^2 c^4$ egyenlőtlenség igazolása

*1. bizonyítás (a számtani–mértani közép egyenlőtlenséggel):*

1. **Határeset ($a = 0$, $b = 0$ vagy $c = 0$):**
   Ha a három változó bármelyike $0$, akkor a bal oldal $4abc = 0$, míg a jobb oldal nemnegatív számok összegeként $a^2 + 2ab + b^2 c^4 \ge 0$, tehát az egyenlőtlenség nyilvánvalóan fennáll.

2. **Pozitív eset ($a, b, c > 0$):**
   Csoportosítsuk a jobb oldal tagjait:
   $$a^2 + 2ab + b^2 c^4 = \left(a^2 + b^2 c^4\right) + 2ab.$$
   Alkalmazzuk a kéttagú számtani–mértani egyenlőtlenséget ($x + y \ge 2\sqrt{xy}$) az $x = a^2 > 0$ és $y = b^2 c^4 > 0$ számokra:
   $$a^2 + b^2 c^4 \ge 2\sqrt{a^2 \cdot b^2 c^4} = 2abc^2.$$
   Ezt behelyettesítve:
   $$a^2 + 2ab + b^2 c^4 \ge 2abc^2 + 2ab = 2ab\left(c^2 + 1\right).$$
   Másrészt $(c - 1)^2 \ge 0 \implies c^2 + 1 \ge 2c$ (ami szintén AM–GM a $c^2$ és $1$ számokra). Mivel $2ab > 0$, ezzel szorozva az egyenlőtlenség iránya megmarad:
   $$2ab\left(c^2 + 1\right) \ge 2ab \cdot 2c = 4abc.$$
   A két becslést összekapcsolva minden $a, b, c > 0$-ra megkaptuk, hogy $4abc \le a^2 + 2ab + b^2 c^4$. $\blacksquare$

*2. bizonyítás (teljes négyzetek összegével — egyetlen sorban):*
Minden $a, b, c \ge 0$ valós számra:
$$\left(a^2 + 2ab + b^2 c^4\right) - 4abc = \left(a^2 - 2abc^2 + b^2 c^4\right) + \left(2abc^2 - 4abc + 2ab\right) = \left(a - bc^2\right)^2 + 2ab(c - 1)^2 \ge 0,$$
hiszen $(a - bc^2)^2 \ge 0$, $(c - 1)^2 \ge 0$ és $2ab \ge 0$. *(Innen az egyenlőség esetei is azonnal láthatók: $a = b$ és $c = 1$, illetve $a = 0$ és $bc = 0$.)* $\blacksquare$

::: elmelet
**Elméleti háttér — gyöktelenítés és kétlépcsős AM–GM:**
- Az $\inf H$ és $\min H$ közötti különbség klasszikus vizsgakérdés: $\min H$ pontosan akkor létezik, ha $\inf H$ létezik és $\inf H \in H$.
- Többváltozós egyenlőtlenségeknél érdemes a változók fokszámait az AM–GM egyenlőtlenséggel párosítani ($a^2$ és $b^2 c^4$ mértani közepe pontosan $abc^2$, amely közös $2ab$ tényezőt emeltet ki a $2ab$ taggal).
:::

---

## 4. feladat

a) Mondja ki a számtani, mértani és harmonikus közép közötti egyenlőtlenségeket ($H \le G \le A$), bizonyítsa a számtani–mértani egyenlőtlenséget (és vezesse le belőle a harmonikus–mértanit), továbbá mondja ki és bizonyítsa a Bernoulli-egyenlőtlenséget! *(10 pont)*

b) Mondja ki és bizonyítsa a Rolle-, a Lagrange- és a Cauchy-féle középértéktételt! *(10 pont)*

**Megoldás.**

### a) A közepek közötti egyenlőtlenségek és a Bernoulli-egyenlőtlenség

#### 1. A harmonikus, mértani és számtani közép közötti egyenlőtlenségek

> **Tétel ($H \le G \le A$).** Legyenek $a_1, a_2, \dots, a_n > 0$ pozitív valós számok ($n \in \mathbb{N}^+$). Ekkor a harmonikus, mértani és számtani közepükre teljesül:
> $$\underbrace{\frac{n}{\frac{1}{a_1} + \frac{1}{a_2} + \dots + \frac{1}{a_n}}}_{H} \le \underbrace{\sqrt[n]{a_1 a_2 \cdots a_n}}_{G} \le \underbrace{\frac{a_1 + a_2 + \dots + a_n}{n}}_{A},$$
> és bármelyik egyenlőtlenségben pontosan akkor áll egyenlőség, ha $a_1 = a_2 = \dots = a_n$.

*A számtani–mértani egyenlőtlenség ($G \le A$) bizonyítása (Cauchy-féle előre–hátra indukcióval):*

Jelölje $P_n$ azt az állítást, hogy bármely $n$ darab pozitív valós számra $\sqrt[n]{a_1 \cdots a_n} \le \frac{a_1 + \dots + a_n}{n}$, és egyenlőség pontosan akkor áll fenn, ha a számok mind egyenlők. ($P_1$ triviális.)

- **I. lépés ($P_2$ igaz):** Legyen $a, b > 0$. Mivel mindkét oldal pozitív:
  $$\sqrt{ab} \le \frac{a + b}{2} \iff 4ab \le (a + b)^2 \iff 0 \le a^2 - 2ab + b^2 = (a - b)^2,$$
  ami mindig igaz, és egyenlőség pontosan akkor áll, ha $(a - b)^2 = 0 \iff a = b$.

- **II. lépés (előrelépés: $P_m \implies P_{2m}$):** Tegyük fel, hogy $P_m$ igaz, és legyenek $a_1, \dots, a_{2m} > 0$. Osszuk őket két $m$-tagú csoportra, és jelölje
  $$\alpha = \sqrt[m]{a_1 \cdots a_m}, \qquad \beta = \sqrt[m]{a_{m+1} \cdots a_{2m}}.$$
  Az indukciós feltevés szerint $\alpha \le \frac{a_1 + \dots + a_m}{m}$ és $\beta \le \frac{a_{m+1} + \dots + a_{2m}}{m}$. Mivel $\sqrt[2m]{a_1 \cdots a_{2m}} = \sqrt{\alpha\beta}$, az I. lépést és az indukciós feltevést alkalmazva:
  $$\sqrt[2m]{a_1 \cdots a_{2m}} = \sqrt{\alpha\beta} \le \frac{\alpha + \beta}{2} \le \frac{1}{2}\left(\frac{a_1 + \dots + a_m}{m} + \frac{a_{m+1} + \dots + a_{2m}}{m}\right) = \frac{a_1 + \dots + a_{2m}}{2m}.$$
  Egyenlőség pontosan akkor áll, ha $\alpha = \beta$ és mindkét csoportban minden szám egyenlő (tehát minden szám $\alpha = \beta$, azaz $a_1 = \dots = a_{2m}$).
  Az I. és II. lépésből teljes indukcióval következik, hogy $P_{2^k}$ minden $k \in \mathbb{N}^+$-ra igaz.

- **III. lépés (visszalépés: ha $P_n$ igaz és $1 \le l < n$, akkor $P_l$ is igaz):** Legyenek $a_1, \dots, a_l > 0$, és jelölje $s = \frac{a_1 + \dots + a_l}{l} > 0$ a számtani közepüket. Egészítsük ki a számokat $n - l$ darab $s$-sel, és alkalmazzuk $P_n$-et az $a_1, \dots, a_l, \underbrace{s, \dots, s}_{n - l}$ számokra! A kiegészített sorozat számtani közepe
  $$\frac{a_1 + \dots + a_l + (n - l)s}{n} = \frac{ls + (n - l)s}{n} = s,$$
  így $P_n$ szerint:
  $$\sqrt[n]{a_1 \cdots a_l \cdot s^{n-l}} \le s.$$
  Mindkét oldalt $n$-edik hatványra emelve $a_1 \cdots a_l \cdot s^{n-l} \le s^n$, majd $s^{n-l} > 0$-val osztva $a_1 \cdots a_l \le s^l$, végül $l$-edik gyököt vonva:
  $$\sqrt[l]{a_1 \cdots a_l} \le s = \frac{a_1 + \dots + a_l}{l}.$$
  Egyenlőség pontosan akkor áll, ha $P_n$-ben egyenlőség állt, vagyis $a_1 = \dots = a_l = s$.

  Mivel minden $l \in \mathbb{N}^+$-hoz létezik $2^k > l$ kettőhatvány (pl. $k = l$, hiszen $2^l > l$), a II. és III. lépésből $P_l$ minden $l \in \mathbb{N}^+$-ra igaz. $\blacksquare$

*A harmonikus–mértani egyenlőtlenség ($H \le G$) levezetése:*
Alkalmazzuk a már bizonyított $G \le A$ egyenlőtlenséget a pozitív $\frac{1}{a_1}, \frac{1}{a_2}, \dots, \frac{1}{a_n}$ reciprokokra:
$$\sqrt[n]{\frac{1}{a_1} \cdot \frac{1}{a_2} \cdots \frac{1}{a_n}} \le \frac{\frac{1}{a_1} + \frac{1}{a_2} + \dots + \frac{1}{a_n}}{n},$$
azaz
$$\frac{1}{\sqrt[n]{a_1 a_2 \cdots a_n}} \le \frac{\frac{1}{a_1} + \dots + \frac{1}{a_n}}{n}.$$
Mindkét oldal pozitív, így reciprokot véve az egyenlőtlenség iránya megfordul:
$$\frac{n}{\frac{1}{a_1} + \dots + \frac{1}{a_n}} \le \sqrt[n]{a_1 a_2 \cdots a_n},$$
és egyenlőség pontosan akkor áll fenn, ha $\frac{1}{a_1} = \dots = \frac{1}{a_n} \iff a_1 = \dots = a_n$. $\blacksquare$

---

#### 2. A Bernoulli-egyenlőtlenség

> **Tétel (Bernoulli-egyenlőtlenség).** Ha $x \ge -1$ valós szám, akkor minden $n \in \mathbb{N}^+$ esetén (továbbá $x > -1$ esetén $n = 0$-ra is, ill. a $0^0 := 1$ megállapodással $x = -1$, $n = 0$-ra is)
> $$(1 + x)^n \ge 1 + nx.$$

*Bizonyítás (teljes indukcióval $n \in \mathbb{N}^+$-ra; $n = 0$, $x > -1$ esetén $(1 + x)^0 = 1 = 1 + 0 \cdot x$ közvetlenül teljesül):*
- **Kezdőlépés ($n = 1$):** $(1 + x)^1 = 1 + x = 1 + 1 \cdot x$, egyenlőséggel teljesül.
- **Indukciós feltevés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $(1 + x)^n \ge 1 + nx$.
- **Indukciós lépés ($n \to n + 1$):** Mivel $x \ge -1$, ezért $1 + x \ge 0$. Az indukciós feltevés mindkét oldalát a nemnegatív $(1 + x)$-szel szorozva az egyenlőtlenség iránya megmarad:
  $$(1 + x)^{n+1} = (1 + x)(1 + x)^n \ge (1 + x)(1 + nx) = 1 + nx + x + nx^2 = 1 + (n + 1)x + nx^2 \ge 1 + (n + 1)x,$$
  hiszen $nx^2 \ge 0$. A teljes indukció elve alapján az egyenlőtlenség minden $n \in \mathbb{N}^+$-ra igaz. $\blacksquare$

---

### b) A Rolle-, a Lagrange- és a Cauchy-féle középértéktétel

Mindhárom tételben legyen $a < b$ két valós szám. *(A bizonyításban felhasználjuk a Weierstrass-tételt és a Fermat-tételt: korlátos zárt intervallumon folytonos függvény felveszi a maximumát és minimumát, belső lokális szélsőértékhelyen pedig a differenciálható függvény deriváltja $0$.)*

#### 1. A Rolle-tétel

> **Tétel (Rolle-tétel).** Ha $f \in C[a, b]$, $f$ differenciálható az $(a, b)$ nyílt intervallumon, és $f(a) = f(b)$, akkor létezik olyan $c \in (a, b)$, amelyre
> $$f'(c) = 0.$$

*Bizonyítás:*
Ha $f$ állandó az $[a, b]$-n, akkor minden $c \in (a, b)$-re $f'(c) = 0$, az állítás triviális.

Ha $f$ nem állandó, akkor van olyan $x_0 \in (a, b)$, amelyre $f(x_0) \neq f(a)$.
- Ha $f(x_0) > f(a)$: mivel $f \in C[a, b]$, a **Weierstrass-tétel** szerint $f$ felveszi a maximumát valamely $c \in [a, b]$ pontban. Mivel $f(c) \ge f(x_0) > f(a) = f(b)$, a $c$ nem lehet sem $a$, sem $b$, tehát $c \in (a, b)$ **belső** maximumhely (így lokális maximumhely is). Mivel $f$ differenciálható $c$-ben, a **Fermat-tétel** szerint $f'(c) = 0$.
- Ha $f(x_0) < f(a)$: ugyanezzel a gondolatmenettel $f$ minimumhelye $c \in (a, b)$ belső pont, így ott $f'(c) = 0$. $\blacksquare$

#### 2. A Lagrange-féle középértéktétel

> **Tétel (Lagrange-féle középértéktétel).** Ha $f \in C[a, b]$ és $f$ differenciálható az $(a, b)$ nyílt intervallumon, akkor létezik olyan $c \in (a, b)$, amelyre
> $$f'(c) = \frac{f(b) - f(a)}{b - a}.$$

*Bizonyítás:*
Vezessük be a következő segédfüggvényt az $[a, b]$ intervallumon (ez $f$ és a két végpontot összekötő húr különbsége egy konstans erejéig):
$$g(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a) \qquad (x \in [a, b]).$$
Ellenőrizzük a Rolle-tétel feltételeit $g$-re:
1. $g \in C[a, b]$ (folytonos függvények különbsége);
2. $g$ differenciálható az $(a, b)$ nyílt intervallumon, és $g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}$;
3. $g(a) = f(a) - 0 = f(a)$ és $g(b) = f(b) - \frac{f(b) - f(a)}{b - a}(b - a) = f(a)$, tehát $g(a) = g(b)$.

A Rolle-tétel szerint létezik $c \in (a, b)$, amelyre $g'(c) = 0$, vagyis
$$f'(c) - \frac{f(b) - f(a)}{b - a} = 0 \implies f'(c) = \frac{f(b) - f(a)}{b - a}. \qquad \blacksquare$$

#### 3. A Cauchy-féle középértéktétel

> **Tétel (Cauchy-féle középértéktétel).** Ha $f, g \in C[a, b]$, mindkettő differenciálható az $(a, b)$ nyílt intervallumon, és minden $x \in (a, b)$-re $g'(x) \neq 0$, akkor $g(b) \neq g(a)$, és létezik olyan $c \in (a, b)$, amelyre
> $$\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}.$$

*Bizonyítás:*
1. Először belátjuk, hogy $g(b) \neq g(a)$: ha ugyanis $g(a) = g(b)$ teljesülne, akkor a Rolle-tétel szerint létezne $c_0 \in (a, b)$, amelyre $g'(c_0) = 0$, ami ellentmond a feltételnek.
2. Tekintsük most a következő segédfüggvényt:
   $$h(x) = f(x) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(x) - g(a)\bigr) \qquad (x \in [a, b]).$$
   Ekkor $h \in C[a, b]$, $h$ differenciálható $(a, b)$-n, továbbá
   $$h(a) = f(a) - 0 = f(a), \qquad h(b) = f(b) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(b) - g(a)\bigr) = f(a),$$
   tehát $h(a) = h(b)$.
3. A Rolle-tétel alapján létezik $c \in (a, b)$, amelyre $h'(c) = 0$, azaz
   $$f'(c) - \frac{f(b) - f(a)}{g(b) - g(a)}\,g'(c) = 0.$$
   Mivel $g'(c) \neq 0$, eloszthatunk vele, amiből
   $$\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — a középértéktételek hierarchiája:**
- A három tétel egymás általánosítása: a Cauchy-tétel $g(x) = x$ speciális esete a Lagrange-tétel, annak $f(a) = f(b)$ speciális esete a Rolle-tétel — a bizonyítás viszont fordított irányban, a Rolle-tételből építi fel a másik kettőt alkalmas segédfüggvénnyel.
- Fontos hibaforrás: a Cauchy-tétel **nem** bizonyítható úgy, hogy a Lagrange-tételt külön alkalmazzuk $f$-re és $g$-re, mert az két különböző közbülső $c_1, c_2$ pontot adna.
:::

# Minta vizsga 02 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #02 | Lefedett vizsgatételek: 1 (2. rész), 7 (1. rész), 16, 28, 35 (1. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** függőleges aszimptota és féloldali határértékek, másodfajú szakadás, infimum vs. minimum, monotonitás sérülése végponti ugrásnál, váltakozó előjelű halmaz infimuma, racionális/gyökös határérték, $\limsup$, teleszkopikus sor, szorzat- és láncszabály, Bolzano–Weierstrass-tétel, Weierstrass-tétel zártsági feltétele, logaritmus deriváltja, exponenciális határérték, Cauchy–Bunyakovszkij-egyenlőtlenség.
- **Alaptételek (2. feladat):** korlátok, max/min, teljességi axióma, $\sup$ $\varepsilon$-os jellemzése és $\inf$ létezése; pontozott környezet, torlódási pont és a függvényhatárérték egységes sémája; szorzat-, reciprok- és hányadosszabály deriválásra.
- **Gyakorlati feladatok (3. feladat):** sorozathatárérték $\varepsilon$–$n_\varepsilon$ bizonyítása racionális kifejezésre, és $\infty - \infty$ alakú határérték gyöktelenítéssel.
- **Nagytételek (4. feladat):** konvergens $\implies$ korlátos, monoton korlátos sorozat konvergenciája és az $e_n = (1 + 1/n)^n$ sorozat konvergenciája; konvexitás jellemzése $f'$ monotonitásával, $f''$ előjelével és az érintőegyenessel.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : (-\infty, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **D** ($+\infty$) | **1/f** | **B** ($-1$) | **1/k** | **I** |
| **1/b** | **A** ($-1$) | **1/g** | **B** ($1$) | **1/l** | **N** |
| **1/c** | **C** (másodfajú) | **1/h** | **C** ($2$) | **1/m** | **C** ($1$) |
| **1/d** | **A** ($-1$) | **1/i** | **B** ($1$) | **1/n** | **C** ($3$) |
| **1/e** | **N** | **1/j** | **$(2x + 3x^2)e^{3x}$** | **1/o** | **B** ($p = 2,\ q = 2$) |

*Részletes indoklások:*

- **1/a — D ($+\infty$).** Az ábrán $x \to 1 - 0$ esetén a bal oldali ág az $x = 1$ függőleges aszimptota mentén minden határon túl felfelé nő, tehát $\lim_{x \to 1 - 0} f(x) = +\infty$.

- **1/b — A ($-1$).** Ha $x$ jobbról közeledik $1$-hez ($x \to 1 + 0$), a jobb oldali ág az $(1, -1)$ üres karikához tart (az elszigetelt $f(1) = 1$ pont nem befolyásolja a jobb oldali határértéket), tehát $\lim_{x \to 1 + 0} f(x) = -1$.

- **1/c — C (másodfajú).** Elsőfajú szakadáshoz (megszüntethetőhöz vagy ugráshoz) mindkét féloldali határértéknek léteznie kell és **végesnek** kell lennie. Itt $\lim_{x \to 1 - 0} f(x) = +\infty$ nem véges, ezért az $x = 1$ helyen **másodfajú** szakadás van.

- **1/d — A ($-1$).** Az $[1, 3]$ intervallumon $f(1) = 1$, míg az $(1, 3]$ félig nyílt intervallumon a görbe szigorúan az $y = -1$ szint fölött halad és $x \to 1 + 0$ esetén $-1$-hez tart. Ezért $-1$ alsó korlátja az értékeknek, és $-1$-nél nagyobb alsó korlát nem létezik, tehát $\inf_{x \in [1, 3]} f(x) = -1$ *(a minimum nem létezik)*.

- **1/e — N (nem).** Bár a $(1, 3]$ intervallumon a görbe szigorúan monoton növekszik, az $[1, 3]$ zárt intervallum bal végpontjában $f(1) = 1$, míg például $x = 2 \in (1, 3]$ esetén $f(2) < 1$ (sőt $f(1{,}5) = 0 < 1$). Mivel $1 < 1{,}5$, mégis $f(1) > f(1{,}5)$, a függvény **nem** monoton növekedő az $[1, 3]$ intervallumon.

- **1/f — B ($-1$).** Vizsgáljuk $H$ elemeit $n$ paritása szerint:
  - páros $n$-re: $(-1)^n + \frac{1}{n} = 1 + \frac{1}{n} > 1$;
  - páratlan $n$-re: $(-1)^n + \frac{1}{n} = -1 + \frac{1}{n} > -1$.
  Minden elem nagyobb $-1$-nél, és a páratlan indexű elemek ($n = 2k - 1 \to \infty$) tartanak $-1$-hez, tehát $\inf H = -1$ *(minimum nincs)*.

- **1/g — B ($1$).** Mivel $x \to +\infty$ esetén $x > 0$, kiemelhetjük az $x^2 = \sqrt{x^4}$ vezető tagot:
  $$\frac{\sqrt{9x^4 + 5x^2 + 1}}{3x^2 - x + 7} = \frac{x^2\sqrt{9 + \frac{5}{x^2} + \frac{1}{x^4}}}{x^2\left(3 - \frac{1}{x} + \frac{7}{x^2}\right)} = \frac{\sqrt{9 + \frac{5}{x^2} + \frac{1}{x^4}}}{3 - \frac{1}{x} + \frac{7}{x^2}} \xrightarrow{x \to +\infty} \frac{\sqrt{9}}{3} = \frac{3}{3} = 1.$$

- **1/h — C ($2$).** Mivel $\frac{2n + 1}{n + 1} = \frac{2 + 1/n}{1 + 1/n} \to 2$:
  - a páros indexű részsorozat ($n = 2k$) tart $+2$-höz;
  - a páratlan indexű részsorozat ($n = 2k - 1$) tart $-2$-höz.
  A torlódási értékek halmaza $\{-2, 2\}$, így a legnagyobb torlódási érték $\limsup_{n \to \infty} (-1)^n \frac{2n+1}{n+1} = 2$.

- **1/i — B ($1$).** Parciális törtekre bontással $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, így az $N$-edik részletösszeg teleszkopikus:
  $$S_N = \sum_{n=1}^{N} \left(\frac{1}{n} - \frac{1}{n+1}\right) = 1 - \frac{1}{N + 1} \xrightarrow{N \to \infty} 1.$$
  A sor tehát konvergens és összege $1$.

- **1/j — $(2x + 3x^2)e^{3x}$.** A szorzat- és láncszabály szerint:
  $$\bigl(x^2 e^{3x}\bigr)' = (x^2)' e^{3x} + x^2 (e^{3x})' = 2x e^{3x} + x^2 \cdot 3e^{3x} = (2x + 3x^2)e^{3x}.$$

- **1/k — I (igen).** Ez pontosan a **Bolzano–Weierstrass-tétel** állítása.

- **1/l — N (nem).** A Weierstrass-féle maximumtételhez az intervallum **zártsága** lényeges. Ellenpélda: $f(x) = x$ a $(0, 1)$ nyílt intervallumon folytonos és korlátos ($0 < f(x) < 1$), szuprémuma $1$, de maximuma nincs.

- **1/m — C ($1$).** A láncszabállyal $f'(x) = \frac{1}{x^2 + 1} \cdot 2x = \frac{2x}{x^2 + 1}$, így $f'(1) = \frac{2 \cdot 1}{1^2 + 1} = 1$.

- **1/n — C ($3$).** A nevezetes $\lim_{t \to 0}\frac{e^t - 1}{t} = 1$ határérték alapján (ez éppen az $e^t$ függvény $0$-beli deriváltja, $e^0 = 1$, ezért L'Hospital-szabályra nincs szükség):
  $$\lim_{x \to 0}\frac{e^{3x} - 1}{x} = 3\lim_{x \to 0}\frac{e^{3x} - 1}{3x} = 3 \cdot 1 = 3.$$

- **1/o — B ($p = 2,\ q = 2$).** A Hölder-egyenlőtlenségben $\frac{1}{p} + \frac{1}{q} = 1$; a $p = q = 2$ választás pontosan a $\sum |a_k b_k| \le \sqrt{\sum a_k^2}\sqrt{\sum b_k^2}$ Cauchy–Bunyakovszkij-egyenlőtlenséget adja.

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Függőleges aszimptota és szakadás (1/a–1/c):* Ha egy pontban akár csak az egyik féloldali határérték $\pm\infty$ (vagy nem létezik), akkor a szakadás **másodfajú**.
- *Zárt vs. nyílt intervallum (1/e, 1/l):* Az $[1, 3]$ zárt intervallum végpontjában tett ugrás megbonthatja a $(1, 3]$-n fennálló monotonitást; a $(0, 1)$ nyílt intervallumon pedig elromlik a Weierstrass-tétel.
:::

---

## 2. feladat

a) Definiálja a felső/alsó korlát, maximum/minimum, szuprémum és infimum fogalmát, mondja ki a teljességi axiómát, valamint mondja ki és bizonyítsa a szuprémum $\varepsilon$-os jellemzését és az infimum létezését! *(5 pont)*

b) Definiálja a pontozott környezet és a torlódási pont fogalmát! Adja meg a $\lim_{x \to \alpha} f(x) = \beta$ függvényhatárérték egységes környezetes definícióját, és írja ki konkrétan a $\lim_{x \to a - 0} f(x) = +\infty$ és a $\lim_{x \to -\infty} f(x) = b \in \mathbb{R}$ eseteket! *(5 pont)*

c) Mondja ki és bizonyítsa a szorzat- és a hányadosszabályt differenciálható függvényekre (beleértve a reciprok szabályát is)! *(5 pont)*

**Megoldás.**

### a) Korlátosság, szuprémum, infimum és a teljességi axióma

Legyen $H \subset \mathbb{R}$ valós számhalmaz.

- **Felső és alsó korlát:** A $K \in \mathbb{R}$ szám $H$ **felső korlátja**, ha $\forall h \in H: h \le K$; a $k \in \mathbb{R}$ szám $H$ **alsó korlátja**, ha $\forall h \in H: h \ge k$. A $H$ halmaz felülről (alulról) korlátos, ha van felső (alsó) korlátja; korlátos, ha mindkettő teljesül.
- **Maximum és minimum:** Az $M \in \mathbb{R}$ szám $H$ **maximuma** ($\max H$), ha $M \in H$ és $M$ felső korlátja $H$-nak. Az $m \in \mathbb{R}$ szám $H$ **minimuma** ($\min H$), ha $m \in H$ és $m$ alsó korlátja $H$-nak.
- **Szuprémum és infimum:** Az $s \in \mathbb{R}$ szám $H$ **szuprémuma** ($\sup H$), ha $H$ **legkisebb felső korlátja** (azaz $s$ felső korlát, és minden $K$ felső korlátra $s \le K$). Az $m \in \mathbb{R}$ szám $H$ **infimuma** ($\inf H$), ha $H$ **legnagyobb alsó korlátja** (azaz $m$ alsó korlát, és minden $k$ alsó korlátra $k \le m$).

> **Teljességi axióma.** Minden nem üres, felülről korlátos $H \subset \mathbb{R}$ halmaznak létezik legkisebb felső korlátja ($\sup H \in \mathbb{R}$).

> **Tétel (a szuprémum $\varepsilon$-os jellemzése).** Legyen $H \subset \mathbb{R}$ nem üres és felülről korlátos, $s \in \mathbb{R}$. Ekkor $s = \sup H$ pontosan akkor, ha:
> 1. $\forall h \in H : h \le s$ ($s$ felső korlát);
> 2. $\forall \varepsilon > 0\ \exists h \in H : h > s - \varepsilon$.

*Bizonyítás:*
- **($\Rightarrow$):** Ha $s = \sup H$, akkor $s$ felső korlát (1.). Ha $\varepsilon > 0$, akkor $s - \varepsilon < s$, és mivel $s$ a legkisebb felső korlát, $s - \varepsilon$ nem felső korlátja $H$-nak; ennek definíciója szerint létezik $h \in H$, amelyre $h > s - \varepsilon$ (2.).
- **($\Leftarrow$):** Tegyük fel, hogy (1.) és (2.) teljesül. Ekkor $s$ felső korlát. Legyen $K < s$ tetszőleges, és válasszuk az $\varepsilon = s - K > 0$ számot! A (2.) feltétel szerint létezik $h \in H$, amelyre $h > s - \varepsilon = K$, tehát $K$ nem felső korlát. Így minden felső korlát $\ge s$, vagyis $s = \sup H$. $\blacksquare$

> **Tétel (az infimum létezése).** Minden nem üres, alulról korlátos $H \subset \mathbb{R}$ halmaznak létezik infimuma ($\inf H \in \mathbb{R}$).

*Bizonyítás:*
Tekintsük a tükrözött $-H = \{-h : h \in H\}$ halmazt! Mivel $H \neq \emptyset$, ezért $-H \neq \emptyset$. Ha $k$ alsó korlátja $H$-nak ($\forall h \in H: k \le h$), akkor $\forall h \in H: -h \le -k$, tehát $-k$ felső korlátja $-H$-nak. A teljességi axióma szerint létezik $M = \sup(-H) \in \mathbb{R}$. Állítjuk, hogy $m := -M = \inf H$:
1. Minden $h \in H$-ra $-h \in -H$, így $-h \le M \implies h \ge -M = m$, tehát $m$ alsó korlátja $H$-nak.
2. Ha $k$ tetszőleges alsó korlátja $H$-nak, akkor $-k$ felső korlátja $-H$-nak, így $M = \sup(-H) \le -k \implies k \le -M = m$.
Tehát $m = -M$ a legnagyobb alsó korlát, azaz $\inf H = -\sup(-H)$. $\blacksquare$

---

### b) Pontozott környezet, torlódási pont és a függvényhatárérték egységes definíciója

> **Definíció (pontozott környezet).** Egy $a \in \mathbb{R}$ pont $\delta > 0$ sugarú **pontozott környezete**:
> $$\dot{B}(a, \delta) = B(a, \delta) \setminus \{a\} = (a - \delta, a) \cup (a, a + \delta).$$
> A féloldali és végtelen pontozott környezetek megállapodás szerint:
> $$\dot{B}(a - 0, \delta) = (a - \delta, a), \qquad \dot{B}(a + 0, \delta) = (a, a + \delta),$$
> $$\dot{B}(+\infty, K) = B(+\infty, K) = (K, +\infty), \qquad \dot{B}(-\infty, K) = B(-\infty, K) = (-\infty, K) \qquad (K \in \mathbb{R}).$$

> **Definíció (torlódási pont).** Az $\alpha \in \overline{\mathbb{R}}$ elem az $A \subset \mathbb{R}$ halmaz **torlódási pontja**, ha $\alpha$ minden $U$ környezetében az $A$-nak végtelen sok pontja van *(ekvivalensen: minden $\dot{U}$ pontozott környezetére $\dot{U} \cap A \neq \emptyset$)*.

> **Definíció (a függvényhatárérték egységes környezetes sémája).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Azt mondjuk, hogy $\displaystyle\lim_{x \to \alpha} f(x) = \beta$, ha:
> 1. **(I)** az $f$ függvény értelmezve van $\alpha$ egy $\dot{U}_0$ pontozott környezetében ($\dot{U}_0 \subset D(f)$);
> 2. **(II)** a $\beta$ minden $V$ környezetéhez létezik $\alpha$-nak olyan $\dot{U} \subset \dot{U}_0$ pontozott környezete, hogy minden $x \in \dot{U}$ esetén $f(x) \in V$.

**A két konkrét eset kiírása:**
1. **$\displaystyle\lim_{x \to a - 0} f(x) = +\infty$** (itt $\dot{U} = (a - \delta, a)$, $V = (K, +\infty)$):
   - **(I)** létezik $\delta_0 > 0$, hogy $(a - \delta_0, a) \subset D(f)$;
   - **(II)** $\forall K \in \mathbb{R}\ \exists \delta > 0\ (\delta \le \delta_0)\ \forall x \in (a - \delta, a) : f(x) > K$.
2. **$\displaystyle\lim_{x \to -\infty} f(x) = b \in \mathbb{R}$** (itt $\dot{U} = (-\infty, K)$, $V = (b - \varepsilon, b + \varepsilon)$):
   - **(I)** létezik $K_0 \in \mathbb{R}$, hogy $(-\infty, K_0) \subset D(f)$;
   - **(II)** $\forall \varepsilon > 0\ \exists K \in \mathbb{R}\ (K \le K_0)\ \forall x < K : |f(x) - b| < \varepsilon$.

---

### c) Szorzat-, reciprok- és hányadosszabály

> **Tétel.** Ha az $f$ és $g$ függvények differenciálhatók az $a \in \mathbb{R}$ pontban, akkor:
> 1. $f \cdot g$ differenciálható $a$-ban, és $(f \cdot g)'(a) = f'(a)g(a) + f(a)g'(a)$;
> 2. ha $g(a) \neq 0$, akkor $\dfrac{1}{g}$ differenciálható $a$-ban, és $\left(\dfrac{1}{g}\right)'(a) = -\dfrac{g'(a)}{g(a)^2}$;
> 3. ha $g(a) \neq 0$, akkor $\dfrac{f}{g}$ differenciálható $a$-ban, és $\left(\dfrac{f}{g}\right)'(a) = \dfrac{f'(a)g(a) - f(a)g'(a)}{g(a)^2}$.

*Bizonyítás:*

1. **Szorzatszabály:** Mivel $f$ és $g$ differenciálható $a$-ban, értelmezve vannak $a$ egy közös környezetében, továbbá $g$ folytonos is $a$-ban, tehát $\lim_{x \to a} g(x) = g(a)$. Az $x \neq a$ pontokban adjunk hozzá és vonjunk ki $f(a)g(x)$-et a számlálóban:
   $$\begin{aligned}
   \frac{f(x)g(x) - f(a)g(a)}{x - a} &= \frac{f(x)g(x) - f(a)g(x) + f(a)g(x) - f(a)g(a)}{x - a} \\
   &= \frac{f(x) - f(a)}{x - a} \cdot g(x) + f(a) \cdot \frac{g(x) - g(a)}{x - a}.
   \end{aligned}$$
   Az $x \to a$ határértéket véve a határértékek műveleti szabályai szerint:
   $$(f \cdot g)'(a) = f'(a)g(a) + f(a)g'(a).$$

2. **Reciprok szabálya:** Mivel $g$ folytonos $a$-ban és $g(a) \neq 0$, az előjeltartás szerint $a$ egy környezetében $g(x) \neq 0$, így $\frac{1}{g}$ ott értelmezett. Ekkor $x \neq a$-ra:
   $$\frac{\frac{1}{g(x)} - \frac{1}{g(a)}}{x - a} = \frac{g(a) - g(x)}{(x - a)\,g(x)g(a)} = -\frac{g(x) - g(a)}{x - a} \cdot \frac{1}{g(x)g(a)}.$$
   Ha $x \to a$, az első tényező $-g'(a)$-hoz, a második (a $g$ folytonossága és $g(a) \neq 0$ miatt) $\frac{1}{g(a)^2}$-hez tart, tehát:
   $$\left(\frac{1}{g}\right)'(a) = -\frac{g'(a)}{g(a)^2}.$$

3. **Hányadosszabály:** Írjuk $\frac{f}{g}$-t $f \cdot \frac{1}{g}$ alakba, és alkalmazzuk az 1. és a 2. pontot:
   $$\left(\frac{f}{g}\right)'(a) = \left(f \cdot \frac{1}{g}\right)'(a) = f'(a) \cdot \frac{1}{g(a)} + f(a) \cdot \left(-\frac{g'(a)}{g(a)^2}\right) = \frac{f'(a)g(a) - f(a)g'(a)}{g(a)^2}. \qquad \blacksquare$$

---

## 3. feladat

a) Adja meg az
$$a_n = \frac{3n^3 - 2n^2}{4n^3 - 613}$$
sorozat határértékét, és a határérték definíciója alapján adott $\varepsilon > 0$-hoz keressen alkalmas $n_\varepsilon$ küszöbindexet! *(7 pont)*

b) Számítsa ki a
$$\lim_{n \to \infty} \left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right)$$
határértéket! *(3 pont)*

**Megoldás.**

### a) Határérték és $n_\varepsilon$ küszöbindex keresése

**A határérték: $\mathbf{A = \dfrac{3}{4}}$.**
**Alkalmas küszöbindex tetszőleges $\varepsilon > 0$-hoz: $\mathbf{n_\varepsilon = \max\left\{16,\ \left\lfloor \dfrac{1}{\varepsilon} \right\rfloor + 1\right\}}$.**

*Levezetés:*
1. **A határérték meghatározása:**
   Osszuk el a számlálót és a nevezőt $n^3$-nal:
   $$a_n = \frac{3 - \frac{2}{n}}{4 - \frac{613}{n^3}} \xrightarrow{n \to \infty} \frac{3 - 0}{4 - 0} = \frac{3}{4}.$$

2. **Az eltérés átalakítása:**
   A definíció szerint adott $\varepsilon > 0$-hoz olyan $n_\varepsilon \in \mathbb{N}^+$ küszöbindexet kell találnunk, amelyre minden $n \ge n_\varepsilon$ esetén $\left|a_n - \frac{3}{4}\right| < \varepsilon$. Hozzuk közös nevezőre a különbséget:
   $$a_n - \frac{3}{4} = \frac{3n^3 - 2n^2}{4n^3 - 613} - \frac{3}{4} = \frac{4(3n^3 - 2n^2) - 3(4n^3 - 613)}{4(4n^3 - 613)} = \frac{1839 - 8n^2}{4(4n^3 - 613)}.$$

3. **Felülbecslés egyszerű $1/n$ alakkal:**
   - *Számláló:* Ha $n \ge 16$, akkor $8n^2 \ge 8 \cdot 256 = 2048 > 1839$, tehát
     $$|1839 - 8n^2| = 8n^2 - 1839 < 8n^2.$$
   - *Nevező:* Ha $n \ge 7$, akkor $4n^3 \ge 4 \cdot 343 = 1372 > 2 \cdot 613 = 1226$, vagyis $613 < 2n^3$, amiből
     $$4n^3 - 613 > 4n^3 - 2n^3 = 2n^3 > 0 \implies 4(4n^3 - 613) > 8n^3.$$

   A két becslést egyesítve minden $n \ge 16$ esetén:
   $$\left|a_n - \frac{3}{4}\right| = \frac{|1839 - 8n^2|}{4(4n^3 - 613)} < \frac{8n^2}{8n^3} = \frac{1}{n}.$$

4. **A küszöbindex igazolása:**
   Legyen adott $\varepsilon > 0$, és válasszuk az
   $$n_\varepsilon := \max\left\{16,\ \left\lfloor \frac{1}{\varepsilon} \right\rfloor + 1\right\} \in \mathbb{N}^+$$
   küszöbindexet! Ha $n \ge n_\varepsilon$, akkor egyszerre teljesül:
   - $n \ge 16$, így a fenti becslés érvényes: $\left|a_n - \frac{3}{4}\right| < \frac{1}{n}$;
   - $n \ge \left\lfloor \frac{1}{\varepsilon} \right\rfloor + 1 > \frac{1}{\varepsilon}$, amiből $\frac{1}{n} < \varepsilon$.
   Összevetve minden $n \ge n_\varepsilon$-re:
   $$\left|a_n - \frac{3}{4}\right| < \frac{1}{n} < \varepsilon.$$
   Ezzel a definíció alapján igazoltuk, hogy $\lim_{n \to \infty} a_n = \frac{3}{4}$. $\blacksquare$

---

### b) Gyökös különbség határértéke

**Eredmény: $\mathbf{0}$.**

*Levezetés:*
A kifejezés „$\infty - \infty$” határozatlan alakú ($n \ge 2$-re valós, hiszen $n^2 - 2 \ge 2 > 0$). Bővítsünk a konjugálttal (gyöktelenítés):
$$\sqrt{n^2 + 2} - \sqrt{n^2 - 2} = \frac{\left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right)\left(\sqrt{n^2 + 2} + \sqrt{n^2 - 2}\right)}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} = \frac{(n^2 + 2) - (n^2 - 2)}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} = \frac{4}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}}.$$
Mivel minden $n \ge 2$-re $\sqrt{n^2 + 2} > n$ és $\sqrt{n^2 - 2} > 0$, fennáll a
$$0 < \frac{4}{\sqrt{n^2 + 2} + \sqrt{n^2 - 2}} < \frac{4}{n}$$
becslés. Mivel $\lim_{n \to \infty} \frac{4}{n} = 0$, a rendőrelv szerint:
$$\lim_{n \to \infty} \left(\sqrt{n^2 + 2} - \sqrt{n^2 - 2}\right) = 0. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — $\varepsilon$–$n_\varepsilon$ becslési stratégia:**
- Racionális sorozatnál a közös nevezőre hozás után a számláló foka legalább eggyel kisebb a nevezőénél; ha egy rögzített $N_0$-tól a számlálót felülről $C_1 n^{k-1}$-nel, a nevezőt alulról $C_2 n^k$-val becsüljük, az eltérés $\frac{C}{n}$ alakra egyszerűsödik, amiből $n_\varepsilon = \max\{N_0, \lfloor C/\varepsilon \rfloor + 1\}$ azonnal adódik.
:::

---

## 4. feladat

a) Bizonyítsa be, hogy minden konvergens sorozat korlátos, továbbá hogy minden monoton és korlátos sorozat konvergens (határértéke $\sup$, ill. $\inf$)! Ennek alkalmazásával igazolja az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat konvergenciáját! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálható, illetve kétszer differenciálható függvények konvexitásának jellemzését az első derivált monotonitása, a második derivált előjele és az érintőegyenes segítségével! *(10 pont)*

**Megoldás.**

### a) Konvergens sorozat korlátossága, monoton korlátos sorozatok és az $(e_n)$ sorozat

#### 1. Minden konvergens sorozat korlátos

> **Tétel.** Ha az $(a_n)$ valós sorozat konvergens, akkor korlátos.

*Bizonyítás:*
Legyen $\lim_{n \to \infty} a_n = a \in \mathbb{R}$. Alkalmazzuk a konvergencia definícióját $\varepsilon = 1$-re: létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$ esetén $|a_n - a| < 1$. Ekkor a háromszög-egyenlőtlenség szerint minden $n \ge n_0$-ra:
$$|a_n| = |(a_n - a) + a| \le |a_n - a| + |a| < 1 + |a|.$$
Legyen
$$K := \max\bigl\{|a_1|,\ |a_2|,\ \dots,\ |a_{n_0 - 1}|,\ 1 + |a|\bigr\}$$
*(ha $n_0 = 1$, akkor $K := 1 + |a|$)*. Ekkor a sorozat első $n_0 - 1$ tagjára és az összes $n \ge n_0$ tagjára is teljesül $|a_n| \le K$, tehát $(a_n)$ korlátos. $\blacksquare$

#### 2. Monoton és korlátos sorozatok konvergenciája

> **Tétel.** Ha az $(a_n)$ sorozat monoton növekedő és felülről korlátos, akkor konvergens, és $\lim_{n \to \infty} a_n = \sup\{a_n : n \in \mathbb{N}^+\}$. Hasonlóan, ha $(a_n)$ monoton csökkenő és alulról korlátos, akkor konvergens, és $\lim_{n \to \infty} a_n = \inf\{a_n : n \in \mathbb{N}^+\}$.

*Bizonyítás:*
Tekintsük a monoton növekedő, felülről korlátos esetet! A $H = \{a_n : n \in \mathbb{N}^+\}$ halmaz nem üres és felülről korlátos, így a teljességi axióma szerint létezik $a := \sup H \in \mathbb{R}$.

Legyen $\varepsilon > 0$ tetszőleges. A szuprémum $\varepsilon$-os jellemzése szerint $a - \varepsilon$ nem felső korlátja $H$-nak, ezért létezik olyan $n_0 \in \mathbb{N}^+$ index, amelyre
$$a_{n_0} > a - \varepsilon.$$
Mivel $(a_n)$ monoton növekedő és $a$ felső korlátja $H$-nak, minden $n \ge n_0$ esetén:
$$a - \varepsilon < a_{n_0} \le a_n \le a < a + \varepsilon \implies |a_n - a| < \varepsilon.$$
Tehát $\lim_{n \to \infty} a_n = a = \sup\{a_n : n \in \mathbb{N}^+\}$.

A monoton csökkenő, alulról korlátos eset visszavezethető az előzőre a $b_n = -a_n$ sorozattal: ekkor $(b_n)$ monoton növekedő és felülről korlátos, tehát $b_n \to \sup\{-a_n\} = -\inf\{a_n\}$, amiből $a_n = -b_n \to \inf\{a_n\}$. $\blacksquare$

#### 3. Az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat konvergenciája

Megmutatjuk, hogy $(e_n)$ szigorúan monoton növekedő és felülről korlátos (például $4$-gyel), így a fenti tétel szerint konvergens.

1. **$(e_n)$ szigorúan monoton növekedő:**
   Alkalmazzuk a számtani–mértani közép közötti egyenlőtlenséget a következő $n + 1$ pozitív számra: $n$ darab $\left(1 + \frac{1}{n}\right)$ és egy darab $1$-es. Mivel $1 + \frac{1}{n} \neq 1$, az egyenlőtlenség szigorú:
   $$\sqrt[n+1]{\left(1 + \frac{1}{n}\right)^n \cdot 1} < \frac{n\left(1 + \frac{1}{n}\right) + 1}{n + 1} = \frac{n + 2}{n + 1} = 1 + \frac{1}{n + 1}.$$
   Mindkét oldalt $(n + 1)$-edik hatványra emelve:
   $$e_n = \left(1 + \frac{1}{n}\right)^n < \left(1 + \frac{1}{n + 1}\right)^{n+1} = e_{n+1}.$$

2. **$(e_n)$ felülről korlátos:**
   Vezessük be a $d_n = \left(1 + \frac{1}{n}\right)^{n+1}$ segédsorozatot, amelyre $\frac{1}{d_n} = \left(\frac{n}{n + 1}\right)^{n+1}$. Alkalmazzuk az AM–GM egyenlőtlenséget $n + 1$ darab $\frac{n}{n + 1}$ számra és egy darab $1$-esre (összesen $n + 2$ nem mind egyenlő pozitív szám):
   $$\sqrt[n+2]{\left(\frac{n}{n + 1}\right)^{n+1} \cdot 1} < \frac{(n + 1)\cdot\frac{n}{n + 1} + 1}{n + 2} = \frac{n + 1}{n + 2}.$$
   Az $(n + 2)$-edik hatványra emelve $\frac{1}{d_n} < \frac{1}{d_{n+1}}$, ahonnan reciprokot véve $d_n > d_{n+1}$, tehát $(d_n)$ szigorúan monoton csökkenő. Ebből minden $n \in \mathbb{N}^+$-ra:
   $$e_n < e_n \left(1 + \frac{1}{n}\right) = d_n \le d_1 = \left(1 + \frac{1}{1}\right)^2 = 4.$$

3. **Konvergencia:**
   Mivel $(e_n)$ szigorúan monoton növekedő és felülről korlátos ($2 = e_1 \le e_n < 4$), a 2. pont tétele alapján **konvergens**. Határértékét $e$-vel jelöljük ($2 < e \le 4$). $\blacksquare$

---

### b) Differenciálható és kétszer differenciálható függvények konvexitásának jellemzése

Legyen $I \subset \mathbb{R}$ nem elfajuló (legalább két pontú) intervallum, és $f : I \to \mathbb{R}$ differenciálható az $I$-n *(esetleges zárt végpontban a megfelelő féloldali deriváltat értve)*.

#### 1. Jellemzés az első derivált monotonitásával

> **Tétel.** Az $f$ függvény pontosan akkor **konvex** $I$-n, ha $f'$ **monoton növekedő** $I$-n (és pontosan akkor **szigorúan konvex**, ha $f'$ **szigorúan monoton növekedő** $I$-n).

*Bizonyítás:*
- **($\Rightarrow$):** Legyen $f$ konvex $I$-n, és $a < b$ ($a, b \in I$). Minden $x \in (a, b)$-re a konvexitás definíciója szerint $f(x) \le f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b)$, amiből átrendezéssel (és a pozitív $x - a$, ill. $b - x$ tényezőkkel való osztással) adódik a három húr lemma:
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a} \le \frac{f(b) - f(x)}{b - x}.$$
  A bal oldali egyenlőtlenségben $x \to a + 0$, a jobb oldaliban $x \to b - 0$ határátmenetet véve (a határérték rendezéstartása miatt):
  $$f'(a) \le \frac{f(b) - f(a)}{b - a} \le f'(b), \qquad (*)$$
  tehát $f'(a) \le f'(b)$, vagyis $f'$ monoton növekedő $I$-n. *(Szigorú konvexitás esetén tetszőleges közbülső $x_0 \in (a, b)$ ponttal $f'(a) \le \frac{f(x_0) - f(a)}{x_0 - a} < \frac{f(b) - f(a)}{b - a} \le f'(b)$, így $f'(a) < f'(b)$.)*

- **($\Leftarrow$):** Tegyük fel, hogy $f'$ monoton növekedő $I$-n, és legyenek $a < x < b$ ($a, b \in I$). Alkalmazzuk a Lagrange-féle középértéktételt az $[a, x]$ és $[x, b]$ intervallumokon! Léteznek $u \in (a, x)$ és $v \in (x, b)$ pontok úgy, hogy
  $$f'(u) = \frac{f(x) - f(a)}{x - a}, \qquad f'(v) = \frac{f(b) - f(x)}{b - x}.$$
  Mivel $u < x < v$, a feltevés szerint $f'(u) \le f'(v)$, tehát
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(x)}{b - x}.$$
  A pozitív $(x - a)(b - x)$ szorzattal beszorozva és rendezve:
  $$\bigl(f(x) - f(a)\bigr)(b - x) \le \bigl(f(b) - f(x)\bigr)(x - a) \implies f(x)(b - a) \le f(a)(b - a) + \bigl(f(b) - f(a)\bigr)(x - a),$$
  ahonnan $(b - a) > 0$-val osztva:
  $$f(x) \le f(a) + \frac{f(b) - f(a)}{b - a}(x - a),$$
  ami éppen $f$ konvexitásának definíciója. *(Ha $f'$ szigorúan monoton növekedő, akkor $f'(u) < f'(v)$, így szigorú egyenlőtlenség adódik.)* $\blacksquare$

#### 2. Jellemzés a második derivált előjelével

> **Tétel.** Ha $f$ kétszer differenciálható az $I$ intervallumon, akkor
> $$f \text{ konvex } I\text{-n} \iff f''(x) \ge 0 \text{ minden } x \in I\text{-re}.$$
> Továbbá ha $f''(x) > 0$ az $I$ minden belső pontjában, akkor $f$ szigorúan konvex $I$-n *(a megfordítás nem igaz, pl. $f(x) = x^4$-re $f''(0) = 0$)*.

*Bizonyítás:*
Az 1. tétel szerint $f$ pontosan akkor konvex $I$-n, ha $f'$ monoton növekedő $I$-n. Alkalmazva a monotonitási tételt a differenciálható $g = f'$ függvényre ($g' = f''$):
- $g$ pontosan akkor monoton növekedő $I$-n, ha $g' \ge 0$ az $I$-n (ugyanis ha $g$ növekedő, differenciahányadosai $\ge 0$, így $g' \ge 0$; megfordítva, ha $g' \ge 0$, a Lagrange-tétel miatt $g(b) - g(a) = g'(c)(b - a) \ge 0$ minden $a < b$-re);
- ha $g' = f'' > 0$ az $I$ belsejében, akkor a Lagrange-tétel miatt $g = f'$ szigorúan monoton növekedő $I$-n, amiből az 1. tétel szerint $f$ szigorúan konvex $I$-n. $\blacksquare$

#### 3. Jellemzés az érintőegyenessel

> **Tétel.** Az $I$-n differenciálható $f$ pontosan akkor konvex $I$-n, ha minden $a \in I$ pontban húzott érintőegyenes a grafikon **alatt** halad, azaz minden $a, x \in I$ esetén:
> $$f(x) \ge f(a) + f'(a)(x - a).$$

*Bizonyítás:*
- **($\Rightarrow$):** Legyen $f$ konvex $I$-n, és $a, x \in I$.
  - Ha $x = a$, egyenlőség áll.
  - Ha $x > a$, akkor a fenti $(*)$ bal oldali egyenlőtlenségéből (az $a < x$ párra) $f'(a) \le \frac{f(x) - f(a)}{x - a}$, ahonnan a pozitív $(x - a)$-val szorozva $f(x) \ge f(a) + f'(a)(x - a)$.
  - Ha $x < a$, akkor a $(*)$ jobb oldali egyenlőtlenségéből (az $x < a$ párra) $\frac{f(a) - f(x)}{a - x} \le f'(a)$, ahonnan a pozitív $(a - x)$-szel szorozva $f(a) - f(x) \le f'(a)(a - x)$, és átrendezve ismét $f(x) \ge f(a) + f'(a)(x - a)$.

- **($\Leftarrow$):** Tegyük fel, hogy minden $u, v \in I$-re $f(v) \ge f(u) + f'(u)(v - u)$. Legyenek $a < b$ ($a, b \in I$). A feltételt először $u = a, v = b$, majd $u = b, v = a$ választással felírva:
  $$f(b) - f(a) \ge f'(a)(b - a) \implies \frac{f(b) - f(a)}{b - a} \ge f'(a),$$
  $$f(a) - f(b) \ge f'(b)(a - b) \implies f(b) - f(a) \le f'(b)(b - a) \implies \frac{f(b) - f(a)}{b - a} \le f'(b).$$
  A kettőt összevetve $f'(a) \le f'(b)$, tehát $f'$ monoton növekedő $I$-n, így az 1. tétel alapján $f$ konvex $I$-n. $\blacksquare$

::: elmelet
**Elméleti háttér — a három jellemzés összekapcsolódása:**
- A bizonyítás lánca jól áttekinthető: a húrmeredekségek monotonitása adja a $(*)$ kettős egyenlőtlenséget, amely egyszerre bizonyítja az $f'$ monotonitását és az érintő alulmaradását; a visszairányokban pedig a Lagrange-tétel, illetve a két végponti érintő-egyenlőtlenség zárja be a kört.
- Konkáv függvényekre ugyanezek az ekvivalenciák fordított egyenlőtlenségekkel ($f'$ monoton csökkenő, $f'' \le 0$, érintők a grafikon fölött) teljesülnek, hiszen $f$ konkáv $\iff -f$ konvex.
:::

# Minta vizsga 03 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #03 | Lefedett vizsgatételek: 2, 8, 18, 30, 37)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** folytonos töréspont (nem differenciálható), féloldali határérték, konkávitás lefelé irányuló végponti ugrással, globális minimum, $\mathbb{Q}$ megszámlálhatósága, $n$-edik gyökös rendőrelv, logaritmikus nevezetes határérték, $\sum 1/n^2$ konvergenciája, láncszabály ($\arcsin$), inverz függvény deriváltja, hiperbolikus alapazonosság, inflexiós pont szükséges/elégséges feltétele, exponenciális differenciálegyenlet, konvex függvény folytonossága.
- **Alaptételek (2. feladat):** arkhimédészi és Cantor-féle tulajdonság levezetése a teljességi axiómából ellenpéldákkal; folytonosság, szakadási helyek osztályozása és kompozíció folytonossága; inverz függvény differenciálási szabálya.
- **Gyakorlati feladat (3. feladat):** rekurzív sorozatok ($a_{n+1} = \frac{1}{8} + a_n^2$ és $b_{n+1} = \frac{9}{10} + b_n^2$) monotonitása, korlátossága, konvergenciája és pontos határértéke.
- **Nagytételek (4. feladat):** rendőrelv, $\sqrt[n]{a} \to 1$, $\sqrt[n]{n} \to 1$, szorzat és hányados határértéktétele sorozatokra; L'Hospital-szabály kimondása, bizonyítása a „$0/0$”, $a + 0$ esetben, ellenpélda a megfordításra és két alkalmazás.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 2] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **I** | **1/k** | **A** ($1/6$) |
| **1/b** | **N** | **1/g** | **C** ($7$) | **1/l** | **B** ($\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$) |
| **1/c** | **C** ($2$) | **1/h** | **C** ($5$) | **1/m** | **C** ($x = 2$) |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **B** ($y(t) = C e^{3t}$) |
| **1/e** | **A** ($0$) | **1/j** | **$\dfrac{3}{\sqrt{1 - 9x^2}}$** | **1/o** | **I** |

*Részletes indoklások:*

- **1/a — I (igen).** Az $x = 0$ pontban a bal oldali szinuszos ív és a jobb oldali egyenes szakasz folytonosan csatlakozik:
  $$\lim_{x \to 0 - 0} f(x) = -\sin 0 = 0, \qquad \lim_{x \to 0 + 0} f(x) = 0, \qquad f(0) = 0.$$
  Mivel mindkét féloldali határérték egyenlő $f(0)$-lal, $f$ folytonos a $0$-ban.

- **1/b — N (nem).** Az $x = 0$ pontban a grafikonnak éles töréspontja van: a két féloldali derivált különböző, hiszen
  $$f'_-(0) = -\frac{\pi}{2}\cos 0 = -\frac{\pi}{2} < 0, \qquad f'_+(0) = 1 > 0.$$
  Mivel $f'_-(0) \neq f'_+(0)$, a függvény nem differenciálható a $0$-ban.

- **1/c — C ($2$).** Az $(1, 2]$ szakaszon $f(x) = 2 - (x - 1)^2$, így $x \to 1 + 0$ esetén a görbe az $(1, 2)$ üres karikába érkezik (az elszigetelt $f(1) = 1{,}5$ nem befolyásolja a jobb oldali határértéket): $\lim_{x \to 1 + 0} f(x) = 2$.

- **1/d — I (igen).** A $g(x) = 2 - (x - 1)^2$ parabola konkáv az $[1, 2]$ zárt intervallumon (hiszen $g''(x) = -2 < 0$), és $g(1) = 2$, $g(2) = 1$. Az $f$ függvény az $(1, 2]$ szakaszon megegyezik $g$-vel, a bal végpontban pedig lefelé ugrik: $f(1) = 1{,}5 < 2 = g(1)$, tehát $f(x) \le g(x)$ minden $x \in [1, 2]$-re. Így bármely $x_1 < x_2 \in [1, 2]$ és $\lambda \in (0, 1)$ esetén $\lambda x_1 + (1 - \lambda)x_2 \in (1, 2)$, ezért
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \ge \lambda g(x_1) + (1 - \lambda)g(x_2) \ge \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$-re egyenlőség áll.) Tehát $f$ konkáv az $[1, 2]$ intervallumon.

- **1/e — A ($0$).** A $[-2, 2]$ intervallum minden pontjában $f(x) \ge 0$ (hiszen $[-2, 0]$-n $-\sin\frac{\pi x}{2} \in [0, 1]$, $[0, 1)$-en $x \in [0, 1)$, $f(1) = 1{,}5$, $(1, 2]$-n $2 - (x - 1)^2 \in [1, 2)$), és a $0$ értéket fel is veszi ($f(-2) = f(0) = 0$). Így $\min_{x \in [-2, 2]} f(x) = 0$.

- **1/f — I (igen).** A $\mathbb{Q}$ halmaz megszámlálhatóan végtelen (pl. $\mathbb{Q} = \bigcup_{q=1}^{\infty} \left\{\frac{p}{q} : p \in \mathbb{Z}\right\}$, megszámlálható halmazok megszámlálható uniója).

- **1/g — C ($7$).** A rendőrelvvel: minden $n \in \mathbb{N}^+$-ra $7^n < 3^n + 7^n < 2 \cdot 7^n$, amiből $n$-edik gyököt vonva:
  $$7 < \sqrt[n]{3^n + 7^n} < 7\sqrt[n]{2}.$$
  Mivel $\sqrt[n]{2} \to 1$, a jobb oldal $7$-hez tart, tehát a rendőrelv szerint $\lim_{n \to \infty}\sqrt[n]{3^n + 7^n} = 7$.

- **1/h — C ($5$).** A nevezetes $\lim_{t \to 0}\frac{\log(1 + t)}{t} = 1$ határértékkel ($t = 5x \to 0$):
  $$\lim_{x \to 0}\frac{\log(1 + 5x)}{x} = 5\lim_{x \to 0}\frac{\log(1 + 5x)}{5x} = 5 \cdot 1 = 5.$$
  *(A L'Hospital-szabály ellenőrzésnek jó, de bizonyításnak körben forgó volna: a $(\log x)' = \frac{1}{x}$ képletet éppen ebből a nevezetes határértékből vezetjük le.)*

- **1/i — I (igen).** Minden $n \ge 2$ esetén $0 < \frac{1}{n^2} < \frac{1}{n(n - 1)} = \frac{1}{n - 1} - \frac{1}{n}$. Így a pozitív tagú sor részletösszegei felülről korlátosak: minden $N \ge 2$-re
  $$S_N = 1 + \sum_{n=2}^{N}\frac{1}{n^2} < 1 + \sum_{n=2}^{N}\left(\frac{1}{n - 1} - \frac{1}{n}\right) = 2 - \frac{1}{N} < 2$$
  (míg $N = 1$-re $S_1 = 1 < 2$). Mivel $(S_N)$ monoton növekedő és felülről korlátos, a sor konvergens *(összege $\frac{\pi^2}{6}$)*.

- **1/j — $\dfrac{3}{\sqrt{1 - 9x^2}}$.** A láncszabállyal és az $(\arcsin u)' = \frac{1}{\sqrt{1 - u^2}}$ képlettel:
  $$\bigl(\arcsin(3x)\bigr)' = \frac{1}{\sqrt{1 - (3x)^2}} \cdot (3x)' = \frac{3}{\sqrt{1 - 9x^2}}.$$

- **1/k — A ($1/6$).** Mivel $f'(x) = 3x^2 + 3 \ge 3 > 0$ minden $x \in \mathbb{R}$-re, $f$ szigorúan monoton növekedő és invertálható $\mathbb{R}$-en. Megfigyeljük, hogy $f(1) = 1^3 + 3\cdot 1 + 2 = 6$, tehát $f^{-1}(6) = 1$. Az inverz függvény deriválási szabálya szerint:
  $$(f^{-1})'(6) = \frac{1}{f'(1)} = \frac{1}{3 \cdot 1^2 + 3} = \frac{1}{6}.$$

- **1/l — B ($\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$).** A $\operatorname{ch} x = \frac{e^x + e^{-x}}{2}$ és $\operatorname{sh} x = \frac{e^x - e^{-x}}{2}$ definíciókból:
  $$\operatorname{ch}^2 x - \operatorname{sh}^2 x = \frac{e^{2x} + 2 + e^{-2x}}{4} - \frac{e^{2x} - 2 + e^{-2x}}{4} = \frac{4}{4} = 1.$$

- **1/m — C ($x = 2$).** Számítsuk ki az $f(x) = x e^{-x}$ függvény első és második deriváltját:
  $$f'(x) = (1 - x)e^{-x}, \qquad f''(x) = (-1)e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}.$$
  Mivel $e^{-x} > 0$ minden $x \in \mathbb{R}$-re, $f''(x) = 0 \iff x = 2$, továbbá $x < 2$ esetén $f''(x) < 0$ (konkáv), $x > 2$ esetén pedig $f''(x) > 0$ (konvex). Mivel $f''$ előjelet vált a $2$-ben, az $x = 2$ pont valóban inflexiós pontja $f$-nek.

- **1/n — B ($y(t) = C e^{3t}$).** Ha $y'(t) = 3y(t)$, akkor $\bigl(y(t)e^{-3t}\bigr)' = \bigl(y'(t) - 3y(t)\bigr)e^{-3t} = 0$, így $y(t)e^{-3t} = C$, azaz $y(t) = C e^{3t}$ ($C \in \mathbb{R}$), és minden ilyen függvény valóban megoldás.

- **1/o — I (igen).** Egy nyílt intervallumon konvex függvény minden belső pontjában két egyenes (húr és húrmeghosszabbítás) közé szorítható, így a rendőrelv miatt folytonos az intervallum minden pontjában.

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Konkávitás és végponti ugrás (1/d):* Pontosan tükörképe a konvexitásnak: egy nyílt intervallumon konkáv, a végpontban véges féloldali határértékű függvény a zárt végpontban **lefelé** ugorhat a konkávitás elvesztése nélkül (felfelé viszont nem).
- *Inflexiós pont (1/m):* Kétszer differenciálható függvénynél az $f''(a) = 0$ csak szükséges (de nem elégséges) feltétel; az inflexiós ponthoz görbületváltás szükséges. Ha $f''$ létezik $a$ egy pontozott környezetében, ehhez elegendő, ha $f''$ előjelet vált $a$-ban (speciálisan elegendő, ha az első nem nulla $k \ge 3$ rendű derivált létezik $a$-ban és $k$ páratlan).
:::

---

## 2. feladat

a) Mondja ki és a teljességi axiómából vezesse le az arkhimédészi tulajdonságot és a Cantor-féle közösrész-tulajdonságot (egymásba skatulyázott korlátos zárt intervallumok)! Adjon ellenpéldát arra, hogy mi romlik el, ha az intervallumok nem zártak vagy nem korlátosak! *(5 pont)*

b) Definiálja egy függvény pontbeli, féloldali és $H$ halmazon vett folytonosságát! Osztályozza a szakadási helyeket (megszüntethető, ugrás / elsőfajú, másodfajú), mindegyikre pontos példával, és bizonyítsa be, hogy két folytonos függvény kompozíciója is folytonos! *(5 pont)*

c) Mondja ki és bizonyítsa az inverz függvény differenciálási szabályát! *(5 pont)*

**Megoldás.**

### a) Arkhimédészi és Cantor-féle tulajdonság

#### 1. Az arkhimédészi tulajdonság

> **Tétel (arkhimédészi tulajdonság).** Minden $x \in \mathbb{R}$ valós számhoz létezik olyan $n \in \mathbb{N}^+$ természetes szám, amelyre $n > x$ *(vagyis $\mathbb{N}^+$ nem felülről korlátos)*.

*Bizonyítás (indirekt, a teljességi axiómával):*
Tegyük fel indirekt, hogy létezik olyan $x \in \mathbb{R}$, amelyre minden $n \in \mathbb{N}^+$ esetén $n \le x$. Ekkor a nem üres $\mathbb{N}^+$ halmaz felülről korlátos, tehát a **teljességi axióma** szerint létezik
$$c := \sup \mathbb{N}^+ \in \mathbb{R}.$$
Mivel $c$ felső korlátja $\mathbb{N}^+$-nak, minden $n \in \mathbb{N}^+$ esetén az $n + 1 \in \mathbb{N}^+$ számra is fennáll:
$$n + 1 \le c \implies n \le c - 1 \qquad (\forall n \in \mathbb{N}^+).$$
Eszerint $c - 1$ is felső korlátja $\mathbb{N}^+$-nak, pedig $c - 1 < c$, ami ellentmond annak, hogy $c$ a **legkisebb** felső korlát. $\blacksquare$

#### 2. A Cantor-féle közösrész-tulajdonság

> **Tétel (Cantor-féle közösrész-tulajdonság).** Ha $[a_1, b_1] \supset [a_2, b_2] \supset [a_3, b_3] \supset \dots$ egymásba skatulyázott korlátos zárt intervallumok sorozata ($a_n, b_n \in \mathbb{R}$, $a_n \le b_n$), akkor létezik közös pontjuk:
> $$\bigcap_{n=1}^{\infty} [a_n, b_n] \neq \emptyset.$$

*Bizonyítás (a teljességi axiómával):*
Az egymásba skatulyázottság miatt $a_1 \le a_2 \le a_3 \le \dots$ és $b_1 \ge b_2 \ge b_3 \ge \dots$, továbbá minden $n \in \mathbb{N}^+$-ra $a_n \le b_n$.

Tekintsük a bal végpontok $A = \{a_k : k \in \mathbb{N}^+\}$ halmazát! Ez nem üres, és állítjuk, hogy **minden $b_n$ felső korlátja $A$-nak**: rögzített $n$ és tetszőleges $k \in \mathbb{N}^+$ esetén:
- ha $k \le n$, akkor $a_k \le a_n \le b_n$;
- ha $k > n$, akkor $a_k \le b_k \le b_n$.

Speciálisan $b_1$ felső korlátja $A$-nak, így a **teljességi axióma** szerint létezik $c := \sup A \in \mathbb{R}$. Ekkor minden $n \in \mathbb{N}^+$ esetén:
- egyrészt $a_n \in A$, tehát $a_n \le \sup A = c$;
- másrészt $b_n$ felső korlátja $A$-nak, tehát $c = \sup A \le b_n$.

Így $a_n \le c \le b_n$, azaz $c \in [a_n, b_n]$ minden $n \in \mathbb{N}^+$-ra, tehát $c \in \bigcap_{n=1}^{\infty} [a_n, b_n] \neq \emptyset$. $\blacksquare$

**Ellenpéldák a feltételek elhagyására:**
- *Ha az intervallumok nem zártak:* $I_n = \left(0, \frac{1}{n}\right)$ ($n \in \mathbb{N}^+$) egymásba skatulyázott korlátos nyílt intervallumok, mégis $\bigcap_{n=1}^{\infty}\left(0, \frac{1}{n}\right) = \emptyset$: $x \le 0$ már $I_1$-ben sincs benne, $x > 0$-hoz pedig az arkhimédészi tulajdonság miatt létezik $n > \frac{1}{x}$, azaz $\frac{1}{n} < x$, így $x \notin I_n$.
- *Ha az intervallumok nem korlátosak:* $J_n = [n, +\infty)$ ($n \in \mathbb{N}^+$) egymásba skatulyázott zárt intervallumok, mégis $\bigcap_{n=1}^{\infty} [n, +\infty) = \emptyset$, mert az arkhimédészi tulajdonság szerint minden $x \in \mathbb{R}$-hez létezik $n > x$, így $x \notin J_n$.

---

### b) Folytonosság, szakadási helyek osztályozása és kompozíció folytonossága

#### 1. Folytonossági definíciók
- **Pontbeli folytonosság:** Az $f$ függvény **folytonos** az $a \in \mathbb{R}$ pontban, ha értelmezve van $a$ egy környezetében és $\lim_{x \to a} f(x) = f(a)$, azaz $\forall \varepsilon > 0\ \exists \delta > 0$ úgy, hogy $B(a, \delta) \subset D(f)$ és $\forall x \in B(a, \delta): |f(x) - f(a)| < \varepsilon$.
- **Féloldali folytonosság:** Az $f$ **jobbról**, illetve **balról folytonos** $a$-ban, ha értelmezve van egy $[a, a + \delta_0)$, ill. $(a - \delta_0, a]$ ($\delta_0 > 0$) intervallumon, és $\lim_{x \to a + 0} f(x) = f(a)$, ill. $\lim_{x \to a - 0} f(x) = f(a)$.
- **Folytonosság $H \subset D(f)$ halmazon:** Az $f$ **folytonos $H$-n** ($f \in C(H)$), ha $H$ minden $a$ pontjában folytonos a $H$-ra szorítkozva, azaz:
  $$\forall a \in H\ \forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in H : |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon.$$
  *(Izolált pontokban ez automatikusan teljesül; $H = [a, b]$ zárt intervallumon pontosan azt jelenti, hogy $(a, b)$ belső pontjaiban folytonos, $a$-ban jobbról, $b$-ben balról folytonos.)*

#### 2. Szakadási helyek osztályozása
Ha $f$ értelmezve van $a$ egy pontozott környezetében, de nem folytonos $a$-ban, akkor $a$ **szakadási helye** $f$-nek:
1. **Megszüntethető szakadás (elsőfajú):** létezik a véges $\lim_{x \to a} f(x) = b \in \mathbb{R}$ határérték, de $a \notin D(f)$ vagy $f(a) \neq b$.
   *Példa:* $f(x) = \frac{x^2 - 1}{x - 1}$ az $a = 1$ pontban ($\lim_{x \to 1} f(x) = 2$, de $1 \notin D(f)$), vagy $f(x) = (\operatorname{sgn} x)^2$ a $0$-ban.
2. **Ugrás (elsőfajú):** a kétoldali határérték nem létezik, de mindkét féloldali határérték létezik és véges, továbbá $f(a - 0) \neq f(a + 0)$.
   *Példa:* $f(x) = \operatorname{sgn}(x)$ a $0$-ban ($f(0 - 0) = -1 \neq 1 = f(0 + 0)$), vagy $[x]$ az egész helyeken.
3. **Másodfajú szakadás:** minden egyéb eset, azaz a két féloldali határérték közül legalább az egyik nem létezik vagy végtelen ($\pm\infty$).
   *Példa:* $f(x) = \frac{1}{x}$ a $0$-ban ($f(0 \pm 0) = \pm\infty$), vagy $f(x) = \sin\frac{1}{x}$ a $0$-ban (egyik féloldali határérték sem létezik).

#### 3. Folytonos függvények kompozíciója

> **Tétel.** Ha $g$ folytonos az $a$ pontban, és $f$ folytonos a $b = g(a)$ pontban, akkor az $f \circ g$ kompozíció folytonos az $a$ pontban.

*Bizonyítás ($\varepsilon$–$\delta$ módszerrel):*
Legyen $\varepsilon > 0$ tetszőleges.
1. Mivel $f$ folytonos a $b = g(a)$ pontban, létezik olyan $\eta > 0$, hogy $B(b, \eta) \subset D(f)$, és minden $y \in B(b, \eta)$-ra $|f(y) - f(b)| < \varepsilon$.
2. Mivel $g$ folytonos az $a$ pontban, ehhez az $\eta > 0$ számhoz létezik olyan $\delta > 0$, hogy $B(a, \delta) \subset D(g)$, és minden $x \in B(a, \delta)$-ra $|g(x) - g(a)| < \eta$, azaz $g(x) \in B(b, \eta) \subset D(f)$.

Így minden $x \in B(a, \delta)$ pontban $f(g(x))$ értelmezett, és az $y = g(x) \in B(b, \eta)$ választással:
$$\bigl|(f \circ g)(x) - (f \circ g)(a)\bigr| = \bigl|f(g(x)) - f(b)\bigr| < \varepsilon.$$
Tehát $f \circ g$ folytonos az $a$ pontban. $\blacksquare$

---

### c) Az inverz függvény differenciálási szabálya

> **Tétel (inverz függvény deriváltja).** Legyen $f$ szigorúan monoton és folytonos az $[a, b]$ ($a < b$) intervallumon (általános $I$ intervallum esetén egy $c$-t belsejében tartalmazó $[a, b] \subset I$ részintervallumra szorítkozva), $c \in (a, b)$ belső pont, és tegyük fel, hogy $f$ differenciálható $c$-ben és $f'(c) \neq 0$. Ekkor az $f^{-1}$ inverz függvény differenciálható a $d = f(c)$ pontban, és
> $$\bigl(f^{-1}\bigr)'(d) = \frac{1}{f'(c)} = \frac{1}{f'\bigl(f^{-1}(d)\bigr)}.$$

*Bizonyítás:*
Jelölje $\varphi := f^{-1}$. Mivel $f$ folytonos és szigorúan monoton $[a, b]$-n, az inverz függvény folytonosságáról szóló tétel szerint $\varphi$ értelmezett és folytonos az $f(a)$ és $f(b)$ által határolt zárt intervallumon, amelynek $d = f(c)$ belső pontja; így $\lim_{y \to d} \varphi(y) = \varphi(d) = c$.

Továbbá $\varphi$ szigorúan monoton (injektív), tehát minden $y \in D(\varphi) \setminus \{d\}$ pontban $\varphi(y) \neq \varphi(d) = c$. Ezért $y \in D(\varphi) \setminus \{d\}$-re az $y = f(\varphi(y))$ egyenlőséggel a $\varphi$ differenciahányadosa felírható a következő alakban:
$$\frac{\varphi(y) - \varphi(d)}{y - d} = \frac{\varphi(y) - c}{f\bigl(\varphi(y)\bigr) - f(c)} = \frac{1}{\dfrac{f\bigl(\varphi(y)\bigr) - f(c)}{\varphi(y) - c}}.$$
Definiáljuk a $h(x) := \frac{f(x) - f(c)}{x - c}$ függvényt $x \in [a, b] \setminus \{c\}$-re! Mivel $f$ differenciálható $c$-ben, $\lim_{x \to c} h(x) = f'(c) \neq 0$. Mivel $\lim_{y \to d} \varphi(y) = c$ és $\varphi(y) \neq c$ ($y \in D(\varphi) \setminus \{d\}$), az összetett függvény határértékére vonatkozó tétel szerint:
$$\lim_{y \to d} h\bigl(\varphi(y)\bigr) = \lim_{x \to c} h(x) = f'(c) \neq 0.$$
A hányados határértékére vonatkozó tételből végül:
$$\varphi'(d) = \lim_{y \to d} \frac{\varphi(y) - \varphi(d)}{y - d} = \lim_{y \to d} \frac{1}{h\bigl(\varphi(y)\bigr)} = \frac{1}{f'(c)} = \frac{1}{f'\bigl(\varphi(d)\bigr)}. \qquad \blacksquare$$

---

## 3. feladat

Legyen $a_1 = 0$, $a_{n+1} = \dfrac{1}{8} + a_n^2$, továbbá $b_1 = 0$, $b_{n+1} = \dfrac{9}{10} + b_n^2$ ($n \in \mathbb{N}^+$). Vizsgálja meg az $(a_n)$ és a $(b_n)$ sorozatokat monotonitás, korlátosság és konvergencia szempontjából! Amennyiben létezik a határértékük, adja meg a pontos értékét is! *(10 pont)*

**Megoldás.**

**Összefoglaló eredmény:**
- **Az $(a_n)$ sorozat szigorúan monoton növekedő, korlátos, konvergens, és pontos határértéke $\mathbf{\lim_{n \to \infty} a_n = \dfrac{2 - \sqrt{2}}{4}}$.**
- **A $(b_n)$ sorozat szigorúan monoton növekedő, alulról korlátos ($b_n \ge 0$), felülről nem korlátos, divergens, és tágabb értelemben vett határértéke $\mathbf{\lim_{n \to \infty} b_n = +\infty}$.**

---

### 1. Az $(a_n)$ sorozat vizsgálata

1. **A lehetséges határértékek (fixpontok) meghatározása:**
   Ha $(a_n)$ konvergens és $\lim_{n \to \infty} a_n = L \in \mathbb{R}$, akkor a rekurziós egyenletben $n \to \infty$ határátmenetet véve:
   $$L = \frac{1}{8} + L^2 \iff L^2 - L + \frac{1}{8} = 0.$$
   A másodfokú egyenlet két gyöke:
   $$L_{1,2} = \frac{1 \pm \sqrt{1 - \frac{1}{2}}}{2} = \frac{1 \pm \frac{\sqrt{2}}{2}}{2} = \frac{2 \pm \sqrt{2}}{4}.$$
   Jelölje $\alpha := \frac{2 - \sqrt{2}}{4} \approx 0{,}1464$ és $\beta := \frac{2 + \sqrt{2}}{4} \approx 0{,}8536$.

2. **Monotonitás és korlátosság teljes indukcióval:**
   Állítjuk, hogy minden $n \in \mathbb{N}^+$ esetén
   $$0 \le a_n < a_{n+1} < \alpha.$$
   - **Kezdőlépés ($n = 1$):** $a_1 = 0$, $a_2 = \frac{1}{8} + 0^2 = \frac{1}{8}$. Nyilván $0 \le a_1 < a_2$. Továbbá:
     $$\frac{1}{8} < \frac{2 - \sqrt{2}}{4} \iff \frac{1}{2} < 2 - \sqrt{2} \iff \sqrt{2} < \frac{3}{2} \iff 2 < \frac{9}{4},$$
     ami igaz. Így $0 \le a_1 < a_2 < \alpha$ teljesül.
   - **Indukciós lépés:** Tegyük fel, hogy valamely $k \in \mathbb{N}^+$-ra $0 \le a_k < a_{k+1} < \alpha$. Mivel az $f(x) = \frac{1}{8} + x^2$ függvény a $[0, +\infty)$ félegyenesen szigorúan monoton növekedő, alkalmazva az indukciós feltevésre:
     $$0 < \frac{1}{8} \le f(a_k) < f(a_{k+1}) < f(\alpha).$$
     Mivel $f(a_k) = a_{k+1}$, $f(a_{k+1}) = a_{k+2}$, és $\alpha$ fixpont, azaz $f(\alpha) = \alpha$, ebből kapjuk:
     $$0 \le a_{k+1} < a_{k+2} < \alpha.$$
   A teljes indukció elve alapján minden $n \in \mathbb{N}^+$-ra $0 \le a_n < a_{n+1} < \alpha$.

3. **Konvergencia és pontos határérték:**
   - $(a_n)$ **szigorúan monoton növekedő** ($a_n < a_{n+1}$);
   - $(a_n)$ **korlátos** ($0 \le a_n < \alpha$);
   - a monoton és korlátos sorozatok tétele szerint $(a_n)$ **konvergens**.
   Legyen $L = \lim_{n \to \infty} a_n$. Az 1. pont szerint $L \in \{\alpha, \beta\}$. Mivel minden $n$-re $a_n < \alpha$, a rendezés öröklődése miatt $L \le \alpha < \beta$, ezért kizárólag $L = \alpha$ lehetséges:
   $$\lim_{n \to \infty} a_n = \frac{2 - \sqrt{2}}{4}. \qquad \blacksquare$$

---

### 2. A $(b_n)$ sorozat vizsgálata

1. **Monotonitás:**
   Minden $n \in \mathbb{N}^+$-ra vizsgáljuk két szomszédos tag különbségét teljes négyzetté alakítással:
   $$b_{n+1} - b_n = b_n^2 - b_n + \frac{9}{10} = \left(b_n - \frac{1}{2}\right)^2 - \frac{1}{4} + \frac{9}{10} = \left(b_n - \frac{1}{2}\right)^2 + \frac{13}{20} \ge \frac{13}{20} > 0.$$
   Ezért $b_{n+1} > b_n$ minden $n \in \mathbb{N}^+$-ra, tehát $(b_n)$ **szigorúan monoton növekedő**.

2. **Korlátosság és divergencia ($+\infty$ határérték):**
   - *Alulról korlátos:* a monotonitás miatt $b_n \ge b_1 = 0$ minden $n \in \mathbb{N}^+$-ra.
   - *Felülről nem korlátos:* a $b_{k+1} - b_k \ge \frac{13}{20}$ egyenlőtlenséget $k = 1$-től $n - 1$-ig összegezve (teleszkopikus összeg):
     $$b_n - b_1 = \sum_{k=1}^{n-1} (b_{k+1} - b_k) \ge (n - 1)\cdot\frac{13}{20} \implies b_n \ge \frac{13(n - 1)}{20}.$$
     Mivel $\lim_{n \to \infty} \frac{13(n - 1)}{20} = +\infty$, a félrendőrelv alapján
     $$\lim_{n \to \infty} b_n = +\infty.$$
   A $(b_n)$ sorozat tehát felülről nem korlátos és **divergens** (véges határértéke nincs, tágabb értelemben vett határértéke $+\infty$). $\blacksquare$

::: elmelet
**Elméleti háttér — az $x_{n+1} = c + x_n^2$ rekurzió bifurkációja:**
- Az $L^2 - L + c = 0$ fixpontegyenlet diszkriminánsa $D = 1 - 4c$: ha $0 \le c < \frac{1}{4}$ (itt $c = \frac{1}{8}$), két különböző valós fixpont van, és $0$-ból indulva a sorozat a kisebbik fixponthoz konvergál (a $c = \frac{1}{4}$ határesetben egyetlen, kétszeres valós fixpont van, $L = \frac{1}{2}$, és a sorozat ehhez tart); ha $c > \frac{1}{4}$ (itt $c = \frac{9}{10}$), nincs valós fixpont, mert $x^2 - x + c \ge c - \frac{1}{4} > 0$, így a sorozat minden lépésben legalább $c - \frac{1}{4}$-gyel nő és $+\infty$-be tart.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a sorozatokra vonatkozó rendőrelvet, és alkalmazásával igazolja, hogy $\lim_{n \to \infty}\sqrt[n]{a} = 1$ ($a > 0$) és $\lim_{n \to \infty}\sqrt[n]{n} = 1$! Bizonyítsa be továbbá a konvergens sorozatok szorzatának és hányadosának határértékére vonatkozó tételeket! *(10 pont)*

b) Mondja ki a L'Hospital-szabályt („$0/0$” és „$\ast/\infty$” esetek)! Bizonyítsa a „$0/0$”, $\alpha = a + 0$, $\beta = b \in \mathbb{R}$ esetben! Adjon ellenpéldát arra, hogy a szabály megfordítása nem igaz, és alkalmazásával számítsa ki a
$$\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^2 \log x$$
határértékeket *(ahol $\log$ a természetes logaritmus)*! *(10 pont)*

**Megoldás.**

### a) Rendőrelv, nevezetes gyökhatárértékek, szorzat és hányados határértéke

#### 1. A rendőrelv (közrefogási elv)

> **Tétel (rendőrelv).** Ha létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$ esetén $a_n \le b_n \le c_n$, továbbá $\lim_{n \to \infty} a_n = \lim_{n \to \infty} c_n = L \in \mathbb{R}$, akkor $(b_n)$ is konvergens és $\lim_{n \to \infty} b_n = L$.

*Bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to L$ és $c_n \to L$, léteznek $n_1, n_2 \in \mathbb{N}^+$ küszöbindexek úgy, hogy:
- $n \ge n_1 \implies |a_n - L| < \varepsilon \implies L - \varepsilon < a_n$;
- $n \ge n_2 \implies |c_n - L| < \varepsilon \implies c_n < L + \varepsilon$.
Legyen $N := \max\{n_0, n_1, n_2\}$. Ekkor minden $n \ge N$ esetén mindhárom feltétel fennáll, így:
$$L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon \implies |b_n - L| < \varepsilon.$$
Tehát $\lim_{n \to \infty} b_n = L$. $\blacksquare$

#### 2. Konvergens sorozatok szorzatának és hányadosának határértéke

*(Segédállítás: ha $u_n \to 0$ és $(v_n)$ korlátos — mondjuk $|v_n| \le K$ ($K > 0$) minden $n$-re —, akkor $u_n v_n \to 0$, hiszen adott $\varepsilon > 0$-hoz elég nagy $n$-re $|u_n| < \frac{\varepsilon}{K}$, így $|u_n v_n| < \varepsilon$.)*

> **Tétel (szorzat és hányados határértéke).** Ha $a_n \to a \in \mathbb{R}$ és $b_n \to b \in \mathbb{R}$, akkor:
> 1. $\displaystyle\lim_{n \to \infty} (a_n b_n) = ab$;
> 2. ha $b_n \neq 0$ ($\forall n$) és $b \neq 0$, akkor $\displaystyle\lim_{n \to \infty} \frac{a_n}{b_n} = \frac{a}{b}$.

*Bizonyítás:*
1. **Szorzat:** Írjuk át az eltérést $a_n b$ hozzáadásával és kivonásával:
   $$a_n b_n - ab = a_n(b_n - b) + b(a_n - a).$$
   Mivel $(a_n)$ konvergens, korlátos, és $b_n - b \to 0$, így a segédállítás miatt $a_n(b_n - b) \to 0$. Hasonlóan $b(a_n - a) \to 0$ (állandó $\times$ nullsorozat). Így összegük, $a_n b_n - ab \to 0$, azaz $a_n b_n \to ab$.

2. **Hányados:** Az 1. pont miatt elég belátni, hogy $\frac{1}{b_n} \to \frac{1}{b}$ (hiszen ekkor $\frac{a_n}{b_n} = a_n \cdot \frac{1}{b_n} \to a \cdot \frac{1}{b} = \frac{a}{b}$).
   Mivel $b_n \to b \neq 0$, az $\varepsilon_0 = \frac{|b|}{2} > 0$ választással létezik $n_1 \in \mathbb{N}^+$, hogy minden $n \ge n_1$-re $|b_n - b| < \frac{|b|}{2}$. Ekkor a fordított háromszög-egyenlőtlenségből:
   $$|b_n| \ge |b| - |b_n - b| > |b| - \frac{|b|}{2} = \frac{|b|}{2} > 0.$$
   Ezért minden $n \ge n_1$ esetén:
   $$0 \le \left|\frac{1}{b_n} - \frac{1}{b}\right| = \frac{|b - b_n|}{|b_n|\,|b|} \le \frac{2}{|b|^2}\,|b_n - b|.$$
   Mivel $|b_n - b| \to 0$, a jobb oldal $0$-hoz tart, így a rendőrelv szerint $\left|\frac{1}{b_n} - \frac{1}{b}\right| \to 0$, vagyis $\frac{1}{b_n} \to \frac{1}{b}$. $\blacksquare$

#### 3. A rendőrelv alkalmazásai: $\sqrt[n]{a} \to 1$ ($a > 0$) és $\sqrt[n]{n} \to 1$

- **$\displaystyle\lim_{n \to \infty} \sqrt[n]{a} = 1$ ($a > 0$):**
  - *1. eset ($a \ge 1$):* Ekkor $\sqrt[n]{a} \ge 1$, így írható $\sqrt[n]{a} = 1 + h_n$ alakban, ahol $h_n \ge 0$. A Bernoulli-egyenlőtlenség szerint:
    $$a = (1 + h_n)^n \ge 1 + n h_n \implies 0 \le h_n \le \frac{a - 1}{n}.$$
    Mivel $\frac{a - 1}{n} \to 0$, a rendőrelv szerint $h_n \to 0$, tehát $\sqrt[n]{a} = 1 + h_n \to 1$.
  - *2. eset ($0 < a < 1$):* Ekkor $\frac{1}{a} > 1$, így az 1. eset szerint $\sqrt[n]{\frac{1}{a}} \to 1$, ahonnan a hányadosszabály alapján:
    $$\sqrt[n]{a} = \frac{1}{\sqrt[n]{1/a}} \to \frac{1}{1} = 1.$$

- **$\displaystyle\lim_{n \to \infty} \sqrt[n]{n} = 1$:**
  Minden $n \ge 2$ esetén $\sqrt[n]{n} > 1$, így írjuk $\sqrt[n]{n} = 1 + h_n$ alakba ($h_n > 0$). A binomiális tételből megtartva a négyzetes tagot (minden elhagyott tag pozitív):
  $$n = (1 + h_n)^n = 1 + nh_n + \binom{n}{2}h_n^2 + \dots + h_n^n \ge \binom{n}{2}h_n^2 = \frac{n(n - 1)}{2}h_n^2.$$
  $n$-nel osztva és rendezve:
  $$h_n^2 \le \frac{2}{n - 1} \implies 0 < h_n \le \sqrt{\frac{2}{n - 1}}.$$
  Mivel $\lim_{n \to \infty}\sqrt{\frac{2}{n - 1}} = 0$ (adott $\varepsilon > 0$-hoz $n > 1 + \frac{2}{\varepsilon^2}$ esetén $\sqrt{\frac{2}{n - 1}} < \varepsilon$), a rendőrelv szerint $h_n \to 0$, vagyis $\lim_{n \to \infty}\sqrt[n]{n} = 1$. $\blacksquare$

---

### b) A L'Hospital-szabály, bizonyítása, ellenpélda és alkalmazások

#### 1. A L'Hospital-szabály kimondása

> **Tétel (L'Hospital-szabály).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}}$. Tegyük fel, hogy az $f$ és $g$ függvények differenciálhatók $\alpha$ egy $\dot{U}$ pontozott környezetében, ahol $g(x) \neq 0$ és $g'(x) \neq 0$, továbbá teljesül az alábbiak egyike:
> 1. **„$0/0$” eset:** $\displaystyle\lim_{x \to \alpha} f(x) = \lim_{x \to \alpha} g(x) = 0$; vagy
> 2. **„$\ast/\infty$” eset:** $\displaystyle\lim_{x \to \alpha} |g(x)| = +\infty$.
>
> Ha létezik a $\displaystyle\lim_{x \to \alpha} \frac{f'(x)}{g'(x)} = \beta$ határérték, akkor létezik a $\displaystyle\lim_{x \to \alpha} \frac{f(x)}{g(x)}$ határérték is, és
> $$\lim_{x \to \alpha} \frac{f(x)}{g(x)} = \beta.$$

#### 2. Bizonyítás a „$0/0$”, $\alpha = a + 0$, $\beta = b \in \mathbb{R}$ esetben

Legyen $\varepsilon > 0$ tetszőleges. Mivel $\lim_{x \to a + 0} \frac{f'(x)}{g'(x)} = b \in \mathbb{R}$, létezik olyan $\delta > 0$ (amelyre $(a, a + \delta) \subset \dot{U}$), hogy minden $t \in (a, a + \delta)$ esetén:
$$\left|\frac{f'(t)}{g'(t)} - b\right| < \varepsilon.$$

Definiáljuk (vagy szükség esetén definiáljuk át) az $f$ és $g$ függvényeket az $a$ pontban $f(a) := 0$ és $g(a) := 0$ értékkel! A $\lim_{x \to a + 0} f(x) = \lim_{x \to a + 0} g(x) = 0$ feltétel miatt ekkor $f$ és $g$ jobbról folytonos $a$-ban.

Legyen most $x \in (a, a + \delta)$ tetszőleges! Ekkor az $[a, x]$ korlátos zárt intervallumon $f, g \in C[a, x]$, mindkettő differenciálható $(a, x)$-en, és $g'(t) \neq 0$ minden $t \in (a, x)$-re. A **Cauchy-féle középértéktétel** szerint létezik olyan $c \in (a, x) \subset (a, a + \delta)$, amelyre
$$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(c)}{g'(c)}.$$
Mivel $c \in (a, a + \delta)$, ebből azonnal következik:
$$\left|\frac{f(x)}{g(x)} - b\right| = \left|\frac{f'(c)}{g'(c)} - b\right| < \varepsilon.$$
Mivel ez minden $x \in (a, a + \delta)$-ra teljesül, igazoltuk, hogy $\lim_{x \to a + 0} \frac{f(x)}{g(x)} = b$. $\blacksquare$

#### 3. Ellenpélda a megfordításra

A szabály megfordítása **nem igaz**: létezhet $\lim \frac{f}{g}$ úgy, hogy $\lim \frac{f'}{g'}$ nem létezik.
Legyen $f(x) = x + \sin x$ és $g(x) = x$, $\alpha = +\infty$:
- A „$\ast/\infty$” feltételek teljesülnek: $g(x) = x \to +\infty$ és $g'(x) = 1 \neq 0$.
- A hányados határértéke létezik:
  $$\lim_{x \to +\infty} \frac{x + \sin x}{x} = \lim_{x \to +\infty}\left(1 + \frac{\sin x}{x}\right) = 1$$
  (mivel $\left|\frac{\sin x}{x}\right| \le \frac{1}{x} \to 0$).
- A deriváltak hányadosa viszont $\frac{f'(x)}{g'(x)} = \frac{1 + \cos x}{1} = 1 + \cos x$, amely $0$ és $2$ között oszcillál, így $\lim_{x \to +\infty}\frac{f'(x)}{g'(x)}$ **nem létezik**.

#### 4. Két határérték kiszámítása a L'Hospital-szabállyal

1. **$\displaystyle\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} = \mathbf{2}$.**
   Az $x = 0$ pont egy kis pontozott környezetében (pl. $0 < |x| < \frac{\pi}{2}$) az egymást követő nevezők és deriváltjaik nem nullák ($x - \sin x$, $1 - \cos x$, $\sin x$, $\cos x$ mind nem nulla $0 < |x| < \frac{\pi}{2}$-re), és minden lépésben ellenőrizzük a „$0/0$” határozatlan alakot:
   $$\begin{aligned}
   \lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x + e^{-x} - 2}{1 - \cos x} \\
   &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x - e^{-x}}{\sin x} \\
   &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x + e^{-x}}{\cos x} = \frac{1 + 1}{1} = 2.
   \end{aligned}$$
   Mivel az utolsó határérték létezik és $2$, visszafelé lépkedve a L'Hospital-szabály alapján az eredeti határérték is létezik és $2$.

2. **$\displaystyle\lim_{x \to 0^+} x^2 \log x = \mathbf{0}$.**
   A szorzat „$0 \cdot (-\infty)$” határozatlan alakú. Írjuk hányados alakra:
   $$x^2 \log x = \frac{\log x}{x^{-2}} \qquad (x > 0).$$
   Itt $x \to 0^+$ esetén $g(x) = x^{-2} \to +\infty$ („$\ast/\infty$” eset), és $g'(x) = -2x^{-3} \neq 0$ minden $x > 0$-ra. A L'Hospital-szabály szerint:
   $$\lim_{x \to 0^+} \frac{\log x}{x^{-2}} \overset{\text{L'H } (\frac{-\infty}{+\infty})}{=} \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{2}{x^3}} = \lim_{x \to 0^+} \left(-\frac{x^2}{2}\right) = 0.$$
   Következésképpen $\lim_{x \to 0^+} x^2 \log x = 0$. $\blacksquare$

::: elmelet
**Elméleti háttér — a L'Hospital-szabály alkalmazásának feltételei:**
- Ismételt alkalmazáskor **minden egyes lépés előtt** ellenőrizni kell, hogy továbbra is „$0/0$” vagy „$\ast/\infty$” alak áll-e fenn (különben hibás eredményt ad!).
- A „$0 \cdot \infty$” alaknál a polinom/hatvány tényezőt érdemes a nevezőbe vinni ($x^2 \log x = \frac{\log x}{x^{-2}}$), mert $(\log x)' = \frac{1}{x}$ eltünteti a logaritmust.
:::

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

# Minta vizsga 05 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #05 | Lefedett vizsgatételek: 5, 10 (2. rész), 19, 23, 36)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, szuprémum, konkávitás zárt intervallumon lefelé irányuló végponti ugrásokkal, kompozíció határértéke ($[f(x)]$), konstans szakasz deriváltja, Cauchy-sorozat korlátossága, racionális sorozathatárérték, váltakozó harmonikus sor konvergenciája, Bolzano–Darboux-tétel, arkusz szinusz és area szinusz hiperbolikusz deriváltja, ferde aszimptota, logaritmus növekedési rendje, inflexiós pont szükséges feltétele, $\sin x$ Maclaurin-sora.
- **Alapvető vizsgatételek (2. feladat):** sorozat határértéke, tagadása, ekvivalens alakjai és egyértelműsége (5. tétel); $\sin x$ és $\cos x$ folytonossága, az arkuszfüggvények pontos definíciója, tulajdonságai és grafikonjai (23. tétel); teljes függvényvizsgálat menete, aszimptoták definíciója és a ferde aszimptota képleteinek levezetése (36. tétel).
- **Gyakorlati számítások (3. feladat):** konvexitás és konkávitás igazolása differenciálszámítás nélkül (húrmeredekségek / hárompontos kritérium), valamint a számtani és a $k$-adik hatványközép egyenlőtlensége Jensen-egyenlőtlenséggel.
- **Nagy bizonyítások (4. feladat):** Cauchy-féle konvergenciakritérium mindkét irányának bizonyítása (10. tétel 2. rész); a korlátos zárt intervallumon folytonos függvények három alaptétele és ellenpéldák a feltételek elhagyására (19. tétel).

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($1$) | **1/f** | **I** | **1/k** | **$\dfrac{1}{\sqrt{x^2 + 1}}$** |
| **1/b** | **D** ($2$) | **1/g** | **B** ($\frac{1}{2}$) | **1/l** | **B** ($y = x + 3$) |
| **1/c** | **I** | **1/h** | **I** | **1/m** | **A** ($0$) |
| **1/d** | **C** ($1$) | **1/i** | **I** | **1/n** | **N** |
| **1/e** | **A** ($0$) | **1/j** | **A** ($-\frac{\pi}{3}$) | **1/o** | **B** ($-\frac{1}{6}$) |

*Részletes indoklások:*

- **1/a — C ($1$).** Az $x \to -1 + 0$ jobb oldali határértéknél a $(-1, 1)$ nyílt intervallumon haladó $2 - x^2$ parabolaív értékét figyeljük:
  $$\lim_{x \to -1 + 0} f(x) = \lim_{x \to -1 + 0} (2 - x^2) = 2 - (-1)^2 = 1.$$
  A görbe jobbról a $(-1, 1)$ üres karikába érkezik.

- **1/b — D ($2$).** A $[-1, 3]$ intervallumon: $f(-1) = 0$; a $(-1, 1)$-en $1 < f(x) = 2 - x^2 \le 2$ és $f(0) = 2$; $f(1) = 0{,}5$; az $(1, 3]$-on $f(x) = 1{,}5$. Tehát $f(x) \le 2$ minden $x \in [-1, 3]$-ra, és a $2$ értéket $f$ az $x = 0$ helyen fel is veszi, így $\sup_{x \in [-1, 3]} f(x) = \max_{x \in [-1, 3]} f(x) = 2$.

- **1/c — I (igen).** A $g(x) = 2 - x^2$ függvény konkáv a $[-1, 1]$ zárt intervallumon (hiszen $g''(x) = -2 < 0$), értékei a végpontokban $g(-1) = 1$ és $g(1) = 1$. Az $f$ függvény a $(-1, 1)$ belső pontokban megegyezik $g$-vel, a két végpontban pedig **lefelé** ugrik:
  $$f(-1) = 0 < 1 = g(-1), \qquad f(1) = 0{,}5 < 1 = g(1).$$
  Így minden $x \in [-1, 1]$-re $f(x) \le g(x)$. Bármely $x_1 < x_2 \in [-1, 1]$ és $\lambda \in (0, 1)$ esetén a $\lambda x_1 + (1 - \lambda)x_2$ belső pont a $(-1, 1)$ intervallumba esik, tehát:
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \ge \lambda g(x_1) + (1 - \lambda)g(x_2) \ge \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$ vagy $x_1 = x_2$ esetén egyenlőség áll, az $x_1 > x_2$ eset pedig a $\lambda \leftrightarrow 1 - \lambda$ szimmetriából adódik.) Következésképpen $f$ **konkáv** a $[-1, 1]$ zárt intervallumon.

- **1/d — C ($1$).** Vizsgáljuk $h(f(x)) = [f(x)]$-et az $x = 1$ pont egy pontozott környezetében, például $0 < |x - 1| < 1$ esetén:
  - ha $x \in (0, 1)$, akkor $0 < x^2 < 1$, tehát $1 < f(x) = 2 - x^2 < 2$, amiből $[f(x)] = 1$;
  - ha $x \in (1, 2)$, akkor $f(x) = 1{,}5 \in [1, 2)$, amiből szintén $[f(x)] = 1$.
  Tehát az $1$ pontozott környezetében $h(f(x)) = 1$ azonosan állandó (függetlenül attól, hogy $\lim_{x \to 1} f(x)$ nem létezik és $f(1) = 0{,}5$), így $\lim_{x \to 1} h(f(x)) = 1$.

- **1/e — A ($0$).** Az $x = 2$ pont környezetében — a teljes $(1, 3)$ nyílt intervallumon — $f(x) = 1{,}5$ konstans függvény, így differenciálható $2$-ben és $f'(2) = 0$.

- **1/f — I (igen).** Minden Cauchy-sorozat korlátos: az $\varepsilon = 1$-hez tartozó $n_1$ küszöbindexet elérve ($m \ge n_1$) teljesül $|a_m - a_{n_1}| < 1 \implies |a_m| < |a_{n_1}| + 1$, az első $n_1 - 1$ tag pedig véges sok (lásd részletesen a 4/a feladat bizonyításában).

- **1/g — B ($\dfrac{1}{2}$).** Osszuk el a számlálót és a nevezőt $n^2$-tel:
  $$\frac{3n^2 + 5n - 1}{6n^2 - n + 4} = \frac{3 + \frac{5}{n} - \frac{1}{n^2}}{6 - \frac{1}{n} + \frac{4}{n^2}} \xrightarrow{n \to \infty} \frac{3}{6} = \frac{1}{2}.$$

- **1/h — I (igen).** A váltakozó harmonikus sor $\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots$ konvergens (a páros részletösszegek növekednek, a páratlanok csökkennek, különbségük $\frac{1}{2k+1} \to 0$, így a Cantor-féle intervallum-skatulyázás szerint közös határértékük van; a $\log(1 + x)$ Taylor-sorából tudjuk, hogy összege $\log 2$). *(Feltételesen konvergens, hiszen abszolút értékeinek sora, a harmonikus sor divergens.)*

- **1/i — I (igen).** A **Bolzano–Darboux-tétel** (közbülsőérték-tétel) szerint $f \in C[0, 1]$ felvesz minden $f(0) = -2$ és $f(1) = 5$ közötti értéket a $(0, 1)$ intervallumon. Mivel $-2 < \pi \approx 3{,}14159 < 5$, létezik $\xi \in (0, 1)$, amelyre $f(\xi) = \pi$.

- **1/j — A ($-\dfrac{\pi}{3}$).** Az $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ függvény értéke az az egyetlen $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$-beli szög, amelynek szinusza $-\frac{\sqrt{3}}{2}$. Mivel $\sin\!\left(-\frac{\pi}{3}\right) = -\frac{\sqrt{3}}{2}$ és $-\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, ezért $\arcsin\!\left(-\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3}$.

- **1/k — $\dfrac{1}{\sqrt{x^2 + 1}}$.** Az inverz függvény deriválási szabályával: ha $y = \operatorname{arsh} x$ (azaz $x = \operatorname{sh} y$), akkor $\operatorname{ch} y = \sqrt{1 + \operatorname{sh}^2 y} = \sqrt{1 + x^2} > 0$, így
  $$\bigl(\operatorname{arsh} x\bigr)' = \frac{1}{\operatorname{sh}' y} = \frac{1}{\operatorname{ch} y} = \frac{1}{\sqrt{x^2 + 1}}.$$
  *(Közvetlenül a $\operatorname{arsh} x = \log\bigl(x + \sqrt{x^2 + 1}\bigr)$ alak deriválásával is ugyanez adódik.)*

- **1/l — B ($y = x + 3$).** Alakítsuk át $f(x)$-et ($x \neq 0$):
  $$f(x) = \frac{x^2 + 3x + 1}{x} = x + 3 + \frac{1}{x}.$$
  Ebből $\lim_{x \to +\infty}\bigl(f(x) - (x + 3)\bigr) = \lim_{x \to +\infty}\frac{1}{x} = 0$, tehát a ferde aszimptota egyenlete $y = x + 3$.

- **1/m — A ($0$).** A természetes logaritmus lassabban nő a hatványfüggvényeknél; a „$\frac{\infty}{\infty}$” alakú L'Hospital-szabállyal:
  $$\lim_{x \to +\infty} \frac{\log x}{x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{1/x}{1} = 0.$$

- **1/n — N (nem).** Az $f''(a) = 0$ feltétel csak **szükséges**, de nem elégséges az inflexiós ponthoz. Ellenpélda: $f(x) = x^4$ és $a = 0$. Ekkor $f''(x) = 12x^2$, tehát $f''(0) = 0$, de $f''(x) \ge 0$ minden $x \in \mathbb{R}$-re (nincs görbületváltás, $f$ végig szigorúan konvex), így a $0$ nem inflexiós pont.

- **1/o — B ($-\dfrac{1}{6}$).** A $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$ Maclaurin-sorában az $x^3$ együtthatója $a_3 = -\frac{1}{3!} = -\frac{1}{6}$.

::: elmelet
**Elméleti háttér — végponti ugrások és konvexitás/konkávitás:**
- Véges végponti féloldali határérték esetén konvex függvény zárt intervallum végpontjában **felfelé**, konkáv függvény pedig **lefelé** ugorhat anélkül, hogy elveszítené konvexitását, illetve konkávitását! Belső pontban azonban nyílt intervallumon konvex/konkáv függvény mindig folytonos (§57).
- A 1/d kérdésnél ismét látjuk a kompozíció finomságát: $\lim_{x\to 1} f(x)$ nem létezik, $\lim_{x\to 1} [f(x)] = 1$ mégis létezik, mert $f(x)$ az $1$ pontozott környezetében a $(1, 2)$ intervallumban marad, ahol az egészrész állandó $1$.
:::

---

## 2. feladat

a) Mondja ki a sorozat határértékének $\varepsilon$–$n_0$ definícióját és tagadását (divergencia), fogalmazza meg ekvivalens alakjait ($a_n - a \to 0$, $|a_n - a| \to 0$, környezetes jellemzés), és bizonyítsa a határérték egyértelműségét! *(5 pont)*

b) Igazolja a $|\sin x| \le |x|$ becslésből a $\sin x$ és $\cos x$ folytonosságát! Definiálja pontosan az $\arcsin$, $\arccos$, $\arctan$ és $\operatorname{arccot}$ függvényeket (értelmezési tartomány, értékkészlet, monotonitás, folytonosság indoklása, grafikonok vázolása)! *(5 pont)*

c) Sorolja fel a teljes függvényvizsgálat lépéseit, definiálja a függőleges, vízszintes és ferde aszimptotát, és bizonyítsa be a ferde aszimptota ($y = mx + b$) paramétereire vonatkozó határérték-képleteket! *(5 pont)*

**Megoldás.**

### a) Sorozat határértéke, ekvivalens alakok és egyértelműség *(5. tétel)*

#### 1. A határérték $\varepsilon$–$n_0$ definíciója és tagadása

> **Definíció (sorozat határértéke).** Az $(a_n)$ valós sorozat **határértéke** az $a \in \mathbb{R}$ valós szám (jelölése: $\lim_{n\to\infty} a_n = a$ vagy $a_n \to a$), ha minden $\varepsilon > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, amelyre minden $n \ge n_0$ esetén $|a_n - a| < \varepsilon$. Kvantorokkal:
> $$\forall \varepsilon > 0\ \exists n_0 \in \mathbb{N}\ \forall n \ge n_0 : \ |a_n - a| < \varepsilon.$$
> Ha létezik ilyen $a \in \mathbb{R}$, a sorozat **konvergens**, ellenkező esetben **divergens**.

**Tagadás ($a_n \not\to a$ és divergencia):**
- Az $(a_n)$ sorozat **nem tart** az adott $a \in \mathbb{R}$ számhoz ($a_n \not\to a$), ha
  $$\exists \varepsilon > 0\ \forall n_0 \in \mathbb{N}\ \exists n \ge n_0 : \ |a_n - a| \ge \varepsilon$$
  (vagyis létezik olyan $\varepsilon > 0$, hogy végtelen sok indexre $|a_n - a| \ge \varepsilon$).
- Az $(a_n)$ sorozat **divergens**, ha egyetlen $a \in \mathbb{R}$ valós számhoz sem tart:
  $$\forall a \in \mathbb{R}\ \exists \varepsilon > 0\ \forall n_0 \in \mathbb{N}\ \exists n \ge n_0 : \ |a_n - a| \ge \varepsilon.$$

#### 2. Ekvivalens átfogalmazások

Minden $(a_n)$ valós sorozatra és $a \in \mathbb{R}$ számra a következő négy állítás ekvivalens:
1. $a_n \to a$;
2. $a_n - a \to 0$;
3. $|a_n - a| \to 0$;
4. **Környezetes jellemzés:** minden $\varepsilon > 0$ esetén a sorozatnak csak **véges sok** (indexű) tagja esik a $B(a, \varepsilon) = (a - \varepsilon, a + \varepsilon)$ környezeten kívülre.

*Rövid igazolás:*
- Az (1) $\iff$ (2) $\iff$ (3) ekvivalenciák közvetlenek, hiszen minden $n$-re $|(a_n - a) - 0| = ||a_n - a| - 0| = |a_n - a|$, így mindhárom definícióban pontosan ugyanazt az $|a_n - a| < \varepsilon$ egyenlőtlenséget kell ellenőrizni.
- (1) $\Rightarrow$ (4): adott $\varepsilon > 0$-hoz az $n_0$ küszöbindexet elérve ($n \ge n_0$) minden tag $B(a, \varepsilon)$-ban van, így kívül legfeljebb az $1, \dots, n_0 - 1$ indexű tagok eshetnek (ha $n_0 = 1$, egy sem), ami véges sok.
- (4) $\Rightarrow$ (1): adott $\varepsilon > 0$-hoz az $\{n \in \mathbb{N} : a_n \notin B(a, \varepsilon)\}$ halmaz véges; ha üres, legyen $n_0 = 1$, különben legyen $n_0$ a legnagyobb ilyen index $+1$. Ekkor minden $n \ge n_0$-ra $a_n \in B(a, \varepsilon)$, azaz $|a_n - a| < \varepsilon$.

#### 3. A határérték egyértelműsége

> **Tétel.** Ha $a_n \to a$ és $a_n \to b$ ($a, b \in \mathbb{R}$), akkor $a = b$.

*Bizonyítás (indirekt):*
Tegyük fel, hogy $a \neq b$, és válasszuk a
$$\varepsilon := \frac{|a - b|}{2} > 0$$
számot.
- Mivel $a_n \to a$, létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n \ge n_1$ esetén $|a_n - a| < \varepsilon$.
- Mivel $a_n \to b$, létezik olyan $n_2 \in \mathbb{N}$, hogy minden $n \ge n_2$ esetén $|a_n - b| < \varepsilon$.

Válasszunk egy $n \ge \max\{n_1, n_2\}$ indexet! Ekkor mindkét egyenlőtlenség egyszerre teljesül, így a háromszög-egyenlőtlenség szerint:
$$|a - b| = |(a - a_n) + (a_n - b)| \le |a_n - a| + |a_n - b| < \varepsilon + \varepsilon = 2\varepsilon = |a - b|.$$
Az $|a - b| < |a - b|$ szigorú egyenlőtlenség ellentmondás. Tehát $a = b$. $\blacksquare$

---

### b) $\sin x$ és $\cos x$ folytonossága, valamint az arkuszfüggvények *(23. tétel)*

#### 1. $\sin x$ és $\cos x$ folytonossága a $|\sin t| \le |t|$ becslésből

Használjuk az addíciós képletekből származó különbség-szorzat azonosságot ($u = \frac{x + y}{2}$, $v = \frac{x - y}{2}$ választással $\sin(u + v) - \sin(u - v) = 2\cos u\sin v$):
$$\sin x - \sin y = 2\sin\frac{x - y}{2}\cos\frac{x + y}{2}.$$
Mivel minden valós számra $|\sin t| \le |t|$ és $|\cos s| \le 1$, ezért bármely $x, y \in \mathbb{R}$ esetén:
$$|\sin x - \sin y| = 2\left|\sin\frac{x - y}{2}\right|\cdot\left|\cos\frac{x + y}{2}\right| \le 2\cdot\frac{|x - y|}{2}\cdot 1 = |x - y|.$$
Hasonlóan a $\cos x = \sin\!\left(\frac{\pi}{2} - x\right)$ azonossággal:
$$|\cos x - \cos y| = \left|\sin\!\left(\frac{\pi}{2} - x\right) - \sin\!\left(\frac{\pi}{2} - y\right)\right| \le \left|\left(\frac{\pi}{2} - x\right) - \left(\frac{\pi}{2} - y\right)\right| = |x - y|.$$
Ebből a Lipschitz-becslésből közvetlenül következik mindkét függvény (sőt egyenletes) folytonossága $\mathbb{R}$-en: bármely $a \in \mathbb{R}$ és $\varepsilon > 0$ esetén $\delta := \varepsilon$ választással
$$|x - a| < \delta \implies |\sin x - \sin a| \le |x - a| < \varepsilon \qquad \text{és} \qquad |\cos x - \cos a| \le |x - a| < \varepsilon.$$
*(Megjegyzés: innen a hányadosszabállyal $\operatorname{tg} x = \frac{\sin x}{\cos x}$ és $\operatorname{ctg} x = \frac{\cos x}{\sin x}$ is folytonos a saját értelmezési tartományán.)*

#### 2. Az arkuszfüggvények pontos definíciója és tulajdonságai

A trigonometrikus függvények periodikusak, ezért a teljes értelmezési tartományukon nem injektívek. Alkalmas, szigorúan monoton intervallumokra szorítva azonban bijekciót kapunk a megadott értékkészletre, és az **inverz függvény folytonosságáról szóló tétel** (55. szakasz: intervallumon folytonos és szigorúan monoton függvény inverze is folytonos és ugyanolyan irányban szigorúan monoton) garantálja mind a négy inverz folytonosságát és szigorú monotonitását:

| Függvény | Leszűkített eredeti függvény | Értelmezési tartomány $D$ | Értékkészlet $R$ | Monotonitás | Folytonosság |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **$\arcsin x$** | $\sin\big|_{[-\pi/2,\ \pi/2]}$ (szig. növő) | $[-1, 1]$ | $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ | szigorúan növekvő | folytonos $[-1, 1]$-en |
| **$\arccos x$** | $\cos\big|_{[0,\ \pi]}$ (szig. csökk.) | $[-1, 1]$ | $[0, \pi]$ | szigorúan csökkenő | folytonos $[-1, 1]$-en |
| **$\arctan x$** | $\operatorname{tg}\big|_{(-\pi/2,\ \pi/2)}$ (szig. növő) | $\mathbb{R}$ | $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ | szigorúan növekvő | folytonos $\mathbb{R}$-en |
| **$\operatorname{arccot} x$** | $\operatorname{ctg}\big|_{(0,\ \pi)}$ (szig. csökk.) | $\mathbb{R}$ | $(0, \pi)$ | szigorúan csökkenő | folytonos $\mathbb{R}$-en |

Képletesen:
- $y = \arcsin x \iff \sin y = x$ és $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$;
- $y = \arccos x \iff \cos y = x$ és $y \in [0, \pi]$;
- $y = \arctan x \iff \operatorname{tg} y = x$ és $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$;
- $y = \operatorname{arccot} x \iff \operatorname{ctg} y = x$ és $y \in (0, \pi)$.

További alapazonosságok: $\arcsin x + \arccos x = \frac{\pi}{2}$ ($x \in [-1, 1]$) és $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$ ($x \in \mathbb{R}$). Az $\arctan$ aszimptotái $y = \pm\frac{\pi}{2}$, az $\operatorname{arccot}$ aszimptotái $y = \pi$ ($-\infty$-ben) és $y = 0$ ($+\infty$-ben).

#### 3. Az arkuszfüggvények grafikonjai

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  guide/.style={draw=black!40, dashed, thin}
]
  % --- 1. arcsin x ---
  \begin{scope}[xshift=0cm, yshift=0cm]
    \draw[axis] (-1.6, 0) -- (1.7, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -2.0) -- (0, 2.2) node[above] {\footnotesize $y$};
    \draw[guide] (-1, -1.571) -- (-1, 0);
    \draw[guide] (1, 1.571) -- (1, 0);
    \draw[guide] (-1, -1.571) -- (0, -1.571);
    \draw[guide] (1, 1.571) -- (0, 1.571);
    \draw[draw=blue!80!black, very thick]
      (-1.000, -1.571) -- (-0.985, -1.396) -- (-0.940, -1.222) -- (-0.866, -1.047) -- (-0.766, -0.873) -- (-0.643, -0.698) -- (-0.500, -0.524) -- (-0.342, -0.349) -- (-0.174, -0.175) -- (0.000, 0.000) -- (0.174, 0.175) -- (0.342, 0.349) -- (0.500, 0.524) -- (0.643, 0.698) -- (0.766, 0.873) -- (0.866, 1.047) -- (0.940, 1.222) -- (0.985, 1.396) -- (1.000, 1.571);
    \fill[blue!80!black] (-1, -1.571) circle (2pt);
    \fill[blue!80!black] (1, 1.571) circle (2pt);
    \node[above] at (-1, 0.05) {\scriptsize $-1$};
    \node[below] at (1, -0.05) {\scriptsize $1$};
    \node[left] at (-0.05, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[right] at (0.05, -1.571) {\scriptsize $-\frac{\pi}{2}$};
    \node[above] at (0, -2.6) {\footnotesize $y = \arcsin x$};
  \end{scope}

  % --- 2. arccos x ---
  \begin{scope}[xshift=5.2cm, yshift=-0.9cm]
    \draw[axis] (-1.6, 0) -- (1.7, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.5) -- (0, 3.6) node[above] {\footnotesize $y$};
    \draw[guide] (-1, 3.142) -- (-1, 0);
    \draw[guide] (-1, 3.142) -- (0, 3.142);
    \draw[draw=blue!80!black, very thick]
      (-1.000, 3.142) -- (-0.985, 2.967) -- (-0.940, 2.793) -- (-0.866, 2.618) -- (-0.766, 2.443) -- (-0.643, 2.269) -- (-0.500, 2.094) -- (-0.342, 1.920) -- (-0.174, 1.745) -- (0.000, 1.571) -- (0.174, 1.396) -- (0.342, 1.222) -- (0.500, 1.047) -- (0.643, 0.873) -- (0.766, 0.698) -- (0.866, 0.524) -- (0.940, 0.349) -- (0.985, 0.175) -- (1.000, 0.000);
    \fill[blue!80!black] (-1, 3.142) circle (2pt);
    \fill[blue!80!black] (1, 0) circle (2pt);
    \node[below] at (-1, -0.05) {\scriptsize $-1$};
    \node[below] at (1, -0.05) {\scriptsize $1$};
    \node[right] at (0.05, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[right] at (0.05, 3.142) {\scriptsize $\pi$};
    \node[above] at (0, -1.7) {\footnotesize $y = \arccos x$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  guide/.style={draw=black!40, dashed, thin}
]
  % --- 3. arctan x ---
  \begin{scope}[xshift=0cm, yshift=0cm, xscale=0.65]
    \draw[axis] (-4.4, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -2.0) -- (0, 2.2) node[above] {\footnotesize $y$};
    \draw[guide] (-4.2, 1.571) -- (4.2, 1.571);
    \draw[guide] (-4.2, -1.571) -- (4.2, -1.571);
    \draw[draw=blue!80!black, very thick]
      (-4.000, -1.326) -- (-3.000, -1.249) -- (-2.200, -1.144) -- (-1.600, -1.012) -- (-1.200, -0.876) -- (-0.800, -0.675) -- (-0.500, -0.464) -- (-0.250, -0.245) -- (0.000, 0.000) -- (0.250, 0.245) -- (0.500, 0.464) -- (0.800, 0.675) -- (1.200, 0.876) -- (1.600, 1.012) -- (2.200, 1.144) -- (3.000, 1.249) -- (4.000, 1.326);
    \node[above left] at (0, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[below right] at (0, -1.571) {\scriptsize $-\frac{\pi}{2}$};
    \node[above] at (0, -2.6) {\footnotesize $y = \arctan x$};
  \end{scope}

  % --- 4. arccot x ---
  \begin{scope}[xshift=6.4cm, yshift=-0.9cm, xscale=0.65]
    \draw[axis] (-4.4, 0) -- (4.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.5) -- (0, 3.6) node[above] {\footnotesize $y$};
    \draw[guide] (-4.2, 3.142) -- (4.2, 3.142);
    \draw[draw=blue!80!black, very thick]
      (-4.000, 2.897) -- (-3.000, 2.820) -- (-2.200, 2.715) -- (-1.600, 2.583) -- (-1.200, 2.447) -- (-0.800, 2.246) -- (-0.500, 2.034) -- (-0.250, 1.816) -- (0.000, 1.571) -- (0.250, 1.326) -- (0.500, 1.107) -- (0.800, 0.896) -- (1.200, 0.695) -- (1.600, 0.559) -- (2.200, 0.427) -- (3.000, 0.322) -- (4.000, 0.245);
    \node[above right] at (0, 1.571) {\scriptsize $\frac{\pi}{2}$};
    \node[above right] at (0, 3.142) {\scriptsize $\pi$};
    \node[above] at (0, -1.7) {\footnotesize $y = \operatorname{arccot} x$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Teljes függvényvizsgálat és aszimptoták *(36. tétel)*

#### 1. A teljes függvényvizsgálat lépései

1. **Értelmezési tartomány** ($D(f)$) meghatározása.
2. **Paritás, periodicitás, szimmetriák** és **zérushelyek / előjel** vizsgálata.
3. **Folytonosság** és szakadási helyek feltárása.
4. **Határértékek** az értelmezési tartomány végpontjaiban, a szakadási helyeken és $\pm\infty$-ben; ezekből **aszimptoták** (függőleges, vízszintes, ferde) meghatározása.
5. **Első derivált** ($f'$), stacionárius (és nem differenciálható) pontok, $f'$ előjelének vizsgálata $\implies$ **monotonitási intervallumok**.
6. **Lokális és globális (abszolút) szélsőértékek** (helyeik és értékeik).
7. **Második derivált** ($f''$) és előjelének vizsgálata $\implies$ **konvexitási/konkávitási intervallumok** és **inflexiós pontok**.
8. **Értékkészlet** ($R(f)$) meghatározása, összefoglaló táblázat és a **grafikon vázolása**.

#### 2. Aszimptoták definíciója

- **Függőleges aszimptota:** Az $x = a$ ($a \in \mathbb{R}$) egyenes az $f$ függvény függőleges aszimptotája, ha az $a$-beli bal vagy jobb oldali határértékek közül legalább az egyik $+\infty$ vagy $-\infty$, azaz
  $$\lim_{x \to a - 0} f(x) = \pm\infty \qquad \text{vagy} \qquad \lim_{x \to a + 0} f(x) = \pm\infty.$$
- **Ferde (és vízszintes) aszimptota $+\infty$-ben:** Az $y = mx + b$ ($m, b \in \mathbb{R}$) egyenes az $f$ függvény aszimptotája $+\infty$-ben, ha $f$ értelmezve van $+\infty$ egy környezetében és
  $$\lim_{x \to +\infty}\bigl(f(x) - (mx + b)\bigr) = 0.$$
  Ha $m = 0$, az $y = b$ egyenest **vízszintes aszimptotának** (ekkor $\lim_{x\to+\infty} f(x) = b$), ha $m \neq 0$, **ferde aszimptotának** nevezzük. Analóg módon definiáljuk az aszimptotát $-\infty$-ben is ($x \to -\infty$).

#### 3. A ferde aszimptota paramétereinek határérték-képletei

> **Tétel.** Legyen $f$ értelmezve $+\infty$ egy környezetében. Az $y = mx + b$ ($m, b \in \mathbb{R}$) egyenes pontosan akkor aszimptotája az $f$ függvénynek $+\infty$-ben, ha léteznek és végesek az alábbi határértékek, és értékeik $m$, illetve $b$:
> $$m = \lim_{x \to +\infty} \frac{f(x)}{x}, \qquad b = \lim_{x \to +\infty}\bigl(f(x) - mx\bigr).$$
> *(Hasonlóan a $-\infty$ esetre is.)*

*Bizonyítás:*
- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{x \to +\infty}\bigl(f(x) - mx - b\bigr) = 0$.
  1. A $b$-re vonatkozó képlet azonnal adódik a határértékek összeadási szabályából:
     $$\lim_{x \to +\infty}\bigl(f(x) - mx\bigr) = \lim_{x \to +\infty}\Bigl[\bigl(f(x) - mx - b\bigr) + b\Bigr] = 0 + b = b.$$
  2. Az $m$-re vonatkozó képlethez osszuk el $f(x) - mx - b$-t $x$-szel ($x > 0$):
     $$\frac{f(x)}{x} - m = \frac{f(x) - mx - b}{x} + \frac{b}{x}.$$
     Mivel $x \to +\infty$ esetén $\frac{1}{x} \to 0$, $f(x) - mx - b \to 0$ és $\frac{b}{x} \to 0$, a jobb oldal $0 \cdot 0 + 0 = 0$-hoz tart. Ezért
     $$\lim_{x \to +\infty} \frac{f(x)}{x} = m.$$

- **($\Leftarrow$ irány):** Tegyük fel, hogy $\lim_{x \to +\infty}\frac{f(x)}{x} = m \in \mathbb{R}$ és $\lim_{x \to +\infty}\bigl(f(x) - mx\bigr) = b \in \mathbb{R}$. Ekkor a határérték kivonási szabálya szerint
  $$\lim_{x \to +\infty}\bigl(f(x) - (mx + b)\bigr) = \lim_{x \to +\infty}\Bigl[\bigl(f(x) - mx\bigr) - b\Bigr] = b - b = 0,$$
  vagyis az $y = mx + b$ egyenes valóban aszimptotája $f$-nek $+\infty$-ben. $\blacksquare$

---

## 3. feladat

a) Differenciálszámítás használata nélkül mutassa meg, hogy az $f(x) = x^3 - x^2$ függvény szigorúan konvex az $[1, +\infty)$ intervallumon, és adjon meg egy nem elfajuló intervallumot, ahol $f$ szigorúan konkáv! *(6 pont)*

b) A Jensen-egyenlőtlenség segítségével bizonyítsa be, hogy ha $a_1, \dots, a_n \ge 0$ és $k > 1$ egész szám, akkor
$$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}!$$
*(4 pont)*

**Megoldás.**

### a) $f(x) = x^3 - x^2$ szigorú konvexitása és konkávitása differenciálszámítás nélkül *(6 pont)*

Használjuk a konvexitás húrmeredekséges (hárompontos) jellemzését: egy $f : I \to \mathbb{R}$ függvény pontosan akkor **szigorúan konvex** (illetve **szigorúan konkáv**) az $I$ intervallumon, ha tetszőleges $x_1 < x_2 < x_3$ ($x_i \in I$) pontokra a húrmeredekségek szigorúan növekednek (illetve szigorúan csökkennek):
$$S(x_1, x_2) < S(x_2, x_3) \qquad \bigl(\text{illetve } S(x_1, x_2) > S(x_2, x_3)\bigr),$$
ahol $S(u, v) := \dfrac{f(v) - f(u)}{v - u}$ ($u \neq v$).

*(Indoklás az ekvivalenciára: ha $x_2 = \lambda x_1 + (1 - \lambda)x_3$, ahol $\lambda = \frac{x_3 - x_2}{x_3 - x_1} \in (0, 1)$, akkor $f(x_2) < \lambda f(x_1) + (1 - \lambda)f(x_3) \iff (x_3 - x_1)f(x_2) < (x_3 - x_2)f(x_1) + (x_2 - x_1)f(x_3) \iff (x_3 - x_2)\bigl(f(x_2) - f(x_1)\bigr) < (x_2 - x_1)\bigl(f(x_3) - f(x_2)\bigr) \iff S(x_1, x_2) < S(x_2, x_3)$.)*

Számítsuk ki $S(u, v)$-t az $f(x) = x^3 - x^2$ függvényre ($u \neq v$):
$$\begin{aligned}
S(u, v) &= \frac{(v^3 - v^2) - (u^3 - u^2)}{v - u} = \frac{(v^3 - u^3) - (v^2 - u^2)}{v - u} \\
&= \frac{(v - u)(v^2 + uv + u^2) - (v - u)(v + u)}{v - u} = u^2 + uv + v^2 - u - v.
\end{aligned}$$

Most számítsuk ki $S(x_2, x_3) - S(x_1, x_2)$ különbségét tetszőleges $x_1 < x_2 < x_3$ valós számokra:
$$\begin{aligned}
S(x_2, x_3) - S(x_1, x_2) &= \left(x_2^2 + x_2 x_3 + x_3^2 - x_2 - x_3\right) - \left(x_1^2 + x_1 x_2 + x_2^2 - x_1 - x_2\right) \\
&= (x_3^2 - x_1^2) + x_2(x_3 - x_1) - (x_3 - x_1) \\
&= (x_3 - x_1)(x_3 + x_1) + (x_3 - x_1)x_2 - (x_3 - x_1) \\
&= (x_3 - x_1)(x_1 + x_2 + x_3 - 1).
\end{aligned}$$

1. **Szigorú konvexitás az $[1, +\infty)$ intervallumon:**
   Ha $1 \le x_1 < x_2 < x_3$, akkor egyrészt $x_3 - x_1 > 0$, másrészt $x_1 \ge 1$, $x_2 > 1$, $x_3 > 1$, tehát
   $$x_1 + x_2 + x_3 - 1 > 1 + 1 + 1 - 1 = 2 > 0.$$
   Két pozitív szám szorzataként $S(x_2, x_3) - S(x_1, x_2) > 0$, azaz $S(x_1, x_2) < S(x_2, x_3)$. Tehát $f$ **szigorúan konvex az $[1, +\infty)$ intervallumon**.

2. **Nem elfajuló intervallum, ahol $f$ szigorúan konkáv:**
   Válasszuk például a **$J = \left(-\infty, \dfrac{1}{3}\right]$** (vagy még egyszerűbben a **$J = (-\infty, 0]$**) intervallumot!
   Bármely $x_1 < x_2 < x_3 \le \frac{1}{3}$ esetén $x_3 - x_1 > 0$, míg $x_1 < \frac{1}{3}$, $x_2 < \frac{1}{3}$, $x_3 \le \frac{1}{3}$, így
   $$x_1 + x_2 + x_3 < \frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1 \implies x_1 + x_2 + x_3 - 1 < 0.$$
   Ebből $S(x_2, x_3) - S(x_1, x_2) = (x_3 - x_1)(x_1 + x_2 + x_3 - 1) < 0$, vagyis $S(x_1, x_2) > S(x_2, x_3)$. Így $f$ **szigorúan konkáv a $\left(-\infty, \frac{1}{3}\right]$ intervallumon** (és minden nem elfajuló részintervallumán, pl. $(-\infty, 0]$-n is).

---

### b) Hatványközép-egyenlőtlenség a Jensen-egyenlőtlenséggel *(4 pont)*

1. **A $g(x) = x^k$ függvény konvexitása $[0, +\infty)$-en ($k > 1$ egész):**
   Rögzítsünk egy tetszőleges $a \in [0, +\infty)$ pontot. A differenciahányados ($x \in [0, +\infty) \setminus \{a\}$):
   $$m_a(x) = \frac{x^k - a^k}{x - a} = x^{k - 1} + a x^{k - 2} + \dots + a^{k - 2} x + a^{k - 1}.$$
   Mivel $k - 1 \ge 1$, az első tag, $x \mapsto x^{k - 1}$, **szigorúan** monoton nő $[0, +\infty)$-en, míg $a \ge 0$ miatt az összes többi tag (beleértve a konstans $a^{k - 1}$ tagot is) nemnegatív együtthatójú, monoton növekedő függvénye $x$-nek (ha $a = 0$, akkor egyszerűen $m_0(x) = x^{k-1}$). Összegük, $m_a(x)$ tehát szigorúan monoton nő $[0, +\infty) \setminus \{a\}$-n, vagyis $g(x) = x^k$ **szigorúan konvex** $[0, +\infty)$-en. *(Megjegyzés: differenciálszámítással $g''(x) = k(k - 1)x^{k - 2} \ge 0$ $[0, +\infty)$-en, amiből szintén adódik a konvexitás.)*

2. **A Jensen-egyenlőtlenség alkalmazása:**
   Mivel $a_1, \dots, a_n \in [0, +\infty)$ és a $p_1 = p_2 = \dots = p_n = \frac{1}{n} > 0$ súlyok összege $\sum_{i=1}^n p_i = 1$, a többtagú Jensen-egyenlőtlenség szerint:
   $$g\!\left(\frac{a_1 + \dots + a_n}{n}\right) \le \frac{1}{n}g(a_1) + \dots + \frac{1}{n}g(a_n),$$
   azaz
   $$\left(\frac{a_1 + \dots + a_n}{n}\right)^k \le \frac{a_1^k + \dots + a_n^k}{n}.$$
   Mindkét oldal nemnegatív, és a $t \mapsto \sqrt[k]{t}$ függvény a $[0, +\infty)$ intervallumon szigorúan monoton növekvő, ezért $k$-adik gyököt vonva az egyenlőtlenség iránya megmarad:
   $$\frac{a_1 + \dots + a_n}{n} \le \sqrt[k]{\frac{a_1^k + \dots + a_n^k}{n}}. \qquad \blacksquare$$

*(Megjegyzés: $g(x) = x^k$ szigorú konvexitása miatt egyenlőség pontosan akkor áll fenn, ha $a_1 = a_2 = \dots = a_n$.)*

---

## 4. feladat

a) Definiálja a Cauchy-sorozat fogalmát! Mondja ki és mindkét irányban bizonyítsa a sorozatokra vonatkozó Cauchy-féle konvergenciakritériumot! *(10 pont)*

b) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvények három alaptételét (korlátossági tétel, Weierstrass-tétel, Bolzano–Darboux-tétel), és adjon ellenpéldákat arra, mi romlik el, ha az intervallum nem korlátos vagy nem zárt! *(10 pont)*

**Megoldás.**

### a) A Cauchy-féle konvergenciakritérium *(10. tétel 2. rész)*

> **Definíció (Cauchy-sorozat).** Az $(a_n)$ valós sorozat **Cauchy-sorozat** (más szóval Cauchy-tulajdonságú), ha minden $\varepsilon > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, hogy minden $n, m \ge n_0$ indexpár esetén
> $$|a_n - a_m| < \varepsilon.$$

> **Tétel (Cauchy-féle konvergenciakritérium).** Egy $(a_n)$ valós sorozat akkor és csak akkor konvergens, ha Cauchy-sorozat.

*Bizonyítás:*

#### 1. Szükségesség ($\Rightarrow$): Minden konvergens sorozat Cauchy-sorozat

Tegyük fel, hogy $(a_n)$ konvergens, és jelölje $a = \lim_{n \to \infty} a_n \in \mathbb{R}$ a határértékét. Legyen $\varepsilon > 0$ tetszőleges.
A konvergencia definíciója szerint a $\frac{\varepsilon}{2} > 0$ számhoz létezik olyan $n_0 \in \mathbb{N}$, hogy minden $k \ge n_0$ esetén $|a_k - a| < \frac{\varepsilon}{2}$.
Ekkor bármely $n, m \ge n_0$ indexpárra a háromszög-egyenlőtlenség alapján:
$$|a_n - a_m| = |(a_n - a) + (a - a_m)| \le |a_n - a| + |a_m - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Tehát $(a_n)$ Cauchy-sorozat.

#### 2. Elégségesség ($\Leftarrow$): Minden valós Cauchy-sorozat konvergens

Tegyük fel, hogy $(a_n)$ Cauchy-sorozat. Három lépésben bizonyítjuk a konvergenciáját:

- **1. lépés: $(a_n)$ korlátos.**
  Alkalmazzuk a Cauchy-tulajdonságot $\varepsilon = 1$-re: létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n, m \ge n_1$ esetén $|a_n - a_m| < 1$.
  Rögzítsük $n = n_1$-et! Ekkor minden $m \ge n_1$-re $|a_m - a_{n_1}| < 1$, ahonnan a háromszög-egyenlőtlenség szerint:
  $$|a_m| = |(a_m - a_{n_1}) + a_{n_1}| \le |a_m - a_{n_1}| + |a_{n_1}| < 1 + |a_{n_1}|.$$
  Az $n_1$ előtti tagok száma véges, így a
  $$K := \max\bigl\{|a_1|, |a_2|, \dots, |a_{n_1 - 1}|,\ 1 + |a_{n_1}|\bigr\}$$
  számra (ha $n_1 = 1$, egyszerűen $K = 1 + |a_1|$) minden $m \in \mathbb{N}$ esetén $|a_m| \le K$, tehát $(a_n)$ korlátos.

- **2. lépés: Van konvergens részsorozata.**
  Mivel $(a_n)$ korlátos valós sorozat, a **Bolzano–Weierstrass-tétel** (amely a valós számok teljességi axiómáján múlik) szerint létezik egy $(a_{n_k})_{k=1}^\infty$ konvergens részsorozata. Jelölje határértékét $a \in \mathbb{R}$, azaz $\lim_{k \to \infty} a_{n_k} = a$.

- **3. lépés: Az egész $(a_n)$ sorozat $a$-hoz konvergál.**
  Legyen $\varepsilon > 0$ tetszőleges.
  - A Cauchy-tulajdonság alapján létezik olyan $n_0 \in \mathbb{N}$, hogy minden $n, m \ge n_0$ esetén $|a_n - a_m| < \frac{\varepsilon}{2}$.
  - Mivel $a_{n_k} \to a$, létezik olyan $k_0 \in \mathbb{N}$, hogy minden $k \ge k_0$ esetén $|a_{n_k} - a| < \frac{\varepsilon}{2}$.
  Mivel a részsorozat indexei szigorúan növekednek, $n_k \ge k$ minden $k \in \mathbb{N}$-re. Válasszunk tehát egy olyan rögzített $k \in \mathbb{N}$ indexet, amelyre $k \ge \max\{k_0, n_0\}$; ekkor egyszerre teljesül $k \ge k_0$ és $n_k \ge k \ge n_0$.
  Ekkor bármely $n \ge n_0$ esetén (az $m = n_k \ge n_0$ választással) a háromszög-egyenlőtlenségből:
  $$|a_n - a| \le |a_n - a_{n_k}| + |a_{n_k} - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$

Mivel minden $\varepsilon > 0$-hoz találtunk ilyen $n_0 \in \mathbb{N}$-et, $\lim_{n \to \infty} a_n = a$, vagyis $(a_n)$ konvergens. $\blacksquare$

---

### b) Korlátos zárt intervallumon folytonos függvények három alaptétele *(19. tétel)*

Legyen $[a, b] \subset \mathbb{R}$ ($a < b$) korlátos zárt intervallum, és legyen $f \in C[a, b]$ (azaz $f$ folytonos az $[a, b]$ intervallum minden pontjában, a végpontokban a megfelelő féloldali folytonosságot értve).

#### 1. Korlátossági tétel (Weierstrass I.)

> **Tétel.** Ha $f \in C[a, b]$, akkor $f$ korlátos az $[a, b]$ intervallumon (létezik $K \in \mathbb{R}$, hogy $|f(x)| \le K$ minden $x \in [a, b]$-re).

*Bizonyítás (indirekt):*
Tegyük fel, hogy $f$ nem korlátos $[a, b]$-n. Ekkor minden $n \in \mathbb{N}$-hez létezik olyan $x_n \in [a, b]$, amelyre
$$|f(x_n)| > n.$$
Az $(x_n)$ sorozat korlátos (mivel $a \le x_n \le b$), tehát a **Bolzano–Weierstrass-tétel** szerint van konvergens $(x_{n_k})$ részsorozata: $x_{n_k} \to c \in \mathbb{R}$.
Mivel $a \le x_{n_k} \le b$ minden $k$-ra, a rendezés határátmenetben való megőrzése miatt $a \le c \le b$, tehát $c \in [a, b]$.
Mivel $f$ folytonos a $c$ pontban ($[a, b]$-re szorítkozva), a folytonosságra vonatkozó átviteli elv szerint
$$f(x_{n_k}) \to f(c) \in \mathbb{R}.$$
Minden konvergens sorozat korlátos, így az $\bigl(f(x_{n_k})\bigr)$ sorozat korlátos. Ez azonban ellentmond annak, hogy $|f(x_{n_k})| > n_k \ge k \to +\infty$. Tehát $f$ korlátos $[a, b]$-n. $\blacksquare$

#### 2. Weierstrass maximum- és minimumtétele (Weierstrass II.)

> **Tétel (Weierstrass).** Ha $f \in C[a, b]$, akkor $f$ felveszi a maximumát és a minimumát az $[a, b]$ intervallumon, azaz léteznek $x_{\min}, x_{\max} \in [a, b]$ pontok úgy, hogy
> $$f(x_{\min}) \le f(x) \le f(x_{\max}) \qquad (\forall x \in [a, b]).$$

*Bizonyítás:*
Az előző tétel szerint az $\{f(x) : x \in [a, b]\}$ nemüres halmaz korlátos, tehát a teljességi axióma alapján létezik a szuprémuma:
$$M := \sup\{f(x) : x \in [a, b]\} \in \mathbb{R}.$$
Megmutatjuk indirekt, hogy létezik $x_{\max} \in [a, b]$, amelyre $f(x_{\max}) = M$.
Tegyük fel, hogy minden $x \in [a, b]$-re $f(x) < M$. Ekkor $M - f(x) > 0$ minden $x \in [a, b]$-re, tehát a
$$g(x) := \frac{1}{M - f(x)} \qquad (x \in [a, b])$$
függvény értelmezett és folytonos $[a, b]$-n (folytonos függvények hányadosa nem nulla nevezővel).
A korlátossági tétel szerint $g$ korlátos $[a, b]$-n: létezik $K > 0$, hogy minden $x \in [a, b]$-re
$$0 < \frac{1}{M - f(x)} \le K \implies M - f(x) \ge \frac{1}{K} \implies f(x) \le M - \frac{1}{K}.$$
Ez azt jelenti, hogy $M - \frac{1}{K} < M$ felső korlátja az $\{f(x) : x \in [a, b]\}$ halmaznak, ami ellentmond annak, hogy $M$ a **legkisebb** felső korlát! Tehát $f$ felveszi a maximumát.

A minimum létezése azonnal adódik, ha a fenti eredményt a szintén folytonos $-f \in C[a, b]$ függvényre alkalmazzuk (hiszen $-f$ maximumhelye éppen $f$ minimumhelye). $\blacksquare$

#### 3. Bolzano–Darboux-tétel (közbülsőérték-tétel)

> **Tétel (Bolzano–Darboux).** Ha $f \in C[a, b]$, akkor $f$ felvesz minden $f(a)$ és $f(b)$ közé eső értéket: bármely $c \in \mathbb{R}$ esetén, ha $f(a) < c < f(b)$ vagy $f(b) < c < f(a)$, akkor létezik olyan $\xi \in (a, b)$, amelyre $f(\xi) = c$.

*Bizonyítás:*
Feltehetjük, hogy $f(a) < c < f(b)$ (a fordított $f(a) > c > f(b)$ eset a $-f$ függvényre és $-c$-re visszavezethető). Definiáljuk a
$$H := \{x \in [a, b] : f(x) \le c\}$$
halmazt. Mivel $f(a) < c$, $a \in H$, tehát $H \neq \emptyset$; továbbá $H \subset [a, b]$, tehát $b$ felső korlátja $H$-nak. A teljességi axióma szerint létezik
$$\xi := \sup H \in [a, b].$$
Belátjuk, hogy $f(\xi) = c$:

1. **$f(\xi) \le c$:** A szuprémum $\varepsilon$-os jellemzése szerint minden $n \in \mathbb{N}$-hez létezik $x_n \in H$ úgy, hogy $\xi - \frac{1}{n} < x_n \le \xi$. A rendőrelv miatt $x_n \to \xi$. Mivel $x_n \in H$, minden $n$-re $f(x_n) \le c$. Az $f$ folytonossága miatt $f(x_n) \to f(\xi)$, így a rendezés öröklődéséből $f(\xi) \le c$.
   *(Mivel $f(\xi) \le c < f(b)$, innen az is következik, hogy $\xi < b$.)*
2. **$f(\xi) \ge c$:** Mivel $\xi = \sup H$ és $\xi < b$, minden $x \in (\xi, b]$ pontra $x \notin H$, azaz $f(x) > c$. Az $x \to \xi + 0$ jobb oldali határértéket véve $f$ folytonossága és a rendezés öröklődése miatt:
   $$f(\xi) = \lim_{x \to \xi + 0} f(x) \ge c.$$

A két egyenlőtlenségből $f(\xi) = c$. Mivel $f(a) < c = f(\xi) < f(b)$, ezért $\xi \neq a$ és $\xi \neq b$, vagyis $\xi \in (a, b)$. $\blacksquare$

#### 4. Ellenpéldák a feltételek elhagyására

- **Ha az intervallum nem zárt:**
  - *Korlátossági tétel megdől:* $f(x) = \dfrac{1}{x}$ folytonos a $(0, 1]$ intervallumon, mégsem korlátos rajta ($\lim_{x \to 0+0} \frac{1}{x} = +\infty$).
  - *Weierstrass-tétel megdől (korlátos függvényre is!):* $f(x) = x$ folytonos és korlátos a $(0, 1)$ nyílt intervallumon, még sincs se maximuma ($\sup = 1$), se minimuma ($\inf = 0$).
- **Ha az intervallum nem korlátos:**
  - *Korlátossági tétel megdől:* $f(x) = x$ folytonos a $[0, +\infty)$ zárt félegyenesen, mégsem korlátos.
  - *Weierstrass-tétel megdől (korlátos függvényre is!):* $f(x) = \dfrac{1}{1 + x^2}$ folytonos és korlátos a teljes $\mathbb{R}$-en ($0 < f(x) \le 1$), még sincs minimuma ($\inf = 0$, de $f(x) > 0$ minden $x$-re).
- *(Megjegyzés: a Bolzano–Darboux-tétel tetszőleges intervallumon igaz, ott az intervallum **összefüggősége** — pl. $[0, 1] \cup [2, 3]$-on hamis — és a **folytonosság** — pl. $\operatorname{sgn} x$ a $[-1, 1]$-en — nem hagyható el.)*

::: elmelet
**Elméleti háttér — a teljességi axióma szerepe a 4. feladatban:**
- Mind a Cauchy-kritérium ($\Leftarrow$ iránya), mind a Weierstrass- és Bolzano–Darboux-tételek a valós számok **teljességi axiómáján** állnak vagy buknak. A racionális számok $\mathbb{Q}$ halmazában mindegyik hamis (pl. $\sqrt{2}$ tizedes közelítései Cauchy-sorozatot alkotnak, de nem konvergálnak $\mathbb{Q}$-ban; $f(x) = x^2 - 2$ nem vesz fel $0$-t $\mathbb{Q}$-ban; $g(x) = \frac{1}{x^2 - 2}$ folytonos $[0, 2] \cap \mathbb{Q}$-n, mégsem korlátos).
:::

# Minta vizsga 06 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #06 | Lefedett vizsgatételek: 6, 11, 24, 29, 39)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** folytonosság vs. differenciálhatóság a $0$-ban ($x\sin(3/x)$), megszüntethető szakadás, végtelen sok zérushely, parabola deriváltja, $a_{n+1} - a_n \to 0$ nem elégséges feltétel, $\mathbb{R} \setminus \mathbb{Q}$ számossága, gyöktelenítés, nevezetes trigonometrikus határérték ($\operatorname{tg}$), exponenciális függvény monotonitása $0 < a < 1$-re, láncszabály, $0^0$ határozatlan alak, $\log(1 + x)$ Taylor-polinomja, lineáris differenciálegyenlet kezdeti feltétellel, konvex függvény differenciálhatósága.
- **Alapvető vizsgatételek (2. feladat):** $a_{n+1} - a_n \to 0$, részsorozatok és rendezés megőrzése határátmenetben (6. tétel); $a^x$ ($a > 0, x \in \mathbb{R}$) felépítése, jóldefiniáltsága és az $a^{x+y} = a^x a^y$ azonosság igazolása (24. tétel); $f' = kf$ és $h' = -gt$ differenciálegyenletek összes megoldása, egyértelműség és alkalmazási modell (39. tétel).
- **Gyakorlati számítások (3. feladat):** racionális törtfüggvények határértékének és folytonosságának formális $\varepsilon$–$\delta$ bizonyítása kétlépcsős lokalizálással.
- **Nagy bizonyítások (4. feladat):** egyenlő számosság, megszámlálhatóság, megszámlálható unió, $\mathbb{Q}$ és az algebrai számok megszámlálhatósága, $\mathbb{R}$ megszámlálhatatlansága és Cantor tétele (11. tétel); differenciálhatóság $f^*$ segédfüggvényes jellemzése és a láncszabály szigorú bizonyítása (29. tétel).

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **N** | **1/k** | **C** ($2x e^{x^2}$) |
| **1/b** | **N** | **1/g** | **N** | **1/l** | **C** ($1$) |
| **1/c** | **A** (megszüntethető) | **1/h** | **C** ($2$) | **1/m** | **B** ($x - \frac{x^2}{2}$) |
| **1/d** | **I** | **1/i** | **$2$** | **1/n** | **B** ($f(t) = 5e^{-4t}$) |
| **1/e** | **B** ($-1$) | **1/j** | **B** ($a^{x_1} > a^{x_2}$) | **1/o** | **N** |

*Részletes indoklások:*

- **1/a — I (igen).** Vizsgáljuk a két féloldali határértéket a $0$-ban:
  - balról: $\lim_{x \to 0 - 0} f(x) = \lim_{x \to 0 - 0} \frac{1}{2}x^2 = 0$;
  - jobbról: minden $x \in (0, 1)$-re $0 \le \left|x\sin\!\left(\frac{3}{x}\right)\right| \le x$, így a rendőrelv szerint $\lim_{x \to 0 + 0} f(x) = 0$.
  Mivel $f(0) = 0$ megegyezik a kétoldali határértékkel, $f$ **folytonos** az $x = 0$ pontban.

- **1/b — N (nem).** A jobb oldali differenciahányados ($0 < x < 1$):
  $$\frac{f(x) - f(0)}{x - 0} = \frac{x\sin\!\left(\frac{3}{x}\right)}{x} = \sin\!\left(\frac{3}{x}\right).$$
  Ha $x \to 0 + 0$, akkor $\sin\!\left(\frac{3}{x}\right)$ végtelen sokszor felveszi a $+1$ és a $-1$ értéket is (például $k \in \mathbb{N}$ ($k \ge 1$) esetén $x_k = \frac{3}{\frac{\pi}{2} + 2k\pi} \to 0^+$ mentén $+1$, míg $y_k = \frac{3}{-\frac{\pi}{2} + 2k\pi} \to 0^+$ mentén $-1$, és $x_k, y_k \in (0, 1)$), így a jobb oldali határérték — tehát $f'(0)$ — nem létezik. (A bal oldali derivált $f'_-(0) = 0$ létezik, de ez nem elég.)

- **1/c — A (megszüntethető).** Az $x = 1$ egy pontozott környezetében $f(x) = x\sin\!\left(\frac{3}{x}\right)$ folytonos függvény, így létezik a véges kétoldali határérték:
  $$\lim_{x \to 1} f(x) = 1 \cdot \sin 3 \approx 0{,}1411.$$
  Mivel $f(1) = 1{,}5 \neq \sin 3$, az $x = 1$ **megszüntethető** szakadási hely (elég volna $f(1)$-et $\sin 3$-ra átdefiniálni a folytonossághoz).

- **1/d — I (igen).** Minden $k \in \mathbb{N}$ ($k \ge 1$) esetén az $x_k = \frac{3}{k\pi}$ pontra $0 < x_k \le \frac{3}{\pi} < 1$, tehát $x_k \in (0, 2] \setminus \{1\}$, és
  $$f(x_k) = \frac{3}{k\pi}\sin(k\pi) = 0.$$
  Így $f$-nek végtelen sok zérushelye van a $[0, 2]$ intervallumon (a $0$-val együtt).

- **1/e — B ($-1$).** A $(-2, 0)$ nyílt intervallumon $f(x) = \frac{1}{2}x^2$, amelynek deriváltja $f'(x) = x$, így $f'(-1) = -1$.

- **1/f — N (nem).** Ez csak szükséges, de nem elégséges feltétel. Ellenpélda: $a_n = \sqrt{n}$, amelyre $a_{n+1} - a_n = \sqrt{n + 1} - \sqrt{n} = \frac{1}{\sqrt{n + 1} + \sqrt{n}} \to 0$, mégis $a_n \to +\infty$ (divergens).

- **1/g — N (nem).** Ha $\mathbb{R} \setminus \mathbb{Q}$ megszámlálható volna, akkor $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ két megszámlálható halmaz uniójaként megszámlálható lenne, ami ellentmond Cantor tételének ($\mathbb{R}$ nem megszámlálható).

- **1/h — C ($2$).** Bővítsünk a konjugálttal (gyöktelenítés):
  $$\sqrt{n^2 + 4n} - n = \frac{(n^2 + 4n) - n^2}{\sqrt{n^2 + 4n} + n} = \frac{4n}{n\left(\sqrt{1 + \frac{4}{n}} + 1\right)} = \frac{4}{\sqrt{1 + \frac{4}{n}} + 1} \xrightarrow{n \to \infty} \frac{4}{1 + 1} = 2.$$

- **1/i — $2$.** Használjuk a $\operatorname{tg} u = \frac{\sin u}{\cos u}$ definíciót és a $\lim_{u \to 0}\frac{\sin u}{u} = 1$ nevezetes határértéket ($u = 4x \to 0$):
  $$\lim_{x \to 0} \frac{\operatorname{tg}(4x)}{2x} = \lim_{x \to 0} \left(2 \cdot \frac{\sin(4x)}{4x} \cdot \frac{1}{\cos(4x)}\right) = 2 \cdot 1 \cdot \frac{1}{1} = 2.$$

- **1/j — B ($a^{x_1} > a^{x_2}$).** Ha $0 < a < 1$, akkor az $x \mapsto a^x$ exponenciális függvény **szigorúan monoton csökkenő** $\mathbb{R}$-en, tehát $x_1 < x_2 \implies a^{x_1} > a^{x_2}$.

- **1/k — C ($2x e^{x^2}$).** A láncszabály szerint (külső függvény $e^u$, belső $u = x^2$):
  $$\left(e^{x^2}\right)' = e^{x^2} \cdot (x^2)' = 2x e^{x^2}.$$

- **1/l — C ($1$).** Írjuk át exponenciális alakra ($x > 0$, ahol $\log$ a természetes logaritmus): $x^x = e^{x \log x}$. Mivel a L'Hospital-szabállyal
  $$\lim_{x \to 0 + 0} x \log x = \lim_{x \to 0 + 0} \frac{\log x}{1/x} \overset{\text{L'H}}{=} \lim_{x \to 0 + 0} \frac{1/x}{-1/x^2} = \lim_{x \to 0 + 0} (-x) = 0,$$
  az $e^u$ folytonossága miatt $\lim_{x \to 0 + 0} x^x = e^0 = 1$.

- **1/m — B ($x - \dfrac{x^2}{2}$).** Az $f(x) = \log(1 + x)$ (természetes logaritmus) deriváltjai $0$-ban: $f(0) = \log 1 = 0$, $f'(x) = \frac{1}{1 + x} \implies f'(0) = 1$, $f''(x) = -\frac{1}{(1 + x)^2} \implies f''(0) = -1$. Így
  $$T_2(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 = x - \frac{x^2}{2}.$$

- **1/n — B ($f(t) = 5e^{-4t}$).** Az $f'(t) = -4f(t)$ egyenlet általános megoldása $f(t) = Ce^{-4t}$. Az $f(0) = 5$ kezdeti feltételből $C e^0 = C = 5$, tehát $f(t) = 5e^{-4t}$.

- **1/o — N (nem).** Nyílt intervallumon minden konvex függvény folytonos (sőt minden pontban létezik a bal és a jobb oldali deriváltja is), de nem feltétlenül differenciálható minden pontban. Klasszikus ellenpélda az $f(x) = |x|$ függvény a $(-1, 1)$ (vagy $\mathbb{R}$) nyílt intervallumon: konvex, mégsem differenciálható az $x = 0$ pontban ($f'_-(0) = -1 \neq 1 = f'_+(0)$).

::: elmelet
**Elméleti háttér — a $0$-beli viselkedés finomságai (1/a–1/b):**
- Az $x\sin(3/x)$ függvény (a $0$-ban $0$ értékkel kiegészítve) klasszikus példa arra, hogy a folytonosságból **nem** következik a differenciálhatóság (az oszcilláció amplitúdója $0$-hoz tart, de a meredeksége nem csillapodik le).
- Összehasonlításképpen: $x^2 \sin(3/x)$ (a $0$-ban $0$ értékkel kiegészítve) már differenciálható a $0$-ban is ($f'(0) = 0$), de deriváltja nem folytonos a $0$-ban!
:::

---

## 2. feladat

a) Bizonyítsa be, hogy ha $(a_n)$ konvergens, akkor $a_{n+1} - a_n \to 0$ (és adjon ellenpéldát a megfordításra)! Definiálja a részsorozatot, bizonyítsa, hogy konvergens sorozat minden részsorozata ugyanoda tart, továbbá mondja ki és bizonyítsa a rendezés megőrzését határátmenetben! *(5 pont)*

b) Adja meg az $a^x$ ($a > 0$, $x \in \mathbb{R}$) hatványozás felépítését és pontos definícióját ($a > 1$ esetén szuprémummal/infimummal), igazolja a definíció jóldefiniáltságát, és bizonyítsa az $a^{x+y} = a^x \cdot a^y$ hatványazonosságot! *(5 pont)*

c) Adja meg az $f'(t) = k f(t)$ ($k \in \mathbb{R}$) és a $h'(t) = -gt$ differenciálegyenletek összes megoldását $\mathbb{R}$-en, bizonyítsa is az egyértelműségüket, és mutassa be a radioaktív bomlás vagy Newton lehűlési törvényének modelljét! *(5 pont)*

**Megoldás.**

### a) Szomszédos tagok különbsége, részsorozatok, rendezés megőrzése *(6. tétel)*

#### 1. $a_n \to a \implies a_{n+1} - a_n \to 0$ (és ellenpélda a megfordításra)

> **Tétel.** Ha $a_n \to a \in \mathbb{R}$, akkor $\lim_{n \to \infty} (a_{n+1} - a_n) = 0$.

*Bizonyítás:* Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a$, létezik olyan $n_0 \in \mathbb{N}$, hogy minden $k \ge n_0$ esetén $|a_k - a| < \frac{\varepsilon}{2}$. Ekkor minden $n \ge n_0$-ra egyszerre $n \ge n_0$ és $n + 1 \ge n_0$, így a háromszög-egyenlőtlenség szerint:
$$|a_{n+1} - a_n| = |(a_{n+1} - a) + (a - a_n)| \le |a_{n+1} - a| + |a_n - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Tehát $a_{n+1} - a_n \to 0$. $\blacksquare$

**Ellenpélda a megfordításra:** Legyen $a_n = \sqrt{n}$ ($n \in \mathbb{N}$). Ekkor
$$a_{n+1} - a_n = \sqrt{n + 1} - \sqrt{n} = \frac{1}{\sqrt{n + 1} + \sqrt{n}} \xrightarrow{n \to \infty} 0,$$
de $a_n = \sqrt{n} \to +\infty$, tehát $(a_n)$ divergens. *(Másik klasszikus példa: $a_n = \sum_{k=1}^n \frac{1}{\sqrt{k}} \ge \sqrt{n} \to +\infty$, ahol $a_{n+1} - a_n = \frac{1}{\sqrt{n+1}} \to 0$.)*

#### 2. Részsorozat definíciója és konvergens sorozat részsorozatai

> **Definíció (részsorozat).** Legyen $(a_n)$ sorozat, és legyen $n_1 < n_2 < n_3 < \dots$ természetes számok szigorúan növekedő sorozata. Ekkor a $b_k := a_{n_k}$ ($k \in \mathbb{N}$) sorozatot az $(a_n)$ sorozat **részsorozatának** nevezzük.

*Megfigyelés:* Teljes indukcióval minden $k \in \mathbb{N}$-re $n_k \ge k$ (hiszen $n_1 \ge 1$, és ha $n_k \ge k$, akkor $n_{k+1} > n_k \ge k \implies n_{k+1} \ge k + 1$).

> **Tétel.** Ha $a_n \to a \in \mathbb{R}$, akkor $(a_n)$ minden $(a_{n_k})$ részsorozata is $a$-hoz tart.

*Bizonyítás:* Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a$, van olyan $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$-ra $|a_n - a| < \varepsilon$. Ekkor minden $k \ge n_0$ esetén $n_k \ge k \ge n_0$, így
$$|a_{n_k} - a| < \varepsilon.$$
Tehát $k_0 := n_0$ megfelelő küszöbindex, vagyis $a_{n_k} \to a$. $\blacksquare$

#### 3. A rendezés megőrzése határátmenetben

> **Tétel.** Ha egy $N \in \mathbb{N}$ küszöbtől kezdve (speciálisan minden $n \in \mathbb{N}$-re) $a_n \le b_n$, továbbá $a_n \to a \in \mathbb{R}$ és $b_n \to b \in \mathbb{R}$, akkor $a \le b$.

*Bizonyítás (indirekt):* Tegyük fel, hogy $a > b$, és legyen $\varepsilon := \frac{a - b}{2} > 0$.
Mivel $a_n \to a$, van $n_1 \in \mathbb{N}$, hogy $n \ge n_1 \implies a_n > a - \varepsilon = \frac{a + b}{2}$.
Mivel $b_n \to b$, van $n_2 \in \mathbb{N}$, hogy $n \ge n_2 \implies b_n < b + \varepsilon = \frac{a + b}{2}$.
Ekkor bármely $n \ge \max\{N, n_1, n_2\}$ indexre
$$b_n < \frac{a + b}{2} < a_n,$$
ami ellentmond az $a_n \le b_n$ feltételnek. Tehát $a \le b$. $\blacksquare$

*(Megjegyzés: szigorú egyenlőtlenség nem feltétlenül marad meg határátmenetben, pl. $a_n = \frac{1}{2n} < \frac{1}{n} = b_n$, mégis $\lim a_n = \lim b_n = 0$.)*

---

### b) Az $a^x$ ($a > 0$, $x \in \mathbb{R}$) hatványozás definíciója, jóldefiniáltsága és az $a^{x+y} = a^x a^y$ azonosság *(24. tétel)*

#### 1. Fokozatos felépítés ($\mathbb{N} \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{R}$)

Legyen $a > 0$.
- **Természetes kitevő ($n \in \mathbb{N}$):** $a^n = \underbrace{a \cdot a \cdots a}_{n}$.
- **Egész kitevő ($k \in \mathbb{Z}$):** $a^0 := 1$, és $n \in \mathbb{N}$-re $a^{-n} := \frac{1}{a^n}$.
- **Racionális kitevő ($r = \frac{p}{q} \in \mathbb{Q}$, $p \in \mathbb{Z}$, $q \in \mathbb{N}$):** $a^{p/q} := \sqrt[q]{a^p}$ (a pozitív $q$-adik gyök). Ez független a tört alakjától: ha $\frac{n}{m} = \frac{p}{q}$, akkor $nq = pm$, így $\bigl(\sqrt[m]{a^n}\bigr)^{mq} = a^{nq} = a^{pm} = \bigl(\sqrt[q]{a^p}\bigr)^{mq}$, és a pozitív számokon az $mq$-adik hatványozás injektivitása miatt $\sqrt[m]{a^n} = \sqrt[q]{a^p}$. Racionális kitevőkre teljesül a szigorú monotonitás ($a > 1, r_1 < r_2 \implies a^{r_1} < a^{r_2}$) és az $a^{r_1 + r_2} = a^{r_1} a^{r_2}$ azonosság.
- **Valós kitevő ($x \in \mathbb{R}$):**
  - Ha **$a > 1$**, definiáljuk a két halmazt:
    $$A_x := \{a^r : r \in \mathbb{Q},\ r < x\}, \qquad B_x := \{a^s : s \in \mathbb{Q},\ s > x\},$$
    és legyen
    $$a^x := \sup A_x = \inf B_x.$$
  - Ha **$a = 1$**, legyen $1^x := 1$.
  - Ha **$0 < a < 1$**, akkor $\frac{1}{a} > 1$, és legyen $a^x := \left(\frac{1}{a}\right)^{-x}$ (ekvivalensen $\inf\{a^r : r \in \mathbb{Q}, r < x\} = \sup\{a^s : s \in \mathbb{Q}, s > x\}$).

#### 2. A definíció jóldefiniáltságának igazolása ($a > 1$)

Meg kell mutatnunk, hogy $\sup A_x$ és $\inf B_x$ létezik, **egyenlők**, és racionális $x$-re egybeesnek a korábbi definícióval:
1. Az arkhimédészi tulajdonság miatt $A_x$ és $B_x$ nem üresek. Bármely $r \in \mathbb{Q}$, $r < x$ és $s \in \mathbb{Q}$, $s > x$ esetén $r < s$, így a racionális kitevős monotonitás szerint $a^r < a^s$. Tehát $B_x$ minden eleme felső korlátja $A_x$-nek, ezért a teljességi axióma szerint létezik $\sup A_x \in \mathbb{R}$, és $\sup A_x \le a^s$ minden $s > x$ racionálisra, így $\sup A_x$ alsó korlátja $B_x$-nek, tehát létezik $\inf B_x \in \mathbb{R}$ és
   $$\sup A_x \le \inf B_x.$$
2. Rögzítsünk egy $s_0 > x$ racionális számot. Tetszőleges $n \in \mathbb{N}$ esetén $\mathbb{Q}$ sűrűsége miatt választhatók olyan $r, s \in \mathbb{Q}$ számok, amelyekre $r < x < s < s_0$ és $s - r < \frac{1}{n}$. Ekkor $a^r < a^{s_0}$ és $a^{s - r} < a^{1/n}$, így
   $$0 \le \inf B_x - \sup A_x \le a^s - a^r = a^r\bigl(a^{s - r} - 1\bigr) \le a^{s_0}\bigl(\sqrt[n]{a} - 1\bigr).$$
   Mivel $\lim_{n \to \infty} \sqrt[n]{a} = 1$, a jobb oldal $0$-hoz tart $n \to \infty$ esetén. Mivel $\inf B_x - \sup A_x \ge 0$ minden $n$-re kisebb vagy egyenlő a $0$-hoz tartó jobb oldalnál, szükségképpen $\inf B_x - \sup A_x = 0$, azaz $\sup A_x = \inf B_x$.
3. Ha $x \in \mathbb{Q}$, akkor a racionális monotonitás szerint $a^r < a^x < a^s$ minden $r < x < s$ racionálisra, így $\sup A_x \le a^x \le \inf B_x$; a két vég egyenlősége miatt az új és a régi definíció egybeesik.

#### 3. Az $a^{x + y} = a^x \cdot a^y$ hatványazonosság bizonyítása

Először belátjuk (az $a > 1$ esetre), hogy $a^x$ **szigorúan monoton nő** és **folytonos** (azaz $x_n \to x \implies a^{x_n} \to a^x$):
- *Szigorú monotonitás:* Ha $x_1 < x_2$, válasszunk $x_1 < r_1 < r_2 < x_2$ racionális számokat; ekkor $a^{x_1} \le a^{r_1} < a^{r_2} \le a^{x_2}$.
- *Folytonosság ($x_n \to x \implies a^{x_n} \to a^x$):* Adott $\varepsilon > 0$-hoz a $\sup A_x = a^x = \inf B_x$ egyenlőség és a szuprémum/infimum $\varepsilon$-os jellemzése miatt léteznek $r < x < s$ racionális számok, amelyekre $a^x - \varepsilon < a^r$ és $a^s < a^x + \varepsilon$. Mivel $x_n \to x$, egy $n_0$-tól kezdve $r < x_n < s$, így a szigorú monotonitás miatt $a^x - \varepsilon < a^r < a^{x_n} < a^s < a^x + \varepsilon$, azaz $|a^{x_n} - a^x| < \varepsilon$.

Most legyenek $x, y \in \mathbb{R}$ tetszőlegesek, és válasszunk olyan $(r_n), (s_n)$ racionális sorozatokat, amelyekre $r_n \to x$ és $s_n \to y$ ($\mathbb{Q}$ sűrűsége miatt léteznek, pl. $r_n = \frac{[nx]}{n}$). Ekkor $r_n + s_n \to x + y$ (szintén racionális sorozat).
Az $a > 1$ esetben a folytonosságot és a racionális kitevős $a^{r_n + s_n} = a^{r_n} a^{s_n}$ azonosságot felhasználva:
$$a^{x + y} = \lim_{n \to \infty} a^{r_n + s_n} = \lim_{n \to \infty} \bigl(a^{r_n} \cdot a^{s_n}\bigr) = \left(\lim_{n \to \infty} a^{r_n}\right)\left(\lim_{n \to \infty} a^{s_n}\right) = a^x \cdot a^y.$$
Ha $a = 1$, akkor $1^{x+y} = 1 = 1^x \cdot 1^y$ triviális. Ha $0 < a < 1$, akkor $b := \frac{1}{a} > 1$, és az $a > 1$ esetet $b$-re alkalmazva:
$$a^{x + y} = b^{-(x + y)} = b^{(-x) + (-y)} = b^{-x} \cdot b^{-y} = a^x \cdot a^y. \qquad \blacksquare$$

---

### c) Az $f'(t) = k f(t)$ és $h'(t) = -gt$ differenciálegyenletek és egy alkalmazási modell *(39. tétel)*

Mindkét egyenlet egyértelműségének kulcsa a Lagrange-középértéktétel következménye: **ha egy $F : \mathbb{R} \to \mathbb{R}$ differenciálható függvényre $F'(t) = 0$ minden $t \in \mathbb{R}$-re, akkor $F$ állandó $\mathbb{R}$-en** (bármely $t \neq 0$-ra a $0$ és $t$ közötti $c$-vel $F(t) - F(0) = F'(c)(t - 0) = 0 \implies F(t) = F(0)$).

#### 1. Az $f'(t) = k f(t)$ ($k \in \mathbb{R}$) differenciálegyenlet összes megoldása $\mathbb{R}$-en

**Az összes megoldás:** $f(t) = C e^{kt}$, ahol $C \in \mathbb{R}$ tetszőleges állandó (a $C = f(0)$ kezdeti érték).

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** A láncszabály szerint minden $t \in \mathbb{R}$-re
  $$\bigl(C e^{kt}\bigr)' = C \cdot k e^{kt} = k \cdot \bigl(C e^{kt}\bigr).$$
- **Csak ezek a megoldások (egyértelműség):** Legyen $f : \mathbb{R} \to \mathbb{R}$ az egyenlet tetszőleges megoldása, és tekintsük a
  $$g(t) := f(t)\,e^{-kt} \qquad (t \in \mathbb{R})$$
  segédfüggvényt! Mivel $f$ és $e^{-kt}$ differenciálható $\mathbb{R}$-en, a szorzat- és láncszabállyal:
  $$g'(t) = f'(t)e^{-kt} + f(t)\bigl(-k e^{-kt}\bigr) = k f(t)e^{-kt} - k f(t)e^{-kt} = 0 \qquad (\forall t \in \mathbb{R}).$$
  Mivel $g' \equiv 0$ az $\mathbb{R}$ intervallumon, létezik $C \in \mathbb{R}$, amelyre $g(t) = C$ minden $t \in \mathbb{R}$-re, azaz $f(t)e^{-kt} = C$, ahonnan $e^{kt}$-vel szorozva:
  $$f(t) = C e^{kt}. \qquad \blacksquare$$

#### 2. A $h'(t) = -gt$ differenciálegyenlet összes megoldása $\mathbb{R}$-en

**Az összes megoldás ($g \in \mathbb{R}$ állandó):** $h(t) = -\dfrac{gt^2}{2} + C$, ahol $C \in \mathbb{R}$ tetszőleges állandó (szabadesésnél a $C = h(0)$ kezdeti magasság).

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** $\left(-\frac{gt^2}{2} + C\right)' = -\frac{g}{2}\cdot 2t + 0 = -gt$.
- **Csak ezek a megoldások:** Ha $h : \mathbb{R} \to \mathbb{R}$ tetszőleges megoldás, tekintsük az $F(t) := h(t) + \frac{gt^2}{2}$ segédfüggvényt. Ekkor minden $t \in \mathbb{R}$-re
  $$F'(t) = h'(t) + gt = -gt + gt = 0,$$
  így $F$ állandó $\mathbb{R}$-en: $F(t) = C$ ($C \in \mathbb{R}$), vagyis $h(t) = -\frac{gt^2}{2} + C$. $\blacksquare$

#### 3. Alkalmazási modell: radioaktív bomlás és kormeghatározás

Egy radioaktív izotóp (például a $^{14}\mathrm{C}$ szénizotóp) esetén a bomlás pillanatnyi sebessége (az $f(t)$ mennyiség változási üteme) arányos a még jelen lévő atommagok $f(t)$ mennyiségével:
$$f'(t) = k f(t), \qquad \text{ahol } k < 0 \text{ a bomlási állandó.}$$
A fenti tétel szerint az $f(0) = m_0 > 0$ kezdeti mennyiséghez tartozó egyetlen megoldás:
$$f(t) = m_0 e^{kt} \qquad (t \ge 0).$$
A **felezési idő** az a $T > 0$ időtartam, amely alatt a mennyiség pontosan a felére csökken, azaz $f(t + T) = \frac{1}{2} f(t)$:
$$m_0 e^{k(t + T)} = \frac{1}{2} m_0 e^{kt} \implies e^{kT} = \frac{1}{2} \implies k = -\frac{\log 2}{T}$$
(ahol $\log$ a természetes logaritmus, és $m_0 > 0$ miatt egyszerűsíthettünk vele). Ezzel $f(t) = m_0 \cdot 2^{-t/T}$. A radiokarbonos kormeghatározásnál ($^{14}\mathrm{C}$ esetén $T \approx 5700$ év) a $t > 0$ korú leletben mért $r = \frac{f(t)}{m_0} \in (0, 1)$ arányból a lelet kora egyértelműen kiszámítható:
$$e^{kt} = r \implies t = \frac{\log r}{k} = -T \cdot \frac{\log r}{\log 2}.$$

*(Megjegyzés — Newton lehűlési törvénye röviden: állandó $T_\infty$ környezeti hőmérsékletben $T'(t) = k\bigl(T(t) - T_\infty\bigr)$ ($k < 0$), ami az $f(t) = T(t) - T_\infty$ eltolással $f'(t) = kf(t)$-re redukálódik, így a $T(0) = T_0$ kezdeti feltételhez tartozó egyetlen megoldás $T(t) = T_\infty + (T_0 - T_\infty)e^{kt}$.)*

---

## 3. feladat

a) A függvényhatárérték formális $\varepsilon$–$\delta$ definíciója segítségével igazolja, hogy
$$\lim_{x \to 0} \frac{x^3 - 1}{x^2 + 1} = -1!$$
*(5 pont)*

b) A folytonosság $\varepsilon$–$\delta$ definíciója alapján adott $\varepsilon > 0$-hoz alkalmas $\delta > 0$-t megadva igazolja, hogy az $f(x) = \dfrac{x + 1}{x - 1}$ függvény folytonos az $a = 2$ pontban! *(5 pont)*

**Megoldás.**

### a) Függvényhatárérték igazolása $\varepsilon$–$\delta$ definícióval *(5 pont)*

**Alkalmas választás: $\mathbf{\delta = \min\left\{1,\ \dfrac{\varepsilon}{2}\right\}}$.**

*Előkészítő számítás:*
A $h(x) = \frac{x^3 - 1}{x^2 + 1}$ függvény az egész $\mathbb{R}$-en értelmezett ($x^2 + 1 \ge 1 > 0$), így $0$ torlódási pontja $D(h)$-nak. A definíció szerint minden $\varepsilon > 0$-hoz olyan $\delta > 0$-t keresünk, amelyre
$$0 < |x - 0| < \delta \implies \left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| < \varepsilon.$$

Hozzuk közös nevezőre az eltérést:
$$\frac{x^3 - 1}{x^2 + 1} - (-1) = \frac{x^3 - 1}{x^2 + 1} + 1 = \frac{x^3 - 1 + x^2 + 1}{x^2 + 1} = \frac{x^3 + x^2}{x^2 + 1} = \frac{x^2(x + 1)}{x^2 + 1}.$$
Így
$$\left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| = \frac{x^2\,|x + 1|}{x^2 + 1}.$$

*Formális bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges, és válasszuk:
$$\delta := \min\left\{1,\ \frac{\varepsilon}{2}\right\} > 0.$$
Tegyük fel, hogy $x \in \mathbb{R}$ és $0 < |x| < \delta$. Ekkor egyszerre teljesül:
1. $|x| < \delta \le 1$, amiből:
   - $|x + 1| \le |x| + 1 < 1 + 1 = 2$ (háromszög-egyenlőtlenség);
   - $x^2 = |x|\cdot|x| < 1 \cdot |x| = |x|$;
   - $x^2 + 1 \ge 1 > 0$, így $\frac{1}{x^2 + 1} \le 1$;
2. $|x| < \delta \le \dfrac{\varepsilon}{2}$.

Ezeket összevonva kapjuk:
$$\left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| = \frac{x^2\,|x + 1|}{x^2 + 1} < \frac{|x| \cdot 2}{1} = 2|x| < 2 \cdot \frac{\varepsilon}{2} = \varepsilon.$$
Ezzel a formális definíció alapján igazoltuk, hogy $\displaystyle\lim_{x \to 0} \frac{x^3 - 1}{x^2 + 1} = -1$. $\blacksquare$

---

### b) Folytonosság igazolása $\varepsilon$–$\delta$ definícióval *(5 pont)*

**Alkalmas választás: $\mathbf{\delta = \min\left\{\dfrac{1}{2},\ \dfrac{\varepsilon}{4}\right\}}$.**

*Előkészítő számítás:*
Az $f(x) = \frac{x + 1}{x - 1}$ függvény értelmezési tartománya $D(f) = \mathbb{R} \setminus \{1\}$, az $a = 2$ pontbeli függvényérték pedig
$$f(2) = \frac{2 + 1}{2 - 1} = 3.$$
Azt kell igazolnunk, hogy minden $\varepsilon > 0$-hoz létezik olyan $\delta > 0$, amelyre minden $x \in D(f)$, $|x - 2| < \delta$ esetén $|f(x) - f(2)| < \varepsilon$.

Alakítsuk át az eltérést ($x \neq 1$):
$$f(x) - f(2) = \frac{x + 1}{x - 1} - 3 = \frac{(x + 1) - 3(x - 1)}{x - 1} = \frac{-2x + 4}{x - 1} = \frac{-2(x - 2)}{x - 1},$$
tehát
$$|f(x) - 3| = \frac{2|x - 2|}{|x - 1|}.$$
Ahhoz, hogy a nevezőt alulról pozitív számmal korlátozzuk (és $x$-et biztosan távol tartsuk a $1$-es szakadási helytől), előzetesen kikötjük, hogy $|x - 2| < \frac{1}{2}$.

*Formális bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges, és válasszuk:
$$\delta := \min\left\{\frac{1}{2},\ \frac{\varepsilon}{4}\right\} > 0.$$
Tegyük fel, hogy $|x - 2| < \delta$. Ekkor:
1. $|x - 2| < \delta \le \dfrac{1}{2}$, vagyis $\dfrac{3}{2} < x < \dfrac{5}{2}$. Ebből egyrészt $x \neq 1$ (tehát $x \in D(f)$), másrészt $x - 1 > \dfrac{1}{2} > 0$, azaz $|x - 1| > \dfrac{1}{2}$, így $\dfrac{1}{|x - 1|} < 2$.
2. $|x - 2| < \delta \le \dfrac{\varepsilon}{4}$.

Ezeket behelyettesítve:
$$|f(x) - f(2)| = \frac{2|x - 2|}{|x - 1|} \le 4|x - 2| < 4 \cdot \frac{\varepsilon}{4} = \varepsilon$$
*(megjegyzés: az $x = 2$ esetre $0 < \varepsilon$, $x \neq 2$-re pedig szigorúan $< 4|x - 2|$, tehát a $\le 4|x - 2| < \varepsilon$ becslés minden $|x - 2| < \delta$ esetén érvényes)*.

Tehát az $f(x) = \frac{x + 1}{x - 1}$ függvény a definíció szerint folytonos az $a = 2$ pontban. $\blacksquare$

::: elmelet
**Elméleti háttér — miért $\delta \le \frac{1}{2}$ a b) részben?**
- Racionális törtfüggvényeknél a nevezőt **alulról** kell becsülni egy pozitív konstanssal. Ha itt $\delta \le 1$-et kötöttünk volna ki, az $(1, 3)$ környezet egészen az $x = 1$ pólusig érne, ahol $\frac{1}{|x - 1|}$ nem korlátos! A pólustól való távolság ($|2 - 1| = 1$) felét választva ($\delta \le \frac{1}{2}$) garantáljuk, hogy $|x - 1| > \frac{1}{2}$ maradjon.
:::

---

## 4. feladat

a) Definiálja az egyenlő számosságot és a megszámlálható halmazt! Bizonyítsa be, hogy megszámlálható halmazok megszámlálható uniója megszámlálható, és innen $\mathbb{Q}$ (és az algebrai számok halmaza) megszámlálható; továbbá bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálható, valamint mondja ki és bizonyítsa Cantor tételét ($|H| < |\mathcal{P}(H)|$)! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálhatóság $f^*$ segédfüggvényes ekvivalens jellemzését, majd ennek segítségével bizonyítsa szigorúan (a $g(x) = g(a)$ esetet is kezelve) a láncszabályt! *(10 pont)*

**Megoldás.**

### a) Számosság, megszámlálhatóság, $\mathbb{Q}$, algebrai számok, $\mathbb{R}$ és Cantor tétele *(11. tétel)*

#### 1. Definíciók

- **Egyenlő számosság:** Az $A$ és $B$ halmazok **egyenlő számosságúak** (ekvivalensek, jelölése $A \sim B$ vagy $|A| = |B|$), ha létezik $\varphi : A \to B$ bijektív leképezés.
- **Megszámlálhatóan végtelen halmaz:** Az $A$ halmaz **megszámlálhatóan végtelen**, ha $A \sim \mathbb{N}$ (azaz elemei sorozatba rendezhetők ismétlés nélkül: $A = \{a_1, a_2, a_3, \dots\}$).
- **Megszámlálható halmaz:** Az $A$ halmaz **megszámlálható**, ha véges vagy megszámlálhatóan végtelen (ekvivalensen: ha létezik $\mathbb{N} \to A$ szürjekció, feltéve $A \neq \emptyset$, illetve $A \to \mathbb{N}$ injekció). Ha nem megszámlálható, akkor **nem megszámlálható** (megszámlálhatatlan).

*(Megjegyzés: megszámlálható halmaz minden részhalmaza megszámlálható — a szülőhalmaz felsorolásából megtartjuk a részhalmaz elemeit az eredeti sorrendben.)*

#### 2. Megszámlálható halmazok megszámlálható uniója megszámlálható

> **Tétel.** Ha minden $k \in \mathbb{N}$ esetén $A_k$ megszámlálható halmaz, akkor az $A = \bigcup_{k=1}^{\infty} A_k$ unió is megszámlálható.

*Bizonyítás:*
Ha minden $A_k$ üres, akkor $A = \emptyset$ véges (tehát megszámlálható). Az üres halmazokat elhagyva feltehető, hogy minden $A_k \neq \emptyset$ (és ha csak véges sok $A_k$ van, az utolsót megismételve megszámlálhatóan végtelen sokra egészíthetjük ki).
Mivel minden $A_k$ nemüres és megszámlálható, elemei felsorolhatók egy (véges esetben az utolsó elem ismétlésével végtelenné tett) sorozatba:
$$A_k = \{a_{k,1},\ a_{k,2},\ a_{k,3},\ \dots\} \qquad (k = 1, 2, 3, \dots).$$
Írjuk ezeket egy végtelen táblázat soraiba, és járjuk be a táblázatot **átlósan** a $k + j$ indexösszeg növekvő sorrendjében ($k + j = 2, 3, 4, \dots$):
$$a_{1,1};\quad a_{1,2},\ a_{2,1};\quad a_{1,3},\ a_{2,2},\ a_{3,1};\quad a_{1,4},\ a_{2,3},\ a_{3,2},\ a_{4,1};\quad \dots$$
Minden átlón véges sok (a $k + j = m$ átlón $m - 1$ darab) elem áll, és az $A$ halmaz minden $a_{k,j}$ eleme pontosan a $(k + j - 1)$-edik átlón megjelenik. Ha a felsorolásból kihagyjuk a korábban már szerepelt elemeket, akkor $A$ minden elemét pontosan egyszer tartalmazó véges vagy végtelen sorozatot kapunk, tehát $A$ megszámlálható. $\blacksquare$

#### 3. $\mathbb{Q}$ és az algebrai számok halmazának megszámlálhatósága

- **$\mathbb{Q}$ megszámlálható:**
  Először $\mathbb{Z}$ megszámlálható ($0, 1, -1, 2, -2, \dots$). Minden rögzített $q \in \mathbb{N}$ pozitív nevezőre az
  $$A_q := \left\{\frac{p}{q} : p \in \mathbb{Z}\right\}$$
  halmaz bijekcióban áll $\mathbb{Z}$-vel ($p \mapsto \frac{p}{q}$), tehát megszámlálható. Mivel
  $$\mathbb{Q} = \bigcup_{q=1}^{\infty} A_q,$$
  az előző tétel szerint $\mathbb{Q}$ megszámlálhatóan végtelen.

- **Az algebrai számok halmaza megszámlálható:**
  Egy valós (vagy komplex) $\alpha$ szám **algebrai**, ha gyöke egy nem azonosan nulla, egész együtthatós $p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_0$ ($n \in \mathbb{N}$, $a_i \in \mathbb{Z}$, $a_n \neq 0$) polinomnak. Definiáljuk a polinom **magasságát**:
  $$h(p) := n + |a_n| + |a_{n-1}| + \dots + |a_0| \in \mathbb{N}.$$
  Minden rögzített $h \in \mathbb{N}$ esetén csak **véges sok** $h$ magasságú egész együtthatós polinom létezik (hiszen $n \le h$ és minden $|a_i| \le h$, ami véges sok lehetőség). Mivel minden $n$-edfokú nem nulla polinomnak legfeljebb $n$ gyöke van, a $h$ magasságú polinomok gyökeinek $G_h$ halmaza **véges**.
  Az algebrai számok halmaza pontosan $\bigcup_{h=1}^{\infty} G_h$, amely megszámlálhatóan sok véges halmaz uniójaként **megszámlálható**. $\blacksquare$

#### 4. $\mathbb{R}$ nem megszámlálható (Cantor, 1874)

> **Tétel.** Az $\mathbb{R}$ halmaz nem megszámlálható.

*Bizonyítás (egymásba skatulyázott intervallumokkal és a Cantor-féle tulajdonsággal):*
Tegyük fel **indirekt**, hogy $\mathbb{R}$ megszámlálható, azaz elemei felsorolhatók egy sorozatban: $\mathbb{R} = \{c_1, c_2, c_3, \dots\}$.
Konstruáljunk rekurzívan $[a_1, b_1] \supset [a_2, b_2] \supset [a_3, b_3] \supset \dots$ korlátos zárt intervallumokat ($a_n < b_n$) úgy, hogy minden $n \in \mathbb{N}$-re $c_n \notin [a_n, b_n]$:
- **1. lépés:** Válasszunk egy $[a_1, b_1]$ korlátos zárt intervallumot ($a_1 < b_1$), amely nem tartalmazza $c_1$-et (például $[c_1 + 1, c_1 + 2]$).
- **$n$-edik lépés ($n \ge 2$):** Ha az $[a_{n-1}, b_{n-1}]$ intervallum már adott ($d = b_{n-1} - a_{n-1} > 0$), osszuk három egyenlő részre:
  $$\left[a_{n-1},\ a_{n-1} + \frac{d}{3}\right], \qquad \left[a_{n-1} + \frac{d}{3},\ a_{n-1} + \frac{2d}{3}\right], \qquad \left[a_{n-1} + \frac{2d}{3},\ b_{n-1}\right].$$
  A két szélső zárt harmad diszjunkt, ezért a $c_n$ szám legfeljebb az egyikükben lehet benne. Válasszuk $[a_n, b_n]$-nek azt a szélső harmadot, amely **nem** tartalmazza $c_n$-et (ha egyik sem tartalmazza, válasszuk a bal oldalit).

Az így nyert egymásba skatulyázott korlátos zárt intervallumoknak a **Cantor-féle tulajdonság** (9. szakasz, a teljességi axióma következménye) szerint van közös $c \in \bigcap_{n=1}^{\infty} [a_n, b_n]$ pontjuk.
Ekkor $c \in \mathbb{R}$, ugyanakkor egyetlen $n \in \mathbb{N}$ esetén sem lehet $c = c_n$, hiszen $c \in [a_n, b_n]$, míg $c_n \notin [a_n, b_n]$. Tehát $c$ kimaradt a felsorolásból — ellentmondás! Következésképpen $\mathbb{R}$ nem megszámlálható. $\blacksquare$

*(Megjegyzés: $\mathbb{R}$ megszámlálhatatlansága Cantor átlós módszerével is bizonyítható a $(0, 1)$-beli tizedes törtek $n$-edik jegyének $4$-re vagy $5$-re való megváltoztatásával.)*

#### 5. Cantor tétele ($|H| < |\mathcal{P}(H)|$)

> **Tétel (Cantor tétele).** Tetszőleges $H$ halmaz esetén a hatványhalmaz $\mathcal{P}(H)$ (a $H$ összes részhalmazának halmaza) szigorúan nagyobb számosságú, mint $H$: létezik injektív leképezés $H$-ból $\mathcal{P}(H)$-ba, de **nem létezik** szürjektív (így bijektív sem) $f : H \to \mathcal{P}(H)$ leképezés.

*Bizonyítás:*
1. **$|H| \le |\mathcal{P}(H)|$:** Az $\iota : H \to \mathcal{P}(H)$, $\iota(x) := \{x\}$ leképezés nyilvánvalóan injektív (mert $\{x\} = \{y\} \implies x = y$).
2. **Nem létezik szürjektív $f : H \to \mathcal{P}(H)$ leképezés:**
   Tegyük fel **indirekt**, hogy létezik $f : H \to \mathcal{P}(H)$ szürjektív leképezés. Minden $x \in H$-ra $f(x) \subset H$, így értelmes a kérdés, hogy $x \in f(x)$ vagy $x \notin f(x)$. Definiáljuk a következő $A \subset H$ részhalmazt ($A \in \mathcal{P}(H)$):
   $$A := \{x \in H : x \notin f(x)\}.$$
   Mivel $f$ szürjektív, létezik olyan $a \in H$ elem, amelyre $f(a) = A$. Vizsgáljuk meg, hogy $a \in A$ teljesül-e!
   - Ha $a \in A$, akkor az $A$ definíciója szerint $a \notin f(a) = A$ — ellentmondás!
   - Ha $a \notin A$, akkor mivel $f(a) = A$, teljesül $a \notin f(a)$, így az $A$ definíciója szerint $a \in A$ — ellentmondás!

Mindkét eset ellentmondásra vezet ($a \in A \iff a \notin A$). Tehát nem létezik szürjektív (speciálisan bijektív) leképezés $H$-ról $\mathcal{P}(H)$-ra, azaz $|H| < |\mathcal{P}(H)|$. $\blacksquare$

---

### b) A differenciálhatóság $f^*$ jellemzése és a láncszabály szigorú bizonyítása *(29. tétel)*

#### 1. A differenciálhatóság ekvivalens jellemzése az $f^*$ segédfüggvénnyel

> **Tétel (differenciálhatóság ekvivalens jellemzése).** Legyen az $f$ függvény értelmezve az $a \in \mathbb{R}$ pont egy $U$ környezetében. Ekkor $f$ pontosan akkor differenciálható az $a$ pontban, ha létezik olyan, az $U$ környezeten értelmezett és az $a$ pontban **folytonos** $f^* : U \to \mathbb{R}$ függvény, amelyre minden $x \in U$ esetén
> $$f(x) - f(a) = f^*(x)\,(x - a).$$
> Ekkor $f'(a) = f^*(a)$ (és $f^*$ egyértelműen meghatározott $U$-n).

*Bizonyítás:*
- **($\Rightarrow$ irány):** Tegyük fel, hogy $f$ differenciálható $a$-ban (vagyis létezik és véges $f'(a) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a}$). Definiáljuk az $f^* : U \to \mathbb{R}$ függvényt az alábbi módon:
  $$f^*(x) := \begin{cases} \dfrac{f(x) - f(a)}{x - a}, & \text{ha } x \in U \setminus \{a\}, \\[6pt] f'(a), & \text{ha } x = a. \end{cases}$$
  - Az $f(x) - f(a) = f^*(x)(x - a)$ egyenlőség $x \in U \setminus \{a\}$ esetén a definícióból közvetlenül adódik ($(x - a)$-val átszorozva), $x = a$ esetén pedig mindkét oldal $0$ ($0 = f'(a)\cdot 0$).
  - Mivel $\lim_{x \to a} f^*(x) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} = f'(a) = f^*(a)$, az $f^*$ függvény **folytonos** az $a$ pontban.

- **($\Leftarrow$ irány):** Tegyük fel, hogy létezik az $U$ környezeten olyan $a$-ban folytonos $f^*$ függvény, amelyre $f(x) - f(a) = f^*(x)(x - a)$ minden $x \in U$-ra.
  Ekkor minden $x \in U \setminus \{a\}$ pontban eloszthatunk $(x - a) \neq 0$-val:
  $$\frac{f(x) - f(a)}{x - a} = f^*(x).$$
  Mivel $f^*$ folytonos $a$-ban, létezik és véges az $x \to a$ határérték:
  $$\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{x \to a} f^*(x) = f^*(a) \in \mathbb{R}.$$
  Tehát $f$ differenciálható az $a$ pontban, és $f'(a) = f^*(a)$. $\blacksquare$

#### 2. A láncszabály kimondása és szigorú bizonyítása

> **Tétel (láncszabály).** Tegyük fel, hogy a $g$ függvény differenciálható az $a \in \mathbb{R}$ pontban, az $f$ függvény pedig differenciálható a $b := g(a)$ pontban. Ekkor a $h := f \circ g$ összetett függvény ($h(x) = f(g(x))$) értelmezve van $a$ egy környezetében, differenciálható az $a$ pontban, és
> $$(f \circ g)'(a) = f'\bigl(g(a)\bigr) \cdot g'(a).$$

*Megjegyzés a klasszikus hibáról:* A naiv $\frac{f(g(x)) - f(g(a))}{x - a} = \frac{f(g(x)) - f(g(a))}{g(x) - g(a)}\cdot\frac{g(x) - g(a)}{x - a}$ átalakítás **hibás**, ha $a$ minden pontozott környezetében létezik olyan $x \neq a$, amelyre $g(x) = g(a)$ (például ha $g$ konstans, vagy $g(x) = x^2 \sin(1/x)$, $g(0) = 0$ a $0$-ban), mert akkor $0$-val osztanánk! Az $f^*$ segédfüggvény ezt a problémát **osztás nélkül**, teljes általánosságban kezeli.

*Szigorú bizonyítás:*
1. **A segédfüggvények felírása:**
   - Mivel $g$ differenciálható $a$-ban, az előző tétel szerint létezik $a$-nak egy $U_1$ környezete és rajta egy $a$-ban folytonos $g^* : U_1 \to \mathbb{R}$ függvény úgy, hogy
     $$g(x) - g(a) = g^*(x)\,(x - a) \qquad (\forall x \in U_1), \qquad g^*(a) = g'(a).$$
   - Mivel $f$ differenciálható $b = g(a)$-ban, létezik $b$-nek egy $V$ környezete és rajta egy $b$-ben folytonos $f^* : V \to \mathbb{R}$ függvény úgy, hogy
     $$f(y) - f(b) = f^*(y)\,(y - b) \qquad (\forall y \in V), \qquad f^*(b) = f'(b) = f'\bigl(g(a)\bigr).$$

2. **Közös környezet biztosítása:**
   Mivel $g$ differenciálható $a$-ban, $g$ **folytonos** is $a$-ban. Ezért a $b = g(a)$ pont $V$ környezetéhez létezik $a$-nak olyan $U \subset U_1$ környezete, hogy minden $x \in U$ esetén $g(x) \in V$. Így a $h(x) = f(g(x))$ és az $f^*(g(x))$ függvények is értelmezve vannak az $U$ környezeten.

3. **A $h^*$ segédfüggvény előállítása (osztás nélkül!):**
   Bármely $x \in U$ esetén $y := g(x) \in V$, így behelyettesíthető az $f$-re vonatkozó egyenlőségbe, majd alkalmazható a $g$-re vonatkozó egyenlőség (ez a $g(x) = g(a)$ pontokban is minden további nélkül igaz, hiszen ott $0 = f^*(g(a)) \cdot 0 = f^*(g(a)) g^*(x)(x - a)$!):
   $$\begin{aligned}
   h(x) - h(a) &= f\bigl(g(x)\bigr) - f\bigl(g(a)\bigr) \\
   &= f^*\bigl(g(x)\bigr)\cdot\bigl(g(x) - g(a)\bigr) \\
   &= \underbrace{f^*\bigl(g(x)\bigr)\cdot g^*(x)}_{=: \, h^*(x)}\,(x - a) \qquad (\forall x \in U).
   \end{aligned}$$

4. **$h^*$ folytonossága $a$-ban és befejezés:**
   - Mivel $g$ folytonos $a$-ban és $f^*$ folytonos $g(a)$-ban, folytonos függvények kompozíciójaként $f^* \circ g$ folytonos $a$-ban.
   - Mivel $g^*$ is folytonos $a$-ban, két $a$-ban folytonos függvény szorzataként $h^*(x) = f^*(g(x)) \cdot g^*(x)$ is **folytonos** az $a$ pontban.

   A differenciálhatóság ekvivalens jellemzése ($\Leftarrow$ irány) szerint tehát $h = f \circ g$ differenciálható az $a$ pontban, és deriváltja:
   $$(f \circ g)'(a) = h'(a) = h^*(a) = f^*\bigl(g(a)\bigr) \cdot g^*(a) = f'\bigl(g(a)\bigr) \cdot g'(a). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért zseniális az $f^*$ jellemzés?**
- Az $f(x) - f(a) = f^*(x)(x - a)$ egyenlet algebrailag eltünteti a nevezőt, és a differenciálhatóságot egyetlen **folytonos** szorzótényező ($f^*$) létezésére fordítja le.
- Emiatt a láncszabály bizonyítása tisztán **összetett és szorzatfüggvények folytonosságára** redukálódik, miközben a $g(x) = g(a)$ eset külön esetszétválasztás nélkül, automatikusan igaz marad!
:::

# Minta vizsga 07 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #07 | Lefedett vizsgatételek: 7 (2. rész), 12, 25, 31 (1. rész), 32 (1. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, szigorú monotonitás ugrási szakadásokkal, invertálhatóság, értékkészlet intervallumok uniójaként, szuprémum, konvergens sorozat szomszédos tagjainak különbsége, $\liminf$, mértani sor, exponenciális határérték, tangens láncszabályos deriválása, lokális szélsőérték és differenciálhatóság kapcsolata, $\frac{1 - \cos(2x)}{x^2}$ határérték, részsorozatok közös határértéke (korlátosság szerepe), $\operatorname{sh} x$ Taylor-sora.
- **Tágabb értelemben vett határérték, mértani sorozat és átrendezés:** $a_n \to \pm\infty$ definíciója, $q^n$ teljes esetszétválasztása Bernoulli-egyenlőtlenséggel, konvergens sorozat bijektív átrendezésének invarianciája.
- **Exponenciális és hatványfüggvények, lokális monotonitás és Fermat-tétel:** $a^x$ és $x^\alpha$ tulajdonságai és grafikonjai; (szigorú) lokális növekedés/csökkenés definíciója, Fermat-tétel és az $f'(a) > 0$ elégséges feltétel.
- **Szakadási helyek és folytonos függvények zérushelye:** megszüntethető és elsőfajú (ugrási) szakadások, $x[1/x]$ vizsgálata; zérushely létezése korlátos zárt intervallumon Weierstrass- és Bolzano–Weierstrass-tétellel.
- **Limesz szuperior/inferior és trigonometrikus/arkusz deriváltak:** $\limsup$ és $\liminf$ létezése, kapcsolata a határértékkel és a sűrűsödési értékekkel; $\lim_{x \to 0}\frac{\sin x}{x} = 1$ igazolása, $\sin, \cos, \operatorname{tg}, \arcsin, \operatorname{arctg}$ deriváltjainak levezetése.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott, a $[-2, 3]$ intervallumon értelmezett $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($2$) | **1/f** | **B** ($1$) | **1/k** | **$\dfrac{3}{\cos^2(3x)}$** |
| **1/b** | **I** | **1/g** | **I** | **1/l** | **N** |
| **1/c** | **I** | **1/h** | **B** ($2$) | **1/m** | **D** ($2$) |
| **1/d** | **B** (elsőfajú / ugrás) | **1/i** | **B** ($1$) | **1/n** | **N** |
| **1/e** | **C** ($[-1, 0) \cup [1, 2) \cup [3, 4]$) | **1/j** | **A** ($0$) | **1/o** | **B** ($\dfrac{1}{120}$) |

*Részletes indoklások:*

- **1/a — B ($2$).** Az $x = 1$ ponthoz balról közeledve ($x \to 1 - 0$) a $[0, 1)$ intervallumon haladó ív az $(1, 2)$ üres karikába fut be. Az $f(1) = 3$ érték és az $x > 1$ ág nem befolyásolja a bal oldali határértéket, így $\lim_{x \to 1 - 0} f(x) = 2$.

- **1/b — I (igen).** A $[-2, 0)$, $[0, 1)$ és $[1, 3]$ részintervallumok mindegyikén a függvény szigorúan nő: $[-2, 0)$-n $-1$-től $0$-ig (nyitva), $[0, 1)$-en $1$-től $2$-ig (nyitva), $[1, 3]$-on $3$-tól $4$-ig. Mivel a két szakadási helyen a függvényérték szigorúan **felfelé** ugrik ($0 < f(0) = 1$, illetve $2 < f(1) = 3$), bármely $-2 \le x_1 < x_2 \le 3$ esetén $f(x_1) < f(x_2)$, tehát $f$ szigorúan monoton növekedő a teljes $[-2, 3]$ intervallumon.

- **1/c — I (igen).** Mivel $f$ szigorúan monoton növekedő a $[-2, 3]$ intervallumon, szükségképpen injektív ($x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$), tehát invertálható (az $R(f)$ értékkészletéről $[-2, 3]$-ra értelmezett $f^{-1}$ inverz létezik). *(Az invertálhatósághoz nem szükséges a folytonosság!)*

- **1/d — B (elsőfajú / ugrás).** Az $x = 0$ pontban mindkét féloldali határérték létezik és véges:
  $$f(0 - 0) = 0, \qquad f(0 + 0) = 1 = f(0).$$
  Mivel $f(0 - 0) \neq f(0 + 0)$, a $0$ pontban **elsőfajú szakadás (ugrás)** van ($1$ nagyságú ugrással).

- **1/e — C ($[-1, 0) \cup [1, 2) \cup [3, 4]$).** Az egyes folytonos ágak képei rendre:
  - $f([-2, 0)) = [-1, 0)$ (a $(-2, -1)$ teli pont, a $(0, 0)$ üres karika),
  - $f([0, 1)) = [1, 2)$ (a $(0, 1)$ teli pont, az $(1, 2)$ üres karika),
  - $f([1, 3]) = [3, 4]$ (mindkét végpont teli).
  Ezek egyesítése pontosan $[-1, 0) \cup [1, 2) \cup [3, 4]$. *(Ez jól szemlélteti, hogy nem folytonos függvény értékkészlete egy intervallumon nem feltétlenül intervallum.)*

- **1/f — B ($1$).** Minden $n \in \mathbb{N}$ esetén $1 - \frac{1}{n} < 1$, tehát $1$ felső korlátja a halmaznak. Másrészt $\lim_{n \to \infty}\left(1 - \frac{1}{n}\right) = 1$, így $1$-nél kisebb felső korlát nem létezik. Tehát $\sup\left\{1 - \frac{1}{n} : n \in \mathbb{N}\right\} = 1$ *(a maximum nem létezik, de a szuprémum igen)*.

- **1/g — I (igen).** Ha $a_n \to a \in \mathbb{R}$, akkor a $b_n = a_{n+1}$ eltolt (rész)sorozat is $a$-hoz tart, így a határérték különbségszabálya szerint $a_{n+1} - a_n \to a - a = 0$. *(A megfordítás viszont hamis, pl. $a_n = \sqrt{n}$.)*

- **1/h — B ($2$).** Vizsgáljuk külön a páros és páratlan indexű részsorozatot:
  - páros $n = 2k$ esetén: $a_{2k} = \frac{3(2k) + 2k}{2k + 2} = \frac{8k}{2k + 2} \to 4$;
  - páratlan $n = 2k - 1$ esetén: $a_{2k-1} = \frac{3(2k - 1) - (2k - 1)}{2k + 1} = \frac{4k - 2}{2k + 1} \to 2$.
  Mivel e két részsorozat lefedi az összes indexet, a sorozat sűrűsödési értékei pontosan $\{2, 4\}$, így a legkisebb sűrűsödési érték: $\liminf a_n = 2$.

- **1/i — B ($1$).** Ez egy $n = 1$-től induló mértani sor, amelynek első tagja $a_1 = \frac{3}{4}$, hányadosa pedig $q = \frac{1}{4}$ ($|q| < 1$). A mértani sor összegképlete szerint:
  $$\sum_{n=1}^{\infty} \frac{3}{4^n} = \frac{a_1}{1 - q} = \frac{\frac{3}{4}}{1 - \frac{1}{4}} = \frac{\frac{3}{4}}{\frac{3}{4}} = 1.$$

- **1/j — A ($0$).** Mivel az alap $a = \frac{1}{2}$ kielégíti a $0 < a < 1$ feltételt, az $x \mapsto \left(\frac{1}{2}\right)^x = \frac{1}{2^x}$ exponenciális függvény határértéke $+\infty$-ben $0$.

- **1/k — $\dfrac{3}{\cos^2(3x)}$.** A láncszabály és a $(\operatorname{tg} u)' = \frac{1}{\cos^2 u}$ képlet alapján:
  $$\bigl(\operatorname{tg}(3x)\bigr)' = \frac{1}{\cos^2(3x)} \cdot (3x)' = \frac{3}{\cos^2(3x)}$$
  *(ekvivalensen $3\bigl(1 + \operatorname{tg}^2(3x)\bigr)$)*.

- **1/l — N (nem).** A lokális szélsőérték meglétéből nem következik a differenciálhatóság (a Fermat-tétel feltételezi a differenciálhatóságot!). Klasszikus ellenpélda az $f(x) = |x|$ függvény: az $x = 0$ pontban szigorú globális (és lokális) minimuma van, mégsem differenciálható a $0$-ban ($f'_-(0) = -1 \neq 1 = f'_+(0)$).

- **1/m — D ($2$).** A $1 - \cos(2x) = 2\sin^2 x$ félszög-azonossággal és a $\lim_{x \to 0}\frac{\sin x}{x} = 1$ nevezetes határértékkel:
  $$\lim_{x \to 0} \frac{1 - \cos(2x)}{x^2} = \lim_{x \to 0} \frac{2\sin^2 x}{x^2} = 2\left(\lim_{x \to 0}\frac{\sin x}{x}\right)^2 = 2 \cdot 1^2 = 2.$$
  *(Alternatívan: $\frac{1 - \cos(2x)}{x^2} = 4\cdot\frac{1 - \cos(2x)}{(2x)^2} \to 4 \cdot \frac{1}{2} = 2$.)*

- **1/n — N (nem).** A korlátosság feltétele nélkül az állítás hamis! Ellenpélda: legyen $a_n = 0$ páros $n$-re és $a_n = n$ páratlan $n$-re. Ennek a sorozatnak minden konvergens részsorozata $0$-hoz tart (mivel a páratlan indexű tagok $+\infty$-hez tartanak), maga az $(a_n)$ sorozat mégis divergens. *(Korlátos sorozat esetén a Bolzano–Weierstrass-tétel miatt már igaz lenne.)*

- **1/o — B ($\dfrac{1}{120}$).** A hiperbolikus szinusz $0$ körüli Taylor-sora (Maclaurin-sora):
  $$\operatorname{sh} x = \sum_{k=0}^{\infty} \frac{x^{2k+1}}{(2k + 1)!} = x + \frac{x^3}{3!} + \frac{x^5}{5!} + \dots,$$
  így az $x^5$ együtthatója $\frac{1}{5!} = \frac{1}{120}$ (hiszen $\operatorname{sh}^{(5)}(0) = \operatorname{ch}(0) = 1$).

::: elmelet
**Elméleti háttér — monotonitás, invertálhatóság és szakadások kapcsolata:**
- *Monoton függvény ugrásai (1/b–1/e):* Egy szigorúan monoton függvény akkor is invertálható, ha vannak szakadásai; ilyenkor azonban a Bolzano–Darboux-tétel nem garantálja, hogy az értékkészlet intervallum — az ugrások „lyukakat” (hiányzó nyílt/félig nyílt sávokat) hagynak az értékkészletben.
- *Folytonosság, differenciálhatóság és korlátosság (1/l, 1/n):* A lokális szélsőértékhez nem szükséges a differenciálhatóság (pl. $|x|$ a $0$-ban); a sorozatoknál pedig a „minden konvergens részsorozat ugyanahhoz a véges $a$-hoz tart $\implies a_n \to a$” következtetéshez elengedhetetlen a sorozat korlátossága!
:::

---

## 2. feladat

a) Definiálja az $a_n \to +\infty$ és $a_n \to -\infty$ tágabb értelemben vett határértéket! Vizsgálja a $q^n$ mértani sorozat határértékét $q \in \mathbb{R}$ értékétől függően, továbbá mondja ki és bizonyítsa, hogy konvergens sorozat tetszőleges átrendezése (bijekcióval) ugyanoda tart! *(5 pont)*

b) Foglalja össze az $x \mapsto a^x$ ($a > 0$, $a \neq 1$) exponenciális és az $x \mapsto x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$) hatványfüggvények tulajdonságait (monotonitás, folytonosság bizonyításának gondolatmenete, értékkészlet, határértékek $\pm\infty$-ben / $0+0$-ban, grafikonok vázolása)! *(5 pont)*

c) Definiálja a (szigorúan) lokálisan növekedő/csökkenő függvény fogalmát az $a$ pontban! Mondja ki és bizonyítsa a Fermat-tételt (belső lokális szélsőértékhelyen $f'(a) = 0$) és az elégséges feltételt ($f'(a) > 0 \implies$ szigorúan lokálisan növekedő)! *(5 pont)*

**Megoldás.**

### a) Végtelen határérték, a $q^n$ mértani sorozat és sorozatok átrendezése

> **Definíció (tágabb értelemben vett határérték).** Az $(a_n)$ valós sorozat határértéke $+\infty$ (jelölése $\lim_{n \to \infty} a_n = +\infty$ vagy $a_n \to +\infty$), ha minden $K \in \mathbb{R}$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, hogy minden $n \ge n_0$ esetén
> $$a_n > K.$$
> Hasonlóan, az $(a_n)$ sorozat határértéke $-\infty$ ($\lim_{n \to \infty} a_n = -\infty$ vagy $a_n \to -\infty$), ha minden $K \in \mathbb{R}$ számhoz létezik olyan $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$ esetén
> $$a_n < K.$$

*(Megjegyzés: az ilyen sorozatok **divergensek**, mert határértékük nem valós szám, de a bővített $\overline{\mathbb{R}}$ számegyenesen van határértékük.)*

> **Tétel (a $q^n$ mértani sorozat határértéke).** Tetszőleges $q \in \mathbb{R}$ esetén:
> $$\lim_{n \to \infty} q^n = \begin{cases} +\infty, & \text{ha } q > 1, \\ 1, & \text{ha } q = 1, \\ 0, & \text{ha } |q| < 1, \end{cases}$$
> míg $q \le -1$ esetén a $(q^n)$ sorozatnak nincs (sem véges, sem végtelen) határértéke.

*Bizonyítás:*
1. **$q > 1$:** Írjuk $q = 1 + b$ alakba, ahol $b = q - 1 > 0$. A Bernoulli-egyenlőtlenség szerint minden $n \in \mathbb{N}$-re
   $$q^n = (1 + b)^n \ge 1 + nb.$$
   Legyen $K \in \mathbb{R}$ tetszőleges. Az arkhimédészi tulajdonság szerint létezik olyan $n_0 \in \mathbb{N}$, hogy $1 + n_0 b > K$ (pl. $n_0 > \frac{K - 1}{b}$). Ekkor minden $n \ge n_0$-ra $q^n \ge 1 + nb \ge 1 + n_0 b > K$, tehát $q^n \to +\infty$.
2. **$q = 1$:** $q^n = 1$ minden $n$-re (állandó sorozat), tehát $q^n \to 1$.
3. **$|q| < 1$:** Ha $q = 0$, akkor $q^n = 0 \to 0$. Ha $0 < |q| < 1$, akkor $\frac{1}{|q|} > 1$, így felírható $\frac{1}{|q|} = 1 + b$ alakban ($b > 0$). A Bernoulli-egyenlőtlenség szerint:
   $$|q^n - 0| = |q|^n = \frac{1}{(1 + b)^n} \le \frac{1}{1 + nb} < \frac{1}{nb}.$$
   Adott $\varepsilon > 0$-hoz válasszunk $n_0 \in \mathbb{N}$-et úgy, hogy $n_0 > \frac{1}{b\varepsilon}$; ekkor minden $n \ge n_0$-ra $|q^n| < \varepsilon$, tehát $q^n \to 0$.
4. **$q \le -1$:** A páros indexű részsorozat $q^{2k} = (q^2)^k \ge 1$ ($q = -1$-re állandó $1$, $q < -1$-re $+\infty$-hez tart), a páratlan indexű részsorozat $q^{2k+1} = q \cdot (q^2)^k \le -1$ ($q = -1$-re állandó $-1$, $q < -1$-re $-\infty$-hez tart). Mivel a sorozatnak két különböző határértékű részsorozata van, nem lehet (sem véges, sem végtelen) határértéke. $\blacksquare$

> **Definíció és tétel (sorozatok átrendezése).** Ha $(a_n)$ valós sorozat és $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció, akkor a $b_n = a_{\varphi(n)}$ sorozatot az $(a_n)$ sorozat **átrendezésének** nevezzük.
>
> Ha $a_n \to a \in \mathbb{R}$ (sőt általánosabban $a \in \overline{\mathbb{R}}$), akkor tetszőleges $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció esetén az átrendezett sorozat is ugyanoda tart:
> $$\lim_{n \to \infty} a_{\varphi(n)} = a.$$

*Bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a \in \mathbb{R}$, létezik olyan $N \in \mathbb{N}$, hogy minden $k \ge N$ esetén $|a_k - a| < \varepsilon$. Így a „kivételes” indexek
$$E = \{k \in \mathbb{N} : |a_k - a| \ge \varepsilon\} \subseteq \{1, 2, \dots, N - 1\}$$
halmaza véges. Mivel $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció, az $E$ halmaz ősképe,
$$\varphi^{-1}(E) = \{n \in \mathbb{N} : \varphi(n) \in E\}$$
szintén véges (ugyanannyi elemű, mint $E$). Létezik tehát olyan $n_0 \in \mathbb{N}$ küszöbindex (pl. $n_0 = 1 + \max \varphi^{-1}(E)$, ha $\varphi^{-1}(E) \neq \emptyset$, különben $n_0 = 1$), hogy minden $n \ge n_0$ esetén $n \notin \varphi^{-1}(E)$, vagyis $\varphi(n) \notin E$, és így
$$|b_n - a| = |a_{\varphi(n)} - a| < \varepsilon.$$
Tehát $b_n = a_{\varphi(n)} \to a$. *(Ugyanez a gondolatmenet a $B(\pm\infty, K)$ környezetekkel $a = \pm\infty$ esetén is működik.)* $\blacksquare$

---

### b) Az exponenciális és a hatványfüggvény tulajdonságai

#### 1. Az exponenciális függvény: $f(x) = a^x$ ($a > 0$, $a \neq 1$, $D(f) = \mathbb{R}$)

- **Pozitivitás és alapértékek:** Minden $x \in \mathbb{R}$-re $a^x > 0$, $a^0 = 1$, $a^1 = a$.
- **Szigorú monotonitás:**
  - Ha $a > 1$: **szigorúan monoton növekedő** $\mathbb{R}$-en ($x_1 < x_2 \implies a^{x_1} < a^{x_2}$; igazolás: válasszunk $x_1 < r_1 < r_2 < x_2$ racionális számokat, ekkor $a^{x_1} \le a^{r_1} < a^{r_2} \le a^{x_2}$).
  - Ha $0 < a < 1$: **szigorúan monoton csökkenő** $\mathbb{R}$-en (hiszen $a^x = (1/a)^{-x}$, ahol $1/a > 1$).
- **Folytonosság bizonyításának gondolatmenete ($a > 1$):**
  A valós kitevős hatvány definíciója szerint $a^x = \sup\{a^r : r \in \mathbb{Q},\ r < x\} = \inf\{a^s : s \in \mathbb{Q},\ s > x\}$ (szigorú egyenlőtlenségekkel!). Legyen $x_n \to x$ és $\varepsilon > 0$. A szuprémum és infimum $\varepsilon$-os jellemzése miatt léteznek $r < x < s$ racionális számok úgy, hogy
  $$a^x - \varepsilon < a^r \qquad \text{és} \qquad a^s < a^x + \varepsilon.$$
  Mivel $x_n \to x$, egy $n_0$ küszöbtől kezdve $r < x_n < s$, így a monotonitás miatt $a^x - \varepsilon < a^r < a^{x_n} < a^s < a^x + \varepsilon$, azaz $|a^{x_n} - a^x| < \varepsilon$. Az átviteli elv szerint $x \mapsto a^x$ folytonos $\mathbb{R}$-en. ($0 < a < 1$-re $a^x = 1/(1/a)^x$ miatt folytonos.)
- **Határértékek $\pm\infty$-ben:**
  - $a > 1$: mivel $a^n \to +\infty$ ($n \in \mathbb{N}$) és $a^x$ növekedő, $\displaystyle\lim_{x \to +\infty} a^x = +\infty$; továbbá $a^x = \frac{1}{a^{-x}}$ miatt $\displaystyle\lim_{x \to -\infty} a^x = 0$.
  - $0 < a < 1$: $\displaystyle\lim_{x \to +\infty} a^x = 0$ és $\displaystyle\lim_{x \to -\infty} a^x = +\infty$.
- **Értékkészlet:** Mivel $f$ folytonos az $\mathbb{R}$ intervallumon, képe a Bolzano–Darboux-tétel szerint intervallum; mivel $a^x > 0$ és határértékei $0$ és $+\infty$, az értékkészlet mindkét esetben $R(f) = (0, +\infty)$.

#### 2. A hatványfüggvény: $g(x) = x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$, $D(g) = (0, +\infty)$)

- **Pozitivitás és alapérték:** Minden $x > 0$-ra $x^\alpha > 0$, $1^\alpha = 1$. ($\alpha = 0$ esetén $x^0 \equiv 1$ konstans.)
- **Szigorú monotonitás ($\alpha \neq 0$):**
  - Ha $\alpha > 0$: **szigorúan monoton növekedő** $(0, +\infty)$-en ($0 < x < y \implies \frac{y}{x} > 1 \implies \left(\frac{y}{x}\right)^\alpha > 1 \implies y^\alpha = \left(\frac{y}{x}\right)^\alpha x^\alpha > x^\alpha$).
  - Ha $\alpha < 0$: **szigorúan monoton csökkenő** $(0, +\infty)$-en (hiszen $x^\alpha = \frac{1}{x^{-\alpha}}$, ahol $-\alpha > 0$).
- **Folytonosság bizonyításának gondolatmenete ($\alpha > 0$):**
  Legyen $x_0 > 0$ és $\varepsilon > 0$; az általánosság megszorítása nélkül feltehető, hogy $0 < \varepsilon < x_0^\alpha$ (ellenkező esetben egy kisebb $\varepsilon' \in (0, x_0^\alpha)$-hoz talált $\delta$ is megfelelő). Legyen $A = (x_0^\alpha - \varepsilon)^{1/\alpha}$ és $B = (x_0^\alpha + \varepsilon)^{1/\alpha}$. A szigorú monotonitás miatt $A < x_0 < B$, és minden $x \in (A, B)$ esetén $x_0^\alpha - \varepsilon = A^\alpha < x^\alpha < B^\alpha = x_0^\alpha + \varepsilon$. Tehát $\delta = \min\{x_0 - A, B - x_0\} > 0$ megfelel az $\varepsilon$–$\delta$ definíciónak. ($\alpha < 0$-ra $x^\alpha = 1/x^{-\alpha}$ folytonos; alternatívan a logaritmus bevezetése után $x^\alpha = e^{\alpha \log x}$ mint két folytonos függvény kompozíciója azonnal folytonos.)
- **Határértékek és értékkészlet:**
  - $\alpha > 0$: $\displaystyle\lim_{x \to 0+0} x^\alpha = 0$ (mert $0 < x < \varepsilon^{1/\alpha} \implies x^\alpha < \varepsilon$) és $\displaystyle\lim_{x \to +\infty} x^\alpha = +\infty$ (mert minden $K > 0$-ra $x > K^{1/\alpha} \implies x^\alpha > K$, míg $K \le 0$-ra $x^\alpha > 0 \ge K$ triviális).
  - $\alpha < 0$: $\displaystyle\lim_{x \to 0+0} x^\alpha = +\infty$ és $\displaystyle\lim_{x \to +\infty} x^\alpha = 0$.
  - $\alpha = 0$: mindkét határérték $1$, és $R(g) = \{1\}$.
  - $\alpha \neq 0$ esetén a Bolzano–Darboux-tétel szerint az értékkészlet $R(g) = (0, +\infty)$. *(Ha $\alpha > 1$, szigorúan konvex; ha $0 < \alpha < 1$, szigorúan konkáv; ha $\alpha < 0$, szigorúan konvex.)*

#### 3. Grafikonok vázolása

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick}
]
  % Bal abra: exponencialis fuggvenyek
  \begin{scope}[shift={(0,0)}]
    \draw[axis] (-2.4, 0) -- (2.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.4) -- (0, 3.8) node[above] {\footnotesize $y$};
    \begin{scope}
      \clip (-2.3, -0.1) rectangle (2.4, 3.6);
      \draw[draw=blue!80!black, very thick, domain=-2.3:1.9, samples=60]
        plot (\x, {exp(0.693147*\x)});
      \draw[draw=red!75!black, very thick, dashed, domain=-1.9:2.3, samples=60]
        plot (\x, {exp(-0.693147*\x)});
    \end{scope}
    \fill[black] (0, 1) circle (2pt);
    \node[below left] at (0, 1) {\scriptsize $1$};
    \node[right, blue!80!black] at (1.55, 3.0) {\scriptsize $a^x\ (a > 1)$};
    \node[left, red!75!black] at (-1.35, 3.0) {\scriptsize $a^x\ (0 < a < 1)$};
    \node[below] at (0, -0.5) {\footnotesize Exponenciális függvények};
  \end{scope}

  % Jobb abra: hatvanyfuggvenyek
  \begin{scope}[shift={(6.2,0)}]
    \draw[axis] (-0.4, 0) -- (3.8, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.4) -- (0, 3.8) node[above] {\footnotesize $y$};
    \begin{scope}
      \clip (0.02, -0.1) rectangle (3.6, 3.6);
      % alpha = 2 (> 1)
      \draw[draw=blue!80!black, very thick, domain=0.02:1.9, samples=50]
        plot (\x, {\x*\x});
      % alpha = 1
      \draw[draw=black!50, thick, dotted, domain=0.02:3.5, samples=2]
        plot (\x, {\x});
      % alpha = 0.5 (0 < alpha < 1)
      \draw[draw=green!55!black, very thick, domain=0.02:3.5, samples=60]
        plot (\x, {sqrt(\x)});
      % alpha = -1 (< 0)
      \draw[draw=red!75!black, very thick, dashed, domain=0.28:3.5, samples=60]
        plot (\x, {1/\x});
    \end{scope}
    \fill[black] (1, 1) circle (2pt);
    \draw[dotted, black!40] (1, 0) -- (1, 1) -- (0, 1);
    \node[below] at (1, 0) {\scriptsize $1$};
    \node[left] at (0, 1) {\scriptsize $1$};
    \node[right, blue!80!black] at (1.75, 3.2) {\scriptsize $\alpha > 1$};
    \node[right, green!55!black] at (2.8, 2.0) {\scriptsize $0 < \alpha < 1$};
    \node[above, red!75!black] at (2.9, 0.4) {\scriptsize $\alpha < 0$};
    \node[below] at (1.7, -0.5) {\footnotesize Hatványfüggvények ($x > 0$)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Lokális monotonitás, Fermat-tétel és elégséges feltétel

> **Definíció (lokális monotonitás).** Az $f$ függvény **lokálisan növekedő** az $a \in D(f)$ pontban, ha létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$, és
> - minden $x \in (a - \delta, a)$ esetén $f(x) \le f(a)$,
> - minden $x \in (a, a + \delta)$ esetén $f(x) \ge f(a)$.
>
> **Szigorúan lokálisan növekedő** az $a$ pontban, ha ugyanezek szigorú egyenlőtlenséggel teljesülnek ($f(x) < f(a)$ balra, $f(x) > f(a)$ jobbra).
>
> Hasonlóan, $f$ **(szigorúan) lokálisan csökkenő** az $a$ pontban, ha van $\delta > 0$ úgy, hogy $(a - \delta, a + \delta) \subseteq D(f)$, továbbá balra $f(x) \ge f(a)$ (ill. $>$), jobbra pedig $f(x) \le f(a)$ (ill. $<$).

> **Tétel (Fermat-tétel — a lokális szélsőérték szükséges feltétele).** Ha $f$ differenciálható az $a$ (belső) pontban, és $a$ az $f$ lokális szélsőértékhelye (lokális maximum- vagy minimumhelye), akkor
> $$f'(a) = 0.$$

*Bizonyítás:*
Tegyük fel, hogy $a$ lokális maximumhelye $f$-nek (a lokális minimum esete analóg, vagy $-f$-re visszavezethető). Ekkor létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$, és minden $x \in (a - \delta, a + \delta)$ esetén $f(x) \le f(a)$, azaz $f(x) - f(a) \le 0$.

1. Ha $x \in (a, a + \delta)$, akkor $x - a > 0$, így a differenciahányados nempozitív:
   $$\frac{f(x) - f(a)}{x - a} \le 0.$$
   Mivel $f$ differenciálható $a$-ban, $x \to a + 0$ határátmenettel (a határérték rendezéstartása miatt):
   $$f'(a) = \lim_{x \to a + 0} \frac{f(x) - f(a)}{x - a} \le 0.$$
2. Ha $x \in (a - \delta, a)$, akkor $x - a < 0$, így a differenciahányados nemnegatív:
   $$\frac{f(x) - f(a)}{x - a} \ge 0.$$
   Innen $x \to a - 0$ határátmenettel:
   $$f'(a) = \lim_{x \to a - 0} \frac{f(x) - f(a)}{x - a} \ge 0.$$

A két egyenlőtlenségből ($f'(a) \le 0$ és $f'(a) \ge 0$) következik, hogy $f'(a) = 0$. $\blacksquare$

> **Tétel (elégséges feltétel szigorú lokális monotonitásra).** Ha $f$ differenciálható az $a$ pontban és $f'(a) > 0$, akkor $f$ **szigorúan lokálisan növekedő** az $a$ pontban. (Hasonlóan: $f'(a) < 0 \implies$ $f$ szigorúan lokálisan csökkenő $a$-ban.)

*Bizonyítás:*
A derivált definíciója szerint
$$\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a) > 0.$$
A függvényhatárérték előjeltartási tulajdonsága szerint (az $\varepsilon = f'(a) > 0$ választással) létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$ és minden $x \in \dot{B}(a, \delta)$ pontban
$$\frac{f(x) - f(a)}{x - a} > 0.$$
Ebből a nevező előjelét figyelembe véve:
- ha $x \in (a - \delta, a)$, akkor $x - a < 0$, így $f(x) - f(a) < 0 \implies f(x) < f(a)$;
- ha $x \in (a, a + \delta)$, akkor $x - a > 0$, így $f(x) - f(a) > 0 \implies f(x) > f(a)$.

Ez pontosan azt jelenti, hogy $f$ szigorúan lokálisan növekedő az $a$ pontban. $\blacksquare$

*(Megjegyzés: egyik tétel sem fordítható meg: $f(x) = x^3$ szigorúan lokálisan nő a $0$-ban, mégis $f'(0) = 0$, és nincs szélsőértéke $0$-ban. Továbbá $f'(a) > 0$-ból nem következik, hogy $f$ monoton volna $a$ egy környezetében!)*

::: elmelet
**Elméleti háttér — a 2. feladat fő kapcsolódási pontjai:**
- *Átrendezés: sorozat vs. sor:* Konvergens sorozat tetszőleges átrendezése ugyanoda tart, ezzel szemben egy feltételesen konvergens végtelen sor (pl. $\sum \frac{(-1)^{n-1}}{n}$) átrendezése megváltoztathatja az összeget!
- *Fermat-tétel feltételei:* A tétel csak **belső** és **differenciálható** pontokra szól; zárt intervallum végpontjaiban (pl. $f(x) = x$ a $[0, 1]$-en) és töréspontokban (pl. $|x|$ a $0$-ban) lehet szélsőérték anélkül, hogy $f'(a) = 0$ teljesülne.
:::

---

## 3. feladat

a) Határozza meg a következő függvények szakadási helyeit és azok típusát:
$$f(x) = \frac{x^3 - 1}{x - 1}, \qquad g(x) = \frac{x^2 - 1}{|x - 1|}, \qquad h(x) = x\left[\frac{1}{x}\right]!$$
*(5 pont)*

b) Legyen $f : [a, b] \to \mathbb{R}$ folytonos függvény, amelyre minden $x \in [a, b]$ esetén létezik olyan $y \in [a, b]$, hogy $|f(y)| \le \dfrac{1}{2}|f(x)|$. Bizonyítsa be, hogy létezik olyan $c \in [a, b]$, amelyre $f(c) = 0$! *(5 pont)*

**Megoldás.**

### a) Szakadási helyek és típusaik meghatározása

*(Emlékeztető: a szakadási helyek vizsgálatánál minden olyan $x_0 \in \mathbb{R}$ pontot megvizsgálunk, amelynek egy pontozott környezetében a függvény értelmezett — beleértve az izolált definíciós hiányokat is.)*

#### 1. $f(x) = \dfrac{x^3 - 1}{x - 1}$

- **Értelmezési tartomány:** $D(f) = \mathbb{R} \setminus \{1\}$.
- **Folytonosság $x \neq 1$-re:** Mivel $x^3 - 1 = (x - 1)(x^2 + x + 1)$, minden $x \neq 1$-re egyszerűsíthetünk:
  $$f(x) = x^2 + x + 1 \qquad (x \neq 1).$$
  Polinomként $f$ minden $x \in \mathbb{R} \setminus \{1\}$ pontban folytonos.
- **Az $x = 1$ pontban:** $1 \notin D(f)$, és a határérték végesen létezik:
  $$\lim_{x \to 1} f(x) = \lim_{x \to 1} (x^2 + x + 1) = 3 \in \mathbb{R}.$$
- **Válasz:** Egyetlen szakadási hely az **$x = 1$**, amely **megszüntethető szakadás** (az $f(1) := 3$ kiterjesztéssel folytonos).

#### 2. $g(x) = \dfrac{x^2 - 1}{|x - 1|}$

- **Értelmezési tartomány:** $D(g) = \mathbb{R} \setminus \{1\}$.
- **Szakaszonkénti felírás:** Mivel $x^2 - 1 = (x - 1)(x + 1)$:
  $$g(x) = \begin{cases} \dfrac{(x - 1)(x + 1)}{x - 1} = x + 1, & \text{ha } x > 1, \\[8pt] \dfrac{(x - 1)(x + 1)}{-(x - 1)} = -(x + 1), & \text{ha } x < 1. \end{cases}$$
  Az $(-\infty, 1)$ és $(1, +\infty)$ nyílt félegyeneseken $g$ elsőfokú polinom, tehát folytonos.
- **Az $x = 1$ pontban:**
  $$g(1 - 0) = \lim_{x \to 1 - 0} \bigl(-(x + 1)\bigr) = -2, \qquad g(1 + 0) = \lim_{x \to 1 + 0} (x + 1) = 2.$$
  Mindkét féloldali határérték létezik és véges, de $-2 \neq 2$.
- **Válasz:** Egyetlen szakadási hely az **$x = 1$**, amely **elsőfajú szakadás (ugrás)** (az ugrás nagysága $|2 - (-2)| = 4$).

#### 3. $h(x) = x\left[\dfrac{1}{x}\right]$

- **Értelmezési tartomány:** $D(h) = \mathbb{R} \setminus \{0\}$.
- **Folytonosság $\frac{1}{x} \notin \mathbb{Z}$ pontokban:** Az $u \mapsto [u]$ egészrészfüggvény pontosan az egész helyeken szakad, minden $u_0 \notin \mathbb{Z}$ környezetében konstans. Mivel $x \mapsto \frac{1}{x}$ folytonos $\mathbb{R} \setminus \{0\}$-n, $h$ minden olyan $x_0 \neq 0$ pontban folytonos, amelyre $\frac{1}{x_0} \notin \mathbb{Z}$ (egy kis környezetben $h(x) = mx$ lineáris).
- **Az $x_0 = \frac{1}{k}$ ($k \in \mathbb{Z} \setminus \{0\}$) pontok vizsgálata:**
  - *Pozitív egészek ($k \in \mathbb{N}$, $k \ge 1$):*
    - Ha $x \to \frac{1}{k} - 0$ (azaz $\frac{1}{k + 1} < x < \frac{1}{k}$): $k < \frac{1}{x} < k + 1 \implies \left[\frac{1}{x}\right] = k$, tehát $h(x) = kx$, így
      $$h\!\left(\frac{1}{k} - 0\right) = k \cdot \frac{1}{k} = 1 = h\!\left(\frac{1}{k}\right).$$
    - Ha $x \to \frac{1}{k} + 0$ (azaz $\frac{1}{k} < x < \frac{1}{k - 1}$, ill. $k = 1$-re $x > 1$): $k - 1 < \frac{1}{x} < k \implies \left[\frac{1}{x}\right] = k - 1$, tehát $h(x) = (k - 1)x$, így
      $$h\!\left(\frac{1}{k} + 0\right) = (k - 1) \cdot \frac{1}{k} = 1 - \frac{1}{k}.$$
    Mivel $1 \neq 1 - \frac{1}{k}$, az $x = \frac{1}{k}$ pontban **elsőfajú szakadás (ugrás)** van ($\frac{1}{k}$ nagyságú ugrással).
  - *Negatív egészek ($k = -m$, $m \in \mathbb{N}$, $m \ge 1$):*
    - Ha $x \to -\frac{1}{m} - 0$ (azaz $-\frac{1}{m - 1} < x < -\frac{1}{m}$, ill. $m = 1$-re $x < -1$): $-m < \frac{1}{x} < -m + 1 \implies \left[\frac{1}{x}\right] = -m$, tehát $h(x) = -mx$, így
      $$h\!\left(-\frac{1}{m} - 0\right) = -m \cdot \left(-\frac{1}{m}\right) = 1 = h\!\left(-\frac{1}{m}\right).$$
    - Ha $x \to -\frac{1}{m} + 0$ (azaz $-\frac{1}{m} < x < -\frac{1}{m + 1}$): $-(m + 1) < \frac{1}{x} < -m \implies \left[\frac{1}{x}\right] = -(m + 1)$, tehát $h(x) = -(m + 1)x$, így
      $$h\!\left(-\frac{1}{m} + 0\right) = -(m + 1)\left(-\frac{1}{m}\right) = 1 + \frac{1}{m}.$$
    Mivel $1 \neq 1 + \frac{1}{m}$, itt is **elsőfajú szakadás (ugrás)** van ($\frac{1}{m}$ nagyságú ugrással).
- **Az $x = 0$ pontban:** $0 \notin D(h)$. Mivel minden $u \in \mathbb{R}$-re $u - 1 < [u] \le u$, azaz $u - [u] = \{u\} \in [0, 1)$, minden $x \neq 0$-ra:
  $$h(x) = x\left(\frac{1}{x} - \left\{\frac{1}{x}\right\}\right) = 1 - x\left\{\frac{1}{x}\right\} \implies |h(x) - 1| = |x|\left\{\frac{1}{x}\right\} \le |x| \xrightarrow{x \to 0} 0.$$
  A rendőrelv szerint $\lim_{x \to 0} h(x) = 1 \in \mathbb{R}$.
- **Válasz:** Az **$x = \dfrac{1}{k}$ ($k \in \mathbb{Z} \setminus \{0\}$)** pontokban **elsőfajú szakadás (ugrás)** van, az **$x = 0$** pontban pedig **megszüntethető szakadás** (a $h(0) := 1$ értékkel kiterjesztve $h$ folytonos a $0$-ban).

---

### b) Zérushely létezése az $[a, b]$ korlátos zárt intervallumon

*1. bizonyítás (Weierstrass-tétellel — legrövidebb út):*

Mivel $f : [a, b] \to \mathbb{R}$ folytonos az $[a, b]$ intervallumon, az $x \mapsto |f(x)|$ kompozíció is folytonos a korlátos, zárt $[a, b]$ intervallumon. A **Weierstrass-tétel** szerint $|f|$ felveszi a minimumát $[a, b]$-n: létezik olyan $c \in [a, b]$, amelyre
$$|f(c)| = m := \min_{x \in [a, b]} |f(x)| \ge 0.$$
Alkalmazzuk a feladat feltételét az $x = c$ pontra: létezik olyan $y \in [a, b]$, amelyre
$$|f(y)| \le \frac{1}{2}|f(c)| = \frac{m}{2}.$$
Másrészről $m$ a minimuma $|f|$-nek $[a, b]$-n, ezért $m \le |f(y)|$. Összevetve:
$$m \le |f(y)| \le \frac{m}{2} \implies \frac{m}{2} \le 0 \implies m \le 0.$$
Mivel $m = |f(c)| \ge 0$, innen $m = 0$, vagyis $|f(c)| = 0$, tehát $f(c) = 0$. $\blacksquare$

*2. bizonyítás (sorozatkonstrukcióval és Bolzano–Weierstrass-tétellel):*

Válasszunk tetszőleges $x_1 \in [a, b]$ pontot, majd rekurzívan minden $n \in \mathbb{N}$ esetén válasszunk $x_{n+1} \in [a, b]$ pontot úgy, hogy $|f(x_{n+1})| \le \frac{1}{2}|f(x_n)|$ (a feltétel szerint ilyen létezik). Teljes indukcióval minden $n \ge 1$-re
$$0 \le |f(x_n)| \le \frac{1}{2^{n - 1}} |f(x_1)| \xrightarrow{n \to \infty} 0,$$
tehát a rendőrelv szerint $f(x_n) \to 0$.

Az $(x_n)$ sorozat korlátos ($a \le x_n \le b$), így a **Bolzano–Weierstrass-tétel** szerint van konvergens $(x_{n_k})$ részsorozata; legyen $c = \lim_{k \to \infty} x_{n_k}$. A rendezés öröklődése miatt $a \le c \le b$, tehát $c \in [a, b]$. Mivel $f$ folytonos $c$-ben, az átviteli elv szerint $f(x_{n_k}) \to f(c)$. Másrészt $(f(x_{n_k}))$ az $f(x_n) \to 0$ sorozat részsorozata, így szintén $0$-hoz tart. A határérték egyértelműsége miatt $f(c) = 0$. $\blacksquare$

::: elmelet
**Elméleti háttér — miért nélkülözhetetlen a korlátos zárt intervallum?**
- A 3/b feladatban az $[a, b]$ zártsága és korlátossága lényeges: például $f(x) = x$ a $(0, 1]$ intervallumon (vagy $f(x) = e^{-x}$ a $[0, +\infty)$ intervallumon) folytonos és minden $x$-re teljesíti a feltételt ($y = x/2$, ill. $y = x + \log 2$ választással), mégsem veszi fel a $0$ értéket!
:::

---

## 4. feladat

a) Definiálja egy $(a_n)$ valós sorozat $\limsup a_n$ és $\liminf a_n$ értékét, igazolja, hogy minden valós sorozatra léteznek (bővített értelemben), és $\liminf a_n \le \limsup a_n$! Bizonyítsa be, hogy $\lim a_n = a \in \mathbb{R} \iff \liminf a_n = \limsup a_n = a$, valamint definiálja a sűrűsödési értéket, és bizonyítsa, hogy $\limsup a_n$ a legnagyobb sűrűsödési érték! *(10 pont)*

b) Bizonyítsa be a $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határértéket! Ennek segítségével vezesse le $(\sin x)'$, $(\cos x)'$ és $(\operatorname{tg} x)'$ képleteit, majd az inverz függvény deriválási szabályával $(\arcsin x)'$ és $(\operatorname{arctg} x)'$ deriváltjait! *(10 pont)*

**Megoldás.**

### a) Limesz szuperior, limesz inferior és sűrűsödési értékek

#### 1. Definíció, létezés $\overline{\mathbb{R}}$-ben és rendezettség

> **Definíció.** Legyen $(a_n)$ tetszőleges valós sorozat. Minden $n \in \mathbb{N}$ esetén tekintsük a sorozat $n$-edik farkának szuprémumát és infimumát a bővített $\overline{\mathbb{R}}$ számegyenesen:
> $$M_n := \sup\{a_k : k \ge n\} \in \overline{\mathbb{R}}, \qquad m_n := \inf\{a_k : k \ge n\} \in \overline{\mathbb{R}}.$$
> Az $(a_n)$ sorozat **limesz szuperiorja** (felső határértéke) és **limesz inferiorja** (alsó határértéke):
> $$\limsup_{n \to \infty} a_n := \lim_{n \to \infty} M_n = \inf_{n \in \mathbb{N}} \sup_{k \ge n} a_k, \qquad \liminf_{n \to \infty} a_n := \lim_{n \to \infty} m_n = \sup_{n \in \mathbb{N}} \inf_{k \ge n} a_k.$$

*Létezés és $\liminf a_n \le \limsup a_n$ igazolása:*
Minden $n \in \mathbb{N}$-re $\{a_k : k \ge n + 1\} \subseteq \{a_k : k \ge n\}$, így a szűkebb halmaz szuprémuma legfeljebb, infimuma legalább akkora:
$$M_{n+1} \le M_n \qquad \text{és} \qquad m_{n+1} \ge m_n.$$
Az $(M_n)$ sorozat tehát monoton csökkenő, az $(m_n)$ pedig monoton növekedő. (Ha $(a_n)$ felülről nem korlátos, akkor $M_n = +\infty$ minden $n$-re, így $\lim M_n = +\infty$; ha alulról nem korlátos, akkor $m_n = -\infty$ minden $n$-re, így $\lim m_n = -\infty$.) Mivel minden monoton sorozatnak létezik határértéke $\overline{\mathbb{R}}$-ben (ha korlátos, véges; ha nem korlátos, $\pm\infty$), a $\limsup a_n$ és $\liminf a_n$ értékek **minden valós sorozatra léteznek** $\overline{\mathbb{R}}$-ben.

Továbbá minden $n \in \mathbb{N}$-re $a_n \in \{a_k : k \ge n\}$, ezért
$$m_n \le a_n \le M_n \implies m_n \le M_n.$$
A határérték rendezéstartása ($\overline{\mathbb{R}}$-ben is) alapján $n \to \infty$ határátmenettel:
$$\liminf_{n \to \infty} a_n = \lim_{n \to \infty} m_n \le \lim_{n \to \infty} M_n = \limsup_{n \to \infty} a_n. \qquad \blacksquare$$

#### 2. Kapcsolat a konvergenciával

> **Tétel.** Tetszőleges $(a_n)$ valós sorozatra és $a \in \mathbb{R}$-re:
> $$\lim_{n \to \infty} a_n = a \iff \liminf_{n \to \infty} a_n = \limsup_{n \to \infty} a_n = a.$$

*Bizonyítás:*
- **($\Leftarrow$ irány):** Tegyük fel, hogy $\liminf a_n = \limsup a_n = a \in \mathbb{R}$, vagyis $\lim_{n \to \infty} m_n = \lim_{n \to \infty} M_n = a$. Mivel minden $n \in \mathbb{N}$-re
  $$m_n \le a_n \le M_n,$$
  a **rendőrelv** szerint $\lim_{n \to \infty} a_n = a$.
- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{n \to \infty} a_n = a \in \mathbb{R}$, és legyen $\varepsilon > 0$ tetszőleges. A konvergencia definíciója szerint létezik $N \in \mathbb{N}$, hogy minden $k \ge N$ esetén $a - \varepsilon < a_k < a + \varepsilon$. Ezért minden $n \ge N$-re az $\{a_k : k \ge n\}$ farok-halmaz $a - \varepsilon$-nal alulról és $a + \varepsilon$-nal felülről korlátos, azaz:
  $$a - \varepsilon \le m_n \le M_n \le a + \varepsilon \qquad (\forall n \ge N).$$
  Határátmenettel $n \to \infty$:
  $$a - \varepsilon \le \liminf_{n \to \infty} a_n \le \limsup_{n \to \infty} a_n \le a + \varepsilon.$$
  Mivel ez minden $\varepsilon > 0$-ra fennáll, szükségképpen $\liminf a_n = \limsup a_n = a$. $\blacksquare$

#### 3. Sűrűsödési érték és a $\limsup$ mint legnagyobb sűrűsödési érték

> **Definíció (sűrűsödési érték).** Az $\alpha \in \overline{\mathbb{R}}$ számot (vagy $\pm\infty$-t) az $(a_n)$ sorozat **sűrűsödési értékének** (torlódási értékének) nevezzük, ha létezik olyan $(a_{n_k})$ részsorozat, amelyre $\lim_{k \to \infty} a_{n_k} = \alpha$.

> **Tétel.** Minden $(a_n)$ valós sorozatra $L = \limsup_{n \to \infty} a_n$ maga is sűrűsödési értéke $(a_n)$-nek, és minden $\alpha$ sűrűsödési értékre $\alpha \le L$, azaz
> $$\limsup_{n \to \infty} a_n = \max\{\alpha \in \overline{\mathbb{R}} : \alpha \text{ az } (a_n) \text{ sűrűsödési értéke}\}.$$

*Bizonyítás:*

*1. Minden sűrűsödési érték legfeljebb $L$:*
Legyen $\alpha \in \overline{\mathbb{R}}$ tetszőleges sűrűsödési érték, tehát van olyan $(a_{n_k})$ részsorozat, amelyre $a_{n_k} \to \alpha$. Mivel $a_{n_k} \in \{a_j : j \ge n_k\}$, minden $k \in \mathbb{N}$-re teljesül $a_{n_k} \le M_{n_k}$. Az $(M_{n_k})$ az $(M_n)$ részsorozata, így $M_{n_k} \to \lim M_n = L$. A rendezés öröklődése szerint (bővített értelemben is) $\alpha \le L$.

*2. $L$ maga is sűrűsödési érték (három eset):*
- **$L = +\infty$:** Mivel $(M_n)$ csökkenő és $M_n \to +\infty$, minden $n$-re $M_n = +\infty$, azaz $(a_n)$ felülről nem korlátos. Így minden $k \in \mathbb{N}$-re és bármely $N$-re létezik $n > N$, hogy $a_n > k$. Ezzel rekurzívan választhatunk $n_1 < n_2 < \dots$ indexeket úgy, hogy $a_{n_k} > k$, ekkor $a_{n_k} \to +\infty = L$.
- **$L = -\infty$:** Mivel $a_n \le M_n \to -\infty$, a félrendőrelv alapján maga az egész sorozat $-\infty$-hez tart ($a_n \to -\infty$), így $L = -\infty$ sűrűsödési érték.
- **$L \in \mathbb{R}$:** Minden $k \in \mathbb{N}$ esetén igazoljuk, hogy végtelen sok $n$-re teljesül $|a_n - L| < \frac{1}{k}$:
  - Mivel $M_n \to L$, létezik $N_k \in \mathbb{N}$, hogy minden $n \ge N_k$-ra $M_n < L + \frac{1}{k}$, így minden $n \ge N_k$-ra $a_n \le M_n < L + \frac{1}{k}$.
  - Másrészről $(M_n)$ csökkenve tart $L$-hez, tehát minden $m \in \mathbb{N}$-re $M_m \ge L > L - \frac{1}{k}$. A szuprémum definíciója szerint tehát minden $m$-hez létezik olyan $n \ge m$, amelyre $a_n > L - \frac{1}{k}$ (vagyis végtelen sok $n$-re $a_n > L - \frac{1}{k}$).
  Ebből következik, hogy minden $k \in \mathbb{N}$-re és minden küszöb után található olyan $n$, amelyre $L - \frac{1}{k} < a_n < L + \frac{1}{k}$, azaz $|a_n - L| < \frac{1}{k}$. Rekurzívan válasszunk szigorúan növekedő $n_1 < n_2 < \dots$ indexeket úgy, hogy $|a_{n_k} - L| < \frac{1}{k}$ minden $k \ge 1$-re. A rendőrelv szerint $a_{n_k} \to L$, tehát $L$ valóban sűrűsödési érték. $\blacksquare$

---

### b) A $\lim_{x \to 0}\frac{\sin x}{x} = 1$ határérték és a trigonometrikus/arkusz deriváltak

#### 1. A $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határérték bizonyítása

> **Tétel.** $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$.

*Bizonyítás:*
Tekintsük először a $0 < x < \frac{\pi}{2}$ esetet az origó középpontú egységkörben! Legyen $O = (0, 0)$, $A = (1, 0)$, $P = (\cos x, \sin x)$ az $x$ radián ívhez tartozó pont, és $T = (1, \operatorname{tg} x)$ az $OP$ félegyenes metszéspontja az $A$-ban húzott körérintővel.

Az $OAP$ háromszög benne foglaltatik az $OAP$ körcikkben, amely benne foglaltatik az $OAT$ derékszögű háromszögben. Területeik rendre:
$$T_{OAP\triangle} = \frac{1 \cdot \sin x}{2}, \qquad T_{OAP\text{ körcikk}} = \frac{1^2 \cdot x}{2}, \qquad T_{OAT\triangle} = \frac{1 \cdot \operatorname{tg} x}{2}.$$
A tartalmazásból (vagy konvex alakzatok kerületeivel: $\sin x < x < \operatorname{tg} x$):
$$\sin x < x < \operatorname{tg} x = \frac{\sin x}{\cos x} \qquad \left(0 < x < \frac{\pi}{2}\right).$$
Osszuk el a pozitív $\sin x$ számmal, majd vegyük a pozitív számok reciprokait (ami megfordítja az egyenlőtlenségek irányát):
$$1 < \frac{x}{\sin x} < \frac{1}{\cos x} \implies \cos x < \frac{\sin x}{x} < 1.$$
Mivel $\cos$ folytonos a $0$-ban, $\lim_{x \to 0+0} \cos x = \cos 0 = 1$. A **rendőrelv** szerint:
$$\lim_{x \to 0 + 0} \frac{\sin x}{x} = 1.$$
Végül vegyük észre, hogy $x \mapsto \frac{\sin x}{x}$ páros függvény: $\frac{\sin(-x)}{-x} = \frac{-\sin x}{-x} = \frac{\sin x}{x}$ ($x \neq 0$). Ezért $x \to 0 - 0$ esetén a $-x \to 0 + 0$ helyettesítéssel a bal oldali határérték is $1$:
$$\lim_{x \to 0 - 0} \frac{\sin x}{x} = 1 \implies \lim_{x \to 0} \frac{\sin x}{x} = 1. \qquad \blacksquare$$

*Segédhatárérték:* A $1 - \cos h = 2\sin^2\frac{h}{2}$ félszögazonossággal:
$$\lim_{h \to 0} \frac{\cos h - 1}{h} = \lim_{h \to 0} \left(-\sin\frac{h}{2} \cdot \frac{\sin\frac{h}{2}}{\frac{h}{2}}\right) = -0 \cdot 1 = 0.$$

#### 2. A $\sin x$, $\cos x$ és $\operatorname{tg} x$ deriváltja

1. **$f(x) = \sin x$ ($x \in \mathbb{R}$):** A $\sin(x + h) = \sin x \cos h + \cos x \sin h$ addíciós képlettel:
   $$\begin{aligned}
   \frac{\sin(x + h) - \sin x}{h} &= \frac{\sin x \cos h + \cos x \sin h - \sin x}{h} \\
   &= \cos x \cdot \frac{\sin h}{h} + \sin x \cdot \frac{\cos h - 1}{h} \xrightarrow{h \to 0} \cos x \cdot 1 + \sin x \cdot 0 = \cos x.
   \end{aligned}$$
   Tehát $(\sin x)' = \cos x$ minden $x \in \mathbb{R}$-re.

2. **$g(x) = \cos x$ ($x \in \mathbb{R}$):** A $\cos x = \sin\left(\frac{\pi}{2} - x\right)$ azonosságra alkalmazva a láncszabályt:
   $$(\cos x)' = \cos\!\left(\frac{\pi}{2} - x\right) \cdot (-1) = -\sin x.$$
   *(Közvetlenül a differenciahányadosból is: $\frac{\cos(x+h)-\cos x}{h} = \cos x\frac{\cos h - 1}{h} - \sin x\frac{\sin h}{h} \to -\sin x$.)*

3. **$h(x) = \operatorname{tg} x = \dfrac{\sin x}{\cos x}$ ($x \neq \frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$):** A hányadosszabállyal:
   $$(\operatorname{tg} x)' = \frac{(\sin x)'\cos x - \sin x(\cos x)'}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = 1 + \operatorname{tg}^2 x.$$

#### 3. Az $\arcsin x$ és $\operatorname{arctg} x$ deriváltja (az inverz függvény deriválási szabályával)

*(Emlékeztető: ha $\varphi$ szigorúan monoton és folytonos egy intervallumon, belső $y_0$ pontban differenciálható és $\varphi'(y_0) \neq 0$, akkor $x_0 = \varphi(y_0)$-ban $(\varphi^{-1})'(x_0) = \dfrac{1}{\varphi'(\varphi^{-1}(x_0))}$.)*

1. **$u(x) = \arcsin x$, $x \in (-1, 1)$:**
   Az $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ a $\varphi(y) = \sin y$ függvény $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$-re vett szigorúan növekedő, folytonos szűkítésének inverze. Ha $x \in (-1, 1)$, akkor $y = \arcsin x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ belső pont, ahol $\varphi'(y) = \cos y > 0$. Mivel $\cos y = +\sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$ (a $\cos y > 0$ előjel miatt), az inverz függvény deriválási szabálya szerint:
   $$(\arcsin x)' = \frac{1}{\cos(\arcsin x)} = \frac{1}{\sqrt{1 - x^2}} \qquad \bigl(x \in (-1, 1)\bigr).$$

2. **$v(x) = \operatorname{arctg} x$, $x \in \mathbb{R}$:**
   Az $\operatorname{arctg} : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ a $\psi(y) = \operatorname{tg} y$ függvény $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$-re vett szigorúan növekedő, folytonos szűkítésének inverze. Minden $x \in \mathbb{R}$ esetén $y = \operatorname{arctg} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ belső pont, és $\psi'(y) = 1 + \operatorname{tg}^2 y \ge 1 > 0$. Az inverz függvény deriválási szabálya alapján:
   $$(\operatorname{arctg} x)' = \frac{1}{1 + \operatorname{tg}^2(\operatorname{arctg} x)} = \frac{1}{1 + x^2} \qquad (x \in \mathbb{R}). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért nem szabad L'Hospital-szabállyal bizonyítani $\lim_{x \to 0}\frac{\sin x}{x} = 1$-et?**
- A $\sin' x = \cos x$ képlet levezetésében pontosan a $\lim_{x \to 0} \frac{\sin x}{x} = 1$ határértéket használjuk fel! Ha ezt a határértéket a L'Hospital-szabállyal „bizonyítanánk” ($\frac{\cos x}{1} \to 1$), az **körben forgó érvelés** (circulus vitiosus) volna.
- Az $\arcsin$ végpontjaiban ($x = \pm 1$) azért nincs véges (egyoldali) derivált, mert ott $y = \pm \frac{\pi}{2}$, ahol $\sin'(y) = \cos(\pm\frac{\pi}{2}) = 0$ (az inverz grafikonjának függőleges az érintője).
:::

# Minta vizsga 08 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #08 | Lefedett vizsgatételek: 9, 15, 26 (1. rész), 31 (2. rész), 38 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Deriváltgrafikon elemzése és fogalmi teszt:** lokális szélsőérték ($f'$ előjelváltása), teraszpont ($f'$ érinti az $x$-tengelyt előjelváltás nélkül), monotonitás ($f' > 0$), konvexitás ($f'$ monoton növekedése), inflexiós pontok ($f'$ lokális szélsőértékhelyei); kritikus alakok, $e$-hez vezető határértékek, logaritmus, konvex függvények összege, elemi deriváltak, növekedési sorrend ($x^3/e^x$), $(0, 1)$ megszámlálhatatlansága, Cauchy ellenpéldája, mértani hatványsor.
- **Végtelen határértékű sorozatok, logaritmus és Taylor-sorok:** műveleti szabályok $\pm\infty$-nel és a 7 kritikus alak; $\log_a x$ mint inverz függvény, tulajdonságai és azonosságai; Taylor-sorba fejthetőség elégséges feltétele, $e^x$ és $\sin x$ Maclaurin-sora, Cauchy ellenpéldája és a hatványsor fogalma.
- **Deriválás definícióval, logaritmikus deriválás és inverz deriváltja:** gyöktelenítéses differenciahányados és érintőegyenlet, $(\sin x)^{\cos x}$ deriválása, $x^5 + 2x^3 + x - 4$ invertálhatósága és $(g^{-1})'(0)$.
- **Konvexitás, Jensen-egyenlőtlenség és az $e^x$, $\log_a x$, $x^\alpha$ deriváltjai:** húrdefiníció, három húr lemma, húrmeredekségek monotonitása, $n$-tagú súlyozott Jensen-egyenlőtlenség indukciós bizonyítása; $\left(1 + \frac{1}{x}\right)^x \to e$ ($x \to \pm\infty$), $\frac{\log_a(1+h)}{h} \to \log_a e$, és az exponenciális, logaritmikus, valamint valós kitevős hatványfüggvény deriváltjainak teljes levezetése.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott, a $(-3, 4)$ intervallumon mindenütt differenciálható $f$ függvény $f'$ **deriváltjának** grafikonjára vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek. *(A tananyag konvenciója szerint $\log$ a természetes, $e$-alapú logaritmust jelöli, azaz $\log x = \ln x$.)*

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($x = 0$) | **1/f** | **N** | **1/k** | **$\pi x^{\pi - 1}$** |
| **1/b** | **N** | **1/g** | **C** ($e^{-2}$) | **1/l** | **A** ($0$) |
| **1/c** | **I** | **1/h** | **A** ($-\infty$) | **1/m** | **N** |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **N** |
| **1/e** | **D** ($3$) | **1/j** | **$3^x \log 3$** | **1/o** | **B** ($(-1, 1)$) |

*Részletes indoklások:*

- **1/a — C ($x = 0$).** Mivel az ábrán az $f'$ derivált grafikonja látható, az $f$ lokális maximuma ott van, ahol $f'$ **pozitívból negatívba** vált előjelet:
  - $x = -2$-nél $f'$ negatívból pozitívba vált $\implies$ $f$-nek lokális **minimuma** van;
  - $x = 0$-nál $f'$ pozitívból negatívba vált ($f'(x) > 0$ a $(-2, 0)$-n, $f'(x) < 0$ a $(0, 3)$-on) $\implies$ $f$-nek lokális **maximuma** van;
  - *(Csapda: $x = -1$ az $f'$ maximumhelye, ami $f$-nek inflexiós pontja, nem maximumhelye!)*

- **1/b — N (nem).** Bár $f'(3) = 0$, a derivált az $x = 3$ pont mindkét oldalán szigorúan negatív ($f'(x) < 0$ a $(0, 3)$ és a $(3, 4)$ intervallumon is). Így $f$ szigorúan monoton csökken a teljes $[0, 4)$ intervallumon, tehát az $x = 3$ helyen **nincs lokális szélsőértéke** (ott vízszintes érintőjű terasz- és inflexiós pontja van).

- **1/c — I (igen).** A $(-2, 0)$ nyílt intervallumon $f'(x) > 0$, és $f$ differenciálható (így folytonos) a $[-2, 0]$ zárt intervallumon, ezért a Lagrange-középértéktétel következménye szerint $f$ szigorúan monoton növekedő a $[-2, 0]$ intervallumon.

- **1/d — I (igen).** Egy differenciálható függvény pontosan akkor konvex egy intervallumon, ha a deriváltja monoton növekedő azon az intervallumon. Az ábrán $f'$ az $[1, 3]$ intervallumon szigorúan monoton növekszik ($-2$-től $0$-ig), ezért $f$ (sőt szigorúan) konvex az $[1, 3]$ intervallumon.

- **1/e — D ($3$).** A mindenütt differenciálható $f$ függvény inflexiós pontjai pontosan azok a belső pontok, ahol $f$ görbületet vált (konvexből konkávba vagy fordítva) — ez pedig pontosan azt jelenti, hogy $f'$ **monotonitást vált** (az ábrán látható, szakaszonként monoton $f'$ függvénynél ezek pontosan $f'$ belső lokális szélsőértékhelyei):
  1. $x = -1$: $f'$ növekedésből csökkenésbe vált ($f$ konvexből konkávba);
  2. $x = 1$: $f'$ csökkenésből növekedésbe vált ($f$ konkávból konvexbe);
  3. $x = 3$: $f'$ növekedésből csökkenésbe vált ($f$ konvexből konkávba).
  Így $f$-nek pontosan **$3$** inflexiós pontja van a $(-3, 4)$ intervallumon.

- **1/f — N (nem).** A $0 \cdot \infty$ határozatlan (kritikus) alak: például $a_n = n \to +\infty$ és $b_n = \frac{1}{n} \to 0$ esetén $a_n b_n = 1 \to 1 \neq 0$ (sőt $b_n = \frac{1}{\sqrt{n}}$-re $a_n b_n = \sqrt{n} \to +\infty$).

- **1/g — C ($e^{-2}$).** A nevezetes $\lim_{n \to \infty}\left(1 + \frac{c}{n}\right)^n = e^c$ határérték $c = -2$ választásával:
  $$\lim_{n \to \infty}\left(1 - \frac{2}{n}\right)^n = e^{-2}.$$

- **1/h — A ($-\infty$).** Mivel $e > 1$, a természetes logaritmus szigorúan növekedő $(0, +\infty)$-en, és $\lim_{x \to 0 + 0} \log x = -\infty$.

- **1/i — I (igen).** Tetszőleges $x, y \in I$ és $p, q > 0$, $p + q = 1$ esetén $f$ és $g$ konvexitását összeadva:
  $$(f + g)(px + qy) = f(px + qy) + g(px + qy) \le p f(x) + q f(y) + p g(x) + q g(y) = p(f + g)(x) + q(f + g)(y),$$
  tehát $f + g$ valóban konvex az $I$ intervallumon.

- **1/j — $3^x \log 3$.** Az $(a^x)' = a^x \log a$ ($a > 0$) szabály $a = 3$ esetére: $(3^x)' = 3^x \log 3$.

- **1/k — $\pi x^{\pi - 1}$.** A tetszőleges valós kitevős hatványfüggvény deriválási szabálya $(x^\alpha)' = \alpha x^{\alpha - 1}$ ($x > 0, \alpha \in \mathbb{R}$), így $\alpha = \pi$-re $(x^\pi)' = \pi x^{\pi - 1}$.

- **1/l — A ($0$).** A $\frac{+\infty}{+\infty}$ alakú határértékre háromszor alkalmazva a L'Hospital-szabályt (vagy a növekedési hierarchia alapján: $x^a \ll e^x$):
  $$\lim_{x \to +\infty} \frac{x^3}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{3x^2}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{6x}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{6}{e^x} = 0.$$

- **1/m — N (nem).** Cantor átlós eljárása szerint a $(0, 1)$ nyílt intervallum nem megszámlálható (kontinuum számosságú; bijekcióba állítható $\mathbb{R}$-rel, például az $x \mapsto \operatorname{tg}\!\left(\pi\left(x - \frac{1}{2}\right)\right)$ függvénnyel).

- **1/n — N (nem).** Cauchy ellenpéldája, az $f(x) = e^{-1/x^2}$ ($x \neq 0$), $f(0) = 0$ függvény végtelen sokszor differenciálható $\mathbb{R}$-en, és minden deriváltja $0$ az origóban ($f^{(n)}(0) = 0$), így $0$ körüli Taylor-sora azonosan $0$, míg $f(x) > 0$ minden $x \neq 0$-ra.

- **1/o — B ($(-1, 1)$).** A $\sum_{n=0}^{\infty} x^n$ mértani sor pontosan akkor konvergens, ha $|x| < 1$, azaz $x \in (-1, 1)$ (mivel $|x| \ge 1$ esetén $|x^n| \ge 1 \not\to 0$, így nem teljesül a konvergencia szükséges feltétele).

::: elmelet
**Elméleti háttér — az $f'$ grafikonjának „szótára” $f$-re lefordítva:**
- Intervallumon: $f' \ge 0 \iff f$ monoton nő ($f' > 0 \implies f$ szigorúan nő); $f' \le 0 \iff f$ monoton csökken ($f' < 0 \implies f$ szigorúan csökken).
- $f'$ előjelet vált ($+ \to -$) $\implies f$ lokális maximuma; ($- \to +$) $\implies f$ lokális minimuma; $f'$ csak érinti az $x$-tengelyt előjelváltás nélkül $\implies$ nincs szélsőérték!
- $f'$ növekszik $\iff f$ konvex; $f'$ csökken $\iff f$ konkáv.
- $f'$ monotonitást vált (növekedésből csökkenésbe vagy fordítva) $\iff f$ inflexiós pontja! *(Szakaszonként szigorúan monoton $f'$ esetén ezek pontosan $f'$ belső szigorú lokális szélsőértékhelyei.)*
:::

---

## 2. feladat

a) Foglalja össze a végtelen határértékű sorozatokkal való alapműveletek szabályait (bizonyítsa például az $a_n \to c > 0$, $b_n \to +\infty \implies a_n b_n \to +\infty$ és $a_n \to 0$, $a_n > 0 \implies 1/a_n \to +\infty$ eseteket)! Sorolja fel a 7 kritikus (határozatlan) alakot, és konkrét példákkal mutassa meg, hogy $0 \cdot \infty$ és $\infty - \infty$ kritikus! *(5 pont)*

b) Definiálja a $\log_a x$ ($a > 0$, $a \neq 1$) és a természetes $\log x$ ($\ln x$) logaritmusfüggvényt mint inverz függvényt! Igazolja folytonosságát, monotonitását, valamint vezesse le a $\log_a(xy) = \log_a x + \log_a y$, $\log_a(x^b) = b\log_a x$ és a $\log_b x = \dfrac{\log_a x}{\log_a b}$ alapváltási azonosságokat! *(5 pont)*

c) Mondja ki és bizonyítsa a Taylor-sorba fejthetőség elégséges feltételét (deriváltak egyenletes korlátossága), ennek segítségével igazolja az $e^x$ és $\sin x$ Maclaurin-sorfejtését, és ismertesse Cauchy $f(x) = e^{-1/x^2}$ ($x \neq 0$), $f(0) = 0$ ellenpéldáját (és a hatványsor fogalmát)! *(5 pont)*

**Megoldás.**

### a) Végtelen határértékű sorozatok műveleti szabályai és kritikus alakok

#### 1. Alapműveleti szabályok $\pm\infty$-nel ($a, b, c \in \mathbb{R}$)

- **Összeadás:**
  - Ha $a_n \to +\infty$ és $(b_n)$ alulról korlátos (speciálisan $b_n \to b \in \mathbb{R}$ vagy $b_n \to +\infty$), akkor $a_n + b_n \to +\infty$ („$\infty + b = \infty$”, „$\infty + \infty = \infty$”).
  - Hasonlóan: ha $a_n \to -\infty$ és $(b_n)$ felülről korlátos, akkor $a_n + b_n \to -\infty$.
- **Szorzás:**
  - Ha $a_n \to c > 0$ (vagy $a_n \to +\infty$) és $b_n \to +\infty$, akkor $a_n b_n \to +\infty$.
  - Ha $a_n \to c < 0$ (vagy $a_n \to -\infty$) és $b_n \to +\infty$, akkor $a_n b_n \to -\infty$.
  - Ha $a_n \to -\infty$ és $b_n \to -\infty$, akkor $a_n b_n \to +\infty$ *(hasonlóan $b_n \to -\infty$ és véges $c \neq 0$ esetén az előjelszabály szerint: $c > 0 \implies -\infty$, $c < 0 \implies +\infty$)*.
- **Reciprok és osztás:**
  - Ha $|a_n| \to +\infty$, akkor (elég nagy $n$-től $a_n \neq 0$, és) $\dfrac{1}{a_n} \to 0$ (így ha $b_n \to b \in \mathbb{R}$, akkor $\dfrac{b_n}{a_n} \to 0$).
  - Ha $a_n \to 0$ és $a_n > 0$ (minden $n$-re), akkor $\dfrac{1}{a_n} \to +\infty$ (ha $a_n < 0$, akkor $-\infty$; általában $a_n \neq 0$-ra $\dfrac{1}{|a_n|} \to +\infty$).

*Két tétel bizonyítása:*
1. **($a_n \to c > 0$, $b_n \to +\infty \implies a_n b_n \to +\infty$):**
   Mivel $a_n \to c > 0$, az $\varepsilon = \frac{c}{2} > 0$ választással létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n \ge n_1$ esetén $a_n > c - \frac{c}{2} = \frac{c}{2} > 0$. Legyen $K \in \mathbb{R}$ tetszőleges; feltehetjük, hogy $K > 0$ (ha $K \le 0$, elég $K' = 1$-re igazolni). Mivel $b_n \to +\infty$, létezik olyan $n_2 \in \mathbb{N}$, hogy minden $n \ge n_2$ esetén $b_n > \frac{2K}{c}$. Ekkor $n_0 = \max\{n_1, n_2\}$ választással minden $n \ge n_0$-ra:
   $$a_n b_n > \frac{c}{2} \cdot \frac{2K}{c} = K,$$
   tehát $a_n b_n \to +\infty$. $\blacksquare$

2. **($a_n \to 0$, $a_n > 0 \implies \frac{1}{a_n} \to +\infty$):**
   Legyen $K > 0$ tetszőleges (ha $K \le 0$, minden $n$-re $\frac{1}{a_n} > 0 \ge K$). Az $\varepsilon = \frac{1}{K} > 0$ választással létezik $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$ esetén $|a_n - 0| = a_n < \frac{1}{K}$. Pozitív számok reciprokát véve minden $n \ge n_0$-ra $\frac{1}{a_n} > K$, tehát $\frac{1}{a_n} \to +\infty$. $\blacksquare$

#### 2. A 7 kritikus (határozatlan) alak és ellenpéldák

A 7 kritikus alak, amelyeknél a tagok határértékéből önmagában semmi nem következik az eredmény határértékére:
$$\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^\infty, \qquad 0^0, \qquad \infty^0.$$

- **Az $\infty - \infty$ alak kritikussága** ($a_n \to +\infty$, $b_n \to -\infty$):
  - $a_n = n + c$, $b_n = -n \implies a_n + b_n = c \to c$ (tetszőleges $c \in \mathbb{R}$ kijöhet);
  - $a_n = 2n$, $b_n = -n \implies a_n + b_n = n \to +\infty$;
  - $a_n = n + (-1)^n$, $b_n = -n \implies a_n + b_n = (-1)^n$ (nincs határértéke).
- **A $0 \cdot \infty$ alak kritikussága** ($a_n \to 0$, $b_n \to +\infty$):
  - $a_n = \frac{c}{n}$, $b_n = n \implies a_n b_n = c \to c$ (tetszőleges $c \in \mathbb{R}$);
  - $a_n = \frac{1}{n}$, $b_n = n^2 \implies a_n b_n = n \to +\infty$;
  - $a_n = \frac{(-1)^n}{n}$, $b_n = n \implies a_n b_n = (-1)^n$ (nincs határértéke).

---

### b) A logaritmusfüggvény definíciója, tulajdonságai és azonosságai

> **Definíció.** Legyen $a > 0$, $a \neq 1$. Az $x \mapsto a^x$ ($\mathbb{R} \to (0, +\infty)$) exponenciális függvény szigorúan monoton és folytonos bijekció, így létezik az inverz függvénye. Ezt az **$a$ alapú logaritmusfüggvénynek** nevezzük, jelölése $\log_a : (0, +\infty) \to \mathbb{R}$:
> $$\log_a x = y \iff a^y = x \qquad \bigl(x > 0,\ y \in \mathbb{R}\bigr).$$
> Speciálisan az $a = e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ alapú logaritmust **természetes logaritmusnak** nevezzük, jelölése $\log x$ (vagy $\ln x$).

Az inverz definíciója szerint minden $x > 0$-ra $a^{\log_a x} = x$, és minden $y \in \mathbb{R}$-re $\log_a(a^y) = y$.

- **Folytonosság és monotonitás:**
  Az **inverz függvény folytonosságára vonatkozó tétel** (20. tétel) szerint egy intervallumon folytonos, szigorúan monoton függvény inverze is folytonos és **ugyanolyan irányban** szigorúan monoton az értékkészlet-intervallumon. Mivel $y \mapsto a^y$ folytonos $\mathbb{R}$-en és értékkészlete $(0, +\infty)$, ezért $\log_a$ **folytonos** $(0, +\infty)$-en, továbbá:
  - ha $a > 1$: $a^y$ szigorúan növekedő $\implies \log_a x$ **szigorúan monoton növekedő** $(0, +\infty)$-en;
  - ha $0 < a < 1$: $a^y$ szigorúan csökkenő $\implies \log_a x$ **szigorúan monoton csökkenő** $(0, +\infty)$-en.

- **Logaritmus-azonosságok levezetése ($x, y > 0$, $b \in \mathbb{R}$, $a, b_{\text{alap}} > 0$, $\neq 1$):**
  1. **Szorzat logaritmusa ($\log_a(xy) = \log_a x + \log_a y$):**
     A hatványazonosság és az inverz definíciója alapján:
     $$a^{\log_a x + \log_a y} = a^{\log_a x} \cdot a^{\log_a y} = xy = a^{\log_a(xy)}.$$
     Mivel $t \mapsto a^t$ szigorúan monoton, tehát injektív, a kitevők megegyeznek: $\log_a(xy) = \log_a x + \log_a y$.
  2. **Hatvány logaritmusa ($\log_a(x^b) = b \log_a x$):**
     $$a^{\log_a(x^b)} = x^b = \left(a^{\log_a x}\right)^b = a^{b \log_a x},$$
     és $t \mapsto a^t$ injektivitása miatt $\log_a(x^b) = b \log_a x$.
  3. **Alapváltási képlet ($\log_b x = \dfrac{\log_a x}{\log_a b}$, ahol $a, b > 0$, $a, b \neq 1$):**
     Legyen $y = \log_b x$, azaz definíció szerint $b^y = x$. Vegyük mindkét oldal $a$ alapú logaritmusát, és alkalmazzuk a 2. azonosságot:
     $$\log_a(b^y) = \log_a x \implies y \log_a b = \log_a x.$$
     Mivel $b \neq 1$, ezért $\log_a b \neq \log_a 1 = 0$, így eloszthatunk vele:
     $$\log_b x = y = \frac{\log_a x}{\log_a b}. \qquad \blacksquare$$

---

### c) Taylor-sorba fejthetőség elégséges feltétele, Maclaurin-sorok, Cauchy ellenpéldája és a hatványsor

> **Lemma.** Minden rögzített $k \in \mathbb{R}$-re $\displaystyle\lim_{n \to \infty} \frac{k^n}{n!} = 0$.

*Bizonyítás:* Legyen $c_n = \frac{|k|^n}{n!}$, és válasszunk $N \in \mathbb{N}$ egészet úgy, hogy $N \ge 2|k|$. Ekkor minden $n \ge N$-re $c_{n+1} = c_n \cdot \frac{|k|}{n + 1} \le \frac{1}{2} c_n$, így indukcióval $0 \le c_n \le \frac{c_N}{2^{n - N}} \to 0$. A rendőrelv szerint $c_n \to 0$, tehát $\frac{k^n}{n!} \to 0$. $\blacksquare$

> **Tétel (elégséges feltétel Taylor-sorba fejthetőségre).** Legyen $a \neq x \in \mathbb{R}$, és jelölje $I$ az $a$ és $x$ által határolt (nem elfajuló) zárt intervallumot *(az $x = a$ eset triviális)*. Tegyük fel, hogy $f$ tetszőlegesen sokszor differenciálható $I$-n, és deriváltjai **egyenletesen korlátosak** $I$-n, azaz létezik olyan $M > 0$, hogy
> $$|f^{(n)}(t)| \le M \qquad (\forall t \in I,\ \forall n \in \mathbb{N}).$$
> Ekkor $f(x)$ előáll az $a$ körüli Taylor-sorának összegeként:
> $$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

*Bizonyítás:* A Lagrange-féle maradéktaggal felírt Taylor-formula szerint minden $n \in \mathbb{N}$-hez létezik $c_n \in I$ úgy, hogy az $n$-edik Taylor-polinomtól ($T_n(x)$, amely a Taylor-sor $n$-edik részletösszege) való eltérésre:
$$|f(x) - T_n(x)| = \left|\frac{f^{(n+1)}(c_n)}{(n + 1)!}(x - a)^{n+1}\right| \le M \cdot \frac{|x - a|^{n+1}}{(n + 1)!}.$$
A lemma szerint ($k = |x - a|$ választással) a jobb oldal $0$-hoz tart, ha $n \to \infty$. A rendőrelv alapján $T_n(x) \to f(x)$, tehát a Taylor-sor konvergens és összege $f(x)$. $\blacksquare$

- **Alkalmazás $e^x$-re ($a = 0$, $x \in \mathbb{R}$):**
  Minden $n$-re $(e^t)^{(n)} = e^t$. A $0$ és $x$ közötti $I$ zárt intervallumon $0 < e^t \le \max\{1, e^x\} =: M$ minden $t \in I$-re és $n$-re, $f^{(n)}(0) = 1$, így a tétel szerint minden $x \in \mathbb{R}$-re:
  $$e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$$
- **Alkalmazás $\sin x$-re ($a = 0$, $x \in \mathbb{R}$):**
  Minden $n$-re $\sin^{(n)} t = \sin\left(t + \frac{n\pi}{2}\right) \in \{\pm\sin t, \pm\cos t\}$, tehát $|\sin^{(n)}(t)| \le 1 =: M$ minden $t \in \mathbb{R}$-re és $n$-re! Mivel $\sin^{(2k)}(0) = 0$ és $\sin^{(2k+1)}(0) = (-1)^k$, a tétel szerint minden $x \in \mathbb{R}$-re:
  $$\sin x = \sum_{k=0}^{\infty} \frac{(-1)^k x^{2k+1}}{(2k + 1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$$
- **Cauchy ellenpéldája:**
  Tekintsük az
  $$f(x) = \begin{cases} e^{-1/x^2}, & \text{ha } x \neq 0, \\ 0, & \text{ha } x = 0 \end{cases}$$
  függvényt! Indukcióval belátható, hogy $x \neq 0$-ra $f^{(n)}(x) = P_n\!\left(\frac{1}{x}\right)e^{-1/x^2}$ (ahol $P_n$ polinom), és mivel $\lim_{t \to +\infty} t^m e^{-t} = 0$, innen minden $n \ge 0$-ra $f^{(n)}(0) = 0$. Így $f \in C^\infty(\mathbb{R})$, a $0$ körüli Taylor-sora azonosan $0$, de $f(x) > 0$ minden $x \neq 0$-ra — tehát a Taylor-sora csak $x = 0$-ban egyezik meg $f(x)$-szel! (Itt a deriváltak nem egyenletesen korlátosak a $0$ környezetében.)
- **A hatványsor fogalma:**
  Ha $x_0 \in \mathbb{R}$ és $(a_n)_{n=0}^\infty$ valós sorozat, akkor a
  $$\sum_{n=0}^{\infty} a_n (x - x_0)^n = a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \dots$$
  függvénysort **$x_0$ körüli hatványsornak** nevezzük. Minden olyan $x \in \mathbb{R}$ pontban, ahol a számsor konvergens, az összege egy valós számot (függvényértéket) határoz meg. A Taylor-sor a hatványsor speciális esete az $a_n = \frac{f^{(n)}(x_0)}{n!}$ együtthatókkal.

::: elmelet
**Elméleti háttér — miért elegendő a deriváltak egyenletes korlátossága?**
- A Taylor-sor konvergenciája egy $x$ pontban *nem* garantálja, hogy az összege $f(x)$: ehhez az kell, hogy a maradéktag tartson $0$-hoz ($R_n(x) \to 0$). Cauchy ellenpéldájánál a Taylor-sor minden $x \in \mathbb{R}$-re konvergens (összege $0$), mégsem egyezik meg $f(x)$-szel $x \neq 0$-ra, mert $R_n(x) = f(x) \not\to 0$.
:::

---

## 3. feladat

a) Számítsa ki a derivált definíciójának segítségével az $f(x) = \sqrt{2x + 1}$ függvény deriváltját az $a = 4$ pontban, és írja fel a grafikon $(4, 3)$ pontjában húzott érintő egyenletét! *(4 pont)*

b) Számítsa ki a $h(x) = (\sin x)^{\cos x}$ ($x \in (0, \pi)$) függvény deriváltját! *(3 pont)*

c) Legyen $g(x) = x^5 + 2x^3 + x - 4$. Igazolja, hogy $g$ invertálható $\mathbb{R}$-en, és határozza meg a $(g^{-1})'(0)$ értéket! *(3 pont)*

**Megoldás.**

### a) $f(x) = \sqrt{2x + 1}$ deriváltja $a = 4$-ben definícióval, és az érintő egyenlete

Az $f$ értelmezési tartománya $\left[-\frac{1}{2}, +\infty\right)$, így $a = 4$ belső pont, és $f(4) = \sqrt{2 \cdot 4 + 1} = \sqrt{9} = 3$.

1. **A derivált kiszámítása definícióból:**
   $$f'(4) = \lim_{x \to 4} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4} \frac{\sqrt{2x + 1} - 3}{x - 4}.$$
   A $0/0$ alakot a számláló gyöktelenítésével (a $\sqrt{2x + 1} + 3 > 0$ konjugálttal bővítve, $x \neq 4$) alakítjuk át:
   $$\frac{\sqrt{2x + 1} - 3}{x - 4} = \frac{(2x + 1) - 9}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2(x - 4)}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2}{\sqrt{2x + 1} + 3}.$$
   Mivel a kapott kifejezés folytonos az $x = 4$ pontban (a nevező $6 \neq 0$):
   $$f'(4) = \lim_{x \to 4} \frac{2}{\sqrt{2x + 1} + 3} = \frac{2}{\sqrt{9} + 3} = \frac{2}{6} = \mathbf{\frac{1}{3}}.$$

2. **Az érintő egyenlete a $(4, 3)$ pontban:**
   Az $a = 4$ pontbeli érintő egyenlete $y = f(4) + f'(4)(x - 4)$, vagyis:
   $$y = 3 + \frac{1}{3}(x - 4) = \mathbf{\frac{1}{3}x + \frac{5}{3}}.$$

---

### b) $h(x) = (\sin x)^{\cos x}$ ($x \in (0, \pi)$) deriváltja

Az $x \in (0, \pi)$ intervallumon $\sin x > 0$, így $h(x) > 0$ jól definiált, és felírható exponenciális alakban (vagy logaritmikus deriválással):
$$h(x) = e^{\cos x \cdot \log(\sin x)}.$$
Alkalmazzuk a lánc- és szorzatszabályt:
$$\begin{aligned}
h'(x) &= e^{\cos x \cdot \log(\sin x)} \cdot \bigl(\cos x \cdot \log(\sin x)\bigr)' \\
&= (\sin x)^{\cos x}\left((-\sin x)\log(\sin x) + \cos x \cdot \frac{\cos x}{\sin x}\right) \\
&= \mathbf{(\sin x)^{\cos x}\left(\frac{\cos^2 x}{\sin x} - \sin x \log(\sin x)\right)}.
\end{aligned}$$

---

### c) $g(x) = x^5 + 2x^3 + x - 4$ invertálhatósága és $(g^{-1})'(0)$

1. **Invertálhatóság $\mathbb{R}$-en:**
   A $g$ polinom mindenütt folytonos és differenciálható $\mathbb{R}$-en, deriváltja:
   $$g'(x) = 5x^4 + 6x^2 + 1.$$
   Mivel $5x^4 \ge 0$ és $6x^2 \ge 0$ minden $x \in \mathbb{R}$-re, ezért $g'(x) \ge 1 > 0$ minden $x \in \mathbb{R}$ esetén. A Lagrange-tétel következménye szerint tehát $g$ **szigorúan monoton növekedő** $\mathbb{R}$-en, így injektív, tehát **invertálható** $\mathbb{R}$-en. *(Ráadásul $\lim_{x \to \pm\infty} g(x) = \pm\infty$ és $g$ folytonossága miatt $R(g) = \mathbb{R}$, tehát $g^{-1} : \mathbb{R} \to \mathbb{R}$ minden valós számra értelmezett.)*

2. **A $(g^{-1})'(0)$ érték kiszámítása:**
   Keressük azt az egyetlen $x_0 \in \mathbb{R}$ számot, amelyre $g(x_0) = 0$:
   $$g(1) = 1^5 + 2 \cdot 1^3 + 1 - 4 = 0 \implies x_0 = 1 = g^{-1}(0).$$
   Mivel $g$ folytonos, szigorúan monoton és $g'(1) = 5 \cdot 1^4 + 6 \cdot 1^2 + 1 = 12 \neq 0$, az **inverz függvény deriválási szabálya** szerint:
   $$(g^{-1})'(0) = \frac{1}{g'\bigl(g^{-1}(0)\bigr)} = \frac{1}{g'(1)} = \mathbf{\frac{1}{12}}.$$

::: elmelet
**Elméleti háttér — az inverz deriváltja explicit inverz nélkül:**
- Ötödfokú polinom (mint $x^5 + 2x^3 + x - 4$) inverze általában nem írható fel elemi gyökös képlettel (Abel–Ruffini-tétel), a $g'(x) > 0$ feltétel és egyetlen ismert $(x_0, y_0)$ pontpár azonban mégis elegendő a $(g^{-1})'(y_0)$ pontos kiszámításához.
:::

---

## 4. feladat

a) Definiálja a (szigorúan) konvex és konkáv függvény fogalmát egy $I$ intervallumon! Mondja ki és bizonyítsa a konvexitás jellemzését a differenciahányadosok (húrmeredekségek) monotonitásával, továbbá mondja ki és teljes indukcióval bizonyítsa a súlyozott, $n$-tagú Jensen-egyenlőtlenséget! *(10 pont)*

b) Bizonyítsa be, hogy $\displaystyle\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e$ és $\displaystyle\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e$! Ezek segítségével vezesse le $(\log x)'$, $(\log_a x)'$, $(e^x)'$, $(a^x)'$ és $(x^\alpha)'$ ($x > 0$, $\alpha \in \mathbb{R}$) deriváltjait! *(10 pont)*

**Megoldás.**

### a) Konvexitás, húrmeredekségek monotonitása és a Jensen-egyenlőtlenség

#### 1. Definíció (konvex és konkáv függvény)

> **Definíció.** Legyen $I \subseteq \mathbb{R}$ intervallum és $f : I \to \mathbb{R}$. Bármely $a < b$ ($a, b \in I$) pontokra jelölje
> $$h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a)$$
> az $(a, f(a))$ és $(b, f(b))$ pontokat összekötő húr egyenesét.
> - Az $f$ függvény **konvex** az $I$ intervallumon, ha minden $a, b \in I$ ($a < b$) és minden $x \in (a, b)$ esetén
>   $$f(x) \le h_{a,b}(x).$$
> - **Szigorúan konvex**, ha itt minden $a < x < b$-re szigorú egyenlőtlenség ($f(x) < h_{a,b}(x)$) teljesül.
> - **Konkáv** (ill. **szigorúan konkáv**), ha az egyenlőtlenség iránya fordított: $f(x) \ge h_{a,b}(x)$ (ill. $f(x) > h_{a,b}(x)$) minden $a < x < b$ esetén (ekvivalensen: $-f$ (szigorúan) konvex).

#### 2. Jellemzés a differenciahányadosok (húrmeredekségek) monotonitásával

Először belátjuk a három húr lemmát:

> **Lemma (három húr).** Ha $f$ konvex az $I$ intervallumon, és $a < x < b$ az $I$ pontjai, akkor
> $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a} \le \frac{f(b) - f(x)}{b - x}.$$

*Bizonyítás:* Jelölje $s = \frac{f(b) - f(a)}{b - a}$ a hosszú húr meredekségét. A konvexitás definíciója szerint
$$f(x) \le h_{a,b}(x) = f(a) + s(x - a).$$
Ebből $f(a)$-t kivonva és a pozitív $(x - a)$-val osztva kapjuk az első egyenlőtlenséget: $\frac{f(x) - f(a)}{x - a} \le s$.

Másrészt a húr egyenlete a $b$ pontból felírva $h_{a,b}(x) = f(b) + s(x - b)$, tehát $f(x) \le f(b) + s(x - b) \implies f(b) - f(x) \ge s(b - x)$. A pozitív $(b - x)$-szel osztva adódik a második egyenlőtlenség: $s \le \frac{f(b) - f(x)}{b - x}$. $\blacksquare$

> **Tétel (konvexitás és differenciahányados).** Az $f : I \to \mathbb{R}$ függvény pontosan akkor konvex az $I$ intervallumon, ha minden rögzített $a \in I$ pontra az
> $$m_a(x) := \frac{f(x) - f(a)}{x - a} \qquad \bigl(x \in I \setminus \{a\}\bigr)$$
> függvény monoton növekedő az $I \setminus \{a\}$ halmazon. *(Szigorú konvexitás esetén: szigorúan monoton növekedő.)*

*Bizonyítás:*
- **($\Rightarrow$ irány):** Legyen $f$ konvex, $a \in I$, és legyenek $x < y$ az $I \setminus \{a\}$ pontjai. Az $a$ helyzete szerint három esetet különböztetünk meg, mindegyikben a három húr lemmát alkalmazva:
  1. $a < x < y$: a lemma első egyenlőtlenségéből $\frac{f(x) - f(a)}{x - a} \le \frac{f(y) - f(a)}{y - a}$, azaz $m_a(x) \le m_a(y)$.
  2. $x < y < a$: a lemma második egyenlőtlenségéből $\frac{f(a) - f(x)}{a - x} \le \frac{f(a) - f(y)}{a - y}$, ami éppen $m_a(x) \le m_a(y)$.
  3. $x < a < y$: a lemma két szélső tagját összevetve $\frac{f(a) - f(x)}{a - x} \le \frac{f(y) - f(a)}{y - a}$, azaz $m_a(x) \le m_a(y)$.
- **($\Leftarrow$ irány):** Ha minden $a \in I$-re $m_a$ monoton növekedő $I \setminus \{a\}$-n, akkor tetszőleges $a < x < b$ ($a, b \in I$) esetén $m_a(x) \le m_a(b)$, azaz
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a}.$$
  A pozitív $(x - a)$-val szorozva és $f(a)$-t hozzáadva pontosan az $f(x) \le h_{a,b}(x)$ konvexitási definíciót kapjuk. $\blacksquare$

#### 3. A súlyozott, $n$-tagú Jensen-egyenlőtlenség

> **Tétel (Jensen-egyenlőtlenség).** Ha $f : I \to \mathbb{R}$ konvex az $I$ intervallumon, akkor minden $n \in \mathbb{N}$, minden $x_1, \dots, x_n \in I$ pont és minden $p_1, \dots, p_n > 0$, $\sum_{k=1}^n p_k = 1$ súlyrendszer esetén
> $$f\!\left(\sum_{k=1}^{n} p_k x_k\right) \le \sum_{k=1}^{n} p_k f(x_k).$$
> *(Megjegyzés: a megfordítás is igaz, hiszen már az $n = 2$ eset ekvivalens a konvexitással.)*

*Bizonyítás (teljes indukcióval $n$-re):*
- **$n = 1$:** $p_1 = 1$, $f(x_1) \le f(x_1)$ triviálisan teljesül.
- **$n = 2$ (a húrdefinícióból):** Legyenek $x_1, x_2 \in I$ és $p_1, p_2 > 0$, $p_1 + p_2 = 1$. Ha $x_1 = x_2$, egyenlőség áll. Feltehetjük szimmetria miatt, hogy $x_1 < x_2$. Ekkor $z := p_1 x_1 + p_2 x_2 \in (x_1, x_2) \subset I$, és $z - x_1 = p_2(x_2 - x_1)$. A konvexitás definíciója szerint:
  $$f(p_1 x_1 + p_2 x_2) = f(z) \le f(x_1) + \frac{f(x_2) - f(x_1)}{x_2 - x_1} \cdot p_2(x_2 - x_1) = (1 - p_2)f(x_1) + p_2 f(x_2) = p_1 f(x_1) + p_2 f(x_2).$$
- **Indukciós lépés ($n \to n + 1$, $n \ge 2$):** Tegyük fel, hogy az állítás igaz $n$ tagra, és legyenek adottak $x_1, \dots, x_{n+1} \in I$ és $p_1, \dots, p_{n+1} > 0$, $\sum_{k=1}^{n+1} p_k = 1$. Definiáljuk a következő mennyiségeket:
  $$P := p_1 + \dots + p_n = 1 - p_{n+1} > 0, \qquad y := \sum_{k=1}^{n} \frac{p_k}{P} x_k.$$
  Mivel az $r_k := \frac{p_k}{P} > 0$ súlyok összege $1$, az $y$ pont az $x_1, \dots, x_n$ súlyozott átlaga, így $\min_{1 \le k \le n} x_k \le y \le \max_{1 \le k \le n} x_k$; mivel $I$ intervallum, $y \in I$. Továbbá
  $$\sum_{k=1}^{n+1} p_k x_k = P y + p_{n+1} x_{n+1}, \qquad P + p_{n+1} = 1.$$
  Először a kéttagú ($n = 2$), majd az $n$-tagú indukciós feltevés alkalmazásával:
  $$\begin{aligned}
  f\!\left(\sum_{k=1}^{n+1} p_k x_k\right) &= f\bigl(P y + p_{n+1} x_{n+1}\bigr) \\
  &\le P f(y) + p_{n+1} f(x_{n+1}) \\
  &\le P \sum_{k=1}^{n} \frac{p_k}{P} f(x_k) + p_{n+1} f(x_{n+1}) = \sum_{k=1}^{n+1} p_k f(x_k).
  \end{aligned}$$
A teljes indukció elve alapján a Jensen-egyenlőtlenség minden $n \in \mathbb{N}$-re teljesül. $\blacksquare$

---

### b) Az $e$-hez vezető függvényhatárértékek és $\log$, $\log_a$, $e^x$, $a^x$, $x^\alpha$ deriváltjai

#### 1. A $\displaystyle\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e$ határérték

*Bizonyítás ($x \to +\infty$):* Az átviteli elvet alkalmazzuk. Legyen $(x_n)$ tetszőleges sorozat, amelyre $x_n \to +\infty$ (elég nagy $n$-től $x_n \ge 1$). Legyen $k_n := [x_n] \in \mathbb{N}$, ekkor $k_n \le x_n < k_n + 1$ és $k_n \to +\infty$. Mivel $t > 0$-ra $1 + \frac{1}{t} > 1$ szigorúan csökkenő, és a hatványozás pozitív kitevővel az alapban, illetve egynél nagyobb alappal a kitevőben szigorúan monoton növekedő:
$$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} < \left(1 + \frac{1}{x_n}\right)^{x_n} < \left(1 + \frac{1}{k_n}\right)^{k_n + 1}.$$
Mivel $e_m = \left(1 + \frac{1}{m}\right)^m \to e$ és $k_n \to +\infty$ (egész számok), mindkét szélső sorozat $e$-hez tart:
$$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} = \left(1 + \frac{1}{k_n + 1}\right)^{k_n + 1} \cdot \left(1 + \frac{1}{k_n + 1}\right)^{-1} \to e \cdot 1 = e,$$
$$\left(1 + \frac{1}{k_n}\right)^{k_n + 1} = \left(1 + \frac{1}{k_n}\right)^{k_n} \cdot \left(1 + \frac{1}{k_n}\right) \to e \cdot 1 = e.$$
A rendőrelv szerint $\left(1 + \frac{1}{x_n}\right)^{x_n} \to e$, így az átviteli elv alapján $\displaystyle\lim_{x \to +\infty}\left(1 + \frac{1}{x}\right)^x = e$.

*Bizonyítás ($x \to -\infty$):* Írjuk be az $x = -y$ ($y \to +\infty$, $y > 1$) helyettesítést:
$$\left(1 + \frac{1}{x}\right)^x = \left(1 - \frac{1}{y}\right)^{-y} = \left(\frac{y - 1}{y}\right)^{-y} = \left(\frac{y}{y - 1}\right)^y = \left(1 + \frac{1}{y - 1}\right)^{y - 1} \cdot \left(1 + \frac{1}{y - 1}\right).$$
Mivel $y - 1 \to +\infty$, az első tényező az előző eset szerint $e$-hez, a második $1$-hez tart, így a határérték $e \cdot 1 = e$.

*Következmény:* A $t = \frac{1}{x}$ helyettesítéssel ($t \to 0 + 0 \iff x \to +\infty$, $t \to 0 - 0 \iff x \to -\infty$):
$$\lim_{t \to 0} (1 + t)^{1/t} = e. \qquad \blacksquare$$

#### 2. A $\displaystyle\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e$ határérték ($a > 0$, $a \neq 1$)

*Bizonyítás:* A $h \neq 0$, $h > -1$ értékekre a logaritmus hatványazonosságával:
$$\frac{\log_a(1 + h)}{h} = \log_a\!\left((1 + h)^{1/h}\right).$$
Mivel $\lim_{h \to 0} (1 + h)^{1/h} = e > 0$, és a $\log_a$ függvény folytonos az $e$ pontban, a kompozíció határértékére vonatkozó tétel szerint:
$$\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e. \qquad \blacksquare$$

#### 3. Az elemi függvények deriváltjainak levezetése

1. **$(\log_a x)'$ és $(\log x)'$ ($x > 0$, $a > 0$, $a \neq 1$):**
   A differenciahányados átalakításával ($h \neq 0$, $x + h > 0$):
   $$\frac{\log_a(x + h) - \log_a x}{h} = \frac{\log_a\!\left(\frac{x + h}{x}\right)}{h} = \frac{1}{x} \cdot \frac{\log_a\!\left(1 + \frac{h}{x}\right)}{\frac{h}{x}}.$$
   Ha $h \to 0$, akkor $u := \frac{h}{x} \to 0$ (és $u \neq 0$), így az előző határértékből:
   $$(\log_a x)' = \frac{\log_a e}{x} = \frac{1}{x \log a}$$
   (az alapváltási képlet miatt $\log_a e = \frac{\log e}{\log a} = \frac{1}{\log a}$). Speciálisan $a = e$-re ($\log e = 1$):
   $$(\log x)' = \frac{1}{x}.$$

2. **$(a^x)'$ és $(e^x)'$ ($x \in \mathbb{R}$, $a > 0$):**
   Ha $a = 1$, $(1^x)' = 0 = 1^x \log 1$. Ha $a > 0$, $a \neq 1$, akkor $\varphi(x) = a^x$ az $f(y) = \log_a y$ szigorúan monoton, folytonos függvény inverze, és minden $y > 0$-ra $f'(y) = \frac{1}{y \log a} \neq 0$. Az **inverz függvény deriválási szabálya** szerint:
   $$(a^x)' = \varphi'(x) = \frac{1}{f'\bigl(\varphi(x)\bigr)} = \frac{1}{\dfrac{1}{a^x \log a}} = a^x \log a.$$
   Speciálisan $a = e$-re ($\log e = 1$):
   $$(e^x)' = e^x.$$

3. **$(x^\alpha)'$ ($x > 0$, $\alpha \in \mathbb{R}$):**
   Mivel $x > 0$, felírhatjuk $x^\alpha = e^{\alpha \log x}$ alakban. A **láncszabály** szerint:
   $$(x^\alpha)' = \left(e^{\alpha \log x}\right)' = e^{\alpha \log x} \cdot (\alpha \log x)' = x^\alpha \cdot \frac{\alpha}{x} = \alpha x^{\alpha - 1}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért éppen az $e$ a „természetes” alap?**
- Az $a^x$ és $\log_a x$ deriváltjaiban megjelenő $\log a$ (ill. $\frac{1}{\log a}$) arányossági tényező pontosan az $a = e$ választásnál válik $1$-gyé: $(e^x)' = e^x$ és $(\log x)' = \frac{1}{x}$.
- Az $x^\alpha = e^{\alpha \log x}$ átírás teszi lehetővé, hogy a hatványfüggvény deriválási szabályát racionális kitevőről **tetszőleges irracionális** (valós) kitevőre is egyetlen sorban kiterjesszük!
:::

# Minta vizsga 09 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #09 | Lefedett vizsgatételek: 13 (1. rész), 17 (1. rész), 21, 33 (2. rész), 35 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** megszüntethető szakadás, töréspont és differenciálhatóság, ferde aszimptota és $\lim f(x)/x$, inflexiós pont; végtelen sorok szükséges feltétele, abszolút konvergencia, teleszkopikus sor, konvex függvény szakadása zárt intervallum végpontjában, láncszabály, $f' \equiv 0$ nem összefüggő tartományon, nevezetes $e$-határérték, Hölder-konjugált kitevők, exponenciális törtsorozat határértéke, Cauchy–Bunyakovszkij-egyenlőtlenség.
- **Végtelen sorok, konvex függvények folytonossága és monotonitási tételek:** részletösszegek, Cauchy-kritérium, szükséges feltétel, harmonikus sor divergenciája; $h_{a,b}$ húrlemma és nyílt intervallumon konvex függvény folytonossága; Lagrange-középértéktétel alkalmazása monotonitásra és állandó függvényekre, második derivált próbája.
- **A differenciálszámítás alkalmazásai (gyakorlat):** gyökök számának felső becslése Rolle-tétellel, $\operatorname{arctg}$ $1$-Lipschitz-tulajdonsága Lagrange-tétellel, $\log(1 + x)$ polinomiális közrefogása monotonitással.
- **Átviteli elv, kompozíció és klasszikus egyenlőtlenségek lánca:** Heine-féle átviteli elv, összetett függvény határértéke (és ellenpélda a $g(x) \neq \gamma$ feltételre); súlyozott számtani–mértani, Young-, Hölder- és Cauchy–Bunyakovszkij-egyenlőtlenség bizonyítása.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : \mathbb{R} \to \mathbb{R}$ függvényre vonatkoznak (amelynek $y = x - 1$ ferde aszimptotája $+\infty$-ben), míg az 1/f–1/o kérdések az ábrától függetlenek. *(A tananyag konvenciója szerint $\log$ a természetes, $e$-alapú logaritmust jelöli.)*

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($2$) | **1/f** | **I** | **1/k** | **N** |
| **1/b** | **N** | **1/g** | **I** | **1/l** | **D** ($e^2$) |
| **1/c** | **A** (megszüntethető) | **1/h** | **B** ($\dfrac{1}{2}$) | **1/m** | **C** ($\dfrac{3}{2}$) |
| **1/d** | **C** ($1$) | **1/i** | **N** | **1/n** | **B** ($\dfrac{1}{5}$) |
| **1/e** | **I** | **1/j** | **$\cos x \cdot e^{\sin x}$** | **1/o** | **D** ($25$) |

*Részletes indoklások:*

- **1/a — C ($2$).** Az $x = 1$ pont mindkét oldaláról a görbe az $(1, 2)$ üres karikához tart. A határérték nem függ az elszigetelt $f(1) = 3$ függvényértéktől, így $\lim_{x \to 1} f(x) = 2$.

- **1/b — N (nem).** Az $x = 0$ pontban a grafikon ugyan folytonos ($f(0) = 3$), de éles töréspontja (csúcsa) van: a bal oldali érintő meredeksége pozitív ($f'_-(0) > 0$), míg a jobb oldali érintő meredeksége negatív ($f'_+(0) < 0$). Mivel $f'_-(0) \neq f'_+(0)$, a függvény nem differenciálható a $0$-ban.

- **1/c — A (megszüntethető).** Az $x = 1$ pontban létezik a véges kétoldali határérték ($\lim_{x \to 1} f(x) = 2 \in \mathbb{R}$), de nem egyezik meg a függvényértékkel ($f(1) = 3 \neq 2$). Tehát az $x = 1$ **megszüntethető szakadás** (az $f(1) := 2$ módosítással folytonossá tehető).

- **1/d — C ($1$).** Mivel az $y = 1 \cdot x - 1$ egyenes a függvény ferde aszimptotája $+\infty$-ben, definíció szerint $\lim_{x \to +\infty}\bigl(f(x) - (x - 1)\bigr) = 0$. Elosztva $x$-szel:
  $$\frac{f(x)}{x} = 1 - \frac{1}{x} + \frac{f(x) - (x - 1)}{x} \xrightarrow{x \to +\infty} 1 - 0 + 0 = 1.$$

- **1/e — I (igen).** A $(-2, 0)$ nyílt intervallumon a grafikon az $x = -1$ ponttól balra lefelé görbül (konkáv), jobbra felfelé görbül (konvex), és a görbe sima (vízszintes érintője van az $(-1, 2)$ pontban). Tehát az $x = -1 \in (-2, 0)$ inflexiós pontja $f$-nek.

- **1/f — I (igen).** Ez a végtelen sorok konvergenciájának **szükséges feltétele**: ha $s_n \to s \in \mathbb{R}$, akkor $a_n = s_n - s_{n-1} \to s - s = 0$.

- **1/g — I (igen).** Minden abszolút konvergens sor konvergens: a sorokra vonatkozó Cauchy-kritérium és az általánosított háromszög-egyenlőtlenség szerint minden $m \ge n \ge n_0$ esetén
  $$\left|\sum_{k=n}^{m} a_k\right| \le \sum_{k=n}^{m} |a_k| < \varepsilon,$$
  így a $\sum_{n=1}^{\infty} a_n$ sor is teljesíti a Cauchy-kritériumot, tehát konvergens.

- **1/h — B ($\dfrac{1}{2}$).** Teleszkopikus sor: parciális törtekre bontva $\frac{1}{(2n - 1)(2n + 1)} = \frac{1}{2}\left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right)$, így az $N$-edik részletösszeg
  $$s_N = \frac{1}{2}\sum_{n=1}^{N}\left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right) = \frac{1}{2}\left(1 - \frac{1}{2N + 1}\right) \xrightarrow{N \to \infty} \frac{1}{2}.$$

- **1/i — N (nem).** Nyílt intervallumon konvex függvény mindig folytonos, de zárt intervallum **végpontjában** felfelé ugorhat! Ellenpélda: $f(x) = 0$, ha $x \in (0, 1)$, és $f(0) = f(1) = 1$, amely konvex $[0, 1]$-en, de $0$-ban és $1$-ben nem folytonos.

- **1/j — $\cos x \cdot e^{\sin x}$.** A láncszabály szerint (külső függvény $e^u$, belső $u = \sin x$):
  $$\bigl(e^{\sin x}\bigr)' = e^{\sin x} \cdot (\sin x)' = \cos x \cdot e^{\sin x}.$$

- **1/k — N (nem).** A „$f' \equiv 0 \implies f$ konstans” tétel csak **intervallumon** (összefüggő tartományon) igaz! Az $\mathbb{R} \setminus \{0\}$ két különálló komponensből áll; ellenpélda $f(x) = \operatorname{sgn} x$ ($x \neq 0$), amelyre $f'(x) = 0$ minden $x \neq 0$-ra, mégsem konstans (balra $-1$, jobbra $+1$).

- **1/l — D ($e^2$).** A nevezetes $\lim_{t \to 0}(1 + t)^{1/t} = e$ határértéket a $t = 2x \to 0$ helyettesítéssel alkalmazva:
  $$\lim_{x \to 0} (1 + 2x)^{1/x} = \lim_{x \to 0} \Bigl[(1 + 2x)^{1/(2x)}\Bigr]^2 = e^2.$$
  *(Alternatívan: $(1 + 2x)^{1/x} = e^{\frac{\log(1 + 2x)}{x}}$ és $\lim_{x \to 0}\frac{\log(1 + 2x)}{x} = 2$.)*

- **1/m — C ($\dfrac{3}{2}$).** A Hölder-egyenlőtlenség konjugált kitevőire $\frac{1}{p} + \frac{1}{q} = 1$:
  $$\frac{1}{3} + \frac{1}{q} = 1 \implies \frac{1}{q} = \frac{2}{3} \implies q = \frac{3}{2}.$$

- **1/n — B ($\dfrac{1}{5}$).** Osszuk el a számlálót és a nevezőt a leggyorsabban növő $5^n$ taggal:
  $$\frac{5^n + 2^n}{5^{n+1} - 3^n} = \frac{1 + \left(\frac{2}{5}\right)^n}{5 - \left(\frac{3}{5}\right)^n} \xrightarrow{n \to \infty} \frac{1 + 0}{5 - 0} = \frac{1}{5}.$$

- **1/o — D ($25$).** A Cauchy–Bunyakovszkij-egyenlőtlenség szerint az $(x_1, x_2) = (3, 4)$ és $(y_1, y_2) = (a, b)$ párokra:
  $$(3a + 4b)^2 \le (3^2 + 4^2)(a^2 + b^2) = 25(a^2 + b^2).$$
  Kisebb $C$ nem jó, mert $a = 3, b = 4$ esetén $(9 + 16)^2 = 625 = 25 \cdot 25$, azaz egyenlőség áll fenn.

::: elmelet
**Elméleti háttér — miért kellenek a „finom feltételek” a tételekben?**
- *Konvexitás $\implies$ folytonosság (1/i):* csak **nyílt** intervallumon garantált.
- *$f' \equiv 0 \implies$ konstans (1/k):* csak **intervallumon** igaz.
- *Sorok konvergenciája (1/f–1/g):* a $\sum a_n$ konvergenciájához $a_n \to 0$ szükséges, míg $\sum |a_n|$ konvergenciája elégséges feltétel (a megfordítás egyiknél sem igaz: a harmonikus, illetve a váltakozó harmonikus sor az ellenpélda).
:::

---

## 2. feladat

a) Definiálja a végtelen sor részletösszegeit, konvergenciáját és összegét! Mondja ki és bizonyítsa a sorokra vonatkozó Cauchy-kritériumot, a konvergencia szükséges feltételét ($a_n \to 0$), és bizonyítsa be, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens! *(5 pont)*

b) Mondja ki és bizonyítsa (a $h_{a,b}$ húregyenletre vonatkozó lemmával együtt), hogy ha $f$ konvex egy nyílt $I$ intervallumon, akkor $f$ folytonos $I$-n! Adjon ellenpéldát zárt intervallum végpontjára! *(5 pont)*

c) Mondja ki és a Lagrange-középértéktétel segítségével bizonyítsa a differenciálható függvények intervallumbeli monotonitására ($f' \ge 0$, $f' > 0$) és konstans voltára ($f' \equiv 0$) vonatkozó tételeket, valamint mondja ki a második derivált próbáját lokális szélsőértékre! *(5 pont)*

**Megoldás.**

### a) Végtelen sorok, Cauchy-kritérium, szükséges feltétel és a harmonikus sor

> **Definíció (végtelen sor, részletösszeg, konvergencia, összeg).** Legyen $(a_n)$ valós számsorozat. Az
> $$s_n := \sum_{k=1}^{n} a_k = a_1 + a_2 + \dots + a_n \qquad (n \in \mathbb{N}^+)$$
> számokat a sor **részletösszegeinek**, az $(s_n)$ részletösszeg-sorozatot az $(a_n)$ sorozatból képzett **végtelen sornak** nevezzük; jelölése $\sum_{k=1}^{\infty} a_k$.
> - A $\sum_{k=1}^{\infty} a_k$ sor **konvergens**, ha az $(s_n)$ részletösszeg-sorozat konvergens, azaz létezik véges $s = \lim_{n \to \infty} s_n \in \mathbb{R}$. Ekkor $s$ a sor **összege**: $\sum_{k=1}^{\infty} a_k = s$.
> - Ha $(s_n)$ divergens, a sor **divergens** (ha $s_n \to \pm\infty$, akkor $\sum_{k=1}^{\infty} a_k = \pm\infty$).

> **Tétel (Cauchy-kritérium sorokra).** A $\sum_{k=1}^{\infty} a_k$ sor pontosan akkor konvergens, ha minden $\varepsilon > 0$-hoz létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $m \ge n \ge n_0$ esetén
> $$\left|\sum_{k=n}^{m} a_k\right| = |a_n + a_{n+1} + \dots + a_m| < \varepsilon.$$

*Bizonyítás:* A sor definíció szerint pontosan akkor konvergens, ha az $(s_n)$ sorozat konvergens. A sorozatokra vonatkozó Cauchy-kritérium szerint $(s_n)$ pontosan akkor konvergens, ha minden $\varepsilon > 0$-hoz létezik $N \in \mathbb{N}^+$ úgy, hogy minden $m > p \ge N$-re $|s_m - s_p| < \varepsilon$. A $p = n - 1$ jelöléssel (a ($\Leftarrow$) irányban az általánosság megszorítása nélkül $n_0 \ge 2$ választható, így $N := n_0 - 1 \in \mathbb{N}^+$ és $m \ge n \ge n_0 \iff m > n - 1 \ge N$):
$$s_m - s_{n - 1} = (a_1 + \dots + a_m) - (a_1 + \dots + a_{n - 1}) = \sum_{k=n}^{m} a_k.$$
Ez pontosan a kívánt ekvivalenciát adja. $\blacksquare$

> **Tétel (a konvergencia szükséges feltétele).** Ha a $\sum_{k=1}^{\infty} a_k$ sor konvergens, akkor $\lim_{n \to \infty} a_n = 0$.

*Bizonyítás:* Alkalmazzuk a sorokra vonatkozó Cauchy-kritériumot $m = n$ választással: minden $\varepsilon > 0$-hoz van $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$-ra $|a_n| < \varepsilon$, ami éppen $a_n \to 0$. *(Alternatívan: $n \ge 2$-re $a_n = s_n - s_{n-1} \to s - s = 0$.)* $\blacksquare$

> **Tétel (a harmonikus sor divergenciája).** A $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens, sőt $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$.

*Bizonyítás (a Cauchy-kritériummal):* Megmutatjuk, hogy a Cauchy-feltétel $\varepsilon = \frac{1}{2}$ esetén nem teljesül. Tetszőleges $N \in \mathbb{N}^+$ indexre tekintsük az $n = N + 1$, $m = 2N$ szeletet (amely $N$ tagból áll, és mindegyik tagja legalább $\frac{1}{2N}$):
$$\sum_{k = N + 1}^{2N} \frac{1}{k} = \frac{1}{N + 1} + \frac{1}{N + 2} + \dots + \frac{1}{2N} \ge N \cdot \frac{1}{2N} = \frac{1}{2}.$$
Tehát semmilyen $n_0$ küszöb után sem maradnak a szeletek $\frac{1}{2}$ alatt, vagyis a sor **divergens**. Mivel minden tagja pozitív, részletösszegei monoton nőnek és nem korlátosak, így $\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$. *(Ugyanezt adja Oresme csoportosítása is: $s_{2^k} \ge 1 + \frac{k}{2} \to +\infty$.)* $\blacksquare$

---

### b) Konvexitás és folytonosság nyílt intervallumon

Jelölje $h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b)$ az $(a, f(a))$ és $(b, f(b))$ pontokon átmenő húr egyenesét (amely lineáris, így folytonos, továbbá $h_{a,b}(a) = f(a)$ és $h_{a,b}(b) = f(b)$).

> **Lemma.** Ha $f$ konvex az $I$ intervallumon, $a, b \in I$, $a < b$, akkor minden $x \in I \setminus [a, b]$ pontra
> $$f(x) \ge h_{a,b}(x).$$

*Bizonyítás (közvetlenül a konvexitás definíciójából):*
- Ha $x > b$: ekkor $a < b < x$, így $f$ konvexitása az $[a, x]$ intervallum belső $b$ pontjára:
  $$f(b) \le f(a) + \frac{f(x) - f(a)}{x - a}(b - a) \implies \frac{f(b) - f(a)}{b - a} \le \frac{f(x) - f(a)}{x - a}.$$
  A pozitív $(x - a)$-val szorozva és $f(a)$-t hozzáadva: $f(x) \ge f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = h_{a,b}(x)$.
- Ha $x < a$: ekkor $x < a < b$, így $f$ konvexitása az $[x, b]$ intervallum belső $a$ pontjára:
  $$f(a) \le f(b) + \frac{f(b) - f(x)}{b - x}(a - b) \implies f(b) - f(a) \ge \frac{f(b) - f(x)}{b - x}(b - a) \implies \frac{f(x) - f(b)}{x - b} \le \frac{f(b) - f(a)}{b - a}.$$
  A negatív $(x - b)$-vel szorozva az egyenlőtlenség megfordul: $f(x) - f(b) \ge \frac{f(b) - f(a)}{b - a}(x - b) \implies f(x) \ge h_{a,b}(x)$. $\blacksquare$

> **Tétel.** Ha $f$ konvex egy **nyílt** $I$ intervallumon, akkor $f$ folytonos $I$-n.

*Bizonyítás:* Legyen $c \in I$ tetszőleges. Mivel $I$ nyílt, léteznek olyan $a, b \in I$ pontok, amelyekre $a < c < b$.
- **Jobb oldali folytonosság $c$-ben:** Tetszőleges $x \in (c, b)$ esetén egyrészt $x \notin [a, c]$, így a lemma a $[a, c]$ húrra azt adja, hogy $h_{a,c}(x) \le f(x)$; másrészt $x \in (c, b)$, így a konvexitás definíciója a $[c, b]$ húrra azt adja, hogy $f(x) \le h_{c,b}(x)$. Összevetve:
  $$h_{a,c}(x) \le f(x) \le h_{c,b}(x) \qquad \bigl(\forall x \in (c, b)\bigr).$$
  Mivel $h_{a,c}$ és $h_{c,b}$ lineáris (folytonos) függvények, $x \to c + 0$ esetén mindkettő $h_{a,c}(c) = h_{c,b}(c) = f(c)$-hez tart. A **rendőrelv** szerint $\lim_{x \to c + 0} f(x) = f(c)$.
- **Bal oldali folytonosság $c$-ben:** Hasonlóan, minden $x \in (a, c)$ pontra (a $[c, b]$ húrra alkalmazott lemma és az $[a, c]$ húrra alkalmazott konvexitás miatt):
  $$h_{c,b}(x) \le f(x) \le h_{a,c}(x) \qquad \bigl(\forall x \in (a, c)\bigr).$$
  Innen $x \to c - 0$ határátmenettel a rendőrelv szerint $\lim_{x \to c - 0} f(x) = f(c)$.

Tehát $\lim_{x \to c} f(x) = f(c)$, vagyis $f$ folytonos minden $c \in I$ pontban. $\blacksquare$

- **Ellenpélda zárt intervallum végpontjára:**
  $$f(x) = \begin{cases} 0, & \text{ha } 0 < x < 1, \\ 1, & \text{ha } x = 0 \text{ vagy } x = 1. \end{cases}$$
  Ez a függvény konvex a $[0, 1]$ zárt intervallumon (mert minden $x \in (0, 1)$ esetén $f(x) = 0 \le h_{u,v}(x)$, hiszen $h_{u,v}(x) \ge 0$), de az $x = 0$ és $x = 1$ végpontokban **nem folytonos** ($f(0 + 0) = 0 \neq 1 = f(0)$).

---

### c) Monotonitási feltételek, állandó függvények és a második derivált próbája

> **Tétel (monotonitási feltételek és állandó függvények).** Legyen $f$ folytonos az $[a, b]$ ($a < b$) intervallumon és differenciálható a belső $(a, b)$ pontokban (általánosabban egy $I$ intervallumon folytonos és annak belső pontjaiban differenciálható). Ekkor:
> 1. $f$ monoton növekedő $[a, b]$-n $\iff f'(x) \ge 0$ minden $x \in (a, b)$-re (hasonlóan csökkenő $\iff f' \le 0$).
> 2. Ha $f'(x) > 0$ minden $x \in (a, b)$-re, akkor $f$ **szigorúan** monoton növekedő $[a, b]$-n (ha $f' < 0$, szigorúan csökkenő).
> 3. $f$ állandó $[a, b]$-n $\iff f'(x) = 0$ minden $x \in (a, b)$-re.

*Bizonyítás (a Lagrange-középértéktétellel):*
1. **($\Rightarrow$):** Ha $f$ monoton növekedő, akkor minden $c \in (a, b)$ pontban lokálisan növekedő, így a differenciahányadosok nemnegatívak, határátmenettel $f'(c) \ge 0$.
   **($\Leftarrow$):** Legyen $a \le x_1 < x_2 \le b$ tetszőleges. Az $[x_1, x_2]$ intervallumon $f$ folytonos és $(x_1, x_2)$-n differenciálható, így a **Lagrange-középértéktétel** szerint létezik olyan $c \in (x_1, x_2)$, amelyre
   $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1).$$
   Mivel $x_2 - x_1 > 0$ és $f'(c) \ge 0$, ezért $f(x_2) - f(x_1) \ge 0 \implies f(x_1) \le f(x_2)$.
2. Ha $f'(x) > 0$ minden $x \in (a, b)$-re, akkor a fenti képletben $f'(c) > 0$ és $x_2 - x_1 > 0$, így $f(x_2) - f(x_1) > 0 \implies f(x_1) < f(x_2)$, vagyis $f$ szigorúan monoton növekedő. *(A megfordítás nem igaz: $f(x) = x^3$ szigorúan nő, mégis $f'(0) = 0$.)*
3. **($\Rightarrow$):** Konstans függvény deriváltja azonosan $0$.
   **($\Leftarrow$):** Rögzítsünk egy $x_0 \in [a, b]$ pontot (általános $I$ intervallumon $x_0 \in I$). Minden $x \in [a, b] \setminus \{x_0\}$ esetén az $x_0$ és $x$ által határolt zárt intervallumon alkalmazva a Lagrange-tételt, van $c$ szigorúan $x_0$ és $x$ között, hogy $f(x) - f(x_0) = f'(c)(x - x_0) = 0 \implies f(x) = f(x_0)$ (azaz $f$ állandó). $\blacksquare$

> **Tétel (a második derivált próbája lokális szélsőértékre).** Tegyük fel, hogy $f$ differenciálható az $a$ egy környezetében, és létezik a véges $f''(a)$ második derivált.
> - Ha $f'(a) = 0$ és $f''(a) > 0$, akkor az $a$ pont $f$-nek **szigorú lokális minimumhelye**.
> - Ha $f'(a) = 0$ és $f''(a) < 0$, akkor az $a$ pont $f$-nek **szigorú lokális maximumhelye**.
> *(Ha $f''(a) = 0$, a próba nem dönt: pl. $x^3$, $x^4$, $-x^4$ a $0$-ban.)*

---

## 3. feladat

a) Bizonyítsa be, hogy az $x^7 + 8x^2 + 5x - 23 = 0$ egyenletnek legfeljebb három különböző valós gyöke van! *(3 pont)*

b) A Lagrange-középértéktétel segítségével igazolja, hogy minden $x, y \in \mathbb{R}$-re $|\operatorname{arctg} x - \operatorname{arctg} y| \le |x - y|$! *(3 pont)*

c) Bizonyítsa be, hogy minden $x \ge 0$ valós számra teljesül $x - \dfrac{x^2}{2} \le \log(1 + x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$! *(4 pont)*

**Megoldás.**

### a) Az $x^7 + 8x^2 + 5x - 23 = 0$ egyenlet gyökeinek száma

Legyen $P(x) = x^7 + 8x^2 + 5x - 23$ ($x \in \mathbb{R}$). Polinomként $P$ tetszőlegesen sokszor differenciálható $\mathbb{R}$-en; első két deriváltja:
$$P'(x) = 7x^6 + 16x + 5, \qquad P''(x) = 42x^5 + 16.$$

1. **$P''(x) = 0$ gyökeinek száma pontosan $1$:**
   $$42x^5 + 16 = 0 \iff x^5 = -\frac{8}{21}.$$
   Mivel $t \mapsto t^5$ szigorúan monoton növekvő bijekció $\mathbb{R}$-en (hiszen $(t^5)' = 5t^4 \ge 0$ és csak a $0$-ban nulla), az egyenletnek pontosan **egyetlen** valós gyöke van: $x_0 = -\sqrt[5]{\frac{8}{21}}$.
2. **$P'(x) = 0$ gyökeinek száma legfeljebb $2$:**
   Tegyük fel indirekt, hogy $P'$-nek van legalább $3$ különböző valós gyöke: $u_1 < u_2 < u_3$. A **Rolle-tétel** szerint a $(u_1, u_2)$ és a $(u_2, u_3)$ diszjunkt nyílt intervallumokban van $P''$-nek egy-egy gyöke, ami legalább $2$ különböző gyök volna $P''$-nek — ellentmondás!
3. **$P(x) = 0$ gyökeinek száma legfeljebb $3$:**
   Tegyük fel indirekt, hogy $P$-nek van legalább $4$ különböző valós gyöke: $x_1 < x_2 < x_3 < x_4$. A **Rolle-tétel** szerint az $(x_1, x_2)$, $(x_2, x_3)$ és $(x_3, x_4)$ diszjunkt nyílt intervallumokban található $P'$-nek egy-egy gyöke, tehát $P'$-nek legalább $3$ különböző gyöke lenne — ellentmondás a 2. ponttal!

Következésképpen az egyenletnek **legfeljebb $3$** különböző valós gyöke van. $\blacksquare$

---

### b) Az $|\operatorname{arctg} x - \operatorname{arctg} y| \le |x - y|$ egyenlőtlenség

- Ha $x = y$, mindkét oldal $0$, az egyenlőtlenség nyilvánvalóan fennáll.
- Ha $x \neq y$, szimmetria miatt feltehető, hogy $x < y$. Az $f(t) = \operatorname{arctg} t$ függvény mindenütt folytonos és differenciálható $\mathbb{R}$-en (különösen folytonos $[x, y]$-on és differenciálható $(x, y)$-on), deriváltja pedig $f'(t) = \frac{1}{1 + t^2}$.

A **Lagrange-féle középértéktétel** szerint létezik olyan $c \in (x, y)$, amelyre
$$\frac{\operatorname{arctg} y - \operatorname{arctg} x}{y - x} = f'(c) = \frac{1}{1 + c^2}.$$
Mivel $c^2 \ge 0$, ezért $1 + c^2 \ge 1$, így $0 < \frac{1}{1 + c^2} \le 1$. Mindkét oldal abszolút értékét véve és a pozitív $|y - x| = |x - y|$ számmal beszorozva:
$$|\operatorname{arctg} x - \operatorname{arctg} y| = \frac{1}{1 + c^2}|x - y| \le |x - y|. \qquad \blacksquare$$

---

### c) Az $x - \dfrac{x^2}{2} \le \log(1 + x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$ egyenlőtlenség ($x \ge 0$)

Mindkét egyenlőtlenséget a monotonitási kritériummal bizonyítjuk a $[0, +\infty)$ intervallumon.

1. **Bal oldali egyenlőtlenség:** Legyen
   $$f_1(x) := \log(1 + x) - x + \frac{x^2}{2} \qquad (x \ge 0).$$
   Ekkor $f_1$ folytonos $[0, +\infty)$-en, differenciálható $(0, +\infty)$-en, $f_1(0) = \log 1 - 0 + 0 = 0$, és minden $x > 0$-ra:
   $$f_1'(x) = \frac{1}{1 + x} - 1 + x = \frac{1 - (1 - x)(1 + x)}{1 + x} = \frac{1 - (1 - x^2)}{1 + x} = \frac{x^2}{1 + x} \ge 0.$$
   Ezért $f_1$ monoton növekedő a $[0, +\infty)$ intervallumon, tehát minden $x \ge 0$-ra $f_1(x) \ge f_1(0) = 0$, azaz
   $$x - \frac{x^2}{2} \le \log(1 + x).$$

2. **Jobb oldali egyenlőtlenség:** Legyen
   $$f_2(x) := x - \frac{x^2}{2} + \frac{x^3}{3} - \log(1 + x) \qquad (x \ge 0).$$
   Ekkor $f_2$ folytonos $[0, +\infty)$-en, differenciálható $(0, +\infty)$-en, $f_2(0) = 0 - \log 1 = 0$, és minden $x > 0$-ra:
   $$f_2'(x) = 1 - x + x^2 - \frac{1}{1 + x} = \frac{(1 - x + x^2)(1 + x) - 1}{1 + x} = \frac{(1 + x^3) - 1}{1 + x} = \frac{x^3}{1 + x} \ge 0.$$
   Így $f_2$ is monoton növekedő a $[0, +\infty)$ intervallumon, tehát minden $x \ge 0$-ra $f_2(x) \ge f_2(0) = 0$, azaz
   $$\log(1 + x) \le x - \frac{x^2}{2} + \frac{x^3}{3}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — középértéktételek a gyakorlatban:**
- *Rolle-tétel (3/a):* Egy intervallumon $k$-szor differenciálható $f$ esetén, ha $f^{(k)}$-nak legfeljebb $r$ különböző valós gyöke van, akkor $f$-nek legfeljebb $r + k$ lehet.
- *Lagrange-tétel (3/b–3/c):* Intervallumon a korlátos derivált ($|f'| \le L$) mindig $L$-Lipschitz-tulajdonságot ad; $[0, +\infty)$-en folytonos és $(0, +\infty)$-en differenciálható $h$-ra pedig a nemnegatív derivált ($h' \ge 0$) és $h(0) = 0$ adja, hogy $h(x) \ge 0$ minden $x \ge 0$-ra. Figyeljük meg, hogy a 3/c egyenlőtlenség a $\log(1 + x)$ Taylor-sorának konvergenciasugarán ($x = 1$) túl, **minden $x \ge 0$-ra** fennáll!
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a függvények határértékére vonatkozó átviteli elvet (Heine-féle jellemzés), majd alkalmazásával bizonyítsa az összetett függvény határértékére vonatkozó tételt (ellenpéldával megmutatva a $g(x) \neq \gamma$ feltétel szükségességét)! *(10 pont)*

b) A $\log$ függvény konkávitásából és a Jensen-egyenlőtlenségből kiindulva mondja ki és bizonyítsa a súlyozott számtani–mértani egyenlőtlenséget, a Young-egyenlőtlenséget, a Hölder-egyenlőtlenséget és a Cauchy–Bunyakovszkij-egyenlőtlenséget! *(10 pont)*

**Megoldás.**

### a) Az átviteli elv és az összetett függvény határértéke

#### 1. Az átviteli elv (Heine-féle jellemzés)

> **Tétel (átviteli elv).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy az $f$ függvény értelmezve van $\alpha$ egy $\dot{U}$ pontozott környezetében. Ekkor
> $$\lim_{x \to \alpha} f(x) = \beta \iff \text{minden } (a_n) \text{ sorozatra, amelyre } a_n \in \dot{U} \text{ és } a_n \to \alpha,\ \text{teljesül } f(a_n) \to \beta.$$

*Bizonyítás (a véges $\alpha = a \in \mathbb{R}$, $\beta = b \in \mathbb{R}$ esetre; a többi 14 eset ugyanígy megy a megfelelő környezetekkel):*

- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$, és legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}$ (tehát $a_n \neq a$) és $a_n \to a$. Legyen $\varepsilon > 0$ tetszőleges.
  A függvényhatárérték definíciója szerint van olyan $\delta > 0$, hogy minden $x \in \dot{B}(a, \delta) \cap \dot{U}$ esetén $|f(x) - b| < \varepsilon$.
  Mivel $a_n \to a$, létezik $n_0 \in \mathbb{N}$ úgy, hogy minden $n \ge n_0$-ra $|a_n - a| < \delta$. Mivel $a_n \in \dot{U}$, ezért $0 < |a_n - a| < \delta$, tehát $a_n \in \dot{B}(a, \delta) \cap \dot{U}$, és így
  $$|f(a_n) - b| < \varepsilon \qquad (\forall n \ge n_0).$$
  Következésképpen $f(a_n) \to b$.

- **($\Leftarrow$ irány, kontrapozícióval):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$ **nem** teljesül. Ekkor a definíció tagadása szerint létezik olyan $\varepsilon_0 > 0$, hogy minden $\delta > 0$-hoz található olyan $x \in \dot{B}(a, \delta) \cap \dot{U}$, amelyre $|f(x) - b| \ge \varepsilon_0$.
  Legyen $\dot{U} = \dot{B}(a, \delta_0)$. Minden $n \in \mathbb{N}^+$ esetén válasszuk $\delta_n := \min\left\{\delta_0, \frac{1}{n}\right\} > 0$-t, és vegyünk egy $a_n \in \dot{B}(a, \delta_n) \cap \dot{U}$ pontot, amelyre $|f(a_n) - b| \ge \varepsilon_0$.
  Ekkor $a_n \in \dot{U}$ és $0 < |a_n - a| < \frac{1}{n}$, tehát a rendőrelv szerint $a_n \to a$; ugyanakkor $|f(a_n) - b| \ge \varepsilon_0 > 0$ minden $n$-re, így $f(a_n) \not\to b$, tehát a feltétel nem teljesül. $\blacksquare$

#### 2. Összetett függvény határértéke és a $g(x) \neq \gamma$ feltétel szükségessége

> **Tétel (összetett függvény határértéke).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$), valamint $\gamma, \beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy:
> 1. $\displaystyle\lim_{x \to \alpha} g(x) = \gamma$;
> 2. $\alpha$ egy $\dot{U}$ pontozott környezetében $g(x) \neq \gamma$ (amely $\gamma = \pm\infty$ esetén automatikusan teljesül);
> 3. $\displaystyle\lim_{t \to \gamma} f(t) = \beta$.
>
> Ekkor létezik az $f \circ g$ összetett függvény határértéke $\alpha$-ban, és
> $$\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta.$$
> *(Megjegyzés: ha $f$-nek csak féloldali határértéke adott, pl. $\lim_{t \to c + 0} f(t) = \beta$, akkor a 2. feltétel helyett $g(x) > c$ szükséges $\alpha$ egy pontozott környezetében — általánosan az, hogy $g(x)$ beleessen $f$ értelmezési tartományának a $\gamma$-hoz tartozó $\dot{V}$ pontozott környezetébe.)*

*Bizonyítás (az átviteli elv segítségével):*
Mivel $\lim_{t \to \gamma} f(t) = \beta$, $f$ értelmezve van $\gamma$ egy $\dot{V}$ pontozott környezetében ($\gamma \in \mathbb{R}$ esetén $\dot{V} = \dot{B}(\gamma, \eta)$, $\gamma = \pm\infty$ esetén $(K, +\infty)$, ill. $(-\infty, K)$). Az 1. és 2. feltétel miatt létezik $\alpha$-nak olyan $\dot{U}_1 \subseteq \dot{U}$ pontozott környezete, amelyen minden $x \in \dot{U}_1$-re $g(x) \in \dot{V}$ (így $f(g(x))$ értelmezett $\dot{U}_1$-en és $g(x) \neq \gamma$).

Legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}_1$ és $a_n \to \alpha$, és definiáljuk a $t_n := g(a_n)$ sorozatot.
- Az 1. feltételre alkalmazva az átviteli elvet ($\Rightarrow$ irány): $t_n = g(a_n) \to \gamma$.
- Továbbá $a_n \in \dot{U}_1 \implies t_n \in \dot{V}$ (különösen $t_n \neq \gamma$).
- A 3. feltételre alkalmazva az átviteli elvet ($\Rightarrow$ irány) a $(t_n)$ sorozatra:
  $$f\bigl(g(a_n)\bigr) = f(t_n) \to \beta.$$
Mivel ez minden $a_n \in \dot{U}_1$, $a_n \to \alpha$ sorozatra igaz, az átviteli elv ($\Leftarrow$ irány) szerint $\displaystyle\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta$. $\blacksquare$

- **Ellenpélda a $g(x) \neq \gamma$ feltétel szükségességére:**
  Legyen $\alpha = 0$, $\gamma = 0$,
  $$g(x) \equiv 0 \quad (x \in \mathbb{R}) \qquad \text{és} \qquad f(t) = \begin{cases} 1, & \text{ha } t \neq 0, \\ 0, & \text{ha } t = 0 \end{cases} \quad \bigl(\text{azaz } f(t) = (\operatorname{sgn} t)^2\bigr).$$
  Ekkor $\lim_{x \to 0} g(x) = 0 = \gamma$ és $\lim_{t \to 0} f(t) = 1 = \beta$, azonban $g(x) = 0 = \gamma$ a $0$ minden pontozott környezetében, és az összetett függvény $f(g(x)) = f(0) = 0$ minden $x$-re, tehát
  $$\lim_{x \to 0} f\bigl(g(x)\bigr) = 0 \neq 1 = \beta.$$
  *(Ha $\gamma \in \mathbb{R}$ és $f$ **folytonos** $\gamma$-ban, azaz $\lim_{t \to \gamma} f(t) = f(\gamma)$, akkor a $g(x) \neq \gamma$ feltétel elhagyható.)*

---

### b) Súlyozott számtani–mértani, Young-, Hölder- és Cauchy–Bunyakovszkij-egyenlőtlenség

**Kiindulás: a $\log$ függvény konkávitása.**
A $(0, +\infty)$ intervallumon $(\log x)' = \frac{1}{x}$ és $(\log x)'' = -\frac{1}{x^2} < 0$, ezért a $\log$ függvény (szigorúan) **konkáv** a $(0, +\infty)$ intervallumon. Következésképpen a Jensen-egyenlőtlenség fordított iránnyal teljesül rá: bármely $a_1, \dots, a_n > 0$ és $p_1, \dots, p_n > 0$, $\sum_{k=1}^n p_k = 1$ esetén:
$$\log\!\left(\sum_{k=1}^{n} p_k a_k\right) \ge \sum_{k=1}^{n} p_k \log a_k.$$

#### 1. Súlyozott számtani–mértani egyenlőtlenség

> **Tétel (súlyozott számtani–mértani egyenlőtlenség).** Ha $a_1, \dots, a_n > 0$ és $p_1, \dots, p_n > 0$, $\sum_{k=1}^{n} p_k = 1$, akkor
> $$a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n} \le p_1 a_1 + p_2 a_2 + \dots + p_n a_n.$$

*Bizonyítás:* A $\log$ függvényre felírt Jensen-egyenlőtlenség jobb oldalát a logaritmus-azonosságokkal összevonjuk:
$$\log\!\left(\sum_{k=1}^{n} p_k a_k\right) \ge \sum_{k=1}^{n} p_k \log a_k = \sum_{k=1}^{n} \log\!\left(a_k^{p_k}\right) = \log\!\left(a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n}\right).$$
Mivel a $\log$ (ill. inverze, az $e^t$) szigorúan monoton növekedő, innen azonnal következik:
$$a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n} \le p_1 a_1 + p_2 a_2 + \dots + p_n a_n. \qquad \blacksquare$$

#### 2. Young-egyenlőtlenség

> **Tétel (Young-egyenlőtlenség).** Ha $a, b > 0$ (sőt $a, b \ge 0$-ra is triviálisan igaz) és $p, q > 1$ konjugált kitevők, vagyis $\dfrac{1}{p} + \dfrac{1}{q} = 1$, akkor
> $$ab \le \frac{a^p}{p} + \frac{b^q}{q}.$$

*Bizonyítás:* Alkalmazzuk a kéttagú ($n = 2$) súlyozott számtani–mértani egyenlőtlenséget az $a_1 = a^p > 0$, $a_2 = b^q > 0$ számokra a $p_1 = \frac{1}{p} > 0$, $p_2 = \frac{1}{q} > 0$ súlyokkal (amelyekre $p_1 + p_2 = \frac{1}{p} + \frac{1}{q} = 1$):
$$ab = (a^p)^{1/p} (b^q)^{1/q} \le \frac{1}{p} a^p + \frac{1}{q} b^q = \frac{a^p}{p} + \frac{b^q}{q}. \qquad \blacksquare$$
*(Ha $a = 0$ vagy $b = 0$, a bal oldal $0$, a jobb oldal $\ge 0$, így $a, b \ge 0$-ra is igaz.)*

#### 3. Hölder-egyenlőtlenség

> **Tétel (Hölder-egyenlőtlenség).** Ha $p, q > 1$, $\dfrac{1}{p} + \dfrac{1}{q} = 1$, és $a_1, \dots, a_n, b_1, \dots, b_n \in \mathbb{R}$, akkor
> $$\sum_{k=1}^{n} |a_k b_k| \le \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q}.$$

*Bizonyítás:* Jelölje
$$A := \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \ge 0, \qquad B := \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q} \ge 0.$$
- Ha $A = 0$ vagy $B = 0$, akkor minden $k$-ra $a_k = 0$ (ill. $b_k = 0$), így mindkét oldal $0$, az egyenlőtlenség teljesül.
- Ha $A > 0$ és $B > 0$, alkalmazzuk a Young-egyenlőtlenséget minden $k = 1, \dots, n$ indexre a normált $x_k = \frac{|a_k|}{A} \ge 0$ és $y_k = \frac{|b_k|}{B} \ge 0$ számokra:
  $$\frac{|a_k|}{A} \cdot \frac{|b_k|}{B} \le \frac{1}{p} \cdot \frac{|a_k|^p}{A^p} + \frac{1}{q} \cdot \frac{|b_k|^q}{B^q}.$$
  Összegezzük ezeket $k = 1$-től $n$-ig, felhasználva, hogy $A^p = \sum_{k=1}^n |a_k|^p$ és $B^q = \sum_{k=1}^n |b_k|^q$:
  $$\frac{1}{AB} \sum_{k=1}^{n} |a_k b_k| \le \frac{1}{p} \cdot \frac{\sum_{k=1}^{n} |a_k|^p}{A^p} + \frac{1}{q} \cdot \frac{\sum_{k=1}^{n} |b_k|^q}{B^q} = \frac{1}{p} \cdot 1 + \frac{1}{q} \cdot 1 = \frac{1}{p} + \frac{1}{q} = 1.$$
  Mindkét oldalt a pozitív $AB$ szorzattal megszorozva kapjuk:
  $$\sum_{k=1}^{n} |a_k b_k| \le AB = \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q}. \qquad \blacksquare$$

#### 4. Cauchy–Bunyakovszkij-egyenlőtlenség

> **Tétel (Cauchy–Bunyakovszkij-egyenlőtlenség).** Tetszőleges $a_1, \dots, a_n, b_1, \dots, b_n \in \mathbb{R}$ valós számokra:
> $$\left|\sum_{k=1}^{n} a_k b_k\right| \le \sum_{k=1}^{n} |a_k b_k| \le \sqrt{\sum_{k=1}^{n} a_k^2} \cdot \sqrt{\sum_{k=1}^{n} b_k^2}.$$

*Bizonyítás:* Ez a Hölder-egyenlőtlenség speciális esete a $p = q = 2$ választással (mivel $\frac{1}{2} + \frac{1}{2} = 1$), a háromszög-egyenlőtlenséggel ($\left|\sum a_k b_k\right| \le \sum |a_k b_k|$) kiegészítve. $\blacksquare$

::: elmelet
**Elméleti háttér — az egyenlőtlenségek logikai láncolata:**
$$(\log x)'' = -\frac{1}{x^2} < 0 \implies \text{Jensen} \implies \text{súlyozott SZM–MM} \implies \text{Young} \implies \text{Hölder} \implies \text{Cauchy–Bunyakovszkij}.$$
Minden egyes lépés szinte egyetlen soros, ha a $\log$ konkávitását és a normálási trükköt ($|a_k|/A$, $|b_k|/B$) használjuk — az utóbbi teszi láthatóvá, miért pontosan a $\frac{1}{p} + \frac{1}{q} = 1$ feltétel szerepel a Hölder-egyenlőtlenségben.
:::

# Minta vizsga 10 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #10 | Lefedett vizsgatételek: 3 (kieg.), 20, 33 (1. rész), 40 (2. rész), 43)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** páros szimmetria, kétoldali $+\infty$ határérték izolált függvényértékkel, lokális minimumhelyek, konvexitás félig zárt intervallumon, infimum vs. minimum, szuprémum, monoton sorozatok konvergenciatétele, faktoriális növekedési rendje ($4^n/n!$), mértani sor, divergens sorok összege, hatványexponenciális deriválás ($x^x$), Darboux-tétel és $\operatorname{sgn}$, nevezetes trigonometrikus határérték ($\sin(4x)/\sin(7x)$), $\log(1 + x)$ Taylor-polinomja, Weierstrass-tétel pozitív alsó korlátra zárt intervallumon.
- **Egyenlőtlenségek, $e$ irracionalitása és Darboux-tétel:** Bernoulli-egyenlőtlenség természetes és racionális kitevőre (teljes indukcióval és számtani–mértani középpel), Fourier bizonyítása az $e$ irracionalitására, a Darboux-tétel bizonyítása és az $x^2 \sin\frac{1}{x}$ példa nem folytonos deriváltra.
- **Szöveges szélsőérték-feladat:** költségminimalizálás zárt intervallumon (Weierstrass-tétel és Fermat-elv, a Fermat–Snellius-törvény analógiája).
- **Inverz folytonossága, monoton függvények szakadásai és $\log(1 + x)$ Maclaurin-sorfejtése:** szigorúan monoton, folytonos függvény inverzének folytonossága, monoton függvény féloldali határértékei és szakadási helyeinek megszámlálhatósága, valamint $\log(1 + x)$ sorfejtése $(-1, 1]$-en Lagrange- és Cauchy-féle maradéktaggal.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **C** ($5/2$) | **1/k** | **$x^x(\log x + 1)$** |
| **1/b** | **D** ($+\infty$) | **1/g** | **I** | **1/l** | **N** |
| **1/c** | **D** ($3$) | **1/h** | **A** ($0$) | **1/m** | **B** ($4/7$) |
| **1/d** | **I** | **1/i** | **B** ($2/3$) | **1/n** | **D** ($1/3$) |
| **1/e** | **E** (N.L.) | **1/j** | **N** | **1/o** | **I** |

*Részletes indoklások:*

- **1/a — I (igen).** Az $f$ függvény értelmezési tartománya szimmetrikus az origóra ($\mathbb{R}$), és a grafikon — az $x = 0$-beli $f(0) = 0$ pontot is beleértve — tengelyesen szimmetrikus az $y$-tengelyre, azaz minden $x \in \mathbb{R}$-re $f(-x) = f(x)$. Tehát $f$ páros függvény.

- **1/b — D ($+\infty$).** Az ábráról leolvasható, hogy mindkét oldalról $0$-hoz tartva a függvényértékek minden határon túl nőnek: $\lim_{x \to 0 - 0} f(x) = +\infty$ és $\lim_{x \to 0 + 0} f(x) = +\infty$. Mivel a határérték nem függ az $f(0) = 0$ pontbeli értéktől, a kétoldali határérték létezik és $+\infty$.

- **1/c — D ($3$).** A $(-2, 2)$ intervallumon pontosan **három** lokális minimumhely van:
  - $x = -1$ ($f(-1) = 1$, a $(-2, 0)$ környezetben minden $x \neq -1$-re $f(x) > 1$);
  - $x = 1$ ($f(1) = 1$, a $(0, 2)$ környezetben minden $x \neq 1$-re $f(x) > 1$);
  - **$x = 0$** ($f(0) = 0$, és minden $x \neq 0$ pontban $f(x) \ge 1 > 0 = f(0)$, tehát $x = 0$ szigorú lokális — sőt abszolút — minimumhely, annak ellenére, hogy $f$ itt nem folytonos!).

- **1/d — I (igen).** A $(0, 2]$ intervallumon a grafikon minden pontban felfelé nyíló, folytonos, konvex ív (az ábrázolt $f(x) = \frac{1}{4x^2} + \frac{x^2}{4} + \frac{1}{2}$ függvényre $f''(x) = \frac{3}{2x^4} + \frac{1}{2} > 0$ minden $x > 0$-ra), minden húrja a grafikon fölött halad. *(Fontos: a $[0, 2]$ zárt intervallumon már NEM volna konvex a $0$-beli pólus miatt, de a $0$ nincs benne a $(0, 2]$ intervallumban!)*

- **1/e — E (N.L.).** A $(0, 1)$ nyílt intervallumon $f$ szigorúan monoton csökken, $f(x) > 1$ minden $x \in (0, 1)$-re, és $\lim_{x \to 1 - 0} f(x) = 1$. Így $\inf_{x \in (0, 1)} f(x) = 1$, azonban az $1$ értéket $f$ a $(0, 1)$ intervallumon **nem veszi fel** (csak az $x = 1 \notin (0, 1)$ pontban), ezért a minimum **nem létezik**.

- **1/f — C ($\dfrac{5}{2}$).** Átalakítással ($n \in \mathbb{N}^+$):
  $$\frac{5n}{2n + 1} = \frac{5}{2} - \frac{5}{2(2n + 1)}.$$
  A sorozat szigorúan monoton növekedő, minden tagja kisebb $\frac{5}{2}$-nél, és $\lim_{n \to \infty}\frac{5n}{2n + 1} = \frac{5}{2}$, tehát a halmaz legkisebb felső korlátja (szuprémuma) $\frac{5}{2}$.

- **1/g — I (igen).** Ez pontosan a **monoton sorozatok konvergenciatétele**: minden felülről korlátos, monoton növekedő valós számsorozat konvergens, és határértéke $\sup\{a_n : n \in \mathbb{N}\}$.

- **1/h — A ($0$).** A faktoriális gyorsabban nő minden exponenciális függvénynél ($k^n \ll n!$): például $n \ge 8$ esetén minden lépésben legalább felére csökken, hiszen $\frac{a_{n+1}}{a_n} = \frac{4}{n + 1} \le \frac{4}{9} < \frac{1}{2}$, tehát $0 < \frac{4^n}{n!} \le \frac{4^8}{8!}\left(\frac{1}{2}\right)^{n-8} \to 0$. *(Az $e^4 = \sum_{n=0}^{\infty}\frac{4^n}{n!}$ sorfejtésre hivatkozni körben forgó érvelés volna: annak bizonyítása éppen a $\frac{k^n}{n!} \to 0$ határértéket használja.)*

- **1/i — B ($\dfrac{2}{3}$).** Ez egy $a_0 = 1$ kezdőtagú, $q = -\frac{1}{2}$ hányadosú mértani sor. Mivel $|q| = \frac{1}{2} < 1$, a sor konvergens, és összege:
  $$\sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^n = \frac{1}{1 - \left(-\frac{1}{2}\right)} = \frac{1}{\frac{3}{2}} = \frac{2}{3}.$$

- **1/j — N (nem).** Két divergens sor összege lehet konvergens, mert a divergáló tagok kiolthatják egymást. Ellenpélda: $a_n = 1$ és $b_n = -1$ (vagy $a_n = \frac{1}{n}$ és $b_n = -\frac{1}{n}$); mindkét sor divergens, de $a_n + b_n = 0$, így a $\sum_{n=1}^{\infty} (a_n + b_n) = \sum_{n=1}^{\infty} 0 = 0$ sor konvergens.

- **1/k — $x^x(\log x + 1)$.** Írjuk át $e$-alapú exponenciális alakra ($x > 0$, ahol $\log$ a természetes logaritmus): $x^x = e^{x \log x}$. A lánc- és a szorzatszabály alkalmazásával:
  $$\bigl(x^x\bigr)' = \bigl(e^{x \log x}\bigr)' = e^{x \log x}\left(1 \cdot \log x + x \cdot \frac{1}{x}\right) = x^x(\log x + 1).$$

- **1/l — N (nem).** A **Darboux-tétel** szerint minden intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú. Az $\operatorname{sgn}$ függvény viszont nem Darboux-tulajdonságú (például a $[-1, 1]$ intervallumon $\operatorname{sgn}(-1) = -1$ és $\operatorname{sgn}(1) = 1$, de a köztes $\frac{1}{2}$ értéket sehol nem veszi fel), így nem lehet deriváltfüggvény $\mathbb{R}$-en.

- **1/m — B ($\dfrac{4}{7}$).** A nevezetes $\lim_{u \to 0} \frac{\sin u}{u} = 1$ határértéket a számlálóra ($4x$) és a nevezőre ($7x$) is alkalmazva:
  $$\lim_{x \to 0} \frac{\sin(4x)}{\sin(7x)} = \lim_{x \to 0} \left(\frac{4}{7} \cdot \frac{\sin(4x)}{4x} \cdot \frac{7x}{\sin(7x)}\right) = \frac{4}{7} \cdot 1 \cdot 1 = \frac{4}{7}.$$

- **1/n — D ($\dfrac{1}{3}$).** Mivel $f(x) = \log(1 + x)$ esetén $f'(x) = (1 + x)^{-1}$, $f''(x) = -(1 + x)^{-2}$, $f'''(x) = 2(1 + x)^{-3}$, a $0$-beli deriváltak $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$, $f'''(0) = 2$. Így a $3$-adfokú Taylor-polinom:
  $$T_3(x) = x - \frac{x^2}{2} + \frac{2}{3!}x^3 = x - \frac{x^2}{2} + \frac{1}{3}x^3,$$
  vagyis az $x^3$ együtthatója $\frac{1}{3}$.

- **1/o — I (igen).** A **Weierstrass-tétel** szerint a korlátos, zárt $[0, 1]$ intervallumon folytonos $f$ függvény felveszi a globális minimumát valamely $x_0 \in [0, 1]$ pontban. Mivel $f(x_0) > 0$, a $c := f(x_0) > 0$ választással minden $x \in [0, 1]$ esetén $f(x) \ge c$ teljesül. *(Nyílt intervallumon ez már hamis lenne, pl. $f(x) = x$ a $(0, 1)$-en.)*

::: elmelet
**Elméleti háttér — tipikus beugró csapdák:**
- *Elszigetelt érték mint szélsőérték (1/c):* A lokális minimum definíciója nem követeli meg a folytonosságot! Ha $f(0) = 0$ és $0$ egy környezetében minden $x \neq 0$-ra $f(x) > 0$, akkor $x = 0$ szigorú lokális minimumhely.
- *Infimum vs. minimum (1/e):* Az infimum mindig létezik (alulról korlátos, nem üres halmazra), de minimum csak akkor, ha az infimum fel is vétetik a megadott tartományon.
- *Divergens sorok összege (1/j) és a Weierstrass-tétel következménye (1/o):* Két divergens sor kiolthatja egymást ($1 + (-1) = 0$); a korlátos zárt intervallumon folytonos, szigorúan pozitív függvény pedig mindig el van választva $0$-tól a felvett pozitív minimumával.
:::

---

## 2. feladat

a) Bizonyítsa be a Bernoulli-egyenlőtlenséget természetes kitevőre, továbbá a számtani–mértani közép segítségével mutassa meg a racionális kitevős $(1 + x)^r \le 1 + rx$ ($0 < r < 1$, $r \in \mathbb{Q}$, $x \ge -1$) változatot! *(5 pont)*

b) Az $e = \displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítást felhasználva bizonyítsa be (Fourier módszerével), hogy az $e$ szám irracionális! *(5 pont)*

c) Mondja ki és bizonyítsa a Darboux-tételt (minden intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú), és adjon példát olyan differenciálható függvényre, amelynek deriváltja nem folytonos! *(5 pont)*

**Megoldás.**

### a) A Bernoulli-egyenlőtlenség természetes és racionális kitevőre

> **Tétel (Bernoulli-egyenlőtlenség természetes kitevőre).** Minden $x \ge -1$ valós számra és minden $n \in \mathbb{N}^+$ esetén
> $$(1 + x)^n \ge 1 + nx.$$

*Bizonyítás (teljes indukcióval $n \in \mathbb{N}^+$-ra):*
- **Kezdőlépés ($n = 1$):** $(1 + x)^1 = 1 + 1 \cdot x$, egyenlőséggel teljesül.
- **Indukciós lépés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $(1 + x)^n \ge 1 + nx$. Mivel $x \ge -1$, ezért $1 + x \ge 0$, így ezzel szorozva az egyenlőtlenség iránya megmarad:
  $$(1 + x)^{n+1} = (1 + x)(1 + x)^n \ge (1 + x)(1 + nx) = 1 + (n + 1)x + nx^2 \ge 1 + (n + 1)x,$$
  mivel $nx^2 \ge 0$. A teljes indukció elve szerint az állítás minden $n \in \mathbb{N}^+$-ra igaz. $\blacksquare$

> **Tétel (racionális kitevős változat, $0 < r < 1$).** Ha $x \ge -1$ és $r \in \mathbb{Q}$, $0 < r < 1$, akkor
> $$(1 + x)^r \le 1 + rx$$
> (egyenlőség pontosan akkor áll, ha $x = 0$).

*Bizonyítás (a számtani–mértani közép egyenlőtlenségével):*
Írjuk fel $r$-et $r = \dfrac{p}{q}$ alakban, ahol $p, q \in \mathbb{N}^+$ és $0 < p < q$ (tehát $q - p \ge 1$).

- **1. eset ($x = -1$):** A bal oldal $(1 + (-1))^{p/q} = 0^{p/q} = 0$, a jobb oldal pedig $1 - \frac{p}{q} > 0$, így a szigorú $0 < 1 - \frac{p}{q}$ egyenlőtlenség teljesül.
- **2. eset ($x > -1$):** Ekkor $1 + x > 0$. Alkalmazzuk a számtani és a mértani közép közötti egyenlőtlenséget a következő $q$ darab pozitív valós számra ($p$ darab $(1 + x)$-re és $(q - p)$ darab $1$-esre):
  $$\underbrace{1 + x,\ 1 + x,\ \dots,\ 1 + x}_{p \text{ db}},\ \underbrace{1,\ 1,\ \dots,\ 1}_{q - p \text{ db}}.$$
  A mértani és a számtani közép közötti egyenlőtlenség szerint:
  $$\sqrt[q]{(1 + x)^p \cdot 1^{q - p}} \le \frac{p(1 + x) + (q - p) \cdot 1}{q}.$$
  A bal oldal definíció szerint éppen $(1 + x)^{p/q} = (1 + x)^r$, a jobb oldal pedig:
  $$\frac{p + px + q - p}{q} = \frac{q + px}{q} = 1 + \frac{p}{q}x = 1 + rx.$$
  Tehát valóban $(1 + x)^r \le 1 + rx$. Egyenlőség a számtani–mértani közép tételének feltétele szerint pontosan akkor áll, ha mind a $q$ szám egyenlő, vagyis $1 + x = 1 \iff x = 0$. $\blacksquare$

---

### b) Az $e$ szám irracionalitása (Fourier bizonyítása)

> **Tétel (Fourier).** Az $e$ szám irracionális, azaz $e \notin \mathbb{Q}$.

*Bizonyítás:*
1. **Először belátjuk, hogy $e$ nem egész szám ($2 < e < 3$):**
   Az $e = \sum_{k=0}^{\infty} \frac{1}{k!} = 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \dots$ sorból azonnal látszik, hogy $e > 1 + 1 = 2$. Másrészt minden $k \ge 1$ egészre $k! \ge 2^{k-1}$ (és $k \ge 3$-ra szigorúan $k! > 2^{k-1}$), ezért a mértani sor összegképletével:
   $$e = 1 + \sum_{k=1}^{\infty} \frac{1}{k!} < 1 + \sum_{k=1}^{\infty} \frac{1}{2^{k-1}} = 1 + \frac{1}{1 - \frac{1}{2}} = 3.$$
   Tehát $2 < e < 3$, így $e \notin \mathbb{Z}$.

2. **Indirekt feltevés és az $\alpha$ szám bevezetése:**
   Tegyük fel indirekt, hogy $e$ racionális, azaz $e = \dfrac{p}{q}$ alkalmas $p, q \in \mathbb{N}^+$ pozitív egészekkel. Mivel $e$ nem egész, ezért $q \ge 2$. Definiáljuk a következő számot:
   $$\alpha := q!\left(e - \sum_{k=0}^{q} \frac{1}{k!}\right).$$

3. **$\alpha$ egész szám:**
   Helyettesítsük be $e = \frac{p}{q}$-t:
   $$\alpha = q!\left(\frac{p}{q} - \sum_{k=0}^{q} \frac{1}{k!}\right) = p \cdot (q - 1)! - \sum_{k=0}^{q} \frac{q!}{k!}.$$
   Mivel minden $0 \le k \le q$ esetén $\frac{q!}{k!} = (k + 1)(k + 2)\cdots q$ egész szám (és $k = q$-ra $1$), továbbá $p(q - 1)! \in \mathbb{Z}$, ezért **$\alpha \in \mathbb{Z}$**.

4. **Másrészt $0 < \alpha < 1$:**
   Az $e = \sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítást felhasználva:
   $$\alpha = q!\left(\sum_{k=0}^{\infty} \frac{1}{k!} - \sum_{k=0}^{q} \frac{1}{k!}\right) = \sum_{k=q+1}^{\infty} \frac{q!}{k!}.$$
   - Minden tagja szigorúan pozitív, ezért **$\alpha > 0$**.
   - Minden $k \ge q + 1$ esetén:
     $$\frac{q!}{k!} = \frac{1}{(q + 1)(q + 2)\cdots\bigl(q + (k - q)\bigr)} \le \frac{1}{(q + 1)^{k - q}},$$
     ráadásul minden $k \ge q + 2$ esetén **szigorú** ($<$) az egyenlőtlenség. Összegezve és a mértani sor összegképletét alkalmazva (mivel $\frac{1}{q+1} < 1$):
     $$\alpha = \sum_{k=q+1}^{\infty} \frac{q!}{k!} < \sum_{k=q+1}^{\infty} \frac{1}{(q + 1)^{k - q}} = \sum_{m=1}^{\infty} \frac{1}{(q + 1)^m} = \frac{\frac{1}{q + 1}}{1 - \frac{1}{q + 1}} = \frac{1}{q} < 1,$$
     hiszen $q \ge 2$.

5. **Ellentmondás:** Egyszerre kaptuk, hogy $\alpha \in \mathbb{Z}$ és $0 < \alpha < 1$, ami lehetetlen (a $0$ és az $1$ között nincs egész szám). Tehát indirekt feltevésünk hamis, azaz $e$ irracionális. $\blacksquare$

---

### c) A Darboux-tétel és példa nem folytonos deriváltra

> **Definíció.** A $g : I \to \mathbb{R}$ függvény **Darboux-tulajdonságú** az $I$ intervallumon, ha bármely $a, b \in I$ ($a < b$) esetén $g$ felvesz minden $g(a)$ és $g(b)$ közötti értéket az $(a, b)$ intervallumban.

> **Tétel (Darboux-tétel).** Ha $f$ differenciálható az $[a, b]$ intervallumon (a végpontokban féloldali értelemben), akkor $f'$ felvesz minden $f'_+(a)$ és $f'_-(b)$ közötti értéket az $(a, b)$ nyílt intervallumon. Következésképpen minden $I$ intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú $I$-n.

*Bizonyítás:*
Tegyük fel, hogy $f'_+(a) < d < f'_-(b)$ (a fordított $f'_+(a) > d > f'_-(b)$ eset a $-f$ függvényre alkalmazva azonnal visszavezethető erre).

Tekintsük a következő segédfüggvényt az $[a, b]$ intervallumon:
$$g(x) := f(x) - dx \qquad (x \in [a, b]).$$
Ekkor $g$ differenciálható az $[a, b]$ intervallumon (tehát folytonos is rajta), és deriváltja $g'(x) = f'(x) - d$. A Weierstrass-tétel szerint $g$ felveszi a minimumát az $[a, b]$ korlátos zárt intervallum valamely $c \in [a, b]$ pontjában. Megmutatjuk, hogy $c$ belső pont, azaz $c \in (a, b)$:

- **Az $a$ nem minimumhely:** Mivel $g'_+(a) = f'_+(a) - d < 0$, a jobb oldali határérték előjeltartása szerint létezik olyan $\delta_1 > 0$, amelyre minden $x \in (a, a + \delta_1) \cap [a, b]$ esetén
  $$\frac{g(x) - g(a)}{x - a} < 0.$$
  Mivel $x - a > 0$, ebből $g(x) < g(a)$ következik, tehát $a$ nem lehet minimumhely.
- **A $b$ sem minimumhely:** Mivel $g'_-(b) = f'_-(b) - d > 0$, a bal oldali határérték előjeltartása szerint létezik olyan $\delta_2 > 0$, amelyre minden $x \in (b - \delta_2, b) \cap [a, b]$ esetén
  $$\frac{g(x) - g(b)}{x - b} > 0.$$
  Mivel $x - b < 0$, a szorzás megfordítja az egyenlőtlenséget: $g(x) < g(b)$, tehát $b$ sem lehet minimumhely.

Ebből következik, hogy $c \in (a, b)$ belső pont, ahol $g$-nek lokális minimuma van és $g$ differenciálható. A **Fermat-tétel** alapján $g'(c) = 0$, azaz
$$f'(c) - d = 0 \implies f'(c) = d. \qquad \blacksquare$$

**Példa differenciálható függvényre, amelynek deriváltja nem folytonos:**
Legyen
$$f(x) = \begin{cases} x^2 \sin\!\dfrac{1}{x}, & \text{ha } x \neq 0, \\ 0, & \text{ha } x = 0. \end{cases}$$

1. **Differenciálhatóság $x \neq 0$-ban:** A szorzat- és láncszabály szerint
   $$f'(x) = 2x \sin\frac{1}{x} + x^2 \cos\frac{1}{x} \cdot \left(-\frac{1}{x^2}\right) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}.$$
2. **Differenciálhatóság $x = 0$-ban:** A derivált definíciója alapján
   $$f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{x} = \lim_{x \to 0} x \sin\frac{1}{x} = 0,$$
   mivel $\left|x \sin\frac{1}{x}\right| \le |x| \to 0$ (rendőrelv). Így $f$ a teljes $\mathbb{R}$-en differenciálható.
3. **$f'$ nem folytonos $x = 0$-ban:** Ha $x \to 0$, akkor $2x\sin\frac{1}{x} \to 0$, viszont a $-\cos\frac{1}{x}$ tagnak nincs határértéke a $0$-ban, hiszen például az $x_n = \frac{1}{2n\pi} \to 0$ sorozaton $f'(x_n) = -1 \to -1$, míg az $y_n = \frac{1}{(2n + 1)\pi} \to 0$ sorozaton $f'(y_n) = 1 \to 1$. Az átviteli elv alapján $\lim_{x \to 0} f'(x)$ nem létezik, tehát $f'$ szakad a $0$ pontban (mégis Darboux-tulajdonságú!). $\blacksquare$

::: elmelet
**Elméleti háttér — miért erős a Darboux-tétel és a Fourier-trükk?**
- *Fourier bizonyítása (2/b):* A $q!$-sal való szorzás egyszerre teszi egésszé az $e$ racionális alakját és az első $q + 1$ tagot, míg a maradéksor a $\frac{1}{q+1}$ hányadosú mértani sorral könnyen $1/q$ alá becsülhető.
- *Darboux-tétel (2/c):* A tétel kizárja, hogy egy derivált függvénynek ugrásos (elsőfajú) szakadása legyen; ha egy derivált szakad (mint $2x\sin\frac{1}{x} - \cos\frac{1}{x}$ a $0$-ban), akkor csak másodfajú, oszcilláló szakadása lehet.
:::

---

## 3. feladat

Egy egyenes folyó egyik partján áll egy erőmű ($A$ pont), a folyó túlpartján, folyásirányban $10\text{ km}$-rel lejjebb pedig egy gyár ($B$ pont). A folyó szélessége mindenhol $2\text{ km}$. Elektromos kábelt kell fektetni az erőműtől a gyárig. A víz alatti kábel fektetése $5\text{ millió Ft/km}$, a szárazföldi kábel fektetése pedig $3\text{ millió Ft/km}$ költséggel jár. A folyó túlpartján az erőművel szemközti $C$ ponttól milyen távolságra ($P$ pontban) érjen partot a kábel, hogy a teljes kivitelezési költség a legkisebb legyen? Mennyi a minimális költség? *(10 pont)*

**Megoldás.**

**Válasz:** A kábelnek a $C$ ponttól folyásirányban **$x = 1{,}5\text{ km}$** távolságra kell partot érnie, ekkor a minimális teljes kivitelezési költség **$38\text{ millió Ft}$**.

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
  \node[left] at (0, 1) {\footnotesize $2$};

  % Optimális kábel útvonal A -> P -> B
  \draw[very thick, red!80!black] (0, 0) -- (1.8, 2);
  \draw[very thick, red!80!black] (1.8, 2) -- (7.6, 2);
  \node[below right, red!75!black] at (0.95, 0.92) {\footnotesize $\sqrt{4 + x^2}$};
  \node[below, red!75!black] at (4.7, 1.92) {\footnotesize $10 - x$};

  % Távolságok a túlparton
  \draw[<->, black!75] (0, 2.45) -- (1.8, 2.45) node[midway, above] {\footnotesize $x = 1{,}5\text{ km}$};
  \draw[<->, black!75] (1.8, 2.45) -- (7.6, 2.45) node[midway, above] {\footnotesize $10 - x = 8{,}5\text{ km}$};

  % Pontok
  \fill[black] (0, 0) circle (2.3pt) node[below] {\footnotesize $A$ (erőmű)};
  \fill[black] (0, 2) circle (2.3pt) node[above left] {\footnotesize $C$};
  \fill[red!80!black] (1.8, 2) circle (2.3pt) node[above] {\footnotesize $P_{\text{opt}}$};
  \fill[black] (7.6, 2) circle (2.3pt) node[above right] {\footnotesize $B$ (gyár)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Levezetés:*

1. **A célfüggvény és értelmezési tartományának felállítása:**
   Jelölje $x$ a $C$ és $P$ pontok távolságát kilométerben, a $C \to B$ irányban mérve. Nyilván elég az $x \in [0, 10]$ zárt intervallumot vizsgálni (ha $x < 0$ lenne, akkor mind a vízi, mind a szárazföldi szakasz hosszabb lenne, mint $x = 0$ esetén; ha $x > 10$ lenne, akkor a vízi szakasz is hosszabb volna $x = 10$-hez képest, és még vissza is kellene menni a parton).
   - Az $ACP$ derékszögű háromszögből a Pitagorasz-tétel szerint a víz alatti szakasz hossza:
     $$|AP| = \sqrt{2^2 + x^2} = \sqrt{4 + x^2}\text{ km}.$$
   - A szárazföldi szakasz hossza:
     $$|PB| = 10 - x\text{ km}.$$
   A teljes kivitelezési költség (millió forintban):
   $$K(x) = 5\sqrt{4 + x^2} + 3(10 - x) = 5(4 + x^2)^{1/2} + 30 - 3x \qquad \bigl(x \in [0, 10]\bigr).$$

2. **A stacionárius pont meghatározása:**
   A $K$ függvény folytonos a $[0, 10]$ korlátos zárt intervallumon, és differenciálható a $(0, 10)$ nyílt intervallumon. A láncszabállyal:
   $$K'(x) = 5 \cdot \frac{1}{2}(4 + x^2)^{-1/2} \cdot 2x - 3 = \frac{5x}{\sqrt{4 + x^2}} - 3.$$
   Keressük a $K'(x) = 0$ egyenlet megoldásait $(0, 10)$-ben:
   $$\frac{5x}{\sqrt{4 + x^2}} = 3 \iff 5x = 3\sqrt{4 + x^2}.$$
   Mivel $x > 0$ esetén mindkét oldal pozitív, a négyzetre emelés ekvivalens átalakítás:
   $$25x^2 = 9(4 + x^2) \iff 25x^2 = 36 + 9x^2 \iff 16x^2 = 36 \iff x^2 = \frac{9}{4} \iff x = \frac{3}{2} = 1{,}5.$$
   Mivel $1{,}5 \in (0, 10)$, ez az egyetlen belső stacionárius pont.

3. **Globális minimum igazolása és a minimális költség kiszámítása:**
   A Weierstrass- és Fermat-tétel szerint a $[0, 10]$ zárt intervallumon a globális minimum a belső stacionárius pontban vagy a végpontok egyikében lép fel. Hasonlítsuk össze a függvényértékeket:
   - $K(0) = 5\sqrt{4} + 3 \cdot 10 = 10 + 30 = 40\text{ millió Ft}$;
   - $K(1{,}5) = 5\sqrt{4 + 2{,}25} + 3(10 - 1{,}5) = 5\sqrt{6{,}25} + 3 \cdot 8{,}5 = 5 \cdot 2{,}5 + 25{,}5 = 12{,}5 + 25{,}5 = \mathbf{38\text{ millió Ft}}$;
   - $K(10) = 5\sqrt{4 + 100} + 0 = 5\sqrt{104} \approx 50{,}99\text{ millió Ft}$.

   *(Második deriválttal is ellenőrizhető: $K''(x) = \frac{20}{(4 + x^2)^{3/2}} > 0$ minden $x \in [0, 10]$-re, így $K$ szigorúan konvex, és $x = 1{,}5$ az egyetlen abszolút minimumhely.)*

   Tehát a legkisebb költség **$38\text{ millió Ft}$**, amelyet $x = 1{,}5\text{ km}$ partot érési távolság mellett érünk el.

::: elmelet
**Elméleti háttér — a Fermat–Snellius-elv (fénytörési analógia).**
A $K'(x) = 0$ egyenletből $\frac{x}{\sqrt{4 + x^2}} = \frac{3}{5}$ adódik. Ha $\vartheta$ a kábel és a partra merőleges $AC$ egyenes bezárt szöge, akkor $\sin\vartheta = \frac{3}{5} = \frac{c_{\text{szárazföld}}}{c_{\text{víz}}}$: a költségminimalizálás pontosan a fénytörés Snellius–Descartes-törvényének felel meg! Érdemes megfigyelni, hogy az optimális $x = 1{,}5\text{ km}$ érték nem függ a gyár $10\text{ km}$-es távolságától, amíg ez a távolság legalább $1{,}5\text{ km}$.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a korlátos zárt intervallumon szigorúan monoton és folytonos függvény inverzének folytonosságára vonatkozó tételt! Bizonyítsa be továbbá, hogy egy nyílt intervallumon monoton függvénynek minden belső pontban léteznek véges féloldali határértékei, és legfeljebb megszámlálhatóan sok szakadási helye van! *(10 pont)*

b) Bizonyítsa be, hogy minden $x \in (-1, 1]$ esetén
$$\log(1 + x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k}$$
(a $[0, 1]$ intervallumon Lagrange-, a $(-1, 0)$ intervallumon Cauchy-féle maradéktaggal), és adja meg a sor összegét $x = 1$ esetén! *(10 pont)*

**Megoldás.**

### a) Az inverz függvény folytonossága és monoton függvények szakadásai

#### 1. Az inverz függvény folytonossága

> **Tétel (az inverz függvény folytonossága).** Ha $f : [a, b] \to \mathbb{R}$ szigorúan monoton növekedő és folytonos az $[a, b]$ ($a < b$) korlátos zárt intervallumon, akkor:
> 1. $R(f) = [f(a), f(b)]$;
> 2. $f$ invertálható, azaz létezik $f^{-1} : [f(a), f(b)] \to [a, b]$;
> 3. $f^{-1}$ szigorúan monoton növekedő a $[f(a), f(b)]$ intervallumon;
> 4. $f^{-1}$ folytonos a $[f(a), f(b)]$ intervallumon.
>
> *(Szigorúan monoton csökkenő $f$ esetén $R(f) = [f(b), f(a)]$, és $f^{-1}$ szigorúan monoton csökkenő és folytonos.)*

*Bizonyítás:*
1. **Értékkészlet:** Mivel $f$ monoton növekedő $[a, b]$-n, $\min_{[a, b]} f = f(a)$ és $\max_{[a, b]} f = f(b)$. Mivel $f \in C[a, b]$, a Bolzano–Darboux-tétel alapján $f$ felvesz minden $f(a)$ és $f(b)$ közötti értéket, és más értéket nem vehet fel, tehát $R(f) = [f(a), f(b)]$.
2. **Invertálhatóság:** A szigorú monotonitásból azonnal következik az injektivitás (ha $x_1 < x_2$, akkor $f(x_1) < f(x_2)$, így $f(x_1) \neq f(x_2)$). Az 1. pont szerint $f$ szürjektív az $[f(a), f(b)]$ halmazra, tehát bijektív, és létezik $f^{-1} : [f(a), f(b)] \to [a, b]$.
3. **$f^{-1}$ szigorú monotonitása:** Legyen $y_1, y_2 \in [f(a), f(b)]$, $y_1 < y_2$, és legyen $x_1 = f^{-1}(y_1)$, $x_2 = f^{-1}(y_2)$. Ha $x_1 \ge x_2$ volna, akkor $f$ monoton növekedése miatt $y_1 = f(x_1) \ge f(x_2) = y_2$ következne, ami ellentmond az $y_1 < y_2$ feltevésnek. Tehát $x_1 < x_2$, vagyis $f^{-1}(y_1) < f^{-1}(y_2)$.
4. **$f^{-1}$ folytonossága:**
   - *Belső pontban:* Legyen $y_0 \in \bigl(f(a), f(b)\bigr)$, és $x_0 = f^{-1}(y_0) \in (a, b)$. Legyen $\varepsilon > 0$ tetszőleges; feltehetjük, hogy $\varepsilon$ elég kicsi ahhoz, hogy $a < x_0 - \varepsilon$ és $x_0 + \varepsilon < b$ teljesüljön (mert ha egy kisebb $\varepsilon_1 \le \varepsilon$ számra teljesül az $|f^{-1}(y) - x_0| < \varepsilon_1$ becslés, akkor $\varepsilon$-ra is igaz). Mivel $f$ szigorúan monoton növekedő:
     $$f(x_0 - \varepsilon) < f(x_0) = y_0 < f(x_0 + \varepsilon).$$
     Válasszuk a következő pozitív számot:
     $$\delta := \min\bigl\{f(x_0 + \varepsilon) - y_0,\ y_0 - f(x_0 - \varepsilon)\bigr\} > 0.$$
     Ha $y \in [f(a), f(b)]$ és $|y - y_0| < \delta$, akkor
     $$f(x_0 - \varepsilon) \le y_0 - \delta < y < y_0 + \delta \le f(x_0 + \varepsilon).$$
     Alkalmazva a szigorúan monoton növekedő $f^{-1}$ függvényt az egyenlőtlenség-láncra:
     $$x_0 - \varepsilon < f^{-1}(y) < x_0 + \varepsilon \implies \bigl|f^{-1}(y) - f^{-1}(y_0)\bigr| < \varepsilon.$$
     Tehát $f^{-1}$ folytonos $y_0$-ban.
   - *Végpontokban:* Például $y_0 = f(a)$ (azaz $x_0 = a$) esetén tetszőleges $\varepsilon > 0$-ra (a fentiekhez hasonlóan feltehető, hogy $\varepsilon < b - a$) válasszuk $\delta := f(a + \varepsilon) - f(a) > 0$-t. Ha $y \in [f(a), f(a) + \delta)$, akkor $f(a) \le y < f(a + \varepsilon)$, amiből $a \le f^{-1}(y) < a + \varepsilon$, tehát $f^{-1}$ jobbról folytonos $f(a)$-ban. A $y_0 = f(b)$ bal oldali folytonossága ugyanígy igazolható $\delta := f(b) - f(b - \varepsilon) > 0$ választással. $\blacksquare$

---

#### 2. Monoton függvények féloldali határértékei és szakadási helyei

> **Tétel (monoton függvény féloldali határértékei).** Ha $f$ monoton a $(c, d)$ nyílt intervallumon, akkor minden $a \in (c, d)$ belső pontban léteznek véges féloldali határértékei. Monoton növekedő $f$ esetén:
> $$f(a - 0) = \sup_{x \in (c, a)} f(x) \le f(a) \le \inf_{x \in (a, d)} f(x) = f(a + 0).$$

*Bizonyítás (monoton növekedő eset; a csökkenő eset $-f$-re visszavezethető):*
- *Bal oldali határérték:* Tekintsük a $H_- = \{f(x) : c < x < a\}$ halmazt. Mivel $c < a$, $H_-$ nem üres, és a monoton növekedés miatt $f(a)$ felső korlátja $H_-$-nak. A teljességi axióma szerint létezik a véges
  $$L_- := \sup H_- \le f(a).$$
  Legyen $\varepsilon > 0$ tetszőleges. A szuprémum $\varepsilon$-os jellemzése szerint létezik olyan $x_1 \in (c, a)$, amelyre $L_- - \varepsilon < f(x_1) \le L_-$. Legyen $\delta := a - x_1 > 0$. Minden $x \in (a - \delta, a) = (x_1, a)$ esetén a monotonitás és a szuprémum tulajdonsága miatt
  $$L_- - \varepsilon < f(x_1) \le f(x) \le L_- < L_- + \varepsilon \implies |f(x) - L_-| < \varepsilon.$$
  Így $\lim_{x \to a - 0} f(x) = L_- = \sup_{x \in (c, a)} f(x)$.
- *Jobb oldali határérték:* Ugyanígy a $H_+ = \{f(x) : a < x < d\}$ halmaz nem üres és alulról korlátos $f(a)$-val, tehát létezik a véges $L_+ := \inf H_+ \ge f(a)$. Adott $\varepsilon > 0$-hoz van $x_2 \in (a, d)$, hogy $L_+ \le f(x_2) < L_+ + \varepsilon$; ekkor $\delta := x_2 - a > 0$ választással minden $x \in (a, a + \delta)$-ra $L_+ \le f(x) \le f(x_2) < L_+ + \varepsilon$, azaz $\lim_{x \to a + 0} f(x) = L_+$. $\blacksquare$

> **Tétel (monoton függvény szakadási helyeinek megszámlálhatósága).** Egy $(c, d)$ nyílt intervallumon monoton $f$ függvénynek legfeljebb megszámlálhatóan sok szakadási helye van $(c, d)$-ben.

*Bizonyítás (monoton növekedő eset):*
Jelölje $S \subset (c, d)$ az $f$ szakadási helyeinek halmazát. Ha $a \in S$, akkor az előző tétel szerint $f(a - 0) \le f(a) \le f(a + 0)$, és mivel $f$ nem folytonos $a$-ban, ezek nem lehetnek mind egyenlők, tehát
$$f(a - 0) < f(a + 0).$$
Így a $J_a := \bigl(f(a - 0),\, f(a + 0)\bigr)$ nyílt intervallum nem üres. A racionális számok sűrűsége miatt minden $a \in S$ pontra választhatunk egy-egy $r(a) \in J_a \cap \mathbb{Q}$ racionális számot.

Megmutatjuk, hogy az $r : S \to \mathbb{Q}$ leképezés **injektív**. Legyenek $a, a' \in S$ és $a < a'$. Válasszunk egy tetszőleges $x \in (a, a')$ pontot. Az előző tétel definíciója (infimum, ill. szuprémum) miatt:
$$f(a + 0) = \inf_{t \in (a, d)} f(t) \le f(x) \le \sup_{t \in (c, a')} f(t) = f(a' - 0).$$
Ebből következik, hogy a két nyílt intervallum diszjunkt ($J_a \cap J_{a'} = \emptyset$), tehát
$$r(a) < f(a + 0) \le f(a' - 0) < r(a') \implies r(a) \neq r(a').$$
Mivel $r : S \to \mathbb{Q}$ injektív leképezés a megszámlálható $\mathbb{Q}$ halmazba, $S$ a $\mathbb{Q}$ egy részhalmazával áll bijekcióban, így $S$ legfeljebb megszámlálható. $\blacksquare$

---

### b) A $\log(1 + x)$ függvény Maclaurin-sorfejtése a $(-1, 1]$ intervallumon

> **Tétel.** Minden $x \in (-1, 1]$ esetén teljesül:
> $$\log(1 + x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k} = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$$

*Bizonyítás:*

1. **Magasabb rendű deriváltak és a Taylor-polinom:**
   Legyen $f(x) = \log(1 + x)$ ($x > -1$). A függvény végtelenszer differenciálható $(-1, +\infty)$-en:
   $$\begin{aligned}
   f(x) &= \log(1 + x), & f(0) &= 0, \\
   f'(x) &= (1 + x)^{-1}, & f'(0) &= 1, \\
   f''(x) &= -(1 + x)^{-2}, & f''(0) &= -1, \\
   f'''(x) &= 2!(1 + x)^{-3}, & f'''(0) &= 2!.
   \end{aligned}$$
   Teljes indukcióval minden $k \ge 1$ egészre:
   $$f^{(k)}(x) = (-1)^{k-1}(k - 1)!\,(1 + x)^{-k}, \qquad f^{(k)}(0) = (-1)^{k-1}(k - 1)!.$$
   *(Indukciós lépés: deriválva $(-1)^{k-1}(k-1)!\cdot(-k)(1+x)^{-(k+1)} = (-1)^k k!(1+x)^{-(k+1)}$.)*

   Így az $a = 0$ pont körüli $n$-edfokú Taylor-polinom ($n \ge 1$):
   $$T_n(x) = f(0) + \sum_{k=1}^{n} \frac{f^{(k)}(0)}{k!} x^k = \sum_{k=1}^{n} \frac{(-1)^{k-1}(k - 1)!}{k!} x^k = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k}.$$
   A sorfejtés igazolásához azt kell megmutatnunk, hogy az $R_n(x) = f(x) - T_n(x)$ maradéktag minden $x \in (-1, 1]$ esetén $0$-hoz tart, ha $n \to \infty$.

2. **1. eset: $x \in [0, 1]$ (Lagrange-féle maradéktaggal):**
   Ha $x = 0$, akkor $R_n(0) = 0 \to 0$. Ha $x \in (0, 1]$, akkor a Lagrange-maradéktagos Taylor-formula szerint létezik olyan $c_n = \theta_n x$ ($\theta_n \in (0, 1)$), amelyre:
   $$R_n(x) = \frac{f^{(n+1)}(\theta_n x)}{(n + 1)!} x^{n+1} = \frac{(-1)^n n!\,(1 + \theta_n x)^{-(n+1)}}{(n + 1)!} x^{n+1} = \frac{(-1)^n}{n + 1}\left(\frac{x}{1 + \theta_n x}\right)^{n+1}.$$
   Mivel $0 < x \le 1$ és $\theta_n > 0$, teljesül $0 < x \le 1 < 1 + \theta_n x$, tehát $0 < \dfrac{x}{1 + \theta_n x} < 1$. Innen:
   $$0 \le |R_n(x)| = \frac{1}{n + 1}\left(\frac{x}{1 + \theta_n x}\right)^{n+1} \le \frac{1}{n + 1}.$$
   Mivel $\lim_{n \to \infty} \frac{1}{n + 1} = 0$, a rendőrelv alapján $\lim_{n \to \infty} R_n(x) = 0$.

3. **2. eset: $x \in (-1, 0)$ (Cauchy-féle maradéktaggal):**
   *(Megjegyzés: itt a Lagrange-maradéktag $\theta_n$-től független becslése, $\left|\frac{x}{1 + \theta_n x}\right| < \frac{|x|}{1 - |x|}$, csak $|x| \le \frac{1}{2}$ esetén marad $\le 1$, ezért a $(-1, -1/2)$ nyílt tartományon nem ad konvergenciát — míg $x = -\frac{1}{2}$ esetén még igen, mert $\frac{1}{n+1} \to 0$.)*

   Alkalmazzuk a Cauchy-féle maradéktagot ($a = 0$): létezik olyan $d_n = \theta_n x \in (x, 0)$ (ahol $\theta_n \in (0, 1)$), amelyre:
   $$\begin{aligned}
   R_n(x) &= \frac{f^{(n+1)}(d_n)}{n!}(x - d_n)^n (x - 0) \\
          &= \frac{(-1)^n n!\,(1 + \theta_n x)^{-(n+1)}}{n!} (1 - \theta_n)^n x^{n+1} \\
          &= (-1)^n \frac{x}{1 + \theta_n x}\left(\frac{x(1 - \theta_n)}{1 + \theta_n x}\right)^n.
   \end{aligned}$$
   Mivel $x \in (-1, 0)$, írjuk $|x| = -x \in (0, 1)$. Mivel $0 < \theta_n < 1$ és $0 < |x| < 1$:
   - $1 + \theta_n x = 1 - \theta_n |x| > 1 - |x| = 1 + x > 0$;
   - $\theta_n |x| < \theta_n \implies 1 - \theta_n < 1 - \theta_n |x| \implies 0 < \dfrac{1 - \theta_n}{1 - \theta_n |x|} < 1$.

   Ezeket felhasználva $\theta_n$-től független felső becslést kapunk:
   $$|R_n(x)| = \frac{|x|}{1 - \theta_n |x|} \cdot |x|^n \left(\frac{1 - \theta_n}{1 - \theta_n |x|}\right)^n \le \frac{|x|}{1 + x} \cdot |x|^n.$$
   Mivel $0 < |x| < 1$, ezért $\lim_{n \to \infty} |x|^n = 0$, így a rendőrelv szerint $\lim_{n \to \infty} R_n(x) = 0$.

4. **Összegzés és az $x = 1$ speciális eset:**
   Mindkét esetben $R_n(x) \to 0$, tehát minden $x \in (-1, 1]$-re
   $$\log(1 + x) = \lim_{n \to \infty} T_n(x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k}.$$
   Az **$x = 1$** helyettesítéssel megkapjuk a váltakozó előjelű harmonikus sor pontos összegét:
   $$\sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{k} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots = \mathbf{\log 2}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az inverz folytonossága és a két maradéktag szerepe:**
- *Monoton függvények szakadásai (4/a):* A bizonyítás a racionális számok sűrűségét és megszámlálhatóságát ötvözi: minden ugrás egy-egy diszjunkt nyílt intervallumot „foglal le” az értéktengelyen, és minden ilyenbe jut külön racionális szám.
- *Lagrange vs. Cauchy maradéktag (4/b):* A $\log(1 + x)$ példája klasszikus illusztrációja annak, hogy a Cauchy-féle maradéktagban megjelenő $(1 - \theta_n)^n$ tényező ellensúlyozza a nevező $(1 - \theta_n |x|)^n$ csökkenését a $-1$-hez közeli pontokban, így a teljes $(-1, 1]$ konvergencia-intervallumon célhoz ér.
:::

# Minta vizsga 11 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #11 | Lefedett vizsgatételek: 17 (2. rész), 26 (2. rész), 34/39 (kieg.), 40 (1. rész), 41)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** féloldali határérték, szuprémum vs. maximum, kompozíció határértéke ($[f(x)]$), lokális minimum szakadási helyen, töréspont és differenciálhatóság, $e^3$-hoz tartó sorozat, hiperbolikus tangens határértéke és hiperbolikus koszinusz deriválása, folytonos gyengén konvex függvény konvexitása, $x^{1/x}$ határértéke, korlátos sorozat vs. Cauchy-sorozat, trigonometrikus sorozat $\liminf$-je, ferde aszimptota, sehol sem folytonos Darboux-függvény, Newton-féle lehűlés határértéke.
- **Határérték-tulajdonságok, hiperbolikus függvények és elemi differenciálegyenletek:** a függvényhatárérték egyértelműsége, lokális korlátossága, előjeltartása és a rendőrelv; $\operatorname{sh}, \operatorname{ch}, \operatorname{th}, \operatorname{cth}$ és $\operatorname{arsh}$ képlete, deriváltja; $f''' \equiv 0$ összes megoldása és a Newton-féle lehűlési differenciálegyenlet megoldásának egyértelműsége.
- **Teljes függvényvizsgálat:** a $\frac{x^2}{x - 1}$ racionális törtfüggvény vizsgálata (pólus, ferde aszimptota polinomosztással, első és második derivált, értékkészlet, összefoglaló táblázat és vázlat).
- **Az $e$ szám sor-előállítása, kamatos kamat és minden intervallumon minden értéket felvevő függvény:** $e = \sum_{k=0}^{\infty}\frac{1}{k!}$ közvetlen bizonyítása a binomiális tétellel, $\lim_{n\to\infty}(1 + \frac{x}{n})^n = e^x$ és a folytonos kamatozás modellje, valamint a bináris jegyátlagok $\limsup$-jával konstruált, minden részintervallumon szürjektív függvény.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($1{,}5$) | **1/f** | **D** ($e^3$) | **1/k** | **N** |
| **1/b** | **E** (N.L.) | **1/g** | **D** ($1$) | **1/l** | **A** ($-1$) |
| **1/c** | **C** ($1$) | **1/h** | **$3\operatorname{sh}(3x)$** | **1/m** | **C** ($y = x + 2$) |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **I** |
| **1/e** | **N** | **1/j** | **B** ($1$) | **1/o** | **B** ($20$) |

*Részletes indoklások:*

- **1/a — C ($1{,}5$).** Az ábrán $x$-szel jobbról tartva $1$-hez ($x \to 1 + 0$) az $(1, 2]$-n haladó egyenes szakasz az $(1;\, 1{,}5)$ üres karikába érkezik. Tehát $\lim_{x \to 1 + 0} f(x) = 1{,}5$.

- **1/b — E (N.L.).** A $[-2, 3]$ intervallumon minden $x$-re $0 \le f(x) < 2$, ugyanakkor $\lim_{x \to 1 - 0} f(x) = 2$. Így az értékkészlet $R(f) = [0, 2)$ nem zárt: $\sup_{[-2, 3]} f = 2$, de a $2$ értéket a függvény sehol sem veszi fel (az $(1, 2)$ pontban üres karika van, és $f(1) = 0{,}5$), tehát a maximum **nem létezik**.

- **1/c — C ($1$).** Az $x = 1$ pont egy elég kis pontozott környezetében, például a $(0, 2) \setminus \{1\}$ halmazon:
  - ha $x \in (0, 1)$, akkor $1{,}5 < f(x) < 2$, így $g(f(x)) = [f(x)] = 1$;
  - ha $x \in (1, 2)$, akkor $1 < f(x) < 1{,}5$, így itt is $g(f(x)) = [f(x)] = 1$.
  Tehát $g(f(x)) \equiv 1$ a $(0, 2) \setminus \{1\}$ pontozott környezeten, függetlenül attól, hogy $\lim_{x \to 1} f(x)$ nem létezik és $[f(1)] = [0{,}5] = 0$. Ezért $\lim_{x \to 1} g(f(x)) = 1$.

- **1/d — I (igen).** Az $x = 1$ pont $(0, 2)$ nyílt környezetében minden $x \neq 1$ esetén $f(x) > 1 > 0{,}5 = f(1)$. Tehát a definíció szerint $x = 1$ szigorú lokális minimumhelye az $f$ függvénynek (a szakadás ellenére!).

- **1/e — N (nem).** Az $x = -1$ pontban a grafikonnak éles töréspontja van: balról a $-1$ meredekségű egyenes érkezik ($f'_-(-1) = -1$), jobbról viszont pozitív meredekséggel indul a parabola ($f'_+(-1) = 2$). Mivel a két féloldali derivált nem egyenlő, $f$ nem differenciálható az $x = -1$ pontban.

- **1/f — D ($e^3$).** Alakítsuk át a törtsorozatot ($n \ge 2$): $\frac{n + 2}{n - 1} = 1 + \frac{3}{n - 1}$. A $k = n - 1 \to \infty$ jelöléssel és a $\lim_{k \to \infty}\left(1 + \frac{b}{k}\right)^k = e^b$ nevezetes határértékkel:
  $$\lim_{n \to \infty}\left(\frac{n + 2}{n - 1}\right)^n = \lim_{k \to \infty}\left(1 + \frac{3}{k}\right)^{k + 1} = \lim_{k \to \infty}\left(1 + \frac{3}{k}\right)^k \cdot \left(1 + \frac{3}{k}\right) = e^3 \cdot 1 = e^3.$$

- **1/g — D ($1$).** A $\operatorname{th} x$ exponenciális definíciójával, a számlálót és a nevezőt $e^x$-szel elosztva:
  $$\lim_{x \to +\infty} \operatorname{th} x = \lim_{x \to +\infty} \frac{e^x - e^{-x}}{e^x + e^{-x}} = \lim_{x \to +\infty} \frac{1 - e^{-2x}}{1 + e^{-2x}} = \frac{1 - 0}{1 + 0} = 1.$$

- **1/h — $3\operatorname{sh}(3x)$.** Mivel $(\operatorname{ch} u)' = \operatorname{sh} u$ (nincs mínusz előjel!), a láncszabállyal:
  $$\bigl(\operatorname{ch}(3x)\bigr)' = \operatorname{sh}(3x) \cdot (3x)' = 3\operatorname{sh}(3x).$$

- **1/i — I (igen).** Folytonos függvény esetén a gyenge konvexitás ekvivalens a konvexitással: teljes indukcióval először minden $p = \frac{k}{2^m}$ diadikus racionális súlyra igazolható a Jensen-egyenlőtlenség, majd a diadikus számok sűrűségével és $f$ folytonosságával tetszőleges $\lambda \in (0, 1)$-re is átöröklődik.

- **1/j — B ($1$).** Írjuk át $e$-alapú exponenciális alakra ($x > 0$): $x^{1/x} = e^{\frac{\log x}{x}}$. Mivel a L'Hospital-szabállyal (vagy a növekedési hierarchiával) $\lim_{x \to +\infty} \frac{\log x}{x} = 0$, az exponenciális függvény folytonossága miatt:
  $$\lim_{x \to +\infty} x^{1/x} = e^0 = 1.$$

- **1/k — N (nem).** A korlátosság szükséges, de nem elégséges feltétele a Cauchy-tulajdonságnak ($\mathbb{R}$-ben a Cauchy-sorozatok pontosan a konvergens sorozatok). Klasszikus ellenpélda az $a_n = (-1)^n$ sorozat, amely korlátos ($|a_n| \le 1$), de $|a_{n+1} - a_n| = 2$ minden $n$-re, így nem Cauchy-sorozat.

- **1/l — A ($-1$).** A $\cos\!\left(\frac{n\pi}{2}\right)$ sorozat tagjai $4$-periodikusan ismétlődnek: $0, -1, 0, 1, 0, -1, 0, 1, \dots$ Így a sorozat sűrűsödési értékei pontosan $\{-1, 0, 1\}$, ezek legkisebbike $\liminf_{n \to \infty} \cos\!\left(\frac{n\pi}{2}\right) = -1$.

- **1/m — C ($y = x + 2$).** Polinomosztással (mivel $x^2 + 3 = (x - 2)(x + 2) + 7$):
  $$f(x) = \frac{x^2 + 3}{x - 2} = x + 2 + \frac{7}{x - 2}.$$
  Mivel $\lim_{x \to \pm\infty} \frac{7}{x - 2} = 0$, az **$y = x + 2$** egyenes ferde aszimptota mindkét irányban.

- **1/n — I (igen).** A 41. tétel (lásd jelen feladatsor 4/b feladatát!) éppen egy olyan $f : [0, 1] \to \mathbb{R}$ függvényt konstruál, amely minden nem elfajuló részintervallumon minden valós értéket felvesz, így Darboux-tulajdonságú, de sehol sem folytonos.

- **1/o — B ($20$).** A $T'(t) = -2(T(t) - 20)$, $T(0) = 100$ kezdetiérték-probléma egyetlen megoldása $T(t) = 20 + 80 e^{-2t}$, amelyre $t \to +\infty$ esetén $e^{-2t} \to 0$, tehát $\lim_{t \to +\infty} T(t) = 20$ (a környezeti hőmérséklet).

::: elmelet
**Elméleti háttér — miért nem létezik maximum a $[-2, 3]$ intervallumon (1/b)?**
A Weierstrass-tétel a korlátos zárt intervallumon való **folytonosságot** követeli meg: az ábrán látható $f$ függvény a $[-2, 3]$ zárt intervallumon korlátos ugyan, de az $x = 1$ helyen szakad, így nem kell felvennie a szuprémumát. Az 1/c kérdés pedig ismét mutatja, hogy az egészrész-függvénnyel való kompozíció eltüntetheti a belső függvény ugrását, ha a belső függvény értékei egy pontozott környezetben ugyanabba a $[k, k + 1)$ intervallumba esnek (itt a $(0, 2) \setminus \{1\}$ pontozott környezeten $1 < f(x) < 2$, még úgy is, hogy a bal oldali határérték éppen a $2$ jobb végpont, hiszen $f(x)$ alulról tart $2$-höz).
:::

---

## 2. feladat

a) Mondja ki és bizonyítsa a függvényhatárérték egyértelműségét, lokális korlátosságát, előjeltartását és a függvényekre vonatkozó rendőrelvet! *(5 pont)*

b) Definiálja a $\operatorname{sh} x$, $\operatorname{ch} x$, $\operatorname{th} x$ és $\operatorname{cth} x$ hiperbolikus függvényeket, bizonyítsa a $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ és az $\operatorname{sh}(x + y)$ addíciós azonosságot, valamint vezesse le az $\operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right)$ képletet és deriváltját! *(5 pont)*

c) Határozza meg és bizonyítsa az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldását! Oldja meg a Newton-féle lehűlési törvény $T'(t) = -k\bigl(T(t) - T_0\bigr)$ differenciálegyenletét ($T(0) = T_{\text{kezdő}}$ kezdeti feltétellel), igazolva a megoldás egyértelműségét! *(5 pont)*

**Megoldás.**

### a) A függvényhatárérték alaptulajdonságai

Az alábbi négy tételt a véges $\alpha = a \in \mathbb{R}$, véges határértékű esetre mondjuk ki és bizonyítjuk közvetlenül az $\varepsilon$–$\delta$ definícióból (megjegyezve, hogy a bővített $\alpha \in \{a - 0, a, a + 0, -\infty, +\infty\}$ esetek pontosan ugyanígy adódnak a megfelelő pontozott környezetekkel, illetve az átviteli elvvel a sorozatok megfelelő tételeiből is azonnal következnek). Tegyük fel, hogy a szereplő függvények értelmezve vannak $a$ egy $\dot{U} = \dot{B}(a, \delta_0)$ pontozott környezetében.

1. **A határérték egyértelműsége:**
   > **Tétel.** Ha $\displaystyle\lim_{x \to a} f(x) = b_1 \in \mathbb{R}$ és $\displaystyle\lim_{x \to a} f(x) = b_2 \in \mathbb{R}$, akkor $b_1 = b_2$.

   *Bizonyítás.* Tegyük fel indirekt, hogy $b_1 \neq b_2$, és legyen $\varepsilon := \dfrac{|b_1 - b_2|}{2} > 0$. A határérték definíciója szerint létezik $\delta_1, \delta_2 > 0$ úgy, hogy
   - $x \in \dot{B}(a, \delta_1) \cap \dot{U} \implies |f(x) - b_1| < \varepsilon$,
   - $x \in \dot{B}(a, \delta_2) \cap \dot{U} \implies |f(x) - b_2| < \varepsilon$.
   Legyen $\delta := \min\{\delta_0, \delta_1, \delta_2\} > 0$, és válasszunk egy $x \in \dot{B}(a, \delta)$ pontot (pl. $x = a + \frac{\delta}{2}$). Ekkor a háromszög-egyenlőtlenség szerint:
   $$|b_1 - b_2| = \bigl|(b_1 - f(x)) + (f(x) - b_2)\bigr| \le |f(x) - b_1| + |f(x) - b_2| < \varepsilon + \varepsilon = |b_1 - b_2|,$$
   ami ellentmondás. Tehát $b_1 = b_2$. $\blacksquare$

2. **Lokális korlátosság:**
   > **Tétel.** Ha létezik a véges $\displaystyle\lim_{x \to a} f(x) = b \in \mathbb{R}$ határérték, akkor $f$ lokálisan korlátos $a$ egy pontozott környezetében, azaz létezik $\delta > 0$ és $K > 0$, hogy minden $x \in \dot{B}(a, \delta)$ esetén $|f(x)| \le K$.

   *Bizonyítás.* Alkalmazzuk a határérték definícióját $\varepsilon = 1$-re: létezik olyan $0 < \delta \le \delta_0$, amelyre minden $x \in \dot{B}(a, \delta)$ esetén $|f(x) - b| < 1$. A háromszög-egyenlőtlenség szerint ekkor:
   $$|f(x)| = \bigl|(f(x) - b) + b\bigr| \le |f(x) - b| + |b| < 1 + |b|.$$
   A $K := |b| + 1$ választással $f$ korlátos $\dot{B}(a, \delta)$-n. $\blacksquare$

3. **Előjeltartás:**
   > **Tétel.** Ha $\displaystyle\lim_{x \to a} f(x) = b > 0$ (ill. $b < 0$), akkor létezik olyan $\delta > 0$, hogy minden $x \in \dot{B}(a, \delta)$ esetén $f(x) > \dfrac{b}{2} > 0$ (ill. $f(x) < \dfrac{b}{2} < 0$).

   *Bizonyítás.* Legyen $b > 0$, és válasszuk $\varepsilon := \dfrac{b}{2} > 0$-t a határérték definíciójában! Ekkor létezik $0 < \delta \le \delta_0$ úgy, hogy minden $x \in \dot{B}(a, \delta)$ esetén $|f(x) - b| < \frac{b}{2}$, ahonnan
   $$f(x) > b - \frac{b}{2} = \frac{b}{2} > 0.$$
   ($b < 0$ esetén a $-f$ függvényre alkalmazva, vagy $\varepsilon = \frac{|b|}{2}$ választással $f(x) < \frac{b}{2} < 0$ adódik.) $\blacksquare$

4. **Rendőrelv függvényekre:**
   > **Tétel (rendőrelv).** Ha $a$ egy $\dot{U} = \dot{B}(a, \delta_0)$ pontozott környezetében minden $x \in \dot{U}$-ra $f(x) \le g(x) \le h(x)$, és $\displaystyle\lim_{x \to a} f(x) = \lim_{x \to a} h(x) = b \in \mathbb{R}$, akkor létezik $\displaystyle\lim_{x \to a} g(x)$ is, és értéke $b$.

   *Bizonyítás.* Legyen $\varepsilon > 0$ tetszőleges. A feltételek szerint léteznek $\delta_1, \delta_2 > 0$ számok úgy, hogy:
   - $x \in \dot{B}(a, \delta_1) \cap \dot{U} \implies b - \varepsilon < f(x) < b + \varepsilon$,
   - $x \in \dot{B}(a, \delta_2) \cap \dot{U} \implies b - \varepsilon < h(x) < b + \varepsilon$.
   Válasszuk $\delta := \min\{\delta_0, \delta_1, \delta_2\} > 0$-t. Ekkor minden $x \in \dot{B}(a, \delta)$ esetén:
   $$b - \varepsilon < f(x) \le g(x) \le h(x) < b + \varepsilon \implies |g(x) - b| < \varepsilon.$$
   Mivel $\varepsilon > 0$ tetszőleges volt, $\lim_{x \to a} g(x) = b$. $\blacksquare$

---

### b) Hiperbolikus függvények, azonosságok és az $\operatorname{arsh} x$ függvény

1. **Definíciók:**
   $$\operatorname{sh} x := \frac{e^x - e^{-x}}{2} \quad (x \in \mathbb{R}), \qquad \operatorname{ch} x := \frac{e^x + e^{-x}}{2} \quad (x \in \mathbb{R}),$$
   $$\operatorname{th} x := \frac{\operatorname{sh} x}{\operatorname{ch} x} = \frac{e^x - e^{-x}}{e^x + e^{-x}} \quad (x \in \mathbb{R}), \qquad \operatorname{cth} x := \frac{\operatorname{ch} x}{\operatorname{sh} x} = \frac{e^x + e^{-x}}{e^x - e^{-x}} \quad (x \in \mathbb{R} \setminus \{0\}).$$

2. **A $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ azonosság bizonyítása:**
   $$\operatorname{ch}^2 x - \operatorname{sh}^2 x = \left(\frac{e^x + e^{-x}}{2}\right)^2 - \left(\frac{e^x - e^{-x}}{2}\right)^2 = \frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4} = \frac{4}{4} = 1. \quad \blacksquare$$

3. **Az $\operatorname{sh}(x + y)$ addíciós azonosság bizonyítása:**
   Állítás: $\operatorname{sh}(x + y) = \operatorname{sh} x \operatorname{ch} y + \operatorname{ch} x \operatorname{sh} y$ minden $x, y \in \mathbb{R}$-re.
   A jobb oldalt a definíciókkal kibontva:
   $$\begin{aligned}
   \operatorname{sh} x \operatorname{ch} y + \operatorname{ch} x \operatorname{sh} y
   &= \frac{e^x - e^{-x}}{2} \cdot \frac{e^y + e^{-y}}{2} + \frac{e^x + e^{-x}}{2} \cdot \frac{e^y - e^{-y}}{2} \\
   &= \frac{\bigl(e^{x+y} + e^{x-y} - e^{-x+y} - e^{-x-y}\bigr) + \bigl(e^{x+y} - e^{x-y} + e^{-x+y} - e^{-x-y}\bigr)}{4} \\
   &= \frac{2e^{x+y} - 2e^{-(x+y)}}{4} = \frac{e^{x+y} - e^{-(x+y)}}{2} = \operatorname{sh}(x + y). \qquad \blacksquare
   \end{aligned}$$

4. **Az $\operatorname{arsh} x$ logaritmikus képlete és deriváltja:**
   Mivel $\operatorname{sh} : \mathbb{R} \to \mathbb{R}$ szigorúan monoton növekedő ($e^x$ szigorúan nő, $-e^{-x}$ szigorúan nő), folytonos, és $\lim_{t \to \pm\infty} \operatorname{sh} t = \pm\infty$, ezért bijekció $\mathbb{R}$ és $\mathbb{R}$ között; inverze az $\operatorname{arsh} : \mathbb{R} \to \mathbb{R}$ függvény.

   Adott $x \in \mathbb{R}$-re keressük azt az egyetlen $y = \operatorname{arsh} x \in \mathbb{R}$ számot, amelyre $\operatorname{sh} y = x$. Az $u := e^y > 0$ jelöléssel:
   $$x = \frac{u - u^{-1}}{2} \iff 2xu = u^2 - 1 \iff u^2 - 2xu - 1 = 0.$$
   A másodfokú egyenlet megoldóképletével:
   $$u = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{x^2 + 1}.$$
   Mivel minden $x \in \mathbb{R}$-re $\sqrt{x^2 + 1} > \sqrt{x^2} = |x| \ge x$, a „$-$” előjelű gyök negatív ($x - \sqrt{x^2 + 1} < 0$), míg $u = e^y > 0$ miatt csak a „$+$” előjelű gyök felel meg:
   $$e^y = x + \sqrt{x^2 + 1} \implies y = \operatorname{arsh} x = \log\left(x + \sqrt{x^2 + 1}\right).$$

   **A derivált meghatározása:**
   *1. módszer (közvetlen deriválással a logaritmikus képletből):*
   $$\begin{aligned}
   (\operatorname{arsh} x)' &= \frac{1}{x + \sqrt{x^2 + 1}} \cdot \left(1 + \frac{2x}{2\sqrt{x^2 + 1}}\right) \\
   &= \frac{1}{x + \sqrt{x^2 + 1}} \cdot \frac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}} = \frac{1}{\sqrt{x^2 + 1}} \qquad (\forall x \in \mathbb{R}).
   \end{aligned}$$
   *(2. módszer — az inverz függvény deriválási szabályával: $(\operatorname{sh} y)' = \operatorname{ch} y = \sqrt{1 + \operatorname{sh}^2 y} > 0$, így $(\operatorname{arsh} x)' = \frac{1}{\operatorname{ch}(\operatorname{arsh} x)} = \frac{1}{\sqrt{1 + x^2}}$.)* $\blacksquare$

---

### c) Az $f'''(x) = 0$ egyenlet és a Newton-féle lehűlési törvény

#### 1. Az $f'''(x) = 0$ ($\forall x \in \mathbb{R}$) egyenlet összes megoldása

**A megoldások pontosan a legfeljebb másodfokú polinomok:**
$$\mathbf{f(x) = c_2 x^2 + c_1 x + c_0} \qquad (c_0, c_1, c_2 \in \mathbb{R}).$$

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** Ha $f(x) = c_2 x^2 + c_1 x + c_0$, akkor $f'(x) = 2c_2 x + c_1$, $f''(x) = 2c_2$, és $f'''(x) = 0$ minden $x \in \mathbb{R}$-re.
- **Csak ezek a megoldások:** Tegyük fel, hogy $f : \mathbb{R} \to \mathbb{R}$ háromszor differenciálható, és $f'''(x) = 0$ minden $x \in \mathbb{R}$-re. Felhasználjuk a Lagrange-középértéktétel következményét: *ha egy differenciálható függvény deriváltja azonosan $0$ az $\mathbb{R}$ intervallumon, akkor a függvény állandó $\mathbb{R}$-en.*
  1. Mivel $(f'')'(x) = f'''(x) = 0$ minden $x \in \mathbb{R}$-re, létezik $A \in \mathbb{R}$, hogy $f''(x) = A$ ($\forall x \in \mathbb{R}$).
  2. Ekkor $\bigl(f'(x) - Ax\bigr)' = f''(x) - A = 0$ minden $x \in \mathbb{R}$-re, tehát létezik $B \in \mathbb{R}$, hogy $f'(x) - Ax = B$, azaz $f'(x) = Ax + B$.
  3. Végül $\left(f(x) - \frac{A}{2}x^2 - Bx\right)' = f'(x) - Ax - B = 0$ minden $x \in \mathbb{R}$-re, tehát létezik $C \in \mathbb{R}$, hogy
     $$f(x) = \frac{A}{2}x^2 + Bx + C.$$
  A $c_2 := \frac{A}{2}$, $c_1 := B$, $c_0 := C$ jelöléssel pontosan $f(x) = c_2 x^2 + c_1 x + c_0$ adódik. $\blacksquare$

#### 2. A Newton-féle lehűlési törvény differenciálegyenlete

Tekintsük a $T'(t) = -k\bigl(T(t) - T_0\bigr)$ ($t \in \mathbb{R}$, $k, T_0 \in \mathbb{R}$ állandók) differenciálegyenletet a $T(0) = T_{\text{kezdő}}$ kezdeti feltétellel.

**Az egyetlen megoldás:**
$$\mathbf{T(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}} \qquad (t \in \mathbb{R}).$$

*Bizonyítás (létezés és egyértelműség):*
1. **A megadott függvény megoldás:** Ha $T(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}$, akkor:
   - $T'(t) = -k(T_{\text{kezdő}} - T_0)e^{-kt} = -k\bigl(T(t) - T_0\bigr)$ minden $t \in \mathbb{R}$-re;
   - $T(0) = T_0 + (T_{\text{kezdő}} - T_0)e^0 = T_{\text{kezdő}}$.
2. **Egyértelműség (más megoldás nincs):** Tegyük fel, hogy $T : \mathbb{R} \to \mathbb{R}$ tetszőleges megoldása a kezdetiérték-problémának. Vezessük be a hőmérséklet-különbségre az $u(t) := T(t) - T_0$ segédfüggvényt; ekkor $u'(t) = T'(t) = -k\,u(t)$ és $u(0) = T_{\text{kezdő}} - T_0$.
   Tekintsük most a
   $$g(t) := u(t)\,e^{kt} \qquad (t \in \mathbb{R})$$
   segédfüggvényt! A szorzat- és láncszabály szerint minden $t \in \mathbb{R}$-re:
   $$g'(t) = u'(t)\,e^{kt} + u(t)\cdot k\,e^{kt} = \bigl(-k\,u(t) + k\,u(t)\bigr)e^{kt} = 0.$$
   Mivel $g' \equiv 0$ az $\mathbb{R}$ intervallumon, $g$ állandó: létezik olyan $C \in \mathbb{R}$, hogy $u(t)e^{kt} = C$, azaz $u(t) = C e^{-kt}$ minden $t \in \mathbb{R}$-re. A $t = 0$ helyettesítéssel $C = u(0) = T_{\text{kezdő}} - T_0$, tehát egyértelműen:
   $$T(t) = T_0 + u(t) = T_0 + (T_{\text{kezdő}} - T_0)e^{-kt}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az exponenciális integráló tényező trükkje:**
Az $u' = -ku$ egyenletnél azért szoroztunk $e^{kt}$-vel, mert $(u(t)e^{kt})' = (u'(t) + ku(t))e^{kt} = 0$, így integrálszámítás nélkül, pusztán a Lagrange-középértéktétel „$g' \equiv 0 \implies g \equiv C$” következményével megkapjuk az összes megoldást és az egyértelműséget is.
:::

---

## 3. feladat

Végezze el az
$$f(x) = \frac{x^2}{x - 1}$$
függvény teljes függvényvizsgálatát (értelmezési tartomány, tengelymetszetek, paritás, határértékek és aszimptoták, első derivált / monotonitás / szélsőértékek, második derivált / konvexitás / inflexiós pontok, értékkészlet, összefoglaló táblázat és grafikon vázolása)! *(10 pont)*

**Megoldás.**

1. **Értelmezési tartomány és folytonosság:**
   A nevező pontosan $x = 1$ esetén $0$, tehát
   $$D_f = \mathbb{R} \setminus \{1\} = (-\infty, 1) \cup (1, +\infty).$$
   Racionális törtfüggvényként $D_f$-en mindenütt folytonos és tetszőlegesen sokszor differenciálható.

2. **Paritás, periodicitás:**
   Mivel $D_f$ nem szimmetrikus az origóra ($-1 \in D_f$, de $1 \notin D_f$), a függvény **sem páros, sem páratlan**; továbbá nem periodikus (hiszen pl. egyetlen pólusa van, ill. $\lim_{x \to +\infty} f(x) = +\infty$).

3. **Tengelymetszetek és előjel:**
   - $y$-tengelymetszet ($x = 0$): $f(0) = \frac{0}{-1} = 0 \implies (0;\, 0)$.
   - $x$-tengelymetszet ($f(x) = 0$): $x^2 = 0 \iff x = 0 \implies$ egyetlen zérushelye az origó, $(0;\, 0)$.
   - Előjel: $x < 1$, $x \neq 0$ esetén $f(x) < 0$; $x > 1$ esetén $f(x) > 0$.

4. **Határértékek és aszimptoták:**
   - **Függőleges aszimptota ($x = 1$):** Mivel $x \to 1$ esetén a számláló $x^2 \to 1 > 0$, míg a nevező $x - 1 \to 0^\mp$:
     $$\lim_{x \to 1^-} \frac{x^2}{x - 1} = -\infty, \qquad \lim_{x \to 1^+} \frac{x^2}{x - 1} = +\infty.$$
     Tehát az **$x = 1$** egyenes kétoldali függőleges aszimptota (pólus).
   - **Határértékek a végtelenben és ferde aszimptota ($x \to \pm\infty$):**
     Polinomosztással (hiszen $x^2 = (x^2 - 1) + 1 = (x - 1)(x + 1) + 1$):
     $$f(x) = \frac{x^2}{x - 1} = x + 1 + \frac{1}{x - 1}.$$
     Innen azonnal látszik, hogy $\lim_{x \to -\infty} f(x) = -\infty$ és $\lim_{x \to +\infty} f(x) = +\infty$, továbbá a ferde aszimptota paraméterei:
     $$m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \frac{x}{x - 1} = 1, \qquad b = \lim_{x \to \pm\infty} \bigl(f(x) - x\bigr) = \lim_{x \to \pm\infty} \left(1 + \frac{1}{x - 1}\right) = 1.$$
     Tehát az **$y = x + 1$** egyenes ferde aszimptota mindkét irányban ($x \to \pm\infty$). Mivel $f(x) - (x + 1) = \frac{1}{x - 1}$, a görbe $x < 1$-re az aszimptota *alatt*, $x > 1$-re pedig az aszimptota *fölött* halad. Vízszintes aszimptota nincs.

5. **Első derivált, monotonitás és szélsőértékek:**
   Az $f(x) = x + 1 + (x - 1)^{-1}$ alakot (vagy a hányadosszabályt) deriválva:
   $$f'(x) = 1 - \frac{1}{(x - 1)^2} = \frac{(x - 1)^2 - 1}{(x - 1)^2} = \frac{x^2 - 2x}{(x - 1)^2} = \frac{x(x - 2)}{(x - 1)^2} \qquad (x \neq 1).$$
   Mivel $(x - 1)^2 > 0$, $f'$ előjelét a számláló $x(x - 2)$ szorzat határozza meg. Stacionárius pontok ($f'(x) = 0$): $x_1 = 0$ és $x_2 = 2$.
   - $x \in (-\infty, 0) \implies f'(x) > 0$: $f$ szigorúan monoton növekedő $(-\infty, 0]$-n.
   - $x \in (0, 1) \implies f'(x) < 0$: $f$ szigorúan monoton csökkenő $[0, 1)$-en.
   - $x \in (1, 2) \implies f'(x) < 0$: $f$ szigorúan monoton csökkenő $(1, 2]$-n.
   - $x \in (2, +\infty) \implies f'(x) > 0$: $f$ szigorúan monoton növekedő $[2, +\infty)$-en.
   - **Szélsőértékek:**
     - $x = 0$: $f'$ előjelet vált $+$-ról $-$-ra $\implies$ **lokális maximum**, $f(0) = 0$, pont: $(0;\, 0)$.
     - $x = 2$: $f'$ előjelet vált $-$-ról $+$-ra $\implies$ **lokális minimum**, $f(2) = \frac{4}{1} = 4$, pont: $(2;\, 4)$.
     - Abszolút (globális) szélsőértéke nincs, hiszen $\lim_{x \to \pm\infty} f(x) = \pm\infty$.

6. **Második derivált, konvexitás és inflexiós pontok:**
   Az $f'(x) = 1 - (x - 1)^{-2}$ alakot deriválva:
   $$f''(x) = \frac{2}{(x - 1)^3} \qquad (x \neq 1).$$
   - $f''(x) = 0$-nak nincs megoldása, így **inflexiós pontja nincs** ($x = 1 \notin D_f$).
   - $x \in (-\infty, 1) \implies f''(x) < 0$: $f$ **szigorúan konkáv** a $(-\infty, 1)$ intervallumon.
   - $x \in (1, +\infty) \implies f''(x) > 0$: $f$ **szigorúan konvex** az $(1, +\infty)$ intervallumon.

7. **Értékkészlet:**
   - A $(-\infty, 1)$ intervallumon $f$ folytonos, maximuma $f(0) = 0$, és $\lim_{x \to -\infty} f(x) = \lim_{x \to 1^-} f(x) = -\infty$, tehát a Bolzano–Darboux-tétel szerint $f\bigl((-\infty, 1)\bigr) = (-\infty, 0]$.
   - Az $(1, +\infty)$ intervallumon $f$ folytonos, minimuma $f(2) = 4$, és $\lim_{x \to 1^+} f(x) = \lim_{x \to +\infty} f(x) = +\infty$, tehát $f\bigl((1, +\infty)\bigr) = [4, +\infty)$.
   - Összesen:
     $$R(f) = (-\infty, 0] \cup [4, +\infty).$$

8. **Összefoglaló táblázat:**

| $x$ | $(-\infty;\, 0)$ | $0$ | $(0;\, 1)$ | $1$ | $(1;\, 2)$ | $2$ | $(2;\, +\infty)$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f'(x)$ | $+$ | $0$ | $-$ | $\nexists$ | $-$ | $0$ | $+$ |
| $f''(x)$ | $-$ | $-$ | $-$ | $\nexists$ | $+$ | $+$ | $+$ |
| $f(x)$ | $\nearrow$, $\frown$ | lok. max. $(0)$ | $\searrow$, $\frown$ | pólus $(\mp\infty)$ | $\searrow$, $\smile$ | lok. min. $(4)$ | $\nearrow$, $\smile$ |

9. **A függvény grafikonja:**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.85, yscale=0.45,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick},
  gridline/.style={draw=black!15, thin}
]
  \draw[gridline] (-3, -4) grid (5, 8);
  \draw[axis] (-3.2, 0) -- (5.3, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -4.2) -- (0, 8.4) node[above] {\footnotesize $y$};
  \foreach \x in {-3, -2, -1, 1, 2, 3, 4, 5} {
    \draw (\x, 0.12) -- (\x, -0.12) node[below] {\scriptsize $\x$};
  }
  \foreach \y in {-4, -2, 2, 4, 6, 8} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize $\y$};
  }
  \begin{scope}
    \clip (-3.1, -4.1) rectangle (5.1, 8.1);
    \draw[dashed, black!70, thick] (1, -4.1) -- (1, 8.1);
    \draw[dashed, black!70, thick] (-3.1, -2.1) -- (5.1, 6.1);
    \draw[draw=blue!80!black, very thick, domain=-3.1:0.86, samples=75]
      plot (\x, {(\x*\x)/(\x - 1)});
    \draw[draw=blue!80!black, very thick, domain=1.14:5.1, samples=75]
      plot (\x, {(\x*\x)/(\x - 1)});
  \end{scope}
  \node[right] at (1.05, 7.5) {\scriptsize $x = 1$};
  \node[above left] at (4.9, 5.9) {\scriptsize $y = x + 1$};
  \fill[red!85!black] (0, 0) circle (2.8pt) node[above left] {\scriptsize Max $(0;\, 0)$};
  \fill[red!85!black] (2, 4) circle (2.8pt) node[below right] {\scriptsize Min $(2;\, 4)$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — az $(1;\, 2)$ középpontos szimmetria és a „lokális min $>$ lokális max” jelenség:**
Az $f(x) = x + 1 + \frac{1}{x - 1} = 2 + (x - 1) + \frac{1}{x - 1}$ átírás megmutatja, hogy a grafikon középpontosan szimmetrikus a két aszimptota metszéspontjára, az $(1;\, 2)$ pontra (hiszen $t = x - 1$-gyel $f(1 + t) - 2 = t + \frac{1}{t}$ páratlan!). A két ágat a függőleges aszimptota elválasztja egymástól, ezért fordulhat elő, hogy a lokális minimum értéke ($4$) nagyobb a lokális maximum értékénél ($0$).
:::

---

## 4. feladat

a) Az $e = \displaystyle\lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ definícióból kiindulva (Taylor-sor használata nélkül, közvetlenül a binomiális tétellel) bizonyítsa be, hogy a $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens és összege $e$! Mutassa be továbbá $e^x$ kapcsolatát a folytonos kamatos kamattal $\left(\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x\right)$! *(10 pont)*

b) Konstruáljon olyan $f : [0, 1] \to \mathbb{R}$ függvényt, amely minden nem elfajuló részintervallumon minden valós értéket felvesz (a kettes számrendszerbeli jegyek átlagának $\limsup$-ja és a $\operatorname{tg}$ függvény segítségével), és bizonyítsa be ezt a tulajdonságot (valamint azt, hogy $f$ Darboux-tulajdonságú, de sehol sem folytonos)! *(10 pont)*

**Megoldás.**

### a) Az $e$ szám sor-előállítása és a folytonos kamatos kamat

#### 1. Az $e = \sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítás közvetlen bizonyítása

> **Tétel.** A $\displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor konvergens, és összege az $e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ szám:
> $$e = \sum_{k=0}^{\infty} \frac{1}{k!} = 1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \dots$$

*Bizonyítás:*
Bontsuk ki a binomiális tétellel az $e_n = \left(1 + \frac{1}{n}\right)^n$ sorozat $n$-edik tagját ($n \in \mathbb{N}^+$). Mivel minden $0 \le k \le n$ esetén
$$\binom{n}{k}\frac{1}{n^k} = \frac{n(n - 1)\cdots(n - k + 1)}{k!\,n^k} = \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right)$$
(ahol $k = 0$-ra az üres szorzat értéke $1$ és $0! = 1$), ezért:
$$\left(1 + \frac{1}{n}\right)^n = \sum_{k=0}^{n} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right).$$

1. **Alsó becslés és a sor konvergenciája:**
   Rögzítsünk egy tetszőleges $N \in \mathbb{N}$ indexet. Minden $n > N$ esetén a szumma $k = N + 1, \dots, n$ tagjai szigorúan pozitívak, így elhagyásukkal:
   $$\left(1 + \frac{1}{n}\right)^n > \sum_{k=0}^{N} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right).$$
   Rögzített $N$ mellett vegyük az $n \to \infty$ határátmenetet! A jobb oldalon véges sok tényező szorzataiból álló véges összeg szerepel, és minden rögzített $m$-re $\lim_{n \to \infty}\left(1 - \frac{m}{n}\right) = 1$, így a műveleti szabályok és a rendezés öröklődése szerint:
   $$e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n \ge \sum_{k=0}^{N} \frac{1}{k!}.$$
   Mivel a $\sum_{k=0}^{\infty} \frac{1}{k!}$ sor pozitív tagú, és részletösszegeinek sorozata felülről korlátos ($s_N \le e$ minden $N$-re), a pozitív tagú sorok konvergenciakritériuma alapján a sor **konvergens**, és $N \to \infty$ határátmenettel:
   $$\sum_{k=0}^{\infty} \frac{1}{k!} \le e.$$

2. **Felső becslés:**
   Másrészt minden $n \ge 1$, $0 \le k \le n$ és $0 \le m \le k - 1$ esetén $0 < 1 - \frac{m}{n} \le 1$, ezért a szorzat legfeljebb $1$:
   $$\left(1 + \frac{1}{n}\right)^n = \sum_{k=0}^{n} \frac{1}{k!}\prod_{m=0}^{k-1}\left(1 - \frac{m}{n}\right) \le \sum_{k=0}^{n} \frac{1}{k!} < \sum_{k=0}^{\infty} \frac{1}{k!}.$$
   Vegyük itt az $n \to \infty$ határátmenetet:
   $$e \le \sum_{k=0}^{\infty} \frac{1}{k!}.$$

A két egyenlőtlenségből együttesen következik, hogy $e = \displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$. $\blacksquare$

---

#### 2. Az $e^x$ függvény és a folytonos kamatos kamat

Először belátjuk a függvényhatárértékes általánosítást:

> **Lemma.** $\displaystyle\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = \lim_{t \to -\infty}\left(1 + \frac{1}{t}\right)^t = e$.

*Bizonyítás.*
- *$t \to +\infty$:* Legyen $t_n \to +\infty$ tetszőleges sorozat; elég nagy $n$-től $t_n \ge 1$, ekkor $k_n := [t_n] \in \mathbb{N}^+$, tehát $k_n \le t_n < k_n + 1$ és $k_n \to +\infty$. Mivel $t > 0$-ra $1 + \frac{1}{t} > 1$ szigorúan csökkenő, és a hatványozás pozitív kitevővel az alapban, illetve egynél nagyobb alappal a kitevőben szigorúan monoton növekedő:
  $$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} < \left(1 + \frac{1}{t_n}\right)^{t_n} < \left(1 + \frac{1}{k_n}\right)^{k_n + 1}.$$
  A bal oldal $\left(1 + \frac{1}{k_n + 1}\right)^{k_n + 1}\left(1 + \frac{1}{k_n + 1}\right)^{-1} \to e \cdot 1 = e$, a jobb oldal $\left(1 + \frac{1}{k_n}\right)^{k_n}\left(1 + \frac{1}{k_n}\right) \to e \cdot 1 = e$. A rendőrelv és az átviteli elv alapján $\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = e$.
- *$t \to -\infty$:* Az $s = -t \to +\infty$ ($s > 1$) helyettesítéssel:
  $$\left(1 - \frac{1}{s}\right)^{-s} = \left(\frac{s}{s - 1}\right)^s = \left(1 + \frac{1}{s - 1}\right)^{s - 1}\left(1 + \frac{1}{s - 1}\right) \xrightarrow{s \to +\infty} e \cdot 1 = e. \qquad \blacksquare$$

> **Tétel.** Minden $x \in \mathbb{R}$ esetén $\displaystyle\lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n = e^x$.

*Bizonyítás.* Ha $x = 0$, akkor minden $n$-re $\left(1 + 0\right)^n = 1 = e^0$. Ha $x \neq 0$, vezessük be a $t_n := \dfrac{n}{x}$ sorozatot (amelyre $t_n \to +\infty$ ha $x > 0$, illetve $t_n \to -\infty$ ha $x < 0$). Elég nagy $n$-re $1 + \frac{x}{n} > 0$, és a hatványazonosságokkal:
$$\left(1 + \frac{x}{n}\right)^n = \left[\left(1 + \frac{1}{t_n}\right)^{t_n}\right]^x.$$
A lemma alapján $\left(1 + \frac{1}{t_n}\right)^{t_n} \to e$, így az $u \mapsto u^x$ hatványfüggvény folytonossága miatt az $n \to \infty$ határérték pontosan $e^x$. $\blacksquare$

**Pénzügyi értelmezés (folytonos kamatos kamat — Jacob Bernoulli):**
Tegyünk be $K_0 > 0$ kezdőtőkét egy évre $r > 0$ névleges éves kamatlábbal (pl. $r = 0{,}05$ az $5\%$-os kamat).
- Ha évente $n$-szer tőkésítenek (vagyis minden $\frac{1}{n}$-ed év végén jóváírják a névleges kamat $\frac{1}{n}$-ed részét, és az új összeg kamatozik tovább), akkor $1$ év végén a tőke:
  $$K_n = K_0\left(1 + \frac{r}{n}\right)^n,$$
  tetszőleges $t > 0$ év végén pedig $[nt]$ tőkésítés után $K_n(t) = K_0\left(1 + \frac{r}{n}\right)^{[nt]}$ (egész $t \in \mathbb{N}^+$ esetén egyszerűen $K_0\left[\left(1 + \frac{r}{n}\right)^n\right]^t$).
- A tőkésítés gyakoriságát minden határon túl növelve ($n \to \infty$, azaz „minden pillanatban tőkésítő” **folytonos kamatozás** esetén) az $1$ év végi tőke az előző tétel szerint:
  $$K = \lim_{n \to \infty} K_0\left(1 + \frac{r}{n}\right)^n = K_0\,e^r$$
  (általánosan tetszőleges $t > 0$ év után az $nt - 1 < [nt] \le nt$ egyenlőtlenségből adódó $K_0\left(1 + \frac{r}{n}\right)^{nt}\left(1 + \frac{r}{n}\right)^{-1} < K_n(t) \le K_0\left(1 + \frac{r}{n}\right)^{nt}$ becsléssel és a rendőrelvvel $K(t) = \lim_{n \to \infty} K_n(t) = K_0 (e^r)^t = K_0 e^{rt}$, ami egyben a $K'(t) = r\,K(t)$ differenciálegyenlet megoldása!). Az $e$ szám így annak a növekedési faktornak a határértéke, amelyet $100\%$-os ($r = 1$) folytonos kamatozás ad $1$ év alatt ($e \approx 2{,}71828$).

---

### b) Minden intervallumon minden értéket felvevő függvény

> **Tétel.** Létezik olyan $f : [0, 1] \to \mathbb{R}$ függvény, amely a $[0, 1]$ minden nem elfajuló részintervallumán felvesz minden valós értéket. Ez a függvény Darboux-tulajdonságú, de egyetlen pontban sem folytonos.

*Konstrukció és bizonyítás:*

**1. lépés: az $\tilde{f} : [0, 1] \to [0, 1]$ segédfüggvény konstrukciója.**
Minden $x \in [0, 1]$ számot írjunk fel kettes számrendszerben:
$$x = 0{,}a_{x,1}a_{x,2}a_{x,3}\dots_{(2)} = \sum_{j=1}^{\infty} \frac{a_{x,j}}{2^j} \qquad \bigl(a_{x,j} \in \{0, 1\}\bigr),$$
ahol a kétféle felírású (diadikus racionális) számoknál a véges (nullákra végződő) alakot választjuk, kivéve $x = 1 = 0{,}111\dots_{(2)}$ esetén. Definiáljuk az első $n$ jegy átlagát és annak limesz szuperiorát:
$$f_n(x) := \frac{a_{x,1} + a_{x,2} + \dots + a_{x,n}}{n}, \qquad \tilde{f}(x) := \limsup_{n \to \infty} f_n(x).$$
Mivel $0 \le f_n(x) \le 1$ minden $n$-re, ezért $\tilde{f}(x) \in [0, 1]$ minden $x \in [0, 1]$-re.

**2. lépés: $\tilde{f}$ minden nem elfajuló részintervallumon minden $y \in [0, 1]$ értéket felvesz.**
Legyen adott egy tetszőleges nem elfajuló $J \subset [0, 1]$ részintervallum és egy tetszőleges $y \in [0, 1]$ szám. A $J$ belsejében létezik egy zárt $[a, b] \subset J$ ($a < b$) intervallum, ebben pedig választható egy nyílt diadikus részintervallum:
$$I = \left(\frac{t}{2^{k_0}},\, \frac{t + 1}{2^{k_0}}\right) \subset [a, b] \subset J$$
alkalmas $k_0 \in \mathbb{N}^+$ és $0 \le t < 2^{k_0}$ egészekkel (elég $\frac{2}{2^{k_0}} < b - a$-t választani).

Ha $x$-nek az első $k_0$ kettes számrendszerbeli jegye $(a_{x,1}, \dots, a_{x,k_0})$ megegyezik $\frac{t}{2^{k_0}}$ véges alakjának első $k_0$ jegyével, a $j > k_0$ jegyek sorozata pedig **sem csupa $0$-ra, sem csupa $1$-re nem végződik**, akkor biztosan $x \in I$ (szigorúan a két végpont közé esik), és ez a megadott sorozat éppen $x$ kanonikus kettes számrendszerbeli alakja. Három esetet vizsgálunk $y$ értékétől függően:

- **1. eset ($y = 0$):** Válasszuk a $j > k_0$ jegyeket a következőképpen:
  $$a_{x,j} := \begin{cases} 1, & \text{ha } j = k_0 + m^2 \text{ valamely } m \in \mathbb{N}^+\text{-ra}, \\ 0, & \text{egyébként.} \end{cases}$$
  A sorozatban végtelen sok $0$ és végtelen sok $1$ is szerepel, tehát $x \in I$. Az első $n$ jegy között a $k_0$-on túl legfeljebb $\sqrt{n}$ darab $1$-es van, ezért
  $$0 \le f_n(x) \le \frac{k_0 + \sqrt{n}}{n} = \frac{k_0}{n} + \frac{1}{\sqrt{n}} \xrightarrow{n \to \infty} 0,$$
  vagyis $\tilde{f}(x) = \lim_{n \to \infty} f_n(x) = 0 = y$.

- **2. eset ($y = 1$):** Szimmetrikusan legyen $a_{x,j} := 0$, ha $j = k_0 + m^2$ ($m \in \mathbb{N}^+$), és $a_{x,j} := 1$ egyébként ($j > k_0$). Ismét $x \in I$, és az első $n$ jegy között legfeljebb $k_0 + \sqrt{n}$ darab $0$ van, így
  $$1 - \frac{k_0 + \sqrt{n}}{n} \le f_n(x) \le 1 \implies \lim_{n \to \infty} f_n(x) = 1 \implies \tilde{f}(x) = 1 = y.$$

- **3. eset ($0 < y < 1$):** Válasszunk egy $k_1 > k_0$ indexet úgy, hogy $\dfrac{a_{x,1} + \dots + a_{x,k_0}}{k_1} < y$, és legyen $a_{x,j} := 0$ minden $k_0 < j \le k_1$-re; ekkor $f_{k_1}(x) < y$. A további jegyeket rekurzívan definiáljuk ($k \ge k_1$):
  $$a_{x,k+1} := \begin{cases} 1, & \text{ha } \dfrac{a_{x,1} + \dots + a_{x,k} + 1}{k + 1} < y, \\ 0, & \text{egyébként.} \end{cases}$$
  - **Felső becslés ($\tilde{f}(x) \le y$):** Indukcióval minden $k \ge k_1$-re $f_k(x) < y$ (hiszen ha $a_{x,k+1} = 1$, akkor definíció szerint $f_{k+1}(x) < y$; ha $a_{x,k+1} = 0$, akkor $f_{k+1}(x) = \frac{k}{k+1}f_k(x) < y$). Innen $\tilde{f}(x) = \limsup_{n \to \infty} f_n(x) \le y$.
  - **Alsó becslés ($\tilde{f}(x) \ge y$) és $x \in I$:** Végtelen sok $m > k_1$ indexre teljesül $a_{x,m} = 0$ (különben egy indextől kezdve csupa $1$-es következne, ekkor $f_n(x) \to 1$, ami ellentmond annak, hogy $f_n(x) < y < 1$). Minden olyan $m > k_1$ indexre, amelyre $a_{x,m} = 0$, a rekurzió feltétele szerint:
    $$\frac{a_{x,1} + \dots + a_{x,m-1} + 1}{m} \ge y \implies f_m(x) = \frac{a_{x,1} + \dots + a_{x,m-1}}{m} \ge y - \frac{1}{m}.$$
    Ha $m_1 < m_2 < \dots$ ezen végtelen sok index sorozata, akkor $f_{m_j}(x) \ge y - \frac{1}{m_j} \to y$, tehát $\tilde{f}(x) = \limsup_{n \to \infty} f_n(x) \ge y$.
  - A két becslésből $\tilde{f}(x) = y$. Végül végtelen sok $1$-es is szerepel (különben $f_n(x) \to 0$ lenne, ellentmondva $\tilde{f}(x) = y > 0$-nak), így $x$ valóban az $I$ nyílt intervallumba esik!

**3. lépés: Kiterjesztés $\mathbb{R}$-re a $\operatorname{tg}$ függvénnyel.**
Definiáljuk a $g : [0, 1] \to \mathbb{R}$ szürjektív függvényt a következőképpen:
$$g(t) := \begin{cases} \operatorname{tg}\!\left(\pi t - \dfrac{\pi}{2}\right), & \text{ha } t \in (0, 1), \\ 0, & \text{ha } t \in \{0, 1\}. \end{cases}$$
Mivel $t \mapsto \pi t - \frac{\pi}{2}$ a $(0, 1)$ intervallumot a $(-\frac{\pi}{2}, \frac{\pi}{2})$ intervallumra képezi, a $\operatorname{tg}$ pedig azt bijektíven $\mathbb{R}$-re, ezért $g\bigl((0, 1)\bigr) = \mathbb{R}$. Legyen
$$f(x) := g\bigl(\tilde{f}(x)\bigr) \qquad \bigl(x \in [0, 1]\bigr).$$
Mivel $\tilde{f}$ minden nem elfajuló $J \subset [0, 1]$ intervallumon felvesz minden $t \in (0, 1)$ értéket, $f$ minden nem elfajuló $J \subset [0, 1]$ intervallumon felvesz **minden valós értéket**, azaz $f(J) = \mathbb{R}$.

**4. lépés: Darboux-tulajdonság és sehol sem folytonosság.**
- **Darboux-tulajdonság:** Bármely $a < b$ ($a, b \in [0, 1]$) esetén $f\bigl((a, b)\bigr) = \mathbb{R}$, így $f$ speciálisan minden $f(a)$ és $f(b)$ közötti értéket felvesz az $(a, b)$ intervallumban.
- **Sehol sem folytonos:** Ha $f$ folytonos lenne valamely $x_0 \in [0, 1]$ pontban, akkor létezne olyan $\delta > 0$, hogy a $J = (x_0 - \delta, x_0 + \delta) \cap [0, 1]$ (nem elfajuló!) intervallumon $|f(x) - f(x_0)| < 1$, vagyis $f$ korlátos volna $J$-n. Ez ellentmond annak, hogy $f(J) = \mathbb{R}$. Tehát $f$ egyetlen $x_0 \in [0, 1]$ pontban sem folytonos. $\blacksquare$

::: elmelet
**Elméleti háttér — az $e$ sor-előállítása és a Darboux-tulajdonság határai:**
- *Sor-előállítás (4/a):* A bizonyítás egyik finomsága, hogy az alsó becslésnél előbb rögzített $N$-re csonkolunk, csak azután vesszük az $n \to \infty$ határátmenetet — mert végtelen sok tag határértékét nem szabad összeadással felcserélni!
- *Minden intervallumon szürjektív függvény (4/b):* Ez a konstrukció (John Conway „13-as alapú függvényének” bináris testvére) drasztikusan igazolja, hogy a Darboux-tulajdonság önmagában messze nem vonja maga után a folytonosságot — még csak egyetlen pontbeli lokális korlátosságot sem!
:::

# Minta vizsga 12 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #12 | Lefedett vizsgatételek: 13 (2. rész), 37 (kieg.), 42, 44, 45)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** vízszintes aszimptota $-\infty$-ben, elsőfajú (ugrásos) szakadás, inflexiós pont, korlátos oszcilláció határérték nélkül, teleszkopikus sor, harmonikus sor divergenciája, L'Hospital-szabály és korlátai, $\cos(2x)$ Taylor-polinomja, sehol sem differenciálható folytonos függvény, logisztikus differenciálegyenlet egyensúlya és inflexiója, iránymező izoklinái.
- **Pozitív tagú sorok, iránymezők és L'Hospital-ellenpéldák:** részletösszegek korlátossága, majoráns/minoráns kritérium, $\sum 1/n^2$ és a mértani sor; iránymezők és az $y' = \frac{y}{x}$, $y' = \frac{x}{y}$, $y' = -\frac{x}{y}$ egyenletek megoldása segédfüggvényekkel (ortogonális trajektóriák); a L'Hospital-szabály alkalmazhatóságának két különböző sérülése.
- **Számítási gyakorlatok:** $[1^\infty]$ és $[0^0]$ típusú hatványhatárértékek L'Hospital-szabállyal, $\log(1 + x)$ $9$-edfokú Taylor-polinomja és Lagrange-hibabecslése $[0, 1]$-en, valamint az exponenciális oldódás szöveges differenciálegyenlete.
- **Gillis-konstrukció és a logisztikus differenciálegyenlet:** mindenütt folytonos, sehol sem monoton és sehol sem differenciálható függvény kontinuum sok ősképpel, valamint a Verhulst-féle logisztikus egyenlet teljes analitikus és minőségi megoldása.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : \mathbb{R} \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($0$) | **1/f** | **A** ($1/4$) | **1/k** | **N** |
| **1/b** | **C** (elsőfajú / ugrás) | **1/g** | **N** | **1/l** | **C** ($y \equiv 10$) |
| **1/c** | **I** | **1/h** | **B** ($1/2$) | **1/m** | **C** ($y = 5$) |
| **1/d** | **E** (N.L.) | **1/i** | **C** ($0$) | **1/n** | **C** ($y = cx$, $x \neq 0$) |
| **1/e** | **I** | **1/j** | **$1 - 2x^2 + \dfrac{2}{3}x^4$** | **1/o** | **N** |

*Részletes indoklások:*

- **1/a — B ($0$).** A grafikon $x \to -\infty$ esetén aszimptotikusan az $x$-tengelyhez ($y = 0$) simul (a konkrétan ábrázolt $e^x$ görbére $\lim_{x \to -\infty} e^x = 0$), tehát $\lim_{x \to -\infty} f(x) = 0$.

- **1/b — C (elsőfajú / ugrás).** Az $x = 1$ pontban mindkét féloldali határérték létezik és véges, de különböznek: $f(1 - 0) = f(1) = 1{,}5$, míg $f(1 + 0) = 1$. Ez pontosan az elsőfajú, ugrásos szakadási hely definíciója (az ugrás nagysága $1 - 1{,}5 = -0{,}5$).

- **1/c — I (igen).** Az $x = 0$ pontban a grafikon simán csatlakozik (létezik az érintő: $f'_-(0) = f'_+(0) = 1$), balról ($x < 0$) szigorúan konvex, jobbról ($0 < x < 1$) pedig szigorúan konkáv, tehát görbületet vált: a $(0;\, 1)$ pont inflexiós pontja $f$-nek.

- **1/d — E (N.L.).** Az $x > 1$ félegyenesen $f$ periodikusan hullámzik $0$ és $1$ között (például $k \in \mathbb{N}^+$-ra $x_k = 2k \to +\infty$ mentén $f(x_k) = 0$, míg $y_k = 2k + 1 \to +\infty$ mentén $f(y_k) = 1$), ezért az átviteli elv szerint $\lim_{x \to +\infty} f(x)$ nem létezik.

- **1/e — I (igen).** Minden $x \in \mathbb{R}$ esetén $0 \le f(x) \le 1{,}5$ ($x \le 0$-ra $0 < f(x) \le 1$; $0 \le x \le 1$-re $1 \le f(x) \le 1{,}5$; $x > 1$-re $0 \le f(x) \le 1$), tehát $f$ alulról és felülről is korlátos $\mathbb{R}$-en.

- **1/f — A ($\dfrac{1}{4}$).** Teleszkopikus sor: mivel $\frac{1}{n(n + 1)(n + 2)} = \frac{1}{2}\left(\frac{1}{n(n + 1)} - \frac{1}{(n + 1)(n + 2)}\right)$, az $N$-edik részletösszeg
  $$s_N = \frac{1}{2}\left(\frac{1}{1 \cdot 2} - \frac{1}{(N + 1)(N + 2)}\right) \xrightarrow{N \to \infty} \frac{1}{4}.$$

- **1/g — N (nem).** A $\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens ($\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$), hiszen a tagokat kettőhatvány-hosszú blokkokba ($\frac{1}{2^{j-1}+1} + \dots + \frac{1}{2^j}$, $j = 1, \dots, k$) csoportosítva minden blokk összege legalább $\frac{1}{2}$, így $s_{2^k} \ge 1 + \frac{k}{2} \to +\infty$.

- **1/h — B ($\dfrac{1}{2}$).** Kétszeri L'Hospital-szabállyal (vagy $e^x = 1 + x + \frac{x^2}{2} + o(x^2)$ Taylor-formulával):
  $$\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{e^x - 1}{2x} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}.$$

- **1/i — C ($0$).** A $[0 \cdot (-\infty)]$ alakot átírva $\left[\frac{-\infty}{+\infty}\right]$ alakra és L'Hospital-szabályt alkalmazva:
  $$\lim_{x \to 0^+} x \log x = \lim_{x \to 0^+} \frac{\log x}{x^{-1}} \overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{1/x}{-x^{-2}} = \lim_{x \to 0^+} (-x) = 0.$$

- **1/j — $1 - 2x^2 + \dfrac{2}{3}x^4$.** A $\cos u = 1 - \frac{u^2}{2!} + \frac{u^4}{4!} - \dots$ Maclaurin-sorba $u = 2x$-et helyettesítve (vagy a $0$-beli deriváltakból: $f(0) = 1$, $f'(0) = 0$, $f''(0) = -4$, $f'''(0) = 0$, $f^{(4)}(0) = 16$):
  $$T_4(x) = 1 - \frac{(2x)^2}{2} + \frac{(2x)^4}{24} = 1 - 2x^2 + \frac{2}{3}x^4.$$

- **1/k — N (nem).** Létezik olyan $f \in C[0, 1]$ folytonos függvény, amely a $[0, 1]$ intervallum **egyetlen** pontjában sem differenciálható (Weierstrass 1872, illetve a 4/a feladatban igazolt Gillis-konstrukció).

- **1/l — C ($y \equiv 10$).** A konstans megoldásoknál $y' \equiv 0$, így $3y\left(1 - \frac{y}{10}\right) = 0 \iff y = 0$ vagy $y = 10$. A pozitív egyensúlyi megoldás tehát $y \equiv 10$ (az eltartóképesség $K = 10$).

- **1/m — C ($y = 5$).** A logisztikus egyenletnél $y'' = r y'\left(1 - \frac{2y}{K}\right)$, amely $0 < y < K$ esetén pontosan $y = \frac{K}{2} = \frac{10}{2} = 5$ értéknél vált előjelet ($+$-ról $-$-ra). Mivel $y(0) = 2 < 5 < 10$, a szigorúan növekedő megoldásgörbe valóban eléri az $y = 5$ szintet, ahol inflexiós pontja van.

- **1/n — C ($y = cx$, $x \neq 0$).** Az izoklina a konstans $c \in \mathbb{R}$ meredekségű pontok halmaza: $\frac{y}{x} = c$ ($x \neq 0$), azaz $y = cx$ ($x \neq 0$), vagyis az origón átmenő egyenesek (az origó nélkül).

- **1/o — N (nem).** A L'Hospital-szabály csak **elégséges**, nem szükséges feltétel: ha $\lim_{x \to a} \frac{f'(x)}{g'(x)}$ nem létezik, attól még $\lim_{x \to a} \frac{f(x)}{g(x)}$ létezhet (lásd a 2/c feladat ellenpéldáit!).

::: elmelet
**Elméleti háttér — korlátosság vs. határérték és a L'Hospital-szabály iránya:**
- *Korlátos, de nem konvergens (1/d–1/e):* A konvergenciához a korlátosság szükséges, de nem elégséges — a periodikus oszcilláció korlátos marad, még sincs határértéke $+\infty$-ben.
- *Logisztikus modell alapadatai (1/l–1/m):* Az $y' = ry(1 - y/K)$ egyenletből ránézésre leolvasható a két egyensúly ($0$ és $K$) és a maximális növekedési sebességhez tartozó inflexiós szint ($K/2$).
:::

---

## 2. feladat

a) Mondja ki és bizonyítsa a pozitív tagú sorok konvergenciakritériumát (részletösszegek korlátossága) és a majoráns/minoráns kritériumot! Ezek segítségével igazolja, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor konvergens, és vezesse le a mértani sor összegképletét ($|q| < 1$)! *(5 pont)*

b) Definiálja az elsőrendű $y' = f(x, y)$ differenciálegyenlet iránymezőjét és izoklináit! Integrálszámítás nélkül, alkalmas segédfüggvényekkel oldja meg az $y' = \dfrac{y}{x}$ ($x \neq 0$), $y' = \dfrac{x}{y}$ ($y \neq 0$) és $y' = -\dfrac{x}{y}$ ($y \neq 0$) differenciálegyenleteket, és értelmezze geometriailag a megoldásgörbéket (beleértve az ortogonális trajektóriákat)! *(5 pont)*

c) Mutasson két különböző okból adódó példát arra, amikor a L'Hospital-szabály nem alkalmazható (például $\displaystyle\lim_{x \to 0}\frac{x^2 \sin\frac{1}{x}}{\sin x}$ és $\displaystyle\lim_{x \to +\infty}\frac{x - \sin x}{x + \sin x}$), indokolja a szabály alkalmazhatatlanságát, és határozza meg mindkét határértéket! *(5 pont)*

**Megoldás.**

### a) Pozitív tagú sorok, összehasonlító kritérium, $\sum \frac{1}{n^2}$ és a mértani sor

1. **Pozitív (nemnegatív) tagú sorok konvergenciakritériuma:**
   > **Tétel.** Ha minden $k \ge 1$-re $a_k \ge 0$, akkor a $\displaystyle\sum_{k=1}^{\infty} a_k$ sor pontosan akkor konvergens, ha az $s_n = \sum_{k=1}^{n} a_k$ részletösszegek sorozata felülről korlátos. Ha $(s_n)$ nem korlátos felülről, akkor $\displaystyle\sum_{k=1}^{\infty} a_k = +\infty$.

   *Bizonyítás.* Mivel minden $n \ge 1$-re $a_{n+1} \ge 0$, ezért $s_{n+1} = s_n + a_{n+1} \ge s_n$, vagyis az $(s_n)$ sorozat **monoton növekedő**. Monoton növekedő sorozat pontosan akkor konvergens, ha felülről korlátos (ekkor határértéke $\sup_n s_n \in \mathbb{R}$); ha nem korlátos felülről, akkor $s_n \to +\infty$. $\blacksquare$

2. **Majoráns és minoráns (összehasonlító) kritérium:**
   > **Tétel (összehasonlító kritérium).** Tegyük fel, hogy minden $k \ge 1$-re $0 \le a_k \le b_k$.
   > - **Majoráns kritérium:** Ha $\sum_{k=1}^{\infty} b_k$ konvergens, akkor $\sum_{k=1}^{\infty} a_k$ is konvergens (és $\sum a_k \le \sum b_k$).
   > - **Minoráns kritérium:** Ha $\sum_{k=1}^{\infty} a_k = +\infty$, akkor $\sum_{k=1}^{\infty} b_k = +\infty$.

   *Bizonyítás.* Az $s_n = \sum_{k=1}^{n} a_k$ és $t_n = \sum_{k=1}^{n} b_k$ részletösszegekre minden $n$-re $0 \le s_n \le t_n$.
   - Ha $\sum b_k = B < +\infty$, akkor $s_n \le t_n \le B$ minden $n$-re, így $(s_n)$ felülről korlátos, tehát az előző tétel szerint $\sum a_k$ konvergens (és rendezés öröklődésével $\sum a_k \le B$).
   - Ha $\sum a_k = +\infty$, akkor $s_n \to +\infty$, és $t_n \ge s_n$ miatt $t_n \to +\infty$, tehát $\sum b_k = +\infty$. $\blacksquare$

3. **A $\sum_{n=1}^{\infty} \frac{1}{n^2}$ sor konvergenciája:**
   Minden $k \ge 2$ egész számra:
   $$0 < \frac{1}{k^2} < \frac{1}{k(k - 1)} = \frac{1}{k - 1} - \frac{1}{k}.$$
   A részletösszegekre tehát ($n \ge 2$ esetén) teleszkopikus összegzéssel:
   $$s_n = \sum_{k=1}^{n} \frac{1}{k^2} < 1 + \sum_{k=2}^{n} \left(\frac{1}{k - 1} - \frac{1}{k}\right) = 1 + \left(1 - \frac{1}{n}\right) = 2 - \frac{1}{n} < 2$$
   (és $n = 1$-re $s_1 = 1 < 2$). Mivel a pozitív tagú sor részletösszegei felülről korlátosak $2$-vel (illetve $\sum_{k=2}^{\infty} \frac{1}{k^2}$-nek majoránsa a konvergens $\sum_{k=2}^{\infty} \frac{1}{k(k-1)} = 1$ teleszkopikus sor), a sor **konvergens**, és összege legfeljebb $2$. $\blacksquare$

4. **A mértani sor összegképlete ($|q| < 1$):**
   Tekintsük a $\sum_{n=0}^{\infty} q^n$ sort. Ha $q \neq 1$, akkor az $N$-edik részletösszeg ($s_N = 1 + q + \dots + q^N$) kielégíti a $(1 - q)s_N = (1 + q + \dots + q^N) - (q + q^2 + \dots + q^{N+1}) = 1 - q^{N+1}$ teleszkopikus azonosságot, tehát:
   $$s_N = \frac{1 - q^{N+1}}{1 - q}.$$
   Ha $|q| < 1$, akkor $q^{N+1} \to 0$ ($N \to \infty$), így
   $$\sum_{n=0}^{\infty} q^n = \lim_{N \to \infty} s_N = \lim_{N \to \infty} \frac{1 - q^{N+1}}{1 - q} = \frac{1}{1 - q}.$$
   *(Megjegyzés: $|q| \ge 1$ esetén $|q^n| \ge 1$, így $q^n \not\to 0$, ezért a konvergencia szükséges feltétele miatt a sor divergens.)* $\blacksquare$

---

### b) Iránymezők, izoklinák és a három példa differenciálegyenlet

> **Definíció (iránymező és izoklina).** Legyen $D \subset \mathbb{R}^2$ és $f : D \to \mathbb{R}$. Az $y' = f(x, y)$ elsőrendű differenciálegyenlet **iránymezője** (meredekségmezője) azt jelenti, hogy minden $(x, y) \in D$ ponthoz hozzárendeljük az $m = f(x, y)$ meredekségű irányt (a ponton átmenő $f(x, y)$ meredekségű kis egyenesszakaszt). Egy $y : I \to \mathbb{R}$ differenciálható függvény pontosan akkor megoldása az egyenletnek, ha grafikonja (**megoldásgörbe**) minden $(x, y(x))$ pontjában érinti az iránymezőt.
>
> Rögzített $c \in \mathbb{R}$-hez a $\{(x, y) \in D : f(x, y) = c\}$ ponthalmazt **izoklinának** (azonos dőlésű görbének) nevezzük: ezen a halmazon az iránymező minden szakasza $c$ meredekségű (párhuzamos).

1. **$y' = \dfrac{y}{x}$ ($x \neq 0$):**
   Legyen $I \subset (0, +\infty)$ vagy $I \subset (-\infty, 0)$ nyílt intervallum, és tekintsük a $g(x) := \dfrac{y(x)}{x}$ segédfüggvényt! A hányadosszabállyal:
   $$g'(x) = \frac{y'(x)\cdot x - y(x)}{x^2} = \frac{\frac{y(x)}{x}\cdot x - y(x)}{x^2} = 0 \qquad (x \in I).$$
   Mivel $g' \equiv 0$ az $I$ intervallumon, $g$ állandó: $\frac{y(x)}{x} = C$, vagyis **$y(x) = Cx$** ($C \in \mathbb{R}$). Ellenőrzés: $(Cx)' = C = \frac{Cx}{x}$. $\checkmark$
   - *Geometriai kép:* Az origón átmenő egyenesek (a jobb és bal félsíkon külön választható meredekséggel); az iránymező radiális (minden pontban az origó felé mutat), az izoklinák is az $y = cx$ ($x \neq 0$) egyenesek.

2. **$y' = \dfrac{x}{y}$ ($y \neq 0$):**
   Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$. Az egyenletből $2y(x)y'(x) - 2x = 0$, ami a láncszabály szerint:
   $$\bigl(y(x)^2 - x^2\bigr)' = 0 \qquad (x \in I).$$
   Tehát létezik $C \in \mathbb{R}$, hogy $y(x)^2 - x^2 = C$, azaz $y(x)^2 = x^2 + C$. Mivel $y$ folytonos és sehol sem $0$ az $I$ intervallumon, a Bolzano–Darboux-tétel miatt állandó előjelű $I$-n, így minden megoldás
   $$y(x) = \sqrt{x^2 + C} \qquad \text{vagy} \qquad y(x) = -\sqrt{x^2 + C}$$
   (olyan $I$ intervallumon, ahol $x^2 + C > 0$). Ellenőrzés: $\left(\pm\sqrt{x^2 + C}\right)' = \pm\frac{x}{\sqrt{x^2 + C}} = \frac{x}{y(x)}$. $\checkmark$
   - *Geometriai kép:* $C = 0$ esetén az $y = \pm x$ aszimptota-egyenesek ($x \neq 0$); $C > 0$ esetén az $y^2 - x^2 = C$ egyenlő szárú hiperbolák felső és alsó ágai; $C < 0$ esetén az $x^2 - y^2 = -C$ hiperbolák jobb és bal ágának felső, ill. alsó felei ($|x| > \sqrt{-C}$).

3. **$y' = -\dfrac{x}{y}$ ($y \neq 0$):**
   Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$. A $2y(x)$-szel való szorzás után $2x + 2y(x)y'(x) = 0$, azaz
   $$\bigl(x^2 + y(x)^2\bigr)' = 0 \qquad (x \in I).$$
   Így $x^2 + y(x)^2$ állandó $I$-n, és $y(x) \neq 0$ miatt ez az állandó szigorúan pozitív, jelöljük $R^2$-tel ($R > 0$). Az állandó előjel miatt minden megoldás:
   $$y(x) = \sqrt{R^2 - x^2} \qquad \text{vagy} \qquad y(x) = -\sqrt{R^2 - x^2} \qquad \bigl(I \subset (-R, R)\bigr).$$
   Ellenőrzés: $\left(\pm\sqrt{R^2 - x^2}\right)' = \pm\frac{-x}{\sqrt{R^2 - x^2}} = -\frac{x}{y(x)}$. $\checkmark$
   - *Geometriai kép és ortogonális trajektóriák:* Az origó középpontú, $R > 0$ sugarú körök felső és alsó nyílt félkörei. Mivel az 1. és a 3. egyenlet meredekségeinek szorzata minden $x, y \neq 0$ pontban $\frac{y}{x} \cdot \left(-\frac{x}{y}\right) = -1$, a körök minden metszéspontban merőlegesen metszik az $y = Cx$ sugarakat: a két megoldáscsalád egymás **ortogonális trajektóriája**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.82]
  % --- 1. y' = y/x ---
  \begin{scope}[xshift=0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[thick, black!80] (-1.8, -1.8) -- (-0.08, -0.08);
    \draw[thick, black!80] (0.08, 0.08) -- (1.8, 1.8);
    \draw[thick, black!80] (-1.8, 1.8) -- (-0.08, 0.08);
    \draw[thick, black!80] (0.08, -0.08) -- (1.8, -1.8);
    \draw[thick, black!55] (-1.8, -0.72) -- (-0.1, -0.04);
    \draw[thick, black!55] (0.1, 0.04) -- (1.8, 0.72);
    \draw[thick, black!55] (-1.8, 0.72) -- (-0.1, 0.04);
    \draw[thick, black!55] (0.1, -0.04) -- (1.8, -0.72);
    \draw[thick, black!55] (-0.8, -1.8) -- (-0.04, -0.09);
    \draw[thick, black!55] (0.04, 0.09) -- (0.8, 1.8);
    \draw[thick, black!55] (-0.8, 1.8) -- (-0.04, 0.09);
    \draw[thick, black!55] (0.04, -0.09) -- (0.8, -1.8);
    \draw[fill=white] (0,0) circle (2pt);
    \node at (0, -2.55) {\footnotesize $y' = \frac{y}{x} \implies y = Cx$};
  \end{scope}

  % --- 2. y' = x/y ---
  \begin{scope}[xshift=5.5cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[dashed, black!60] (-1.8, -1.8) -- (1.8, 1.8);
    \draw[dashed, black!60] (-1.8, 1.8) -- (1.8, -1.8);
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {sqrt(\x*\x + 0.5)});
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {-sqrt(\x*\x + 0.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {sqrt(\x*\x + 1.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {-sqrt(\x*\x + 1.5)});
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \node at (0, -2.55) {\footnotesize $y' = \frac{x}{y} \implies y^2 - x^2 = C$};
  \end{scope}

  % --- 3. y' = -x/y ---
  \begin{scope}[xshift=11.0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    \draw[thick, black!55] (0, 0) circle (0.65);
    \draw[thick, black!80] (0, 0) circle (1.2);
    \draw[thick, black!80] (0, 0) circle (1.75);
    \foreach \r in {0.65, 1.2, 1.75} {
      \draw[fill=white] (\r, 0) circle (1.8pt);
      \draw[fill=white] (-\r, 0) circle (1.8pt);
    }
    \node at (0, -2.55) {\footnotesize $y' = -\frac{x}{y} \implies x^2 + y^2 = R^2$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Mikor NEM alkalmazható a L'Hospital-szabály? (Két különböző ok)

1. **1. példa — $\displaystyle\lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{\sin x} = \mathbf{0}$ (nem létezik $\lim \frac{f'}{g'}$):**
   - *Miért nem alkalmazható a L'Hospital-szabály?*
     A tört $\left[\frac{0}{0}\right]$ alakú, és a $0$ egy pontozott környezetében $g'(x) = \cos x \neq 0$, azonban a deriváltak hányadosa:
     $$\frac{f'(x)}{g'(x)} = \frac{2x\sin\frac{1}{x} - \cos\frac{1}{x}}{\cos x}.$$
     Mivel $x \to 0$ esetén $2x\sin\frac{1}{x} \to 0$ és $\cos x \to 1$, viszont $-\cos\frac{1}{x}$ a $[-1, 1]$ intervallumban oszcillál (az $x_n = \frac{1}{2n\pi}$ sorozaton $\cos\frac{1}{x_n} = +1$, így $\frac{f'(x_n)}{g'(x_n)} \to -1$, míg az $y_n = \frac{1}{(2n+1)\pi}$ sorozaton $\cos\frac{1}{y_n} = -1$, így $\frac{f'(y_n)}{g'(y_n)} \to +1$ adódik), ezért **$\displaystyle\lim_{x \to 0} \frac{f'(x)}{g'(x)}$ nem létezik**. Így a L'Hospital-szabály alkalmazásának feltétele sérül.
   - *A határérték kiszámítása:*
     Írjuk át szorzat alakba ($x \neq 0$):
     $$\frac{x^2 \sin\frac{1}{x}}{\sin x} = \frac{x}{\sin x} \cdot x\sin\frac{1}{x}.$$
     Mivel $\lim_{x \to 0} \frac{x}{\sin x} = 1$, és $\left|x\sin\frac{1}{x}\right| \le |x| \to 0$ miatt a rendőrelv szerint $\lim_{x \to 0} x\sin\frac{1}{x} = 0$, a szorzat határértéke:
     $$\lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{\sin x} = 1 \cdot 0 = \mathbf{0}.$$

2. **2. példa — $\displaystyle\lim_{x \to +\infty} \frac{x - \sin x}{x + \sin x} = \mathbf{1}$ (a nevező deriváltja végtelen sokszor eltűnik):**
   - *Miért nem alkalmazható a L'Hospital-szabály?*
     A tört $\left[\frac{+\infty}{+\infty}\right]$ alakú, azonban a nevező deriváltja $g'(x) = 1 + \cos x$, amely minden $x_k = (2k + 1)\pi$ ($k \in \mathbb{N}$) pontban **nulla**, tehát **nincs olyan $(M, +\infty)$ környezete a $+\infty$-nek, amelyen $g'(x) \neq 0$ teljesülne**! (Ráadásul a megmaradó pontokon $\frac{f'(x)}{g'(x)} = \frac{1 - \cos x}{1 + \cos x} = \operatorname{tg}^2\frac{x}{2}$ is $0$ és $+\infty$ között oszcillál, tehát nincs határértéke.)
   - *A határérték kiszámítása:*
     Osszuk el a számlálót és a nevezőt $x$-szel ($x > 0$):
     $$\frac{x - \sin x}{x + \sin x} = \frac{1 - \frac{\sin x}{x}}{1 + \frac{\sin x}{x}}.$$
     Mivel $\left|\frac{\sin x}{x}\right| \le \frac{1}{x} \to 0$ ($x \to +\infty$), a rendőrelv alapján $\lim_{x \to +\infty}\frac{\sin x}{x} = 0$, így:
     $$\lim_{x \to +\infty} \frac{x - \sin x}{x + \sin x} = \frac{1 - 0}{1 + 0} = \mathbf{1}.$$

::: elmelet
**Elméleti háttér — miért tilos mechanikusan L'Hospitalt alkalmazni?**
A L'Hospital-szabály feltételei ($g' \neq 0$ egy pontozott környezetben ÉS $\lim \frac{f'}{g'}$ létezése) nem puszta formalitások: ha $\lim \frac{f'}{g'}$ nem létezik, az eredeti határérték még létezhet; ha pedig $g'$ tetszőlegesen közel $0$-t vesz fel, a Cauchy-középértéktétel sem alkalmazható (és egy közös zérushely-tényezővel való szabálytalan egyszerűsítés akár hamis határértéket is adhat!).
:::

---

## 3. feladat

a) Számítsa ki a következő határértékeket a L'Hospital-szabály segítségével:
$$\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^{\sin x}!$$
*(4 pont)*

b) Adja meg az $f(x) = \log(1 + x)$ függvény $a = 0$ pont körüli $9$-edfokú Taylor-polinomját, és a Lagrange-féle maradéktag segítségével adjon hibabecslést a $[0, 1]$ intervallumon! *(3 pont)*

c) Cukor vízben oldódása során az oldódás sebessége arányos a még fel nem oldódott cukor mennyiségével. Ha eredetileg $50\text{ kg}$ cukor volt az oldatban és $5$ óra elteltével $20\text{ kg}$ fel nem oldódott cukor maradt, akkor mennyi időt kell még várni ahhoz, hogy a cukor $90\%$-a feloldódjon? *(3 pont)*

**Megoldás.**

### a) Határértékek a L'Hospital-szabály segítségével

1. **$\displaystyle\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \mathbf{e^2}$:**
   Ha $x \to 0^+$, akkor $1 + \sin(2x) \to 1$ és $\operatorname{ctg} x \to +\infty$, tehát $[1^\infty]$ alakú határozatlansággal állunk szemben. A $\left(0, \frac{\pi}{4}\right)$ intervallumon $1 + \sin(2x) > 1 > 0$, így exponenciális alakba írva:
   $$\bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \exp\Bigl(\operatorname{ctg} x \cdot \log\bigl(1 + \sin(2x)\bigr)\Bigr).$$
   Számítsuk ki a kitevő határértékét a $\operatorname{ctg} x = \frac{1}{\operatorname{tg} x}$ átírással ($\left[\frac{0}{0}\right]$ alak; $\left(0, \frac{\pi}{4}\right)$-en $\operatorname{tg} x > 0$ és $(\operatorname{tg} x)' = \frac{1}{\cos^2 x} \neq 0$):
   $$\begin{aligned}
   \lim_{x \to 0^+} \frac{\log\bigl(1 + \sin(2x)\bigr)}{\operatorname{tg} x}
   &\overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{\frac{2\cos(2x)}{1 + \sin(2x)}}{\frac{1}{\cos^2 x}} \\
   &= \lim_{x \to 0^+} \frac{2\cos(2x)\cos^2 x}{1 + \sin(2x)} = \frac{2 \cdot 1 \cdot 1^2}{1 + 0} = 2.
   \end{aligned}$$
   Az $e^t$ exponenciális függvény folytonossága miatt:
   $$\lim_{x \to 0^+} \bigl(1 + \sin(2x)\bigr)^{\operatorname{ctg} x} = \mathbf{e^2}.$$

2. **$\displaystyle\lim_{x \to 0^+} x^{\sin x} = \mathbf{1}$:**
   Ha $x \to 0^+$, mind az alap, mind a kitevő $0$-hoz tart ($[0^0]$ határozatlan alak). A $\left(0, \frac{\pi}{2}\right)$ intervallumon $x > 0$ és $\sin x > 0$, így:
   $$x^{\sin x} = \exp\bigl(\sin x \cdot \log x\bigr).$$
   Írjuk a kitevőt $\left[\frac{-\infty}{+\infty}\right]$ hányados alakra (ahol $\left(\frac{1}{\sin x}\right)' = -\frac{\cos x}{\sin^2 x} \neq 0$ a $\left(0, \frac{\pi}{2}\right)$ intervallumon):
   $$\begin{aligned}
   \lim_{x \to 0^+} (\sin x \cdot \log x)
   &= \lim_{x \to 0^+} \frac{\log x}{\frac{1}{\sin x}} \overset{\text{L'H}}{=} \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{\cos x}{\sin^2 x}} \\
   &= -\lim_{x \to 0^+} \frac{\sin^2 x}{x\cos x} = -\lim_{x \to 0^+} \left(\frac{\sin x}{x} \cdot \operatorname{tg} x\right) = -(1 \cdot 0) = 0.
   \end{aligned}$$
   Az $e^t$ függvény folytonossága alapján:
   $$\lim_{x \to 0^+} x^{\sin x} = e^0 = \mathbf{1}.$$

---

### b) A $\log(1 + x)$ függvény $9$-edfokú Taylor-polinomja és hibabecslése $[0, 1]$-en

Az $f(x) = \log(1 + x)$ ($x > -1$) magasabb rendű deriváltjai ($k \ge 1$):
$$f^{(k)}(x) = (-1)^{k-1}(k - 1)!\,(1 + x)^{-k}, \qquad f(0) = 0, \qquad f^{(k)}(0) = (-1)^{k-1}(k - 1)!.$$
Mivel $\frac{f^{(k)}(0)}{k!} = \frac{(-1)^{k-1}}{k}$, az $a = 0$ körüli $9$-edfokú Taylor-polinom:
$$T_9(x) = \mathbf{x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \frac{x^6}{6} + \frac{x^7}{7} - \frac{x^8}{8} + \frac{x^9}{9}}.$$

**Hibabecslés a $[0, 1]$ intervallumon (Lagrange-maradéktaggal):**
- $x = 0$-ra $f(0) - T_9(0) = 0$.
- Tetszőleges $x \in (0, 1]$ esetén létezik $\xi \in (0, x) \subset (0, 1)$, amelyre:
  $$R_9(x) = f(x) - T_9(x) = \frac{f^{(10)}(\xi)}{10!} x^{10} = \frac{(-1)^9 \cdot 9!\,(1 + \xi)^{-10}}{10!} x^{10} = -\frac{x^{10}}{10(1 + \xi)^{10}}.$$
Mivel $0 < x \le 1$ és $\xi > 0$, fennáll $x^{10} \le 1$ és $(1 + \xi)^{10} > 1$, tehát minden $x \in [0, 1]$-re:
$$\bigl|\log(1 + x) - T_9(x)\bigr| = |R_9(x)| \le \frac{x^{10}}{10} \le \mathbf{\frac{1}{10} = 0{,}1}.$$

---

### c) Cukor oldódása — exponenciális differenciálegyenlet

Jelölje $y(t) > 0$ a $t \ge 0$ óra elteltével még fel nem oldódott cukor mennyiségét kilogrammban.

1. **A differenciálegyenlet és megoldása:**
   Az oldódás sebessége ($-y'(t)$) arányos $y(t)$-vel, tehát létezik $k > 0$ állandó, amelyre:
   $$y'(t) = -k\,y(t).$$
   Az $(e^{kt} y(t))' = (y'(t) + k y(t))e^{kt} = 0$ egyenlőségből $y(t) = y_0 e^{-kt}$. A kezdeti feltétel szerint $y(0) = 50\text{ kg}$, így:
   $$y(t) = 50\,e^{-kt}.$$

2. **A $k$ állandó meghatározása:**
   $t = 5$ óra után $y(5) = 20\text{ kg}$ maradt:
   $$50\,e^{-5k} = 20 \iff e^{-5k} = \frac{2}{5} \iff 5k = \log\frac{5}{2} \iff k = \frac{1}{5}\log\frac{5}{2}.$$

3. **A $90\%$-os feloldódás időpontja és a még hátralévő idő:**
   Ha a cukor $90\%$-a feloldódott, akkor $10\%$-a maradt feloldatlanul, azaz $y(T) = 0{,}1 \cdot 50 = 5\text{ kg}$:
   $$50\,e^{-kT} = 5 \iff e^{-kT} = \frac{1}{10} \iff kT = \log 10 \iff T = \frac{\log 10}{k} = \frac{5\log 10}{\log(5/2)} \approx 12{,}565\text{ óra}.$$
   Mivel $5$ óra már eltelt, a még hátralévő várakozási idő:
   $$\Delta t = T - 5 = 5\left(\frac{\log 10}{\log(5/2)} - 1\right) = 5\cdot\frac{\log 10 - \log(5/2)}{\log(5/2)} = 5\cdot\frac{\log 4}{\log(5/2)} = \mathbf{\frac{10\log 2}{\log(5/2)} \approx 7{,}56\text{ óra}}$$
   (körülbelül **$7\text{ óra } 34\text{ perc}$**).

::: elmelet
**Elméleti háttér — gyors ellenőrzések:**
- A 3/a első részében $(1 + \sin 2x)^{\operatorname{ctg} x} = \bigl[(1 + \sin 2x)^{1/\sin 2x}\bigr]^{\sin 2x \cdot \operatorname{ctg} x} \to e^2$, hiszen $\sin 2x \cdot \operatorname{ctg} x = 2\cos^2 x \to 2$.
- A 3/c feladatban az exponenciális folyamat emlékezetmentessége miatt $t = 5$ órától ($20\text{ kg}$-tól) indulva a negyedelődéshez ($20 \to 5\text{ kg}$) szükséges idő közvetlenül $e^{-k\Delta t} = \frac{1}{4} \implies \Delta t = \frac{\log 4}{k} = \frac{10\log 2}{\log(5/2)}$.
:::

---

## 4. feladat

a) Bizonyítsa be Gillis konstrukciójával (egymásba skatulyázott zárt téglalapok segítségével), hogy létezik olyan $f \in C[0, 1]$ folytonos függvény, amely egyetlen nem elfajuló részintervallumon sem monoton, sehol sem differenciálható, és minden $y_0 \in [0, 1]$ értékre $f^{-1}(y_0)$ kontinuum számosságú! *(10 pont)*

b) Definiálja a logisztikus differenciálegyenletet ($y' = r\,y\left(1 - \dfrac{y}{K}\right)$, $r, K > 0$)! Határozza meg az összes konstans és sehol el nem tűnő megoldását (a $z = \dfrac{1}{y}$ helyettesítéssel, egyértelműséggel együtt) adott $y(0) = y_0 \neq 0$ kezdeti feltétel mellett! Végezze el a megoldásgörbék minőségi vizsgálatát ($0 < y_0 < K$, $y_0 > K$, $y_0 < 0$), határozza meg a szigmoid görbe inflexiós pontját, és vázolja a megoldásgörbéket! *(10 pont)*

**Megoldás.**

### a) Sehol sem monoton, sehol sem differenciálható folytonos függvény (Gillis-konstrukció)

> **Tétel (Gillis).** Létezik olyan $f \in C[0, 1]$ folytonos függvény, amely egyetlen nem elfajuló részintervallumon sem monoton, sehol sem differenciálható (a végpontokban féloldali értelemben sem), és minden $y_0 \in [0, 1]$ értékre az $f^{-1}(y_0)$ őskép kontinuum számosságú.

*Bizonyítás:*

**1. A konstrukció lépései és $f$ jóldefiniáltsága:**
A függvény grafikonját zárt téglalapok egymásba skatulyázott $F_0 \supset F_1 \supset F_2 \supset \dots$ unióinak metszeteként állítjuk elő a $[0, 1] \times [0, 1]$ egységnégyzetben.

- **0-adik szint:** $F_0 := [0, 1] \times [0, 1]$, a megjelölt két átellenes sarokpont $(0, 0)$ és $(1, 1)$.
- **1-es szint:** $F_0$-on belül elhelyezünk $6$ zárt téglalapot, amelyek szélessége $\frac{1}{6} < \frac{1}{4}$, magassága $\frac{1}{2}$, $x$-vetületeik felosztják a $[0, 1]$ intervallumot, és minden szomszédos pár a közös függőleges oldalegyenesen lévő megjelölt sarokpontban csatlakozik:
  $$R_1 = \left[0, \tfrac{1}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_2 = \left[\tfrac{1}{6}, \tfrac{2}{6}\right]\!\times\!\left[\tfrac{1}{2}, 1\right],\quad R_3 = \left[\tfrac{2}{6}, \tfrac{3}{6}\right]\!\times\!\left[\tfrac{1}{2}, 1\right],$$
  $$R_4 = \left[\tfrac{3}{6}, \tfrac{4}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_5 = \left[\tfrac{4}{6}, \tfrac{5}{6}\right]\!\times\!\left[0, \tfrac{1}{2}\right],\quad R_6 = \left[\tfrac{5}{6}, 1\right]\!\times\!\left[\tfrac{1}{2}, 1\right].$$
  A megjelölt átellenes sarokpontok rendre $(0, 0)$ és $(\frac{1}{6}, \frac{1}{2})$; $(\frac{1}{6}, \frac{1}{2})$ és $(\frac{2}{6}, 1)$; $(\frac{2}{6}, 1)$ és $(\frac{3}{6}, \frac{1}{2})$; $(\frac{3}{6}, \frac{1}{2})$ és $(\frac{4}{6}, 0)$; $(\frac{4}{6}, 0)$ és $(\frac{5}{6}, \frac{1}{2})$; valamint $(\frac{5}{6}, \frac{1}{2})$ és $(1, 1)$. Legyen $F_1 := \bigcup_{i=1}^{6} R_i$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[xscale=0.72, yscale=4.2]
  \draw[thin, black!40] (0, 0) rectangle (6, 1);
  \draw[draw=black, fill=black!8, thin] (0, 0) rectangle (1, 0.5);
  \draw[draw=black, fill=black!8, thin] (1, 0.5) rectangle (2, 1);
  \draw[draw=black, fill=black!8, thin] (2, 0.5) rectangle (3, 1);
  \draw[draw=black, fill=black!8, thin] (3, 0) rectangle (4, 0.5);
  \draw[draw=black, fill=black!8, thin] (4, 0) rectangle (5, 0.5);
  \draw[draw=black, fill=black!8, thin] (5, 0.5) rectangle (6, 1);
  \draw[dashed, black!55] (0, 0) -- (1, 0.5) -- (2, 1) -- (3, 0.5) -- (4, 0) -- (5, 0.5) -- (6, 1);
  \foreach \x/\y in {0/0, 1/0.5, 2/1, 3/0.5, 4/0, 5/0.5, 6/1} {
    \fill[black] (\x, \y) circle (1.8pt);
  }
  \node[below left] at (0, 0) {\footnotesize $(0, 0)$};
  \node[above right] at (6, 1) {\footnotesize $(1, 1)$};
  \node[below] at (0.5, 0) {\footnotesize $R_1$};
  \node[above] at (1.5, 1) {\footnotesize $R_2$};
  \node[above] at (2.5, 1) {\footnotesize $R_3$};
  \node[below] at (3.5, 0) {\footnotesize $R_4$};
  \node[below] at (4.5, 0) {\footnotesize $R_5$};
  \node[above] at (5.5, 1) {\footnotesize $R_6$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

- **$k \to k + 1$ lépés ($k \ge 1$):** Minden $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ zárt téglalapban — amelynek szélessége $\frac{1}{6^k} < \frac{1}{4^k}$ ($k \ge 1$), magassága $\frac{1}{2^k}$, és két átellenes sarka meg van jelölve — az $1$-es szint mintájára (ha a bal alsó és jobb felső sarok megjelölt, közvetlenül átskálázva; ha a bal felső és jobb alsó, akkor függőlegesen tükrözve) elhelyezünk $6$ darab, $\frac{1}{6^{k+1}}$ széles és $\frac{1}{2^{k+1}}$ magas zárt altéglalapot a megfelelő megjelölt sarkokkal. Legyen $F_{k+1}$ ezen $6^{k+1}$ darab $(k+1)$-edik szintű téglalap uniója.

Minden $x \in [0, 1]$ esetén az $S_k(x) := \{t \in \mathbb{R} : (x, t) \in F_k\}$ függőleges metszet:
- egyetlen $\frac{1}{2^k}$ hosszú zárt intervallum, ha $x$ nem esik $k$-adik szintű oldalegyenesre (vagy $x \in \{0, 1\}$);
- két, a közös megjelölt sarokban metsző $\frac{1}{2^k}$ hosszú zárt intervallum uniója, vagyis egy legfeljebb $\frac{2}{2^k} = \frac{1}{2^{k-1}}$ hosszú korlátos zárt intervallum, ha $x$ közös függőleges oldalra esik.

Mivel $S_0(x) \supset S_1(x) \supset \dots$ egymásba skatulyázott korlátos zárt intervallumok, amelyek hossza $\le \frac{2}{2^k} \to 0$, a Cantor-féle közösrész-tulajdonság szerint minden $x \in [0, 1]$-hez **egyetlen** $y = f(x) \in [0, 1]$ létezik úgy, hogy $\{(x, f(x))\} = \bigcap_{k=0}^{\infty} F_k \cap \{(x, t) : t \in \mathbb{R}\}$. Minden megjelölt sarokpont minden további szinten is megjelölt marad, így illeszkedik $f$ grafikonjára; speciálisan $f(0) = 0$ és $f(1) = 1$.

**2. Folytonosság ($f \in C[0, 1]$):**
Legyen $x \in [0, 1]$ és $\varepsilon > 0$; válasszunk $k \in \mathbb{N}$-et úgy, hogy $\frac{1}{2^k} < \varepsilon$.
- Ha $x \in (a_k, b_k)$ valamely $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ téglalap $x$-vetületének belsejében van, akkor minden $t \in [a_k, b_k]$-ra $f(t), f(x) \in [c_k, d_k]$, tehát $|f(t) - f(x)| \le \frac{1}{2^k} < \varepsilon$.
- Ha $x$ két $k$-adik szintű téglalap, $[a_k, x] \times [c_k, d_k]$ és $[x, b'_k] \times [c'_k, d'_k]$ közös oldalán van, akkor $(x, f(x))$ a közös megjelölt sarkuk, így $f(x) \in [c_k, d_k] \cap [c'_k, d'_k]$. Ezért mind $t \in [a_k, x]$, mind $t \in [x, b'_k]$ esetén $|f(t) - f(x)| \le \frac{1}{2^k} < \varepsilon$, tehát az $(a_k, b'_k)$ környezeten teljesül $|f(t) - f(x)| < \varepsilon$. (A végpontokon féloldali folytonosság ugyanígy adódik.)

Mivel $f \in C[0, 1]$, $f(0) = 0$, $f(1) = 1$ és $f(x) \in [0, 1]$, a Bolzano–Darboux-tétel miatt $R(f) = [0, 1]$.

**3. Egyetlen nem elfajuló részintervallumon sem monoton:**
Legyen $[a, b] \subset [0, 1]$, $a < b$. Válasszunk $k$-t úgy, hogy $\frac{2}{6^k} \le b - a$; ekkor létezik egy $k$-adik szintű $T_k = [a_k, b_k] \times [c_k, d_k]$ téglalap, amelyre $[a_k, b_k] \subset [a, b]$. A $T_k$-n belüli $6$ altéglalap osztópontjait $a_k = t_0 < t_1 < \dots < t_6 = b_k$-val jelölve a megjelölt sarkok értékei vagy $f(t_0) = c_k < f(t_2) = d_k > f(t_4) = c_k$, vagy (tükrözött esetben) $f(t_0) = d_k > f(t_2) = c_k < f(t_4) = d_k$. Egyik esetben sem monoton $f$ az $[a_k, b_k]$-n, tehát $[a, b]$-n sem.

**4. Sehol sem differenciálható:**
Tegyük fel indirekt, hogy valamely $\xi \in (0, 1)$ pontban létezik a véges $f'(\xi)$ derivált. Ekkor $\varepsilon = 1$-hez létezik $\delta > 0$, hogy minden $x \in [0, 1]$, $0 < |x - \xi| < \delta$ esetén
$$\left|\frac{f(x) - f(\xi)}{x - \xi} - f'(\xi)\right| < 1 \implies |f(x) - f(\xi)| \le M|x - \xi|,$$
ahol $M := |f'(\xi)| + 1 > 0$ (és az $|f(x) - f(\xi)| \le M|x - \xi|$ egyenlőtlenség $x = \xi$-re is triviálisan teljesül). Válasszunk $k \in \mathbb{N}$-et úgy, hogy egyszerre teljesüljön $\frac{1}{6^k} < \delta$ és $2^k > M$ (azaz $M \cdot \frac{1}{4^k} < \frac{1}{2^k}$), és legyen $T_k = [a_k, b_k] \times [c_k, d_k]$ egy olyan $k$-adik szintű téglalap, amelyre $\xi \in [a_k, b_k]$. Mivel $b_k - a_k = \frac{1}{6^k} < \delta$, azért $a_k, b_k \in (\xi - \delta, \xi + \delta)$, és a háromszög-egyenlőtlenséggel:
$$|f(b_k) - f(a_k)| \le |f(b_k) - f(\xi)| + |f(\xi) - f(a_k)| \le M(b_k - \xi) + M(\xi - a_k) = M(b_k - a_k) = \frac{M}{6^k} < \frac{M}{4^k} < \frac{1}{2^k}.$$
Másrészt $T_k$ két átellenes megjelölt sarka rajta van $f$ grafikonján, így $|f(b_k) - f(a_k)| = d_k - c_k = \frac{1}{2^k}$, ami ellentmondás! (A $\xi = 0$ és $\xi = 1$ végpontokra a féloldali deriváltaknál ugyanígy ellentmondást kapunk a $[0, \frac{1}{6^k}]$ és $[\frac{6^k-1}{6^k}, 1]$ téglalapokkal.)

**5. Minden $y_0 \in [0, 1]$ esetén $f^{-1}(y_0)$ kontinuum számosságú:**
Legyen $y_0 \in [0, 1]$. Az $1$-es szint téglalapjai közül:
- ha $y_0 \in \left[0, \frac{1}{2}\right]$, akkor $R_1$ és $R_4$;
- ha $y_0 \in \left(\frac{1}{2}, 1\right]$, akkor $R_2$ és $R_6$
olyan két zárt téglalap, amelyek $y$-vetülete tartalmazza $y_0$-t, míg $x$-vetületeik **diszjunkt** zárt intervallumok! Ugyanez a kettéágazás minden $T_n = I_{y_0, \omega|_n} \times [c_n, d_n]$ ($y_0 \in [c_n, d_n]$) téglalapon belül megismételhető (akár eredeti, akár tükrözött állású $T_n$ esetén az $1$-es és $4$-es, ill. a $2$-es és $6$-os altéglalapok diszjunkt $x$-vetületűek).

Így minden végtelen $\omega = (\omega_1, \omega_2, \dots) \in \{0, 1\}^{\mathbb{N}^+}$ sorozathoz indukcióval kapunk egy $I_{y_0, \omega|_1} \supset I_{y_0, \omega|_2} \supset \dots$ egymásba skatulyázott zárt intervallumsorozatot, amelynek hossza $\frac{1}{6^n} \to 0$. A Cantor-tétel szerint metszetük egyetlen $\{x(\omega)\}$ pont, és mivel $(x(\omega), y_0) \in F_n$ minden $n$-re, ezért $f(x(\omega)) = y_0$. Ha $\omega \neq \omega'$, akkor az első eltérő $n$ indexnél $I_{y_0, \omega|_n} \cap I_{y_0, \omega'|_n} = \emptyset$, tehát $x(\omega) \neq x(\omega')$. Mivel $\omega \mapsto x(\omega)$ injektív leképezés a kontinuum számosságú $\{0, 1\}^{\mathbb{N}^+}$ halmazból $f^{-1}(y_0) \subseteq [0, 1]$-be, ezért $f^{-1}(y_0)$ kontinuum számosságú. $\blacksquare$

---

### b) A logisztikus differenciálegyenlet

> **Definíció (logisztikus differenciálegyenlet).** Az
> $$y'(t) = r\,y(t)\left(1 - \frac{y(t)}{K}\right) \qquad (r > 0,\ K > 0)$$
> elsőrendű differenciálegyenletet **logisztikus differenciálegyenletnek** (Verhulst-egyenletnek) nevezzük, ahol $r$ a kis populációra jellemző növekedési ráta, $K$ pedig a környezet eltartóképessége (telítési szintje).

1. **Konstans (egyensúlyi) megoldások:**
   Ha $y(t) \equiv c$ konstans, akkor $y' \equiv 0$, tehát $rc\left(1 - \frac{c}{K}\right) = 0 \iff c = 0$ vagy $c = K$. Így a két konstans megoldás minden $t \in \mathbb{R}$-re:
   $$y(t) \equiv 0 \qquad \text{és} \qquad y(t) \equiv K.$$

2. **Az összes sehol el nem tűnő megoldás meghatározása ($z = \frac{1}{y}$ helyettesítéssel):**
   > **Tétel.** Legyen $I \subset \mathbb{R}$ nyílt intervallum, és $y : I \to \mathbb{R}$ differenciálható, sehol el nem tűnő ($y(t) \neq 0$) függvény. Ekkor $y$ pontosan akkor megoldása a logisztikus egyenletnek $I$-n, ha létezik olyan $A \in \mathbb{R}$ állandó (amelyre $1 + A e^{-rt} \neq 0$ minden $t \in I$-re), hogy
   > $$y(t) = \frac{K}{1 + A e^{-rt}} \qquad (t \in I).$$
   > Adott $y(0) = y_0 \neq 0$ kezdeti feltétel ($0 \in I$) mellett $A = \dfrac{K - y_0}{y_0}$, és az egyetlen megoldás:
   > $$y(t) = \frac{K y_0}{y_0 + (K - y_0)e^{-rt}} = \frac{K}{1 + \frac{K - y_0}{y_0}e^{-rt}}.$$

   *Bizonyítás:*
   - **Csak ezek a megoldások (egyértelműség):** Legyen $y : I \to \mathbb{R}$ megoldás, $y(t) \neq 0$ ($\forall t \in I$), és vezessük be a $z(t) := \dfrac{1}{y(t)}$ segédfüggvényt! A reciprok deriválási szabályával:
     $$z'(t) = -\frac{y'(t)}{y(t)^2} = -\frac{r\,y(t)\left(1 - \frac{y(t)}{K}\right)}{y(t)^2} = -r\left(\frac{1}{y(t)} - \frac{1}{K}\right) = -r\left(z(t) - \frac{1}{K}\right).$$
     A $w(t) := z(t) - \dfrac{1}{K}$ jelöléssel $w'(t) = -r\,w(t)$ az $I$ intervallumon. Ekkor
     $$\bigl(w(t)e^{rt}\bigr)' = \bigl(w'(t) + r\,w(t)\bigr)e^{rt} = 0 \qquad (t \in I),$$
     tehát létezik $C \in \mathbb{R}$ állandó, amelyre $w(t) = C e^{-rt}$. Visszahelyettesítve és $A := K C$ jelöléssel:
     $$\frac{1}{y(t)} = z(t) = \frac{1}{K} + C e^{-rt} = \frac{1 + A e^{-rt}}{K} \implies y(t) = \frac{K}{1 + A e^{-rt}},$$
     ahol $1 + A e^{-rt} \neq 0$ minden $t \in I$-re. ($A = 0$ pontosan az $y \equiv K$ egyensúlyi megoldást adja.)
   - **Minden ilyen függvény megoldás:** Ha $y(t) = \frac{K}{1 + A e^{-rt}}$ ($1 + A e^{-rt} \neq 0$), akkor:
     $$y'(t) = \frac{K \cdot A r e^{-rt}}{(1 + A e^{-rt})^2} = r\cdot\frac{K}{1 + A e^{-rt}}\cdot\frac{A e^{-rt}}{1 + A e^{-rt}} = r\,y(t)\left(1 - \frac{1}{1 + A e^{-rt}}\right) = r\,y(t)\left(1 - \frac{y(t)}{K}\right).$$
   - **Kezdeti feltétel:** Ha $y(0) = y_0 \neq 0$, akkor $\frac{K}{1 + A} = y_0 \iff A = \frac{K - y_0}{y_0}$. $\blacksquare$

3. **A megoldásgörbék minőségi vizsgálata és a szigmoid inflexiós pontja:**
   Deriváljuk a differenciálegyenlet mindkét oldalát a második derivált meghatározásához:
   $$y''(t) = r\,y'(t)\left(1 - \frac{2y(t)}{K}\right) = r^2 y(t)\left(1 - \frac{y(t)}{K}\right)\left(1 - \frac{2y(t)}{K}\right).$$

   - **1. eset: $0 < y_0 < K$ (logisztikus növekedés, szigmoid görbe):**
     Ekkor $A = \frac{K - y_0}{y_0} > 0$, tehát $1 + A e^{-rt} > 1$ minden $t \in \mathbb{R}$-re. A megoldás a teljes $\mathbb{R}$-en értelmezett, $0 < y(t) < K$, $y'(t) > 0$ (szigorúan monoton növekedő), és
     $$\lim_{t \to -\infty} y(t) = 0, \qquad \lim_{t \to +\infty} y(t) = K.$$
     Az $y''(t)$ képletéből látszik, hogy $y < \frac{K}{2}$ esetén $y'' > 0$ (**konvex**, gyorsuló növekedés), $y > \frac{K}{2}$ esetén $y'' < 0$ (**konkáv**, lassuló növekedés), és az **inflexiós pont** pontosan az $y(t^*) = \dfrac{K}{2}$ szintnél van:
     $$\frac{K}{1 + A e^{-rt^*}} = \frac{K}{2} \iff A e^{-rt^*} = 1 \iff t^* = \frac{1}{r}\log A = \frac{1}{r}\log\frac{K - y_0}{y_0}.$$
     *(Ha $0 < y_0 < \frac{K}{2}$, akkor $t^* > 0$; ha $\frac{K}{2} < y_0 < K$, akkor $t^* < 0$, tehát $t \ge 0$-ra már végig konkáv.)* Az inflexiós pontban a növekedési sebesség maximális: $y'(t^*) = r\cdot\frac{K}{2}\cdot\frac{1}{2} = \frac{rK}{4}$.

   - **2. eset: $y_0 > K$ (túlnépesedésből csökkenés az eltartóképesség felé):**
     Ekkor $-1 < A = \frac{K - y_0}{y_0} < 0$, tehát a nevező $t_0 := \frac{1}{r}\log(-A) < 0$ pontban válik nullává. A $(t_0, +\infty)$ intervallumon $y(t) > K$, $y'(t) < 0$ (szigorúan monoton csökkenő), $y''(t) > 0$ (végig szigorúan konvex, nincs inflexiós pont), $\lim_{t \to t_0^+} y(t) = +\infty$ és $\lim_{t \to +\infty} y(t) = K$.

   - **3. eset: $y_0 < 0$:**
     Ekkor $A = \frac{K - y_0}{y_0} = \frac{K}{y_0} - 1 < -1$, így $t_0 := \frac{1}{r}\log(-A) > 0$. A $(-\infty, t_0)$ intervallumon $y(t) < 0$, $y'(t) < 0$, $y''(t) < 0$ (szigorúan csökkenő és konkáv), $\lim_{t \to -\infty} y(t) = 0$, és véges időben $\lim_{t \to t_0^-} y(t) = -\infty$.

4. **A megoldásgörbék vázlata:**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95]
  \draw[->] (-0.4, 0) -- (6.4, 0) node[right] {\footnotesize $t$};
  \draw[->] (0, -1.3) -- (0, 4.1) node[above] {\footnotesize $y(t)$};

  % Eltartóképesség y = K (= 3) és inflexiós szint y = K/2 (= 1.5)
  \draw[dashed, black!70] (0, 3) -- (6.1, 3);
  \node[left] at (0, 3) {\footnotesize $K$};
  \draw[dotted, black!55] (0, 1.5) -- (6.1, 1.5);
  \node[left] at (0, 1.5) {\footnotesize $\frac{K}{2}$};
  \node[below left] at (0, 0) {\footnotesize $0$};

  % Szigmoid görbe (0 < y0 < K/2): y(t) = 3 / (1 + 8*exp(-1.1*t))
  \draw[thick, blue!80!black, domain=0:6, samples=60] plot (\x, {3 / (1 + 8 * exp(-1.1 * \x))});
  % Inflexiós pont: t* = ln(8)/1.1 ≈ 1.89
  \fill[red!85!black] (1.89, 1.5) circle (2pt);
  \draw[dotted, black!55] (1.89, 0) -- (1.89, 1.5);
  \node[below] at (1.89, 0) {\footnotesize $t^*$};
  \node[right] at (2.05, 1.35) {\footnotesize inflexió};

  % Második növekvő görbe (K/2 < y0 < K)
  \draw[blue!60!black, domain=0:6, samples=50] plot (\x, {3 / (1 + 0.5 * exp(-1.1 * \x))});

  % Csökkenő görbe (y0 > K)
  \draw[blue!60!black, domain=0:6, samples=50] plot (\x, {3 / (1 - 0.25 * exp(-1.1 * \x))});
  \node[right] at (1.2, 3.65) {\footnotesize $y_0 > K$};
  \node[right] at (3.2, 2.52) {\footnotesize $0 < y_0 < K$};

  % Negatív kezdeti értékű görbe (y0 < 0): y(t) = 3 / (1 - 7*exp(-1.1*t)) -> t0 ≈ 1.77
  \begin{scope}
    \clip (0, -1.25) rectangle (6.1, 0);
    \draw[black!60, domain=0:0.9, samples=40] plot (\x, {3 / (1 - 7 * exp(-1.1 * \x))});
  \end{scope}
  \node[right] at (0.72, -0.9) {\footnotesize $y_0 < 0$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — miért különleges a $z = 1/y$ helyettesítés?**
A logisztikus egyenlet nemlineáris ($y^2$ tagot tartalmaz), azonban a $z = 1/y$ reciprokfüggvényre áttérve **lineáris**, állandó együtthatós differenciálegyenletre ($z' = -r(z - 1/K)$) transzformálódik (ez a Bernoulli-típusú differenciálegyenletek legfontosabb esete), amely már elemi Analízis 1 eszközökkel, integrálszámítás nélkül, egyértelműen megoldható!
:::
